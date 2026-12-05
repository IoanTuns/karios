package rapoarte

import (
	"strconv"
	"strings"

	"pontix/internal/i18n"
)

// Formatarea are loc dupa evaluarea tuturor formulelor si a interogarilor scalare.
func coloaneCuZerouriGoale(f *RaportFlexibil, coduri []string, precizie map[string]int, sqlText string) map[int]bool {
	coloane := map[int]bool{}
	if !f.ZerouriGoale {
		return coloane
	}
	alese := map[string]bool{}
	for _, cod := range f.ColoaneZeroSQL {
		alese[strings.ToLower(cod)] = true
	}
	if folosesteTabel(sqlText, "fisa_individuala") {
		alese["ore"] = true
	}
	if folosesteTabel(sqlText, "pontaj_totaluri") {
		for _, cod := range []string{"ol", "co", "cm", "cfp", "cve", "dlg", "fmp", "tzln", "tocn", "os"} {
			alese[cod] = true
		}
	}
	for i, cod := range coduri {
		_, calculata := precizie[cod]
		cod = strings.ToLower(cod)
		coloane[i] = calculata || alese[cod] || strings.HasPrefix(cod, "total_") || strings.HasPrefix(cod, "concediu_")
	}
	return coloane
}

func valoareZero(v any) bool {
	switch x := v.(type) {
	case int64:
		return x == 0
	case float64:
		return x == 0
	case string:
		n, err := strconv.ParseFloat(strings.ReplaceAll(strings.TrimSpace(x), ",", "."), 64)
		return err == nil && n == 0
	}
	return false
}

// Modelele SQL pot pastra un nr_crt propriu. Pentru coloana automata, marcajele
// de personal pot fi selectate si ascunse in tabel, la fel ca rand si grup.
func numeroteazaPersonal(doc *Document, b *bazaRaport, coloanaPersonalSQL string) error {
	var personal []int
	personalExplicit := -1
	coloanaNume := -1
	coloanaRand, coloanaGrup := -1, -1
	for i, c := range doc.Coloane {
		if coloanaPersonalSQL != "" && strings.EqualFold(c.Cod, coloanaPersonalSQL) {
			personalExplicit = i
		}
		switch strings.ToLower(c.Cod) {
		case "nr_crt":
			return nil
		case "angajat_id", "marca":
			personal = append(personal, i)
		case "angajat":
			coloanaNume = i
		case "rand":
			coloanaRand = i
		case "grup":
			coloanaGrup = i
		}
	}
	if coloanaPersonalSQL != "" && personalExplicit < 0 {
		return eroareColoana("rapoarte.coloana_personal_invalida", coloanaPersonalSQL)
	}
	if personalExplicit >= 0 {
		personal = []int{personalExplicit}
	}
	if len(personal) == 0 && coloanaNume >= 0 {
		personal = append(personal, coloanaNume)
	}
	var randuriStandard []Rand
	var personalStandard []int
	if personalExplicit < 0 && len(b.standard) == 1 && coloanaRand >= 0 {
		s := b.standard[0]
		randuriStandard = s.doc.Randuri
		for i, cod := range s.coduri {
			if cod == "angajat" || cod == "marca" {
				personalStandard = append(personalStandard, i)
			}
		}
	}
	nr := 0
	doc.Coloane = append([]Coloana{{Cod: "nr_crt", Titlu: i18n.T(doc.Limba, "rapoarte.nr_crt", nil), Pondere: 4}}, doc.Coloane...)
	for i := range doc.Randuri {
		r := &doc.Randuri[i]
		grup := r.Grup || (coloanaGrup >= 0 && r.Valori[coloanaGrup] == "1")
		arePersonal := randCuPersonal(r.Valori, personal)
		if !arePersonal && len(randuriStandard) > 0 {
			j, err := strconv.Atoi(r.Valori[coloanaRand])
			if err == nil && j >= 0 && j < len(randuriStandard) {
				arePersonal = randCuPersonal(randuriStandard[j].Valori, personalStandard)
			}
		}
		valoare := ""
		if !grup && arePersonal {
			nr++
			valoare = strconv.Itoa(nr)
		}
		r.Valori = append([]string{valoare}, r.Valori...)
		if len(r.Culori) != 0 {
			culoare := ""
			if grup {
				culoare = r.Culori[0]
			}
			r.Culori = append([]string{culoare}, r.Culori...)
		}
	}
	return nil
}

func randCuPersonal(valori []string, coloane []int) bool {
	for _, i := range coloane {
		if i < len(valori) {
			v := strings.TrimSpace(valori[i])
			if v != "" && v != "—" && v != "-" {
				return true
			}
		}
	}
	return false
}
