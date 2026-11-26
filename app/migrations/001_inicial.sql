-- Dados do utilizador (Pessoas, Estoque, Listas, luz, Alquimia). Chave-valor, valor em JSON.
CREATE TABLE IF NOT EXISTS dados (
  chave TEXT PRIMARY KEY,
  valor TEXT NOT NULL,
  atualizado TEXT NOT NULL
);
