package datebaza

import (
	"context"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"sort"
	"strconv"
	"strings"
	"time"

	"pontix/internal/bd/acces"
	"pontix/internal/calcul"
	"pontix/internal/i18n"
)

type PozitiePlanificare struct {
	ID         string `json:"id"`
	AngajatID  string `json:"angajat_id"`
	Data       string `json:"data"`
	SchimbID   string `json:"schimb_id"`
	Sectiune   string `json:"sectiune"`
	Activ      bool   `json:"activ"`
	Revizie    string `json:"revizie"`
	Stare      string `json:"stare"`
	PublicatLa string `json:"publicat_la"`
}
type PlanificareLuna struct {
	An      int                  `json:"an"`
	Luna    int                  `json:"luna"`
	Stare   string               `json:"stare"`
	Pozitii []PozitiePlanificare `json:"pozitii"`
}
type CererePublicarePlan struct {
	An          int      `json:"an"`
	Luna        int      `json:"luna"`
	Sectiune    string   `json:"sectiune"`
	PozitiiID   []string `json:"pozitii_id"`
	Inlocuieste bool     `json:"inlocuieste"`
	Token       string   `json:"token"`
}
type RandPublicarePlan struct {
	PontajeEfective int    `json:"pontaje_efective"`
	PozitieID       string `json:"pozitie_id"`
	AngajatID       string `json:"angajat_id"`
	Data            string `json:"data"`
	SchimbID        string `json:"schimb_id"`
	Valoare         string `json:"valoare"`
	Inainte         string `json:"inainte"`
	ReviziePlan     string `json:"revizie_plan"`
	ReviziePontaj   string `json:"revizie_pontaj"`
	OraStart        int64  `json:"ora_start"`
	DurataMinute    int64  `json:"durata_minute"`
	Stare           string `json:"stare"`
	Motiv           string `json:"motiv"`
}
type PublicarePlan struct {
	Randuri     []RandPublicarePlan `json:"randuri"`
	Token       string              `json:"token"`
	Publicabile int                 `json:"publicabile"`
	Identice    int                 `json:"identice"`
	Blocate     int                 `json:"blocate"`
}
type sursePlanificare struct {
	contracteInterval map[string]calcul.IntervalContract
	sarbatori         map[string]bool
	cheiEfective      map[string]string
	efective          []acces.PontajPrioritate
	principali        map[string]string
	pozitii           []acces.Planificare
	oameni            map[string]acces.ListaAngajatiRow
	schimburi         map[string]calcul.ProgramPrecompletare
	coduri            map[string]calcul.ProgramPrecompletare
	categorii         map[string]CategorieProgram
	absente           map[string]bool
	ciorne            map[string]acces.PontajCiorne
	intervale         []calcul.IntervalPlanificare
	// multipli: angajatii cu cel putin o celula cu mai multe programe ("A+B"), calculat o
	// data pe lot de intervaleLotPontaj (I066); nil inseamna necalculat.
	multipli map[string]bool
}

