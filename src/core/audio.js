// Klänge der App: Rückmeldungen, Melodien und Geräusche für Aufgaben, Musik auf dem Weg und in den Spielen.
// Grundlage sind echte Aufnahmen (orchester.js). Solange ein Paket noch lädt oder fehlt, springen Rechentöne ein.
import { baueMischpult, hatInstr, hatSchlag, ladeTon, M, note, schlag, starteStueck, stoppAlles } from './orchester.js'; import { RUFE, STUECKE } from './stuecke.js'; import { beiSprache } from './sprache.js'; import { verbindeTon } from './tonstimme.js';
let ac = null, aus = null, effekt = null, musikG = null, an = true, stufe = 1, tonlaut = 2; const pegel = () => (an ? [.3, .5, .9][tonlaut] : 0);
export function audio() { return ac; }
/** Startet den Ton (nur nach einer Berührung möglich) und lädt die Klangpakete im Hintergrund. */
export function starteAudio() {
  if (!ac) { const K = globalThis.AudioContext || globalThis.webkitAudioContext; if (!K) return null; try { ac = new K({ latencyHint: 'interactive' }); } catch { try { ac = new K(); } catch { return null; } } baueMischpult(ac); aus = M.aus; effekt = M.effekt; effekt.gain.value = pegel(); musikG = M.musik; ladeTon('tasten').then(() => ladeTon('schlag')).then(() => ladeTon('musik')); }
  if (ac.state === 'suspended' || ac.state === 'interrupted') ac.resume().catch(() => {}); return ac;
}
export const ausgang = () => effekt; verbindeTon(() => { const a = ac || starteAudio(); return a ? { ac: a, ziel: aus } : null; }); // Vorlesen läuft auch, wenn die Eltern die Töne ausgeschaltet haben
/** laut: 1 leise, 2 normal */
export function setzeTon(b, laut = tonlaut) { an = b; tonlaut = laut; if (effekt) effekt.gain.value = pegel(); if (!b) stoppAlles(); }
/** Musiklautstärke der Eltern: 0 aus, 1 leise, 2 normal. Beim Vorlesen tritt die Musik zurück. */
export function setzeMusik(n) { stufe = n; duck(); }
let redet = false; const duck = () => { if (!ac) return; musikG.gain.setTargetAtTime([0, .5, .9][stufe] * (redet ? .28 : 1), ac.currentTime, redet ? .12 : .5); };
beiSprache(b => { redet = b; duck(); });

