-- +goose Up
ALTER TABLE tipizate_sabloane ADD COLUMN antet_subsol_json TEXT NOT NULL DEFAULT '{}';

-- +goose Down
ALTER TABLE tipizate_sabloane DROP COLUMN antet_subsol_json;
