/* Modalità del mockup, caricata prima di wireframe.js e revisione.js.
   false = versione di lavoro (barra DEV, Modifiche, Pennino, riquadri « DA APPROVARE »).
   true  = versione per il cliente: solo « Commenta ». Sul ramo « cliente » questo file ha SOCAF_CLIENTE = true;
   i commenti del cliente vanno in un progetto a parte dell'archivio (« socaf-cliente »), separati da quelli del team. */
window.SOCAF_CLIENTE = true;
/* chi apre la radice del sito arriva direttamente alla Home (l'elenco dei template è solo per il team) */
if (!/\/wireframes\//.test(location.pathname)) location.replace(location.pathname.replace(/[^\/]*$/, '') + 'wireframes/16-home.html');
