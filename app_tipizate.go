package main

import (
	"encoding/base64"
	"errors"
	"os"
	"path/filepath"
	"strings"

	wruntime "github.com/wailsapp/wails/v2/pkg/runtime"

	"pontix/internal/calcul"
	"pontix/internal/i18n"
	"pontix/internal/rapoarte"
	"pontix/internal/tipizate"
)

func mesajTipizat(err error) *MesajEroare {
	if err == nil {
		return nil
	}
	var ec *calcul.Eroare
	if errors.As(err, &ec) {
		return &MesajEroare{Cod: ec.Cod, Param: ec.Param}
	}
	var ei *i18n.Eroare
	if errors.As(err, &ei) {
		return &MesajEroare{Cod: ei.Cod, Param: ei.Param}
	}
	return &MesajEroare{Cod: "date.eroare"}
}

// RaspunsTipizate întoarce lista șabloanelor și fișelor de tipizate lunare.
type RaspunsTipizate struct {
	Pachet tipizate.Pachet `json:"pachet"`
	Eroare *MesajEroare    `json:"eroare,omitempty"`
}

// RaspunsExportTipizateJSON întoarce pachetul serializat JSON.
type RaspunsExportTipizateJSON struct {
	JSON   string       `json:"json,omitempty"`
	Eroare *MesajEroare `json:"eroare,omitempty"`
}

func (a *App) ListaTipizate() RaspunsTipizate {
	if a.db == nil {
		return RaspunsTipizate{Eroare: &MesajEroare{Cod: "seif.blocat"}}
	}
	p, err := tipizate.Nou(a.db).Lista(a.contextLucru())
	if err != nil {
		return RaspunsTipizate{Eroare: mesajTipizat(err)}
	}
	return RaspunsTipizate{Pachet: p}
}

func (a *App) SalveazaSablonTipizat(s tipizate.Sablon) RaspunsTipizate {
	if a.db == nil {
		return RaspunsTipizate{Eroare: &MesajEroare{Cod: "seif.blocat"}}
	}
	if !a.esteAdministrator() {
		return RaspunsTipizate{Eroare: faraDrept()}
	}
	if _, err := tipizate.Nou(a.db).SalveazaSablon(a.contextLucru(), s); err != nil {
		return RaspunsTipizate{Eroare: mesajTipizat(err)}
	}
	return a.ListaTipizate()
}

func (a *App) StergeSablonTipizat(id string) RaspunsTipizate {
	if a.db == nil {
		return RaspunsTipizate{Eroare: &MesajEroare{Cod: "seif.blocat"}}
	}
	if !a.esteAdministrator() {
		return RaspunsTipizate{Eroare: faraDrept()}
	}
	if err := tipizate.Nou(a.db).StergeSablon(a.contextLucru(), id); err != nil {
		return RaspunsTipizate{Eroare: mesajTipizat(err)}
	}
	return a.ListaTipizate()
}

func (a *App) SalveazaFisaTipizat(f tipizate.Fisa) RaspunsTipizate {
	if a.db == nil {
		return RaspunsTipizate{Eroare: &MesajEroare{Cod: "seif.blocat"}}
	}
	if !a.esteAdministrator() {
		return RaspunsTipizate{Eroare: faraDrept()}
	}
	if _, err := tipizate.Nou(a.db).SalveazaFisa(a.contextLucru(), f); err != nil {
		return RaspunsTipizate{Eroare: mesajTipizat(err)}
	}
	return a.ListaTipizate()
}

func (a *App) StergeFisaTipizat(id string) RaspunsTipizate {
	if a.db == nil {
		return RaspunsTipizate{Eroare: &MesajEroare{Cod: "seif.blocat"}}
	}
	if !a.esteAdministrator() {
		return RaspunsTipizate{Eroare: faraDrept()}
	}
	if err := tipizate.Nou(a.db).StergeFisa(a.contextLucru(), id); err != nil {
		return RaspunsTipizate{Eroare: mesajTipizat(err)}
	}
	return a.ListaTipizate()
}

func (a *App) ExportaTipizateJSON() RaspunsExportTipizateJSON {
	if a.db == nil {
		return RaspunsExportTipizateJSON{Eroare: &MesajEroare{Cod: "seif.blocat"}}
	}
	text, err := tipizate.Nou(a.db).ExportaJSON(a.contextLucru())
	if err != nil {
		return RaspunsExportTipizateJSON{Eroare: mesajTipizat(err)}
	}
	return RaspunsExportTipizateJSON{JSON: text}
}

func (a *App) ImportaTipizateJSON(brut string) RaspunsTipizate {
	if a.db == nil {
		return RaspunsTipizate{Eroare: &MesajEroare{Cod: "seif.blocat"}}
	}
	if !a.esteAdministrator() {
		return RaspunsTipizate{Eroare: faraDrept()}
	}
	p, err := tipizate.Nou(a.db).ImportaJSON(a.contextLucru(), brut)
	if err != nil {
		return RaspunsTipizate{Eroare: mesajTipizat(err)}
	}
	return RaspunsTipizate{Pachet: p}
}

