// Findet Baukästen, bei denen dieselbe sichtbare Aufgabe verschiedene Lösungen hat (dann fehlt eine Angabe): node tools/test/loesbar.mjs [klasse]
import fs from 'node:fs'; import { zufall as rng } from '../../src/core/zufall.js'; const kl = process.argv[2];
const J = JSON.stringify, sort = l => [...l].map(x => J(x)).sort(); let n = 0, funde = 0;
/** [was das Kind sieht, was verlangt ist] */
const teil = a => { const { e, tipp, p, s, ...x } = a; switch (a.t) {
  case 'luecke': case 'silben': { const l = []; const text = String(a.text).replace(/\{([^}]*)\}/g, (_, i) => (l.push(i), '{}')); const { text: _t, w, r, ...rest } = x; return [{ ...rest, text, w: w ? sort([...w, ...l]) : 0 }, l]; }
  case 'eingabe': { const { r, ...rest } = x; return [rest, [].concat(r).map(String)]; }
  case 'wahl': { const { a: l, r, ...rest } = x; return [{ ...rest, l: a.fest ? l : sort(l) }, l[r ?? 0]]; }
  case 'mehrfach': { const { r, x: f, ...rest } = x; return [{ ...rest, l: sort([...r, ...f]) }, sort(r)]; }
  case 'rechnen': return [{ ...x, aufg: a.aufg.map(q => q[0]) }, a.aufg.map(q => q[1])];
  case 'geld': { const { cent, ...rest } = x; return [rest, cent]; }
  case 'ordnen': { const { reihe, ...rest } = x; return [{ ...rest, reihe: sort(reihe) }, reihe]; }
  case 'paare': return [{ ...x, paare: [sort(a.paare.map(q => q[0])), sort(a.paare.map(q => q[1]))] }, sort(a.paare)];
  case 'sortieren': return [{ ...x, gruppen: [Object.keys(a.gruppen), sort(Object.values(a.gruppen).flat())] }, Object.entries(a.gruppen).map(([q, l]) => [q, sort(l)])];
  case 'markieren': return [{ ...x, text: String(a.text).replace(/[[\]<>]/g, '') }, a.text];
  case 'wahrfalsch': return [{ ...x, aussagen: sort(a.aussagen.map(q => q[0])) }, sort(a.aussagen.map(q => q.slice(0, 2)))];
  default: { const { soll, r, ziel, ...rest } = x; const sicht = J(rest); return soll === undefined && r === undefined && ziel === undefined ? [sicht, 0] : [sicht, [soll, r, ziel]]; } } };
for (const d of fs.readdirSync('src/content').filter(f => /^k\d-/.test(f) && (!kl || f[1] === kl))) for (const k of (await import('../../src/content/' + d)).default) for (const [wo, l] of [['Ü', k.ueben], ['P', k.probe]]) l.forEach((roh, i) => { if (!roh.gen) return; n++; const M = new Map(); for (let q = 1; q <= 250; q++) { let a; try { a = roh.gen(rng(q * 7919)); } catch { continue; } a = { ...a, t: a.t || roh.t }; const [s, w] = teil(a); const S = J(s), W = J(w); if (M.has(S) && M.get(S) !== W) { funde++; console.log(`${k.id} ${wo}${i} ${a.t}: ${a.f}  ${M.get(S).slice(0, 90)} ⇔ ${W.slice(0, 90)}`); return; } M.set(S, W); } });
console.log(`${kl || 'alle'}: ${n} Baukästen geprüft, ${funde} auffällig`);
