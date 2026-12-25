// Der Lernweg: welche Kapitel gehören wohin, was ist offen, was ist als Nächstes dran?
import { PLAN, KERN } from '../content/plan.js';
import { aenderEltern, stand } from './speicher.js';
import { ausIso, etappe, etappenStart, ferienAm, heute, jahr, plusTage, schuljahr, tageBis } from './kalender.js';
import { ETAPPEN } from '../art/landschaft.js';
import { nachBuch } from './buecher.js';

export const pos = (k, b) => (k - 1) * 10 + b;
export const vonPos = p => ({ k: Math.floor((p - 1) / 10) + 1, b: ((p - 1) % 10) + 1 });

/** Wo steht das Kind laut Schulkalender? */
export function standort(kind, tag = heute()) {
  const e = etappe(tag); let k = kind.klasse0 + (e.j - kind.jahr0) + (kind.versatz || 0);
  if (k > 4) return { k: 4, b: 10, pos: 40, j: e.j, fertig: true };
  if (k < 1) return { k: 1, b: 1, pos: 1, j: e.j, vorher: true };
  return { k, b: e.b, pos: pos(k, e.b), j: e.j };
}
export const schuljahrVon = (kind, k) => kind.jahr0 + (k - kind.klasse0) - (kind.versatz || 0);
/** Gewählter Religionszweig: k katholisch, e evangelisch, t Ethik oder null (noch nicht gewählt, dann keine Religionskapitel). */
export const zweigVon = kind => stand().eltern.zweig[kind.id] || null;

/** Gilt „ist gerade dran“ noch? Der Eintrag merkt sich den Abschnitt, in dem er gesetzt wurde, und gilt dort und im nächsten. */
export function dranGilt(kind, id, s = standort(kind)) {
  const d = kind.dran[id]; if (!d) return false; if (d === 1) { const p = kapitel(id); return !!p && pos(p.k, p.b) >= s.pos - 1; } return Math.abs(s.pos - d) <= 1;
}
const cache = {};
/** Alle Kapitel des Kindes, sortiert. Berücksichtigt Religionszweig, Verschiebungen, Vorsprung oder Rückstand der Klasse (takt) und holt, was gerade in der Schule dran ist, in den laufenden Abschnitt. */
export function kapitelListe(kind) {
  const z = zweigVon(kind), s = standort(kind); const schl = [z, s.pos, s.j, JSON.stringify([kind.verschoben, kind.frei, kind.takt, kind.taktJahr, kind.schule, kind.dran])].join('|');
  if (cache[kind.id]?.schl === schl) return cache[kind.id].liste; const takt = kind.taktJahr === s.j ? kind.takt : {};
  const l = PLAN.filter(p => (p.fach !== 'religion' || (z && (!p.z || p.z.includes(z)))) && (!p.eltern || kind.frei[p.id] === 1)).map(p => {
    const heim = pos(p.k, p.b), v = kind.verschoben[p.id]; const n = p.k === s.k && !kind.schule[p.id] ? takt[p.fach] || 0 : 0;
    const plan = v || (n ? pos(p.k, Math.min(10, Math.max(1, p.b - n))) : heim); const q = dranGilt(kind, p.id, s) ? s.pos : plan;
    return { ...p, ...vonPos(q), pos: q, verlegt: q !== heim, geholt: q !== plan, klasse: p.k };
  });
  l.sort((a, b) => a.pos - b.pos || a.nr - b.nr); cache[kind.id] = { schl, liste: l }; return l;
}
export const kapitel = id => PLAN.find(p => p.id === id);
export const inEtappe = (kind, p) => kapitelListe(kind).filter(x => x.pos === p);

