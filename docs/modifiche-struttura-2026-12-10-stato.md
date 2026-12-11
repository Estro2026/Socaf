# Modifiche di struttura del 10/12/2026: stato sul ramo `lavoro`

Stato: **WAITING_FOR_APPROVAL**. Tutte le modifiche sono segnate in pagina con il badge viola « DA APPROVARE n.n ». L'elenco completo con codici e fonti è in `assets/js/revisione.js` (oggetto `MOD`).

Fonti: CLIENTE (punti 2–14 del 10/12/2026) · C.1–C.5 = parti che il copywriter aveva tolto, ora tolte come nella sua consegna (PROPOSTA).

## Strumenti di revisione (barra in basso a sinistra, in ogni pagina)
- **Modifiche · n**: pannello con lo stato di ogni modifica (da approvare / ok / da rivedere), esportazione e importazione JSON, interruttore per nascondere i segni.
- **Commenta**: commenti a puntina sulla pagina, con risposta e « risolto ».
- **✎ Pennino**: il copywriter modifica i testi direttamente nella pagina. In giallo tratteggiato i punti dove deve scrivere: riquadri `data-da-scrivere`, « Servono informazioni » e testi gialli DA SOCAF. Le modifiche si esportano in JSON e si riportano in `testi-pagine.js`.
- I dati restano **nel browser di chi li scrive** (localStorage). Per condividerli si usa Esporta/Importa.

## Fatto
- **Home**: dati del hero (2.1), famiglie senza ghiaccio (2.2), detergenti dopo le macchine con 6 aree (2.3), bolla Socaf in primo piano (2.4), due formule di noleggio (2.5), schede sedi semplificate (2.6).
- **Catalogo**:
  - Verticali al primo posto; V1 tolta; uomo a terra riordinata con il segnaposto MAXIMA 55 BT PRO.
  - Combinate con MMG, MAGNA e MG PRO; METIS, KOLUMBO e purificatori tolti.
  - Battitappeto spostato sotto aspiratori; Macchine del ghiaccio spostate sotto Altri macchinari (in attesa).
- **Noleggio**:
  - Numero verde (8.1); due formule (8.2); tabella dei servizi (8.3).
  - Noleggio di lavatrici e lavastoviglie (8.4); sedi (8.5).
- **Settori**:
  - Officine ed Edilizia tolte (9.1); referenze tolte, nell'hub e nei settori (9.2).
  - Prodotti prima delle macchine (9.3); macchine Ho.Re.Ca. (9.5).
  - Testo Ho.Re.Ca. tutto della stessa dimensione (9.6); blocco specializzazioni di Industria tolto (9.7).
- **Detergenti**: Ecolabel per primo (10.1); enzimatici tolti; nuova categoria Ho.Re.Ca. (10.3); nuovo catalogo PDF (10.4).
- **Servizi**: lavastoviglie e lavatrici tra le macchine del pronto intervento e della consulenza (11.2); blocco Grenke in giallo (11.4).
- **Azienda**: Referenze tolta dalle pagine figlie. Certificazioni: tolte ISO 14001 e 45001 (C.2).
- **Contatti**: la mappa inquadra il Nord Italia (13.1).
- **Copywriter**: tolto « Oltre » (C.1); testo doppione di Settori tolto (C.4); tolte le frasi « Scopri tutti i modelli… » (C.5).

## Secondo giro, 10/12/2026 (indicazioni di Sara)
- **Referenze (12.1)**:
  - tolte la pagina e le 6 schede referenza, sia dal wireframe sia dalla pagina D18;
  - redirect 301 di `/referenze/` e delle schede verso `/azienda/chi-siamo/`.
- **E-mail delle sedi**: tutte le sedi aprono `mailto:info@socaf.it`. Verificato su Verona e Pordenone.
- **METIS, KOLUMBO, purificatori**:
  - come nella versione del copywriter (`Socaf-copy-nuovi`) non hanno testi: tolte le loro voci da `testi-pagine.js`;
  - `schede-macchina.js` è uguale alla sua versione;
  - restano fuori dal catalogo, come chiesto al punto 7.
- **Pubblica Amministrazione**: resta. La richiesta toglie solo Officine ed Edilizia.
- **MAXIMA 55 BT PRO** e **Grenke**: segnaposto gialli, da riempire con i dati di Socaf.
- **TOP CLEANER 1200**: è già nelle vasche lavapezzi.
- **SABRINA (7.4)**:
  - immagine delle lavatappezzerie;
  - la foto è quella di socaf.it, collegata e non scaricata;
  - per il sito vero va caricata nella libreria media.
