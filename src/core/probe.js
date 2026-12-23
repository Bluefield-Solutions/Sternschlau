// Klassenarbeiten zusammenstellen und benoten.
import { bereite, bewerte, punkte } from './aufgabe.js';
import { hash, zufall, FASSUNGEN, saatFuer } from './zufall.js';
import { KERN } from '../content/plan.js';

/** Regel für Übungsproben je Kind: Dauer in Minuten und ob es eine Note gibt. Ohne Auswahl gilt die Vorgabe (45 Minuten mit Note). In den kleinen Fächern (alles außer Deutsch, Mathe, HSU) höchstens e.neben Minuten. In Englisch zählt der eigene Schalter. */
export function probeRegel(S, kind, kap) { const e = S.eltern, p = e.proben?.[kind.id] || {}; const d = p.dauer ?? e.dauer; return { dauer: kap && !KERN.includes(kap.fach) && e.neben ? Math.min(d, e.neben) : d, noten: kap?.fach === 'englisch' ? !!e.notenEn : p.noten ?? true, gewaehlt: p.dauer !== undefined || p.noten !== undefined }; }
export const noteAn = (S, kind, kap) => probeRegel(S, kind, kap).noten;
/** Empfehlung nach research/schulrecht.md: wie die Schule in dieser Klasse prüft. */
export const probeEmpfehlung = klasse => (klasse === 1 ? { dauer: 15, noten: false } : klasse === 2 ? { dauer: 20, noten: false } : { dauer: 45, noten: true });
/** In Klasse 1 und 2 sieht das Kind bei Note 5 oder 6 keinen Notenstempel, sondern „Das üben wir noch einmal“. Die Note steht im Elternbereich. */
export const milde = (kap, n) => n >= 5 && (kap.klasse ?? kap.k) <= 2;

export const NOTENNAME = ['', 'sehr gut', 'gut', 'befriedigend', 'ausreichend', 'mangelhaft', 'ungenügend'];
export function note(anteil, schluessel) { const p = Math.round(anteil * 1000) / 10; const i = schluessel.findIndex(x => p >= x); return i < 0 ? 6 : i + 1; }
/** Punktegrenzen je Note für den Aushang auf der Probe. */
export const grenzen = (max, schluessel) => { let ob = max; return [...schluessel, 0].map(x => { const u = Math.ceil(max * x / 100 * 2) / 2; const r = [ob, u]; ob = u - .5; return r; }); };

export function zielPunkte(kap, dauer = 45) { const klein = (kap.klasse ?? kap.k) <= 2; if (!KERN.includes(kap.fach)) return Math.round((klein ? 19 : 22) * Math.min(1.15, Math.max(.6, dauer / 20))); const b = klein ? 26 : 40; return Math.round(b * Math.min(1, Math.max(klein ? .55 : .45, dauer / 45))); }
/** Kurze Proben sollen trotzdem mehrere Teile des Kapitels prüfen: mindestens fünf Aufgaben, keine davon riesig. */
const MIND = 5, GROSS = 5;
/** Ankreuzen lässt sich raten. Ab diesem Anteil der Punkte kommen zuerst andere Aufgabenarten dran, sofern das Kapitel welche hat. */
const KREUZ = new Set(['wahl', 'mehrfach', 'wahrfalsch']), KREUZTEIL = .35;
/** Sieht das Kind zweimal dieselbe Aufgabe? Der Inhalt zählt, nicht die gemischte Reihenfolge. */
const bildnis = ({ seed, s, p, e, tipp, sag, liste, ri, soll, bank, links, rechts, teile: _, namen, richtig, ...a }) => JSON.stringify(a.t === 'wahl' ? { ...a, a: [...a.a].sort() } : a);

/** Stellt eine Probe zusammen. alt = Aufgabennummern der letzten Probe, alt0 = der vorletzten, damit jeder Durchgang anders ist. */
export function stelleProbe(inhalt, kap, { dauer = 45, alt = [], alt0 = [], seed = (Math.random() * 1e9) | 0 } = {}) {
  const r = zufall(seed); const ziel = zielPunkte(kap, dauer); const kurz = dauer < 45; const pool = [];
  inhalt.probe.forEach((roh, i) => { const n = roh.gen ? 2 : 1; for (let v = 0; v < n; v++) { const h = hash(`${seed}/${i}`), s = roh.gen ? saatFuer((h % FASSUNGEN) + v * 5) : hash(`${seed}/${i}/${v}`); const a = bereite(roh, s, kap.fach); pool.push({ i, v, s, a, b: bildnis(a), p: punkte(a), w: r.n() + (roh.gen ? 0 : alt.includes(i) ? 2.6 : alt0.includes(i) ? 1.2 : 0) + v * 1.5 + (kurz && punkte(a) >= GROSS ? .8 : 0) }); } });
  const gew = []; let summe = 0, kreuz = 0; const typ = {}; const hat = new Set(), da = new Set();
  const nimm = x => { gew.push(x); summe += x.p; typ[x.a.t] = (typ[x.a.t] || 0) + 1; hat.add(x.i); da.add(x.b); if (KREUZ.has(x.a.t)) kreuz += x.p; };
  const gross = pool.filter(x => x.a.t === 'schreiben').sort((a, b) => a.w - b.w); if (gross.length && gross[0].p <= ziel * .6 && r.chance(gross[0].p >= 10 ? 1 : .85)) nimm(gross[0]);
  let rest = pool.filter(x => !gew.includes(x) && x.a.t !== 'schreiben');
  while (summe < ziel - 1 && rest.length) {
    const g = x => x.w + (typ[x.a.t] || 0) * .45 + (KREUZ.has(x.a.t) && kreuz + x.p > ziel * KREUZTEIL ? 1.6 : 0); rest.sort((a, b) => g(a) - g(b)); const x = rest.find(y => summe + y.p <= ziel + (kurz ? 2 : 3)); if (!x) break; nimm(x); rest = rest.filter(y => !da.has(y.b));
  }
  if (kurz) { rest.sort((a, b) => a.p + a.w - b.p - b.w); while (gew.length < MIND && rest.length) { const x = rest.find(y => !hat.has(y.i)) || rest[0]; nimm(x); rest = rest.filter(y => !da.has(y.b)); } }
  gew.sort((a, b) => a.i - b.i || a.v - b.v); return { seed, teile: gew.map(x => ({ i: x.i, s: x.s })), max: summe };
}
export const baueProbe = (inhalt, kap, teile) => teile.map(t => { const a = bereite(inhalt.probe[t.i], t.s, kap.fach); return { ...a, punkte: punkte(a) }; });
/** Wertet aus; halbe Punkte sind möglich. */
export function werteAus(aufgaben, antworten) {
  let erreicht = 0, max = 0;
  const je = aufgaben.map((a, i) => { const b = bewerte(a, antworten[i]); const p = a.t === 'schreiben' ? Math.round(b.anteil * a.punkte * 2) / 2 : b.ok ? a.punkte : Math.min(a.punkte - .5, Math.floor(b.anteil * a.punkte * 2 + 1e-6) / 2); const q = Math.max(0, p); erreicht += q; max += a.punkte; return { ...b, ok: a.t === 'schreiben' ? q >= a.punkte * .7 : b.ok, p: q, max: a.punkte }; });
  return { je, erreicht, max, anteil: max ? erreicht / max : 0 };
}
