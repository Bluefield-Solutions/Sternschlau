// Tägliches Blitztraining: kurze Runde aus Lesen, Rechnen und Merkwörtern. Jede Karte wandert durch Fächer (Leitner-Prinzip):
// gewusst = ein Fach weiter (höchstens einmal am Tag), nicht gewusst = zurück ins erste. Gespeichert unter kind.tr
// tr: { n: Trainingstage, d: letzter Tag, h: Lichter am Himmel, k: { Karte: [Fach, Tag] }, s: { Fertigkeit: [gestellt, gewusst] } }
import WORTE, { saetze } from '../content/_lesewoerter.js';
import BLITZ from '../content/_blitz.js';
import { zufall } from './zufall.js';
import { heute } from './kalender.js';
import { aender } from './speicher.js';
import { kapitel, kapStand, pos, standort, vorschlagBuchstaben } from './weg.js';
import { merkeAufgaben } from './lohn.js';

const tagNr = d => Math.round(Date.parse(d + 'T00:00:00Z') / 864e5); const leer = () => ({ n: 0, d: '', h: 0, k: {}, s: {} }); const tr = kind => ({ ...leer(), ...kind.tr });

// ---------- Welche Wörter kann das Kind mit seinen Buchstaben lesen? ----------
const TEILE = ['sch', 'äu', 'ei', 'ai', 'au', 'eu', 'ie', 'ch', 'ck', 'pf', 'qu']; const BRAUCHT = { ai: ['Ei'], äu: ['Eu'], ck: ['K', 'Sch'], ei: ['Ei'], au: ['Au'], eu: ['Eu'], sch: ['Sch'], ch: ['Ch'], pf: ['Pf'], qu: ['Qu'] };
/** Zerlegt ein Wort in das, was man dafür kennen muss: „Schal“ → Sch, A, L */
export function bausteine(wort) {
  const w = wort.toLowerCase(); const b = new Set(); let i = 0; if (/^(st|sp)/.test(w)) { b.add(w.startsWith('st') ? 'St' : 'Sp'); i = 2; }
  while (i < w.length) { const t = TEILE.find(x => w.startsWith(x, i)); if (t) { (BRAUCHT[t] || [t]).forEach(x => b.add(x)); i += t.length; continue; } const c = w[i++]; if (/[a-zäöüß]/.test(c)) b.add(c === 'ß' ? 'ß' : c.toUpperCase()); }
  return [...b];
}
const satzWorte = s => s.split(/[\s–-]+/).map(x => x.replace(/[^A-Za-zÄÖÜäöüß]/g, '')).filter(Boolean); const cache = new Map();
export function lesbar(kind) {
  const alles = standort(kind).k > 1; const l = alles ? null : vorschlagBuchstaben(kind); const key = alles ? '*' : l.join(); if (cache.has(key)) return cache.get(key); const s = new Set(l || []); const ok = w => alles || bausteine(w).every(b => s.has(b));
  const x = { worte: WORTE.filter(([w]) => ok(w)), saetze: saetze.filter(z => satzWorte(z).every(ok)) }; cache.set(key, x); return x;
}

// ---------- Einmaleins ----------
export const MAL = []; for (let a = 2; a <= 10; a++) for (let b = a; b <= 10; b++) MAL.push([a, b]);
const KERN = ([a, b]) => a === 2 || a === 5 || b === 5 || b === 10 || a === b; const schwer = ([a, b]) => (KERN([a, b]) ? 0 : 20) + (a === 2 ? 0 : b === 10 ? 1 : a === 5 || b === 5 ? 3 : 5) + (a + b) / 10;
MAL.sort((x, y) => schwer(x) - schwer(y)); export const malKarte = (a, b) => 'm' + Math.min(a, b) + '-' + Math.max(a, b);
const TRICK = (a, b) => ({ 2: `Das Doppelte von ${b}.`, 3: `2 · ${b} und noch einmal ${b}.`, 4: `2 · ${b} verdoppeln.`, 5: `Die Hälfte von 10 · ${b}.`, 6: `5 · ${b} und noch einmal ${b}.`, 7: `5 · ${b} und 2 · ${b}.`, 8: `10 · ${b} minus 2 · ${b}.`, 9: `10 · ${b} minus ${b}.`, 10: `Hänge an die ${b} eine Null an.` })[a];

