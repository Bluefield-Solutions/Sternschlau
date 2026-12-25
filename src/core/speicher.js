// Spielstand: lokal im Browser, zusätzlich (falls verfügbar) im privaten Speicher des Nutzerkontos, dazu Sicherung als Datei.
import { useEffect, useState } from 'preact/hooks';
import { etappe, heute } from './kalender.js';
import { FAMILIE } from './familie.js';
import { APPNAME } from './marke.js';

const SCHLUESSEL = 'sternenpfad-stand', KOPIEN = 'sternenpfad-kopien';
export const FASSUNG = 2;
export const KINDER = FAMILIE.map(k => k.id); const [K1, K2] = KINDER; const KURZ = K1 + '15'; // Merker: kurze Proben beim jüngeren Kind einmal gesetzt
const wer = id => FAMILIE.find(k => k.id === id);
export const VORGABE = {
  v: FASSUNG, startklar: 0, einrichtung: 0, spaeter: 0, // Assistent: erledigt am, offener Schritt, „Später“ getippt
  dauer: 45, proben: { [K1]: { dauer: 15, noten: false }, [K2]: {} }, [KURZ]: 1, neben: 20, // je Kind {dauer, noten}; leer = 45 Minuten mit Note. Jüngeres Kind: 15 Minuten ohne Note, Wunsch der Eltern vom 23.12.2026. neben: Höchstdauer in den kleinen Fächern, 0 = wie sonst
  schluessel: [92, 80, 65, 50, 25], notenEn: false, zweig: { [K1]: null, [K2]: null },
  stimme: 'auto', tempo: 0.95, vorlesen: { [K1]: true, [K2]: false }, toene: true, tonlaut: 2, musik: 1, // Musik: 0 aus, 1 leise, 2 normal
  freieGaenge: false, spielzeit: 20, spielzeitJe: {}, tausch: 2, tauschJe: {}, ziele: 4, zieleJe: {}, niveauJe: {}, /* tausch: Lernminuten für eine Spielminute, 0 = aus. ziele: Zahl der Tagesaufgaben. niveauJe: 1 alle drei Stufen, 2 ohne die leichte; ohne Auswahl gilt 2 für die 1. Klasse */ claudeText: false, pin: '', pinNein: 0, tisch: {},
};
const neuesKind = (id, name, klasse) => ({
  v: FASSUNG, id, name, klasse0: klasse, jahr0: 2026, versatz: 0, figur: null, sterne: 0, sterneGesamt: 0, chips: 1, tickets: 1, willkommen: 1, besitz: [], sticker: {}, kap: {}, kiste: [], // ein Chip und ein Ticket zum Willkommen
  tage: {}, mission: null, missionen: 0, rekorde: {}, probe: null, dran: id === K2 ? { 'k3-hsu-auge': 1 } : {}, verschoben: {}, frei: {}, etappenGefeiert: {}, gesehen: 0, pokale: [], ts: 0,
  // Von Erwachsenen eingetragen: takt = Vorsprung (+) oder Rückstand (−) je Fach in Abschnitten, schule = „hatten wir schon“ (1 folgt aus der Auswahl, 2 einzeln gesetzt)
  takt: {}, taktJahr: 0, schule: {}, buchstaben: [], buch: {}, bestaetigt: {}, plan: null, ets: 0, // buch: {fibel, mathe} aus buecher.js
  hefte: [], texte: [], mel: [], spiele: {}, andenken: [], tr: null, hilfe: 0, geloescht: 0, geloeschtTag: '', // tr: Blitztraining, Aufbau in training.js
});
/** Felder, die nur Erwachsene ändern. Beim Zusammenführen gilt die jüngere Eltern-Änderung (ets), egal auf welchem Gerät zuletzt geübt wurde. */
const ELTERNFELD = ['name', 'klasse0', 'jahr0', 'versatz', 'dran', 'verschoben', 'frei', 'takt', 'taktJahr', 'schule', 'buchstaben', 'buch', 'bestaetigt', 'plan'];
export const leer = () => ({ v: FASSUNG, kinder: Object.fromEntries(FAMILIE.map(k => [k.id, neuesKind(k.id, k.name, k.klasse)])), eltern: { ...kopie(VORGABE), ts: 0 } });
const kopie = x => JSON.parse(JSON.stringify(x));

