package datebaza

import (
	"context"
	"testing"

	"pontix/internal/ai"
)

func TestPlanAIVerificaSiPlanificareaSeparata(t *testing.T) {
	m, id, _ := mediuPlanificare(t)
	ctx := CuAsistentAI(context.Background())
	date := citeste(t, m.serviciu)
	i := ai.IntentiePlan{Selectie: ai.SelectiePlan{Tip: "persoane", Marci: []string{date.Angajati[0].Marca}}, DeLa: "2026-10-30", PanaLa: "2026-11-02", CodSchimb: "G24", FiltruZile: "lucratoare", ModExistente: "pastreaza"}
	p, err := m.serviciu.PregatestePlanAI(ctx, i)
	if err != nil {
		t.Fatal(err)
	}
	if p.Noi != 2 {
		t.Fatalf("plan: %+v", p)
	}
	rez, err := m.serviciu.AplicaPlanAI(ctx, i, p.Token)
	if err != nil {
		t.Fatal(err)
	}
	if rez.Aplicate != 2 {
		t.Fatalf("aplicate: %d", rez.Aplicate)
	}
	for _, luna := range []int{10, 11} {
		p, err := m.serviciu.CitestePlanificare(ctx, 2026, luna)
		if err != nil {
			t.Fatal(err)
		}
		if len(p.Pozitii) != 1 || p.Pozitii[0].AngajatID != id || !p.Pozitii[0].Activ {
			t.Fatalf("planificare luna %d: %+v", luna, p)
		}
	}
}

func TestPlanAIFaraPontajPeFiecareLuna(t *testing.T) {
	m, id, _ := mediuPlanificare(t)
	ctx := context.Background()
	if err := m.serviciu.SalveazaSchita(ctx, 2026, 10, []CelulaSchita{{AngajatID: id, Data: "2026-10-01", Valoare: "G24"}}); err != nil {
		t.Fatal(err)
	}
	i := ai.IntentiePlan{Selectie: ai.SelectiePlan{Tip: "toti", FaraPontaj: true}, DeLa: "2026-10-30", PanaLa: "2026-11-02", CodSchimb: "G24", FiltruZile: "lucratoare", ModExistente: "pastreaza"}
	p, err := m.serviciu.PregatestePlanAI(ctx, i)
	if err != nil {
		t.Fatal(err)
	}
	if p.Noi != 1 || p.Blocate != 1 || p.Randuri[0].Motiv != "fara_pontaj" || p.Randuri[1].Data != "2026-11-02" {
		t.Fatalf("plan: %+v", p)
	}
}

func TestStergereAIPrevizualizareSiPlanExpirat(t *testing.T) {
	m, id, _ := mediuPlanificare(t)
	ctx := CuAsistentAI(context.Background())
	marca := citeste(t, m.serviciu).Angajati[0].Marca
	const prima, alta = "2026-10-01", "2026-10-02"
	if err := m.serviciu.SalveazaSchita(ctx, 2026, 10, []CelulaSchita{
		{AngajatID: id, Data: prima, Valoare: "G24"}, {AngajatID: id, Data: alta, Valoare: "G24"},
	}); err != nil {
		t.Fatal(err)
	}
	cerere := ai.IntentiePlan{Selectie: ai.SelectiePlan{Tip: "persoane", Marci: []string{marca}}, DeLa: prima, PanaLa: alta,
		FiltruZile: "toate", ModExistente: "inlocuieste", ZileStergere: []string{prima}}
	plan, err := m.serviciu.PregatestePlanAI(ctx, cerere)
	if err != nil || len(plan.Randuri) != 1 || plan.Inlocuiri != 1 || plan.Randuri[0].Inainte != "G24" || plan.Randuri[0].Dupa != "" {
		t.Fatalf("previzualizare: %+v, %v", plan, err)
	}
	if _, err := m.serviciu.AplicaPlanAI(ctx, cerere, ""); err == nil {
		t.Fatal("stergere acceptata fara token")
	}
	if err := m.serviciu.SalveazaSchita(ctx, 2026, 10, []CelulaSchita{{AngajatID: id, Data: prima, Valoare: "8", Revizie: plan.Randuri[0].Revizie}}); err != nil {
		t.Fatal(err)
	}
	if _, err := m.serviciu.AplicaPlanAI(ctx, cerere, plan.Token); err == nil {
		t.Fatal("stergere acceptata cu token expirat")
	}
	plan, err = m.serviciu.PregatestePlanAI(ctx, cerere)
	if err != nil || plan.Randuri[0].Inainte != "8" {
		t.Fatalf("revizuire: %+v, %v", plan, err)
	}
	rezultat, err := m.serviciu.AplicaPlanAI(ctx, cerere, plan.Token)
	if err != nil || rezultat.Aplicate != 1 || rezultat.OperatieID == "" {
		t.Fatalf("aplicare: %+v, %v", rezultat, err)
	}
	schita, err := m.serviciu.CitesteSchita(ctx, 2026, 10)
	if err != nil {
		t.Fatal(err)
	}
	valori := map[string]string{}
	for _, celula := range schita.Celule {
		if celula.AngajatID == id {
			valori[celula.Data] = celula.Valoare
		}
	}
	if valori[prima] != "" || valori[alta] != "G24" {
		t.Fatalf("valori finale: %+v", valori)
	}
	anulare, err := m.serviciu.PrevizualizeazaAnulareAI(ctx)
	if err != nil || anulare.OperatieID != rezultat.OperatieID || anulare.Conflicte != 0 {
		t.Fatalf("previzualizare anulare: %+v, %v", anulare, err)
	}
	anulare, err = m.serviciu.AnuleazaUltimaOperatieAI(ctx, anulare.Token)
	if err != nil || !anulare.Anulata || len(anulare.Randuri) != 1 || anulare.Randuri[0].Restaurat != "8" {
		t.Fatalf("anulare: %+v, %v", anulare, err)
	}
}
