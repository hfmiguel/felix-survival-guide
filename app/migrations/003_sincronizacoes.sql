-- Registo de cada sincronização: versão do JSON, número de registos e data.
CREATE TABLE IF NOT EXISTS sincronizacoes (
  dataset TEXT PRIMARY KEY,
  versao INTEGER,
  registos INTEGER NOT NULL,
  sincronizado_em TEXT NOT NULL
);
