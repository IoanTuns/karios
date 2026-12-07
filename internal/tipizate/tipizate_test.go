package tipizate

import (
	"context"
	"crypto/rand"
	"path/filepath"
	"testing"

	"pontix/internal/bd"
)

func deschideTest(t *testing.T) *Serviciu {
	t.Helper()
	cheie := make([]byte, bd.LungimeCheie)
	if _, err := rand.Read(cheie); err != nil {
		t.Fatal(err)
	}
	db, err := bd.Deschide(filepath.Join(t.TempDir(), "tipizate.db"), cheie)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = db.Close() })
	if _, err := bd.Migreaza(context.Background(), db, bd.Migrari); err != nil {
		t.Fatal(err)
	}
	return Nou(db)
}

func TestCRUDTipizateSiImportExportJSON(t *testing.T) {
	ctx := context.Background()
	s := deschideTest(t)

	sab, err := s.SalveazaSablon(ctx, Sablon{
		Denumire:    "Monitorizare temperaturi",
		Titlu:       "MONITORIZARE TEMPERATURI FRIGIDERE",
		Subtitlu:    "Luna {luna} Anul {an} | {parametri} | {compartiment} {camera}",
		CodFormular: "Cod: TEST-01 / Ed. 1",
		AntetSubsol: &AntetSubsol{
			Antet:  Zone{Stanga: "Unitate", Centru: "{luna}", Dreapta: "{camera}"},
			Subsol: Zone{Stanga: "Întocmit", Centru: "Verificat", Dreapta: "Aprobat"},
		},
		Coloane:          []Coloana{{Titlu: "Ziua", LatimeProcent: 10}, {Titlu: "Semnătură", LatimeProcent: 45}, {Titlu: "Temp.", LatimeProcent: 45}},
		HasureazaWeekend: true,
		Activ:            true,
	})
	if err != nil {
		t.Fatal(err)
	}

	fisa, err := s.SalveazaFisa(ctx, Fisa{
		SablonID:       sab.ID,
		Compartiment:   "Laborator",
		Denumire:       "Frigider 1",
		Camera:         "cam. 101",
		Parametri:      "2-8°C",
		CopiiImplicite: 2,
		Ordine:         1,
		Activ:          true,
	})
	if err != nil {
		t.Fatal(err)
	}

	// Nu se poate șterge șablonul cât timp are fișe asociate.
	if err := s.StergeSablon(ctx, sab.ID); err == nil {
		t.Fatal("așteptată eroare la ștergerea șablonului folosit")
	}

	// Export JSON și reimport pe o bază nouă.
	jsonText, err := s.ExportaJSON(ctx)
	if err != nil {
		t.Fatal(err)
	}
	s2 := deschideTest(t)
	p2, err := s2.ImportaJSON(ctx, jsonText)
	if err != nil {
		t.Fatal(err)
	}
	if len(p2.Sabloane) != 1 || len(p2.Fise) != 1 || p2.Fise[0].CopiiImplicite != 2 {
		t.Fatalf("pachet importat neașteptat: %#v", p2)
	}
	if primit := p2.Sabloane[0]; primit.AntetSubsol == nil || *primit.AntetSubsol != *sab.AntetSubsol || primit.CodFormular != sab.CodFormular {
		t.Fatalf("antetul, subsolul sau codul nu s-au păstrat: %#v", primit)
	}

	// Ștergere fișă și apoi șablon.
	if err := s.StergeFisa(ctx, fisa.ID); err != nil {
		t.Fatal(err)
	}
	if err := s.StergeSablon(ctx, sab.ID); err != nil {
		t.Fatal(err)
	}
	p, err := s.Lista(ctx)
	if err != nil {
		t.Fatal(err)
	}
	if len(p.Sabloane) != 0 || len(p.Fise) != 0 {
		t.Fatalf("așteptat liste goale după ștergere, primit: %#v", p)
	}
}
