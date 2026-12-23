// Alle Aufgaben: druckbar? Bildschirm-Wörter im Papiertext? Blätter je Kapitel voll?
import { PLAN } from '../src/content/plan.js'; import fs from 'node:fs';
import { druckbar, papierText, baueBlatt, bauePapierprobe, blattMoeglich } from '../src/core/papier.js'; import { bereite } from '../src/core/aufgabe.js';
const F = {}; for (const p of PLAN) (F[`k${p.k}-${p.fach}`] ??= []).push(p); const [, , nur] = process.argv; let n = 0, nd = 0; const W = {}, wenig = [], fehler = [];
for (const [d, L] of Object.entries(F)) { if (nur && !d.startsWith(nur)) continue; if (!fs.existsSync(`src/content/${d}.js`)) { console.log('fehlt', d); continue; } const M = Object.fromEntries((await import(`../src/content/${d}.js`)).default.map(x => [x.id, x]));
 for (const p of L) { const x = M[p.id]; if (!x) continue; const k = { ...p, klasse: p.k };
  for (const a0 of [...x.ueben, ...x.probe]) { try { const a = bereite(a0, 5, p.fach); n++; if (!druckbar(a)) { nd++; continue; } const t = papierText(a); if (/\b([Tt]ippe|[Zz]ieh sie|[Zz]ieh die (Wörter|Namen)|[Ss]chiebe|[Tt]astatur|[Hh]ör dir|[Aa]nhören)\b/.test(t)) (W[a.t] ??= []).push(`${p.id}: ${t}`); } catch (e) { fehler.push(p.id + ' ' + e.message); } }
  try { const m = blattMoeglich(x); const b = baueBlatt(x, k, { stufe: 0, n: 8, seed: 4 }); if (b.length < 8) wenig.push(`${p.id} ${b.length} (${m.ueben})`); bauePapierprobe(x, k, { dauer: 45, seed: 4 }); } catch (e) { fehler.push(p.id + ' Blatt ' + e.message); } } }
console.log(n, 'Aufgaben,', nd, 'nicht druckbar; Blatt unter 8:', wenig.join(', ') || '–'); for (const [t, l] of Object.entries(W)) { console.log(t, l.length); l.slice(0, 9).forEach(z => console.log('   ', z.slice(0, 170))); } console.log('Fehler', fehler.length, fehler.slice(0, 5));
