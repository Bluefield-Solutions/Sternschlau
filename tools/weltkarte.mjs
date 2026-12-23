// Erzeugt src/grafik/extra-geo.js (sieben Kontinente) aus Natural Earth: node tools/weltkarte.mjs <Ordner mit GeoJSON> <node_modules mit topojson-* und polygon-clipping>
// Quellen und Lizenzen: research/lizenzen.md. Projektion: Winkel-Tripel (wie im Schulatlas), Mittelmeridian 11° Ost, Schnitt bei 169° West (Beringstraße).
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const [ein, mod] = process.argv.slice(2), W = path.resolve(import.meta.dirname, '..'), req = createRequire(path.resolve(mod) + '/x.js');
const { topology } = req('topojson-server'), { presimplify, simplify } = req('topojson-simplify'), { feature, mesh } = req('topojson-client'), PC = req('polygon-clipping');
const lies = f => JSON.parse(fs.readFileSync(path.join(ein, f), 'utf8')), rad = g => g * Math.PI / 180;
const L0 = 11, SCHNITT = -169, C1 = 2 / Math.PI;
const winkel = ([l, p]) => { const a = rad(l - L0), f = rad(p), c = Math.acos(Math.max(-1, Math.min(1, Math.cos(f) * Math.cos(a / 2)))), s = c ? Math.sin(c) / c : 1; return [(a * C1 + 2 * Math.cos(f) * Math.sin(a / 2) / s) / 2, -(f + Math.sin(f) / s) / 2]; };
// Kartenfeld: 772 breit, links oben bei (14, 20)
const BR = 772, k = BR / (2 * winkel([SCHNITT + 360, 0])[0]), X = 400, Y = 20 + k * Math.PI / 2, pr = c => { const q = winkel(c); return [X + q[0] * k, Y + q[1] * k]; };
const r1 = n => Math.round(n * 10) / 10, Z = n => r1(n).toString().replace(/^(-?)0\./, '$1.');
const zug = (p, zu) => { let x = r1(p[0][0]), y = r1(p[0][1]), d = `M${Z(x)} ${Z(y)}l`; const o = []; for (const q of p.slice(1, zu ? -1 : undefined)) { const a = r1(q[0]), b = r1(q[1]); if (a === x && b === y) continue; const u = Z(a - x), v = Z(b - y); o.push(u + (v[0] === '-' ? '' : ' ') + v); x = a; y = b; } if (!o.length) return ''; o.forEach((s, i) => { d += (i && s[0] !== '-' ? ' ' : '') + s; }); return d + (zu ? 'z' : ''); };
const flaeche = r => { let a = 0; for (let i = 0; i < r.length - 1; i++) a += r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]; return Math.abs(a / 2); };
const polys = g => g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
// gleiches Raster vor und nach dem Verschneiden, damit Nachbarn exakt gleiche Stützpunkte behalten
const raster = ps => ps.map(p => p.map(r => r.map(c => c.map(v => Math.round(v * 1e5) / 1e5)).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1])).filter(r => r.length > 3)).filter(p => p.length);
const kasten = r => r.reduce((b, c) => [Math.min(b[0], c[0]), Math.min(b[1], c[1]), Math.max(b[2], c[0]), Math.max(b[3], c[1])], [1e9, 1e9, -1e9, -1e9]);
const mitte = p => { const b = kasten(p[0]); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; };
const schieb = p => mitte(p)[0] < SCHNITT ? p.map(r => r.map(([x, y]) => [x + 360, y])) : p;
const dicht = r => r.flatMap((a, i) => { const b = r[i + 1]; if (!b) return [a]; const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / 3); return Array.from({ length: Math.max(1, n) }, (_, j) => [a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]).map((q, j) => j ? q : a); });