function ton(f, t, d, { typ = 'sine', l = .3, a = .005, ziel = effekt, bis, filter } = {}) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); if (bis) o.frequency.exponentialRampToValueAtTime(bis, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(l, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d); let e = o;
  if (filter) { const q = ac.createBiquadFilter(); q.type = filter[0]; q.frequency.value = filter[1]; q.Q.value = filter[2] ?? .7; o.connect(q); e = q; }
  e.connect(g); g.connect(ziel); o.start(t); o.stop(t + d + .05); return g;
}
let rauschPuffer = null;
function rausch(t, d, { l = .3, a = .005, typ = 'lowpass', f = 1200, bis, q = .7, ziel = effekt } = {}) {
  if (!rauschPuffer) { rauschPuffer = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const x = rauschPuffer.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
  const s = ac.createBufferSource(); s.buffer = rauschPuffer; s.loop = true; const b = ac.createBiquadFilter(); b.type = typ; b.frequency.setValueAtTime(f, t); if (bis) b.frequency.exponentialRampToValueAtTime(bis, t + d); b.Q.value = q;
  const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(l, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b); b.connect(g); g.connect(ziel); s.start(t, Math.random()); s.stop(t + d + .05); return s;
}
const EFFEKTE = {
  klick: t => ton(700, t, .06, { l: .12, typ: 'triangle' }), plopp: t => ton(300, t, .14, { bis: 720, l: .3 }), tick: t => ton(1400, t, .03, { l: .08, typ: 'square' }),
  gut: t => { [660, 880, 1320].forEach((f, i) => ton(f, t + i * .08, .35, { l: .22, typ: 'triangle' })); }, oh: t => { ton(392, t, .18, { l: .18, typ: 'triangle' }); ton(330, t + .15, .3, { l: .18, typ: 'triangle' }); },
  stern: t => { [1047, 1319, 1568, 2093].forEach((f, i) => ton(f, t + i * .06, .5, { l: .14 })); }, muenze: t => { ton(988, t, .08, { l: .16, typ: 'square', filter: ['lowpass', 3000] }); ton(1319, t + .07, .35, { l: .16, typ: 'square', filter: ['lowpass', 3000] }); },
  sprung: t => ton(280, t, .22, { bis: 760, l: .22, typ: 'triangle' }), wusch: t => rausch(t, .4, { f: 400, bis: 3000, typ: 'bandpass', l: .25, a: .1 }), glitzer: t => { for (let i = 0; i < 9; i++) ton(1200 + Math.random() * 2200, t + i * .05, .3, { l: .06 }); },
  fanfare: t => { [[523, 0], [659, .14], [784, .28], [1047, .42], [784, .62], [1047, .76]].forEach(([f, d], i) => { ton(f, t + d, i === 5 ? 1.1 : .3, { l: .2, typ: 'sawtooth', filter: ['lowpass', 2200] }); ton(f / 2, t + d, i === 5 ? 1.1 : .3, { l: .14, typ: 'triangle' }); }); EFFEKTE.glitzer(t + .8); },
  stempel: t => { ton(140, t, .18, { bis: 60, l: .6 }); rausch(t, .12, { f: 900, l: .4 }); }, gong: t => { [220, 331, 446, 590].forEach((f, i) => ton(f, t, 2.4 - i * .3, { l: .2 / (i + 1) })); }, blatt: t => rausch(t, .22, { f: 2500, bis: 900, typ: 'bandpass', l: .16, a: .05 }),
};
// Klänge aus Aufnahmen. t = Startzeit, o = {reihe: wievielte richtige Antwort in Folge, hoehe: Halbtöne, laut, pan}
const T = o => M.tonart + (o.hoehe || 0); const zuf = l => l[Math.floor(Math.random() * l.length)]; const N = (i, m, t, d, l, o, h = .16) => note(i, m, t, d, { laut: l * (o.laut ?? 1), pan: o.pan || 0, hall: h, ziel: M.effekt }); const S = (n, t, l, o, r = 1, h = .1) => schlag(n, t, { laut: l * (o.laut ?? 1), rate: r, pan: o.pan || 0, hall: h });
const MOTIV = [[0, 4, 7], [0, 7, 12], [4, 7, 12], [7, 9, 12], [0, 2, 7], [2, 7, 11]];
const ECHT = {
  klick: (t, o) => { S('klick', t, 1.3, o, .96 + Math.random() * .08); }, tick: (t, o) => S('tick', t, 1.2, o), blatt: (t, o) => S('blaettern', t, .5, o, .95 + Math.random() * .1), schalter: (t, o) => S('schalter', t, .45, o), auf: (t, o) => S('auf', t, .6, o), zu: (t, o) => S('zu', t, .6, o),
  plopp: (t, o) => { S('tropfen', t, .8, o, 2 ** ((o.hoehe || 0) / 12) * (.97 + Math.random() * .06)); N('marimba', 72 + T(o), t, .2, .2, o, .08); },
  gut: (t, o) => { const r = Math.min(7, Math.max(0, (o.reihe || 1) - 1)), l = zuf(MOTIV), h = [0, 0, 2, 4, 5, 7, 9, 12][r]; l.forEach((x, i) => { N('harfe', 72 + x + (h > 7 ? h - 12 : h) + M.tonart, t + i * .075, .8, .36, o, .2); }); N('glocken', 84 + l[2] + (h > 7 ? h - 12 : h) + M.tonart, t + .15, 1, .17, o, .25); if (r > 2) S('glocken-lauf', t + .16, .22, o, 1, .2); },
  oh: (t, o) => { N('marimba', 64 + M.tonart, t, .3, .5, o, .15); N('marimba', 60 + M.tonart, t + .16, .5, .5, o, .2); N('cellozupf', 48 + M.tonart, t + .16, .5, .35, o, .2); },
  stern: (t, o) => { [0, 4, 7, 12].forEach((x, i) => N('glocken', 84 + x + T(o), t + i * .06, 1, .34, o, .3)); S('glockenbaum', t + .1, .3, o, 1.1, .25); }, muenze: (t, o) => { N('glocken', 95 + T(o), t, .5, .4, o, .2); N('glocken', 100 + T(o), t + .07, 1, .42, o, .25); S('glas', t, .3, o); },
  sprung: (t, o) => { N('zupf', 60 + T(o), t, .2, .5, o); N('zupf', 67 + T(o), t + .07, .3, .45, o); }, wusch: (t, o) => rausch(t, .38, { f: 350, bis: 2600, typ: 'bandpass', l: .42 * (o.laut ?? 1), a: .12 }), glitzer: (t, o) => { S('windspiel-auf', t, .3, o, 1.1, .3); [0, 4, 7, 9].forEach((x, i) => N('glocken', 91 + x + T(o), t + i * .09, .8, .16, o, .3)); },
  los: (t, o) => { [0, 4, 7, 12, 16].forEach((x, i) => N('harfe', 67 + x + M.tonart, t + i * .06, .9, .34, o, .22)); N('glocken', 91 + M.tonart, t + .32, 1.1, .2, o, .3); S('tamburin', t + .3, .25, o); }, schlaf: (t, o) => { [[12, 0], [7, .34], [9, .68], [4, 1.02], [5, 1.36], [0, 1.7]].forEach(([x, z]) => N('glocken', 72 + x + M.tonart, t + z, 1.4, .2, o, .35)); N('harfe', 48 + M.tonart, t + 1.7, 2, .24, o, .3); }, taste: (t, o) => S('klick', t, .8, o, 1.12 + Math.random() * .06),
  stempel: (t, o) => { S('grosse-trommel', t, .7, o, 1.25, .12); S('holzblock', t, .5, o, .7); rausch(t, .09, { f: 900, l: .22 }); }, gong: (t, o) => S('gong', t, .9, o, 1, .3), trommel: (t, o) => S('trommel', t, .6, o), schellen: (t, o) => S('schellen', t, .5, o), klatschen: (t, o) => { for (let i = 0; i < 5; i++) S(i % 2 ? 'klatschen' : 'klatschen2', t + i * .13 + Math.random() * .03, .4, { ...o, pan: (i % 3 - 1) * .4 }, .92 + Math.random() * .16); },
};
for (const [n, R] of Object.entries(RUFE)) ECHT[n] = (t, o) => { const q = R.laut || 1; for (const [z, i, m, d, l] of R.n) m === null ? S(i, t + z, l * q, o, 1, R.hall) : N(i, m + M.tonart, t + z, d, l * .85 * q, o, R.hall); };
const ERSATZ = { los: 'stern', schlaf: 'glitzer', taste: 'tick', auf: 'klick', zu: 'klick', schalter: 'tick', jubel: 'fanfare', note1: 'fanfare', gut4: 'gut', trost: 'oh', stufe: 'stern', trommel: 'stempel', schellen: 'glitzer', klatschen: 'plopp' };
const BRAUCHT = { klick: 0, tick: 0, blatt: 0, schalter: 0, auf: 0, zu: 0, wusch: 0 };
/** Spielt einen kurzen Klang. Namen siehe ECHT, z. B. 'gut' mit {reihe: 3} für die dritte richtige Antwort in Folge. */
export function klang(name, o = {}) { if (!an) return; if (!starteAudio()) return; try { const t = ac.currentTime + .005; if (ECHT[name] && (name in BRAUCHT ? hatSchlag('klick') : hatInstr('harfe') && hatSchlag('gong'))) ECHT[name](t, o); else (EFFEKTE[name] || EFFEKTE[ERSATZ[name]])?.(t); } catch { /* Ton ist nie kritisch */ } }
/** Einzelton für Spiele: toene.note('harfe', 72, {in: .1, dauer: .5, laut: .5, pan: 0}) und toene.schlag('schellen', {…}) */
export const toene = {
  note(i, m, o = {}) { if (an && ac && hatInstr(i)) return note(i, m + (o.fest ? 0 : M.tonart), ac.currentTime + (o.in || 0), o.dauer || .5, { laut: o.laut ?? .5, pan: o.pan || 0, hall: o.hall ?? .2, ziel: M.effekt }); return null; },
  schlag(n, o = {}) { if (an && ac && hatSchlag(n)) return schlag(n, ac.currentTime + (o.in || 0), { laut: o.laut ?? .5, rate: o.rate || 1, pan: o.pan || 0, hall: o.hall ?? .12, dauer: o.dauer }); return null; }, rausch: (d, o = {}) => { if (an && ac) rausch(ac.currentTime + (o.in || 0), d, o); }, bereit: () => hatInstr('harfe'), get tonart() { return M.tonart; },
};
/** Musikstück aus stuecke.js starten. Wartet, bis die Instrumente geladen sind. Rückgabe: Steuerung mit laut(), staerke(), tempo(), pause(), stopp(). */
export function musikstueck(id, o = {}) {
  let k = null, tot = false, w = []; const S0 = STUECKE[id]; if (!S0 || !an || !stufe || !starteAudio()) return { laut() {}, staerke() {}, tempo() {}, pause() {}, stopp() {}, beat: () => 0, an: false }; duck();
  Promise.all([ladeTon('musik'), ladeTon('schlag')]).then(([a]) => { if (tot || !a) return; k = starteStueck(S0, o); w.forEach(([f, ...x]) => k?.[f](...x)); w = []; }); const ruf = f => (...x) => { if (k) k[f](...x); else w.push([f, ...x]); };
  return { an: true, laut: ruf('laut'), staerke: ruf('staerke'), tempo: ruf('tempo'), pause: ruf('pause'), beat: () => k?.beat() ?? 0, stopp(z) { tot = true; k?.stopp(z); } };
}

// ---------- Noten ----------
const STUFE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, h: 11, b: 10 };
/** "c' d'2 fis' | r4 b'" → [{n:'c',kreuz,okt,midi,wert}] */
export function lesNoten(text) {
  return String(text).split(/\s+/).filter(x => x && x !== '|' && x !== '||').map(x => {
    let m = x.match(/^r(\d+)?(\.)?$/); if (m) return { pause: true, wert: (4 / (+m[1] || 4)) * (m[2] ? 1.5 : 1), roh: x, art: +m[1] || 4, punkt: !!m[2] };
    m = x.match(/^([a-h])(is|es|s)?('*)(\d+)?(\.)?$/); if (!m) return null; const okt = m[3].length; const midi = 48 + okt * 12 + STUFE[m[1]] + (m[2] === 'is' ? 1 : m[2] ? -1 : 0);
    return { n: m[1], vz: m[2] === 'is' ? '#' : m[2] || m[1] === 'b' ? 'b' : '', okt, midi, wert: (4 / (+m[4] || 4)) * (m[5] ? 1.5 : 1), art: +m[4] || 4, punkt: !!m[5], roh: x };
  }).filter(Boolean);
}
const hz = m => 440 * 2 ** ((m - 69) / 12); const midi = f => 69 + 12 * Math.log2(f / 440);
const INSTR = {
  klavier: (f, t, d, z) => { [1, 2, 3, 4].forEach((k, i) => ton(f * k, t, Math.max(.35, d * 1.3) / (1 + i * .4), { l: [.32, .12, .06, .03][i], ziel: z })); },
  floete: (f, t, d, z) => { const g = ton(f, t, d * 1.02, { l: .26, a: .06, ziel: z }); ton(f * 2, t, d, { l: .05, a: .06, ziel: z }); rausch(t, d, { f: f * 2, typ: 'bandpass', q: 6, l: .03, a: .04, ziel: z }); return g; },
  geige: (f, t, d, z) => { const o = ac.createOscillator(), v = ac.createOscillator(), vg = ac.createGain(), g = ac.createGain(), q = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f; v.frequency.value = 5.5; vg.gain.value = f * .006; v.connect(vg); vg.connect(o.frequency); q.type = 'lowpass'; q.frequency.value = Math.min(6000, f * 5); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.17, t + .09); g.gain.setValueAtTime(.17, t + d * .8); g.gain.linearRampToValueAtTime(.0001, t + d); o.connect(q); q.connect(g); g.connect(z); o.start(t); v.start(t); o.stop(t + d + .05); v.stop(t + d + .05); },
  trompete: (f, t, d, z) => { const o = ac.createOscillator(), g = ac.createGain(), q = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f; q.type = 'lowpass'; q.frequency.setValueAtTime(f, t); q.frequency.linearRampToValueAtTime(f * 7, t + .06); q.frequency.linearRampToValueAtTime(f * 4, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.2, t + .03); g.gain.setValueAtTime(.18, t + d * .75); g.gain.linearRampToValueAtTime(.0001, t + d); o.connect(q); q.connect(g); g.connect(z); o.start(t); o.stop(t + d + .05); },
  glockenspiel: (f, t, d, z) => { ton(f * 2, t, 1.4, { l: .22, ziel: z }); ton(f * 5.4, t, .5, { l: .07, ziel: z }); ton(f * 10.8, t, .12, { l: .03, ziel: z }); },
  gitarre: (f, t, d, z) => { ton(f, t, Math.max(.7, d * 1.5), { l: .28, typ: 'triangle', ziel: z }); ton(f * 2, t, .5, { l: .1, typ: 'triangle', ziel: z }); ton(f * 3, t, .25, { l: .05, ziel: z }); rausch(t, .03, { f: 3000, l: .08, ziel: z }); },
  trommel: (f, t, d, z) => { ton(150, t, .22, { bis: 62, l: .6, ziel: z }); rausch(t, .1, { f: 1400, l: .16, ziel: z }); },
};
/** Instrumente der Musikaufgaben → Aufnahme: [Paket, Instrument, Oktave, Stärke]. Die Blockflöte klingt wie in echt eine Oktave höher als notiert. */
const ECHTI = { klavier: ['musik', 'klavier', 0, .9], floete: ['schule', 'floete', 12, .6], geige: ['schule', 'geige', 0, .8], trompete: ['schule', 'trompete', 0, .5], glockenspiel: ['musik', 'glocken', 12, .8], xylophon: ['schule', 'xylophon', 12, .8], marimba: ['musik', 'marimba', 0, .9], harfe: ['musik', 'harfe', 0, .9], orgel: ['schule', 'orgel', 0, .5], querfloete: ['musik', 'querfloete', 12, .7], klarinette: ['musik', 'klarinette', 0, .8], horn: ['musik', 'horn', 0, .8], cello: ['musik', 'celli', -12, .5], kontrabass: ['musik', 'bass', -24, .55], streicher: ['musik', 'streicher', 0, .5] };
const ECHTS = { trommel: 'trommel', triangel: 'triangel', pauke: 'pauke', schellen: 'schellen', rassel: 'rassel', klanghoelzer: 'klanghoelzer', tamburin: 'tamburin', becken: 'becken', holzblock: 'holzblock', gong: 'gong', trommelgross: 'grosse-trommel' };
let laufend = null, ruf = 0;
export function stoppMelodie() { ruf++; if (laufend) { try { laufend.gain.gain.cancelScheduledValues(0); laufend.gain.gain.setTargetAtTime(0, ac.currentTime, .02); const g = laufend.gain; setTimeout(() => g.disconnect(), 200); } catch { /* egal */ } clearTimeout(laufend.t); laufend.fertig?.(); laufend = null; } }
/** Spielt {noten,instr,tempo,laut} oder {stimmen:[{noten,instr,laut}],tempo} oder {geraeusch}. laut: Zahl 0.15–1 oder [von, bis]. onNote(i) für Mitlesen der ersten Stimme. */
export async function spiele(x, onNote) {
  stoppMelodie(); if (!starteAudio()) return; const nr = ruf; const st = x.geraeusch ? [] : x.stimmen || [{ noten: x.noten, instr: x.instr, laut: x.laut }]; const pk = new Set(['schlag']); st.forEach(s => ECHTI[s.instr || 'klavier'] && pk.add(ECHTI[s.instr || 'klavier'][0])); await Promise.race([Promise.all([...pk].map(ladeTon)), new Promise(r => setTimeout(r, 6000))]); if (nr !== ruf) return;
  const g = ac.createGain(); g.gain.value = .95; g.connect(aus); const t0 = ac.currentTime + .08;
  return new Promise(ok => {
    let dauer = 2; const uhr = [];
    if (x.geraeusch) dauer = GERAEUSCH[x.geraeusch]?.(t0, g) || 1;
    else { dauer = 0; const s = 60 / (x.tempo || 100); st.forEach((q, qi) => { const l = Array.isArray(q.noten) ? lesNoten(q.noten.join(' ')) : lesNoten(q.noten); const ges = l.reduce((a, n) => a + n.wert, 0) || 1; const li = q.laut ?? x.laut ?? 1, lv = b => (Array.isArray(li) ? li[0] + (li[1] - li[0]) * b / ges : li); let b = 0; const E = ECHTI[q.instr || 'klavier'], R = ECHTS[q.instr], I = INSTR[q.instr] || INSTR.klavier; const lt = st.length > 1 ? .75 : 1; l.forEach((n, i) => { const t = b * s, d = n.wert * s; if (!n.pause) { const v = lv(b) * lt; if (R && hatSchlag(R)) schlag(R, t0 + t, { laut: v * .68, ziel: g }); else if (E && hatInstr(E[1])) note(E[1], n.midi + E[2], t0 + t, d * .94, { laut: v * E[3], hall: .22, ziel: g }); else { const z = ac.createGain(); z.gain.value = v; z.connect(g); I(hz(n.midi), t0 + t, d * .95, z); } } if (onNote && qi === 0) uhr.push(setTimeout(() => onNote(i), (t + .08) * 1000)); b += n.wert; }); dauer = Math.max(dauer, b * s + .7); }); }
    laufend = { gain: g, t: setTimeout(() => { if (laufend?.gain === g) laufend = null; onNote?.(-1); ok(); }, dauer * 1000), fertig: () => { uhr.forEach(clearTimeout); onNote?.(-1); ok(); } };
  });
}
/** Ein einzelner Ton sofort (Stabspiel, Trommel). Andere Klänge laufen weiter. roh: "c'" */
export function einzelton(roh, instr = 'xylophon', laut = 1) {
  if (!an || !starteAudio()) return; const n = lesNoten(roh)[0]; if (!n) return; const t = ac.currentTime + .004; const E = ECHTI[instr], R = ECHTS[instr];
  if (R && hatSchlag(R)) return schlag(R, t, { laut: laut * .7, ziel: aus }); if (E && hatInstr(E[1])) return note(E[1], n.midi + E[2], t, .9, { laut: laut * E[3], hall: .18, ziel: aus });
  const z = ac.createGain(); z.gain.value = laut * .8; z.connect(aus); (INSTR[instr] || INSTR.glockenspiel)(hz(n.midi), t, .6, z); ladeTon(E ? E[0] : 'schlag');
}
/** Klangpaket eines Instruments vorab laden, damit der erste Ton sofort kommt. */
export const waermeVor = instr => { const E = ECHTI[instr]; if (starteAudio()) ladeTon(E ? E[0] : 'schlag'); };
const GERAEUSCH = {
  regen: (t, z) => { rausch(t, 3.8, { f: 4200, typ: 'highpass', l: .1, a: .7, ziel: z }); rausch(t, 3.8, { f: 1100, typ: 'bandpass', q: .5, l: .09, a: .7, ziel: z }); for (let i = 0; i < 70; i++) { const f = 900 + Math.random() * 2400; ton(f, t + .2 + Math.random() * 3.3, .025 + Math.random() * .03, { bis: f * 1.5, l: .02 + Math.random() * .06, ziel: z }); } return 4; },
  donner: (t, z) => { rausch(t, .5, { f: 2200, bis: 300, l: .6, ziel: z }); rausch(t + .15, 3.2, { f: 220, bis: 50, l: 1, a: .2, ziel: z }); rausch(t + 1.1, 2, { f: 160, bis: 45, l: .8, a: .3, ziel: z }); return 3.6; },
  wind: (t, z) => { for (let i = 0; i < 3; i++) rausch(t + i * 1.1, 1.7, { f: 300 + i * 90, bis: 900 - i * 120, typ: 'bandpass', q: 3, l: 1.1, a: .7, ziel: z }); return 4; },
  vogel: (t, z) => { for (let k = 0; k < 3; k++) { const g = 2500 + Math.random() * 500; [1, 1.28, 1.05, 1.36, 1.12].forEach((q, i) => ton(g * q, t + k * 1.05 + i * .115, .085, { bis: g * q * (i % 2 ? .82 : 1.22), l: .15, a: .012, ziel: z })); for (let i = 0; i < 6; i++) ton(g * 1.5, t + k * 1.05 + .62 + i * .042, .032, { bis: g * 1.3, l: .1, a: .006, ziel: z }); } return 3.3; },
  biene: (t, z) => { const o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), q = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 215; l.frequency.value = 7; lg.gain.value = 14; l.connect(lg); lg.connect(o.frequency); q.type = 'lowpass'; q.frequency.value = 1500; g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.16, t + .8); g.gain.linearRampToValueAtTime(.05, t + 1.6); g.gain.linearRampToValueAtTime(.18, t + 2.2); g.gain.linearRampToValueAtTime(.001, t + 3); o.connect(q); q.connect(g); g.connect(z); o.start(t); l.start(t); o.stop(t + 3.1); l.stop(t + 3.1); return 3.1; },
  klingel: (t, z) => { for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) ton(i % 2 ? 2350 : 2100, t + k * .75 + i * .05, .16, { l: .12, typ: 'triangle', ziel: z }); return 1.8; },
  trommel: (t, z) => { [0, .3, .45, .6, .9].forEach((d, i) => (hatSchlag('trommel') ? schlag('trommel', t + d, { laut: i % 2 ? .4 : .6, ziel: z }) : INSTR.trommel(0, t + d, .2, z))); return 2; },
  triangel: (t, z) => { [0, .9].forEach(d => { if (hatSchlag('triangel')) return schlag('triangel', t + d, { laut: .6, ziel: z }); ton(3520, t + d, 1.8, { l: .14, ziel: z }); ton(5870, t + d, 1.2, { l: .07, ziel: z }); }); return 3; },
  wasser: (t, z) => { rausch(t, 3.4, { f: 700, bis: 1100, typ: 'bandpass', q: .6, l: .16, a: .5, ziel: z }); rausch(t, 3.4, { f: 2600, bis: 2100, typ: 'bandpass', q: .7, l: .06, a: .6, ziel: z }); for (let i = 0; i < 34; i++) { const f = 320 + Math.random() * 650; ton(f, t + .1 + Math.random() * 3, .05 + Math.random() * .08, { bis: f * (1.4 + Math.random() * .8), l: .03 + Math.random() * .08, ziel: z }); } return 3.5; },
  uhr: (t, z) => { for (let i = 0; i < 6; i++) if (hatSchlag('klanghoelzer')) schlag('klanghoelzer', t + i * .5, { laut: .4, rate: i % 2 ? .82 : 1, dauer: .09, ziel: z }); else ton(i % 2 ? 1500 : 1900, t + i * .5, .035, { l: .3, typ: 'square', filter: ['bandpass', 2200, 4], ziel: z }); return 3.1; },
};
// ---------- Musik auf dem Weg ----------
const LISTE = { herbst: ['pfad', 'herbst'], winter: ['winter', 'pfad'], jaenner: ['nacht', 'pfad'], fruehling: ['fruehling', 'pfad'], sommer: ['sommer', 'pfad'] };
let weg = null;
/** Hintergrundmusik passend zur Jahreszeit: ein Stück, dann eine Atempause mit Naturklang, dann das nächste. */
export function musik(b, zeit = 'herbst') {
  if (!b) { if (weg) { clearTimeout(weg.t); weg.k?.stopp(.8); weg.n?.(); weg = null; } return; } if (weg?.zeit === zeit) return; musik(false); if (!stufe || !an) return; const l = LISTE[zeit] || LISTE.herbst; const w = (weg = { zeit, i: 0 });
  const los = () => { if (weg !== w) return; w.k = musikstueck(l[w.i++ % l.length], { laut: .8, runden: 1, ein: 1.2, fertig: () => { if (weg === w) w.t = setTimeout(los, 9000 + Math.random() * 6000); } }); }; w.t = setTimeout(los, 500); w.n = natur(zeit);
}
/** Vereinzelte leise Naturklänge: Vögel im Frühling und Sommer, Wind im Winter, Blätter im Herbst. */
function natur(zeit) {
  let tot = false, t = 0; const vogel = (z, p) => { const f = 2300 + Math.random() * 1500, n = 2 + Math.floor(Math.random() * 5), a = Math.random() < .5; const g = ac.createGain(); g.gain.value = 1; let e = g; if (ac.createStereoPanner) { e = ac.createStereoPanner(); e.pan.value = p; g.connect(e); } e.connect(musikG); for (let i = 0; i < n; i++) { const h = f * (a ? 1 + i * .06 : 1 - i * .04); ton(h, z + i * .14, .09 + Math.random() * .05, { bis: h * (Math.random() < .5 ? 1.22 : .84), l: .05, a: .012, ziel: g }); } setTimeout(() => e.disconnect(), 3000); };
  const los = () => { if (tot) return; if (!document.hidden && ac?.state === 'running') { const z = ac.currentTime + .05; try { if (zeit === 'fruehling' || zeit === 'sommer') vogel(z, Math.random() * 1.6 - .8); else rausch(z, 3.5, { f: 260 + Math.random() * 200, bis: 420 + Math.random() * 300, typ: 'bandpass', q: 1.6, l: .05, a: 1.4, ziel: musikG }); } catch { /* egal */ } } t = setTimeout(los, 3500 + Math.random() * 7000); }; t = setTimeout(los, 2500); return () => { tot = true; clearTimeout(t); };
}