func sursePentruPlanificare(ctx context.Context, q *acces.Queries, deLa, panaLa string) (sursePlanificare, error) {
	s := sursePlanificare{oameni: map[string]acces.ListaAngajatiRow{}, schimburi: map[string]calcul.ProgramPrecompletare{}, coduri: map[string]calcul.ProgramPrecompletare{}, categorii: map[string]CategorieProgram{}, absente: map[string]bool{}, ciorne: map[string]acces.PontajCiorne{}}
	prima, _ := time.Parse(time.DateOnly, deLa)
	ultima, _ := time.Parse(time.DateOnly, panaLa)
	extDeLa, extPanaLa := prima.AddDate(0, 0, -2).Format(time.DateOnly), ultima.AddDate(0, 0, 2).Format(time.DateOnly)
	s.sarbatori = map[string]bool{}
	intervale, err := q.IntervaleContract(ctx)
	if err != nil {
		return s, err
	}
	s.contracteInterval = intervale
	calendar, err := q.ListaToateSarbatori(ctx)
	if err != nil {
		return s, err
	}
	for _, zi := range calendar {
		s.sarbatori[zi.Data] = true
	}
	s.principali, err = q.ListaLegaturiIerarhice(ctx)
	if err != nil {
		return s, err
	}
	s.pozitii, err = q.ListaPlanificare(ctx, acces.ListaPlanificareParams{DataDeLa: extDeLa, DataPanaLa: extPanaLa})
	if err != nil {
		return s, err
	}
	oameni, err := q.ListaAngajati(ctx)
	if err != nil {
		return s, err
	}
	for _, a := range oameni {
		categorie, err := q.CategorieContractAngajat(ctx, a.ID)
		if err != nil {
			return s, err
		}
		a.CategorieProgramID = textOptional(categorie)
		s.oameni[a.ID] = a
	}
	categorii, err := citesteCategoriiProgram(ctx, q)
	if err != nil {
		return s, err
	}
	for _, c := range categorii {
		s.categorii[c.ID] = c
	}
	schimburi, err := q.ListaSchimburi(ctx)
	if err != nil {
		return s, err
	}
	pauze, err := q.ListaPauzeProgram(ctx)
	if err != nil {
		return s, err
	}
	for _, p := range schimburi {
		program := calcul.ProgramPrecompletare{ID: p.ID, Cod: p.Cod, Tip: p.Tip, Regim: p.Regim, OraStart: p.OraStart, DurataMinute: p.DurataMinute, PauzaMinute: p.PauzaMinute, Activ: p.Activ == 1, ModPauza: pauze[p.ID].Mod, PauzaOra: pauze[p.ID].Ora}
		s.schimburi[p.ID] = program
		s.coduri[strings.ToUpper(p.Cod)] = program
	}
	absente, err := q.ListaAbsenteInterval(ctx, acces.ListaAbsenteIntervalParams{DeLa: extDeLa, PanaLa: extPanaLa})
	if err != nil {
		return s, err
	}
	for _, a := range absente {
		if a.Activ == 1 {
			s.absente[a.AngajatID+"/"+a.Data] = true
		}
	}
	medical, err := zileMedicalFamilie(ctx, q, extDeLa, extPanaLa)
	if err != nil {
		return s, err
	}
	for cheie := range medical {
		s.absente[cheie] = true
	}
	ciorne, err := q.ListaCiorneLuna(ctx, acces.ListaCiorneLunaParams{DataDeLa: extDeLa, DataPanaLa: extPanaLa})
	if err != nil {
		return s, err
	}
	for _, c := range ciorne {
		if !intervale[c.AngajatID].Contine(c.Data) {
			continue
		}
		k := c.AngajatID + "/" + c.Data
		s.ciorne[k] = c
		if strings.TrimSpace(c.Valoare) == "" {
			continue
		}
		for _, cod := range calcul.CoduriPrograme(c.Valoare) {
			d, _ := time.Parse(time.DateOnly, c.Data)
			start, stop := d, d.AddDate(0, 0, 1)
			if p, ok := s.coduri[cod]; ok && p.OraStart >= 0 && p.DurataMinute > 0 {
				start = d.Add(time.Duration(p.OraStart) * time.Minute)
				stop = start.Add(time.Duration(p.DurataMinute) * time.Minute)
			} else if _, manual := calcul.OreManuale(cod); !manual {
				stop = d.AddDate(0, 0, 3)
			}
			s.intervale = append(s.intervale, calcul.IntervalPlanificare{AngajatID: c.AngajatID, Cheie: "c/" + k, Inceput: start, Sfarsit: stop})
		}
	}
	s.efective, err = q.ListaPontajePrioritate(ctx, extDeLa, extPanaLa)
	if err != nil {
		return s, err
	}
	efective, err := q.ListaPontajePrecompletare(ctx, acces.ListaPontajePrecompletareParams{DataDeLa: extDeLa, DataPanaLa: extPanaLa})
	if err != nil {
		return s, err
	}
	s.cheiEfective = map[string]string{}
	for i, p := range efective {
		s.cheiEfective["e/"+strconv.Itoa(i)] = p.AngajatID + "/" + p.Data
		s.cheiEfective["e/zi/"+strconv.Itoa(i)] = p.AngajatID + "/" + p.Data
		d, _ := time.Parse(time.DateOnly, p.Data)
		start, stop := d, d.AddDate(0, 0, 1)
		if p.Start != nil && p.Sfarsit != nil {
			a, e1 := time.Parse(time.RFC3339, *p.Start)
			b, e2 := time.Parse(time.RFC3339, *p.Sfarsit)
			if e1 == nil && e2 == nil && b.After(a) {
				start = oraCivila(a)
				stop = oraCivila(b)
			}
		}
		s.intervale = append(s.intervale, calcul.IntervalPlanificare{AngajatID: p.AngajatID, Cheie: "e/" + strconv.Itoa(i), Inceput: start, Sfarsit: stop})
		// O zi cu pontaj efectiv nu poate fi înlocuită prin publicarea schiței.
		s.intervale = append(s.intervale, calcul.IntervalPlanificare{AngajatID: p.AngajatID, Cheie: "e/zi/" + strconv.Itoa(i), Inceput: d, Sfarsit: d.AddDate(0, 0, 1)})
	}
	return s, nil
}
func oraCivila(t time.Time) time.Time {
	v := t.In(calcul.Locatie)
	return time.Date(v.Year(), v.Month(), v.Day(), v.Hour(), v.Minute(), v.Second(), v.Nanosecond(), time.UTC)
}
func (s sursePlanificare) verifica(p acces.Planificare, cuPontaj bool, ignoraCelula bool) string {
	a, ok := s.oameni[p.AngajatID]
	if !ok || a.Activ != 1 {
		return "angajat_inactiv"
	}
	if !s.contracteInterval[p.AngajatID].Contine(p.Data) {
		return "in_afara_contractului"
	}
	program, ok := s.schimburi[p.SchimbID]
	if !ok || !program.Activ {
		return "program_inactiv"
	}
	if program.Tip == "NORMAL" && program.Regim == "LUCRATOARE" {
		d, _ := time.Parse(time.DateOnly, p.Data)
		if d.Weekday() == time.Saturday || d.Weekday() == time.Sunday || s.sarbatori[p.Data] {
			return "zi_nelucratoare"
		}
	}
	if !calcul.ProgramInSectiune(program, p.Sectiune) {
		return "sectiune_program"
	}
	if id := textSauGol(a.CategorieProgramID); id != "" {
		c, ok := s.categorii[id]
		if !ok || !c.Activ {
			return "categorie_inactiva"
		}
		permis := false
		for _, id := range c.SchimburiID {
			permis = permis || id == program.ID
		}
		if !permis {
			return "program_nepermis"
		}
	}
	intervale := []calcul.IntervalPlanificare{}
	if cuPontaj {
		intervale = append(intervale, s.intervale...)
	}
	for _, alt := range s.pozitii {
		if alt.Activ != 1 || alt.ID == p.ID {
			continue
		}
		schimb, ok := s.schimburi[alt.SchimbID]
		d, _ := time.Parse(time.DateOnly, alt.Data)
		start, stop := d, d.AddDate(0, 0, 3)
		if ok && schimb.OraStart >= 0 && schimb.DurataMinute > 0 {
			start = d.Add(time.Duration(schimb.OraStart) * time.Minute)
			stop = start.Add(time.Duration(schimb.DurataMinute) * time.Minute)
		}
		intervale = append(intervale, calcul.IntervalPlanificare{AngajatID: alt.AngajatID, Cheie: "p/" + alt.ID, Inceput: start, Sfarsit: stop})
	}
	ignora := map[string]bool{}
	if ignoraCelula {
		ignora["c/"+p.AngajatID+"/"+p.Data] = true

	}
	return calcul.VerificaTuraPlanificata(p.AngajatID, p.Data, program, s.absente, intervale, ignora)
}
func (s *Serviciu) CitestePlanificare(ctx context.Context, an, luna int) (PlanificareLuna, error) {
	rez := PlanificareLuna{An: an, Luna: luna, Pozitii: []PozitiePlanificare{}}
	st, _ := s.CitesteStareLuna(ctx, an, luna)
	rez.Stare = st.Stare
	deLa, panaLa, err := limiteLuna(an, luna)
	if err != nil {
		return rez, err
	}
	tx, err := s.db.BeginTx(ctx, &sql.TxOptions{ReadOnly: true})
	if err != nil {
		return rez, traduceEroare(err)
	}
	defer tx.Rollback()
	surse, err := sursePentruPlanificare(ctx, acces.New(tx), deLa, panaLa)
	if err != nil {
		return rez, traduceEroare(err)
	}
	for _, p := range surse.pozitii {
		if p.Data < deLa || p.Data > panaLa || !surse.contracteInterval[p.AngajatID].Contine(p.Data) {
			continue
		}
		stare := "NEPUBLICATA"
		c := surse.ciorne[p.AngajatID+"/"+p.Data]
		if p.PublicatLa != "" {
			stare = "MODIFICATA"
		}
		if p.PublicatPlanRevizie == p.Revizie && p.PublicatPontajRevizie == c.Revizie && strings.EqualFold(p.PublicatValoare, strings.TrimSpace(c.Valoare)) && calcul.AceleasiPrograme(p.PublicatValoare, valoareZiPlan(surse, p.AngajatID, p.Data)) {
			stare = "PUBLICATA"
		}
		if p.Activ != 1 {
			stare = "ANULATA"
		}
		rez.Pozitii = append(rez.Pozitii, PozitiePlanificare{ID: p.ID, AngajatID: p.AngajatID, Data: p.Data, SchimbID: p.SchimbID, Sectiune: p.Sectiune, Activ: p.Activ == 1, Revizie: strconv.FormatInt(p.Revizie, 10), Stare: stare, PublicatLa: p.PublicatLa})
	}
	if err := tx.Commit(); err != nil {
		return rez, traduceEroare(err)
	}
	return rez, nil
}
func (s *Serviciu) SalveazaPlanificare(ctx context.Context, an, luna int, pozitii []PozitiePlanificare) error {
	inchisa, err := s.EsteLunaInchisa(ctx, an, luna)
	if err != nil {
		return err
	}
	if inchisa {
		return eroare("pontaj.luna_inchisa")
	}

	deLa, panaLa, err := limiteLuna(an, luna)
	if err != nil {
		return err
	}
	if len(pozitii) == 0 || len(pozitii) > 10000 {
		return eroare("planificare.lot_invalid")
	}
	return s.modifica(ctx, func(q *acces.Queries) error {
		surse, err := sursePentruPlanificare(ctx, q, deLa, panaLa)
		if err != nil {
			return err
		}
		valoriInitiale := map[string]string{}
		for k, c := range surse.ciorne {
			valoriInitiale[k] = c.Valoare
		}
		vechi := map[string]acces.Planificare{}
		for _, p := range surse.pozitii {
			vechi[p.ID] = p
		}
		schimbate := map[string]acces.Planificare{}
		for _, p := range pozitii {
			if p.Sectiune == "" && p.SchimbID != "" {
				if s, ok := surse.schimburi[p.SchimbID]; ok {
					if calcul.ProgramInSectiune(s, "DUPA_AMIAZA") {
						p.Sectiune = "DUPA_AMIAZA"
					} else {
						p.Sectiune = "GARZI"
					}
				}
			}
			if !dataValida(p.Data) || p.Data < deLa || p.Data > panaLa || (p.Sectiune != "GARZI" && p.Sectiune != "DUPA_AMIAZA") {
				return eroare("planificare.lot_invalid")
			}
			if p.ID == "" {
				if p.Revizie != "" || !p.Activ {
					return eroare("planificare.conflict")
				}
				p.ID = idNou()
			} else {
				v, ok := vechi[p.ID]
				if !ok || strconv.FormatInt(v.Revizie, 10) != p.Revizie {
					return eroare("planificare.conflict")
				}
				if v.AngajatID != p.AngajatID || v.Data != p.Data {
					return eroare("planificare.lot_invalid")
				}
			}
			if _, ok := schimbate[p.ID]; ok {
				return eroare("planificare.lot_invalid")
			}
			nou := vechi[p.ID]
			nou.ID = p.ID
			nou.AngajatID = p.AngajatID
			nou.Data = p.Data
			nou.SchimbID = p.SchimbID
			nou.Sectiune = p.Sectiune
			nou.Activ = numarBool(p.Activ)
			schimbate[p.ID] = nou
		}
		finale := []acces.Planificare{}
		for _, p := range surse.pozitii {
			if _, ok := schimbate[p.ID]; !ok {
				finale = append(finale, p)
			}
		}
		for _, p := range schimbate {
			finale = append(finale, p)
		}
		surse.pozitii = finale
		for _, p := range schimbate {
			if p.Activ == 1 {
				if motiv := surse.verifica(p, false, true); motiv != "" {
					return eroare("planificare.motiv_" + motiv)
				}
			}
			v, exista := vechi[p.ID]
			if exista && v.SchimbID == p.SchimbID && v.Activ == p.Activ && v.Sectiune == p.Sectiune {
				continue
			}
			if exista {
				n, err := q.ModificaPozitiePlanificare(ctx, acces.ModificaPozitiePlanificareParams{ID: p.ID, Revizie: v.Revizie, SchimbID: p.SchimbID, Activ: p.Activ, ModificatLa: moment()})
				if err != nil {
					return err
				}
				if n != 1 {
					return eroare("planificare.conflict")
				}
				p.Revizie = v.Revizie + 1
				if v.Sectiune != p.Sectiune {
					if err := q.ActualizeazaSectiunePozitie(ctx, p.ID, p.Sectiune, p.Revizie); err != nil {
						return err
					}
				}
			} else {
				if err := q.AdaugaPozitiePlanificare(ctx, acces.AdaugaPozitiePlanificareParams{ID: p.ID, AngajatID: p.AngajatID, Data: p.Data, SchimbID: p.SchimbID, Sectiune: p.Sectiune, Activ: p.Activ, CreatLa: moment(), ModificatLa: moment()}); err != nil {
					return err
				}
				p.Revizie = 1
			}
			if exista && v.Activ == 1 && p.Activ == 0 && calcul.AceleasiPrograme(valoriInitiale[v.AngajatID+"/"+v.Data], v.PublicatValoare) {
				if err := retrageProgramPublicat(ctx, q, surse, v); err != nil {
					return err
				}
			}
			var inainte any
			if exista {
				inainte = v
			}
			if err := jurnal(ctx, q, "planificare", p.ID, inainte, p); err != nil {
				return err
			}
		}
		return nil
	})
}

