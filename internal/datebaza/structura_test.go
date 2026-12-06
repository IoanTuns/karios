package datebaza

import (
	"context"
	"testing"

	"pontix/internal/i18n"
)

func TestRedenumesteSectieSiDepartament(t *testing.T) {
	ctx := context.Background()
	s := pregateste(t).serviciu

	if err := s.AdaugaSectie(ctx, i18n.Text{"ro": "Secția Veche", "en": "Old Section"}); err != nil {
		t.Fatal(err)
	}
	date, err := s.Citeste(ctx)
	if err != nil {
		t.Fatal(err)
	}
	if len(date.Sectii) != 1 {
		t.Fatalf("așteptat 1 secție, primit %d", len(date.Sectii))
	}
	sectieID := date.Sectii[0].ID

	// Redenumirea în RO trebuie să păstreze traducerea EN.
	if err := s.RedenumesteSectie(ctx, sectieID, i18n.Text{"ro": "Secția Nouă"}); err != nil {
		t.Fatal(err)
	}
	date, err = s.Citeste(ctx)
	if err != nil {
		t.Fatal(err)
	}
	if date.Sectii[0].Denumire["ro"] != "Secția Nouă" || date.Sectii[0].Denumire["en"] != "Old Section" {
		t.Fatalf("denumire secție neașteptată: %#v", date.Sectii[0].Denumire)
	}

	// Refuză denumire goală sau ID inexistent.
	if err := s.RedenumesteSectie(ctx, sectieID, i18n.Text{"ro": "   "}); err == nil {
		t.Fatal("așteptată eroare la denumire goală de secție")
	}
	if err := s.RedenumesteSectie(ctx, "inexistent", i18n.Text{"ro": "Altceva"}); err == nil {
		t.Fatal("așteptată eroare la secție inexistentă")
	}

	// Departament: adăugare și redenumire.
	if err := s.AdaugaDepartament(ctx, sectieID, i18n.Text{"ro": "Lab Vechi", "en": "Old Lab"}); err != nil {
		t.Fatal(err)
	}
	date, err = s.Citeste(ctx)
	if err != nil {
		t.Fatal(err)
	}
	if len(date.Departamente) != 1 {
		t.Fatalf("așteptat 1 departament, primit %d", len(date.Departamente))
	}
	depID := date.Departamente[0].ID

	if err := s.RedenumesteDepartament(ctx, depID, i18n.Text{"ro": "Lab Nou"}); err != nil {
		t.Fatal(err)
	}
	date, err = s.Citeste(ctx)
	if err != nil {
		t.Fatal(err)
	}
	if date.Departamente[0].Denumire["ro"] != "Lab Nou" || date.Departamente[0].Denumire["en"] != "Old Lab" {
		t.Fatalf("denumire departament neașteptată: %#v", date.Departamente[0].Denumire)
	}
	if err := s.RedenumesteDepartament(ctx, depID, i18n.Text{"ro": ""}); err == nil {
		t.Fatal("așteptată eroare la denumire goală de departament")
	}
	if err := s.RedenumesteDepartament(ctx, "inexistent", i18n.Text{"ro": "Altceva"}); err == nil {
		t.Fatal("așteptată eroare la departament inexistent")
	}
}
