-- Metadados de cada JSON (tudo menos a lista de registos) e versão do artefato a que a sincronização pertence.
CREATE TABLE IF NOT EXISTS metadados (
  dataset TEXT PRIMARY KEY,
  json TEXT NOT NULL,
  atualizado TEXT NOT NULL
);
ALTER TABLE sincronizacoes ADD COLUMN versao_artefato INTEGER;