func pregatestePublicare(ctx context.Context, q *acces.Queries, c CererePublicarePlan) (PublicarePlan, error) {
	rez := PublicarePlan{Randuri: []RandPublicarePlan{}}
	deLa, panaLa, err := limiteLuna(c.An, c.Luna)
	if err != nil {
		return rez, err
	}
	sectiuneFiltru := strings.ToUpper(strings.TrimSpace(c.Sectiune))
	if sectiuneFiltru == "TOATE" {
		sectiuneFiltru = ""
	}
	if len(c.PozitiiID) == 0 || len(c.PozitiiID) > 10000 || (sectiuneFiltru != "" && sectiuneFiltru != "GARZI" && sectiuneFiltru != "DUPA_AMIAZA") {
		return rez, eroare("planificare.lot_invalid")
	}
	ids := map[string]bool{}
	for _, id := range c.PozitiiID {
		if id == "" || ids[id] {
			return rez, eroare("planificare.lot_invalid")
		}
		ids[id] = true
	}
	surse, err := sursePentruPlanificare(ctx, q, deLa, panaLa)
	if err != nil {
		return rez, err
	}
	zileSelectate := map[string]bool{}
	for _, p := range surse.pozitii {
		if ids[p.ID] {
			zileSelectate[p.AngajatID+"/"+p.Data] = true
		}
	}
	for _, p := range surse.pozitii {
		if p.Activ == 1 && zileSelectate[p.AngajatID+"/"+p.Data] {
			ids[p.ID] = true
		}
	}
	for _, p := range surse.pozitii {
		if !ids[p.ID] {
			continue
		}
		if p.Data < deLa || p.Data > panaLa || p.Activ != 1 {
			return rez, eroare("planificare.lot_invalid")
		}
		program := surse.schimburi[p.SchimbID]
		veche := surse.ciorne[p.AngajatID+"/"+p.Data]
		r := RandPublicarePlan{PozitieID: p.ID, AngajatID: p.AngajatID, Data: p.Data, SchimbID: p.SchimbID, Valoare: valoareZiPlan(surse, p.AngajatID, p.Data), Inainte: veche.Valoare, ReviziePlan: strconv.FormatInt(p.Revizie, 10), OraStart: program.OraStart, DurataMinute: program.DurataMinute, Stare: "NOUA"}
		if veche.Revizie > 0 {
			r.ReviziePontaj = strconv.FormatInt(veche.Revizie, 10)
		}
		for _, ef := range surse.efective {
			if ef.AngajatID == p.AngajatID && ef.Data == p.Data {
				r.PontajeEfective++
			}
		}
		validare := surse
		validare.intervale = nil
		for _, interval := range surse.intervale {
			if surse.cheiEfective[interval.Cheie] != p.AngajatID+"/"+p.Data {
				validare.intervale = append(validare.intervale, interval)
			}
		}
		r.Motiv = validare.verifica(p, true, true)
		if len(r.Valoare) > 1024 {
			return rez, eroare("planificare.lot_invalid")
		}
		if r.Motiv != "" {
			r.Stare = "BLOCATA"
		} else if r.PontajeEfective > 0 {
			r.Stare = "INLOCUIRE"
		} else if calcul.AceleasiPrograme(veche.Valoare, r.Valoare) {
			r.Stare = "IDENTIC"
		} else if strings.TrimSpace(veche.Valoare) != "" {
			r.Stare = "INLOCUIRE"
		}
		switch r.Stare {
		case "IDENTIC":
			rez.Identice++
		case "BLOCATA":
			rez.Blocate++
		default:
			rez.Publicabile++
		}
		rez.Randuri = append(rez.Randuri, r)
	}
	// Publicarea este atomica pe marca/zi: un program neeligibil blocheaza intregul set.
	motiveZi := map[string]string{}
	for _, r := range rez.Randuri {
		if r.Stare == "BLOCATA" {
			motiveZi[r.AngajatID+"/"+r.Data] = r.Motiv
		}
	}
	rez.Publicabile, rez.Identice, rez.Blocate = 0, 0, 0
	for i := range rez.Randuri {
		r := &rez.Randuri[i]
		if motiv := motiveZi[r.AngajatID+"/"+r.Data]; motiv != "" {
			r.Stare = "BLOCATA"
			r.Motiv = motiv
		}
		switch r.Stare {
		case "BLOCATA":
			rez.Blocate++
		case "IDENTIC":
			rez.Identice++
		default:
			rez.Publicabile++
		}
	}
	if len(rez.Randuri) != len(ids) {
		return rez, eroare("planificare.conflict")
	}
	sort.Slice(rez.Randuri, func(i, j int) bool { return rez.Randuri[i].PozitieID < rez.Randuri[j].PozitieID })
	date, err := json.Marshal(struct {
		An, Luna    int
		Sectiune    string
		Inlocuieste bool
		Randuri     []RandPublicarePlan
		Efective    []acces.PontajPrioritate
	}{c.An, c.Luna, c.Sectiune, c.Inlocuieste, rez.Randuri, surse.efective})
	if err != nil {
		return rez, err
	}
	hash := sha256.Sum256(date)
	rez.Token = hex.EncodeToString(hash[:])
	return rez, nil
}
func (s *Serviciu) PrevizualizeazaPublicarePlan(ctx context.Context, c CererePublicarePlan) (PublicarePlan, error) {
	tx, err := s.db.BeginTx(ctx, &sql.TxOptions{ReadOnly: true})
	if err != nil {
		return PublicarePlan{}, traduceEroare(err)
	}
	defer tx.Rollback()
	rez, err := pregatestePublicare(ctx, acces.New(tx), c)
	if err != nil {
		return rez, traduceEroare(err)
	}
	return rez, traduceEroare(tx.Commit())
}
func (s *Serviciu) PublicaPlanificare(ctx context.Context, c CererePublicarePlan) (PublicarePlan, error) {
	var rez PublicarePlan
	err := s.modifica(ctx, func(q *acces.Queries) error {
		var err error
		rez, err = pregatestePublicare(ctx, q, c)
		if err != nil {
			return err
		}
		if c.Token == "" || c.Token != rez.Token {
			return eroare("planificare.conflict_publicare")
		}
		deLa, panaLa, _ := limiteLuna(c.An, c.Luna)
		efective, err := q.ListaPontajePrioritate(ctx, deLa, panaLa)
		if err != nil {
			return err
		}
		reviziiZi := map[string]int64{}
		for _, r := range rez.Randuri {
			if r.Stare == "BLOCATA" {
				continue
			}
			for _, p := range efective {
				if _, deja := reviziiZi[r.AngajatID+"/"+r.Data]; !deja && p.AngajatID == r.AngajatID && p.Data == r.Data {
					if err := retragePontajPrioritar(ctx, q, p); err != nil {
						return err
					}
				}
			}
			revizie, _ := strconv.ParseInt(r.ReviziePontaj, 10, 64)
			cheieZi := r.AngajatID + "/" + r.Data
			if deja, ok := reviziiZi[cheieZi]; ok {
				revizie = deja
			} else if r.Stare != "IDENTIC" {
				revizie, err = q.SalveazaCiorna(ctx, acces.SalveazaCiornaParams{AngajatID: r.AngajatID, Data: r.Data, Valoare: r.Valoare, ModificatLa: moment()})
				if err != nil {
					return err
				}
				if err := jurnal(ctx, q, "pontaj_ciorne", r.AngajatID+"/"+r.Data, r.Inainte, CelulaSchita{AngajatID: r.AngajatID, Data: r.Data, Valoare: r.Valoare, Revizie: strconv.FormatInt(revizie, 10)}); err != nil {
					return err
				}
			}
			reviziiZi[cheieZi] = revizie
			planRev, _ := strconv.ParseInt(r.ReviziePlan, 10, 64)
			n, err := q.MarcheazaPlanificarePublicata(ctx, acces.MarcheazaPlanificarePublicataParams{ID: r.PozitieID, Revizie: planRev, PublicatPlanRevizie: planRev, PublicatPontajRevizie: revizie, PublicatValoare: r.Valoare, PublicatLa: moment()})
			if err != nil {
				return err
			}
			if n != 1 {
				return eroare("planificare.conflict_publicare")
			}
			if err := jurnal(ctx, q, "planificare_publicare", r.PozitieID, nil, r); err != nil {
				return err
			}
		}
		return nil
	})
	if err != nil {
		return PublicarePlan{}, err
	}
	return rez, nil
}

