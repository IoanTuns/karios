package calcul

import (
	"fmt"
	"testing"
	"time"
)

func TestIntervalRaportGrupuriLaAmbeleMargini(t *testing.T) {
	libere := map[string]bool{"2026-11-30": true, "2026-12-01": true}
	for _, c := range []struct {
		luna       int
		deLa, pana string
	}{{10, "2026-10-01", "2026-11-02"}, {11, "2026-10-31", "2026-12-02"}, {12, "2026-11-28", "2027-01-01"}, {9, "2026-09-01", "2026-10-01"}} {
		t.Run(fmt.Sprint(c.luna), func(t *testing.T) {
			a := time.Date(2026, time.Month(c.luna), 1, 0, 0, 0, 0, time.UTC)
			x, y, e := IntervalRaportZileLibere(a, a.AddDate(0, 1, 0), libere, true, true)
			if e != nil || x.Format(time.DateOnly) != c.deLa || y.Format(time.DateOnly) != c.pana {
				t.Fatal(x, y, e)
			}
		})
	}
}
func TestIntervalRaportNuSarePesteZiLucratoare(t *testing.T) {
	a := time.Date(2026, 9, 1, 0, 0, 0, 0, time.UTC)
	x, y, e := IntervalRaportZileLibere(a, a.AddDate(0, 1, 0), map[string]bool{"2026-10-02": true}, true, true)
	if e != nil || !x.Equal(a) || !y.Equal(a.AddDate(0, 1, 0)) {
		t.Fatal(x, y, e)
	}
	if _, _, e := IntervalRaportZileLibere(a, a, nil, true, true); e == nil {
		t.Fatal("interval invalid acceptat")
	}
	libere := map[string]bool{}
	for d := a.AddDate(-2, 0, 0); d.Before(a.AddDate(2, 0, 0)); d = d.AddDate(0, 0, 1) {
		libere[d.Format(time.DateOnly)] = true
	}
	if _, _, e := IntervalRaportZileLibere(a, a.AddDate(0, 1, 0), libere, true, true); e == nil {
		t.Fatal("calendar excesiv acceptat")
	}
}

func TestIntervalRaportMarginiIndependente(t *testing.T) {
	deLa := time.Date(2026, time.November, 1, 0, 0, 0, 0, time.UTC)
	panaLa := deLa.AddDate(0, 1, 0)
	libere := map[string]bool{"2026-11-30": true, "2026-12-01": true}
	for _, caz := range []struct {
		nume                         string
		inceput, final               bool
		asteptatDeLa, asteptatPanaLa string
	}{
		{"niciuna", false, false, "2026-11-01", "2026-12-01"},
		{"doar inceput", true, false, "2026-10-31", "2026-12-01"},
		{"doar final", false, true, "2026-11-01", "2026-12-02"},
		{"ambele", true, true, "2026-10-31", "2026-12-02"},
	} {
		t.Run(caz.nume, func(t *testing.T) {
			a, b, err := IntervalRaportZileLibere(deLa, panaLa, libere, caz.inceput, caz.final)
			if err != nil || a.Format(time.DateOnly) != caz.asteptatDeLa || b.Format(time.DateOnly) != caz.asteptatPanaLa {
				t.Fatalf("interval %v – %v, eroare %v", a, b, err)
			}
		})
	}
}

func TestIntervalRaportZiLucratoareLaMargineaLunii(t *testing.T) {
	libere := map[string]bool{"2026-11-30": true, "2027-01-01": true, "2027-01-02": true, "2027-01-06": true}
	for _, caz := range []struct {
		an             int
		luna           time.Month
		inceput, final bool
		deLa, panaLa   string
	}{
		{2026, time.December, false, true, "2026-12-01", "2027-01-04"},
		{2026, time.December, true, false, "2026-11-28", "2027-01-01"},
		{2027, time.November, true, false, "2027-10-30", "2027-12-01"},
	} {
		prima := time.Date(caz.an, caz.luna, 1, 0, 0, 0, 0, time.UTC)
		a, b, err := IntervalRaportZileLibere(prima, prima.AddDate(0, 1, 0), libere, caz.inceput, caz.final)
		if err != nil || a.Format(time.DateOnly) != caz.deLa || b.Format(time.DateOnly) != caz.panaLa {
			t.Fatalf("interval %v – %v, așteptat %s – %s, eroare %v", a, b, caz.deLa, caz.panaLa, err)
		}
	}
}
