package acces

import (
	"context"
	"pontix/internal/calcul"
)

func (q *Queries) IntervaleContract(ctx context.Context) (map[string]calcul.IntervalContract, error) {
	rows, err := q.db.QueryContext(ctx, "SELECT angajat_id,inceput,coalesce(sfarsit,'') FROM intervale_contract")
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	rez := map[string]calcul.IntervalContract{}
	for rows.Next() {
		var id string
		var i calcul.IntervalContract
		if err := rows.Scan(&id, &i.Inceput, &i.Sfarsit); err != nil {
			return nil, err
		}
		rez[id] = i
	}
	return rez, rows.Err()
}
