package rapoarte

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"pontix/internal/bd/acces"
	"strings"
	"testing"
	"time"
)

func TestPontajIntervalSQL(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	for _, sql := range []string{
		`INSERT INTO grupuri_profesionale VALUES('as','{"ro":"Asistenti"}',1,'x',1),('med','{"ro":"Medici"}',1,'x',2)`,
		`INSERT INTO functii(id,denumire,activ,modificat_la,grup_id,conducere) VALUES('as','{"ro":"Asistent"}',1,'x','as',0),('med','{"ro":"Medic"}',1,'x','med',0)`,
		`INSERT INTO angajati_functii VALUES('a','as'),('b','med')`,
		`INSERT INTO pontaj_ciorne(angajat_id,data,valoare,modificat_la) VALUES('a','2026-10-31','Z7','x'),('a','2026-11-30','N9','x'),('a','2026-12-01','Z7','x')`,
		`INSERT INTO sarbatori(data,denumire,creat_la,modificat_la) VALUES('2026-12-31','{"ro":"Liber fictiv test"}','x','x'),('2027-01-01','{"ro":"Liber fictiv test"}','x','x')`,
	} {
		if _, e := m.db.Exec(sql); e != nil {
			t.Fatal(e)
		}
	}
	script, e := os.ReadFile("../../docs/exemple/pontaj-asistenti-interval.sql")
	if e != nil {
		t.Fatal(e)
	}
	d := modelFlexTest()
	d.Continut.Flexibil.SQL = string(script)
	d.Continut.Flexibil.Ascunse = []string{"rand", "grup"}
	d.Continut.Flexibil.ExtindeZileLibere = true
	d.Pagina = Pagina{Format: "A3", Orientare: "PEISAJ", MargineMM: 10, FontPT: 6}
	d.Continut.Flexibil.ModAspect = ModPdfme
	d.Continut.Flexibil.Sablon = SablonDinColoane(nil, d.Pagina, OptiuniSablon{TitluriDinRaport: true})
	for _, caz := range []struct {
		an, luna      int
		prima, ultima string
		nr            int
	}{
		{2026, 11, "31.10.2026", "01.12.2026", 32},
		{2026, 12, "28.11.2026", "03.01.2027", 37},
		{2028, 2, "01.02.2028", "29.02.2028", 29},
		{2027, 1, "31.12.2026", "31.01.2027", 32},
	} {
		c := Cerere{An: caz.an, Luna: caz.luna, Limba: "ro", GrupID: "as"}
		doc, err := m.s.PrevizualizeazaFlexibil(context.Background(), d, c, momentFix)
		if err != nil {
			t.Fatal(err)
		}
		if len(doc.Coloane) != caz.nr+2 || strings.ReplaceAll(doc.Coloane[2].Titlu, "\n", "") != caz.prima || strings.ReplaceAll(doc.Coloane[len(doc.Coloane)-1].Titlu, "\n", "") != caz.ultima {
			t.Fatalf("interval %d/%d: %+v", caz.an, caz.luna, doc.Coloane)
		}
		if len(doc.Randuri) != 1 || doc.Randuri[0].Valori[1] != "DEMO-R01" {
			t.Fatal("filtrul profesional", doc.Randuri)
		}
		intrari, err := DatePdfme(doc)
		if err != nil {
			t.Fatal(err)
		}
		sablonAdaptat, err := SablonPentruDocument(doc)
		if err != nil {
			t.Fatal(err)
		}
		var sablon struct {
			Schemas [][]struct {
				Type   string    `json:"type"`
				Latimi []float64 `json:"headWidthPercentages"`
			} `json:"schemas"`
		}
		if err = json.Unmarshal([]byte(sablonAdaptat), &sablon); err != nil {
			t.Fatal(err)
		}
		for _, pg := range sablon.Schemas {
			for _, el := range pg {
				if el.Type == "table" && (len(el.Latimi) != len(doc.Coloane) || el.Latimi[0] <= el.Latimi[len(el.Latimi)-1]*5) {
					t.Fatal("latimea numelui in grila adaptiva", el.Latimi)
				}
			}
		}
		if *directorDemo != "" && caz.luna == 11 {
			sablon, err := SablonPentruDocument(doc)
			if err != nil {
				t.Fatal(err)
			}
			continut, err := json.Marshal(map[string]any{"sablon": json.RawMessage(sablon), "intrari": intrari, "fonturi": FonturiPdfme()})
			if err != nil {
				t.Fatal(err)
			}
			if err = os.MkdirAll(*directorDemo, 0700); err != nil {
				t.Fatal(err)
			}
			if err = os.WriteFile(filepath.Join(*directorDemo, "pontaj-interval.json"), continut, 0600); err != nil {
				t.Fatal(err)
			}
		}
		// Fiecare celula este identica valorii raportului lunar, inclusiv culorile.
		referinte := map[string]Document{}
		for j := 2; j < len(doc.Coloane); j++ {
			zi, err := time.Parse("02.01.2006", strings.ReplaceAll(doc.Coloane[j].Titlu, "\n", ""))
			if err != nil {
				t.Fatal(err)
			}
			cheie := zi.Format("2006-01")
			ref, ok := referinte[cheie]
			if !ok {
				model := definitieStandard("PONTAJ_LUNAR")
				cerere := c
				cerere.An = zi.Year()
				cerere.Luna = int(zi.Month())
				tx, err := m.db.BeginTx(context.Background(), nil)
				if err != nil {
					t.Fatal(err)
				}
				ref, err = pregatesteStandard(context.Background(), tx, acces.New(tx), model, cerere, momentFix)
				tx.Rollback()
				if err != nil {
					t.Fatal(err)
				}
				referinte[cheie] = ref
			}
			for k, col := range ref.Coloane {
				if col.Cod != zi.Format(time.DateOnly) {
					continue
				}
				for ri, r := range ref.Randuri {
					if r.Grup {
						continue
					}
					if valoriRand(ref, ri)["marca"] != "DEMO-R01" {
						continue
					}
					if r.Valori[k] != doc.Randuri[0].Valori[j] || r.Culori[k] != doc.Randuri[0].Culori[j] {
						t.Fatalf("celula %s nu corespunde pontajului", col.Cod)
					}
				}
			}
		}
	}
	d.Continut.Flexibil.ExtindeZileLibere = false
	doc, err := m.s.PrevizualizeazaFlexibil(context.Background(), d, Cerere{An: 2026, Luna: 11, Limba: "ro", GrupID: "as"}, momentFix)
	if err != nil {
		t.Fatal(err)
	}
	if len(doc.Coloane) != 32 || strings.ReplaceAll(doc.Coloane[2].Titlu, "\n", "") != "01.11.2026" || strings.ReplaceAll(doc.Coloane[31].Titlu, "\n", "") != "30.11.2026" {
		t.Fatal("intervalul neextins", doc.Coloane)
	}
}
