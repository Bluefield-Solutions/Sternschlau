// Sammelt alles, was die App vorliest, Satz für Satz: node tools/stimme/sammle.mjs <Klassen, z. B. 1,3> <Würfelrunden> <ausgabe.json>
// Ergebnis: [{ k: Schlüssel, s: Satz, l: 'de'|'en', t: Aussprachefassung, p: [Pakete] }]. Pakete: „ui“ (Oberfläche, Baumhaus, Spiele) und je Kapitel eines. Satzteilung und Schlüssel kommen aus der App selbst.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { build } from 'esbuild';
const W = path.resolve(import.meta.dirname, '../..') + '/', S = W + 'src/'; const [KL, RUNDEN, AUS] = [(process.argv[2] || '1,2,3,4').split(',').map(Number), +(process.argv[3] || 12), process.argv[4] || W + 'tmp/stimme.json'];
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} }; globalThis.Path2D ??= class { addPath() {} moveTo() {} lineTo() {} arc() {} ellipse() {} rect() {} roundRect() {} quadraticCurveTo() {} bezierCurveTo() {} closePath() {} arcTo() {} };
const lade = f => import(pathToFileURL(S + f)); const { bereite, loesung } = await lade('core/aufgabe.js'), { sprechtext } = await lade('core/sprache.js'), { saetze, schluessel } = await lade('core/tonstimme.js'), { saatFuer } = await lade('core/zufall.js');
const { klingtEnglisch, laut } = await import(pathToFileURL(import.meta.dirname + '/laut.mjs')); const M = new Map(); const auf = (paket, t, l = 'de') => { for (const s of saetze(sprechtext(t ?? '', l))) { const n = s.replace(/\s+/g, ' ').trim(); const k = schluessel(n, l); const e = M.get(k) || { s: n, l, p: new Set() }; e.p.add(paket); M.set(k, e); } };
const nurBild = t => /^\s*(:[a-z0-9-]+:\s*)+$/.test(String(t));

// ---------- Oberfläche: feste Texte aus den Vorlese-Aufrufen ----------
const strings = t => { const l = []; for (const m of t.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\$]|\\.|\$(?!\{))*)`/g)) { const x = (m[1] ?? m[2] ?? m[3]).replace(/\\n/g, '\n').replace(/\\(.)/g, '$1'); if (/\p{L}{2}/u.test(x) && (/[ .!?]/.test(x) || /^\p{Lu}/u.test(x)) && !/[{}<>=;]/.test(x)) l.push(x); } return l; };
const aufrufe = t => { const l = []; for (const m of t.matchAll(/\b(?:sprich|useSag|sage|jubel|sTxt)\(|\bsag(?:e)?=\{?|\bsag:\s*/g)) { let i = m.index + m[0].length, tiefe = 1, j = i; if (/[=:]\{?\s*$/.test(m[0]) && !m[0].endsWith('{')) { const r = t.slice(i).match(/^\s*(["'`])(?:(?!\1)[^\\\n]|\\.)*\1/); if (r) l.push(r[0]); continue; } for (; j < t.length && tiefe; j++) { if ('({['.includes(t[j])) tiefe++; else if (')}]'.includes(t[j])) tiefe--; } l.push(t.slice(i, j - 1)); } return l; };
for (const o of ['ui', 'games', 'core']) for (const f of fs.readdirSync(S + o).filter(f => /\.jsx?$/.test(f) && !['tonstimme.js', 'sprache.js', 'aufgabe.js'].includes(f))) for (const a of aufrufe(fs.readFileSync(`${S}${o}/${f}`, 'utf8'))) strings(a).forEach(x => auf('ui', x));
// Zusammengesetzte Texte und Listen
const liste = (f, name) => { const t = fs.readFileSync(S + f, 'utf8'); const i = t.search(new RegExp(`\\b${name}\\s*=\\s*[\\[{]`)); if (i < 0) throw new Error(`${name} fehlt in ${f}`); let j = t.indexOf('=', i) + 1; while (!'[{'.includes(t[j])) j++; let e = j, q = 0; do { if ('[{'.includes(t[e])) q++; if (']}'.includes(t[e])) q--; e++; } while (q); return strings(t.slice(j, e)); };
for (const [f, n] of [['ui/ueben.jsx', 'LOB'], ['ui/ueben.jsx', 'MUT'], ['ui/ueben.jsx', 'FOLGE'], ['ui/training.jsx', 'SAG']]) liste(f, n).forEach(x => auf('ui', x));
for (let n = 2; n <= 12; n++) for (let g = 1; g < n; g++) auf('ui', `${g} von ${n} stimmen schon.`);
const buendel = async (f, namen) => { const r = await build({ stdin: { contents: `export { ${namen.join(', ')} } from './${f}';`, resolveDir: S, loader: 'js' }, bundle: true, write: false, format: 'esm', platform: 'node', jsx: 'automatic', jsxImportSource: 'preact', loader: { '.css': 'empty' }, define: { __FAMILIE__: 'null' }, logLevel: 'silent' }); const z = `${W}tmp/.b-${process.pid}-${namen[0]}.mjs`; fs.writeFileSync(z, r.outputFiles[0].text); try { return await import(pathToFileURL(z)); } finally { fs.rmSync(z); } };
const extra = fs.existsSync(import.meta.dirname + '/zusatz.mjs') ? (await import(pathToFileURL(import.meta.dirname + '/zusatz.mjs'))).default : null; if (extra) await extra({ auf, lade, buendel, liste, KL, W, S, fs, strings });