let S = leer(); const hoerer = new Set(); let dbZugriff = null; const zuletzt = {}; let timer = 0, offen = 0;
export const stand = () => S;

// ---------- Probelauf für Erwachsene: alles läuft nur im Arbeitsspeicher ----------
let vorProbe = null; export const probelaufAn = () => !!vorProbe;
/** Der echte Stand, auch während eines Probelaufs. */
export const echterStand = () => (vorProbe ? JSON.parse(vorProbe.s) : S);
export function starteProbelauf() { if (vorProbe) return; clearTimeout(timer); sichereLokal(); vorProbe = { s: JSON.stringify(S), k: JSON.stringify(kopien()), t: Date.now() }; S = JSON.parse(vorProbe.s); for (const k of KINDER) Object.assign(S.kinder[k], { chips: 9, tickets: Math.max(3, S.kinder[k].tickets), mission: null }); Object.assign(S.eltern, { freieGaenge: true, spielzeit: 0, spielzeitJe: {}, tausch: 0, tauschJe: {}, spaeter: 1 }); melde(); }
export function beendeProbelauf() { if (!vorProbe) return; clearTimeout(timer); const fahnen = KINDER.map(k => (S.kinder[k].mel || []).filter(m => m.t >= vorProbe.t)); S = JSON.parse(vorProbe.s); kopienS = JSON.parse(vorProbe.k); vorProbe = null; melde(); KINDER.forEach((k, i) => { if (fahnen[i].length) aender(k, q => { q.mel = [...(q.mel || []), ...fahnen[i]].slice(-40); }); }); /* Nur die Fahnen bleiben */ if (!dbZugriff) verbindeFern(); else sichereFern(); }
export function lokalGeht() { try { localStorage.setItem(SCHLUESSEL + '-test', '1'); localStorage.removeItem(SCHLUESSEL + '-test'); return true; } catch { return false; } }

