package datebaza

import (
	"context"
	"database/sql"
	"time"

	"pontix/internal/bd/acces"
	"pontix/internal/calcul"
)

func intervalContractValid(inceput, sfarsit string) bool {
	return dataValida(inceput) && (sfarsit == "" || dataValida(sfarsit) && sfarsit >= inceput)
}

func salveazaIntervalContract(ctx context.Context, tx *sql.Tx, q *acces.Queries, a Angajat, creare bool) error {
	var vechi calcul.IntervalContract
	err := tx.QueryRowContext(ctx, "SELECT inceput,coalesce(sfarsit,'') FROM intervale_contract WHERE angajat_id=?", a.ID).Scan(&vechi.Inceput, &vechi.Sfarsit)
	if err != nil && err != sql.ErrNoRows {
		return err
	}
	nou := calcul.IntervalContract{Inceput: a.InceputContract, Sfarsit: a.SfarsitContract}
	if vechi == nou {
		return nil
	}
	if nou.Inceput == "" {
		return eroare("date.interval_contract_invalid")
	}
	if !creare {
		// Dacă se modifică numai sfârșitul, prima zi afectată este cea de după limita mai mică.
		prima := nou.Inceput
		if vechi.Inceput == nou.Inceput {
			ultima := nou.Sfarsit
			if ultima == "" || vechi.Sfarsit != "" && vechi.Sfarsit < ultima {
				ultima = vechi.Sfarsit
			}
			d, _ := time.Parse(time.DateOnly, ultima)
			prima = d.AddDate(0, 0, 1).Format(time.DateOnly)
		} else if vechi.Inceput != "" {
			prima = min(prima, vechi.Inceput)
		}
		if err := verificaIstoricModificabil(ctx, tx, q, a.ID, prima); err != nil {
			return err
		}
	}
	if _, err := tx.ExecContext(ctx, "INSERT INTO intervale_contract(angajat_id,inceput,sfarsit) VALUES(?,?,nullif(?,'')) ON CONFLICT(angajat_id) DO UPDATE SET inceput=excluded.inceput,sfarsit=excluded.sfarsit", a.ID, nou.Inceput, nou.Sfarsit); err != nil {
		return err
	}
	if creare {
		return nil
	}
	return jurnal(ctx, q, "intervale_contract", a.ID, vechi, nou)
}