// ---------- Auswahl ----------
/** Karten mischen: erst Wackelkandidaten, dann Neues in kleiner Menge, dann Wiederholung nach wachsendem Abstand */
function karten(T, r, alle, id, n, neu) {
  const h = tagNr(heute()); const kennt = [], frisch = []; for (const x of alle) { const k = T.k[id(x)]; k ? kennt.push([x, k]) : frisch.push(x); }
  const dringend = kennt.map(([x, [f, d]]) => [x, (h - d) / [1, 1, 3, 7, 16, 35][Math.min(f, 5)] - (h === d ? 9 : 0) + r.n() * .5]).sort((a, b) => b[1] - a[1]); const aus = dringend.slice(0, Math.max(0, n - Math.min(neu, frisch.length))).map(x => x[0]);
  aus.push(...frisch.slice(0, neu * 3).sort(() => r.n() - .5).slice(0, n - aus.length)); for (const [x] of dringend) { if (aus.length >= n) break; if (!aus.includes(x)) aus.push(x); } return r.shuffle(aus);
}
const fertigkeiten = kind => { const so = standort(kind); return BLITZ.filter(f => { const k = kapitel(f.ab); if (!k || f.k < so.k - 1) return false; const p = pos(k.k, k.b); return p < so.pos || kapStand(kind, k.id).geschafft || !!kind.schule?.[k.id] || !!kind.kap?.[k.id]?.lf; }); };
export const trainingDa = kind => lesbar(kind).worte.filter(w => w[1]).length >= 8 || fertigkeiten(kind).length > 0;

function rechnen(T, r, fs, n) {
  if (!fs.length) return []; const jung = fs.slice(-6); const l = []; const da = new Set(); const quote = f => { const s = T.s[f.id]; return s ? (s[1] + 1) / (s[0] + 2) : .5; };
  for (let i = 0, v = 0; l.length < n && v < n * 12; v++) { const f = i < Math.ceil(n * .7) ? r.pick(jung) : r.pick(fs); if (r.n() < quote(f) - .45) continue; const a = f.gen(r); if (da.has(a.f)) continue; da.add(a.f); l.push({ t: 'zahl', f: a.f, r: String(a.r), tipp: a.tipp, s: f.id, name: f.name }); i++; } return l;
}
const aehnlich = (r, wort, l, n) => { const p = l.filter(([w]) => w !== wort); const wert = ([w]) => (w[0] === wort[0] ? 2 : 0) + (w.length === wort.length ? 1 : 0) + (w.at(-1) === wort.at(-1) ? 1 : 0) + r.n() * 1.6; return p.map(x => [x, wert(x)]).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]); };
function lesen(T, r, L, n, neu, leicht) {
  const mit = L.worte.filter(w => w[1]); if (mit.length < 6) return []; const w = karten(T, r, mit, x => 'w' + x[0], n, neu); const l = w.map(([wort, bild], i) => {
    if (i % 3 === 2) return { t: 'wort', karte: 'w' + wort, bild, r: wort, wahl: r.shuffle([wort, ...aehnlich(r, wort, L.worte, 2).map(x => x[0])]) };
    return { t: 'lies', karte: 'w' + wort, wort, r: bild, wahl: r.shuffle([bild, ...aehnlich(r, wort, mit, leicht ? 2 : 3).map(x => x[1])]) }; });
  if (L.saetze.length) l.push({ t: 'satz', satz: r.pick(L.saetze.slice(-60)) }); return l;
}
/** Stellt eine Runde zusammen: 12 bis 14 kurze Karten */
export function baueRunde(kind, merk, saat) {
  const T = tr(kind), so = standort(kind), r = zufall(saat ?? (tagNr(heute()) * 131 + T.n * 17 + T.h)); const fs = fertigkeiten(kind); const L = lesbar(kind);
  if (so.k === 1) { const w = lesen(T, r, L, fs.length ? 6 : 10, 4, L.worte.length < 60); return [...w, ...rechnen(T, r, fs, w.length ? 6 : 12)]; }
  const malOk = fs.some(f => ['kernaufgaben', 'einmaleins', 'einmaleins-ableiten'].includes(f.id)); const kern = !fs.some(f => f.id === 'einmaleins'); const ohne = fs.filter(f => !['kernaufgaben', 'einmaleins', 'einmaleins-ableiten'].includes(f.id));
  const m = malOk ? karten(T, r, kern ? MAL.filter(KERN) : MAL, ([a, b]) => malKarte(a, b), so.k === 4 ? 4 : 6, 3).map(([x, y]) => { const [a, b] = r.chance(.5) ? [x, y] : [y, x]; const um = !kern && r.chance(.3); return um ? { t: 'zahl', karte: malKarte(a, b), f: `${a * b} : ${a} = __`, r: String(b), tipp: `Welche Zahl mal ${a} ergibt ${a * b}?`, name: 'Einmaleins' } : { t: 'zahl', karte: malKarte(a, b), f: `${a} · ${b} = __`, r: String(a * b), tipp: a === b ? `Eine Quadrataufgabe. ${TRICK(a, b)}` : TRICK(a, b), name: 'Einmaleins' }; }) : [];
  const mw = merk?.length ? karten(T, r, merk, x => 'x' + x[0], 4, 2).map(([wort, tipp]) => ({ t: 'merk', karte: 'x' + wort, wort, r: wort, tipp })) : so.k === 2 ? lesen(T, r, L, 4, 3) : [];
  return [...m, ...rechnen(T, r, ohne, 12 - m.length - mw.length), ...mw];
}

