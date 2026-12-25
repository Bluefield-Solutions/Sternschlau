// Belohnungen, Tagesmission, Fehlerkiste, Lernzeit. Kein Verlust, keine Zufallskäufe: Alles wird durch Lernen verdient.
import { aender, stand } from './speicher.js';
import { heute, plusTage, ausIso, tageBis } from './kalender.js';
import { empfehlungen, kapitel, kapitelListe, naechsteStation, kapStand, standort, stufenVon } from './weg.js';

export const rundenSterne = q => (q >= .9 ? 3 : q >= .7 ? 2 : q >= .45 ? 1 : 0);
export function gibSterne(id, n) { if (n > 0) aender(id, k => { k.sterne += n; k.sterneGesamt += n; }); }
const tag = k => (k.tage[heute()] ??= { a: 0, r: 0, m: 0, f: {} });
/** Zählt gelöste Aufgaben (n Stück, davon r beim ersten Versuch richtig). Wiederholungen direkt nach der Lösung gehören nicht hierher. */
export function merkeAufgaben(id, fach, kap, n, r) { aender(id, k => { const t = tag(k); t.a += n; t.r += r; const f = (t.f[fach] ??= [0, 0]); f[0] += n; f[1] += r; if (kap) { const x = ((t.k ??= {})[kap] ??= [0, 0]); x[0] += n; x[1] += r; } }); }
export const merkeAufgabe = (id, fach, richtig, kap) => merkeAufgaben(id, fach, kap, 1, richtig ? 1 : 0);
export function merkeZeit(id, sek) { aender(id, k => { tag(k).m += sek; }); }
/** Erlaubte Spielzeit am Tag in Minuten, 0 = ohne Grenze. Gespielte Zeit steht in Sekunden unter tage[heute()].sp. */
export const spielzeitVon = (S, id) => S.eltern.spielzeitJe?.[id] ?? S.eltern.spielzeit;
/** So viele Minuten Lernen ergeben eine Minute Spielzeit, 0 = Spielzeit muss nicht verdient werden. */
export const tauschVon = (S, id) => S.eltern.tauschJe?.[id] ?? S.eltern.tausch;
export const zieleVon = (S, id) => S.eltern.zieleJe?.[id] ?? S.eltern.ziele;
/** Unter einer Minute lohnt sich kein Spiel mehr. */
export const SPIEL_MIN = 60;
/** Spielzeit von heute in Sekunden. art: 'frei' = es ist noch welche da, 'lernen' = erst wieder lernen, 'schluss' = Tagesgrenze erreicht. fehlt = so viele Minuten Lernen bis zur nächsten vollen Spielminute. */
export function spielRest(S, id) {
  const t = S.kinder[id]?.tage[heute()] || {}, sp = t.sp || 0, lern = t.m || 0, tausch = tauschVon(S, id), grenze = (spielzeitVon(S, id) || 0) * 60 || Infinity;
  const erlaubt = Math.min(grenze, tausch ? lern / tausch : Infinity), rest = Math.max(0, erlaubt - sp); const art = grenze - sp < SPIEL_MIN ? 'schluss' : rest >= SPIEL_MIN ? 'frei' : 'lernen';
  return { rest, art, grenze, sp, fehlt: art === 'lernen' ? Math.max(1, Math.ceil(((sp + SPIEL_MIN) * tausch - lern) / 60)) : 0 };
}
export function merkeSpiel(id, sek) { if (sek > 0) aender(id, k => { const t = tag(k); t.sp = (t.sp || 0) + sek; }); }
/** Bewahrt die letzten zehn freien Texte auf, damit Eltern sie unter „Ergebnisse“ lesen können. */
export function merkeText(id, kap, frage, text) { aender(id, k => { k.texte = [...(k.texte || []), { t: Date.now(), kap, f: String(frage || '').slice(0, 300), x: String(text || '').slice(0, 3000) }].slice(-10); }); }