func (a *App) SalveazaPDFTipizate(numeFisier, pdfBase64 string) RaspunsFisierRaport {
	if a.db == nil {
		return RaspunsFisierRaport{Eroare: &MesajEroare{Cod: "seif.blocat"}}
	}
	octeti, err := base64.StdEncoding.DecodeString(pdfBase64)
	if err != nil || len(octeti) < 4 || string(octeti[:4]) != "%PDF" {
		return RaspunsFisierRaport{Eroare: &MesajEroare{Cod: "rapoarte.pdfme_negenerat"}}
	}
	folder, err := folderRapoarte()
	if err != nil {
		return RaspunsFisierRaport{Eroare: mesajRaport(err)}
	}
	nume := strings.TrimSpace(numeFisier)
	if nume == "" {
		nume = "Tipizate_lunare.pdf"
	}
	cale, err := wruntime.SaveFileDialog(a.ctx, wruntime.SaveDialogOptions{
		Title:                i18n.T(a.limba(), "rapoarte.salveaza_pdf", nil),
		DefaultDirectory:     folder,
		DefaultFilename:      nume,
		Filters:              []wruntime.FileFilter{{DisplayName: i18n.T(a.limba(), "rapoarte.filtru_pdf", nil), Pattern: "*.pdf"}},
		CanCreateDirectories: true,
	})
	if err != nil {
		return RaspunsFisierRaport{Eroare: mesajRaport(err)}
	}
	if cale == "" {
		return RaspunsFisierRaport{Anulat: true}
	}
	if !strings.EqualFold(filepath.Ext(cale), ".pdf") {
		cale += ".pdf"
	}
	if err := os.WriteFile(cale, octeti, 0600); err != nil {
		return RaspunsFisierRaport{Eroare: mesajRaport(err)}
	}
	a.raportMu.Lock()
	a.ultimulTipizatSalvat = cale
	a.raportMu.Unlock()
	return RaspunsFisierRaport{Cale: cale}
}

// DeschideTipizatSalvat deschide ultimul PDF combinat de tipizate salvat în această sesiune (cale verificată în Go).
func (a *App) DeschideTipizatSalvat() RaspunsFisierRaport {
	a.raportMu.Lock()
	cale := a.ultimulTipizatSalvat
	a.raportMu.Unlock()

	info, err := os.Stat(cale)
	if err != nil || !info.Mode().IsRegular() || deschideFisierAsociat(cale) != nil {
		return RaspunsFisierRaport{Eroare: &MesajEroare{Cod: "rapoarte.deschidere_salvat_esuata"}}
	}
	return RaspunsFisierRaport{Cale: cale}
}

// SalveazaTipizateJSON exportă șabloanele și fișele printr-un dialog nativ de salvare fișier JSON.
func (a *App) SalveazaTipizateJSON() RaspunsFisierRaport {
	if a.db == nil {
		return RaspunsFisierRaport{Eroare: &MesajEroare{Cod: "seif.blocat"}}
	}
	text, err := tipizate.Nou(a.db).ExportaJSON(a.contextLucru())
	if err != nil {
		return RaspunsFisierRaport{Eroare: mesajTipizat(err)}
	}
	folder, err := folderRapoarte()
	if err != nil {
		return RaspunsFisierRaport{Eroare: mesajRaport(err)}
	}
	cale, err := wruntime.SaveFileDialog(a.ctx, wruntime.SaveDialogOptions{
		Title:                i18n.T(a.limba(), "tipizate.exporta_json", nil),
		DefaultDirectory:     folder,
		DefaultFilename:      "pontix-tipizate.json",
		Filters:              []wruntime.FileFilter{{DisplayName: "JSON (*.json)", Pattern: "*.json"}},
		CanCreateDirectories: true,
	})
	if err != nil {
		return RaspunsFisierRaport{Eroare: mesajRaport(err)}
	}
	if cale == "" {
		return RaspunsFisierRaport{Anulat: true}
	}
	if !strings.EqualFold(filepath.Ext(cale), ".json") {
		cale += ".json"
	}
	if err := os.WriteFile(cale, []byte(text), 0600); err != nil {
		return RaspunsFisierRaport{Eroare: mesajRaport(err)}
	}
	return RaspunsFisierRaport{Cale: cale}
}

func (a *App) DeschidePDFTipizate(pdfBase64 string) RaspunsFisierRaport {
	if a.db == nil {
		return RaspunsFisierRaport{Eroare: &MesajEroare{Cod: "seif.blocat"}}
	}
	octeti, err := base64.StdEncoding.DecodeString(pdfBase64)
	if err != nil || len(octeti) < 4 || string(octeti[:4]) != "%PDF" {
		return RaspunsFisierRaport{Eroare: &MesajEroare{Cod: "rapoarte.pdfme_negenerat"}}
	}
	folder, err := folderRapoarte()
	if err != nil {
		return RaspunsFisierRaport{Eroare: mesajRaport(err)}
	}
	cale := filepath.Join(folder, "tipizate-"+rapoarte.IDNou()[:8]+".pdf")
	if err := os.WriteFile(cale, octeti, 0600); err != nil {
		return RaspunsFisierRaport{Eroare: mesajRaport(err)}
	}
	if err := deschideFisierAsociat(cale); err != nil {
		return RaspunsFisierRaport{Eroare: &MesajEroare{Cod: "rapoarte.deschidere_esuata"}}
	}
	return RaspunsFisierRaport{Cale: cale}
}
