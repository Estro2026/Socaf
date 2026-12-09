/* ==========================================================================
   Socaf — Wireframe · script unico
   Solo interazioni funzionali: menu, fisarmonica mobile, FAQ, galleria,
   ricerca demo, pannello delle note DEV.
   Nessuna libreria, nessuna animazione decorativa.

   DUE PRINCÌPI:
   1. Le note DEV non stanno nel flusso. Sono richiami numerati in posizione
      assoluta + un pannello laterale: le altezze delle sezioni sono IDENTICHE
      con le note accese o spente, così la lunghezza delle pagine è reale.
   2. I template di catalogo (D1, D2, D3) sono alimentati da catalogo.js:
      ogni sottocategoria e ogni famiglia mostra i propri prodotti veri.
   ========================================================================== */
(function () {
  'use strict';

  var here = (document.currentScript && document.currentScript.src) || '';
  var BASE = here.replace(/assets\/js\/wireframe\.js.*$/, '');
  var CAT = window.SOCAF_CAT || null;

  /* ======================================================================
     1 · NAVIGAZIONE — da socaf_F4_menu_nuovo_sito_v02.html
     ====================================================================== */
  var NUMERO_VERDE = '800 480110';

  var MENU = [
    { label: 'Macchine', type: 'drop', note: 'Nessuna pagina propria', items: [
      ['Lavapavimenti', '/lavapavimenti/'], ['Spazzatrici', '/spazzatrici/'],
      ['Idropulitrici', '/idropulitrici/'], ['Aspiratori', '/aspiratori/'],
      ['Robot', '/robot/'], ['Lavastoviglie', '/lavastoviglie/'], ['Macchine del ghiaccio', '/macchine-del-ghiaccio/'],
      ['Lavatrici', '/lavatrici/'],
      ['Altri macchinari', '/altri-macchinari/']
    ]},
    { label: 'Noleggio', type: 'flat', href: '/noleggio/' },
    /* settori in ordine alfabetico; Officine e Edilizia sono dentro il macrosettore Industria (richiesta Socaf, novembre 2026) */
    { label: 'Settori', type: 'drop', note: 'Nessuna pagina nel menu', items: [
      ['Sanità', '/settori/assistenza-sociosanitaria/'], ['Ho.Re.Ca.', '/settori/horeca/'],
      ['Imprese di pulizia', '/settori/imprese-di-pulizia/'], ['Industria', '/settori/industria/'],
      ['Officine e metalmeccanica', '/settori/officine-metalmeccanica/', 1], ['Edilizia e cantieri', '/settori/edilizia-cantieri/', 1],
      ['Logistica', '/settori/logistica/'], ['Pubblica Amministrazione', '/settori/pubblica-amministrazione/'],
      ['Retail', '/settori/retail/']
    ]},
    { label: 'Detergenti, attrezzature e consumabili', type: 'flat', href: '/prodotti-per-la-pulizia/' },
    { label: 'Servizi', type: 'drop', note: 'Nessuna pagina propria', items: [
      ['Pronto intervento', '/servizi/pronto-intervento/'], ['Consulenza tecnica', '/servizi/consulenza-tecnica/'],
      ['Soluzioni finanziarie', '/servizi/soluzioni-finanziarie/'], ['Usato', '/usato/'],
      ["Supervalutazione dell'usato", '/servizi/supervalutazione-dell-usato/']
    ]},
    { label: 'Azienda', type: 'drop', note: 'Nessuna pagina propria', items: [
      ['Chi siamo', '/azienda/chi-siamo/'], ['Innovazione tecnologica', '/azienda/innovazione-tecnologica/'],
      ['Il nostro impegno', '/azienda/il-nostro-impegno/'], ['Referenze', '/azienda/referenze/'], ['Certificazioni', '/azienda/certificazioni/'],
      ['Lavora con noi', '/azienda/lavora-con-noi/'], ['Contatti', '/contatti/']
    ]}
  ];

  var SEDI = [
    { slug:'osio-sotto', city:'Bergamo', co:'Socaf S.p.A.', addr:'Via Trieste, 14, 24046 Osio Sotto (BG)', tel:'+39 035 4876054', mail:'info@socaf.it', main:true },
    { slug:'brescia', city:'Brescia', co:'Socaf S.p.A.', addr:'Via dei Ponticelli, 47, 25014 Castenedolo (BS)', tel:'+39 030 2732674', mail:'info@socaf.it' },
    { slug:'milano', city:'Milano', co:'Socaf S.p.A.', addr:'Via De Gasperi, 120, 20017 Mazzo di Rho (MI)', tel:'+39 02 93904406', mail:'info@socaf.it' },
    { slug:'verona', city:'Verona', co:'Socaf S.p.A.', addr:'Via E. Fermi, 1, 37026 Settimo di Pescantina (VR)', tel:'+39 045 6702122', mail:'info@bottonisrl.it' },
    { slug:'pordenone', city:'Pordenone', co:'Socaf S.p.A.', addr:'Via Nicola Calipari, 7, 33084 Cordenons (PN)', tel:'+39 0434 540188', mail:'info@tecno-clean.it' }
  ];

  /* ======================================================================
     2 · ROUTING — indirizzo reale → file di wireframe (+ istanza)
     Gli slug non sono modificati: l'indirizzo vero resta nel tooltip.
     ====================================================================== */
  /* i collegamenti con ancora (#…) passano dal percorso senza ancora e la riaggiungono */
  function route(path) {
    var hi = String(path).indexOf('#');
    return hi > -1 ? routeBase(path.slice(0, hi)) + path.slice(hi) : routeBase(path);
  }
  function routeBase(path) {
    var p = path.replace(/^https?:\/\/[^/]+/, '');
    if (p === '/') return BASE + 'wireframes/16-home.html';
    if (p.indexOf('/?s=') === 0) return BASE + 'wireframes/17-risultati-ricerca.html';
    if (/^\/noleggio\/$/.test(p)) return BASE + 'wireframes/04-noleggio.html';
    if (/^\/noleggio\/[^/]+\/$/.test(p)) return BASE + 'wireframes/05-noleggio-famiglia.html?fam=' + p.split('/')[2];
    if (/^\/usato\/$/.test(p)) return BASE + 'wireframes/06-usato.html';
    if (/^\/usato\/[^/]+\/$/.test(p)) return BASE + 'wireframes/07-usato-famiglia.html?u=' + p.split('/')[2];
    if (/^\/settori\/$/.test(p)) return BASE + 'wireframes/08-settori.html';
    if (/^\/settori\/[^/]+\/$/.test(p)) return BASE + 'wireframes/09-settore.html?s=' + p.split('/')[2];
    if (/^\/prodotti-per-la-pulizia\/$/.test(p)) return BASE + 'wireframes/10-prodotti-pulizia.html';
    if (/^\/prodotti-per-la-pulizia\/bclean\/$/.test(p)) return BASE + 'wireframes/20-pagina.html?p=' + p;
    if (/^\/prodotti-per-la-pulizia\/bclean\/[^/]+\/[^/]+\/$/.test(p)) return BASE + 'wireframes/01-scheda-macchina.html?m=' + encodeURIComponent(p);
    if (/^\/prodotti-per-la-pulizia\/[^/]+\/$/.test(p)) return BASE + 'wireframes/11-categoria-prodotto.html?c=' + p.split('/')[2];
    if (/^\/news\/$/.test(p)) return BASE + 'wireframes/13-approfondimenti.html';
    if (/^\/news\/[^/]+\/$/.test(p)) return BASE + 'wireframes/12-articolo.html';
    if (/^\/sedi\/[^/]+\/$/.test(p)) return BASE + 'wireframes/14-sede.html?sede=' + p.split('/')[2];
    if (/^\/contatti\/$/.test(p)) return BASE + 'wireframes/15-contatti.html';
    if (/^\/(servizi|azienda)\//.test(p)) return BASE + 'wireframes/20-pagina.html?p=' + p;
    var seg = p.split('/').filter(Boolean);
    if (seg.length === 3) return BASE + 'wireframes/01-scheda-macchina.html?m=' + encodeURIComponent(p);
    if (seg.length === 2) return BASE + 'wireframes/02-sottocategoria.html?sub=' + seg[0] + '/' + seg[1];
    if (seg.length === 1) return BASE + 'wireframes/03-famiglia.html?fam=' + seg[0];
    return BASE + 'index.html';
  }

  function a(path, label, cls) {
    var ext = /^https?:/.test(path);
    return '<a href="' + (ext ? path : route(path)) + '"' +
      (cls ? ' class="' + cls + '"' : '') +
      (ext ? ' target="_blank" rel="noopener"' : ' data-url="' + path + '" title="' + path + '"') +
      '>' + label + '</a>';
  }
  function param(n) {
    var m = location.search.match(new RegExp('[?&]' + n + '=([^&]*)'));
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  /* ======================================================================
     3 · HEADER / FOOTER / BLOCCHI GLOBALI
     ====================================================================== */
  function header() {
    var logo = BASE + 'assets/logo/socaf21-payoff-rgb-white.svg';   /* logo bianco nella barra di navigazione */
    var h = '<div class="topbar"><div class="wrap">' +
      a('/servizi/pronto-intervento/', 'Pronto intervento') + a('/news/', 'Approfondimenti') +
      '</div></div><div class="hdr-shell">';

    h += '<div class="mainbar"><div class="wrap">' +
      '<a class="brand" href="' + route('/') + '" data-url="/" title="/">' +
      '<img src="' + logo + '" alt="Socaf — Soluzioni per il cleaning"></a><ul class="nav-list">';

    MENU.forEach(function (m, i) {
      if (m.type === 'flat') {
        h += '<li><a class="nav-btn nav-flat" href="' + route(m.href) + '" data-url="' + m.href + '" title="' + m.href + '">' + m.label + '</a></li>';
      } else {
        var id = 'dd' + i;
        h += '<li><button class="nav-btn" type="button" aria-expanded="false" aria-controls="' + id + '" data-dd="' + id + '">' +
          m.label + '<span class="caret" aria-hidden="true"></span></button>' +
          '<div class="dropdown" id="' + id + '" data-open="false"><div class="dd-note">' + m.note + '</div><ul>' +
          m.items.map(function (it) { return '<li' + (it[2] ? ' class="dd-sub"' : '') + '>' + a(it[1], it[0]) + '</li>'; }).join('') +
          '</ul></div></li>';
      }
    });

    h += '</ul><a class="hdr-search" href="' + route('/?s=') + '" data-url="/?s=" title="Cerca · /?s=" aria-label="Cerca"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></a><a class="phone-cta" href="tel:800480110"><span class="lbl">Numero verde</span>' + NUMERO_VERDE + '</a>' +
      '<button class="burger" type="button" aria-expanded="false" aria-controls="mobnav">Menu</button></div></div></div>';

    /* menu mobile (16/11/2026): niente numero verde qui (è già nella barra) e niente seconda copia di « Noleggio » */
    h += '<div class="mobile-panel" id="mobnav" data-open="false">';
    MENU.forEach(function (m, i) {
      if (m.type === 'flat') { h += '<div class="acc">' + a(m.href, m.label) + '</div>'; }
      else {
        h += '<div class="acc"><button type="button" data-acc="macc' + i + '" aria-expanded="false">' + m.label + '<span class="caret" aria-hidden="true"></span></button>' +
          '<div class="acc-body" id="macc' + i + '" data-open="false">' +
          m.items.map(function (it) { return a(it[1], it[0], it[2] ? 'acc-sub' : ''); }).join('') + '</div></div>';
      }
    });
    h += '<div class="mp-extra">' + a('/servizi/pronto-intervento/', 'Pronto intervento') + a('/news/', 'Approfondimenti') +
      '<a class="mp-cerca" href="' + route('/?s=') + '" data-url="/?s="><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>Cerca nel sito</a></div></div>';
    return h;
  }

  function footer() {
    /* testi, recapiti, link legali e social: come il footer di socaf.it (verificato il 01/10/2026) */
    var SOCIAL = [
      ['Facebook', 'https://www.facebook.com/socafspa/', '<path d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.6V21z"/>'],
      ['X (Twitter)', 'https://twitter.com/SocafSpa', '<path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.3 4.7H5.5z"/>'],
      ['Instagram', 'https://www.instagram.com/socaf_spa/', '<path fill-rule="evenodd" d="M7.8 2.5h8.4a5.3 5.3 0 0 1 5.3 5.3v8.4a5.3 5.3 0 0 1-5.3 5.3H7.8a5.3 5.3 0 0 1-5.3-5.3V7.8a5.3 5.3 0 0 1 5.3-5.3zm0 1.9a3.4 3.4 0 0 0-3.4 3.4v8.4a3.4 3.4 0 0 0 3.4 3.4h8.4a3.4 3.4 0 0 0 3.4-3.4V7.8a3.4 3.4 0 0 0-3.4-3.4zM12 7.3a4.7 4.7 0 1 1 0 9.4 4.7 4.7 0 0 1 0-9.4zm0 1.9a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6zm5-3.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/>'],
      ['LinkedIn', 'https://it.linkedin.com/company/socaf-s-p-a-', '<path d="M4.4 9.1h3.2V20H4.4zM6 3.8a1.85 1.85 0 1 1 0 3.7 1.85 1.85 0 0 1 0-3.7zM9.8 9.1h3.1v1.5h.1c.4-.8 1.5-1.7 3.1-1.7 3.3 0 3.9 2.2 3.9 5V20h-3.2v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H9.8z"/>'],
      ['YouTube', 'https://www.youtube.com/user/SOCAFspa', '<path fill-rule="evenodd" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15.1V8.9l5.3 3.1z"/>']
    ];
    var social = '<div class="f-social"><h4>Seguici su</h4><ul>' + SOCIAL.map(function (s) {
      return '<li><a href="' + s[1] + '" target="_blank" rel="noopener" aria-label="Socaf su ' + s[0] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + s[2] + '</svg></a></li>';
    }).join('') + '</ul></div>';
    return '<div class="wrap"><div class="footer-brand">' +
      '<p>Specialista dal 1982 in soluzioni per il cleaning professionale<br>e per la qualità degli ambienti di lavoro.</p>' +
      '</div>' +
      '<div class="footer-grid">' +
      '<div><h4>Dove siamo</h4><ul>' +
      SEDI.map(function (s) { return '<li>' + a('/sedi/' + s.slug + '/', (s.slug === 'osio-sotto' ? 'Bergamo' : s.city) + (s.main ? ' <span class="f-tag"></span>' : '')) + '</li>'; }).join('') +
      '</ul></div>' +
      '<div><h4>Catalogo</h4><ul>' +
      (CAT ? Object.keys(CAT.FAMIGLIE) : ['lavapavimenti','spazzatrici','idropulitrici','aspiratori','robot','lavastoviglie','macchine-del-ghiaccio','lavatrici','altri-macchinari']).map(function (f) {
        return '<li>' + a('/' + f + '/', CAT && CAT.FAMIGLIE[f] ? CAT.FAMIGLIE[f].nome : f) + '</li>';
      }).join('') +
      '<li>' + a('/prodotti-per-la-pulizia/', 'Detergenti, attrezzature e consumabili') + '</li></ul></div>' +
      '<div><h4>Formule e servizi</h4><ul>' +
      '<li>' + a('/noleggio/', 'Noleggio') + '</li><li>' + a('/usato/', 'Usato garantito') + '</li>' +
      '<li>' + a('/servizi/', 'Servizi') + '</li><li>' + a('/settori/', 'Settori') + '</li>' +
      '<li>' + a('/azienda/referenze/', 'Referenze') + '</li><li>' + a('/azienda/certificazioni/', 'Certificazioni') + '</li><li>' + a('/news/', 'Approfondimenti') + '</li>' +
      '<li>' + a('/contatti/', 'Contatti') + '</li>' +
      '<li>' + a('/azienda/lavora-con-noi/', 'Lavora con noi · posizioni aperte') + '</li></ul></div>' +
      '<div><h4>I marchi del gruppo</h4><ul>' +
      '<li>' + a('https://www.aquarial.it/', 'Aquarial <span class="f-tag">raffrescamento</span>') + '</li>' +
      '<li>' + a('https://www.caldofacile.it/', 'Caldofacile <span class="f-tag">riscaldamento</span>') + '</li></ul>' +
      '<h4 style="margin-top:22px">Recapiti</h4><p class="small" style="margin:0">Numero verde <b>' + NUMERO_VERDE + '</b><br>info@socaf.it</p>' + social + '</div>' +
      '</div><div class="footer-legal">' +
      '<div class="f-links">' +
      '<a href="https://socaf.it/privacy-policy/" target="_blank" rel="noopener">Privacy Policy</a>' +
      '<a href="https://socaf.it/cookie-policy/" target="_blank" rel="noopener">Cookie Policy</a>' +
      '<a href="https://socafspa.wallbreakers.it/" target="_blank" rel="noopener">Whistleblowing</a>' +
      '<a href="https://www.datocms-assets.com/60899/1715936223-politica-per-la-qualita.pdf" target="_blank" rel="noopener">Politica per la Qualità</a>' +
      '<a href="https://www.datocms-assets.com/60899/1734692553-socaf-s-p-a.pdf" target="_blank" rel="noopener">ISO 9001</a></div>' +
      '<p class="f-societa">Socaf S.p.A. – Via Trieste, 14 – 24046 Osio Sotto (BG) – Cap. Soc. € 1.000.000,00 i.v. – REA BG 197182 – Reg. Imp. BG – Cod. Fisc. e Part. IVA IT 01331640167<br>' +
      'Soggetta alla Direzione e Coordinamento (Art. 2497 bis C.c.) di AMA HOLDING SRL CF 04792850168 – Sede Legale: Via Trieste, 14 – 24046 Osio Sotto (BG)</p>' +
      '</div></div>';
  }

  function blocoSedi(escludi) {
    /* Elenco statico: un Listing Grid del CPT `sede`, nessun filtro e nessuna
       interazione. La sede principale è la prima e più larga. */
    return '<div class="sedi">' + SEDI.filter(function (s) { return s.slug !== escludi; }).map(function (s) {
      return '<div class="sede' + (s.main ? ' is-main' : '') + '">' +
        '<div class="main-flag' + (s.main ? '' : ' alt') + '">' + (s.main ? '' : '') + '</div>' +
        '<div class="city">' + esc(s.city) + '</div>' +
        '<div class="co">' + esc(s.co) + '</div>' +
        '<address>' + esc(s.addr) + '</address>' +
        '<p class="sede-rec"><a href="tel:' + s.tel.replace(/\s/g, '') + '">' + esc(s.tel) + '</a>' +
        '<a href="mailto:' + s.mail + '">' + s.mail + '</a></p>' +
        a('/sedi/' + s.slug + '/', 'Vedi la sede', 'btn-link') + '</div>';
    }).join('') + '</div>';
  }

  /* Card macchina — UN SOLO disegno, riusato ovunque */
  /* nome e descrizione di una macchina che cambiano secondo la pagina:
     m.per = { D2: { desc: '…' }, 'D1:<scheda>': { … }, scheda: { … } }; null = senza descrizione; gialli = testi DA SOCAF */
  var GIALLO = 'background:#fff176;outline:2px solid #f9a825';
  function perM(m, d) {
    var b = document.querySelector('[data-devbar]'), c = d || (b ? b.getAttribute('data-code') : '');
    var q = decodeURIComponent((location.search.match(/=([^&]*)/) || [])[1] || '');
    return m.per ? [m.per[c + ':' + q], m.per[c]].filter(Boolean) : [];
  }
  function testoM(m, campo, d) {
    var pp = perM(m, d);
    for (var i = 0; i < pp.length; i++) if (pp[i][campo] !== undefined) return pp[i][campo];
    return m[campo];
  }
  function gialloM(m, campo, d) {
    var pp = perM(m, d), g = m.gialli || [];
    for (var i = 0; i < pp.length; i++) if (pp[i].gialli) { g = pp[i].gialli; break; }
    return g.indexOf(campo) > -1 ? ' style="' + GIALLO + '" title="DA SOCAF"' : '';
  }
  function cardMacchina(m) {
    var img = m.img
      ? '<div class="card-media"><img src="' + BASE + 'assets/images/' + m.img + '" alt="' + esc(m.nome) + '"></div>'
      : '<div class="card-media ph ph-img">Prima immagine della galleria</div>';
    var tags = '';
    if (m.noleggio || m.usata) {
      tags = '<div class="tags">' +
        (m.noleggio ? '<span class="tag tag-nol">Noleggio</span>' : '') +
        (m.usata ? '<span class="tag tag-usa">Usato</span>' : '') + '</div>';
    }
    return '<article class="card">' + img + '<div class="card-body">' +
      '<span class="card-name"' + gialloM(m, 'nome') + '>' + esc(testoM(m, 'nome')) + '</span>' +
      (testoM(m, 'desc') != null ? '<p class="card-desc"' + gialloM(m, 'desc') + '>' + esc(testoM(m, 'desc')) + '</p>' : '') + tags +
      '<a class="card-link" href="' + route(m.url) + '" data-url="' + m.url + '" title="' + m.url + '">Vedi</a>' +
      '</div></article>';
  }

  /* ======================================================================
     4 · NOTE DEV — richiami numerati + pannello. Zero impatto sul flusso.
     ====================================================================== */
  function initNote() {
    var notes = [].slice.call(document.querySelectorAll('.devnote'));
    if (!notes.length) return;

    var drawer = document.createElement('aside');
    drawer.className = 'dn-drawer';
    drawer.id = 'dn-drawer';
    drawer.setAttribute('hidden', '');
    drawer.innerHTML = '<div class="dn-drawer-head"><span class="dn-drawer-kicker">Nota per lo sviluppo</span>' +
      '<button type="button" class="dn-close" aria-label="Chiudi">×</button></div>' +
      '<div class="dn-drawer-body"></div>' +
      '<div class="dn-drawer-nav"><button type="button" data-step="-1">‹ Precedente</button>' +
      '<span class="dn-pos"></span><button type="button" data-step="1">Successiva ›</button></div>';
    document.body.appendChild(drawer);

    var store = document.createElement('div');
    store.style.display = 'none';
    document.body.appendChild(store);

    var data = [];

    notes.forEach(function (note, i) {
      /* blocco associato: il fratello precedente con classe .block */
      var blk = note.previousElementSibling;
      while (blk && blk.classList && !blk.classList.contains('block')) blk = blk.previousElementSibling;
      if (!blk) {
        var row = note.parentElement;
        blk = row ? row.querySelector('.block') : null;
      }

      var titolo = 'Nota ' + (i + 1);
      var extra = '';

      /* Sezione di sola documentazione: non è una parte del sito.
         Il suo contenuto passa nel pannello, la sezione sparisce dal flusso. */
      var docRow = note.closest && note.closest('.row.wf-doc');
      if (docRow && blk) {
        var bid0 = blk.querySelector('.block-id');
        if (bid0) titolo = bid0.textContent.replace(/\s+/g, ' ').trim();
        var clone = blk.cloneNode(true);
        var c0 = clone.querySelector('.block-id'); if (c0) c0.remove();
        extra = '<div class="dn-moved">' + clone.innerHTML + '</div>';
        docRow.parentNode.removeChild(docRow);
        blk = null;
      }

      if (blk) {
        var bid = blk.querySelector('.block-id');
        if (bid) { titolo = bid.textContent.replace(/\s+/g, ' ').trim(); bid.parentNode.removeChild(bid); }

        /* Tutto ciò che è annotazione esce dal flusso e finisce nel pannello,
           così la pagina ha ESATTAMENTE l'altezza che avrà il sito. */
        var moved = [];
        [].slice.call(blk.children).forEach(function (el) {
          if (el.matches && (el.matches('p.small') || el.matches('.notice') || el.matches('p.wordcount'))) moved.push(el);
          /* il testo introduttivo resta in pagina anche se contiene un segnaposto [DA DEFINIRE…] (15/11/2026) */
          else if (el.tagName === 'P' && !el.classList.contains('lede') && el.querySelector(':scope > .todo, :scope > .taskflag, :scope > .openpoint') &&
                   el.textContent.replace(/\s+/g, ' ').trim().length < 240) moved.push(el);
        });
        [].slice.call(blk.querySelectorAll('.wf-doc, p.wordcount')).forEach(function (el) {
          if (moved.indexOf(el) < 0) moved.push(el);
        });
        moved.forEach(function (el) { extra += '<div class="dn-moved">' + el.innerHTML + '</div>'; el.parentNode.removeChild(el); });

        var pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'dn-pin';
        pin.dataset.note = String(i);
        pin.textContent = String(i + 1);
        pin.title = titolo;
        pin.setAttribute('aria-label', 'Nota per lo sviluppo: ' + titolo);
        blk.appendChild(pin);
      }

      data.push({ titolo: titolo, html: extra + note.innerHTML });
      store.appendChild(note);
    });

    var cur = -1;
    function apri(i) {
      if (i < 0 || i >= data.length) return;
      cur = i;
      drawer.querySelector('.dn-drawer-kicker').textContent = data[i].titolo;
      drawer.querySelector('.dn-drawer-body').innerHTML = data[i].html;
      drawer.querySelector('.dn-pos').textContent = (i + 1) + ' / ' + data.length;
      drawer.removeAttribute('hidden');
      document.body.classList.add('dn-open');
      document.querySelectorAll('.dn-pin').forEach(function (p) {
        p.setAttribute('aria-current', p.dataset.note === String(i) ? 'true' : 'false');
      });
    }
    function chiudi() {
      drawer.setAttribute('hidden', '');
      document.body.classList.remove('dn-open');
      document.querySelectorAll('.dn-pin').forEach(function (p) { p.setAttribute('aria-current', 'false'); });
    }

    document.addEventListener('click', function (e) {
      var pin = e.target.closest && e.target.closest('.dn-pin');
      if (pin) { apri(parseInt(pin.dataset.note, 10)); return; }
      if (e.target.closest && e.target.closest('.dn-close')) { chiudi(); return; }
      var st = e.target.closest && e.target.closest('[data-step]');
      if (st && drawer.contains(st)) { apri(cur + parseInt(st.dataset.step, 10)); return; }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') chiudi(); });
    window.SOCAF_NOTE = { apri: apri, chiudi: chiudi, n: data.length };
  }

  /* ======================================================================
     5 · TEMPLATE DI CATALOGO alimentati dai dati reali
     ====================================================================== */
  /* MAPPA DELLE SEDI (Contatti · « Dove siamo »): Google Maps dell'Italia (embed senza chiave API)
     con sopra i cinque marcatori. L'embed è fermo (niente trascinamento): i marcatori sono
     posizionati con la proiezione di Google (Web Mercator) sul centro e sullo zoom della mappa,
     e restano allineati. Nel sito vero: widget Google Maps con marcatori multipli (DEV NOTE 112). */
  var COORD_SEDI = { 'osio-sotto': [45.6386, 9.6012], 'brescia': [45.4703, 10.3009], 'milano': [45.5146, 9.0543],
    'verona': [45.4947, 10.8558], 'pordenone': [45.9808, 12.7013] };
  function renderMappaSedi() {
    /* scheda sede · « Come arrivare »: Google Maps sull'indirizzo della sede (embed senza chiave API) */
    var phSede = document.querySelector('.ph-map[data-mappa-sede]');
    if (phSede) {
      var sd = SEDI.filter(function (s) { return s.slug === (param('sede') || 'osio-sotto'); })[0] || SEDI[0];
      var q = encodeURIComponent(sd.co + ', ' + sd.addr);
      var mp = document.createElement('div');
      mp.className = 'mappa-sede';
      mp.innerHTML = '<iframe title="Mappa Google: ' + esc(sd.co + ', ' + sd.addr) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" ' +
        'src="https://maps.google.com/maps?q=' + q + '&z=15&hl=it&output=embed" tabindex="-1"></iframe>';
      phSede.replaceWith(mp);
      var nota = document.createElement('p'); nota.className = 'mappa-indirizzo';
      nota.textContent = sd.addr;   /* solo l'indirizzo: nessun rimando a Google Maps fuori dalla mappa */
      mp.insertAdjacentElement('afterend', nota);
    }
    var ph = document.querySelector('.ph-map[data-mappa-sedi]');
    if (!ph) return;
    var CENTRO = [42.1, 12.6];   /* centro dell'Italia, così entra tutta la penisola */
    var box = document.createElement('div');
    box.className = 'mappa-sedi';
    box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Mappa delle cinque sedi Socaf');
    ph.replaceWith(box);
    function merc(lat, lon, z) {
      var s = 256 * Math.pow(2, z), r = lat * Math.PI / 180;
      return [s * (lon + 180) / 360, s * (0.5 - Math.log(Math.tan(Math.PI / 4 + r / 2)) / (2 * Math.PI))];
    }
    var zoomFatto = null;
    function disegna() {
      var w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
      /* zoom più alto che contiene tutta l'Italia (lat 36.6–47.1, lon 6.6–18.6) */
      var z = 7;
      while (z > 3) {
        var a = merc(47.1, 6.6, z), b = merc(36.6, 18.6, z);
        if (b[0] - a[0] <= w * 1.02 && b[1] - a[1] <= h * 1.02) break;
        z--;
      }
      if (z !== zoomFatto) {
        zoomFatto = z;
        box.innerHTML = '<iframe title="Mappa Google dell\'Italia con le sedi Socaf" loading="lazy" referrerpolicy="no-referrer-when-downgrade" tabindex="-1" ' +
          'src="https://maps.google.com/maps?ll=' + CENTRO[0] + ',' + CENTRO[1] + '&z=' + z + '&t=m&hl=it&output=embed"></iframe>' +
          SEDI.map(function (s) {
            return COORD_SEDI[s.slug] ? '<a class="mappa-pin' + (s.main ? ' is-main' : '') + '" data-sede="' + s.slug + '" href="' + route('/sedi/' + s.slug + '/') + '" data-url="/sedi/' + s.slug + '/" aria-label="Sede di ' + esc(s.city) + '">' +
              '<span class="mappa-punto" aria-hidden="true"></span><span class="mappa-nome">' + esc(s.city) + (s.main ? ' <small data-tolto="1"></small>' : '') + '</span></a>' : '';
          }).join('');
      }
      var c = merc(CENTRO[0], CENTRO[1], z);
      box.querySelectorAll('.mappa-pin').forEach(function (p) {
        var k = COORD_SEDI[p.dataset.sede], m = merc(k[0], k[1], z);
        p.style.left = (w / 2 + m[0] - c[0]) + 'px';
        p.style.top = (h / 2 + m[1] - c[1]) + 'px';
      });
    }
    disegna();
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(disegna, 150); });
  }

  /* ======================================================================
     NOVITÀ · « modifiche sito 2.0 » (novembre 2026)
     Prodotti consigliati · BClean · Certificazioni · integrazione Socaf/Bottoni/Tecno Clean ·
     macrosettore Industria · acquisti verdi PA. Fonte: CLIENTE (Selene, via Basecamp) salvo dove indicato PROPOSTA.
     ====================================================================== */
  var BCLEAN = window.SOCAF_BCLEAN || null;
  function slugify(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function bcleanTrova(nome) {
    var out = null;
    if (BCLEAN) BCLEAN.linee.forEach(function (l) { l.prodotti.forEach(function (p) { if (!out && p.nome === nome) out = { linea: l.linea, macro: l.macro, nome: p.nome, conf: p.conf }; }); });
    return out;
  }
  var BCLEAN_URL = '/prodotti-per-la-pulizia/bclean/';
  /* scheda di ogni prodotto BClean (richiesta Socaf 04/11/2026): /prodotti-per-la-pulizia/bclean/<linea>/<prodotto>/ */
  var BCLEAN_SCHEDE = {}, BCLEAN_PER_URL = {};
  function bcleanSchedaUrl(linea, nome) { return (BCLEAN_SCHEDE[linea + '|' + nome] || {}).url || BCLEAN_URL + '#linea-' + slugify(linea); }
  if (BCLEAN) BCLEAN.linee.forEach(function (l) {
    var usati = {};
    l.prodotti.forEach(function (p, i) {
      var sl = p.slug || slugify(p.nome) || 'prodotto', n = usati[sl] = (usati[sl] || 0) + 1;
      if (n > 1) sl += '-' + n;
      BCLEAN_SCHEDE[l.linea + '|' + p.nome] = { url: BCLEAN_URL + slugify(l.linea) + '/' + sl + '/', linea: l, p: p, i: i };
      BCLEAN_PER_URL[BCLEAN_SCHEDE[l.linea + '|' + p.nome].url] = BCLEAN_SCHEDE[l.linea + '|' + p.nome];
    });
  });
  /* testi che cambiano secondo la pagina: p.per, come per le macchine (testoM, gialloM) */
  function bcleanCard(p, linea, i, eco, conLinea) {
    var P = (BCLEAN_SCHEDE[linea + '|' + p.nome] || {}).p || p;
    var desc = (conLinea ? linea + (p.conf.length ? ' · ' : '') : '') + p.conf.join(' · ');
    var dp = testoM(P, 'desc'); if (dp !== undefined) desc = dp;
    var tg = testoM(P, 'tags') || [];
    return '<article class="card card-bc"><div class="card-media foto"><img src="' + BASE + 'assets/images/categorie/prod-' + (i % 4 + 1) + '.jpg" alt="" loading="lazy"></div>' +
      '<div class="card-body"><span class="card-name"' + gialloM(P, 'nome') + '>' + esc(testoM(P, 'nome')) + '</span>' +
      (desc != null && (desc || dp === '') ? '<p class="card-desc"' + gialloM(P, 'desc') + '>' + esc(desc) + '</p>' : '') +
      '<div class="tags"><span class="tag tag-bclean">' + esc(tg[0] || 'BClean') + '</span>' + (eco ? '<span class="tag tag-eco">' + esc(tg[1] || 'Ecolabel UE') + '</span>' : '') + '</div>' +
      '<a class="card-link" href="' + route(bcleanSchedaUrl(linea, p.nome)) + '" data-url="' + bcleanSchedaUrl(linea, p.nome) + '">Vedi</a></div></article>';
  }
  /* nota per lo sviluppo, stesso formato delle altre (le stime sono PROPOSTA, non sostituiscono dev-estimate-v2) */
  function devNote(num, titolo, righe, stima) {
    return '<div class="devnote"><div class="dn-h">DEV NOTE ' + num + ' — ' + esc(titolo) + '</div><dl>' +
      righe.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl><div class="est">' + stima + '</div></div>';
  }

  /* Prodotti consigliati — SEGNAPOSTO: la selezione è una scelta commerciale di Socaf.
     I nomi sono prodotti BClean reali dell'elenco del cliente; l'abbinamento con le famiglie è INFERENZA. */
  var CONSIGLIATI = {
    hub: ['GREEN CLEAN PAVIMENTI AGRUMI', 'PAVITEC (3538 Muschio bianco)', 'CID BAGNO SOFT MANDARINO', 'Carta igienica Maxi Jumbo 320 mt DISINCHIOSTRATA'],
    lavastoviglie: ['GREEN CLEAN LAVASTOVIGLIE', 'GREEN CLEAN BRILLANTANTE', 'NEW TEC BRIL H', 'NEW TEC EXTRA'],
    lavanderia: ['Bclean VORTEX', 'Bclean FIBRA', 'Bclean CLORACTIVE', 'Bclean TEXTIL']
  };
  /* tolti da Lavastoviglie e Lavatrici su richiesta di Sara (06/11/2026): restano solo in home e nell'hub BClean */
  var CONSIGLIATI_FAMIGLIA = {};
  function consigliatiCards(chiave) {
    return (CONSIGLIATI[chiave] || []).map(function (nome, i) {
      var p = bcleanTrova(nome); if (!p) return '';
      return bcleanCard({ nome: p.nome, conf: p.conf.slice(0, 2) }, p.linea, i, p.linea === 'Ecolabel', true);
    }).join('');
  }
  /* banner BClean nell'hub: le linee con il numero di prodotti, dal file del cliente */
  function riempiBcleanHub() {
    var nav = document.querySelector('.bclean-hub-linee'); if (!nav || !BCLEAN) return;
    nav.innerHTML = '<span class="bclean-hub-t">Le linee</span>' + BCLEAN.linee.map(function (l) {
      var eco = l.linea === 'Ecolabel';
      return '<a' + (eco ? ' class="eco"' : '') + ' href="' + route(BCLEAN_URL) + '#linea-' + slugify(l.linea) + '" data-url="' + BCLEAN_URL + '#linea-' + slugify(l.linea) + '"><b>' + esc(l.linea) + '</b><small>' + l.prodotti.length + (l.prodotti.length === 1 ? ' prodotto' : ' prodotti') + '</small></a>';
    }).join('');
  }
  function riempiConsigliati() {
    document.querySelectorAll('[data-consigliati]').forEach(function (e) { e.innerHTML = consigliatiCards(e.dataset.consigliati); });
  }
  function rigaConsigliati(chiave, lede) {
    return '<div class="row row-consigliati"><section class="block">' +
      '<span class="block-id">BLOCCO · Prodotti consigliati — <span class="cond">richiesta Socaf, novembre 2026</span></span>' +
      '<h2>Prodotti consigliati</h2><p class="lede">' + esc(lede) + '</p>' +
      '<div class="grid grid-4" data-consigliati="' + chiave + '"></div>' +
      '</section>' + devNote(136, 'Prodotti consigliati', [
        ['Origine', 'Selezione manuale di Socaf: ACF Relationship verso i prodotti BClean (o le pagine categoria) sul termine famiglia, sulla pagina hub e sulla home.'],
        ['Condizione', '<span class="cond">Solo se almeno un prodotto è scelto</span>. Famiglie con detergenti abbinati: Lavastoviglie, Lavatrici, Essiccatoi (INFERENZA).'],
        ['Implementazione', 'Listing Grid a 4 colonne, stessa card in tre punti: home, hub, famiglie. Nessuna scheda prodotto sotto: la card porta alla linea BClean.'],
        ['Open point', '<span class="openpoint">OP-26</span> Dove debba comparire la sezione non è stato detto: tre punti proposti.']], 'Stima 1,5 h (proposta)') + '</div>';
  }

  /* Certificazioni — testi forniti dal cliente (02/11/2026), non riscritti. Documentato solo ISO 9001 (certificato PDF). */
  var CERT = [
    { id: 'iso-9001', sigla: ['ISO', '9001'], nome: 'ISO 9001', sub: 'Gestione per la qualità',
      testo: 'La certificazione ISO 9001 attesta che i processi aziendali di Socaf seguono un sistema di gestione per la qualità. Il sistema comprende l\'impegno al miglioramento continuo, all\'affidabilità dei servizi e alla soddisfazione dei clienti.',
      dati: [['Ente di certificazione', 'Bureau Veritas Italia S.p.A.'], ['Norma', 'ISO 9001:2015'], ['Certificato n.', 'IT335877 · versione 1 · emesso il 18 settembre 2024'],
        ['Valido fino al', '17 settembre 2027'], ['Estensione alle altre sedi', '[DA SOCAF: sedi di Verona e Pordenone]'], ['Sede certificata', 'Socaf S.p.A. · Via Trieste, 14 · 24046 Osio Sotto (BG)'],
        ['Campo di applicazione', 'Commercializzazione, noleggio e assistenza di macchine per la pulizia ad uso industriale. Vendita e montaggio di apparecchi di raffrescamento industriali.']],
      pdf: 'assets/certificazioni/iso-9001-socaf-it335877.pdf' },
    { id: 'ecolabel', sigla: ['Ecolabel', 'UE'], nome: 'Ecolabel UE', sub: 'Marchio europeo di qualità ecologica',
      testo: 'L\'Ecolabel UE è il marchio europeo di qualità ecologica che identifica prodotti e servizi a ridotto impatto ambientale durante l\'intero ciclo di vita. Questa certificazione garantisce il rispetto di rigorosi criteri ambientali, favorendo un utilizzo responsabile delle risorse naturali e standard elevati di sostenibilità.',
      link: [['I prodotti Ecolabel', '/prodotti-per-la-pulizia/ecolabel/'], ['La linea Ecolabel di Bclean', BCLEAN_URL + '#linea-ecolabel']] },
    { id: 'iso-14001', sigla: ['', '14001'], nome: '', sub: '',
      testo: '' },
    { id: 'iso-45001', sigla: ['', '45001'], nome: '', sub: '',
      testo: '' }
    /* CAM ed EPD tolti il 16/11/2026: non sono da inserire (indicazione del cliente) */
  ];
  /* Pagina Certificazioni (revisione 04/11/2026): sigilli in alto, ISO 9001 in evidenza con il certificato,
     poi tre gruppi. Solo per ISO 9001 c'è un documento: le altre voci dichiarano che gli estremi vanno confermati. */
  var CERT_GRUPPI = [
    { t: '', ids: ['iso-14001', 'iso-45001'] },
    { t: 'Prodotti', ids: ['ecolabel'] }
  ];
  function certSigillo(c, grande) {
    return '<span class="cert-badge' + (grande ? ' cert-badge-xl' : '') + (c.sigla[0].length > 5 ? ' cert-badge-lungo' : '') + '" aria-hidden="true">' + c.sigla.map(function (r, i) { return i ? '<b>' + esc(r) + '</b>' : '<span>' + esc(r) + '</span>'; }).join('') + '</span>';
  }
  function certMesiAScadenza(iso) {
    var d = new Date(iso), n = new Date(), m = (d.getFullYear() - n.getFullYear()) * 12 + d.getMonth() - n.getMonth();
    return m;
  }
  function certFeature(c) {
    var ini = new Date('2024-09-18').getTime(), fine = new Date('2027-09-17').getTime(), ora = Math.min(Math.max(Date.now(), ini), fine);
    var perc = Math.round((ora - ini) / (fine - ini) * 100), mesi = certMesiAScadenza('2027-09-17');
    return '<article class="cert-feature cert-card" id="' + c.id + '">' +
      '<div class="cert-feature-testo">' + certSigillo(c, true) +
      '<p class="cert-stato cert-ok">Certificato disponibile</p>' +
      '<h2>' + esc(c.nome) + '</h2><p class="cert-sub">' + esc(c.sub) + '</p><p>' + esc(c.testo) + '</p></div>' +
      '<div class="cert-documento"><p class="cert-doc-t">Certificato n. IT335877</p>' +
      '<dl class="cert-dati">' + c.dati.map(function (d) { return '<div><dt>' + esc(d[0]) + '</dt><dd>' + esc(d[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="cert-validita" role="img" aria-label="Validità del certificato: ' + perc + '% del periodo trascorso"><span class="cert-barra"><i style="--p:' + perc + '%"></i></span>' +
      '<span class="cert-validita-t">18/09/2024 → 17/09/2027 · ' + (mesi > 0 ? 'ancora circa ' + mesi + ' mesi' : 'scaduto') + '</span></div>' +
      '<p class="cert-azioni"><a class="btn btn-primary" href="' + BASE + c.pdf + '" target="_blank" rel="noopener">Scarica il certificato (PDF)</a></p></div></article>';
  }
  function certCard(c) {
    var az = (c.link || []).map(function (l) { return a(l[1], l[0], 'cert-link'); });
    return '<article class="cert-card" id="' + c.id + '">' + certSigillo(c) +
      '<div class="cert-corpo"><h3>' + esc(c.nome) + '</h3><p class="cert-sub">' + esc(c.sub) + '</p><p>' + esc(c.testo) + '</p>' +
      '<p class="cert-stato cert-da"></p>' +
      (az.length ? '<p class="cert-azioni">' + az.join('') + '</p>' : '') + '</div></article>';
  }
  function righeCertificazioni() {
    var per = function (id) { return CERT.filter(function (c) { return c.id === id; })[0]; };
    return '<div class="row row-cert"><section class="block">' +
      '<span class="block-id">BLOCCO · Le certificazioni — <span class="cond">richiesta Socaf, novembre 2026</span></span>' +
      '<nav class="cert-sigilli" aria-label="Le certificazioni">' + CERT.map(function (c) {
        return '<a class="cert-sigillo" href="#' + c.id + '">' + certSigillo(c) + '<span>' + esc(c.nome) + '</span></a>';
      }).join('') + '</nav>' +
      certFeature(per('iso-9001')) +
      CERT_GRUPPI.map(function (g) {
        return '<h3 class="cert-gruppo">' + esc(g.t) + '</h3><div class="cert-grid cert-grid-' + g.ids.length + '">' + g.ids.map(function (id) { return certCard(per(id)); }).join('') + '</div>';
      }).join('') +
      '<p class="small"><span class="taskflag t-client">Client task</span> I testi sono quelli forniti dal cliente. Per ISO 9001 c\'è il certificato (Socaf S.p.A., sede di Osio Sotto); per le altre voci servono estremi e documenti, ' +
      'e va verificato se ne esistono altre (es. la politica qualità: <a href="https://www.datocms-assets.com/60899/1715936223-politica-per-la-qualita.pdf" target="_blank" rel="noopener">documento già nel piè di pagina</a>). I loghi ufficiali dei marchi vanno forniti: qui sono sigle tipografiche.</p>' +
      '</section>' + devNote(137, 'Certificazioni', [
        ['Origine', 'Pagina WordPress <code>/azienda/certificazioni/</code> con un Repeater ACF: sigla, nome, sottotitolo, testo, gruppo, dati (facoltativi), PDF (facoltativo), collegamenti.'],
        ['Struttura', 'Fila di sigilli con ancore · ISO 9001 in evidenza con il certificato e la barra di validità (calcolata sulle date) · due gruppi: ambiente e sicurezza (ISO 14001, ISO 45001), prodotti (Ecolabel UE). CAM ed EPD tolti il 16/11/2026.'],
        ['Dati', 'Solo ISO 9001 ha un documento: Bureau Veritas, certificato IT335877, valido fino al 17/09/2027, sede di Osio Sotto. Per le altre voci servono estremi: <span class="openpoint">OP-25</span>.'],
        ['Collegamenti', 'Ecolabel → categoria Ecolabel, linea BClean e settore Pubblica Amministrazione.']], 'Stima 3 h (proposta)') + '</div>';
  }

  /* Integrazione Socaf · Bottoni · Tecno Clean — testi PROPOSTA ricavati da fatti del cliente e dell'agenzia: da validare */
  var VANTAGGI = [
    { t: 'Un\'offerta più completa', b: 'Macchine, detergenti, carta, attrezzature e consumabili nella gamma Socaf.',
      e: 'Alla gamma Socaf si aggiungono i detergenti, i disinfettanti e i consumabili di Bottoni, i prodotti Ho.Re.Ca. di Tecno Clean e la linea Bclean di detergenti e prodotti in carta.' },
    { t: 'Una rete più estesa sul territorio', b: 'Bergamo, Brescia, Milano, Verona e Pordenone.',
      e: 'Cinque sedi tra Lombardia, Veneto e Friuli: Bergamo, Brescia, Milano, Verona e Pordenone.' },
    { t: 'Competenze complementari', b: 'Esperienza su macchine, imprese di pulizia, sanità e Ho.Re.Ca.',
      e: 'Socaf porta l\'esperienza sulle macchine, Bottoni quella con le imprese di pulizia e negli ambienti civili e sanitari, Tecno Clean quella nell\'Ho.Re.Ca.' },
    { t: 'Assistenza tecnica più estesa', b: 'Pronto intervento entro 48 ore, con officine mobili e ricambi originali, e assistenza su lavastoviglie e lavatrici presso i clienti.',
      e: 'Al pronto intervento entro 48 ore, con officine mobili e ricambi originali, si aggiunge l\'assistenza su lavastoviglie e lavatrici presso i clienti.' },
    { t: 'Nuove famiglie di macchine', b: 'Lavastoviglie, lavabicchieri, macchine del ghiaccio, trattamento acqua, lavatrici ed essiccatoi.',
      e: 'La gamma comprende ora lavastoviglie, lavabicchieri, macchine del ghiaccio, sistemi di trattamento acqua, lavatrici ed essiccatoi.' }
  ];
  function vantaggiHtml(esteso) {
    return '<ul class="vantaggi' + (esteso ? ' vantaggi-esteso' : '') + '">' + VANTAGGI.map(function (v, i) {
      return '<li><span class="v-n" aria-hidden="true">' + (i + 1) + '</span><b>' + esc(v.t) + '</b><span>' + esc(esteso ? v.e : v.b) + '</span></li>';
    }).join('') + '</ul>';
  }
  function riempiVantaggi() {
    document.querySelectorAll('[data-vantaggi]').forEach(function (e) { e.innerHTML = vantaggiHtml(e.dataset.vantaggi === 'esteso'); });
  }
  /* « Fusione » (04/11/2026): scena animata per home e Chi siamo — tre cerchi nei colori VI che si avvicinano e si sovrappongono,
     contatori, cinque vantaggi. Si anima all'ingresso (IntersectionObserver); con prefers-reduced-motion resta fermo. */
  var ICONE_VANTAGGI = [
    '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/>',
    '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',
    '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    '<path d="M12 3l7 4v10l-7 4-7-4V7z"/><path d="M12 3v18M5 7l7 4 7-4"/>'
  ];
  function fusioneHtml(v) {
    var home = v === 'home';
    var testo = home
      ? '<p class="kicker">L\'azienda</p><h2 class="fusione-h">Dalla fusione di <em>tre aziende</em>, il tuo partner per la pulizia professionale</h2>'
      : '<p class="kicker">L\'azienda</p><h2 class="fusione-h">Socaf, Bottoni e Tecno Clean: <em>un\'unica azienda</em></h2>';
    return '<div class="fusione" data-anim>' +
      '<div class="fusione-testo">' + testo +
      '<p class="lede">Dal 1° gennaio 2027 <b>Socaf</b>, <b>Bottoni</b> e <b>Tecno Clean</b> sono un\'unica azienda: tre storie, cinque sedi tra Lombardia, Veneto e Friuli.</p>' +
      (home ? '<p class="fusione-cta"><a class="btn btn-primary" href="' + route('/azienda/chi-siamo/') + '#integrazione" data-url="/azienda/chi-siamo/#integrazione">Scopri chi siamo</a></p>'
            : '<p><span class="todo">Il percorso di fusione è stato annunciato il 21 maggio 2025.</span></p>') +
      '</div>' +
      '<div class="fusione-stage" role="img" aria-label="Socaf, Bottoni e Tecno Clean si uniscono in un\'unica azienda">' +
      '<span class="fc fc-1"><img src="' + BASE + 'assets/logo/socaf21-payoff-rgb-white.svg" alt=""></span>' +
      '<span class="fc fc-2"><img src="' + BASE + 'assets/logo/bottoni-bianco.svg" alt=""></span>' +
      '<span class="fc fc-3"><img src="' + BASE + 'assets/logo/tecnoclean-bianco.svg" alt=""></span>' +
      '<span class="fc-core"><b>1</b><small>azienda dal<br>50.000</small></span></div>' +
      '<div class="fusione-dati">' +
      '<p class="dato"><small data-tolto="1"></small><b data-count="50000">50.000</b><span>clienti attivi</span></p>' +
      '<p class="dato"><b data-count="5">5</b><span>sedi tra Lombardia, Veneto e Friuli<br>sedi tra Lombardia, Veneto e Friuli</span></p>' +
      '<p class="dato"><b data-count="3">3</b><span>storie, un\'unica azienda</span></p>' +
      (home ? '<p class="dato-nota"><span class="todo"></span></p>' : '') + '</div>' +
      (home ? vantaggiScena(home) : '') + '</div>';
  }
  function vantaggiScena(home) {
    return '<h3 class="fusione-sub">Che cosa cambia per i nostri clienti</h3>' +
      '<ul class="fusione-vantaggi">' + VANTAGGI.map(function (x, i) {
        return '<li style="--i:' + i + '"><span class="fv-ico" aria-hidden="true"><svg viewBox="0 0 24 24">' + ICONE_VANTAGGI[i] + '</svg></span><i class="fv-n" aria-hidden="true">0' + (i + 1) + '</i><b>' + esc(x.t) + '</b><span class="fv-t">' + esc(home ? x.b : x.e) + '</span></li>';
      }).join('') + '</ul>';
  }
  function riempiFusione() {
    document.querySelectorAll('[data-fusione]').forEach(function (e) { e.innerHTML = fusioneHtml(e.dataset.fusione); });
  }
  function animaFusione() {
    var scene = [].slice.call(document.querySelectorAll('.fusione[data-anim]'));
    if (!scene.length) return;
    var fermo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function conta(el) {
      var fine = parseInt(el.dataset.count, 10), t0 = null, nf = new Intl.NumberFormat('it-IT');
      if (fermo) { el.textContent = nf.format(fine); return; }
      function passo(t) {
        if (t0 === null) t0 = t;
        var p = Math.min((t - t0) / 1600, 1), e = 1 - Math.pow(1 - p, 3);
        el.textContent = nf.format(Math.round(fine * e));
        if (p < 1) requestAnimationFrame(passo);
      }
      el.textContent = '0'; requestAnimationFrame(passo);
    }
    function entra(sc) { if (sc.classList.contains('in')) return; sc.classList.add('in'); sc.querySelectorAll('[data-count]').forEach(conta); }
    if (!('IntersectionObserver' in window) || fermo) { scene.forEach(entra); return; }
    var io = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) { if (v.isIntersecting) { entra(v.target); io.unobserve(v.target); } });
    }, { threshold: 0.25 });
    scene.forEach(function (sc) { io.observe(sc); });
  }
  function righeIntegrazione() {
    return '<div class="row row-integrazione" id="integrazione"><section class="block">' +
      '<span class="block-id">BLOCCO · L\'integrazione — <span class="cond">richiesta Socaf, novembre 2026</span></span>' +
      fusioneHtml('chi') +
      '</section>' + devNote(138, 'L\'integrazione', [
        ['Origine', 'Blocco statico in <code>/azienda/chi-siamo/</code>; stesso componente della home (« fusione »). I cinque vantaggi sono un Repeater ACF con testo breve (home) ed esteso (Chi siamo): una sola sorgente.'],
        ['Movimento', 'Tre cerchi che si avvicinano e si sovrappongono, contatori (40.000 · 5 · 3) e vantaggi a cascata all\'ingresso nella schermata. Con « riduci movimento » tutto resta fermo. Solo CSS e un piccolo script: nessuna libreria.'],
        ['Contenuto', 'Testi in PROPOSTA, ricavati dai documenti del cliente e dell\'agenzia: da validare. Tappe e date del percorso: <span class="todo">da fornire</span>.'],
        ['Video', 'Il video-intervista non sta più in questa pagina: andrà come video di sfondo nella hero (link da fornire). <span class="openpoint">OP-24</span>']], 'Stima 3 h (proposta)') + '</div>' +
      '<div class="row row-vantaggi-chi"><section class="block"><span class="block-id"> <span class="cond"></span></span>' +
      '<div class="fusione fusione-solo" data-anim>' + vantaggiScena(false) + '</div></section></div>';
  }

  /* BClean — pagina dedicata: testo del cliente + elenco prodotti dal file xlsx */
  /* testo della pagina dal copy UX « BClean » (inserito il 15/11/2026) */
  var BCLEAN_TESTO = ["Dal 1° gennaio 2027 Socaf, Bottoni e Tecno Clean, attive nella pulizia professionale dal 1982, dal 1983 e dal 1992, sono un'unica azienda, con competenze e logistica in comune e una gamma che va dai consumabili alle macchine per la pulizia.", "La gamma comprende detergenti per bagni, superfici e pavimenti, prodotti per l'Ho.Re.Ca. e per la lavanderia, una linea di biocidi e una linea di detergenti con marchio Ecolabel UE. I dieci prodotti GREEN CLEAN della linea Ecolabel coprono vetri, bagni, pavimenti, sgrassaggio, piatti a mano e lavastoviglie. La linea Carta comprende bobine, asciugamani e carta igienica. Le confezioni vanno da 750 ml a 1.200 kg.", "Detergenti e carta Bclean fanno parte di un'unica offerta Socaf. Socaf identifica i prodotti adatti a ogni cliente e, nella formazione, prepara un piano di lavoro con prodotti, dosaggi, frequenze e DPI in base ad attrezzature e ambienti."];
  function lineaBclean(l) {
    var eco = l.linea === 'Ecolabel';
    return '<section class="bclean-linea' + (eco ? ' is-eco' : '') + '" id="linea-' + slugify(l.linea) + '">' +
      '<h3>' + esc(l.linea) + (eco ? ' <span class="tag tag-eco">Ecolabel UE</span>' : '') + ' <span class="bclean-n">' + l.prodotti.length + (l.prodotti.length === 1 ? ' prodotto' : ' prodotti') + '</span></h3>' +
      (eco ? '<p class="small">Sono tutti a marchio Ecolabel UE. <span class="todo">La linea GREEN CLEAN è realizzata con plastiche riciclate. In etichetta, un codice QR porta al video d\'uso del prodotto e alle schede tecniche e di sicurezza.</span> ' + a('/azienda/certificazioni/#ecolabel', 'Cos\'è l\'Ecolabel UE') + '</p>' : '') +
      '<div class="grid grid-4 bclean-cards">' + l.prodotti.map(function (p, i) { return bcleanCard(p, l.linea, i, eco); }).join('') + '</div></section>';
  }
  /* Linee BClean a schede: una linea per volta, scelta dai chip o dall'ancora #linea-… */
  function bcleanTab() {
    var chips = [].slice.call(document.querySelectorAll('.bclean-indice .chip')), linee = [].slice.call(document.querySelectorAll('.bclean-linea'));
    if (!chips.length || !linee.length) return;
    function mostra(id, sposta) {
      var ok = linee.some(function (l) { return l.id === id; }); if (!ok) id = linee[0].id;
      linee.forEach(function (l) { l.hidden = l.id !== id; });
      chips.forEach(function (c) { var on = c.getAttribute('href') === '#' + id; c.classList.toggle('is-on', on); c.setAttribute('aria-current', on ? 'true' : 'false'); });
      if (sposta) { var t = document.getElementById(id); if (t) t.scrollIntoView({ block: 'start' }); }
    }
    chips.forEach(function (c) { c.addEventListener('click', function (e) { e.preventDefault(); mostra(c.getAttribute('href').slice(1), false); history.replaceState(null, '', c.getAttribute('href')); }); });
    mostra((location.hash || '').slice(1), !!location.hash);
  }
  function righeBclean() {
    if (!BCLEAN) return '<div class="row"><section class="block">' + serveInfo('Elenco prodotti BClean non caricato.') + '</section></div>';
    var carta = BCLEAN.linee.filter(function (l) { return l.macro === 'carta'; }), chim = BCLEAN.linee.filter(function (l) { return l.macro !== 'carta'; });
    var nC = 0, nD = 0; carta.forEach(function (l) { nC += l.prodotti.length; }); chim.forEach(function (l) { nD += l.prodotti.length; });
    return '<div class="row row-bclean-testo"><section class="block">' +
      '<span class="block-id">BLOCCO · La linea BClean — <span class="cond">testo del cliente</span></span>' +
      '<p class="bclean-logo-pag"><img class="bclean-logo" src="' + BASE + 'assets/logo/bclean.svg" alt="BClean" width="198" height="94"></p>' +
      '<div class="testo-pagina"><div class="testo">' + BCLEAN_TESTO.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div></div>' +
      '</section>' + devNote(140, 'BClean — testo', [
        ['Origine', 'Pagina WordPress figlia di <code>/prodotti-per-la-pulizia/</code> con il testo fornito dal cliente (3 paragrafi), non riscritto.'],
        ['Posizione', 'Voce dedicata nell\'area detergenti, consumabili e attrezzature: banner in cima all\'hub, non una delle 13 categorie.'],
        ['Attenzione', 'Non esiste ancora una pagina pubblica del marchio. Logo BClean: ricevuto il 16/11/2026 in SVG (<code>assets/logo/bclean.svg</code>). Manca una versione bianca per i fondi scuri.']], 'Stima 1 h (proposta)') + '</div>' +
      '<div class="row row-bclean-prodotti"><section class="block">' +
      '<span class="block-id">BLOCCO · I prodotti BClean — <span class="cond">elenco dal file del cliente</span></span>' +
      '<h2>I prodotti Bclean</h2>' +
      '<p class="lede">Detergenti professionali e prodotti in carta: ' + nD + ' detergenti in ' + chim.length + ' linee e ' + nC + ' articoli in carta.</p>' +
      '<div class="chips bclean-indice">' + BCLEAN.linee.map(function (l) { return '<a class="chip" href="#linea-' + slugify(l.linea) + '">' + esc(l.linea) + '</a>'; }).join('') + '</div>' +
      '<div class="bclean-linee">' + BCLEAN.linee.map(lineaBclean).join('') + '</div>' +
      '<p class="small"><span class="taskflag t-client">Client task</span> Elenco ricevuto il 02/11/2026: nome e confezioni; codici, barcode e fornitori restano fuori dal sito. ' +
      'Descrizioni dei singoli prodotti: [DA FORNIRE dal cliente]. L\'elenco prodotti è già stato ricevuto.</p>' +
      '</section>' + devNote(141, 'BClean — elenco prodotti', [
        ['Origine', 'File <code>PRODOTTI B.CLEAN.xlsx</code> del cliente (02/11/2026): 50 articoli in 9 linee, nome e confezioni. Codici, barcode e fornitori non si pubblicano.'],
        ['Implementazione', 'Repeater ACF per linea (nome, confezioni) sulla pagina BClean; ogni prodotto ha la propria scheda (CPT, vedi DEV NOTE 146, richiesta 04/11).'],
        ['Dati da sistemare', 'Righe doppie nella Linea Lavanderia (3 unite); nomi non uniformi (BCLEAN / B-CLEAN); 45 detergenti e 5 articoli in carta contro « circa venti » e « tre o quattro » del brief: <span class="openpoint">OP-26</span>.'],
        ['Ecolabel', 'La linea Ecolabel (GREEN CLEAN) porta il badge; i prodotti con flaconi e imballaggi in materiali riciclati vanno indicati dal cliente.']], 'Stima 4 h (proposta)') + '</div>';
  }

  /* Macrosettore Industria: Officine e Edilizia stanno dentro (richiesta Socaf) */
  var DESC_DENTRO_IND = {
    'officine-metalmeccanica': 'Servono lavapezzi, aspiratori per trucioli e idropulitrici a caldo.',
    'edilizia-cantieri': 'In cantiere si usano aspiratori, idropulitrici e spazzatrici.'
  };
  function righeMacroIndustria(I) {
    var figli = Object.keys(I.lista).filter(function (k) { return I.lista[k].padre === 'industria'; });
    return '<div class="row row-macrosettore"><section class="block">' +
      '<span class="block-id">BLOCCO 4bis · Dentro l\'industria — <span class="cond">richiesta Socaf, novembre 2026</span></span>' +
      '<h2>Due specializzazioni dentro l\'industria</h2>' +
      '<div class="grid grid-2">' + figli.map(function (k) {
        var v = I.lista[k], nomi = (v.subs || []).slice(0, 3).map(function (sk) { return CAT && CAT.SOTTO[sk] ? CAT.SOTTO[sk].nome.toLowerCase() : ''; }).filter(Boolean);
        return '<article class="card"><div class="card-media foto"><img src="' + BASE + 'assets/images/categorie/sett-' + k + '.jpg" alt="' + esc(v.nome) + '" loading="lazy"></div>' +
          '<div class="card-body"><span class="card-name">' + esc(v.nome) + '</span>' +
          /* testo della card dal copy UX « D9 Industria · aggiornamento novembre 2026 » (15/11); se manca, l'elenco automatico */
          (DESC_DENTRO_IND[k] ? '<span class="card-meta">' + esc(DESC_DENTRO_IND[k]) + '</span>'
            : nomi.length ? '<span class="card-meta">Macchine: ' + esc(nomi.join(', ')) + '</span>' : '') +
          a(I.base + k + '/', 'Vedi', 'card-link') + '</div></article>';
      }).join('') + '</div>' +
      '<p class="small">Officine e metalmeccanica ed Edilizia e cantieri sono dentro il macrosettore Industria: non compaiono più tra i settori di primo livello. Gli indirizzi restano quelli di oggi.</p>' +
      '</section>' + devNote(142, 'Macrosettore Industria', [
        ['Origine', 'ACF Relationship « specializzazioni » sulla pagina Industria verso Officine e metalmeccanica ed Edilizia e cantieri.'],
        ['URL', '<b>Non cambiano</b>: la gerarchia è di navigazione (menu annidato, briciole), non di indirizzo. <span class="openpoint">OP-20</span>'],
        ['Menu', 'Voci annidate sotto Industria nella tendina Settori; nei settori di primo livello restano sette voci in ordine alfabetico.']], 'Stima 1,5 h (proposta)') + '</div>';
  }
  /* Pubblica Amministrazione: acquisti verdi → Ecolabel (testi del cliente); CAM tolto il 16/11/2026 */
  function righePAVerdi() {
    var pick = function (id) { return CERT.filter(function (c) { return c.id === id; })[0]; };
    return '<div class="row row-pa-verdi"><section class="block">' +
      '<span class="block-id">BLOCCO · Acquisti verdi — <span class="cond">proposta per il nuovo settore</span></span>' +
      '<h2>Acquisti verdi nella Pubblica Amministrazione</h2>' +
      '<div class="grid grid-2 pa-grid">' + ['ecolabel'].map(function (id) {
        var c = pick(id);
        return '<article class="card cert-mini pa-card">' + certSigillo(c, true) + '<div class="card-body"><span class="pa-kicker">' + (id === 'cam' ? 'Criteri ambientali minimi' : 'Marchio di qualità ecologica') + '</span><h3 class="card-name">' + esc(c.nome) + '</h3><p class="card-desc">' + esc(c.testo) + '</p>' + a('/azienda/certificazioni/#' + id, 'Vai alla certificazione', 'card-link') + '</div></article>';
      }).join('') + '</div></section>' + devNote(143, 'Acquisti verdi (Pubblica Amministrazione)', [
        ['Origine', 'Blocco statico con la card Ecolabel UE della pagina Certificazioni; testi del cliente. La card CAM è stata tolta il 16/11/2026 (CAM non da inserire).'],
        ['Stato', 'Proposta per il settore nuovo: non richiesta esplicitamente. <span class="openpoint">OP-20</span>']], 'Stima 0,5 h (proposta)') + '</div>';
  }

  function renderSottocategoria() {
    var host = document.querySelector('[data-tpl="sottocategoria"]');
    if (!host || !CAT) return;
    var key = param('sub') || 'lavapavimenti/lavapavimenti-uomo-terra';
    var s = CAT.SOTTO[key]; if (!s) { key = 'lavapavimenti/lavapavimenti-uomo-terra'; s = CAT.SOTTO[key]; }
    var fam = CAT.FAMIGLIE[s.fam];
    var list = CAT.MACCHINE[key] || [];
    var fratelli = CAT.sottoDiFamiglia(s.fam);
    FONTE = '/' + key + '/';

    set('[data-sub-crumb-fam]', a('/' + s.fam + '/', fam.nome));
    set('[data-sub-crumb]', esc(fam.nuova ? s.nome : fam.nome + ' ' + s.nome.toLowerCase()));
    set('[data-sub-h1]', esc(s.h1));
    var CS = COPY_UX_SUB[key];
    if (CS) {
      var TT = window.SOCAF_TESTI || {};
      if (!TT[FONTE]) TT[FONTE] = { s: CS.schede.map(function (x) { return { h: x.h, b: x.b }; }) };
      faqDa(CS.faq);
      [['title', CS.title], ['description', CS.meta]].forEach(function (m) {
        var el = document.head.querySelector('meta[name="' + m[0] + '"]');
        if (!el) { el = document.createElement('meta'); el.name = m[0]; document.head.appendChild(el); }
        el.content = m[1];
      });
    }
    set('[data-sub-intro]', CS ? segnaposto(esc(CS.intro)) : esc(fam.intro));
    set('[data-sub-h2]', CS ? esc(CS.h2) : fam.nuova ? esc(s.h1) : 'Le ' + esc(fam.nome.toLowerCase()) + ' ' + esc(s.nome.toLowerCase()));
    set('[data-sub-list]', list.map(cardMacchina).join(''));
    set('[data-sub-count]', list.length ? list.length + (list.length === 1 ? ' macchina' : ' macchine') : 'Prodotti da definire');
    set('[data-sub-approf]', CS ? esc(CS.h2Approf) : 'Come si sceglie: ' + esc(s.h1.toLowerCase()));
    set('[data-sub-faq-title]', 'Domande frequenti');
    set('[data-sub-words]', s.lungo ? 'LUNGHEZZA PREVISTA · 400–600 PAROLE — una delle 8 sottocategorie con domanda misurabile'
                                    : 'LUNGHEZZA PREVISTA · 200–300 PAROLE — sottocategoria senza domanda misurabile');
    document.querySelectorAll('[data-sub-skel]').forEach(function (el, i) {
      el.dataset.lines = s.lungo ? [6, 7, 6, 7, 5][i % 5] : [5, 5, 4][i % 3];
      if (!s.lungo && i > 2) el.closest('[data-sub-par]') && el.closest('[data-sub-par]').remove();
    });
    set('[data-sub-siblings]', fratelli.map(function (f) {
      var t = CAT.SOTTO[f];
      return f === key ? '<span class="chip" aria-current="true">' + esc(t.nome) + '</span>'
                       : '<a class="chip" href="' + route('/' + f + '/') + '" data-url="/' + f + '/">' + esc(t.nome) + '</a>';
    }).join(''));
    set('[data-sub-siblings-title]', fam.titoli ? esc(fam.titoli.altre) : 'Le altre ' + esc(fam.plur || fam.nome.toLowerCase()));
    /* niente « Le altre … » nelle sottocategorie di nessuna famiglia (richiesta Sara 05/11/2026) */
    document.querySelectorAll('[data-sub-siblings]').forEach(function (e) { var r = e.closest('.row'); if (r) r.remove(); });
    promo(fam, '[data-sub-promo]');
    document.title = 'D2 · ' + s.h1 + ' — Wireframe Socaf';
    setBar('/' + key + '/ · sottocategoria di ' + fam.nome);
  }

  /* COPY UX delle pagine famiglia (documenti « D3 … copy per UX »): sostituisce i testi del wireframe
     solo dove il documento li cambia. Le schede sono le prime sei sezioni del testo di approfondimento;
     null = scheda invariata, h = null = titolo invariato. */
  var COPY_UX = {
    /* famiglia nuova: copy UX « D3 Lavastoviglie », inserito il 15/11/2026 (su socaf.it la pagina non esiste) */
    lavastoviglie: {"title": "Lavastoviglie professionali per bar e ristoranti | Socaf", "meta": "Lavastoviglie professionali: lavabicchieri, lavapiatti, lavaoggetti, a traino e trattamento acqua. Installazione e assistenza Socaf.", "intro": "Socaf fornisce lavastoviglie professionali per hotel, ristoranti, bar e industria alimentare, insieme ai detergenti e ai sistemi di trattamento dell'acqua. Installa gli impianti industriali per le cucine e segue le macchine con assistenza tecnica e manutenzione programmata.", "schede": [{"h": null, "b": ["Le lavastoviglie professionali lavano stoviglie, bicchieri e vetreria in hotel, ristoranti, bar e catering. La gamma comprende lavabicchieri, lavapiatti anche a cappottina, lavaoggetti, lavastoviglie a traino e i sistemi che trattano l'acqua in ingresso, come addolcitori e impianti a osmosi."]}, {"h": null, "b": ["Si parte da che cosa si lava: bicchieri, piatti, vassoi o utensili. Contano poi l'altezza utile di passaggio, che nella serie AS arriva a 40 cm per vassoi e piatti pizza, e la durezza dell'acqua di rete, che incide sui dosaggi di detergente."]}, {"h": null, "b": ["Nella serie AS le lavabicchieri lavorano con cesti da 40×40 cm e le lavapiatti con cesti da 50×50 cm. Tra le lavapiatti ci sono anche modelli a cappottina, a cesto singolo o doppio. Le lavaoggetti trattano utensili, teglie e parti smontabili dei macchinari da cucina. I sistemi di trattamento acqua, tra cui gli addolcitori, preparano l'acqua che alimenta la macchina. [DA DEFINIRE CON SOCAF: caratteristiche delle lavastoviglie a traino]"]}, {"h": null, "b": ["Bar, caffetterie e gelaterie usano soprattutto le lavabicchieri. Ristoranti, mense e ristorazione collettiva lavorano con lavapiatti e lavaoggetti. [DA DEFINIRE CON SOCAF: ambienti d'uso delle lavastoviglie a traino e altri settori serviti]"]}, {"h": null, "b": ["[DA DEFINIRE CON SOCAF: fattori che incidono sul costo e formule disponibili, acquisto o noleggio]"]}, {"h": null, "b": ["Socaf offre piani di manutenzione programmata per lavastoviglie e lavabicchieri, per prevenire guasti, migliorare le prestazioni e ridurre i consumi energetici. In caso di guasto i tecnici intervengono in tempi rapidi, con ricambi originali e strumenti diagnostici."]}], "faq": ["Che differenza c'è tra lavabicchieri e lavapiatti?", "Serve un sistema di trattamento dell'acqua?", "Quanto costa una lavastoviglie professionale?", "Le lavastoviglie professionali si noleggiano?", "Che assistenza è compresa?"]},
    lavapavimenti: {
      title: 'Lavapavimenti professionali e lavasciuga industriali | Socaf',
      meta: 'Lavapavimenti professionali e lavasciuga pavimenti industriali: piccole, uomo a terra, uomo a bordo, combinate e i-mop. Nuove, a noleggio o usate.',
      intro: 'Le lavapavimenti Socaf aspirano i liquidi e lasciano il pavimento asciutto e pulito in una sola passata. Sono macchine professionali progettate per grandi superfici, come magazzini, fabbriche, centri commerciali e altri ambienti industriali: silenziose, efficaci e veloci. Socaf offre inoltre un servizio di consulenza che consente di identificare la lavasciuga pavimenti professionale adatta a ogni cliente.',
      h2Sub: 'Tipi di lavasciuga pavimenti',
      h2Approf: 'Qual è la miglior lavapavimenti?',
      alt: { 'lavapavimenti/lavapavimenti-combinate': 'Lavapavimenti combinate', 'lavapavimenti/i-mop': 'Lavasciuga i-mop Socaf' },
      schede: [
        { h: 'Cinque tipologie', b: ['La lavapavimenti giusta dipende dalla superficie e dall\'ambiente da pulire. Socaf propone cinque tipologie: piccole e verticali per gli spazi ristretti, uomo a terra e uomo a bordo per le grandi superfici, combinate per spazzare e lavare nello stesso passaggio.'] },
        { h: null, b: ['Le lavapavimenti piccole servono per la pulizia quotidiana di superfici ridotte, dove lavare a mano è faticoso. Lavano pavimenti di cucine, bagni, corridoi e aree di passaggio in uffici, negozi, ristoranti, hotel e ospedali. Compatte e leggere, si manovrano negli spazi stretti e raggiungono angoli e zone difficili da pulire con altri strumenti, così gli ambienti restano puliti e accoglienti per visitatori e clienti.'] },
        { h: null, b: ['Le lavapavimenti uomo a terra servono per pulire in breve tempo ampie superfici, interne ed esterne. Con le spazzole cilindriche o gli accessori specifici rimuovono sporco ostinato, macchie e liquidi. Comandi semplici e sistemi di guida ergonomici le rendono facili da manovrare e riducono l\'affaticamento dell\'operatore; molti modelli sono progettati per limitare rumore e vibrazioni.'] },
        { h: null, b: ['Le lavapavimenti uomo a bordo servono per lavare e asciugare ogni giorno grandi aree in tempi rapidi. Uniscono la pulizia di una lavapavimenti industriale alla mobilità di un veicolo guidato dall\'operatore.'] },
        { h: null, b: ['Le lavapavimenti combinate spazzano e lavano nello stesso passaggio: le spazzole rotanti rimuovono sporco e residui mentre il sistema eroga acqua e detergente. Lavorano su diversi tipi di pavimento, dai piccoli spazi interni alle ampie aree esterne.'] },
        { h: null, b: ['Le lavapavimenti verticali I-MOP servono per angoli stretti, aree di difficile accesso e spazi ristretti. Uniscono la manovrabilità di un mocio alla pulizia di una lavapavimenti industriale, puliscono fino ai bordi e sotto gli ostacoli e sono il 70% più rapide del mocio tradizionale. Si manovrano senza sforzo con il manico ergonomico e il motore a basso consumo limita l\'uso di acqua e detergenti. I modelli I-MOP 36, XL e XXL hanno piste di pulizia da 36, 46 e 62 cm.'] }
      ],
      promo: { nolAlt: 'Consegna di una lavapavimenti Socaf a noleggio', usaAlt: 'Lavapavimenti usate nello showroom Socaf' }
    },
    spazzatrici: {
      title: 'Spazzatrice professionale e motoscopa | Socaf',
      meta: 'Spazzatrice e motoscopa per pavimenti interni ed esterni: uomo a terra, uomo a bordo e stradali. Nuove, a noleggio o usate. Richiedi consulenza.',
      intro: 'Le spazzatrici e le motoscope Socaf sono adatte a spazzare ogni tipo di pavimentazione, interna ed esterna, in tutti gli ambienti produttivi. Con Socaf non scegli mai da solo: un consulente valuta con te la spazzatrice giusta per la tua attività e per le tue esigenze.',
      schede: [
        { h: null, b: ['Le spazzatrici industriali raccolgono polvere, detriti e rifiuti da pavimenti interni ed esterni e velocizzano fino a 40 volte i normali tempi di pulizia.', 'La motoscopa industriale è una spazzatrice semovente: le spazzole laterali convogliano lo sporco verso la spazzola centrale, che lo raccoglie nel contenitore. Il sistema di aspirazione trattiene le polveri fini e il filtro depura l\'aria in uscita.'] },
        { h: 'Dove si usano', b: ['Le spazzatrici e le motoscope industriali puliscono magazzini, capannoni, piazzali, corsie di produzione, parcheggi e centri commerciali.', 'Lavorano su superfici dure come cemento, resina, asfalto e piastrelle, anche con sporco pesante.', 'Le spazzatrici a batteria lavorano senza collegarsi a una presa; quelle a benzina o diesel puliscono anche cortili, piazzali e parcheggi.'] },
        { h: null, b: ['Il design delle spazzatrici industriali facilita la manovra e la copertura dell\'area da pulire.', 'Spazzole e filtri si sostituiscono con facilità; luci e segnalazioni di avviso proteggono l\'operatore.', 'La scelta dipende dalle dimensioni dell\'area da pulire, che determinano la larghezza di lavoro della macchina.'] },
        { h: null, b: ['Il sistema di spazzolatura varia a seconda del modello, con spazzole a setole dure o morbide.', 'Le spazzole ruotano a velocità elevata e spazzano via sporco, detriti e rifiuti dal pavimento.', 'Si scelgono in base al tipo di pavimento, come cemento, piastrelle o asfalto, e allo sporco da rimuovere.'] },
        { h: null, b: ['Lo sporco finisce in un serbatoio di raccolta o in una cassetta, di capacità diversa a seconda del modello.', 'Su aree molto grandi o molto sporche serve una capacità maggiore, che riduce la frequenza di svuotamento. Nelle spazzatrici a batteria conta anche l\'autonomia, che deve coprire l\'intera area senza ricariche frequenti.'] },
        { h: null, b: ['Il sistema di filtrazione trattiene le particelle di polvere e impedisce che tornino nell\'ambiente.', 'In base all\'applicazione, i filtri sono a cartuccia, a sacco o HEPA. La TK 706, per esempio, ha un filtro a pannello da 2,9 m² con scuotifiltro elettrico.', 'Un\'adeguata filtrazione migliora la qualità dell\'aria nell\'ambiente di lavoro e tutela la salute degli operatori.'] }
      ],
      promo: { nolAlt: 'Consegna di una spazzatrice Socaf a noleggio', usaAlt: 'Spazzatrici in showroom Socaf' }
    },
    idropulitrici: {
      title: 'Idropulitrici professionali ad alta pressione | Socaf',
      meta: 'Idropulitrici professionali Socaf: idropulitrice ad alta pressione a freddo o ad acqua calda, con motore elettrico o a scoppio. Nuove, a noleggio o usate.',
      intro: 'Un\'idropulitrice professionale Socaf per ogni lavoro: dal lavaggio quotidiano di mezzi e officine alla pulizia industriale intensiva. Le idropulitrici, ad acqua fredda o calda, elettriche o a scoppio, mobili o fisse a parete, rimuovono sporco tenace, grasso e incrostazioni in meno tempo.',
      h2Approf: 'Tipologie di idropulitrici professionali',
      schede: [
        { h: null, b: ['Le idropulitrici professionali sono macchine per la pulizia industriale che usano la potenza dell\'acqua in alta pressione, fredda o calda.', 'Rimuovono lo sporco più ostinato e sgrassano le superfici in industria, automotive e autofficine. Socaf le propone ad acqua fredda, ad acqua calda, a impianto fisso, autonome e ad alte prestazioni.'] },
        { h: null, b: ['L\'idropulitrice professionale ad acqua calda pulisce in ambienti industriali e commerciali: la combinazione di acqua calda e alta pressione scioglie sporco ostinato, grasso e incrostazioni.',
          'Un sistema di riscaldamento porta l\'acqua ad alta temperatura, poi spruzzata ad alta pressione. Pressione e temperatura si regolano in base al lavoro: la pressione si adatta al tipo di sporco e protegge le superfici delicate, la temperatura si imposta per sgrassare e sterilizzare.',
          'Nei modelli a gasolio un serbatoio di combustibile alimenta il riscaldamento e mantiene costante la temperatura dell\'acqua; la PW E 100 ha il riscaldamento elettrico. Sono costruite con materiali resistenti, per l\'uso professionale in ambienti impegnativi.'] },
        { h: null, b: ['Nell\'industria l\'idropulitrice ad acqua calda pulisce macchinari pesanti, attrezzature industriali, pavimenti, strutture e aree di lavoro. La capacità di rimuovere sporco e grasso resistenti è utile in ambienti come officine meccaniche, industrie alimentari, cantieri e impianti chimici.',
          'Nei ristoranti, negli hotel e nelle strutture sanitarie rimuove residui di cibo, sporco, batteri e germi da pavimenti e superfici. Nelle autofficine, nel lavaggio auto e nei trasporti l\'acqua ad alta temperatura scioglie sporco e grasso su autocarri, furgoni, macchine agricole e mezzi pesanti.',
          'Su facciate, muri, persiane e altre superfici esterne, la potenza regolabile e gli accessori appositi rimuovono lo sporco tenace senza danneggiare le superfici.'] },
        { h: null, b: ['L\'idropulitrice professionale ad acqua fredda usa l\'acqua a temperatura ambiente per rimuovere sporco e macchie, con un regolatore che adatta la pressione al tipo di pulizia.',
          'È realizzata con materiali di qualità, resistenti e duraturi, per sopportare un utilizzo intenso e prolungato senza subire danni.',
          'Si usa nei settori commerciale, industriale e agricolo.'] },
        { h: null, b: ['Socaf fornisce idropulitrici con tre tipi di motore: elettrico, a scoppio e trifase. Le idropulitrici con motore elettrico sono facili da usare e richiedono poca manutenzione: funzionano collegate alla rete elettrica e sono adatte a utilizzi commerciali di piccola scala.',
          'Le idropulitrici con motore a scoppio, come la HC PRO 13 e la HC PRO 10 D, vanno a benzina o diesel. Si usano dove non è disponibile una fonte di alimentazione elettrica, come in zone rurali o cantieri edili.',
          'L\'idropulitrice con motore trifase, come le SPL, è progettata per lavori intensivi in ambito industriale: offre una potenza significativa ed è indicata per l\'uso prolungato in ambienti di grande scala.'] },
        { h: null, b: ['Le idropulitrici Socaf sono tutte di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. Costo e durata dipendono dal modello, dalla frequenza e dall\'intensità d\'uso e dalla manutenzione regolare.', 'Per allungarne la vita servono il risciacquo regolare del sistema, la pulizia dei filtri e controlli periodici.'] }
      ],
      /* alt delle immagini noleggio/usato invariati */
      promo: {}
    },
    aspiratori: {
      title: 'Aspirapolvere industriale e aspiraliquidi | Socaf',
      meta: 'Aspirapolvere industriale e aspiraliquidi Socaf per polveri, liquidi, olio e trucioli, fino alle versioni ATEX. Nuovi o usati. Richiedi consulenza.',
      intro: 'Gli aspiratori industriali Socaf aspirano polveri, solidi e liquidi in tutti gli ambienti produttivi. La gamma comprende aspiratori per oli e trucioli e modelli certificati ATEX per le zone a rischio di esplosione.',
      h2Approf: 'Caratteristiche e utilizzi degli aspiratori industriali',
      topTitle: 'Gli aspiratori più richiesti',
      schede: [
        { h: null, b: ['L\'aspiratore professionale serve alla pulizia e alla manutenzione di ambienti complessi: con la sua potenza rimuove sporco e detriti di varie dimensioni. Socaf propone aspiratori professionali, silenziosi e compatti; industriali, per polveri, liquidi e solidi; per olio e trucioli; certificati ATEX; elettroventilatori e battitappeti.'] },
        { h: null, b: ['Nell\'industria puliscono fabbriche, officine, magazzini e siti di produzione da polvere, detriti e liquidi.',
          'Nel commercio, da ristoranti e hotel a negozi e uffici, tengono puliti pavimenti, tappeti e sedute.',
          'In ospedali e cliniche rimuovono batteri e contaminanti dalle aree sensibili. Nell\'automotive puliscono gli interni di auto, camion, autobus e treni; nei cantieri raccolgono la polvere e i detriti dei lavori.'] },
        { h: null, b: ['Un aspiratore industriale si sceglie in base alla potenza di aspirazione, alla capacità di raccolta e agli accessori adatti all\'ambiente da pulire.', 'Gli accessori comprendono bocchette per fessure, spazzole per superfici dure, tubi flessibili rinforzati e strumenti per la pulizia di pavimenti industriali.'] },
        { h: null, b: ['Un consulente Socaf ti consiglia il modello adatto e ti fa provare gratis l\'aspiratore scelto nella tua azienda, senza obbligo d\'acquisto; il trasferimento della macchina è a carico di Socaf.',
          'Dopo la prova scegli se acquistare l\'aspiratore o noleggiarlo, a breve o a lungo termine.'] },
        { h: null, b: ['Ben mantenuti, gli aspiratori professionali Socaf durano da 5 a 10 anni e oltre.',
          'La durata dipende dalla manutenzione, dall\'intensità d\'uso e dall\'ambiente: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione.',
          'La manutenzione regolare comprende la pulizia dei filtri, il controllo delle cinghie e la sostituzione delle parti usurate: interventi preventivi e tempestivi allungano la vita della macchina.'] },
        { h: null, b: ['Gli aspiratori industriali sono costruiti con materiali resistenti e durevoli per l\'uso intensivo; i motori sopportano un uso prolungato senza surriscaldarsi.', 'I filtri catturano particelle estremamente piccole, compresi allergeni e batteri, e migliorano la qualità dell\'aria nell\'ambiente di lavoro.'] }
      ],
      /* solo il blocco usato (niente noleggio per gli aspiratori); alt invariato */
      promo: {}
    },
    robot: {
      title: 'Robot pulizia pavimenti e pulizia industriale | Socaf',
      meta: 'Robot pulizia pavimenti Socaf: lavano, aspirano e spazzano in autonomia. Per industria, logistica, retail e ospedali. Richiedi una consulenza.',
      intro: 'Socaf vende e noleggia robot lavapavimenti e spazzatrici che automatizzano la pulizia industriale, anche quando il personale non è presente.',
      topTitle: 'I robot più richiesti',
      schede: [
        { h: null, b: ['I robot Socaf portano in azienda tre vantaggi: più tecnologia, più tempo per le attività strategiche e più prestigio per l\'immagine aziendale.',
          'Nelle aziende manifatturiere e nelle imprese di servizi la pulizia robotizzata riduce i margini di errore e si svolge anche quando il personale non è presente, senza interrompere la produzione.'] },
        { h: null, b: ['Il robot spazzatrice pulisce oltre 40.000 m² in una notte e riduce il lavoro manuale.', 'Molte aziende riducono i costi non legati direttamente alla produzione: affidare ai robot la pulizia degli ambienti permette al personale di dedicarsi ad attività più remunerative.'] },
        { h: null, b: ['Le soluzioni robotiche aumentano il valore di innovazione e l\'immagine dell\'azienda.',
          'I robot lavapavimenti e spazzatrici Socaf offrono vantaggi in termini di tempo, costi e sicurezza. Sono indicati dove si pulisce di frequente e il traffico pedonale è alto: ospedali, industrie, logistica, scuole e istituti, aeroporti, retail e centri commerciali.'] },
        { h: null, b: ['La programmazione è facile e intuitiva e si fa direttamente a bordo macchina. L\'utilizzo è duplice, automatico o manuale, e si regolano tutti i parametri di pulizia, tra cui pressione e rotazione delle spazzole, quantità d\'acqua e velocità di avanzamento.',
          'Il riciclo dell\'acqua ne riduce il consumo e l\'interconnessione con i sistemi di fabbrica permette di ricevere input da remoto, secondo i criteri dell\'industria 4.0.',
          'Gli ECOBOT si muovono in piena sicurezza, senza rischio di urtare mezzi o persone.'] },
        { h: null, b: ['PHANTAS è un robot lavapavimenti all-in-one per ambienti da 400 a 700 m², con 4 modalità di pulizia. Riconosce pavimenti, ostacoli e macchie di sporco e torna da solo alla base di ricarica.'] },
        { h: null, b: ['Phantas è un robot agile e dal design compatto: pulisce in spazi stretti, in punti difficili da raggiungere e lungo i bordi.',
          'Con la tecnologia "deep learning" identifica i tipi di pavimento e riconosce gli ostacoli lungo il percorso. La funzione "spot cleaning" rileva in autonomia le macchie di sporco.',
          'Con workstation e IoT l\'intervento umano si riduce al minimo.'] }
      ],
      promo: {}
    },
    'altri-macchinari': {
      title: 'Attrezzature per pulizie professionali | Socaf',
      meta: 'Attrezzature per pulizie professionali Socaf: monospazzole, macchine per moquette, a vapore e per il lavaggio dei pezzi. Richiedi una consulenza.',
      intro: 'Socaf offre macchinari per esigenze specifiche: monospazzole, vasche lavapezzi, lavamoquette e lavatappezzeria, generatori di vapore, nebulizzatori, macchine per la pulizia dei pannelli solari e macchine del ghiaccio.',
      h2Approf: 'Le funzioni degli altri macchinari',
      topTitle: 'Gli altri macchinari più richiesti',
      schede: [
        { h: null, b: ['Le monospazzole professionali si adattano a ogni ambiente e superficie: stuccano, lucidano, cristallizzano o igienizzano materiali come cotto, pietra, gres, marmo e klinker, e lavorano anche su tessili.',
          'Le monospazzole sono disponibili anche a noleggio e usate, con garanzia da 3 a 12 mesi sull\'usato.'] },
        { h: null, b: ['Le vasche lavapezzi ad alta pressione lavano pezzi di varie dimensioni e di diversi settori merceologici. Nelle officine si usano per lavare i prodotti prima della consegna al cliente.',
          'Il processo di lavaggio si sceglie con i consulenti Socaf, dopo un\'analisi delle tue esigenze. Tra i processi c\'è il lavaggio ad acqua calda con detergenti biodegradabili o ad acqua fredda, meccanico o manuale.',
          ''] },
        { h: null, b: ['La lavatappezzeria professionale tratta ogni tipo di moquette e unisce due funzioni: estrae lo sporco, sciogliendo con il vapore quello più difficile, e lava i tessuti con la spazzolatura.',
          'È indicata per i grandi ambienti e, negli autolavaggi, per la pulizia degli interni auto.',
          ''] },
        { h: null, b: ['I generatori di vapore Socaf igienizzano e puliscono senza bagnare, con vapore fino a 180 °C. Sono indicati per la pulizia e disinfezione degli ambienti industriali.'] },
        { h: null, b: ['La pulizia periodica dei pannelli fotovoltaici ne mantiene l\'efficienza nel tempo ed evita una perdita di resa dall\'8% al 30%.',
          'Si lavano senza detergenti: l\'acqua purificata o demineralizzata evita i residui calcarei.'] },
        { h: null, b: ['Le vasche Socaf lavano pezzi di settori merceologici diversi.', 'La consulenza Socaf aiuta a individuare la vasca adatta alle esigenze di ogni cliente.'] }
      ],
      /* solo il blocco usato; alt invariato, CTA corretta al maschile */
      promo: { usaCta: 'Altri macchinari usati' }
    }
  };
  /* promo noleggio/usato: il copy UX vale per tutte le famiglie che hanno un documento */
  var COPY_UX_PROMO = { nolKicker: 'Breve o lungo termine', nolH: 'Anche a noleggio', nolP: 'A breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all\'uso e assistenza tecnica incluse in entrambe le formule.',
    usaKicker: 'Garanzia 3-12 mesi', usaH: 'Anche usata', usaP: 'Ricondizionate e controllate prima della consegna. Valutiamo e ritiriamo la tua macchina usata.' };
  /* domande frequenti dal copy UX: sostituiscono le domande segnaposto del template (le risposte restano da scrivere) */
  function faqDa(arr) {
    [].slice.call(document.querySelectorAll('.faq details > summary')).forEach(function (sm, i) {
      if (arr[i]) sm.textContent = arr[i]; else if (sm.parentNode) sm.parentNode.remove();
    });
  }
  /* COPY UX delle sottocategorie nuove (documenti « D2 … copy per UX »), inserito il 15/11/2026 */
  var COPY_UX_SUB = {"lavastoviglie/lavabicchieri": {"title": "Lavabicchieri professionali per bar e caffetterie | Socaf", "meta": "Lavabicchieri professionali per bar, caffetterie e gelaterie, anche in acciaio inox a doppia parete. Installazione e assistenza Socaf.", "intro": "Le lavabicchieri professionali Socaf sono attrezzature per il settore Ho.Re.Ca.: hotel, ristoranti e bar. Socaf ne cura l'assistenza tecnica, con interventi rapidi, ricambi originali e piani di manutenzione programmata.", "h2": "I modelli di lavabicchieri", "h2Approf": "Come si sceglie una lavabicchieri professionale", "schede": [{"h": null, "b": ["Le lavabicchieri sono lavastoviglie compatte per bicchieri e tazze, usate in bar, ristoranti, hotel e strutture con alti volumi di lavoro. Su alcuni modelli il cestello misura 400x300 mm, il risciacquo è a temperatura controllata e la filtrazione mantiene pulita l'acqua."]}, {"h": null, "b": ["Per la lavabicchieri ci sono impianti a osmosi e addolcitori. Con acque dure si usano anche detergenti specifici, che evitano le patine su bicchieri e vetreria."]}, {"h": null, "b": ["Si usano in bar, ristoranti, hotel e altre strutture di ristorazione."]}], "faq": ["Che differenza c'è tra lavabicchieri e lavapiatti?", "Quanti cesti lava in un'ora?", "Serve un addolcitore per l'acqua?", "Quali detergenti e brillantanti usare?", "Chi installa la macchina e ne cura la manutenzione?"]}, "lavastoviglie/lavapiatti": {"title": "Lavapiatti professionali e a cappottina | Socaf", "meta": "Lavapiatti professionali anche a cappottina, a cesto singolo o doppio, per ristoranti e mense. Installazione e assistenza Socaf.", "intro": "Le lavapiatti professionali Socaf, anche a cappottina, sono attrezzature per il settore Ho.Re.Ca.: hotel, ristoranti e bar. Socaf ne cura l'assistenza tecnica, con interventi rapidi, ricambi originali e piani di manutenzione programmata.", "h2": "I modelli di lavapiatti", "h2Approf": "Come si sceglie una lavapiatti professionale", "schede": [{"h": null, "b": ["Le lavapiatti professionali lavano piatti e stoviglie nelle cucine di hotel, ristoranti e catering. Socaf propone modelli a cappottina e a cappottina doppia."]}, {"h": null, "b": ["Il risultato del lavaggio dipende anche dall'acqua: con acqua dura la lavapiatti si abbina a un addolcitore o a un impianto a osmosi."]}, {"h": null, "b": ["Si usano nel settore Ho.Re.Ca. (hotel, ristoranti, bar) e nell'industria alimentare."]}], "faq": ["Quando conviene una lavapiatti a cappottina?", "Che cosa cambia tra cesto singolo e doppio?", "Quanti cesti lava in un'ora?", "Quali detergenti e brillantanti servono?", "Chi installa la macchina e regola i dosatori?"]}, "lavastoviglie/lavaoggetti": {"title": "Lavaoggetti professionali per cucine | Socaf", "meta": "Lavaoggetti professionali per utensili, teglie e parti smontabili dei macchinari da cucina, anche con sporco incrostato. Assistenza Socaf.", "intro": "Le lavaoggetti professionali, o lavapentole, lavano pentole, teglie, utensili e parti smontabili dei macchinari da cucina. Socaf ne cura l'assistenza tecnica, con interventi rapidi e ricambi originali.", "h2": "I modelli di lavaoggetti", "h2Approf": "Come si sceglie una lavaoggetti professionale", "schede": [{"h": null, "b": ["Sono lavastoviglie professionali per pentole, teglie, utensili e parti smontabili dei macchinari da cucina, anche con sporco organico incrostato o essiccato."]}, {"h": null, "b": ["Lo sporco organico incrostato o essiccato si toglie con detergenti specifici per lavaoggetti, anche con acque dure e molto dure. L'ammollo prepara gli oggetti al lavaggio: 10 minuti in acqua calda, a 40-50 °C, con uno sgrassante a bassa schiuma."]}, {"h": null, "b": ["Nelle cucine di ristoranti e hotel e nell'industria alimentare."]}], "faq": ["Che differenza c'è tra lavaoggetti e lavapiatti?", "Quali oggetti si possono lavare?", "Serve l'ammollo prima del lavaggio?", "Quali detergenti usare con acque dure?", "Chi installa la macchina e ne cura la manutenzione?"]}, "lavastoviglie/lavastoviglie-a-traino": {"title": "Lavastoviglie a traino professionali | Socaf", "meta": "Lavastoviglie a traino professionali per la ristorazione. Installazione, taratura dei dosatori e assistenza tecnica Socaf.", "intro": "Le lavastoviglie a traino sono lavastoviglie professionali per la ristorazione. [DA DEFINIRE CON SOCAF: come funzionano e per quali volumi di lavaggio] Socaf le installa e ne cura manutenzione e assistenza.", "h2": "I modelli di lavastoviglie a traino", "h2Approf": "Come si sceglie una lavastoviglie a traino", "schede": [{"h": null, "b": ["[DA DEFINIRE CON SOCAF: che cosa sono e come funzionano le lavastoviglie a traino]"]}, {"h": null, "b": ["Il risultato del lavaggio dipende anche dall'acqua: con acqua dura la lavastoviglie si abbina a un addolcitore o a un impianto a osmosi."]}, {"h": null, "b": ["[DA DEFINIRE CON SOCAF: ambienti d'uso]"]}], "faq": ["Come funziona una lavastoviglie a traino?", "Per quanti coperti è indicata?", "Quanto spazio serve per installarla?", "Quali detergenti e brillantanti usare?", "Che assistenza è compresa?"]}, "lavastoviglie/trattamento-acqua": {"title": "Trattamento acqua per lavastoviglie | Socaf", "meta": "Addolcitori e sistemi di trattamento acqua per lavastoviglie e lavabicchieri professionali, con i marchi Walo e Brita. Chiedi a Socaf.", "intro": "Socaf propone sistemi di filtrazione, addolcitori e impianti a osmosi per l'acqua che alimenta lavastoviglie e lavabicchieri professionali, e ne cura l'assistenza tecnica.", "h2": "I sistemi di trattamento acqua", "h2Approf": "Come si sceglie un sistema di trattamento acqua", "schede": [{"h": null, "b": ["Sistemi di filtrazione, decarbonatatori, addolcitori a sale e impianti a osmosi inversa trattano l'acqua che alimenta le lavastoviglie professionali."]}, {"h": null, "b": ["Il sistema si sceglie in base alla durezza dell'acqua e alla macchina da alimentare. Filtri e decarbonatatori trattano l'acqua in ingresso; gli addolcitori a sale, anche a doppia vasca, ne riducono la durezza; gli impianti a osmosi inversa sono dedicati a lavastoviglie e lavabicchieri."]}, {"h": null, "b": ["Trattano l'acqua di lavastoviglie e lavabicchieri professionali, anche nell'industria alimentare."]}], "faq": ["Quando serve un addolcitore?", "Che differenza c'è tra addolcitore e osmosi inversa?", "Ogni quanto si sostituisce la cartuccia del filtro?", "Il trattamento acqua cambia il dosaggio del detergente?", "Chi installa il sistema e ne cura la manutenzione?"]}};
  function applicaCopyUx(key) {
    var C = COPY_UX[key]; if (!C) return null;
    var TT = window.SOCAF_TESTI || {}, T = TT['/' + key + '/'];
    if (!T && C.schede) T = TT['/' + key + '/'] = { s: C.schede.map(function () { return { h: null, b: [] }; }) };
    if (C.faq) faqDa(C.faq);
    if (T && T.s && C.schede) C.schede.forEach(function (sc, i) {
      if (!sc || !T.s[i]) return;
      if (sc.h) T.s[i].h = sc.h;
      if (sc.b) T.s[i].b = sc.b;
    });
    /* SEO: nel codice (head) e nelle note DEV */
    var hd = document.head;
    [['title', C.title], ['description', C.meta]].forEach(function (m) {
      var el = hd.querySelector('meta[name="' + m[0] + '"]');
      if (!el) { el = document.createElement('meta'); el.name = m[0]; hd.appendChild(el); }
      el.content = m[1];
    });
    var primo = document.querySelector('.devnote');
    if (primo) primo.insertAdjacentHTML('beforebegin', '<div class="devnote"><div class="dn-h">DEV NOTE — SEO della famiglia (copy UX D3)</div><dl>' +
      '<dt>Title</dt><dd>' + esc(C.title) + '</dd><dt>Meta description</dt><dd>' + esc(C.meta) + '</dd>' +
      '<dt>Dove</dt><dd>Plugin SEO (Yoast / Rank Math) della pagina di archivio della famiglia. Nel mockup sono anche nell\'<code>&lt;head&gt;</code>, generati dallo script.</dd>' +
      '<dt>Alt delle immagini</dt><dd>Card delle tipologie: nome della tipologia' + (C.alt ? ' (eccezioni: ' + Object.keys(C.alt).map(function (k) { return '«' + esc(C.alt[k]) + '»'; }).join(', ') + ')' : '') +
      '. Noleggio: «' + esc((C.promo || {}).nolAlt || 'Consegna di una macchina Socaf a noleggio') + '». Usato: «' + esc((C.promo || {}).usaAlt || 'Macchine nello showroom Socaf') + '».</dd></dl></div>');
    return C;
  }

  function renderFamiglia() {
    var host = document.querySelector('[data-tpl="famiglia"]');
    if (!host || !CAT) return;
    var key = param('fam') || 'lavapavimenti';
    var f = CAT.FAMIGLIE[key]; if (!f) { key = 'lavapavimenti'; f = CAT.FAMIGLIE[key]; }
    var subs = CAT.sottoDiFamiglia(key);
    FONTE = '/' + key + '/';
    var C = applicaCopyUx(key) || {};

    set('[data-fam-crumb]', esc(f.nome));
    set('[data-fam-h1]', esc(f.h1));
    set('[data-fam-intro]', esc(C.intro || f.intro));
    set('[data-fam-h2]', C.h2Sub ? esc(C.h2Sub) : f.titoli ? esc(f.titoli.tip) : 'Le tipologie di ' + esc(f.plur || f.nome.toLowerCase()));
    set('[data-fam-subs]', subs.map(function (sk) {
      var s = CAT.SOTTO[sk], n = (CAT.MACCHINE[sk] || []).length;
      return '<article class="card">' + (FOTO_SOTTO[sk] ? '<div class="card-media foto"><img src="' + BASE + 'assets/images/categorie/sub-' + sk.split("/")[1] + '.jpg" alt="' + esc((C.alt && C.alt[sk]) || s.h1) + '" loading="lazy"></div>' : '<div class="card-media ph ph-wide">Immagine sottocategoria</div>') +
        '<div class="card-body"><span class="card-name">' + esc(s.h1) + '</span>' +
        '<span class="card-meta">' + (n ? n + (n === 1 ? ' macchina' : ' macchine') : 'Prodotti da definire') + '</span>' +
        '<a class="card-link" href="' + route('/' + sk + '/') + '" data-url="/' + sk + '/">Vedi tutte</a></div></article>';
    }).join(''));
    /* famiglia senza prodotti (es. macchine del ghiaccio): stato vuoto dichiarato, niente elenco « più richieste » */
    if (!subs.length) {
      var gs = document.querySelector('[data-fam-subs]');
      if (gs) { gs.className = ''; gs.innerHTML = serveInfo('Elenco dei prodotti di questa famiglia: da fornire.'); }
      var rtop = document.querySelector('[data-fam-top]'); if (rtop && rtop.closest('.row')) rtop.closest('.row').remove();
    }
    /* Le più richieste: selezione commerciale Socaf — qui le prime della famiglia */
    var tutte = [];
    subs.forEach(function (sk) { tutte = tutte.concat(CAT.MACCHINE[sk] || []); });
    set('[data-fam-top]', tutte.slice(0, 6).map(cardMacchina).join(''));
    set('[data-fam-top-title]', C.topTitle ? esc(C.topTitle) : f.titoli ? esc(f.titoli.top) : 'Le ' + esc(f.plur || f.nome.toLowerCase()) + ' più richieste');
    set('[data-fam-approf]', C.h2Approf ? esc(C.h2Approf) : f.titoli ? esc(f.titoli.scegli) : 'Come scegliere ' + (f.nome === 'Robot' ? 'un robot per la pulizia' : 'una ' + esc(f.nome.toLowerCase().replace(/i$/, 'e'))));
    set('[data-fam-words]', f.testoLungo ? 'LUNGHEZZA PREVISTA · 800–1200 PAROLE' : 'LUNGHEZZA PREVISTA · 250–350 PAROLE — testo breve, smistamento');
    set('[data-fam-others]', Object.keys(CAT.FAMIGLIE).map(function (k) {
      return k === key ? '<span class="chip" aria-current="true">' + esc(CAT.FAMIGLIE[k].nome) + '</span>'
                       : '<a class="chip" href="' + route('/' + k + '/') + '" data-url="/' + k + '/">' + esc(CAT.FAMIGLIE[k].nome) + '</a>';
    }).join(''));
    /* prodotti consigliati (richiesta Socaf): per le famiglie con detergenti collegati */
    if (CONSIGLIATI_FAMIGLIA[key]) {
      var rAnc = (document.querySelector('[data-fam-top]') || {}).closest ? document.querySelector('[data-fam-top]').closest('.row') : null;
      if (!rAnc) rAnc = document.querySelector('[data-fam-subs]').closest('.row');
      rAnc.insertAdjacentHTML('afterend', rigaConsigliati(CONSIGLIATI_FAMIGLIA[key], key === 'lavastoviglie'
        ? 'Detergenti e brillantanti BClean per le lavastoviglie professionali.' : 'I detersivi BClean della linea lavanderia, per lavatrici ed essiccatoi.'));
    }
    promo(f, '[data-fam-promo]', C.promo ? C : null);
    document.title = 'D3 · ' + f.h1 + ' — Wireframe Socaf';
    setBar('/' + key + '/ · una delle ' + Object.keys(CAT.FAMIGLIE).length + ' famiglie' + (f.nuova ? ' · famiglia nuova, contenuti in arrivo' : ''));
  }

  /* Scheda prodotto BClean: stesso modello della scheda macchina (testata, galleria, specifiche, scheda PDF, correlati, modulo).
     Dati del cliente: nome, linea, confezioni. Il resto è segnaposto dichiarato. */
  function renderSchedaBclean(sc) {
    var l = sc.linea, p = sc.p, eco = l.linea === 'Ecolabel';
    var altri = l.prodotti.filter(function (x) { return x !== p; }).slice(0, 4);
    set('[data-m-crumb-fam]', a(BCLEAN_URL, 'BClean'));
    set('[data-m-crumb-sub]', a(BCLEAN_URL + '#linea-' + slugify(l.linea), l.linea));
    var tgS = testoM(p, 'tags', 'scheda') || [];
    set('[data-m-crumb]', esc(testoM(p, 'nome', 'scheda')));
    set('[data-m-nome]', esc(testoM(p, 'nome', 'scheda')));
    set('[data-m-tags]', '<span class="tag tag-bclean">' + esc(tgS[0] || 'BClean') + '</span>' + (eco ? '<span class="tag tag-eco">' + esc(tgS[1] || 'Ecolabel UE') + '</span>' : ''));
    /* il kicker dice già « BClean · linea <nome> »: nel sottotitolo si mettono solo le
       confezioni, e se non ci sono il sottotitolo sparisce invece di ripetere la linea */
    var desc = document.querySelector('[data-m-desc]');
    var ld = testoM(p, 'lede', 'scheda');
    if (desc && ld !== undefined) { desc.innerHTML = esc(ld); if (gialloM(p, 'lede', 'scheda')) segnaGiallo(desc); }
    else if (desc) {
      if (p.conf.length) desc.innerHTML = esc(p.conf.join(' · '));
      else desc.remove();
    }
    var kick = document.querySelector('.intro-testata .kicker'); if (kick) kick.textContent = 'Bclean · linea ' + l.linea.replace(/^Linea /, '');
    set('[data-m-correlate-title]', 'Altri prodotti della linea ' + esc(l.linea));
    set('[data-m-correlate]', altri.map(function (x) { return bcleanCard(x, l.linea, l.prodotti.indexOf(x), eco); }).join(''));
    set('[data-m-modello]', esc(testoM(p, 'nome', 'scheda')));
    /* galleria: foto segnaposto */
    var gm = document.querySelector('.gallery-main[data-m-generico]');
    /* via tutte le classi del segnaposto, non solo .ph: .ph-volume lasciava il
       fondo sfumato e il triangolo di luce (::after) sopra la fotografia */
    if (gm) { gm.classList.remove('ph', 'ph-volume', 'ph-pattern', 'ph-img'); gm.innerHTML = '<img src="' + BASE + 'assets/images/categorie/prod-' + (sc.i % 4 + 1) + '.jpg" alt="">'; }
    var sk = document.querySelector('.skel[data-m-generico]');
    if (sk) sk.outerHTML = '<p style="margin:0"><span class="todo">[DESCRIZIONE DA FORNIRE dal cliente: impieghi e modalità d\'uso]</span></p>';
    /* specifiche: i dati che abbiamo */
    var tb = document.querySelector('.table-scroll[data-m-generico] tbody');
    var tab = testoM(p, 'tabella', 'scheda');
    if (tb && tab) tb.innerHTML = tab.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td' + (r[2] ? ' style="' + GIALLO + '" title="DA SOCAF"' : '') + '>' + r[1] + '</td></tr>'; }).join('');
    else if (tb) tb.innerHTML = '<tr><th>Marchio</th><td>BClean</td></tr><tr><th>Linea</th><td>' + esc(l.linea) + '</td></tr>' +
      '<tr><th>Confezioni</th><td>' + (p.conf.length ? esc(p.conf.join(' · ')) : '<span class="todo">[DA FORNIRE]</span>') + '</td></tr>' +
      (eco ? '<tr><th>Certificazione</th><td>Ecolabel UE <span class="todo">[DA CONFERMARE: estremi]</span></td></tr>' : '') +
      '<tr><th>Composizione e dati tecnici</th><td><span class="todo">[DA FORNIRE]</span></td></tr>';
    var dl = document.querySelector('.download[data-m-generico]');
    if (dl) dl.innerHTML = '<span class="ext">PDF</span> Scheda tecnica e scheda di sicurezza <span class="todo">[DA FORNIRE]</span>';
    document.querySelectorAll('[data-m-reale]').forEach(function (e) { e.remove(); });
    document.querySelectorAll('[data-m-generico]').forEach(function (e) { e.removeAttribute('data-m-generico'); });
    /* blocchi che non valgono per un prodotto di consumo */
    document.querySelectorAll('[data-m-if-nol],[data-m-if-usa]').forEach(function (e) { var r = e.closest('.row') || e; r.remove(); });
    [].slice.call(document.querySelectorAll('.block-id')).forEach(function (b) {
      if (!/^BLOCCO (8|11|12|13|14|15) /.test(b.textContent)) return;
      var bl = b.closest('.block'), r = bl && bl.closest('.row');
      if (r && r.querySelectorAll('.block').length === 1) r.remove(); else if (bl) bl.remove();
    });
    var lastBlock = document.querySelector('[data-m-correlate]'); var rowC = lastBlock && lastBlock.closest('.row');
    if (rowC) rowC.insertAdjacentHTML('beforeend', devNote(146, 'BClean — scheda prodotto', [
      ['Origine', 'Stesso modello della scheda macchina, alimentato da un tipo di contenuto « Prodotto BClean » (50 prodotti, import CSV dal file del cliente). Dati del cliente: nome, linea, confezioni.'],
      ['Cambio di perimetro', 'Prima BClean era una pagina con elenco e nessuna scheda singola (4 h). Con le schede: <span class="openpoint">OP-27</span>, da confermare con Socaf. Non è e-commerce.'],
      ['Da fornire', 'Descrizioni, foto, schede tecniche e di sicurezza, composizione: <span class="todo">da fornire</span>.']], 'Stima 6–8 h (proposta, sostituisce le 4 h dell\'elenco)'));
    document.title = 'D1 · ' + p.nome + ' — Wireframe Socaf';
    setBar(sc.url + ' · scheda prodotto BClean');
  }
  function renderScheda() {
    var host = document.querySelector('[data-tpl="macchina"]');
    if (!host || !CAT) return;
    var url = param('m') || '/lavapavimenti/lavapavimenti-uomo-terra/lavapavimenti-socaf-la-511-40-bt/';
    if (BCLEAN_PER_URL[url]) return renderSchedaBclean(BCLEAN_PER_URL[url]);
    var m = CAT.macchinaDaUrl(url);
    if (!m) return;
    var s = CAT.SOTTO[m.sub], f = CAT.FAMIGLIE[m.fam];
    document.body.dataset.fam = m.fam;   /* regole per famiglia (es. lavastoviglie senza bagliore) */
    var correlate = (CAT.MACCHINE[m.sub] || []).filter(function (x) { return x.url !== m.url; }).slice(0, 4);
    var reale = m.img ? true : false;

    set('[data-m-crumb-fam]', a('/' + m.fam + '/', f.nome));
    set('[data-m-crumb-sub]', a('/' + m.sub + '/', s.nome));
    set('[data-m-crumb]', esc(testoM(m, 'nome', 'scheda')));
    set('[data-m-nome]', esc(testoM(m, 'nome', 'scheda')));
    set('[data-m-desc]', esc(testoM(m, 'desc', 'scheda') || ''));
    document.querySelectorAll('[data-m-desc]').forEach(function (e) { if (gialloM(m, 'desc', 'scheda')) segnaGiallo(e); });
    /* titolo senza ripetizioni (« Altre robot robot … », « Altre altri macchinari … ») */
    var famMin = f.nome.toLowerCase(), subMin = s.nome.toLowerCase();
    set('[data-m-correlate-title]', (f.nuova || m.fam === 'altri-macchinari') ? 'Altri modelli in ' + esc(s.nome)
      : subMin.indexOf(famMin) === 0 ? 'Altri ' + esc(subMin)
      : ({ aspiratori: 'Altri ', robot: 'Altri ' }[m.fam] || 'Altre ') + esc(famMin) + ' ' + esc(subMin).replace(/\batex\b/, 'ATEX'));
    set('[data-m-correlate]', correlate.map(cardMacchina).join(''));
    /* nessun altro modello nella stessa tipologia: il contenitore non compare */
    if (!correlate.length) document.querySelectorAll('[data-m-correlate]').forEach(function (e) {
      var b = e.closest('.block'), r = b && b.closest('.row');
      if (r && r.querySelectorAll('.block').length === 1) r.remove(); else if (b) { var dn = b.nextElementSibling; if (dn && dn.classList.contains('devnote')) dn.remove(); b.remove(); }
    });
    set('[data-m-tags]',
      (m.noleggio ? '<span class="tag tag-nol">Disponibile a noleggio</span>' : '') +
      (m.usata ? '<span class="tag tag-usa">Disponibile usata</span>' : ''));
    set('[data-m-modello]', esc(testoM(m, 'nome', 'scheda')));
    document.querySelectorAll('[data-m-if-nol]').forEach(function (e) { if (!m.noleggio) e.remove(); });
    document.querySelectorAll('[data-m-if-usa]').forEach(function (e) { if (!m.usata) e.remove(); });
    document.querySelectorAll('[data-m-nol-link]').forEach(function (e) {
      e.setAttribute('href', route('/noleggio/' + m.fam + '/')); e.dataset.url = '/noleggio/' + m.fam + '/';
    });
    document.querySelectorAll('[data-m-usa-link]').forEach(function (e) {
      var u = '/usato/' + (f.usato || '') + '/';
      e.setAttribute('href', route(u)); e.dataset.url = u;
    });
    if (!reale) document.querySelectorAll('[data-m-reale]').forEach(function (e) { e.remove(); });
    else document.querySelectorAll('[data-m-generico]').forEach(function (e) { e.remove(); });
    document.title = 'D1 · ' + m.nome + ' — Wireframe Socaf';
    setBar(m.url + ' · 1 delle 119 schede');
  }

  /* Rimandi a noleggio e usato: stessa costruzione delle card della home
     (sezione « Non serve per forza comprarla »): immagine a colori, sopratitolo,
     titolo nel colore della formula, testo e CTA. Il contenitore prende la classe
     .formule, così valgono le stesse regole e la stessa gelatina della home. */
  /* sottocategorie con una fotografia reale (assets/STATICHE → assets/images/categorie) */
  var FOTO_SOTTO = { 'lavapavimenti/lavapavimenti-piccole': 1, 'lavapavimenti/lavapavimenti-uomo-terra': 1,
    'lavapavimenti/lavapavimenti-uomo-bordo': 1, 'lavapavimenti/lavapavimenti-combinate': 1, 'lavapavimenti/i-mop': 1,
    'spazzatrici/spazzatrici-uomo-terra': 1, 'spazzatrici/spazzatrici-uomo-bordo': 1,
    'idropulitrici/idropulitrici-ad-acqua-fredda': 1,
    /* Famiglie nuove: foto Socaf generiche (scaffali prodotti), SEGNAPOSTO in attesa di foto delle macchine */
    'lavastoviglie/lavabicchieri': 1, 'lavastoviglie/lavapiatti': 1, 'lavastoviglie/lavaoggetti': 1, 'lavastoviglie/lavastoviglie-a-traino': 1,
    'lavastoviglie/trattamento-acqua': 1, 'lavatrici/fx': 1, 'lavatrici/lavacentrifughe': 1,
    'lavatrici/essiccatoi': 1, 'lavatrici/small-pro': 1 };
  function promo(f, sel, C) {
    var el = document.querySelector(sel); if (!el) return;
    var h = '', P = C ? COPY_UX_PROMO : null, X = C ? C.promo : {};
    if (f.noleggio) {
      h += '<div class="formula formula-nol"><span class="formula-art foto"><img src="' + BASE + 'assets/images/categorie/formula-noleggio.jpg" alt="' + esc(X.nolAlt || 'Consegna di una macchina Socaf a noleggio') + '" loading="lazy"></span><span class="formula-body">' +
        '<span class="kicker">' + (P ? P.nolKicker : 'Breve o lungo termine') + '</span><span class="formula-h">' + (P ? P.nolH : 'Anche a noleggio') + '</span>' +
        '<span class="formula-p">' + (P ? P.nolP : 'A breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all\'uso e assistenza tecnica incluse in entrambe le formule.') + '</span>' +
        a('/noleggio/' + keyOf(f) + '/', 'Noleggio ' + f.nome.toLowerCase(), 'formula-go') + '</span></div>';
    }
    if (f.usato) {
      h += '<div class="formula formula-usa"><span class="formula-art foto"><img src="' + BASE + 'assets/images/categorie/formula-usato.jpg" alt="' + esc(X.usaAlt || 'Macchine nello showroom Socaf') + '" loading="lazy"></span><span class="formula-body">' +
        '<span class="kicker">' + (P ? P.usaKicker : 'Garanzia 3-12 mesi') + '</span><span class="formula-h">' + (P ? P.usaH : 'Anche usata') + '</span>' +
        '<span class="formula-p">' + (P ? P.usaP : 'Le macchine usate Socaf sono ricondizionate in tutte le parti.') + '</span>' +
        a('/usato/' + f.usato + '/', X.usaCta || (f.nome + ' usate'), 'formula-go') + '</span></div>';
    }
    if (!h) { var w = el.closest('.row') || el; w.remove(); return; }
    el.classList.add('formule');
    el.innerHTML = h;
  }
  function keyOf(f) {
    var out = '';
    Object.keys(CAT.FAMIGLIE).forEach(function (k) { if (CAT.FAMIGLIE[k] === f) out = k; });
    return out;
  }
  function set(sel, html) {
    document.querySelectorAll(sel).forEach(function (e) { e.innerHTML = html; });
  }
  function setBar(txt) {
    var b = document.querySelector('.devbar .dv-title span');
    if (b) b.textContent = '· ' + txt;
  }

  /* ======================================================================
     5b · TESTI REALI (testi.js, estratti da socaf.it) e ISTANZE
     Ogni segnaposto di testo riceve la sezione successiva della pagina
     socaf.it corrispondente. Dove socaf.it non ha testo: « Servono informazioni ».
     ====================================================================== */
  var TESTI = window.SOCAF_TESTI || {};
  /* COPY UX delle pagine che leggono i testi da socaf.it (documenti « D4 … copy per UX »):
     sostituisce titolo (h) e testo (b) delle sezioni indicate, per indice; le altre restano quelle estratte */
  var COPY_UX_FONTE = {
    '/servizi/noleggio-macchine/': {
      0: { h: 'Noleggio macchine per la pulizia: il servizio Socaf', b: ['Nella pulizia industriale capita di aver bisogno di un\'altra macchina o di noleggiarne una per un\'attività straordinaria. Socaf si occupa di vendita e noleggio di macchine per la pulizia e propone due formule, a breve e a lungo termine. Per un preventivo chiama il numero verde 800 480110.', ['Noleggiare o comprare: i vantaggi del noleggio per la pulizia industriale']] },
      1: { b: ['La flessibilità è una delle principali ragioni per cui molte aziende scelgono il noleggio. Le esigenze di pulizia cambiano in base al tipo di lavoro, alle stagioni o agli imprevisti.', 'Con il noleggio adatti il tipo di macchina e la sua capacità alle esigenze del momento, senza investire nell\'acquisto di attrezzature diverse.', 'Noleggi una macchina in più per un\'attività straordinaria o per gestire i picchi di lavoro.'] },
      2: { b: ['L\'acquisto di una macchina per la pulizia industriale comporta costi iniziali: la macchina stessa, l\'addestramento del personale e la manutenzione.', 'Il noleggio richiede solo pagamenti periodici, senza un investimento iniziale significativo.'] },
      3: { b: ['Il noleggio da Socaf ha un canone fisso, che semplifica la pianificazione finanziaria.', 'Con un canone costante i costi non hanno sorprese né fluttuazioni: tieni sotto controllo budget e spese.'] },
      5: { h: '5. Nessun ammortamento', b: ['Chi acquista una macchina deve considerare gli ammortamenti nel bilancio aziendale.', 'I canoni di noleggio non richiedono ammortamenti e sono deducibili come spese operative.'] },
      6: { h: '6. Manutenzione e assistenza', b: ['L\'assistenza tecnica, con i materiali di consumo, è inclusa in entrambe le formule. Nel noleggio a lungo termine è inclusa anche la manutenzione, che fa funzionare la macchina in modo efficiente e riduce i fermi.', 'Nel noleggio a lungo termine l\'azienda non ha costi aggiuntivi per la riparazione o la sostituzione di parti. Il pronto intervento si richiede in ogni momento, su tutte le macchine Socaf, comprese lavatrici e lavastoviglie.'] },
      7: { b: ['Le tecnologie per la pulizia industriale sono in costante evoluzione.', 'Con il noleggio le aziende restano al passo con gli ultimi progressi, senza investire in nuove macchine costose. È importante per chi vuole migliorare efficienza e sostenibilità delle operazioni di pulizia.'] }
    }
  };
  /* servizi (copy UX D20) e usato per famiglia (copy UX D7): stesse regole; un array dentro b = elenco puntato */
  COPY_UX_FONTE['/servizi/consulenza-tecnica/'] = {
    0: { h: 'Consulenza su misura', b: ['Uno staff specializzato ascolta le tue esigenze e progetta la soluzione per la tua attività, dal sopralluogo iniziale al piano di fornitura, con particolare attenzione alla qualità ambientale.'] },
    1: { h: 'Famiglie di macchine', b: ['I nostri professionisti del cleaning consigliano a ogni cliente i prodotti e le macchine adatti alle sue esigenze:',
      ['lavapavimenti uomo a terra, uomo a bordo o combinate, che lavano, aspirano e asciugano in un solo passaggio;', 'spazzatrici uomo a terra, uomo a bordo o a spinta, a motore, a batteria, a benzina o diesel, per la pulizia quotidiana di superfici grandi, medie e piccole, interne ed esterne;', 'idropulitrici ad acqua fredda o calda, per lavare, sgrassare e rimuovere lo sporco da ogni superficie;', 'aspiratori industriali per polveri, detriti solidi e liquidi, inseriti nei processi produttivi di molte aziende manifatturiere;', 'robot lavapavimenti e robot spazzatrici, che lavano e rimuovono lo sporco in modo automatizzato;', 'lavastoviglie, lavabicchieri, lavapentole e lavatrici industriali per ristorazione, hotel e lavanderie.']] },
    2: { h: 'Analisi e scelta', b: ['Per consigliare il prodotto o la macchina adatta a ogni caso, Socaf segue quattro passaggi:',
      ['analizziamo in dettaglio le dimensioni dell\'area da lavare: a spazi limitati o grandi corrispondono modelli diversi di spazzatrici e idropulitrici;', 'valutiamo il tipo di sporco e le condizioni dell\'ambiente da pulire: residui di lavorazione, polvere o liquidi richiedono ciascuno una soluzione specifica;', 'stimiamo la quantità di sporco da rimuovere e il tempo di utilizzo: la mole di lavoro, il tempo di aspirazione e lavaggio, la rapidità che serve. Potenza e caratteristiche cambiano da un modello all\'altro, nelle idropulitrici come nei robot spazzatrici;', 'identifichiamo la macchina più adatta e il processo più efficiente, poi definiamo le modalità di lavoro più consone all\'ambiente.'],
      'La consulenza comprende anche detergenti, attrezzature e accessori. Per ogni cliente Socaf prepara un piano di lavoro con i prodotti da usare in ogni ambiente, i dosaggi, la frequenza di utilizzo e i DPI richiesti.'] },
    3: { h: 'Test in loco', b: ['Socaf ipotizza la soluzione di pulizia con un\'intervista telefonica e ne conferma la scelta dopo un sopralluogo preventivo e una prova della soluzione nell\'ambiente del cliente.',
      'Il test verifica che le idropulitrici o le spazzatrici scelte soddisfino l\'esigenza del cliente e che i robot lavapavimenti o spazzatrici si adattino all\'ambiente di lavoro. Verifica anche che il personale incaricato esegua correttamente la sequenza di lavoro.',
      'Provare macchine e prodotti direttamente in azienda accorcia i tempi di preventivo. Il test in loco è offerto alle aziende di ogni dimensione. Lavapavimenti, spazzatrici e aspiratori si provano gratis, senza obbligo d\'acquisto, con il trasferimento della macchina a carico di Socaf.'] }
  };
  COPY_UX_FONTE['/servizi/pronto-intervento/'] = {
    0: { h: 'Intervento tempestivo', b: ['Un guasto interrompe il lavoro: per questo la squadra dei nostri tecnici specializzati interviene entro 48 ore dalla chiamata. Il pronto intervento si richiede in ogni momento, per qualsiasi modello, e ogni problema lo gestiamo direttamente noi, senza passaggi, rimandi o intermediari.'] },
    1: { h: 'Assistenza sul posto', b: ['La pronta assistenza Socaf parte dalla chiamata del cliente e arriva all\'intervento sul posto. La centrale operativa è in costante contatto con le officine mobili, che contano su un magazzino sempre fornito di ricambi originali, gestito da tecnici esperti: così l\'intervento presso il cliente è veloce.',
      'I nostri tecnici installano anche gli impianti industriali per lavanderie e cucine e fanno assistenza a lavatrici e lavastoviglie presso il cliente.',
      'Il servizio copre tutta la gamma Socaf: lavapavimenti, spazzatrici, idropulitrici e aspiratori e, per l\'Ho.Re.Ca., lavastoviglie, lavabicchieri, lavapentole e lavatrici industriali.'] },
    2: { h: 'Manutenzione programmata', b: ['La manutenzione periodica tiene efficienti le macchine e previene i guasti: vale per lavapavimenti, idropulitrici e robot come per lavastoviglie e lavatrici industriali. Spesso questi interventi vengono rinviati, fatti di fretta o dimenticati.',
      'Con la manutenzione programmata fissi gli interventi con una cadenza periodica nell\'arco dell\'anno. Il servizio si svolge in quattro passaggi:',
      ['concordiamo con te il numero di interventi annui sulla macchina, valutando modalità e frequenza di utilizzo;', 'nel giorno programmato un nostro tecnico specializzato interviene direttamente nella tua azienda e verifica tutte le funzioni della macchina;', 'durante l\'intervento il tecnico istruisce il tuo operatore sul corretto uso della macchina e sulla manutenzione ordinaria da effettuare;', 'a ogni intervento il tecnico prepara un rendiconto scritto e dettagliato dei controlli eseguiti e te lo consegna quando i lavori di manutenzione sono conclusi.'],
      'Chi aderisce alla manutenzione programmata ha anche un canale preferenziale per le urgenze.'] }
  };
  COPY_UX_FONTE['/servizi/soluzioni-finanziarie/'] = {
    0: { h: 'Tutta la gamma', b: ['Le soluzioni finanziarie Socaf valgono per tutta la gamma di macchine e prodotti: lavapavimenti, spazzatrici, idropulitrici, aspiratori e robot, lavastoviglie e lavatrici, detergenti e attrezzature.'] },
    1: { h: 'Formule di pagamento', b: ['Dopo una valutazione puntuale, Socaf definisce con ogni cliente il pagamento adatto alle sue esigenze e ai suoi tempi.',
      'Tra le formule ci sono il finanziamento a lungo termine, il leasing e il finanziamento a canone fisso.',
      ['Socaf concede pagamenti a lungo termine, con tempi concordati con il cliente, o extra sconti per i pagamenti in pronta cassa alla consegna della merce in azienda.', 'Con la supervalutazione, la tua macchina usata è valutata al massimo valore di mercato e risparmi sull\'acquisto di quella nuova.', 'Se non sei pronto all\'acquisto, Socaf offre il noleggio operativo con un canone fisso, senza la gestione del parco mezzi, e fa da intermediario con istituti di credito specializzati.', 'Socaf noleggia anche tutte le sue macchine: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi.']] }
  };
  COPY_UX_FONTE['/usato/lavapavimenti-usate/'] = {
    0: { h: 'Prestazioni', b: ['Con controllo e manutenzione, le lavapavimenti usate Socaf mantengono le prestazioni nel tempo e lavano con la stessa efficacia di una macchina al primo utilizzo.', 'Sono la scelta adatta a chi vuole alte prestazioni senza superare il budget.', ''] },
    1: { h: 'Come sceglierla', b: ['Per scegliere la lavapavimenti usata adatta, valuta queste caratteristiche.', '',
      ['Dimensioni e serbatoi: adatti alle aree da pulire e al volume di lavoro, per non fermarsi spesso a riempire e svuotare.', 'Larghezza di lavoro: determina l\'area pulita in un solo passaggio.', 'Alimentazione: a batteria, a cavo o a gasolio, in base all\'ambiente di lavoro e all\'energia disponibile.', 'Aspirazione: lascia il pavimento asciutto e riduce il rischio di scivolamenti.', '', '', '']] },
    2: { h: 'Vantaggi dell\'usato', b: ['Richiede un investimento iniziale contenuto, senza compromettere la qualità della pulizia. Ha già lavorato: capacità e rendimento sono noti. Riduce il consumo di nuove risorse.', '[DA DEFINIRE CON SOCAF: i vantaggi concreti dell\'acquisto di una macchina usata, che la fonte cita senza elencarli]'] }
  };
  /* titolo, testo d'apertura e SEO delle pagine D20 (copy UX) */
  var COPY_UX_PAG = {
    '/servizi/consulenza-tecnica/': { h1: 'Consulenza tecnica sulle macchine per la pulizia', lede: 'La consulenza tecnica Socaf si svolge direttamente nella tua sede: i nostri professionisti fanno sopralluoghi nei tuoi ambienti di lavoro e verificano l\'efficacia di macchine e prodotti sul tuo sporco.',
      title: 'Consulenza tecnica macchine pulizia | Socaf', meta: 'Consulenza tecnica macchine pulizia: sopralluoghi negli ambienti di lavoro e soluzioni personalizzate per la pulizia industriale. Richiedi una consulenza.' },
    '/servizi/pronto-intervento/': { h1: 'Pronto intervento macchine per la pulizia', lede: 'Il pronto intervento Socaf copre guasti e malfunzionamenti di tutte le macchine della gamma, dalle lavapavimenti alle lavastoviglie: i nostri tecnici intervengono entro 48 ore dalla chiamata, con officine mobili e ricambi originali.',
      title: 'Pronto intervento macchine pulizia | Socaf', meta: 'Pronto intervento macchine pulizia: tecnici specializzati, officine mobili e ricambi originali. Richiedi un intervento o chiama il numero verde 800 480110.' },
    '/servizi/soluzioni-finanziarie/': { h1: 'Soluzioni di finanziamento per le macchine per la pulizia', lede: 'Socaf propone formule su misura per l\'acquisto: finanziamento a lungo termine, leasing, canone fisso o extra sconti per il pagamento alla consegna.',
      title: 'Finanziamento macchine pulizia: soluzioni su misura | Socaf', meta: 'Finanziamento macchine pulizia: Socaf propone soluzioni di pagamento su misura per l\'acquisto di lavapavimenti e idropulitrici. Chiedi informazioni.' }
  };
  /* copy UX per pagina (15/11/2026): sostituzioni per indice sulle sezioni della pagina, senza toccare TESTI
     (le fonti come /socaf/ o /careers/ servono anche altrove). { indice: { h, b } }, un array dentro b = elenco puntato */
  var COPY_UX_SEZ = {};

  /* Azienda: copy UX consegnati a ottobre, inseriti il 15/11/2026 */
  COPY_UX_PAG["/azienda/chi-siamo/"] = {"title": "Socaf chi siamo: soluzioni per il cleaning professionale", "meta": "Socaf chi siamo: tre realtà del cleaning professionale diventate un’unica azienda, con cinque sedi tra Lombardia, Veneto e Friuli. Chiama 800 480110.", "lede": "Siamo una famiglia di specialisti della pulizia professionale e mettiamo al primo posto chi lavora in Socaf e chi si affida a noi."};
  COPY_UX_PAG["/azienda/innovazione-tecnologica/"] = {"title": "Socaf innovazione tecnologica: macchine per la pulizia", "meta": "Socaf innovazione tecnologica: ufficio studi interno, fornitori certificati e robot per la pulizia professionale. Richiedi maggiori informazioni.", "lede": "L’innovazione tecnologica di Socaf mette insieme prodotti di qualità e tecnologie avanzate: soluzioni su misura che semplificano il lavoro e velocizzano i processi di pulizia e igienizzazione professionale, costruite ascoltando le richieste di ogni cliente."};
  COPY_UX_PAG["/azienda/il-nostro-impegno/"] = {"title": "Socaf il nostro impegno: territorio, sport e ambiente", "meta": "Socaf il nostro impegno: iniziative sociali a Osio Sotto, sostegno allo sport, progetti con le scuole e attenzione all’ambiente.", "lede": "L'impegno di Socaf comprende la tutela del territorio, la promozione dello sport, il sostegno alle iniziative educative per i più giovani e la cura dell'ambiente."};
  COPY_UX_PAG["/azienda/lavora-con-noi/"] = {"title": "Socaf lavora con noi: formazione, welfare e crescita", "meta": "Socaf lavora con noi: decisioni condivise, formazione continua, smart working e welfare aziendale. Invia il tuo curriculum.", "claim": "La forza di Socaf: le persone", "lede": "Ogni persona porta in Socaf competenze, passioni e storie. Arricchiscono il lavoro quotidiano e fanno del modo di lavorare dell’azienda qualcosa di unico. Per questo Socaf segue ciascuna con un percorso di crescita continuo e attento: parte dall’onboarding, prosegue con l’affiancamento ai responsabili e si estende ai corsi specialistici."};
  COPY_UX_SEZ["/azienda/chi-siamo/"] = {"0": {"h": "Punti di forza", "b": ["Socaf offre macchine, prodotti e servizi per la qualità e la vivibilità degli ambienti di lavoro, con la combinazione adatta di prestazioni, funzionalità e ritorno dell'investimento per ogni cliente. I punti di forza:", ["Sopralluoghi e test di prevendita sul campo", "Ricerca tecnologica a garanzia di aggiornamento", "Consulenza su misura per le esigenze del cliente", "Soluzioni di pagamento personalizzate", "Formazione agli addetti alla macchina", "Esperienza nel cleaning professionale dal 1982", "Collaborazione con produttori internazionali selezionati", "Esperienza con clienti industriali e professionali", "Assistenza tecnica con pronto intervento entro 48 ore", "5 sedi tra Lombardia, Veneto e Friuli", "Flessibilità, reattività e tempestività nelle risposte", "Gamma di prodotti e servizi in costante aggiornamento"]]}, "1": {"h": "Produttori e servizi", "b": ["Socaf distribuisce le soluzioni per il cleaning di produttori internazionali selezionati: macchine per la pulizia, lavastoviglie e lavatrici professionali, detergenti, attrezzature e consumabili. Si occupa di vendita, noleggio, usato garantito, supervalutazione dell'usato e ricambi in pronta consegna."]}, "2": {"h": "Un'unica azienda", "b": ["Socaf, Bottoni e Tecno Clean sono un'unica azienda di riferimento nella distribuzione per la pulizia professionale, con oltre 130 collaboratori e una presenza in tutto il Nord Italia.", "Tre realtà complementari hanno messo in comune competenze, logistica e valori per affrontare mercati più esigenti e raggiungere obiettivi comuni di crescita, innovazione e sostenibilità. Oggi ogni cliente ha un referente unico, per una gamma che va dai consumabili alle macchine per la pulizia."]}, "3": {"b": ["Dal 1982 Socaf distribuisce in Italia soluzioni per il cleaning professionale, con servizi che vanno dalla vendita alla formazione fino all'assistenza tecnica. Prima della fusione operava dalle sedi di Bergamo, Brescia e Milano, con oltre 90 collaboratori."]}, "4": {"h": "Bottoni", "b": ["Bottoni, oggi sede Socaf di Verona, ha operato dal 1983 nelle pulizie industriali in ambito civile e sanitario. Era specializzata in detergenti, disinfettanti e consumabili, con la linea GREEN CLEAN, e aveva le certificazioni ISO 9001, ISO 14001 e ISO 45001."]}, "5": {"h": "Tecno Clean", "b": ["Tecno Clean, oggi sede Socaf di Pordenone, ha venduto e noleggiato dal 1992 prodotti e macchine per la pulizia professionale, nuovi e usati, in ambito industriale e sanitario. Per l'Ho.Re.Ca. faceva assistenza su lavastoviglie, lavabicchieri e lavatrici industriali."]}};
  COPY_UX_SEZ["/azienda/innovazione-tecnologica/"] = {"0": {"h": "Qualità e tecnologia", "b": ["Socaf ascolta le richieste di ogni cliente e propone soluzioni su misura per facilitare il lavoro e velocizzare la pulizia. Le macchine e i prodotti della gamma uniscono materiali di qualità, alti standard di prestazioni e tecnologie evolute."]}, "1": {"h": "Gamma sempre aggiornata", "b": ["Socaf segue le innovazioni della pulizia professionale e industriale e sceglie soluzioni tecnicamente avanzate e riconosciute a livello mondiale. La gamma comprende lavapavimenti, spazzatrici, idropulitrici, aspiratori, accessori e robot per la pulizia automatizzata.", "I robot lavapavimenti e spazzatrici puliscono in autonomia, anche quando il personale non è presente."]}, "2": {"h": "Nuove prospettive", "b": ["Dal 1982 Socaf fornisce macchine e prodotti che semplificano l'igienizzazione in ogni ambiente di lavoro. Per la sicurezza e il comfort delle persone ha ampliato la gamma con i raffrescatori evaporativi Aquarial e gli impianti di riscaldamento Caldofacile.", "Dal 2027 la gamma comprende anche lavastoviglie, lavabicchieri, macchine del ghiaccio, sistemi di trattamento acqua, lavatrici ed essiccatoi."]}, "3": {"h": "Studi e fornitori", "b": ["Grazie all'ufficio studi interno, le lavapavimenti, le spazzatrici, le idropulitrici e gli aspiratori della gamma rispondono alle esigenze tecniche degli ambienti industriali e commerciali: lavano, aspirano, igienizzano e asciugano, su ogni tipo di sporco.", "Socaf lavora con fornitori italiani ed esteri selezionati, che garantiscono:", ["Certificazione della qualità dei prodotti", "Costante miglioramento e aggiornamento delle proposte", "Capacità di sviluppare nel tempo prodotti competitivi e sicuri"]]}, "4": {"h": "Criteri di selezione", "b": ["Socaf valuta le proposte dei fornitori, tutti certificati, e del proprio ufficio studi per lavapavimenti, spazzatrici, idropulitrici, aspiratori, robot lavapavimenti e robot spazzatrici. Poi sceglie i prodotti più indicati per i clienti.", "Prima di entrare nella gamma Socaf, ogni attrezzatura per il cleaning professionale deve soddisfare sei criteri:", ["Un corretto posizionamento nella gamma", "Qualità complessiva riconosciuta", "Un impiego sicuro e affidabile", "La tecnologia più aggiornata", "Risposta alle esigenze del cliente", "Un prezzo competitivo sul mercato"]]}};
  COPY_UX_SEZ["/azienda/il-nostro-impegno/"] = {"0": {"b": ["Socaf valorizza il legame con Osio Sotto, il territorio che la accoglie da sempre, con iniziative sociali che coinvolgono collaboratori, figli e famiglie.", ["Pulizia dell'oratorio di Osio Sotto insieme a collaboratori e famiglie", "Costruzione di alcuni campi di padel e organizzazione di un torneo interno", "Sostegno alla Protezione Civile e ad alcune associazioni del territorio", "Iniziative di beneficenza tramite Confindustria BG"]]}, "1": {"b": ["Socaf ha stipulato convenzioni sportive a vantaggio dei collaboratori e delle loro famiglie e sostiene diverse realtà sportive del territorio.", "Tra le squadre professionistiche Socaf sostiene Vero Volley Milano, Volley Bergamo e Rugby Bergamo 1950; a livello locale, realtà di pallavolo, calcio, nuoto, nuoto artistico, sci, tamburello e padel.", "Socaf promuove anche lo sport giovanile e dilettantistico, convinta che lo sport faccia bene al territorio e aiuti a crescere persone e collettività.", ["Vero Volley Milano", "Volley Bergamo", "Rugby Bergamo 1950"]]}, "2": {"b": ["In Socaf l'impegno passa anche dall'educazione dei più giovani. Con diversi istituti del territorio Socaf ha partecipato a progetti formativi per la scuola media, gli istituti superiori e l'università. I progetti hanno rinsaldato il legame tra scuola e lavoro secondo un'idea di formazione continua, aperta a tutti gli attori del territorio."]}, "3": {"b": ["Con il PMI Day una classe della scuola secondaria di primo grado di Osio Sotto ha visitato Socaf e ha conosciuto da vicino il mondo del lavoro."]}, "4": {"b": ["Al Job festival il personale Socaf ha incontrato gli studenti degli istituti Pesenti e Majorana di Bergamo."]}, "5": {"b": ["Nei Percorsi per le Competenze Trasversali e l'Orientamento i futuri tecnici e manutentori lavorano insieme ai collaboratori dell'officina Socaf."]}, "6": {"b": ["Socaf accoglie tirocinanti di Scienze della comunicazione dell'Università di Bergamo."]}, "7": {"b": ["L'attenzione all'impatto ambientale orienta i processi interni di Socaf e la ricerca di nuove soluzioni. Socaf e i suoi marchi Aquarial e Caldofacile sono attenti a proporre prodotti alimentati da fonti di energia rinnovabile e che usano detergenti non dannosi per l'ambiente. La linea di detergenti GREEN CLEAN ha il marchio Ecolabel ed è realizzata con plastiche riciclate.", "Socaf si impegna ad aumentare la consapevolezza dei collaboratori e a ridurre i consumi energetici e l'uso della carta. Nella sede di Verona un impianto fotovoltaico copre oltre il 60% del fabbisogno energetico; la sede di Pordenone, con fotovoltaico e geotermia, usa energia pulita al 100%."]}};
  COPY_UX_SEZ["/azienda/lavora-con-noi/"] = {"0": {"h": "Crescita condivisa", "b": ["In Socaf la crescita è condivisa: l'azienda valorizza il merito, incoraggia uno spirito propositivo e prende le decisioni con un confronto costruttivo. Quando le persone crescono, cresce anche Socaf.", ["Creare opportunità condivise"]]}, "1": {"b": ["L'Academy è il percorso formativo dei team Socaf, con sessioni mirate, approfondimenti e momenti di confronto trasversali."]}, "2": {"b": ["La formazione comprende l'Academy Tech, con percorsi di inserimento a tappe che funzionano come una job rotation guidata. Agli Aperitivi Commerciali Socaf incontra fornitori e partner per ampliare visione e competenze."]}, "3": {"b": ["L'accoglienza inizia prima dell'ingresso, con un programma di benvenuto, le presentazioni e la visita alle sedi Socaf. Dopo due settimane un momento di confronto raccoglie le tue prime impressioni e le tue esigenze."]}, "4": {"b": ["Questionari e confronti dedicati individuano punti di forza e aree di miglioramento. Sono un momento di ascolto tra collaboratori e responsabili, per crescere insieme e affrontare i temi quotidiani."]}, "5": {"b": ["L'Idea Box è una scatola in cui chiunque propone nuove soluzioni a problemi quotidiani di qualunque tipo. A fine anno un sondaggio premia l'idea migliore e ogni proposta viene comunque valutata."]}, "6": {"b": ["Socaf favorisce un equilibrio sano tra lavoro e vita personale con modalità di lavoro flessibili, per migliorare benessere, autonomia e produttività."]}, "7": {"b": ["Gli spazi interni ed esterni sono moderni, luminosi e curati, con una mensa per i collaboratori. Ogni ambiente è pensato per lavorare bene e far sentire tutti a proprio agio."]}, "8": {"b": ["Il legame con Osio Sotto è parte dell'identità di Socaf. L'azienda sostiene iniziative sociali e sportive e coinvolge collaboratori e famiglie nella pulizia dell'oratorio, nella costruzione di campi da padel e nel supporto alla Protezione Civile e alle associazioni locali."]}, "9": {"b": ["Per valorizzare il lavoro dei collaboratori, Socaf prevede premi in welfare commisurati a obiettivi chiari, condivisi e misurati."]}, "10": {"b": ["Team building, eventi interni, iniziative sportive e momenti di socialità sono occasioni per creare relazioni, divertirsi e vivere l'azienda oltre il lavoro."]}, "11": {"b": ["In Socaf ogni decisione è condivisa e ognuno contribuisce al raggiungimento degli obiettivi comuni. Per entrare in squadra servono flessibilità e voglia di mettersi in gioco."]}, "12": {"b": ["La persona selezionata si occuperà di riparazioni, revisioni, manutenzioni, revamping e assistenza tecnica sulle macchine per la pulizia industriale.", "Mansioni principali: eseguire manutenzioni e riparazioni; in base a procedure o istruzioni operative, cercare i guasti, redigere preventivi di riparazione ed eseguire le manutenzioni ordinarie; gestire gli interventi con un approccio orientato al cliente.", "Requisiti: almeno 3 anni di esperienza come manutentore o tecnico riparatore; buona conoscenza di meccanica ed elettronica; capacità di diagnostica e problem solving; buon uso delle attrezzature meccaniche; spirito di squadra. Titolo preferenziale: esperienza nel cleaning industriale o in settori affini.", "Cosa offriamo: un ambiente di lavoro dinamico con opportunità di crescita; inquadramento e RAL valutati in base all'esperienza; formazione e affiancamento nel periodo iniziale.", "Altre informazioni: full time, dal lunedì al venerdì; sede di lavoro a Osio Sotto (BG) e presso le aziende clienti. Per candidarti compila il modulo e carica il tuo curriculum vitae.", "Il presente annuncio è rivolto ad entrambi i sessi, ai sensi delle leggi 903/77 e 125/91, e a persone di tutte le età e tutte le nazionalità, ai sensi dei decreti legislativi 215/03 e 216/03."]}, "13": {"b": ["La persona selezionata si occuperà dello sviluppo commerciale: cercherà nuove opportunità di business e nuovi clienti, seguirà i clienti già acquisiti e svilupperà offerte mirate.", "Mansioni principali: gestire i clienti dell'area assegnata; sviluppare il fatturato con la vendita di altri prodotti e servizi; cercare nuovi clienti nella stessa area; aggiornare il CRM; preparare le offerte secondo le regole aziendali; rispettare i budget assegnati.", "Requisiti: forte motivazione e determinazione; spirito di squadra; voglia di imparare e migliorare; predisposizione al contatto con il cliente; patente B. Titolo preferenziale: esperienza commerciale nel cleaning professionale.", "Cosa offriamo: un ambiente di lavoro dinamico con opportunità di crescita; inquadramento come agente di commercio Enasarco o come dipendente con fisso, in entrambi i casi con provvigioni e premi; formazione e affiancamento iniziale; furgone e cellulare aziendali.", "Altre informazioni: full time, dal lunedì al venerdì. Per candidarti compila il modulo e carica il tuo curriculum vitae.", "Il presente annuncio è rivolto ad entrambi i sessi, ai sensi delle leggi 903/77 e 125/91, e a persone di tutte le età e tutte le nazionalità, ai sensi dei decreti legislativi 215/03 e 216/03."]}, "14": {"b": ["La Socaf Academy Tech trasforma la passione per la meccanica in un'opportunità professionale concreta.", "La Socaf Academy Tech è un percorso di formazione gratuito per diventare tecnico riparatore: chi partecipa ha la possibilità di essere assunto in Socaf.", "Durante l'Academy approfondirai la manutenzione e la riparazione di macchine professionali per la pulizia, le competenze meccaniche ed elettroniche, la ricerca e la diagnosi dei guasti e l'uso degli strumenti da officina.", "Cerchiamo persone con diploma tecnico o professionale (meccanico, elettronico, elettrico o affine), passione per la meccanica, buona manualità e attitudine al problem solving e al lavoro in team. La patente B è preferibile.", "Info: durata di due settimane, con lezioni in presenza dal lunedì al venerdì, mattina e pomeriggio. [DA SOCAF: date della prossima edizione]", "Chi completa l'Academy con esito positivo viene valutato per l'inserimento in azienda.", "Compila il modulo e invia la tua candidatura: ti ricontatteremo per approfondire il tuo profilo.", "I dati inseriti nel presente modulo saranno trasmessi a Lavoropiù S.p.A., incaricata della gestione del processo di selezione, e saranno trattati esclusivamente per finalità di ricerca, valutazione e selezione dei candidati, nel rispetto della normativa vigente in materia di protezione dei dati personali.", "Il presente annuncio è rivolto ad entrambi i sessi, ai sensi delle leggi 903/77 e 125/91, e a persone di tutte le età e tutte le nazionalità, ai sensi dei decreti legislativi 215/03 e 216/03."]}};
  COPY_UX_PAG["/prodotti-per-la-pulizia/bclean/"] = {"title": "BClean: detergenti professionali e prodotti in carta | Socaf", "meta": "BClean è il marchio di detergenti professionali e prodotti in carta di Socaf: bagni, superfici, pavimenti, Ho.Re.Ca., lavanderia e linea Ecolabel."};
  /* usato per famiglia (copy UX D7) senza testi utili su socaf.it: testo introduttivo e tre linguette, inseriti il 15/11/2026 */
  var COPY_USATO_TESTI = {"spazzatrici-usate": {"sub": "Le spazzatrici usate Socaf spazzano pavimenti interni ed esterni in tutti gli ambienti produttivi. Trattengono polvere e residui fino a 40 volte più velocemente. Sono uomo a terra, uomo a bordo o stradali, ricondizionate prima di entrare nell'usato e garantite da 3 a 12 mesi. Con Socaf non scegli mai da solo: un consulente valuta con te la spazzatrice o la motoscopa usata giusta per la tua attività e per le tue esigenze.", "s": [{"h": "Quando conviene", "b": ["La spazzatrice usata conviene quando lo spazio da pulire è ampio, nel parco macchine manca il modello giusto e vuoi contenere l'investimento iniziale.", "[DA DEFINIRE CON SOCAF: in quali situazioni l'acquisto di una spazzatrice usata conviene rispetto a una nuova]"]}, {"h": "Come sceglierla", "b": ["Tipologia: uomo a terra per la pulizia giornaliera di superfici medio-piccole, uomo a bordo per aree interne ed esterne, stradali per strade e spazi pubblici.", ["Pavimento e area: la spazzatrice deve essere adatta al tipo di pavimento (cemento, piastrelle, asfalto o altro). Le dimensioni dell'area da pulire influenzano la larghezza di lavoro.", "Raccolta: su aree molto grandi o molto sporche, una capacità di raccolta maggiore riduce la frequenza di svuotamento.", "Alimentazione: nei modelli a batteria l'autonomia deve coprire l'intera area senza ricariche frequenti. Esistono anche modelli elettrici, a benzina o diesel.", "Spazzole e filtri: le spazzole devono essere adatte al tipo di pavimento; i filtri trattengono le particelle di polvere.", "Guida: la spazzatrice deve essere facile da guidare, con regolazioni di altezza, sterzata agevole e comandi intuitivi.", ""], "[DA DEFINIRE CON SOCAF: controlli specifici sull'usato, per esempio ore di lavoro e stato di spazzole, filtri e batterie]"]}, {"h": "Usato o noleggio", "b": ["Socaf propone le spazzatrici nuove, a noleggio e nella formula dell'usato garantito.", "[DA DEFINIRE CON SOCAF: criteri per scegliere tra usato, noleggio e nuovo, per esempio durata dell'impiego, frequenza d'uso e servizi inclusi]"]}]}, "aspiratori-usati": {"sub": "Gli aspiratori usati Socaf rimuovono polveri, liquidi e solidi. Nella formula dell'usato garantito ogni macchina è controllata e ricondizionata, con garanzia da 3 a 12 mesi.", "s": [{"h": "Tipologie", "b": ["L'usato Socaf comprende aspiratori professionali, industriali, TECNOIL e ATEX, oltre ai battitappeti.", "Gli aspiratori professionali sono compatti, silenziosi e mobili. Gli industriali aspirano polveri, solidi e liquidi. I TECNOIL, a uso continuo, aspirano oli, refrigeranti, emulsioni e trucioli e rimettono i liquidi filtrati nella macchina utensile.", "[DA DEFINIRE CON SOCAF: tipologie disponibili usate e impieghi in cui conviene l'usato]"]}, {"h": "Come sceglierlo", "b": ["Prima dell'acquisto valuta queste caratteristiche.", ["Uso continuo: per quante ore la macchina lavora senza interruzioni.", "Alimentazione: quale tipo serve nel tuo ambiente di lavoro.", "Sporco da aspirare: polveri, solidi o liquidi orientano la scelta della tipologia.", "Portata d'aria, potenza del motore e depressione: dalla loro giusta combinazione dipende la resa della macchina.", "Materiale: il polipropilene resiste agli agenti chimici, l'acciaio inox a graffi e urti.", "Fusto: quello fisso è più adatto ai liquidi, quello basculante è più comodo per scaricare polveri e solidi."], "[DA DEFINIRE CON SOCAF: controlli specifici sull'usato, per esempio ore di lavoro e stato di filtri e motore]"]}, {"h": "Usato o nuovo", "b": ["Socaf propone gli aspiratori nuovi, a noleggio e nella formula dell'usato garantito.", "[DA DEFINIRE CON SOCAF: criteri per scegliere tra un aspiratore usato e uno nuovo, per esempio frequenza d'uso e durata dell'impiego]"]}]}, "altri-macchinari-usati": {"sub": "Generatori di vapore, lavatappezzeria, monospazzole e lavapannelli usati Socaf sono ricondizionati e garantiti da 3 a 12 mesi.", "s": [{"h": "Le tipologie dell'usato", "b": ["Oltre a lavapavimenti, spazzatrici, idropulitrici e aspiratori, l'usato Socaf comprende generatori di vapore, lavatappezzeria e macchine per la pulizia di pannelli solari e vetrate.", "[DA DEFINIRE CON SOCAF: monospazzole e vasche lavapezzi disponibili come usato; altre tipologie disponibili e impieghi in cui conviene l'usato]"]}, {"h": "Cosa verificare in un macchinario usato", "b": ["[DA DEFINIRE CON SOCAF: controlli da fare prima di acquistare un macchinario usato, tipologia per tipologia]"]}, {"h": "Usato o nuovo", "b": ["Socaf propone questi macchinari nuovi, a noleggio e come usato garantito.", "[DA DEFINIRE CON SOCAF: criteri per scegliere tra un macchinario usato e uno nuovo]"]}]}, "idropulitrici-usate": {"sub": "Ogni idropulitrice usata Socaf, ad acqua calda o fredda, è controllata e ricondizionata prima della vendita e garantita da 3 a 12 mesi. Con Socaf non scegli mai da solo: un consulente valuta con te l'idropulitrice usata giusta per la tua attività e per le tue esigenze.", "s": [{"h": "L'usato garantito Socaf", "b": ["Socaf ha creato la formula dell'usato garantito per chi cerca idropulitrici con un investimento iniziale contenuto, senza rinunciare alla qualità.", "Le idropulitrici usate Socaf sono ad acqua fredda, ad acqua calda, speciali e impianti fissi. L'idropulitrice a freddo usa l'acqua alla temperatura ambiente e ha un regolatore di pressione; quella ad acqua calda spruzza ad alta pressione acqua riscaldata, che scioglie sporco, grasso e incrostazioni ostinate."]}, {"h": "Caratteristiche da valutare", "b": ["Quando cerchi un'idropulitrice usata, presta attenzione ad alcune caratteristiche chiave, per scegliere una macchina adatta alle tue esigenze di pulizia.", ["Pressione e potenza: la loro combinazione deve essere adatta allo sporco e alle incrostazioni della superficie da pulire.", "Portata d'acqua: una portata maggiore accelera la pulizia; serve un equilibrio tra pressione e portata.", "Regolazioni: pressione e portata regolabili adattano la macchina a superfici ed esigenze diverse.", "Getti e accessori: getti intercambiabili (piatto, concentrato, a ventaglio), spazzole, ugelli rotanti e prolunghe telescopiche ampliano le capacità della macchina.", "Dimensioni: se ti sposti spesso o lavori in spazi stretti, scegli un modello compatto e maneggevole.", "", "", "Garanzia: ogni idropulitrice usata Socaf è garantita da 3 a 12 mesi."]]}, {"h": "Tipo di alimentazione", "b": ["Le idropulitrici sono a scoppio, elettriche o a batteria: scegli considerando portabilità, ambiente di utilizzo e fonte di energia disponibile.", "Le idropulitrici elettriche sono adatte alla pulizia quotidiana e non emettono gas di scarico né consumano carburante.", "Le idropulitrici a scoppio non sono legate alla rete elettrica e si trasportano dove serve intervenire. Puliscono grandi superfici, come cortili e aree industriali, e trattano veicoli e attrezzature, anche all'aperto.", "Quelle a batteria lavorano senza cavo, dove manca una presa: all'aperto o in luoghi remoti."]}]}};
  Object.keys(COPY_USATO_TESTI).forEach(function (k) {
    var u = '/usato/' + k + '/', c = COPY_USATO_TESTI[k];
    TESTI[u] = { t: (TESTI[u] || {}).t, claim: null, sub: c.sub, s: c.s };
  });
  Object.keys(COPY_UX_FONTE).forEach(function (k) {
    var T = TESTI[k]; if (!T || !T.s) return;
    Object.keys(COPY_UX_FONTE[k]).forEach(function (i) {
      var c = COPY_UX_FONTE[k][i], s = T.s[+i]; if (!s) return;
      if (c.h) s.h = c.h;
      if (c.b) s.b = c.b;
    });
  });
  var FONTE = null;           /* indirizzo socaf.it da cui vengono i testi della pagina */

  function testoHtml(b) {
    return (b || []).map(function (x) {
      return Array.isArray(x) ? '<ul>' + x.map(function (li) { return '<li>' + esc(li) + '</li>'; }).join('') + '</ul>'
                              : '<p>' + segnaposto(esc(x)) + '</p>';
    }).join('');
  }
  /* « [DA DEFINIRE CON SOCAF: …] » e simili nei testi: segnaposto evidenziato (15/11/2026) */
  function segnaposto(html) { return html.replace(/\[DA [^\]]*\]/g, function (m) { return '<span class="todo">' + m + '</span>'; }); }
  function serveInfo(cosa) {
    return '<div class="need-info"><b>Servono informazioni</b><span>' + esc(cosa) + '</span></div>';
  }
  function sezioniDa(fonti) {
    var out = [];
    [].concat(fonti || []).forEach(function (f) {
      var k = typeof f === 'string' ? f : f.fonte, t = TESTI[k];
      if (!t) return;
      if (typeof f !== 'string' && f.h) out.push({ h: t.claim || f.h, b: [t.sub].filter(Boolean) });
      out = out.concat(t.s || []);
    });
    return out;
  }

  /* « Perché noleggiare » e simili: le ragioni numerate di socaf.it
     (« 1. Flessibilità », « 2. Costi iniziali ridotti »…) diventano le schede
     numerate del blocco, non un muro di testo. Le sezioni usate qui vengono
     tolte dall'elenco, così non si ripetono più sotto. */
  function renderRagioni(secs) {
    var box = document.querySelector('[data-why]');
    if (!box) return;
    var ragioni = [];
    for (var i = secs.length - 1; i >= 0; i--) {
      if (/^\s*\d+[.)]\s+/.test(secs[i].h || '')) ragioni.unshift(secs.splice(i, 1)[0]);
    }
    if (!ragioni.length) { box.outerHTML = serveInfo('Le ragioni per noleggiare: su socaf.it non c\'è un elenco.'); return; }
    /* Stessa forma degli altri testi lunghi: indice a sinistra, una ragione
       alla volta a destra. Qui l'indice è numerato. */
    var id = 'tt' + (nTabs++), nav = '', panes = '';
    ragioni.forEach(function (s, i) {
      var titolo = s.h.replace(/^\s*\d+[.)]\s*/, '');
      var n = (i < 9 ? '0' : '') + (i + 1);
      nav += '<button type="button" role="tab" id="' + id + 'b' + i + '" aria-controls="' + id + 'p' + i + '"' +
        ' aria-selected="' + (i ? 'false' : 'true') + '"><span class="t-num">' + n + '</span>' + esc(titolo) + '</button>';
      panes += '<div class="t-pane" role="tabpanel" id="' + id + 'p' + i + '" aria-labelledby="' + id + 'b' + i + '"' +
        (i ? ' hidden' : '') + '><span class="t-pane-num">' + n + '</span><h3>' + esc(titolo) + '</h3>' +
        '<div class="testo">' + testoHtml(s.b) + '</div></div>';
    });
    box.outerHTML = '<div class="t-tabs t-tabs--num">' +
      T_VISTA + '<div class="t-nav" role="tablist" aria-label="Perché noleggiare">' + nav + '</div>' + T_BACK +
      '<div class="t-panes">' + panes + '</div>' +
      '<div class="t-pager"><button type="button" class="t-prev">‹ Precedente</button><span class="t-conta" aria-live="polite"></span><button type="button" class="t-next">Successivo ›</button></div></div>';
  }

  function riempiTesti() {
    var secs = sezioniDa(FONTE);
    renderRagioni(secs);
    document.querySelectorAll('.skel').forEach(function (el) {
      var faq = el.closest('.faq-body');
      if (faq) {
        var td = faq.querySelector('.todo'); if (td) td.remove();
        el.outerHTML = serveInfo('Risposta non presente su socaf.it: da scrivere con Socaf.');
        return;
      }
      var ul = el.closest('.strengths');
      if (ul) { if (!ul.dataset.fatto) { ul.dataset.fatto = '1'; ul.outerHTML = serveInfo('Punti di forza della macchina: da fornire (scheda tecnica del produttore).'); } return; }
      var h = el.previousElementSibling;
      if (h && !/^H[2-4]$/.test(h.tagName)) h = null;
      var s = secs.shift();
      if (s) {
        if (s.h) { if (h) h.textContent = s.h; else el.insertAdjacentHTML('beforebegin', '<h3>' + esc(s.h) + '</h3>'); }
        el.outerHTML = '<div class="testo">' + testoHtml(s.b) + '</div>';
      } else {
        el.outerHTML = serveInfo(h ? 'Su socaf.it non c\'è un testo per « ' + h.textContent.trim() + ' ».'
                                   : 'Su socaf.it non c\'è un testo per questo blocco.');
      }
    });
  }


  /* ======================================================================
     5c · TESTI DELLE SINGOLE PAGINE
     Per ogni pagina (codice del modello + pagina): domande frequenti, riquadri
     « Servono informazioni », titoli delle linguette e testi negli elementi
     riempiti dal codice (agganci data-*: [n, [[nodo di testo, testo]], giallo]).
     null = elemento tolto. I testi DA SOCAF restano gialli.
     ====================================================================== */
  var TESTI_PAGINA = {
    "D1 /altri-macchinari/generatori-di-vapore/generatore-di-vapore-eco-air-plus/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri generatori di vapore"]]]]}},
    "D1 /altri-macchinari/generatori-di-vapore/generatore-di-vapore-gv-8t-plus/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri generatori di vapore"]]]]}},
    "D1 /altri-macchinari/generatori-di-vapore/generatore-di-vapore-kolumbo/": {"agganci":{"data-m-crumb-fam":[[0,[[0,""]]]],"data-m-crumb-sub":[[0,[[0,""]]]],"data-m-correlate-title":[[0,[[0,""]]]]}},
    "D1 /altri-macchinari/generatori-di-vapore/generatore-di-vapore-professionale-metis/": {"agganci":{"data-m-crumb-fam":[[0,[[0,""]]]],"data-m-crumb-sub":[[0,[[0,""]]]],"data-m-correlate-title":[[0,[[0,""]]]]}},
    "D1 /altri-macchinari/generatori-di-vapore/generatore-di-vapore-vapor-3000-plus/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri generatori di vapore"]]]]}},
    "D1 /altri-macchinari/generatori-di-vapore/generatore-di-vapore-vapor-9000/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri generatori di vapore"]]]]}},
    "D1 /altri-macchinari/generatori-di-vapore/generatori-di-vapore-serie-gv-vesuvio/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri generatori di vapore"]]]]}},
    "D1 /altri-macchinari/lavatappezzeria/aspirolava-socaf-car/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri modelli di lavatappezzeria"]]]]}},
    "D1 /altri-macchinari/lavatappezzeria/lavatessuti-aspirolava-grace/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri modelli di lavatappezzeria"]]]]}},
    "D1 /altri-macchinari/lavatappezzeria/lavatessuti-aspirolava-lava/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri modelli di lavatappezzeria"]]]]}},
    "D1 /altri-macchinari/lavatappezzeria/sabrina/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri modelli di lavatappezzeria"]]]]}},
    "D1 /altri-macchinari/lavatappezzeria/sw-15/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri modelli di lavatappezzeria"]]]]}},
    "D1 /altri-macchinari/monospazzole/monospazzola-monofase-hg-17-kr-grinder/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre monospazzole"]]]]}},
    "D1 /altri-macchinari/monospazzole/monospazzola-sb-143-l/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre monospazzole"]]]]}},
    "D1 /altri-macchinari/pulizia-pannelli-solari/lava-pannelli-serie-solar/": {"agganci":{"data-m-crumb-sub":[[0,[[0,"Pulizia dei pannelli solari"]]]]}},
    "D1 /altri-macchinari/purificatori-aria/aeramax-pro-am2/": {"agganci":{"data-m-crumb-fam":[[0,[[0,""]]]],"data-m-correlate-title":[[0,[[0,""]]]]}},
    "D1 /altri-macchinari/purificatori-aria/generatore-di-ozono-storm-pro-20/": {"agganci":{"data-m-crumb-fam":[[0,[[0,""]]]],"data-m-correlate-title":[[0,[[0,""]]]]}},
    "D1 /altri-macchinari/vasche-lavapezzi/hp-compact/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre vasche lavapezzi"]]]]}},
    "D1 /altri-macchinari/vasche-lavapezzi/top-cleaner-140-bio-power/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre vasche lavapezzi"]]]]}},
    "D1 /altri-macchinari/vasche-lavapezzi/top-tinwash/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre vasche lavapezzi"]]]]}},
    "D1 /altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-manuale-eco-110-high-pressure/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre vasche lavapezzi"]]]]}},
    "D1 /altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-manuale-eco-high-pressure/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre vasche lavapezzi"]]]]}},
    "D1 /altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-top-cleaner-1200-top-cleaner-1200-power/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre vasche lavapezzi"]]]]}},
    "D1 /altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-top-cleaner-90-power/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre vasche lavapezzi"]]]]}},
    "D1 /altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-washer-1150-e-power/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre vasche lavapezzi"]]]]}},
    "D1 /altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-washer-60/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre vasche lavapezzi"]]]]}},
    "D1 /altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-washer-750-e/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre vasche lavapezzi"]]]]}},
    "D1 /aspiratori/elettroventilatori/aspiratore-zefiro-ev-420/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri elettroventilatori"]]]]}},
    "D1 /aspiratori/elettroventilatori/aspiratore-zefiro-ev-ap-560/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri elettroventilatori"]]]]}},
    "D1 /idropulitrici/idropulitrici-ad-acqua-calda/idropulitrice-pw-e100-12kw-24-kw/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /idropulitrici/idropulitrici-ad-acqua-calda/idropulitrice-tl-150-ts-plus/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /idropulitrici/idropulitrici-ad-acqua-calda/idropulitrici-spl-180-tsi-spl-200-tsi-spl-201-tsi/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /idropulitrici/idropulitrici-ad-acqua-fredda/idropulitrice-af-inox-200-15-200-21-250-15/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /idropulitrici/idropulitrici-alte-prestazioni/idropulitrice-af-ind-200-30-ind-250-21-ind-350-18/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre idropulitrici alte prestazioni"]]]]}},
    "D1 /idropulitrici/idropulitrici-alte-prestazioni/idropulitrice-autonoma-a-benzina-blitz-cwp/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altre idropulitrici alte prestazioni"]]]]}},
    "D1 /idropulitrici/idropulitrici-autonome/idropulitrice-ad-acqua-fredda-hc-pro-10-d/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /idropulitrici/idropulitrici-autonome/idropulitrice-hc-pro-13-l-h/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /idropulitrici/idropulitrici-impianti-fissi/idropulitrici-serie-hot-modus-2015-tst-2021-tst/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /lavapavimenti/i-mop/lavapavimenti-i-mop-36/": {"agganci":{"data-m-crumb-sub":[[0,[[0,"Verticali"]]]],"data-m-correlate-title":[[0,[[0,"Altre lavapavimenti verticali"]]]]}},
    "D1 /lavapavimenti/i-mop/lavapavimenti-i-mop-xl/": {"agganci":{"data-m-crumb-sub":[[0,[[0,"Verticali"]]]],"data-m-correlate-title":[[0,[[0,"Altre lavapavimenti verticali"]]]]}},
    "D1 /lavapavimenti/i-mop/lavapavimenti-i-mop-xxl/": {"agganci":{"data-m-crumb-sub":[[0,[[0,"Verticali"]]]],"data-m-tags":[[0,[[1,""]]]],"data-m-correlate-title":[[0,[[0,"Altre lavapavimenti verticali"]]]]}},
    "D1 /lavapavimenti/i-mop/socaf-i-mop/": {"agganci":{"data-m-crumb-sub":[[0,[[0,"Verticali"]]]],"data-m-tags":[[0,[[1,""]]]],"data-m-correlate-title":[[0,[[0,"Altre lavapavimenti verticali"]]]]}},
    "D1 /lavapavimenti/lavapavimenti-combinate/lavapavimenti-socaf-la-700-110-r/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /lavapavimenti/lavapavimenti-piccole/lavapavimenti-socaf-mini/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /lavapavimenti/lavapavimenti-piccole/lavapavimenti-socaf-viva/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /lavapavimenti/lavapavimenti-uomo-bordo/lavapavimenti-mg-pro-e-mg-pro-cylindrical/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /lavapavimenti/lavapavimenti-uomo-bordo/lavapavimenti-socaf-1020-110-b/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /lavapavimenti/lavapavimenti-uomo-bordo/lavapavimenti-uomo-a-bordo-mmg-base-e-mmg-cylindrical/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /lavapavimenti/lavapavimenti-uomo-terra/lavapavimenti-industriale-uomo-a-terra-la-430-30-la-500-30/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /lavapavimenti/lavapavimenti-uomo-terra/lavapavimenti-socaf-la-511-40-bt/": {"agganci":{"data-m-tags":[[0,[[0,"Disponibile a noleggio"]]]]}},
    "D1 /lavastoviglie/lavabicchieri/aristarco-as40-30-epi-prs-sd/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri modelli di lavabicchieri"]]]]}},
    "D1 /lavastoviglie/lavabicchieri/meiko-m-iclean-us/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri modelli di lavabicchieri"]]]]}},
    "D1 /lavastoviglie/lavapiatti/aristarco-as50-35-epi-prs-sd-s-tf/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri modelli di lavapiatti"]]]]}},
    "D1 /lavastoviglie/lavapiatti/meiko-m-iclean-hxl/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri modelli di lavapiatti"]]]]}},
    "D1 /lavastoviglie/lavapiatti/meiko-m-iclean-um/": {"agganci":{"data-m-correlate-title":[[0,[[0,"Altri modelli di lavapiatti"]]]]}},
    "D1 /prodotti-per-la-pulizia/bclean/bagni/gel-bagno/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/biocidi/biocide-descaler-wc/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/biocidi/biocide-lct/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/biocidi/bionatural-universal/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/detergenti-vari/clor-press/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/detergenti-vari/desan/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/ecolabel/green-clean-pavimenti-agrumi/": {"agganci":{"data-m-crumb-fam":[[0,[[0,"Bclean"]]]]}},
    "D1 /prodotti-per-la-pulizia/bclean/linea-horeca/new-tec-extra/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/linea-horeca/new-tec-strong/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/linea-lavanderia/b-clean-cloractive/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/linea-lavanderia/b-clean-fibra/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/linea-lavanderia/b-clean-textil/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/linea-lavanderia/bclean-vortex/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/pavimenti/pavitec-3423-armonia/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/pavimenti/pavitec-sky85/": {"approfondimenti":null},
    "D1 /prodotti-per-la-pulizia/bclean/superfici/master-vetri-vet-potenziato/": {"approfondimenti":null},
    "D1 /spazzatrici/spazzatrici-stradali/spazzatrice-stradale-electra-2-0/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /spazzatrici/spazzatrici-stradali/spazzatrice-stradale-elettrica-electra-1-0/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /spazzatrici/spazzatrici-uomo-bordo/spazzatrice-pb-115e/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /spazzatrici/spazzatrici-uomo-bordo/spazzatrice-socaf-sp-1300/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /spazzatrici/spazzatrici-uomo-bordo/spazzatrice-socaf-sp-1500-e-sp-1500-sa/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /spazzatrici/spazzatrici-uomo-bordo/spazzatrici-pb-160e-pb-160dk/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /spazzatrici/spazzatrici-uomo-terra/spazzatrice-socaf-tk-506/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D1 /spazzatrici/spazzatrici-uomo-terra/spazzatrice-socaf-tk-706/": {"agganci":{"data-m-tags":[[0,[[1,""]]]]}},
    "D10 ": {"faq":[{"q":"Che differenza c'è tra detergente e disinfettante?","a":"Il detergente rimuove sporco, oli e grassi da pavimenti e superfici. Il disinfettante controlla batteri, funghi e virus; i Presidi Medico Chirurgici sono registrati presso il Ministero della Salute. I detergenti disinfettanti fanno entrambe le cose."},{"q":"I prodotti si vendono anche all'ingrosso?","a":"Sì: i prodotti si vendono a confezioni, per esempio 4 taniche da 5 kg o 12 flaconi da 1 litro, e a bancale. I formati più grandi sono cisterne da 1.000 e 1.200 kg."},{"q":"Quali detergenti si usano nelle lavasciuga?","a":"Nelle lavasciuga si usano detergenti alcalini, detergenti acidi, sgrassanti e disinfettanti sviluppati per queste macchine, secondo le istruzioni del produttore e le normative di sicurezza."},{"q":"Cosa significa che un prodotto è Ecolabel?","a":"Significa che il prodotto ha l'Ecolabel UE, il marchio europeo di qualità ecologica che identifica prodotti e servizi a ridotto impatto ambientale durante l'intero ciclo di vita. Socaf offre detergenti Ecolabel UE per bagni, superfici, pavimenti e cucina."},{"q":"Fornite anche le schede di sicurezza?","a":"Sì, per i detergenti della linea GREEN CLEAN: un codice QR in etichetta porta al video d'uso del prodotto e alle schede tecniche e di sicurezza da scaricare."}]},
    "D11 attrezzature": {"faq":[{"q":"Fino a che altezza arrivano manici e aste?","a":"I manici telescopici in alluminio arrivano a 4,5 metri; le aste telescopiche in alluminio fino a 11 metri."},{"q":"Che larghezze hanno i telai per lo spolvero dei pavimenti?","a":"I telai con placca e snodo vanno da 40 a 100 cm. C'è anche la scopa a forbice da 2 x 100 cm."},{"q":"Fornite sistemi a osmosi per il lavaggio dei vetri?","a":"Sì: le macchine della serie SOLAR lavano vetrate, facciate e infissi con acqua purificata per osmosi, che riduce i depositi di calcare. Il preventivo si fa su richiesta, in base alle esigenze."},{"q":"Avete panni monouso per i pavimenti?","a":"Sì: panni usa e getta con attacco a velcro per il lavaggio, in confezioni da 25, e garze monouso per lo spolvero, in confezioni da 100."}],"info":[["","La categoria comprende: attrezzi e telai per lo spolvero di superfici e pavimenti; scope, scovoli e palette; attrezzi e raschietti per vetri; sistemi a osmosi per il lavaggio dei vetri; mop, frange e panni per il lavaggio dei pavimenti; spingiacqua e tamponi abrasivi; manici e aste telescopiche; secchi e segnali di pavimento bagnato; pattumiere e bidoni carrellati; scale in alluminio."],null],"agganci":{"data-t":[[0,[[0,"Catalogo Attrezzature 2023"]]]]}},
    "D11 carrelli-per-pulizie": {"faq":[{"q":"Che capacità hanno carrelli e secchi?","a":"I carrelli vanno da 25 a 50 litri, anche con due vasche da 25 litri; il NICK HERMETIC monta un secchio da 10 litri. I secchi con strizzino arrivano a 15 litri; il secchio doppio ha due vasche da 8 e 6 litri."},{"q":"Sacco e coperchio portasacco sono compresi?","a":"No: sui carrelli che li montano, sacco plastificato e coperchio portasacco sono accessori complementari, da ordinare a parte."},{"q":"Avete un sistema per stendere la cera?","a":"Sì: spandicera da 35 e da 40 cm e un secchio lavavello con ruote e strizzino per applicare la cera con il vello."},{"q":"Quali accessori si montano sui carrelli?","a":"Strizzatori per mop, ganci, cestini, coperchi portasacco e segnali di pavimento bagnato."}],"info":[["","La categoria comprende: carrelli in plastica, cromati e in acciaio inox; carrelli chiusi, anche per l'housekeeping; secchi con strizzatore, singoli e doppi; carrelli e secchi per l'applicazione della cera; strizzatori e presse; vasche; portamanici e ganci; cestini e coperchi per sacchi; dispenser per minigarze; segnali di pavimento bagnato; tubi per il riempimento dei secchi."],["","I carrelli in plastica sono leggeri e resistenti; quelli in acciaio inox garantiscono resistenza, igiene e durabilità negli ambienti esigenti. I carrelli chiusi tengono il materiale al sicuro dagli agenti esterni."],null],"agganci":{"data-t":[[0,[[0,"Catalogo Attrezzature 2023"]]]]}},
    "D11 carta-e-dispenser": {"faq":[{"q":"Che piegature di asciugamani accettano i distributori?","a":"Il distributore per asciugamani piegati accetta le piegature a C, a V e a Z, fino a 400 fogli."},{"q":"Che diametro di bobina accettano supporti e cavalletti?","a":"Il cavalletto con carenatura accetta bobine fino a 280 mm di diametro, il cavalletto in ABS con ruote fino a 420 mm. Il supporto da appoggio o a parete arriva a 350 mm."},{"q":"Avete dispenser per gli ambienti HACCP?","a":"Sì: c'è un dispenser per bobina HACCP con carenatura."},{"q":"Che capacità hanno i dispenser per il sapone?","a":"Da 0,35 a 1,2 litri. Il modello da 1 litro è anche a fotocellula."}],"info":[["","La categoria comprende: asciugamani piegati e in rotolo; bobine asciugatutto; carta igienica in rotoli, intercalata, Mini Jumbo e Maxi Jumbo; lenzuolini medici; carta copriwater e sacchetti igienici; tovaglioli, tovagliette e veline levatrucco; TNT; cavalletti e supporti per bobine; dispenser per asciugamani e carta igienica; dispenser per il sapone; diffusori per deodoranti spray; accessori per il bagno."],null],"agganci":{"data-t":[[0,[[0,"Catalogo Carta 2023"]]]]}},
    "D11 detergenti-disinfettanti": {"faq":[{"q":"Contro quali microrganismi agiscono?","a":"Contro batteri, funghi e virus. Alcuni prodotti hanno anche azione tubercolicida e sporicida."},{"q":"Vanno bene nelle aree alimentari?","a":"Sì: diversi disinfettanti sono indicati per i piani di autocontrollo HACCP. Le compresse al cloro disinfettano anche attrezzi da cucina e stoviglie, che dopo l'uso si risciacquano abbondantemente con acqua potabile."},{"q":"Quanto tempo devono agire?","a":"Dipende dal prodotto: almeno 5 minuti per l'igienizzante spray delle aree alimentari, 15 minuti per il disinfettante degli impianti dell'acqua, 30 nei protocolli anti-Legionella."},{"q":"Esiste un metodo di disinfezione senza cloro?","a":"Sì: il metodo di deter-disinfezione senza cloro unisce un detergente sgrassante e un disinfettante ad acido peracetico, miscelati in simultanea. Si usa nelle aree alimentari e per lavare i pavimenti in lavasciuga; dopo si risciacqua."}],"info":[["","La categoria comprende: disinfettanti idroalcolici pronti all'uso; disinfettanti a base di alcol etilico; compresse effervescenti al cloro; disinfettanti sgrassanti; disinfettanti autoasciuganti; disinfettanti per superfici e tessuti; sanitizzanti ai sali quaternari di ammonio; sanitizzanti al cloro in gel; disinfettanti ad acido peracetico per l'industria alimentare; disinfettanti per impianti dell'acqua; salviette igienizzanti per superfici; la linea Biocidi Bclean."],null]},
    "D11 detergenti-enzimatici": {"info":[["Servono informazioni","Elenco delle tipologie di questa categoria: da fornire (Socaf).",1],["Servono informazioni","[DA DEFINIRE CON SOCAF: domande frequenti sulla categoria]",1]]},
    "D11 detergenti-multiuso-sgrassanti": {"faq":[{"q":"Serve il risciacquo?","a":"Per i detergenti multiuso pronti all'uso no: sgrassano e asciugano rapidamente senza aloni. Sulle superfici a contatto con alimenti, gli sgrassanti per la cucina si risciacquano abbondantemente con acqua corrente."},{"q":"Su quali materiali non si usano?","a":"Lo sgrassante universale senza risciacquo non è adatto ad ABS e policarbonato; lo sgrassante multiuso per pavimenti non va usato sull'alluminio. Per l'alluminio ci sono sgrassanti a bassa alcalinità."},{"q":"A quale diluizione si usano gli sgrassanti concentrati?","a":"Dipende dal prodotto. Lo sgrassante bicomponente superconcentrato per la cucina si diluisce dal 3 al 5% (da 300 a 500 g ogni 10 litri d'acqua), o di più con lo sporco ostinato. Lo sgrassante multiuso non schiumogeno si diluisce dall'1 al 5%."},{"q":"Cosa sono le monodosi?","a":"Fiale concentrate da 40 g, in confezioni da 30, da diluire in flaconi da 500 ml d'acqua. La fiala si apre senza forbici e la dose è controllata."}],"info":[["","La categoria comprende: detergenti multiuso pronti all'uso; sgrassanti universali; detergenti per vetri e superfici riflettenti; detergenti antistatici; sgrassanti per grasso cotto e carbonizzato; detergenti per forni, piastre e friggitrici; detergenti per piani di lavoro, fornelli e piastrelle; detergenti schiumogeni per impianti di schiumatura; disincrostanti per macchinari e impianti; detergenti per acciaio e metalli; monodosi concentrate da diluire; alcol etilico denaturato e ammoniaca."],null]},
    "D11 detergenti-pavimenti-parquet": {"faq":[{"q":"Che detergente si usa sul gres porcellanato?","a":"Per la manutenzione quotidiana del gres porcellanato lucido c'è un detergente concentrato senza risciacquo, che impedisce aloni e macchie di calcare e si usa a mano o a macchina. Se il gres è ingrigito per lo sporco nelle microporosità, si usa uno sgrassante alcalino specifico."},{"q":"Un detergente normale va bene nella lavasciuga?","a":"No: nella lavasciuga si usano detergenti sviluppati per queste macchine, che non fanno schiuma o sono a schiuma frenata e proteggono la superficie trattata."},{"q":"Come si pulisce un pavimento in marmo senza rovinarlo?","a":"Si lava con detergenti adatti anche al marmo, senza disincrostanti acidi, che non vanno usati su marmi e graniti. Per proteggerlo e lucidarlo ci sono cristallizzanti per la pietra calcarea ed emulsioni per i pavimenti levigati a piombo."},{"q":"Che diluizione si usa per lavare i pavimenti?","a":"Dipende dal prodotto e dallo sporco. Lo sgrassante per pavimenti si usa dallo 0,3% nei lavaggi ordinari al 4% nel lavaggio di fondo delle superfici molto sporche. In lavasciuga, anche su pavimenti molto sporchi, si usa dall'1 al 3%."}]},
    "D11 detersivi-lavanderia-industriale": {"faq":[{"q":"A che temperatura lavano i detersivi?","a":"Il detersivo liquido è attivo già a 30 °C; quello per i delicati lava in acqua fredda lana, seta e tessuti colorati."},{"q":"Quanto detersivo serve per kg di biancheria?","a":"Il detersivo liquido concentrato si dosa da 3 a 6 g per kg di biancheria asciutta in prelavaggio e da 8 a 15 g in lavaggio, secondo la durezza dell'acqua e lo sporco."},{"q":"Quanto additivo sbiancante si usa?","a":"Da 4 a 8 g per kg di biancheria asciutta, insieme al normale detersivo, nei lavaggi sopra i 40 °C. Va bene per capi bianchi e colorati."},{"q":"Come si disinfetta la biancheria?","a":"Con le compresse disinfettanti al cloro, indicate anche per la biancheria resistente al cloro."}],"info":[["","La categoria comprende: detersivi liquidi per lavatrice; detersivi in polvere; detersivi per delicati, lana e seta; ammorbidenti; additivi sbiancanti e smacchianti; pretrattanti per colli e polsini; prodotti enzimatici per il preammollo; compresse al cloro per disinfettare la biancheria; disincrostanti per lavatrici; la Linea Lavanderia Bclean."],["","I detersivi per indumenti, liquidi e in polvere, lavano in lavatrice o a mano fibre naturali, sintetiche e miste. Gli ammorbidenti si usano nell'ultimo risciacquo; gli sbiancanti hanno un'azione igienizzante e candeggiante."],null],"agganci":{"data-t":[[0,[[0,"Catalogo Detergenti 2023"]]]]}},
    "D11 dispositivi-di-protezione-individuale": {"faq":[{"q":"I guanti sono adatti al contatto con gli alimenti?","a":"Sì: ci sono guanti monouso e pluriuso idonei al contatto con ogni tipo di alimento, secondo il Regolamento (CE) 1935/2004 e il Regolamento (UE) 10/2011."},{"q":"Avete guanti senza lattice?","a":"Sì: i guanti monouso in nitrile sono senza lattice, senza polvere e ambidestri. L'assenza di polvere riduce il rischio di dermatiti e contaminazione."},{"q":"Avete guanti antitaglio?","a":"Sì: i guanti da lavoro con maglia in HPPE hanno la resistenza al taglio di livello C, secondo la norma EN 388:2016."},{"q":"Che mascherine avete?","a":"Mascherine FFP2 conformi alla norma EN 149 e mascherine chirurgiche di tipo IIR conformi alla norma UNI EN 14683:2019."}],"info":[["","La categoria comprende: guanti monouso in nitrile, lattice e TPE; guanti pluriuso in lattice e nitrile; guanti da lavoro, anche antitaglio; guanti in pelle; sottoguanti in cotone; visiere; mascherine FFP2; mascherine chirurgiche; camici; tute protettive; copriscarpe monouso; cuffie."],null],"agganci":{"data-t":[[0,[[0,"Catalogo DPI 2023"]]]]}},
    "D11 ecolabel": {"faq":[{"q":"Perché l'Ecolabel conta negli appalti pubblici?","a":"Nei Criteri Ambientali Minimi (CAM) e negli acquisti verdi della pubblica amministrazione (GPP), le certificazioni EPD ed Ecolabel UE sono lo strumento per valutare le prestazioni ambientali dei prodotti."},{"q":"I detergenti Ecolabel si usano in lavasciuga?","a":"Sì: i detergenti universali Ecolabel per le superfici dure si usano anche in lavasciuga."},{"q":"I detergenti Ecolabel vanno bene negli ambienti alimentari?","a":"Sì, quelli indicati per gli ambienti HACCP, come i disincrostanti a base di acidi organici e i detergenti multiuso per arredi e superfici."},{"q":"In che formati sono disponibili?","a":"In flaconi da 0,5 a 1 litro e in taniche da 5 kg, 4 taniche per confezione. I prodotti GREEN CLEAN sono anche in taniche da 6 a 25 kg."}],"info":[["","La categoria comprende: disincrostanti e anticalcare per bagni e WC; detergenti per superfici, arredi e vetri; detergenti per pavimenti, anche per la lavasciuga; sgrassatori per cucina; prodotti per la deceratura; la linea GREEN CLEAN, che comprende anche detergenti per piatti a mano, lavastoviglie e brillantante; detersivi per lavanderia; lavamani in schiuma; carta igienica, asciugamani e bobine."],null],"agganci":{"data-t":[[0,[[0,"Catalogo Ecolabel 2023"]]]]}},
    "D11 igiene-mani": {"faq":[{"q":"Cosa si usa per togliere olio e grasso dalle mani?","a":"La pasta lavamani professionale, che rimuove sporco grasso, olio, lubrificanti e idrocarburi."},{"q":"Il gel mani è un Presidio Medico Chirurgico?","a":"Sì: il gel mani è registrato come Presidio Medico Chirurgico. È a base di alcol etilico oltre il 70%, con azione virucida, fungicida e battericida."},{"q":"C'è un lavamani adatto agli ambienti alimentari?","a":"Sì: il detergente lavamani igienizzante inodore è indicato per gli ambienti industriali, alimentari e ospedalieri."},{"q":"Quante dosi eroga una ricarica di sapone in schiuma?","a":"Un sacchetto da 900 ml eroga 2.250 dosi."}],"info":[["","La categoria comprende: saponi in crema a pH fisiologico; creme lavamani con microgranuli vegetali; paste lavamani per lo sporco grasso; lavamani igienizzanti inodore; lavamani senza profumo per l'industria alimentare; saponi in schiuma, in sacchetti e cartucce; saponi igienizzanti e creme barriera; gel mani a base di alcol; salviette igienizzanti per le mani; dispenser manuali ed elettronici, a parete e da tavolo; piantane porta dispenser."],["","Il sapone in crema a pH fisiologico è indicato per scuole, comunità e uffici; la crema con microgranuli, a pH epidermico, è adatta a un uso frequente. Il lavamani in cartuccia eroga il sapone in schiuma: una dose da 0,5 ml basta per un lavaggio."],null],"agganci":{"data-t":[[0,[[0,"Catalogo Detergenti 2023"]]]]}},
    "D11 panni-stracci-microfibra": {"faq":[{"q":"Le spugne sono adatte al contatto con gli alimenti?","a":"Sì: le spugne per uso alimentare sono idonee al contatto con gli alimenti secondo il Regolamento (CE) 1935/2004."},{"q":"A cosa serve il codice colore delle spugne?","a":"Ogni colore corrisponde a un tipo di alimento: verde per i vegetali, giallo per le carni cotte, rosso per le carni crude, blu per il pesce. Nelle cucine e nelle mense evita la contaminazione da allergeni, come prevede il protocollo HACCP."},{"q":"Avete panni per vetri e acciaio inox?","a":"Sì: panni in microfibra per vetri da 40 x 53 cm e panni in microfibra per acciaio inox da 30 x 32 cm."},{"q":"Come si vende il pezzame?","a":"In scatole o pacchi da 10 kg: bianco in cotone, bianco da lenzuola o colorato chiaro."}],"info":[["","La categoria comprende: panni in microfibra per superfici, vetri e acciaio inox; panni antibatterici e in PVA; pannispugna; spugne abrasive e antigraffio, anche per uso alimentare; spirali in acciaio inox; TNT in bobina e in fogli; panni usa e getta in TNT; minigarze in rotolo e stese; panni usa e getta per pavimenti; pezzame in cotone; secchi con coperchio per i panni impregnati."],null],"agganci":{"data-t":[[0,[[0,"Catalogo Panni e spugne 2023"]]]]}},
    "D11 sacchi": {"faq":[{"q":"Avete sacchi biodegradabili?","a":"Sì, in tre misure: 50 x 60, 70 x 110 e 90 x 110 cm, in rotolo o stesi."},{"q":"Quanti sacchi ci sono in una confezione?","a":"Da 136 sacchi sfusi per la misura 92 x 120 cm a 1.000 sacchi in rotolo per la misura 50 x 60 cm."},{"q":"I sacchi sono in rotolo?","a":"Sì, in rotoli da 20, 25 o 50 pezzi. Le misure 70 x 105, 92 x 120 e 104 x 130 cm sono sfuse; i sacchi biodegradabili 90 x 110 cm sono stesi, in pacchi da 10."},{"q":"Che colori avete?","a":"Neri, neutri e trasparenti, e colorati in giallo, azzurro, grigio e viola."}],"info":[["","La categoria comprende: sacchi in polietilene LDPE, MDPE e HDPE; sacchi neri, neutri e trasparenti; sacchi colorati; sacchi biodegradabili; sacchi in rotolo, stesi o sfusi."],null],"agganci":{"data-t":[[0,[[0,"Catalogo Sacchi 2023"]]]]}},
    "D12 ": {"agganci":{"data-demo-form":[[0,[[18,": Noleggio lavapavimenti: con Socaf conviene"]]]]}},
    "D14 brescia": {"agganci":{"data-sede-addr":[[0,[[0,""]]]]}},
    "D14 milano": {"agganci":{"data-sede-addr":[[0,[[0,""]]]]}},
    "D14 osio-sotto": {"agganci":{"data-sede-addr":[[0,[[0,""]]]]}},
    "D14 pordenone": {"agganci":{"data-sede-addr":[[0,[[0,""]]]],"data-sede-tel":[[0,[[1,"info@socaf.it"]]]]}},
    "D14 verona": {"agganci":{"data-sede-addr":[[0,[[0,""]]]],"data-sede-tel":[[0,[[1,"info@socaf.it"]]]]}},
    "D15 ": {"agganci":{"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D16 ": {"agganci":{"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D18 ": {"info":[["","La centrale operativa è in costante contatto con le officine mobili, che contano su un magazzino sempre fornito di ricambi originali, gestito da tecnici esperti. Così l'intervento sul posto è veloce."],["","I nostri tecnici specializzati garantiscono il pronto intervento entro 48 ore dalla chiamata del cliente. Chi aderisce alla manutenzione programmata ha anche un canale preferenziale per le urgenze."],["","Socaf noleggia tutte le sue macchine: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Propone anche macchine usate ricondizionate, con garanzia da 3 a 12 mesi."],["",""]],"agganci":{"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D2 altri-macchinari/battitappeti": {"faq":[{"q":"Che differenza c'è tra battitappeto e scopa elettrica?","a":"La scopa elettrica è leggera e maneggevole, con motore ad alta aspirazione, sacco doppio strato, filtro HEPA e accessori intercambiabili. Il battitappeto ha la spazzola rotante regolabile in altezza, per moquette e polveri sottili."},{"q":"Raggiunge le zone difficili?","a":"Sì: il tubo di aspirazione manuale è telescopico e il battitappeto assume una forma piatta che gli permette di aspirare la polvere sotto letti e mobili."},null,null,{"q":"Conviene usato o nuovo?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."}],"info":[["","La scelta dipende dalla superficie da pulire: i modelli hanno una pista di lavoro di 36 o 46 cm e la spazzola regolabile su 4 posizioni. La bocchetta in dotazione serve per moquette e tappeti e non è idonea ai pavimenti duri."],["","Si usano in ambienti pubblici molto frequentati, come uffici, hotel, negozi e strutture residenziali, anche di grandi superfici."]],"agganci":{"data-sub-crumb-fam":[[0,[[0,"Aspiratori"]]]],"data-sub-crumb":[[0,[[0,"Battitappeti"]]]],"data-sub-intro":[[0,[[0,"I battitappeti Socaf hanno maniglia regolabile, per una maggiore ergonomia, e tubo estensibile per raggiungere anche le zone più difficili."]]]],"data-sub-h2":[[0,[[0,"I battitappeti"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un battitappeto professionale"]]]],"data-sub-promo":[[0,[[3,"Aspiratori usati"]]]]},"approfondimenti":null},
    "D2 altri-macchinari/generatori-di-vapore": {"faq":[{"q":"Quanto dura la batteria?","a":"Non c'è batteria: i generatori di vapore Socaf sono elettrici e la ricarica automatica della caldaia ne permette l'uso illimitato."},{"q":"Serve il detergente?","a":"Non è necessario: il vapore ad alta temperatura pulisce e igienizza anche senza detergenti. Se serve, tutti i modelli hanno un serbatoio per il detergente."},{"q":"Si usa anche su superfici delicate?","a":"Sì: il vapore secco lavora su tutte le superfici, anche sui materiali delicati."},{"q":"Come si evita il calcare?","a":"Un modello ha una valvola di scarico che svuota completamente la caldaia ed elimina residui d'acqua e calcare; altri hanno in dotazione un kit decalcificante da 10 fialette."},{"q":"Conviene usato o nuovo?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."}],"info":[["","Si usano nell'industria alimentare e nella ristorazione, nelle imprese di pulizia, nelle industrie farmaceutiche e meccaniche, in alberghi, ospedali, scuole, palestre e autolavaggi."],["","I modelli si differenziano per pressione e dotazioni: la pressione del vapore va da 5 a 10 bar; alcuni modelli hanno l'aspirazione dello sporco sciolto dal vapore, altri l'attacco idrico diretto per il servizio in continuo. Con Socaf non scegli mai da solo: un consulente valuta con te il generatore di vapore giusto per la tua attività e per le tue esigenze."],["","Con la manutenzione programmata Socaf fissi uno o più interventi l'anno con i tecnici specializzati. Il pronto intervento arriva sul posto entro 48 ore dalla chiamata."]],"linguette":[["Cosa sono","Igiene e accessori","Dove si usano","Differenze tra modelli","Manutenzione"]],"agganci":{"data-sub-crumb":[[0,[[0,"Generatori di vapore"]]]],"data-sub-intro":[[0,[[0,"I generatori di vapore e vapore saturo Socaf igienizzano e puliscono senza bagnare, con vapore fino a 180 °C."]]]],"data-sub-h2":[[0,[[0,"I generatori di vapore"]]]],"data-sub-approf":[[0,[[0,"Generatore di vapore professionale: tipi e usi"]]]],"data-sub-promo":[[0,[[3,"Altri macchinari usati"]]]]},"approfondimenti":null},
    "D2 altri-macchinari/lavatappezzeria": {"faq":[{"q":"Per cosa si usa?","a":"Per moquette, tappeti, sedili auto, poltrone e mobili imbottiti, negli autolavaggi, nelle imprese di pulizia, in hotel, uffici, negozi e ristoranti."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Dipende dal modello e dagli accessori: la produttività teorica va da 25 a 100 m²/h. Il valore più alto si raggiunge con il set completo di accessori o con il modello per grandi superfici; per scegliere, il dato da confrontare è la superficie di moquette da pulire."},{"q":"Come si usa una lavamoquette?","a":"Togli gli oggetti dalla moquette e aspirala; prova il detergente su una piccola zona poco visibile; pretratta le macchie; riempi il serbatoio con acqua pulita e la dose di detergente consigliata; procedi con movimenti lenti e costanti; lascia asciugare."},null,{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."}],"linguette":[["Perché lavarle","Cosa sono","Caratteristiche da valutare"]],"agganci":{"data-sub-crumb":[[0,[[0,"Lavamoquette e lavatappezzeria"]]]],"data-sub-intro":[[0,[[0,"Con il sistema a iniezione-estrazione, le lavamoquette Socaf lavano e asciugano in fretta ogni rivestimento in moquette o tessuto."]]]],"data-sub-h2":[[0,[[0,"Le lavamoquette e lavatappezzeria"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie una lavamoquette professionale"]]]],"data-sub-promo":[[0,[[3,"Altri macchinari usati"]]]]},"approfondimenti":["Come scegliere la migliore lavatappezzeria","Quanto ne sai su lavatappeti e lavatessuti?","Lavamoquette: pulizia da 10 e lode"]},
    "D2 altri-macchinari/monospazzole": {"faq":[{"q":"Su quali pavimenti si usa?","a":"Su granito, marmo, legno, gres, cotto, pietra, parquet, klinker e cemento."},{"q":"A cosa serve una monospazzola?","a":"Lavare, lucidare, levigare, stuccare, cristallizzare e igienizzare i pavimenti, e vetrificare il marmo. Con la scarificatura tratta anche i pavimenti più difficili."},{"q":"Come si usa una monospazzola?","a":"Libera l'area da ostacoli; scegli spazzole o pad adatti al materiale; pretratta macchie e sporco ostinato; regola la velocità, più bassa sulle superfici delicate; muoviti lentamente, sovrapponendo le strisce; pulisci bordi e angoli; aspira i residui."},null,{"q":"Si noleggiano?","a":"Sì: Socaf offre monospazzole a noleggio e anche usate, ricondizionate e garantite da 3 a 12 mesi."}],"agganci":{"data-sub-crumb":[[0,[[0,"Monospazzole"]]]],"data-sub-intro":[[0,[[0,"Le monospazzole Socaf servono al trattamento professionale, alla manutenzione e alla pulizia di molti tipi di pavimenti e superfici."]]]],"data-sub-h2":[[0,[[0,"Le monospazzole"]]]],"data-sub-approf":[[0,[[0,"Perché scegliere una monospazzola per pavimenti"]]]],"data-sub-promo":[[0,[[3,"Altri macchinari usati"]]]]},"approfondimenti":["Pulire con la monospazzola: cosa sapere, come utilizzarla","La monospazzola Socaf: asso nella manica per la pulizia completa",null]},
    "D2 altri-macchinari/nebulizzatori": {"faq":[{"q":"Che liquidi si nebulizzano?","a":"Liquidi a bassa densità: detergenti, disinfettanti, oli lubrificanti e oli disarmanti. Non vanno usati con liquidi infiammabili o corrosivi."},{"q":"Serve l'aria compressa?","a":"Solo per caricarli: si pressurizzano con aria a 6-8 bar e poi lavorano in autonomia, senza collegamento continuo alla rete."},{"q":"Che capacità hanno?","a":"Da 24 a 100 litri, in acciaio verniciato o inox."},null,{"q":"Conviene usato o nuovo?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."}],"info":[["","I nebulizzatori Socaf sono in acciaio verniciato o inox, con capacità da 24 a 100 litri."],["","Si usano dall'industria all'alimentare, dal giardinaggio all'agricoltura e all'allevamento fino alla garagistica: per il lavaggio e la lubrificazione di automezzi, la distribuzione di oli disarmanti e la nebulizzazione di disinfettanti."]],"agganci":{"data-sub-crumb":[[0,[[0,"Nebulizzatori"]]]],"data-sub-intro":[[0,[[0,"I nebulizzatori Socaf sono pensati per la nebulizzazione atossica di liquidi detergenti a bassa densità."]]]],"data-sub-h2":[[0,[[0,"I nebulizzatori"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un nebulizzatore professionale"]]]],"data-sub-promo":[[0,[[3,"Altri macchinari usati"]]]]},"approfondimenti":null},
    "D2 altri-macchinari/pulizia-pannelli-solari": {"faq":[{"q":"Perché si lava con acqua pura?","a":"Perché l'acqua di rete contiene sali minerali che, asciugandosi, lasciano residui di calcare e aloni sui pannelli e riducono la luce che arriva alle celle. Con acqua pura, senza sali minerali né detergenti, i pannelli restano trasparenti."},{"q":"Quanto tempo serve per lavare un impianto?","a":"Dipende dalle dimensioni dell'impianto e dal modello. Con il lavaggio in osmosi, un impianto da 10 kW, con 80 m² di pannelli, si lava in un tempo che va da 24 minuti a un'ora; un impianto da 1.000 kW, con 7.560 m² di pannelli, richiede da 38 a 98 ore. Per scegliere la macchina, conta la superficie di pannelli da lavare."},{"q":"Come funziona una lavapannelli?","a":"Filtra l'acqua di rete con un pre-filtro, un filtro a carboni attivi e una membrana osmotica, che toglie i sali minerali. Poi lava in due modi: solo con acqua osmotizzata, oppure con un prelavaggio ad alta pressione per lo sporco più ostinato e un risciacquo finale a bassa pressione con acqua pura. Il prelavaggio è disponibile sui modelli con pompa ad alta pressione."},{"q":"Ogni quanto vanno sostituiti i materiali di consumo?","a":"Il filtro osmotico a membrana, a cartuccia, si sostituisce dopo 50.000 o 200.000 litri d'acqua, secondo il modello: il momento del cambio dipende dai litri usati nei lavaggi."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."}],"linguette":[["Efficienza energetica","Durata dei pannelli","Ritorni economici"]],"agganci":{"data-sub-crumb":[[0,[[0,"Pulizia dei pannelli solari"]]]],"data-sub-intro":[[0,[[0,"Socaf fornisce la serie SOLAR, macchine per pulire i pannelli solari e fotovoltaici con acqua di rete filtrata, senza saponi né detergenti. Una pulizia periodica corretta evita una perdita di resa dall'8% al 30%."]]]],"data-sub-h2":[[0,[[0,"Le macchine per la pulizia dei pannelli solari"]]]],"data-sub-approf":[[0,[[0,"Perché è importante pulire i pannelli fotovoltaici?"]]]],"data-sub-promo":[[0,[[3,"Altri macchinari usati"]]]]},"approfondimenti":null},
    "D2 altri-macchinari/purificatori-aria": {"faq":[{"q":"","a":""},{"q":"","a":""},{"q":"","a":""},null,{"q":"","a":""}],"info":[["",""]],"linguette":[["","","Dove si usano"]],"agganci":{"data-sub-crumb-fam":[[0,[[0,""]]]],"data-sub-crumb":[[0,[[0,""]]]],"data-sub-intro":[[0,[[0,""]]]],"data-sub-h2":[[0,[[0,""]]]],"data-sub-approf":[[0,[[0,""]]]],"data-sub-promo":[[0,[[3,""]]]]},"approfondimenti":null},
    "D2 altri-macchinari/vasche-lavapezzi": {"faq":[{"q":"Si lava anche con acqua calda?","a":"Sì: diversi modelli hanno il serbatoio del detergente riscaldato e lavano con detergente a base acqua fino a 60 °C."},{"q":"Che processi di lavaggio ci sono?","a":"Manuale a caldo o a freddo con pennello, manuale ad alta pressione con ugello, automatico con cestello rotante e a solvente. Con Socaf non scegli mai da solo: un consulente valuta con te la vasca lavapezzi giusta per la tua attività e per le tue esigenze."},null,null,{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."}],"info":[["","Si usano spesso nelle officine, per lavare i prodotti prima della consegna al cliente, e in diversi settori merceologici."],["","I modelli si differenziano per tipo di lavaggio e per carico: si va da 30 kg di carico nelle vasche manuali più piccole a 400 kg nel cesto delle vasche automatiche. Con Socaf non scegli mai da solo: un consulente valuta con te la vasca lavapezzi giusta per la tua attività e per le tue esigenze."],["","Con la manutenzione programmata Socaf fissi uno o più interventi l'anno con i tecnici specializzati. Il pronto intervento arriva sul posto entro 48 ore dalla chiamata, con ricambi originali."]],"linguette":[["Cosa sono","Vantaggi","Dove si usano","Differenze tra modelli","Manutenzione"]],"agganci":{"data-sub-crumb":[[0,[[0,"Vasche lavapezzi"]]]],"data-sub-intro":[[0,[[0,"Le vasche lavapezzi Socaf lavano pezzi di varie dimensioni e di diversi settori merceologici, con differenti processi di lavaggio."]]]],"data-sub-h2":[[0,[[0,"Le vasche lavapezzi"]]]],"data-sub-approf":[[0,[[0,"Vasche lavapezzi per officina: tipi e usi"]]]],"data-sub-promo":[[0,[[3,"Altri macchinari usati"]]]]},"approfondimenti":null},
    "D2 aspiratori/aspiratori-certificati-atex": {"faq":[{"q":"Che filtri hanno?","a":"Filtri in poliestere antistatico e un filtro assoluto di serie; su alcuni modelli è in classe H, con un'efficienza del 99,995%."},{"q":"In quali settori servono?","a":"Nelle aree a rischio di esplosione per la presenza di polveri o gas combustibili. Servono nelle industrie petrolchimiche, nelle raffinerie e nelle industrie farmaceutiche, e dove l'aria si contamina di farine, zucchero, carta, metalli leggeri o altre polveri combustibili."},{"q":"Quanto dura un aspiratore professionale?","a":"La durata indicata per un aspiratore industriale ben mantenuto va da 5 a 10 anni e oltre. Dipende dall'intensità d'uso e dall'ambiente di lavoro: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione."},{"q":"Che manutenzione richiede?","a":"Pulizia dei filtri, controllo delle cinghie e sostituzione delle parti usurate. Socaf offre il pronto intervento entro 48 ore su tutti gli aspiratori e la manutenzione programmata, con un tecnico in azienda nei giorni concordati."},{"q":"Conviene usato o nuovo?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."}],"info":[["","Si usano nei settori dove le polveri rendono l'aria esplosiva: agroalimentare, elettronica, ottica, imballaggi, cementifici e impianti di ceramiche. Per le zone ad alto rischio c'è anche un modello ad aria compressa che aspira gas come idrogeno e acetilene."]],"agganci":{"data-sub-crumb":[[0,[[0,"Aspiratori certificati ATEX"]]]],"data-sub-intro":[[0,[[0,"Gli aspiratori Socaf con certificazione ATEX, regolamentata a livello UE, sono idonei alle aree a rischio di esplosione."]]]],"data-sub-h2":[[0,[[0,"Gli aspiratori certificati ATEX"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un aspiratore industriale certificato ATEX"]]]],"data-sub-promo":[[0,[[3,"Aspiratori usati"]]]]},"approfondimenti":["Aspiratori industriali per il controllo di zone a rischio in ambiente di lavoro","Come scegliere i migliori aspiratori industriali?","Per il tuo aspiratore la manutenzione si fa con 10 regole d’oro"]},
    "D2 aspiratori/aspiratori-industriali": {"faq":[{"q":"Aspirano anche i liquidi?","a":"Dipende dal modello: alcuni aspirano polveri, solidi e liquidi, con sporco secco, liquido o umido; altri sono solo per polveri e solidi o per polveri sottili."},{"q":"Che fusto scegliere?","a":"Dipende da cosa si aspira e dall'ambiente. Il fusto fisso è indicato per i liquidi, quello basculante si inclina per scaricare polveri e solidi con facilità. In polipropilene il fusto è flessibile e resiste agli agenti chimici, in acciaio inox resiste a graffi e urti."},{"q":"Quanto dura un aspiratore industriale?","a":"La durata indicata per un aspiratore industriale ben mantenuto va da 5 a 10 anni e oltre. Dipende dall'intensità d'uso e dall'ambiente di lavoro: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione."},{"q":"Che manutenzione richiede?","a":"Pulizia dei filtri, controllo delle cinghie e sostituzione delle parti usurate. Socaf offre il pronto intervento entro 48 ore su tutti gli aspiratori e la manutenzione programmata, con un tecnico in azienda nei giorni concordati."},{"q":"Conviene usato o nuovo?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."}],"agganci":{"data-sub-intro":[[0,[[0,"Gli aspiratori industriali Socaf aspirano polveri, solidi, liquidi e sporco umido. Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore giusto per la tua attività e per le tue esigenze."]]]],"data-sub-h2":[[0,[[0,"Gli aspiratori industriali"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un aspiratore industriale per polveri e solidi"]]]],"data-sub-promo":[[0,[[3,"Aspiratori usati"]]]]},"approfondimenti":["Come scegliere i migliori aspiratori industriali?","Aspiratore industriale MISTRAL 202: un gioiello nell’aspirazione","Aspiratori industriali per il controllo di zone a rischio in ambiente di lavoro"]},
    "D2 aspiratori/aspiratori-per-olio-e-trucioli": {"faq":[{"q":"L'olio aspirato si riutilizza?","a":"Sì: gli aspiratori TECNOIL filtrano oli da taglio e liquidi refrigeranti e li rimettono nella macchina utensile. L'olio refrigerante si riutilizza e il fermo macchina si riduce, con l'intervento di un solo operatore."},{"q":"Lavorano in continuo?","a":"Sì: sono pensati per carichi di lavoro pesanti e continuativi, fino a 24 ore al giorno."},{"q":"Quanto dura un aspiratore professionale?","a":"La durata indicata per un aspiratore industriale ben mantenuto va da 5 a 10 anni e oltre. Dipende dall'intensità d'uso e dall'ambiente di lavoro: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione."},{"q":"Che manutenzione richiede?","a":"Pulizia dei filtri, controllo delle cinghie e sostituzione delle parti usurate. Socaf offre il pronto intervento entro 48 ore su tutti gli aspiratori e la manutenzione programmata, con un tecnico in azienda nei giorni concordati."},{"q":"Conviene usato o nuovo?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."}],"info":[["","Gli aspiratori TECNOIL si distinguono soprattutto per la capacità del contenitore, cioè quanti litri di liquidi raccolgono prima di essere svuotati. Contano la quantità di liquidi da raccogliere e il tipo di impiego. Si va da 100 litri, con i modelli più compatti, adatti anche a svuotare vasche, a 600 litri, per la manutenzione quotidiana di più macchine CNC; in mezzo ci sono le versioni da 220 e 400 litri, quest'ultima per gli interventi impegnativi."],["","Si usano nell'edilizia, nell'industria meccanica e nel trattamento dei metalli: per la manutenzione delle macchine utensili CNC, lo svuotamento di vasche e la separazione del materiale solido e liquido recuperato."]],"agganci":{"data-sub-intro":[[0,[[0,"Gli aspiratori TECNOIL di Socaf lavorano a uso continuo sulle macchine utensili: aspirano oli, refrigeranti, emulsioni e trucioli, separano i trucioli dai liquidi e rimettono i liquidi filtrati nella macchina."]]]],"data-sub-h2":[[0,[[0,"Gli aspiratori per olio e trucioli"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un aspiratore per olio e trucioli da officina"]]]],"data-sub-promo":[[0,[[3,"Aspiratori usati"]]]]},"approfondimenti":["Come scegliere i migliori aspiratori industriali?","Aspiratori industriali per il controllo di zone a rischio in ambiente di lavoro","Per il tuo aspiratore la manutenzione si fa con 10 regole d’oro"]},
    "D2 aspiratori/aspiratori-professionali": {"faq":[{"q":"Quanto dura la batteria?","a":"Fino a 60 minuti con una carica completa: è l'autonomia del modello a batteria da 36 V. Gli altri modelli vanno a cavo, con un cavo da 8 a 15 m."},{"q":"Quanto dura un aspiratore professionale?","a":"La durata indicata per un aspiratore professionale ben mantenuto va da 5 a 10 anni e oltre. Dipende dall'intensità d'uso e dall'ambiente di lavoro: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione."},{"q":"Che manutenzione richiede?","a":"Pulizia dei filtri, controllo delle cinghie e sostituzione delle parti usurate. Socaf offre il pronto intervento entro 48 ore su tutti gli aspiratori e la manutenzione programmata, con un tecnico in azienda nei giorni concordati."},{"q":"Aspira anche i liquidi?","a":"Dipende dal modello: alcuni aspirano polveri e liquidi, altri solo polveri e sporco secco."},{"q":"Conviene usato o nuovo?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."}],"agganci":{"data-sub-intro":[[0,[[0,"Gli aspiratori professionali Socaf, compatti e silenziosi, aspirano lo sporco secco e, a seconda del modello, anche i liquidi. Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore giusto per la tua attività e per le tue esigenze."]]]],"data-sub-h2":[[0,[[0,"Gli aspiratori professionali"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un aspirapolvere professionale o un aspiraliquidi"]]]],"data-sub-promo":[[0,[[3,"Aspiratori usati"]]]]},"approfondimenti":["Qual è il miglior aspirapolvere professionale?","Il migliore aspirapolvere professionale per edilizia","Per il tuo aspiratore la manutenzione si fa con 10 regole d’oro"]},
    "D2 aspiratori/elettroventilatori": {"faq":[{"q":"Esistono in versione ATEX?","a":"Sì: i depolveratori ZEFIRO Socaf esistono anche in versione certificata ATEX, per gli ambienti a rischio di esplosione."},{"q":"Aspirano anche i trucioli?","a":"Sì, il modello più potente: oltre alle polveri in sospensione aspira in continuo i trucioli sulle linee di produzione di PVC o alluminio, su troncatrici e CNC."},{"q":"Quanto dura un aspiratore professionale?","a":"La durata indicata per un aspiratore professionale ben mantenuto va da 5 a 10 anni e oltre. Dipende dall'intensità d'uso e dall'ambiente di lavoro: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione."},{"q":"Che manutenzione richiede?","a":"Pulizia dei filtri, controllo delle cinghie e sostituzione delle parti usurate. Socaf offre il pronto intervento entro 48 ore su tutti gli aspiratori e la manutenzione programmata, con un tecnico in azienda nei giorni concordati."},{"q":"Conviene usato o nuovo?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."}],"info":[["","Sono depolveratori: un elettroventilatore con girante ad alta portata d'aria aspira le polveri, un filtro in poliestere a tasche le trattiene e un fusto sganciabile le raccoglie, pronto da svuotare."],["","La scelta dipende dalla quantità di polvere e dal tipo di lavorazione. Per l'aspirazione quotidiana delle polveri c'è il modello più compatto; per gli impianti di produzione c'è quello più potente, che muove fino a 2.700 m³/h di aria e raccoglie fino a 100 litri."],["","Si usano dove ogni giorno si liberano polveri nell'ambiente di lavoro; il modello più potente serve anche a depolverizzare le camere."]],"agganci":{"data-sub-crumb":[[0,[[0,"Elettroventilatori"]]]],"data-sub-intro":[[0,[[0,"I depolveratori ZEFIRO Socaf tengono pulita l'aria negli ambienti di lavoro: un elettroventilatore ad alta portata aspira polveri sottili e fumi in sospensione e, su alcuni modelli, anche i trucioli di lavorazione."]]]],"data-sub-h2":[[0,[[0,"Gli elettroventilatori e i depolveratori"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un elettroventilatore o un depolveratore"]]]],"data-sub-promo":[[0,[[3,"Aspiratori usati"]]]]},"approfondimenti":["Come scegliere i migliori aspiratori industriali?","Per il tuo aspiratore la manutenzione si fa con 10 regole d’oro",null]},
    "D2 idropulitrici/idropulitrici-ad-acqua-calda": {"faq":[{"q":"Meglio l'acqua calda o l'acqua fredda?","a":"Dipende dallo sporco. L'acqua fredda rimuove sporco e incrostazioni nella pulizia quotidiana di macchinari, veicoli ed edifici. L'acqua calda scioglie grasso e olio, igienizza le superfici e riduce i tempi di pulizia: è indicata in officine, industria alimentare e autofficine."},{"q":"Quale motore scegliere?","a":"Dipende da dove si lavora. Il motore elettrico è facile da usare, richiede poca manutenzione e funziona collegato alla rete elettrica. Il motore a scoppio, a benzina o diesel, serve dove l'elettricità non c'è, come in zone rurali o cantieri. Il motore trifase è per i lavori intensivi e prolungati in ambito industriale."},{"q":"Quanto dura un'idropulitrice professionale?","a":"Le idropulitrici Socaf sono di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. La durata dipende anche dall'intensità d'uso, dall'ambiente di lavoro, dalla qualità dell'acqua e dalla pulizia della macchina."},{"q":"Che manutenzione richiede?","a":"Va seguito il piano del produttore: risciacquo regolare del sistema, pulizia dei filtri e controlli periodici per individuare le parti da sostituire. Socaf garantisce il pronto intervento entro 48 ore e l'assistenza tecnica inclusa in entrambe le formule di noleggio."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."}],"info":[["","Il modello si sceglie in base all'alimentazione elettrica disponibile, monofase o trifase, e alle ore di utilizzo continuo. Si va da modelli per oltre 3 ore a modelli per oltre 8 ore di lavoro. Alcuni modelli scaldano l'acqua senza combustione. Con Socaf non scegli mai da solo: un consulente valuta con te l'idropulitrice giusta per la tua attività e per le tue esigenze."],["","Socaf offre la manutenzione programmata delle idropulitrici: nei giorni concordati un tecnico interviene in azienda e verifica tutte le funzioni della macchina. Sulle SPL un microdosatore, all'accensione della caldaia, invia anticalcare dal suo serbatoio all'acqua di alimentazione e impedisce la formazione di calcare nel circuito dell'acqua calda e in serpentina."]],"linguette":[["Cosa sono","Acquisto, usato, noleggio","Perché l'acqua calda","Scelta del modello","Manutenzione"]],"agganci":{"data-sub-intro":[[0,[[0,"Le idropulitrici ad acqua calda Socaf rimuovono sporco, grasso e residui oleosi. L'acqua ad alta temperatura igienizza e riduce i tempi di pulizia."]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un'idropulitrice ad acqua calda professionale"]]]]},"approfondimenti":["Idropulitrice ad acqua calda: pulizia a vapore","Idropulitrice o pulivapor professionale? Il risultato non cambia","Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro"]},
    "D2 idropulitrici/idropulitrici-ad-acqua-fredda": {"faq":[{"q":"Meglio l'acqua calda o l'acqua fredda?","a":"Dipende dallo sporco. L'acqua fredda rimuove sporco e incrostazioni nella pulizia quotidiana di macchinari, veicoli ed edifici. L'acqua calda scioglie grasso e olio, igienizza le superfici e riduce i tempi di pulizia: è indicata in officine, industria alimentare e autofficine."},{"q":"Quale motore scegliere?","a":"Dipende da dove si lavora. Il motore elettrico è facile da usare, richiede poca manutenzione e funziona collegato alla rete elettrica. Il motore a scoppio, a benzina o diesel, serve dove l'elettricità non c'è, come in zone rurali o cantieri. Il motore trifase è per i lavori intensivi e prolungati in ambito industriale."},{"q":"Quanto dura un'idropulitrice professionale?","a":"Le idropulitrici Socaf sono di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. La durata dipende anche dall'intensità d'uso, dall'ambiente di lavoro, dalla qualità dell'acqua e dalla pulizia della macchina."},{"q":"Che manutenzione richiede?","a":"Va seguito il piano del produttore: risciacquo regolare del sistema, pulizia dei filtri e controlli periodici per individuare le parti da sostituire. Socaf garantisce il pronto intervento entro 48 ore e l'assistenza tecnica inclusa in entrambe le formule di noleggio."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."}],"info":[["","Si usano nel settore commerciale, industriale e agricolo. La AF PRO 150-9 è pensata anche per chi ha un'alimentazione elettrica limitata o la usa in esterno con un generatore di corrente."]],"agganci":{"data-sub-intro":[[0,[[0,"Le idropulitrici industriali ad acqua fredda Socaf puliscono ogni giorno macchinari, veicoli ed edifici. Con portate fino a 1.260 l/h e pressioni fino a 250 bar rimuovono anche lo sporco più incrostato."]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un'idropulitrice ad acqua fredda professionale"]]]]},"approfondimenti":["Come scegliere una idropulitrice: 5 caratteristiche che fanno la differenza","Idropulitrici ad alta pressione: perché sceglierle","Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro"]},
    "D2 idropulitrici/idropulitrici-alte-prestazioni": {"faq":[{"q":"Meglio l'acqua calda o l'acqua fredda?","a":"Dipende dallo sporco. Le idropulitrici ad alte prestazioni Socaf sono ad acqua fredda: con pressioni fino a 500 bar rimuovono sporco e incrostazioni. Per sciogliere grasso e olio e igienizzare le superfici servono le idropulitrici ad acqua calda."},{"q":"Quale motore scegliere?","a":"Dipende da dove si lavora. Il motore elettrico è facile da usare, richiede poca manutenzione e funziona collegato alla rete elettrica. Il motore a scoppio, a benzina o diesel, serve dove l'elettricità non c'è, come in zone rurali o cantieri. Il motore trifase è per i lavori intensivi e prolungati in ambito industriale."},{"q":"Quanto dura un'idropulitrice professionale?","a":"Le idropulitrici Socaf sono di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. La durata dipende anche dall'intensità d'uso, dall'ambiente di lavoro, dalla qualità dell'acqua e dalla pulizia della macchina."},{"q":"Che manutenzione richiede?","a":"Va seguito il piano del produttore: risciacquo regolare del sistema, pulizia dei filtri e controlli periodici per individuare le parti da sostituire. Socaf garantisce il pronto intervento entro 48 ore e l'assistenza tecnica inclusa in entrambe le formule di noleggio."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."}],"info":[["","Si usano in cantiere, con le AF SERIE PRO IND, e nei grandi lavori del settore industriale, con la BLITZ CWP."]],"agganci":{"data-sub-crumb":[[0,[[0,"Idropulitrici ad altissima pressione"]]]],"data-sub-intro":[[0,[[0,"Le idropulitrici ad alte prestazioni puliscono ogni giorno macchinari, veicoli ed edifici. Con pressioni fino a 500 bar e portate fino a 1.800 l/h rimuovono anche lo sporco più incrostato."]]]],"data-sub-h2":[[0,[[0,"Le idropulitrici ad alte prestazioni"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un'idropulitrice ad alte prestazioni"]]]]},"approfondimenti":["Idropulitrici ad alta pressione: perché sceglierle","Come scegliere una idropulitrice: 5 caratteristiche che fanno la differenza","Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro"]},
    "D2 idropulitrici/idropulitrici-autonome": {"faq":[{"q":"Meglio l'acqua calda o l'acqua fredda?","a":"Dipende dallo sporco. L'acqua fredda rimuove sporco e incrostazioni nella pulizia quotidiana di macchinari, veicoli ed edifici. L'acqua calda scioglie grasso e olio, igienizza le superfici e riduce i tempi di pulizia: è indicata in officine, industria alimentare e autofficine."},{"q":"Quale motore scegliere?","a":"Dipende dal lavoro: l'autonoma diesel è per i lavori impegnativi, quella a benzina arriva a una pressione di 250 bar."},{"q":"Quanto dura un'idropulitrice professionale?","a":"Le idropulitrici Socaf sono di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. La durata dipende anche dall'intensità d'uso, dall'ambiente di lavoro, dalla qualità dell'acqua e dalla pulizia della macchina."},{"q":"Che manutenzione richiede?","a":"Va seguito il piano del produttore: risciacquo regolare del sistema, pulizia dei filtri e controlli periodici per individuare le parti da sostituire. Socaf garantisce il pronto intervento entro 48 ore e l'assistenza tecnica inclusa in entrambe le formule di noleggio."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."}],"info":[["","Si usano dove manca l'alimentazione elettrica, come in zone rurali o cantieri edili: le HC PRO sono pensate per i cantieri. Senza rete idrica, la pompa autoadescante consente di alimentarle da una cisternetta o una vasca (HC PRO 10 D con kit opzionale)."],["","Si considerano lo spazio da pulire, il tipo di superficie e le dimensioni della macchina. La pressione va da 180 a 250 bar e la portata da 1.020 a 1.080 l/h."],["","Socaf offre la manutenzione programmata delle idropulitrici: nei giorni concordati un tecnico interviene in azienda e verifica tutte le funzioni della macchina. La pompa a bielle e albero a gomiti richiede minor manutenzione; un riduttore abbassa i giri dal motore alla pompa e riduce l'usura dei componenti."]],"linguette":[["Cosa sono","Sicurezza e consulenza","Dove si usano","Scelta del modello","Manutenzione"]],"agganci":{"data-sub-intro":[[0,[[0,"Le idropulitrici autonome Socaf, diesel o a benzina, lavorano anche dove manca l'alimentazione elettrica. Con Socaf non scegli mai da solo: un consulente valuta con te il modello giusto per la tua attività e per le tue esigenze."]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un'idropulitrice autonoma a scoppio"]]]]},"approfondimenti":["Idropulitrice a scoppio: pulire grandi superfici senza fatica","Come scegliere una idropulitrice: 5 caratteristiche che fanno la differenza","Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro"]},
    "D2 idropulitrici/idropulitrici-impianti-fissi": {"faq":[{"q":"Meglio l'acqua calda o l'acqua fredda?","a":"Dipende dallo sporco. L'acqua fredda rimuove sporco e incrostazioni nella pulizia quotidiana di macchinari, veicoli ed edifici. L'acqua calda scioglie grasso e olio, igienizza le superfici e riduce i tempi di pulizia: è indicata in officine, industria alimentare e autofficine."},{"q":"Quale motore scegliere?","a":"Dipende da dove si lavora. Il motore elettrico è facile da usare, richiede poca manutenzione e funziona collegato alla rete elettrica. Il motore trifase è per i lavori intensivi e prolungati in ambito industriale."},{"q":"Quanto dura un'idropulitrice professionale?","a":"Le idropulitrici Socaf sono di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. La durata dipende anche dall'intensità d'uso, dall'ambiente di lavoro, dalla qualità dell'acqua e dalla pulizia della macchina."},{"q":"Che manutenzione richiede?","a":"Va seguito il piano del produttore: risciacquo regolare del sistema, pulizia dei filtri e controlli periodici per individuare le parti da sostituire. Socaf garantisce il pronto intervento entro 48 ore e l'assistenza tecnica inclusa in entrambe le formule di noleggio."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."}],"info":[["","La scelta parte dal tipo di sporco, che decide tra acqua fredda e acqua calda. Poi contano l'alimentazione elettrica disponibile, monofase o trifase, e il punto di installazione: per l'esterno ci sono modelli con armadio chiuso a chiave. Per l'acqua calda c'è anche la versione con caldaia a metano. Con Socaf non scegli mai da solo: un consulente valuta con te l'impianto giusto per la tua attività e per le tue esigenze."],["","Sono per l'ambito professionale con alti carichi di lavoro e utilizzi ripetuti. La PSL è adatta a tutti i settori industriali, in particolare all'alimentare; la HOT MODUS, con armadio coibentato e riscaldato (opzionale), si posiziona all'esterno in inverno."]],"agganci":{"data-sub-crumb":[[0,[[0,"Idropulitrici a impianto fisso"]]]],"data-sub-intro":[[0,[[0,"Le idropulitrici a impianto fisso Socaf sono pensate per gli utilizzi professionali intensivi e continui. Si installano anche in locali diversi dal punto di lavaggio."]]]],"data-sub-h2":[[0,[[0,"Le idropulitrici a impianto fisso"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un'idropulitrice a parete o a impianto fisso"]]]]},"approfondimenti":["Come scegliere una idropulitrice: 5 caratteristiche che fanno la differenza","Idropulitrici ad alta pressione: perché sceglierle","Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro"]},
    "D2 lavapavimenti/i-mop": {"faq":[{"q":"Quanto dura la batteria?","a":"Con una carica la I-MOP lavora almeno un'ora senza fermarsi. Due modelli della gamma montano due batterie, che allungano il tempo di lavoro prima della ricarica. Per scegliere, confronta l'autonomia con la durata del turno di pulizia."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Da 700 a 1.800 m² in un'ora, secondo il modello: sono i valori di produttività pratica ed effettiva delle schede. Per scegliere il modello, confronta questo valore con i metri quadri da pulire in ogni turno."},{"q":"Serve un'abilitazione per usarla?","a":"Risposta non presente su socaf.it: da scrivere con Socaf.","b":"Servono informazioni","ga":1},{"q":"Ogni quanto vanno sostituiti i materiali di consumo?","a":"Le spazzole e i dischi abrasivi si sostituiscono prima che siano troppo consumati: l'usura eccessiva danneggia macchina e pavimento. Le lame del tergipavimento si controllano periodicamente; il filtro accanto all'elettrovalvola, se presente, ogni mese."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."}],"info":[["","La I-MOP è una lavasciuga automatica per le superfici dure degli spazi interni. Pulisce il 70% più rapidamente del mocio e fino al 30% più rapidamente delle lavasciuga tradizionali; raggiunge tutti i bordi e pulisce sotto ogni ostacolo, quindi servono meno rifiniture a mano."],["","La I-MOP 36 ha una pista di 36 cm e 14 kg di pressione sulle spazzole: è la più piccola e maneggevole. La SOCAF I-MOP e la XL hanno 46 cm e 22,5 kg, per spazi piccoli e medi; la XXL 62 cm e 32 kg, per spazi piccoli e grandi."],["","Si usano negli spazi interni con pavimenti duri, dai corridoi aperti alle cucine e ai bagni pieni di ostacoli: raggiungono angoli stretti, aree di difficile accesso e spazi ristretti."]],"linguette":[["Cosa sono","Modelli a confronto","Dove si usano"]],"agganci":{"data-sub-crumb":[[0,[[0,"Lavapavimenti verticali"]]]],"data-sub-intro":[[0,[[0,"Le lavapavimenti verticali I-MOP uniscono la manovrabilità di un mocio alla potenza di pulizia di una lavapavimenti industriale. Leggere e agili, raggiungono angoli stretti e aree di difficile accesso; il motore a basso consumo e i sistemi di gestione dell'energia riducono al minimo l'uso di acqua e detergenti."]]]],"data-sub-h2":[[0,[[0,"Le lavapavimenti verticali"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie una lavapavimenti verticale"]]]]}},
    "D2 lavapavimenti/lavapavimenti-combinate": {"faq":[{"q":"Quanto dura la batteria?","a":"Dipende dal modello e dal tipo di batteria: con una sola ricarica le lavapavimenti combinate lavorano senza soste fino a 7 ore, sui modelli uomo a bordo con batterie agli ioni di litio. Per scegliere, il dato da confrontare è quante ore al giorno deve lavorare la macchina."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Dipende dal modello: la produttività teorica delle lavapavimenti combinate va da 4.140 a 17.000 m²/h."},{"q":"Serve un'abilitazione per usarla?","a":"Per la LA 700-110 R non serve nessuna formazione."},{"q":"Ogni quanto vanno sostituiti i materiali di consumo?","a":"Le spazzole e i dischi abrasivi si sostituiscono prima che siano troppo consumati: l'usura eccessiva danneggia macchina e pavimento. Le lame del tergipavimento si controllano periodicamente; il filtro accanto all'elettrovalvola, se presente, ogni mese."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."}],"info":[["","Negli spazi stretti lavora la LA 700-110 R, grande come una lavapavimenti uomo a terra; negli ambienti interni o esterni molto ampi la GMG COMBINATA."],["","Si usano in ambienti di medie e grandi dimensioni: spazi commerciali, supermercati, magazzini, depositi e capannoni industriali, stazioni ferroviarie, aeroporti e parcheggi."]],"agganci":{"data-sub-intro":[[0,[[0,"Le lavapavimenti combinate di Socaf consentono un perfetto spazzamento e lavaggio in un'unica passata! Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti combinata giusta per la tua attività e per le tue esigenze."]]]],"data-sub-approf":[[0,[[0,"Come si sceglie una lavapavimenti combinata"]]]]}},
    "D2 lavapavimenti/lavapavimenti-piccole": {"faq":[{"q":"Quanto dura la batteria?","a":"Dipende dal modello. Tra le lavapavimenti piccole a batteria, una lavora fino a un'ora con una carica e ha la batteria al litio sostituibile rapidamente; altre, con batteria agli ioni di litio, si ricaricano velocemente e si usano più volte nella stessa giornata."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Dipende dal modello: la capacità massima delle lavapavimenti piccole va da 680 a 1.380 m²/h."},{"q":"Serve un'abilitazione per usarla?","a":"Risposta non presente su socaf.it: da scrivere con Socaf.","b":"Servono informazioni","ga":1},{"q":"Ogni quanto vanno sostituiti i materiali di consumo?","a":"Le spazzole e i dischi abrasivi si sostituiscono prima che siano troppo consumati: l'usura eccessiva danneggia macchina e pavimento. Le lame del tergipavimento si controllano periodicamente; il filtro accanto all'elettrovalvola, se presente, ogni mese."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."}],"info":[["","Si usano in uffici, negozi, ristoranti, hotel e ospedali: puliscono ogni giorno cucine, bagni, corridoi e aree di passaggio, anche negli spazi commerciali più piccoli."]],"agganci":{"data-sub-intro":[[0,[[0,"Le lavapavimenti piccole di Socaf, compatte e leggere, sono ideali per la pulizia di aree ristrette e per tutte le tipologie di pavimenti. Le lavasciuga pavimenti piccole sono progettate per la pulizia quotidiana di uffici, hotel e ospedali."]]]],"data-sub-approf":[[0,[[0,"Come si sceglie una lavapavimenti professionale piccola"]]]]}},
    "D2 lavapavimenti/lavapavimenti-uomo-bordo": {"faq":[{"q":"Quanto dura la batteria?","a":"Dipende dal modello: con una carica completa le lavapavimenti uomo a bordo lavorano da 2 a 7 ore. Su alcuni modelli l'autonomia massima si raggiunge con la modalità ECO. Per scegliere, il dato da confrontare è quante ore al giorno deve lavorare la macchina."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Dipende dal modello: la produttività teorica delle lavapavimenti uomo a bordo va da 3.000 a 10.980 m²/h."},{"q":"Serve un'abilitazione per usarla?","a":"Per la LA 1020-110 B non serve nessuna formazione."},{"q":"Ogni quanto vanno sostituiti i materiali di consumo?","a":"Le spazzole e i dischi abrasivi si sostituiscono prima che siano troppo consumati: l'usura eccessiva danneggia macchina e pavimento. Le lame del tergipavimento si controllano periodicamente; il filtro accanto all'elettrovalvola, se presente, ogni mese."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."}],"info":[["","Si usano su grandi superfici interne, anche in spazi congestionati."]],"agganci":{"data-sub-intro":[[0,[[0,"Le lavapavimenti uomo a bordo di Socaf sono lavasciuga pavimenti che possono essere utilizzate in tutte le situazioni di lavaggio e di asciugatura quotidiana. Le lavapavimenti uomo a bordo dispongono di un sistema che consente di regolare con facilità il flusso dell'acqua, del detergente e la pressione sulle spazzole nei casi in cui sia richiesta una maggiore forza lavante."]]]],"data-sub-approf":[[0,[[0,"Come si sceglie una lavapavimenti industriale uomo a bordo"]]]]}},
    "D2 lavapavimenti/lavapavimenti-uomo-terra": {"faq":[{"q":"Quanto dura la batteria?","a":"Dipende dal modello e dal tipo di batteria: l'autonomia arriva fino a 4 ore sui modelli con batterie agli ioni di litio o con la modalità ECO."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Dipende dal modello: la produttività teorica delle lavapavimenti uomo a terra va da 1.215 a 3.040 m²/h."},{"q":"Come si usa una lavapavimenti?","a":"Leggi il manuale e riempi il serbatoio dell'acqua pulita, aggiungendo se necessario il detergente raccomandato dal produttore. Controlla che il serbatoio dell'acqua sporca sia vuoto, regola spazzole, velocità e pressione e avanza a velocità costante."},{"q":"Ogni quanto vanno sostituiti i materiali di consumo?","a":"Le spazzole e i dischi abrasivi si sostituiscono prima che siano troppo consumati: l'usura eccessiva danneggia macchina e pavimento. Le lame del tergipavimento si controllano periodicamente; il filtro accanto all'elettrovalvola, se presente, ogni mese."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."}],"info":[["","Puliscono interni ed esterni di hotel, ristoranti e scuole. I modelli compatti lavorano anche negli spazi angusti e ingombri; quelli a doppia spazzola affrontano grandi superfici e sporco pesante."],["","I modelli cambiano per larghezza di lavoro, numero di spazzole, tipo di batteria (ad acido, AGM o agli ioni di litio) e dotazioni. Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti giusta per la tua attività e per le tue esigenze."],["","Il filtro è lavabile; su LA 430-30 e LA 500-30 l'allestimento semplice facilita la manutenzione. Con la manutenzione programmata Socaf un tecnico viene in azienda nei giorni concordati e verifica tutte le funzioni della macchina."]],"linguette":[["Vantaggi","Struttura e sicurezza","Dove si usano","Differenze tra modelli","Manutenzione"]],"agganci":{"data-sub-intro":[[0,[[0,"Le lavapavimenti uomo a terra di Socaf sono la soluzione perfetta per la pulizia di superfici di media dimensione ad alto tasso di frequentazione. Le lavapavimenti uomo a terra sono ideali per la pulizia di interni ed esterni di hotel, ristoranti e scuole."]]]],"data-sub-approf":[[0,[[0,"Struttura e caratteristiche delle lavapavimenti uomo a terra"]]]]}},
    "D2 lavastoviglie/lavabicchieri": {"faq":[{"q":"Che differenza c'è tra lavabicchieri e lavapiatti?","a":"La lavabicchieri è compatta, con un cestello pensato per bicchieri e tazze. La lavapiatti lava piatti e stoviglie nelle cucine professionali, anche con modelli a cappottina e a cappottina doppia."},{"q":"Quanti cesti lava in un'ora?","a":"Dipende dal modello: su alcuni modelli il ciclo di lavaggio da 120 secondi arriva a 30 cesti all'ora, con 2 litri d'acqua per ciclo."},{"q":"Serve un addolcitore per l'acqua?","a":"Con acqua dura sì: l'addolcitore o l'impianto a osmosi trattano l'acqua prima che entri nella lavabicchieri."},{"q":"Quali detergenti e brillantanti usare?","a":"Dipende dall'acqua: con acque dure e molto dure si usano detergenti specifici e un brillantante per il risciacquo, con acque trattate un additivo dedicato. Il dosaggio cresce con la durezza dell'acqua."},{"q":"Chi installa la macchina e ne cura la manutenzione?","a":"I tecnici Socaf installano lavastoviglie e lavabicchieri presso il cliente, ne curano la manutenzione, anche programmata, e tarano i dosatori di detergente e brillantante."}],"linguette":[["Cosa sono","Acqua e detergenti","Dove si usano"]],"approfondimenti":null},
    "D2 lavastoviglie/lavaoggetti": {"faq":[{"q":"Che differenza c'è tra lavaoggetti e lavapiatti?","a":"La lavapiatti lava piatti, bicchieri e stoviglie. La lavaoggetti, o lavapentole, lava pentole, teglie e utensili, anche con sporco incrostato. Il dosaggio del detergente è più alto: con lo stesso prodotto, da 1,1 a 2 g/L contro 0,8-1,2 g/L, secondo la durezza dell'acqua."},null,{"q":"Serve l'ammollo prima del lavaggio?","a":"Con lo sporco incrostato o essiccato sì: 10 minuti in acqua calda, a 40-50 °C, con un detergente sgrassante a bassa schiuma, poi il lavaggio in lavaoggetti."},{"q":"Quali detergenti usare con acque dure?","a":"Detergenti specifici per acque dure e molto dure, in polvere o liquidi, dosati con dosatori automatici nella vasca di lavaggio, a 45-60 °C. Il dosaggio cresce con la durezza dell'acqua."},{"q":"Chi installa la macchina e ne cura la manutenzione?","a":"I tecnici Socaf installano impianti industriali per le cucine e fanno assistenza alle lavastoviglie presso il cliente, con piani di manutenzione programmata. I dosatori automatici dei detergenti vanno installati da personale tecnico qualificato."}],"linguette":[["Cosa sono","Ammollo e lavaggio","Dove si usano"]],"approfondimenti":null},
    "D2 lavastoviglie/lavapiatti": {"faq":[{"q":"Quando conviene una lavapiatti a cappottina?","a":"Quando si lavano oggetti alti: ci sono modelli a cappottina progettati per elevate altezze di carico, disponibili anche con la funzione PowerWash per lavare pentole e oggetti ingombranti."},null,null,{"q":"Quali detergenti e brillantanti servono?","a":"Dipende dall'acqua: con acque dure e molto dure si usano detergenti specifici e un brillantante per il risciacquo, con acque trattate un additivo dedicato. Il dosaggio cresce con la durezza dell'acqua."},{"q":"Chi installa la macchina e regola i dosatori?","a":"I tecnici Socaf installano la macchina, tarano i sistemi di dosaggio del detergente e del brillantante e formano gli operatori. Socaf offre anche piani di manutenzione programmata."}],"linguette":[["Cosa sono","Acqua e detergenti","Dove si usano"]],"approfondimenti":null},
    "D2 lavastoviglie/lavastoviglie-a-traino": {"faq":[null,null,null,{"q":"Quali detergenti e brillantanti usare?","a":"Dipende dall'acqua: con acque dure e molto dure si usano detergenti specifici e un brillantante per il risciacquo, con acque trattate un additivo dedicato. Il dosaggio cresce con la durezza dell'acqua."},{"q":"Che assistenza è compresa?","a":"Con il noleggio, a breve e a lungo termine, l'assistenza tecnica è inclusa. Per i guasti i tecnici Socaf intervengono entro 48 ore dalla chiamata, con ricambi originali, e offrono piani di manutenzione programmata."}],"linguette":[["Cosa sono","Acqua e detergenti","Dove si usano"]],"agganci":{"data-sub-intro":[[0,[],1]]},"approfondimenti":null},
    "D2 lavastoviglie/trattamento-acqua": {"faq":[{"q":"Quando serve un addolcitore?","a":"Quando l'acqua della zona è dura. L'acqua dura lascia patine su stoviglie, bicchieri e vetreria e richiede più detergente: addolcitori e impianti a osmosi la trattano prima che entri in lavastoviglie e lavabicchieri."},null,null,{"q":"Il trattamento acqua cambia il dosaggio del detergente?","a":"Sì. Il dosaggio del detergente dipende dalla durezza dell'acqua. Con lo stesso detergente si va, per esempio, da 0,8 g/L con acqua dolce (0-15 °F) a 1,2 g/L con acqua dura (oltre 25 °F). Con acque trattate, nel risciacquo si usa un additivo specifico."},null],"linguette":[["Cosa sono","Quale sistema","Dove si usano"]],"approfondimenti":null},
    "D2 lavatrici/essiccatoi": {"faq":[null,{"q":"Cos'è un essiccatoio a pompa di calore?","a":"È un essiccatoio a basso consumo: la tecnologia a pompa di calore (Heat Pump) riduce i consumi di energia fino al 60% rispetto ai modelli tradizionali."},{"q":"Rovinano i tessuti?","a":"Dipende dal modello: su alcuni il calore si distribuisce in modo uniforme e il cestello ha i fori con bordo rialzato, che evitano il contatto della biancheria con spigoli vivi."},{"q":"Che manutenzione richiedono?","a":"Dipende dal modello: su alcuni il filtro è autopulente e il ventilatore richiede una manutenzione minima. Socaf offre anche piani di manutenzione programmata."},{"q":"Conviene comprarlo o noleggiarlo?","a":"Dipende da quanto usi la macchina. Socaf vende e noleggia lavatrici ed essiccatoi: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."}],"info":[["","Gli essiccatoi professionali asciugano i capi con un flusso d'aria calda che attraversa la biancheria. Alcuni modelli hanno il controllo dell'umidità, programmi predefiniti o personalizzabili e il cestello in acciaio inox."],["","Con Socaf non scegli mai da solo: un consulente valuta con te l'essiccatoio giusto per la tua attività e per le tue esigenze."],["","In hotel, lavanderie professionali e centri di cura."]],"agganci":{"data-sub-intro":[[0,[[0,"Gli essiccatoi professionali Socaf riducono il tempo di asciugatura e le pieghe sui capi, che escono asciutti, soffici e pronti da utilizzare."]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un essiccatoio professionale"]]]]},"approfondimenti":null},
    "D2 lavatrici/fx": {"faq":[null,{"q":"Che cos'è il sistema EcoPower?","a":"È il sistema integrato in tutte le lavatrici della serie FX che ottimizza l'uso di acqua ed energia e riduce i consumi e i costi operativi."},{"q":"I cicli sono programmabili?","a":"Su alcuni modelli sì: il pannello di controllo programmabile adatta i cicli di lavaggio al tipo di tessuto e alle esigenze del carico."},{"q":"Serve fissarla a pavimento?","a":"No: le lavatrici centrifughe free-standing si installano senza nessun ancoraggio a pavimento, e i sistemi di bilanciamento riducono vibrazioni e rumore."},{"q":"Conviene comprarla o noleggiarla?","a":"Dipende da quanto usi la macchina. Socaf vende e noleggia lavatrici ed essiccatoi: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."}],"info":[["","Sono lavatrici centrifughe professionali; alcuni modelli hanno tamburo in acciaio inox e centrifuga ad alta velocità, che riduce i tempi di asciugatura."],["","Con Socaf non scegli mai da solo: un consulente valuta con te la lavatrice giusta per la tua attività e per le tue esigenze."],["","Nelle lavanderie industriali e nelle strutture Ho.Re.Ca.: alberghi, ristoranti, catering e bar."]],"agganci":{"data-sub-intro":[[0,[[0,"Le lavatrici professionali FX integrano il sistema EcoPower, che ottimizza l'uso di acqua ed energia. Alcuni modelli hanno cicli programmabili e centrifuga ad alta velocità."]]]],"data-sub-approf":[[0,[[0,"Come si sceglie una lavatrice professionale FX"]]]]},"approfondimenti":null},
    "D2 lavatrici/lavacentrifughe": {"faq":[null,{"q":"A cosa serve la centrifuga ad alta velocità?","a":"A ridurre i tempi di asciugatura: alcuni modelli arrivano a 1.000 giri/min, con un fattore di oltre 350-400 G."},{"q":"Serve fissarla a pavimento?","a":"Dipende dal modello: alcuni sono free-standing e non hanno bisogno di nessun ancoraggio."},{"q":"Richiedono molta manutenzione?","a":"No: sono progettate per una manutenzione ridotta. Socaf offre comunque piani di manutenzione programmata e assistenza presso il cliente."},{"q":"Conviene comprarla o noleggiarla?","a":"Dipende da quanto usi la macchina. Socaf vende e noleggia lavatrici ed essiccatoi: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."}],"info":[["","Sono lavatrici centrifughe industriali: ottimizzano l'uso di acqua, energia e prodotti chimici e si programmano in modo semplice."],["","Con Socaf non scegli mai da solo: un consulente valuta con te la lavacentrifuga giusta per la tua attività e per le tue esigenze."],["","Nelle lavanderie industriali e nelle strutture Ho.Re.Ca.: alberghi, ristoranti, catering e bar."]],"agganci":{"data-sub-intro":[[0,[[0,"Le lavacentrifughe professionali Socaf lavano e centrifugano la biancheria."]]]],"data-sub-approf":[[0,[[0,"Come si sceglie una lavacentrifuga professionale"]]]]},"approfondimenti":null},
    "D2 lavatrici/small-pro": {"faq":[null,null,null,{"q":"Ogni quanto vanno sostituiti i materiali di consumo?","a":"Risposta non presente su socaf.it: da scrivere con Socaf.","b":"Servono informazioni","ga":1},{"q":"Conviene comprarlo o noleggiarlo?","a":"Dipende da quanto usi la macchina. Socaf vende e noleggia lavatrici ed essiccatoi: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."}],"info":[["Servono informazioni","Su socaf.it non c'è un testo per « Cosa sono ».",1],["","Con Socaf non scegli mai da solo: un consulente valuta con te l'essiccatoio giusto per la tua attività e per le tue esigenze."],["Servono informazioni","Su socaf.it non c'è un testo per « Dove si usano ».",1]],"agganci":{"data-sub-h1":[[0,[],1]],"data-sub-intro":[[0,[],1]],"data-sub-approf":[[0,[],1]]},"approfondimenti":null},
    "D2 robot/robot-lavapavimenti": {"faq":[{"q":"Quanto dura la batteria?","a":"Dipende dal modello e dal tipo di lavoro: si va da 3 ore in lavaggio a 18 ore in spazzamento, e la ricarica richiede da 2 a 5 ore. Per scegliere, il dato da confrontare è la durata del turno di pulizia."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Dipende dal modello: si va da 400 a 2.500 m²/h, e il modello più grande pulisce fino a 10.000 m² per turno di lavoro. Per scegliere, il dato da confrontare è la superficie da pulire in ogni turno."},{"q":"Come si programma?","a":"Dal pannello a bordo macchina, con una programmazione semplice. Si regolano pressione e rotazione delle spazzole, quantità d'acqua e velocità di avanzamento, e il robot lavora sia in automatico sia in manuale. Su alcuni modelli la pulizia si controlla anche da remoto, con un'app."},{"q":"Riconoscono gli ostacoli?","a":"Sì: LiDAR, telecamere di profondità 3D e sensori anticollisione riconoscono gli ostacoli e il robot li evita. Alcuni modelli rilevano ostacoli a partire da 20 mm di altezza e riconoscono anche i tipi di pavimento e le macchie di sporco."},null],"info":[["","I modelli per le grandi superfici lavorano su aree oltre i 1.000 m², pulite spesso e con molto traffico pedonale: ospedali, industrie, logistica, scuole, aeroporti, retail e centri commerciali. I modelli compatti puliscono ambienti piccoli e medi, anche negli spazi ristretti e lungo i bordi."],["","I modelli si differenziano per dimensioni, larghezza di lavoro e capacità dei serbatoi: i più compatti sono pensati per gli spazi ristretti, i più grandi per l'uso industriale. Con Socaf non scegli mai da solo: un consulente valuta con te il robot giusto per la tua attività e per le tue esigenze."],["","Con la manutenzione programmata Socaf, un tecnico viene in azienda nel giorno programmato e verifica tutte le funzioni del robot. PHANTAS si collega da solo a una piattaforma cloud, che gli invia gli aggiornamenti software e ne fa la diagnostica da remoto."]],"linguette":[["Cosa sono","Vantaggi","Dove si usano","Differenze tra modelli","Manutenzione"]],"agganci":{"data-sub-crumb":[[0,[[0,"Robot lavapavimenti"]]]],"data-sub-intro":[[0,[[0,"I robot lavapavimenti Socaf lavorano in ambienti trafficati grazie ai sensori; l'ultima generazione anche su pavimenti molto sporchi."]]]],"data-sub-h2":[[0,[[0,"I robot lavapavimenti"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un robot lavapavimenti professionale"]]]]},"approfondimenti":["Due supporti a CR 700: i robot lavapavimenti","I robot Socaf: la pulizia ai tempi dell’industria 4.0",null]},
    "D2 robot/robot-spazzatrici": {"faq":[{"q":"Quanto dura la batteria?","a":"Da 4 a 8 ore con una carica. Il robot spazzatrice ha una batteria LFP e una docking station per la ricarica autonoma, che gli permette di lavorare 24 ore su 24, 7 giorni su 7."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Fino a 3.240 m² all'ora: è l'efficienza di pulizia teorica, con una larghezza di pulizia di 750 mm."},{"q":"Conviene comprarlo o noleggiarlo?","a":"Dipende da quanto usi la macchina. Socaf vende e noleggia i robot: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."},{"q":"Puliscono anche lungo i muri?","a":"Sì: la pulizia arriva a filo muro, lungo i bordi. Il robot si orienta da solo con il LiDAR 3D, che mappa l'ambiente."},{"q":"Trattengono le polveri sottili?","a":"Sì: il filtraggio HEPA trattiene le polveri fini e il cestino raccoglie fino a 45 litri di rifiuti."}],"info":[["","Socaf valuta l'area, il tipo e la quantità di sporco e il tempo di utilizzo, poi conferma la scelta con un sopralluogo e un test in azienda. Con Socaf non scegli mai da solo: un consulente valuta con te il robot spazzatrice giusto per la tua attività e per le tue esigenze."],["","Si usano in magazzini, fabbriche e strutture di grandi dimensioni. La BEETLE lavora anche con scarsa illuminazione, in aree con attività frequenti e in vasti spazi aperti."]],"agganci":{"data-sub-crumb":[[0,[[0,"Robot spazzatrici"]]]],"data-sub-intro":[[0,[[0,"I robot spazzatrici Socaf spazzano e aspirano da soli le grandi superfici industriali: magazzini, fabbriche e grandi strutture."]]]],"data-sub-h2":[[0,[[0,"I robot spazzatrici"]]]],"data-sub-approf":[[0,[[0,"Come si sceglie un robot spazzatrice industriale"]]]]},"approfondimenti":["I robot Socaf: la pulizia ai tempi dell’industria 4.0",null,null]},
    "D2 spazzatrici/spazzatrici-stradali": {"faq":[{"q":"Quanto dura la batteria?","a":"Dipende dall'alimentazione. I modelli elettrici lavorano da 8 a 10 ore con una carica; i modelli diesel funzionano senza batteria. Per scegliere, il dato da confrontare è quante ore al giorno deve lavorare la macchina."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Risposta non presente su socaf.it: da scrivere con Socaf.","b":"Servono informazioni","ga":1},{"q":"Serve un'abilitazione per usarla?","a":"Risposta non presente su socaf.it: da scrivere con Socaf.","b":"Servono informazioni","ga":1},{"q":"Ogni quanto vanno sostituiti i materiali di consumo?","a":"Le spazzole si sostituiscono quando sono usurate e il filtro d'aspirazione quando è sporco o intasato, seguendo il piano di manutenzione del produttore."},{"q":"Conviene usata o nuova?","a":"Dipende da quanto usi la macchina. La spazzatrice usata conviene per usi regolari ma non intensivi, quando vuoi contenere l'investimento iniziale. Le spazzatrici usate Socaf sono controllate e ricondizionate e sono garantite da 3 a 12 mesi."}],"agganci":{"data-sub-intro":[[0,[[0,"Le spazzatrici stradali di Socaf rappresentano un elemento fondamentale nell'ambito dell'igiene urbana e nella manutenzione delle strade: sono macchine multiuso da esterno, utilizzabili in qualsiasi stagione, versatili, comode da manovrare e affidabili."]]]],"data-sub-approf":[[0,[[0,"Spazzatrici stradali: caratteristiche"]]]]},"approfondimenti":["Spazzatrici stradali MACRO M40: la risposta in pulizia stradale","Anche l’aria di città è più pulita grazie alle spazzatrici stradali","Manutenzione delle spazzatrici in 10 regole d’oro"]},
    "D2 spazzatrici/spazzatrici-uomo-bordo": {"faq":[{"q":"Quanto dura la batteria?","a":"Dipende dall'alimentazione. Sui modelli a batteria le schede indicano da 4 a 5 ore di lavoro continuato con una carica; ci sono anche modelli diesel. Per scegliere, il dato da confrontare è quante ore al giorno deve lavorare la macchina."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Dipende dal modello: si va da 5.500 a 28.000 m²/h. I valori più alti sono dei modelli diesel; per scegliere, il dato da confrontare è la superficie da spazzare ogni giorno."},{"q":"Serve un'abilitazione per usarla?","a":"Risposta non presente su socaf.it: da scrivere con Socaf.","b":"Servono informazioni","ga":1},{"q":"Ogni quanto vanno sostituiti i materiali di consumo?","a":"Le spazzole si sostituiscono quando sono usurate e il filtro d'aspirazione quando è sporco o intasato, seguendo il piano di manutenzione del produttore. Sui modelli con carico anteriore gli intervalli di sostituzione della spazzola centrale sono più lunghi."},{"q":"Conviene usata o nuova?","a":"Dipende da quanto usi la macchina. La spazzatrice usata conviene per usi regolari ma non intensivi, quando vuoi contenere l'investimento iniziale. Le spazzatrici usate Socaf sono controllate e ricondizionate e sono garantite da 3 a 12 mesi."}],"agganci":{"data-sub-intro":[[0,[[0,"Nell'ambito dell'evoluzione costante delle tecnologie per il miglioramento delle operazioni di pulizia e igiene urbana, le spazzatrici con uomo a bordo rappresentano un passo avanti significativo. Queste macchine, dotate di avanzate caratteristiche e capacità, stanno rivoluzionando il modo in cui le città affrontano le sfide legate alla pulizia delle strade e degli spazi pubblici."]]]],"data-sub-approf":[[0,[[0,"Motoscope industriali uomo a bordo: caratteristiche"]]]]},"approfondimenti":["Motoscopa industriale: guida completa","Motoscope manuali e uomo a bordo: qual è la differenza?","Come scegliere una spazzatrice industriale: caratteristiche principali"]},
    "D2 spazzatrici/spazzatrici-uomo-terra": {"faq":[{"q":"Quanto dura la batteria?","a":"Dipende dal modello: la spazzatrice manuale lavora senza batteria, mentre i modelli elettrici funzionano a batteria."},{"q":"Che superficie riesce a pulire in un'ora?","a":"Dipende dal modello: si va da 2.345 a 3.150 m²/h. I valori più alti sono dei modelli elettrici, pensati per gli ambienti medi e medio-grandi; per scegliere, il dato da confrontare è la superficie da spazzare ogni giorno."},{"q":"Serve un'abilitazione per usarla?","a":"Risposta non presente su socaf.it: da scrivere con Socaf.","b":"Servono informazioni","ga":1},{"q":"Ogni quanto vanno sostituiti i materiali di consumo?","a":"Le spazzole si sostituiscono quando sono usurate e il filtro d'aspirazione quando è sporco o intasato, seguendo il piano di manutenzione del produttore."},{"q":"Conviene usata o nuova?","a":"Dipende da quanto usi la macchina. La spazzatrice usata conviene per usi regolari ma non intensivi, quando vuoi contenere l'investimento iniziale. Le spazzatrici usate Socaf sono controllate e ricondizionate e sono garantite da 3 a 12 mesi."}],"agganci":{"data-sub-intro":[[0,[[0,"Le spazzatrici uomo a terra di Socaf, a batteria, benzina o diesel, sono pensate per la pulizia giornaliera di superfici medio-piccole interne ed esterne, per risparmiare tempo e fatica. Con Socaf non scegli mai da solo: un consulente valuta con te la spazzatrice giusta per la tua attività e per le tue esigenze."]]]],"data-sub-approf":[[0,[[0,"Come si sceglie una spazzatrice uomo a terra"]]]]},"approfondimenti":["Spazzatrice manuale: guida all'acquisto","Spazzatrice a spinta: pulizia professionale a portata di mano","Motoscope manuali e uomo a bordo: qual è la differenza?"]},
    "D20 /azienda/chi-siamo/": {"agganci":{"data-anim":[[0,[[9," sono un'unica azienda: tre storie, 5 sedi tra Lombardia, Veneto e Friuli."],[13,"1° gennaio 2027"],[18,""]]],[1,[[6,"5 sedi tra Lombardia, Veneto e Friuli: Bergamo, Brescia, Milano, Verona e Pordenone."],[9,"Socaf ha portato l'esperienza sulle macchine, Bottoni quella con le imprese di pulizia e negli ambienti civili e sanitari, Tecno Clean quella nell'Ho.Re.Ca."]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D20 /azienda/innovazione-tecnologica/": {"agganci":{"data-p-lede":[[0,[[0,"Un ufficio studi interno cerca nel panorama mondiale del cleaning le soluzioni tecnologiche da portare nella gamma Socaf: ogni macchina entra solo se soddisfa sei criteri di selezione."]]]]}},
    "D20 /azienda/lavora-con-noi/": {"linguette":[["Crescita condivisa","Academy","Formazione continua","Onboarding","Feedback strutturati","Idea Box","Smart Working","Sede accogliente","Attenzione al territorio","Welfare aziendale","Attività extra","Entra nel team","Tecnico riparatore","Venditore tecnico commerciale","Socaf Academy Tech","Candidati",""]],"agganci":{"data-p-lede":[[0,[[0,"In Socaf lavorano oltre 130 persone in 5 sedi tra Lombardia, Veneto e Friuli. Ognuna porta competenze, passioni e storie che arricchiscono il lavoro di ogni giorno."]]]],"data-p-if":[[1,[[14,"Acconsento a che i miei dati personali vengano utilizzati in accordo con la privacy e cookie policy. *"]]]],"data-demo-form":[[0,[[12,"Acconsento a che i miei dati personali vengano utilizzati in accordo con la privacy e cookie policy. *"]]]]}},
    "D20 /azienda/referenze/progect-srl/": {"agganci":{"data-p-crumbs":[[0,[[4,""]]]],"data-p-h1":[[0,[[0,""]]]],"data-p-if":[[0,[[2,""]]]],"data-p-corpo":[[0,[[0,""]]]]}},
    "D20 /prodotti-per-la-pulizia/bclean/": {"agganci":{"data-p-crumbs":[[0,[[4,"Bclean"]]]],"data-p-h1":[[0,[[0,"Bclean"]]]],"data-demo-form":[[0,[[18,": Bclean"]]]]}},
    "D20 /servizi/": {"agganci":{"data-p-elenco":[[0,[[2,"Per guasti e malfunzionamenti di tutte le macchine Socaf, comprese lavastoviglie e lavatrici, i nostri tecnici intervengono entro 48 ore dalla chiamata."],[6,"I nostri professionisti fanno un sopralluogo nella sede del cliente e provano macchine e prodotti sul suo sporco, per consigliare la soluzione adatta."],[10,"Finanziamento a lungo termine, leasing, canone fisso o extra sconti per il pagamento alla consegna: Socaf definisce con ogni cliente la formula adatta."],[14,"Quando acquisti una macchina nuova, Socaf valuta la tua macchina usata, la ritira e si occupa dell'eventuale rottamazione."]]]]}},
    "D20 /servizi/consulenza-tecnica/": {"agganci":{"data-p-crumbs":[[0,[[4,"Consulenza tecnica"]]]],"data-p-h1":[[0,[[0,"Consulenza tecnica"]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]],"data-demo-form":[[0,[[18,": Consulenza tecnica"]]]]}},
    "D20 /servizi/pronto-intervento/": {"agganci":{"data-p-crumbs":[[0,[[4,"Pronto intervento"]]]],"data-p-h1":[[0,[[0,"Pronto intervento"]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]],"data-demo-form":[[0,[[18,": Pronto intervento"]]]]}},
    "D20 /servizi/soluzioni-finanziarie/": {"agganci":{"data-p-crumbs":[[0,[[4,"Soluzioni finanziarie"]]]],"data-p-h1":[[0,[[0,"Soluzioni finanziarie"]]]],"data-demo-form":[[0,[[18,": Soluzioni di finanziamento"]]]]}},
    "D3 altri-macchinari": {"faq":[{"q":"Come si sceglie il macchinario giusto?","a":"Si parte dal lavoro da fare: pavimenti da trattare o lucidare, pezzi da lavare in officina, moquette e tessuti, superfici da igienizzare a vapore o pannelli solari da pulire. Per le vasche lavapezzi il processo di lavaggio, ad acqua calda o fredda, manuale o meccanico, si sceglie insieme ai consulenti Socaf."},{"q":"Quali macchinari lavorano anche all'esterno?","a":"Le macchine per la pulizia dei pannelli solari lavorano all'esterno e si portano a terra o in quota, su piattaforme aeree e tetti."},{"q":"Si noleggiano?","a":"Sì: come tutte le macchine Socaf, si noleggiano a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule; consegna e manutenzione nel lungo termine."},{"q":"Esistono anche usati?","a":"Sì: Socaf propone anche questi macchinari usati, ricondizionati e garantiti da 3 a 12 mesi."},{"q":"Che assistenza è compresa?","a":"Il pronto intervento Socaf arriva entro 48 ore dalla chiamata, con officine mobili e ricambi originali. L'assistenza tecnica è inclusa in entrambe le formule di noleggio."}],"linguette":[["Monospazzole","Vasche lavapezzi","Lavamoquette e lavatappezzeria","Generatori di vapore","Pannelli solari",null]],"agganci":{"data-fam-top-title":[[0,[],1]],"data-fam-promo":[[0,[[1,"Anche usati"],[2,"Prima di entrare nel parco usato, ogni macchina viene ricondizionata in tutte le sue parti."]]]]},"approfondimenti":["Pulire con la monospazzola: cosa sapere, come utilizzarla","Come scegliere la migliore lavatappezzeria","Quanto ne sai su lavatappeti e lavatessuti?"]},
    "D3 aspiratori": {"faq":[{"q":"Quali dati tecnici guardare per scegliere un aspiratore?","a":"Contano tre dati: portata d'aria, potenza del motore e depressione. La portata si sceglie in base ai detriti da aspirare, alle dimensioni dell'ambiente e al tempo disponibile; contano anche i materiali e il fusto."},{"q":"Perché usare un aspiratore ATEX?","a":"L'aspiratore ATEX previene la formazione di fonti di innesco, come l'elettricità statica e il surriscaldamento dei motori. Serve nelle zone a rischio di esplosione: industrie petrolchimiche, raffinerie, industrie farmaceutiche e ambienti con polveri di farine, zucchero e metalli leggeri."},{"q":"Gli aspiratori industriali sono rumorosi?","a":"Dipende dal modello. Isolamento acustico e materiali fonoassorbenti riducono il rumore e rendono l'aspiratore adatto anche ad ambienti sensibili, come uffici e ospedali. Nella gamma Socaf, gli aspiratori professionali sono compatti e silenziosi."},{"q":"Conviene usato o nuovo?","a":"Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."},{"q":"Che assistenza è compresa?","a":"Nel noleggio, a breve e a lungo termine, sono comprese la formazione all'uso e l'assistenza tecnica. Il lungo termine, da 24 a 60 mesi, comprende anche consegna e manutenzione. Il pronto intervento, entro 48 ore, copre tutti gli aspiratori Socaf."}],"agganci":{"data-fam-top-title":[[0,[],1]],"data-fam-promo":[[0,[[1,"Anche usato"],[2,"Controllati e ricondizionati, gli aspiratori usati hanno l'efficacia di macchine al primo utilizzo."],[3,"Aspiratori usati"]]]]},"approfondimenti":["Come scegliere i migliori aspiratori industriali?","Per il tuo aspiratore la manutenzione si fa con 10 regole d’oro","Qual è il miglior aspirapolvere professionale?"]},
    "D3 idropulitrici": {"faq":[{"q":"Come si sceglie la dimensione giusta?","a":"Dipende dalla superficie e dalle ore di utilizzo previste: si va da modelli pensati per un utilizzo fino a 3 ore a modelli per oltre 8 ore. Superfici ampie e turni lunghi richiedono macchine più grandi; per scegliere, il dato da confrontare è per quante ore deve lavorare la macchina."},{"q":"Si usano anche all'esterno?","a":"Sì. Su facciate, muri e persiane si usano le idropulitrici ad acqua calda per pulizia esterna. Dove manca l'alimentazione elettrica, come nei cantieri, lavorano i modelli con motore a scoppio; alcuni modelli elettrici funzionano all'esterno collegati a un generatore di corrente."},{"q":"Quanto costa una macchina professionale?","a":"Il costo di un'idropulitrice varia in base alle sue caratteristiche e all'uso previsto. Socaf propone esclusivamente idropulitrici di fascia alta."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."},{"q":"Che assistenza è compresa?","a":"Nel noleggio, a breve e a lungo termine, sono comprese la formazione all'uso e l'assistenza tecnica. Il lungo termine, da 24 a 60 mesi, comprende anche consegna e manutenzione. Il pronto intervento, entro 48 ore, copre tutte le idropulitrici Socaf."}],"agganci":{"data-fam-top-title":[[0,[],1]],"data-fam-promo":[[0,[[6,"Le idropulitrici usate Socaf sono controllate, ricondizionate in ogni parte e in pronta consegna."]]]]},"approfondimenti":["Come scegliere una idropulitrice: 5 caratteristiche che fanno la differenza","Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro","Idropulitrici ad alta pressione: perché sceglierle"]},
    "D3 lavapavimenti": {"faq":[{"q":"Batteria o cavo elettrico?","a":"Dipende da dove lavori. A batteria la lavapavimenti lavora per diverse ore senza cavo né prese ed è adatta agli spazi estesi. A cavo è collegata alla rete elettrica e ha un'alimentazione continua per i lavori prolungati vicino a una presa."},{"q":"Si usano anche all'esterno?","a":"Sì. Le uomo a terra puliscono interni ed esterni di hotel, ristoranti e scuole; le combinate lavorano dai piccoli spazi interni alle ampie aree esterne. Alcune uomo a bordo montano sistemi di spazzamento e raccolta dei rifiuti per le aree esterne."},{"q":"Quali prodotti chimici si usano?","a":"Si usano detergenti specifici per lavapavimenti, tra cui alcalini e acidi, sgrassanti e disinfettanti, secondo le istruzioni del produttore e le normative di sicurezza. Nel catalogo Socaf ci sono sgrassanti alcalini e disincrostanti acidi adatti alla lavasciuga."},{"q":"Conviene usata o nuova?","a":"Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."},{"q":"Che assistenza è compresa?","a":"Nel noleggio, a breve e a lungo termine, sono comprese la formazione all'uso e l'assistenza tecnica. Il lungo termine, da 24 a 60 mesi, comprende anche consegna e manutenzione. Il pronto intervento, entro 48 ore, copre tutte le lavapavimenti Socaf."}],"agganci":{"data-fam-intro":[[0,[[0,"Le lavapavimenti Socaf aspirano i liquidi e lasciano il pavimento asciutto e pulito in una sola passata. Sono macchine professionali progettate per grandi superfici, come magazzini, fabbriche, centri commerciali e altri ambienti industriali: silenziose, efficaci e veloci. Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti giusta per la tua attività e per le tue esigenze."]]]],"data-fam-top-title":[[0,[],1]],"data-fam-promo":[[0,[[6,"Prima di far parte del parco usato, le lavapavimenti vengono ricondizionate in tutte le loro parti."]]]]}},
    "D3 lavastoviglie": {"faq":[{"q":"Che differenza c'è tra lavabicchieri e lavapiatti?","a":"La lavabicchieri è compatta, con un cestello pensato per bicchieri e tazze. Tra le lavapiatti ci sono modelli a cappottina con un'altezza di passaggio fino a 56 cm e versioni con PowerWash per pentole e oggetti ingombranti."},{"q":"Serve un sistema di trattamento dell'acqua?","a":"Dipende dall'acqua della zona. L'acqua dura lascia patine su stoviglie, bicchieri e vetreria e richiede più detergente: addolcitori e impianti a osmosi la trattano prima che entri in lavastoviglie e lavabicchieri."},null,{"q":"Le lavastoviglie professionali si noleggiano?","a":"Sì: come tutte le macchine Socaf, si noleggiano a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule; consegna e manutenzione nel lungo termine."},{"q":"Che assistenza è compresa?","a":"Presso il tuo locale i tecnici Socaf installano lavastoviglie e lavabicchieri, ne curano la manutenzione e tarano i dosatori di detergente e brillantante. Formano gli operatori e garantiscono il pronto intervento entro 48 ore dalla chiamata."}],"linguette":[["Cosa sono",null,"Tipi a confronto","Per quali ambienti",null,"Manutenzione"]],"agganci":{"data-fam-top-title":[[0,[],1]]},"approfondimenti":null},
    "D3 lavatrici": {"faq":[{"q":"Come si sceglie la dimensione giusta?","a":"Dipende dai volumi di lavaggio. Con Socaf non scegli mai da solo: un consulente valuta con te la lavatrice giusta per la tua attività e per le tue esigenze."},{"q":"Serve fissarla a pavimento?","a":"Per i modelli free-standing no: si installano senza ancoraggio a pavimento, e i sistemi di bilanciamento riducono vibrazioni e rumore."},{"q":"Consumano molta acqua ed energia?","a":"No: le lavatrici con sistema EcoPower ottimizzano l'uso di acqua ed energia, e gli essiccatoi a pompa di calore riducono i consumi fino al 60% rispetto ai modelli tradizionali."},{"q":"Conviene comprarla o noleggiarla?","a":"Si acquistano o si noleggiano: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Con Socaf non scegli mai da solo: un consulente valuta con te la formula giusta per la tua attività e per le tue esigenze."},{"q":"Che assistenza è compresa?","a":"Il pronto intervento Socaf arriva entro 48 ore dalla chiamata, con officine mobili e ricambi originali. I nostri tecnici intervengono sulle lavatrici direttamente presso i clienti; nel noleggio l'assistenza tecnica è inclusa in entrambe le formule."}],"info":[["","Le lavatrici professionali lavano i tessuti in profondità, con un'azione delicata, e rimuovono le macchie più ostinate. Gli essiccatoi uniscono efficienza energetica e prestazioni: riducono i tempi di asciugatura e le pieghe sui capi."],["","Con Socaf non scegli mai da solo: un consulente valuta con te la lavatrice giusta per la tua attività e per le tue esigenze."],["","Le lavatrici professionali lavano i tessuti con cicli programmabili e centrifughe ad alta velocità, fino a 1.200 giri/min. Le lavacentrifughe industriali sono free-standing, senza fissaggio a pavimento, e su alcuni modelli un fattore di oltre 350-400 G riduce i tempi di asciugatura. Gli essiccatoi asciugano i capi con un flusso d'aria calda e il controllo dell'umidità; i modelli a pompa di calore riducono i consumi di energia fino al 60% rispetto ai modelli tradizionali."],["","Lavatrici ed essiccatoi professionali si usano nelle lavanderie industriali, nel settore Ho.Re.Ca. (hotel, ristoranti e catering) e negli ambienti sanitari."],["","Per il settore Ho.Re.Ca. Socaf offre una consulenza continua per ottimizzare i processi di lavaggio, ridurre i costi operativi e migliorare l'efficienza energetica."],["","Per il settore Ho.Re.Ca., Socaf offre piani di manutenzione programmata su lavatrici industriali, per prevenire guasti, migliorare le prestazioni e ridurre i consumi energetici. Gli interventi si fanno con ricambi originali e strumenti diagnostici."]],"linguette":[["Cosa sono","Consulenza","Tipi a confronto","Per quali ambienti","Consumi e costi","Manutenzione"]],"agganci":{"data-fam-intro":[[0,[[0,"Socaf è partner tecnico delle lavanderie industriali: fornisce lavatrici, lavacentrifughe ed essiccatoi professionali, in vendita e a noleggio, con attrezzature e prodotti, installa gli impianti e fa assistenza sulle macchine presso i clienti."]]]],"data-fam-top-title":[[0,[],1]]},"approfondimenti":null},
    "D3 macchine-del-ghiaccio": {"faq":[{"q":"Come si sceglie la dimensione giusta?","a":"Dipende da quanto ghiaccio serve ogni giorno e da quanto ne va tenuto di scorta per i picchi. Ci sono modelli compatti da 20 kg di ghiaccio al giorno, con 6 kg di stoccaggio, e modelli da 100 kg in 24 ore, con 15 kg di stoccaggio."},{"q":"Si installano anche all'esterno?","a":"Risposta non presente su socaf.it: da scrivere con Socaf.","b":"Servono informazioni","ga":1},null,{"q":"Conviene comprarla o noleggiarla?","a":"Le macchine del ghiaccio si acquistano o si noleggiano: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule; consegna e manutenzione nel lungo termine."},{"q":"Che assistenza è compresa?","a":"Il pronto intervento Socaf arriva entro 48 ore dalla chiamata, con officine mobili e ricambi originali. L'assistenza tecnica è inclusa in entrambe le formule di noleggio."}],"info":[["Servono informazioni","Elenco dei prodotti di questa famiglia: da fornire.",1],["","Il fabbricatore di ghiaccio CP 20.6 è una macchina professionale per la produzione continua di ghiaccio: i cubetti sono compatti, cristallini e puri e rinfrescano le bevande senza alterarne il gusto."],["","Il CP 20.6 produce fino a 20 kg di ghiaccio al giorno e ne conserva fino a 6 kg, per gestire i picchi di richiesta. Il raffreddamento ad aria o ad acqua permette un funzionamento costante anche in condizioni ambientali difficili; l'interfaccia è semplice e il design compatto ne consente l'installazione anche in spazi ristretti."],["Servono informazioni","Su socaf.it non c'è un testo per « Differenze tra i tipi ».",1],["","Il CP 20.6 è progettato per ambienti come bar, ristoranti, hotel e locali con alti volumi di lavoro."],0,["","Il CP 20.6 è in acciaio inossidabile AISI 304, resistente alla corrosione e facile da pulire. Il sistema di autodiagnosi monitora il funzionamento e riduce i tempi di manutenzione."]],"linguette":[["Cosa sono","Dati tecnici","Differenze tra i tipi","Per quali ambienti",null,"Manutenzione"]],"approfondimenti":null},
    "D3 robot": {"faq":[{"q":"Come si sceglie la dimensione giusta?","a":"Dipende dalla superficie da pulire in ogni turno. Alcuni modelli sono per ambienti piccoli e medi, corridoi stretti o piccole aree; altri puliscono fino a 10.000 m² per turno. Per magazzini, fabbriche e grandi strutture c'è il robot spazzatrice."},{"q":"Lavorano anche quando l'azienda è chiusa?","a":"Sì: la pulizia si programma negli orari in cui il personale non è presente. I modelli con base di ricarica si ricaricano da soli; il robot spazzatrice copre oltre 40.000 m² in una sola notte."},{"q":"Si noleggiano?","a":"Sì: come tutte le macchine Socaf, i robot si noleggiano a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule; consegna e manutenzione nel lungo termine."},{"q":"Consumano molta acqua?","a":"No: i modelli ECOBOT filtrano e riciclano l'acqua di lavaggio. Con un uso quotidiano il sistema di riciclo fa risparmiare fino a 4.000 litri d'acqua al mese con l'ECOBOT 50 PRO e fino a 6.000 con l'ECOBOT 75."},{"q":"Che assistenza è compresa?","a":"Il pronto intervento Socaf arriva entro 48 ore dalla chiamata, con officine mobili e ricambi originali. Con la manutenzione programmata un tecnico viene in azienda nel giorno concordato, verifica il robot e istruisce l'operatore."}],"linguette":[["Perché un robot","Attività strategiche","Immagine e impieghi","Programmazione e sicurezza","PHANTAS all-in-one",null]],"agganci":{"data-fam-approf":[[0,[[0,"Vantaggi dei robot per la pulizia industriale"]]]],"data-fam-top-title":[[0,[],1]]},"approfondimenti":["I robot Socaf: la pulizia ai tempi dell’industria 4.0","Due supporti a CR 700: i robot lavapavimenti",null]},
    "D3 spazzatrici": {"faq":[{"q":"Come si sceglie la dimensione giusta?","a":"Dipende dall'area da pulire, che incide sulla larghezza di lavoro. Le uomo a terra sono pensate per superfici medio-piccole, interne ed esterne; le uomo a bordo per ambienti medio-grandi; le stradali per strade e spazi pubblici."},{"q":"Si usano anche all'esterno?","a":"Sì: le spazzatrici e le motoscope Socaf sono adatte a ogni tipo di pavimentazione, interna ed esterna. Le stradali sono macchine multiuso da esterno, utilizzabili in qualsiasi stagione."},{"q":"Quanto costa una macchina professionale?","a":"Il prezzo varia in base alle specifiche del modello. Vanno considerate anche la qualità e le esigenze d'impiego e, oltre all'acquisto, i costi di manutenzione, assistenza e ricambi."},{"q":"Conviene usata o nuova?","a":"Dipende da quanto usi la macchina. La spazzatrice usata conviene per usi regolari ma non intensivi, quando vuoi contenere l'investimento iniziale. Le spazzatrici usate Socaf sono controllate e ricondizionate e sono garantite da 3 a 12 mesi."},{"q":"Che assistenza è compresa?","a":"Nel noleggio, a breve e a lungo termine, sono comprese la formazione all'uso e l'assistenza tecnica. Il lungo termine, da 24 a 60 mesi, comprende anche consegna e manutenzione. Il pronto intervento, entro 48 ore, copre tutte le spazzatrici Socaf."}],"agganci":{"data-fam-approf":[[0,[[0,"Caratteristiche delle spazzatrici industriali"]]]],"data-fam-top-title":[[0,[],1]],"data-fam-promo":[[0,[[6,"Prima di entrare a far parte dell'usato Socaf, le spazzatrici sono controllate e ricondizionate."]]]]},"approfondimenti":["Come scegliere una spazzatrice industriale: caratteristiche principali","Manutenzione delle spazzatrici in 10 regole d’oro","Una spazzatrice per ogni ambiente: sfida accettata"]},
    "D4 ": {"faq":[{"q":"Qual è la durata minima di noleggio?","a":"La durata minima è di 1 giorno: il noleggio a breve termine va da 1 giorno a 6 mesi. Il noleggio a lungo termine dura da 24 a 60 mesi."},{"q":"La manutenzione è compresa nel canone?","a":"Sì, nel noleggio a lungo termine, da 24 a 60 mesi: la manutenzione è inclusa nel contratto. L'assistenza tecnica, con i materiali di consumo, è inclusa anche nel noleggio a breve termine."},{"q":"La consegna è compresa nel noleggio?","a":"Sì, nel noleggio a lungo termine: la consegna della macchina è compresa nel contratto, insieme a formazione all'uso, assistenza e manutenzione."},{"q":"E se la macchina si guasta durante il noleggio?","a":"Socaf interviene con il pronto intervento: i tecnici specializzati arrivano sul posto entro 48 ore dalla chiamata."},{"q":"Quali macchine si noleggiano?","a":"Tutte le macchine Socaf: lavapavimenti, spazzatrici, idropulitrici, aspiratori, lavatrici, lavastoviglie e le altre famiglie del catalogo, a breve o a lungo termine."}],"agganci":{"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D5 idropulitrici": {"faq":[{"q":"Posso provare un'idropulitrice prima di comprarla?","a":"Sì: con il noleggio provi l'idropulitrice e le sue funzioni prima di impegnarti in un acquisto. È utile quando non conosci ancora il modello o la tecnologia adatta al tuo lavoro."},{"q":"Da cosa dipende il canone di noleggio?","a":"Dipende dal tipo di macchina, dalle sue dimensioni e dalla durata del noleggio. Un consulente Socaf valuta le tue esigenze e ti prepara un preventivo personalizzato."},{"q":"Chi forma gli operatori all'uso della macchina?","a":"Socaf: la formazione all'uso è compresa in entrambe le formule di noleggio ed è personalizzata."},{"q":"Le idropulitrici a noleggio sono pronte all'uso?","a":"Sì: tutte le idropulitrici a noleggio sono ben mantenute e pronte all'uso quando ne hai bisogno."}],"info":[["","Noleggio idropulitrice: perché scegliere di affittarne una? · Noleggio di macchine per la pulizia: le formule"]],"agganci":{"data-t":[[3,[[0,"Il catalogo comprende 17 idropulitrici, divise in 5 tipologie."]]]],"data-nolc":[[5,[[0,"Le idropulitrici usate sono controllate, ricondizionate e garantite da 3 a 12 mesi."]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D5 lavamoquette": {"faq":[{"q":"Cosa si pulisce con una lavamoquette?","a":"Moquette, tappeti, mobili imbottiti e ogni rivestimento in tessuto. La funzione igienizzante della lavamoquette allontana polveri e agenti dannosi per la salute."},{"q":"Da cosa dipende il canone di noleggio?","a":"Dipende dal modello, dalla sua potenza e dalle sue caratteristiche, e dalla durata del noleggio. Un consulente Socaf valuta le tue esigenze e ti prepara un preventivo personalizzato."},{"q":"Chi forma gli operatori all'uso della macchina?","a":"Socaf: la formazione all'uso è compresa in entrambe le formule di noleggio ed è personalizzata."},{"q":"Come si sceglie il detergente per la lavamoquette?","a":"In base al materiale da trattare, come lana, cotone, sintetico o tessuto delicato, e allo sporco da rimuovere, come macchie persistenti o odori. Segui sempre le indicazioni sui detergenti consigliati per la macchina."}],"info":[["","Lavamoquette: pulizia da 10 e lode · Noleggio di macchine per la pulizia: le formule"]],"agganci":{"data-t":[[3,[[0,"Le lavamoquette sono tra gli altri macchinari del catalogo."]]]],"data-nolc":[[5,[[0,"Le macchine usate Socaf sono ricondizionate e garantite da 3 a 12 mesi."]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D5 lavapavimenti": {"faq":[{"q":"Posso provare una lavapavimenti prima di comprarla?","a":"Sì: la lavapavimenti si prova gratis nel tuo ambiente di lavoro, senza obbligo d'acquisto, e il trasferimento della macchina è a carico di Socaf."},{"q":"Meglio una lavapavimenti a batteria o a cavo?","a":"Dipende da dove lavori. La lavapavimenti a batteria si muove senza cavi né prese e lavora per più ore senza ricaricare: è adatta agli spazi estesi. Quella a cavo ha alimentazione continua dalla rete ed è adatta ai lavori prolungati vicino a una presa."},{"q":"Chi forma gli operatori all'uso della macchina?","a":"Socaf: la formazione all'uso è compresa in entrambe le formule di noleggio ed è personalizzata."},{"q":"Posso prolungare il noleggio?","a":"Sì, entro la durata della formula: il noleggio a breve termine arriva fino a 6 mesi, quello a lungo termine fino a 60 mesi. A fine noleggio restituisci la lavapavimenti, senza obbligo di acquisto."}],"agganci":{"data-t":[[3,[[0,"Il catalogo comprende 23 lavapavimenti, divise in 5 tipologie."]]]],"data-nolc":[[5,[[0,"Le lavapavimenti usate sono ricondizionate e garantite da 3 a 12 mesi."]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D5 spazzatrici": {"faq":[{"q":"Posso provare una spazzatrice prima di comprarla?","a":"Sì: la spazzatrice si prova gratis nel tuo ambiente di lavoro, senza obbligo di acquisto, e il trasferimento è a carico di Socaf. Con il noleggio a breve termine provi anche modelli diversi, in base alla superficie da pulire e al tipo di residui."},{"q":"Da cosa dipende il canone di noleggio?","a":"Dipende dal tipo di macchina, dalle sue dimensioni e dalla durata del noleggio. Un consulente Socaf valuta le tue esigenze e ti prepara un preventivo personalizzato."},{"q":"Chi forma gli operatori all'uso della macchina?","a":"Socaf: la formazione all'uso è compresa in entrambe le formule di noleggio ed è personalizzata."},{"q":"Le spazzatrici a noleggio sono pronte all'uso?","a":"Sì: tutte le spazzatrici a noleggio sono ben mantenute e pronte all'uso quando ne hai bisogno."}],"info":[["","Vantaggi del noleggio di spazzatrici Socaf · Noleggio di macchine per la pulizia: le formule"]],"agganci":{"data-t":[[3,[[0,"Il catalogo comprende 19 spazzatrici, divise in 3 tipologie."]]]],"data-nolc":[[5,[[0,"Le spazzatrici usate sono controllate, ricondizionate e garantite da 3 a 12 mesi."]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D6 ": {"faq":[{"q":"Quanto dura la garanzia su una macchina usata?","a":"La garanzia delle macchine usate Socaf va da 3 a 12 mesi, a seconda della macchina."},{"q":"Cosa comprende il ricondizionamento?","a":"Ogni macchina è ricondizionata: la meccanica è controllata e, se necessario, revisionata; i materiali di consumo, come spazzole e lamine, sono verificati e sostituiti all'occorrenza; serbatoi e parti in acciaio sono riverniciati al bisogno."},{"q":"Posso verificare se il modello che mi serve è disponibile?","a":"Sì: contatta Socaf e un consulente ti aiuta a trovare nel parco usato la macchina più adatta alle tue esigenze. L'usato Socaf comprende ogni tipo di macchina."},{"q":"Posso vedere la macchina prima di comprarla?","a":"Risposta non presente su socaf.it: da scrivere con Socaf.","b":"Servono informazioni","ga":1},{"q":"Quanto vale la mia macchina usata in permuta?","a":"Dipende dalla macchina: la valutano di persona i tecnici Socaf. Con la supervalutazione dell'usato, all'acquisto di una macchina nuova Socaf ritira la vecchia, ne riconosce il valore di mercato e, se serve, si occupa della rottamazione."}],"info":[["","Nella scelta ti affiancano gli esperti Socaf in macchine usate: compili la richiesta e un consulente ti contatta."]],"agganci":{"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D7 altri-macchinari-usati": {"faq":[{"q":"Come trovo il macchinario usato adatto alla mia attività?","a":"Con Socaf non scegli mai da solo: un consulente valuta con te il macchinario usato giusto per la tua attività e per le tue esigenze."},{"q":"Socaf ritira il mio vecchio macchinario?","a":"Sì, quando acquisti una macchina nuova: con la supervalutazione dell'usato i tecnici Socaf valutano il tuo macchinario, lo ritirano e, se serve, si occupano della rottamazione."},{"q":"Si trovano i ricambi per i macchinari usati?","a":"Sì: il magazzino Socaf è sempre fornito di ricambi originali."},{"q":"Posso provare un macchinario prima di comprarlo?","a":"Sì: con il noleggio a breve termine, da 1 giorno a 6 mesi, provi il modello prima di impegnarti nell'acquisto."}],"linguette":[["Le tipologie dell'usato",null,"Usato o nuovo"]],"agganci":{"data-t":[[1,[[0,"Come trovo il macchinario usato adatto alla mia attività?"]]],[2,[[0,"Il catalogo ha 24 altri macchinari nuovi, in 7 tipologie."]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D7 aspiratori-usati": {"faq":[{"q":"Come trovo l'aspiratore usato adatto alla mia attività?","a":"Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore usato giusto per la tua attività e per le tue esigenze."},{"q":"Socaf ritira il mio vecchio aspiratore?","a":"Sì, quando acquisti una macchina nuova: con la supervalutazione dell'usato i tecnici Socaf valutano il tuo aspiratore, lo ritirano e, se serve, si occupano della rottamazione."},{"q":"Si trovano i ricambi per gli aspiratori usati?","a":"Sì: il magazzino Socaf è sempre fornito di ricambi originali e il pronto intervento arriva sul posto entro 48 ore."},{"q":"Posso provare un aspiratore prima di comprarlo?","a":"Sì: Socaf ti offre la prova gratuita dell'aspiratore direttamente nella tua azienda, senza obbligo d'acquisto. Il trasferimento della macchina è a carico di Socaf."}],"agganci":{"data-t":[[2,[[0,"Il catalogo ha 25 aspiratori nuovi, in 5 tipologie."]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D7 idropulitrici-usate": {"faq":[{"q":"Come trovo l'idropulitrice usata adatta alla mia attività?","a":"Con Socaf non scegli mai da solo: un consulente valuta con te l'idropulitrice usata giusta per la tua attività e per le tue esigenze."},{"q":"Socaf ritira la mia vecchia idropulitrice?","a":"Sì, quando acquisti una macchina nuova: con la supervalutazione dell'usato i tecnici Socaf valutano la tua idropulitrice, la ritirano e, se serve, si occupano della rottamazione."},{"q":"Si trovano i ricambi per le idropulitrici usate?","a":"Sì: il magazzino Socaf è sempre fornito di ricambi originali e il pronto intervento arriva sul posto entro 48 ore."},{"q":"Posso provare un'idropulitrice prima di comprarla?","a":"Sì: con il noleggio a breve termine, da 1 giorno a 6 mesi, provi il modello prima di impegnarti nell'acquisto."}],"agganci":{"data-t":[[1,[[0,"Come trovo l'idropulitrice usata adatta alla mia attività?"]]],[2,[[0,"Il catalogo ha 17 idropulitrici nuove, in 5 tipologie."]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D7 lavapavimenti-usate": {"faq":[{"q":"Come trovo la lavapavimenti usata adatta alla mia attività?","a":"Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti usata giusta per la tua attività e per le tue esigenze."},{"q":"Socaf ritira la mia vecchia lavapavimenti?","a":"Sì, quando acquisti una macchina nuova: con la supervalutazione dell'usato i tecnici Socaf valutano la tua lavapavimenti, la ritirano e, se serve, si occupano della rottamazione."},{"q":"Si trovano i ricambi per le lavapavimenti usate?","a":"Sì: il magazzino Socaf è sempre fornito di ricambi originali e il pronto intervento arriva sul posto entro 48 ore dalla chiamata."},{"q":"Posso provare una lavapavimenti prima di comprarla?","a":"Sì: Socaf ti offre la prova gratuita della lavapavimenti direttamente nel tuo ambiente di lavoro, senza obbligo d'acquisto. Il trasferimento della macchina è a carico di Socaf."}],"agganci":{"data-t":[[1,[[0,"Come trovo la lavapavimenti usata adatta alla mia attività?"]]],[2,[[0,"Il catalogo ha 23 lavapavimenti nuove, in 5 tipologie."]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D7 spazzatrici-usate": {"faq":[{"q":"Come trovo la spazzatrice usata adatta alla mia attività?","a":"Con Socaf non scegli mai da solo: un consulente valuta con te la spazzatrice usata giusta per la tua attività e per le tue esigenze."},{"q":"Socaf ritira la mia vecchia spazzatrice?","a":"Sì, quando acquisti una macchina nuova: con la supervalutazione dell'usato i tecnici Socaf valutano la tua spazzatrice, la ritirano e, se serve, si occupano della rottamazione."},{"q":"Si trovano i ricambi per le spazzatrici usate?","a":"Sì: il magazzino Socaf è sempre fornito di ricambi originali e il pronto intervento arriva sul posto entro 48 ore."},{"q":"Posso provare una spazzatrice prima di comprarla?","a":"Sì: con il noleggio a breve termine, da 1 giorno a 6 mesi, provi il modello prima di impegnarti nell'acquisto."}],"agganci":{"data-t":[[1,[[0,"Come trovo la spazzatrice usata adatta alla mia attività?"]]],[2,[[0,"Il catalogo ha 19 spazzatrici nuove, in 3 tipologie."]]]],"data-sedi":[[0,[[1,""],[7,""],[13,""],[19,""],[22,"info@socaf.it"],[25,""],[28,"info@socaf.it"]]]]}},
    "D8 ": {"agganci":{"data-demo-form":[[0,[[18,": Prodotti e macchine per la pulizia per settore"]]]]}},
    "D9 assistenza-sociosanitaria": {"faq":[{"q":"Quali disinfettanti si usano nelle strutture sanitarie?","a":"Nelle strutture sanitarie si usano concentrati a base di cloro: la dosatrice KALIBRA li dosa con l'acqua e il modello KALIBRA 100 controlla con precisione i PPM di cloro durante la diluizione."},{"q":"Che cosa sono i presidi medico-chirurgici?","a":"Sono disinfettanti registrati presso il Ministero della Salute: nel nome compare la sigla PMC, come in DEORNET CLOR PMC e RIFRAXSAN PMC, entrambi nel catalogo Socaf."},{"q":"Come si organizza la pulizia di una casa di riposo?","a":"Con un piano di lavoro che indica prodotti, dosaggi, frequenze e DPI, e con la formazione del personale. DEORNET CLOR PMC disinfetta pavimenti, sanitari e servizi igienici delle case di riposo; i robot spazzatrici puliscono i pavimenti in autonomia."},{"q":"Le macchine per la sanità sono disponibili a noleggio?","a":"Sì: si noleggiano tutte le macchine Socaf, a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe; nel lungo termine anche consegna e manutenzione."}],"info":[["","Pulizia negli ospedali: prevenire il rischio infezioni con le lavapavimenti · I-MOP di Socaf: regina in pulizia per il settore sanitario"]],"linguette":[["Detersione e disinfezione","Pavimenti e aspirazione","Lavanderia della struttura","Attrezzature e metodi","Igiene delle mani","Piano di lavoro"]],"agganci":{"data-t":[[0,[[0,"Le macchine per la sanità"]]],[1,[[0,"I prodotti più usati nella sanità"]],1],[3,[[0,"Approfondimenti per la sanità"]]]]}},
    "D9 edilizia-cantieri": {"faq":[{"q":"Quale aspiratore serve in cantiere?","a":"Gli aspiratori professionali, come l'AS 130-270-370, rimuovono polvere e detriti dei lavori di costruzione e ristrutturazione, anche negli interventi post-cantiere. Per carichi pesanti e continuativi, fino a 24 ore al giorno, ci sono gli aspiratori TECNOIL."},{"q":"Quali macchine servono in area ATEX?","a":"Nelle zone a rischio di esplosione servono apparecchi con la certificazione ATEX, regolamentata a livello UE. Socaf propone aspiratori certificati ATEX come DM AIREX 1/2D e MTL 201 BL, per zona 20 all'interno e zona 21 all'esterno."},{"q":"Come si puliscono i pavimenti in resina?","a":"Le motoscope industriali raccolgono detriti, polveri fini e residui di lavorazione da superfici dure come cemento, resina e asfalto. Per il lavaggio ci sono i robot lavapavimenti ECOBOT 50 PRO ed ECOBOT 75, adatti anche alla resina epossidica."},{"q":"Le macchine per il cantiere sono disponibili a noleggio?","a":"Sì: motoscope e idropulitrici, come l'idropulitrice autonoma HC PRO 10 D, si noleggiano a breve o a lungo termine. In edilizia le superfici cambiano spesso, e il noleggio evita di investire in un mezzo che rischia di diventare inadatto."}],"info":[["","Nei lavori di costruzione e ristrutturazione gli aspiratori professionali rimuovono la polvere di cantiere e i detriti e aiutano a mantenere l'ambiente di lavoro pulito e sicuro. L'AS 130-270-370 è indicato anche per gli interventi post-cantiere."],["","Le idropulitrici con motore a scoppio, a benzina o diesel, servono dove manca l'alimentazione elettrica, come nei cantieri edili. HC PRO 10 D e HC PRO 13 sono pensate per i cantieri e per lavaggi continuativi ad alta intensità."],["","Gli aspiratori TECNOIL sono adatti anche all'edilizia: aspirano polveri, trucioli e residui solidi di lavorazione, oli ed emulsioni, anche misti a fango, e lavorano con carichi pesanti e continuativi, fino a 24 ore al giorno."],["","Nelle zone a rischio di esplosione servono apparecchi certificati ATEX. L'aspiratore MTL 201 BL, certificato ATEX per zona 20 all'interno e zona 21 all'esterno, è progettato per ambienti industriali come i cementifici."],["","Per le aree di grandi dimensioni e gli ambienti difficili, come i grandi spazi esterni e i cantieri edili, c'è la spazzatrice uomo a bordo PB 180 DK."],["","In edilizia le superfici cambiano spesso: noleggiare una motoscopa evita di investire in un mezzo che nel breve termine rischia di diventare inadatto. Anche l'idropulitrice autonoma HC PRO 10 D si noleggia, a breve o a lungo termine."],["","Il migliore aspirapolvere professionale per edilizia · Motoscopa industriale: guida completa"]],"linguette":[["Polvere e detriti","Idropulitrici da cantiere","Polveri, oli, trucioli","Aree ATEX","Spazzatrici per esterni","Noleggio in cantiere"]],"agganci":{"data-t":[[1,[],1]]}},
    "D9 horeca": {"faq":[{"q":"In quanto tempo interviene l'assistenza?","a":"Entro 48 ore dalla chiamata: i tecnici del pronto intervento arrivano sul posto con le officine mobili e i ricambi originali."},null,{"q":"Le macchine sono disponibili a noleggio?","a":"Sì: si noleggiano tutte le macchine, comprese lavastoviglie e lavatrici, a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza sono incluse in entrambe; nel lungo termine anche consegna e manutenzione."},{"q":"Come si sceglie la macchina giusta?","a":"La consulenza tecnica Socaf analizza le dimensioni dell'area da lavare, il tipo di sporco e il tempo di utilizzo, poi indica la macchina e il processo adatti. La soluzione si prova direttamente nel locale del cliente."}],"info":[["","Per lavastoviglie, lavabicchieri, lavapentole e lavatrici industriali l'assistenza tecnica Socaf fa manutenzione programmata per prevenire i guasti e interviene in tempi rapidi con ricambi originali, per evitare fermi del servizio."],["","La pulizia accoglie i clienti nel tuo hotel · Pulizia? Che fame da Lupo"]],"linguette":[["Prodotti e macchine","Pulizia di fondo","Aree di passaggio","Opzioni di noleggio",null,"Assistenza tecnica"]],"agganci":{"data-t":[[1,[],1],[3,[[0,""]]]]}},
    "D9 imprese-di-pulizia": {"faq":[{"q":"Quale macchina serve per un appalto di pulizia?","a":"Servono macchine facili da usare per gli operatori e adatte a una gestione flessibile: lavapavimenti uomo a terra per superfici medie molto frequentate, lavapavimenti piccole per le aree ristrette. Con Socaf non scegli mai da solo: un consulente valuta con te la macchina giusta per la tua attività e per le tue esigenze."},{"q":"Quanto dura il noleggio a lungo termine?","a":"Da 24 a 60 mesi, calibrati sull'effettiva durata degli appalti. Il lungo termine comprende consegna, formazione all'uso, assistenza tecnica e manutenzione; per esigenze più brevi c'è il noleggio a breve termine, da 1 giorno a 6 mesi."},{"q":"Come si forma il personale sulle macchine?","a":"Con la formazione dedicata: Socaf prepara gli operatori che usano le macchine e i prodotti di detergenza. Per ogni cliente definisce un piano di lavoro con metodo e tempi di intervento, prodotti, dosaggi, frequenze e DPI richiesti."},{"q":"Che assistenza è prevista in caso di fermo macchina?","a":"L'assistenza sul campo riduce al minimo i tempi di fermo macchina. Il pronto intervento conta su officine mobili, una centrale operativa e un magazzino di ricambi originali, con intervento entro 48 ore dalla chiamata."}],"info":[["","Attrezzature utilizzate per impresa di pulizie: quante, quali, come utilizzarle · Noleggio di macchine per la pulizia: le formule"]],"linguette":[["Consulenza sugli appalti","Forniture complete","Flotta 4.0","Noleggio, usato, finanziamenti","Formazione e assistenza",null]],"agganci":{"data-t":[[1,[],1],[3,[[0,""]]]]}},
    "D9 industria": {"faq":[{"q":"Che macchina serve per un capannone di 5.000 m²?","a":"Una lavapavimenti uomo a bordo: nella gamma Socaf ci sono modelli che lavano fino a 4.675 m² all'ora, con serbatoi che hanno un'autonomia fino a 15.000 m². Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti giusta per la tua attività e per le tue esigenze."},{"q":"Quali macchine servono in area ATEX?","a":"Nelle zone a rischio di esplosione servono apparecchi con la certificazione ATEX, regolamentata a livello UE. Socaf propone aspiratori certificati ATEX: il modello dipende dall'area in cui si lavora. Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore giusto per la tua attività e per le tue esigenze."},{"q":"Come si puliscono i pavimenti in resina?","a":"Con le motoscope industriali, che raccolgono detriti, polveri fini e residui di lavorazione anche dai pavimenti in resina, e con i robot lavapavimenti, adatti anche alla resina epossidica."},{"q":"Le macchine per l'industria sono disponibili a noleggio?","a":"Sì: si noleggiano tutte le macchine Socaf, a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe; nel lungo termine anche consegna e manutenzione."}],"linguette":[["Settori industriali","Scelta delle macchine","Soluzioni per comparto",null,"Industria alimentare","Consulenza tecnica"]],"agganci":{"data-t":[[1,[],1],[2,[[0,"Pulizie industriali con Socaf"]]],[3,[[0,""]]]]}},
    "D9 logistica": {"faq":[{"q":"Che macchina serve per un capannone di 5.000 m²?","a":"Una lavapavimenti uomo a bordo: alcuni modelli lavano fino a 4.675 m² all'ora e hanno serbatoi con un'autonomia fino a 15.000 m². Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti giusta per la tua attività e per le tue esigenze."},{"q":"Il magazzino si pulisce senza fermare il lavoro?","a":"Sì: i robot lavapavimenti puliscono in autonomia, senza interrompere l'attività, e le macchine uomo a bordo coprono in fretta le grandi superfici."},{"q":"Come si puliscono i pavimenti in resina?","a":"In due passaggi: le motoscope industriali raccolgono detriti, polveri fini e residui di lavorazione, poi i robot lavapavimenti lavano il pavimento, anche in resina epossidica."},{"q":"Le macchine per il magazzino sono disponibili a noleggio?","a":"Sì: si noleggiano tutte le macchine Socaf, a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."}],"info":[["","Macchine per la pulizia Socaf a servizio di logistica e trasporti · Motoscopa industriale: guida completa"]],"linguette":[["Pulizia professionale","Macchine per magazzini","Noleggio con assistenza","Altri servizi",null,"Consulenza tecnica"]],"agganci":{"data-t":[[1,[],1],[3,[[0,""]]]]}},
    "D9 officine-metalmeccanica": {"faq":[{"q":"Quale aspiratore serve per oli, emulsioni e trucioli?","a":"Servono gli aspiratori TECNOIL, a uso continuo: aspirano oli, refrigeranti, emulsioni e trucioli, anche misti a fango, e rimettono i liquidi filtrati nella macchina utensile. Tra i modelli ci sono TECNOIL DM40 OIL e TC 100 IF – TC 100 MPI."},{"q":"Come funziona una vasca lavapezzi?","a":"Ha un cestello rotante e ugelli che spruzzano l'acqua ad alta pressione sui pezzi; lava con acqua e detergenti riscaldati e consuma meno acqua del lavaggio con acqua corrente. Nei modelli manuali, come TOP CLEANER 1200, si usa un pennello a setole rigide."},{"q":"A cosa serve l'idropulitrice ad acqua calda?","a":"Serve a rimuovere sporco, grasso e residui oleosi, anche da motori e componenti delle macchine. L'acqua ad alta temperatura sgrassa, igienizza e riduce i tempi di pulizia, anche su grandi superfici da lavare e asciugare in breve tempo."},{"q":"Come scelgo la macchina giusta per la mia officina?","a":"La consulenza tecnica Socaf analizza le dimensioni dell'area, il tipo di sporco (residui di lavorazione, polvere o liquidi) e il tempo di utilizzo, poi identifica la macchina più adatta. La soluzione proposta si prova nell'ambiente del cliente."}],"info":[["","Come pulire i pavimenti di un’officina meccanica · Noleggio idropulitrice: perché scegliere di affittarne una? · Motoscopa industriale: guida completa"]],"linguette":[["Esigenze dell'officina","Vasche lavapezzi","Oli e trucioli","Idropulitrici a caldo","Scelta della macchina","Parco macchine"]],"agganci":{"data-t":[[1,[],1]]}},
    "D9 pubblica-amministrazione": {"faq":[{"q":"Come si disinfettano scuole e uffici?","a":"Nei luoghi molto frequentati, oltre alla pulizia ordinaria, serve la disinfezione di superfici, punti di contatto e pavimenti. Socaf propone prodotti come DEORNET CLOR e RIFRAXSAN, che sono insieme disinfettanti e detergenti."},{"q":"Quali detergenti hanno l'Ecolabel UE?","a":"Hanno il marchio Ecolabel UE i detergenti della linea GREEN CLEAN, realizzata con plastiche riciclate, e il lavamani in schiuma DERMA FOAM Ecolabel. Nei CAM e nel GPP le certificazioni EPD ed Ecolabel UE valutano le prestazioni ambientali dei prodotti."},{"q":"Quale spazzatrice serve per strade e piazze?","a":"Una spazzatrice stradale: è una macchina multiuso da esterno, utilizzabile in qualsiasi stagione, disponibile anche in versione elettrica. Per i marciapiedi ci sono modelli dedicati."},{"q":"Il noleggio è disponibile per gli enti pubblici?","a":"Sì: il noleggio delle macchine Socaf si rivolge anche agli enti comunali che cercano una pulizia flessibile. Le formule sono due: breve termine, da 1 giorno a 6 mesi, e lungo termine, da 24 a 60 mesi, con assistenza tecnica inclusa in entrambe."}],"info":[["","Spazzatrice manuale: guida all'acquisto · Noleggio di macchine per la pulizia: le formule"]],"linguette":[["Uffici e scuole","Strade e marciapiedi","Sistema MICRORAPID","Servizi igienici","Noleggio e assistenza","Formazione del personale"]],"agganci":{"data-t":[[1,[],1]]}},
    "D9 retail": {"faq":[{"q":"Quali macchine servono per pulire un supermercato?","a":"Spazzatrici uomo a bordo per corsie e aree comuni nelle ore di chiusura, lavapavimenti uomo a terra per le superfici molto frequentate, robot lavapavimenti anche negli ambienti trafficati. Con Socaf non scegli mai da solo: un consulente valuta con te la macchina giusta per la tua attività e per le tue esigenze."},{"q":"Che assistenza offre Socaf ai punti vendita?","a":"Socaf offre un'assistenza in loco che riduce al minimo i fermi macchina, con intervento garantito entro 48 ore dalla chiamata."},{"q":"Le macchine sono disponibili a noleggio?","a":"Sì: si noleggiano tutte le macchine Socaf, a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule."},{"q":"Come si sceglie la macchina giusta?","a":"Con la consulenza tecnica Socaf: si parte da superficie, tipo di sporco e tempo di utilizzo, e la soluzione si prova direttamente nel punto vendita."}],"info":[0,["","La consulenza tecnica Socaf analizza le dimensioni dell'area da lavare, il tipo di sporco e il tempo di utilizzo, poi identifica la macchina più adatta e il processo da adottare. La soluzione si prova nell'ambiente del cliente."],["","Pulizia centri commerciali: il segreto sta in 1, 2, 3 macchine Socaf · Unica la pulizia, Unes il supermercato · Motoscopa industriale: guida completa"]],"linguette":[["Aree di vendita","Macchine e assistenza","Prodotti e servizi",null,null,"Consulenza tecnica"]],"agganci":{"data-t":[[1,[],1],[3,[[0,""]]]]}}
  };
  function chiavePagina() {
    var b = document.querySelector('[data-devbar]');
    return (b ? b.getAttribute('data-code') : '') + ' ' + decodeURIComponent((location.search.match(/=([^&]*)/) || [])[1] || '');
  }
  function datiPagina() { return TESTI_PAGINA[chiavePagina()] || null; }
  /* il giallo si aggiunge allo stile che l'elemento ha già */
  function segnaGiallo(el) { if (el) { var st = el.getAttribute('style'); el.setAttribute('style', (st ? st.replace(/;?\s*$/, '; ') : '') + GIALLO); el.title = 'DA SOCAF'; } }
  function testoRiquadro(ni, b, t, g) {
    var lb = ni.querySelector('b'), sp = ni.querySelector('span');
    if (lb) lb.textContent = b || ''; if (sp) sp.textContent = t;
    if (g) segnaGiallo(ni);
  }
  function testiPagina() {
    var d = datiPagina(); if (!d) return;
    if (d.agganci) Object.keys(d.agganci).forEach(function (nome) {
      var els = [].slice.call(document.querySelectorAll('[' + nome + ']')).filter(function (e) { return !e.closest('.devnote'); });
      d.agganci[nome].forEach(function (x) {
        var el = els[x[0]]; if (!el) return;
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodi = [], n;
        while ((n = w.nextNode())) nodi.push(n);
        x[1].forEach(function (c) { if (nodi[c[0]]) nodi[c[0]].nodeValue = c[1]; });
        if (x[2]) segnaGiallo(el);
      });
    });
    if (d.faq) {
      var box = document.querySelector('.faq');
      if (!box && d.faq.length) {
        var hf = [].slice.call(document.querySelectorAll('section.block > h2')).filter(function (h) { return h.textContent.replace(/\s+/g, ' ').trim() === 'Domande frequenti'; })[0];
        if (hf) { box = document.createElement('div'); box.className = 'faq'; hf.after(box); }
      }
      var dd = box ? [].slice.call(box.querySelectorAll('details')) : [];
      d.faq.forEach(function (f, i) {
        var el = dd[i];
        if (f === null) { if (el) el.remove(); return; }
        if (!el && box) { el = document.createElement('details'); el.innerHTML = '<summary></summary><div class="faq-body"></div>'; box.appendChild(el); }
        if (!el) return;
        var sm = el.querySelector('summary'); sm.textContent = f.q; if (f.gq) segnaGiallo(sm);
        if (f.a != null) {
          var body = el.querySelector('.faq-body');
          body.innerHTML = '<div class="need-info"><b></b><span></span></div>';
          testoRiquadro(body.firstChild, f.b, f.a, f.ga);
        }
      });
    }
    /* Approfondimenti: solo gli articoli sulle macchine della pagina; senza articoli la sezione esce */
    if (d.approfondimenti !== undefined) {
      var sx = [].slice.call(document.querySelectorAll('section.block')).filter(function (s) { var h = s.querySelector('h2'); return h && /approfondiment/i.test(h.textContent); })[0];
      if (sx && d.approfondimenti !== null) {
        var cc = [].slice.call(sx.querySelectorAll('.card'));
        d.approfondimenti.forEach(function (t, i) { if (!cc[i]) return; if (t === null) cc[i].remove(); else cc[i].querySelector('.card-name').textContent = t; });
      }
    }
    if (d.info) {
      var ni = [].slice.call(document.querySelectorAll('.need-info')).filter(function (e) { return !e.closest('.faq'); });
      d.info.forEach(function (x, i) {
        if (!ni[i] || x === 0) return;
        if (x === null) { var pa = ni[i].parentElement; ni[i].remove(); if (pa && pa.classList.contains('testo') && !pa.children.length && !pa.textContent.trim()) pa.remove(); return; }
        testoRiquadro(ni[i], x[0], x[1], x[2]);
      });
    }
  }
  /* titoli delle linguette e linguette tolte: dopo la costruzione, prima di contare « 1 / N » */
  function linguettePagina() {
    var d = datiPagina(); if (!d || !d.linguette) return;
    var boxes = document.querySelectorAll('.t-tabs');
    d.linguette.forEach(function (l, k) {
      var bx = boxes[k]; if (!l || !bx) return;
      var bb = [].slice.call(bx.querySelectorAll('[role=tab]')), pp = [].slice.call(bx.querySelectorAll('.t-pane'));
      l.forEach(function (x, i) {
        if (!bb[i]) return;
        if (x === null) { bb[i].remove(); pp[i].remove(); return; }
        var t = typeof x === 'string' ? [x, x] : x, h = pp[i].querySelector(':scope > h3');
        var num = bb[i].querySelector('.t-num');
        if (num) bb[i].lastChild.nodeValue = t[0].slice(num.textContent.length); else bb[i].textContent = t[0];
        if (h) h.textContent = t[1];
      });
      var b0 = bx.querySelector('[role=tab]');
      if (b0 && !bx.querySelector('[role=tab][aria-selected=true]')) {
        b0.setAttribute('aria-selected', 'true');
        bx.querySelectorAll('.t-pane').forEach(function (p) { p.hidden = p.id !== b0.getAttribute('aria-controls'); });
      }
    });
  }
  /* ritocchi per pagina: testi in comune tra più pagine che cambiano in una sola, e testi DA SOCAF da
     evidenziare. Ogni voce: [tag, testo attuale dell'elemento, occorrenza, testi nuovi (0 = invariato), giallo] */
  var RITOCCHI = {
    "D1 /lavastoviglie/lavaoggetti/dihr-lp1-800/": [["H2","Altri modelli in Lavaoggetti",0,["Altri modelli di lavaoggetti"],0]],
    "D1 /lavastoviglie/lavaoggetti/dihr-lp1-s5-plus/": [["H2","Altri modelli in Lavaoggetti",0,["Altri modelli di lavaoggetti"],0]],
    "D1 /lavastoviglie/lavaoggetti/meiko-premium-class-m-iclean-pf-s/": [["H2","Altri modelli in Lavaoggetti",0,["Altri modelli di lavaoggetti"],0]],
    "D1 /lavastoviglie/lavapiatti/dihr-ht12-electron-plus/": [["H2","Altri modelli in Lavapiatti",0,["Altri modelli di lavapiatti"],0]],
    "D1 /lavastoviglie/lavapiatti/meiko-upster-h500/": [["H2","Altri modelli in Lavapiatti",0,["Altri modelli di lavapiatti"],0]],
    "D1 /lavastoviglie/lavapiatti/meiko-upster-u-500/": [["H2","Altri modelli in Lavapiatti",0,["Altri modelli di lavapiatti"],0]],
    "D1 /lavastoviglie/trattamento-acqua/brita-purity-clean-extra/": [["H2","Altri modelli in Trattamento acqua",0,["Altri modelli per il trattamento dell'acqua"],0]],
    "D1 /lavastoviglie/trattamento-acqua/brita-purity-clean/": [["H2","Altri modelli in Trattamento acqua",0,["Altri modelli per il trattamento dell'acqua"],0]],
    "D1 /lavastoviglie/trattamento-acqua/walo-addolcitore-b8020066-av5c/": [["H2","Altri modelli in Trattamento acqua",0,["Altri modelli per il trattamento dell'acqua"],0]],
    "D1 /lavastoviglie/trattamento-acqua/walo-colibri-150-p/": [["H2","Altri modelli in Trattamento acqua",0,["Altri modelli per il trattamento dell'acqua"],0]],
    "D1 /lavastoviglie/trattamento-acqua/walo-colibri-c-150-a-compact/": [["H2","Altri modelli in Trattamento acqua",0,["Altri modelli per il trattamento dell'acqua"],0]],
    "D1 /lavatrici/essiccatoi/gd450/": [["H2","Altri modelli in Essiccatoi",0,["Altri modelli di essiccatoi"],0]],
    "D1 /lavatrici/essiccatoi/gdz-275/": [["H2","Altri modelli in Essiccatoi",0,["Altri modelli di essiccatoi"],0]],
    "D1 /lavatrici/essiccatoi/gdz-350/": [["H2","Altri modelli in Essiccatoi",0,["Altri modelli di essiccatoi"],0]],
    "D1 /lavatrici/essiccatoi/gdz-600/": [["H2","Altri modelli in Essiccatoi",0,["Altri modelli di essiccatoi"],0]],
    "D1 /lavatrici/fx/fx-105/": [["H2","Altri modelli in FX",0,["Altri modelli FX"],0]],
    "D1 /lavatrici/fx/fx-135/": [["H2","Altri modelli in FX",0,["Altri modelli FX"],0]],
    "D1 /lavatrici/fx/fx-180/": [["H2","Altri modelli in FX",0,["Altri modelli FX"],0]],
    "D1 /lavatrici/small-pro/gdc201/": [["H2","Altri modelli in Small Pro",0,["Altri modelli Small Pro"],0]],
    "D1 /lavatrici/small-pro/gh10/": [["H2","Altri modelli in Small Pro",0,["Altri modelli Small Pro"],0]],
    "D1 /prodotti-per-la-pulizia/bclean/ecolabel/green-clean-pavimenti-agrumi/": [["P","",0,0,1],["SPAN","[DESCRIZIONE DA FORNIRE dal cliente: impieghi e modalità d'uso]",0,["[DA SOCAF: a cosa serve il prodotto e dove si usa]"],0],["SECTION","",2,0,1],["SPAN","Scheda tecnica e scheda di sicurezza",0,[""],0],["SPAN","PDF",0,["PDF Scheda tecnica e scheda di sicurezza [DA SOCAF: file PDF]"],0],["SPAN","[DA FORNIRE]",0,[""],0],["P","Verrai contattato da un nostro consulente.",0,["Verrai contattato da un nostro consulente entro 48 ore."],0]],
    "D10 ": [["P",".",0,[""],0]],
    "D11 detergenti-disinfettanti": [["P","Socaf mette inoltre a disposizione detergenti per il bucato a mano o in lavatrice, saponi lavamani e detergenti disincrostanti per gli utensili da cucina",0,["I disinfettanti Socaf servono al settore alimentare e alla ristorazione, a ospedali, case di cura e ambulatori, a scuole, impianti sportivi e comunità."],0],["P","Perché i detergenti possano essere efficaci e funzionare perfettamente è giusto informare sulla loro composizione, ma soprattutto sul loro utilizzo. Per esempio ci sono detergenti pensati per pavimenti e superfici: si tratta di prodotti professionali che oltre a pulire aiutano nella manutenzione e sanificazione, alzando notevolmente il livello di igiene.",0,["Ci sono disinfettanti pronti all'uso senza risciacquo e disinfettanti idroalcolici a rapida azione ed evaporazione. Per i tessuti ci sono disinfettanti adatti a materassi, cuscini, tende, divani, tappeti e moquette."],0]],
    "D11 detergenti-enzimatici": [["P","",0,0,1],["P","Socaf mette inoltre a disposizione detergenti per il bucato a mano o in lavatrice, saponi lavamani e detergenti disincrostanti per gli utensili da cucina",0,["Le vasche lavapezzi HP COMPACT e TOP CLEANER 140 BIO POWER lavano i pezzi anche con soluzioni enzimatiche o biologiche, fino a 45 °C."],0],["P","Perché i detergenti possano essere efficaci e funzionare perfettamente è giusto informare sulla loro composizione, ma soprattutto sul loro utilizzo. Per esempio ci sono detergenti pensati per pavimenti e superfici: si tratta di prodotti professionali che oltre a pulire aiutano nella manutenzione e sanificazione, alzando notevolmente il livello di igiene.",0,["Per l'efficacia di un detergente contano la composizione e soprattutto l'utilizzo: Socaf offre consulenza sull'utilizzo adatto ed efficace dei prodotti per la pulizia."],0]],
    "D11 detergenti-multiuso-sgrassanti": [["P","Socaf mette inoltre a disposizione detergenti per il bucato a mano o in lavatrice, saponi lavamani e detergenti disincrostanti per gli utensili da cucina",0,["I detergenti multiuso e sgrassanti servono a uffici, cucine e ristorazione, industrie ed esercizi alimentari, ospedali, scuole, case di riposo e comunità."],0],["P","Perché i detergenti possano essere efficaci e funzionare perfettamente è giusto informare sulla loro composizione, ma soprattutto sul loro utilizzo. Per esempio ci sono detergenti pensati per pavimenti e superfici: si tratta di prodotti professionali che oltre a pulire aiutano nella manutenzione e sanificazione, alzando notevolmente il livello di igiene.",0,["Rimuovono unto, grassi, oli, residui organici, colle e inchiostri da piani di lavoro, cappe, filtri, attrezzature e macchinari. Per il grasso cotto o carbonizzato ci sono detersolventi super concentrati; per le superfici riflettenti, detergenti a base alcolica a effetto antistatico. Diversi prodotti sono idonei ai piani HACCP; uno sgrassante è conforme ai CAM per gli acquisti pubblici."],0]],
    "D11 detergenti-pavimenti-parquet": [["P","Socaf mette inoltre a disposizione detergenti per il bucato a mano o in lavatrice, saponi lavamani e detergenti disincrostanti per gli utensili da cucina",0,["I detergenti per pavimenti Socaf coprono la manutenzione ordinaria, la manutenzione straordinaria e i trattamenti speciali, come cere, sigillanti e cristallizzanti."],0],["P","Perché i detergenti possano essere efficaci e funzionare perfettamente è giusto informare sulla loro composizione, ma soprattutto sul loro utilizzo. Per esempio ci sono detergenti pensati per pavimenti e superfici: si tratta di prodotti professionali che oltre a pulire aiutano nella manutenzione e sanificazione, alzando notevolmente il livello di igiene.",0,["I detergenti per la manutenzione ordinaria vanno dai prodotti acidi per il gres porcellanato lucido ai neutri a schiuma controllata, fino agli alcalini sgrassanti; diversi non richiedono risciacquo. Per la manutenzione straordinaria ci sono sgrassanti per le tracce di muletti e pneumatici e disincrostanti per ruggine, calce e residui di cemento. Diversi prodotti sono idonei ai piani di autocontrollo HACCP."],0]],
    "D14 brescia": [["TD","[DA CONFERMARE]",0,0,1],["TD","[DA CONFERMARE]",1,0,1],["TD","[DA CONFERMARE]",2,0,1],["TD","Chiuso",0,0,1],["P","[NOME REFERENTE]",0,0,1]],
    "D14 milano": [["TD","[DA CONFERMARE]",0,0,1],["TD","[DA CONFERMARE]",1,0,1],["TD","[DA CONFERMARE]",2,0,1],["TD","Chiuso",0,0,1],["P","[NOME REFERENTE]",0,0,1]],
    "D14 osio-sotto": [["TD","[DA CONFERMARE]",0,0,1],["TD","[DA CONFERMARE]",1,0,1],["TD","[DA CONFERMARE]",2,0,1],["TD","Chiuso",0,0,1],["P","[NOME REFERENTE]",0,0,1]],
    "D14 pordenone": [["TD","[DA CONFERMARE]",0,0,1],["TD","[DA CONFERMARE]",1,0,1],["TD","[DA CONFERMARE]",2,0,1],["P","[NOME REFERENTE]",0,0,1],["TD","[DA CONFERMARE]",0,["8.00–13.00 e 14.00–19.00"],1],["TD","[DA CONFERMARE]",1,["8.00–13.00 e 14.00–19.00"],1]],
    "D14 verona": [["TD","[DA CONFERMARE]",0,0,1],["TD","[DA CONFERMARE]",1,0,1],["TD","[DA CONFERMARE]",2,0,1],["P","[NOME REFERENTE]",0,0,1],["TD","[DA CONFERMARE]",0,["8.30–12.30 e 14.00–18.00"],1],["TD","[DA CONFERMARE]",1,["8.30–12.30 e 14.00–18.00"],1]],
    "D16 ": [["B","146",0,["Dal 1982"],0],["SPAN","specialisti nel cleaningspecialisti nel cleaning",0,["specialisti nel cleaning"],0],["B","9",0,["5"],0],["B","5",0,["Oltre 130"],0],["SPAN","Prodotti da definire",0,0,1],["P","Dal 1° gennaio 2027 , e sono un'unica azienda: tre storie, cinque sedi tra Lombardia, Veneto e Friuli.",0,["Dal 1° gennaio 2027 ",", "," e "," sono un'unica azienda di distribuzione per la pulizia professionale."],0],["SMALL","azienda dal50.000",0,["azienda dal","1° gennaio 2027"],0],["SPAN","sedi tra Lombardia, Veneto e Friulisedi tra Lombardia, Veneto e Friuli",0,["sedi tra Lombardia, Veneto e Friuli"],0],["SPAN","storie, un'unica azienda",0,["storie: 1982, 1983, 1992"],0],["H2","Cinque sedi",0,["5 sedi tra Lombardia, Veneto e Friuli "],0],["EM","tra Lombardia, Veneto e Friuli",0,[""],0]],
    "D18 ": [["DIV","—",0,[""],0],["P","2015",0,[""],0]],
    "D2 altri-macchinari/purificatori-aria": [["SPAN","Panoramica",0,[""],0],["SPAN","Sfoglia",0,[""],0]],
    "D2 lavastoviglie/lavapiatti": [["P","A cappottina. Scheda in arrivo: contenuti da Socaf.",0,["A cappottina."],1],["P","A cappottina doppia. Scheda in arrivo: contenuti da Socaf.",0,["A cappottina doppia."],1]],
    "D2 lavastoviglie/lavastoviglie-a-traino": [["P","",0,0,1],["P","",1,0,1],["P","Le lavastoviglie a traino sono lavastoviglie professionali per la ristorazione. Socaf le installa e ne cura manutenzione e assistenza.",0,["Le lavastoviglie a traino sono lavastoviglie professionali per la ristorazione."," Socaf ne cura l'assistenza tecnica, con interventi rapidi, ricambi originali e piani di manutenzione programmata."],1]],
    "D2 lavatrici/small-pro": [["H2","Come si sceglie: essiccatoi small pro",0,["Come si sceglie un essiccatoio Small Pro"],1]],
    "D20 /azienda/": [["P","Prima ancora che essere specialisti di pulizia professionale e di qualità degli ambienti di lavoro, siamo una famiglia. E nella nostra famiglia la massima priorità è…",0,["Siamo una famiglia di specialisti della pulizia professionale e mettiamo al primo posto chi lavora in Socaf e chi si affida a noi."],0],["P","Porsi oggi sul mercato della pulizia e dell’igienizzazione professionale significa in primo luogo essere in grado di ascoltare con attenzione ogni richiesta della…",0,["Un ufficio studi interno cerca nel panorama mondiale del cleaning le soluzioni da portare nella gamma Socaf, come i robot per la pulizia."],0],["P","L’impegno, in Socaf, è fatto di tante cose: tutela e condivisione del territorio, promozione dello sport e dei suoi valori, sostegno alle iniziative educative rivolte…",0,["L'impegno di Socaf comprende la tutela del territorio, la promozione dello sport, il sostegno alle iniziative educative per i più giovani e la cura dell'ambiente."],0],["SPAN","/azienda/referenze/",0,[""],0],["P","In Socaf crediamo che la nostra vera forza siano le persone: ognuna porta con sé competenze, passioni e storie che arricchiscono il nostro quotidiano e rendono unico…",0,["Le persone sono la nostra forza: ognuna porta in Socaf competenze, passioni e storie che arricchiscono il lavoro di ogni giorno."],0]],
    "D20 /azienda/certificazioni/": [["B","14001",0,[""],0],["B","45001",0,[""],0],["DD","[DA SOCAF: sedi di Verona e Pordenone]",0,0,1],["SPAN","18/09/2024 → 17/09/2027 · ancora circa 9 mesi",0,["18/09/2024 → 17/09/2027"],0],["B","14001",1,[""],0],["B","45001",1,[""],0],["P","L'Ecolabel UE è il marchio europeo di qualità ecologica che identifica prodotti e servizi a ridotto impatto ambientale durante l'intero ciclo di vita. Questa certificazione garantisce il rispetto di rigorosi criteri ambientali, favorendo un utilizzo responsabile delle risorse naturali e standard elevati di sostenibilità.",0,["L'Ecolabel UE è il marchio europeo di qualità ecologica: identifica i prodotti a ridotto impatto ambientale lungo l'intero ciclo di vita. Lo hanno i dieci detergenti GREEN CLEAN, la linea Ecolabel di Bclean."],0]],
    "D20 /azienda/chi-siamo/": [["P","",0,["Il percorso di fusione è stato annunciato il 21 maggio 2025."],0],["SPAN","Il percorso di fusione è stato annunciato il 21 maggio 2025.",0,[""],0],["FIGCAPTION","",0,0,1],["FIGCAPTION","",1,0,1],["FIGCAPTION","",2,0,1],["FIGCAPTION","",3,0,1],["FIGCAPTION","",4,0,1],["FIGCAPTION","",5,0,1]],
    "D20 /azienda/lavora-con-noi/": [["P","Info: durata di due settimane, con lezioni in presenza dal lunedì al venerdì, mattina e pomeriggio.",0,["Info: durata di due settimane, con lezioni in presenza dal lunedì al venerdì, mattina e pomeriggio. [DA SOCAF: date della prossima edizione]"],1],["DIV","Acconsento a che i miei dati personali vengano utilizzati in accordo con la privacy e cookie policy. *Acconsento a che i miei dati personali vengano utilizzati in accordo con la privacy e cookie policy. *",0,["Campo nascosto — ",": Lavora con noi"],0],["SPAN","Acconsento a che i miei dati personali vengano utilizzati in accordo con la Privacy e Cookie Policy. *",0,["Acconsento a che i miei dati personali vengano utilizzati in accordo con la privacy e cookie policy. *"],0]],
    "D20 /prodotti-per-la-pulizia/bclean/": [["P","Detergenti professionali e prodotti in carta: 45 detergenti in 8 linee e 5 articoli in carta.",0,["La gamma Bclean comprende 9 linee: 8 di detergenti, con 45 prodotti, e la linea Carta, con 5 articoli."],0]],
    "D20 /servizi/pronto-intervento/": [["LI","a ogni intervento il tecnico prepara un rendiconto scritto e dettagliato dei controlli eseguiti e te lo consegna quando i lavori di manutenzione sono conclusi.",0,["a ogni intervento il tecnico redige un accurato rendiconto delle verifiche effettuate e te lo consegna al termine dei lavori di manutenzione."],0]],
    "D3 altri-macchinari": [["SPAN","7 macchine",0,["5 macchine"],0],["SPAN","Retail",0,["Industria"],0]],
    "D3 lavastoviglie": [["P","Nella serie AS le lavabicchieri lavorano con cesti da 40×40 cm e le lavapiatti con cesti da 50×50 cm. Tra le lavapiatti ci sono anche modelli a cappottina, a cesto singolo o doppio. Le lavaoggetti trattano utensili, teglie e parti smontabili dei macchinari da cucina. I sistemi di trattamento acqua, tra cui gli addolcitori, preparano l'acqua che alimenta la macchina.",0,["Le lavapiatti della serie AS hanno un'altezza utile di passaggio fino a 40 cm, per lavare vassoi, piatti pizza e bicchieri alti. Alcune lavabicchieri hanno l'osmosi inversa integrata. I sistemi di trattamento acqua (filtrazione, decarbonatatori, addolcitori a sale e osmosi inversa) trattano l'acqua che alimenta la lavastoviglie."],0],["SPAN","[DA DEFINIRE CON SOCAF: caratteristiche delle lavastoviglie a traino]",0,[""],0],["P","Bar, caffetterie e gelaterie usano soprattutto le lavabicchieri. Ristoranti, mense e ristorazione collettiva lavorano con lavapiatti e lavaoggetti.",0,["Le lavastoviglie professionali si usano nel settore Ho.Re.Ca. e nell'industria alimentare, anche in strutture con alti volumi di lavoro. Le lavabicchieri sono indicate per bar, caffetterie, gelaterie e piccola ristorazione."],0],["SPAN","[DA DEFINIRE CON SOCAF: ambienti d'uso delle lavastoviglie a traino e altri settori serviti]",0,[""],0],["SPAN","Retail",0,["Ho.Re.Ca."],0],["P","A cappottina. Scheda in arrivo: contenuti da Socaf.",0,["A cappottina."],1]],
    "D3 lavatrici": [["SPAN","Essiccatoi Small Pro",0,0,1],["SPAN","Retail",0,["Ho.Re.Ca."],0]],
    "D3 macchine-del-ghiaccio": [["BUTTON","Differenze tra i tipi",0,0,1],["H3","Differenze tra i tipi",0,0,1],["SPAN","Retail",0,["Ho.Re.Ca."],0],["BUTTON","Differenze tra i tipi",0,["Tipi a confronto"],1],["H3","Differenze tra i tipi",0,["Tipi a confronto"],1],["SPAN","Su socaf.it non c'è un testo per « Differenze tra i tipi ».",0,["I fabbricatori a cubetti producono ghiaccio pieno o vuoto. Quelli a scaglie producono ghiaccio granulare, indicato per granite e cocktail, per esporre pesce e frutta e per laboratori di ricerca e ospedali."],1],["B","Servono informazioni",1,[""],0]],
    "D5 idropulitrici": [["P","",1,["[DA DEFINIRE CON SOCAF: accessori, detergenti e carburante per le macchine autonome compresi nel noleggio]"],1],["SPAN","[DA DEFINIRE CON SOCAF: accessori, detergenti e carburante per le macchine autonome compresi nel noleggio]",0,[""],0]],
    "D5 lavamoquette": [["P","",0,["[DA DEFINIRE CON SOCAF: periodicità del canone, detergente e accessori compresi nel noleggio della lavamoquette]"],1],["SPAN","[DA DEFINIRE CON SOCAF: periodicità del canone, detergente e accessori compresi nel noleggio della lavamoquette]",0,[""],0]],
    "D5 lavapavimenti": [["P","",0,["[DA DEFINIRE CON SOCAF: batterie, caricabatterie e detergente compresi nel noleggio delle lavapavimenti]"],1],["SPAN","[DA DEFINIRE CON SOCAF: batterie, caricabatterie e detergente compresi nel noleggio delle lavapavimenti]",0,[""],0]],
    "D5 spazzatrici": [["P","",0,["[DA DEFINIRE CON SOCAF: batterie e caricabatterie, carburante per le macchine a benzina o diesel e accessori compresi nel noleggio]"],1],["SPAN","[DA DEFINIRE CON SOCAF: batterie e caricabatterie, carburante per le macchine a benzina o diesel e accessori compresi nel noleggio]",0,[""],0]],
    "D6 ": [["P","La stessa delle macchine nuove.",0,0,1]],
    "D7 altri-macchinari-usati": [["P","La stessa delle macchine nuove.",0,0,1],["P","",0,["Sono disponibili anche monospazzole usate: compila la richiesta e un consulente ti dà tutte le informazioni."],0],["SPAN","[DA DEFINIRE CON SOCAF: monospazzole e vasche lavapezzi disponibili come usato; altre tipologie disponibili e impieghi in cui conviene l'usato]",0,[""],0],["P","",1,["L'usato conviene quando vuoi contenere l'investimento senza rinunciare alla qualità: il macchinario è ricondizionato in tutte le parti e garantito da 3 a 12 mesi. Con Socaf non scegli mai da solo: un consulente valuta con te il macchinario giusto per la tua attività e per le tue esigenze."],0],["SPAN","[DA DEFINIRE CON SOCAF: criteri per scegliere tra un macchinario usato e uno nuovo]",0,[""],0],["P","I 29 altri macchinari del catalogo, divisi in 8 tipologie.",0,["Il catalogo ha 24 altri macchinari nuovi, in 7 tipologie."],0]],
    "D7 aspiratori-usati": [["P","La stessa delle macchine nuove.",0,0,1],["P","",0,["Gli aspiratori ATEX sono certificati per le aree a rischio di esplosione."],0],["SPAN","[DA DEFINIRE CON SOCAF: tipologie disponibili usate e impieghi in cui conviene l'usato]",0,[""],0],["SPAN","[DA DEFINIRE CON SOCAF: controlli specifici sull'usato, per esempio ore di lavoro e stato di filtri e motore]",0,[""],0],["P","",2,["Un aspiratore usato conviene quando vuoi contenere i costi di acquisto e di gestione senza rinunciare alla qualità: è ricondizionato e garantito da 3 a 12 mesi. Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore giusto per la tua attività e per le tue esigenze."],0],["SPAN","[DA DEFINIRE CON SOCAF: criteri per scegliere tra un aspiratore usato e uno nuovo, per esempio frequenza d'uso e durata dell'impiego]",0,[""],0],["P","I 24 aspiratori del catalogo, divisi in 5 tipologie.",0,["Il catalogo ha 25 aspiratori nuovi, in 5 tipologie."],0]],
    "D7 idropulitrici-usate": [["P","La stessa delle macchine nuove.",0,0,1],["BUTTON","Come trovo l'idropulitrice usata adatta alla mia attività?",0,["Caratteristiche da valutare"],0],["H3","Come trovo l'idropulitrice usata adatta alla mia attività?",0,["Caratteristiche da valutare"],0],["P","Le 17 idropulitrici del catalogo, divise in 5 tipologie.",0,["Il catalogo ha 17 idropulitrici nuove, in 5 tipologie."],0]],
    "D7 lavapavimenti-usate": [["P","La stessa delle macchine nuove.",0,0,1],["BUTTON","Come trovo la lavapavimenti usata adatta alla mia attività?",0,["Come sceglierla"],0],["H3","Come trovo la lavapavimenti usata adatta alla mia attività?",0,["Come sceglierla"],0],["P","",2,["Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti usata giusta per la tua attività e per le tue esigenze."],0],["SPAN","[DA DEFINIRE CON SOCAF: i vantaggi concreti dell'acquisto di una macchina usata, che la fonte cita senza elencarli]",0,[""],0],["P","Le 23 lavapavimenti del catalogo, divise in 5 tipologie.",0,["Il catalogo ha 23 lavapavimenti nuove, in 5 tipologie."],0]],
    "D7 spazzatrici-usate": [["P","La stessa delle macchine nuove.",0,0,1],["BUTTON","Come trovo la spazzatrice usata adatta alla mia attività?",0,["Come sceglierla"],0],["P","",0,["È adatta a un impiego regolare e non intensivo."],0],["SPAN","[DA DEFINIRE CON SOCAF: in quali situazioni l'acquisto di una spazzatrice usata conviene rispetto a una nuova]",0,[""],0],["H3","Come trovo la spazzatrice usata adatta alla mia attività?",0,["Come sceglierla"],0],["SPAN","[DA DEFINIRE CON SOCAF: controlli specifici sull'usato, per esempio ore di lavoro e stato di spazzole, filtri e batterie]",0,[""],0],["P","",2,["Il noleggio conviene quando la spazzatrice serve per un periodo definito: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule. L'usato conviene quando vuoi la macchina in proprietà con un investimento contenuto."],0],["SPAN","[DA DEFINIRE CON SOCAF: criteri per scegliere tra usato, noleggio e nuovo, per esempio durata dell'impiego, frequenza d'uso e servizi inclusi]",0,[""],0],["P","Le 19 spazzatrici del catalogo, divise in 3 tipologie.",0,["Il catalogo ha 19 spazzatrici nuove, in 3 tipologie."],0]],
    "D8 ": [["DIV","—",0,[""],0]],
    "D9 imprese-di-pulizia": [["P","La consulenza personalizzata ti porta alla soluzione più adatta alle esigenze di ogni commessa.",0,[""],0]],
    "D9 industria": [["P","Nell'industria alimentare non basta curare la produzione: contano anche le richieste del cliente finale, in un quadro di normative rigide. Socaf offre una consulenza tecnica a 360°, sulle macchine per la pulizia e sui prodotti di detergenza, per rispettare le regole e ottimizzare il lavoro degli operatori in modo efficace.",0,[""],0],["P","",0,["Nell'industria alimentare pulizia, sanificazione e disinfezione richiedono interventi accurati, anche più volte al giorno: germi e batteri proliferano in fretta e le normative sono molto rigide. Socaf offre una consulenza tecnica a 360°, su macchine e detergenti, per rispettare le regole e ottimizzare il lavoro degli operatori."],0],["SPAN","[DA DEFINIRE CON SOCAF: testo su igiene e sanificazione nell'industria alimentare]",0,[""],0],["P","",1,["La consulenza tecnica Socaf analizza le dimensioni dell'area da lavare, il tipo di sporco e il tempo di utilizzo, poi identifica la macchina più adatta e il processo da adottare. La soluzione si prova nell'ambiente del cliente."],0],["SPAN","[DA DEFINIRE CON SOCAF: testo su come si dimensiona il parco macchine in un'azienda industriale]",0,[""],0]],
    "D9 logistica": [["P","",0,["La consulenza tecnica Socaf analizza le dimensioni dell'area da lavare, il tipo di sporco e il tempo di utilizzo, poi identifica la macchina più adatta e il processo da adottare. La soluzione si prova nell'ambiente del cliente."],0],["SPAN","[DA DEFINIRE CON SOCAF: testo su come si dimensiona il parco macchine in un'azienda logistica]",0,[""],0]],
    "D9 officine-metalmeccanica": [["P","",0,0,1]]
  };
  /* sezione Approfondimenti senza articoli: esce a pagina montata (i colori delle righe restano quelli calcolati con la sezione) */
  function approfondimentiTolti() {
    var d = datiPagina(); if (!d || d.approfondimenti !== null) return;
    var sx = [].slice.call(document.querySelectorAll('section.block')).filter(function (s) { var h = s.querySelector('h2'); return h && /approfondiment/i.test(h.textContent); })[0];
    if (sx) sx.remove();
  }
  function testoProprio(e) {
    return [].slice.call(e.childNodes).filter(function (n) { return n.nodeType === 3; }).map(function (n) { return n.nodeValue; }).join('')
      .replace(/ /g, ' ').replace(/‑/g, '-').replace(/\s+/g, ' ').trim();
  }
  function ritocchiPagina() {
    var r = RITOCCHI[chiavePagina()]; if (!r) return;
    var cache = {};
    var el = r.map(function (x) {
      var l = cache[x[0]] || (cache[x[0]] = [].slice.call(document.body.getElementsByTagName(x[0])).map(function (e) { return [e, testoProprio(e)]; }));
      return (l.filter(function (y) { return y[1] === x[1]; })[x[2]] || [])[0];
    });
    r.forEach(function (x, i) {
      var e = el[i]; if (!e) return;
      if (x[3]) {
        var nodi = [].slice.call(e.childNodes).filter(function (n) { return n.nodeType === 3 && n.nodeValue.trim(); });
        if (nodi.length === x[3].length) nodi.forEach(function (n, k) { n.nodeValue = x[3][k]; });
        else if (nodi.length) nodi.forEach(function (n, k) { n.nodeValue = k ? '' : x[3].join(' '); });
        else e.insertBefore(document.createTextNode(x[3].join(' ')), e.firstChild);
      }
      if (x[4] === 1) {  // giallo, se l'elemento o il riquadro che lo contiene non lo è già
        for (var gg = e, kk = 0, gia = false; gg && kk < 3; gg = gg.parentElement, kk++) if ((gg.getAttribute('style') || '').indexOf('#fff176') >= 0) gia = true;
        if (!gia) segnaGiallo(e);
      }
      if (x[4] === -1) {  // DA SOCAF già risolto: via il giallo dall'elemento o dal riquadro che lo contiene
        for (var g = e, k = 0; g && k < 3; g = g.parentElement, k++) {
          var st = g.getAttribute('style') || '';
          if (st.indexOf('#fff176') >= 0) {
            st = st.replace(/;?\s*background:\s*#fff176;?\s*outline:\s*2px solid #f9a825;?/, ';').replace(/^;+|;+\s*$/g, '');
            if (st) g.setAttribute('style', st); else g.removeAttribute('style');
            g.removeAttribute('title'); break;
          }
        }
      }
    });
  }

  /* Istanze dei template D5, D7, D9, D11, D14: stesso impianto, contenuti propri */
  var ISTANZE = {
    settore: { param: 's', base: '/settori/', def: 'industria', lista: {
      /* Settore nuovo (richiesta Socaf, novembre 2026). Selezione di macchine = PROPOSTA, da confermare con Socaf; testi da fornire. */
      'assistenza-sociosanitaria': { nome: 'Sanità', h1: "Prodotti e macchine per la pulizia nella sanità", per: "l'assistenza sociosanitaria", in: "I prodotti più usati nella sanità",
        approf: 'La pulizia nelle strutture sanitarie', fonte: null, nuovo: true,
        subs: ['lavatrici/fx', 'lavatrici/essiccatoi', 'lavapavimenti/lavapavimenti-uomo-terra', 'aspiratori/aspiratori-professionali', 'lavastoviglie/lavapiatti'], ref: [] },
      'horeca': { nome: 'Ho.Re.Ca.', h1: 'Macchine per la pulizia nel settore Ho.Re.Ca.', per: "hotel, ristoranti e bar", in: "nell'Ho.Re.Ca.",
        approf: 'La pulizia di hotel, ristoranti e bar', fonte: '/settore/macchine-per-la-pulizia-dedicate-al-settore-horeca/',
        subs: ['lavapavimenti/lavapavimenti-piccole', 'lavapavimenti/i-mop', 'altri-macchinari/lavatappezzeria', 'altri-macchinari/generatori-di-vapore'],
        ref: ['lupo-srl'] },
      'imprese-di-pulizia': { nome: 'Imprese di pulizia', h1: 'Macchine per la pulizia per imprese di pulizia', per: 'le imprese di pulizia', in: 'tra le imprese di pulizia',
        approf: 'Prodotti e servizi per le imprese di pulizia', fonte: '/settore/macchine-per-la-pulizia-dedicate-imprese-di-pulizia/',
        subs: ['lavapavimenti/lavapavimenti-uomo-terra', 'lavapavimenti/lavapavimenti-piccole', 'spazzatrici/spazzatrici-uomo-terra', 'altri-macchinari/monospazzole'],
        ref: ['progect-srl'] },
      'industria': { nome: 'Industria', h1: 'Macchine per la pulizia industriale', per: "l'industria", in: "nell'industria",
        approf: 'Pulizie industriali con Socaf', fonte: '/settore/macchine-per-la-pulizia-dedicate-all-industria/',
        subs: ['lavapavimenti/lavapavimenti-uomo-bordo', 'aspiratori/aspiratori-industriali', 'idropulitrici/idropulitrici-ad-acqua-calda', 'aspiratori/aspiratori-certificati-atex'],
        ref: ['amica-chips-s-p-a'] },
      'logistica': { nome: 'Logistica', h1: 'Macchine per la pulizia nel settore logistica', per: 'la logistica', in: 'nella logistica',
        approf: 'La pulizia di capannoni e magazzini', fonte: '/settore/macchine-per-la-pulizia-dedicate-alla-logistica/',
        subs: ['lavapavimenti/lavapavimenti-uomo-bordo', 'spazzatrici/spazzatrici-uomo-bordo', 'robot/robot-spazzatrici', 'spazzatrici/spazzatrici-stradali'],
        ref: ['xpo-logistics'] },
      /* Settore nuovo (richiesta Socaf, novembre 2026). Selezione di macchine = PROPOSTA, da confermare con Socaf; testi da fornire. */
      'pubblica-amministrazione': { nome: 'Pubblica Amministrazione', h1: 'Macchine per la pulizia nella Pubblica Amministrazione', per: 'la Pubblica Amministrazione', in: 'nella Pubblica Amministrazione',
        approf: 'La pulizia negli enti pubblici', fonte: null, nuovo: true,
        subs: ['lavapavimenti/lavapavimenti-uomo-terra', 'spazzatrici/spazzatrici-uomo-terra', 'spazzatrici/spazzatrici-stradali', 'aspiratori/aspiratori-professionali', 'robot/robot-lavapavimenti'], ref: [] },
      'retail': { nome: 'Retail', h1: 'Macchine per la pulizia nel settore retail', per: 'il retail e la GDO', in: 'nel retail',
        approf: 'La pulizia delle superfici di vendita', fonte: '/settore/macchine-per-la-pulizia-dedicate-al-settore-retail/',
        subs: ['lavapavimenti/lavapavimenti-uomo-terra', 'lavapavimenti/i-mop', 'robot/robot-lavapavimenti', 'spazzatrici/spazzatrici-uomo-terra'],
        ref: ['il-gigante', 'cisalfa'] },
      'officine-metalmeccanica': { nome: 'Officine e metalmeccanica', h1: 'Macchine per la pulizia di officine e metalmeccanica', per: 'officine e metalmeccanica', in: 'in officina',
        approf: 'La pulizia in officina', fonte: null, nuovo: true, padre: 'industria',
        subs: ['altri-macchinari/vasche-lavapezzi', 'aspiratori/aspiratori-per-olio-e-trucioli', 'idropulitrici/idropulitrici-ad-acqua-calda'], ref: [] },
      'edilizia-cantieri': { nome: 'Edilizia e cantieri', h1: 'Macchine per la pulizia in edilizia e cantieri', per: 'edilizia e cantieri', in: 'in cantiere',
        approf: 'La pulizia in cantiere', fonte: null, nuovo: true, padre: 'industria',
        subs: ['aspiratori/aspiratori-industriali', 'idropulitrici/idropulitrici-autonome', 'spazzatrici/spazzatrici-stradali'], ref: [] }
    }},
    noleggio: { param: 'fam', base: '/noleggio/', def: 'lavapavimenti', lista: {
      'lavapavimenti': { nome: 'Lavapavimenti', h1: 'Noleggio lavapavimenti e lavasciuga pavimenti', plur: 'lavapavimenti', sing: 'una lavapavimenti', famcat: 'lavapavimenti', usato: 'lavapavimenti-usate' },
      'idropulitrici': { nome: 'Idropulitrici', h1: 'Noleggio idropulitrici professionali', plur: 'idropulitrici', sing: "un'idropulitrice", famcat: 'idropulitrici', usato: 'idropulitrici-usate' },
      'spazzatrici': { nome: 'Spazzatrici', h1: 'Noleggio spazzatrici industriali', plur: 'spazzatrici', sing: 'una spazzatrice', famcat: 'spazzatrici', usato: 'spazzatrici-usate' },
      'lavamoquette': { nome: 'Lavamoquette', h1: 'Noleggio lavamoquette e lavatappezzeria', plur: 'lavamoquette', sing: 'una lavamoquette', famcat: 'altri-macchinari', usato: 'altri-macchinari-usati',
        subs: ['altri-macchinari/lavatappezzeria'] }
    }},
    usato: { param: 'u', base: '/usato/', def: 'lavapavimenti-usate', lista: {
      'lavapavimenti-usate': { nome: 'Lavapavimenti usate', h1: 'Lavapavimenti industriali usate e lavasciuga usate', sing: 'una lavapavimenti', famcat: 'lavapavimenti' },
      'idropulitrici-usate': { nome: 'Idropulitrici usate', h1: 'Idropulitrici usate ad acqua calda e fredda', sing: "un'idropulitrice", famcat: 'idropulitrici' },
      'spazzatrici-usate': { nome: 'Spazzatrici usate', h1: 'Spazzatrici usate', sing: 'una spazzatrice', famcat: 'spazzatrici' },
      'aspiratori-usati': { nome: 'Aspiratori usati', h1: 'Aspiratori usati', sing: 'un aspiratore', famcat: 'aspiratori' },
      'altri-macchinari-usati': { nome: 'Altri macchinari usati', h1: 'Altri macchinari usati', sing: 'una macchina', famcat: 'altri-macchinari' }
    }},
    categoria: { param: 'c', base: '/prodotti-per-la-pulizia/', def: 'detergenti-pavimenti-parquet', lista: {
      'detergenti-pavimenti-parquet': { nome: 'Detergenti per pavimenti e parquet', h1: 'Detergente professionale per pavimenti e prodotti per parquet', fonte: '/prodotti-per-la-pulizia/detergenti/', pdf: 'Catalogo Detergenti 2023' },
      'detergenti-enzimatici': { nome: 'Detergenti enzimatici', fonte: '/prodotti-per-la-pulizia/detergenti/', pdf: 'Catalogo Detergenti 2023' },
      'detergenti-disinfettanti': { nome: 'Detergenti disinfettanti e igienizzanti', fonte: '/prodotti-per-la-pulizia/detergenti/', pdf: 'Catalogo Detergenti 2023' },
      'detergenti-multiuso-sgrassanti': { nome: 'Detergenti multiuso e sgrassanti', fonte: '/prodotti-per-la-pulizia/detergenti/', pdf: 'Catalogo Detergenti 2023' },
      'detersivi-lavanderia-industriale': { nome: 'Detersivi per lavanderia industriale', fonte: null },
      'igiene-mani': { nome: 'Igiene mani', fonte: null },
      'carrelli-per-pulizie': { nome: 'Carrelli per pulizie', fonte: null },
      'attrezzature': { nome: 'Attrezzature', fonte: '/prodotti-per-la-pulizia/attrezzature/' },
      'panni-stracci-microfibra': { nome: 'Panni, stracci e microfibra', fonte: '/prodotti-per-la-pulizia/panni-e-spugne/' },
      'carta-e-dispenser': { nome: 'Carta e dispenser', fonte: ['/prodotti-per-la-pulizia/carta/', { fonte: '/prodotti-per-la-pulizia/dispenser/', h: 'Dispenser' }] },
      'sacchi': { nome: 'Sacchi', fonte: '/prodotti-per-la-pulizia/sacchi/' },
      'dispositivi-di-protezione-individuale': { nome: 'Dispositivi di protezione individuale', fonte: '/prodotti-per-la-pulizia/dispositivi-di-protezione-individuale/' },
      'ecolabel': { nome: 'Ecolabel', fonte: '/prodotti-per-la-pulizia/ecolabel/' }
    }},
    sede: { param: 'sede', base: '/sedi/', def: 'osio-sotto', lista: {} }
  };
  SEDI.forEach(function (s) { ISTANZE.sede.lista[s.slug] = { nome: s.city, h1: (s.co === 'Socaf S.p.A.' ? 'Socaf ' : s.co + ', ') + s.city, sede: s }; });

  var REFERENZE = {
    'amica-chips-s-p-a': { nome: '', settore: 'industria', desc: '', sito: 'https://www.amicachips.it/' },
    'cisalfa': { nome: '', settore: 'retail', desc: '', sito: 'https://www.cisalfasport.it/' },
    'il-gigante': { nome: '', settore: 'retail', desc: '', sito: 'https://ilgigante.net/' },
    'lupo-srl': { nome: '', settore: 'horeca', desc: '', sito: 'http://www.luporistoranti.it/' },
    'progect-srl': { nome: '', settore: 'imprese-di-pulizia', desc: '' },
    'xpo-logistics': { nome: '', settore: 'logistica', desc: 'Logistica', sito: 'https://www.xpo.com/' }
  };
  /* Card referenza: porta al sito del cliente, in una scheda nuova (non più a
     una pagina interna). Gli indirizzi sono da confermare con Socaf (OP-17);
     dove manca, la card resta senza link e lo dichiara. */
  function cardReferenza(k) {
    var r = REFERENZE[k];
    var link = r.sito
      ? '<span class="card-meta"></span><a class="card-link" href="' + r.sito + '" target="_blank" rel="noopener">' + esc(r.nome) + '</a>'
      : '<span class="card-meta"></span>';
    /* il nome del cliente non si scrive (resta il logo): il logo si sceglie dalla chiave della referenza */
    var LOGHI = { 'amica-chips-s-p-a': 'amicachips.webp', 'cisalfa': 'cisalfa.svg', 'il-gigante': 'ilgigante.svg', 'lupo-srl': 'luposrl.png', 'progect-srl': 'projectsrl.png', 'xpo-logistics': 'xpo.svg' };
    return '<article class="card"><div class="card-media marchio-logo cliente-logo"><img src="' + BASE + 'assets/' + LOGHI[k] + '" alt=""></div><div class="card-body">' +
      '<span class="card-name">' + esc(r.nome) + '</span><p class="card-desc">' + esc(r.desc) + '</p>' + link + '</div></article>';
  }

  function tpl(s, v) { return s.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }); }

  function renderIstanza(tipo) {
    var I = ISTANZE[tipo], key = param(I.param) || I.def, v = I.lista[key];
    if (!v) { key = I.def; v = I.lista[key]; }
    v.h1 = v.h1 || v.nome;
    v.Nome = v.Nome || (v.plur ? v.plur.charAt(0).toUpperCase() + v.plur.slice(1) : v.nome);
    if (v.famcat && CAT && CAT.FAMIGLIE[v.famcat]) {
      var n = 0; CAT.sottoDiFamiglia(v.famcat).forEach(function (sk) { n += (CAT.MACCHINE[sk] || []).length; });
      /* accordo al maschile per aspiratori, robot e altri macchinari (copy UX D7: « I 24 aspiratori del catalogo, divisi in 5 tipologie. ») */
      var masch = /^(aspiratori|robot|altri-macchinari)$/.test(v.famcat);
      v.catalogo = (masch ? 'I ' : 'Le ') + n + ' ' + CAT.FAMIGLIE[v.famcat].nome.toLowerCase() + ' del catalogo, ' + (masch ? 'divisi' : 'divise') + ' in ' + CAT.sottoDiFamiglia(v.famcat).length + ' tipologie.';
      if (tipo === 'usato') v.Nome = CAT.FAMIGLIE[v.famcat].nome;
    }
    v.approf = v.approf || 'Come si sceglie: ' + v.nome.toLowerCase();
    v.pdf = v.pdf || 'Catalogo ' + v.nome;

    /* intestazione */
    var h1 = document.querySelector('h1'); if (h1) h1.textContent = v.h1;
    var cr = document.querySelector('.crumbs [aria-current]'); if (cr) cr.textContent = tipo === 'noleggio' ? 'Noleggio ' + v.plur : v.nome;
    if (cr && tipo === 'settore' && v.padre) cr.insertAdjacentHTML('beforebegin', a(I.base + v.padre + '/', I.lista[v.padre].nome) + '<span class="sep">/</span>');
    document.title = document.title.replace(/^(D\d+) · .*? — /, '$1 · ' + v.h1 + ' — ');
    setBar(I.base + key + '/');
    document.querySelectorAll('[data-hidden-field]').forEach(function (e) {
      e.dataset.hiddenField = e.dataset.hiddenField.split('|')[0] + '|' + v.h1;
    });

    /* testi: fonte socaf.it della singola istanza */
    if (tipo === 'settore' || tipo === 'categoria') FONTE = v.fonte;
    if (tipo === 'usato') FONTE = '/usato/' + key + '/';
    var lede = document.querySelector('.lede');
    var src = FONTE && TESTI[[].concat(FONTE)[0]];
    if (lede && key !== I.def) {
      if (src && src.sub) lede.textContent = src.sub;
      else if (tipo !== 'sede') lede.outerHTML = serveInfo('Testo introduttivo per « ' + v.h1 + ' »: su socaf.it la pagina non esiste' + (v.nuovo ? ' (settore nuovo).' : '.'));
    }

    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = tpl(e.dataset.t, v); });
    document.querySelectorAll('[data-url-t]').forEach(function (e) { e.dataset.url = tpl(e.dataset.urlT, v); });
    document.querySelectorAll('[data-solo]').forEach(function (e) {
      if (e.dataset.solo !== key) e.outerHTML = serveInfo(e.dataset.soloInfo || 'Contenuto da fornire.');
    });
    /* COPY UX del noleggio per famiglia (documenti « D5 … copy per UX »).
       Paragrafi = elementi dell'array; « [DA DEFINIRE …] » = segnaposto evidenziato. Famiglie senza documento: « Servono informazioni ». */
    var NOL_COPY = {
      lavapavimenti: {
        title: 'Noleggio lavapavimenti e lavasciuga pavimenti | Socaf',
        meta: 'Noleggio lavapavimenti e lavasciuga pavimenti Socaf: ritiro e consegna dalle cinque sedi. Richiedi un preventivo o chiama il numero verde 800 480110.',
        formule: ['Il noleggio di lavapavimenti ha due formule. Il noleggio a breve termine dura da 1 giorno a 6 mesi, per un bisogno che si risolve in poco tempo. Il noleggio a lungo termine dura da 24 a 60 mesi.',
          'Non c\'è obbligo di acquisto: a fine noleggio restituisci la macchina.',
          'Formazione all\'uso e assistenza, con i materiali di consumo, sono comprese in entrambe le formule. Il noleggio a lungo termine comprende anche consegna e manutenzione.'],
        q: [['Il noleggio di una lavapavimenti conviene quando il picco di lavoro è temporaneo o legato a esigenze passeggere, come un grande cliente improvviso, un lavoro di pulitura definitivo o iniziale, un\'occupazione discontinua.',
            'Conviene anche alle aziende che hanno bisogno di una lavapavimenti solo per periodi limitati o che vogliono evitare l\'onere di manutenzione e riparazioni a lungo termine. Si paga solo il periodo effettivo di utilizzo.',
            'L\'acquisto conviene alle aziende che hanno una necessità costante di pulizia o vogliono un controllo completo sulla macchina, che diventa di loro proprietà.'],
          ['La scelta parte dalla superficie. Le lavapavimenti piccole puliscono aree ristrette come uffici, hotel e ospedali; le uomo a terra, superfici di media dimensione. Le uomo a bordo coprono un\'ampia area in modo rapido.',
            'Per angoli stretti, aree di difficile accesso e spazi ristretti la scelta è la lavapavimenti verticale I-MOP, che ha un design leggero e agile.',
            'Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti giusta per la tua attività e per le tue esigenze.'],
          ['Il canone è costante, senza sorprese, e segue il reale tempo di utilizzo della macchina.',
            'Assistenza tecnica inclusa in entrambe le formule; nel lungo termine anche la manutenzione.',
            '[DA DEFINIRE CON SOCAF: batterie, caricabatterie e detergente compresi nel noleggio delle lavapavimenti]']],
        usaH: 'Anche usata, con garanzia', usaP: 'Ricondizionate e garantite da 3 a 12 mesi. Socaf supervaluta la macchina che hai già.'
      },
      idropulitrici: {
        title: 'Noleggio idropulitrici ad acqua calda e fredda | Socaf',
        meta: 'Noleggio idropulitrici Socaf: ad acqua fredda, ad acqua calda e autonome, con ritiro e consegna dalle cinque sedi. Chiama il numero verde 800 480110.',
        lede: 'Con il noleggio Socaf hai l\'idropulitrice professionale adatta al lavoro: ad acqua fredda o calda, con motore elettrico o a scoppio. La noleggi a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all\'uso e assistenza tecnica, con i materiali di consumo, sono incluse in entrambe le formule; nel noleggio a lungo termine anche consegna e manutenzione.',
        formule: ['Il noleggio di idropulitrici ha due formule: a breve termine, da 1 giorno a 6 mesi, e a lungo termine, da 24 a 60 mesi.',
          '',
          'Formazione all\'uso e assistenza, con i materiali di consumo, sono comprese in entrambe le formule. Il noleggio a lungo termine comprende anche consegna e manutenzione.'],
        q: [['Il noleggio di un\'idropulitrice conviene per un lavoro preciso o per un periodo limitato: hai la macchina solo quando serve, senza un investimento iniziale significativo.',
            'In officine e capannoni noleggi l\'idropulitrice per il periodo che serve e la restituisci a lavoro completato.',
            'Se l\'idropulitrice serve spesso e per un periodo prolungato, valuta anche l\'acquisto di un modello usato.'],
          ['La scelta parte dallo sporco da rimuovere. L\'idropulitrice ad acqua fredda usa acqua a temperatura ambiente e ha un regolatore per adattare la pressione al lavoro. L\'idropulitrice ad acqua calda scioglie sporco, grasso e incrostazioni ostinate; oltre alla pressione, si regola la temperatura dell\'acqua.',
            'Il motore dipende dal luogo di lavoro. Il motore elettrico richiede una fonte di alimentazione elettrica, ha manutenzione ridotta ed è adatto agli usi commerciali di piccola scala. Il motore trifase è progettato per lavori intensivi in ambito industriale. Il motore a scoppio, a benzina o diesel, serve dove manca l\'alimentazione elettrica, come nei cantieri edili.',
            'Con Socaf non scegli mai da solo: un consulente valuta con te l\'idropulitrice giusta per la tua attività e per le tue esigenze.'],
          ['Il canone è costante, senza sorprese, e segue il reale tempo di utilizzo della macchina.',
            'Assistenza tecnica inclusa in entrambe le formule; nel lungo termine anche la manutenzione.',
            '[DA DEFINIRE CON SOCAF: accessori, detergenti e carburante per le macchine autonome compresi nel noleggio]']]
      },
      spazzatrici: {
        title: 'Noleggio spazzatrici industriali | Socaf',
        meta: 'Noleggio spazzatrici Socaf: uomo a terra, uomo a bordo e stradali, per pochissimi giorni o per un periodo più lungo. Ritiro e consegna dalle cinque sedi.',
        lede: 'Con il noleggio di spazzatrici Socaf hai la macchina per spazzare pavimentazioni interne ed esterne: uomo a terra, uomo a bordo o stradale. La noleggi a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all\'uso e assistenza tecnica, con i materiali di consumo, sono incluse in entrambe le formule; nel noleggio a lungo termine anche consegna e manutenzione.',
        formule: ['Per il noleggio di spazzatrici le formule sono due: a breve termine, da 1 giorno a 6 mesi, e a lungo termine, da 24 a 60 mesi.',
          'Non ci sono costi di magazzino e a fine contratto la sostituzione della macchina è garantita.',
          'Formazione all\'uso e assistenza, con i materiali di consumo, sono comprese in entrambe le formule. Il noleggio a lungo termine comprende anche consegna e manutenzione.'],
        q: [['Il noleggio di una spazzatrice conviene quando le esigenze di pulizia sono occasionali o temporanee: con il noleggio a breve termine gestisci i picchi di lavoro senza l\'impegno a lungo termine.',
            'Ogni ambiente di lavoro attraversa diverse fasi di attività e non ha sempre bisogno dello stesso modello di spazzatrice.',
            'Il noleggio è una soluzione flessibile e senza obbligo d\'acquisto.'],
          ['La scelta parte dal tipo di pavimento (cemento, piastrelle, asfalto o altro) e dalle dimensioni dell\'area. Le spazzatrici uomo a terra servono alla pulizia giornaliera di superfici medio-piccole, interne ed esterne. Le uomo a bordo spazzano ambienti medio-grandi. Le stradali sono macchine multiuso da esterno, per la manutenzione delle strade.',
            'Conta anche l\'alimentazione. Le spazzatrici a batteria puliscono grandi aree senza collegarsi a una presa di corrente; per altre esigenze di lavoro ci sono modelli elettrici, a benzina o diesel.',
            'Con Socaf non scegli mai da solo: un consulente valuta con te la spazzatrice giusta per la tua attività e per le tue esigenze.'],
          ['Il canone è costante, senza anticipo, e calcolato sul reale tempo di utilizzo della spazzatrice.',
            'Assistenza tecnica inclusa in entrambe le formule; nel lungo termine anche la manutenzione.',
            '[DA DEFINIRE CON SOCAF: batterie e caricabatterie, carburante per le macchine a benzina o diesel e accessori compresi nel noleggio]']]
      },
      lavamoquette: {
        sospesa: 'PAGINA SOSPESA: da non pubblicare finché Socaf conferma noleggio, slug e perimetro.',
        h1: 'Noleggio lavamoquette e lavatappezzeria',
        title: 'Noleggio lavamoquette e lavatappeti | Socaf',
        meta: 'Noleggio lavamoquette Socaf: macchine per pulire moquette, tappeti e tessuti, con assistenza per tutta la durata. Ritiro e consegna dalle cinque sedi.',
        lede: 'Con Socaf noleggi lavamoquette e lavatappezzeria: macchine di pulizia profonda che aspirano e lavano moquette, tappeti e altri arredi rivestiti, per rimuovere sporco, macchie e odori.',
        formule: ['Il noleggio Socaf ha due formule: a breve termine, da 1 giorno a 6 mesi, e a lungo termine, da 24 a 60 mesi.',
          'Il canone segue il tempo reale di utilizzo e a fine servizio restituisci la macchina.',
          'Formazione all\'uso e assistenza, con i materiali di consumo, sono comprese in entrambe le formule. Il noleggio a lungo termine comprende anche consegna e manutenzione.'],
        q: [['Il noleggio di una lavamoquette conviene quando il trattamento è periodico: moquette e tappezzeria vanno trattate almeno una o due volte all\'anno.',
            'Con il noleggio hai la macchina solo per il tempo del trattamento, senza una spesa iniziale.',
            'A chi la usa spesso conviene acquistarla: è disponibile ogni volta che serve.'],
          ['La scelta dipende dal rivestimento da pulire. Con il sistema a iniezione-estrazione la lavamoquette lava e asciuga rapidamente moquette e tessuti. SOCAF CAR è per interni e tessuti, SW 15 per tessuti imbottiti e interni auto, SABRINA per moquette, tappeti e pavimenti duri.',
            'Contano anche capacità del serbatoio e accessori, come spazzole e ugelli.',
            'Con Socaf non scegli mai da solo: un consulente valuta con te la lavamoquette giusta per la tua attività e per le tue esigenze.'],
          ['Assistenza tecnica inclusa in entrambe le formule; nel lungo termine anche la manutenzione.',
            '[DA DEFINIRE CON SOCAF: periodicità del canone, detergente e accessori compresi nel noleggio della lavamoquette]']]
      }
    };
    var NC = tipo === 'noleggio' ? NOL_COPY[key] : null;
    if (tipo === 'noleggio') {
      var parag = function (arr) {
        return arr.map(function (t) {
          return /^\[DA DEFINIRE/.test(t) ? '<p><span class="todo">' + esc(t) + '</span></p>' : '<p>' + esc(t) + '</p>';
        }).join('');
      };
      var nd = function (sel) { return document.querySelector('[data-nolc="' + sel + '"]'); };
      var fo = nd('formule');
      if (fo) fo.outerHTML = NC && NC.formule ? '<div data-nolc="formule">' + parag(NC.formule) + '</div>' : serveInfo('Formule e durate per questa famiglia: testo da definire con Socaf.');
      [0, 1, 2].forEach(function (i) {
        var el = nd('q' + i); if (!el) return;
        if (NC && NC.q && NC.q[i]) el.innerHTML = parag(NC.q[i]);
        else el.outerHTML = serveInfo('Testo da redigere per questa famiglia.');
      });
      if (NC && NC.usaH) { var uh = nd('usaH'); if (uh) uh.textContent = NC.usaH; }
      if (NC && NC.usaP) { var up = nd('usaP'); if (up) up.textContent = NC.usaP; }
      if (NC && NC.h1) {
        var h1n = document.querySelector('h1'); if (h1n) h1n.textContent = NC.h1;
        document.title = document.title.replace(v.h1, NC.h1);
        document.querySelectorAll('[data-hidden-field]').forEach(function (e) { e.dataset.hiddenField = e.dataset.hiddenField.split('|')[0] + '|' + NC.h1; });
      }
      if (NC && NC.lede) {
        var ld = document.querySelector('.row-testata .lede, .lede') || document.querySelector('.need-info');
        var hh = document.querySelector('h1');
        var nuova = '<p class="lede">' + esc(NC.lede) + '</p>';
        if (ld && ld.classList.contains('lede')) ld.textContent = NC.lede;
        else if (hh) { var vec = hh.parentNode.querySelector(':scope > .need-info'); if (vec) vec.outerHTML = nuova; else hh.insertAdjacentHTML('afterend', nuova); }
      }
      if (NC && NC.sospesa) {
        var dns = document.querySelector('.devnote');
        if (dns) dns.insertAdjacentHTML('beforebegin', '<div class="devnote"><div class="dn-h">DEV NOTE — Pagina sospesa</div><dl><dt>Stato</dt><dd><b>' + esc(NC.sospesa) + '</b></dd></dl></div>');
        setBar(I.base + key + '/ · SOSPESA');
      }
    }
    /* SEO dei documenti copy UX per istanza (nel codice e nelle note DEV) */
    var SEO_IST = NC && NC.title ? { doc: 'D5', title: NC.title, meta: NC.meta } : null;
    /* usato per famiglia (copy UX D7): solo le famiglie con documento */
    var USA_COPY = tipo === 'usato' ? {
      'lavapavimenti-usate': { doc: 'D7', title: 'Lavapavimenti industriale usata: usato garantito | Socaf',
        meta: 'Lavapavimenti industriale usata Socaf in formula usato garantito, con garanzia da 3 a 12 mesi. Richiedi la disponibilità dei modelli.',
        approf: 'Comprare una lavapavimenti industriale usata' },
      'spazzatrici-usate': {"doc": "D7", "title": "Spazzatrici usate e motoscopa usata | Socaf", "meta": "Spazzatrici: usato garantito Socaf, garanzia da 3 a 12 mesi. Spazzatrici usate stradali, uomo a bordo e uomo a terra, ricondizionate. Chiedi disponibilità.", "approf": "Spazzatrice usata: quando conviene comprarla"},
      'aspiratori-usati': {"doc": "D7", "title": "Aspiratori usati: industriali e professionali | Socaf", "meta": "Aspiratori: usato garantito Socaf. Aspiratori usati professionali, industriali e per olio e trucioli, ricondizionati e garantiti da 3 a 12 mesi.", "approf": "Come scegliere un aspiratore usato", "faq1": "Come trovo l'aspiratore usato adatto alla mia attività?"},
      'altri-macchinari-usati': {"doc": "D7", "approf": "Quando conviene un macchinario usato", "title": "Monospazzola per pavimenti usata e altri macchinari | Socaf", "meta": "Monospazzola per pavimenti usata e altri macchinari in usato garantito Socaf, ricondizionati e garantiti da 3 a 12 mesi. Chiedi disponibilità.", "open": "OP-04"},
      'idropulitrici-usate': {"doc": "D7", "title": "Idropulitrice acqua calda usata: usato garantito | Socaf", "meta": "Idropulitrice acqua calda usata Socaf, ricondizionata e garantita da 3 a 12 mesi. Anche ad acqua fredda e a scoppio. Richiedi la disponibilità.", "approf": "Come scegliere un'idropulitrice usata"}
      /* altri-macchinari-usati: title e meta applicati con badge OPEN (richiesta Sara 16/11/2026): Socaf deve confermare l'usato delle monospazzole e delle vasche lavapezzi (OP-04) in fase di approvazione */
    }[key] : null;
    if (USA_COPY) {
      var ha = [].slice.call(document.querySelectorAll('h2[data-t]')).filter(function (h) { return /Conviene comprare/.test(h.dataset.t); })[0];
      if (ha) ha.textContent = USA_COPY.approf;
      if (USA_COPY.faq1) { var q1 = document.querySelector('.faq details > summary'); if (q1) q1.textContent = USA_COPY.faq1; }
      if (USA_COPY.title) SEO_IST = USA_COPY;
    }
    if (SEO_IST) {
      [['title', SEO_IST.title], ['description', SEO_IST.meta]].forEach(function (m) {
        var el = document.head.querySelector('meta[name="' + m[0] + '"]');
        if (!el) { el = document.createElement('meta'); el.name = m[0]; document.head.appendChild(el); }
        el.content = m[1];
      });
      var dn0 = document.querySelector('.devnote');
      if (dn0) dn0.insertAdjacentHTML('beforebegin', '<div class="devnote"><div class="dn-h">DEV NOTE — SEO della pagina (copy UX ' + SEO_IST.doc + ')</div><dl>' +
        '<dt>Title</dt><dd>' + esc(SEO_IST.title) + (SEO_IST.open ? ' <span class="openpoint">OPEN · ' + SEO_IST.open + '</span>' : '') + '</dd><dt>Meta description</dt><dd>' + esc(SEO_IST.meta) + (SEO_IST.open ? ' <span class="openpoint">OPEN · ' + SEO_IST.open + '</span>' : '') + '</dd>' +
        (SEO_IST.open ? '<dt>Da confermare</dt><dd>Keyword « monospazzola per pavimenti usata » da non pubblicare in title e H1 finché Socaf non conferma che monospazzole e vasche lavapezzi sono disponibili come usato; altrimenti la keyword va riassegnata. <span class="openpoint">' + SEO_IST.open + '</span></dd>' : '') +
        '<dt>Dove</dt><dd>Plugin SEO (Yoast / Rank Math) della pagina. Nel mockup sono anche nell\'<code>&lt;head&gt;</code>, generati dallo script.</dd></dl></div>');
    }

    /* macchine */
    var grid = document.querySelector('[data-grid]');
    if (grid && CAT) {
      var subs = v.subs || (v.famcat ? CAT.sottoDiFamiglia(v.famcat) : []), list = [];
      subs.forEach(function (sk) { list = list.concat((CAT.MACCHINE[sk] || []).slice(0, tipo === 'settore' ? 2 : 1)); });
      if (tipo === 'noleggio' || tipo === 'usato') { list = []; subs.forEach(function (sk) { list = list.concat(CAT.MACCHINE[sk] || []); }); }
      grid.innerHTML = list.slice(0, 8).map(cardMacchina).join('');
    }
    /* macrosettore Industria e acquisti verdi PA (richiesta Socaf, novembre 2026) */
    if (tipo === 'settore' && grid) {
      var rowG = grid.closest('.row');
      if (rowG && key === 'industria') rowG.insertAdjacentHTML('afterend', righeMacroIndustria(I));
      if (rowG && key === 'pubblica-amministrazione') rowG.insertAdjacentHTML('afterend', righePAVerdi());
    }
    /* referenze del settore */
    var rg = document.querySelector('[data-referenze]');
    if (rg) {
      if (v.ref && v.ref.length) rg.innerHTML = v.ref.map(cardReferenza).join('');
      else { var rw = rg.closest('.row'); if (rw) rw.remove(); }
    }
    /* le altre istanze */
    var ch = document.querySelector('[data-altri]');
    if (ch) {
      var extra = [].slice.call(ch.querySelectorAll('.is-open')).map(function (e) { return e.outerHTML; }).join('');
      ch.innerHTML = Object.keys(I.lista).filter(function (k) { return !I.lista[k].padre; }).map(function (k) {
        return k === key ? '<span class="chip" aria-current="true">' + esc(I.lista[k].nome) + '</span>'
                         : '<a class="chip" href="' + route(I.base + k + '/') + '" data-url="' + I.base + k + '/">' + esc(I.lista[k].nome) + '</a>';
      }).join('') + extra;
    }
    /* sede */
    if (v.sede) {
      var s = v.sede, m = document.querySelector('[data-sede-main]');
      if (m && !s.main) m.remove();
      var ad = document.querySelector('[data-sede-addr]');
      if (ad) ad.innerHTML = esc(s.co) + '<br>' + s.addr.split(/, (?=\d{5})/).map(esc).join('<br>') + '<br>Italia';
      var te = document.querySelector('[data-sede-tel]');
      if (te) te.innerHTML = '<a href="tel:' + s.tel.replace(/\s/g, '') + '">' + esc(s.tel) + '</a><br><a href="mailto:' + s.mail + '">' + s.mail + '</a>';
      var sc = document.querySelector('[data-sedi-corrente]'); if (sc) sc.dataset.sedi = s.slug;
    }
  }

  /* D20 — pagine di Servizi e Azienda */
  var PAGINE = {
    '/servizi/': { h1: 'Servizi', fonte: '/servizi/', sez: 'Servizi', corpo: false,
      figli: ['/servizi/pronto-intervento/', '/servizi/consulenza-tecnica/', '/servizi/soluzioni-finanziarie/', '/servizi/supervalutazione-dell-usato/'] },
    '/servizi/pronto-intervento/': { fonte: '/servizi/pronto-intervento/', sez: 'Servizi', macchine: true, sedi: true, form: 'Richiedi un intervento' },
    '/servizi/consulenza-tecnica/': { fonte: '/servizi/consulenza-tecnica/', sez: 'Servizi', macchine: true, sedi: true, form: 'Richiedi una consulenza' },
    '/servizi/soluzioni-finanziarie/': { fonte: '/servizi/soluzioni-finanziarie/', sez: 'Servizi', form: 'Richiedi maggiori informazioni' },
    '/servizi/supervalutazione-dell-usato/': { h1: "Supervalutazione dell'usato", fonte: '/servizi/supervalutazione-dell-usato/', sez: 'Servizi', form: 'Richiedi la supervalutazione del tuo usato' },
    '/azienda/': { h1: 'Azienda', sez: 'Azienda', corpo: false, lede: 'Dal 1982 Socaf distribuisce soluzioni per la pulizia professionale. Dal 1° gennaio 2027 è un\'unica azienda con Bottoni e Tecno Clean: 5 sedi tra Lombardia, Veneto e Friuli e 50.000 clienti attivi.',
      figli: ['/azienda/chi-siamo/', '/azienda/innovazione-tecnologica/', '/azienda/il-nostro-impegno/', '/azienda/referenze/', '/azienda/certificazioni/', '/azienda/lavora-con-noi/'] },
    '/azienda/chi-siamo/': { h1: 'Chi siamo', fonte: ['/socaf/', { fonte: '/aziende/', h: 'Socaf, Bottoni e Tecno Clean' }], sez: 'Azienda', sedi: true, form: 'Richiedi maggiori informazioni', integrazione: true },
    '/azienda/innovazione-tecnologica/': { fonte: '/servizi/innovazione-tecnologica/', sez: 'Azienda', form: 'Richiedi maggiori informazioni' },
    '/azienda/il-nostro-impegno/': { fonte: '/il-nostro-impegno/', sez: 'Azienda' },
    '/azienda/certificazioni/': { h1: 'Certificazioni', sez: 'Azienda', corpo: false, certificazioni: true, form: 'Richiedi maggiori informazioni',
      lede: 'Socaf ha un sistema di gestione per la qualità certificato ISO 9001 e distribuisce prodotti Ecolabel UE.' },
    '/prodotti-per-la-pulizia/bclean/': { h1: 'BClean', sez: 'Prodotti', sezNome: 'Detergenti, attrezzature e consumabili', corpo: false, bclean: true, form: 'Richiedi informazioni sui prodotti Bclean',
      lede: 'Bclean è il marchio Socaf di detergenti professionali e prodotti in carta.' },
    '/azienda/lavora-con-noi/': { h1: 'Lavora con noi', fonte: ['/careers/', { fonte: '/lavora-con-noi/', h: 'Candidati' }], sez: 'Azienda', form: 'Invia la tua candidatura' },
    '/azienda/referenze/': { h1: '', sez: '', corpo: false, referenze: true,
      lede: '' }
  };
  Object.keys(REFERENZE).forEach(function (k) {
    PAGINE['/azienda/referenze/' + k + '/'] = { h1: REFERENZE[k].nome, fonte: '/referenze/' + k + '/', sez: '', ref: k };
  });

  function renderPagina() {
    if (!document.body || document.body.dataset.tpl !== 'pagina') return;
    var url = param('p') || '/servizi/pronto-intervento/', P = PAGINE[url];
    if (!P) { url = '/servizi/pronto-intervento/'; P = PAGINE[url]; }
    document.body.dataset.slug = url;   /* per regole di pagina (es. testata di Referenze) */
    var fonti = [].concat(P.fonte || []), t0 = TESTI[typeof fonti[0] === 'string' ? fonti[0] : ''] || {};
    var CU = COPY_UX_PAG[url] || {};
    var h1 = CU.h1 || P.h1 || t0.t || '';
    var sezUrl = P.sez === 'Servizi' ? '/servizi/' : P.sez === 'Prodotti' ? '/prodotti-per-la-pulizia/' : '/azienda/';
    if (CU.title) {
      [['title', CU.title], ['description', CU.meta]].forEach(function (m) {
        var el = document.head.querySelector('meta[name="' + m[0] + '"]');
        if (!el) { el = document.createElement('meta'); el.name = m[0]; document.head.appendChild(el); }
        el.content = m[1];
      });
      var dnp = document.querySelector('.devnote');
      if (dnp) dnp.insertAdjacentHTML('beforebegin', '<div class="devnote"><div class="dn-h">DEV NOTE — SEO della pagina (copy UX D20)</div><dl>' +
        '<dt>Title</dt><dd>' + esc(CU.title) + '</dd><dt>Meta description</dt><dd>' + esc(CU.meta) + '</dd>' +
        '<dt>Dove</dt><dd>Plugin SEO (Yoast / Rank Math) della pagina. Nel mockup sono anche nell\'<code>&lt;head&gt;</code>, generati dallo script.</dd></dl></div>');
    }

    /* breadcrumbs */
    var cr = a('/', 'Home') + '<span class="sep">/</span>';
    if (url !== sezUrl) cr += a(sezUrl, P.sezNome || P.sez) + '<span class="sep">/</span>';
    if (P.ref) cr += a('/azienda/referenze/', '') + '<span class="sep">/</span>';
    set('[data-p-crumbs]', cr + '<span aria-current="page">' + esc(h1) + '</span>');
    set('[data-p-h1]', esc(h1));
    var lede = [CU.lede, P.lede, t0.sub].filter(function (x) { return x != null; })[0];   /* '' = testo tolto: il paragrafo resta vuoto */
    var ld = document.querySelector('[data-p-lede]');
    var claim = CU.claim || t0.claim;
    if (ld && claim && !P.lede) ld.insertAdjacentHTML('beforebegin', '<p class="claim">' + esc(claim) + '</p>');
    if (ld) { if (lede != null) ld.textContent = lede; else ld.outerHTML = serveInfo('Testo introduttivo: da fornire.'); }

    /* corpo */
    var secs = sezioniDa(P.fonte);
    if (COPY_UX_SEZ[url]) secs = secs.map(function (s, i) {
      var c = COPY_UX_SEZ[url][i]; if (!c) return s;
      return { h: c.h !== undefined ? c.h : s.h, b: c.b || s.b };
    });
    if (P.corpo === false) drop('corpo');
    else set('[data-p-corpo]', secs.length ? secs.map(function (s) {
      return (s.h ? '<h2>' + esc(s.h) + '</h2>' : '') + '<div class="testo">' + testoHtml(s.b) + '</div>';
    }).join('') + (P.ref ? '<p class="small"> ' + a('/settori/' + REFERENZE[P.ref].settore + '/', ISTANZE.settore.lista[REFERENZE[P.ref].settore].nome) + '</p>' : '')
      : serveInfo('Su socaf.it questa pagina ha solo il testo di apertura: il resto è da fornire.'));

    /* elenco */
    if (P.figli) {
      set('[data-p-elenco]', P.figli.map(function (f) {
        var Q = PAGINE[f], t = TESTI[[].concat(Q.fonte || [])[0]] || {};
        var nome = Q.h1 || t.t || f, desc = Q.lede || t.sub || '';
        if (desc.length > 170) desc = desc.slice(0, 167).replace(/\s+\S*$/, '') + '…';
        return '<article class="card"><div class="card-media ph ph-wide">Immagine</div><div class="card-body">' +
          '<span class="card-name">' + esc(nome) + '</span><p class="card-desc">' + esc(desc) + '</p>' +
          a(f, 'Vedi', 'card-link') + '</div></article>';
      }).join(''));
    } else if (P.referenze) {
      var el = document.querySelector('[data-p-elenco]'); if (el) el.className = 'grid grid-3';
      set('[data-p-elenco]', Object.keys(REFERENZE).map(cardReferenza).join(''));
    } else drop('elenco');

    if (!P.macchine) drop('macchine');
    if (!P.sedi) drop('sedi');
    if (!P.form) drop('form'); else set('[data-p-form]', esc(P.form));
    /* Chi siamo: sezione delle persone (fotografie quadrate, composizione editoriale).
       Foto segnaposto ritagliate dagli scatti Socaf; nomi e ruoli da fornire (vedi open points) */
    if (url === '/azienda/chi-siamo/') {
      var rc = document.querySelector('[data-p-if="corpo"]');
      if (rc) {
        var pers = ['p1', 'p2', 'p4', 'p3', 'p6', 'p8'];
        rc.insertAdjacentHTML('afterend', '<div class="row row-persone"><section class="block">' +
          '<span class="block-id"></span>' +
          '<h2>Le persone</h2>' +
          '<div class="persone">' + pers.map(function (p, i) {
            return '<figure class="persona persona-' + (i + 1) + '"><img src="' + BASE + 'assets/images/persone/' + p + '.jpg" alt="" loading="lazy">' +
              '<figcaption><b>[Nome Cognome]</b><span>[Ruolo]</span></figcaption></figure>';
          }).join('') + '</div></section></div>');
      }
    }
    /* Lavora con noi: il modulo è quello di candidatura del sito attuale (campi e testi reali) */
    if (url === '/azienda/lavora-con-noi/') {
      var fc = document.querySelector('[data-p-if="form"] .form');
      if (fc) {
        set('[data-p-form]', 'Compila il modulo per inviare la tua candidatura.');
        var sub = fc.querySelector('.form-sub'); if (sub) sub.remove();
        fc.querySelector('.fields').innerHTML =
          '<div class="field"><label for="c-nome">Nome *</label><input id="c-nome" required></div>' +
          '<div class="field"><label for="c-cognome">Cognome *</label><input id="c-cognome" required></div>' +
          '<div class="field"><label for="c-mail">Email *</label><input id="c-mail" type="email" required></div>' +
          '<div class="field"><label for="c-tel">Telefono *</label><input id="c-tel" type="tel" required></div>' +
          '<div class="field full"><label for="c-cv">Carica il CV *</label><input id="c-cv" type="file" required accept=".pdf,.doc,.docx"></div>' +
          '<div class="field full"><label for="c-msg">Messaggio</label><textarea id="c-msg"></textarea></div>' +
          '<div class="field full" data-hidden-field="pagina di provenienza|Lavora con noi"></div>' +
          '<label class="consent full"><input type="checkbox" required> Acconsento a che i miei dati personali vengano utilizzati in accordo con la <a href="#">Privacy</a> e <a href="#">Cookie Policy</a>. *</label>' +
          '<label class="consent consent-lungo full"><input type="checkbox"> Acconsento all\'uso dei miei dati personali per finalità di marketing diretto correlate ai servizi offerti.</label>';
        var inv = fc.querySelector('button[type=submit]'); if (inv) inv.textContent = 'Invia candidatura';
        var tel = fc.querySelector('a[href^="tel:"]'); if (tel) tel.remove();
      }
    }
    /* novità novembre 2026: integrazione e video in Chi siamo · pagina Certificazioni · pagina BClean */
    var ancoraNovita = document.querySelector('[data-p-if="corpo"]') || document.querySelector('.wrap > .row');
    if (ancoraNovita) {
      if (P.integrazione) ancoraNovita.insertAdjacentHTML('afterend', righeIntegrazione());
      if (P.certificazioni) ancoraNovita.insertAdjacentHTML('afterend', righeCertificazioni());
      if (P.bclean) { ancoraNovita.insertAdjacentHTML('afterend', righeBclean()); bcleanTab(); }
    }
    document.querySelectorAll('[data-p-hidden]').forEach(function (e) { e.dataset.hiddenField = 'pagina di provenienza|' + h1; });

    var hd = document.querySelector('[data-header]'); if (hd) hd.dataset.header = P.sez;
    document.title = 'D20 · ' + h1 + ' — Wireframe Socaf';
    setBar(url + (P.fonte ? ' · testi da socaf.it' + [].concat(P.fonte).map(function (f) { return ' ' + (f.fonte || f); }).join(' +') : ''));
    function drop(n) { var r = document.querySelector('[data-p-if="' + n + '"]'); if (r) r.remove(); }
  }

  /* Testi lunghi → pannello a schede: indice dei titoli a sinistra, un solo
     contenuto alla volta a destra. Su mobile l'indice è una fila di pillole.
     Si applica a ogni blocco con almeno due sezioni (titolo + testo). */
  var nTabs = 0;
  /* modi di lettura degli elenchi a linguette su mobile: « Elenco » (tutti i punti, tocco = descrizione, poi si torna all'elenco) e « Punto per punto » (Precedente / Successivo) */
  var T_VISTA = '<div class="t-vista" role="group" aria-label="Modo di lettura"><button type="button" data-vista="elenco" aria-pressed="true" title="Tutti i punti insieme"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3"/><circle cx="4.5" cy="12" r="1.3"/><circle cx="4.5" cy="18" r="1.3"/></svg><span>Panoramica</span></button><button type="button" data-vista="passi" aria-pressed="false" title="Un punto alla volta"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="5" width="10" height="14" rx="2.5"/><path d="M3 8.5v7M21 8.5v7"/></svg><span>Sfoglia</span></button></div>';
  var T_BACK = '<button type="button" class="t-back">‹ Torna all\'elenco</button>';
  /* COPY UX delle pagine settore (documenti « D9 … copy per UX »).
     h2: { numero blocco: titolo }; tab: le sei voci del testo di approfondimento, null = invariata,
     { h: titolo, b: [paragrafi] } (« [DA …] » = segnaposto evidenziato); faq: le quattro domande;
     altProd / altRef: alt delle immagini dei prodotti e dei loghi ('' = decorativa). */
  var COPY_SETT = {
    'industria': {
      title: 'Macchine per la pulizia industriale | Socaf',
      meta: 'Macchine per la pulizia industriale Socaf: lavapavimenti, spazzatrici, aspiratori, idropulitrici e robot per le pulizie industriali. Chiedi una consulenza.',
      lede: 'Nell\'industria igiene e pulizia incidono sulla resa degli impianti e sulla salute degli operatori. Dal 1982 Socaf affianca le aziende alimentari, chimico-farmaceutiche, manifatturiere e metalmeccaniche con macchine per la pulizia industriale e consulenza tecnica su macchine e detergenti.',
      h2: { 6: 'Pulizie industriali Socaf' },
      altProd: ['', '', '', ''], altRef: ['Logo Amica Chips', 'Logo Lupo S.r.l.'],
      tab: [
        { h: 'Dal 1982 al fianco dell\'industria', b: ['Socaf lavora con l\'industria alimentare, chimico-farmaceutica, manifatturiera, metalmeccanica e pesante. Per ogni comparto propone macchine, detergenti e attrezzature adatti al tipo di sporco e alle regole del settore.'] },
        { h: 'Quali macchine per la pulizia industriale scegliere?', b: ['La macchina si sceglie partendo dal risultato da ottenere: superficie, tipo di sporco e ore di utilizzo. Per le grandi superfici servono lavapavimenti e spazzatrici uomo a bordo, per polveri fini, trucioli e liquidi gli aspiratori industriali, per impianti e macchinari le idropulitrici ad alta pressione.', 'Sono macchine pensate per lavorare ore in continuità. Per sfruttarne potenza ed efficacia conta usarle al meglio e conoscere tutti gli accessori: Socaf lo insegna agli operatori.'] },
        { h: 'Soluzioni diverse per ogni esigenza di pulizia industriale', b: ['Nell\'industria alimentare non basta curare la produzione: contano anche le richieste del cliente finale, in un quadro di normative rigide. Socaf offre una consulenza tecnica a 360°, sulle macchine per la pulizia e sui prodotti di detergenza, per rispettare le regole e ottimizzare il lavoro degli operatori in modo efficace.', 'L\'industria manifatturiera usa impianti sofisticati che richiedono macchine per la pulizia specifiche, come i sistemi di lavaggio ad alta pressione e gli aspiratori industriali. La gamma Socaf copre le diverse applicazioni e si adatta alle esigenze dei clienti, che cambiano nel tempo.', 'Nell\'industria pesante si accumulano sporco voluminoso e polveri fini. Per fonderie, acciaierie, porti e segherie Socaf propone spazzatrici uomo a bordo adatte a grandi aree e ambienti difficili, e aspiratori industriali trifase per grandi quantità di materiali. Il servizio post vendita è efficace e veloce.'] },
        { b: ['Amica Chips pulisce i propri ambienti industriali con lavapavimenti uomo a terra, lavapavimenti uomo a bordo, aspiratori industriali e impianti fissi di lavaggio. Le macchine lavorano insieme a più tipi di detergenti e di attrezzature.'] },
        { b: ['[DA DEFINIRE CON SOCAF: testo su igiene e sanificazione nell\'industria alimentare]'] },
        { b: ['[DA DEFINIRE CON SOCAF: testo su come si dimensiona il parco macchine in un\'azienda industriale]'] }
      ]
    },
    'imprese-di-pulizia': {
      title: 'Forniture imprese di pulizia: macchine e servizi | Socaf',
      meta: 'Forniture imprese di pulizia: lavapavimenti, spazzatrici e monospazzole, noleggio, formazione e assistenza sul campo. Richiedi informazioni.',
      h1: 'Forniture per imprese di pulizia: prodotti, macchine e servizi',
      lede: 'Le forniture per imprese di pulizia comprendono detergenti, carta, sacchi e macchine pensate per chi fa questo mestiere. Socaf, attiva dal 1982, le completa con servizi che rendono il lavoro più facile e più competitivo. Propone il supporto nella scelta delle soluzioni, il noleggio a lungo termine, la formazione dedicata, l\'assistenza sul campo e la consulenza personalizzata.',
      h2: { 6: 'Servizi e noleggio per le imprese di pulizia' },
      tab: [
        { h: 'Appalti diversi, una flotta flessibile', b: ['Le imprese di pulizia gestiscono appalti in ambienti diversi, dall\'industria alla grande distribuzione, dalla logistica agli enti pubblici, con committenti sempre più esigenti e margini più bassi.', 'Socaf affianca l\'impresa nella scelta della soluzione per ogni appalto. In base agli spazi da pulire e ai tempi a disposizione, i consulenti indicano come intervenire, quale attrezzatura usare e come usarla per risparmiare tempo e fatica.'] },
        { h: 'Lavapavimenti uomo a terra e compatte', b: ['Socaf fornisce tutto quello che serve nei cantieri dell\'impresa: detergenti, carta, sacchi, carrelli, attrezzature per lo spolvero e il lavaggio e macchine facili da usare per gli operatori.', 'Le consegne seguono piani efficienti e coprono tutto il territorio nazionale.'] },
        { h: 'Spazzatrici e monospazzole', b: ['Per la flotta delle imprese di pulizia Socaf propone lavapavimenti e spazzatrici uomo a bordo con batterie al litio e con la geolocalizzazione dei mezzi, in ottica 4.0.', 'Sono macchine adatte alla pulizia ordinaria e straordinaria, sia nelle aree produttive sia negli uffici.'] },
        { h: 'Noleggio a lungo termine per ogni appalto', b: ['Il noleggio a lungo termine, da 24 a 60 mesi, si calibra sulla durata effettiva degli appalti. Per esigenze più brevi Socaf propone il noleggio a breve termine, da 1 giorno a 6 mesi. Formazione all\'uso e assistenza tecnica sono incluse in entrambe; nel lungo termine anche consegna e manutenzione.', 'Chi preferisce l\'acquisto trova l\'usato garantito, con garanzia da 3 a 12 mesi, e formule di finanziamento personalizzate.'] },
        { h: 'Formazione, assistenza sul campo e consulenza', b: ['La formazione dedicata prepara gli operatori che usano le macchine e i prodotti di detergenza. L\'assistenza sul campo riduce al minimo i tempi di fermo macchina.', 'La consulenza personalizzata ti porta alla soluzione più adatta alle esigenze di ogni commessa.'] },
        { h: 'Come dimensionare la flotta di macchine', b: ['Progect ha scelto lavapavimenti uomo a bordo e spazzatrici dello stesso tipo, alimentate a batterie al litio e con la flotta geolocalizzata, per pulire sia le aree produttive sia gli uffici dei propri clienti.', '[DA SCRIVERE CON SOCAF: criteri per dimensionare la flotta di un\'impresa di pulizia in base al numero e al tipo di commesse]'] }
      ],
      faq: ['Quale macchina serve per un appalto di pulizia?', 'Quanto dura il noleggio a lungo termine?', 'Come si forma il personale sulle macchine?', 'Che assistenza è prevista in caso di fermo macchina?']
    },
    'horeca': {
      title: 'Pulizie in hotel: macchine per l\'Ho.Re.Ca. | Socaf',
      meta: 'Pulizie in hotel, ristoranti e bar: lavapavimenti, spazzatrici, idropulitrici e noleggio Socaf. Chiedi consulenza ai nostri tecnici.',
      h1: 'Pulizie in hotel, ristoranti e bar con Socaf',
      lede: ['Igiene e pulizia contano in ogni settore e ambiente di lavoro, e ancora di più nell\'Ho.Re.Ca., che riunisce hotel, ristoranti, bar e aziende di catering. Per le pulizie in hotel e negli altri locali Socaf propone prodotti chimici detergenti, attrezzature e macchine per la pulizia e l\'igienizzazione quotidiana di ogni tipo di superficie.', ''],
      tab: [
        { h: 'Macchine e prodotti Socaf per chi possiede o gestisce hotel, ristoranti e bar', b: ['Per il settore Ho.Re.Ca. Socaf propone detergenti, attrezzature e macchine. Per la cucina ci sono detergenti e brillantanti per lavastoviglie professionali, sgrassanti per piani e attrezzature e disincrostanti per la manutenzione delle macchine. In cucina e al bar servono lavastoviglie, lavabicchieri, lavapentole e macchine del ghiaccio. Per pavimenti e superfici ci sono lavapavimenti, spazzatrici, idropulitrici e robot lavapavimenti; per moquette e tessuti, le lavatappezzeria.'] },
        { h: 'Pulizia di fondo anche in cucina, con Socaf', b: ['Le cucine sono gli ambienti con lo sporco più ostinato: oltre all\'igiene quotidiana serve una pulizia di fondo. Gli sgrassanti tolgono il grasso da piani e attrezzature, le idropulitrici ad acqua calda sciolgono grasso e incrostazioni, i generatori di vapore igienizzano le superfici. I tecnici Socaf indicano prodotti, dosaggi e frequenze adatti alla tua cucina e installano anche gli impianti industriali.'] },
        { h: 'Una soluzione per ogni area', b: ['Hall, corridoi e sale accumulano polvere di continuo e vanno puliti spesso. Le lavapavimenti piccole, compatte e leggere, sono pensate per la pulizia quotidiana degli hotel. I robot lavapavimenti puliscono in autonomia, senza fermare il servizio. All\'esterno, per cortili e parcheggi, ci sono spazzatrici e idropulitrici.'] },
        { b: ['Oltre all\'acquisto, Socaf propone il noleggio a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all\'uso e assistenza tecnica sono incluse in entrambe; nel lungo termine anche consegna e manutenzione. Con il lungo termine il canone è costante, segue il reale tempo di utilizzo ed è completamente deducibile, senza ammortamenti. Si noleggiano tutte le macchine Socaf, comprese lavastoviglie e lavatrici.'] },
        { b: ['Hai un ristorante, un hotel o un\'azienda di catering e cerchi un supporto concreto per la pulizia e l\'igienizzazione? L\'esperienza di Lupo Srl mostra come lavora chi sceglie Socaf nella ristorazione.', 'Lupo Srl, azienda partner di Socaf, usa i detergenti, gli accessori e le attrezzature Socaf, tra cui le lavapavimenti, per curare l\'immagine dei propri ristoranti. Punta così su qualità e stile nel servizio offerto ai clienti, con macchine e prodotti scelti appositamente per questo scopo.'] },
        null
      ]
    },
    'retail': {
      title: 'Pulizia supermercati: macchine per il retail | Socaf',
      meta: 'Pulizia supermercati e pulizie negozio: lavapavimenti, spazzatrici e robot lavapavimenti Socaf per aree di vendita affollate e tempi di intervento ridotti.',
      h1: 'Pulizia dei supermercati: prodotti e macchine per il retail',
      lede: 'Per supermercati, ipermercati e gallerie commerciali di GD e GDO Socaf propone prodotti e attrezzature per la pulizia, lavapavimenti, spazzatrici e robot, con assistenza in loco.',
      h2: { 4: 'Le macchine per i punti vendita', 6: 'Pulizia di supermercati e punti vendita' },
      tab: [
        { h: 'Nei supermercati e nelle gallerie commerciali la pulizia ha spazi affollati e tempi ridotti', b: ['Supermercati, ipermercati e gallerie commerciali della grande distribuzione (GD) e della grande distribuzione organizzata (GDO) hanno aree di vendita molto affollate e tempi stretti per la pulizia. Servono macchine produttive, rapide e affidabili, in sicurezza per tutti i 360 giorni lavorativi dell\'anno.'] },
        { h: 'Macchine e assistenza per i punti vendita', b: ['Socaf è partner delle principali catene della distribuzione, direttamente o tramite imprese di servizio e cooperative, con la sua gamma di macchine e un\'assistenza in loco che riduce al minimo i fermi macchina.', 'Le lavapavimenti uomo a terra puliscono superfici di media dimensione ad alto tasso di frequentazione. Le spazzatrici uomo a terra, facilmente manovrabili e silenziose, servono la pulizia giornaliera di superfici medio-piccole, interne ed esterne. I robot lavapavimenti, dotati di sensori, lavorano senza guida dell\'operatore anche in ambienti trafficati.', 'Nelle ore di chiusura le spazzatrici uomo a bordo puliscono in fretta corsie e aree comuni.'] },
        { h: 'L\'esperienza di Socaf nel cleaning', b: ['Per i reparti alimentari dei punti vendita (macelleria, pescheria, gastronomia, pasticceria e panetteria) Socaf propone sistemi di deter-disinfezione senza cloro. Il metodo senza schiuma serve anche per lavare i pavimenti con la lavasciuga.', 'Completano l\'offerta il noleggio, la supervalutazione dell\'usato, le formule di finanziamento e il pronto intervento entro 48 ore dalla chiamata.'] },
        { b: ['Se gestisci una catena, un supermercato o un negozio e valuti nuove soluzioni di pulizia e sanificazione delle aree di vendita, Socaf ti propone lavapavimenti, spazzatrici e robot lavapavimenti da acquistare. Lavapavimenti e spazzatrici sono disponibili anche a noleggio.', 'Il Gigante, azienda della grande distribuzione presente dal 1972 in Lombardia, Piemonte ed Emilia Romagna con supermercati cittadini, centri commerciali e grandi superfici, ha scelto le lavapavimenti Socaf, fornite direttamente o tramite i suoi partner. Le macchine puliscono il pavimento e le altre superfici orizzontali dei punti vendita. Dal 2015 Socaf segue anche l\'assistenza tecnica di gran parte dei punti vendita, con interventi rapidi e macchine sostitutive quando servono.'] },
        null, null
      ]
    },
    'logistica': {
      title: 'Attrezzature per la logistica: pulizia magazzini | Socaf',
      meta: 'Attrezzature per la logistica: lavapavimenti, spazzatrici e robot per la pulizia di magazzini e capannoni. Chiedi una consulenza a Socaf.',
      h1: 'Attrezzature per la logistica: pulire i magazzini',
      lede: 'Produttività, precisione e sicurezza sono gli obiettivi di ogni azienda della logistica, che gestisce le attività di magazzino con rapidità e con il minimo di errori. Le attrezzature per la logistica di Socaf comprendono lavapavimenti uomo a bordo, spazzatrici uomo a bordo e robot spazzatrici per i pavimenti di grandi superfici. Socaf affianca il cliente con consulenza e supporto post vendita in loco.',
      h2: { 6: 'Pulizia di magazzini e capannoni' },
      tab: [
        { h: 'La pulizia professionale rende gli spazi più sicuri', b: ['In magazzino ogni attività deve essere rapida e precisa, e la pulizia deve inserirsi in questi ritmi senza ostacolarli. Una pulizia professionale crea un ambiente ordinato, sanificato e sicuro per gli operatori e aiuta la produttività.'] },
        { h: 'Socaf dal 1982: macchine robuste per situazioni difficili', b: ['I magazzini sono spazi ampi e polverosi, con residui solidi come trucioli, sabbia e cartone. Le spazzatrici uomo a bordo li raccolgono in tempi ridotti e il robot spazzatrice BEETLE si integra con le porte scorrevoli del magazzino. Le lavapavimenti uomo a bordo lavano le grandi superfici.'] },
        { h: 'Noleggio Full Rent con assistenza', b: ['Formazione all\'uso e assistenza tecnica sono incluse in entrambe le formule di noleggio. Con il lungo termine, da 24 a 60 mesi, sono incluse anche consegna e manutenzione, con un canone fisso nel tempo. Nella logistica le superfici cambiano spesso: noleggiare una motoscopa evita di investire in un mezzo che rischia di diventare inadatto nel breve termine.'] },
        { b: ['Per i magazzini Socaf offre anche il pronto intervento entro 48 ore e la supervalutazione dell\'usato all\'acquisto di macchine nuove. La consulenza aiuta a scegliere tra acquisto e noleggio, con formule di finanziamento personalizzate.'] },
        { b: ['XPO Logistics è un gruppo internazionale con sedi in tutta Europa: offre servizi logistici, di trasporto e di assistenza per la gestione della catena di approvvigionamento e lavora con clienti di ogni settore in tutto il mondo. Per pulire magazzini e capannoni ha scelto Socaf come partner: usa spazzatrici uomo a bordo e lavapavimenti uomo a bordo, in formula Full Rent, insieme ai prodotti di detergenza che Socaf ha selezionato per le sue esigenze. I detergenti sono scelti ad hoc per risolvere problemi di pulizia specifici, e l\'insieme di macchine e prodotti serve a sanificare gli spazi ogni giorno e a pulire a fondo, in modo completo, magazzini e capannoni, con efficienza e sicurezza per chi ci lavora.'] },
        { b: ['[DA DEFINIRE CON SOCAF: testo su come si dimensiona il parco macchine in un\'azienda logistica]'] }
      ]
    },
    'officine-metalmeccanica': {
      title: 'Aspiratore da officina e metalmeccanica | Socaf',
      meta: 'Aspiratore da officina Socaf: aspiratori per olio e trucioli, vasche lavapezzi e idropulitrici ad acqua calda per la metalmeccanica. Chiedi una consulenza.',
      h1: 'Aspiratore da officina e macchine per la metalmeccanica',
      lede: 'Come aspiratori da officina Socaf propone i TECNOIL, adatti all\'industria meccanica e al trattamento dei metalli: aspirano polveri e residui solidi, oli, refrigeranti ed emulsioni. Per officine e metalmeccanica ci sono anche vasche lavapezzi e idropulitrici ad acqua calda, con una consulenza per scegliere il modello.',
      h2: { 6: 'Pulizia in officina: dall\'aspirazione al lavaggio' },
      tab: [
        { h: 'Le esigenze di pulizia di un\'officina', b: ['Pulire e aspirare in un contesto industriale sono operazioni complesse, che talvolta espongono a fattori di rischio. In officina si raccolgono polveri, residui solidi, oli, refrigeranti, emulsioni e trucioli, e si sgrassano motori e componenti.', 'Socaf propone aspiratori per olio e trucioli, vasche lavapezzi e idropulitrici ad acqua calda. Nelle officine la vasca lavapezzi serve a lavare i prodotti prima della consegna al cliente.'] },
        { h: 'Il lavaggio dei pezzi nelle vasche', b: ['Le vasche lavapezzi Socaf lavano pezzi di varie dimensioni con differenti processi: ad acqua calda con detergenti biodegradabili o ad acqua fredda, meccanici o manuali. Il cestello rotante e gli ugelli ad alta pressione permettono lavaggi molto performanti.', 'La vasca accorcia i tempi di pulizia e risparmia fatica all\'operatore; consuma meno acqua del lavaggio con acqua corrente e lava con acqua e detergenti riscaldati.'] },
        { h: 'Aspiratore officina: oli e trucioli', b: ['Gli aspiratori TECNOIL, a uso continuo, aspirano oli, refrigeranti, emulsioni e trucioli e rimettono i liquidi filtrati nella macchina utensile.', 'Aspirano anche polveri, residui solidi e liquidi misti a fango. Così riducono il fermo macchina e permettono di riutilizzare l\'olio refrigerante.'] },
        { h: 'L\'acqua calda contro il grasso', b: ['Le idropulitrici ad acqua calda Socaf rimuovono sporco, grasso e residui oleosi, anche dai componenti di macchine sporche di olio e dai motori. L\'acqua ad alta temperatura riduce i tempi di pulizia.', 'L\'acqua in pressione e il calore della serpentina agiscono insieme contro lo sporco grasso, anche su grandi superfici da lavare e asciugare in breve tempo.'] },
        { h: 'Come scegliere la macchina per l\'officina', b: ['Gli aspiratori TECNOIL servono per liquidi e trucioli di lavorazione, le vasche lavapezzi per pezzi di varie dimensioni, le idropulitrici ad acqua calda per lo sporco grasso su motori e componenti delle macchine.', 'Per vasche lavapezzi e aspiratori TECNOIL Socaf offre una consulenza che identifica il modello adatto a ogni cliente.'] },
        { b: ['[DA DEFINIRE CON SOCAF: testo su come si dimensiona il parco macchine in un\'officina]'] }
      ],
      faq: ['Quale aspiratore serve per oli, emulsioni e trucioli?', 'Come funziona una vasca lavapezzi?', 'A cosa serve l\'idropulitrice ad acqua calda?', 'Come scelgo la macchina giusta per la mia officina?']
    },
    /* settori nuovi: copy UX consegnato a novembre, inserito il 15/11/2026 */
    'assistenza-sociosanitaria': {"title": "Pulizia e igiene nelle strutture sociosanitarie | Socaf", "meta": "Macchine, detergenti disinfettanti e attrezzature per ospedali, case di cura e case di riposo, con formazione del personale. Consulenza Socaf.", "lede": "Negli ospedali e nelle strutture di assistenza la pulizia e la sanificazione hanno un ruolo chiave nella prevenzione delle infezioni. Socaf fornisce prodotti, attrezzature e macchine per la sanificazione, e per ogni cliente prepara un piano di lavoro con prodotti, dosaggi e frequenze.", "tab": [{"h": "Detersione e disinfezione delle superfici", "b": ["Per la disinfezione di superfici e pavimenti Socaf propone detergenti disinfettanti PMC. DEORNET CLOR, cloroattivo, si usa in ospedali, case di cura e case di riposo per pavimenti, sanitari e servizi igienici. RIFRAXSAN, registrato presso il Ministero della Salute, è attivo contro batteri, funghi e virus e disinfetta ogni giorno arredi e superfici. Prodotti e macchine aiutano a ridurre il rischio di complicanze infettive."]}, {"h": "Pavimenti, camere e aree comuni", "b": ["Le lavapavimenti piccole sono progettate anche per la pulizia quotidiana degli ospedali. Gli aspiratori professionali rimuovono batteri, germi e contaminanti dalle stanze dei pazienti; la versione INOX dell'AS 130-270-370 è adatta ad ambienti sanitari. Socaf propone inoltre lavapavimenti uomo a terra, scope elettriche e robot."]}, {"h": "Lavanderia della struttura", "b": ["Per la lavanderia delle strutture sanitarie Socaf propone lavatrici professionali ed essiccatoi rotativi, installa gli impianti industriali per lavanderie e segue l'assistenza alle lavatrici presso i clienti."]}, {"h": "Attrezzature e metodi di lavaggio", "b": ["Per la sanificazione degli ambienti sanitari Socaf propone metodi come MICRORAPID, con carrelli, telai e frange dedicati. I carrelli in acciaio inox garantiscono resistenza, igiene e durabilità negli ambienti esigenti. Per i telai sono disponibili frange monouso e multiuso."]}, {"h": "Igiene delle mani", "b": ["Per l'igiene delle mani Socaf propone saponi igienizzanti, biocidi per le mani, creme barriera e il lavamani in schiuma DERMA FOAM Ecolabel per l'uso quotidiano."]}, {"h": "Formazione e piano di lavoro", "b": ["La consulenza parte da un sopralluogo e prosegue con un piano di fornitura su misura. La formazione è personalizzata: per ogni cliente si prepara un piano di lavoro con metodo e tempi di intervento, prodotti da usare per attrezzature e ambienti, dosaggi, frequenze e DPI richiesti."]}], "faq": ["Quali disinfettanti si usano nelle strutture sanitarie?", "Che cosa sono i presidi medico-chirurgici?", "Come si organizza la pulizia di una casa di riposo?", "Le frange in microfibra si possono sterilizzare?"]},
    'pubblica-amministrazione': {"title": "Macchine per la pulizia degli enti pubblici | Socaf", "meta": "Lavapavimenti, aspiratori e spazzatrici stradali per enti pubblici, con detergenti Ecolabel. Consulenza e noleggio Socaf. Chiedi un preventivo.", "lede": "Per gli edifici pubblici Socaf propone lavapavimenti, aspiratori e robot spazzatrici; per strade e marciapiedi, spazzatrici stradali e da marciapiede. Per gli acquisti delle Pubbliche Amministrazioni ci sono prodotti per la pulizia conformi ai criteri CAM-GPP.", "tab": [{"h": "Uffici, scuole e sedi pubbliche", "b": ["Le scuole sono frequentate ogni giorno da molte persone: la pulizia deve essere quotidiana e accurata, per tenere alto il livello d'igiene e limitare la diffusione di malattie. Per i pavimenti ci sono le lavapavimenti uomo a terra, adatte agli interni e agli esterni delle scuole; per uffici e aule gli aspiratori professionali, compatti e silenziosi."]}, {"h": "Strade, piazze e marciapiedi", "b": ["Le spazzatrici stradali tengono pulite le strade e prevengono rischi per la salute pubblica. Per marciapiedi e spazi istituzionali ci sono spazzatrici da marciapiede e compatte uomo a terra."]}, {"h": "Scopatura con garza impregnata", "b": ["Il Sistema MICRORAPID comprende carrelli, telai e frange dedicati. Il carrello MICRORAPID COMPACT ha la certificazione EPD, che i Criteri Ambientali Minimi (CAM) usano per valutare i prodotti."]}, {"h": "Servizi igienici", "b": ["ALOX, detergente acido disincrostante, elimina calcare e macchie di sporco, grasso e sapone dalle superfici del bagno. DEORNET CLOR disinfetta e pulisce sanitari, rubinetterie, servizi igienici e spogliatoi."]}, {"h": "Noleggio e assistenza", "b": ["Con il noleggio a lungo termine Socaf si occupa anche di consegna e manutenzione. Il pronto intervento arriva entro 48 ore dalla chiamata, con officine mobili e ricambi originali."]}, {"h": "Formazione del personale", "b": ["Per ogni cliente Socaf prepara un piano di lavoro con metodo, tempi, prodotti, dosaggi, frequenze e DPI, e forma il personale."]}], "faq": ["Socaf partecipa a gare d'appalto e al MePA?", "Quali detergenti hanno l'Ecolabel UE?", "Quale spazzatrice serve per strade e piazze?", "Un ente pubblico può noleggiare le macchine?"]},
    'edilizia-cantieri': {
      title: 'Aspirapolvere cantiere: polveri e detriti | Socaf',
      meta: 'Aspirapolvere cantiere Socaf: aspiratori per polvere e detriti dei lavori edili, più idropulitrici e spazzatrici per l\'edilizia. Chiedi una consulenza.',
      h1: 'Aspirapolvere da cantiere e pulizia in edilizia',
      lede: 'In edilizia l\'aspirapolvere da cantiere rimuove la polvere e i detriti dei lavori di costruzione e ristrutturazione. Socaf lo affianca a idropulitrici autonome pensate per i cantieri e a spazzatrici per grandi spazi esterni.',
      h2: { 4: 'Le macchine per l\'edilizia e i cantieri', 9: 'Approfondimenti sulla pulizia in cantiere' }
    }
  };
  /* COPY UX delle categorie di prodotto (documenti « D11 … copy per UX »).
     Per ogni categoria con documento: title e meta, H1 (se cambia), testo introduttivo,
     testo di approfondimento (blocco 6) eliminato, domande frequenti da definire con Socaf. */
  var COPY_CAT = {
    'attrezzature': { title: 'Attrezzature per imprese di pulizia | Socaf', meta: 'Attrezzature per imprese di pulizia e ambienti industriali: Socaf offre prodotti per la pulizia professionale e la consulenza per sceglierli.',
      h1: 'Attrezzature per imprese di pulizia', lede: 'Socaf offre attrezzature per imprese di pulizia e per ogni ambiente di lavoro: attrezzi per lo spolvero e il lavaggio, telai da 40 a 100 cm, aste telescopiche fino a 11 metri, ricambi e accessori. Con Socaf non scegli mai da solo: un consulente valuta con te le attrezzature giuste per la tua attività e per le tue esigenze.' },
    'carrelli-per-pulizie': { title: 'Carrelli per pulizie professionali | Socaf', meta: 'Carrelli per pulizie per trasportare gli accessori di lavoro. Chiedi a un consulente Socaf il carrello adatto alle tue esigenze.',
      lede: 'I carrelli per pulizie Socaf servono a raccogliere e trasportare detergenti, attrezzature e rifiuti: modelli in plastica, cromati o in acciaio inox.' },
    'carta-e-dispenser': { title: 'Dispenser carta asciugamani e sapone | Socaf', meta: 'Dispenser carta asciugamani, sapone e carta igienica, più carta e TNT per la pulizia professionale. Chiedi un preventivo a Socaf.',
      h1: 'Carta, TNT e dispenser per asciugamani', lede: 'Socaf offre carta, TNT e dispenser per asciugamani, carta igienica e sapone per la pulizia degli ambienti.' },
    'detergenti-disinfettanti': { title: 'Detergenti disinfettanti e igienizzanti | Socaf', meta: 'Detergenti disinfettanti e igienizzanti Socaf: chiedi a un consulente quale prodotto usare in base all\'ambiente e alle superfici da trattare.',
      lede: ['Socaf offre detergenti disinfettanti e igienizzanti per ambienti e superfici di lavoro, tra cui Presidi Medico Chirurgici registrati presso il Ministero della Salute.', 'I disinfettanti si usano sulle superfici, nelle aree dove si lavorano gli alimenti e nelle strutture sanitarie. Per gli ospedali Socaf offre anche un sistema di dosaggio automatico di acqua e concentrati a base di cloro.'] },
    'detergenti-enzimatici': { title: 'Detergenti enzimatici e detersivi enzimatici | Socaf', meta: 'Detergenti enzimatici e detersivi agli enzimi per la pulizia professionale. La consulenza Socaf indica il prodotto adatto a ogni cliente.',
      lede: ['Socaf offre detergenti enzimatici per la pulizia professionale. Con Socaf non scegli mai da solo: un consulente valuta con te i prodotti giusti per la tua attività e per le tue esigenze.', '[DA DEFINIRE CON SOCAF: che cosa sono i detergenti enzimatici della gamma, a che cosa servono e su quali superfici, pavimenti compresi]'] },
    'detergenti-multiuso-sgrassanti': { title: 'Detergente multiuso e detergenti sgrassanti | Socaf', meta: 'Detergente multiuso e detergenti sgrassanti Socaf per la pulizia professionale, con consulenza per individuare il prodotto adatto.',
      h1: 'Detergente multiuso e detergenti sgrassanti', lede: 'I detergenti multiuso e sgrassanti Socaf puliscono superfici, vetri, acciaio, piani di lavoro, attrezzature e macchinari, anche con sporco grasso o carbonizzato. Con Socaf non scegli mai da solo: un consulente valuta con te il prodotto giusto per la tua attività e per le tue esigenze.' },
    'detersivi-lavanderia-industriale': { title: 'Detersivi per lavatrici industriali | Socaf', meta: 'Detersivi per lavatrici industriali e detergenti per indumenti, liquidi e in polvere. Socaf affianca la scelta con un servizio di consulenza.',
      h1: 'Detersivi per lavatrici industriali', lede: 'Socaf offre detersivi liquidi e in polvere per lavatrici industriali, anche per il bucato da ristorazione, la biancheria ospedaliera e gli abiti da lavoro. La Linea Lavanderia Bclean è in confezioni da 20 a 50 kg. Con Socaf non scegli mai da solo: un consulente valuta con te il detersivo giusto per la tua attività e per le tue esigenze.' },
    'dispositivi-di-protezione-individuale': { title: 'Dispositivi di protezione individuale | Socaf', meta: 'Dispositivi di protezione individuale per la pulizia professionale: guanti, tute e mascherine. Chiedi a un consulente Socaf quelli adatti.',
      lede: 'Socaf offre dispositivi di protezione individuale per la pulizia professionale: guanti monouso e pluriuso, visiere, mascherine, tute e camici.' },
    'ecolabel': { title: 'Detersivo Ecolabel: detergenti certificati | Socaf', meta: 'Detersivo Ecolabel e detergenti con certificazione Ecolabel per la pulizia professionale. Socaf affianca la scelta con un servizio di consulenza.',
      h1: 'Detersivo Ecolabel e detergenti certificati', lede: 'Socaf offre detergenti certificati Ecolabel UE per bagni, superfici, pavimenti e cucina, tra cui la linea GREEN CLEAN, in flaconi e taniche.' },
    'igiene-mani': { title: 'Pasta lavamani e sapone mani professionali | Socaf', meta: 'Pasta lavamani e sapone per le mani negli ambienti di lavoro: Socaf offre saponi in crema e in pasta e la consulenza per sceglierli.',
      h1: 'Pasta lavamani e sapone per le mani', lede: 'Socaf offre pasta lavamani e sapone per le mani in crema e in schiuma, gel mani Presidio Medico Chirurgico e dispenser.' },
    'panni-stracci-microfibra': { title: 'Stracci per pavimenti e panni in microfibra | Socaf', meta: 'Stracci per pavimenti e panni in microfibra professionali: Socaf offre anche panni in camoscio sintetico e la consulenza per sceglierli.',
      h1: 'Stracci per pavimenti, panni e microfibra', lede: 'Socaf offre panni in microfibra da 32 x 32 e 40 x 40 cm, spugne, TNT, pezzame e panni usa e getta. Con Socaf non scegli mai da solo: un consulente valuta con te i prodotti giusti per la tua attività e per le tue esigenze.' },
    'sacchi': { title: 'Sacchi per rifiuti professionali | Socaf', meta: 'Sacchi per rifiuti in rotolo per pattumiere e raccolta nei luoghi di lavoro. Chiedi a un consulente Socaf quelli adatti alle tue esigenze.',
      h1: 'Sacchi per rifiuti', lede: 'Socaf offre sacchi per rifiuti da 50 x 60 a 104 x 130 cm, anche biodegradabili.' }
  };
  function copyCategoria() {
    if (document.body.dataset.istanza !== 'categoria') return;
    var key = param('c') || 'detergenti-pavimenti-parquet', C = COPY_CAT[key];
    var blocco = function (n) {
      var id = [].slice.call(document.querySelectorAll('section.block > .block-id')).filter(function (s) { return new RegExp('^BLOCCO ' + n + '\\b').test(s.textContent.trim()); })[0];
      return id ? id.parentNode : null;
    };
    /* blocco 6 su tutte le categorie: niente « Come si sceglie » a schede, ma una sezione statica
       e breve che descrive i prodotti. Testo: i primi paragrafi reali da socaf.it, se ci sono;
       altrimenti il segnaposto da compilare con Socaf. */
    var b6d = blocco(6);
    if (b6d) {
      var par = [].slice.call(b6d.querySelectorAll('.testo p')).map(function (p) { return p.textContent.trim(); }).filter(Boolean).slice(0, 2);
      var h2d = b6d.querySelector(':scope > h2');
      [].slice.call(b6d.children).forEach(function (e) { if (e !== h2d && !e.classList.contains('block-id') && !e.classList.contains('dn-pin')) e.remove(); });
      if (h2d) { h2d.removeAttribute('data-t'); h2d.textContent = 'Panoramica della categoria'; }
      b6d.insertAdjacentHTML('beforeend', par.length
        ? '<div class="testo descr-breve">' + par.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>'
        : serveInfo('[DA DEFINIRE CON SOCAF: descrizione breve dei prodotti della categoria]'));
      var bid = b6d.querySelector('.block-id'); if (bid) bid.textContent = 'BLOCCO 6 · Descrizione breve dei prodotti — statica';
    }
    if (!C) return;
    var h1 = document.querySelector('h1');
    if (C.h1 && h1) {
      document.title = document.title.replace(h1.textContent, C.h1);
      document.querySelectorAll('.hidden-field').forEach(function (e) { e.innerHTML = e.innerHTML.split(h1.textContent).join(esc(C.h1)); });
      h1.textContent = C.h1;
    }
    if (C.lede && h1) {
      var ld = h1.parentNode.querySelector(':scope > .lede, :scope > .need-info');
      var html = [].concat(C.lede).map(function (t) { return /^\[DA /.test(t) ? '<p class="lede"><span class="todo">' + esc(t) + '</span></p>' : '<p class="lede">' + esc(t) + '</p>'; }).join('');
      if (ld) ld.outerHTML = html; else h1.insertAdjacentHTML('afterend', html);
    }
    /* Ecolabel: richiamo alla certificazione e alla linea BClean (richiesta Socaf, novembre 2026) */
    if (key === 'ecolabel' && h1) {
      var ldE = h1.parentNode.querySelector(':scope > .lede, :scope > .need-info'), cE = CERT.filter(function (c) { return c.id === 'ecolabel'; })[0];
      (ldE || h1).insertAdjacentHTML('afterend', '<div class="cert-nota"><p><b>Certificazione Ecolabel UE.</b> ' + esc(cE.testo) + '</p><p class="mb0 small">' +
        a('/azienda/certificazioni/#ecolabel', 'Le nostre certificazioni') + ' · ' + a(BCLEAN_URL + '#linea-ecolabel', 'La linea Ecolabel di Bclean') + '</p></div>');
    }
    /* domande frequenti: da definire con Socaf */
    var b7 = blocco(7), fq = b7 && b7.querySelector('.faq');
    if (fq) fq.outerHTML = serveInfo('[DA DEFINIRE CON SOCAF: domande frequenti sulla categoria]');
    [['title', C.title], ['description', C.meta]].forEach(function (m) {
      var el = document.head.querySelector('meta[name="' + m[0] + '"]');
      if (!el) { el = document.createElement('meta'); el.name = m[0]; document.head.appendChild(el); }
      el.content = m[1];
    });
    var dn0 = document.querySelector('.devnote');
    if (dn0) dn0.insertAdjacentHTML('beforebegin', '<div class="devnote"><div class="dn-h">DEV NOTE — SEO della categoria (copy UX D11)</div><dl>' +
      '<dt>Title</dt><dd>' + esc(C.title) + '</dd><dt>Meta description</dt><dd>' + esc(C.meta) + '</dd>' +
      '<dt>Dove</dt><dd>Plugin SEO (Yoast / Rank Math) della pagina di categoria. Nel mockup sono anche nell\'<code>&lt;head&gt;</code>, generati dallo script.</dd>' +
      '<dt>Testo di approfondimento</dt><dd>« Come si sceglie » tolto: al suo posto una descrizione breve e statica dei prodotti.</dd></dl></div>');
  }

  function copySettore() {
    if (document.body.dataset.istanza !== 'settore') return;
    var key = param('s') || 'industria', C = COPY_SETT[key]; if (!C) return;
    var parag = function (arr) {
      return [].concat(arr).map(function (t) {
        return /^\[DA /.test(t) ? '<p><span class="todo">' + esc(t) + '</span></p>' : '<p>' + esc(t) + '</p>';
      }).join('');
    };
    var blocco = function (n) {
      var id = [].slice.call(document.querySelectorAll('section.block > .block-id')).filter(function (s) { return new RegExp('^BLOCCO ' + n + '\\b').test(s.textContent.trim()); })[0];
      return id ? id.parentNode : null;
    };
    var h1 = document.querySelector('h1');
    if (C.h1 && h1) {
      document.title = document.title.replace(h1.textContent, C.h1);
      document.querySelectorAll('.hidden-field').forEach(function (e) { e.innerHTML = e.innerHTML.split(h1.textContent).join(esc(C.h1)); });
      h1.textContent = C.h1;
    }
    if (C.lede && h1) {
      var ld = h1.parentNode.querySelector(':scope > .lede, :scope > .need-info');
      var html = [].concat(C.lede).map(function (t) { return '<p class="lede">' + esc(t) + '</p>'; }).join('');
      if (ld) { var nx; while ((nx = ld.nextElementSibling) && nx.classList.contains('lede')) nx.remove(); ld.outerHTML = html; }
      else h1.insertAdjacentHTML('afterend', html);
    }
    Object.keys(C.h2 || {}).forEach(function (n) {
      var b = blocco(n), h = b && b.querySelector(':scope > h2'); if (h) h.textContent = C.h2[n];
    });
    if (C.tab) {
      var b6 = blocco(6);
      var pezzi = b6 ? [].slice.call(b6.querySelectorAll(':scope > .testo, :scope > .need-info')) : [];
      /* settori nuovi: la pagina ha un solo segnaposto, il copy porta più sezioni → le sezioni prendono il suo posto */
      if (b6 && pezzi.length < C.tab.filter(Boolean).length && pezzi.length <= 1) {
        var nuovo = C.tab.filter(Boolean).map(function (t) { return (t.h ? '<h3>' + esc(t.h) + '</h3>' : '') + '<div class="testo">' + parag(t.b || []) + '</div>'; }).join('');
        if (pezzi[0]) pezzi[0].outerHTML = nuovo; else b6.insertAdjacentHTML('beforeend', nuovo);
        pezzi = [];
      }
      C.tab.forEach(function (t, i) {
        var el = pezzi[i]; if (!t || !el) return;
        var h = el.previousElementSibling;
        if (t.h) { if (h && /^H[23]$/.test(h.tagName)) h.textContent = t.h; else el.insertAdjacentHTML('beforebegin', '<h3>' + esc(t.h) + '</h3>'); }
        if (t.b) el.outerHTML = '<div class="testo">' + parag(t.b) + '</div>';
      });
    }
    if (C.faq) {
      var b7 = blocco(7);
      if (b7) [].slice.call(b7.querySelectorAll('.faq summary')).forEach(function (s, i) { if (C.faq[i]) s.textContent = C.faq[i]; });
    }
    var segnaAlt = function (n, alts, sel) {
      var b = blocco(n); if (!b || !alts) return;
      [].slice.call(b.querySelectorAll(sel)).forEach(function (m, i) { if (i < alts.length) m.setAttribute('data-alt', alts[i]); });
    };
    segnaAlt(5, C.altProd, '.card-media');
    segnaAlt(8, C.altRef, '.card-media');
    /* SEO: nel codice e nelle note DEV */
    [['title', C.title], ['description', C.meta]].forEach(function (m) {
      var el = document.head.querySelector('meta[name="' + m[0] + '"]');
      if (!el) { el = document.createElement('meta'); el.name = m[0]; document.head.appendChild(el); }
      el.content = m[1];
    });
    var dn0 = document.querySelector('.devnote');
    if (dn0) dn0.insertAdjacentHTML('beforebegin', '<div class="devnote"><div class="dn-h">DEV NOTE — SEO del settore (copy UX D9)</div><dl>' +
      '<dt>Title</dt><dd>' + esc(C.title) + '</dd><dt>Meta description</dt><dd>' + esc(C.meta) + '</dd>' +
      '<dt>Dove</dt><dd>Plugin SEO (Yoast / Rank Math) della pagina del settore. Nel mockup sono anche nell\'<code>&lt;head&gt;</code>, generati dallo script.</dd>' +
      (C.altRef ? '<dt>Alt dei loghi</dt><dd>' + C.altRef.map(function (a) { return '«' + esc(a) + '»'; }).join(', ') + '</dd>' : '') +
      (C.altProd ? '<dt>Alt dei prodotti</dt><dd>immagini decorative: alt vuoto</dd>' : '') + '</dl></div>');
  }

  function schedeTesti() {
    document.querySelectorAll('section.block').forEach(function (blk) {
      var pezzi = [].slice.call(blk.querySelectorAll('.testo, .need-info')).filter(function (el) {
        return !el.closest('.faq, .form, .t-tabs, .grid, .hero, .why');
      });
      if (pezzi.length < 2) return;
      var id = 'tt' + (nTabs++);
      var box = document.createElement('div');
      box.className = 't-tabs';
      var first = pezzi[0].previousElementSibling && /^H[23]$/.test(pezzi[0].previousElementSibling.tagName) ? pezzi[0].previousElementSibling : pezzi[0];
      first.parentNode.insertBefore(box, first);
      var nav = '<div class="t-nav" role="tablist" aria-label="Argomenti">', panes = '';
      var nodi = [];
      pezzi.forEach(function (el, i) {
        var h = el.previousElementSibling, titolo = 'Approfondimento ' + (i + 1);
        if (h && /^H[23]$/.test(h.tagName)) { titolo = h.textContent.trim(); h.remove(); }
        nav += '<button type="button" role="tab" id="' + id + 'b' + i + '" data-n="' + (i < 9 ? '0' : '') + (i + 1) + '" aria-controls="' + id + 'p' + i + '" aria-selected="' + (i ? 'false' : 'true') + '"' +
          (el.classList.contains('need-info') ? ' class="is-vuoto"' : '') + '>' + esc(titolo) + '</button>';
        panes += '<div class="t-pane" role="tabpanel" id="' + id + 'p' + i + '" aria-labelledby="' + id + 'b' + i + '"' + (i ? ' hidden' : '') + '>' +
          '<h3>' + esc(titolo) + '</h3></div>';
        nodi.push(el);
      });
      box.innerHTML = T_VISTA + nav + '</div>' + T_BACK + '<div class="t-panes">' + panes + '</div>' +
        '<div class="t-pager"><button type="button" class="t-prev">‹ Precedente</button><span class="t-conta" aria-live="polite"></span><button type="button" class="t-next">Successivo ›</button></div>';
      var pp = box.querySelectorAll('.t-pane');
      nodi.forEach(function (el, i) { pp[i].appendChild(el); });
      [].slice.call(blk.querySelectorAll('[data-sub-par]')).forEach(function (w) { if (!w.children.length) w.remove(); });
    });
    /* Elenchi a linguette su schermi stretti (16/11/2026). Due modi di lettura, a scelta con l'interruttore in alto:
       « Elenco »: si vedono tutti i punti; toccandone uno compare la sua descrizione, con « Torna all'elenco »;
       « Punto per punto »: un punto alla volta, con Precedente / Successivo e scorrimento col dito. */
    var stretto = function () { return window.matchMedia && window.matchMedia('(max-width:860px)').matches; };
    var VISTA_KEY = 'socaf-wf-vista';
    function vistaSalvata() { try { return localStorage.getItem(VISTA_KEY) === 'passi' ? 'passi' : 'elenco'; } catch (err) { return 'elenco'; } }
    function contaTab(box) {
      var tabs = [].slice.call(box.querySelectorAll('[role=tab]')), cur = tabs.findIndex(function (x) { return x.getAttribute('aria-selected') === 'true'; });
      var c = box.querySelector('.t-conta'); if (c) c.textContent = (cur + 1) + ' / ' + tabs.length;
      var p = box.querySelector('.t-prev'), n = box.querySelector('.t-next');
      if (p) p.disabled = cur <= 0; if (n) n.disabled = cur >= tabs.length - 1;
    }
    function inCima(box) {
      if (!stretto()) return;
      var cs = getComputedStyle(document.body);
      var y = box.getBoundingClientRect().top + window.pageYOffset - (parseFloat(cs.getPropertyValue('--header-h')) || 100) - (parseFloat(cs.getPropertyValue('--devbar-h')) || 0) - 16;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    function selTab(box, idx, porta) {
      var tabs = [].slice.call(box.querySelectorAll('[role=tab]')), b = tabs[idx]; if (!b) return;
      tabs.forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      box.querySelectorAll('.t-pane').forEach(function (p) { p.hidden = p.id !== b.getAttribute('aria-controls'); });
      contaTab(box); aggiornaFg();
      if (b.parentNode.scrollWidth > b.parentNode.clientWidth && !stretto()) b.parentNode.scrollTo({ left: b.offsetLeft - 8, behavior: 'smooth' });
      if (porta) inCima(box);
    }
    function impostaVista(box, vista, salva) {
      box.dataset.vista = vista; box.dataset.stato = 'lista';
      box.querySelectorAll('.t-vista button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.vista === vista ? 'true' : 'false'); });
      if (salva) { try { localStorage.setItem(VISTA_KEY, vista); } catch (err) {} }
    }
    /* i pulsanti seguono il colore del testo della sezione (bianco su rosso, scuro su bianco): lo stile della pagina si assesta dopo l'avvio, quindi si rilegge più volte */
    function aggiornaFg() {
      document.querySelectorAll('.t-tabs').forEach(function (bx) {
        var s0 = bx.querySelector('[role=tab][aria-selected=true]'); if (s0) { var c0 = getComputedStyle(s0).color, m0 = c0.match(/[0-9.]+/g); if (m0 && m0.length >= 3) c0 = 'rgb(' + m0[0] + ',' + m0[1] + ',' + m0[2] + ')'; bx.style.setProperty('--t-fg', c0); }
      });
    }
    linguettePagina();
    document.querySelectorAll('.t-tabs').forEach(function (bx) { impostaVista(bx, vistaSalvata(), false); contaTab(bx); });
    aggiornaFg(); setTimeout(aggiornaFg, 1500); setTimeout(aggiornaFg, 4000); window.addEventListener('load', aggiornaFg);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(aggiornaFg);
    document.addEventListener('click', function (e) {
      var vb = e.target.closest && e.target.closest('.t-vista button');
      if (vb) {
        var bv = vb.closest('.t-tabs'); impostaVista(bv, vb.dataset.vista, true);
        document.querySelectorAll('.t-tabs').forEach(function (x) { if (x !== bv) impostaVista(x, vb.dataset.vista, false); });
        inCima(bv); return;
      }
      var bk = e.target.closest && e.target.closest('.t-back');
      if (bk) { var bb = bk.closest('.t-tabs'); bb.dataset.stato = 'lista'; inCima(bb); return; }
      var pg = e.target.closest && e.target.closest('.t-pager button');
      if (pg) {
        var bx = pg.closest('.t-tabs'), tabs = [].slice.call(bx.querySelectorAll('[role=tab]'));
        var cur = tabs.findIndex(function (x) { return x.getAttribute('aria-selected') === 'true'; });
        selTab(bx, cur + (pg.classList.contains('t-next') ? 1 : -1), true); return;
      }
      var b = e.target.closest && e.target.closest('.t-nav [role=tab]'); if (!b) return;
      var box = b.closest('.t-tabs');
      selTab(box, [].slice.call(box.querySelectorAll('[role=tab]')).indexOf(b), false);
      if (stretto()) { box.dataset.stato = 'dettaglio'; inCima(box); }
    });
    (function () {
      var x0 = 0, y0 = 0, box0 = null;
      document.addEventListener('touchstart', function (e) { var p = e.target.closest && e.target.closest('.t-panes'); var bx = p && p.closest('.t-tabs'); if (!bx || !stretto() || bx.dataset.vista !== 'passi') { box0 = null; return; } box0 = bx; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      document.addEventListener('touchend', function (e) {
        if (!box0) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
          var tabs = [].slice.call(box0.querySelectorAll('[role=tab]')), cur = tabs.findIndex(function (x) { return x.getAttribute('aria-selected') === 'true'; });
          selTab(box0, cur + (dx < 0 ? 1 : -1), true);
        }
        box0 = null;
      }, { passive: true });
    })();
    document.addEventListener('keydown', function (e) {
      var b = e.target.closest && e.target.closest('.t-nav [role=tab]'); if (!b) return;
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
      e.preventDefault();
      var all = [].slice.call(b.parentNode.children), n = all[(all.indexOf(b) + d + all.length) % all.length];
      n.focus(); n.click();
    });
  }

  /* Linguaggio visivo della VI: fondo luminoso, due bolle e fasce alternate.
     Le bolle sono l'immagine fornita dal cliente (assets/bolla.webp): due sole,
     molto tenui, per richiamare la copertina della Visual Identity.

*/
  /* Hero: video in loop + onda liquida che segue il puntatore.
     Il filtro SVG (turbolenza + spostamento) è quello che dà l'effetto liquido:
     una sola definizione per pagina, riusata da tutti gli elementi .liquid. */
  /* GRUPPO · scie liquide. Derivate dalla materia della hero (stessi rumori,
     palette iridescente blu VI, luce di vetro) ma ridotte a tre scie che
     attraversano il fondo in diagonale (42°, la Slice): larghe da un lato,
     si assottigliano fino a sparire dall'altro. Il canvas vive nello strato
     fisso del fondo azzurro (.mood .azzurro): compare e sparisce con lui, quindi
     accompagna tutte le sezioni azzurre, dal gruppo fino a « I marchi del gruppo ».
     Lo scroll le fa scorrere lungo la diagonale, il puntatore le sposta appena.
     Fuori dalle scie il canvas è trasparente. Movimento ridotto / niente WebGL: nulla. */
  function gruppoScia(tono, bersaglio) {
    tono = tono || 'azzurro';   /* 'azzurro' = blu VI (gruppo → noleggio), 'rosso' = rossi VI (marchi → contatti) */
    /* 'hero' = stessa palette della hero (blu → rosa → rosso), montata dentro un elemento (bersaglio) */
    var strato = bersaglio || document.querySelector('.mood .' + tono);
    if (!strato || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = document.createElement('canvas');
    cv.className = 'scia-canvas';
    var gl = cv.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
    if (!gl) return;
    var VS = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var FS = [
      '#version 300 es', 'precision highp float;', 'out vec4 o;',
      'uniform vec2 R;uniform float T;uniform vec2 M;uniform float S;',
      'vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453123);}',
      'float gn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);',
      ' return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1,0)),f-vec2(1,0)),u.x),',
      '            mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)),dot(h2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);}',
      'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*gn(p);p*=2.;a*=.5;}return v;}',
      (tono === 'hero'
        ? 'vec3 iride(float t){vec3 ele=vec3(0.,.522,.812),blu=vec3(.31,.741,.969),cri=vec3(.98,.76,.8),bia=vec3(.894,0.,.169);'
        : tono === 'rosso'
        ? 'vec3 iride(float t){vec3 ele=vec3(.639,.063,0.),blu=vec3(.894,0.,.169),cri=vec3(.953,.247,.329),bia=vec3(1.,.95,.96);'
        : 'vec3 iride(float t){vec3 ele=vec3(.008,.333,.702),blu=vec3(0.,.522,.812),cri=vec3(.31,.741,.969),bia=vec3(.97,.99,1.);'),
      ' t=clamp(t,0.,1.);vec3 c=mix(ele,blu,smoothstep(0.,.35,t));c=mix(c,cri,smoothstep(.35,.7,t));return mix(c,bia,smoothstep(.72,1.,t));}',
      /* una scia: asse ondulato, spessore che si assottiglia, sezione a tubo di vetro */
      'vec4 scia(vec2 q,float off,float wmax,float fase,float t){',
      ' q.y-=off;',
      ' float asse=.13*sin(q.x*1.2+t*.5+fase)+.05*sin(q.x*2.7-t*.8+fase*2.)+.12*fbm(vec2(q.x*.7+fase,t*.18))+.035*fbm(vec2(q.x*3.+t*.6,fase));',
      ' float d=q.y-asse;',
      ' float coda=smoothstep(-1.6,.6,q.x+.3*sin(fase));',
      ' float w=mix(.01,wmax,coda)*(1.+.55*fbm(vec2(q.x*1.7,t*.3+fase)));',
      ' float s=clamp(d/w,-1.,1.);float n=sqrt(max(0.,1.-s*s));',
      ' float band=1.-smoothstep(.45*w,w,abs(d));',
      ' float bordo=pow(1.-n,3.)*band;',                       /* luce sui bordi, come vetro */
      ' float spec=pow(max(0.,1.-abs(s+.5)),16.)*n;',
      ' vec3 col=iride(.08+.42*n+.18*fbm(q*2.6+t*.08+fase));',
      ' col=mix(col,' + (tono === 'azzurro' ? 'vec3(.72,.88,.98)' : 'vec3(1.,.86,.89)') + ',bordo*.35)+vec3(1.)*spec*.28;',
      ' float al=band*(.2+.3*(1.-n)+.12*n)+exp(-abs(d)/(w*2.2+.02))*.08*coda;',
      ' return vec4(col,clamp(al,0.,1.));}',
      /* goccia di gelatina: contorno che ondeggia, più densa sul bordo, trasparente al centro */
      'vec4 goccia(vec2 p,vec2 c,float r,float fase,float t){',
      ' vec2 d=p-c;float a=atan(d.y,d.x);',
      ' float rr=r*(1.+.16*sin(a*3.+t*.55+fase)+.09*sin(a*5.-t*.8+fase*2.)+.14*fbm(d*1.6+vec2(t*.15,fase)));',
      ' float dist=length(d)-rr;',
      ' float s=clamp(-dist/rr,0.,1.);',
      ' float den=1.-smoothstep(-.012,.012,dist);',
      ' float bordo=exp(-abs(dist)/(.035*r+.004));',
      ' float spec=pow(max(0.,1.-length(d/rr-vec2(-.32,.38))*1.6),6.)*den;',
      ' vec3 col=iride(.12+.45*(1.-s)+.2*fbm(d*3.+t*.1));',
      ' col=mix(col,vec3(1.),bordo*.25)+vec3(1.)*spec*.35;',
      ' float al=den*(.10+.34*pow(1.-s,1.6))+bordo*.16;',
      ' return vec4(col,clamp(al,0.,1.));}',
      'void main(){',
      ' vec2 p=(gl_FragCoord.xy-.5*R)/R.y;',
      ' float a=.733;mat2 ro=mat2(cos(a),-sin(a),sin(a),cos(a));vec2 q=ro*p;',
      ' q+=M*.05;q.x+=S;',                                     /* lo scroll le fa scorrere lungo la diagonale */
      ' float t=T;',
      ' vec4 a1=scia(q,.05,.34,0.,t);',
      ' vec4 a2=scia(q*vec2(.9,1.),-.42,.2,2.1,t*.9);',
      ' vec4 a3=scia(q*vec2(1.1,1.),.5,.14,4.3,t*1.1);',
      /* composizione "over": la scia principale sopra le altre */
      ' vec4 c=vec4(a3.rgb*a3.a,a3.a);',
      ' c=vec4(a2.rgb*a2.a+c.rgb*(1.-a2.a),a2.a+c.a*(1.-a2.a));',
      ' c=vec4(a1.rgb*a1.a+c.rgb*(1.-a1.a),a1.a+c.a*(1.-a1.a));',
      /* due gocce di gelatina che galleggiano lente, spinte dallo scroll */
      ' vec4 g1=goccia(p,vec2(.55*sin(t*.23)+.35,.25*cos(t*.19)-.1*S+.2),.26,1.,t);',
      ' vec4 g2=goccia(p,vec2(-.6+.2*cos(t*.17),-.3+.2*sin(t*.21)+.08*S),.2,3.,t*1.1);',
      ' c=vec4(g2.rgb*g2.a+c.rgb*(1.-g2.a),g2.a+c.a*(1.-g2.a));',
      ' c=vec4(g1.rgb*g1.a+c.rgb*(1.-g1.a),g1.a+c.a*(1.-g1.a));',
      ' o=c*.8;}'
    ].join('\n');
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    var uR = gl.getUniformLocation(pr, 'R'), uT = gl.getUniformLocation(pr, 'T'),
        uM = gl.getUniformLocation(pr, 'M'), uS = gl.getUniformLocation(pr, 'S');
    strato.appendChild(cv);
    function misura() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      if (bersaglio) { var rb = bersaglio.getBoundingClientRect(); cv.width = Math.round(rb.width * dpr); cv.height = Math.round(rb.height * dpr); }
      else { cv.width = Math.round(window.innerWidth * dpr); cv.height = Math.round(window.innerHeight * dpr); }
    }
    misura(); window.addEventListener('resize', misura);
    var mx = 0, my = 0, tx = 0, ty = 0, sc = 0, t0 = performance.now();
    window.addEventListener('pointermove', function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * 2; ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
    function disegna(ora) {
      mx += (tx - mx) * 0.03; my += (ty - my) * 0.03;
      sc += (window.scrollY / window.innerHeight * 0.35 - sc) * 0.08;
      gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, (ora - t0) / 1000 * 0.3);
      gl.uniform2f(uM, mx, my); gl.uniform1f(uS, sc);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    disegna(t0);
    /* disegna solo mentre il fondo azzurro è attivo */
    var vista = true;
    if (bersaglio && 'IntersectionObserver' in window) new IntersectionObserver(function (v) { vista = v[0].isIntersecting; }).observe(bersaglio);
    (function giro(ora) { requestAnimationFrame(giro); if (bersaglio ? vista : document.body.classList.contains('mood-' + tono)) disegna(ora); })(t0);
  }

  /* HERO VIVA · la stessa materia del video, ma calcolata in tempo reale:
     il puntatore spinge e fa ruotare il fluido, quindi le forme si modellano
     con il mouse. Se WebGL manca, o il movimento è ridotto, resta il video. */
  /* Materia della hero: shader condiviso da heroFluido e dalle forme laterali */
  var FLUIDO_FS = [
      '#version 300 es', 'precision highp float;', 'out vec4 o;',
      'uniform vec2 R;uniform float T;uniform vec2 M;uniform float MI;',
      'vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453123);}',
      'float gn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*f*(f*(f*6.-15.)+10.);',
      ' return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1,0)),f-vec2(1,0)),u.x),',
      '            mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)),dot(h2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);}',
      'float fbm(vec2 p){float v=0.,a=.55;mat2 r=mat2(.8,.6,-.6,.8);',
      ' for(int i=0;i<3;i++){v+=a*gn(p);p=r*p*1.85;a*=.48;}return v;}',
      /* la mano del puntatore: spinge il dominio e lo fa girare attorno al punto */
      'vec2 mano(vec2 p){',
      ' vec2 d=p-M;float r=length(d);',
      ' float f=exp(-1.6*r*r)*MI;',
      ' float a=1.0*f;float c=cos(a),s=sin(a);',
      ' vec2 ruot=mat2(c,-s,s,c)*d;',
      ' return M+ruot+d*0.34*f;}',
      'float altezza(vec2 p,float th){',
      ' p=mano(p);',
      ' vec2 d1=0.26*vec2(cos(th),sin(th));vec2 d2=0.20*vec2(cos(th*2.+2.1),sin(th*2.+.7));',
      ' vec2 q=vec2(fbm(p*0.42+d1),fbm(p*0.42+d1.yx+5.2));',
      ' vec2 r2=vec2(fbm(p*0.60+1.9*q+d2),fbm(p*0.60+1.9*q.yx+d2.yx+1.7));',
      ' return 1.35*fbm(p*0.52+2.4*r2);}',
      'vec3 iride(float t){vec3 blu=vec3(0.,.522,.812),cri=vec3(.31,.741,.969),bia=vec3(.98,.992,1.),',
      ' ros=vec3(.98,.76,.8),red=vec3(.894,0.,.169);t=clamp(t,0.,1.);',
      ' vec3 c=mix(blu,cri,smoothstep(0.,.44,t));c=mix(c,bia,smoothstep(.54,.74,t));',
      ' c=mix(c,ros,smoothstep(.70,.88,t));return mix(c,red,smoothstep(.90,1.,t)*.95);}',
      'void main(){',
      ' vec2 uv=gl_FragCoord.xy/R;vec2 p=(gl_FragCoord.xy-.5*R)/R.y*1.15;float th=6.2831853*T;',
      ' float e=7./R.y;float h=altezza(p,th),hx=altezza(p+vec2(e,0.),th),hy=altezza(p+vec2(0.,e),th);',
      ' vec3 n=normalize(vec3((h-hx)/e,(h-hy)/e,2.6));',
      ' vec3 vi=vec3(0,0,1),l1=normalize(vec3(-.45,.75,.85)),l2=normalize(vec3(.65,-.55,.6));',
      ' float d1=max(dot(n,l1),0.),d2=max(dot(n,l2),0.);',
      ' float s1=pow(max(dot(normalize(l1+vi),n),0.),42.),s2=pow(max(dot(normalize(l2+vi),n),0.),14.);',
      ' float fr=pow(1.-max(dot(n,vi),0.),2.6);',
      ' vec3 col=iride(.42+.72*h+.24*n.x-.12*n.y);',
      ' col*=.72+.42*d1+.20*d2;col+=vec3(.52,.66,.78)*fr*.45;',
      ' col+=vec3(1.)*s1*.85;col+=vec3(.9,.96,1.)*s2*.30;',
      ' float vig=smoothstep(1.45,.15,length(uv-vec2(.5,.52)));col*=.84+.20*vig;',
      ' o=vec4(clamp(col,0.,1.),1.);}'
  ].join('\n');

  /* Il fluido della hero. Vive su un contenitore qualsiasi: in home è la hero,
     nelle pagine interne è la scena dietro la testata, così l'effetto e il
     gesto del mouse sono gli stessi ovunque. */
  function heroFluido(bersaglio, classe) {
    var hero = bersaglio || document.querySelector('.hero-full');
    if (!hero) return;
    if (hero.querySelector('.hero-vimeo')) return;   /* c'è il video Vimeo: la materia WebGL non serve e lo coprirebbe */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var cv = document.createElement('canvas');
    cv.className = classe || 'hero-canvas';
    cv.setAttribute('aria-hidden', 'true');
    var gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;

    var VS = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var FS = FLUIDO_FS;

    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;   /* niente shader: resta il video */
    gl.useProgram(pr);
    var b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var lp = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(lp);
    gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    var uR = gl.getUniformLocation(pr, 'R'), uT = gl.getUniformLocation(pr, 'T'),
        uM = gl.getUniformLocation(pr, 'M'), uMI = gl.getUniformLocation(pr, 'MI');

    hero.appendChild(cv);
    hero.classList.add('ha-canvas');

    var mx = 0, my = 0, tx = 0, ty = 0, forza = 0, obiettivo = 0, visibile = true;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2 * (r.width / r.height) * 0.575;
      ty = -((e.clientY - r.top) / r.height - 0.5) * 2 * 0.575;
      obiettivo = 1;
    });
    hero.addEventListener('pointerleave', function () { obiettivo = 0; });

    function misura() {
      var r = hero.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(r.width * dpr);
      cv.height = Math.round(r.height * dpr);
    }
    misura();
    window.addEventListener('resize', misura);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (v) { visibile = v[0].isIntersecting; })
        .observe(hero);
    }

    var t0 = performance.now();
    (function giro(ora) {
      requestAnimationFrame(giro);
      if (!visibile) return;
      mx += (tx - mx) * 0.08; my += (ty - my) * 0.08;      /* la mano insegue, non salta */
      forza += (obiettivo - forza) * 0.035;
      var fase = ((ora - t0) / 26000) % 1;                  /* giro lento: 26 secondi */
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, fase);
      gl.uniform2f(uM, mx, my);
      gl.uniform1f(uMI, forza);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    })(t0);
  }



  /* Claim jelly: in hover il titolo diventa vetro lattiginoso e ondeggia come
     gelatina. L'onda è sincronizzata con il fondo: legge lo stesso cursore con
     la stessa inerzia del canvas (0.08 / 0.035), quindi il liquido del fondo e
     quello delle lettere si muovono insieme, nella stessa direzione. */
  function claimJelly() {
    var hero = document.querySelector('.hero-full');
    var bersagli = [].slice.call(document.querySelectorAll(
      '.hero-copy h1, .hero-cnt h1, .row-testata h1, .scheda-mosaico .intro-testata h1, .pagina-intro h1'));
    if (!bersagli.length || window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
    svg.style.position = 'absolute';
    /* un filtro per elemento (titolo e ogni numero), stesso rumore: area ampia
       e fissa, così gli aloni non vengono ritagliati a rettangolo */
    svg.innerHTML = bersagli.map(function (el, i) {
      return '<filter id="jelly' + i + '" filterUnits="userSpaceOnUse" x="-120" y="-120" width="1500" height="620" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.007 0.016" numOctaves="1" seed="4" result="n"/>' +
        '<feOffset in="n" dx="0" dy="0" result="m"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="m" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>';
    }).join('');
    document.body.appendChild(svg);
    var stati = bersagli.map(function (el, i) {
      var f = svg.querySelector('#jelly' + i);
      var st = { el: el, id: 'jelly' + i, disp: f.querySelector('feDisplacementMap'), off: f.querySelector('feOffset'),
        sopra: 0, forza: 0, t0: 0, carta: el.classList.contains('card') || el.classList.contains('formula'),
        amp: /^H[1-3]$/.test(el.tagName) ? 1 : (el.classList.contains('card') || el.classList.contains('formula')) ? 1.6 : 0.8 };
      el.addEventListener('mouseenter', function () { st.sopra = 1; st.t0 = performance.now(); });
      el.addEventListener('mouseleave', function () { st.sopra = 0; });
      return st;
    });

    var tx = 0, ty = 0, mx = 0, my = 0, px = 0, py = 0, vel = 0, attivo = false;
    document.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!attivo) { mx = px = tx; my = py = ty; attivo = true; }
    });

    (function giro(ora) {
      requestAnimationFrame(giro);
      if (!attivo) return;
      mx += (tx - mx) * 0.08; my += (ty - my) * 0.08;        /* stessa inerzia del fondo */
      var v = Math.hypot(mx - px, my - py); px = mx; py = my;
      vel += (Math.min(v, 30) - vel) * 0.08;
      stati.forEach(function (st) {
        st.forza += (st.sopra - st.forza) * 0.035;
        if (st.forza < 0.003 && !st.sopra) { if (st.el.style.filter) st.el.style.filter = ''; return; }
        /* il rumore scorre con il cursore: l'onda segue la mano come il fondo */
        st.off.setAttribute('dx', (-mx * 0.35).toFixed(1));
        st.off.setAttribute('dy', (-my * 0.35).toFixed(1));
        /* oscillazione all'ingresso (gelatina toccata) + onda che cresce col movimento */
        var p = Math.min((ora - st.t0) / 1400, 1);
        var tocco = st.sopra ? (st.carta ? 9 : 7) * Math.sin(p * Math.PI * 3) * (1 - p) : 0;
        var s = (st.forza * (3 + vel * 0.45) + tocco) * st.amp;
        st.disp.setAttribute('scale', s.toFixed(2));
        st.el.style.filter = Math.abs(s) > 0.15 ? 'url(#' + st.id + ')' : '';
      });
    })(0);
  }
  function heroLiquido() {
    var fig = document.querySelector('[data-liquid]');
    if (!fig) return;

    if (!document.getElementById('wf-liquid')) {
      document.body.insertAdjacentHTML('beforeend',
        '<svg class="wf-filtri" aria-hidden="true" focusable="false"><filter id="wf-liquid">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="7" result="rumore">' +
        '<animate attributeName="baseFrequency" dur="14s" values="0.012 0.02;0.02 0.01;0.012 0.02" repeatCount="indefinite"/>' +
        '</feTurbulence>' +
        '<feDisplacementMap in="SourceGraphic" in2="rumore" scale="46" xChannelSelector="R" yChannelSelector="G"/>' +
        '</filter></svg>');
    }

    var onda = fig.querySelector('.liquid');
    fig.addEventListener('pointermove', function (e) {
      var r = fig.getBoundingClientRect();
      onda.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
      onda.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
    });

    /* La nota « video da fornire » sparisce appena c'è un video vero */
    var v = fig.querySelector('video');
    if (v) {
      v.addEventListener('loadeddata', function () { fig.classList.add('ha-video'); });
      if (v.readyState >= 2) fig.classList.add('ha-video');
    }
  }

  /* HOME · regia visiva: il fondo cambia colore lungo la pagina, la sezione
     macchine è una lavagna che si trascina, la hero ha il riflesso che segue
     il puntatore. Tutto solo sulla home: le altre pagine non cambiano. */
  function homeScena() {
    if (document.body.dataset.pagina !== 'home') return;

    /* 1 · gli strati di colore del fondo */
    document.body.insertAdjacentHTML('afterbegin',
      '<div class="mood" aria-hidden="true"><span class="chiaro"></span><span class="macchine"></span><span class="azzurro"></span><span class="rosso"></span></div>');
    document.body.classList.add('mood-chiaro');

    /* larghezza utile senza barra di scorrimento: serve alle tessere a piena larghezza */
    function misuraVw() {
      var vw = document.documentElement.clientWidth;
      document.body.style.setProperty('--vw', vw + 'px');
      /* le tessere a piena larghezza escono dalla griglia esattamente fino ai bordi */
      document.querySelectorAll('.wrap > .row.t-piena').forEach(function (r) {
        var w = r.parentElement, cs = getComputedStyle(w), q = w.getBoundingClientRect();
        var sx = q.left + parseFloat(cs.paddingLeft), dx = q.right - parseFloat(cs.paddingRight);
        r.style.setProperty('margin-left', (-sx) + 'px', 'important');
        r.style.setProperty('margin-right', (-(vw - dx)) + 'px', 'important');
        document.body.style.setProperty('--sx', sx + 'px');
        document.body.style.setProperty('--dx', (vw - dx) + 'px');
      });
    }
    misuraVw(); window.addEventListener('resize', misuraVw);

    var righe = [].slice.call(document.querySelectorAll('.wrap > .row'));
    function umore(u) {
      if (document.body.classList.contains('mood-' + u)) return;
      document.body.classList.remove('mood-chiaro', 'mood-macchine', 'mood-azzurro', 'mood-rosso');
      document.body.classList.add('mood-' + u);
      /* il fondo è cambiato: l'header ricalcola subito il colore delle voci di servizio */
      window.dispatchEvent(new Event('scroll'));
    }
    /* la soglia è il titolo della sezione: dopo « Le macchine » si vira
       all'azzurro, da « I marchi del gruppo » al rosso */
    function titolo(r) { var h = r.querySelector('h2'); return h ? h.textContent : ''; }
    function trova(re) { for (var i = 0; i < righe.length; i++) if (re.test(titolo(righe[i]))) return righe[i]; return null; }
    var rAzzurro = document.querySelector(".row[data-mood=azzurro]") || trova(/Dalla fusione/);
    var rRosso = document.querySelector(".row[data-mood=rosso]") || trova(/I nostri marchi|marchi del gruppo/);
    var atteso = false;
    function guarda() {
      atteso = false;
      var meta = window.innerHeight * 0.55;
      var u = 'chiaro';
      /* le macchine accendono il rosso sul fondo della pagina; arrivando al
         gruppo il rosso si dissolve nell'azzurro (dissolvenza lunga in CSS) */
      var rMac = document.querySelector('.row[data-mood=macchine]');
      if (rMac && rMac.getBoundingClientRect().top < window.innerHeight * 0.85) u = 'macchine';
      /* fusione hero → macchine: il rosso non scatta, sale con lo scroll.
         --fonde va da 0 (la sezione entra dal basso) a 1 (il titolo è in alto) */
      if (rMac) {
        var fonde = (window.innerHeight - rMac.getBoundingClientRect().top) / (window.innerHeight * 1.3);
        document.body.style.setProperty('--fonde', (function (p) { p = Math.max(0, Math.min(1, p || 0)); return (p * p * (3 - 2 * p)).toFixed(3); })(fonde));
      }
      /* il fondale passa al bianco quando « Il gruppo » (tessera bianca a piena larghezza) copre già lo schermo */
      if (rAzzurro && rAzzurro.getBoundingClientRect().top < 0) u = 'azzurro';
      if (rRosso && rRosso.getBoundingClientRect().top < meta) u = 'rosso';
      umore(u);
    }
    window.addEventListener('scroll', function () {
      if (!atteso) { atteso = true; requestAnimationFrame(guarda); }
    }, { passive: true });
    window.addEventListener('resize', guarda);
    guarda();

    /* 2 · materia che prosegue verso il basso dietro noleggio e settori */
    var rMateria = trova(/Noleggio e usato garantito|Non serve per forza/);
    if (rMateria) {
      rMateria.style.position = "relative";
      rMateria.insertAdjacentHTML("afterbegin", "<span class=\"materia\" aria-hidden=\"true\"></span>");
    }

    /* 3 · lavagna dei prodotti: si trascina con il mouse, scorre con il dito */
    document.querySelectorAll('[data-board]').forEach(function (b) {
      var giu = false, x0 = 0, s0 = 0, mosso = 0;
      b.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'touch') return;
        giu = true; mosso = 0; x0 = e.clientX; s0 = b.scrollLeft;
        b.classList.add('is-drag');   /* niente cattura del puntatore: rubava il clic ai link delle card */
      });
      b.addEventListener('pointermove', function (e) {
        if (!giu) return;
        var d = e.clientX - x0; mosso = Math.abs(d);
        b.scrollLeft = s0 - d;
      });
      ['pointerup', 'pointercancel'].forEach(function (ev) {
        b.addEventListener(ev, function () { giu = false; b.classList.remove('is-drag'); });
      });
      /* un trascinamento non deve aprire la scheda che sta sotto */
      b.addEventListener('click', function (e) { if (mosso > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
      /* clic su qualsiasi punto della card: apre la sua pagina (anche se il bersaglio è la superficie o l'immagine) */
      b.addEventListener('click', function (e) {
        if (mosso > 6 || e.defaultPrevented) return;
        var card = e.target.closest && e.target.closest('.card'); if (!card) return;
        var link = card.querySelector('a.card-link'); if (!link || e.target.closest('a')) return;
        location.href = link.href;
      });
    });

    /* 3bis · gallery "jelly sheet" (reference: Infinite Jelly Glass, reinterpretata in DOM).
       Catena fisica, niente transition CSS:
         puntatore → contenitore (molla) → ogni card (molla propria, in ritardo)
       - drag: il contenitore segue il trascinamento in modo elastico (con
         resistenza) e al rilascio torna al centro con overshoot;
       - senza drag il mouse sposta appena il contenitore (parallasse lieve);
       - ogni card insegue il contenitore con una molla: la differenza tra le due
         posizioni è la "gelatina". Quella differenza e la velocità producono
         skew, schiacciamento/allungamento e una piccola rotazione 3D, sempre
         opposti al movimento. Dopo lo stop la card oscilla e si smorza.
       - propagazione: le card più lontane dal punto di presa hanno una molla più
         morbida → rispondono dopo, e l'onda attraversa la griglia;
       - deformazione ∝ velocità (curva quadratica: quasi nulla a bassa velocità);
       - --jv (0…1) guida l'intensità del bordo di vetro refrattivo in CSS.
       Mobile / touch: versione ridotta, reagisce solo alla velocità di scroll. */
    document.querySelectorAll('[data-board]').forEach(function (b) {
      if (b.dataset.g3d) return;
      b.dataset.g3d = '1';
      b.classList.add('is-gallery');
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var track = b.querySelector('.board-track');
      var carte = [].slice.call(b.querySelectorAll('.card'));
      var touch = window.matchMedia('(hover: none)').matches;
      return;   /* niente più deformazione del contenitore al trascinamento */
      var C = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };           /* contenitore */
      var S = carte.map(function () { return { x: 0, y: 0, vx: 0, vy: 0 }; });
      var giu = false, gx = 0, gy = 0, px = 0, py = 0, raf = 0, ultimoScroll = window.scrollY;
      function avvia() { if (!raf) raf = requestAnimationFrame(passo); }

      if (!touch) {
        b.addEventListener('pointerdown', function (e) {
          giu = true; gx = e.clientX - C.tx * 2.2; gy = e.clientY - C.ty * 2.2; px = e.clientX; py = e.clientY; avvia();
        });
        window.addEventListener('pointerup', function () { if (giu) { giu = false; C.tx = 0; C.ty = 0; avvia(); } });
        b.addEventListener('pointermove', function (e) {
          px = e.clientX; py = e.clientY;
          if (giu) {
            /* resistenza elastica: più tiri, meno si sposta (max ~90px) */
            var dx = (e.clientX - gx) / 2.2, dy = (e.clientY - gy) / 2.2;
            C.tx = 90 * Math.tanh(dx / 90); C.ty = 40 * Math.tanh(dy / 40);
          } else {
            var r = b.getBoundingClientRect();
            C.tx = 0; /* senza drag il contenitore resta fermo: modella la card (3ter) */
            C.ty = 0;
          }
          avvia();
        });
        b.addEventListener('pointerleave', function () { if (!giu) { C.tx = 0; C.ty = 0; avvia(); } });
      } else {
        window.addEventListener('scroll', function () {
          var d = window.scrollY - ultimoScroll; ultimoScroll = window.scrollY;
          C.vy += Math.max(-30, Math.min(30, d)) * 0.12; avvia();
        }, { passive: true });
      }

      function passo() {
        raf = 0;
        /* contenitore: molla abbastanza rigida, poco attrito → overshoot controllato */
        C.vx = (C.vx + (C.tx - C.x) * 0.10) * 0.80; C.x += C.vx;
        C.vy = (C.vy + (C.ty - C.y) * 0.10) * 0.80; C.y += C.vy;
        track.style.transform = 'translate3d(' + C.x.toFixed(2) + 'px,' + C.y.toFixed(2) + 'px,0)';
        var br = b.getBoundingClientRect(), attivo = Math.abs(C.vx) + Math.abs(C.vy) + Math.abs(C.tx - C.x) + Math.abs(C.ty - C.y) > 0.02;
        for (var i = 0; i < carte.length; i++) {
          var c = carte[i], s = S[i];
          /* distanza dal puntatore → molla più morbida per le card lontane (onda) */
          var cx = br.left + c.offsetLeft + c.offsetWidth / 2, cy = br.top + c.offsetTop + c.offsetHeight / 2;
          var dist = touch ? 0 : Math.min(Math.hypot(cx - px, cy - py) / 700, 1);
          var k = 0.16 - dist * 0.07, att = 0.82 + dist * 0.04;
          s.vx = (s.vx + (C.x - s.x) * k) * att; s.x += s.vx;
          s.vy = (s.vy + (C.y - s.y) * k) * att; s.y += s.vy;
          /* ritardo della card rispetto al contenitore (in px) e sua velocità */
          var lx = s.x - C.x, ly = s.y - C.y;
          var v = Math.hypot(s.vx, s.vy), e2 = Math.min(1, Math.pow(v / 14, 2));   /* sottile a bassa velocità */
          var sk = Math.max(-1, Math.min(1, lx / 30)), sy = Math.max(-1, Math.min(1, ly / 30));
          c.style.transform = 'translate3d(' + lx.toFixed(2) + 'px,' + ly.toFixed(2) + 'px,0) ' +
            'perspective(1000px) rotateY(' + (sk * 4).toFixed(2) + 'deg) rotateX(' + (-sy * 3).toFixed(2) + 'deg) ' +
            'skew(' + (sk * 3.2).toFixed(2) + 'deg,' + (sy * 1.6).toFixed(2) + 'deg) ' +
            'scale(' + (1 + Math.abs(sk) * 0.018 - Math.abs(sy) * 0.012).toFixed(4) + ',' + (1 + Math.abs(sy) * 0.018 - Math.abs(sk) * 0.012).toFixed(4) + ')';
          c.style.setProperty('--jv', Math.max(e2, Math.min(1, (Math.abs(sk) + Math.abs(sy)) * 0.8)).toFixed(3));
          c.style.setProperty('--jx', sk.toFixed(3));
          if (Math.abs(lx) + Math.abs(ly) + v > 0.03) attivo = true;
        }
        if (attivo || giu) raf = requestAnimationFrame(passo);
        else { track.style.transform = ''; carte.forEach(function (c) { c.style.transform = ''; c.style.setProperty('--jv', 0); }); }
      }
    });


    /* 4 · la hero occupa esattamente lo spazio che resta sotto le barre */
    var heroFull = document.querySelector('.hero-full');
    if (heroFull) {
      var misuraHero = function () {
        heroFull.style.minHeight = '';
        var top = heroFull.getBoundingClientRect().top + window.scrollY;
        heroFull.style.minHeight = Math.max(420, window.innerHeight - top) + 'px';
      };
      misuraHero();
      window.addEventListener('resize', misuraHero);
      window.addEventListener('load', misuraHero);
    }

    /* 5 · riflesso della hero che segue il puntatore */
    var hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        hero.style.setProperty('--hx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
        hero.style.setProperty('--hy', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
      });
    }
  }

  /* Il testo guida della ricerca si scrive da solo, come nella reference:
     una lettera ogni 60 ms, e si ferma appena si clicca dentro. */
  function ricercaScritta() {
    var campo = document.querySelector('.hero-cnt .search input');
    if (!campo) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var frasi = ['Cerca macchine, prodotti, settori', 'Lavapavimenti per capannoni',
                 'Noleggio spazzatrice', 'Detergente per gres'];
    var f = 0, i = 0, cancella = false, fermo = false;
    campo.placeholder = '';
    function passo() {
      if (fermo) return;
      var testo = frasi[f];
      i += cancella ? -1 : 1;
      campo.placeholder = testo.slice(0, i);
      var attesa = cancella ? 28 : 60;
      if (!cancella && i === testo.length) { cancella = true; attesa = 2200; }
      else if (cancella && i === 0) { cancella = false; f = (f + 1) % frasi.length; attesa = 320; }
      setTimeout(passo, attesa);
    }
    setTimeout(passo, 900);
    ['focus', 'pointerdown'].forEach(function (ev) {
      campo.addEventListener(ev, function () {
        fermo = true;
        campo.placeholder = frasi[0];
      }, { once: true });
    });
  }

  /* CARTE JELLY · su tutto il sito (prima solo in home).
     Card, formule e sedi si modellano come gelatina sotto il mouse. */
  /* Card: risposta al puntatore SENZA filtri di deformazione.
     Il filtro SVG produceva bordi frastagliati e lasciava intravedere il fondo:
     al suo posto la card si inclina verso il puntatore e una luce morbida
     scorre sulla superficie. Nessun pixel viene spostato, quindi niente difetti. */
  /* GELATINA DI VETRO (rif. infinite-jelly-glass.shader.se)
     Là tutta la pagina è una canvas WebGL e le card sono texture dentro lo
     shader. Qui le card sono HTML, quindi la lente si costruisce con un filtro
     SVG: una mappa radiale morbida (spinta verso l'esterno + rigonfiamento)
     che segue il puntatore con una molla poco smorzata. Effetto: la superficie
     si gonfia sotto il dito, il contenuto attorno si piega come dietro al
     vetro e, uscendo, rientra ondeggiando.
     Regole fisse: il testo non entra mai nel filtro, l'area del filtro è
     proporzionale alla card (niente tagli), sotto c'è sempre una superficie
     opaca (niente buchi). */
  function carteGelatina() {
    var DEFORMA = false;   /* gelatina spenta su tutte le card (richiesta di revisione): resta solo la superficie */
    /* GELATINA VETTORIALE. La deformazione non sposta più pixel (il filtro SVG
       dava bordi a scalini e linee che non combaciavano): la superficie della
       card è un tracciato SVG e il contorno dell'immagine è un clip-path, e
       tutti e due vengono ricalcolati dalla STESSA funzione di deformazione.
       Così i bordi restano vettoriali, lisci a qualsiasi intensità, e
       superficie e immagine si piegano insieme.
       La funzione: una "mano" che insegue il puntatore con una molla poco
       smorzata. Vicino alla mano il contorno si gonfia verso l'esterno e viene
       trascinato nella direzione del gesto; uscendo rientra ondeggiando.
       Il testo non si deforma mai. */
    var carte = [].slice.call(document.querySelectorAll('.card, .formula, .sede'));
    if (!carte.length || window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
    var NS = 'http://www.w3.org/2000/svg';

    /* contorno di un rettangolo arrotondato campionato in n punti (senso orario) */
    function contorno(w, h, r, n) {
      r = Math.min(r, w / 2, h / 2);
      var lati = [w - 2 * r, h - 2 * r, w - 2 * r, h - 2 * r], arco = Math.PI * r / 2;
      var tot = 2 * (w + h) - 8 * r + 4 * arco, pts = [];
      for (var i = 0; i < n; i++) {
        var s = tot * i / n, k = 0, x, y;
        var seg = [lati[0], arco, lati[1], arco, lati[2], arco, lati[3], arco];
        while (s > seg[k]) { s -= seg[k]; k++; }
        var a = s / r;
        switch (k) {
          case 0: x = r + s; y = 0; break;
          case 1: x = w - r + Math.sin(a) * r; y = r - Math.cos(a) * r; break;
          case 2: x = w; y = r + s; break;
          case 3: x = w - r + Math.cos(a) * r; y = h - r + Math.sin(a) * r; break;
          case 4: x = w - r - s; y = h; break;
          case 5: x = r - Math.sin(a) * r; y = h - r + Math.cos(a) * r; break;
          case 6: x = 0; y = h - r - s; break;
          default: x = r - Math.cos(a) * r; y = r - Math.sin(a) * r;
        }
        pts.push([x, y]);
      }
      return pts;
    }
    /* tracciato liscio (Catmull-Rom → Bézier) da una lista chiusa di punti */
    function liscio(p, ox, oy) {
      var n = p.length, d = 'M' + (p[0][0] - ox).toFixed(1) + ' ' + (p[0][1] - oy).toFixed(1);
      for (var i = 0; i < n; i++) {
        var p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
        d += 'C' + (p1[0] + (p2[0] - p0[0]) / 6 - ox).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6 - oy).toFixed(1) + ' ' +
          (p2[0] - (p3[0] - p1[0]) / 6 - ox).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6 - oy).toFixed(1) + ' ' +
          (p2[0] - ox).toFixed(1) + ' ' + (p2[1] - oy).toFixed(1);
      }
      return d + 'Z';
    }

    carte.forEach(function (c) {
      var sagoma = document.createElementNS(NS, 'svg');
      sagoma.setAttribute('class', 'card-sagoma'); sagoma.setAttribute('aria-hidden', 'true');
      var path = document.createElementNS(NS, 'path'); sagoma.appendChild(path);
      c.insertBefore(sagoma, c.firstChild);
      c.classList.add('ha-sagoma');
      var media = c.querySelector('.card-media, .formula-art');
      var W, H, R, base, baseM, mo = [0, 0], RM;

      function misura() {
        W = c.offsetWidth; H = c.offsetHeight;
        if (W < 2 || H < 2) { base = null; return; }   /* card nascosta: si misura al primo passaggio */
        R = parseFloat(getComputedStyle(c).borderTopLeftRadius) || 24;
        sagoma.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
        base = contorno(W, H, R, 96);
        if (media) {
          mo = [media.offsetLeft, media.offsetTop];
          RM = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--raggio')) || 22;   /* stesso raggio di tutto il sito */
          baseM = contorno(media.offsetWidth - 20, media.offsetHeight - 20, RM, 72).map(function (q) { return [q[0] + mo[0] + 10, q[1] + mo[1] + 10]; });
        }
        disegna(0, 0, 0, 0, 0);
      }
      /* deformazione di un punto: gonfiore radiale + trascinamento col gesto */
      function deforma(p, hx, hy, gon, tx, ty, sig) {
        var dx = p[0] - hx, dy = p[1] - hy, d2 = dx * dx + dy * dy, g = Math.exp(-d2 / (2 * sig * sig));
        var d = Math.sqrt(d2) || 1;
        return [p[0] + (dx / d) * gon * g + tx * g, p[1] + (dy / d) * gon * g + ty * g];
      }
      function disegna(hx, hy, gon, tx, ty) {
        if (!base) return;
        var sig = Math.max(W, H) * 0.32;
        var P = base.map(function (p) { return deforma(p, hx, hy, gon, tx, ty, sig); });
        path.setAttribute('d', liscio(P, 0, 0));
        if (media && baseM) {
          var M = baseM.map(function (p) { return deforma(p, hx, hy, gon * 0.8, tx * 0.9, ty * 0.9, sig); });
          media.style.clipPath = 'path("' + liscio(M, mo[0], mo[1]) + '")';
        }
      }

      var mx = 0, my = 0, hx = 0, hy = 0, vx = 0, vy = 0, forza = 0, sopra = 0, raf = 0, dxs = 0, dys = 0;
      function giro() {
        raf = 0;
        /* la mano insegue il puntatore: molla morbida, coda lunga */
        vx = (vx + (mx - hx) * 0.06) * 0.88; hx += vx;
        vy = (vy + (my - hy) * 0.06) * 0.88; hy += vy;
        forza += (sopra - forza) * 0.06;
        /* trascinamento = ritardo della mano, ammorbidito e limitato */
        dxs += ((mx - hx) - dxs) * 0.2; dys += ((my - hy) - dys) * 0.2;
        var lim = Math.min(W, H) * 0.08;
        var tx = Math.max(-lim, Math.min(lim, dxs * 0.35)) * forza, ty = Math.max(-lim, Math.min(lim, dys * 0.35)) * forza;
        var gon = forza * (6 + Math.min(Math.hypot(dxs, dys), 60) * 0.17);    /* gonfiore: 6px fermi, fino a ~16 */
        disegna(hx, hy, gon, tx, ty);
        if (sopra || forza > 0.003 || Math.abs(vx) + Math.abs(vy) > 0.05) raf = requestAnimationFrame(giro);
        else disegna(0, 0, 0, 0, 0);
      }
      function locale(e) {
        var r = c.getBoundingClientRect();
        return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height];
      }
      misura();
      window.addEventListener('resize', misura);
      window.addEventListener('load', misura);
      c.addEventListener('pointerenter', function (e) {
        misura(); var q = locale(e); mx = hx = q[0]; my = hy = q[1]; vx = vy = dxs = dys = 0; sopra = DEFORMA ? 1 : 0;
        if (!raf) raf = requestAnimationFrame(giro);
      });
      c.addEventListener('pointermove', function (e) {
        var q = locale(e); mx = q[0]; my = q[1];
        if (!raf) raf = requestAnimationFrame(giro);
      });
      c.addEventListener('pointerleave', function () { sopra = 0; if (!raf) raf = requestAnimationFrame(giro); });
    });
  }

  /* Testate delle pagine interne (non la home): il testo sotto il titolo è largo quanto il titolo.
     Si misura la riga più lunga del titolo così com'è impaginato e la si usa come larghezza massima del testo. */
  function testoComeTitolo() {
    if (document.body.dataset.pagina === 'home') return;
    var testate = [].slice.call(document.querySelectorAll('.row-testata > .block, .scheda-mosaico .intro-testata, .pagina-intro'));
    if (!testate.length) return;
    /* Nomi prodotto con una parola lunghissima (DISINCHIOSTRATA) non entrano nella
       colonna: invece di spezzarla a metà si rimpicciolisce il titolo quanto basta,
       con un limite sotto il quale non si scende. */
    function titoloCheEntra(h) {
      h.style.removeProperty('font-size');
      var base = parseFloat(getComputedStyle(h).fontSize), disp = h.clientWidth;
      if (!disp || !base) return;
      /* misura con un gemello nascosto dentro lo stesso titolo: così eredita font,
         crenatura e maiuscolo, che il calcolo su canvas non vedeva */
      var g = document.createElement('span');
      g.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none';
      h.appendChild(g);
      var largo = 0;
      h.textContent.split(/\s+/).forEach(function (p) {
        if (!p) return;
        g.textContent = p;
        largo = Math.max(largo, g.getBoundingClientRect().width);
      });
      g.remove();
      /* 6% di margine: a misura esatta l'arrotondamento dei pixel faceva
         sbordare la parola di un soffio e il browser la spezzava lo stesso */
      if (largo > disp * 0.94) h.style.setProperty('font-size', Math.max(base * 0.58, base * (disp * 0.94 / largo)) + 'px', 'important');
    }

    function misura() {
      testate.forEach(function (b) {
        var h = b.querySelector('h1'); if (!h) return;
        titoloCheEntra(h);
        var testi = [].slice.call(b.querySelectorAll(':scope > :is(.lede, p.claim, p:not([class]))'));
        if (!testi.length) return;
        testi.forEach(function (t) { t.style.maxWidth = ''; t.style.width = ''; });
        var rg = document.createRange(); rg.selectNodeContents(h);
        var w = 0; [].forEach.call(rg.getClientRects(), function (r) { w = Math.max(w, r.right - h.getBoundingClientRect().left); });
        if (w > 0) testi.forEach(function (t) { var cs = getComputedStyle(b), disp = b.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), px = Math.min(Math.max(Math.ceil(w), 380), disp > 0 ? disp : Infinity); /* mai più largo dello spazio utile del contenitore (anche su telefono) */ t.style.setProperty('max-width', 'calc(100vw - 32px)', 'important'); t.style.setProperty('width', px + 'px', 'important'); });
      });
    }
    misura();
    /* la colonna del titolo cambia larghezza dopo il primo calcolo (arrivano galleria,
       modulo, caratteri): si rifà la misura ogni volta che una testata cambia larghezza */
    if ('ResizeObserver' in window) {
      var ultimaL = new WeakMap(), tm;
      var ro = new ResizeObserver(function (voci) {
        var cambiata = voci.some(function (v) {
          var w = Math.round(v.contentRect.width), p = ultimaL.get(v.target);
          ultimaL.set(v.target, w);
          return p !== undefined && p !== w;
        });
        if (cambiata) { clearTimeout(tm); tm = setTimeout(misura, 60); }
      });
      testate.forEach(function (b) { ro.observe(b); });
    }
    window.addEventListener('load', misura);
    window.addEventListener('resize', function () { clearTimeout(misura.t); misura.t = setTimeout(misura, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(misura);
  }

  function carteTilt() {
    var carte = [].slice.call(document.querySelectorAll('.card, .formula, .sede'));
    carte.forEach(function (c) {
      if (!c.querySelector('.card-fondo')) {
        var f = document.createElement('span');
        f.className = 'card-fondo'; f.setAttribute('aria-hidden', 'true');
        c.insertBefore(f, c.firstChild);
      }
    });
    /* niente inclinazione 3D: la card in focus resta nitida (solo sollevamento via CSS) */
    return;
    if (!carte.length || window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;

    carte.forEach(function (c) {
      var rx = 0, ry = 0, tx = 0, ty = 0, gx = 50, gy = 50, dentro = 0, raf = 0;
      function giro() {
        raf = 0;
        rx += (tx - rx) * 0.12; ry += (ty - ry) * 0.12;
        c.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        c.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        c.style.setProperty('--gx', gx.toFixed(1) + '%');
        c.style.setProperty('--gy', gy.toFixed(1) + '%');
        if (dentro || Math.abs(rx) + Math.abs(ry) > 0.01) raf = requestAnimationFrame(giro);
      }
      function muovi(e) {
        var r = c.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        gx = px * 100; gy = py * 100;
        ty = (px - 0.5) * 7;          /* rotazione su Y: massimo 3,5° per lato */
        tx = (0.5 - py) * 5;          /* rotazione su X: più contenuta */
        if (!raf) raf = requestAnimationFrame(giro);
      }
      c.addEventListener('pointerenter', function (e) { dentro = 1; c.classList.add('is-tilt'); muovi(e); });
      c.addEventListener('pointermove', muovi);
      c.addEventListener('pointerleave', function () {
        dentro = 0; tx = ty = 0; c.classList.remove('is-tilt');
        if (!raf) raf = requestAnimationFrame(giro);
      });
    });
  }

  function carteJellyDisattivata() {
    /* 3ter · card modellabili come gelatina liquida.
       Sotto il puntatore una "mano" invisibile deforma localmente la card (filtro
       SVG feDisplacementMap con mappe create una volta su canvas):
       - la mano insegue il mouse con una molla morbida e poco smorzata: la
         gelatina viene trascinata dal gesto e, a mouse fermo, rientra ondeggiando;
       - tenendo premuto la superficie si incava attorno al punto e al rilascio
         rimbalza;
       - si deformano solo la lastra (strato .card-fondo) e l'immagine: il testo
         resta nitido e fermo. Le due parti usano la stessa mano, riportata nelle
         coordinate di ciascuna, così si muovono come un unico corpo.
       Touch / movimento ridotto: disattivato. */
    (function () {
      var carte = [].slice.call(document.querySelectorAll('.card, .formula, .sede'));
      carte.forEach(function (c) {
        if (c.querySelector('.card-fondo')) return;
        var f = document.createElement('span'); f.className = 'card-fondo'; f.setAttribute('aria-hidden', 'true');
        c.insertBefore(f, c.firstChild);
      });
      if (!carte.length || window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
      var N = 256, D = 320;
      function mappa(tipo) {
        var cv = document.createElement('canvas'); cv.width = cv.height = N;
        var g = cv.getContext('2d'), im = g.createImageData(N, N), d = im.data;
        for (var yy = 0; yy < N; yy++) for (var xx = 0; xx < N; xx++) {
          var nx = (xx / (N - 1)) * 2 - 1, ny = (yy / (N - 1)) * 2 - 1, r2 = nx * nx + ny * ny;
          /* campana larga e morbida, che si annulla dolcemente sul bordo */
          var gau = r2 < 1 ? Math.exp(-r2 * 2.2) * Math.pow(1 - r2, 2) : 0;
          var o = (yy * N + xx) * 4, R, G;
          if (tipo === 'blob') { R = G = 0.5 + 0.5 * gau; }
          else { R = 0.5 + 0.8 * nx * gau; G = 0.5 + 0.8 * ny * gau; }
          d[o] = Math.round(Math.max(0, Math.min(1, R)) * 255); d[o + 1] = Math.round(Math.max(0, Math.min(1, G)) * 255);
          d[o + 2] = 128; d[o + 3] = 255;
        }
        g.putImageData(im, 0, 0); return cv.toDataURL();
      }
      var BLOB = mappa('blob'), LENTE = mappa('lente'), n = 0;
      function filtro() {
        var id = 'modella' + (n++);
        document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" aria-hidden="true" style="position:absolute">' +
          '<filter id="' + id + '" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">' +
          '<feFlood flood-color="rgb(128,128,128)" result="neutro"/>' +
          '<feImage href="' + BLOB + '" x="0" y="0" width="' + D + '" height="' + D + '" preserveAspectRatio="none" result="b"/>' +
          '<feImage href="' + LENTE + '" x="0" y="0" width="' + D + '" height="' + D + '" preserveAspectRatio="none" result="l"/>' +
          '<feColorMatrix in="b" type="matrix" values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1 0" result="dir"/>' +
          '<feComposite in="dir" in2="l" operator="arithmetic" k1="0" k2="1" k3="0" k4="0" result="somma"/>' +
          '<feGaussianBlur in="somma" stdDeviation="7" result="liscia"/>' +
          '<feMerge result="m"><feMergeNode in="neutro"/><feMergeNode in="liscia"/></feMerge>' +
          '<feDisplacementMap in="SourceGraphic" in2="m" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
        var f = document.getElementById(id);
        return { id: id, imgs: f.querySelectorAll('feImage'), cm: f.querySelector('feColorMatrix'),
          comp: f.querySelector('feComposite'), disp: f.querySelector('feDisplacementMap') };
      }

      /* Ogni card si deforma secondo quello che contiene: l'acqua delle
         lavapavimenti ondeggia a lungo, il getto delle idropulitrici è secco,
         l'aspiratore risucchia, il robot è preciso e quasi meccanico. */
      function materia(c) {
        var u = (c.querySelector('[data-url]') || {}).dataset;
        u = (u && u.url) || c.dataset.url || '';
        var m = {                       /* molla, smorzamento, ampiezza, lente, pressione */
          'lavapavimenti':   { k: .030, s: .93, a: 1.15, l:  .26, p: 42 },   /* acqua: onda lunga */
          'spazzatrici':     { k: .055, s: .86, a:  .95, l:  .16, p: 38 },   /* spazzola: trascina e rientra */
          'idropulitrici':   { k: .085, s: .80, a: 1.35, l:  .10, p: 56 },   /* getto: colpo secco */
          'aspiratori':      { k: .040, s: .90, a:  .80, l: -.34, p: 64 },   /* risucchio: si incava */
          'robot':           { k: .110, s: .74, a:  .62, l:  .12, p: 30 },   /* preciso, poco elastico */
          'altri-macchinari':{ k: .028, s: .94, a: 1.05, l:  .22, p: 44 },
          'noleggio':        { k: .045, s: .90, a: 1.10, l:  .24, p: 46 },
          'usato':           { k: .060, s: .85, a:  .88, l:  .18, p: 40 },
          'sedi':            { k: .070, s: .84, a:  .55, l:  .14, p: 26 }
        };
        for (var chiave in m) if (u.indexOf('/' + chiave) === 0 || u.indexOf(chiave) > -1) return m[chiave];
        if (c.classList.contains('sede')) return m['sedi'];
        if (c.classList.contains('formula')) return c.classList.contains('formula-usa') ? m['usato'] : m['noleggio'];
        return { k: .040, s: .90, a: 1.0, l: .20, p: 48 };
      }

      carte.forEach(function (c) {
        var M = materia(c);
        /* i filtri si creano al primo passaggio: pagine con molte card restano leggere */
        var parti = null;
        var media = c.querySelector('.card-media, .formula-art');
        function prepara() {
          if (parti) return;
          parti = [{ el: c.querySelector('.card-fondo'), f: filtro() }];
          if (media) parti.push({ el: media, f: filtro() });
        }
        var Ls = 0, mx = 0, my = 0, hx = 0, hy = 0, vx = 0, vy = 0, ax = 0, ay = 0, forza = 0, sopra = 0, prem = 0, p = 0, pv = 0, raf = 0;
        function giro() {
          raf = 0;
          /* molla morbida: la mano arriva lenta e ondeggia a lungo → liquido */
          vx = (vx + (mx - hx) * M.k) * M.s; hx += vx;
          vy = (vy + (my - hy) * M.k) * M.s; hy += vy;
          forza += (sopra - forza) * 0.04;
          pv = (pv + (prem - p) * 0.07) * 0.86; p += pv;
          var lx = mx - hx, ly = my - hy, L = Math.hypot(lx, ly);
          /* direzione del trascinamento, a sua volta ammorbidita */
          ax += (Math.max(-1, Math.min(1, lx / 55)) - ax) * 0.09;
          ay += (Math.max(-1, Math.min(1, ly / 55)) - ay) * 0.09;
          var lente = Math.max(-0.4, p * (M.l < 0 ? 1.3 : 1)) + forza * M.l;
          Ls += (L - Ls) * 0.08;                               /* intensità che cresce e cala piano */
          var sc = forza * (Math.min(Ls, 120) * 0.95 + 20) * M.a + Math.abs(p) * M.p;
          var vals = ax.toFixed(3) + ' 0 0 0 ' + (0.5 - 0.5 * ax).toFixed(3) + '  0 ' + ay.toFixed(3) + ' 0 0 ' + (0.5 - 0.5 * ay).toFixed(3) + '  0 0 0 0 .5  0 0 0 1 0';
          parti.forEach(function (q) {
            var ox = q.el === media ? media.offsetLeft : 0, oy = q.el === media ? media.offsetTop : 0;
            q.f.cm.setAttribute('values', vals);
            q.f.comp.setAttribute('k3', lente.toFixed(3)); q.f.comp.setAttribute('k4', (-0.5 * lente).toFixed(3));
            for (var k = 0; k < q.f.imgs.length; k++) {
              q.f.imgs[k].setAttribute('x', (hx - ox - D / 2).toFixed(1)); q.f.imgs[k].setAttribute('y', (hy - oy - D / 2).toFixed(1));
            }
            q.f.disp.setAttribute('scale', sc.toFixed(2));
            var u = (sopra || forza > 0.002) ? 'url(#' + q.f.id + ')' : '';   /* niente scatto on/off */
            if (q.el.style.filter !== u) q.el.style.filter = u;
          });
          if (sopra || forza > 0.004 || L > 0.3 || Math.abs(pv) + Math.abs(p) > 0.003) raf = requestAnimationFrame(giro);
          else parti.forEach(function (q) { q.el.style.filter = ''; });
        }
        function avvia() { if (parti && !raf) raf = requestAnimationFrame(giro); }
        function locale(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.offsetWidth / r.width, (e.clientY - r.top) * c.offsetHeight / r.height]; }
        c.addEventListener('pointerenter', function (e) { prepara(); var q = locale(e); mx = hx = q[0]; my = hy = q[1]; vx = vy = 0; sopra = 1; avvia(); });
        c.addEventListener('pointermove', function (e) { var q = locale(e); mx = q[0]; my = q[1]; avvia(); });
        c.addEventListener('pointerdown', function () { prem = 0.9; avvia(); });
        c.addEventListener('pointerup', function () { prem = 0; avvia(); });
        c.addEventListener('pointerleave', function () { sopra = 0; prem = 0; avvia(); });
      });
    })();

  }

  /* HOME · forma di fondo. Una sola forma continua che dal gruppo in giù
     attraversa la pagina da destra a sinistra e ritorno, legando le sezioni.
     La materia è VERA: il tubo è riempito con la stessa materia della hero
     (lo shader FLUIDO_FS, pieghe di raso liquido con luce e riflessi),
     calcolata una volta e poi ferma; blu VI in alto, rossi VI dai marchi in
     giù, con passaggio sfumato. Sopra, solo una luce morbida lungo il dorso
     e un bordo che sfuma nel fondo: niente linee nette.
     Il percorso passa per punti morbidi (Catmull-Rom), con ampiezze diverse
     a ogni passaggio, ed entra ed esce fuori dallo schermo: non si vede mai
     un capo tagliato. */
  function formeLaterali() {
    if (window.matchMedia('(max-width: 767px)').matches) return;   /* home e pagine interne */
    var righe = [].slice.call(document.querySelectorAll('.wrap > .row')).filter(function (r) {
      return !r.classList.contains('wf-doc') && !r.querySelector('.hero-full') && r.getAttribute('data-mood') !== 'macchine';
    });
    if (!righe.length) return;

    /* materia: due tessere (blu e rossa) dallo shader della hero */
    var cv = document.createElement('canvas'); cv.width = 900; cv.height = 900;
    var gl = cv.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true });
    if (!gl) return;
    var VS = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var FS_BLU = FLUIDO_FS
      .replace('vec3 blu=vec3(0.,.522,.812),cri=vec3(.31,.741,.969)', 'vec3 blu=vec3(.008,.333,.702),cri=vec3(0.,.522,.812)')
      .replace('ros=vec3(.98,.76,.8),red=vec3(.894,0.,.169)', 'ros=vec3(.31,.741,.969),red=vec3(.008,.333,.702)')
      .replace('c=mix(c,bia,smoothstep(.54,.74,t));', 'c=mix(c,vec3(.31,.741,.969),smoothstep(.40,.62,t));c=mix(c,bia,smoothstep(.62,.80,t));')
      .replace('float vig=smoothstep(1.45,.15,length(uv-vec2(.5,.52)));col*=.84+.20*vig;', '');
    var FS_ROSSO = FLUIDO_FS
      .replace('vec3 blu=vec3(0.,.522,.812),cri=vec3(.31,.741,.969)', 'vec3 blu=vec3(.639,.063,0.),cri=vec3(.894,0.,.169)')
      .replace('ros=vec3(.98,.76,.8),red=vec3(.894,0.,.169)', 'ros=vec3(.953,.247,.329),red=vec3(.639,.063,0.)')
      .replace('c=mix(c,bia,smoothstep(.54,.74,t));', 'c=mix(c,vec3(.953,.247,.329),smoothstep(.40,.62,t));c=mix(c,bia,smoothstep(.62,.80,t));')
      .replace('col+=vec3(.52,.66,.78)*fr*.45;', 'col+=vec3(.95,.55,.6)*fr*.35;')
      .replace('col+=vec3(.9,.96,1.)*s2*.30;', 'col+=vec3(1.,.93,.94)*s2*.30;')
      .replace('float vig=smoothstep(1.45,.15,length(uv-vec2(.5,.52)));col*=.84+.20*vig;', '');
    function tessera(fs, fase) {
      function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }
      var pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
      gl.useProgram(pr);
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(gl.getUniformLocation(pr, 'R'), cv.width, cv.height);
      gl.uniform1f(gl.getUniformLocation(pr, 'T'), fase);
      gl.uniform2f(gl.getUniformLocation(pr, 'M'), 0, 0);
      gl.uniform1f(gl.getUniformLocation(pr, 'MI'), 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return cv.toDataURL('image/jpeg', 0.9);
    }
    var TB = tessera(FS_BLU, 0.31), TR = tessera(FS_ROSSO, 0.63);
    if (!TB || !TR) return;

    var box = document.createElement('div');
    box.className = 'forme-laterali'; box.setAttribute('aria-hidden', 'true');
    document.body.appendChild(box);

    /* Catmull-Rom → Bézier: curve continue, senza spigoli né tratti piatti */
    function curva(p) {
      var d = 'M' + p[0][0].toFixed(1) + ' ' + p[0][1].toFixed(1);
      for (var i = 0; i < p.length - 1; i++) {
        var p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
        d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ' ' +
          (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ' ' +
          p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
      }
      return d;
    }

    function posa() {
      /* fondale STATICO: la forma è composta sulla sola finestra e resta ferma;
         scorrendo cambia solo il suo colore, insieme al fondo */
      var W = document.documentElement.clientWidth, Hdoc = window.innerHeight;
      box.style.height = Hdoc + 'px';
      var y0 = Hdoc * 0.02;
      var ult = righe[righe.length - 1], r1 = ult.getBoundingClientRect();
      var y1 = Hdoc * 0.98;
      var rosso = righe.filter(function (r) { return r.getAttribute('data-mood') === 'rosso'; })[0];
      var yR = rosso ? rosso.getBoundingClientRect().top + window.scrollY : y1;
      var spess = Math.max(300, Math.min(W * 0.36, 560));

      /* punti morbidi: ampiezze diverse a ogni passaggio, capi fuori schermo */
      var n = 2, amp = [1.1, .95, 1.15, .9];   /* una sola grande U nella finestra */
      var pts = [[W * 1.35, y0 - spess * 1.6]];
      for (var i = 0; i <= n; i++) {
        var y = y0 + (y1 - y0) * (i / n);
        var a = amp[i % amp.length];
        /* le svolte cadono fuori schermo: a vista resta solo il tratto morbido */
        var x = i % 2 === 0 ? W * (0.5 + 0.46 * a) : W * (0.5 - 0.46 * a);   /* le curve a U restano visibili ai lati */
        pts.push([x, y]);
      }
      var last = pts[pts.length - 1];
      pts.push([last[0] < W / 2 ? -W * 0.35 : W * 1.35, y1 + spess * 1.6]);
      var d = curva(pts);
      var sR = Math.max(0, Math.min(1, (yR - y0) / Math.max(1, y1 - y0)));
      var Y0 = y0 - spess * 2, Y1 = y1 + spess * 2;
      var fu = 'filterUnits="userSpaceOnUse" x="' + (-W) + '" y="' + (Y0 - 200) + '" width="' + (W * 3) + '" height="' + (Y1 - Y0 + 400) + '"';

      /* Stile della reference (bolla di vetro a U): la forma è quasi tutta
         trasparente. Si vedono solo
           - il contorno: due fili di luce sottili lungo i bordi, con un alone;
           - dentro, alcune fiamme di luce morbide che seguono la curva.
         Viene disegnata in DUE toni (blu VI e rosso VI) su due tele
         sovrapposte: il CSS accende quella del colore di fondo attivo, con la
         stessa dissolvenza del fondo, così forma e fondo cambiano insieme e
         non c'è mai un tratto del colore sbagliato. */
      var bordo = Math.max(5, spess * 0.014), fu2 = fu;   /* sul fondo chiaro i fili sono nel colore pieno VI */
      function tono(t) {
        var P = t === 'blu'
          ? { alone: '#4fbdf7', filo: '#0085cf', filo2: '#4fbdf7', corpo: '#4fbdf7', fiamme: ['#4fbdf7', '#0085cf', '#bfe6fb', '#0085cf'] }
          : { alone: '#f33f54', filo: '#e4002b', filo2: '#f33f54', corpo: '#f33f54', fiamme: ['#f33f54', '#e4002b', '#ffd3d9', '#e4002b'] };
        var id = 'u' + t;
        /* contorno ottenuto con una maschera: nastro pieno meno nastro poco più stretto */
        var maschera = '<mask id="' + id + 'm" maskUnits="userSpaceOnUse" x="' + (-W) + '" y="' + Y0 + '" width="' + (W * 3) + '" height="' + (Y1 - Y0) + '">' +
          '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + spess + '" stroke-linecap="round"/>' +
          '<path d="' + d + '" fill="none" stroke="#000" stroke-width="' + (spess - bordo * 2) + '" stroke-linecap="round"/></mask>' +
          '<mask id="' + id + 'm2" maskUnits="userSpaceOnUse" x="' + (-W) + '" y="' + Y0 + '" width="' + (W * 3) + '" height="' + (Y1 - Y0) + '">' +
          '<path d="' + d + '" transform="translate(' + (spess * .05) + ' ' + (spess * .09) + ')" fill="none" stroke="#fff" stroke-width="' + (spess * .82) + '" stroke-linecap="round"/>' +
          '<path d="' + d + '" transform="translate(' + (spess * .05) + ' ' + (spess * .09) + ')" fill="none" stroke="#000" stroke-width="' + (spess * .82 - bordo * 1.4) + '" stroke-linecap="round"/></mask>';
        var f = function (n, s) { return '<filter id="' + id + n + '" ' + fu2 + '><feGaussianBlur stdDeviation="' + s.toFixed(1) + '"/></filter>'; };
        var rett = function (fill, m, filt, op) {
          return '<g' + (filt ? ' filter="url(#' + id + filt + ')"' : '') + ' opacity="' + op + '"><rect x="' + (-W) + '" y="' + Y0 + '" width="' + (W * 3) + '" height="' + (Y1 - Y0) +
            '" fill="' + fill + '" mask="url(#' + id + m + ')"/></g>';
        };
        /* fiamme: tratti della curva (tratteggio lungo) spostati verso l'interno e sfocati */
        var fiamme = P.fiamme.map(function (c, k) {
          var off = spess * (0.12 + k * 0.08), dash = spess * (0.9 + k * 0.35), gap = spess * (3.2 + k * 1.1);
          return '<path d="' + d + '" transform="translate(' + (off * .3).toFixed(1) + ' ' + off.toFixed(1) + ')" fill="none" stroke="' + c +
            '" stroke-opacity="' + (k === 3 ? .5 : .75) + '" stroke-width="' + (spess * (0.07 - k * 0.012)).toFixed(1) + '" stroke-linecap="round"' +
            ' stroke-dasharray="' + dash.toFixed(0) + ' ' + gap.toFixed(0) + '" stroke-dashoffset="' + (k * spess * 1.3).toFixed(0) + '" filter="url(#' + id + 'f' + ')"/>';
        }).join('');
        /* MATERIA: dentro la forma scorre la stessa materia della hero (pieghe di
           raso liquido), molto trasparente e con i bordi sciolti: dà alla
           gelatina spessore, rifrazione e luce interna, non solo un contorno */
        var tex = t === 'blu' ? TB : TR;
        var materia = '<pattern id="' + id + 'p" patternUnits="userSpaceOnUse" width="' + (W * 1.2).toFixed(0) + '" height="' + (W * 1.2).toFixed(0) + '">' +
            '<image href="' + tex + '" width="' + (W * 1.2).toFixed(0) + '" height="' + (W * 1.2).toFixed(0) + '" preserveAspectRatio="none"/></pattern>' +
          '<mask id="' + id + 'mm" maskUnits="userSpaceOnUse" x="' + (-W) + '" y="' + Y0 + '" width="' + (W * 3) + '" height="' + (Y1 - Y0) + '">' +
            '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + (spess * .92).toFixed(1) + '" stroke-linecap="round" filter="url(#' + id + 'c)"/></mask>';
        var corpoMateria = '<rect x="' + (-W) + '" y="' + Y0 + '" width="' + (W * 3) + '" height="' + (Y1 - Y0) + '" fill="url(#' + id + 'p)" mask="url(#' + id + 'mm)" opacity=".42"/>' +
          /* luce interna: una banda chiara morbida verso il lato illuminato */
          '<path d="' + d + '" transform="translate(' + (-spess * .06).toFixed(1) + ' ' + (-spess * .16).toFixed(1) + ')" fill="none" stroke="#fff" stroke-opacity=".30" stroke-width="' + (spess * .22).toFixed(1) + '" stroke-linecap="round" filter="url(#' + id + 'c)"/>';
        return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + Hdoc + '" viewBox="0 0 ' + W + ' ' + Hdoc + '">' +
          '<defs>' + maschera + materia + f('a', spess * .035) + f('g', bordo * 1.6) + f('c', spess * .12) + f('f', spess * .03) + '</defs>' +
          rett(P.alone, 'm', 'a', .8) +           /* alone del contorno */
          corpoMateria +
          '<path d="' + d + '" fill="none" stroke="' + P.corpo + '" stroke-opacity=".16" stroke-width="' + (spess * .9).toFixed(1) + '" stroke-linecap="round" filter="url(#' + id + 'c)"/>' +   /* corpo di gelatina: volume traslucido */
          rett(P.filo, 'm', 'g', .55) +           /* filo di luce esterno, morbido */
          rett(P.filo2, 'm2', 'g', .4) +          /* secondo filo, più interno */
          fiamme +
          '</svg>';
      }
      var sc = 0.5;
      box.innerHTML = '';
      ['blu', 'rosso'].forEach(function (t) {
        var img = new Image(), tela = document.createElement('canvas');
        tela.className = 'tono-' + t;
        tela.width = Math.round(W * sc); tela.height = Math.round(Hdoc * sc);
        tela.style.cssText = 'position:absolute;left:0;top:0;width:' + W + 'px;height:' + Hdoc + 'px';
        img.onload = function () { var g = tela.getContext('2d'); g.scale(sc, sc); g.drawImage(img, 0, 0); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(tono(t));
        box.appendChild(tela);
      });
    }
    posa();
    /* fondo quasi fermo: lo strato delle forme scorre al 70% della pagina, così
       il contenuto sopra sembra muoversi e la forma resta come un fondale.
       Il disegno viene compresso in altezza dello stesso fattore, quindi a
       metà pagina la forma è ancora dove deve essere. */
    var K = 0, attesa = false;   /* 0 = fermo: la pagina scorre sopra un fondale immobile */
    box.classList.add('is-fondale');
    function fondale() {
      attesa = false;
      var H = document.documentElement.scrollHeight, vh = window.innerHeight;
      box.style.height = ((H - vh) * K + vh) + 'px';
      box.style.transform = 'translate3d(0,' + (-window.scrollY * K).toFixed(1) + 'px,0)';
      [].forEach.call(box.children, function (c) { c.style.height = ((H - vh) * K + vh) + 'px'; });
    }
    fondale();
    window.addEventListener('scroll', function () { if (!attesa) { attesa = true; requestAnimationFrame(fondale); } }, { passive: true });
    window.addEventListener('load', posa);
    window.addEventListener('resize', posa);
    window.addEventListener('load', fondale);
    window.addEventListener('resize', fondale);
  }

  /* PAGINE INTERNE · stessa grammatica della home (docs/linguaggio-visivo.md).
     La prima sezione (titolo e introduzione) è la "testata" su fondo rosso VI;
     scorrendo, il fondo vira all'azzurro con la stessa dissolvenza della home. */
    var ICONE = {
      'industria': '<path d="M3 21V10l6 4V10l6 4V6h6v15z"/><path d="M7 17h2M13 17h2M17 10h2"/>',
      'imprese-di-pulizia': '<path d="M6 10h12l-1.5 11h-9z"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M10 14v3M14 14v3"/>',
      'horeca': '<path d="M5 3v8a3 3 0 0 0 6 0V3M8 3v18"/><path d="M17 3c-2 2-2 7 0 9v9"/>',
      'retail': '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
      'logistica': '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
      'officine-metalmeccanica': '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L3 18l3 3 6.2-6.2a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.4-.6-.6-2.4z"/>',
      'edilizia-cantieri': '<path d="M3 18h18"/><path d="M5 18a7 7 0 0 1 14 0"/><path d="M12 7v4M9.5 8l.7 3.3M14.5 8l-.7 3.3"/>',
      'lavapavimenti': '<path d="M8 3v10"/><path d="M5 13h12a3 3 0 0 1 3 3v1H4v-1a3 3 0 0 1 1-3z"/><circle cx="8" cy="20" r="1.5"/><circle cx="16" cy="20" r="1.5"/>',
      'spazzatrici': '<path d="M15 3l-4 9"/><path d="M6 12h9l2 9H4z"/><path d="M8 16v4M12 16v4"/>',
      'idropulitrici': '<path d="M3 8h10l3 3v2h-3l-1 7H8l1-7H3z"/><path d="M17 10h3M18.5 6.5l2-1M18.5 13.5l2 1"/>',
      'aspiratori': '<rect x="5" y="8" width="11" height="11" rx="3"/><path d="M10.5 8V4h6l3 4"/><circle cx="8" cy="21" r="1"/><circle cx="13" cy="21" r="1"/>',
      'robot': '<rect x="5" y="8" width="14" height="10" rx="3"/><path d="M12 4v4"/><circle cx="12" cy="3" r="1"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/>',
      'lavastoviglie': '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M8 13v4M12 13v4M16 13v4"/>',
      'macchine-del-ghiaccio': '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 4.5L12 6.5l2.5-2M9.5 19.5L12 17.5l2.5 2"/>',
      'trattamento-acqua': '<path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
      'lavatrici': '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7h16M7 5h.01M10 5h.01"/><circle cx="12" cy="14" r="4"/>',
      'essiccatoi': '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7h16M7 5h.01M10 5h.01"/><circle cx="12" cy="14" r="4"/><path d="M10 14c.7-1 1.3 1 2 0s1.3 1 2 0"/>',
      'altri-macchinari': '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'
    };
    /* settori: icone illustrate della cartella « icone settori V01 » al posto del disegno a linea,
       come in home (« Soluzioni per ogni settore »); nella scheda macchina la versione azzurra */
    var ICONE_SETT = { 'industria': ['industriaV01', 'webp'], 'imprese-di-pulizia': ['imppulizieV01', 'webp'], 'horeca': ['HORECAV01', 'webp'], 'retail': ['retailV01', 'webp'],
      'logistica': ['logisticaV01', 'webp'], 'officine-metalmeccanica': ['officinaV01', 'webp'], 'edilizia-cantieri': ['ediliziaV01', 'webp'],
      'assistenza-sociosanitaria': ['assistenzasociosanitariaV01', 'webp'], 'pubblica-amministrazione': ['pubblicaamministrazioneV01', 'webp'] };
    /* icone illustrate dell'agenzia (cartella assets/icone): famiglie di macchine e categorie di prodotti */
    var FAM_IMG = { 'lavapavimenti': 'lavapavimenti', 'spazzatrici': 'spazzatrici', 'idropulitrici': 'idropulitrici', 'aspiratori': 'aspiratori', 'robot': 'robot', 'altri-macchinari': 'altri-macchinari', 'lavatrici': 'lavanderia', 'lavastoviglie': 'cucina', 'sub:robot-': 'robot',
      /* icone illustrate aggiunte il 13/11/2026: SVG solo in versione rossa */
      'macchine-del-ghiaccio': 'ghiaccio.svg', 'lavamoquette': 'lavamoquette.svg', 'monospazzole': 'monospazzola.svg' };
    var CAT_IMG = { 'detergenti-pavimenti-parquet': 'webp', 'detergenti-enzimatici': 'webp', 'detergenti-disinfettanti': 'webp', 'detergenti-multiuso-sgrassanti': 'webp', 'detersivi-lavanderia-industriale': 'webp', 'igiene-mani': 'webp', 'carrelli-per-pulizie': 'webp', 'attrezzature': 'webp', 'panni-stracci-microfibra': 'webp', 'carta-e-dispenser': 'webp', 'sacchi': 'webp', 'dispositivi-di-protezione-individuale': 'webp', 'ecolabel': 'svg' };
    /* sottocategorie delle famiglie nuove: icone illustrate dell'agenzia (lavabicchieri, lavapiatti, osmosi, lavatrici, essicatoi);
       dove una sottocategoria non ha l'icona propria si usa quella della famiglia */
    var ICONA_FAM_MAC = { 'lavastoviglie': 'lavapiatti', 'lavatrici': 'lavatrici' };
    var ICONA_SUB_MAC = { 'lavabicchieri': 'lavabicchieri', 'lavapiatti': 'lavapiatti', 'trattamento-acqua': 'addolcitori-osmosi', 'essiccatoi': 'essicatoi', 'small-pro': 'essicatoi' };
    function icoTile(k, azzurra) {
      var S = ICONE_SETT[k];
      if (S) return '<img class="tile-ico tile-img" src="' + BASE + 'assets/images/settori/' +
        (azzurra ? 'azzurre/' + S[0] + 'azz' : S[0]) + '.' + S[1] + '?v=3" alt="" aria-hidden="true">';
      if (FAM_IMG[k]) {
        /* le icone già in SVG esistono solo rosse: si usa la rossa anche dove servirebbe l'azzurra */
        var svgFam = /\.svg$/.test(FAM_IMG[k]);
        return '<img class="tile-ico tile-img" src="' + BASE + 'assets/images/icone-macchine/' + (azzurra && !svgFam ? 'azzurre' : 'rosse') + '/' + FAM_IMG[k] + (svgFam ? '' : '.webp') + '" alt="" aria-hidden="true">';
      }
      if (/^cat:/.test(k)) return '<img class="tile-ico tile-img" src="' + BASE + 'assets/images/icone-categorie/' + (azzurra ? 'azzurre' : 'rosse') + '/' + k.slice(4) + '.' + CAT_IMG[k.slice(4)] + '?v=3" alt="" aria-hidden="true">';
      if (/^mac:/.test(k)) return '<img class="tile-ico tile-img" src="' + BASE + 'assets/images/icone-macchine/' + (azzurra ? 'azzurre' : 'rosse') + '/' + k.slice(4) + '.svg" alt="" aria-hidden="true">';
      return '<svg class="tile-ico" viewBox="0 0 24 24" aria-hidden="true">' + (ICONE[k] || ICONE['altri-macchinari']) + '</svg>';
    }
  function scenaInterna() {
    if (document.body.dataset.pagina === 'home' || document.querySelector('.mood')) return;
    if (!document.body.dataset.slug) {   /* indirizzo della pagina, per regole di pagina (es. testate in nero) */
      var db = document.querySelector('[data-devbar]'); if (db && db.dataset.url) document.body.dataset.slug = db.dataset.url.split(' ')[0];
    }
    /* APPROFONDIMENTI: ogni card porta al modello d'articolo con il proprio titolo (?t=),
       così ogni approfondimento ha la sua testata, la sua immagine e lo stesso impaginato */
    /* il titolo si aggiunge al momento del clic (i link vengono riscritti dopo il caricamento) */
    document.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.card'); if (!c) return;
      var l = c.querySelector('.card-link'), n = c.querySelector('.card-name');
      if (!l || !n || !/12-articolo\.html/.test(l.getAttribute('href') || '')) return;
      l.setAttribute('href', l.getAttribute('href').split('?')[0] + '?t=' + encodeURIComponent(n.textContent.trim()));
    }, true);
    var tArt = (location.search.match(/[?&]t=([^&]+)/) || [])[1];
    if (tArt && /12-articolo\.html/.test(location.pathname)) {
      tArt = decodeURIComponent(tArt.replace(/\+/g, ' '));
      var h1a = document.querySelector('.wrap > .row h1'); if (h1a) h1a.textContent = tArt;
      var cra = document.querySelector('.crumbs [aria-current="page"]'); if (cra) cra.textContent = tArt;
      document.title = 'D12 · ' + tArt + ' — Wireframe Socaf';
    }

    /* contenitori di stato visibili (es. risultati della ricerca): le loro sezioni
       diventano sezioni della pagina, così valgono le stesse regole di tutte le altre */
    document.querySelectorAll('.wrap > div:not(.row):not([hidden]):not(.split)').forEach(function (c) {
      [].slice.call(c.querySelectorAll(':scope > .row')).forEach(function (r) { if (c.hasAttribute('data-results-full')) r.setAttribute('data-da-risultati', ''); c.parentNode.insertBefore(r, c); });
      if (!c.querySelector('.row')) c.style.display = 'none';
    });
    var righe = [].slice.call(document.querySelectorAll('.wrap > .row, .wrap > div:not(.row) > .row')).filter(function (r) { return !r.classList.contains('wf-doc'); });
    righe.forEach(function (r) { r.classList.add('row-int'); });   /* anche le sezioni dentro i contenitori di stato (ricerca) */
    /* scheda macchina: colonne (.split) invece di righe. Stesso mosaico: le
       sezioni a sinistra sono tessere bianche, la colonna del modulo è vetro */
    if (!righe.length && document.querySelector('.wrap > .split')) {
      document.body.classList.add('pagina-interna', 'scheda-mosaico', 'mood-macchine');
  document.body.removeAttribute('data-testata');
      document.body.insertAdjacentHTML('afterbegin', '<div class="mood" aria-hidden="true"><span class="chiaro"></span><span class="macchine"></span><span class="blu"></span><span class="azzurro"></span><span class="rosso"></span></div>');
      document.querySelectorAll('.wrap > .split > div:not(.sticky-col) > .block').forEach(function (b) { b.classList.add('t-bianca'); });
      document.querySelectorAll('.wrap > .split .sticky-col .block, .wrap > .split .sticky-col > .form').forEach(function (b) { b.classList.add('t-vetro'); });
  immaginiSegnaposto();
  /* « Dove si usa »: striscia a icone come « Per il tuo settore » */
  document.querySelectorAll('.wrap > .split .block').forEach(function (b) {
    var h = b.querySelector('h2'), ch = b.querySelector('.chips');
    if (!h || !ch || !/Dove si usa|Su quali macchine/i.test(h.textContent)) return;
    b.classList.add('striscia-scheda');
    ch.classList.add('tiles', 'tiles-icone');
    ch.querySelectorAll('a, span.chip').forEach(function (c) {
      var u = c.getAttribute('data-url') || c.getAttribute('href') || '', k = null;
      Object.keys(ICONE).forEach(function (x) { if (!k && (u.indexOf('/' + x + '/') > -1 || u.indexOf('=' + x) > -1)) k = x; });
      Object.keys(ICONE_SETT).forEach(function (x) { if (!k && (u.indexOf('/' + x + '/') > -1 || u.indexOf('=' + x) > -1)) k = x; });
      var nm = c.textContent.trim();
      c.className = 'tile';
      c.innerHTML = icoTile(k, true) + '<span>' + nm + '</span>';
    });
  });
  /* primo contenitore in viewport: la descrizione lunga si ferma a 3 righe, « Leggi tutto » la apre */
  document.querySelectorAll('.scheda-mosaico [data-gallery] ~ .stack > p').forEach(function (p) {
    if (!p.offsetParent) return;
    p.classList.add('clamp');
    if (p.scrollHeight <= p.clientHeight + 2) { p.classList.remove('clamp'); return; }
    var bt = document.createElement('button');
    bt.type = 'button'; bt.className = 'leggi-tutto'; bt.textContent = 'Leggi tutto'; bt.setAttribute('aria-expanded', 'false');
    bt.addEventListener('click', function () {
      var aperto = p.classList.toggle('clamp') === false;
      bt.textContent = aperto ? 'Mostra meno' : 'Leggi tutto'; bt.setAttribute('aria-expanded', String(aperto));
    });
    p.insertAdjacentElement('afterend', bt);
  });
  /* galleria della scheda senza foto: foto del modello se esiste, altrimenti quella della famiglia */
  var nomeM = ((document.querySelector('[data-m-nome]') || {}).textContent || '').trim();
  var chiaveM = nomeM.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  var famM = (decodeURIComponent((location.search.match(/[?&]m=([^&]+)/) || [])[1] || '').split('/')[1]) || '';
  var MOD = ['mini', 'viva', 'la-360-8-b', 'la-410-15-b', 'la-510-40-bt', 'la-560-67-b', 'la-660-110-b', 'la-700-110-r', 'la-1300-280-r', 'sp-1300', 'tk-306', 'tk-706', 'af-k-120-11', 'af-k-200-15'];
  var fotoM = MOD.indexOf(chiaveM) > -1 ? 'macchine/' + chiaveM : (famM ? 'categorie/fam-' + famM : null);
  var gm = document.querySelector('.gallery-main.ph');
  if (gm && gm.offsetParent && fotoM) {
    gm.className = 'gallery-main foto';
    gm.innerHTML = '<img src="' + BASE + 'assets/images/' + fotoM + '.jpg" alt="' + nomeM.replace(/"/g, '') + '">';
    var alt = ['categorie/fam-' + famM, 'categorie/sub-lavapavimenti-uomo-terra', 'categorie/formula-noleggio'];
    [].forEach.call(document.querySelectorAll('.thumb.ph'), function (t, i) {
      if (!t.offsetParent) return;
      /* miniatura cliccabile: diventa un pulsante, come quelle delle schede con foto reali */
      var bt = document.createElement('button'); bt.type = 'button';
      bt.className = 'thumb foto' + (i === 0 ? ' is-attiva' : ''); bt.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      t.replaceWith(bt); t = bt;
      t.innerHTML = '<img src="' + BASE + 'assets/images/' + (i === 0 ? fotoM : alt[i % alt.length]) + '.jpg" alt="">';
    });
  }
      return;
    }
    if (!righe.length) return;
    /* pagine fatte di una sola sezione (es. ricerca): la testata tiene solo
       titolo, introduzione e campo di ricerca; il resto passa in una nuova
       sezione di vetro, così i contenuti non finiscono sul rosso */
    if (righe.length === 1) {
      var blocco = righe[0].querySelector(':scope > .block');
      var primoH2 = blocco && blocco.querySelector(':scope > h2, :scope > .risultati, :scope > [data-results]');
      if (primoH2) {
        var nuova = document.createElement('div'); nuova.className = 'row';
        var sez = document.createElement('section'); sez.className = 'block'; nuova.appendChild(sez);
        var n = primoH2;
        while (n) { var dopo = n.nextSibling; sez.appendChild(n); n = dopo; }
        righe[0].insertAdjacentElement('afterend', nuova);
        righe.push(nuova);
      }
    }
    /* testate che contengono già il corpo della pagina (es. articolo): la testata
       tiene titolo e introduzione, il corpo va in una tessera bianca da leggere */
    var bt = righe[0].querySelector(':scope > .block');
    if (bt && bt.querySelectorAll(':scope > h2, :scope > .testo').length >= 2) {
      var primo = bt.querySelector(':scope > .ph, :scope > .testo, :scope > h2, :scope > figure');
      if (primo) {
        var riga = document.createElement('div'); riga.className = 'row row-int row-articolo';
        var sezione = document.createElement('section'); sezione.className = 'block'; riga.appendChild(sezione);
        var nodo = primo;
        while (nodo) { var poi = nodo.nextSibling; if (!(nodo.classList && nodo.classList.contains('dn-pin'))) sezione.appendChild(nodo); nodo = poi; }
        righe[0].insertAdjacentElement('afterend', riga);
        righe.splice(1, 0, riga);
        /* immagine in evidenza dell'articolo: segnaposto scelto in base al tema del titolo */
        var ev = sezione.querySelector(':scope > .ph');
        if (ev) {
          var tt = ((righe[0].querySelector('h1') || {}).textContent || '').toLowerCase();
          var fev = /noleggi/.test(tt) ? 'formula-noleggio' : /usat/.test(tt) ? 'formula-usato' : /spazzatric/.test(tt) ? 'fam-spazzatrici' :
            /idropul/.test(tt) ? 'fam-idropulitrici' : /aspirat/.test(tt) ? 'fam-aspiratori' : /lavapavim|lavasciuga/.test(tt) ? 'fam-lavapavimenti' : 'sett-industria';
          ev.className = 'articolo-foto';
          ev.innerHTML = '<img src="' + BASE + 'assets/images/categorie/' + fev + '.jpg" alt="">';
        }
        /* colonna laterale: indice dei paragrafi (dai titoli dell'articolo) e richiesta informazioni */
        var corpoArt = document.createElement('div'); corpoArt.className = 'articolo-corpo';
        while (sezione.firstChild) corpoArt.appendChild(sezione.firstChild);
        var titoli = [].slice.call(corpoArt.querySelectorAll(':scope > h2'));
        var indice = titoli.map(function (h, i) { h.id = h.id || 'par-' + (i + 1); return '<li><a href="#' + h.id + '">' + h.textContent.trim() + '</a></li>'; }).join('');
        var lato = document.createElement('aside'); lato.className = 'articolo-lato';
        lato.innerHTML = (indice ? '<nav class="articolo-indice" aria-label="Indice dell\'articolo"><p class="kicker">In questo articolo</p><ol>' + indice + '</ol></nav>' : '') +
          '<div class="articolo-cta">' +
          '<a class="btn btn-primary" href="#richiesta">Richiedi informazioni</a><a class="btn btn-ghost" href="tel:800480110">800 480110</a></div>';
        sezione.appendChild(corpoArt); sezione.appendChild(lato);
        var rf = [].slice.call(document.querySelectorAll('.wrap > .row')).filter(function (x) { return x.querySelector('form, .form'); }).pop();
        if (rf && !document.getElementById('richiesta')) rf.id = 'richiesta';
      }
    }
    document.body.classList.add('pagina-interna');
    righe[0].classList.add('row-testata');
    /* titoli lunghi (oltre ~40 caratteri): su tutta la larghezza, in tre righe equilibrate */
    var h1t = righe[0].querySelector('h1'); if (h1t && h1t.textContent.trim().length > 40) h1t.classList.add('titolo-lungo');
    document.body.insertAdjacentHTML('afterbegin',
      '<div class="mood" aria-hidden="true"><span class="chiaro"></span><span class="macchine"></span><span class="blu"></span><span class="azzurro"></span><span class="rosso"></span></div>');
    /* la testata è rossa per default; i template del mondo macchine e prodotti
       dichiarano data-testata="blu" e partono dall'azzurro profondo della VI */
    var testata = document.body.dataset.testata === 'blu' ? 'blu' : 'macchine';
    /* tutte le testate ora sono rosse: l'attributo « blu » non deve più attivare le vecchie regole azzurre */
    document.body.removeAttribute('data-testata'); testata = 'macchine';
    function umore(u) {
      if (document.body.classList.contains('mood-' + u)) return;
      document.body.classList.remove('mood-chiaro', 'mood-macchine', 'mood-blu', 'mood-azzurro', 'mood-rosso');
      document.body.classList.add('mood-' + u);
      /* il fondo è cambiato: l'header ricalcola subito il colore delle voci di servizio */
      window.dispatchEvent(new Event('scroll'));
    }
    /* MOSAICO (stesso linguaggio della home): ogni sezione dopo la testata è una
       tessera. La materia dipende dal contenuto:
         moduli ............................ vetro (come la nav)
         griglie di card, sedi, formule .... solo contorno (le card bianche stanno sul rosso)
         percorsi a tappe, schede a tab .... bianca a piena larghezza
         tutto il resto (testi, FAQ, tabelle) bianca */
    /* immagini segnaposto e loghi clienti: usata anche dalla scheda macchina */
    function immaginiSegnaposto() {
    /* galleria della sede: fotografie Socaf (sede, showroom, officina) come segnaposto */
    document.querySelectorAll('.ph').forEach(function (p) {
      var n = (p.textContent.match(/Foto sede\s*(\d)/i) || [])[1]; if (!n) return;
      p.className = 'foto-sede'; p.innerHTML = '<img src="' + BASE + 'assets/images/categorie/sede-' + n + '.jpg" alt="Sede Socaf" loading="lazy">';
    });
    /* card di famiglia o tipologia ancora a segnaposto: se esiste la fotografia
       reale (assets/images/categorie) la mettiamo, riconoscendola dal nome */
    var FOTO = [
      [/uomo a terra.*spazz|spazzatric.*uomo a terra|motoscop.*terra/i, 'sub-spazzatrici-uomo-terra'],
      [/uomo a bordo.*spazz|spazzatric.*uomo a bordo|motoscop.*bordo/i, 'sub-spazzatrici-uomo-bordo'],
      [/lavapavimenti.*piccol|piccole/i, 'sub-lavapavimenti-piccole'],
      [/lava.*uomo a terra|lavasciuga.*terra/i, 'sub-lavapavimenti-uomo-terra'],
      [/lava.*uomo a bordo/i, 'sub-lavapavimenti-uomo-bordo'],
      [/combinat/i, 'sub-lavapavimenti-combinate'], [/i-mop/i, 'sub-i-mop'],
      [/acqua fredda/i, 'sub-idropulitrici-ad-acqua-fredda'],
      [/lavapavimenti|lavasciuga/i, 'fam-lavapavimenti'], [/spazzatric/i, 'fam-spazzatrici'],
      [/idropulitric/i, 'fam-idropulitrici'], [/aspirator/i, 'fam-aspiratori'],
      [/robot/i, 'fam-robot'], [/altri macchinari/i, 'fam-altri-macchinari'],
      [/lavastoviglie|lavabicchier|lavapiatt|lavaoggett|a traino/i, 'fam-lavastoviglie'], [/ghiaccio/i, 'fam-macchine-del-ghiaccio'],
      [/trattamento acqua|addolcitor|osmosi|walo|brita/i, 'fam-trattamento-acqua'], [/lavatric|lavacentrifug/i, 'fam-lavatrici'], [/essiccato|small pro/i, 'fam-essiccatoi'],
      [/lavamoquette|lavatappezz|monospazzol|vapore|lavapezzi|generator/i, 'fam-altri-macchinari']
    ];
    /* modelli con foto reale (assets/images/macchine, ricavate da assets/STATICHE) */
    var MODELLI = ['mini', 'viva', 'la-360-8-b', 'la-410-15-b', 'la-510-40-bt', 'la-560-67-b', 'la-660-110-b', 'la-700-110-r',
      'la-1300-280-r', 'sp-1300', 'tk-306', 'tk-706', 'af-k-120-11', 'af-k-200-15'];
    var FAMIGLIE_FOTO = ['lavapavimenti', 'spazzatrici', 'idropulitrici', 'aspiratori', 'robot', 'lavastoviglie', 'macchine-del-ghiaccio', 'lavatrici', 'altri-macchinari'];
    var VARIANTI = { 'categorie/fam-aspiratori': ['categorie/fam-aspiratori', 'categorie/asp-1', 'categorie/asp-2', 'categorie/asp-3'],
      'categorie/fam-lavapavimenti': ['categorie/fam-lavapavimenti', 'categorie/sub-lavapavimenti-uomo-bordo', 'categorie/sub-lavapavimenti-uomo-terra', 'categorie/sub-lavapavimenti-combinate'],
      'categorie/fam-spazzatrici': ['categorie/fam-spazzatrici', 'categorie/sub-spazzatrici-uomo-bordo', 'categorie/sub-spazzatrici-uomo-terra'],
      'categorie/fam-idropulitrici': ['categorie/fam-idropulitrici', 'categorie/sub-idropulitrici-ad-acqua-fredda'],
      'categorie/art': ['categorie/formula-noleggio', 'categorie/sett-industria', 'categorie/fam-spazzatrici', 'categorie/sett-officine-metalmeccanica', 'categorie/formula-usato', 'categorie/sett-logistica'],
      'categorie/prod-1': ['categorie/prod-1', 'categorie/prod-2', 'categorie/prod-3', 'categorie/prod-4'] };
    document.querySelectorAll('.card .card-media.ph').forEach(function (m) {
      var card = m.closest('.card'), nome = (card.querySelector('.card-name') || {}).textContent || '';
      var chiave = nome.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      var file = MODELLI.indexOf(chiave) > -1 ? 'macchine/' + chiave : null;
      /* modello senza foto propria: segnaposto con la foto della sua famiglia */
      /* settori (segnaposto: ambienti Socaf che richiamano il settore) */
      var SETTORI = [[/industria/i, 'industria'], [/imprese di pulizia/i, 'imprese-di-pulizia'], [/ho\.?re\.?ca/i, 'horeca'],
        [/retail/i, 'retail'], [/logistica/i, 'logistica'], [/officin|metalmeccan/i, 'officine-metalmeccanica'], [/edilizia|cantier/i, 'edilizia-cantieri']];
      if (!file && /settore/i.test(m.textContent)) for (var s = 0; s < SETTORI.length; s++) if (SETTORI[s][0].test(nome)) { file = 'categorie/sett-' + SETTORI[s][1]; break; }
      /* categorie di prodotti per la pulizia: foto degli scaffali, a rotazione */
      if (!file && /categoria|prodott/i.test(m.textContent)) file = 'categorie/prod-1';
      /* approfondimenti: immagine in evidenza segnaposto, ambienti e macchine Socaf a rotazione */
      if (!file && /in evidenza|senza immagine/i.test(m.textContent)) file = 'categorie/art';
      /* nome riconosciuto (famiglia o tipologia) */
      if (!file) for (var i = 0; i < FOTO.length; i++) if (FOTO[i][0].test(nome)) { file = 'categorie/' + FOTO[i][1]; break; }
      /* altrimenti segnaposto con la foto della famiglia della card (o della pagina) */
      if (!file) {
        var link = card.querySelector('[data-url]'), url = (link && link.getAttribute('data-url')) || document.body.dataset.slug || '';
        var fam = url.split('/')[1] === 'noleggio' || url.split('/')[1] === 'usato' ? url.split('/')[2] : url.split('/')[1];
        fam = (fam || '').replace(/-(usate|usati)$/, '').replace(/^noleggio-/, '');
        if (FAMIGLIE_FOTO.indexOf(fam) > -1) file = 'categorie/fam-' + fam;
      }
      if (!file) return;
      /* più card della stessa famiglia: foto diverse, a rotazione */
      var v = VARIANTI[file];
      if (v) { VARIANTI._n = (VARIANTI._n || 0) + 1; file = v[VARIANTI._n % v.length]; }
      m.className = 'card-media foto';
      m.innerHTML = '<img src="' + BASE + 'assets/images/' + file + '.jpg" alt="' + (m.hasAttribute('data-alt') ? m.dataset.alt : nome).replace(/"/g, '') + '" loading="lazy">';
    });

    /* come in home: contenuti da leggere (testi, FAQ, tabelle, tappe, tab, sedi)
       su sezioni bianche a piena larghezza; griglie di card alternano vetro e
       contorno; i moduli stanno sul vetro */
    /* CLIENTI: loghi ufficiali (assets/) e collegamento al sito del cliente.
       Tutta la card porta al sito, in una scheda nuova. */
    var CLIENTI = [
      [/amica chips/i, 'amicachips.webp', 'https://www.amicachips.it/'],
      [/progect|project/i, 'projectsrl.png', null],   /* ritagliato e senza fondo grigio dall'avif originale */
      [/lupo/i, 'luposrl.png', 'http://www.luporistoranti.it/'],
      [/gigante/i, 'ilgigante.svg', 'https://ilgigante.net/'],
      [/cisalfa/i, 'cisalfa.svg', 'https://www.cisalfasport.it/'],
      [/xpo/i, 'xpo.svg', 'https://www.xpo.com/']
    ];
    document.querySelectorAll('.card').forEach(function (c) {
      var m = c.querySelector('.card-media.ph'), nome = ((c.querySelector('.card-name') || {}).textContent || '').trim();
      if (!m || !/logo/i.test(m.textContent)) return;
      /* card senza nome del cliente (nome tolto, resta il logo): il cliente si riconosce dall'indirizzo della scheda */
      var chiave = nome || ((c.querySelector('.card-link[data-url]') || { getAttribute: function () { return ''; } }).getAttribute('data-url') || '').replace(/-/g, ' ');
      for (var i = 0; i < CLIENTI.length; i++) if (CLIENTI[i][0].test(chiave)) {
        m.className = 'card-media marchio-logo cliente-logo';
        m.innerHTML = '<img src="' + BASE + 'assets/' + CLIENTI[i][1] + '" alt="' + (m.hasAttribute('data-alt') ? m.dataset.alt : nome).replace(/"/g, '') + '">';
        var l = c.querySelector('.card-link');
        if (l && CLIENTI[i][2]) {
          l.setAttribute('href', CLIENTI[i][2]); l.setAttribute('target', '_blank'); l.setAttribute('rel', 'noopener');
          l.removeAttribute('data-url'); l.textContent = ' ' + nome;
          var meta = c.querySelector('.card-meta'); if (meta && /sito/i.test(meta.textContent)) meta.textContent = '';
        }
        break;
      }
    });

    }
    immaginiSegnaposto();

    /* sezioni a schede senza un titolo proprio (pagine di servizi e azienda): il
       titolo della sezione è il nome della pagina, così nessuna sezione resta senza testata */
    var nomePagina = ((righe[0].querySelector('h1') || {}).textContent || '').trim();
    righe.slice(1).forEach(function (r) {
      var b = r.querySelector(':scope > .block'), tabs = b && b.querySelector('.t-tabs');
      if (!tabs || !nomePagina) return;
      var haTitolo = [].some.call(b.querySelectorAll('h2'), function (h) { return !h.closest('.t-tabs'); });
      if (!haTitolo) tabs.insertAdjacentHTML('beforebegin', '<h2 class="titolo-sezione">' + nomePagina + '</h2>');
    });
    /* sezioni nascoste (es. « nessun risultato » della ricerca) fuori dallo schema */
    var nascoste = righe.filter(function (r) { return r.closest('[hidden]'); });
    nascoste.forEach(function (r) { r.classList.add('t-bianca', 't-piena'); });
    righe = righe.filter(function (r) { return nascoste.indexOf(r) < 0; });
    /* l'ultima sezione tocca il footer: niente striscia di rosso fra le due */
    righe[righe.length - 1].classList.add('row-ultima');

    /* STRISCE A ICONE (come « Per il tuo settore » in home): gli elenchi di settori
       e di famiglie diventano una fila di icone con il nome sotto */
    /* griglie di card che portano solo a famiglie o settori (es. « Su quali macchine si usano »):
       diventano elenchi da trattare come striscia a icone */
    righe.slice(1).forEach(function (r) {
      var g = r.querySelector('.grid'); if (!g || r.querySelector('.chips')) return;
      var cards = [].slice.call(g.querySelectorAll(':scope > .card'));
      var RE = /^\/(lavapavimenti|spazzatrici|idropulitrici|aspiratori|robot|lavastoviglie|macchine-del-ghiaccio|lavatrici|altri-macchinari)\/$/;
      if (cards.length < 2 || !cards.every(function (c) { var l = c.querySelector('.card-link'); return l && RE.test(l.getAttribute('data-url') || ''); })) return;
      var html = cards.map(function (c) { var l = c.querySelector('.card-link'), n = (c.querySelector('.card-name') || {}).textContent || '';
        return '<a class="chip" href="' + l.getAttribute('href') + '" data-url="' + l.getAttribute('data-url') + '">' + n.trim() + '</a>'; }).join('');
      g.outerHTML = '<div class="chips">' + html + '</div>';
      r.dataset.striscia = '1';
    });
    righe.slice(1).forEach(function (r) {
      var h = r.querySelector('h2'), chips = r.querySelector('.chips');
      if (!h || !chips || !(r.dataset.striscia || r.querySelector('[data-sub-siblings], [data-altri]') || /Cos.altro puoi noleggiare|Le altre |Dove si usano|Le altre macchine|Gli altri settori|Su quali macchine|Altri settori|Le altre famiglie/i.test(h.textContent))) return;
      r.classList.add('row-striscia');
      chips.classList.add('tiles', 'tiles-icone');
      chips.querySelectorAll('a, span.chip').forEach(function (c) {
        var url = c.getAttribute('data-url') || c.getAttribute('href') || '', chiave = null;
        (function () {
          var seg = url.replace(/[?#].*$/, '').split('/').filter(Boolean);
          if (seg.length === 2 && ICONA_FAM_MAC[seg[0]]) chiave = 'mac:' + (ICONA_SUB_MAC[seg[1]] || ICONA_FAM_MAC[seg[0]]);
          else if (!url && CAT) {   /* voce corrente: nome → sottocategoria di una famiglia nuova */
            var nm = c.textContent.trim().toLowerCase();
            Object.keys(CAT.SOTTO).forEach(function (sk) {
              var p = sk.split('/');
              if (!chiave && ICONA_FAM_MAC[p[0]] && CAT.SOTTO[sk].nome.toLowerCase() === nm) chiave = 'mac:' + (ICONA_SUB_MAC[p[1]] || ICONA_FAM_MAC[p[0]]);
            });
          }
        })();
        /* tipologie (sottocategorie): icona propria, riconosciuta dall'indirizzo */
        var SUB = {
          'piccole': '<rect x="7" y="13" width="10" height="6" rx="2"/><path d="M12 13V4M10 4h4"/><circle cx="9" cy="20.5" r=".8"/><circle cx="15" cy="20.5" r=".8"/>',
          'uomo-terra': '<path d="M6 4l3 8"/><rect x="8" y="12" width="11" height="6" rx="2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
          'uomo-bordo': '<path d="M8 11V7h4l1 4"/><rect x="4" y="11" width="16" height="6" rx="2"/><circle cx="7.5" cy="19.5" r="1.5"/><circle cx="16.5" cy="19.5" r="1.5"/>',
          'combinate': '<rect x="4" y="9" width="16" height="7" rx="2"/><path d="M6 19h12M8 19l-1 2M12 19v2M16 19l1 2"/><path d="M12 2.5s-2 2.4-2 3.8a2 2 0 0 0 4 0c0-1.4-2-3.8-2-3.8z"/>',
          'i-mop': '<path d="M12 3v12M10 3h4"/><path d="M6 15h12l1 3H5z"/><path d="M7 21h10"/>',
          'stradali': '<path d="M8 3L4 21M16 3l4 18M12 5v2M12 11v2M12 17v2"/>',
          'acqua-fredda': '<path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z"/>',
          'acqua-calda': '<path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/>',
          'alte-prestazioni': '<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l4-5"/><circle cx="12" cy="16" r="1"/>',
          'impianti-fissi': '<rect x="4" y="3" width="10" height="18" rx="2"/><path d="M14 10h4v4M18 14l2 2M8 7h2M8 11h2"/>',
          'autonome': '<path d="M6 21V7l4-4h6a2 2 0 0 1 2 2v16z"/><path d="M10 3v4H6M9 12h6M9 16h6"/>',
          'robot-': ICONE['robot']
        };
        Object.keys(SUB).forEach(function (k) { if (!chiave && url.indexOf(k) > -1) { chiave = 'sub:' + k; ICONE[chiave] = SUB[k]; } });
        /* voce corrente senza link: riconosciuta dal nome (« Piccole », « Uomo a terra »…) */
        if (!chiave) {
          var tx = c.textContent.toLowerCase().replace(/\s+a\s+/g, '-').replace(/\s+/g, '-');
          Object.keys(SUB).forEach(function (k) { if (!chiave && tx.indexOf(k.replace(/-$/, '')) > -1) { chiave = 'sub:' + k; ICONE[chiave] = SUB[k]; } });
        }
        var mcat = url.match(/\/prodotti-per-la-pulizia\/([^/]+)\//); if (!chiave && mcat && CAT_IMG[mcat[1]]) chiave = 'cat:' + mcat[1];
        Object.keys(ICONE).forEach(function (k) { if (!chiave && (url.indexOf('/' + k + '/') > -1 || url.indexOf('=' + k) > -1)) chiave = k; });
        Object.keys(ICONE_SETT).forEach(function (k) { if (!chiave && (url.indexOf('/' + k + '/') > -1 || url.indexOf('=' + k) > -1)) chiave = k; });
        if (!chiave) {
          /* La voce corrente non è un link, quindi la chiave si ricava dal nome. Il nome
             però non sempre combacia con la chiave: « Ho.Re.Ca. » dà ho-re-ca invece di
             horeca, « Detergenti multiuso e sgrassanti » dà …-e-sgrassanti invece di
             …-sgrassanti. Si provano in ordine la forma piena, quella senza congiunzioni
             e quella compatta: vince la prima che esiste davvero, così i nomi che la
             congiunzione ce l'hanno per davvero (« Carta e dispenser ») restano intatti. */
          var sg = slugify(c.textContent);
          var forme = [sg, sg.replace(/-(e|ed|di|del|della|per|con|da|in|il|la|le|i|gli)(?=-)/g, ''), sg.replace(/-/g, '')];
          forme.forEach(function (f) {
            if (chiave || !f) return;
            if (CAT_IMG[f]) chiave = 'cat:' + f;
            else if (ICONE_SETT[f]) chiave = f;
          });
          /* voce corrente con il nome cambiato (« Sanità »): la chiave è il settore della pagina */
          if (!chiave && ICONE_SETT[param('s')] && (c.getAttribute('aria-current') || c.classList.contains('is-active'))) chiave = param('s');
          /* ultimo tentativo: il nome esteso comincia con la chiave
             (« Detergenti disinfettanti e igienizzanti » → detergenti-disinfettanti).
             Si prende la chiave più lunga che combacia, così non si scambia una
             categoria con un'altra che ne condivide l'inizio. */
          if (!chiave) {
            var best = '';
            Object.keys(CAT_IMG).forEach(function (k) { if (sg.indexOf(k) === 0 && k.length > best.length) best = k; });
            if (best) chiave = 'cat:' + best;
            else {
              Object.keys(ICONE_SETT).forEach(function (k) { if (sg.indexOf(k) === 0 && k.length > best.length) best = k; });
              if (best) chiave = best;
            }
          }
        }
        /* usato e noleggio: lo slug porta il suffisso della formula
           (/usato/altri-macchinari-usati/), quindi va tolto per arrivare alla
           famiglia e alla sua icona illustrata */
        if (!chiave) {
          var sl = (url.replace(/[?#].*$/, '').split('/').filter(Boolean).pop() || (url.match(/=([^&]+)/) || [])[1] || '');
          var fam = sl.replace(/-(usate|usati|usato|usata|nuove|nuovi|a-noleggio|noleggio)$/, '');
          if (FAM_IMG[fam]) chiave = fam;
          else if (!sl) {   /* voce corrente senza link: si prova con il nome */
            var fn = slugify(c.textContent).replace(/-op-\d+$/, '').replace(/-(usate|usati|usato|usata|a-noleggio|noleggio)$/, '');
            if (FAM_IMG[fn]) chiave = fn;
          }
        }
        if (!chiave) { var t = c.textContent.toLowerCase(); Object.keys(ICONE).forEach(function (k) { if (!chiave && t.indexOf(k.split('-')[0].slice(0, 6)) > -1) chiave = k; }); }
        var nome = c.textContent.trim();
        c.className = 'tile' + (c.getAttribute('aria-current') || c.classList.contains('is-active') ? ' is-corrente' : '');
        c.innerHTML = icoTile(chiave, false) + '<span>' + nome + '</span>';
      });
    });

    /* schema fisso, come in home: bianca a piena larghezza → vetro → contorno → bianca …
       (il modulo sta sempre sul vetro: se cade altrove, scambia con la precedente) */
    var slugP = document.body.dataset.slug || '';
    var testataB = righe[0].querySelector(':scope > .block');
    /* sfera di vetro nella testata: tolta su richiesta di Sara (05/11/2026).
       Le regole .orb restano nel CSS ma non hanno più bersaglio. */
    /* Pronto intervento: le icone delle macchine entrano nella testata, sotto titolo e testo */
    if (slugP === '/servizi/pronto-intervento/') {
      var sI = righe.filter(function (r) { return r.classList.contains('row-striscia'); })[0];
      if (sI && testataB) {
        var tl = sI.querySelector('.tiles-icone'); tl.classList.add('testata-icone');
        var hI = sI.querySelector('h2');
        var gr = document.createElement('div'); gr.className = 'testata-macchine';
        gr.innerHTML = '<p class="testata-macchine-label">' + (hI ? hI.textContent.trim() : '') + '</p>';
        gr.appendChild(tl); testataB.appendChild(gr); sI.remove(); righe = righe.filter(function (r) { return r !== sI; });
      }
    }
    /* testata con video (come l'hero della home) */
    if (/^\/azienda\/(chi-siamo|lavora-con-noi)\/$/.test(slugP)) {
      righe[0].classList.add('testata-video');
      righe[0].insertAdjacentHTML('afterbegin', '<div class="hero-bg hero-vimeo testata-vimeo" aria-hidden="true">' +
        '<iframe src="https://player.vimeo.com/video/1231598499?background=1&autoplay=1&loop=1&muted=1&autopause=0&dnt=1" title="" tabindex="-1" allow="autoplay; fullscreen; picture-in-picture" frameborder="0"></iframe></div>');
      /* il video sale fin sotto l'header: la testata si allunga verso l'alto di quanto dista dalla cima della pagina */
      var tv = righe[0], suTv = function () { tv.style.setProperty('--su', Math.max(0, tv.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(tv).marginTop) || 0)) + 'px'); };
      suTv(); window.addEventListener('load', suTv); window.addEventListener('resize', suTv);
    }
    /* sezione a schede subito sotto la testata: testata a una sola colonna (titolo + testo)
       e testo d'apertura più breve (si ferma alla fine della frase entro ~220 caratteri) */
    if (righe[1] && righe[1].querySelector('.t-tabs') && testataB) {
      righe[0].classList.add('testata-breve');
      var ld = testataB.querySelector(':scope > .lede');
      if (ld && ld.textContent.length > 240 && slugP.indexOf('/azienda/') === 0) {   /* i testi d'apertura dei documenti copy UX non si accorciano */
        var tx = ld.textContent.trim(), frasi = tx.match(/[^.!?]+[.!?]+/g) || [tx], out = '';
        for (var fi = 0; fi < frasi.length; fi++) { if (out && (out + frasi[fi]).length > 220) break; out += frasi[fi]; }
        ld.textContent = out.trim();
      }
    }
    var SCHEMA = [['t-bianca', 't-piena'], ['t-vetro'], ['t-outline']];
    /* le strisce a icone sono sempre a contorno: contano come il passo « contorno »
       dello schema, e dopo di loro si riparte dal bianco */
    /* tipi fissi: strisce a icone = contorno, moduli = vetro. Le altre seguono lo
       schema saltando il tipo della sezione prima e di quella fissa subito dopo:
       due sezioni dello stesso tipo non stanno mai una dietro l'altra */
    /* mai due strisce a icone una dietro l'altra: la seconda scende sotto la sezione
       successiva (se non è il modulo), così fra le due c'è sempre un contenuto */
    for (var si = 2; si < righe.length - 1; si++) {
      var a1 = righe[si - 1], a2 = righe[si], a3 = righe[si + 1];
      if (a1.classList.contains('row-striscia') && a2.classList.contains('row-striscia') &&
          !a3.classList.contains('row-striscia') && !a3.querySelector('form, .form')) {
        a3.insertAdjacentElement('afterend', a2);
        righe[si] = a3; righe[si + 1] = a2; si++;
      } else if (a1.classList.contains('row-striscia') && a2.classList.contains('row-striscia') && si >= 3 &&
          !righe[si - 2].classList.contains('row-striscia')) {
        /* dopo c'è il modulo: la prima striscia sale sopra la sezione precedente */
        righe[si - 2].insertAdjacentElement('beforebegin', a1);
        var tmp = righe[si - 2]; righe[si - 2] = a1; righe[si - 1] = tmp;
      }
    }
    var corpo = righe.slice(1), passo = 0, prima = -1;
    var fisso = function (r) { return !r ? -1 : r.classList.contains('row-striscia') ? 2 : r.querySelector('form, .form') ? 1 : -1; };
    corpo.forEach(function (r, i) {
      var t = fisso(r);
      if (t === 2 && prima === 2) t = fisso(corpo[i + 1]) === 1 ? 0 : 1;   /* due strisce di fila: la seconda va sul vetro (o sul bianco, se dopo c'è il modulo) */
      if (t < 0) {
        var dopo = fisso(corpo[i + 1]);
        for (var k = 0; k < 3; k++) { var c = (passo + k) % 3; if (c !== prima && c !== dopo) { t = c; break; } }
        passo = t + 1;
      } else passo = t + 1;
      SCHEMA[t].forEach(function (c) { r.classList.add(c); });
      prima = t;
    });
    /* sulle sezioni bianche il titoletto che ripete il titolo della testata è superfluo */
    var h1T = ((righe[0].querySelector('h1') || {}).textContent || '').trim().toLowerCase();
    righe.slice(1).forEach(function (r) {
      if (!r.classList.contains('t-bianca') || !h1T) return;
      r.querySelectorAll(':scope > .block > h2, :scope > .block > .testo-pagina > h2').forEach(function (h) { if (h.textContent.trim().toLowerCase() === h1T) h.remove(); });
    });
    righe[0].classList.add('t-piena');
    /* le tessere a piena larghezza escono dalla griglia fino ai bordi; --sx/--dx
       allineano il loro contenuto a quello delle altre tessere */
    function misuraVw() {
      var vw = document.documentElement.clientWidth;
      document.body.style.setProperty('--vw', vw + 'px');
      document.querySelectorAll('.wrap > .row.t-piena').forEach(function (r) {
        var w = r.parentElement, cs = getComputedStyle(w), q = w.getBoundingClientRect();
        var sx = q.left + parseFloat(cs.paddingLeft), dx = q.right - parseFloat(cs.paddingRight);
        r.style.setProperty('margin-left', (-sx) + 'px', 'important');
        r.style.setProperty('margin-right', (-(vw - dx)) + 'px', 'important');
        document.body.style.setProperty('--sx', sx + 'px');
        document.body.style.setProperty('--dx', (vw - dx) + 'px');
      });
    }
    misuraVw(); window.addEventListener('resize', misuraVw);

    var atteso = false;
    function guarda() {
      atteso = false;
      var fine = righe[0].getBoundingClientRect().bottom;
      umore(fine > window.innerHeight * 0.45 ? testata : 'azzurro');
    }
    window.addEventListener('scroll', function () { if (!atteso) { atteso = true; requestAnimationFrame(guarda); } }, { passive: true });
    window.addEventListener('resize', guarda);
    guarda();
    window.dispatchEvent(new Event('scroll'));   /* aggiorna subito i colori della riga di servizio */
  }

  /* INGRESSI · le sezioni entrano quando arrivano nello schermo: salgono di poco
     e si accendono, con un ritardo sfalsato tra titolo, testo e card. La
     testata ha il suo ingresso al caricamento. Movimento ridotto: tutto fermo. */
  /* EFFETTO ACQUA sui titoli (05/11/2026, richiesta Sara): quando un titolo entra nello schermo
     si increspa come una superficie d'acqua e si ferma nitido in poco più di un secondo.
     Filtro SVG (turbolenza + spostamento) per titolo, tolto a fine animazione. Con « riduci movimento » niente. */
  /* icone dell'agenzia: sono disegnate su fondo bianco pieno. Due filtri SVG tolgono il bianco
     (trasparenza in base alla luminosità): « icona-bianca » le rende bianche sul rosso, « icona-trasparente » tiene i colori */
  /* Sezioni con titolo, elenco di card e una CTA in fondo (es. « Prodotti consigliati »):
     la CTA va a destra del titolo, sulla stessa riga (richiesta Sara 05/11/2026). Su mobile torna sotto il testo. */
  /* icone delle strisce dentro un cerchio di vetro vero (un elemento, non uno pseudo-elemento):
     l'icona sta sempre al centro del cerchio, qualunque sia il file */
  /* il modulo « Richiedi informazioni » in fondo alle pagine interne è una sezione bianca a sé (come in home),
     così non si confonde con la striscia rossa che lo precede */
  /* Famiglie con « Prodotti consigliati » (es. Lavastoviglie): dopo il contenitore dei consigliati
     le sezioni finali sono SEZIONI a tutta larghezza alternate (Sara 05/11/2026):
     Dove si usano = bianca · Approfondimenti = rossa · Le altre macchine = bianca · Richiedi informazioni = rossa (moduloBianco) */
  function sezioniFinaliAlterne() {
    var cons = document.querySelector('.wrap > .row.row-consigliati');
    if (!cons || !document.querySelector('[data-tpl="famiglia"]')) return;
    var righe = [], r = cons.nextElementSibling;
    while (r) { if (r.classList.contains('row') && !r.classList.contains('wf-doc') && !r.classList.contains('row-ultima') && r.offsetHeight) righe.push(r); r = r.nextElementSibling; }
    righe.forEach(function (x, i) {
      x.classList.remove('t-outline', 't-vetro', 't-bianca', 'vi-band', 'vi-band--frost', 'vi-band--contour', 'vi-band--ribbed');
      x.classList.add('t-piena', 'row-sezione');
      if (i % 2 === 0) x.classList.add('t-bianca'); else x.classList.add('row-sezione-rossa');
    });
  }

  /* REGOLA (Sara 05/11/2026): nelle sezioni bianche le icone sono le versioni AZZURRE della cartella icone */
  function iconeAzzurre() {
    document.querySelectorAll('.wrap > .row.t-bianca .tile img.tile-ico, .striscia-scheda .tile img.tile-ico').forEach(function (i) {
      var src = i.getAttribute('src') || '';
      if (/\/azzurre\//.test(src)) return;
      if (/\/icone-(macchine|categorie)\/rosse\//.test(src)) src = src.replace('/rosse/', '/azzurre/');
      else if (/\/settori\/[^/]+V01\.(webp|svg)/.test(src)) src = src.replace(/\/settori\/([^/]+)V01\.(webp|svg)/, '/settori/azzurre/$1V01azz.$2');
      i.setAttribute('src', src);
    });
  }

  /* tutti i moduli di richiesta: azioni = « Invia » + WhatsApp, niente Numero Verde (è nella barra) — Sara 05/11/2026 */
  function azioniModuli() {
    document.querySelectorAll('.form').forEach(function (fm) {
      var inv = fm.querySelector('button[type="submit"]'), az = inv && inv.parentElement; if (!az || /candidatura/i.test(inv.textContent)) return;
      az.querySelectorAll('a.btn[href^="tel:"]').forEach(function (x) { x.remove(); });
      if (!az.querySelector('.btn-whatsapp')) az.insertAdjacentHTML('beforeend', "<a class=\"btn btn-whatsapp\" href=\"https://wa.me/\" target=\"_blank\" rel=\"noopener\" aria-label=\"Scrivici su WhatsApp, numero da fornire (si apre in una nuova scheda)\"> <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z\"/></svg> WhatsApp</a>");
    });
  }

  function moduloBianco() {
    if (document.body.dataset.pagina === 'home') return;
    document.querySelectorAll('.wrap > .row.row-ultima.t-vetro').forEach(function (r) {
      if (!r.querySelector('.form, form')) return;
      r.classList.remove('t-vetro'); r.classList.add('t-bianca', 't-piena', 'row-modulo', 'row-vetro', 'row-form');
      /* alternanza delle SEZIONI (Sara 05/11/2026): se la sezione prima è bianca a tutta larghezza,
         il modulo diventa una sezione rossa a tutta larghezza; i contenitori non si toccano */
      var prima = r.previousElementSibling;
      while (prima && (!prima.classList.contains('row') || prima.offsetHeight === 0)) prima = prima.previousElementSibling;
      if (prima && prima.classList.contains('t-bianca') && prima.classList.contains('t-piena')) {
        r.classList.remove('t-bianca', 'row-vetro', 'vi-band', 'vi-band--ribbed', 'vi-band--frost', 'vi-band--contour'); r.classList.add('row-modulo-rosso'); prima.style.setProperty('margin-bottom', '0', 'important');
      }
      /* stesso modulo della home: sottotitolo e azioni (invio, WhatsApp; il Numero Verde è nella barra) */
      var sub = r.querySelector('.form-sub'); if (sub) sub.textContent = 'Verrai contattato da un nostro consulente entro 48 ore.';
      var inv = r.querySelector('.form button[type="submit"]'), az = inv && inv.parentElement;
      /* modulo di candidatura (Lavora con noi): niente WhatsApp, solo l'invio (richiesta Sara 06/11/2026) */
      var candidatura = inv && /candidatura/i.test(inv.textContent);
      if (candidatura && az) az.querySelectorAll('.btn-whatsapp').forEach(function (x) { x.remove(); });
      if (az && !candidatura && !az.querySelector('.btn-whatsapp')) {
        az.querySelectorAll('a.btn').forEach(function (x) { x.remove(); });
        az.insertAdjacentHTML('beforeend', "<a class=\"btn btn-whatsapp\" href=\"https://wa.me/\" target=\"_blank\" rel=\"noopener\" aria-label=\"Scrivici su WhatsApp, numero da fornire (si apre in una nuova scheda)\"> <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z\"/></svg> WhatsApp</a>");
      }
    });
  }

  function avvolgiIcone() {
    document.querySelectorAll(':is(.tiles-icone,.tiles) > .tile > .tile-ico').forEach(function (i) {
      if (i.parentElement.querySelector(':scope > .ico-vetro')) return;
      var v = document.createElement('span'); v.className = 'ico-vetro'; v.setAttribute('aria-hidden', 'true');
      i.parentNode.insertBefore(v, i); v.appendChild(i);
    });
  }

  function ctaAccantoTitolo() {
    document.querySelectorAll('.wrap > .row > .block').forEach(function (b) {
      if (b.querySelector(':scope > .testa-cta')) return;
      var h = b.querySelector(':scope > h2'), ult = b.lastElementChild;
      if (!h || !ult || ult.tagName !== 'P') return;
      var bt = ult.querySelectorAll('.btn'); if (!bt.length || ult.textContent.trim() !== [].map.call(bt, function (x) { return x.textContent.trim(); }).join('').trim()) return;
      if (!b.querySelector(':scope > .grid, :scope > [class*="grid"], :scope > .board, :scope > [data-consigliati]')) return;
      var testa = document.createElement('div'); testa.className = 'testa-cta';
      var sx = document.createElement('div'); sx.className = 'testa-cta-testo';
      var kick = h.previousElementSibling && h.previousElementSibling.classList.contains('kicker') ? h.previousElementSibling : null;
      var lede = h.nextElementSibling && h.nextElementSibling.classList.contains('lede') ? h.nextElementSibling : null;
      b.insertBefore(testa, kick || h);
      [kick, h, lede].forEach(function (x) { if (x) sx.appendChild(x); });
      testa.appendChild(sx); ult.classList.add('testa-cta-azioni'); testa.appendChild(ult);
    });
  }

  function filtriIcone() {
    if (document.getElementById('icona-bianca')) return;
    var d = document.createElement('div');
    d.innerHTML = '<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>' +
      '<filter id="icona-bianca" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.34 -1.14 -0.12 0 1.6" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in"/></filter>' +
      '<filter id="icona-trasparente" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -0.43 -1.43 -0.14 0 2" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in"/></filter>' +
      '</defs></svg>';
    document.body.appendChild(d.firstChild);
  }

  function acquaTitoli() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), n = 0;
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
    svg.style.position = 'absolute'; document.body.appendChild(svg);
    function acqua(h) {
      var id = 'acqua-' + (n++), f = document.createElementNS(ns, 'filter');
      f.setAttribute('id', id); f.setAttribute('x', '-6%'); f.setAttribute('y', '-40%'); f.setAttribute('width', '112%'); f.setAttribute('height', '180%');
      f.innerHTML = '<feTurbulence type="fractalNoise" baseFrequency="0.01 0.07" numOctaves="2" seed="' + (n * 7) + '" result="t"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="t" scale="0" xChannelSelector="R" yChannelSelector="G"/>';
      svg.appendChild(f);
      var st = { h: h, tu: f.firstChild, dm: f.lastChild, id: id, forza: 0, meta: 0, t: 0, giro: false };
      function passo(ora) {
        st.forza += (st.meta - st.forza) * 0.06;
        var w = ora / 1000;
        st.dm.setAttribute('scale', (st.forza).toFixed(2));
        st.tu.setAttribute('baseFrequency', (0.010 + 0.003 * Math.sin(w * 1.3)).toFixed(4) + ' ' + (0.07 + 0.02 * Math.sin(w * 0.9)).toFixed(4));
        if (st.forza > 0.15 || st.meta > 0) { h.style.filter = 'url(#' + id + ')'; requestAnimationFrame(passo); }
        else { h.style.filter = ''; st.giro = false; }
      }
      st.avvia = function () { if (!st.giro) { st.giro = true; requestAnimationFrame(passo); } };
      return st;
    }
    var titoli = [].slice.call(document.querySelectorAll('.hero-copy h1, .wrap > .row-testata h1'));
    titoli.forEach(function (h) {
      var st = acqua(h);
      /* ingresso: onda forte che si calma */
      st.entra = function () { st.forza = 34; st.meta = 0; st.avvia(); };
      /* passaggio del mouse: superficie che continua a muoversi piano */
      h.addEventListener('pointerenter', function () { st.meta = 9; st.avvia(); });
      h.addEventListener('pointerleave', function () { st.meta = 0; });
      h._acqua = st;
    });
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (v) {
      v.forEach(function (x) { if (x.isIntersecting) { io.unobserve(x.target); x.target._acqua.entra(); } });
    }, { threshold: 0.35 });
    titoli.forEach(function (h) { io.observe(h); });
  }

  function ingressi() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    var righe = [].slice.call(document.querySelectorAll('.wrap > .row')).filter(function (r) {
      return !r.classList.contains('wf-doc') && !r.querySelector('.hero-full');
    });
    /* la riga della hero e la testata non entrano: sono già in scena */
    document.querySelectorAll('.wrap > .row').forEach(function (r) { if (r.querySelector('.hero-full') || r.classList.contains('wf-doc')) r.classList.add('in-vista'); });
    document.body.classList.add('ha-ingressi');
    var io = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) {
        if (!v.isIntersecting) return;
        v.target.classList.add('in-vista');
        io.unobserve(v.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    righe.forEach(function (r) {
      /* ritardo sfalsato per i figli principali della sezione */
      [].slice.call(r.querySelectorAll('.block > *, .card, .sede, .formula')).slice(0, 14).forEach(function (el, i) {
        el.style.setProperty('--ritardo', (i * 60) + 'ms');
      });
      io.observe(r);
    });
  }

  /* PERCORSO A TAPPE (« Come funziona »): le tappe diventano selezionabili.
     Cliccando un numero la tappa si attiva e il suo testo compare, più grande,
     nel riquadro sotto il percorso. Accessibile: pulsanti con aria-pressed. */
  function percorsoTappe() {
    document.querySelectorAll('.steps').forEach(function (box) {
      var tappe = [].slice.call(box.querySelectorAll('.step'));
      if (!tappe.length || box.dataset.tappe) return;
      box.dataset.tappe = '1';
      box.classList.add('is-interattivo');
      var dett = document.createElement('div');
      dett.className = 'steps-dettaglio'; dett.setAttribute('aria-live', 'polite');
      box.insertAdjacentElement('afterend', dett);
      function scegli(i) {
        tappe.forEach(function (t, k) { t.classList.toggle('is-attiva', k === i); t.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
        var h = tappe[i].querySelector('h4'), p = tappe[i].querySelector('p');
        dett.innerHTML = '<span class="steps-dettaglio-n">' + String(i + 1).padStart(2, '0') + '</span><div><h4>' +
          (h ? h.textContent : '') + '</h4><p>' + (p ? p.textContent : '') + '</p></div>';
        dett.classList.remove('entra'); void dett.offsetWidth; dett.classList.add('entra');
      }
      tappe.forEach(function (t, i) {
        t.setAttribute('role', 'button'); t.tabIndex = 0;
        t.addEventListener('click', function () { scegli(i); });
        t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); scegli(i); } });
      });
      scegli(0);
    });
  }

  function decoraVI() {
    document.body.insertAdjacentHTML('afterbegin', '<div class="vi-bg" aria-hidden="true"><span class="vi-bolla b1"></span><span class="vi-bolla b2"></span></div>');
    var tipi = ['frost', 'contour', 'ribbed'], k = 0;
    /* Pagine famiglia: la fascia va alle sezioni BIANCHE a piena larghezza, in ordine, non a una
       posizione fissa. Con la riga promo nascosta (Lavastoviglie, Lavatrici) la posizione si sfasava
       e la fascia finiva su una striscia a contorno. Nelle famiglie con la promo il risultato è lo stesso. */
    if (document.querySelector('[data-tpl="famiglia"]')) {
      [].slice.call(document.querySelectorAll('.wrap > .row')).forEach(function (r, i) {
        if (i === 0 || r.hidden || r.classList.contains('wf-doc') || !r.classList.contains('t-bianca') || !r.classList.contains('t-piena') ||
            r.classList.contains('row-striscia') || r.querySelector('form, .form')) return;
        ['vi-band', 'vi-band--frost', 'vi-band--contour', 'vi-band--ribbed'].forEach(function (c) { r.classList.remove(c); });
        r.classList.add('vi-band', 'vi-band--' + tipi[k++ % 3]);
      });
      return;
    }
    [].slice.call(document.querySelectorAll('.wrap > .row')).forEach(function (r, i) {
      if (i === 0 || i % 3 !== 1 || r.classList.contains('wf-doc')) return;
      r.classList.add('vi-band', 'vi-band--' + tipi[k++ % 3]);
    });
  }

  /* ======================================================================
     6 · MONTAGGIO
     ====================================================================== */
  function boot() {
    var body = document.body;

    var bar = document.querySelector('[data-devbar]');
    if (bar) {
      bar.className = 'devbar';
      bar.innerHTML = '<div class="dv-title">' + (bar.dataset.code || '') + ' · ' + (bar.dataset.name || '') +
        ' <span>· ' + (bar.dataset.url || '') + '</span></div>' +
        '<div class="dv-actions"><a class="dv-btn" href="' + BASE + 'index.html">Tutti i template</a>' +
        '<button type="button" id="toggle-notes" aria-pressed="false">Mostra note DEV</button></div>';
    }

    FONTE = body.dataset.fonte || null;
    renderPagina();
    if (body.dataset.istanza) renderIstanza(body.dataset.istanza);
    renderSottocategoria();
    renderFamiglia();
    renderScheda();
    renderMappaSedi();
    riempiConsigliati(); riempiBcleanHub();
    riempiVantaggi();
    riempiFusione();
    animaFusione();

    var hd = document.querySelector('[data-header]');
    if (hd) { hd.className = 'site-header'; hd.innerHTML = header(); }

    /* L'header si ferma sotto la barra DEV, così la riga di servizio
       (Pronto intervento · Approfondimenti · Cerca) resta sempre visibile. */
    function misuraBarre() {
      var d = document.querySelector('.devbar'), h = document.querySelector('.site-header');
      document.documentElement.style.setProperty('--devbar-h', (d ? d.offsetHeight : 0) + 'px');
      if (h) document.documentElement.style.setProperty('--header-h', h.offsetHeight + 'px');
    }
    misuraBarre();
    window.addEventListener('resize', misuraBarre);

    /* Scorrendo, la capsula dell'header si stringe: la barra risponde al
       movimento invece di restare uguale a sé stessa. */
    if (hd) {
      var ultimo = null;
      var heroSotto = document.querySelector('.hero-full');
      var guardaHeader = function () {
        /* sulla home l'header sta sopra il video: finché lo copre, testi chiari */
        if (heroSotto) {
          var sopra = heroSotto.getBoundingClientRect().bottom > hd.getBoundingClientRect().bottom;
          hd.classList.toggle('su-hero', sopra);
        }
        /* riga di servizio: guarda cosa passa sotto le due voci e sceglie il
           testo chiaro o scuro, così restano leggibili su ogni fondo */
        var voce = hd.querySelector('.topbar a');
        if (voce) {
          var rv = voce.getBoundingClientRect(), scuro = false;
          var sotto = document.elementsFromPoint(rv.left + rv.width / 2, rv.top + rv.height / 2)
            .filter(function (el) { return !hd.contains(el) && !el.closest('.devbar'); });
          var el0 = sotto[0] || document.body;
          if (el0.closest('.board .card, .card')) scuro = false;          /* sopra le card bianche: nero */
          else if (el0.closest('.hero-full, .row[data-mood="macchine"], .site-footer, .row-testata')) scuro = true;
          else if (document.body.classList.contains('mood-macchine') && !el0.closest('.wrap > .row > .block')) scuro = true;
          /* pagine interne: bianco sul rosso, nero sull'azzurro, sempre */
          if (document.body.classList.contains('pagina-interna')) scuro = !el0.closest('.t-bianca, .card, .formula, .sede, .form input, .form textarea');   /* fondale sempre rosso: voci scure solo sulle superfici chiare */
          /* all'atterraggio, prima che la pagina scelga il fondo: le interne partono sul rosso */
          else if (document.body.dataset.pagina !== 'home' && !document.querySelector('.mood')) scuro = true;
          /* pagine con fondo di colore dichiarato: sopra la nav si sta sempre
             sul colore, a meno di essere finiti sopra una lastra bianca */
          else if (document.body.dataset.testata && !el0.closest('.block, .card, .form')) scuro = true;
          /* home: con il fondale bianco le voci sono scure, tranne sopra le tessere rosse */
          if (document.body.dataset.pagina === 'home' && document.body.classList.contains('fondo-bianco')) scuro = !!el0.closest('.t-rossa, .hero-full');
          hd.classList.toggle('topbar-su-scuro', scuro);
        }
        /* logo: bianco su rosso e video, a colori sul bianco. Guarda cosa passa
           sotto il centro del logo, come per la riga di servizio */
        var marchio = hd.querySelector('.brand img');
        if (marchio) {
          var rl = marchio.getBoundingClientRect();
          var sottoL = document.elementsFromPoint(rl.left + rl.width / 2, rl.top + rl.height / 2)
            .filter(function (el) { return !hd.contains(el) && !el.closest('.devbar'); })[0] || document.body;
          /* sulla home il fondale è sempre rosso: logo a colori solo sopra le tessere bianche */
          /* superfici chiare: tessere bianche e tutto ciò che è card o lastra bianca */
          var chiaro = '.t-bianca, .card, .formula, .tile-ico, .logo-item, .marchio-logo, .foto-prodotti, .form input, .form textarea, .site-header .dropdown';
          var suRosso = !sottoL.closest(chiaro);
          var voluto = BASE + 'assets/logo/' + (suRosso ? 'socaf21-payoff-rgb-white.svg' : 'socaf21-payoff-rgb.svg');
          if (marchio.getAttribute('src') !== voluto) marchio.setAttribute('src', voluto);
        }
        var ridotto = window.scrollY > 40;
        if (ridotto === ultimo) return;
        ultimo = ridotto;
        /* forma fissa: lo stato ridotto non cambia più l'header */
        misuraBarre();
      };
      guardaHeader();
      window.addEventListener('scroll', guardaHeader, { passive: true });
      /* niente dissolvenza di colore finché la pagina non è pronta */
      setTimeout(function () { hd.classList.add('hdr-pronto'); }, 700);
    }

    document.querySelectorAll('[data-sedi]').forEach(function (el) { el.innerHTML = blocoSedi(el.dataset.sedi); });
    document.querySelectorAll('[data-hidden-field]').forEach(function (el) {
      var p = el.dataset.hiddenField.split('|');
      el.outerHTML = '<div class="hidden-field">Campo nascosto — <b>' + p[0] + '</b>: ' + p[1] + '</div>';
    });

    riempiTesti();
    copySettore();
    copyCategoria();
    testiPagina();
    schedeTesti();
    /* tabelle a tre colonne (es. « Le formule e le durate »): su schermi stretti diventano schede con le etichette sopra ogni valore */
    document.querySelectorAll('table.specs').forEach(function (tb) {
      var th = [].slice.call(tb.querySelectorAll('thead th')); if (th.length < 3) return;
      tb.classList.add('specs-carte');
      [].slice.call(tb.querySelectorAll('tbody tr')).forEach(function (tr) {
        [].slice.call(tr.children).forEach(function (c, i) { if (c.tagName === 'TD' && th[i]) c.setAttribute('data-label', th[i].textContent.trim()); });
      });
    });
    heroLiquido();
    heroFluido();
    homeScena();
    scenaInterna();
    sezioniFinaliAlterne(); iconeAzzurre(); moduloBianco(); azioniModuli(); avvolgiIcone(); ctaAccantoTitolo(); ingressi(); acquaTitoli(); filtriIcone();
    percorsoTappe();
    formeLaterali();

    /* Pagine interne: la prima sezione diventa l'intestazione della pagina.
       Vive sul colore, come la hero della home; tutto il resto sta sulle
       lastre bianche. Una classe sola, così la regola è una sola nel CSS.
       Va assegnata prima di carteTilt/claimJelly: quelle funzioni cercano
       i loro bersagli con selettori che partono da .pagina-intro. */
    if (body.dataset.pagina !== 'home') {
      var primo = document.querySelector('.wrap .block');
      if (primo) {
        primo.classList.add('pagina-intro');
        /* Sulle pagine con testata dichiarata il fondo è il vetro cannettato
           della reference: una lastra fissa dietro tutta la pagina. */
        if (body.dataset.testata) {
          var vetro = document.createElement('div');
          vetro.className = 'intro-vetro';
          vetro.setAttribute('aria-hidden', 'true');
          document.body.insertBefore(vetro, document.body.firstChild);
        }
      }
    }

    /* Consenso privacy: il testo è un nodo sciolto accanto alla casella, e
       la distanza fra i due dipendeva da gap, spazi e margini sparsi. Lo
       chiudiamo in uno span, così la riga diventa una griglia esplicita
       "casella + testo" e la distanza è una sola misura. */
    document.querySelectorAll('.consent').forEach(function (c) {
      if (c.querySelector('.consent-txt')) return;
      var span = document.createElement('span');
      span.className = 'consent-txt';
      [].slice.call(c.childNodes).forEach(function (n) {
        if (n.nodeType === 3 || (n.nodeType === 1 && n.tagName !== 'INPUT')) span.appendChild(n);
      });
      span.textContent = span.textContent.trim();
      c.appendChild(span);
    });

    /* Blocchi rimasti senza contenuto (tutti i pezzi condizionali nascosti:
       per esempio noleggio e usato su una macchina che non è né a noleggio
       né usata) non devono restare come lastre vuote. */
    document.querySelectorAll('.wrap section.block').forEach(function (b) {
      if (b.classList.contains('pagina-intro')) return;
      var vivo = [].slice.call(b.children).some(function (e) {
        if (e.classList.contains('block-id') || e.classList.contains('dn-pin')) return false;
        if (getComputedStyle(e).display === 'none') return false;
        return e.getBoundingClientRect().height > 0 || e.textContent.trim() !== '';
      });
      if (!vivo) b.hidden = true;
    });

    carteTilt();
    /* carteGelatina();  tolta: la lente liquida (filtro SVG) sfocava la card in focus */
    /* effetto acqua sui titoli rimosso da tutto il sito (hero comprese) */
    /* ricercaScritta();  tolta: il testo guida della ricerca è fermo */
    decoraVI();
    testoComeTitolo();
    /* liste cliccabili più alte dello schermo (es. « Lavora con noi »): stesso layout a due colonne,
       ma la lista scorre al suo interno (CSS .t-lunga), così il testo della voce resta sempre accanto.
       Al clic, se l'inizio del testo non è in vista, la pagina lo porta sotto l'header. */
    (function listeLunghe() {
      function marca() {
        [].forEach.call(document.querySelectorAll('.t-tabs'), function (T) {
          var nav = T.querySelector('.t-nav'); if (!nav) return;
          T.classList.remove('t-lunga');
          var alt = nav.scrollHeight, lim = window.innerHeight - 180;
          if (alt > lim) T.classList.add('t-lunga');
        });
      }
      marca(); window.addEventListener('resize', function () { clearTimeout(marca.t); marca.t = setTimeout(marca, 150); });
      document.addEventListener('scroll', function (e) {
        var n = e.target.closest && e.target.closest('.t-lunga > .t-nav'); if (!n) return;
        n.parentNode.classList.toggle('a-fondo', n.scrollTop + n.clientHeight >= n.scrollHeight - 4);
      }, true);
      document.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('.t-tabs [role=tab]'); if (!b) return;
        var T = b.closest('.t-tabs'), hd = document.querySelector('.site-header');
        var lim = (hd ? hd.getBoundingClientRect().bottom : 0) + 16;
        requestAnimationFrame(function () {
          var p = document.getElementById(b.getAttribute('aria-controls')); if (!p) return;
          var t = p.getBoundingClientRect().top;
          if (t < lim || t > window.innerHeight * 0.6) window.scrollBy({ top: t - lim, behavior: 'smooth' });
        });
      });
    })();
    /* niente parola sola sull'ultima riga, in ogni browser: le ultime due parole di titoli e testi
       sono unite da uno spazio indivisibile; i trattini dell'ultima parola (« i-mop ») non spezzano.
       Il blocco unito si usa SOLO se entra nella riga: si misura a font caricato (con il carattere
       di ripiego, più stretto, il blocco sembrava entrare e poi la parola si spezzava) e si rifà
       quando la finestra cambia larghezza. Si parte sempre dal testo originale. */
    /* Regole dell'a capo in italiano (16/11/2026): articoli, preposizioni e congiunzioni brevi non restano mai in fondo a una riga,
       ma vanno a capo insieme alla parola che segue (spazio non divisibile). Vale per titoli e testi; non tocca note DEV, moduli e script. */
    (function legaParoleBrevi() {
      var BREVI = /(^|[\s («“"'’])(a|e|ed|o|od|i|il|lo|la|le|gli|un|uno|una|di|da|in|su|con|per|tra|fra|del|dei|dal|dai|al|ai|nel|nei|sul|sui|ne|si|se|ma|che|non|più|è|come|della|delle|dello|degli|dalla|dalle|nella|nelle|alla|alle|allo|agli|sulla|sulle|ogni|mai|già)( )(?=[^\s ])/gi;
      document.querySelectorAll('h1, h2, h3, h4, p, li, dd, .lede, .card-name, .card-desc, summary, label, .kicker, .tile span, .chip, .mp-extra a, .acc > a, [role=tab], .t-pager button').forEach(function (el) {
        if (el.closest('.devnote, .dn-drawer, script, style, [contenteditable], textarea, .devbar')) return;
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, k;
        while ((n = w.nextNode())) {
          var v = n.nodeValue; if (!v || v.indexOf(' ') < 0) continue;
          for (k = 0; k < 4; k++) { var nv = v.replace(BREVI, function (m, p1, p2) { return p1 + p2 + ' '; }); if (nv === v) break; v = nv; }
          if (v !== n.nodeValue) n.nodeValue = v;
        }
      });
    })();
    /* Scheda macchina su mobile (16/11/2026): il modulo sta in fondo a una pagina molto lunga. Dopo la prima schermata compare un pulsante fisso che porta al modulo; sparisce quando il modulo è in vista. */
    (function schedaCtaMobile() {
      var col = document.querySelector('.scheda-mosaico .sticky-col'), hero = document.querySelector('.scheda-mosaico .pagina-intro');
      if (!col || !hero) return;
      col.id = col.id || 'modulo-scheda';
      var a = document.createElement('a');
      a.className = 'scheda-cta-mobile'; a.href = '#' + col.id; a.textContent = 'Richiedi informazioni';
      a.setAttribute('aria-label', 'Vai al modulo per richiedere informazioni su questa macchina');
      document.body.appendChild(a);
      /* Visibile solo dopo la prima schermata e finché il modulo è ancora più in basso dello schermo:
         sparisce appena il modulo entra in vista (o è già stato superato) e ricompare risalendo sopra il modulo. */
      function aggiorna() {
        var oltreHero = hero.getBoundingClientRect().bottom < 0;
        var moduloSotto = col.getBoundingClientRect().top > window.innerHeight;
        a.classList.toggle('is-visibile', oltreHero && moduloSotto);
      }
      window.addEventListener('scroll', aggiorna, { passive: true });
      window.addEventListener('resize', aggiorna);
      window.addEventListener('load', aggiorna);
      aggiorna();
    })();
    (function nienteVedove() {
      var NBSP = ' ', NBH = '‑';
      function applica() {
        document.querySelectorAll('h1, h2, h3, h4, p, li, dd, .card-desc, .formula-p, .card-name, .formula-h').forEach(function (el) {
          if (el.closest('.devnote, script, style, [contenteditable], .row-striscia, .row-settori, .striscia-scheda')) return;
          var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, last = null;
          while ((n = w.nextNode())) if (n.nodeValue.trim()) last = n;
          if (!last) return;
          if (el.dataset.vedova) {      /* già applicato: torna al testo originale */
            var m = last.nodeValue.match(/^([\s\S]*?) ([^\s ]*)(\s*)$/);
            if (m) last.nodeValue = m[1] + ' ' + m[2].replace(/‑/g, '-') + m[3];
            delete el.dataset.vedova;
          }
          var v = last.nodeValue.replace(/\s+$/, ''), coda = last.nodeValue.slice(v.length);
          var i = v.lastIndexOf(' ');
          if (i < 0 || el.textContent.trim().split(/\s+/).length < 3) return;
          var parola = v.slice(i + 1).replace(/-/g, NBH);
          var pre = v.slice(0, i), j = pre.lastIndexOf(' ');
          var g = document.createElement('span');
          g.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none';
          g.textContent = pre.slice(j + 1) + ' ' + parola;
          el.appendChild(g);
          var cs = getComputedStyle(el);
          var utile = el.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0);
          var entra = g.getBoundingClientRect().width <= utile * 0.97;
          g.remove();
          if (!entra) return;
          last.nodeValue = v.slice(0, i) + NBSP + parola + coda;
          el.dataset.vedova = '1';
        });
      }
      applica();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(applica);
      var tv; window.addEventListener('resize', function () { clearTimeout(tv); tv = setTimeout(applica, 150); });
    })();
    /* strisce a icone: il titolo su più righe si stringe alla sua riga più lunga,
       così lo stacco dalle icone è sempre quello previsto (40px) e non resta un vuoto */
    (function titoliStrisce() {
      var hs = [].slice.call(document.querySelectorAll('.row-striscia > .block > h2, .row-settori > .block > h2'));
      function stringi() {
        hs.forEach(function (h) {
          h.style.removeProperty('width');
          var rg = document.createRange(); rg.selectNodeContents(h);
          var x0 = h.getBoundingClientRect().left, w = 0;
          [].forEach.call(rg.getClientRects(), function (r) { w = Math.max(w, r.right - x0); });
          if (w > 0) h.style.setProperty('width', Math.ceil(w) + 'px', 'important');
        });
      }
      stringi(); window.addEventListener('load', stringi);
      window.addEventListener('resize', function () { clearTimeout(stringi.t); stringi.t = setTimeout(stringi, 120); });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(stringi);
    })();
    document.body.classList.add('scena-pronta');
    /* liste cliccabili fisse allo scroll: si fermano subito sotto l'header (misurato), così a riposo
       restano allineate al titoletto del contenuto e scorrendo la sezione rimangono visibili */
    (function stickyLista() {
      var hd = document.querySelector('.site-header');
      function quota() {
        var b = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0;
        document.documentElement.style.setProperty('--lista-top', Math.round(b + 16) + 'px');
      }
      quota(); window.addEventListener('resize', quota); window.addEventListener('load', quota);
      /* modulo della scheda macchina: sotto l'header se ci sta, altrimenti fermo con il fondo a 16px dal bordo */
      var col = document.querySelector('.scheda-mosaico .sticky-col');
      if (col) {
        var mod = function () {
          var b = hd ? Math.max(0, hd.getBoundingClientRect().bottom) + 16 : 16;
          var t = Math.min(b, window.innerHeight - col.offsetHeight - 16);
          document.documentElement.style.setProperty('--modulo-top', Math.round(t) + 'px');
        };
        mod(); window.addEventListener('resize', mod); window.addEventListener('load', mod);
        if (window.ResizeObserver) new ResizeObserver(mod).observe(col);
      }
    })();
    /* tutta la card è cliccabile (immagine compresa): apre il link della card.
       I link e i pulsanti interni (telefono, mail, CTA secondarie) mantengono il loro comportamento. */
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0) return;
      var c = e.target.closest('.card, .formula, .sede'); if (!c) return;
      if (e.target.closest('a[href], button, input, select, textarea, label')) return;
      var l = null; ['a.card-link[href]', 'a.formula-go[href]', 'a.btn-link[href]', '.card-name a[href]', 'a[href]:not([href^="tel:"]):not([href^="mailto:"])'].some(function (s) { return (l = c.querySelector(s)); });
      if (!l) return;
      if (e.ctrlKey || e.metaKey) window.open(l.href, '_blank'); else l.click();
    });
    document.querySelectorAll('.card, .formula, .sede').forEach(function (c) { if (c.querySelector('a[href]')) c.style.cursor = 'pointer'; });
    /* testi a due colonne solo quando sono lunghi e c'è spazio: altrimenti una colonna */
    (function colonne() {
      var testi = [].slice.call(document.querySelectorAll('.t-pane .testo, body[data-slug^="/usato/"] .block .testo'));
      function decidi() {
        /* il testo continua sotto in una colonna; passa alla seconda solo se, su una colonna,
           diventerebbe molto più alto della lista delle voci accanto (o di 560px se non c'è lista) */
        testi.forEach(function (t) {
          t.classList.remove('testo-colonne');
          var w = t.getBoundingClientRect().width; if (!w) return;
          var nav = t.closest('.t-tabs') && t.closest('.t-tabs').querySelector('.t-nav');
          var lim = Math.max(nav ? nav.getBoundingClientRect().height : 0, 560) * 1.25;
          t.classList.toggle('testo-colonne', w >= 760 && t.getBoundingClientRect().height > lim);
        });
      }
      decidi(); window.addEventListener('resize', function () { clearTimeout(decidi.t); decidi.t = setTimeout(decidi, 150); });
      document.addEventListener('click', function (e) { if (e.target.closest('[role=tab]')) setTimeout(decidi, 30); });
    })();


    /* Ogni link interno punta al wireframe dell'indirizzo reale, istanza compresa */
    document.querySelectorAll('a[data-url]').forEach(function (el) {
      if (el.dataset.url.charAt(0) === '/') el.setAttribute('href', route(el.dataset.url));
    });

    var ft = document.querySelector('[data-footer]');
    if (ft) { ft.className = 'site-footer'; ft.innerHTML = footer(); }

    initNote();

    /* ---- interazioni ---- */
    document.addEventListener('click', function (e) {
      var t = e.target;
      var dd = t.closest && t.closest('[data-dd]');
      if (dd) {
        var panel = document.getElementById(dd.dataset.dd);
        var open = panel.dataset.open === 'true';
        closeDrops();
        if (!open) { panel.dataset.open = 'true'; dd.setAttribute('aria-expanded', 'true'); }
        return;
      }
      if (!t.closest || !t.closest('.dropdown')) closeDrops();

      var acc = t.closest && t.closest('[data-acc]');
      if (acc) {
        var b = document.getElementById(acc.dataset.acc), o = b.dataset.open === 'true';
        b.dataset.open = o ? 'false' : 'true';
        acc.setAttribute('aria-expanded', o ? 'false' : 'true');

        return;
      }

      if (t.closest && t.closest('.burger')) {
        var mp = document.getElementById('mobnav'), mo = mp.dataset.open === 'true';
        mp.dataset.open = mo ? 'false' : 'true';
        var bt = t.closest('.burger');
        bt.setAttribute('aria-expanded', mo ? 'false' : 'true');
        bt.textContent = mo ? 'Menu' : 'Chiudi';
        return;
      }

      if (t.id === 'toggle-notes') {
        var on = body.classList.toggle('notes-on');
        t.setAttribute('aria-pressed', on ? 'true' : 'false');
        t.textContent = on ? 'Nascondi note DEV' : 'Mostra note DEV';
        if (!on && window.SOCAF_NOTE) window.SOCAF_NOTE.chiudi();
        try { localStorage.setItem('socaf-wf-notes', on ? 'on' : 'off'); } catch (err) {}
        return;
      }

      var th = t.closest && t.closest('.thumb');
      if (th && th.tagName === 'BUTTON') {
        var g = th.closest('[data-gallery]');
        g.querySelectorAll('.thumb').forEach(function (x) { x.setAttribute('aria-selected', 'false'); x.classList.remove('is-attiva'); });
        th.setAttribute('aria-selected', 'true'); th.classList.add('is-attiva');
        /* la foto grande visibile (le schede segnaposto nascondono quella reale) */
        var main = [].filter.call(g.querySelectorAll('.gallery-main img'), function (i) { return i.offsetParent; })[0], src = th.querySelector('img');
        if (main && src) { main.src = src.src; main.alt = src.alt; }
      }
    });

    function closeDrops() {
      document.querySelectorAll('.dropdown').forEach(function (p) { p.dataset.open = 'false'; });
      document.querySelectorAll('[data-dd]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrops(); });

    document.querySelectorAll('form[data-search]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = f.querySelector('input').value.trim();
        location.href = route('/?s=') + (q ? '?q=' + encodeURIComponent(q) : '');
      });
    });
    document.querySelectorAll('form[data-demo-form]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var m = f.querySelector('[data-form-msg]');
        if (m) m.textContent = 'Wireframe: il form non invia. In produzione → Elementor Pro Form.';
      });
    });

    try {
      if (localStorage.getItem('socaf-wf-notes') === 'on') {
        body.classList.add('notes-on');
        var tb = document.getElementById('toggle-notes');
        if (tb) { tb.setAttribute('aria-pressed', 'true'); tb.textContent = 'Nascondi note DEV'; }
      }
    } catch (err) {}

    var qEl = document.querySelector('[data-query]');
    if (qEl) {
      var mq = location.search.match(/[?&]q=([^&]*)/);
      var q = mq ? decodeURIComponent(mq[1].replace(/\+/g, ' ')) : '';
      if (q) {
        document.querySelectorAll('[data-query]').forEach(function (e) { e.textContent = q; });
        document.querySelectorAll('input[data-query-input]').forEach(function (i) { i.value = q; });
        var vuoto = /^(zzz|xxx|nessun)/i.test(q);
        var full = document.querySelector('[data-results-full]'), empty = document.querySelector('[data-results-empty]');
        if (full && empty) { full.hidden = vuoto; empty.hidden = !vuoto; }
        document.querySelectorAll('.row[data-da-risultati]').forEach(function (r) { r.hidden = vuoto; });
        if (vuoto && empty) { [].slice.call(empty.querySelectorAll(':scope > .row')).forEach(function (r) { r.classList.add('row-int', 't-bianca', 't-piena', 'in-vista'); empty.parentNode.insertBefore(r, empty); }); window.dispatchEvent(new Event('resize')); }
      }
    }
  }

  function avvia() {
    boot();
    approfondimentiTolti();
    ritocchiPagina();
    /* La pagina si mostra solo a montaggio finito: niente comparsa a pezzi */
    document.body.classList.add('wf-pronto');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia);
  else avvia();

  window.SOCAF = { route: route, link: a, SEDI: SEDI, MENU: MENU, NUMERO_VERDE: NUMERO_VERDE, BASE: BASE, cardMacchina: cardMacchina };
})();
