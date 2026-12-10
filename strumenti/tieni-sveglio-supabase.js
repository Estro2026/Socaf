// Cloudflare Worker « tieni-sveglio-revisione » (11/12/2026, scelta di Sara).
// Tiene attivo l'archivio Supabase della barra di revisione (progetto socaf-revisione):
// il piano gratuito di Supabase mette in pausa un progetto dopo 7 giorni senza richieste.
// Il Worker legge una riga della tabella rev_battito ogni 2 giorni; non scrive e non tocca i dati di revisione.
// La chiave qui sotto è quella pubblicabile, già pubblica nel mockup (assets/js/revisione.js): non è segreta.
//
// Installazione dalla dashboard Cloudflare (nessun terminale):
// 1. Workers & Pages → Create → Worker « Hello World » → nome: tieni-sveglio-revisione → Deploy.
// 2. Edit code → sostituisci tutto con questo file → Deploy.
// 3. Settings → Triggers → Cron Triggers → Add → espressione: 0 8 */2 * *  (ogni 2 giorni alle 8 UTC).
// 4. Prova: apri l'indirizzo del Worker nel browser; deve rispondere « Archivio attivo ».

const SUPABASE = 'https://diukmslgenckoybdzmir.supabase.co/rest/v1/rev_battito?select=quando';
const CHIAVE = 'sb_publishable_CIQpwKDXjwTGvGcvNuZ66A_TO5WjvMk';

async function battito() {
  const r = await fetch(SUPABASE, { headers: { apikey: CHIAVE }, cf: { cacheTtl: 0 } });
  if (!r.ok) throw new Error('Supabase ha risposto ' + r.status);
  return r.json();
}

export default {
  async scheduled(evento, env, ctx) {
    ctx.waitUntil(battito());
  },
  async fetch() {
    try {
      await battito();
      return new Response('Archivio attivo: ' + new Date().toISOString(), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    } catch (e) {
      return new Response('Archivio non raggiungibile: ' + e.message + '\nSe è in pausa: dashboard Supabase → progetto socaf-revisione → Restore.', { status: 502, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
  }
};
