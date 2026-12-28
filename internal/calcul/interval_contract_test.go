package calcul

import "testing"

func TestIntervalContractInclusiv(t *testing.T) {
	i := IntervalContract{"2026-10-15", "2026-10-15"}
	if !i.Contine(i.Inceput) || i.Contine("2026-10-14") || i.Contine("2026-10-16") || i.Intersecteaza("2026-11-01", "2026-11-30") {
		t.Fatal(i)
	}
	c := ConfiguratiePontajInitiala()
	norma := int64(420)
	c.Norme = map[string]*int64{"a": &norma}
	c.Intervale = map[string]IntervalContract{"a": i}
	r, err := CalculeazaPontaj("2026-10-01", "2026-10-31", c, nil, []IntrarePontaj{{AngajatID: "a", Data: "2026-10-14", Valoare: "7"}, {AngajatID: "a", Data: "2026-10-15", Valoare: "7"}}, nil)
	if err != nil || len(r.Celule) != 1 || r.Celule[0].Data != i.Inceput {
		t.Fatalf("%v %+v", err, r.Celule)
	}
}
