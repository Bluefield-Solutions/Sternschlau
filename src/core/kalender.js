// Schuljahr, Etappen und Ferien in Bayern. Eine Etappe entspricht einem Abschnitt des Schuljahres (siehe art/landschaft.js).
import { JAHRE } from './ferien.js';

const MONAT_ETAPPE = { 9: 1, 10: 2, 11: 3, 12: 4, 1: 5, 2: 6, 3: 7, 4: 8, 5: 9, 6: 9, 7: 10, 8: 10 };
const ETAPPE_MONAT = [0, 9, 10, 11, 12, 1, 2, 3, 4, 5, 7];
export const MONATE = ['', 'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
export const TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

export const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const ausIso = s => { const [j, m, t] = s.split('-').map(Number); return new Date(j, m - 1, t, 12); };
let fest = null;
export const setzeDatum = s => { fest = s ? ausIso(s) : null; };
export const jetzt = () => (fest ? new Date(fest) : new Date());
export const heute = () => iso(jetzt());
export const plusTage = (s, n) => { const d = ausIso(s); d.setDate(d.getDate() + n); return iso(d); };
export const tageBis = (a, b) => Math.round((ausIso(b) - ausIso(a)) / 864e5);
export const schoen = (s, mitJahr = false) => { const d = ausIso(s); return `${d.getDate()}. ${MONATE[d.getMonth() + 1]}${mitJahr ? ' ' + d.getFullYear() : ''}`; };

/** Schuljahr mit Rückfallregeln für Jahre, deren Ferien noch nicht hinterlegt sind. */
export function jahr(j) {
  if (JAHRE[j]) return JAHRE[j];
  const s = new Date(j, 8, 1, 12); while (s.getDay() !== 2 || s.getDate() < 8) s.setDate(s.getDate() + 1);
  return { start: iso(s), ende: `${j + 1}-07-31`, ferien: [['Weihnachtsferien', `${j}-12-24`, `${j + 1}-01-07`]], frei: [], geschaetzt: true };
}
export function schuljahr(s = heute()) { const j = +s.slice(0, 4); return s >= jahr(j).start ? j : j - 1; }
export function etappe(s = heute()) {
  const j = schuljahr(s), m = +s.slice(5, 7);
  if (m === 9 && s < jahr(+s.slice(0, 4)).start) return { j, b: 10 };
  return { j, b: MONAT_ETAPPE[m] };
}
export function ferienAm(s = heute()) {
  const j = schuljahr(s); const f = jahr(j).ferien.find(([, a, b]) => s >= a && s <= b);
  if (f) return f[0];
  if (s > jahr(j).ende) return 'Sommerferien';
  return null;
}
export const freiAm = s => jahr(schuljahr(s)).frei.find(x => x[1] === s)?.[0] || null;
/** Erster Schultag einer Etappe b im Schuljahr j */
export function etappenStart(j, b) {
  if (b === 1) return jahr(j).start;
  const m = ETAPPE_MONAT[b]; let s = `${m >= 9 ? j : j + 1}-${String(m).padStart(2, '0')}-01`;
  for (let i = 0; i < 40; i++) { const t = ausIso(s).getDay(); if (t && t < 6 && !ferienAm(s) && !freiAm(s)) break; s = plusTage(s, 1); }
  return s;
}
export function etappenEnde(j, b) {
  if (b === 10) return jahr(j).ende;
  const n = b + 1, m = ETAPPE_MONAT[n]; return plusTage(`${m >= 9 ? j : j + 1}-${String(m).padStart(2, '0')}-01`, -1);
}
export function naechsteFerien(s = heute()) {
  for (const j of [schuljahr(s), schuljahr(s) + 1]) for (const [n, a, b] of jahr(j).ferien) if (a > s) return { name: n, von: a, bis: b, tage: tageBis(s, a) };
  return null;
}
export function termine(j) { const x = jahr(j); return { zwischenzeugnis: x.zz, uebertritt: x.uz, jahreszeugnis: x.jz }; }
/** Fortschritt innerhalb des Schuljahres 0–1 (für den Heute-Zeiger) */
export function anteilJahr(s = heute()) { const x = jahr(schuljahr(s)); return Math.min(1, Math.max(0, tageBis(x.start, s) / tageBis(x.start, x.ende))); }
