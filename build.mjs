// Baut dist/app (App für den Home-Bildschirm, ohne Netz nutzbar, ohne Namen), dist/web (private Fassung im Claude-Konto) und dist/<name>.html (Einzeldatei)
// node build.mjs [--schnell | --app]  (--schnell: keine Einzeldatei, --app: nur dist/app)
import fs from 'node:fs'; import path from 'node:path'; import { build } from 'esbuild'; import { pathToFileURL } from 'node:url'; import { createHash } from 'node:crypto';
const W = import.meta.dirname, ZIEL = W + '/dist/web', D = `${W}/dist/.bau-${process.pid}`, S = W + '/src'; const nurApp = process.argv.includes('--app'), schnell = nurApp || process.argv.includes('--schnell');
process.on('exit', () => [D, D + '-app'].forEach(o => fs.rmSync(o, { recursive: true, force: true }))); // erst fertig bauen, dann austauschen
 for (const o of ['', '/inhalt', '/bilder']) fs.mkdirSync(D + o, { recursive: true });
const lies = f => fs.readFileSync(f, 'utf8'); const b64 = f => fs.readFileSync(f).toString('base64');
const alleBilder = new Set(fs.readdirSync(W + '/assets/bilder').map(f => f.replace('.webp', '')));
const imp = f => import(pathToFileURL(f) + '?' + Date.now());
const js = (contents, outfile, extra = {}) => build({ stdin: { contents, resolveDir: W, loader: 'jsx' }, bundle: true, outfile, format: 'iife', target: 'es2020', jsx: 'automatic', jsxImportSource: 'preact', charset: 'utf8', logLevel: 'error', legalComments: 'none', ...extra });

