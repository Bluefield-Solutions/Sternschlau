// Arbeitsblätter: Welche Aufgaben passen auf Papier, wie lautet dort der Arbeitsauftrag, wie entsteht ein Blatt?
import { bereite, punkte } from './aufgabe.js';
import { stelleProbe } from './probe.js';
import { waehleRunde } from './runde.js';
import { zufall } from './zufall.js';

/** Aufgaben mit Ton, mit Dingen zum Schieben oder mit einem nur gesprochenen Teil gehen nicht auf Papier. */
const NIE = ['nachspielen', 'hinstellen', 'wiegen', 'klatschen', 'sprechen'];
export function druckbar(a) {
  if (a.ton || a.hoer || a.hoerEn || a.sagEn || NIE.includes(a.t)) return false; if (a.t === 'diktat') return true; const f = String(a.f || '');
  if (a.sag && [...a.sag.matchAll(/„([^“]+)“/g)].some(m => !f.replace(/\*/g, '').includes(m[1])) && /welche|hörst/i.test(f)) return false;
  if ([].concat(a.vis || []).some(v => v?.v === 'fleck')) return false; return !/\b(Tippe auf „|Bildschirm oben|Knopf „)/.test(f);
}
const passt = roh => (roh.gen ? [3, 77, 911].every(s => druckbar(roh.gen(zufall(s)))) : druckbar(roh));

/** Arbeitsauftrag für Papier: tippen → einkreisen, ziehen → schreiben … */
export function papierText(a) {
  let f = String(a.f || ({ diktat: 'Lass dir den Text vorlesen und schreibe ihn auf.', spur: 'Schreibe nach.' }[a.t] || ''));
  if (a.t === 'diktat') return a.w.length > 24 ? 'Lass dir den Text vorlesen und schreibe ihn auf.' : 'Lass dir das Wort vorlesen und schreibe es auf.';
  if (a.t === 'spur') return 'Fahre nach und schreibe weiter.';
  if (['markieren', 'wahl', 'mehrfach', 'gitter'].includes(a.t)) f = a.t === 'gitter' ? f.replace(/\bTippe ((?:[^.!?]|\d\.)*?) an\b/g, 'Male $1 aus').replace(/\btippe ((?:[^.!?]|\d\.)*?) an\b/g, 'male $1 aus') : f.replace(/\bTippe ((?:[^.!?]|\d\.)*?) an\b/g, 'Kreise $1 ein').replace(/\btippe ((?:[^.!?]|\d\.)*?) an\b/g, 'kreise $1 ein');
  if (a.t === 'markieren') f = f.replace(/\bTippe an, was /g, 'Kreise ein, was ').replace(/\bTippe an:/g, 'Kreise ein:').replace(/\btippe an\b/g, 'kreise ein');
  if (a.t === 'beschriften') f = f.replace(/\bZieh(e)? sie zum Bild\b/g, 'Schreibe sie zu den Zahlen').replace(/\bZieh(e)? die (Wörter|Namen|Begriffe) [^.!?]*/g, 'Schreibe die passenden $2 zu den Zahlen').replace(/\bzieh(e)? die (Wörter|Namen|Begriffe) [^.!?]*/g, 'schreibe die passenden $2 zu den Zahlen');
  if (a.t === 'strahl') f = f.replace(/\bTippe auf\b/g, 'Kreise am Zahlenstrahl ein:').replace(/\bTippe\b/g, 'Zeige mit einem Pfeil:');
  if (a.t === 'uhr') f = f.replace(/\bStelle die Uhr auf\b/g, 'Zeichne die Zeiger ein:').replace(/\bStelle die (Uhr|[A-ZÄÖÜ][a-zäöü]*uhr)\b/g, 'Zeichne die Zeiger ein').replace(/\bStelle sie\b/g, 'Zeichne sie');
  if (a.t === 'geld') f = f.replace(/\bLege\b/g, 'Zeichne Münzen und Scheine:').replace(/\blege\b/g, 'zeichne');
  if (a.t === 'einstellen') f = f.replace(/\bStelle\b((?:[^.!?]|\d\.)*?) ein\b/g, 'Male$1 ein').replace(/\bSchiebe\b[^.!?]*[.!?]?/g, 'Male ein.');
  if (['eingabe', 'luecke', 'schreiben', 'rechnen'].includes(a.t)) f = f.replace(/\bTippe ((?:[^.!?]|\d\.)*?) ab\b/g, 'Schreibe $1 ab').replace(/\btippe ((?:[^.!?]|\d\.)*?) ab\b/g, 'schreibe $1 ab').replace(/\bTippe ((?:[^.!?]|\d\.)*?) ein\b/g, 'Schreibe $1 auf').replace(/\bTippe\b/g, 'Schreibe').replace(/\btippe\b/g, 'schreibe');
  return f;
}

/** Übungsblatt: stufe 0 = alle Stufen gemischt */
export function baueBlatt(inhalt, kap, { stufe = 0, n = 8, seed = 1 } = {}) {
  const l = inhalt.ueben.map(x => (passt(x) ? (stufe ? x : { ...x, s: x.gen || !['bewegen', 'zeichnen'].includes(x.t) ? 1 : 9 }) : { t: 'wahl', s: 9 }));
  const wahl = waehleRunde({ ueben: l }, stufe || 1, {}, n, seed); const r = wahl.map(({ i, s }) => ({ st: inhalt.ueben[i].s || 1, i, s })).sort((a, b) => a.st - b.st);
  return r.map(({ i, s }) => { const a = bereite(inhalt.ueben[i], s, kap.fach); return { ...a, punkte: punkte(a) }; });
}
export function bauePapierprobe(inhalt, kap, { dauer, seed }) {
  const x = { probe: inhalt.probe.filter(passt) }; const p = stelleProbe(x, kap, { dauer, seed });
  return p.teile.map(t => { const a = bereite(x.probe[t.i], t.s, kap.fach); return { ...a, punkte: punkte(a) }; });
}
/** Reichen die druckbaren Aufgaben? */
export const blattMoeglich = inhalt => ({ ueben: inhalt.ueben.filter(passt).length, probe: inhalt.probe.filter(passt).length });