/** Abschluss einer Übungsrunde */
export function rundeFertig(id, kap, stufe, quote) {
  const s = rundenSterne(quote); let sticker = false;
  aender(id, k => {
    const q = (k.kap[kap] ??= {}); q.u = [0, 1, 2].map(i => q.u?.[i] || 0); q.u[stufe - 1] = Math.max(q.u[stufe - 1], s); q.z = Date.now();
    if (s >= 2) k.chips = Math.min(9, k.chips + 1); if (s) { const b = s * 3; k.sterne += b; k.sterneGesamt += b; }
    if (!k.sticker[kap] && q.lf && stufenVon(k).slice(0, 2).every(i => q.u[i - 1])) { k.sticker[kap] = heute(); sticker = true; }
  });
  missionTick(id, 'ueben', kap); return { sterne: s, chip: s >= 2, bonus: s * 3, sticker };
}
export function lernenFertig(id, kap) { let neu = false; aender(id, k => { const q = (k.kap[kap] ??= {}); neu = !q.lf; if (neu) q.lt = heute(); q.lf = 1; q.z = Date.now(); if (neu) { k.sterne += 5; k.sterneGesamt += 5; } }); missionTick(id, 'lernen', kap); return neu; }
export const POKAL = { 1: 'gold', 2: 'silber', 3: 'bronze', 4: 'medaille' };
const eigen = (k, kap) => kapitel(kap)?.k === standort(k).k; const pokalVon = (k, kap) => k.pokale.find(p => p.kap === kap); const plusTickets = (k, n) => { k.tickets = Math.min(12, k.tickets + n); }; const plusSterne = (k, n) => { k.sterne += n; k.sterneGesamt += n; };
const VOLL = [0, 40, 30, 22, 15];
/** Was eine Probe einbringt. vor = Note des bisherigen Pokals (9 = noch keiner). Vollen Lohn gibt es nur in der eigenen Klasse und nur, wenn die Note besser ist als bisher. */
function probeLohn(note, vor, eig, bearbeitet = 1) {
  if (note > 4) return bearbeitet >= .5 ? { art: 'durch', tickets: 0, sterne: 10, chip: 1 } : { art: 'leer', tickets: 0, sterne: 0, chip: 0 };
  return eig && note < vor ? { art: 'voll', tickets: note === 1 ? 2 : 1, sterne: VOLL[note], chip: 0 } : { art: 'wieder', tickets: 0, sterne: 5, chip: 0 };
}
/** Was ist beim Bestehen zu holen? 'erst' = Ticket und Pokal, 'besser' = nur mit besserer Note als bisher, 'klein' = 5 Sterne */
export function probeAussicht(kind, kap) { const p = pokalVon(kind, kap); return !eigen(kind, kap) || p?.note === 1 ? 'klein' : p ? 'besser' : 'erst'; }
/** Setzt den einen Pokal des Kapitels neu: bisheriger (oder der vor diesem Heft) gegen das Heft l. */
function setzePokal(k, kap, l, eig) { const da = pokalVon(k, kap); const alt = da && da.t !== l.t ? da : l.vn ? { t: l.vt, kap, note: l.vn } : null; const neu = l.note <= 4 && eig ? { t: l.t, kap, note: l.note } : null; const b = neu && (!alt || neu.note < alt.note) ? neu : alt; k.pokale = k.pokale.filter(p => p.kap !== kap); if (b) k.pokale.push(b); }
/** Probe abgegeben. bearbeitet = Anteil der bearbeiteten Aufgaben: „Durchgehalten“ gibt es ab der Hälfte, nicht fürs leere Blatt. */
export function probeFertig(id, kap, erg, bearbeitet = 1) {
  let lohn = null;
  aender(id, k => {
    const q = (k.kap[kap] ??= {}), eig = eigen(k, kap), alt = pokalVon(k, kap); lohn = probeLohn(erg.note, alt?.note ?? 9, eig, bearbeitet); const l = { ...erg, tk: lohn.tickets, st: lohn.sterne, ...(alt ? { vn: alt.note, vt: alt.t } : {}) };
    q.p = [...(q.p || []), l].slice(-12); q.z = Date.now(); q.alt0 = q.alt || []; q.alt = erg.teile; k.probe = null; plusTickets(k, lohn.tickets); plusSterne(k, lohn.sterne); k.chips = Math.min(9, k.chips + lohn.chip); setzePokal(k, kap, l, eig); if (erg.note <= 4) k.sticker[kap] ??= heute();
  });
  missionTick(id, 'probe', kap); return { ...lohn, besser: lohn.art === 'voll' && !!(stand().kinder[id].kap[kap].p.at(-1).vn) };
}
/** Der Text wurde von Hand bewertet: Note und Punkte ändern sich. Fehlender Lohn kommt dazu, bereits Bekommenes bleibt. */
export function probeNeuBewertet(id, kap, t, pkt, note) {
  aender(id, k => {
    const l = k.kap[kap]?.p?.find(z => z.t === t); if (!l) return; const eig = eigen(k, kap); l.tk ??= l.note === 1 ? 2 : l.note <= 4 ? 1 : 0; l.st ??= VOLL[l.note] || 0; l.pkt = pkt; l.note = note;
    const w = probeLohn(note, l.vn ?? 9, eig); if (w.tickets > l.tk) { plusTickets(k, w.tickets - l.tk); l.tk = w.tickets; } if (note <= 4 && w.sterne > l.st) { plusSterne(k, w.sterne - l.st); l.st = w.sterne; } setzePokal(k, kap, l, eig); if (note <= 4) k.sticker[kap] ??= heute();
  });
}
/** Gibt es fürs Verbessern noch das Ticket? Nur in der eigenen Klasse, solange das Kapitel nicht bestanden ist, einmal je Heft. */
export const ticketOffen = (kind, kap, t) => { const l = kind.kap[kap]?.p?.find(z => z.t === t); return !!l && !l.verb && !l.tk && l.note > 4 && eigen(kind, kap) && !pokalVon(kind, kap); };
/** Alle falschen Aufgaben einer Probe nachgearbeitet: 10 Sterne, dazu das Ticket, falls noch offen. */
export function probeVerbessert(id, kap, t) { const mit = ticketOffen(stand().kinder[id], kap, t); let neu = false; aender(id, k => { const l = k.kap[kap]?.p?.find(z => z.t === t); if (!l || l.verb) return; neu = true; l.verb = 1; plusSterne(k, 10); if (mit) { l.tk = 1; plusTickets(k, 1); } }); return { sterne: neu ? 10 : 0, ticket: neu && mit }; }
// ---------- Fehlerkiste (Wiederholen in wachsenden Abständen) ----------
const ABSTAND = [0, 1, 3, 7];
export function inKiste(id, kap, i, s) { aender(id, k => { const x = k.kiste.find(y => y.k === kap && y.i === i); if (x) { x.s = s; x.b = 0; x.d = heute(); } else { k.kiste.push({ k: kap, i, s, b: 0, d: heute() }); if (k.kiste.length > 80) k.kiste.shift(); } }); }
export const faellig = kind => kind.kiste.filter(x => x.d <= heute());
export function kisteErgebnis(id, kap, i, richtig) { aender(id, k => { const x = k.kiste.find(y => y.k === kap && y.i === i); if (!x) return; if (!richtig) { x.b = 0; x.d = plusTage(heute(), 1); return; } x.b++; if (x.b >= ABSTAND.length) k.kiste = k.kiste.filter(y => y !== x); else x.d = plusTage(heute(), ABSTAND[x.b]); }); }

