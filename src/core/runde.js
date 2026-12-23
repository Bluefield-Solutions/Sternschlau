// Stellt eine Übungsrunde zusammen: selten gesehene Aufgaben zuerst, Arten gemischt, wenig Ankreuzen.
import { zufall, FASSUNGEN, saatFuer } from './zufall.js';

/** Arten, bei denen nur eine vorgegebene Antwort angetippt wird. */
export const ANKREUZEN = new Set(['wahl', 'mehrfach', 'wahrfalsch']);
/** Obergrenze je Runde: höchstens ein Viertel Auswahlfragen, höchstens gut ein Drittel Ankreuzen insgesamt – solange es genug anderes gibt. */
export const grenzen = n => ({ wahl: Math.max(1, Math.floor(n / 4)), kreuz: Math.max(2, Math.floor(n * .375)) });

export function waehleRunde(inhalt, stufe, gesehen = {}, n = 8, seed = (Math.random() * 1e9) | 0) {
  const r = zufall(seed); const p = []; const G = grenzen(n);
  inhalt.ueben.forEach((x, i) => {
    if ((x.s || 1) !== stufe) return; const c = gesehen[i] || 0;
    for (let q = 0; q < (x.gen ? 3 : 1); q++) { const s = x.gen ? saatFuer(r.int(0, FASSUNGEN - 1)) : r.int(1, 2e9); const art = x.gen ? x.gen(zufall(s)).t : x.t; p.push({ i, s, art, w: c * (x.gen ? .35 : 1) + r.n() * .9 + q * .8, t: x.gen ? 'gen' + i : x.t }); }
  });
  p.sort((a, b) => a.w - b.w); const l = [], z = {}; let wahl = 0, kreuz = 0;
  while (l.length < n && p.length) {
    let k = -1, best = 1e9; const passt = x => !(x.art === 'wahl' && wahl >= G.wahl) && !(ANKREUZEN.has(x.art) && kreuz >= G.kreuz);
    const streng = p.some(passt); let geprueft = 0;
    for (let j = 0; j < p.length && geprueft < 14; j++) {
      if (streng && !passt(p[j])) continue; geprueft++;
      const w = p[j].w + (z[p[j].t] || 0) * .7 + (l.at(-1)?.art === p[j].art ? .5 : 0); if (w < best) { best = w; k = j; }
    }
    const x = p.splice(k, 1)[0]; z[x.t] = (z[x.t] || 0) + 1; if (x.art === 'wahl') wahl++; if (ANKREUZEN.has(x.art)) kreuz++; l.push(x);
  }
  // Reihenfolge lockern, damit das Ankreuzen nicht am Stück kommt
  for (let i = 1; i < l.length; i++) if (ANKREUZEN.has(l[i].art) && ANKREUZEN.has(l[i - 1].art)) { const j = l.findIndex((y, k) => k > i && !ANKREUZEN.has(y.art)); if (j > 0) [l[i], l[j]] = [l[j], l[i]]; }
  return l.map(({ i, s }) => ({ i, s }));
}
