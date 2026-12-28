// Package tipizate gestionează șabloanele și fișele lunare repetitive (F09-T49, D131),
// complet separate de rapoartele de pontaj.
package tipizate

import (
	"context"
	"crypto/rand"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"errors"
	"strings"
	"time"
	"unicode/utf8"

	"pontix/internal/calcul"
)

// Coloana descrie o coloană din tabelul zilnic (1..28/29/30/31) al unui tipizat.
type Coloana struct {
	Titlu         string  `json:"titlu"`
	LatimeProcent float64 `json:"latime_procent"`
	ValoareFixa   string  `json:"valoare_fixa,omitempty"`
}

// Sablon definește structura unui tip de fișă lunară (titlu, coloane, antet/subsol).
type Zone struct {
	Stanga  string `json:"stanga"`
	Centru  string `json:"centru"`
	Dreapta string `json:"dreapta"`
}

type AntetSubsol struct {
	Antet  Zone `json:"antet"`
	Subsol Zone `json:"subsol"`
}

type Sablon struct {
	AntetSubsol      *AntetSubsol `json:"antet_subsol,omitempty"`
	ID               string       `json:"id"`
	Denumire         string       `json:"denumire"`
	Titlu            string       `json:"titlu"`
	Subtitlu         string       `json:"subtitlu"`
	CodFormular      string       `json:"cod_formular"`
	Coloane          []Coloana    `json:"coloane"`
	SiglaBase64      string       `json:"sigla_base64"`
	HasureazaWeekend bool         `json:"hasureaza_weekend"`
	Activ            bool         `json:"activ"`
}

// Fisa reprezintă o instanță concretă de tipizat (ex. un frigider, o hotă sau o încăpere).
type Fisa struct {
	ID             string `json:"id"`
	SablonID       string `json:"sablon_id"`
	Compartiment   string `json:"compartiment"`
	Denumire       string `json:"denumire"`
	Camera         string `json:"camera"`
	Parametri      string `json:"parametri"`
	Serie          string `json:"serie"`
	CopiiImplicite int    `json:"copii_implicite"`
	Ordine         int    `json:"ordine"`
	Activ          bool   `json:"activ"`
}

// Pachet reunește șabloanele și fișele pentru listare, export și import JSON.
type Pachet struct {
	Sabloane []Sablon `json:"sabloane"`
	Fise     []Fisa   `json:"fise"`
}

// Serviciu oferă operații de citire, salvare și import/export peste baza SQLite.
type Serviciu struct {
	db *sql.DB
}

func Nou(db *sql.DB) *Serviciu {
	return &Serviciu{db: db}
}

