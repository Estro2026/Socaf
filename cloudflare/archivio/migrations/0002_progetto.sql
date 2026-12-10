-- Un solo archivio per più mockup: ogni riga ha il suo « progetto » (come faceva la versione su Supabase).
-- I dati già presenti appartengono al progetto « socaf ».
ALTER TABLE rev_commenti ADD COLUMN progetto TEXT NOT NULL DEFAULT 'socaf';
CREATE INDEX IF NOT EXISTS rev_commenti_progetto ON rev_commenti (progetto, pagina);

CREATE TABLE rev_stati_nuova (
  progetto TEXT NOT NULL DEFAULT 'socaf',
  punto TEXT NOT NULL,
  s TEXT NOT NULL,
  chi TEXT,
  quando TEXT,
  PRIMARY KEY (progetto, punto)
);
INSERT INTO rev_stati_nuova (progetto, punto, s, chi, quando) SELECT 'socaf', punto, s, chi, quando FROM rev_stati;
DROP TABLE rev_stati;
ALTER TABLE rev_stati_nuova RENAME TO rev_stati;

CREATE TABLE rev_testi_nuova (
  progetto TEXT NOT NULL DEFAULT 'socaf',
  pagina TEXT NOT NULL,
  chiave TEXT NOT NULL,
  prima TEXT,
  dopo TEXT,
  nome TEXT,
  indirizzo TEXT,
  chi TEXT,
  quando TEXT,
  PRIMARY KEY (progetto, pagina, chiave)
);
INSERT INTO rev_testi_nuova (progetto, pagina, chiave, prima, dopo, nome, indirizzo, chi, quando) SELECT 'socaf', pagina, chiave, prima, dopo, nome, indirizzo, chi, quando FROM rev_testi;
DROP TABLE rev_testi;
ALTER TABLE rev_testi_nuova RENAME TO rev_testi;