globalThis.Path2D ??= class { addPath(){} moveTo(){} lineTo(){} arc(){} ellipse(){} rect(){} roundRect(){} quadraticCurveTo(){} bezierCurveTo(){} closePath(){} arcTo(){} };
// 1. Spieleverzeichnis
const spiele = fs.readdirSync(S + '/games').filter(f => f.endsWith('.js') && !f.startsWith('_') && !['liste.js', 'verzeichnis.js'].includes(f)).map(f => f.replace('.js', ''));
const ist3d = id => { const g = new Set(), l = [S + `/games/${id}.js`]; while (l.length) { const f = l.pop(); if (g.has(f)) continue; g.add(f); const t = lies(f); if (/from 'three'/.test(t)) return true; for (const m of t.matchAll(/from '(\.[^']+)'/g)) l.push(path.resolve(path.dirname(f), m[1])); } return false; };
const meta = []; for (const id of spiele) { try { const { start, ...m } = (await imp(`${S}/games/${id}.js`)).default; meta.push(m); } catch (e) { console.log('Spiel lädt nicht:', id, e.message); } }
fs.writeFileSync(S + '/games/verzeichnis.js', '// Erzeugt von build.mjs\nexport default ' + JSON.stringify(meta, null, 1) + ';\n');
const d3 = meta.filter(m => ist3d(m.id)).map(m => m.id), d2 = meta.filter(m => !ist3d(m.id)).map(m => m.id);
const spielJs = l => `const SP=(globalThis.SP??={});SP.spiele??={};\n` + l.map((id, i) => `import s${i} from './src/games/${id}.js';SP.spiele['${id}']=s${i};`).join('\n');
await js(spielJs(d2), D + '/spiele.js'); if (d3.length) await js(spielJs(d3), D + '/spiele3d.js', { minify: true });

// 2. Inhalte
const { PLAN, FAECHER } = await imp(S + '/content/plan.js'); const kapBild = {}; const genutzt = { ui: new Set(), kap: new Set(), klasse: [null, new Set(), new Set(), new Set(), new Set()], spiele: new Set() };
const nimm = (z, t) => { for (const m of String(t).matchAll(/:([a-z0-9]+(?:-[a-z0-9]+)*):/g)) if (alleBilder.has(m[1])) z.add(m[1]); if (alleBilder.has(t)) z.add(t); };
const quellen = (f, g = new Set()) => { if (g.has(f) || !fs.existsSync(f)) return g; g.add(f); for (const m of lies(f).matchAll(/from\s+'(\.[^']+)'/g)) quellen(path.resolve(path.dirname(f), m[1]), g); return g; };
const wortBilder = (f, z) => { for (const m of lies(f).matchAll(/(['"`])((?:(?!\1)[^\\\n]|\\.)*)\1/g)) nimm(z, m[2]); for (const m of lies(f).matchAll(/:([a-z0-9]+(?:-[a-z0-9]+)*):/g)) if (alleBilder.has(m[1])) z.add(m[1]); };
const { zufall } = await imp(S + '/core/zufall.js'); const tief = (z, x) => { if (typeof x === 'string') nimm(z, x); else if (Array.isArray(x)) x.forEach(y => tief(z, y)); else if (x && typeof x === 'object') Object.entries(x).forEach(([k, y]) => { nimm(z, k); tief(z, y); }); };
const dateien = fs.readdirSync(S + '/content').filter(f => /^k\d-\w+\.js$/.test(f)); const da = new Set();
for (const f of dateien) {
  const n = f.replace('.js', ''); let x; try { x = (await imp(`${S}/content/${f}`)).default; } catch (e) { console.log('Inhalt lädt nicht:', n, e.message); continue; }
  x.forEach(k => { kapBild[k.id] = k.bild; genutzt.kap.add(k.bild); da.add(k.id); }); for (const q of quellen(`${S}/content/${f}`)) if (!q.endsWith('plan.js')) wortBilder(q, genutzt.klasse[+n[1]]);
  const zk = genutzt.klasse[+n[1]]; x.forEach(k => { tief(zk, k.lernen); [...k.ueben, ...k.probe].forEach(a => { if (a.gen) for (let j = 0; j < 250; j++) { try { tief(zk, a.gen(zufall(j * 7919 + 13))); } catch { /* meldet pruefe.mjs */ } } else tief(zk, a); }); });
  await js(`import X from './src/content/${f}'; const SP=(globalThis.SP??={}); (SP.inhalt??={})['${n}']=X;`, `${D}/inhalt/${f}`);
}
for (const [, b] of (await imp(S + '/content/_lesewoerter.js')).default) if (b) genutzt.klasse[1].add(b); // Bilder fürs Blitztraining
const fehlt = PLAN.filter(p => !da.has(p.id)); if (fehlt.length) console.log(`Noch ohne Inhalt: ${fehlt.length} Kapitel (${[...new Set(fehlt.map(p => `k${p.k}-${p.fach}`))].join(', ')})`);

// 3. Sachbilder, App, Gestaltung
await js(`import A from './src/grafik/natur.js'; import B from './src/grafik/technik.js'; import C from './src/grafik/extra.js'; const SP=(globalThis.SP??={}); SP.grafik={}; for(const G of [A,B,C]) for(const k of Object.keys(G)) SP.grafik[k]=G[k];`, D + '/grafiken.js');
const familie = !nurApp && fs.existsSync(W + '/familie.json') ? lies(W + '/familie.json') : 'null'; const { APPNAME } = await imp(S + '/core/marke.js'); const DATEINAME = APPNAME.toLowerCase();
await js(`import './src/ui/main.jsx';`, D + '/app.js', { define: { __FAMILIE__: familie } });
const N = W + '/node_modules/'; const schrift = (n, f, g) => `@font-face{font-family:'${n}';font-style:normal;font-weight:${g};font-display:swap;src:url(data:font/woff2;base64,${b64(N + f)}) format('woff2')}`;
fs.writeFileSync(D + '/stil.css', [schrift('Andika', '@fontsource/andika/files/andika-latin-400-normal.woff2', 400), schrift('Andika', '@fontsource/andika/files/andika-latin-700-normal.woff2', 700), schrift('Grandstander', '@fontsource-variable/grandstander/files/grandstander-latin-wght-normal.woff2', '100 900'), schrift('Playwrite DE SAS', '@fontsource/playwrite-de-sas/files/playwrite-de-sas-latin-400-normal.woff2', 400), schrift('Playwrite DE Grund', '@fontsource/playwrite-de-grund/files/playwrite-de-grund-latin-400-normal.woff2', 400), lies(S + '/ui/stil.css'), ...['ladebild.css', 'eltern.css', 'zusatz.css', 'haus.css', 'training.css', 'machen.css', 'druck.css'].filter(f => fs.existsSync(`${S}/ui/${f}`)).map(f => lies(`${S}/ui/${f}`))].join('\n'));

// 3b. Klangpakete und Lehrplan
fs.mkdirSync(D + '/ton', { recursive: true }); for (const f of fs.readdirSync(W + '/assets/ton').filter(f => f.endsWith('.json'))) { const n = f.replace('.json', ''); fs.writeFileSync(`${D}/ton/${n}.js`, `((globalThis.SP??={}).toene??={})['${n}']={z:${lies(`${W}/assets/ton/${f}`)},mp3:"${b64(`${W}/assets/ton/${n}.mp3`)}"};`); }
if (fs.existsSync(W + '/research/lehrplan.json')) fs.writeFileSync(D + '/lehrplan.js', `(globalThis.SP??={}).lehrplan=${lies(W + '/research/lehrplan.json')};`);

// 4. Bildpakete
for (const o of ['ui', 'core', 'art', 'vis']) for (const f of fs.readdirSync(`${S}/${o}`)) if (f !== 'stickerbilder.js') wortBilder(`${S}/${o}/${f}`, genutzt.ui); Object.values(FAECHER).forEach(f => genutzt.ui.add(f.bild)); wortBilder(S + '/games/liste.js', genutzt.spiele); meta.forEach(m => { if (m.bild) genutzt.spiele.add(m.bild); (m.funde || []).forEach(f => genutzt.spiele.add(f[0])); }); for (const f of fs.readdirSync(S + '/games')) wortBilder(`${S}/games/${f}`, genutzt.spiele);
const fertig = new Set(), pakete = []; const paket = (name, menge) => { let t = [], n = 0, i = 1; const raus = () => { if (!t.length) return; const pf = `bilder/${name}${i++}.js`; fs.writeFileSync(`${D}/${pf}`, `Object.assign(((globalThis.SP??={}).bilder??={}),{\n${t.join(',\n')}\n});`); pakete.push(pf); t = []; n = 0; }; for (const b of [...menge].sort()) { if (fertig.has(b)) continue; const f = b.startsWith('spiel-') ? `${W}/assets/spiele/${b.slice(6)}.webp` : `${W}/assets/bilder/${b}.webp`; if (!fs.existsSync(f)) { console.log('Bild fehlt:', b); continue; } fertig.add(b); const z = b64(f); t.push(`"${b}":"${z}"`); n += z.length; if (n > 900e3) raus(); } raus(); };
if (fs.existsSync(S + '/ui/stickerbilder.js')) wortBilder(S + '/ui/stickerbilder.js', genutzt.kap); paket('ui', genutzt.ui); paket('kapitel', genutzt.kap); const cover = new Set(meta.map(m => 'spiel-' + m.id)); paket('cover', cover); for (const k of [1, 3, 2, 4]) paket('klasse' + k + '-', genutzt.klasse[k]); paket('spiele', genutzt.spiele);

// 5. Seite
const version = Date.now().toString(36); const start = `(globalThis.SP??={});Object.assign(SP,${JSON.stringify({ version, bildPakete: pakete, spielDatei: Object.fromEntries(d3.map(i => [i, 'spiele3d.js'])), kapBild })});`; fs.writeFileSync(D + '/start.js', start);
const kopf = `<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8">
<title>${APPNAME}</title>
<meta name="claude:search" content="Lernspiel für die bayerische Grundschule, Klasse 1 bis 4: Deutsch, Mathe, HSU, Englisch, Musik, Kunst, Werken, Religion, Ethik, Sport. Zeitstrahl nach Schuljahr, Lernkarten, Übungen, Proben mit Note, Belohnungsspiele, Elternbereich.">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#fff6e6">`;
const rumpf = `<div id="app"><div class="ladebild"><img src="data:image/webp;base64,${b64(W + '/assets/bilder/marke-stern.webp')}" width="190" height="190" alt=""><b>${APPNAME}</b></div></div>`;
fs.writeFileSync(D + '/index.html', `${kopf}<link rel="stylesheet" href="./stil.css?v=${version}"></head><body>${rumpf}<script src="./start.js?v=${version}"></script><script src="./${pakete[0]}?v=${version}"></script><script src="./app.js?v=${version}"></script></body></html>\n`);
const gr = []; const gehe = o => { for (const f of fs.readdirSync(o, { withFileTypes: true })) f.isDirectory() ? gehe(o + '/' + f.name) : gr.push([path.relative(D, o + '/' + f.name), fs.statSync(o + '/' + f.name).size]); }; gehe(D);
console.log(`dist/web: ${gr.length} Dateien, ${(gr.reduce((a, b) => a + b[1], 0) / 1e6).toFixed(1)} MB, ${fertig.size} Bilder, größte: ${gr.sort((a, b) => b[1] - a[1]).slice(0, 5).map(([n, g]) => `${n} ${(g / 1e6).toFixed(2)}`).join(', ')}`);
if (!schnell) {
  const sicher = t => t.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--'); const sofort = ['start.js', pakete[0], 'app.js']; const rest = gr.map(g => g[0]).filter(f => f.endsWith('.js') && !sofort.includes(f));
  fs.writeFileSync(`${W}/dist/${DATEINAME}.html`, `${kopf}<style>${lies(D + '/stil.css')}</style></head><body>${rumpf}${rest.map(f => `<script type="text/plain" data-pfad="${f}">${sicher(lies(`${D}/${f}`))}</script>`).join('\n')}${sofort.map(f => `<script>${sicher(lies(`${D}/${f}`))}</script>`).join('\n')}</body></html>\n`);
  console.log(`dist/${DATEINAME}.html: ${(fs.statSync(`${W}/dist/${DATEINAME}.html`).size / 1e6).toFixed(1)} MB`);
}

// Lizenztexte der enthaltenen Fremdbestandteile
const mit = l => `MIT License\n\n${l}\n\n` + lies(N + 'preact/LICENSE').replace(/^[\s\S]*?(?=Permission is hereby)/, ''); const lizenzen = [['Fluent Emoji (Bilder)', mit('Copyright (c) Microsoft Corporation.')], ['preact', lies(N + 'preact/LICENSE')], ['three.js', lies(N + 'three/LICENSE')], ...[['Andika', '@fontsource/andika'], ['Grandstander', '@fontsource-variable/grandstander'], ['Playwrite Deutschland', '@fontsource/playwrite-de-sas']].map(([n, o]) => ['Schrift ' + n, lies(`${N}${o}/LICENSE`)]), ['Karten', 'Natural Earth, gemeinfrei. Regierungsbezirke: © GeoBasis-DE / BKG (2021), Datenlizenz Deutschland – Namensnennung – Version 2.0, www.govdata.de/dl-de/by-2-0, Grenzen vereinfacht.'], ['opus-decoder', 'Copyright (c) Ethan Halsall. ' + mit('Enthält libopus: Copyright 2001-2023 Xiph.Org, Skype Limited, Octasic, Jean-Marc Valin, Timothy B. Terriberry, CSIRO, Gregory Maxwell, Mark Borgerding, Erik de Castro Lopo, Mozilla, Amazon (BSD-3-Clause, www.opus-codec.org/license).')], ['Vorlesestimme', 'Künstlich erzeugt mit Qwen3-TTS (Alibaba Cloud), Apache License 2.0, www.apache.org/licenses/LICENSE-2.0. Die Stimme gehört keiner echten Person.'], ['Klänge', 'VSCO 2 Community Edition, VCSL (Versilian Studios), Kenney Interface Sounds: CC0 1.0.']].map(([n, t]) => `${'='.repeat(70)}\n${n}\n${'='.repeat(70)}\n\n${t.trim()}\n`).join('\n');

// 6. App für den Home-Bildschirm: dieselben Dateien, dazu Symbole, Startbilder, Manifest und der Dienst für den Betrieb ohne Netz. Namen stehen hier nie drin.
const A = D + '-app', summe = b => createHash('sha256').update(b).digest('hex').slice(0, 16); fs.cpSync(D, A, { recursive: true }); if (familie !== 'null') await js(`import './src/ui/main.jsx';`, A + '/app.js', { define: { __FAMILIE__: 'null' } });
for (const o of ['icons', 'start']) fs.cpSync(`${W}/assets/marke/${o}`, `${A}/${o}`, { recursive: true });
const ST = W + '/assets/stimme', stimme = fs.existsSync(ST + '/verzeichnis.json') ? JSON.parse(lies(ST + '/verzeichnis.json')) : null; // eingesprochene Stimme: { index, pakete: [[Name, Datei, Klasse oder 0, Bytes]] }. Die Pakete lädt die App bei Bedarf (src/core/tonstimme.js)
if (stimme) { fs.mkdirSync(A + '/stimme'); for (const f of [stimme.index, ...stimme.pakete.map(p => p[1])]) fs.copyFileSync(`${ST}/${f}`, `${A}/stimme/${f}`); }
const alleA = (o = A) => fs.readdirSync(o, { withFileTypes: true }).flatMap(f => (f.isDirectory() ? alleA(`${o}/${f.name}`) : [path.relative(A, `${o}/${f.name}`)])).sort();
const inhaltA = createHash('sha256'); if (stimme) inhaltA.update(JSON.stringify(stimme)); for (const f of alleA()) if (!['start.js', 'index.html'].includes(f) && !f.startsWith('stimme/')) inhaltA.update(f).update(fs.readFileSync(`${A}/${f}`)); inhaltA.update(lies(S + '/app/sw.js') + kopf + rumpf + lies(W + '/build.mjs')); const fassung = inhaltA.digest('hex').slice(0, 10); // gleicher Inhalt = gleiche Fassung, dann lädt kein Gerät etwas neu
fs.writeFileSync(A + '/start.js', start.replace(`"version":"${version}"`, `"version":"${fassung}","app":1${stimme ? ',"stimme":' + JSON.stringify(stimme) : ''}`));
const FARBE = '#4b22d6'; fs.writeFileSync(A + '/manifest.webmanifest', JSON.stringify({ id: './', name: APPNAME, short_name: APPNAME, description: 'Lernspiel für die Grundschule in Bayern, Klasse 1 bis 4', lang: 'de', start_url: './', scope: './', display: 'standalone', orientation: 'any', background_color: FARBE, theme_color: '#fff6e6', categories: ['education', 'kids'], icons: [...[192, 512, 1024].map(g => ({ src: `icons/icon-${g}.png`, sizes: `${g}x${g}`, type: 'image/png', purpose: 'any' })), { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] }, null, 1));
const startbilder = JSON.parse(lies(W + '/assets/marke/startbilder.json')).flatMap(([b, h, d]) => [['portrait', b, h], ['landscape', h, b]].map(([lage, x, y]) => `<link rel="apple-touch-startup-image" media="screen and (device-width:${b}px) and (device-height:${h}px) and (-webkit-device-pixel-ratio:${d}) and (orientation:${lage})" href="./start/${x * d}x${y * d}.png">`)).join('');
const appKopf = kopf.replace(/<meta name="claude:search"[^>]*>\n/, '<meta name="description" content="Lernspiel für die Grundschule in Bayern, Klasse 1 bis 4"><meta name="robots" content="noindex">\n') + `<link rel="manifest" href="./manifest.webmanifest"><link rel="icon" type="image/png" sizes="32x32" href="./icons/icon-32.png"><link rel="icon" type="image/png" sizes="192x192" href="./icons/icon-192.png">${[152, 167, 180].map(g => `<link rel="apple-touch-icon" sizes="${g}x${g}" href="./icons/icon-${g}.png">`).join('')}<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="${APPNAME}"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="format-detection" content="telephone=no">${startbilder}`;
fs.writeFileSync(A + '/index.html', `${appKopf}<link rel="stylesheet" href="./stil.css?v=${fassung}"></head><body>${rumpf}<script src="./start.js?v=${fassung}"></script><script src="./${pakete[0]}?v=${fassung}"></script><script src="./app.js?v=${fassung}"></script></body></html>\n`); fs.writeFileSync(A + '/.nojekyll', ''); fs.writeFileSync(A + '/lizenzen.txt', lizenzen);
const vorrat = Object.fromEntries(alleA().filter(f => !f.startsWith('start/') && (!f.startsWith('stimme/') || f === 'stimme/' + stimme?.index) && f !== '.nojekyll').map(f => [f, summe(fs.readFileSync(`${A}/${f}`))])); fs.writeFileSync(A + '/sw.js', lies(S + '/app/sw.js').replace('__FASSUNG__', fassung).replace('__DATEIEN__', JSON.stringify(vorrat)));
if (fs.existsSync(W + '/familie.json')) { const namen = JSON.parse(lies(W + '/familie.json')).flatMap(k => [k.id, k.name]); for (const f of alleA().filter(f => /\.(js|html|css|webmanifest)$/.test(f))) for (const n of namen) if (new RegExp(`(?<![A-Za-zÄÖÜäöüß0-9+/=])${n}(?![A-Za-zÄÖÜäöüß0-9+/=])`).test(lies(`${A}/${f}`))) throw new Error(`Name aus familie.json steht in dist/app/${f}`); }
console.log(`dist/app: ${alleA().length} Dateien, Fassung ${fassung}, ohne Netz verfügbar: ${Object.keys(vorrat).length} Dateien, ${(Object.keys(vorrat).reduce((a, f) => a + fs.statSync(`${A}/${f}`).size, 0) / 1e6).toFixed(1)} MB`);
const tausche = (neu, ziel) => { const alt = `${neu}-alt`; if (fs.existsSync(ziel)) fs.renameSync(ziel, alt); fs.renameSync(neu, ziel); fs.rmSync(alt, { recursive: true, force: true }); };
tausche(A, W + '/dist/app'); if (!nurApp) tausche(D, ZIEL);