// ---------- Ältere Stände umstellen ----------
const art = x => (Array.isArray(x) ? 'liste' : x === null ? 'null' : typeof x);
/** Übernimmt nur Felder, deren Art zur Vorgabe passt. Unbekannte Felder bleiben erhalten. */
function passend(vorgabe, x) { const n = { ...vorgabe }; for (const [k, w] of Object.entries(x || {})) { if (w === undefined) continue; const a = art(vorgabe[k]); if (k in vorgabe && a !== 'null' && art(w) !== a) continue; n[k] = w; } return n; }
/** Ein Pokal je Kapitel: Es zählt die beste Note, bei Gleichstand das neuere Heft. */
export function jeKapitel(l) { const m = new Map(); for (const p of l) { const q = m.get(p.kap); if (!q || p.note < q.note || (p.note === q.note && p.t > q.t)) m.set(p.kap, p); } return [...m.values()].sort((x, y) => x.t - y.t); }
function kindUm(id, x) {
  if (!x || typeof x !== 'object') return null; const k = { ...x };
  if ((k.v || 1) < 2) {
    const e = etappe(); const hier = Math.min(40, Math.max(1, ((k.klasse0 || 1) - 1 + e.j - (k.jahr0 || 2026) + (k.versatz || 0)) * 10 + e.b));
    // „kann das Kind schon“ gab 100 % und eine Krone, jetzt heißt es „hatten wir schon“ und gibt nichts
    const kap = {}, schule = { ...k.schule }; for (const [i, q] of Object.entries(k.kap || {})) { const { fertig, ...r } = q || {}; if (fertig) schule[i] = 2; if (Object.keys(r).length) kap[i] = r; } k.kap = kap; k.schule = schule;
    // „gerade in der Schule“ merkt sich jetzt, seit welchem Abschnitt es gilt
    k.dran = Object.fromEntries(Object.entries(k.dran || {}).map(([i, w]) => [i, w === 1 && i !== 'k3-hsu-auge' ? hier : w])); k.v = 2;
  }
  if (!k.willkommen) { k.chips = Math.min(9, (k.chips || 0) + 1); k.tickets = Math.min(12, (k.tickets || 0) + 1); k.willkommen = 1; } // einmalig, auch für ältere Stände
  if (Array.isArray(k.pokale)) k.pokale = jeKapitel(k.pokale);
  if (k.plan && !Array.isArray(k.plan.schritte)) k.plan = null;
  if (art(k.tr) !== 'object' || art(k.tr.k) !== 'object' || art(k.tr.s) !== 'object') k.tr = null; // fehlt in älteren Sicherungen
  return { ...passend(neuesKind(id, wer(id).name, wer(id).klasse), k), id };
}
function elternUm(x, kinder = {}) {
  if (!x || typeof x !== 'object') return null; const e = { ...x };
  if ((e.v || 1) < 2) {
    const alt = {}; if (e.dauer && e.dauer !== 45) alt.dauer = e.dauer; e.proben = {}; e.zweig = { ...e.zweig };
    for (const id of KINDER) {
      e.proben[id] = { ...alt }; if (e.noten1 === false && (kinder[id]?.klasse0 ?? 3) === 1) e.proben[id].noten = false;
      if (e.zweig[id] === 'k' && !Object.keys(kinder[id]?.kap || {}).length) e.zweig[id] = null; // war nur vorbelegt, nie gewählt
    }
    delete e.noten1; e.dauer = 45; if (!e.spielzeit) e.spielzeit = 20; e.musik = 1; e.v = 2;
  }
  const n = passend(kopie(VORGABE), e); for (const f of ['zweig', 'vorlesen', 'proben']) n[f] = { ...VORGABE[f], ...n[f] };
  if (!e[KURZ]) { n.proben[K1] = { ...VORGABE.proben[K1] }; n[KURZ] = 1; } // einmal für ältere Stände, danach gilt, was die Eltern einstellen
  if (n.schluessel.length !== 5) n.schluessel = [...VORGABE.schluessel]; if (![0, 1, 2].includes(n.musik)) n.musik = 1; return n;
}
function ergaenze(x) {
  const n = leer(); if (!x || typeof x !== 'object') return n;
  for (const k of KINDER) n.kinder[k] = kindUm(k, x.kinder?.[k]) || n.kinder[k];
  n.eltern = elternUm(x.eltern, x.kinder) || n.eltern; return n;
}
export function ladeLokal(vorab) {
  let roh = vorab && vorab.kinder ? vorab : null;
  try { roh = roh || JSON.parse(localStorage.getItem(SCHLUESSEL)); } catch { /* privater Modus */ }
  S = ergaenze(roh);
}
function sichereLokal() { if (vorProbe) return; try { localStorage.setItem(SCHLUESSEL, JSON.stringify(S)); } catch { /* voll oder gesperrt */ } }

/** Ändert den Stand eines Kindes (id) oder der Elterneinstellungen ('eltern'). */
export function aender(wen, fn) {
  const ziel = wen === 'eltern' ? S.eltern : S.kinder[wen]; fn(ziel); ziel.ts = Date.now(); sichereLokal(); melde();
  const n = Date.now(); if (!offen) offen = n; clearTimeout(timer); timer = setTimeout(sichereFern, Math.max(0, Math.min(2500, offen + 8000 - n)));
}
/** Änderung durch Erwachsene an einem Kind (Zeitplan, Klasse, Name …). Setzt zusätzlich den Eltern-Zeitstempel. */
export const aenderEltern = (id, fn) => aender(id, k => { fn(k); k.ets = Date.now(); });
let runde = 0;
function melde() { runde++; hoerer.forEach(h => h(runde)); }
export function useStand() { const [, s] = useState(0); useEffect(() => { hoerer.add(s); return () => hoerer.delete(s); }, []); return S; }

