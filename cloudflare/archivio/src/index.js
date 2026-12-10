/* Archivio della revisione del mockup Socaf: Worker + database D1.
   Parla lo stesso dialetto che assets/js/revisione.js usava con Supabase (tabelle rev_stati, rev_commenti, rev_testi):
     GET    /rev_stati?select=*&progetto=eq.P   (anche rev_commenti, rev_testi)
     POST   /rev_stati?on_conflict=progetto,punto   corpo: lista di righe; aggiunge o aggiorna
     DELETE /rev_commenti?progetto=eq.P&id=in.("a","b")
     DELETE /rev_testi?progetto=eq.P&pagina=eq.X&chiave=eq.Y
   Un solo archivio per più mockup: ogni riga ha il suo « progetto » (senza indicazione: « socaf »).
   Nessuna chiave nel codice del sito: l'accesso è limitato ai siti elencati in ORIGINI e ai campi/lunghezze previsti. */

const ORIGINI = [
  'https://estro2026.github.io',
  /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/,
];
const TABELLE = {
  rev_stati: { chiave: ['progetto', 'punto'], campi: { progetto: 60, punto: 120, s: 20, chi: 120, quando: 40 } },
  rev_commenti: { chiave: ['id'], campi: { progetto: 60, id: 60, pagina: 400, sel: 1000, x: 'n', y: 'n', risolto: 'b', msg: 'j', aggiornato: 40 } },
  rev_testi: { chiave: ['progetto', 'pagina', 'chiave'], campi: { progetto: 60, pagina: 400, chiave: 200, prima: 20000, dopo: 20000, nome: 200, indirizzo: 400, chi: 120, quando: 40 } },
};
const MAX_RIGHE = 500;
const MAX_CORPO = 600000;

const ammessa = (o) => !!o && ORIGINI.some((x) => (typeof x === 'string' ? x === o : x.test(o)));
const cors = (o) => ({
  'Access-Control-Allow-Origin': o,
  'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type,Prefer',
  'Access-Control-Max-Age': '86400',
  Vary: 'Origin',
});
const risposta = (stato, corpo, o) =>
  new Response(corpo == null ? null : JSON.stringify(corpo), {
    status: stato,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...(o ? cors(o) : {}) },
  });

/* PostgREST: eq.valore  /  in.("a","b") */
function valoreEq(v) { return v && v.startsWith('eq.') ? v.slice(3) : null; }
function valoriIn(v) {
  if (!v || !v.startsWith('in.(') || !v.endsWith(')')) return null;
  const out = []; const re = /"((?:[^"\\]|\\.)*)"|([^,"]+)/g; let m;
  while ((m = re.exec(v.slice(4, -1)))) out.push(m[1] !== undefined ? m[1].replace(/\\(.)/g, '$1') : m[2]);
  return out;
}

function pulisci(tab, riga) {
  const def = TABELLE[tab]; const o = {};
  for (const [c, lim] of Object.entries(def.campi)) {
    let v = riga[c];
    if (v === undefined) v = null;
    if (c === 'progetto' && v == null) v = 'socaf';
    if (lim === 'n') v = v == null ? 0 : Number(v) || 0;
    else if (lim === 'b') v = v ? 1 : 0;
    else if (lim === 'j') { v = JSON.stringify(Array.isArray(v) ? v : []); if (v.length > 20000) throw new Error('msg troppo lungo'); }
    else if (v != null) { v = String(v); if (v.length > lim) throw new Error(c + ' troppo lungo'); }
    o[c] = v;
  }
  for (const k of def.chiave) if (!o[k]) throw new Error('manca ' + k);
  if (tab === 'rev_commenti' && !o.pagina) throw new Error('manca pagina');
  return o;
}

function inUscita(tab, r) {
  if (tab === 'rev_commenti') { try { r.msg = JSON.parse(r.msg || '[]'); } catch (e) { r.msg = []; } r.risolto = !!r.risolto; }
  return r;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const o = req.headers.get('Origin');
    if (req.method === 'OPTIONS') return ammessa(o) ? new Response(null, { status: 204, headers: cors(o) }) : risposta(403, { errore: 'origine non ammessa' });
    if (url.pathname === '/' ) return risposta(200, { servizio: 'archivio revisione socaf', ok: true }, ammessa(o) ? o : null);
    if (!ammessa(o)) return risposta(403, { errore: 'origine non ammessa' });

    const tab = url.pathname.replace(/^\/(rest\/v1\/)?/, '');
    if (!TABELLE[tab]) return risposta(404, { errore: 'tabella sconosciuta' }, o);
    const def = TABELLE[tab];

    try {
      if (req.method === 'GET') {
        const prog = valoreEq(url.searchParams.get('progetto')) || 'socaf';
        const { results } = await env.DB.prepare('SELECT * FROM ' + tab + ' WHERE progetto = ?' + (tab === 'rev_commenti' ? ' ORDER BY id ASC' : '')).bind(prog).all();
        return risposta(200, results.map((r) => inUscita(tab, r)), o);
      }
      if (req.method === 'POST') {
        const testo = await req.text();
        if (testo.length > MAX_CORPO) return risposta(413, { errore: 'corpo troppo grande' }, o);
        let righe = JSON.parse(testo); if (!Array.isArray(righe)) righe = [righe];
        if (righe.length > MAX_RIGHE) return risposta(413, { errore: 'troppe righe' }, o);
        const cols = Object.keys(def.campi);
        const sql = 'INSERT INTO ' + tab + ' (' + cols.join(',') + ') VALUES (' + cols.map(() => '?').join(',') + ') ON CONFLICT(' + def.chiave.join(',') + ') DO UPDATE SET ' +
          cols.filter((c) => !def.chiave.includes(c)).map((c) => c + '=excluded.' + c).join(',');
        const st = env.DB.prepare(sql);
        if (righe.length) await env.DB.batch(righe.map((r) => { const p = pulisci(tab, r); return st.bind(...cols.map((c) => p[c])); }));
        return risposta(204, null, o);
      }
      if (req.method === 'DELETE') {
        if (tab === 'rev_commenti') {
          const ids = valoriIn(url.searchParams.get('id'));
          if (!ids || !ids.length || ids.length > MAX_RIGHE) return risposta(400, { errore: 'id mancanti' }, o);
          const prog = valoreEq(url.searchParams.get('progetto')) || 'socaf';
          await env.DB.batch(ids.map((i) => env.DB.prepare('DELETE FROM rev_commenti WHERE progetto = ? AND id = ?').bind(prog, i)));
        } else if (tab === 'rev_testi') {
          const pg = valoreEq(url.searchParams.get('pagina')), ch = valoreEq(url.searchParams.get('chiave'));
          if (!pg || !ch) return risposta(400, { errore: 'pagina e chiave obbligatorie' }, o);
          const prog = valoreEq(url.searchParams.get('progetto')) || 'socaf';
          await env.DB.prepare('DELETE FROM rev_testi WHERE progetto = ? AND pagina = ? AND chiave = ?').bind(prog, pg, ch).run();
        } else return risposta(405, { errore: 'non consentito' }, o);
        return risposta(204, null, o);
      }
      return risposta(405, { errore: 'metodo non consentito' }, o);
    } catch (e) {
      return risposta(400, { errore: String(e.message || e).slice(0, 120) }, o);
    }
  },
};
