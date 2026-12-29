package main

import (
	"encoding/base64"
	"image"
	"image/jpeg"
	"os"
	"path/filepath"
	"testing"

	"pontix/internal/rapoarte"
)

func TestImportSiglaRaport(t *testing.T) {
	if r := citesteImagineRaport(""); r.Imagine != nil || r.Eroare != nil {
		t.Fatal("anulare")
	}
	cale := filepath.Join(t.TempDir(), "siglă.jpg")
	if r := citesteImagineRaport(cale); r.Eroare == nil || r.Imagine != nil {
		t.Fatal("fișier absent")
	}
	f, err := os.Create(cale)
	if err != nil {
		t.Fatal(err)
	}
	if err = jpeg.Encode(f, image.NewRGBA(image.Rect(0, 0, 2641, 219)), nil); err != nil {
		t.Fatal(err)
	}
	if err = f.Close(); err != nil {
		t.Fatal(err)
	}
	verificaSiglaRaport(t, cale)
	for _, c := range []struct {
		date []byte
		cod  string
	}{
		{[]byte("jpeg incomplet"), "rapoarte.imagine_invalida"},
		{make([]byte, rapoarte.MaxOctetiImagine+1), "rapoarte.imagine_prea_mare"},
	} {
		if err := os.WriteFile(cale, c.date, 0600); err != nil {
			t.Fatal(err)
		}
		if r := citesteImagineRaport(cale); r.Imagine != nil || r.Eroare == nil || r.Eroare.Cod != c.cod {
			t.Fatalf("eroare: %+v", r.Eroare)
		}
	}
}

func verificaSiglaRaport(t *testing.T, cale string) {
	t.Helper()
	date, err := os.ReadFile(cale)
	if err != nil {
		t.Fatal(err)
	}
	r := citesteImagineRaport(cale)
	if r.Eroare != nil || r.Imagine == nil {
		t.Fatalf("import: %+v", r.Eroare)
	}
	if r.Imagine.Nume != filepath.Base(cale) || r.Imagine.InaltimeMM != 15 || r.Imagine.Date != base64.StdEncoding.EncodeToString(date) {
		t.Fatal("date diferite la import")
	}
}