func idNou() string {
	b := make([]byte, 8)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

func moment() string {
	return time.Now().UTC().Format(time.RFC3339)
}

func b2i(b bool) int {
	if b {
		return 1
	}
	return 0
}

func eroare(cod string, param ...map[string]string) error {
	var p map[string]string
	if len(param) > 0 {
		p = param[0]
	}
	return &calcul.Eroare{Cod: cod, Param: p}
}

// Lista întoarce toate șabloanele și fișele ordonate predictibil.
func (s *Serviciu) Lista(ctx context.Context) (Pachet, error) {
	rez := Pachet{Sabloane: []Sablon{}, Fise: []Fisa{}}
	randuri, err := s.db.QueryContext(ctx, `
		SELECT id, denumire, titlu, subtitlu, cod_formular, coloane_json, sigla_base64, hasureaza_weekend, activ, antet_subsol_json
		FROM tipizate_sabloane
		ORDER BY denumire COLLATE NOCASE, id`)
	if err != nil {
		return rez, err
	}
	defer randuri.Close()
	for randuri.Next() {
		var sab Sablon
		var colJSON, antetSubsolJSON string
		var hasW, act int
		if err := randuri.Scan(&sab.ID, &sab.Denumire, &sab.Titlu, &sab.Subtitlu, &sab.CodFormular, &colJSON, &sab.SiglaBase64, &hasW, &act, &antetSubsolJSON); err != nil {
			return rez, err
		}
		if err := json.Unmarshal([]byte(antetSubsolJSON), &sab.AntetSubsol); err != nil {
			return rez, err
		}
		if err := json.Unmarshal([]byte(colJSON), &sab.Coloane); err != nil {
			sab.Coloane = []Coloana{}
		}
		sab.HasureazaWeekend = hasW == 1
		sab.Activ = act == 1
		rez.Sabloane = append(rez.Sabloane, sab)
	}
	if err := randuri.Err(); err != nil {
		return rez, err
	}

	randuriF, err := s.db.QueryContext(ctx, `
		SELECT id, sablon_id, compartiment, denumire, camera, parametri, serie, copii_implicite, ordine, activ
		FROM tipizate_fise
		ORDER BY compartiment COLLATE NOCASE, ordine, denumire COLLATE NOCASE, id`)
	if err != nil {
		return rez, err
	}
	defer randuriF.Close()
	for randuriF.Next() {
		var f Fisa
		var act int
		if err := randuriF.Scan(&f.ID, &f.SablonID, &f.Compartiment, &f.Denumire, &f.Camera, &f.Parametri, &f.Serie, &f.CopiiImplicite, &f.Ordine, &act); err != nil {
			return rez, err
		}
		f.Activ = act == 1
		rez.Fise = append(rez.Fise, f)
	}
	return rez, randuriF.Err()
}

func valideazaSablon(sab *Sablon) error {
	sab.Denumire = strings.TrimSpace(sab.Denumire)
	sab.Titlu = strings.TrimSpace(sab.Titlu)
	sab.Subtitlu = strings.TrimSpace(sab.Subtitlu)
	sab.CodFormular = strings.TrimSpace(sab.CodFormular)
	if utf8.RuneCountInString(sab.CodFormular) > 160 {
		return eroare("rapoarte.text_invalid")
	}
	if sab.AntetSubsol != nil {
		for _, zona := range []Zone{sab.AntetSubsol.Antet, sab.AntetSubsol.Subsol} {
			for _, text := range []string{zona.Stanga, zona.Centru, zona.Dreapta} {
				if utf8.RuneCountInString(text) > 180 {
					return eroare("rapoarte.text_invalid")
				}
			}
		}
	}
	if sab.Denumire == "" || len([]rune(sab.Denumire)) > 120 {
		return eroare("tipizate.denumire_invalida")
	}
	if sab.Titlu == "" || len([]rune(sab.Titlu)) > 200 {
		return eroare("tipizate.titlu_invalid")
	}
	if len(sab.Coloane) == 0 || len(sab.Coloane) > 12 {
		return eroare("tipizate.coloane_invalide")
	}
	for i := range sab.Coloane {
		sab.Coloane[i].Titlu = strings.TrimSpace(sab.Coloane[i].Titlu)
		if sab.Coloane[i].Titlu == "" {
			return eroare("tipizate.coloane_invalide")
		}
		if sab.Coloane[i].LatimeProcent <= 0 {
			sab.Coloane[i].LatimeProcent = 100.0 / float64(len(sab.Coloane))
		}
	}
	return nil
}

func valideazaFisa(f *Fisa) error {
	f.SablonID = strings.TrimSpace(f.SablonID)
	f.Compartiment = strings.TrimSpace(f.Compartiment)
	f.Denumire = strings.TrimSpace(f.Denumire)
	f.Camera = strings.TrimSpace(f.Camera)
	f.Parametri = strings.TrimSpace(f.Parametri)
	f.Serie = strings.TrimSpace(f.Serie)
	if f.SablonID == "" {
		return eroare("tipizate.sablon_invalid")
	}
	if f.Denumire == "" || len([]rune(f.Denumire)) > 160 {
		return eroare("tipizate.denumire_invalida")
	}
	if f.CopiiImplicite < 0 || f.CopiiImplicite > 50 {
		return eroare("tipizate.copii_invalide")
	}
	return nil
}

// SalveazaSablon inserează sau actualizează un șablon de tipizat.
func (s *Serviciu) SalveazaSablon(ctx context.Context, sab Sablon) (Sablon, error) {
	if err := valideazaSablon(&sab); err != nil {
		return sab, err
	}
	if strings.TrimSpace(sab.ID) == "" {
		sab.ID = "sab-" + idNou()
	}
	colBytes, err := json.Marshal(sab.Coloane)
	if err != nil {
		return sab, err
	}
	antetSubsolBytes, err := json.Marshal(sab.AntetSubsol)
	if err != nil {
		return sab, err
	}
	acum := moment()
	_, err = s.db.ExecContext(ctx, `
		INSERT INTO tipizate_sabloane (id, denumire, titlu, subtitlu, cod_formular, coloane_json, sigla_base64, hasureaza_weekend, activ, creat_la, modificat_la, antet_subsol_json)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
		ON CONFLICT(id) DO UPDATE SET
			denumire = excluded.denumire,
			titlu = excluded.titlu,
			subtitlu = excluded.subtitlu,
			cod_formular = excluded.cod_formular,
			coloane_json = excluded.coloane_json,
			sigla_base64 = excluded.sigla_base64,
			antet_subsol_json = excluded.antet_subsol_json,
			hasureaza_weekend = excluded.hasureaza_weekend,
			activ = excluded.activ,
			modificat_la = excluded.modificat_la`,
		sab.ID, sab.Denumire, sab.Titlu, sab.Subtitlu, sab.CodFormular, string(colBytes), sab.SiglaBase64, b2i(sab.HasureazaWeekend), b2i(sab.Activ), acum, acum, string(antetSubsolBytes))
	return sab, err
}

// StergeSablon șterge un șablon dacă nu este folosit de nicio fișă.
func (s *Serviciu) StergeSablon(ctx context.Context, id string) error {
	var folosiri int
	if err := s.db.QueryRowContext(ctx, `SELECT COUNT(*) FROM tipizate_fise WHERE sablon_id = ?`, id).Scan(&folosiri); err != nil {
		return err
	}
	if folosiri > 0 {
		return eroare("tipizate.sablon_folosit")
	}
	_, err := s.db.ExecContext(ctx, `DELETE FROM tipizate_sabloane WHERE id = ?`, id)
	return err
}

// SalveazaFisa inserează sau actualizează o fișă de tipizat.
func (s *Serviciu) SalveazaFisa(ctx context.Context, f Fisa) (Fisa, error) {
	if err := valideazaFisa(&f); err != nil {
		return f, err
	}
	var exista int
	if err := s.db.QueryRowContext(ctx, `SELECT COUNT(*) FROM tipizate_sabloane WHERE id = ?`, f.SablonID).Scan(&exista); err != nil {
		return f, err
	}
	if exista == 0 {
		return f, eroare("tipizate.sablon_invalid")
	}
	if strings.TrimSpace(f.ID) == "" {
		f.ID = "fisa-" + idNou()
	}
	acum := moment()
	_, err := s.db.ExecContext(ctx, `
		INSERT INTO tipizate_fise (id, sablon_id, compartiment, denumire, camera, parametri, serie, copii_implicite, ordine, activ, creat_la, modificat_la)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
		ON CONFLICT(id) DO UPDATE SET
			sablon_id = excluded.sablon_id,
			compartiment = excluded.compartiment,
			denumire = excluded.denumire,
			camera = excluded.camera,
			parametri = excluded.parametri,
			serie = excluded.serie,
			copii_implicite = excluded.copii_implicite,
			ordine = excluded.ordine,
			activ = excluded.activ,
			modificat_la = excluded.modificat_la`,
		f.ID, f.SablonID, f.Compartiment, f.Denumire, f.Camera, f.Parametri, f.Serie, f.CopiiImplicite, f.Ordine, b2i(f.Activ), acum, acum)
	return f, err
}

// StergeFisa elimină o fișă după ID.
func (s *Serviciu) StergeFisa(ctx context.Context, id string) error {
	_, err := s.db.ExecContext(ctx, `DELETE FROM tipizate_fise WHERE id = ?`, id)
	return err
}

// ExportaJSON serializează toate șabloanele și fișele într-un JSON portabil.
func (s *Serviciu) ExportaJSON(ctx context.Context) (string, error) {
	p, err := s.Lista(ctx)
	if err != nil {
		return "", err
	}
	b, err := json.MarshalIndent(p, "", "  ")
	if err != nil {
		return "", err
	}
	return string(b), nil
}

// ImportaJSON validează și importă (upsert tranzacțional) un pachet JSON de șabloane și fișe.
func (s *Serviciu) ImportaJSON(ctx context.Context, brut string) (Pachet, error) {
	var p Pachet
	if err := json.Unmarshal([]byte(brut), &p); err != nil {
		return Pachet{}, eroare("tipizate.json_invalid")
	}
	if len(p.Sabloane) == 0 && len(p.Fise) == 0 {
		return Pachet{}, eroare("tipizate.json_gol")
	}
	sabloaneID := map[string]bool{}
	for i := range p.Sabloane {
		if err := valideazaSablon(&p.Sabloane[i]); err != nil {
			return Pachet{}, err
		}
		if strings.TrimSpace(p.Sabloane[i].ID) == "" {
			p.Sabloane[i].ID = "sab-" + idNou()
		}
		sabloaneID[p.Sabloane[i].ID] = true
	}
	for i := range p.Fise {
		if err := valideazaFisa(&p.Fise[i]); err != nil {
			return Pachet{}, err
		}
		if strings.TrimSpace(p.Fise[i].ID) == "" {
			p.Fise[i].ID = "fisa-" + idNou()
		}
	}

	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return Pachet{}, err
	}
	defer tx.Rollback()
	acum := moment()
	for _, sab := range p.Sabloane {
		colBytes, err := json.Marshal(sab.Coloane)
		if err != nil {
			return Pachet{}, err
		}
		antetSubsolBytes, err := json.Marshal(sab.AntetSubsol)
		if err != nil {
			return Pachet{}, err
		}
		if _, err := tx.ExecContext(ctx, `
			INSERT INTO tipizate_sabloane (id, denumire, titlu, subtitlu, cod_formular, coloane_json, sigla_base64, hasureaza_weekend, activ, creat_la, modificat_la, antet_subsol_json)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
			ON CONFLICT(id) DO UPDATE SET
				denumire = excluded.denumire,
				titlu = excluded.titlu,
				subtitlu = excluded.subtitlu,
				cod_formular = excluded.cod_formular,
				coloane_json = excluded.coloane_json,
				sigla_base64 = excluded.sigla_base64,
			antet_subsol_json = excluded.antet_subsol_json,
				hasureaza_weekend = excluded.hasureaza_weekend,
				activ = excluded.activ,
				modificat_la = excluded.modificat_la`,
			sab.ID, sab.Denumire, sab.Titlu, sab.Subtitlu, sab.CodFormular, string(colBytes), sab.SiglaBase64, b2i(sab.HasureazaWeekend), b2i(sab.Activ), acum, acum, string(antetSubsolBytes)); err != nil {
			return Pachet{}, err
		}
	}
	for _, f := range p.Fise {
		if !sabloaneID[f.SablonID] {
			var exista int
			if err := tx.QueryRowContext(ctx, `SELECT COUNT(*) FROM tipizate_sabloane WHERE id = ?`, f.SablonID).Scan(&exista); err != nil {
				return Pachet{}, err
			}
			if exista == 0 {
				return Pachet{}, eroare("tipizate.sablon_invalid")
			}
		}
		if _, err := tx.ExecContext(ctx, `
			INSERT INTO tipizate_fise (id, sablon_id, compartiment, denumire, camera, parametri, serie, copii_implicite, ordine, activ, creat_la, modificat_la)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
			ON CONFLICT(id) DO UPDATE SET
				sablon_id = excluded.sablon_id,
				compartiment = excluded.compartiment,
				denumire = excluded.denumire,
				camera = excluded.camera,
				parametri = excluded.parametri,
				serie = excluded.serie,
				copii_implicite = excluded.copii_implicite,
				ordine = excluded.ordine,
				activ = excluded.activ,
				modificat_la = excluded.modificat_la`,
			f.ID, f.SablonID, f.Compartiment, f.Denumire, f.Camera, f.Parametri, f.Serie, f.CopiiImplicite, f.Ordine, b2i(f.Activ), acum, acum); err != nil {
			return Pachet{}, err
		}
	}
	if err := tx.Commit(); err != nil {
		return Pachet{}, err
	}
	return s.Lista(ctx)
}

var _ = errors.Is
