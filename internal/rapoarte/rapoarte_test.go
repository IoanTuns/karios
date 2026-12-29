package rapoarte

import (
	"bytes"
	"context"
	"crypto/rand"
	"database/sql"
	"encoding/json"
	"errors"
	"flag"
	"os"
	"path/filepath"
	"reflect"
	"strconv"
	"strings"
	"testing"
	"time"

	"pontix/internal/bd"
	"pontix/internal/bd/acces"
	"pontix/internal/calcul"
	"pontix/internal/datebaza"
	"pontix/internal/i18n"
	"pontix/internal/versiune"
)

var actualizeazaReferinte = flag.Bool("actualizeaza-rapoarte", false, "Scrie referințele inițiale ale rapoartelor.")
var directorDemo = flag.String("director-demo", "", "Folder opțional pentru PDF-uri exclusiv fictive.")

type mediu struct {
	db    *sql.DB
	s     *Serviciu
	cale  string
	cheie []byte
}

func pregateste(t *testing.T) *mediu {
	t.Helper()
	m := &mediu{cale: filepath.Join(t.TempDir(), "rapoarte.db"), cheie: make([]byte, bd.LungimeCheie)}
	if _, err := rand.Read(m.cheie); err != nil {
		t.Fatal(err)
	}
	var err error
	m.db, err = bd.Deschide(m.cale, m.cheie)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { m.db.Close() })
	if _, err := bd.Migreaza(context.Background(), m.db, bd.Migrari); err != nil {
		t.Fatal(err)
	}
	m.s = Nou(m.db)
	return m
}
func codEroare(t *testing.T, err error, cod string) {
	t.Helper()
	var e *i18n.Eroare
	if !errors.As(err, &e) || e.Cod != cod {
		t.Fatalf("eroare %v, așteptat %s", err, cod)
	}
}
func initiala(t *testing.T, m *mediu, id string) Definitie {
	t.Helper()
	c, err := m.s.Lista(context.Background())
	if err != nil {
		t.Fatal(err)
	}
	for _, d := range c.Modele {
		if d.ID == id {
			return d
		}
	}
	t.Fatalf("lipsește %s", id)
	return Definitie{}
}
func fixture(t *testing.T, m *mediu) {
	t.Helper()
	for _, comanda := range []string{
		`INSERT INTO sectii(id,denumire,creat_la,modificat_la) VALUES ('s','{"ro":"Laborator demo","en":"Demo laboratory"}','x','x')`,
		`INSERT INTO departamente(id,sectie_id,denumire,creat_la,modificat_la) VALUES ('d','s','{"ro":"Analize demo","en":"Demo analyses"}','x','x')`,
		`INSERT INTO angajati(id,nume,prenume,marca,sectie_id,departament_id,creat_la,modificat_la) VALUES ('a','Șerban','Ana','DEMO-R01','s','d','x','x')`,
		`INSERT INTO angajati(id,nume,prenume,marca,sectie_id,departament_id,activ,creat_la,modificat_la) VALUES ('b','Țincu','Răzvan','DEMO-R02','s','d',0,'x','x')`,
		`INSERT INTO angajati(id,nume,prenume,marca,activ,creat_la,modificat_la) VALUES ('c','Fictiv','Inactiv','DEMO-R03',0,'x','x')`,
		`INSERT INTO pontaj_ciorne(angajat_id,data,valoare,modificat_la) VALUES ('a','2026-10-23','IN9','x'),('b','2026-10-01','Z7','x'),('a','2028-02-29','N9','x')`,
		`INSERT INTO absente_zile(angajat_id,data,cod,activ,creat_la,modificat_la) VALUES ('a','2026-10-24','CO',1,'x','x'),('a','2026-10-26','CO',1,'x','x'),('a','2026-10-25','CM',0,'x','x'),('b','2027-01-01','CM',1,'x','x')`,
		`INSERT INTO planificare(id,angajat_id,data,schimb_id,sectiune,activ,creat_la,modificat_la) VALUES ('p1','a','2026-10-23','20000000-0000-4000-8000-000000000004','GARZI',1,'x','x')`,
	} {
		if _, err := m.db.Exec(comanda); err != nil {
			t.Fatal(err)
		}
	}
}

var momentFix = time.Date(2026, 10, 25, 12, 30, 0, 0, time.UTC)