/** Übungsstufen dieses Kindes: 1 leicht, 2 mittel, 3 knifflig. Ohne Auswahl der Eltern entfällt die leichte Stufe in der 1. Klasse (Wunsch nach dem ersten Kindertest, 25.12.2026). */
export const niveauVon = kind => stand().eltern.niveauJe?.[kind.id] ?? (kind.klasse0 <= 1 ? 2 : 1);
export const stufenVon = kind => (niveauVon(kind) === 2 ? [2, 3] : [1, 2, 3]);
export const STUFENNAME = ['', 'leicht', 'mittel', 'knifflig'];
/** schule = „hatten wir schon“: offen zum Wiederholen, aber ohne Krone, Prozente und Belohnung. */
export function kapStand(kind, id) {
  const k = kind.kap[id] || {}; const u = [0, 1, 2].map(i => k.u?.[i] || 0); const pr = k.p || []; const schule = !!kind.schule[id];
  const best = pr.length ? Math.min(...pr.map(x => x.note)) : 0; const bestanden = pr.some(x => x.note <= 4);
  const stufen = stufenVon(kind), fertig = stufen.filter(s => u[s - 1] > 0).length; const geschafft = !!k.lf && stufen.slice(0, 2).every(s => u[s - 1] > 0);
  const prozent = Math.round((k.lf ? 20 : 0) + fertig * (60 / stufen.length) + (bestanden ? 20 : 0));
  return { lf: !!k.lf, l: k.l || 0, u, stufen, schwach: Math.min(...stufen.map(s => u[s - 1])), proben: pr, best, bestanden, geschafft, geuebt: geschafft && fertig === stufen.length, gemeistert: geschafft && bestanden, prozent, schule, probeOffen: geschafft || schule || !!stand().eltern.freieGaenge, begonnen: prozent > 0 || (k.l || 0) > 0, zuletzt: k.z || 0 };
}
/** Kernfächer einer Etappe vollständig gelernt? Was die Klasse schon hatte, hält nicht auf, löst allein aber keine Feier aus. */
export function etappeFertig(kind, p) { const l = inEtappe(kind, p).filter(x => KERN.includes(x.fach) && !x.zusatz).map(x => kapStand(kind, x.id)); return l.some(s => s.geschafft) && l.every(s => s.geschafft || s.schule); }
export function etappeProzent(kind, p) { const l = inEtappe(kind, p).map(x => kapStand(kind, x.id)).filter(s => !s.schule || s.begonnen); return l.length ? Math.round(l.reduce((s, x) => s + x.prozent, 0) / l.length) : 0; }

const VORLAUF = 14;
/** Offen, bald oder gesperrt? */
export function etappenZustand(kind, p, tag = heute()) {
  const s = standort(kind, tag); if (stand().eltern.freieGaenge) return { offen: true, art: p === s.pos ? 'jetzt' : p < s.pos ? 'frueher' : 'spaeter' };
  if (p < s.pos) return { offen: true, art: 'frueher' }; if (p === s.pos) return { offen: true, art: 'jetzt' };
  const { k, b } = vonPos(p); const ab = etappenStart(schuljahrVon(kind, k), b); const tage = tageBis(tag, ab);
  if (p === s.pos + 1 && (tage <= VORLAUF || etappeFertig(kind, s.pos))) return { offen: true, art: 'gleich', ab, tage, vorgezogen: tage > VORLAUF };
  return { offen: false, art: 'spaeter', ab, tage, naechste: p === s.pos + 1 };
}
export function kapOffen(kind, kap, tag) { return !!kind.dran[kap.id] || (!!kind.schule[kap.id] || kind.frei[kap.id] === 1) && !kap.eltern || kind.plan?.kap === kap.id && kind.plan.datum >= heute() || etappenZustand(kind, kap.pos ?? pos(kap.k, kap.b), tag).offen; }

// ---------- Buchstaben der ersten Klasse ----------
const LESEN = 'k1-deutsch-woerter-lesen', SILBEN = 'k1-deutsch-silben';
/** Die acht Buchstabengruppen, wie die Kapitel sie üben: [{id, b, l:['M','A',…]}] */
export const REIHEN = PLAN.filter(p => /^k1-deutsch-buchstaben-\d$/.test(p.id)).map(p => ({ id: p.id, b: p.b, l: p.titel.split(/,\s*/) }));
const kennt = (kind, r) => r.l.every(x => kind.buchstaben.includes(x)) || !!kind.schule[r.id] || kapStand(kind, r.id).geschafft;
/** Was fehlt noch, bevor das Kapitel sinnvoll ist? „Wörter lesen“ braucht die ersten vier Buchstabengruppen. */
export const fehltVor = (kind, id) => (id === LESEN ? REIHEN.slice(0, 4).filter(r => !kennt(kind, r)).map(r => r.id) : []);
const angefangen = (kind, id) => { const r = REIHEN.find(x => x.id === id); if (!r || kind.schule[id]) return false; const n = r.l.filter(x => kind.buchstaben.includes(x)).length; return n > 0 && n < r.l.length; };