- **Spazzatrici e idropulitrici**: sottocategorie e modelli uguali a socaf.it. Confronto fatto il 10/12.
- **Chi siamo (12.2, 12.3)**: aggiunti i numeri dell'azienda e le tappe. Gli anni 1983 e 1992 sono in giallo da confermare.
- **Verticali (3.2)**: nuovo indirizzo `/lavapavimenti/lavapavimenti-verticali/`, anche per le 4 schede I-MOP. Redirect 301 dai vecchi indirizzi `/lavapavimenti/i-mop/…`.
- **Contatti (13.2)**:
  - tolta la scheda « Sede principale »;
  - al suo posto i recapiti diretti: numero verde, e-mail, WhatsApp (numero da Socaf), pronto intervento, lavora con noi.

## Confronto finale, 10/12/2026
Confronto tra struttura di base, punti 2–14 e consegna del copywriter (`Copy nuovi`, registro `modifiche-copywriter-2026-12-07.csv`, 5.601 righe), su 330 pagine visualizzate.
- **Testi del copywriter presenti**:
  - 2.416 testi cambiati, 2.200 testi nuovi, 74 riquadri gialli e 337 riquadri compilati;
  - 29 righe mancavano; quasi tutte si spiegano con i punti 2–14 (pagine o blocchi tolti, conteggi cambiati).
- **Corretti oggi**:
  - **Macchine del ghiaccio (7.8)**: rimessi intro e titolo dell'approfondimento del copywriter, con tutte e 5 le sezioni, e il riquadro giallo « Elenco dei prodotti ». Il titolo « Le macchine del ghiaccio » sopra l'elenco è nuovo (PROPOSTA).
  - **Referenze nei settori (9.2)**: tolte anche le linguette con le storie di XPO, Amica Chips, Lupo, Progect e Il Gigante.
- **Parti tolte dal copywriter (C.6)**: su indicazione di Sara (« attieniti alle modifiche del copywriter ») tornano tolte come nella sua consegna:
  - sezioni Approfondimenti e card fuori tema;
  - domande frequenti, linguette e riquadri « Servono informazioni » che aveva tolto;
  - paragrafi svuotati: usato, supervalutazione, noleggio, Lavora con noi;
  - etichette « Disponibile usata », note per lo sviluppo, « Settore nuovo », nota sul catalogo.

  Al loro posto c'è il segno « Tolto ». Restano solo i casi che si spiegano con i punti 2–14.
- **Home, card Noleggio (2.5)**: testo del copywriter parola per parola; le due formule sono due riquadri distinti dentro la frase. Usato garantito invariato.
- **Chi siamo e Contatti (12, 13)**: revisione fatta qui (PROPOSTA, da approvare). Chi siamo: numeri e tappe, fusione, che cosa cambia, punti di forza e storia (titolo nuovo, 12.4), persone, sedi, modulo. Contatti: sedi e mappa in una sezione, mappa sulle cinque sedi (zoom 8 invece di 7), schede da ovest a est collegate ai marcatori (13.3).
- **Intro di Lavapavimenti**: torna la frase del copywriter « Socaf offre inoltre un servizio di consulenza… ».
- **Settori Officine ed Edilizia (9.1)**: tolti anche dai collegamenti « Dove si usa » delle schede macchina.

## Redirect 301 delle pagine tolte o spostate
Nel wireframe il vecchio indirizzo porta alla pagina nuova, che mostra la nota DEV « Redirect 301 » (oggetto `REDIRECT` in `wireframe.js`).

