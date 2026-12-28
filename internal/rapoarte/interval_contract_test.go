package rapoarte

import (
	"context"
	"testing"
)

func TestFisaIntervalContract(t *testing.T) {
	m := pregateste(t)
	fixture(t, m)
	if _, err := m.db.Exec("INSERT INTO intervale_contract VALUES('a','2026-10-15','2026-10-16')"); err != nil {
		t.Fatal(err)
	}
	doc, err := m.s.Pregateste(context.Background(), Cerere{ModelID: "raport-fisa", An: 2026, Luna: 10, Limba: "ro", AngajatID: "a"}, momentFix)
	if err != nil || len(doc.Randuri) != 2 {
		t.Fatalf("fișă: %d rânduri, %v", len(doc.Randuri), err)
	}
}
