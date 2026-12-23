// Schnittstelle zwischen App und Spielen (Beschreibung: spec/SPIELE2.md)
import { ausgang, klang, musikstueck, starteAudio, toene } from './audio.js';
import { sprich } from './sprache.js';
import { bildElement } from './pakete.js'; import { grafikFuer } from './geraet.js';
export const STUFEN = 10;
/** Spielstand eines Spiels: n = wie oft gespielt, stufe = höchste erreichte Stufe, funde = Zahl der Fundstücke */
export const spielstand = (kind, id) => { const x = { n: 0, stufe: 1, funde: 0, ...(kind.spiele?.[id] || {}) }; if (!Array.isArray(x.meister)) delete x.meister; return x; };
/** merk: kleine Daten eines Spiels von Runde zu Runde (z. B. Geist der Bestfahrt), ende({merk}) speichert sie, höchstens 6.000 Zeichen als JSON. */
export function spielApi({ kind, id, leicht, figur, figurBild, ruhig, ton, vorlesen, stufe, ende }) {
  const st = spielstand(kind, id); const ac = ton ? starteAudio() : null;
  return { leicht, figur, figurBild, bild: bildElement, ruhig, vorlesen, rekord: kind.rekorde?.[id] || 0, merk: st.merk || null, nr: st.n + 1, stufe: stufe || st.stufe, neueStufe: (stufe || st.stufe) === st.stufe,
    grafik: grafikFuer(id), ton: klang, toene, musikstueck, audio: ac, ausgang: ac ? ausgang() : null, sag: t => { if (vorlesen && t) sprich(t).catch(() => {}); }, ende };
}
