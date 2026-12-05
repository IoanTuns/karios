package rapoarte

import (
	"context"
	"reflect"
	"testing"
)

func TestPrezentareFlexibilaPeModel(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	d := modelFlexTest()
	f := d.Continut.Flexibil
	f.SQL = `SELECT 'Medici' AS angajat, '' AS marca, 1 AS grup, '0' AS total_T, 0 AS suplimentar, NULL AS lipsa
		UNION ALL SELECT 'Persoana B', '002', 0, '0,00', 0.0, NULL
		UNION ALL SELECT 'Persoana A', '001', 0, '2', 4, NULL
		ORDER BY grup DESC, marca DESC`
	f.Ascunse = []string{"grup"}
	f.ColoaneZeroSQL = []string{"suplimentar"}
	f.Calculate = []ColoanaCalculata{
		{Cod: "calculat", Unitate: "ORE", Mod: "FORMULA", Expresie: "0", Activ: true},
		{Cod: "derivat", Unitate: "ORE", Mod: "FORMULA", Expresie: "calculat+2", Activ: true},
	}
	c := Cerere{An: 2026, Luna: 12, Limba: "ro"}
	vechi, err := m.s.PrevizualizeazaFlexibil(context.Background(), d, c, momentFix)
	if err != nil {
		t.Fatal(err)
	}
	if vechi.Coloane[0].Cod != "angajat" || vechi.Randuri[0].Valori[2] != "0" || vechi.Randuri[1].Valori[5] != "0" {
		t.Fatalf("afisarea modelului anterior: %+v", vechi.Randuri)
	}
	f.ZerouriGoale, f.NumeroteazaRanduri = true, true
	doc, err := m.s.PrevizualizeazaFlexibil(context.Background(), d, c, momentFix)
	if err != nil {
		t.Fatal(err)
	}
	if doc.Coloane[0].Cod != "nr_crt" || doc.Coloane[0].Titlu != "Nr. crt." || doc.VariabileRaport["luna_nume"] != "decembrie" || doc.VariabileRaport["luna_an"] != "decembrie 2026" {
		t.Fatalf("antet: %+v, %+v", doc.Coloane, doc.VariabileRaport)
	}
	asteptate := [][]string{
		{"", "Medici", "", "", "", "—", "", "2"},
		{"1", "Persoana B", "002", "", "", "—", "", "2"},
		{"2", "Persoana A", "001", "2", "4", "—", "", "2"},
	}
	for i, v := range asteptate {
		if !reflect.DeepEqual(doc.Randuri[i].Valori, v) {
			t.Errorf("rand %d: %+v, asteptat %+v", i, doc.Randuri[i].Valori, v)
		}
	}
}

func TestLunaFlexibilaFaraRanduri(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	d := modelFlexTest()
	d.Continut.Flexibil.SQL = `SELECT angajat FROM angajati WHERE 1 = 0`
	c := Cerere{An: 2026, Luna: 12, Limba: "en"}
	doc, err := m.s.PrevizualizeazaFlexibil(context.Background(), d, c, momentFix)
	if err != nil {
		t.Fatal(err)
	}
	if len(doc.Randuri) != 0 || doc.VariabileRaport["luna"] != "12" || doc.VariabileRaport["luna_nume"] != "December" || doc.VariabileRaport["luna_an"] != "December 2026" {
		t.Fatalf("luna fara randuri: %+v", doc.VariabileRaport)
	}
}