// ---------- Ergebnis ----------
/** e: [{karte, s, ok}] mit ok = beim ersten Versuch gewusst */
export function trainingFertig(id, e, k) {
  let aus; const T0 = (tagNr(heute())); aender(id, kind => {
    const T = tr(kind); T.k = { ...T.k }; T.s = { ...T.s }; const erst = T.d !== heute(); const vor = T.h; let plus = 0; const glanz = f => (f >= 1) + (f >= 4);
    for (const x of e) { if (x.karte) { const [f, d] = T.k[x.karte] || [0, 0]; const n = x.ok ? Math.min(5, d === T0 && f ? f : f + 1) : 0; plus += Math.max(0, glanz(n) - glanz(f)); T.k[x.karte] = [n, T0]; } else if (x.s) { const [n, r] = T.s[x.s] || [0, 0]; const q = r + (x.ok ? 1 : 0); if (q > r && q % 5 === 0 && q <= 60) plus++; T.s[x.s] = [n + 1, q]; } }
    if (erst) { T.n++; T.d = heute(); } T.h = vor + (erst ? Math.max(2, plus) : plus); const a = bildAn(vor), b = bildAn(T.h); const fertig = b.nr - a.nr; const sterne = erst ? 10 : 3; kind.sterne += sterne; kind.sterneGesamt += sterne; if (fertig) kind.chips = Math.max(kind.chips, Math.min(9, kind.chips + 1)); kind.tr = T; aus = { vor, nach: T.h, sterne, chip: fertig > 0, erst, tage: T.n };
  });
  const lese = e.filter(x => /^[wx]/.test(x.karte || '')), mathe = e.filter(x => x.s || /^m/.test(x.karte || '')); if (lese.length) merkeAufgaben(id, 'deutsch', null, lese.length, lese.filter(x => x.ok).length); if (mathe.length) merkeAufgaben(id, 'mathe', null, mathe.length, mathe.filter(x => x.ok).length); return aus;
}
export const heuteTrainiert = kind => kind.tr?.d === heute();
/** Für den Elternbereich: was sitzt, was wackelt */
export function trainingStand(kind) {
  const T = tr(kind); const f = p => Object.entries(T.k).filter(([k]) => k[0] === p); const sicher = l => l.filter(([, [x]]) => x >= 2).length; const m = f('m');
  return { tage: T.n, zuletzt: T.d || null, worte: { gelesen: f('w').filter(([, [x]]) => x >= 1).length, sicher: sicher(f('w')) }, merkwoerter: { sicher: sicher(f('x')), geuebt: f('x').length }, einmaleins: { sicher: sicher(m), geuebt: m.length, von: MAL.length, wackelt: m.filter(([, [x]]) => x === 0).map(([k]) => k.slice(1).replace('-', ' · ')).slice(0, 5) }, fertigkeiten: BLITZ.filter(b => T.s[b.id]?.[0] >= 5).map(b => ({ name: b.name, n: T.s[b.id][0], quote: T.s[b.id][1] / T.s[b.id][0] })) };
}
export const malFach = (kind, a, b) => tr(kind).k[malKarte(a, b)]?.[0] ?? -1; export const lichterVon = kind => tr(kind).h;