// ---------- Eintragen, was in der Schule dran ist ----------
/** Maßgeblicher Abschnitt: heute oder, in den Ferien, der letzte Schultag davor. In den Sommerferien der Anfang der neuen Klasse. */
export function bezug(kind, tag = heute()) {
  let t = tag; const f = ferienAm(tag); const s = standort(kind, tag);
  if (f === 'Sommerferien' || tag < jahr(schuljahr(tag)).start) return s.k >= 4 ? { k: 4, b: 10, tag: 15 } : { k: s.vorher ? 1 : s.k + 1, b: 1, tag: 15, neu: true };
  for (let i = 0; i < 20 && ferienAm(t); i++) t = plusTage(t, -1); const e = etappe(t); return { k: s.k, b: e.b, tag: ausIso(t).getDate() };
}
/** Wahrscheinliches Kapitel eines Fachs: erstes des laufenden Abschnitts, in der ersten Woche des Monats das letzte des vorigen. */
export function vorschlagStoff(kind, fach) {
  const s = standort(kind), r = bezug(kind); const l = PLAN.filter(p => p.k === r.k && p.fach === fach && !p.eltern); const da = l.find(p => dranGilt(kind, p.id, s)); if (da) return da.id;
  const vor = l.filter(p => p.b < r.b).at(-1), jetzt = l.find(p => p.b === r.b); return ((r.tag <= 7 && vor) || jetzt || vor || l[0]).id;
}
export function vorschlagBuchstaben(kind) { if (kind.buchstaben.length) return [...kind.buchstaben]; const r = bezug(kind); return r.k > 1 ? REIHEN.flatMap(x => x.l) : REIHEN.filter(x => x.b < r.b || (x.b === r.b && r.tag >= 15)).flatMap(x => x.l); }
/** Vorsprung (+) oder Rückstand (−) gegenüber dem Plan, in Abschnitten. In der ersten Monatswoche zählt der vorige Abschnitt noch als pünktlich. */
const taktFuer = (b, r) => { const n = b - r.b; return n === -1 && r.tag <= 7 ? 0 : n; };
function setzeTakt(k, fach, b) { const s = standort(k); k.takt = { ...(k.taktJahr === s.j ? k.takt : {}), [fach]: taktFuer(b, bezug(k)) }; k.taktJahr = s.j; }
const ohneDran = (k, fach) => { k.dran = Object.fromEntries(Object.entries(k.dran).filter(([i]) => kapitel(i)?.fach !== fach)); };
/** Hefte des Mathebuchs haben eine eigene Reihenfolge: „hatten wir schon“ gilt nur für das, was im Buch davor liegt. Der Rest folgt dem Kalender. */
function dranNachBuch(k, p, { schon, bereich }) {
  const s = standort(k); k.dran = Object.fromEntries(Object.entries(k.dran).filter(([i]) => kapitel(i)?.fach !== p.fach || (!bereich.includes(i) && dranGilt(k, i, s)))); k.schule = { ...k.schule }; k.verschoben = { ...k.verschoben };
  for (const i of bereich) if (schon.includes(i)) k.schule[i] ||= 1; else if (k.schule[i] === 1) delete k.schule[i];
  delete k.schule[p.id]; delete k.verschoben[p.id]; k.dran[p.id] = Math.max(2, s.pos); k.takt = { ...(k.taktJahr === s.j ? k.takt : {}), [p.fach]: 0 }; k.taktJahr = s.j; k.bestaetigt = { ...k.bestaetigt, [p.fach]: heute() };
}
export const setzeBuch = (id, art, b) => aenderEltern(id, k => { k.buch = { ...k.buch, [art]: b }; });
/** Dieses Kapitel ist gerade in der Schule dran. In Deutsch, Mathe und HSU gelten frühere Kapitel als „hatten wir schon“, und das ganze Fach rückt mit. */
export function setzeDran(id, kapId) {
  const p = kapitel(kapId); if (!p) return;
  aenderEltern(id, k => {
    const buch = p.k === bezug(k).k && p.fach === 'mathe' && nachBuch(k, kapId); if (buch) return dranNachBuch(k, p, buch);
    const s = standort(k), r = bezug(k); ohneDran(k, p.fach); k.schule = { ...k.schule }; k.verschoben = { ...k.verschoben }; delete k.schule[p.id]; delete k.verschoben[p.id]; k.dran[p.id] = Math.max(2, s.pos);
    if (KERN.includes(p.fach) && p.k === r.k) {
      for (const q of PLAN) if (q.k === p.k && q.fach === p.fach && q.id !== p.id && !q.eltern) { if (q.nr < p.nr && q.id !== LESEN) k.schule[q.id] ||= 1; else if (k.schule[q.id] === 1) delete k.schule[q.id]; }
      if (p.k === s.k) setzeTakt(k, p.fach, p.b);
    }
    k.bestaetigt = { ...k.bestaetigt, [p.fach]: heute() };
  });
}
/** „Diese Buchstaben hatten wir schon“: Die letzte ganz bekannte Gruppe ist dran (festigen), die übrigen bekannten gelten als „hatten wir schon“. */
export function setzeBuchstaben(id, liste) {
  aenderEltern(id, k => {
    const s = standort(k); k.buchstaben = REIHEN.flatMap(r => r.l).filter(x => liste.includes(x)); const voll = REIHEN.filter(r => r.l.every(x => k.buchstaben.includes(x))); const jetzt = voll.at(-1) || REIHEN[0];
    ohneDran(k, 'deutsch'); k.schule = { ...k.schule }; for (const q of PLAN) if (q.k === 1 && q.fach === 'deutsch' && k.schule[q.id] === 1) delete k.schule[q.id]; for (const r of voll) if (r !== jetzt) k.schule[r.id] ||= 1; delete k.schule[jetzt.id]; if (voll.length) k.schule[SILBEN] ||= 1;
    k.dran[jetzt.id] = Math.max(2, s.pos); if (s.k === 1) setzeTakt(k, 'deutsch', jetzt.b); k.bestaetigt = { ...k.bestaetigt, deutsch: heute() };
  });
}
/** Zurück zum Kalender: „Weiß ich nicht“ im Assistenten */
export function nachKalender(id) { aenderEltern(id, k => { k.takt = {}; k.dran = {}; k.buchstaben = []; k.bestaetigt = {}; k.schule = Object.fromEntries(Object.entries(k.schule).filter(([, w]) => w === 2)); }); }
/** Klasse von Hand wählen. Rückt im September von selbst weiter. Was für die alte Klasse eingetragen war, gilt nicht mehr. */
export function setzeKlasse(id, klasse) { aenderEltern(id, k => { if (standort(k).k === klasse) return; k.klasse0 = klasse; k.jahr0 = schuljahr(); k.versatz = 0; k.takt = {}; k.dran = {}; k.bestaetigt = {}; k.schule = Object.fromEntries(Object.entries(k.schule).filter(([, w]) => w === 2)); }); }
/** Status eines Kapitels im Zeitplan: '' nach Plan | 'dran' | 'frei' jetzt schon öffnen | 'schule' hatten wir schon */
export const kapWahl = (kind, id) => (dranGilt(kind, id) ? 'dran' : kind.schule[id] ? 'schule' : kind.frei[id] === 1 && !kapitel(id)?.eltern ? 'frei' : '');
export function setzeKapWahl(id, kapId, v) {
  if (v === 'dran') return setzeDran(id, kapId); const e = kapitel(kapId)?.eltern;
  aenderEltern(id, k => { k.dran = { ...k.dran }; k.schule = { ...k.schule }; delete k.dran[kapId]; delete k.schule[kapId]; if (!e) { k.frei = { ...k.frei }; delete k.frei[kapId]; if (v === 'frei') k.frei[kapId] = 1; } if (v === 'schule') k.schule[kapId] = 2; });
}

