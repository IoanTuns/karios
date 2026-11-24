package rapoarte

import (
	"bytes"
	"context"
	"encoding/json"
	"github.com/xuri/excelize/v2"
	"math"
	"pontix/internal/i18n"
	"reflect"
	"strings"
	"testing"
)

func logic(v bool) *bool { return &v }
func TestEditareCopieAtomicaCuIstoricSiExport(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	ctx := context.Background()
	for _, limba := range []string{"ro", "en"} {
		d, e := m.s.Pregateste(ctx, Cerere{ModelID: "raport-pontaj", An: 2026, Luna: 10, Limba: limba}, momentFix)
		if e != nil {
			t.Fatal(e)
		}
		k := "celula:0:" + d.Coloane[0].Cod
		veche := d.Randuri[0].Valori[0]
		d.Stiluri = map[string]StilText{k: {Aldin: logic(false)}}
		modificari := []EditareTextRaport{{Cheie: k, Text: "=2+2", Stil: &StilText{Aldin: logic(true), Cursiv: logic(true), FontPT: 14, Aliniere: "R"}}, {Cheie: "antet_centru", Text: "Unitate demonstrativa"}, {Cheie: "eticheta:" + d.Coloane[0].Cod, Text: "Eticheta proprie"}}
		n, e := EditeazaDocument(d, modificari, "Operator demo", momentFix)
		if e != nil {
			t.Fatal(e)
		}
		if !n.Personalizat || !strings.Contains(n.Metadate, "Operator demo") || n.Randuri[0].Valori[0] != "=2+2" || d.Randuri[0].Valori[0] != veche || d.Antet[1] == n.Antet[1] || *d.Stiluri[k].Aldin {
			t.Fatal("copie/istoric incorect")
		}
		x, e := GenereazaExcel(n)
		if e != nil {
			t.Fatal(e)
		}
		f, e := excelize.OpenReader(bytes.NewReader(x))
		if e != nil {
			t.Fatal(e)
		}
		foaie := f.GetSheetName(0)
		v, _ := f.GetCellValue(foaie, "A5")
		formula, _ := f.GetCellFormula(foaie, "A5")
		id, _ := f.GetCellStyle(foaie, "A5")
		s, _ := f.GetStyle(id)
		f.Close()
		if v != "=2+2" || formula != "" || !s.Font.Bold || !s.Font.Italic || s.Font.Size != 14 || s.Alignment.Horizontal != "right" {
			t.Fatal(v, formula, s)
		}
		if e := m.s.JurnalPersonalizare(ctx, "token-demo", d, n, modificari, momentFix); e != nil {
			t.Fatal(e)
		}
		var inainte, dupa string
		if e := m.db.QueryRow("SELECT valoare_veche,valoare_noua FROM jurnal_modificari WHERE tabel='rapoarte_personalizate' ORDER BY id DESC LIMIT 1").Scan(&inainte, &dupa); e != nil {
			t.Fatal(e)
		}
		var a, b struct {
			Modificari []struct {
				Text string
				Stil *StilText
			}
		}
		json.Unmarshal([]byte(inainte), &a)
		json.Unmarshal([]byte(dupa), &b)
		if a.Modificari[0].Text != veche || b.Modificari[0].Text != "=2+2" || *a.Modificari[0].Stil.Aldin || !*b.Modificari[0].Stil.Aldin {
			t.Fatal("jurnal incorect", inainte, dupa)
		}
		for _, bad := range [][]EditareTextRaport{{{Cheie: "metadate", Text: "fals"}}, {{Cheie: "celula:-1:x", Text: "x"}}, {{Cheie: k, Text: "ok"}, {Cheie: k, Text: "duplicat"}}, {{Cheie: k, Text: "x", Stil: &StilText{FontPT: math.NaN()}}}, {{Cheie: k, Text: strings.Repeat("x", 4001)}}} {
			if _, e := EditeazaDocument(d, bad, "demo", momentFix); e == nil {
				t.Fatal("patch invalid acceptat", bad)
			}
		}
	}
}
func TestPrezentarePersistentaEticheteStiluri(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	ctx := context.Background()
	d := initiala(t, m, "raport-pontaj")
	d.Continut.Prezentare = &PrezentareRaport{Stiluri: map[string]StilText{"antet_centru": {FontPT: 14, Aldin: logic(true), Cursiv: logic(true), Aliniere: "C"}}, Etichete: map[string]i18n.Text{"angajat": {"ro": "Nume si prenume", "en": "Full name"}}}
	id, e := m.s.Salveaza(ctx, d)
	if e != nil {
		t.Fatal(e)
	}
	d = initiala(t, m, id)
	if d.Continut.Prezentare.Stiluri["antet_centru"].FontPT != 14 {
		t.Fatal("stil pierdut")
	}
	for _, limba := range []string{"ro", "en"} {
		doc, e := m.s.Pregateste(ctx, Cerere{ModelID: id, An: 2026, Luna: 10, Limba: limba}, momentFix)
		if e != nil {
			t.Fatal(e)
		}
		if doc.Coloane[0].Titlu != d.Continut.Prezentare.Etichete["angajat"].In(i18n.Limba(limba)) {
			t.Fatal(doc.Coloane)
		}
	}
	d.Continut.Prezentare.Stiluri["antet_centru"] = StilText{FontPT: 5}
	if _, e := m.s.Salveaza(ctx, d); e == nil {
		t.Fatal("marime invalida acceptata")
	}
}
func TestGarziExtindereCalendarBoldSiTotalLunarNeschimbat(t *testing.T) {
	m := pregateste(t)
	dateGarziDetaliat(t, m)
	ctx := context.Background()
	for _, zi := range []string{"2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01"} {
		_, e := m.db.Exec(`INSERT INTO planificare(id,angajat_id,data,schimb_id,sectiune,creat_la,modificat_la) SELECT ?, 'g', ?, id,'GARZI','x','x' FROM tipuri_schimb WHERE cod='G24'`, zi, zi)
		if e != nil {
			t.Fatal(e)
		}
	}
	d := modelFlexTest()
	f := d.Continut.Flexibil
	f.SQL = "SELECT data AS data_calendar,ore FROM garzi WHERE data>=:de_la AND data<:pana_la ORDER BY data"
	f.ColoanaData = "data_calendar"
	f.BoldWeekend = true
	f.BoldSarbatori = true
	f.Ascunse = []string{"data_calendar"}
	for _, luna := range []int{11, 12} {
		c := Cerere{An: 2026, Luna: luna, Limba: "ro", AngajatID: "g"}
		var normal, extins Document
		for _, extinde := range []bool{false, true} {
			f.ExtindeZileLibere = extinde
			x, e := m.s.PrevizualizeazaFlexibil(ctx, d, c, momentFix)
			if e != nil {
				t.Fatal(e)
			}
			if extinde {
				extins = x
			} else {
				normal = x
			}
		}
		if len(extins.Randuri) != 4 || len(extins.Coloane) != 1 {
			t.Fatal("interval/hide", luna, extins.Randuri)
		}
		for _, r := range extins.Randuri {
			if !r.Aldin {
				t.Fatal("zi libera fara bold", luna, r)
			}
		}
		if (luna == 11 && len(normal.Randuri) != 3) || (luna == 12 && len(normal.Randuri) != 1) {
			t.Fatal("interval implicit schimbat", luna, normal.Randuri)
		}
		sql := f.SQL
		ascunse := f.Ascunse
		f.SQL = "SELECT total_ore_garda,total_ore_cf_contract FROM lunar"
		f.Ascunse = nil
		f.BoldWeekend = false
		f.BoldSarbatori = false
		f.ExtindeZileLibere = false
		a, e := m.s.PrevizualizeazaFlexibil(ctx, d, c, momentFix)
		if e != nil {
			t.Fatal(e)
		}
		f.ExtindeZileLibere = true
		b, e := m.s.PrevizualizeazaFlexibil(ctx, d, c, momentFix)
		if e != nil || !reflect.DeepEqual(a.Randuri, b.Randuri) {
			t.Fatal("totalul lunar schimbat", a.Randuri, b.Randuri, e)
		}
		f.SQL = sql
		f.Ascunse = ascunse
		f.BoldWeekend = true
		f.BoldSarbatori = true
	}
	// O bifă explicit debifată trebuie păstrată la salvare ?i trebuie s?
	// aib? prioritate față de opțiunea comună a modelului vechi.
	for _, caz := range []struct {
		luna, randuri  int
		inceput, final *bool
	}{
		{11, 3, nil, logic(false)},
		{11, 4, logic(false), nil},
		{12, 1, logic(false), nil},
		{12, 4, nil, logic(false)},
	} {
		f.ExtindeZileLibereInceput = caz.inceput
		f.ExtindeZileLibereFinal = caz.final
		date, err := json.Marshal(d)
		if err != nil {
			t.Fatal(err)
		}
		var reincarcat Definitie
		if err := json.Unmarshal(date, &reincarcat); err != nil {
			t.Fatal(err)
		}
		x, err := m.s.PrevizualizeazaFlexibil(ctx, reincarcat, Cerere{An: 2026, Luna: caz.luna, Limba: "ro", AngajatID: "g"}, momentFix)
		if err != nil || len(x.Randuri) != caz.randuri {
			t.Fatalf("luna %d: %d rânduri, așteptate %d, eroare %v", caz.luna, len(x.Randuri), caz.randuri, err)
		}
	}
	f.ColoanaData = "ore"
	if _, e := m.s.PrevizualizeazaFlexibil(ctx, d, Cerere{An: 2026, Luna: 11, Limba: "ro"}, momentFix); e == nil {
		t.Fatal("data invalida acceptata")
	}
}

