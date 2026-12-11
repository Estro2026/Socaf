/* Genera la cartella cliente/ (copia delle pagine per il cliente: solo « Commenta »).
   Uso, dalla radice del repository:  node strumenti/genera-cliente.js
   Le pagine sono quelle di wireframes/ con i percorsi spostati di un livello; immagini, CSS e script restano in comune.
   Indirizzo: <sito>/cliente/  */
const fs = require('fs'), path = require('path');
const out = path.join('cliente', 'wireframes');
fs.rmSync('cliente', { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync('wireframes').filter(f => f.endsWith('.html'))) {
  let t = fs.readFileSync(path.join('wireframes', f), 'utf8');
  t = t.replace('../assets/js/config-cliente.js', '../config-cliente.js').split('"../assets/').join('"../../assets/');
  t = t.replace(/(\.\.\/\.\.\/assets\/js\/wireframe\.js)/, '$1');
  fs.writeFileSync(path.join(out, f), t);
}
fs.writeFileSync('cliente/config-cliente.js', `/* Versione per il cliente: solo « Commenta ». Generato da strumenti/genera-cliente.js */
window.SOCAF_CLIENTE = true;
window.SOCAF_PAGINE_BASE = location.origin + location.pathname.replace(/wireframes\\/[^\\/]*$/, '');
`);
fs.writeFileSync('cliente/index.html', '<!doctype html><meta charset="utf-8"><title>Socaf</title><meta http-equiv="refresh" content="0;url=wireframes/16-home.html"><a href="wireframes/16-home.html">Vai al mockup</a>\n');
console.log('cliente/ generata');