// ---------- Empfehlungen ----------
/** Reihenfolge der sinnvollsten nächsten Schritte. */
export function empfehlungen(kind, tag = heute()) {
  const s = standort(kind, tag); const l = []; const P = kind.plan; const probe = P && P.datum >= tag ? P.kap : null; const nochmal = P?.wie === 'schwer' && tag >= P.ab && tageBis(P.ab, tag) <= 10 ? P.kap : null;
  const wert = x => {
    if (x.id === probe) return 3000; const st = kapStand(kind, x.id); if (x.id === nochmal) return 900; if (st.gemeistert) return -1; const dran = dranGilt(kind, x.id, s);
    // Fertig geübt, nur die Probe fehlt: Das nächste Kapitel geht vor. Nach fünf Tagen Pause kommt es zum Auffrischen, wenn gerade nichts Neues ansteht.
    // Ging die Probe daneben, bleibt es drei Tage oben.
    if (st.geuebt && !st.bestanden && !st.proben.some(p => Date.now() - p.t < 2592e5)) { const ruhe = st.zuletzt ? (Date.now() - st.zuletzt) / 864e5 : 99; return (ruhe >= (st.schwach === 3 ? 14 : 5) ? 45 : 5) + (dran ? 5 : 0) + Math.min(20, ruhe) * .5 - x.nr * .001; }
    // Nie begonnene Kapitel früherer Klassen: kennt das Kind aus der Schule, sie füllen nur Lücken
    if (x.k < s.k && !st.begonnen && !st.schule && !dran) return Math.max(1, 40 - (s.pos - x.pos)) - x.nr * .001;
    if (st.schule && !dran) return Math.max(1, 9 - (s.pos - x.pos)) - x.nr * .001;
    let w = 0; if (dran) w += 1000; else if (angefangen(kind, x.id)) w += 500; if (x.pos === s.pos) w += 300; else if (x.pos === s.pos + 1) w += 60; else w += Math.max(0, 90 - (s.pos - x.pos) * 12);
    if (KERN.includes(x.fach)) w += 60; if (x.zusatz) w -= 100; if (st.begonnen) w += 40; if (st.probeOffen) w += 15; if (st.zuletzt) w -= Math.max(0, 50 - (Date.now() - st.zuletzt) / 36e5); return w - x.nr * .001;
  };
  const vorher = {}; // Wer „Wörter lesen“ noch nicht kann, übt an dieser Stelle die fehlenden Buchstaben
  for (const x of kapitelListe(kind)) {
    if (x.id !== probe && x.id !== nochmal && ((x.pos > s.pos + 1 && !dranGilt(kind, x.id, s)) || x.pos < s.pos - 10 || !kapOffen(kind, x, tag))) continue;
    const w = wert(x); if (w <= 0) continue; const f = x.id === probe ? [] : fehltVor(kind, x.id); if (f.length) vorher[f[0]] = w; else l.push([w, x]);
  }
  for (const e of l) if (vorher[e[1].id] > e[0]) e[0] = vorher[e[1].id];
  return l.sort((a, b) => b[0] - a[0]).map(x => x[1]);
}
/** Nächste Station innerhalb eines Kapitels */
export function naechsteStation(kind, id) {
  const st = kapStand(kind, id); if (!st.lf && !st.schule) return { art: 'lernen' }; const U = st.stufen; for (const s of U.slice(0, 2)) if (!st.u[s - 1]) return { art: 'ueben', stufe: s };
  if (!st.bestanden) return st.u[2] ? { art: 'probe' } : { art: 'ueben', stufe: 3 }; if (!st.u[2]) return { art: 'ueben', stufe: 3 }; const m = U.find(s => st.u[s - 1] === st.schwach); return st.schwach < 3 ? { art: 'ueben', stufe: m } : { art: 'probe' };
}
export const etappenName = p => ETAPPEN[vonPos(p).b - 1].name;