// ---------- Zusammenführen zweier Geräte ----------
const vereint = (a, b, n = 1e9) => { const m = new Map(); [...(a || []), ...(b || [])].forEach(x => m.set(x.t, x)); return [...m.values()].sort((x, y) => x.t - y.t).slice(-n); };
/** Blitztraining zweier Geräte: je Karte zählt der jüngere Tag (bei Gleichstand das höhere Fach), je Fertigkeit der Eintrag mit mehr Aufgaben. */
function trVereint(a, b) {
  if (!a || !b) return a || b || null; const je = (x, y, besser) => { const z = { ...x }; for (const [i, w] of Object.entries(y || {})) if (!z[i] || besser(w, z[i])) z[i] = w; return z; };
  return { ...a, ...b, n: Math.max(a.n || 0, b.n || 0), h: Math.max(a.h || 0, b.h || 0), d: (a.d || '') > (b.d || '') ? a.d : b.d || '', k: je(a.k, b.k, (x, y) => x[1] > y[1] || (x[1] === y[1] && x[0] > y[0])), s: je(a.s, b.s, (x, y) => x[0] > y[0] || (x[0] === y[0] && x[1] > y[1])) };
}
/** Verwirft alles, was vor dem Löschen (g) entstanden ist. Was danach auf dem anderen Gerät dazukam, bleibt. */
function ohneAltes(x, g, tag) {
  if ((x.geloescht || 0) >= g) return x; const neu = l => (l || []).filter(y => y.t > g); const kap = {};
  for (const [i, q] of Object.entries(x.kap || {})) if ((q.z || 0) > g) kap[i] = { ...q, p: neu(q.p) };
  return { ...x, ts: 0, kap, kiste: (x.kiste || []).filter(y => kap[y.k]), tage: Object.fromEntries(Object.entries(x.tage || {}).filter(([d]) => d > tag)), sticker: Object.fromEntries(Object.entries(x.sticker || {}).filter(([, d]) => d > tag)), pokale: neu(x.pokale), hefte: neu(x.hefte), texte: neu(x.texte), mel: neu(x.mel), sterne: 0, sterneGesamt: 0, chips: 0, tickets: 0, besitz: [], rekorde: {}, spiele: {}, andenken: neu(x.andenken), tr: null, missionen: 0, etappenGefeiert: {}, mission: null, probe: x.probe?.t0 > g ? x.probe : null };
}
export function verschmelze(a, b) {
  if (!b) return a; if (!a) return b; if (!a.kap || !b.kap) return (a.ts || 0) >= (b.ts || 0) ? a : b;
  const g = Math.max(a.geloescht || 0, b.geloescht || 0); const tag = (a.geloescht || 0) >= (b.geloescht || 0) ? a.geloeschtTag : b.geloeschtTag; a = ohneAltes(a, g, tag || ''); b = ohneAltes(b, g, tag || '');
  const [neu, alt] = (a.ts || 0) >= (b.ts || 0) ? [a, b] : [b, a]; const z = { ...neu }; z.kap = { ...alt.kap };
  for (const [id, k] of Object.entries(neu.kap)) {
    const q = alt.kap?.[id]; if (!q) { z.kap[id] = k; continue; }
    z.kap[id] = { ...q, ...k, l: Math.max(q.l || 0, k.l || 0), lf: k.lf || q.lf, u: [0, 1, 2].map(i => Math.max(q.u?.[i] || 0, k.u?.[i] || 0)), p: vereint(q.p, k.p) };
  }
  if ((alt.sterneGesamt || 0) > (z.sterneGesamt || 0)) { z.sterne = (z.sterne || 0) + alt.sterneGesamt - (z.sterneGesamt || 0); z.sterneGesamt = alt.sterneGesamt; }
  z.mel = vereint(alt.mel, neu.mel, 40).map(m => ((alt.mel || []).some(y => y.t === m.t && y.ok) ? { ...m, ok: 1 } : m));
  z.besitz = [...new Set([...(alt.besitz || []), ...(neu.besitz || [])])]; z.sticker = { ...alt.sticker, ...neu.sticker }; z.figur = neu.figur || alt.figur; z.zimmer = neu.zimmer || alt.zimmer;
  z.tage = { ...alt.tage }; for (const [t, x] of Object.entries(neu.tage || {})) { const y = z.tage[t]; if (!y) { z.tage[t] = x; continue; } const w = (x.a || 0) >= (y.a || 0) ? x : y; z.tage[t] = { ...w, m: Math.max(x.m || 0, y.m || 0), sp: Math.max(x.sp || 0, y.sp || 0) }; }
  z.rekorde = { ...alt.rekorde }; for (const [i, w] of Object.entries(neu.rekorde || {})) z.rekorde[i] = Math.max(w, z.rekorde[i] || 0);
  z.spiele = { ...alt.spiele }; for (const [i, x] of Object.entries(neu.spiele || {})) { const y = z.spiele[i]; if (!y) { z.spiele[i] = x; continue; } const mst = [...new Set([...(y.meister || []), ...(x.meister || [])])]; z.spiele[i] = { ...y, ...x, n: Math.max(x.n || 0, y.n || 0), stufe: Math.max(x.stufe || 1, y.stufe || 1), funde: Math.max(x.funde || 0, y.funde || 0), ...(mst.length ? { meister: mst } : {}) }; }
  z.tr = trVereint(alt.tr, neu.tr); z.andenken = vereint(alt.andenken, neu.andenken).reverse().slice(0, 3); // neueste zuerst, wie in spiele.jsx
  z.pokale = jeKapitel(vereint(alt.pokale, neu.pokale)); z.missionen = Math.max(alt.missionen || 0, neu.missionen || 0); z.hefte = vereint(alt.hefte, neu.hefte, 10); z.texte = vereint(alt.texte, neu.texte, 10);
  const [el, an] = (alt.ets || 0) > (neu.ets || 0) ? [alt, neu] : [neu, alt]; for (const f of ELTERNFELD) if (el[f] !== undefined) z[f] = el[f]; z.ets = el.ets || 0;
  if (el.plan && an.plan?.t === el.plan.t) z.plan = { ...el.plan, schritte: el.plan.schritte.map((s, i) => ({ ...s, ok: s.ok || an.plan.schritte[i]?.ok || 0 })) };
  return z;
}
// ---------- Fernspeicher (nur in der veröffentlichten Fassung) ----------
const um = (t, x) => (t === 'eltern' ? elternUm(x, S.kinder) : kindUm(t, x));
export async function verbindeFern() {
  const c = globalThis.claude; if (!c?.use) return false;
  try {
    const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) return false;
    const uid = await user.id(); if (!uid) return false; const sammlung = db.collection('data/users/' + uid); const teile = [...KINDER, 'eltern']; const da = {};
    for (const t of [...teile, 'kopien']) { const s = await sammlung.doc('stand-' + t).get(); if (s.metadata?.fromCache && !s.exists) return false; da[t] = s.exists ? s.data()?.w || '' : ''; }
    if (vorProbe) return false; // Im Probelauf nichts verbinden, danach wird es nachgeholt
    for (const t of teile) {
      const hier = t === 'eltern' ? S.eltern : S.kinder[t]; const v = da[t] ? verschmelze(hier, um(t, JSON.parse(da[t]))) : hier;
      if (t === 'eltern') S.eltern = v; else S.kinder[t] = v; zuletzt[t] = da[t];
    }
    try { if (da.kopien) setzeKopien(vereint(JSON.parse(da.kopien), kopien(), 3), true); } catch { /* unlesbare Kopie: weglassen */ }
    dbZugriff = sammlung; sichereLokal(); melde(); sichereFern(); return true;
  } catch { return false; }
}
let laeuft = false, nochmal = false, fehlversuch = 0, fernUm = 0;
async function sichereFern() {
  if (!dbZugriff || vorProbe) return; if (laeuft) { nochmal = true; return; } laeuft = true; offen = 0; let gut = true;
  try { for (const t of [...KINDER, 'eltern']) { if (vorProbe) break; const w = JSON.stringify(t === 'eltern' ? S.eltern : S.kinder[t]);
    if (w === zuletzt[t] || !(t === 'eltern' ? S.eltern.ts : S.kinder[t].ts)) continue;
    const s = await dbZugriff.doc('stand-' + t).get(); if (vorProbe) break; const fern = s.exists ? s.data()?.w : ''; let neu = w; // Nach jedem Warten: Der Probestand darf nie übertragen werden
    if (fern && fern !== zuletzt[t]) { const v = verschmelze(t === 'eltern' ? S.eltern : S.kinder[t], um(t, JSON.parse(fern))); if (t === 'eltern') S.eltern = v; else S.kinder[t] = v; neu = JSON.stringify(v); sichereLokal(); melde(); }
    await dbZugriff.doc('stand-' + t).set({ w: neu }); zuletzt[t] = neu; fernUm = Date.now();
  } }
  catch { gut = false; } finally { laeuft = false; }
  // Misslungen (z. B. kurz kein Netz): mit wachsendem Abstand noch einmal versuchen
  if (!gut) { fehlversuch++; clearTimeout(timer); timer = setTimeout(sichereFern, Math.min(12e4, 5000 * 2 ** Math.min(5, fehlversuch))); } else { fehlversuch = 0; if (nochmal) { nochmal = false; sichereFern(); } }
}
// Beim Schließen oder Wegwischen sofort sichern
globalThis.document?.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { clearTimeout(timer); sichereFern(); } }); globalThis.addEventListener?.('online', () => (dbZugriff ? sichereFern() : verbindeFern()));
export const fernAktiv = () => !!dbZugriff; export const fernZuletzt = () => fernUm;