// ---------- Tagesmission ----------
/** Übungsstufe mit den wenigsten Sternen; bei Gleichstand die schwerere */
const schwach = (kind, id) => { const st = kapStand(kind, id); return [...st.stufen].reverse().find(s => st.u[s - 1] === st.schwach); };
/** Fertig geübt, Probe noch nicht bestanden: das zuletzt geübte Kapitel der eigenen Klasse. Nach einem Versuch erst wieder nach zwei Tagen. */
export function probeReif(kind) { if (kind.plan && kind.plan.datum >= heute()) return null; return kapitelListe(kind).filter(x => { const s = kapStand(kind, x.id); return s.geuebt && !s.bestanden && !s.schule && eigen(kind, x.id) && !s.proben.some(p => Date.now() - p.t < 1728e5); }).sort((a, b) => kapStand(kind, b.id).zuletzt - kapStand(kind, a.id).zuletzt)[0] || null; }
/** Die Tagesaufgaben (Zahl stellen die Eltern ein), morgens festgelegt: jedes Fach nur einmal, höchstens einmal „Entdecken“, solange es genug zu üben gibt. */
export function mission(kind) {
  if (kind.mission?.tag === heute()) return kind.mission;
  // Fertig geübte Kapitel ruhen drei Tage, solange es genug anderes gibt.
  const ruht = x => naechsteStation(kind, x.id).art === 'probe' && Date.now() - kapStand(kind, x.id).zuletzt < 2592e5; const alle = empfehlungen(kind), wach = alle.filter(x => !ruht(x));
  const e = (wach.length >= zieleVon(stand(), kind.id) ? wach : alle).map(x => { const n = naechsteStation(kind, x.id); return { kap: x.id, fach: x.fach, art: n.art === 'probe' ? 'ueben' : n.art, stufe: n.stufe || schwach(kind, x.id) }; }); const w = []; const kiste = faellig(kind).length >= 3; const n = zieleVon(stand(), kind.id);
  while (w.length < (kiste ? n - 1 : n)) { const frei = e.filter(x => !w.some(y => y.kap === x.kap)); const neu = x => !w.some(y => y.fach === x.fach), ueb = x => x.art !== 'lernen' || !w.some(y => y.art === 'lernen'); const x = frei.find(y => neu(y) && ueb(y)) || frei.find(neu) || frei.find(ueb) || frei[0]; if (!x) break; w.push(x); }
  const l = w.map(({ kap, art, stufe }) => ({ kap, art, stufe, ok: 0 })); if (kiste) l.push({ art: 'kiste', ok: 0 }); const m = { tag: heute(), l, fertig: 0 }; aender(kind.id, k => { k.mission = m; }); return m;
}
/** Hakt Tagesziele ab. Alle geschafft: 15 Sterne und ein Chip, bei jeder fünften Tagesmission (k.missionen) dazu ein goldenes Ticket, dann steht k.mission.ticket = 1. */
export function missionTick(id, art, kap) {
  planTick(id, art, kap);
  const k0 = stand().kinder[id]; const m = k0.mission; if (!m || m.tag !== heute() || m.fertig) return;
  const x = m.l.find(y => !y.ok && (y.art === 'kiste' ? art === 'kiste' : art !== 'kiste' && y.kap === kap && (art !== 'lernen' || y.art === 'lernen'))); if (!x) return;
  aender(id, k => { const y = k.mission.l[m.l.indexOf(x)]; y.ok = 1; if (k.mission.l.every(z => z.ok)) { k.mission.fertig = 1; k.mission.feiern = 1; plusSterne(k, 15); k.chips = Math.min(9, k.chips + 1); k.missionen = (k.missionen || 0) + 1; if (k.missionen % 5 === 0) { plusTickets(k, 1); k.mission.ticket = 1; } } });
}
/** Lerntage der laufenden Woche (Montag bis Sonntag) */
export function woche(kind) { const h = heute(); const wt = (ausIso(h).getDay() + 6) % 7; return Array.from({ length: 7 }, (_, i) => { const d = plusTage(h, i - wt); return { d, an: (kind.tage[d]?.a || 0) > 0, heute: d === h }; }); }
export function fachWerte(kind) { const f = {}; for (const t of Object.values(kind.tage)) for (const [n, [a, r]] of Object.entries(t.f || {})) { const x = (f[n] ??= [0, 0]); x[0] += a; x[1] += r; } return f; }
export { kapStand };

