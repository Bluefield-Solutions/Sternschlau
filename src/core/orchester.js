// Orchester: echte Instrumentenaufnahmen (CC0, siehe research/lizenzen.md), Mischpult mit Raumklang und ein kleiner Notenspieler.
// Pakete liegen als Skripte unter ton/ (läuft im Netz, als Datei und in der Einzeldatei). Fehlt ein Paket, springt audio.js mit Rechentönen ein.
import { skript } from './pakete.js';
const SP = (globalThis.SP ??= {}); SP.toene ??= {};
export const M = { ac: null, aus: null, effekt: null, musik: null, hall: null, tonart: 0 };
const instr = {}, schlagz = {}, laden = {};

/** Mischpult: Effekte und Musik getrennt, gemeinsamer Raum, sanfter Begrenzer am Ende. */
export function baueMischpult(ac) {
  M.ac = ac; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -9; lim.knee.value = 8; lim.ratio.value = 12; lim.attack.value = .003; lim.release.value = .18; M.aus = lim; lim.connect(ac.destination);
  M.effekt = ac.createGain(); M.effekt.gain.value = .9; M.effekt.connect(lim); M.musik = ac.createGain(); M.musik.gain.value = 1; M.musik.connect(lim);
  try { const h = ac.createConvolver(); h.normalize = true; h.buffer = raum(ac, 1.5); const v = ac.createGain(); v.gain.value = .8; h.connect(v); v.connect(lim); M.hall = h; } catch { M.hall = null; }
  return M;
}
function raum(ac, s) {
  const n = Math.round(ac.sampleRate * s), b = ac.createBuffer(2, n, ac.sampleRate); let z = 7; const zuf = () => ((z = (z * 16807) % 2147483647) / 1073741823.5) - 1;
  for (let k = 0; k < 2; k++) { const x = b.getChannelData(k); let l = 0; for (let i = 0; i < n; i++) { const t = i / n; const g = .75 * (1 - t) + .08; l += (zuf() - l) * g; x[i] = l * Math.pow(1 - t, 2.6) * Math.exp(-3.2 * t) * (i < 200 ? i / 200 : 1); } for (const [ms, a] of [[11, .5], [19, .38], [27, .3], [41, .2]]) { const j = Math.round((ms + k * 2.3) / 1000 * ac.sampleRate); if (j < n) x[j] += a * (k ? -1 : 1); } }
  return b;
}
const dekodiere = (ac, ab) => new Promise((ok, nein) => { const p = ac.decodeAudioData(ab, ok, nein); p?.then?.(ok, nein); });
/** Lädt ein Klangpaket: 'musik' | 'schule' | 'schlag' | 'tasten'. */
export function ladeTon(p) {
  if (!M.ac) return Promise.resolve(false);
  return (laden[p] ??= (async () => {
    if (!SP.toene[p]) await skript(`ton/${p}.js`); const { mp3, z } = SP.toene[p]; const r = atob(mp3), u = new Uint8Array(r.length); for (let i = 0; i < r.length; i++) u[i] = r.charCodeAt(i);
    const b = await dekodiere(M.ac, u.buffer); delete SP.toene[p].mp3; const x = b.getChannelData(0), sr = b.sampleRate; const erst = Object.values(z.t)[0][0]; let sp = 0; const e = Math.round(.35 * sr); for (let i = 0; i < e; i++) sp = Math.max(sp, Math.abs(x[i])); let i = 0; while (i < e && Math.abs(x[i]) < sp * .1) i++; const v = Math.max(-.01, Math.min(.12, i / sr - z.o)); void erst;
    for (const [n, l] of Object.entries(z.t)) { const t = l.map(([m, a, d]) => ({ m, b, a: Math.max(0, a + v), d })); if (l[0][0] === null) schlagz[n] = t[0]; else instr[n] = t; } return true;
  })().catch(f => { delete laden[p]; console.warn('Klangpaket ' + p + ': ' + (f?.message || f)); return false; }));
}
export const hatInstr = n => !!instr[n]; export const hatSchlag = n => !!schlagz[n];
/** Ausklingen in Sekunden nach dem Notenende; 'frei' = klingt immer natürlich aus. */
const FREI = { harfe: 1, glocken: 1, vibraphon: 1, marimba: 1, zupf: 1, cellozupf: 1, bass: 1, xylophon: 1 }; const AUS = { klavier: .35, streicher: .45, celli: .45, horn: .3, querfloete: .16, klarinette: .14, geige: .14, trompete: .12, floete: .09, orgel: .12 }; const EIN = { streicher: .12, celli: .1, horn: .03, orgel: .02 };
function weg(ac, g, ziel, pan, hall) { let e = g; if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); e = p; } e.connect(ziel); if (hall && M.hall) { const h = ac.createGain(); h.gain.value = hall; e.connect(h); h.connect(M.hall); return [e, h]; } return [e]; }
export function note(n, midi, t, d, { laut = 1, pan = 0, hall = .22, ziel = M.musik } = {}) {
  const ac = M.ac, l = instr[n]; if (!ac || !l) return null; let s = l[0]; for (const x of l) if (Math.abs(x.m - midi) < Math.abs(s.m - midi)) s = x;
  const r = 2 ** ((midi - s.m) / 12), da = s.d / r, q = ac.createBufferSource(), g = ac.createGain(); q.buffer = s.b; q.playbackRate.value = r; const frei = FREI[n], a = AUS[n] ?? .15; let e = frei ? da : Math.min(da, d + a); t = Math.max(t, ac.currentTime);
  if (!frei && d + a > da + .05) { const rest = d - da + .5; if (rest > .15) note(n, midi, t + da - .55, rest, { laut, pan, hall, ziel }); }
  const an = EIN[n] || .002; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(laut, t + an); if (!frei && e < da) { g.gain.setValueAtTime(laut, t + Math.max(an, e - a)); g.gain.exponentialRampToValueAtTime(.0008, t + e); }
  q.connect(g); const k = weg(ac, g, ziel, pan, hall); q.start(t, s.a, Math.min(s.d, (e + .02) * r)); q.onended = () => { for (const x of [q, g, ...k]) try { x.disconnect(); } catch { /* egal */ } }; return { g, q, stopp(z = .05) { try { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(0, ac.currentTime, z); q.stop(ac.currentTime + z * 6); } catch { /* egal */ } } };
}
export function schlag(n, t, { laut = 1, rate = 1, pan = 0, hall = .16, ziel = M.effekt, dauer } = {}) {
  const ac = M.ac, s = schlagz[n]; if (!ac || !s) return null; const q = ac.createBufferSource(), g = ac.createGain(); q.buffer = s.b; q.playbackRate.value = rate; t = Math.max(t, ac.currentTime); g.gain.setValueAtTime(laut, t); const e = Math.min(dauer || 99, s.d / rate); if (dauer) { g.gain.setValueAtTime(laut, t + e * .6); g.gain.linearRampToValueAtTime(0, t + e); }
  q.connect(g); const k = weg(ac, g, ziel, pan, hall); q.start(t, s.a, Math.min(s.d, e * rate)); q.onended = () => { for (const x of [q, g, ...k]) try { x.disconnect(); } catch { /* egal */ } }; return { g, q };
}