| Da | A | Fonte |
|---|---|---|
| `/lavapavimenti/i-mop/` e le 4 schede | `/lavapavimenti/lavapavimenti-verticali/…` | CLIENTE (3.2) |
| `/lavapavimenti/lavapavimenti-piccole/lavapavimenti-v1/` | `/lavapavimenti/lavapavimenti-piccole/` | PROPOSTA |
| `/lavapavimenti/lavapavimenti-uomo-terra/lavapavimenti-emx-50-bt-pro/` | `…/maxima-55-bt-pro/` | CLIENTE (3.4) |
| METIS, KOLUMBO | `/altri-macchinari/generatori-di-vapore/` | PROPOSTA |
| `/altri-macchinari/purificatori-aria/` e le 2 schede | `/altri-macchinari/` | PROPOSTA |
| `/altri-macchinari/battitappeti/` e la scheda | `/aspiratori/battitappeti/…` | CLIENTE |
| `/macchine-del-ghiaccio/` | `/altri-macchinari/macchine-del-ghiaccio/` | CLIENTE (7.8) |
| `/settori/officine-metalmeccanica/` | `/settori/industria/` | PROPOSTA |
| `/settori/edilizia-cantieri/` | `/settori/` | PROPOSTA |
| `/prodotti-per-la-pulizia/detergenti-enzimatici/` | `/prodotti-per-la-pulizia/` | PROPOSTA |
| `/referenze/` (indirizzo attuale), `/azienda/referenze/` (previsto) e le 6 schede di ciascuno | `/azienda/chi-siamo/` | CLIENTE (12.1) |

## Da fare / dubbi (WAITING_FOR_APPROVAL)
1. **Destinazioni dei redirect segnate PROPOSTA** (tabella sopra): da confermare.
2. **LA 511-40**: il copywriter ha cambiato l'etichetta in « Disponibile a noleggio », ma la scheda mostra ancora il blocco « Anche usata ». Da confermare con Socaf.
3. **MAXIMA 55 BT PRO, Grenke, WhatsApp, anni 1983 e 1992**: segnaposto gialli, servono i dati di Socaf.
4. **SABRINA (7.4) — MANCA**: « Lavatappezzerie: utilizzare come immagine rappresentativa il modello SABRINA » non è ancora soddisfatto. Nel mockup c'è un collegamento alla foto di socaf.it, ma il file della foto non è nel progetto. Serve la foto della SABRINA (da socaf.it o da Socaf), da caricare nella libreria media.
5. **Servizi (11.1, 11.3)**: immagini, icone e consulenza in passaggi non fatte; servono foto vere e una scelta di Graphic.
6. **Testi delle pagine tolte**: restano nei file, non si vedono; si tolgono dopo l'approvazione.
7. **Commenti e modifiche condivisi tra persone**: servirebbe un servizio esterno (decisione di scope).

## Aggiornamento dell'11/12/2026 (sostituisce le voci contrarie qui sopra)
- **Parti tolte dal copywriter (C.6)**: FAQ, linguette, riquadri, sezioni « Approfondimenti », ISO 14001/45001 e frasi sulle vasche sono tolte come nella sua consegna. L'unica divergenza rimasta (due punti elenco di Idropulitrici usate) è stata tolta. Le parti tolte di Battitappeti seguono il nuovo indirizzo `aspiratori/battitappeti`.
- **Toppe dei testi**: `TESTI_PAGINA` e `RITOCCHI` non esistono più in `wireframe.js`. Stanno in `assets/js/testi-pagine.js`, una voce per indirizzo: testi con nome (`correlateTitolo`, `crumbSottocategoria`, `crumbFamiglia`, `pillolaUsata`, `catalogoNuovo`, `senzaApprofondimenti`, `linguetteGruppi`) e, per poche pagine, `ritocchi` e `agganci` legati al testo esatto (la console avvisa se non lo trovano più).
- **Allineati al copywriter**: frase del rendiconto in Pronto intervento; frase sul catalogo delle pagine dell'usato (con numeri calcolati); pillola « usata » delle I-MOP XXL tolta.
- **LA 511-40 BT**: il nome in elenco torna « LA 511-40 BT » come nella consegna del copywriter (il cliente non si è espresso). Il dubbio sul noleggio/usato resta aperto (punto 2 sopra).
- **Home**: le tessere bianche sono visibili subito (niente lampo del fondale rosso); Settori è dentro la stessa riga di « Noleggio e usato garantito »; tolta la nota sotto i settori.
- **Redirect**: aggiunto `/referenze/` (indirizzo attuale) e le sue 6 schede. Elenco completo in `docs/sitemap-2026-12-11.md`. Verificati 25 redirect e 339 collegamenti.
- **Commenti e modifiche condivisi**: esiste l'archivio su Cloudflare (Worker `socaf-revisione` + D1, cartella `cloudflare/archivio`); il punto 7 qui sopra è superato.
- **Da confermare**: Noleggio lavatrici e Noleggio lavastoviglie (pagine nuove) — se farle o no.