// ---------- Kapitel ----------
const { PLAN } = await lade('content/plan.js'), { BILDNAME } = await lade('ui/bildnamen.js');
function teile(a) {
  const l = [[a.sag || a.f || '', 'de']]; if (a.sagEn) l.push([a.sagEn, 'en']); const q = a.en ? 'en' : 'de'; const an = t => t.filter(x => !nurBild(x)).forEach(x => l.push([String(x) + '.', q]));
  if (!(a.lies || (a.sag && a.sagEn))) {
    if (a.vis?.v === 'zitat' && !a.vis.stumm) l.push([(a.vis.titel ? a.vis.titel + '. ' : '') + a.vis.text, 'de']);
    if (a.t === 'wahl' || a.t === 'mehrfach') an(a.liste); else if (a.t === 'wahrfalsch') an(a.aussagen.map(x => x[0])); else if (a.t === 'luecke') l.push([a.teile.map(x => (x.r ? ' … ' : x)).join(''), q]); else if (a.t === 'ordnen' && !a.quer) an(a.liste); else if (a.t === 'markieren') l.push([a.teile.map(x => x.w + (x.nach || '')).join(' '), q]);
    else if (a.t === 'bewegen' && a.schritte) a.schritte.forEach(x => l.push([x + '.', 'de'])); else if (a.t === 'zeichnen' && a.kriterien) l.push([a.kriterien.join('. ') + '.', 'de']);
  }
  // Einzelne Kärtchen und Antworten, die beim Antippen vorgelesen werden
  for (const x of [a.liste, a.aussagen?.map(x => x[0]), a.gruppen && [...Object.values(a.gruppen).flat(), ...Object.keys(a.gruppen)], a.paare?.flat(), a.felder?.map?.(x => Array.isArray(x) ? x[0] : x), a.dinge, a.woerter].flat()) if (typeof x === 'string' && !nurBild(x) && !BILDNAME[x] && !/^[a-z0-9]+(-[a-z0-9]+)+$/.test(x)) l.push([x, q]);
  if (a.hoer) l.push([a.hoer, 'de']); if (a.hoerEn) l.push([a.hoerEn, 'en']); if (a.t === 'diktat') { l.push([a.w, q]); const w = a.w.split(/\s+/); for (let i = 0; i < w.length; i += 3) l.push([w.slice(i, i + 3).join(' '), q]); } if (a.t === 'sprechen' && a.satz) l.push([a.satz, q]); if (a.t === 'klatschen' && a.silben) l.push([a.silben.replace(/-/g, ''), 'de']);
  if (a.tipp) l.push([a.tipp, 'de']); for (const x of Object.values(a.falsch || {})) if (typeof x === 'string') l.push([x, 'de']); if (a.e) l.push([a.e, 'de']);
  if (!['spur', 'sprechen'].includes(a.t) && !(a.t === 'wahl' && a.e && a.e.includes(String(loesung(a))))) l.push([String(loesung(a)).replace(/\n/g, '. ') + '.', 'de']); return l;
}
const ohneNr = t => t.replace(/^\*\*\d+[.)]\*\*\s*/, '').replace(/^(\*\*)?\d+[.)]\s+(?!Tag)/, '$1'); const text = x => (typeof x === 'string' ? x : x.text); let fehler = 0;
for (const f of fs.readdirSync(S + 'content').filter(f => /^k\d-\w+\.js$/.test(f) && KL.includes(+f[1]))) {
  const fach = f.slice(3, -3); for (const k of (await lade('content/' + f)).default) {
    const plan = PLAN.find(x => x.id === k.id); auf(k.id, k.titel); auf(k.id, k.kurz + '.'); if (plan) auf(k.id, plan.titel + '.'); (k.ziele || []).forEach(x => auf(k.id, x));
    for (const c of k.lernen || []) {
      if (c.t === 'frage') { for (const [t, l] of teile(bereite(c.item, 7, fach))) auf(k.id, t, l); continue; }
      for (const x of [c.titel, c.text, c.merke && 'Merke dir: ' + c.merke, c.sag, c.frage, c.vis?.v === 'zitat' && c.vis.text, c.material && 'Du brauchst: ' + c.material.join(', ') + '.', ...(c.schritte || []).flatMap(x => [text(x), ohneNr(text(x))]), ...(c.zeige || []).flatMap(z => [z[0] + '.', z[1]])]) if (x) auf(k.id, x);
      if (c.sagEn) auf(k.id, c.sagEn, 'en'); for (const m of String(c.titel || '').matchAll(/([A-ZÄÖÜ][a-zäöü]{0,2} wie \S+)/g)) auf(k.id, m[1]);
    }
    for (const roh of [...(k.ueben || []), ...(k.probe || [])]) for (let i = 0; i < (roh.gen ? RUNDEN : 1); i++) { try { for (const [t, l] of teile(bereite(roh, roh.gen ? saatFuer(i) : 1000, fach))) auf(k.id, t, l); } catch (e) { if (!fehler++) console.log('Aufgabe übersprungen:', k.id, e.message); } }
  }
}
const L = [...M.values()].map(e => ({ k: schluessel(e.s, e.l).toString(16).padStart(12, '0'), s: e.s, l: e.l, ...(e.l === 'de' && klingtEnglisch(e.s) ? { g: 'en', t: laut(e.s, 'en') } : { t: laut(e.s, e.l, ![...e.p].some(p => p === 'ui' || p.includes('-mathe-'))) }), p: e.p.has('ui') ? ['ui'] : [...e.p] })); fs.writeFileSync(AUS, JSON.stringify(L)); const std = l => (l.reduce((a, x) => a + x.s.length, 0) / 14.5 / 3600).toFixed(1);
console.log(`${L.length} Sätze, ${std(L)} Stunden geschätzt · Oberfläche ${L.filter(x => x.p[0] === 'ui').length} · englisch ${L.filter(x => x.l === 'en').length} · übersprungen ${fehler}`); process.exit(0);