func TestRaportFlexibilSarbatoriLaTrecereaDintreAni(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	for _, zi := range []string{"2027-01-01", "2027-01-02", "2027-01-06"} {
		if _, err := m.db.Exec(`INSERT INTO sarbatori (data, denumire, creat_la, modificat_la) VALUES (?, '{"ro":"Sărbătoare de test"}', 'x', 'x')`, zi); err != nil {
			t.Fatal(err)
		}
	}
	d := modelFlexTest()
	f := d.Continut.Flexibil
	f.SQL = "SELECT data FROM calendar WHERE data >= :de_la AND data < :pana_la AND data >= '2026-12-31' ORDER BY data"
	cerere := Cerere{An: 2026, Luna: 12, Limba: "ro"}
	for _, caz := range []struct {
		extinde  bool
		asteptat []string
	}{
		{false, []string{"2026-12-31"}},
		{true, []string{"2026-12-31", "01.01.2027 · lună vecină", "02.01.2027 · lună vecină", "03.01.2027 · lună vecină"}},
	} {
		f.ExtindeZileLibereFinal = logic(caz.extinde)
		doc, err := m.s.PrevizualizeazaFlexibil(context.Background(), d, cerere, momentFix)
		if err != nil {
			t.Fatal(err)
		}
		ultima := "2026-12-31"
		if caz.extinde {
			ultima = "2027-01-03"
		}
		asteptat := IntervalPrevizualizare{DeLa: "2026-12-01", PanaLa: ultima, RanduriDeLa: "2026-12-31", RanduriPanaLa: ultima}
		if doc.Interval == nil || *doc.Interval != asteptat || len(doc.TimpiMS) != 2 {
			t.Fatalf("interval %+v sau timpi %+v neașteptați", doc.Interval, doc.TimpiMS)
		}
		date := make([]string, 0, len(doc.Randuri))
		for i := range doc.Randuri {
			date = append(date, valoriRand(doc, i)["data"])
		}
		if !reflect.DeepEqual(date, caz.asteptat) {
			t.Fatalf("datele %v, așteptate %v", date, caz.asteptat)
		}
		if caz.extinde {
			continut, err := GenereazaExcel(doc)
			if err != nil {
				t.Fatal(err)
			}
			registru, err := excelize.OpenReader(bytes.NewReader(continut))
			if err != nil {
				t.Fatal(err)
			}
			defer registru.Close()
			valoare, err := registru.GetCellValue(registru.GetSheetName(0), "A6")
			if err != nil || valoare != caz.asteptat[1] {
				t.Fatalf("data în Excel %q, eroare %v", valoare, err)
			}
		}
	}
}

func TestTimpiRaportFlexibilCuRanduriFictive(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	d := modelFlexTest()
	d.Continut.Flexibil.SQL = "SELECT c.data, a.angajat, a.marca FROM calendar c CROSS JOIN angajati a CROSS JOIN calendar repetitie LIMIT 300"
	doc, err := m.s.PrevizualizeazaFlexibil(context.Background(), d, Cerere{An: 2026, Luna: 12, Limba: "ro"}, momentFix)
	if err != nil || len(doc.Randuri) != 300 || len(doc.TimpiMS) != 2 {
		t.Fatalf("rânduri %d, timpi %+v, eroare %v", len(doc.Randuri), doc.TimpiMS, err)
	}
	t.Logf("%d rânduri fictive, pregătire %d ms, SQL %d ms", len(doc.Randuri), doc.TimpiMS["date"], doc.TimpiMS["sql"])
}
