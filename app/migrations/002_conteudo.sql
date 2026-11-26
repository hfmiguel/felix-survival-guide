-- Conteúdo do guia, importado dos ficheiros bd/*.json. Uma tabela por dataset:
-- id (chave do registo), ordem (posição no ficheiro) e json (o registo completo).
CREATE TABLE IF NOT EXISTS fontes      (id TEXT PRIMARY KEY, ordem INTEGER NOT NULL, json TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS alimentos   (id TEXT PRIMARY KEY, ordem INTEGER NOT NULL, json TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS plantas     (id TEXT PRIMARY KEY, ordem INTEGER NOT NULL, json TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS evidencias  (id TEXT PRIMARY KEY, ordem INTEGER NOT NULL, json TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS operacao    (id TEXT PRIMARY KEY, ordem INTEGER NOT NULL, json TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS indice      (id TEXT PRIMARY KEY, ordem INTEGER NOT NULL, json TEXT NOT NULL);
