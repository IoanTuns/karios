package exportexcel

import (
	"bytes"
	"testing"

	"github.com/xuri/excelize/v2"

	"pontix/internal/calcul"
	"pontix/internal/datebaza"
)

func TestGenereazaRegistruExcel(t *testing.T) {
	date := datebaza.Date{
		Angajati: []datebaza.Angajat{
			{
				ID:          "ang-1",
				Nume:        "Popescu",
				Prenume:     "Ion",
				Marca:       "M001",
				Functie:     "Medic primar",
				TipContract: "NORMA_INTREAGA",
				Activ:       true,
			},
			{
				ID:          "ang-2",
				Nume:        "Ionescu",
				Prenume:     "Maria",
				Marca:       "M002",
				Functie:     "Asistent medical",
				TipContract: "PARTIALA",
				Activ:       true,
			},
		},
	}

	schita := datebaza.SchitaLuna{
		An:   2026,
		Luna: 10,
		Celule: []datebaza.CelulaSchita{
			{AngajatID: "ang-1", Data: "2026-10-01", Valoare: "Z7"},
			{AngajatID: "ang-1", Data: "2026-10-02", Valoare: "Z7"},
		},
		Absente: []datebaza.ZiAbsenta{
			{AngajatID: "ang-2", Data: "2026-10-05", Cod: "CO", Activ: true},
		},
		Calcul: calcul.RezultatPontaj{
			Totaluri: []calcul.TotalPontaj{
				{
					AngajatID: "ang-1",
					Valori: map[string]calcul.ValoarePontaj{
						"ore_lucrate": {Sutimi: 84000, Definita: true, Unitate: "ORE"}, // 14h
						"ore_norma":   {Sutimi: 168000, Definita: true, Unitate: "ORE"},
					},
				},
				{
					AngajatID: "ang-2",
					Valori: map[string]calcul.ValoarePontaj{
						"CO":        {Sutimi: 100, Definita: true, Unitate: "ZILE"},
						"ore_norma": {Sutimi: 84000, Definita: true, Unitate: "ORE"},
					},
				},
			},
		},
	}

	b, err := GenereazaRegistruExcel(OptiuniExport{
		An:        2026,
		Luna:      10,
		Date:      date,
		Schita:    schita,
		Sarbatori: map[string]string{"2026-10-14": "Sf. Parascheva"},
	})
	if err != nil {
		t.Fatalf("eroare generare registru excel: %v", err)
	}
	if len(b) == 0 {
		t.Fatal("registrul excel generat este gol")
	}

	// Citire înapoi cu excelize
	f, err := excelize.OpenReader(bytes.NewReader(b))
	if err != nil {
		t.Fatalf("eroare deschidere XLSX generat: %v", err)
	}
	defer f.Close()

	foi := f.GetSheetList()
	if len(foi) != 2 {
		t.Fatalf("așteptat 2 foi de calcul, obținut: %v", foi)
	}
	if foi[0] != "Pontaj Lunar" || foi[1] != "Centralizator Salarii" {
		t.Errorf("foile au denumiri incorecte: %v", foi)
	}

	// Verificăm celula din foaia Pontaj Lunar
	titlu, err := f.GetCellValue("Pontaj Lunar", "A1")
	if err != nil || titlu == "" {
		t.Errorf("titlul foii de pontaj lipsește sau e invalid: %v", err)
	}

	numeAng1, _ := f.GetCellValue("Pontaj Lunar", "B5")
	if numeAng1 != "Ionescu Maria" { // sortat alfabetic
		t.Errorf("angajatul de pe primul rând așteptat 'Ionescu Maria', obținut: %q", numeAng1)
	}

	// Verificăm formula SUM din Centralizator Salarii
	formulaF, _ := f.GetCellFormula("Centralizator Salarii", "F7")
	if formulaF != "SUM(F5:F6)" {
		t.Errorf("formula SUM din total general invalidă: %q", formulaF)
	}

	numeFisier := NumeFisierPontaj(2026, 10)
	if numeFisier != "Pontix_Pontaj_2026_10.xlsx" {
		t.Errorf("nume fișier generat greșit: %s", numeFisier)
	}
}

