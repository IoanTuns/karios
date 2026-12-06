-- F09-T49 (D131): zona separată de tipizate lunare (șabloane și fișe repetitive cu număr de copii per pagină).
-- +goose Up
CREATE TABLE tipizate_sabloane (
    id                TEXT PRIMARY KEY,
    denumire          TEXT NOT NULL CHECK (length(denumire) BETWEEN 1 AND 120),
    titlu             TEXT NOT NULL CHECK (length(titlu) BETWEEN 1 AND 200),
    subtitlu          TEXT NOT NULL DEFAULT '',
    cod_formular      TEXT NOT NULL DEFAULT '',
    coloane_json      TEXT NOT NULL CHECK (json_valid(coloane_json)),
    sigla_base64      TEXT NOT NULL DEFAULT '',
    hasureaza_weekend INTEGER NOT NULL DEFAULT 1 CHECK (hasureaza_weekend IN (0, 1)),
    activ             INTEGER NOT NULL DEFAULT 1 CHECK (activ IN (0, 1)),
    creat_la          TEXT NOT NULL,
    modificat_la      TEXT NOT NULL
) STRICT;

CREATE TABLE tipizate_fise (
    id              TEXT PRIMARY KEY,
    sablon_id       TEXT NOT NULL REFERENCES tipizate_sabloane(id),
    compartiment    TEXT NOT NULL DEFAULT '',
    denumire        TEXT NOT NULL CHECK (length(denumire) BETWEEN 1 AND 160),
    camera          TEXT NOT NULL DEFAULT '',
    parametri       TEXT NOT NULL DEFAULT '',
    serie           TEXT NOT NULL DEFAULT '',
    copii_implicite INTEGER NOT NULL DEFAULT 1 CHECK (copii_implicite BETWEEN 0 AND 50),
    ordine          INTEGER NOT NULL DEFAULT 0,
    activ           INTEGER NOT NULL DEFAULT 1 CHECK (activ IN (0, 1)),
    creat_la        TEXT NOT NULL,
    modificat_la    TEXT NOT NULL
) STRICT;

CREATE INDEX idx_tipizate_fise_sablon ON tipizate_fise(sablon_id);

-- +goose Down
DROP INDEX IF EXISTS idx_tipizate_fise_sablon;
DROP TABLE IF EXISTS tipizate_fise;
DROP TABLE IF EXISTS tipizate_sabloane;
