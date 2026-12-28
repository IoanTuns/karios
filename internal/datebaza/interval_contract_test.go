package datebaza

import (
	"context"
	"testing"
)

func TestIntervalContractPontajSiSold(t *testing.T) {
	m := pregateste(t)
	ctx := context.Background()
	a := angajatTest("INTERVAL")
	for _, i := range [][2]string{{"", ""}, {"2026-02-29", ""}, {"2026-10-15", "2026-10-14"}, {"2026-10-15", "2026-11-31"}} {
		a.InceputContract, a.SfarsitContract = i[0], i[1]
		verificaCod(t, m.serviciu.SalveazaAngajat(ctx, a), "date.interval_contract_invalid")
	}
	a.InceputContract, a.SfarsitContract = "2026-10-15", "2026-11-02"
	if err := m.serviciu.SalveazaAngajat(ctx, a); err != nil {
		t.Fatal(err)
	}
	a = citeste(t, m.serviciu).Angajati[0]
	if a.InceputContract != "2026-10-15" || a.SfarsitContract != "2026-11-02" {
		t.Fatal(a)
	}
	for _, x := range []struct {
		luna   int
		cod    string
		minute int64
	}{{10, "L_INCEPUT", 0}, {10, "ore_lucratoare", 12 * 420}, {11, "L_INCEPUT", -12 * 420}, {11, "ore_lucratoare", 420}} {
		v := valoareSoldTest(t, m, a.ID, 2026, x.luna, x.cod)
		if !v.Definita || v.Sutimi != x.minute*100 {
			t.Fatalf("%+v: %+v", x, v)
		}
	}
	for _, zi := range []string{"2026-10-14", "2026-10-15"} {
		err := m.serviciu.SalveazaSchita(ctx, 2026, 10, []CelulaSchita{{AngajatID: a.ID, Data: zi, Valoare: "7"}})
		if zi < a.InceputContract {
			verificaCod(t, err, "planificare.motiv_in_afara_contractului")
		} else if err != nil {
			t.Fatal(err)
		}
	}
	a.SfarsitContract = ""
	if err := m.serviciu.SalveazaAngajat(ctx, a); err != nil {
		t.Fatal(err)
	}
	if citeste(t, m.serviciu).Angajati[0].SfarsitContract != "" {
		t.Fatal("sfârșitul nu a fost eliminat")
	}
}
func TestPlanificareDupaContract(t *testing.T) {
	m, id, schimburi := mediuPlanificare(t)
	ctx := context.Background()
	a := citeste(t, m.serviciu).Angajati[0]
	a.SfarsitContract = "2026-10-15"
	if err := m.serviciu.SalveazaAngajat(ctx, a); err != nil {
		t.Fatal(err)
	}
	err := m.serviciu.SalveazaPlanificare(ctx, 2026, 10, []PozitiePlanificare{{AngajatID: id, Data: "2026-10-16", SchimbID: schimburi["G24"], Sectiune: "GARZI", Activ: true}})
	verificaCod(t, err, "planificare.motiv_in_afara_contractului")
}

func TestImportIntervalContract(t *testing.T) {
	m := pregateste(t)
	ctx := context.Background()
	csv := "Nume;Prenume;Marca;Inceput_Contract;Sfarsit_Contract\nDemo;Test;AA;15.10.2026;2026-10-15\nDemo;Test;BB;;\n"
	analiza, err := m.serviciu.AnalizeazaImportAngajati(ctx, []byte(csv), "demo.csv")
	if err != nil || analiza.TotalValide != 1 || analiza.TotalInvalide != 1 {
		t.Fatalf("%v %+v", err, analiza)
	}
	if _, err = m.serviciu.ExecutaImportAngajati(ctx, analiza.Randuri, false); err != nil {
		t.Fatal(err)
	}
	a := citeste(t, m.serviciu).Angajati[0]
	if a.InceputContract != "2026-10-15" || a.SfarsitContract != a.InceputContract {
		t.Fatal(a)
	}
	if v := valoareSoldTest(t, m, a.ID, 2026, 10, "ore_lucratoare"); !v.Definita || v.Sutimi != 42000 {
		t.Fatal(v)
	}
}
