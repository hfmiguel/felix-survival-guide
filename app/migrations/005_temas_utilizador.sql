-- Temas pedidos pelo utilizador (fichas feitas com uma LLM e importadas).
-- Ficam fora dos JSON do artefato: a sincronização e as atualizações do ZIP não as apagam.
CREATE TABLE IF NOT EXISTS temas_utilizador (
  id TEXT PRIMARY KEY,
  categoria_id TEXT NOT NULL,
  subseccao_id TEXT NOT NULL,
  documento TEXT NOT NULL,
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);