// ---------- Sternbilder: Punkte (0–100 × 0–72) und Linien. Jede gelernte Karte zündet einen Stern an. ----------
export const STERNBILDER = [
  { name: 'Haus', p: [[26, 64], [26, 34], [50, 12], [74, 34], [74, 64], [44, 64], [44, 46], [56, 46], [56, 64]], l: '0-1-2-3-4-8-7-6-5-0,1-3' },
  { name: 'Fisch', p: [[18, 36], [34, 20], [54, 18], [70, 32], [86, 18], [84, 52], [70, 40], [54, 54], [34, 52], [32, 33]], l: '0-1-2-3-4-5-6-7-8-0' },
  { name: 'Tanne', p: [[50, 6], [36, 24], [43, 24], [28, 42], [40, 42], [20, 58], [46, 58], [46, 68], [54, 68], [54, 58], [80, 58], [60, 42], [72, 42], [57, 24], [64, 24]], l: '0-1-2-3-4-5-6-7-8-9-10-11-12-13-14-0' },
  { name: 'Herz', p: [[50, 66], [28, 46], [18, 28], [24, 12], [38, 9], [50, 21], [62, 9], [76, 12], [82, 28], [72, 46]], l: '0-1-2-3-4-5-6-7-8-9-0' },
  { name: 'Boot', p: [[16, 48], [30, 64], [70, 64], [84, 48], [50, 48], [50, 8], [76, 40], [44, 16], [26, 40], [44, 40]], l: '0-1-2-3-0,4-5-6-4,7-8-9-7' },
  { name: 'Katze', p: [[28, 28], [28, 8], [42, 18], [58, 18], [72, 8], [72, 28], [68, 48], [50, 58], [32, 48], [41, 32], [59, 32], [50, 42]], l: '0-1-2-3-4-5-6-7-8-0' },
  { name: 'Krone', p: [[20, 60], [14, 20], [32, 38], [50, 10], [68, 38], [86, 20], [80, 60], [50, 52], [34, 53], [66, 53]], l: '0-1-2-3-4-5-6-0' },
  { name: 'Schmetterling', p: [[50, 18], [50, 56], [34, 8], [14, 14], [18, 34], [28, 52], [40, 60], [66, 8], [86, 14], [82, 34], [72, 52], [60, 60], [42, 4], [58, 4]], l: '0-1,0-2-3-4-1-6-5-4,0-7-8-9-1-11-10-9,0-12,0-13' },
  { name: 'Rakete', p: [[50, 4], [62, 20], [62, 46], [76, 62], [58, 56], [50, 68], [42, 56], [24, 62], [38, 46], [38, 20], [50, 28]], l: '0-1-2-3-4-5-6-7-8-9-0' },
  { name: 'Blume', p: [[50, 24], [50, 8], [66, 14], [68, 30], [56, 40], [44, 40], [32, 30], [34, 14], [50, 68], [66, 52], [36, 54]], l: '0-1,0-2,0-3,0-4,0-5,0-6,0-7,1-2-3-4-5-6-7-1,0-8,8-9,8-10' },
  { name: 'Schnecke', p: [[14, 60], [84, 60], [88, 40], [80, 26], [92, 24], [74, 44], [66, 58], [66, 36], [52, 20], [34, 24], [26, 42], [36, 56], [50, 52], [54, 40], [44, 34]], l: '0-1-2-3,2-4,2-5-6,6-7-8-9-10-11-12-13-14' },
  { name: 'Drachen', p: [[56, 6], [78, 24], [48, 52], [34, 22], [36, 60], [44, 66], [26, 64], [20, 56], [16, 68]], l: '0-1-2-3-0,0-2,1-3,2-5-4-6-7-8' },
  { name: 'Eule', p: [[30, 8], [40, 16], [60, 16], [70, 8], [76, 34], [66, 60], [50, 66], [34, 60], [24, 34], [41, 28], [59, 28], [50, 38]], l: '0-1-2-3-4-5-6-7-8-0,9-11-10' },
  { name: 'Schlüssel', p: [[14, 30], [22, 16], [36, 16], [44, 30], [36, 44], [22, 44], [84, 30], [84, 44], [74, 30], [74, 40], [64, 30]], l: '0-1-2-3-4-5-0,3-10-8-6-7,8-9' },
  { name: 'Eiskristall', p: [[50, 36], [50, 6], [76, 21], [76, 51], [50, 66], [24, 51], [24, 21], [44, 12], [56, 12], [44, 60], [56, 60]], l: '0-1,0-2,0-3,0-4,0-5,0-6,7-1-8,9-4-10' },
  { name: 'Großer Wagen', p: [[12, 22], [28, 18], [40, 28], [54, 34], [58, 54], [84, 54], [86, 32]], l: '0-1-2-3-4-5-6-3' },
].map(b => ({ ...b, l: b.l.split(',').flatMap(z => { const q = z.split('-').map(Number); return q.slice(1).map((x, i) => [q[i], x]); }) }));
const SUMME = STERNBILDER.reduce((a, b) => a + b.p.length, 0);
/** Zu wie vielen Lichtern gehört welches Bild: { nr: fertige Bilder, bild, an: Sterne im angefangenen Bild } */
export function bildAn(h) { const rund = Math.floor(h / SUMME); let rest = h - rund * SUMME, i = 0; while (rest >= STERNBILDER[i].p.length) { rest -= STERNBILDER[i].p.length; i++; } return { nr: rund * STERNBILDER.length + i, i, bild: STERNBILDER[i], an: rest }; }
