-- Archivio della revisione del mockup (stati, commenti, testi della pennina).
-- Stesse tabelle e colonne usate prima su Supabase.
CREATE TABLE IF NOT EXISTS rev_stati (
  punto TEXT PRIMARY KEY,
  s TEXT NOT NULL,
  chi TEXT,
  quando TEXT
);
CREATE TABLE IF NOT EXISTS rev_commenti (
  id TEXT PRIMARY KEY,
  pagina TEXT NOT NULL,
  sel TEXT,
  x REAL DEFAULT 0,
  y REAL DEFAULT 0,
  risolto INTEGER DEFAULT 0,
  msg TEXT NOT NULL DEFAULT '[]',   -- JSON: [{ chi, testo, quando }]
  aggiornato TEXT
);
CREATE INDEX IF NOT EXISTS rev_commenti_pagina ON rev_commenti (pagina);
CREATE TABLE IF NOT EXISTS rev_testi (
  pagina TEXT NOT NULL,
  chiave TEXT NOT NULL,
  prima TEXT,
  dopo TEXT,
  nome TEXT,
  indirizzo TEXT,
  chi TEXT,
  quando TEXT,
  PRIMARY KEY (pagina, chiave)
);
