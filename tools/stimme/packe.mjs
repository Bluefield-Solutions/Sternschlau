// Macht aus eingesprochenen Sätzen Tonpakete für die App: node tools/stimme/packe.mjs <liste.json> <ordner mit <schlüssel>.ogg>
// liste.json kommt aus sammle.mjs. Ergebnis: assets/stimme/{verzeichnis.json, index-<summe>.bin, <paket>-<summe>.bin}
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { schluessel } from '../../src/core/tonstimme.js';
const [liste, ordner] = process.argv.slice(2), Z = path.resolve(import.meta.dirname, '../../assets/stimme'); const summe = b => createHash('sha256').update(b).digest('hex').slice(0, 10);
/** Holt die Opus-Bilder aus einer Ogg-Datei (ohne die zwei Kopfpakete). */
export function bilder(b) { const l = []; let rest = [], p = 0; while (p + 27 <= b.length) { if (b.toString('latin1', p, p + 4) !== 'OggS') throw new Error('kein Ogg'); const n = b[p + 26]; let q = p + 27 + n; for (let i = 0; i < n; i++) { const g = b[p + 27 + i]; rest.push(b.subarray(q, q + g)); q += g; if (g < 255) { l.push(Buffer.concat(rest)); rest = []; } } p = q; } return l.slice(2); }
const zahl48 = k => { const b = Buffer.alloc(6); b.writeUIntLE(k, 0, 6); return b; };
const P = new Map(); let fehlt = 0; for (const { s, l, p } of JSON.parse(fs.readFileSync(liste))) { const k = schluessel(s, l), f = `${ordner}/${k.toString(16).padStart(12, '0')}.ogg`; if (!fs.existsSync(f)) { fehlt++; continue; } for (const n of p) { if (!P.has(n)) P.set(n, new Map()); P.get(n).set(k, f); } }
fs.rmSync(Z, { recursive: true, force: true }); fs.mkdirSync(Z, { recursive: true }); const pakete = [], wo = new Map();
for (const [name, m] of [...P].sort((a, b) => (a[0] === 'ui' ? -1 : b[0] === 'ui' ? 1 : a[0] < b[0] ? -1 : 1))) {
  const T = [], K = Buffer.alloc(4 + m.size * 10); K.writeUInt32LE(m.size, 0); let ort = K.length, i = 0;
  for (const [k, f] of m) { zahl48(k).copy(K, 4 + i * 10); K.writeUInt32LE(ort, 10 + i * 10); i++; for (const x of bilder(fs.readFileSync(f))) { const n = Buffer.alloc(2); n.writeUInt16LE(x.length, 0); T.push(n, x); ort += 2 + x.length; } if (!wo.has(k)) wo.set(k, pakete.length); }
  const b = Buffer.concat([K, ...T]), datei = `${name}-${summe(b)}.bin`; fs.writeFileSync(`${Z}/${datei}`, b); pakete.push([name, datei, name === 'ui' ? 0 : +(name.match(/^k?(\d)/)?.[1] || 0), b.length]);
}
const I = Buffer.alloc(4 + wo.size * 8); I.writeUInt32LE(wo.size, 0); let i = 0; for (const [k, n] of wo) { zahl48(k).copy(I, 4 + i * 8); I.writeUInt16LE(n, 10 + i * 8); i++; } const index = `index-${summe(I)}.bin`; fs.writeFileSync(`${Z}/${index}`, I);
fs.writeFileSync(`${Z}/verzeichnis.json`, JSON.stringify({ index, pakete })); console.log(`${wo.size} Sätze in ${pakete.length} Paketen, ${(pakete.reduce((a, p) => a + p[3], 0) / 1e6).toFixed(1)} MB, ohne Aufnahme: ${fehlt}`);