func TestDetaliatFolosesteAceleasiOreSiReguliCaGrila(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	ctx := context.Background()
	s := datebaza.Nou(m.db)
	c, _, err := s.ConfiguratiePontaj(ctx)
	if err != nil {
		t.Fatal(err)
	}
	c.Atribuire = calcul.AtribuireCalendar
	if err = s.SalveazaConfiguratiePontaj(ctx, c); err != nil {
		t.Fatal(err)
	}
	doc, err := m.s.Pregateste(ctx, Cerere{ModelID: "raport-pontaj-detaliat", An: 2026, Luna: 10, Limba: "ro", AngajatID: "a"}, momentFix)
	if err != nil {
		t.Fatal(err)
	}
	if len(doc.Coloane) != 45 {
		t.Fatal(len(doc.Coloane))
	}
	rez, _, err := datebaza.CalculeazaPontaj(ctx, acces.New(m.db), 2026, 10, nil)
	if err != nil {
		t.Fatal(err)
	}
	valori := map[string]string{}
	for i, col := range doc.Coloane {
		if strings.ContainsAny(col.Titlu, "\r\n") {
			t.Fatalf("separator de rand in titlul PDF: %q", col.Titlu)
		}
		valori[col.Cod] = doc.Randuri[0].Valori[i]
	}
	if valori["2026-10-23"] != "2" || valori["2026-10-24"] != "7" || valori["total_T"] != "9" || valori["total_ZNL"] != "7" || valori["total_CO"] != "2" || valori["2026-10-26"] != "CO" || valori["total_ore_garda"] != "" {
		t.Fatal(valori)
	}
	for _, r := range rez.Totaluri {
		if r.AngajatID == "a" {
			inRaport := map[string]bool{}
			for _, c := range calcul.ColoaneRapoarte() {
				inRaport[c] = true
			}
			for cod, v := range r.Valori {
				// Coloanele noi din D092 (OL, CVE, TOCN...) nu fac parte din raportul detaliat.
				if cod == "ore_norma" || cod == "ore_lucrate" || !inRaport[cod] {
					continue
				}
				// F08-T15: coloanele vechi neconfigurate (CEV...) arata coloana D092 echivalenta.
				asteptat := v
				if nou, ok := calcul.EchivalenteRapoarteD092[cod]; ok && v.Motiv == calcul.MotivRegulaNedefinita {
					asteptat = r.Valori[nou]
				}
				if valori["total_"+cod] != calcul.TextValoarePontaj(asteptat) {
					t.Fatal(cod, asteptat, valori)
				}
			}
		}
	}
	model := initiala(t, m, "raport-pontaj-detaliat")
	model.Continut.Coloane = []string{"angajat", "totaluri", "zile"}
	codEroare(t, Valideaza(model), "rapoarte.continut_invalid")
	var raw string
	if err = m.db.QueryRow(`SELECT valoare FROM pontaj_ciorne WHERE angajat_id='a' AND data='2026-10-23'`).Scan(&raw); err != nil || raw != "IN9" {
		t.Fatal(raw, err)
	}
}

func TestModeleInitialeReferinta(t *testing.T) {
	m := pregateste(t)
	c, err := m.s.Lista(context.Background())
	if err != nil {
		t.Fatal(err)
	}
	for _, d := range c.Modele {
		if err := Valideaza(d); err != nil {
			t.Fatal(err)
		}
	}
	date, err := json.MarshalIndent(c, "", "  ")
	if err != nil {
		t.Fatal(err)
	}
	cale := filepath.Join("testdata", "modele-v7.json")
	if *actualizeazaReferinte {
		if err := os.MkdirAll("testdata", 0700); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(cale, date, 0600); err != nil {
			t.Fatal(err)
		}
	}
	asteptat, err := os.ReadFile(cale)
	if err != nil {
		t.Fatal(err)
	}
	if !bytes.Equal(asteptat, date) {
		t.Fatal("modelele inițiale diferă de referință")
	}
}