// ---------- Kurzplan vor einer Probe ----------
// kind.plan = { t, fach, kap, datum, schritte: [{ art:'lernen'|'ueben'|'kiste'|'erklaeren', kap, stufe?, min, titel, text, tag, ok }] }
// Danach (nur für Eltern): wie:'schwer' und ab: Das Kapitel kommt nach sieben Tagen noch einmal nach vorn.
/** Drei kleine Schritte bis zur Probe. Bei zwei oder mehr Tagen werden sie verteilt, am letzten Tag bleibt es kurz. */
export function bauePlan(kind, kapId, datum) {
  const h = heute(), n = tageBis(h, datum), st = kapStand(kind, kapId), schwer = kind.kiste.filter(x => x.k === kapId).length; const s = (art, min, titel, text, d, x) => ({ art, kap: kapId, min, titel, text, tag: d, ok: 0, ...x });
  const karten = d => s('lernen', 5, st.lf ? 'Karten noch einmal ansehen' : 'Karten ansehen', 'Schau dir die Karten in Ruhe an.', d); const ueb = (nr, d) => { const stufe = st.stufen[nr - 1]; return s('ueben', stufe < 2 ? 7 : 8, ['', 'Eine leichte Runde', 'Eine mittlere Runde', 'Eine knifflige Runde'][stufe], ['', 'Zum Warmwerden.', 'Mit mittleren Aufgaben.', 'Mit kniffligen Aufgaben.'][stufe], d, { stufe }); };
  const kiste = d => s('kiste', 5, 'Knifflige Aufgaben noch einmal', 'Diese Aufgaben waren neulich schwer. Jetzt schaffst du mehr davon.', d); const erkl = d => s('erklaeren', 5, 'Erklär eine Aufgabe', 'Such dir eine Aufgabe aus und erkläre einem Erwachsenen, wie sie geht.', d);
  const l = n <= 1 ? [schwer >= 2 ? kiste(h) : karten(h), ueb(2, h), erkl(h)] : n === 2 ? [st.lf ? ueb(1, h) : karten(h), ueb(2, h), schwer >= 2 ? kiste(plusTage(h, 1)) : erkl(plusTage(h, 1))] : [st.lf ? ueb(1, h) : karten(h), ueb(2, plusTage(datum, -2)), schwer >= 2 ? kiste(plusTage(datum, -1)) : erkl(plusTage(datum, -1))];
  return { t: Date.now(), fach: kapitel(kapId).fach, kap: kapId, datum, schritte: l };
}
/** Was vom Plan heute dran ist, auch Liegengebliebenes. null, wenn keine Probe ansteht. */
export function planHeute(kind) { const p = kind.plan, h = heute(); if (!p || p.datum < h) return null; const l = p.schritte.map((s, i) => ({ ...s, i })); return { kap: p.kap, datum: p.datum, tage: tageBis(h, p.datum), heute: l.filter(s => s.tag <= h && (!s.ok || s.ok === h)), spaeter: l.filter(s => s.tag > h), fertig: l.every(s => s.ok) }; }
/** Hakt einen Schritt ab (für „Erklär eine Aufgabe“ tippt das Kind selbst). */
export function planOk(id, i) { aender(id, k => { if (k.plan?.schritte[i]) k.plan = { ...k.plan, schritte: k.plan.schritte.map((s, n) => (n === i ? { ...s, ok: heute() } : s)) }; }); }
function planTick(id, art, kap) { const p = stand().kinder[id].plan; if (!p || p.datum < heute()) return; const i = p.schritte.findIndex(s => !s.ok && s.art === art && (art === 'kiste' ? !kap || kap === s.kap : s.kap === kap)); if (i >= 0) planOk(id, i); }