// ---------- Automatische Sicherung vor dem Löschen und Ersetzen (die letzten drei) ----------
let kopienS = null;
export function kopien() { if (!kopienS) { try { kopienS = JSON.parse(localStorage.getItem(KOPIEN)); } catch { /* gesperrt */ } if (!Array.isArray(kopienS)) kopienS = []; } return kopienS; }
function setzeKopien(l, nurHier) { kopienS = l; if (vorProbe) return; const w = JSON.stringify(l); try { localStorage.setItem(KOPIEN, w); } catch { /* bleibt im Arbeitsspeicher */ } if (!nurHier) dbZugriff?.doc('stand-kopien').set({ w }).catch(() => {}); }
function legeKopieAn(grund, ids) { setzeKopien([...kopien(), { t: Date.now(), tag: heute(), grund, kinder: Object.fromEntries(ids.map(i => [i, kopie(S.kinder[i])])) }].slice(-3)); }
const setzeKind = (id, k) => { const n = Date.now(); S.kinder[id] = { ...k, geloescht: n, geloeschtTag: heute(), ts: n, ets: n }; };
const allesSichern = () => { sichereLokal(); melde(); sichereFern(); };
export function holeKopie(t) { const x = kopien().find(y => y.t === t); if (!x) return false; const ids = Object.keys(x.kinder); legeKopieAn('zurueck', ids); ids.forEach(i => setzeKind(i, kindUm(i, kopie(x.kinder[i])))); allesSichern(); return true; }