// ---------- Notenspieler ----------
const STUFE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, h: 11, b: 10 };
/** Deutsche Notennamen: c'4 = c1 Viertel, c''8. punktiert, g, tiefer, r2 Pause, <c' e'>4 Akkord. → [[Beginn, midi, Länge], …] in Vierteln */
export function lies(text) { let t = 0; const o = []; for (const m of String(text).matchAll(/(r|<[^>]+>|[a-h](?:is|es|s)?[,']*)(\d+)?(\.)?/g)) { const d = 4 / (+m[2] || 4) * (m[3] ? 1.5 : 1); if (m[1] !== 'r') for (const x of m[1].replace(/[<>]/g, '').trim().split(/\s+/)) o.push([t, hoehe(x), d]); t += d; } o.lang = t; return o; }
export function hoehe(x) { const m = x.match(/^([a-h])(is|es|s)?([,']*)$/); if (!m) return 60; let o = 0; for (const c of m[3]) o += c === "'" ? 1 : -1; return 48 + 12 * o + STUFE[m[1]] + (m[2] === 'is' ? 1 : m[2] ? -1 : 0); }
const ART = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], sus: [0, 5, 7], dim: [0, 3, 6], 6: [0, 4, 7, 9], m6: [0, 3, 7, 9], add9: [0, 4, 7, 14] };
const WURZEL = x => STUFE[x[0].toLowerCase()] + (x[1] === '#' ? 1 : x[1] === 'b' ? -1 : 0);
function akkord(s) { const [h, b] = s.split('/'); const m = h.match(/^([A-H][#b]?)(.*)$/); const w = WURZEL(m[1]); const art = ART[m[2]] || ART['']; return { w, bass: b ? WURZEL(b) : w, t: art.map(x => (w + x) % 12), kl: art }; }
/** „C | F G | Am“ → je Takt gleichmäßig verteilte Akkorde [[Beginn, Länge, Akkord], …] */
function harmonie(text, takt) { const o = []; text.split('|').forEach((b, i) => { const l = b.trim().split(/\s+/).filter(Boolean); l.forEach((x, j) => o.push([i * takt + j * takt / l.length, takt / l.length, akkord(x)])); }); return o; }
const leiter = (a, von, n) => { const o = []; for (let m = von; o.length < n && m < 120; m++) if (a.t.includes(((m % 12) + 12) % 12)) o.push(m); return o; };
function lage(a, mitte, vor) { let best = null, bw = 1e9; for (let b = mitte - 9; b <= mitte + 5; b++) { if (!a.t.includes(((b % 12) + 12) % 12)) continue; const l = leiter(a, b, a.t.length > 3 ? 4 : 3); if (l.length < 3) continue; const w = vor ? l.reduce((s, x, i) => s + Math.abs(x - (vor[i] ?? x)), 0) : Math.abs((l[0] + l[l.length - 1]) / 2 - mitte); if (w < bw) { bw = w; best = l; } } return best; }
const tief = (pc, von) => { let m = von; while (((m % 12) + 12) % 12 !== pc) m++; return m; };

/** Rechnet ein Stück in eine sortierte Ereignisliste um. Ereignis: [Zeit in Vierteln, Instrument, Tonhöhe|null, Länge, Stärke, Panorama, Schicht] */
export function setze(S) {
  const takt = S.takt || 4, E = []; let t0 = 0, z = 11; const zuf = () => ((z = (z * 16807) % 2147483647) / 2147483647); const zaehl = {};
  for (const abschnitt of S.form) {
    const [tn, ...marken] = abschnitt.split('.'); const T = S.teile[tn]; const H = harmonie(T.akk, takt), len = T.akk.split('|').length * takt; zaehl[tn] = (zaehl[tn] || 0) + 1;
    S.spuren.forEach((sp, nr) => {
      const [ins, stil, o = {}] = sp; if (o.in && !o.in.split(' ').some(x => x === tn || x === abschnitt || marken.includes(x))) return; const lt = o.laut ?? 1, pan = o.pan || 0; let vor = null;
      const rein = (b, m, d, v = 1) => { let bb = b; if (S.swing) { const f = b % 1; if (Math.abs(f - .5) < .01) bb = b - .5 + S.swing; } E.push([t0 + bb, ins, m === null ? null : m + (S.trans || 0), d, lt * v * (.94 + zuf() * .12), pan, nr]); };
      if (stil === 'mel' || stil === 'unter') { const q = T[o.q || 'mel']; if (!q) return; for (const [b, m, d] of lies(q)) { if (b >= len) break; let mm = m; if (stil === 'unter') { const h = H.find(x => b >= x[0] - .01 && b < x[0] + x[1] - .01) || H[0]; mm = m - 3; while (!h[2].t.includes(((mm % 12) + 12) % 12)) mm--; } rein(b, mm + 12 * (o.okt || 0), d * (o.kurz || .96), b % takt < .01 ? 1.06 : 1); } }
      else if (stil === 'schlag') { const p = o.p; const st = o.schritt || .5; for (let b = 0, i = 0; b < len - .001; b += st, i++) { const c = p[i % p.length]; if (c === 'x') rein(b, null, 0); else if (c === 'o') rein(b, null, 0, .55); else if (c === 'X') rein(b, null, 0, 1.3); } }
      else for (const [b, d, a] of H) {
        if (stil === 'flaeche') { vor = lage(a, o.mitte || 64, vor); vor.forEach((m, i) => rein(b, m, d * .98, i ? .85 : 1)); }
        else if (stil === 'arp') { const p = o.p.split(' '), st = o.schritt || .5, l = leiter(a, o.von || 48, 12); for (let i = 0; i * st < d - .001; i++) { const c = p[(Math.round(b / st) + i) % p.length]; if (c === '.') continue; const k = c === '?' ? Math.floor(zuf() * 6) : +c; if (c === '?' && zuf() < .35) continue; rein(b + i * st, l[k], st * (o.halt || 1), i ? .86 : 1); } }
        else if (stil === 'akk') { vor = lage(a, o.mitte || 66, vor); const st = o.schritt || .5; for (let i = 0; i * st < d - .001; i++) { const c = o.p[(Math.round(b / st) + i) % o.p.length]; if (c === '.') continue; vor.forEach(m => rein(b + i * st, m, st * (o.halt || .8), c === 'o' ? .6 : .9)); } }
        else if (stil === 'bass') { const st = o.schritt || .5, r = tief(a.bass, o.von || 36), f = tief((a.w + a.kl[2]) % 12, r + 1 > (o.von || 36) + 7 ? (o.von || 36) - 2 : r + 1), dr = tief((a.w + a.kl[1]) % 12, r + 1); for (let i = 0; i * st < d - .001; i++) { const c = o.p[(Math.round(b / st) + i) % o.p.length]; if (c === '.') continue; rein(b + i * st, c === 'R' ? r : c === '5' ? f : c === '3' ? dr : r + 12, st * (o.halt || 1.6), c === 'R' ? 1 : .85); } }
      }
    }); t0 += len;
  }
  E.sort((a, b) => a[0] - b[0]); E.lang = t0; return E;
}
const fertig = new Map(); const alle = new Set();
/** Spielt ein Stück in Endlosschleife (oder `runden` mal). Steuerung: laut(0–1), staerke(0–1) blendet Schichten ein, tempo(Faktor), pause(b), stopp(). */
export function starteStueck(S, { laut = 1, staerke = 1, runden = Infinity, ein = .6, ziel = M.musik, fertig: ende } = {}) {
  const ac = M.ac; if (!ac || !S) return null; let E = fertig.get(S); if (!E) fertig.set(S, (E = setze(S)));
  const g = ac.createGain(); g.gain.setValueAtTime(.0001, ac.currentTime); g.gain.linearRampToValueAtTime((S.laut ?? 1) * laut, ac.currentTime + ein); g.connect(ziel);
  const sch = S.spuren.map(sp => { const x = ac.createGain(); x.gain.value = deck(sp[2]?.ab, staerke); x.connect(g); return x; }); let i = 0, r = 0, faktor = 1, tot = false, ruht = false; let anker = ac.currentTime + .12, beat0 = 0; const zt = b => anker + (b - beat0) * 60 / (S.tempo * faktor);
  function deck(ab, s) { return ab === undefined ? 1 : Math.max(0, Math.min(1, (s - ab) / .2)); }
  const plane = () => { if (tot || ruht) return; const bis = ac.currentTime + (document.hidden ? 1.6 : .45); let b = E[i]; while (b && zt(b[0] + r * E.lang) < bis) { const t = zt(b[0] + r * E.lang); if (t > ac.currentTime - .06 && sch[b[6]].gain.value > .001) { const d = b[3] * 60 / (S.tempo * faktor), o = { laut: b[4], pan: b[5], hall: (S.hall ?? .25), ziel: sch[b[6]] }; if (b[2] === null) schlag(b[1], t, o); else note(b[1], b[2], t, d, o); } i++; if (i >= E.length) { i = 0; r++; if (r >= runden) { const z = Math.max(0, zt(r * E.lang) - ac.currentTime); setTimeout(() => { if (!tot) { k.stopp(.8); ende?.(); } }, z * 1000 + 300); ruht = true; return; } } b = E[i]; } };
  const uhr = setInterval(plane, 90); if (S.tonart !== undefined) M.tonart = S.tonart;
  const jetztBeat = () => beat0 + (ac.currentTime - anker) * S.tempo * faktor / 60; let pb = 0;
  const k = {
    laut(v, z = .4) { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(Math.max(.0001, (S.laut ?? 1) * v), ac.currentTime, z / 3); }, staerke(v, z = 1.2) { S.spuren.forEach((sp, j) => { if (sp[2]?.ab !== undefined) sch[j].gain.setTargetAtTime(deck(sp[2].ab, v), ac.currentTime, z / 3); }); },
    tempo(f) { const b = jetztBeat(); beat0 = b; anker = ac.currentTime; faktor = f; }, beat: jetztBeat, get faktor() { return faktor; },
    pause(b) { if (b && !ruht) { pb = jetztBeat(); ruht = true; g.gain.setTargetAtTime(.0001, ac.currentTime, .08); } else if (!b && ruht && !tot) { beat0 = pb; anker = ac.currentTime + .15; const lb = pb - r * E.lang; i = E.findIndex(x => x[0] >= lb); if (i < 0) { i = 0; r++; } ruht = false; g.gain.setTargetAtTime((S.laut ?? 1) * laut, ac.currentTime + .1, .15); } },
    stopp(z = .5) { if (tot) return; tot = true; clearInterval(uhr); alle.delete(k); M.tonart = 0; g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(.0001, ac.currentTime, z / 3); setTimeout(() => { for (const x of [...sch, g]) try { x.disconnect(); } catch { /* egal */ } }, z * 1000 + 3000); },
  }; alle.add(k); plane(); return k;
}
export const stoppAlles = () => [...alle].forEach(k => k.stopp(.2));