func TestDefinitiiIndependentePersistenteSiConflicte(t *testing.T) {
	m := pregateste(t)
	ctx := context.Background()
	d := initiala(t, m, "raport-pontaj")
	originalFisa := initiala(t, m, "raport-fisa")
	d.Antet.Stanga = i18n.Text{"ro": "Unitate demo", "en": "Demo organisation"}
	d.Subsol.Dreapta = i18n.Text{"ro": "Semnătură demo"}
	d.Pagina.CodFormular = "F-04 / Ed. 2"
	d.Pagina.ZonaCodFormular = "centru"
	id, err := m.s.Salveaza(ctx, d)
	if err != nil || id != d.ID {
		t.Fatalf("salvare: %s %v", id, err)
	}
	_, err = m.s.Salveaza(ctx, d)
	codEroare(t, err, "rapoarte.conflict")
	actual := initiala(t, m, d.ID)
	if actual.Revizie != "2" || actual.Antet.Stanga["ro"] != "Unitate demo" || actual.Pagina.ZonaCodFormular != "centru" || actual.Pagina.CodFormular != "F-04 / Ed. 2" {
		t.Fatal("editare nepăstrată")
	}
	document, err := m.s.Pregateste(ctx, Cerere{ModelID: d.ID, Revizie: actual.Revizie, An: 2026, Luna: 10, Limba: "en"}, momentFix)
	if err != nil || document.Antet[0] != "Demo organisation" || document.Subsol[2] != "Semnătură demo" || document.Subsol[1] != "F-04 / Ed. 2" {
		t.Fatalf("componentele personalizate nu sunt folosite: %+v %v", document, err)
	}
	neschimbata := initiala(t, m, "raport-fisa")
	v1, _ := json.Marshal(originalFisa)
	v2, _ := json.Marshal(neschimbata)
	if !bytes.Equal(v1, v2) {
		t.Fatal("alt raport a fost schimbat")
	}
	actual.ID, actual.Revizie = "", ""
	actual.Denumire = i18n.Text{"ro": "Copie independentă"}
	copieID, err := m.s.Salveaza(ctx, actual)
	if err != nil || copieID == d.ID {
		t.Fatalf("duplicare: %s %v", copieID, err)
	}
	copie := initiala(t, m, copieID)
	copie.Activ = false
	if _, err := m.s.Salveaza(ctx, copie); err != nil {
		t.Fatal(err)
	}
	if err := m.db.Close(); err != nil {
		t.Fatal(err)
	}
	m.db, err = bd.Deschide(m.cale, m.cheie)
	if err != nil {
		t.Fatal(err)
	}
	m.s = Nou(m.db)
	if initiala(t, m, copieID).Activ || initiala(t, m, d.ID).Antet.Stanga["en"] != "Demo organisation" {
		t.Fatal("redeschidere incorectă")
	}
	_, err = m.s.Pregateste(ctx, Cerere{ModelID: copieID, An: 2026, Luna: 10, Limba: "ro"}, momentFix)
	codEroare(t, err, "rapoarte.inactiv")
}

func TestValidariDefinitiiSiJurnalAtomic(t *testing.T) {
	m := pregateste(t)
	for _, schimba := range []struct {
		cod    string
		aplica func(*Definitie)
	}{
		{"rapoarte.nume_invalid", func(d *Definitie) { d.Denumire = i18n.Text{} }},
		{"rapoarte.continut_invalid", func(d *Definitie) { d.Continut.Coloane = []string{"marca"} }},
		{"rapoarte.continut_invalid", func(d *Definitie) { d.Continut.Coloane = []string{"angajat", "angajat"} }},
		{"rapoarte.pagina_invalida", func(d *Definitie) { d.Pagina.MargineMM = 100 }},
		{"rapoarte.variabila_invalida", func(d *Definitie) { d.Antet.Stanga = i18n.Text{"ro": "{{executa_sql}}"} }},
		{"rapoarte.text_invalid", func(d *Definitie) { d.Subsol.Centru = i18n.Text{"ro": strings.Repeat("x", 1001)} }},
	} {
		d := initiala(t, m, "raport-pontaj")
		schimba.aplica(&d)
		codEroare(t, Valideaza(d), schimba.cod)
	}
	if _, err := m.db.Exec(`CREATE TRIGGER refuza_jurnal_raport BEFORE INSERT ON jurnal_modificari WHEN NEW.tabel='definitii_rapoarte' BEGIN SELECT RAISE(ABORT,'proba'); END`); err != nil {
		t.Fatal(err)
	}
	d := initiala(t, m, "raport-pontaj")
	d.Antet.Stanga = i18n.Text{"ro": "Nesalvat"}
	_, err := m.s.Salveaza(context.Background(), d)
	codEroare(t, err, "rapoarte.eroare")
	if initiala(t, m, d.ID).Revizie != "1" {
		t.Fatal("salvare parțială fără jurnal")
	}
}