func (s *Serviciu) CitesteAcoperirePlanificare(ctx context.Context, an, luna int, posturi []string) (calcul.RaportAcoperire, error) {
	plan, err := s.CitestePlanificare(ctx, an, luna)
	if err != nil {
		return calcul.RaportAcoperire{}, err
	}
	sarbatori, err := s.CitesteCalendar(ctx, an)
	if err != nil {
		return calcul.RaportAcoperire{}, err
	}
	schimburi, err := s.ListaSchimburi(ctx)
	if err != nil {
		return calcul.RaportAcoperire{}, err
	}
	codSchimb := map[string]string{}
	for _, sc := range schimburi {
		codSchimb[sc.ID] = sc.Cod
	}
	hartaSarbatori := map[string]string{}
	for _, z := range sarbatori.Sarbatori {
		hartaSarbatori[z.Data] = z.Denumire.In(i18n.Romana)
	}
	var pozitiiSimple []calcul.PozitiePlanificareSimple
	for _, p := range plan.Pozitii {
		pozitiiSimple = append(pozitiiSimple, calcul.PozitiePlanificareSimple{
			ID:        p.ID,
			AngajatID: p.AngajatID,
			Data:      p.Data,
			SchimbID:  p.SchimbID,
			CodSchimb: codSchimb[p.SchimbID],
			Activ:     p.Activ,
		})
	}
	return calcul.AnalizeazaAcoperire(an, luna, hartaSarbatori, pozitiiSimple, posturi), nil
}

