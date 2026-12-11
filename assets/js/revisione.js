/* ==========================================================================
   Socaf · livello di revisione del mockup (10/12/2026)

   1. Segni « DA APPROVARE »: ogni elemento con data-modifica="<punto>" ha un bordo e un'etichetta
      con il numero del punto. Il pannello « Modifiche » elenca quelle della pagina, con lo stato
      (da approvare / approvata / da rivedere).
   2. Commenti stile Figma: con « Commenta » si clicca un punto della pagina, si apre un filo,
      si risponde e si risolve.
   3. Pennino: il copywriter scrive sulla pagina. I punti da scrivere o integrare sono segnati
      (data-da-scrivere, riquadri « Servono informazioni », gialli DA SOCAF). « Esporta » scarica
      un file con le modifiche, per indirizzo di pagina e nome del testo (testi-pagine.js).

   Stato, commenti e testi si salvano online su Cloudflare (Worker + D1, cartella cloudflare/archivio, 11/12/2026)
   e li vede chiunque apra il link; in locale (localStorage) resta una copia. « Esporta » / « Importa »
   restano come riserva. In questo file c'è solo la chiave pubblicabile, nessuna password.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- registro --
     p = punto dell'elenco del 10/12/2026 · f = fonte (CLIENTE = elenco di modifiche,
     COPYWRITER = proposta del copywriter applicata, PROPOSTA = lettura nostra di un punto ambiguo) */
  var MOD = {
    '2.1': { t: 'Numeri aziendali: +150 macchine, +5.000 prodotti, 5 sedi, Dal 1982', f: 'CLIENTE' },
    '2.2': { t: 'Famiglie: Lavastoviglie e Lavatrici dentro, Macchine del ghiaccio fuori (anche dal menu)', f: 'CLIENTE' },
    '2.3': { t: 'Blocco « Detergenti, attrezzature e consumabili » subito dopo le macchine, con le aree e i collegamenti', f: 'CLIENTE', d: 'Impostazione PROPOSTA: sei aree con collegamento. La categoria Ho.Re.Ca. è nuova (punto 10).' },
    '2.4': { t: 'Fusione: bolla Socaf in primo piano, più grande di Bottoni e Tecno Clean', f: 'CLIENTE' },
    '2.5': { t: 'Noleggio: breve e lungo termine distinti anche visivamente', f: 'CLIENTE' },
    '2.7': { t: 'Le sedi nelle altre pagine: stesse schede semplificate', f: 'PROPOSTA' },
    '2.6': { t: 'Sedi: schede semplificate (provincia, indirizzo, telefono, e-mail, « Vedi la sede »)', f: 'CLIENTE', d: 'Applicato alla scheda condivisa: vale per home, noleggio e tutte le pagine che mostrano le sedi (PROPOSTA).' },
    '3.1': { t: 'Lavapavimenti: sottocategorie Verticali, Piccole, Uomo a terra, Uomo a bordo, Combinate', f: 'CLIENTE' },
    '3.2': { t: '« i-mop » diventa « Lavapavimenti verticali »', f: 'CLIENTE', d: 'Nuovo indirizzo /lavapavimenti/lavapavimenti-verticali/, anche per le 4 schede. Redirect 301 da /lavapavimenti/i-mop/.' },
    '3.4': { t: 'Uomo a terra: MAXIMA 55 BT PRO al posto di EMX 50 BT PRO', f: 'CLIENTE', d: 'La MAXIMA 55 BT PRO non è nel catalogo: servono nome, immagine, descrizione e scheda.' },
    '3.6': { t: 'Combinate: MMG, MAGNA e MG PRO anche qui (stessa scheda di « Uomo a bordo »)', f: 'CLIENTE', d: 'Un prodotto in due sottocategorie, un solo indirizzo. « MG PRO COMBINATA » è un nome nuovo: da verificare.' },
    '5.1': { t: 'Idropulitrici: tipologie come su socaf.it (ordine delle categorie, prodotti, « Alte prestazioni »)', f: 'CLIENTE', d: 'Ordine: fredda, calda, impianti fissi, autonome, alte prestazioni. Prodotti e link identici al sito online.' },
    '6.1': { t: 'Battitappeto passa negli aspiratori (sesta sottocategoria)', f: 'CLIENTE', d: 'Indirizzo nuovo /aspiratori/battitappeti/ (redirect dal vecchio).' },
    '7.1': { t: 'Altri macchinari: sottocategorie aggiornate (via purificatori e battitappeto, dentro macchine del ghiaccio)', f: 'CLIENTE' },
    '7.3': { t: 'Generatori di vapore: tolti METIS e KOLUMBO', f: 'CLIENTE' },
    '7.4': { t: 'Lavatappezzerie: immagine del modello SABRINA', f: 'CLIENTE', d: 'Foto della SABRINA da avere (socaf.it o Socaf).' },
    '7.8': { t: 'Macchine del ghiaccio: sottocategoria nuova di Altri macchinari, in attesa di Socaf', f: 'CLIENTE' },
    '8.1': { t: 'Numero verde cliccabile', f: 'CLIENTE' },
    '8.2': { t: 'Solo due formule: breve e lungo termine (via il noleggio stagionale)', f: 'CLIENTE' },
    '8.3': { t: 'Tabella con righe e colonne invertite: servizi a confronto', f: 'CLIENTE' },
    '8.4': { t: 'Pagine nuove: Noleggio lavatrici e Noleggio lavastoviglie', f: 'CLIENTE' },
    '8.5': { t: '« Dove ritirare e consegnare »: schede sede come in home', f: 'CLIENTE' },
    '9.1': { t: 'Settori: via Officine e meccanica, Edilizia e cantieri (menu e collegamenti)', f: 'CLIENTE' },
    '9.2': { t: 'Settori: via tutti i blocchi delle referenze', f: 'CLIENTE' },
    '9.3': { t: 'Ordine dei blocchi: prima i prodotti, poi le macchine (Assistenza sociosanitaria, Ho.Re.Ca., Imprese di pulizia, Retail)', f: 'CLIENTE' },
    '9.5': { t: 'Ho.Re.Ca.: lavastoviglie, lavabicchieri e macchine del ghiaccio tra le macchine', f: 'CLIENTE' },
    '9.6': { t: 'Ho.Re.Ca.: stessa dimensione del testo in tutta la descrizione', f: 'CLIENTE' },
    '9.7': { t: 'Industria: via il blocco delle specializzazioni', f: 'CLIENTE' },
    '10.1': { t: 'Detergenti: Ecolabel prima categoria', f: 'CLIENTE' },
    '10.2': { t: 'Detergenti: via « Detergenti enzimatici »', f: 'CLIENTE' },
    '10.3': { t: 'Detergenti: categoria nuova Ho.Re.Ca., immagine in attesa', f: 'CLIENTE' },
    '10.4': { t: 'Detergenti: elemento per scaricare il nuovo catalogo PDF (file in attesa)', f: 'CLIENTE' },
    '11.1': { t: 'Pronto intervento: pagina ridisegnata (foto, punti con icone, tappe dell’assistenza, manutenzione in quattro tappe)', f: 'CLIENTE', d: 'Impostazione PROPOSTA (10/12/2026): stessi testi del copywriter, al posto delle linguette. Titoletti brevi delle tappe e delle icone: PROPOSTA, presi dalle parole del testo. Foto: scatti Socaf già nel progetto.' },
    '11.2': { t: 'Macchine dei servizi: card con icona per ogni tipologia, anche lavastoviglie, lavabicchieri, lavapentole e lavatrici', f: 'CLIENTE', d: 'Al posto della striscia di icone. Tipologie prese dal testo del copywriter. Lavapentole porta alla sottocategoria Lavaoggetti (INFERENZA). Icone illustrate del sito: le foto di lavastoviglie, lavatrici e robot nel materiale mostrano altro.' },
    '11.3': { t: 'Consulenza tecnica: gerarchia rivista (consulenza e percorso, analisi in quattro tappe, piano di lavoro, test in loco, famiglie di macchine)', f: 'CLIENTE', d: 'Impostazione PROPOSTA (10/12/2026): stessi testi del copywriter, al posto delle linguette.' },
    '11.4': { t: 'Soluzioni di finanziamento: blocco Grenke (informazioni in attesa di Socaf)', f: 'CLIENTE' },
    '11.5': { t: 'Soluzioni di finanziamento: formule in evidenza e in schede con icone, gamma con foto', f: 'CLIENTE', d: 'Impostazione PROPOSTA (10/12/2026): stessi testi del copywriter, al posto delle linguette. Titoli delle schede: PROPOSTA.' },
    '12.1': { t: 'Chi siamo: via il blocco referenze, layout riorganizzato', f: 'CLIENTE', d: 'Nuovo ordine (PROPOSTA): numeri e tappe, fusione, che cosa cambia, punti di forza e storia, persone, sedi, modulo.' },
    '12.4': { t: 'Chi siamo: la sezione a schede scende dopo la fusione e ha un titolo suo (prima ripeteva « Chi siamo »)', f: 'PROPOSTA', d: 'Titolo proposto: « Punti di forza e storia delle tre aziende ». Revisione chiesta al punto 12.' },
    '12.2': { t: 'Chi siamo: i numeri dell’azienda, gli stessi della home', f: 'PROPOSTA', d: 'Revisione strutturale chiesta al punto 12.' },
    '12.3': { t: 'Chi siamo: « Tre storie, un’unica azienda », linea del tempo 1982 · 1983 · 1992 · 2027 con le tre aziende', f: 'PROPOSTA', d: 'Al posto delle tappe e delle linguette Socaf, Bottoni, Tecno Clean (stessi testi). Anni di Bottoni (1983) e Tecno Clean (1992) indicati dal copywriter il 11/12/2026.' },
    '12.6': { t: 'Chi siamo su mobile: i dodici punti di forza in un carosello, una scheda alla volta', f: 'CLIENTE', d: 'Prima erano 12 righe in colonna (circa 900 px di scroll). Ora: una scheda per volta, frecce avanti e indietro, contatore (es. 3 / 12) e scorrimento con il dito. Su computer e tablet non cambia nulla.' },
    '16.2': { t: 'Mobile: « 1 azienda dal 1° gennaio 2027 » centrata nella bolla', f: 'CLIENTE', d: 'La bolla è un po’ più grande e il testo ha margine interno uguale a destra e a sinistra, senza andare a capo a metà.' },
    '16.3': { t: 'Regola: nessuna parola spezzata (italiano e inglese)', f: 'CLIENTE', d: 'Controllato su tutte le pagine a 320, 360, 390, 768 e 1440 px. Corretto il caso « sul cam-po » nei punti di forza di Chi siamo, le tabelle delle schede tecniche su mobile (etichetta sopra, valore sotto) e i titoli lunghi.' },
    '16.4': { t: 'Mobile: la pagina non scivola più mentre si scorre', f: 'CLIENTE', d: 'Scorrendo sul telefono la barra del browser compare e scompare e la pagina ricalcolava altezze e sfondi a ogni passaggio (« layer che si sposta », menu che si stringe e si allarga). Ora su touch si ricalcola solo se cambia la larghezza (rotazione).' },
    '16.5': { t: 'Consulenza tecnica, « Analisi e scelta » su mobile: frecce avanti / indietro', f: 'CLIENTE', d: 'Dentro ogni card ci sono le frecce avanti / indietro con il conteggio « n / 4 », al posto del pulsante « Passaggio successivo ». Le quattro schede hanno la stessa altezza su mobile, quindi cambiando passaggio niente scatta.' },
    '16.6': { t: 'Home su mobile: la pagina non si allarga né si sposta di lato', f: 'CLIENTE', d: 'Il video dell’hero è più largo dello schermo: ora è ritagliato in modo forzato e, se la pagina risulta comunque più larga dello schermo, il video torna nella larghezza dello schermo (effetto « desktop su mobile », spostamenti laterali e zoom).' },
    '16.1': { t: 'Menu su mobile: si vede tutto appena si apre, senza scorrere', f: 'CLIENTE', d: 'Voci più compatte che seguono l’altezza dello schermo; con il menu aperto la barra Modifiche · Commenta · Pennino si nasconde. Corretto anche il pulsante che mostrava « Chiudi » a menu chiuso (un testo salvato per sbaglio dal pennino) e il pennino non lo modifica più.' },
    '15.1': { t: 'Lavastoviglie e Lavatrici: tolte le sezioni « Anche a noleggio » e « Anche usata »', f: 'CLIENTE', d: 'Per ora le pagine Noleggio lavastoviglie e Noleggio lavatrici (8.4) non sono più collegate dalla pagina Noleggio: esistono ancora, ma non si raggiungono da lì.' },
    '12.5': { t: 'Chi siamo: « Che cosa facciamo » con foto e numeri, punti di forza in dodici schede con icona', f: 'PROPOSTA', d: 'Revisione grafica e strutturale chiesta il 10/12/2026. Ordine: fusione, che cosa cambia, tre storie, che cosa facciamo, punti di forza, persone, sedi, modulo. Numeri: aggiunto « +130 collaboratori » dal testo del copywriter.' },
    '13.1': { t: 'Contatti: mappa più vicina, inquadrata sulle cinque sedi', f: 'CLIENTE', d: 'Zoom 8 su desktop e laptop (prima 7), 7 su tablet, 6 su mobile: il più vicino in cui le cinque sedi stanno nel riquadro.' },
    '13.3': { t: 'Contatti: sedi e mappa in una sola sezione, schede da ovest a est come i marcatori; scheda e marcatore si accendono insieme', f: 'PROPOSTA', d: 'Revisione chiesta al punto 13. Prima erano due sezioni separate (Le nostre sedi, Dove siamo).' },
    '13.2': { t: 'Contatti: al posto della scheda « Sede principale », i recapiti diretti con icone (numero verde in evidenza, e-mail, WhatsApp)', f: 'PROPOSTA', d: 'Revisione strutturale chiesta al punto 13. Numero WhatsApp da Socaf.' },
    '13.4': { t: 'Contatti: pagina ridisegnata (foto al vivo nello sfondo della testata con i tre canali, poi il modulo, poi sedi e mappa)', f: 'PROPOSTA', d: 'Revisione grafica e strutturale chiesta il 10/12/2026. Foto segnaposto: scatto Socaf da scegliere.' },
    'C.2': { t: 'Consegna del copywriter: tolte le certificazioni ISO 14001 e ISO 45001', f: 'COPYWRITER' },
    'C.3': { t: 'Consegna del copywriter: tolta la ragione sociale e « sede principale » da schede, footer e mappa', f: 'COPYWRITER' },
    'C.4': { t: 'Consegna del copywriter: Settori, tolto il testo di socaf.it doppione', f: 'COPYWRITER' },
    'C.5': { t: 'Consegna del copywriter: tolti « Scopri tutti i modelli di… » in Altri macchinari', f: 'COPYWRITER' },
    'C.6': { t: 'Consegna del copywriter: tolte le parti che aveva tolto (sezioni Approfondimenti, card, domande, linguette, riquadri, paragrafi ed etichette)', f: 'COPYWRITER', d: 'Rimesse il 09/12, tolte di nuovo il 10/12 su indicazione di Sara: « attieniti alle modifiche del copywriter ». Elenco in docs/modifiche-struttura-2026-12-10-stato.md.' }
  };
  window.SOCAF_MODIFICHE = MOD;

  /* versione per il cliente (assets/js/config-cliente.js): solo « Commenta », archivio a parte */
  var CLIENTE = !!window.SOCAF_CLIENTE;
  if (CLIENTE && !window.REV_PROGETTO) window.REV_PROGETTO = 'socaf-cliente';
  var PROG = String(window.REV_PROGETTO || 'socaf').toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 60);
  /* la copia locale è separata per progetto (Socaf mantiene i nomi di sempre: socaf-rev-…) */
  var K_STATO = PROG + '-rev-stato', K_COMM = PROG + '-rev-commenti', K_TESTI = PROG + '-rev-testi', K_UI = PROG + '-rev-ui', K_NOME = 'socaf-rev-nome';
  function leggi(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  /* scrive la copia locale; per stati, commenti e testi invia all'archivio online solo ciò che è cambiato */
  function scrivi(k, v) {
    var condiviso = k === K_STATO || k === K_COMM || k === K_TESTI, prima = condiviso && !scrivi.quieto ? leggi(k, {}) : null;
    if (k === K_COMM) Object.keys(v || {}).forEach(function (p) { (v[p] || []).forEach(function (c) { if (!c.id) c.id = idComm(); }); });
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    if (prima) invia(k, prima, v);
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function pagina() { return location.pathname.replace(/^.*\/(wireframes\/)?/, '') + location.search; }
  var STATI = { da: 'Da approvare', ok: 'Approvata', rivedi: 'Da rivedere' };

  /* percorso stabile di un elemento (dal body), per ritrovarlo al caricamento */
  function percorso(el) {
    var p = [];
    while (el && el !== document.body && el.nodeType === 1) {
      if (el.id && !/^rev-/.test(el.id)) { p.unshift('#' + el.id); break; }
      var i = 1, s = el;
      while ((s = s.previousElementSibling)) if (s.tagName === el.tagName) i++;
      p.unshift(el.tagName.toLowerCase() + ':nth-of-type(' + i + ')');
      el = el.parentElement;
    }
    return p.join('>');
  }
  function trova(sel) { try { return document.querySelector(sel.charAt(0) === '#' ? sel : 'body>' + sel); } catch (e) { return null; } }

  /* ------------------------------------------------------------------- stile --- */
  var CSS = [
    '[data-modifica]{outline:2px dashed #7c3aed !important;outline-offset:4px;position:relative}',
    'body.rev-off [data-modifica]{outline:none !important}',
    '.rev-tag{position:absolute;z-index:40;top:-12px;left:-6px;font:600 11px/1 system-ui,sans-serif;letter-spacing:.02em;background:#7c3aed;color:#fff;padding:4px 7px;border-radius:999px;cursor:pointer;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.2)}',
    '.rev-tag.ok{background:#15803d}.rev-tag.rivedi{background:#c2410c}',
    'body.rev-off .rev-tag,body.rev-off .rev-pin,body.rev-off .rev-tolto{display:none}',
    '.rev-tolto{position:relative;margin:12px auto;max-width:1240px;padding:12px 16px 12px 16px;border:2px dashed #7c3aed;border-radius:12px;color:#4c1d95 !important;-webkit-text-fill-color:#4c1d95 !important;background:rgba(245,243,255,.92);font:600 13px/1.4 system-ui,sans-serif}',
    '#rev-bar{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;gap:6px;font:13px/1.2 system-ui,sans-serif}',
    '#rev-bar button{border:0;border-radius:999px;padding:9px 13px;background:#1f2937;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}',
    '#rev-bar button[aria-pressed=true]{background:#7c3aed}',
    '#rev-panel{position:fixed;left:14px;bottom:62px;z-index:2147483000;width:min(380px,calc(100vw - 28px));max-height:60vh;overflow:auto;background:#fff;color:#1f2937;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.28);font:13px/1.4 system-ui,sans-serif;padding:14px}',
    '#rev-panel h3{font-size:14px;margin:0 0 10px}#rev-panel ol{margin:0;padding:0;list-style:none}',
    '#rev-panel li{border-top:1px solid #eee;padding:9px 0}#rev-panel li b{color:#7c3aed}#rev-panel .f{font-size:11px;color:#6b7280}',
    '#rev-panel select{font:inherit;margin-top:5px}#rev-panel .d{color:#4b5563;margin-top:3px}#rev-panel a{color:#7c3aed;cursor:pointer}',
    '#rev-panel .azioni{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}#rev-panel .azioni button{border:1px solid #d1d5db;background:#fff;border-radius:8px;padding:6px 9px;cursor:pointer;font:inherit}',
    'body.rev-commenta,body.rev-commenta *{cursor:crosshair !important}',
    '.rev-pin{position:absolute;z-index:2147482000;width:26px;height:26px;margin:-26px 0 0 0;border-radius:50% 50% 50% 0;background:#f59e0b;color:#111;font:700 12px/26px system-ui;text-align:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3)}',
    '.rev-pin.risolto{background:#9ca3af;opacity:.7}',
    '#rev-filo{position:absolute;z-index:2147482500;width:280px;background:#fff;color:#1f2937;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.3);font:13px/1.4 system-ui,sans-serif;padding:12px}',
    '#rev-filo .m{border-bottom:1px solid #eee;padding:6px 0}#rev-filo .m b{font-size:12px}#rev-filo .m small{color:#6b7280}',
    '#rev-filo textarea{width:100%;box-sizing:border-box;min-height:60px;margin-top:8px;font:inherit}#rev-filo .azioni{display:flex;gap:6px;justify-content:flex-end;margin-top:6px}',
    '#rev-filo button{border:0;border-radius:8px;padding:6px 10px;cursor:pointer;background:#7c3aed;color:#fff;font:inherit}#rev-filo button.sec{background:#e5e7eb;color:#111}',
    'body.rev-penna .rev-editabile{outline:1px dotted #2563eb;outline-offset:2px;cursor:text}',
    'body.rev-penna .rev-editabile:focus{outline:2px solid #2563eb;background:rgba(37,99,235,.06)}',
    '.rev-cambiato{box-shadow:inset 0 -2px 0 #2563eb}',
    'body.rev-penna .rev-scrivere{outline:2px solid #2563eb !important;outline-offset:3px}',
    'body.rev-penna .rev-scrivere::before{content:"✎ da scrivere";position:absolute;transform:translateY(-120%);font:600 10px/1 system-ui;background:#2563eb;color:#fff;padding:3px 6px;border-radius:999px;pointer-events:none}',
    '@media print{#rev-bar,#rev-panel,.rev-tag,.rev-pin,#rev-filo{display:none !important}}'
  ].join('\n');

  /* ---------------------------------------------------------- 1 · modifiche --- */
  function statoDi(p) { return (leggi(K_STATO, {})[p] || {}).s || 'da'; }
  function segnaModifiche() {
    if (CLIENTE) return;
    var stati = leggi(K_STATO, {});
    document.querySelectorAll('[data-modifica]').forEach(function (el) {
      if (el.querySelector(':scope > .rev-tag')) return;
      var p = el.getAttribute('data-modifica'), s = (stati[p] || {}).s || 'da';
      var tag = document.createElement('span');
      tag.className = 'rev-tag' + (s !== 'da' ? ' ' + s : ''); tag.setAttribute('aria-hidden', 'true');
      tag.textContent = (s === 'ok' ? '✓ ' : s === 'rivedi' ? '! ' : 'DA APPROVARE ') + p;
      tag.title = (MOD[p] ? MOD[p].t + ' · ' : '') + STATI[s];
      tag.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); apriPannello(); });
      if (/^(IMG|INPUT|TEXTAREA|TABLE|UL|OL)$/.test(el.tagName)) el.parentNode.insertBefore(tag, el);
      else el.appendChild(tag);
    });
  }
  function puntiPagina() {
    var u = {};
    document.querySelectorAll('[data-modifica]').forEach(function (el) { u[el.getAttribute('data-modifica')] = 1; });
    return Object.keys(u).sort(function (a, b) { return a.localeCompare(b, 'it', { numeric: true }); });
  }

  /* --------------------------------------------------------------- pannello --- */
  var panel = null;
  function apriPannello(forza) {
    if (CLIENTE) return;
    if (panel && !forza) { panel.remove(); panel = null; premi('rev-b-mod', false); return; }
    if (panel) panel.remove();
    panel = document.createElement('div'); panel.id = 'rev-panel';
    var stati = leggi(K_STATO, {}), pp = puntiPagina();
    var h = '<h3>Modifiche di questa pagina (' + pp.length + ')</h3>';
    h += pp.length ? '<ol>' + pp.map(function (p) {
      var m = MOD[p] || { t: 'Modifica', f: '' }, s = (stati[p] || {}).s || 'da';
      return '<li><b>' + esc(p) + '</b> ' + esc(m.t) + ' <span class="f">· ' + esc(m.f) + '</span>' +
        (m.d ? '<div class="d">' + esc(m.d) + '</div>' : '') +
        '<div><select data-p="' + esc(p) + '">' + Object.keys(STATI).map(function (k) { return '<option value="' + k + '"' + (k === s ? ' selected' : '') + '>' + STATI[k] + '</option>'; }).join('') +
        '</select> <a data-vai="' + esc(p) + '">Mostra</a></div></li>';
    }).join('') + '</ol>' : '<p>Nessuna modifica di struttura su questa pagina.</p>';
    var nc = (leggi(K_COMM, {})[pagina()] || []).filter(function (c) { return !c.risolto; }).length;
    var nt = Object.keys(leggi(K_TESTI, {})[pagina()] || {}).length;
    h += '<p class="f" style="margin-top:10px">Commenti aperti: ' + nc + ' · Testi cambiati con il pennino: ' + nt + '<br>' + statoArchivio() + '</p>';
    h += '<div class="azioni"><button data-a="esporta">Esporta tutto (.json)</button><button data-a="importa">Importa</button><button data-a="nascondi">' + (document.body.classList.contains('rev-off') ? 'Mostra i segni' : 'Nascondi i segni') + '</button></div>';
    panel.innerHTML = h;
    document.body.appendChild(panel); premi('rev-b-mod', true);
    panel.addEventListener('change', function (e) {
      var p = e.target.getAttribute('data-p'); if (!p) return;
      var st = leggi(K_STATO, {}); st[p] = { s: e.target.value, quando: new Date().toISOString(), chi: leggi(K_NOME, '') }; scrivi(K_STATO, st);
      document.querySelectorAll('.rev-tag').forEach(function (t) { t.remove(); }); segnaModifiche();
    });
    panel.addEventListener('click', function (e) {
      var v = e.target.getAttribute('data-vai'), az = e.target.getAttribute('data-a');
      if (v) { var el = document.querySelector('[data-modifica="' + v + '"]'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      if (az === 'esporta') esporta();
      if (az === 'importa') importa();
      if (az === 'nascondi') { document.body.classList.toggle('rev-off'); apriPannello(true); }
    });
  }

  /* --------------------------------------------------------------- commenti --- */
  function nome() {
    var n = leggi(K_NOME, '');
    if (!n) { var r = ''; try { r = window.prompt('Il tuo nome (compare nei commenti e negli stati):', '') || ''; } catch (e) { r = ''; } n = r.trim() || 'Anonimo'; if (r.trim()) scrivi(K_NOME, n); }
    return n;
  }
  function commenti() { return leggi(K_COMM, {})[pagina()] || []; }
  function salvaCommenti(arr) { var t = leggi(K_COMM, {}); t[pagina()] = arr; scrivi(K_COMM, t); }
  function disegnaPin() {
    document.querySelectorAll('.rev-pin').forEach(function (p) { p.remove(); });
    commenti().forEach(function (c, i) {
      var el = trova(c.sel); if (!el) return;
      var r = el.getBoundingClientRect();
      var pin = document.createElement('div');
      pin.className = 'rev-pin' + (c.risolto ? ' risolto' : '');
      pin.textContent = i + 1; pin.title = c.msg[0] ? c.msg[0].autore + ': ' + c.msg[0].testo : '';
      pin.style.left = (r.left + window.scrollX + r.width * c.x) + 'px';
      pin.style.top = (r.top + window.scrollY + r.height * c.y) + 'px';
      pin.addEventListener('click', function (e) { e.stopPropagation(); apriFilo(i, pin); });
      document.body.appendChild(pin);
    });
  }
  var filo = null;
  function chiudiFilo() { if (filo) { filo.remove(); filo = null; } }
  function apriFilo(i, ancora) {
    chiudiFilo();
    var arr = commenti(), c = arr[i];
    filo = document.createElement('div'); filo.id = 'rev-filo';
    filo.innerHTML = (c.msg.map(function (m) { return '<div class="m"><b>' + esc(m.autore) + '</b> <small>' + esc(new Date(m.data).toLocaleString('it-IT')) + '</small><div>' + esc(m.testo) + '</div></div>'; }).join('') || '') +
      '<textarea placeholder="' + (c.msg.length ? 'Rispondi…' : 'Scrivi un commento…') + '"></textarea>' +
      '<div class="azioni"><button class="sec" data-a="risolvi">' + (c.risolto ? 'Riapri' : 'Risolvi') + '</button><button class="sec" data-a="elimina">Elimina</button><button data-a="invia">Invia</button></div>';
    var r = ancora.getBoundingClientRect();
    filo.style.left = Math.min(r.right + window.scrollX + 8, window.scrollX + document.documentElement.clientWidth - 296) + 'px';
    filo.style.top = (r.top + window.scrollY) + 'px';
    document.body.appendChild(filo);
    var ta = filo.querySelector('textarea'); ta.focus();
    filo.addEventListener('click', function (e) {
      e.stopPropagation();
      var az = e.target.getAttribute('data-a'); if (!az) return;
      arr = commenti(); c = arr[i];
      if (az === 'invia' && ta.value.trim()) c.msg.push({ autore: nome(), testo: ta.value.trim(), data: new Date().toISOString() });
      if (az === 'risolvi') c.risolto = !c.risolto;
      if (az === 'elimina' && window.confirm('Eliminare questo filo di commenti?')) arr.splice(i, 1);
      else if (az === 'invia' && !c.msg.length) return;
      salvaCommenti(arr.filter(function (x) { return x.msg.length; })); chiudiFilo(); disegnaPin();
    });
  }
  function clicCommento(e) {
    if (!document.body.classList.contains('rev-commenta')) return;
    if (e.target.closest('#rev-bar,#rev-panel,#rev-filo,.rev-pin')) return;
    e.preventDefault(); e.stopPropagation();
    var el = e.target, r = el.getBoundingClientRect();
    var arr = commenti();
    arr.push({ sel: percorso(el), x: (e.clientX - r.left) / (r.width || 1), y: (e.clientY - r.top) / (r.height || 1), risolto: false, msg: [], pagina: pagina() });
    salvaCommenti(arr); disegnaPin();
    var pins = document.querySelectorAll('.rev-pin'); apriFilo(arr.length - 1, pins[pins.length - 1]);
    modoCommenta(false);
  }
  function modoCommenta(on) { document.body.classList.toggle('rev-commenta', on); premi('rev-b-comm', on); }

  /* ----------------------------------------------------------------- pennino --- */
  /* 10/12/2026 (Sara: « ogni testo, qualsiasi testo può essere modificato con il pennino »).
     Unità modificabile = l'elemento più esterno che ha testo proprio (non solo figli): un paragrafo con un link dentro è un'unità,
     il testo di una card, di un pulsante, del menu o del footer è un'unità. I contenitori di sezione non lo diventano mai. */
  /* .burger = pulsante del menu su mobile: il suo testo cambia da solo (Menu / Chiudi), non è un testo da correggere */
  var ESCLUDI = '.devnote,.dn-drawer,#rev-bar,#rev-panel,#rev-filo,.block-id,[data-devbar],.rev-tag,.rev-pin,.burger,script,style,noscript,svg,template,select,option,textarea';
  var CONTENITORI = /^(HTML|BODY|MAIN|SECTION|ARTICLE|ASIDE|HEADER|FOOTER|NAV|FORM|UL|OL|DL|TABLE|THEAD|TBODY|TFOOT|TR|DETAILS|FIELDSET|FIGURE)$/;
  function haTesto(el) { for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return true; return false; }
  function unita(el) {
    var u = null;
    for (var x = el; x && x.nodeType === 1 && x !== document.body; x = x.parentElement) {
      if (x.closest(ESCLUDI)) return null;
      if (!CONTENITORI.test(x.tagName) && !/(^| )(row|block|wrap|grid|tiles)( |$)/.test(x.className || '') && haTesto(x)) u = x;
    }
    return u;
  }
  function rendiModificabile(el) {
    el.setAttribute('contenteditable', 'true'); el.setAttribute('spellcheck', 'false'); el.classList.add('rev-editabile');
    if (!el.hasAttribute('data-rev-prima')) el.setAttribute('data-rev-prima', testoPulito(el));
  }
  function tutteLeUnita() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return /\S/.test(n.nodeValue) ? 1 : 3; } }), set = [];
    for (var n; (n = w.nextNode());) { var u = n.parentElement && unita(n.parentElement); if (u && set.indexOf(u) < 0) set.push(u); }
    return set;
  }
  function nomeTesto(el) { var n = el.closest('[data-tp],[data-testo],[data-da-scrivere]'); return n ? (n.getAttribute('data-tp') || n.getAttribute('data-testo') || n.getAttribute('data-da-scrivere')) : null; }
  function testoPulito(el) { var c = el.cloneNode(true); c.querySelectorAll('.rev-tag,.todo,svg,script,style').forEach(function (x) { x.remove(); }); return c.textContent.replace(/\s+/g, ' ').trim(); }
  function modoPenna(on) {
    document.body.classList.toggle('rev-penna', on); premi('rev-b-penna', on);
    if (on) tutteLeUnita().forEach(rendiModificabile);
    else document.querySelectorAll('.rev-editabile').forEach(function (el) { el.removeAttribute('contenteditable'); el.removeAttribute('spellcheck'); el.classList.remove('rev-editabile'); });
    document.querySelectorAll('[data-da-scrivere],.need-info,[title="DA SOCAF"]').forEach(function (el) { if (!el.closest(ESCLUDI)) el.classList.toggle('rev-scrivere', on); });
  }
  function salvaTesto(el) {
    var prima = el.getAttribute('data-rev-prima'), dopo = testoPulito(el);
    var tutti = leggi(K_TESTI, {}), t = tutti[pagina()] || {}, k = percorso(el);
    if (dopo === prima) delete t[k];
    else t[k] = { prima: prima, dopo: dopo, nome: nomeTesto(el), indirizzo: (document.querySelector('[data-devbar]') || {}).getAttribute ? document.querySelector('[data-devbar]').getAttribute('data-url') : '', chi: leggi(K_NOME, ''), quando: new Date().toISOString() };
    tutti[pagina()] = t; scrivi(K_TESTI, tutti);
    el.classList.toggle('rev-cambiato', dopo !== prima);
  }
  /* nodi di testo dell'elemento (senza etichette di revisione e svg), con l'indice « a spazi compressi » di ogni carattere */
  function nodiTesto(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentElement.closest('.rev-tag,.todo,svg,script,style') ? 2 : 1; } }), out = [];
    for (var n; (n = w.nextNode());) out.push(n);
    return out;
  }
  function applicaUno(el, prima, dopo) {
    var nodi = nodiTesto(el);
    if (!nodi.length) { el.insertBefore(document.createTextNode(dopo), el.firstChild); return; }
    /* posizioni nel testo compresso (come testoPulito) → nodo e posizione reale */
    var mappa = [], spazio = true;
    nodi.forEach(function (n) { for (var i = 0; i < n.nodeValue.length; i++) { var sp = /\s/.test(n.nodeValue[i]); if (sp && spazio) continue; mappa.push([n, i]); spazio = sp; } });
    while (mappa.length && /\s/.test(mappa[mappa.length - 1][0].nodeValue[mappa[mappa.length - 1][1]])) mappa.pop();
    var p = 0; while (p < prima.length && p < dopo.length && prima[p] === dopo[p]) p++;
    var q = 0; while (q < prima.length - p && q < dopo.length - p && prima[prima.length - 1 - q] === dopo[dopo.length - 1 - q]) q++;
    var nuovo = dopo.slice(p, dopo.length - q), da = mappa[p], a = mappa[prima.length - q - 1];
    if (!da) { var u = mappa[mappa.length - 1]; u[0].nodeValue = u[0].nodeValue.slice(0, u[1] + 1) + nuovo + u[0].nodeValue.slice(u[1] + 1); return; }
    if (!a || prima.length - q - 1 < p) { da[0].nodeValue = da[0].nodeValue.slice(0, da[1]) + nuovo + da[0].nodeValue.slice(da[1]); return; }
    if (da[0] === a[0]) { da[0].nodeValue = da[0].nodeValue.slice(0, da[1]) + nuovo + da[0].nodeValue.slice(a[1] + 1); return; }
    da[0].nodeValue = da[0].nodeValue.slice(0, da[1]) + nuovo;
    a[0].nodeValue = a[0].nodeValue.slice(a[1] + 1);
    for (var i = nodi.indexOf(da[0]) + 1; i < nodi.indexOf(a[0]); i++) nodi[i].nodeValue = '';
  }
  function applicaTesti() {
    if (CLIENTE) return;
    var t = leggi(K_TESTI, {})[pagina()] || {};
    Object.keys(t).forEach(function (k) {
      var el = trova(k); if (!el || el.closest('.burger') || testoPulito(el) !== t[k].prima) return;
      el.setAttribute('data-rev-prima', t[k].prima);
      applicaUno(el, t[k].prima, t[k].dopo);
      el.classList.add('rev-cambiato');
    });
  }

  /* --------------------------------------------------------- esporta / importa --- */
  function esporta() {
    var dati = { generato: new Date().toISOString(), da: leggi(K_NOME, ''), stati: leggi(K_STATO, {}), commenti: leggi(K_COMM, {}), testi: leggi(K_TESTI, {}) };
    var b = new Blob([JSON.stringify(dati, null, 2)], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(b);
    a.download = PROG + '-revisione-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }
  function importa() {
    var i = document.createElement('input'); i.type = 'file'; i.accept = 'application/json';
    i.onchange = function () {
      var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result), unisci = function (k, v) { var o = leggi(k, {}); Object.keys(v || {}).forEach(function (x) { o[x] = Array.isArray(o[x]) ? o[x].concat(v[x]) : Object.assign({}, o[x], v[x]); }); scrivi(k, o); };
          unisci(K_STATO, d.stati); unisci(K_COMM, d.commenti); unisci(K_TESTI, d.testi); location.reload();
        } catch (e) { window.alert('File non valido.'); }
      };
      r.readAsText(i.files[0]);
    };
    i.click();
  }

  /* --------------------------------------------------------- archivio online --- */
  /* 11/12/2026 (Sara): stati, commenti e testi del pennino condivisi su Cloudflare (Worker + database D1,
     cartella cloudflare/archivio), così compaiono a chiunque apra il link del mockup (GitHub Pages).
     Nessuna chiave nel codice: il Worker risponde solo ai siti elencati nel suo codice e accetta solo i campi
     previsti, con limiti di lunghezza. Prima l'archivio era su Supabase.
     localStorage resta come copia locale: se l'archivio non risponde, si lavora come prima e il pannello lo dice. */
  /* 10/12/2026 (Sara: usarlo anche in altri progetti): un solo archivio per tutti i mockup, ogni riga ha il suo « progetto ».
     In un altro mockup basta mettere prima di revisione.js: <script>window.REV_PROGETTO = 'nome-progetto';</script> */
  var SB = { url: 'https://socaf-revisione.sara-274.workers.dev/' };
  var DEL_PROG = 'progetto=' + 'eq.' + encodeURIComponent(PROG);
  var archivio = { ok: false, errore: false, quando: null, inCorso: 0 };
  function noop() {}
  function idComm() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function sb(metodo, via, corpo, prefer) {
    var h = { 'Content-Type': 'application/json' };
    if (prefer) h.Prefer = prefer;
    archivio.inCorso++;
    return fetch(SB.url + via, { method: metodo, headers: h, body: corpo ? JSON.stringify(corpo) : undefined, cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('archivio ' + r.status); archivio.errore = false; return metodo === 'GET' ? r.json() : null; })
      .catch(function (e) { archivio.errore = true; throw e; })
      .finally(function () { archivio.inCorso--; });
  }
  function eq(v) { return 'eq.' + encodeURIComponent(v); }
  function lista(v) { return 'in.(' + v.map(function (x) { return encodeURIComponent('"' + String(x).replace(/"/g, '\\"') + '"'); }).join(',') + ')'; }
  function diversi(a, b) { a = a || {}; b = b || {}; return Object.keys(b).filter(function (k) { return JSON.stringify(a[k]) !== JSON.stringify(b[k]); }); }
  function mancanti(a, b) { a = a || {}; b = b || {}; return Object.keys(a).filter(function (k) { return !(k in b); }); }
  /* confronta la copia di prima con la nuova e manda solo le differenze (chi lavora in parallelo non si sovrascrive) */
  function invia(k, prima, dopo) {
    var p = [];
    if (k === K_STATO) {
      var righe = diversi(prima, dopo).map(function (x) { return { progetto: PROG, punto: x, s: dopo[x].s, chi: dopo[x].chi || null, quando: dopo[x].quando || new Date().toISOString() }; });
      if (righe.length) p.push(sb('POST', 'rev_stati?on_conflict=progetto,punto', righe, 'resolution=merge-duplicates,return=minimal'));
    }
    if (k === K_COMM) {
      Object.keys(Object.assign({}, prima, dopo)).forEach(function (pg) {
        var a = {}, b = {};
        (prima[pg] || []).forEach(function (c) { if (c.id) a[c.id] = c; });
        (dopo[pg] || []).forEach(function (c) { if (c.id) b[c.id] = c; });
        var su = diversi(a, b).map(function (id) { var c = b[id]; return { progetto: PROG, id: id, pagina: pg, sel: c.sel, x: c.x || 0, y: c.y || 0, risolto: !!c.risolto, msg: c.msg || [], aggiornato: new Date().toISOString() }; });
        if (su.length) p.push(sb('POST', 'rev_commenti?on_conflict=id', su, 'resolution=merge-duplicates,return=minimal'));
        var via = mancanti(a, b);
        if (via.length) p.push(sb('DELETE', 'rev_commenti?' + DEL_PROG + '&id=' + lista(via)));
      });
    }
    if (k === K_TESTI) {
      Object.keys(Object.assign({}, prima, dopo)).forEach(function (pg) {
        var a = prima[pg] || {}, b = dopo[pg] || {};
        var su = diversi(a, b).map(function (ch) { var t = b[ch]; return { progetto: PROG, pagina: pg, chiave: ch, prima: t.prima, dopo: t.dopo, nome: t.nome || null, indirizzo: t.indirizzo || null, chi: t.chi || null, quando: t.quando || new Date().toISOString() }; });
        if (su.length) p.push(sb('POST', 'rev_testi?on_conflict=progetto,pagina,chiave', su, 'resolution=merge-duplicates,return=minimal'));
        mancanti(a, b).forEach(function (ch) { p.push(sb('DELETE', 'rev_testi?' + DEL_PROG + '&pagina=' + eq(pg) + '&chiave=' + eq(ch))); });
      });
    }
    return Promise.all(p.map(function (x) { return x.catch(noop); }));
  }
  /* legge tutto dall'archivio e lo mette nella copia locale; risponde true se qualcosa è cambiato */
  function scarica() {
    return Promise.all([sb('GET', 'rev_stati?select=*&' + DEL_PROG), sb('GET', 'rev_commenti?select=*&order=id.asc&' + DEL_PROG), sb('GET', 'rev_testi?select=*&' + DEL_PROG)]).then(function (r) {
      var st = {}, cm = {}, tx = {};
      r[0].forEach(function (x) { st[x.punto] = { s: x.s, quando: x.quando, chi: x.chi || '' }; });
      r[1].forEach(function (x) { (cm[x.pagina] = cm[x.pagina] || []).push({ id: x.id, sel: x.sel, x: x.x, y: x.y, risolto: x.risolto, msg: x.msg || [], pagina: x.pagina }); });
      r[2].forEach(function (x) { (tx[x.pagina] = tx[x.pagina] || {})[x.chiave] = { prima: x.prima, dopo: x.dopo, nome: x.nome, indirizzo: x.indirizzo, chi: x.chi, quando: x.quando }; });
      var prima = JSON.stringify([leggi(K_STATO, {}), leggi(K_COMM, {}), leggi(K_TESTI, {})]);
      scrivi.quieto = true; scrivi(K_STATO, st); scrivi(K_COMM, cm); scrivi(K_TESTI, tx); scrivi.quieto = false;
      archivio.ok = true; archivio.quando = new Date();
      return prima !== JSON.stringify([st, cm, tx]);
    });
  }
  /* la prima volta, quello che questo browser aveva già salvato in locale sale nell'archivio */
  function primoInvio() {
    if (localStorage.getItem(PROG + '-rev-online')) return Promise.resolve();
    scrivi.quieto = true; scrivi(K_COMM, leggi(K_COMM, {})); scrivi.quieto = false;   /* dà un id ai commenti che non l'hanno */
    return Promise.all([invia(K_STATO, {}, leggi(K_STATO, {})), invia(K_COMM, {}, leggi(K_COMM, {})), invia(K_TESTI, {}, leggi(K_TESTI, {}))])
      .then(function () { if (!archivio.errore) localStorage.setItem(PROG + '-rev-online', '1'); });
  }
  function statoArchivio() {
    if (archivio.ok && !archivio.errore) return 'Stati, commenti e testi sono salvati online e li vede chiunque apra il link (aggiornato alle ' + archivio.quando.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) + ').';
    return 'Archivio online non raggiungibile: per ora stati, commenti e testi restano in questo browser (« Esporta » per condividerli).';
  }
  /* novità arrivate da altri: si ridisegnano segni, segnaposti dei commenti e testi, senza disturbare chi sta scrivendo */
  function ridisegna() {
    if (filo || (document.activeElement && document.activeElement.isContentEditable)) return;
    document.querySelectorAll('.rev-tag').forEach(function (t) { t.remove(); }); segnaModifiche();
    disegnaPin(); applicaTesti();
    if (panel) apriPannello(true);
  }
  function aggiorna() {
    if (document.hidden || archivio.inCorso) return;
    scarica().then(function (c) { if (c) ridisegna(); }).catch(noop);
  }

  /* ------------------------------------------------------------------ barra --- */
  function premi(id, on) { var b = document.getElementById(id); if (b) b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  function barra() {
    var bar = document.createElement('div'); bar.id = 'rev-bar'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Revisione del mockup');
    bar.innerHTML = (CLIENTE ? '' : '<button id="rev-b-mod" aria-pressed="false" title="Modifiche da approvare di questa pagina">Modifiche · ' + puntiPagina().length + '</button>') +
      '<button id="rev-b-comm" aria-pressed="false" title="Clicca un punto della pagina per commentarlo">Commenta</button>' +
      (CLIENTE ? '' : '<button id="rev-b-penna" aria-pressed="false" title="Modifica i testi sulla pagina">✎ Pennino</button>');
    document.body.appendChild(bar);
    bar.addEventListener('click', function (e) {
      var id = e.target.id;
      if (id === 'rev-b-mod') apriPannello();
      if (id === 'rev-b-comm') { modoPenna(false); modoCommenta(!document.body.classList.contains('rev-commenta')); }
      if (id === 'rev-b-penna') { modoCommenta(false); var on = !document.body.classList.contains('rev-penna'); if (on) nome(); modoPenna(on); scrivi(K_UI, { penna: on }); }
    });
  }

  function avvia() {
    var st = document.createElement('style'); st.id = 'rev-stile'; st.textContent = CSS; document.head.appendChild(st);
    applicaTesti();
    segnaModifiche();
    barra();
    disegnaPin();
    document.addEventListener('click', clicCommento, true);
    document.addEventListener('click', function (e) { if (filo && !e.target.closest('#rev-filo,.rev-pin')) chiudiFilo(); });
    document.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('rev-editabile')) salvaTesto(e.target); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { modoCommenta(false); chiudiFilo(); }
      if (e.key === 'Enter' && !e.shiftKey && e.target.classList && e.target.classList.contains('rev-editabile')) { e.preventDefault(); e.target.blur(); }
    });
    /* nel pennino i collegamenti non portano via dalla pagina */
    /* nel pennino nessun collegamento porta via dalla pagina (anche le card intere e i pulsanti-link);
       un testo comparso dopo (menu aperto, scheda cambiata) diventa modificabile al primo tocco */
    function inPenna(e) { return document.body.classList.contains('rev-penna') && e.target.closest && !e.target.closest('#rev-bar,#rev-panel,#rev-filo'); }
    document.addEventListener('pointerdown', function (e) {
      if (!inPenna(e)) return;
      var u = unita(e.target); if (u && !u.classList.contains('rev-editabile')) rendiModificabile(u);
    }, true);
    document.addEventListener('click', function (e) {
      if (!inPenna(e)) return;
      var l = e.target.closest('a[href], [role=link]'); if (l) e.preventDefault();
      var u = unita(e.target); if (u && document.activeElement !== u && !u.contains(document.activeElement)) u.focus();
    }, true);
    /* lo spazio dentro un pulsante non lo preme */
    document.addEventListener('keyup', function (e) { if (e.key === ' ' && e.target.closest && e.target.closest('.rev-editabile') && e.target.closest('button,summary,[role=tab],[role=button]')) e.preventDefault(); }, true);
    window.addEventListener('resize', function () { clearTimeout(avvia.t); avvia.t = setTimeout(disegnaPin, 150); });
    if (!CLIENTE && leggi(K_UI, {}).penna) modoPenna(true);
  }
  /* parte dopo wireframe.js, che monta la pagina (classe wf-pronto sul body) */
  /* prima si legge l'archivio online (al massimo 2,5 secondi di attesa), poi si disegna; ogni 15 secondi e al ritorno sulla scheda si riprendono le novità */
  function avviaConArchivio() {
    var fatto = false, via = function () { if (!fatto) { fatto = true; avvia(); } };
    setTimeout(via, 2500);
    primoInvio().then(scarica).then(function (c) { if (fatto) { if (c) ridisegna(); } else via(); }).catch(via);
    setInterval(aggiorna, 15000);
    window.addEventListener('focus', aggiorna);
  }
  function quandoPronto() {
    if (document.body && document.body.classList.contains('wf-pronto')) return setTimeout(avviaConArchivio, 50);
    setTimeout(quandoPronto, 60);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', quandoPronto); else quandoPronto();
})();
