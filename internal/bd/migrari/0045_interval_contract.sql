-- +goose Up
-- Lipsa unui rând păstrează istoricul angajaților fără date cunoscute.
CREATE TABLE intervale_contract (
    angajat_id TEXT PRIMARY KEY REFERENCES angajati(id) ON DELETE CASCADE,
    inceput TEXT NOT NULL CHECK (length(inceput)=10 AND date(inceput,'+0 days') IS inceput),
    sfarsit TEXT CHECK (sfarsit IS NULL OR (length(sfarsit)=10 AND date(sfarsit,'+0 days') IS sfarsit AND sfarsit>=inceput))
) STRICT;

-- +goose Down
DROP TABLE intervale_contract;
