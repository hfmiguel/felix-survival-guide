-- Pontos de interesse do Mapa. origem = 'manual' (guardado pelo utilizador, editável)
-- ou 'ficheiro' (importado de arquivos/pontos.json, só leitura; a sincronização substitui-os).
CREATE TABLE IF NOT EXISTS mapa_pontos (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL,
  lat REAL NOT NULL,
  lon REAL NOT NULL,
  tipo TEXT NOT NULL DEFAULT '',
  nota TEXT NOT NULL DEFAULT '',
  origem TEXT NOT NULL DEFAULT 'manual',
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS mapa_pontos_origem ON mapa_pontos (origem, nome);
