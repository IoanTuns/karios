package main

import (
	"context"
	"errors"

	"pontix/internal/datebaza"
	"pontix/internal/diagnoza"
	"pontix/internal/i18n"
	"pontix/internal/portabil"
	"pontix/internal/stocare"
)

// MesajEroare păstrează codul și parametrii pentru traducerea în React.
type MesajEroare struct {
	Cod   string            `json:"cod"`
	Param map[string]string `json:"param"`
}

type RaspunsDate struct {
	Date   *datebaza.Date `json:"date"`
	Eroare *MesajEroare   `json:"eroare"`
}

type RaspunsBackup struct {
	Cale   string       `json:"cale"`
	Eroare *MesajEroare `json:"eroare"`
}

func (a *App) CreeazaBackup() RaspunsBackup {
	radacina := a.radacina
	if radacina == "" {
		foldere, err := portabil.Pregateste()
		if err != nil {
			return RaspunsBackup{Eroare: eroareInterfata(err)}
		}
		radacina = foldere.Radacina
	}
	cale, err := stocare.BackupManual(a.contextLucru(), a.db, radacina, a.seif.CheieDate)
	if err != nil {
		return RaspunsBackup{Eroare: eroareInterfata(err)}
	}
	return RaspunsBackup{Cale: cale}
}

func eroareInterfata(err error) *MesajEroare {
	mesaj := &MesajEroare{Cod: "date.eroare"}
	var e *i18n.Eroare
	if errors.As(err, &e) {
		mesaj.Cod, mesaj.Param = e.Cod, e.Param
	}
	return mesaj
}

func (a *App) DateInitiale() RaspunsDate { return a.raspunsDate(nil) }

func (a *App) SalveazaAngajat(angajat datebaza.Angajat) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).SalveazaAngajat(a.contextLucru(), angajat))
}

func (a *App) SalveazaCategorieProgram(categorie datebaza.CategorieProgram) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).SalveazaCategorieProgram(a.contextLucru(), categorie))
}

func (a *App) SchimbaActivAngajat(id string, activ bool) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).SchimbaActiv(a.contextLucru(), id, activ))
}

func (a *App) AtribuieCategorieProgramLot(angajatIDs []string, categorieID string) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).AtribuieCategorieProgramLot(a.contextLucru(), angajatIDs, categorieID))
}

func (a *App) SchimbaActivAngajatiLot(ids []string, activ bool) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).SchimbaActivLot(a.contextLucru(), ids, activ))
}

func (a *App) SalveazaNormaIntreaga(minute int64) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).SalveazaNorma(a.contextLucru(), minute))
}

func (a *App) AdaugaSectie(denumire i18n.Text) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).AdaugaSectie(a.contextLucru(), denumire))
}

func (a *App) AdaugaDepartament(sectieID string, denumire i18n.Text) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).AdaugaDepartament(a.contextLucru(), sectieID, denumire))
}

func (a *App) RedenumesteSectie(id string, denumire i18n.Text) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).RedenumesteSectie(a.contextLucru(), id, denumire))
}

func (a *App) RedenumesteDepartament(id string, denumire i18n.Text) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).RedenumesteDepartament(a.contextLucru(), id, denumire))
}

func (a *App) IncarcaDemo() RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).IncarcaDemo(a.contextLucru()))
}

// contextLucru e contextul operațiilor; poartă autorul pentru jurnal (contul autentificat, F15-T08).
func (a *App) contextLucru() context.Context {
	ctx := a.ctx
	if ctx == nil {
		ctx = context.Background()
	}
	return datebaza.CuActor(ctx, a.actorCurent())
}

func (a *App) raspunsDate(err error) RaspunsDate {
	stop := diagnoza.Cronometreaza("Date.Citeste")
	defer stop(&err)

	var date datebaza.Date
	if err == nil {
		date, err = datebaza.Nou(a.db).Citeste(a.contextLucru())
	}
	if err != nil {
		return RaspunsDate{Eroare: eroareInterfata(err)}
	}
	return RaspunsDate{Date: &date}
}

func (a *App) SalveazaElementNomenclator(tip string, element datebaza.ElementNomenclator) RaspunsDate {
	return a.raspunsDate(datebaza.Nou(a.db).SalveazaElementNomenclator(a.contextLucru(), tip, element))
}
