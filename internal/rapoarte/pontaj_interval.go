package rapoarte

import (
	"context"
	"database/sql"
	"fmt"
	"time"

	"pontix/internal/bd/acces"
)

// adaugaPontajInterval refoloseste celulele lunare; nu deduce ore din planificare.
func (b *bazaRaport) adaugaPontajInterval(ctx context.Context, tx *sql.Tx, c Cerere, acum time.Time) error {
	deLa, e := time.Parse(time.DateOnly, b.parametri["de_la"].(string))
	if e != nil {
		return e
	}
	panaLa, e := time.Parse(time.DateOnly, b.parametri["pana_la"].(string))
	if e != nil {
		return e
	}
	definitie := definitieStandard("PONTAJ_LUNAR")
	definitie.Continut.Coloane = []string{"angajat", "marca", "zile"}
	lunar := func(luna time.Time) (Document, error) {
		cerere := c
		cerere.An = luna.Year()
		cerere.Luna = int(luna.Month())
		return pregatesteStandard(ctx, tx, acces.New(tx), definitie, cerere, acum)
	}
	luna := time.Date(c.An, time.Month(c.Luna), 1, 0, 0, 0, 0, time.UTC)
	principal, e := lunar(luna)
	if e != nil {
		return e
	}
	documente := map[string]Document{luna.Format("2006-01"): principal}
	for zi := deLa; zi.Before(panaLa); zi = zi.AddDate(0, 0, 1) {
		cheie := zi.Format("2006-01")
		if _, ok := documente[cheie]; !ok {
			d, err := lunar(zi)
			if err != nil {
				return err
			}
			documente[cheie] = d
		}
	}
	type celula struct{ valoare, culoare string }
	valori := map[string]map[string]celula{}
	coloane := map[string]Coloana{}
	for _, d := range documente {
		for j, col := range d.Coloane {
			if !dataColoana.MatchString(col.Cod) {
				continue
			}
			coloane[col.Cod] = col
			for _, r := range d.Randuri {
				if r.Grup {
					continue
				}
				marca := r.Valori[1]
				if valori[marca] == nil {
					valori[marca] = map[string]celula{}
				}
				culoare := ""
				if j < len(r.Culori) {
					culoare = r.Culori[j]
				}
				valori[marca][col.Cod] = celula{r.Valori[j], culoare}
			}
		}
	}
	doc := principal
	doc.Coloane = append([]Coloana{}, principal.Coloane[:2]...)
	coduri := []string{"angajat", "marca"}
	date := []string{}
	for zi := deLa; zi.Before(panaLa); zi = zi.AddDate(0, 0, 1) {
		data := zi.Format(time.DateOnly)
		col := coloane[data]
		col.Cod = fmt.Sprintf("zi_%03d", len(date)+1)
		col.Titlu = zi.Format("02.\n01.\n2006")
		doc.Coloane = append(doc.Coloane, col)
		coduri = append(coduri, col.Cod)
		date = append(date, data)
	}
	doc.Randuri = nil
	randuri := [][]any{}
	for i, r := range principal.Randuri {
		nou := Rand{Grup: r.Grup, Aldin: r.Aldin, Valori: append([]string{}, r.Valori[:2]...), Culori: make([]string, 2)}
		grup := 0
		if r.Grup {
			grup = 1
		}
		rand := []any{i, grup, r.Valori[0], r.Valori[1]}
		for _, data := range date {
			v := valori[r.Valori[1]][data]
			if r.Grup {
				v = celula{}
			}
			nou.Valori = append(nou.Valori, v.valoare)
			nou.Culori = append(nou.Culori, v.culoare)
			rand = append(rand, v.valoare)
		}
		doc.Randuri = append(doc.Randuri, nou)
		randuri = append(randuri, rand)
	}
	cols := append([]string{"rand", "grup"}, coduri...)
	if e := b.adauga(ctx, "pontaj_interval", cols, randuri); e != nil {
		return e
	}
	b.standard = append(b.standard, documentStandard{tabel: "pontaj_interval", doc: doc, coduri: coduri})
	return nil
}
