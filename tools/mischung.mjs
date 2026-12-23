// Wie viele Aufgaben ohne Ankreuzen gibt es je Kapitel und Übungsstufe? node tools/mischung.mjs <klasse-fach …|alle> [kurz]
// Ziel: je Stufe mindestens 5 verschiedene (Klasse 1: 4), damit eine Runde höchstens drei Ankreuzaufgaben braucht. gen zählt als 2, wenn es keine Ankreuzaufgabe erzeugt.
import fs from 'node:fs'; import { ANKREUZEN } from '../src/core/runde.js'; import { zufall } from '../src/core/zufall.js';
let arg = process.argv.slice(2); const kurz = arg.includes('kurz'); arg = arg.filter(x => x !== 'kurz'); if (arg[0] === 'alle') arg = fs.readdirSync(new URL('../src/content', import.meta.url)).filter(f => /^k\d-/.test(f)).map(f => f.replace('.js', ''));
let G = 0; for (const n of arg) { const k = (await import(`../src/content/${n}.js`)).default; const ziel = 5; let sum = 0; const z = [];
  for (const x of k) { const c = { 1: 0, 2: 0, 3: 0 }; for (const a of x.ueben) { const t = a.gen ? a.gen(zufall(5)).t : a.t; if (!ANKREUZEN.has(t)) c[a.s || 1] += a.gen ? 2 : 1; } const f = [1, 2, 3].map(s => Math.max(0, ziel - c[s])); sum += f[0] + f[1] + f[2]; z.push(`  ${x.id.padEnd(34)} Stufe 1/2/3 ohne Ankreuzen: ${c[1]}/${c[2]}/${c[3]}  es fehlen: ${f.join('/')}`); }
  G += sum; console.log(`${n}: ${k.length} Kapitel, es fehlen ${sum}`); if (!kurz) console.log(z.join('\n')); }
if (arg.length > 1) console.log('zusammen fehlen', G);
