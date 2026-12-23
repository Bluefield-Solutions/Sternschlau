// Eingesprochene Vorlesestimme: Jeder Satz liegt als kleine Aufnahme (Opus) in einem Tonpaket. Gesprochen hat sie vorab ein Sprachmodell (tools/stimme), auf dem Gerät wird nichts berechnet.
// Aufbau: stimme/index-<summe>.bin sagt zu jedem Satz, in welchem Paket er liegt. Die Pakete werden bei Bedarf geladen und bleiben danach auf dem Gerät, auch ohne Netz.
import { OpusDecoder } from 'opus-decoder';
const SP = (globalThis.SP ??= {}); const LAGER = 'stimme'; const RATE = 48000;

/** Teilt gut sprechbaren Text in Sätze. App und Einsprechen benutzen dieselbe Regel, sonst passen die Schlüssel nicht. */
export function saetze(t) {
  const s = String(t), l = []; let a = 0;
  for (const m of s.matchAll(/[.!?…]+/g)) {
    const e = m.index + m[0].length, nach = s.slice(e); if (nach && !/^[\s)\]]/.test(nach)) continue; const n = nach.trimStart(), vor = s.slice(a, m.index);
    if (/^\p{Ll}/u.test(n) && !/[!?]/.test(m[0]) && (m[0] !== '.' || /(^|\s)(der|die|das|den|dem|des|am|im|zum|zur|vom|beim)\s+\d+$/i.test(vor) || /(^|[\s(])(\p{L}{1,2}|usw|evtl|inkl|bes|geb|gest|vgl)$/u.test(vor))) continue; if (n && m[0] === '.' && (/(^|[\s(])(St|Dr|Nr|ca|bzw|Hl|hl|v|n|d|z|Mio|Abb)$/.test(vor) || (/(^|[\s(])\d+$/.test(vor) && ORDNUNG(vor, n)))) continue;
    l.push(s.slice(a, e)); a = e;
  }
  l.push(s.slice(a)); return l.map(x => x.trim()).filter(x => /[\p{L}\d]/u.test(x));
}
// „am 3. Mai“ und „in der 1. Person“ sind kein Satzende, „Das sind 14. Also“ schon.
const ORDNUNG = (vor, n) => /^(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|Klasse|Person|Fall|Vergangenheit|Jahrhundert|Stock|Advent|Steigerungsstufe|Abschnitt|Strophe|Stelle)\b/.test(n) || (/(^|\s)(der|die|das|den|dem|des|am|im|zum|zur|vom|beim)\s+\d+$/i.test(vor) && /^\p{Lu}\p{L}{2,}/u.test(n) && !/^(Dann|Also|Das|Die|Der|Den|Dem|Ein|Eine|Es|Du|Wie|Was|Wer|Wo|Und|Aber|Jetzt|Zähl|Rechne|So|Nun|Von|Bei|Dazu|Danach|Zuerst|Schau|Wenn|Weil|Sie|Er|Wir|Ich|Man|Hier|Dort|Alle|Noch|Merke|Denk|Geh|Mit|Beide|Zusammen|Welche\p{L}*|Richtig|Nimm|Setze|Prüfe|Tippe|Male|Auf|Im|In|Am|An|Nach|Vor|Bis|Darum|Deshalb|Da|Stelle|Zwischen|Kleiner|Größer|Minus|Plus|Mal|Geteilt)\b/u.test(n));
/** Schlüssel eines Satzes: 48 Bit als Zahl. Leerraum, Groß- und Kleinschreibung und ein Punkt am Ende zählen nicht: „der Hund“ und „Der Hund.“ teilen sich eine Aufnahme. */
export function schluessel(satz, lang = 'de') {
  const s = lang + '|' + satz.toLowerCase().replace(/\s+/g, ' ').replace(/([^.\s])\s?[.:]$/, '$1').trim(); let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (b >>> 16) * 4294967296 + (a >>> 0);
}

// ---------- Pakete ----------
let index = null, indexLauf = null; const pakete = new Map(), laeuft = {}; const HALTEN = 14; // so viele Pakete bleiben im Arbeitsspeicher
async function hole(pfad) {
  let lager = null; try { lager = await globalThis.caches?.open(LAGER); const r = await lager?.match('./' + pfad); if (r) return await r.arrayBuffer(); } catch { lager = null; }
  if (globalThis.navigator?.onLine === false) throw new Error('ohne Netz'); const r = await fetch('./' + pfad); if (!r.ok) throw new Error(pfad + ' ' + r.status); const b = await r.arrayBuffer(); lager?.put('./' + pfad, new Response(b.slice(0))).catch(() => {}); return b;
}
/** Gibt es in dieser Fassung eine eingesprochene Stimme? */
export const hatTonstimme = () => !!SP.stimme && !!globalThis.WebAssembly && !!(globalThis.AudioContext || globalThis.webkitAudioContext);
export function ladeIndex() {
  if (!hatTonstimme()) return Promise.resolve(null);
  return (indexLauf ??= hole('stimme/' + SP.stimme.index).then(b => { const d = new DataView(b), n = d.getUint32(0, true), m = new Map(); for (let i = 0, p = 4; i < n; i++, p += 8) m.set(d.getUint16(p + 4, true) * 4294967296 + d.getUint32(p, true), d.getUint16(p + 6, true)); return (index = m); }).catch(() => { indexLauf = null; return null; }));
}
/** Paket: Zahl der Sätze, dann je Satz 6 Byte Schlüssel und 4 Byte Anfang, dann die Aufnahmen. Eine Aufnahme ist eine Folge von (2 Byte Länge, Opus-Bild). */
function ladePaket(nr) {
  const da = pakete.get(nr); if (da) { pakete.delete(nr); pakete.set(nr, da); return Promise.resolve(da); }
  return (laeuft[nr] ??= hole('stimme/' + SP.stimme.pakete[nr][1]).then(b => {
    const d = new DataView(b), n = d.getUint32(0, true), wo = new Map(); for (let i = 0, p = 4; i < n; i++, p += 10) wo.set(d.getUint16(p + 4, true) * 4294967296 + d.getUint32(p, true), [d.getUint32(p + 6, true), i + 1 < n ? d.getUint32(p + 16, true) : b.byteLength]);
    const x = { b: new Uint8Array(b), wo }; pakete.set(nr, x); while (pakete.size > HALTEN) pakete.delete(pakete.keys().next().value); return x;
  }).finally(() => { delete laeuft[nr]; }));
}
const paketNr = name => SP.stimme.pakete.findIndex(p => p[0] === name);
/** Lädt das Paket eines Kapitels (oder „ui“) im Voraus, damit das Vorlesen sofort beginnt. */
export async function stimmeVorladen(name) { if (!hatTonstimme()) return; const nr = paketNr(name); if (nr >= 0) await Promise.all([ladeIndex(), ladePaket(nr)]).catch(() => {}); }
/** Liegen alle Pakete dieser Klassen auf dem Gerät? Liefert [vorhanden, alle, fehlende Bytes]. */
export async function stimmeStand(klassen) { if (!hatTonstimme()) return [0, 0, 0]; const l = SP.stimme.pakete.filter(p => p[2] === 0 || klassen.includes(p[2])); let da = 0, fehlt = 0; try { const c = await caches.open(LAGER); for (const p of l) { if (await c.match('./stimme/' + p[1])) da++; else fehlt += p[3]; } } catch { return [0, l.length, 0]; } return [da, l.length, fehlt]; }
export async function stimmeLaden(klassen, melde) { const l = SP.stimme.pakete.filter(p => p[2] === 0 || klassen.includes(p[2])); let n = 0; await ladeIndex(); const reihe = [...l]; await Promise.all([0, 1, 2].map(async () => { while (reihe.length) { await hole('stimme/' + reihe.shift()[1]); melde?.(++n, l.length); } })); }
/** Räumt Pakete früherer Fassungen weg. Die Namen enthalten die Prüfsumme, gleicher Name heißt gleicher Inhalt. */
export async function stimmeAufraeumen() { if (!hatTonstimme() || !globalThis.caches) return; try { const gilt = new Set([SP.stimme.index, ...SP.stimme.pakete.map(p => p[1])]); const c = await caches.open(LAGER); for (const r of await c.keys()) if (!gilt.has(r.url.split('/').pop())) await c.delete(r); } catch { /* egal */ } }

// ---------- Aufnahme zu einem Satz ----------
let dek = null; const dekoder = () => (dek ??= (async () => { const d = new OpusDecoder({ sampleRate: RATE, channels: 1, streamCount: 1, coupledStreamCount: 0, channelMappingTable: [0], preSkip: 0 }); await d.ready; return d; })());
const VORLAUF = 312; // Anlauf des Opus-Kodierers bei 48 kHz
async function aufnahme(k) {
  let x = null; for (const p of pakete.values()) if (p.wo.has(k)) { x = p; break; } if (!x) { const nr = index?.get(k); if (nr === undefined) return null; x = await ladePaket(nr); }
  const o = x.wo.get(k); if (!o) return null; const bilder = []; for (let p = o[0]; p + 2 <= o[1];) { const n = x.b[p] | (x.b[p + 1] << 8); p += 2; if (!n) break; bilder.push(x.b.subarray(p, p + n)); p += n; }
  const d = await dekoder(); await d.reset(); const r = d.decodeFrames(bilder); return r.samplesDecoded ? r.channelData[0].slice(VORLAUF, r.samplesDecoded) : null;
}
/** Langsamer oder schneller sprechen, ohne dass die Stimme tiefer oder höher wird (Überlappen ähnlicher Stücke). */
export function strecke(x, tempo) {
  if (Math.abs(tempo - 1) < .02 || x.length < 4800) return x; const N = 1440, H = N / 2, S = 360; const aus = new Float32Array(Math.ceil(x.length / tempo) + N); const f = new Float32Array(N); for (let i = 0; i < N; i++) f[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
  let vor = 0, p = 0; for (let i = 0; i < H; i++) aus[i] = x[i]; for (let i = H; i < N; i++) aus[i] = x[i] * f[i]; p = H;
  while (true) {
    const ziel = Math.round(p * tempo); if (ziel + N + S >= x.length) break; const soll = vor + H; let best = 0, wert = -Infinity;
    for (let s = -S; s <= S; s += 6) { const a = ziel + s; if (a < 0) continue; let c = 0, e = 1e-6; for (let i = 0; i < H; i += 6) { c += x[a + i] * x[soll + i]; e += x[a + i] * x[a + i]; } c /= Math.sqrt(e); if (c > wert) { wert = c; best = s; } }
    const a = Math.max(0, ziel + best); for (let i = 0; i < N; i++) aus[p + i] += x[a + i] * f[i]; vor = a; p += H;
  }
  const rest = vor + H; let i = 0; for (; rest + i < x.length && p + i < aus.length; i++) aus[p + i] = i < H ? aus[p + i] + x[rest + i] * f[i] : x[rest + i]; return aus.subarray(0, p + i);
}

// ---------- Abspielen ----------
let holeTon = () => null; let quelle = null;
/** audio.js meldet hier Tonausgabe und Mischpult an. fn() → { ac, ziel } oder null */
export const verbindeTon = fn => { holeTon = fn; };
export function tonstimmeStopp() { const q = quelle; quelle = null; if (!q) return; try { q.g.gain.setTargetAtTime(0, q.ac.currentTime, .012); q.s.stop(q.ac.currentTime + .06); } catch { /* egal */ } q.ok(); }
const frist = (p, ms) => Promise.race([p, new Promise((_, n) => setTimeout(() => n(new Error('zu langsam')), ms))]);
/** Holt alle Sätze eines Textes. Ergebnis: Liste aus Aufnahme oder null (fehlt). ohne(satz) liefert eine Ersatzfassung, z. B. ohne den Vornamen. */
export async function besorge(liste, lang, ohne) {
  if (!hatTonstimme()) return null; if (!index && !(await frist(ladeIndex(), 4000).catch(() => null))) return null;
  return Promise.all(liste.map(async s => { try { const x = await frist(aufnahme(schluessel(s, lang)), 4000); if (x) return x; const e = ohne?.(s); return e === '' ? new Float32Array(1) : e ? await frist(aufnahme(schluessel(e, lang)), 4000) : null; } catch { return null; } }));
}
/** Spielt eine Aufnahme. Liefert false, wenn der Ton noch nicht freigegeben ist (vor der ersten Berührung). */
export async function spiele(x, tempo = 1, pause = 0) {
  const t = holeTon(); if (!t) return false; if (t.ac.state !== 'running') { await Promise.race([t.ac.resume?.().catch(() => {}), new Promise(r => setTimeout(r, 400))]); if (t.ac.state !== 'running') return false; }
  const y = strecke(x, tempo); const b = t.ac.createBuffer(1, Math.max(1, y.length), RATE); b.getChannelData(0).set(y); const s = t.ac.createBufferSource(), g = t.ac.createGain(); s.buffer = b; g.gain.value = 1; s.connect(g); g.connect(t.ziel);
  await new Promise(ok => { const q = { s, g, ac: t.ac, ok }; quelle = q; const z = setTimeout(ok, (y.length / RATE + pause) * 1000 + 1500); s.onended = () => { clearTimeout(z); if (quelle === q) quelle = null; ok(); }; s.start(t.ac.currentTime + pause); }); return true;
}