func TestExportExcelZeroVsNeaplicabilSiProvenienta(t *testing.T) {
	date := datebaza.Date{
		Angajati: []datebaza.Angajat{
			{ID: "ang-garda", Nume: "Aurel", Prenume: "Garda", Marca: "G001", TipContract: "GARDA", Garda: true, Activ: true},
			{ID: "ang-norm", Nume: "Barbu", Prenume: "Normal", Marca: "N001", TipContract: "NORMA_INTREAGA", Activ: true},
		},
	}
	schita := datebaza.SchitaLuna{
		An:    2026,
		Luna:  10,
		Stare: "INCHISA",
		Calcul: calcul.RezultatPontaj{
			Totaluri: []calcul.TotalPontaj{
				{
					AngajatID: "ang-garda",
					Valori: map[string]calcul.ValoarePontaj{
						"ore_lucrate": {Sutimi: 0, Definita: true, Unitate: "ORE"},
						"ore_garda":   {Sutimi: 0, Definita: true, Unitate: "ORE"},
						"ZNL":         {Definita: false, Unitate: "ORE"}, // neaplicabil pe marca de gardă (D093)
					},
				},
				{
					AngajatID: "ang-norm",
					Valori: map[string]calcul.ValoarePontaj{
						"ore_lucrate": {Sutimi: 48000, Definita: true, Unitate: "ORE"},
						"ore_garda":   {Definita: false, Unitate: "ORE"}, // neaplicabil pe contract obișnuit
						"ZNL":         {Sutimi: 0, Definita: true, Unitate: "ORE"},
					},
				},
			},
		},
	}

	b, err := GenereazaRegistruExcel(OptiuniExport{An: 2026, Luna: 10, Date: date, Schita: schita})
	if err != nil {
		t.Fatal(err)
	}
	f, err := excelize.OpenReader(bytes.NewReader(b))
	if err != nil {
		t.Fatal(err)
	}
	defer f.Close()

	// Verificăm linia de proveniență pe A3 în ambele foi (I177)
	for _, foaie := range []string{"Pontaj Lunar", "Centralizator Salarii"} {
		prov, err := f.GetCellValue(foaie, "A3")
		if err != nil {
			t.Fatal(err)
		}
		for _, fragment := range []string{"10.2026", "Lună închisă", "Registru Excel v" + VersiuneExport, "Închisă"} {
			if !bytes.Contains([]byte(prov), []byte(fragment)) {
				t.Errorf("%s A3=%q nu conține %q", foaie, prov, fragment)
			}
		}
	}

	// În Centralizator Salarii: rândul 5 = Aurel Garda (H5 = ore_garda = 0, I5 = ZNL = —),
	// rândul 6 = Barbu Normal (H6 = ore_garda = —, I6 = ZNL = 0).
	h5, _ := f.GetCellValue("Centralizator Salarii", "H5")
	i5, _ := f.GetCellValue("Centralizator Salarii", "I5")
	h6, _ := f.GetCellValue("Centralizator Salarii", "H6")
	i6, _ := f.GetCellValue("Centralizator Salarii", "I6")
	if h5 != "0" || i5 != "—" {
		t.Errorf("marca gardă Centralizator: așteptat H5='0', I5='—', primit H5=%q, I5=%q", h5, i5)
	}
	if h6 != "—" || i6 != "0" {
		t.Errorf("contract normal Centralizator: așteptat H6='—', I6='0', primit H6=%q, I6=%q", h6, i6)
	}

	// În Pontaj Lunar (octombrie are 31 zile -> col 4 + 31 = 35; col 36 = Total Ore, col 37 = Ore gardă, col 38 = Ore ZNL)
	gardaCol, _ := excelize.CoordinatesToCellName(37, 5)
	znlCol, _ := excelize.CoordinatesToCellName(38, 5)
	gardaNormCol, _ := excelize.CoordinatesToCellName(37, 6)
	znlNormCol, _ := excelize.CoordinatesToCellName(38, 6)
	pg5, _ := f.GetCellValue("Pontaj Lunar", gardaCol)
	pz5, _ := f.GetCellValue("Pontaj Lunar", znlCol)
	pg6, _ := f.GetCellValue("Pontaj Lunar", gardaNormCol)
	pz6, _ := f.GetCellValue("Pontaj Lunar", znlNormCol)
	if pg5 != "0" || pz5 != "—" {
		t.Errorf("marca gardă Pontaj: așteptat ore_garda='0', ZNL='—', primit %q, %q", pg5, pz5)
	}
	if pg6 != "—" || pz6 != "0" {
		t.Errorf("contract normal Pontaj: așteptat ore_garda='—', ZNL='0', primit %q, %q", pg6, pz6)
	}
}