const L = lies('ne_10m_admin_0_countries.geojson').features, land = c => L.find(f => f.properties.ADM0_A3 === c);
const K = { Europa: [], Asien: [], Afrika: [], Nordamerika: [], 'Südamerika': [], Australien: [], Antarktis: [] };
const N = { Europe: 'Europa', Asia: 'Asien', Africa: 'Afrika', 'North America': 'Nordamerika', 'South America': 'Südamerika', Oceania: 'Australien', Antarctica: 'Antarktis' };
const MEER = { SYC: 'Afrika', MUS: 'Afrika', SHN: 'Afrika', MDV: 'Asien', IOT: 'Asien' };
// Grenze Europa/Asien von Nord nach Süd: Karasee, Ural-Hauptkamm, Fluss Ural, Kaspisches Meer. Im Kaukasus gilt die russische Südgrenze (Hauptkamm).
const URAL = [[76, 86], [74, 78], [66, 73.4], [62.4, 71], [64.4, 69.9], [64.9, 69.3], [65.1, 68.9], [65.7, 68.4], [66.2, 67.9], [65.9, 67.4], [64.6, 66.7], [63.4, 66.2], [62.7, 65.6], [61.6, 65.1], [60.8, 64.9], [59.9, 64.6], [59.6, 63.9], [59.4, 63.1], [59.4, 62.3], [59.2, 61.6], [59.4, 60.9], [59.1, 60.1], [59.2, 59.4], [59.1, 58.6], [59.6, 57.8], [59.9, 57.1], [60.2, 56.5], [59.9, 55.9], [59.6, 55.3], [59.6, 54.8], [59.2, 54.2], [59.1, 53.5], [58.9, 52.8], [59.3, 52.3], [58.7, 51.7], [58.6, 51.2], [57.8, 51.1], [56.8, 51.0], [56.0, 51.4], [55.1, 51.75], [54.2, 51.6], [53.4, 51.5], [52.4, 51.5], [51.4, 51.25], [51.3, 50.6], [51.2, 49.9], [51.6, 49.1], [51.8, 48.5], [51.7, 47.8], [51.9, 47.2], [51.7, 46.9], [51.3, 46.3], [49.9, 45.2], [49.5, 43], [49.5, 40]];
const OST = [[...URAL, [192, 40], [192, 86], URAL[0]]];
// Suezkanal und Golf von Suez
const SUEZ = [[32.32, 31.6], [32.32, 31.2], [32.33, 30.7], [32.35, 30.45], [32.5, 30.2], [32.56, 29.95], [32.6, 29.5], [33.2, 28.5], [34, 27.4]], SINAI = [[...SUEZ, [36, 27.4], [36, 31.6], SUEZ[0]]];
const bosporus = p => { const [x, y] = mitte(p); return y > 40 && x < 28.3; };
for (const f of L) {
  const c = f.properties.ADM0_A3; let n = N[f.properties.CONTINENT] || MEER[c]; if (!n) continue; let ps = raster(polys(f.geometry));
  if (n === 'Antarktis') { // am Beringmeridian aufschneiden und neu zusammensetzen
    const w = PC.intersection(ps, [[[-181, -91], [SCHNITT, -91], [SCHNITT, -50], [-181, -50], [-181, -91]]]).map(p => p.map(r => r.map(([x, y]) => [x + 360, y]))), o = PC.intersection(ps, [[[SCHNITT, -91], [181, -91], [181, -50], [SCHNITT, -50], [SCHNITT, -91]]]); K[n].push(...PC.union(o, w)); continue;
  }
  ps = ps.map(schieb);
  if (c === 'RUS' || c === 'KAZ') { const g = PC.union(ps); K.Asien.push(...PC.intersection(g, OST)); K.Europa.push(...PC.difference(g, OST)); continue; }
  if (c === 'EGY') { K.Asien.push(...PC.intersection(ps, SINAI)); K.Afrika.push(...PC.difference(ps, SINAI)); continue; }
  if (c === 'IDN') { const pa = lies('ne_10m_admin_1.geojson').features.filter(g => g.properties.adm0_a3 === 'IDN' && /^Papua/.test(g.properties.name)); const neu = [[[129.3, 1.5], [141.2, 1.5], [141.2, -9.5], [137.4, -9.5], [135.4, -6], [133.2, -4.9], [131.4, -3], [129.3, -.6], [129.3, 1.5]]]; if (!pa.length) throw Error('Papua fehlt'); K.Australien.push(...PC.intersection(ps, neu)); K.Asien.push(...PC.difference(ps, neu)); continue; }
  for (const p of ps) {
    const [x, y] = mitte(p); let z = n;
    if (c === 'FRA') z = y < 10 && x < -45 ? 'Südamerika' : x < -45 ? 'Nordamerika' : y < 0 ? 'Afrika' : n;
    if (c === 'USA' && y < 24 && x < -150) z = 'Australien'; if ((c === 'ESP' && y < 30) || (c === 'PRT' && y < 34)) z = 'Afrika'; if (c === 'TUR' && bosporus(p)) z = 'Europa';
    K[z].push(p);
  }
}
// erst Länder je Kontinent geometrisch vereinigen (gemeinsame Bögen reichen nicht: das Verschneiden entfernt Punkte auf Geraden), dann alle sieben zusammen vereinfachen
const roh = {}; for (const [n, p0] of Object.entries(K)) { const ps = raster(p0); roh[n] = { type: 'MultiPolygon', coordinates: raster(PC.union(...ps.map(p => [p]))) }; console.log(n, ps.length, '→', roh[n].coordinates.length); }
const pro = g => ({ type: 'MultiPolygon', coordinates: g.coordinates.map(p => p.map(r => dicht(r).map(pr))) });
let t = topology({ a: { type: 'FeatureCollection', features: Object.entries(roh).map(([n, g]) => ({ type: 'Feature', properties: { n }, geometry: pro(g) })) } }, 4e4); t = simplify(presimplify(t), .3);
const aus = { land: {} };
// feine Zacken (sehr spitze, kurze Ecken) glätten; Punkte auf Kontinentgrenzen bleiben
const fest = new Set(); { const m = mesh(t, t.objects.a, (a, b) => a !== b); m.coordinates.forEach(l => l.forEach(c => fest.add(c.join()))); }
const ruhig = r => { let p = r.slice(0, -1), n; do { n = p.length; p = p.filter((b, i) => { if (fest.has(b.join())) return true; const a = p[(i + n - 1) % n], c = p[(i + 1) % n], u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]], l = Math.hypot(...u), m = Math.hypot(...v); return l && m && ((u[0] * v[0] + u[1] * v[1]) / l / m < .72 || Math.min(l, m) > 7); }); } while (p.length < n && p.length > 4); return [...p, p[0]]; };
for (const f of feature(t, t.objects.a).features) aus.land[f.properties.n] = polys(f.geometry).flatMap(p => p.map(ruhig).filter((r, i) => flaeche(r) > (i ? 2.5 : f.properties.n === 'Australien' ? .9 : 1)).map(r => zug(r, true))).join('');
const li = g => (g.type === 'LineString' ? [g.coordinates] : g.coordinates).filter(c => c.length > 1).map(c => zug(c, false)).join('');
aus.grenze = li(mesh(t, t.objects.a, (a, b) => a !== b));
// große Seen
const SEEN = lies('ne_10m_lakes.geojson').features.filter(f => f.geometry && f.properties.scalerank <= 2).flatMap(f => polys(f.geometry).map(p => [f.properties.name, dicht(p[0]).map(pr)])).filter(([n, r]) => n !== 'Caspian Sea' && flaeche(r) > 1.6);
{ let s = topology({ a: { type: 'FeatureCollection', features: SEEN.map(([n, r]) => ({ type: 'Feature', properties: { n }, geometry: { type: 'Polygon', coordinates: [r] } })) } }, 4e4); s = simplify(presimplify(s), .25); aus.seen = feature(s, s.objects.a).features.filter(f => f.geometry).flatMap(f => polys(f.geometry).filter(p => p[0].length > 3 && flaeche(p[0]) > 1.2).map(p => zug(p[0], true))).join(''); console.log('Seen:', SEEN.map(x => x[0]).join(', ')); }
// Kartenrand und Gradnetz
const bog = (f, a, b, n) => Array.from({ length: n + 1 }, (_, i) => pr(f(a + (b - a) * i / n)));
const O = SCHNITT + 360, links = bog(v => [SCHNITT, v], -90, 90, 36), rechts = bog(v => [O, v], 90, -90, 36);
aus.rand = zug([...links, ...rechts, links[0]], true);
aus.netz = [60, 30, -30, -60].map(b => zug(bog(v => [v, b], SCHNITT, O, 24), false)).join('') + [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150, 180].map(l => zug(bog(v => [l, v], -90, 90, 18), false)).join('');
aus.aequator = zug(bog(v => [v, 0], SCHNITT, O, 24), false);
aus.orte = Object.fromEntries(Object.entries({ Europa: [22, 51], Asien: [92, 47], Afrika: [20, 8], Nordamerika: [-102, 45], 'Südamerika': [-58, -10], Australien: [134, -25], Antarktis: [90, -79], Atlantik: [-36, 22], Pazifik: [-140, 2], Indik: [77, -22] }).map(([n, c]) => [n, pr(c).map(Math.round)]));
fs.writeFileSync(W + '/src/grafik/extra-geo.js', '// Automatisch erzeugt von tools/weltkarte.mjs – Kontinente aus Natural Earth (gemeinfrei). Quellen: research/lizenzen.md\nexport default ' + JSON.stringify(aus, null, 1) + ';\n');
console.log('Höhe', r1(Y + k * Math.PI / 2), Object.entries(aus.land).map(([n, d]) => `${n} ${(d.length / 1024).toFixed(1)}`).join(' · '), 'gesamt', (JSON.stringify(aus).length / 1024).toFixed(1) + ' KB', aus.orte);