func TestDateRaportFiltreCalendarSiAbsente(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	ctx := context.Background()
	c := Cerere{ModelID: "raport-pontaj", An: 2026, Luna: 10, Limba: "ro", SectieID: "s", DepartamentID: "d"}
	doc, err := m.s.Pregateste(ctx, c, momentFix)
	if err != nil {
		t.Fatal(err)
	}
	if len(doc.Randuri) != 2 || len(doc.Coloane) != 33 {
		t.Fatalf("dimensiuni: %d %d", len(doc.Randuri), len(doc.Coloane))
	}
	// F09-T30: absenta in zi libera (sambata 24) -> gol, marcat zi libera; in zi lucratoare (luni 26) -> codul.
	if doc.Randuri[0].Valori[24] != "9" || doc.Randuri[0].Valori[25] != "" || doc.Randuri[0].Culori[25] != CuloareZiLibera || doc.Randuri[0].Valori[27] != "CO" || doc.Randuri[0].Culori[27] != "ABSENTA" {
		t.Fatalf("coduri/absențe: %q %q", doc.Randuri[0].Valori, doc.Randuri[0].Culori)
	}
	if !strings.Contains(doc.Metadate, versiune.Aplicatie) || !strings.Contains(doc.Nota, "fără calcul") {
		t.Fatal("lipsesc versiunile sau statutul de schiță")
	}
	c.An, c.Luna = 2028, 2
	c.AngajatID = "a"
	doc, err = m.s.Pregateste(ctx, c, momentFix)
	if err != nil || len(doc.Coloane) != 31 || doc.Randuri[0].Valori[30] != "9" {
		t.Fatalf("an bisect: %+v %v", doc, err)
	}
	c.ModelID, c.An, c.Luna = "raport-absente", 2026, 10
	doc, err = m.s.Pregateste(ctx, c, momentFix)
	if err != nil || len(doc.Randuri) != 2 || doc.Randuri[0].Valori[3] != "CO" || doc.Randuri[1].Valori[0] != "26.10.2026" {
		t.Fatalf("absențe active/an: %+v %v", doc, err)
	}
	c.ModelID, c.AngajatID = "raport-fisa", ""
	_, err = m.s.Pregateste(ctx, c, momentFix)
	codEroare(t, err, "rapoarte.alege_angajat")
	c.AngajatID, c.Revizie = "a", "veche"
	_, err = m.s.Pregateste(ctx, c, momentFix)
	codEroare(t, err, "rapoarte.conflict")
}

func TestReferinteRapoarte(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	for _, id := range []string{"raport-pontaj", "raport-fisa", "raport-absente", "raport-pontaj-detaliat", "raport-garzi"} {
		t.Run(id, func(t *testing.T) {
			c := Cerere{ModelID: id, An: 2026, Luna: 10, Limba: "ro"}
			if id == "raport-fisa" {
				c.AngajatID = "a"
			}
			doc, err := m.s.Pregateste(context.Background(), c, momentFix)
			if err != nil {
				t.Fatal(err)
			}
			doc.Metadate = strings.ReplaceAll(doc.Metadate, versiune.Aplicatie, "<aplicatie>")
			// Din F09-T23 se compara doar documentul; structura PDF a motorului vechi
			// (maroto) din fisierele de referinta nu mai exista.
			referinta, err := json.MarshalIndent(doc, "", "  ")
			if err != nil {
				t.Fatal(err)
			}
			v := strconv.Itoa(doc.VersiuneRaport)
			cale := filepath.Join("testdata", id+"-v"+v+".json")
			if *actualizeazaReferinte {
				if err := os.MkdirAll("testdata", 0700); err != nil {
					t.Fatal(err)
				}
				continut, _ := json.MarshalIndent(struct {
					Document json.RawMessage `json:"document"`
				}{referinta}, "", "  ")
				if err := os.WriteFile(cale, continut, 0600); err != nil {
					t.Fatal(err)
				}
			}
			brut, err := os.ReadFile(cale)
			if err != nil {
				t.Fatal(err)
			}
			var fisier struct {
				Document json.RawMessage `json:"document"`
			}
			if err := json.Unmarshal(brut, &fisier); err != nil {
				t.Fatal(err)
			}
			var asteptat, primit any
			_ = json.Unmarshal(fisier.Document, &asteptat)
			_ = json.Unmarshal(referinta, &primit)
			if !reflect.DeepEqual(asteptat, primit) {
				t.Fatalf("raportul diferă de referință; verifică schimbarea și versiunea raportului: %s", cale)
			}
		})
	}
}