func (s *Serviciu) CitesteEchitatePlanificare(ctx context.Context, an, luna int) ([]calcul.AvertismentEchitate, error) {
	plan, err := s.CitestePlanificare(ctx, an, luna)
	if err != nil {
		return nil, err
	}
	planTrecut, _ := s.CitestePlanificare(ctx, an-1, 12)
	planViitor, _ := s.CitestePlanificare(ctx, an+1, 4)
	planViitorMai, _ := s.CitestePlanificare(ctx, an+1, 5)
	schimburi, err := s.ListaSchimburi(ctx)
	if err != nil {
		return nil, err
	}
	codSchimb := map[string]string{}
	for _, sc := range schimburi {
		codSchimb[sc.ID] = sc.Cod
	}
	calAn, _ := s.CitesteCalendar(ctx, an)
	calViitor, _ := s.CitesteCalendar(ctx, an+1)
	hartaSarbatori := map[string]string{}
	for _, z := range calAn.Sarbatori {
		hartaSarbatori[z.Data] = z.Denumire.In(i18n.Romana)
	}
	for _, z := range calViitor.Sarbatori {
		hartaSarbatori[z.Data] = z.Denumire.In(i18n.Romana)
	}

	convert := func(pl PlanificareLuna) []calcul.PozitiePlanificareSimple {
		var rez []calcul.PozitiePlanificareSimple
		for _, p := range pl.Pozitii {
			rez = append(rez, calcul.PozitiePlanificareSimple{
				ID:        p.ID,
				AngajatID: p.AngajatID,
				Data:      p.Data,
				SchimbID:  p.SchimbID,
				CodSchimb: codSchimb[p.SchimbID],
				Activ:     p.Activ,
			})
		}
		return rez
	}

	var viitorPoz []calcul.PozitiePlanificareSimple
	viitorPoz = append(viitorPoz, convert(planViitor)...)
	viitorPoz = append(viitorPoz, convert(planViitorMai)...)

	return calcul.AnalizeazaEchitate(an, luna, convert(plan), convert(planTrecut), viitorPoz, hartaSarbatori), nil
}