// ---------- Sicherung als Datei ----------
export const alsText = () => { const s = echterStand(); const { pin, ...eltern } = s.eltern; return JSON.stringify({ app: 'sternenpfad', datum: heute(), ...s, eltern }); };
/** Eine Sicherung aus einer anderen Fassung kann andere Kennungen haben. Dann gilt die Reihenfolge: erstes Kind zu erstem Kind. */
function nachReihe(x) {
  const da = Object.keys(x.kinder || {}).filter(k => x.kinder[k]?.kap); if (!da.length || da.some(k => KINDER.includes(k))) return x; const um = Object.fromEntries(da.slice(0, KINDER.length).map((k, i) => [k, KINDER[i]]));
  const tausch = o => (o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).filter(([k]) => um[k]).map(([k, w]) => [um[k], w])) : o); const eltern = { ...x.eltern }; for (const f of ['proben', 'zweig', 'vorlesen', 'spielzeitJe', 'tauschJe', 'zieleJe', 'niveauJe']) if (eltern[f]) eltern[f] = tausch(eltern[f]);
  if (eltern[da[0] + '15']) { delete eltern[da[0] + '15']; eltern[KURZ] = 1; } return { ...x, kinder: tausch(x.kinder), eltern };
}
/** Liest eine Sicherungsdatei, ohne etwas zu ändern. Wirft einen Fehler mit verständlichem Text. */
export function liesSicherung(t) {
  let x = null; try { x = JSON.parse(t); } catch { /* unten */ }
  if (x?.app === 'sternenpfad' && x.kinder) x = nachReihe(x);
  if (!x || x.app !== 'sternenpfad' || !x.kinder || !KINDER.some(k => x.kinder[k])) throw new Error(`Diese Datei ist keine Sicherung aus ${APPNAME}. Sie heißt sonst „${APPNAME.toLowerCase()}-“ oder „sternenpfad-“ und ein Datum.`);
  const s = ergaenze(x); return { datum: /^\d{4}-\d\d-\d\d$/.test(x.datum) ? x.datum : '', stand: s, zahl: KINDER.map(k => [s.kinder[k].name, Object.values(s.kinder[k].kap).filter(q => q.lf || q.u?.some(Boolean) || q.p?.length).length]) };
}
/** Beide Stände behalten: je Kapitel zählt das Bessere. */
export function fuegeZusammen({ stand: x }) {
  legeKopieAn('zusammen', KINDER); const n = Date.now();
  for (const k of KINDER) {
    const hier = S.kinder[k], da = x.kinder[k]; const g = Math.max(hier.geloescht || 0, da.geloescht || 0); const hat = new Set(hier.kiste.map(y => y.k + '/' + y.i));
    // Die Datei wird ausdrücklich gewünscht: Der Löschzeitpunkt gilt hier nicht
    S.kinder[k] = { ...verschmelze({ ...hier, geloescht: g }, { ...da, geloescht: g }), geloescht: g, chips: Math.max(hier.chips, da.chips), tickets: Math.max(hier.tickets, da.tickets), kiste: [...hier.kiste, ...da.kiste.filter(y => !hat.has(y.k + '/' + y.i))].slice(-80), ts: n };
  }
  if ((x.eltern.ts || 0) > (S.eltern.ts || 0)) S.eltern = { ...x.eltern, pin: S.eltern.pin, ts: n }; allesSichern();
}
export function ersetzeAlles({ stand: x }) { legeKopieAn('ersetzt', KINDER); KINDER.forEach(k => setzeKind(k, x.kinder[k])); S.eltern = { ...x.eltern, pin: S.eltern.pin, ts: Date.now() }; allesSichern(); }
/** Neu anfangen: löscht Gelerntes und Gesammeltes. Tier, Name, Klasse, Religion, Zeitplan und Freigaben bleiben. */
export function zuruecksetzen(id) {
  legeKopieAn('neu', [id]); const k = S.kinder[id], n = neuesKind(id, k.name, k.klasse0); for (const f of ELTERNFELD) n[f] = k[f];
  if (n.plan) n.plan = { ...n.plan, schritte: n.plan.schritte.map(s => ({ ...s, ok: 0 })) }; n.figur = k.figur ? { ...k.figur, an: [] } : null; const ets = k.ets; setzeKind(id, n); S.kinder[id].ets = ets; allesSichern();
}