// ---------- Wochenüberblick für Eltern ----------
/** Fakten der letzten sieben Tage. Fehlt etwas, bleibt das Feld leer: lieber keine Aussage als eine falsche. */
export function wochenbericht(kind) {
  const bis = heute(), von = plusTage(bis, -6); let lern = 0, spiel = 0, n = 0, aufgaben = 0; const je = {}, zuerst = Object.keys(kind.tage).filter(d => kind.tage[d].a > 0).sort();
  for (let i = 0; i < 7; i++) { const t = kind.tage[plusTage(von, i)]; if (!t) continue; lern += t.m || 0; spiel += t.sp || 0; aufgaben += t.a || 0; if (t.a > 0 || t.m >= 60) n++; for (const [k, [a, r]] of Object.entries(t.k || {})) { const x = (je[k] ??= [0, 0]); x[0] += a; x[1] += r; } }
  const neu = Object.entries(kind.kap).filter(([, q]) => q.lt >= von && q.lt <= bis).map(([k]) => k); const weiter = Object.entries(je).filter(([k, [a]]) => a >= 5 && !neu.includes(k)).sort((a, b) => b[1][0] - a[1][0]).map(([k]) => k);
  const offen = {}; for (const x of kind.kiste) if (!x.b) (offen[x.k] ??= []).push(x); const hakt = Object.entries(offen).filter(([k, l]) => l.length >= 3 && kapitel(k)).sort((a, b) => b[1].length - a[1].length)[0];
  const gut = Object.entries(je).filter(([k, [a, r]]) => a >= 10 && r / a >= .8 && k !== hakt?.[0] && kapitel(k)).sort((a, b) => b[1][1] / b[1][0] - a[1][1] / a[1][0])[0]; const letzter = zuerst.filter(d => d < von).at(-1);
  return { von, bis, tage: n, lern: Math.round(lern / 60), spiel: Math.round(spiel / 60), heuteLern: (kind.tage[bis]?.m || 0) / 60, aufgaben, neu, weiter, gut: gut && { kap: gut[0], a: gut[1][0], r: gut[1][1] }, hakt: hakt && { kap: hakt[0], l: hakt[1] }, nie: !zuerst.length, zuletzt: letzter ? { d: letzter, kap: Object.keys(kind.tage[letzter].k || {})[0] || Object.entries(kind.kap).filter(([, q]) => q.z).sort((a, b) => b[1].z - a[1].z)[0]?.[0] } : null };
}