func (s *Serviciu) CitestePlanificatVsRealizat(ctx context.Context, an, luna int) (calcul.RaportPlanificatVsRealizat, error) {
	deLa, panaLa, err := limiteLuna(an, luna)
	if err != nil {
		return calcul.RaportPlanificatVsRealizat{}, err
	}
	tx, err := s.db.BeginTx(ctx, &sql.TxOptions{ReadOnly: true})
	if err != nil {
		return calcul.RaportPlanificatVsRealizat{}, traduceEroare(err)
	}
	defer tx.Rollback()
	q := acces.New(tx)

	oameni, err := q.ListaAngajati(ctx)
	if err != nil {
		return calcul.RaportPlanificatVsRealizat{}, traduceEroare(err)
	}

	schimburi, err := q.ListaSchimburi(ctx)
	if err != nil {
		return calcul.RaportPlanificatVsRealizat{}, traduceEroare(err)
	}
	oreSchimb := make(map[string]int)
	idSchimbCod := make(map[string]string)
	for _, sc := range schimburi {
		ore := int(sc.DurataMinute / 60)
		oreSchimb[strings.ToUpper(sc.Cod)] = ore
		oreSchimb[sc.ID] = ore
		idSchimbCod[sc.ID] = sc.Cod
	}

	intervale, err := q.IntervaleContract(ctx)
	if err != nil {
		return calcul.RaportPlanificatVsRealizat{}, traduceEroare(err)
	}
	var angajatiComp []calcul.AngajatComparativ
	for _, o := range oameni {
		if !intervale[o.ID].Intersecteaza(deLa, panaLa) {
			continue
		}
		angajatiComp = append(angajatiComp, calcul.AngajatComparativ{
			ID:      o.ID,
			Nume:    o.Nume,
			Prenume: o.Prenume,
			Marca:   o.Marca,
			Functie: textSauGol(o.Functie),
			Activ:   o.Activ == 1,
		})
	}

	pozitii, err := q.ListaPlanificare(ctx, acces.ListaPlanificareParams{DataDeLa: deLa, DataPanaLa: panaLa})
	if err != nil {
		return calcul.RaportPlanificatVsRealizat{}, traduceEroare(err)
	}
	var pozitiiComp []calcul.PozitieComparativ
	for _, p := range pozitii {
		if !intervale[p.AngajatID].Contine(p.Data) {
			continue
		}
		cod := idSchimbCod[p.SchimbID]
		if cod == "" {
			cod = p.SchimbID
		}
		ore := oreSchimb[p.SchimbID]
		if ore == 0 {
			ore = oreSchimb[strings.ToUpper(cod)]
		}
		pozitiiComp = append(pozitiiComp, calcul.PozitieComparativ{
			AngajatID: p.AngajatID,
			Data:      p.Data,
			CodSchimb: cod,
			Ore:       ore,
			Activ:     p.Activ == 1,
		})
	}

	ciorne, err := q.ListaCiorneLuna(ctx, acces.ListaCiorneLunaParams{DataDeLa: deLa, DataPanaLa: panaLa})
	if err != nil {
		return calcul.RaportPlanificatVsRealizat{}, traduceEroare(err)
	}
	var celuleComp []calcul.CelulaComparativ
	for _, c := range ciorne {
		if !intervale[c.AngajatID].Contine(c.Data) {
			continue
		}
		val := strings.TrimSpace(c.Valoare)
		if val == "" {
			continue
		}
		ore := 0
		for _, cod := range calcul.CoduriPrograme(val) {
			ore += oreSchimb[cod]
		}
		if ore == 0 {
			if h, manual := calcul.OreManuale(val); manual {
				ore = int(h / 60)
			}
		}
		celuleComp = append(celuleComp, calcul.CelulaComparativ{
			AngajatID: c.AngajatID,
			Data:      c.Data,
			Valoare:   val,
			Ore:       ore,
		})
	}

	absente, err := q.ListaAbsenteInterval(ctx, acces.ListaAbsenteIntervalParams{DeLa: deLa, PanaLa: panaLa})
	if err != nil {
		return calcul.RaportPlanificatVsRealizat{}, traduceEroare(err)
	}
	var absenteComp []calcul.AbsentaComparativ
	for _, ab := range absente {
		if !intervale[ab.AngajatID].Contine(ab.Data) {
			continue
		}
		if ab.Activ == 1 {
			absenteComp = append(absenteComp, calcul.AbsentaComparativ{
				AngajatID: ab.AngajatID,
				Data:      ab.Data,
				Cod:       ab.Cod,
			})
		}
	}

	if err := tx.Commit(); err != nil {
		return calcul.RaportPlanificatVsRealizat{}, traduceEroare(err)
	}

	rap := calcul.CalculeazaPlanificatVsRealizat(an, luna, angajatiComp, pozitiiComp, celuleComp, absenteComp)
	return rap, nil
}
