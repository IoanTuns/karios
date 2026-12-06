package main

import (
	"encoding/base64"
	"path/filepath"
	"strings"

	wruntime "github.com/wailsapp/wails/v2/pkg/runtime"

	"pontix/internal/datebaza"
	"pontix/internal/exportexcel"
	"pontix/internal/i18n"
)

type RaspunsExportExcel struct {
	NumeFisier string       `json:"nume_fisier"`
	Continut   string       `json:"continut"` // base64
	Cale       string       `json:"cale,omitempty"`
	Anulat     bool         `json:"anulat,omitempty"`
	Eroare     *MesajEroare `json:"eroare,omitempty"`
}

// ExportaPontajExcel generează registrul complet Excel (pontaj + centralizator salarii) și oferă opțiunea de salvare pe disc.
// limba: limba textelor din fișier (limba implicită a rapoartelor, F10-T06); necunoscută = limba implicită.
func (a *App) ExportaPontajExcel(an, luna int, limba string) RaspunsExportExcel {
	return a.ExportaPontajExcelCuExcluderi(an, luna, limba, nil)
}

func (a *App) ExportaPontajExcelCuExcluderi(an, luna int, limba string, exclusiID []string) RaspunsExportExcel {
	l := i18n.Limba(limba)
	if l != i18n.Romana && l != i18n.Engleza {
		l = i18n.Implicita
	}
	db := datebaza.Nou(a.db)
	date, err := db.Citeste(a.contextLucru())
	if err != nil {
		return RaspunsExportExcel{Eroare: eroareInterfata(err)}
	}
	schita, err := db.CitesteSchita(a.contextLucru(), an, luna)
	if err != nil {
		return RaspunsExportExcel{Eroare: eroareInterfata(err)}
	}
	hartaSarb := make(map[string]string)
	if cal, err := db.CitesteCalendar(a.contextLucru(), an); err == nil {
		for _, s := range cal.Sarbatori {
			hartaSarb[s.Data] = s.Denumire.In(l)
		}
	}

	bytesXlsx, err := exportexcel.GenereazaRegistruExcel(exportexcel.OptiuniExport{
		An:        an,
		Luna:      luna,
		Date:      date,
		Schita:    schita,
		ExclusiID: exclusiID,
		Sarbatori: hartaSarb,
		Limba:     l,
	})
	if err != nil {
		return RaspunsExportExcel{Eroare: eroareInterfata(err)}
	}

	numeFisier := exportexcel.NumeFisierPontaj(an, luna)
	continutB64 := base64.StdEncoding.EncodeToString(bytesXlsx)

	folder, _ := folderRapoarte()
	if a.ctx != nil {
		cale, err := wruntime.SaveFileDialog(a.ctx, wruntime.SaveDialogOptions{
			Title:            i18n.T(a.limba(), "pontaj.export_dialog_titlu", nil),
			DefaultDirectory: folder,
			DefaultFilename:  numeFisier,
			Filters: []wruntime.FileFilter{
				{DisplayName: i18n.T(a.limba(), "pontaj.export_filtru", nil), Pattern: "*.xlsx"},
			},
			CanCreateDirectories: true,
		})
		if err != nil {
			return RaspunsExportExcel{Eroare: eroareInterfata(err)}
		}
		if cale == "" {
			return RaspunsExportExcel{Anulat: true}
		}
		if !strings.EqualFold(filepath.Ext(cale), ".xlsx") {
			cale += ".xlsx"
		}
		if err := exportexcel.SalveazaVerificat(cale, bytesXlsx); err != nil {
			return RaspunsExportExcel{Eroare: &MesajEroare{Cod: "excel.salvare_esuata"}}
		}
		return RaspunsExportExcel{NumeFisier: numeFisier, Cale: cale}

	}

	return RaspunsExportExcel{
		NumeFisier: numeFisier,
		Continut:   continutB64,
	}
}
