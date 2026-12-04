// Pomocník pro týdenní aktualizaci cen z letáků (ceny.json).
//   node tools/ceny.js suroviny   → vypíše suroviny z jídelníčku (klíče pro ceny.json)
//   node tools/ceny.js kontrola   → zkontroluje ceny.json (formát, klíče, obchody, data)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const a = html.indexOf('const MEALS=['), b = html.indexOf('\n];', a);
const MEALS = eval(html.slice(a + 'const MEALS='.length, b + 2));
const suroviny = new Map();
for (const m of MEALS) { if (m.off) continue; for (const [n, , u] of m.i) if (u) suroviny.set(n, u); }
const OBCHODY = ['Kaufland', 'Lidl', 'Albert', 'Billa'];
const cmd = process.argv[2];
if (cmd === 'suroviny') {
  for (const [n, u] of suroviny) console.log(`${n}\t(${u === 'ks' ? 'kusy' : u === 'ml' ? 'ml' : 'g'})`);
  process.exit(0);
}
if (cmd === 'kontrola') {
  const j = JSON.parse(fs.readFileSync(path.join(root, 'ceny.json'), 'utf8'));
  const err = [];
  if (!j.u) err.push('chybí u (čas aktualizace)');
  if (!j.p || typeof j.p !== 'object') err.push('chybí p');
  const iso = /^\d{4}-\d\d-\d\d$/;
  for (const [k, v] of Object.entries(j.p || {})) {
    if (!suroviny.has(k)) err.push(`neznámá surovina: ${k}`);
    if (!OBCHODY.includes(v.s)) err.push(`${k}: obchod musí být jeden z ${OBCHODY.join(', ')}`);
    if (!v.c || !/Kč$/.test(v.c)) err.push(`${k}: c musí být cena ve tvaru „89,90 Kč“`);
    if (v.do && !iso.test(v.do)) err.push(`${k}: do musí být RRRR-MM-DD`);
    if (v.od && !iso.test(v.od)) err.push(`${k}: od musí být RRRR-MM-DD`);
  }
  if (err.length) { console.error('CHYBY:\n' + err.join('\n')); process.exit(1); }
  console.log(`OK: ${Object.keys(j.p).length} položek v akci z ${suroviny.size} surovin`);
  process.exit(0);
}
console.log('použití: node tools/ceny.js suroviny|kontrola');
