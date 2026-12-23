// Erzeugt src/grafik/technik-geo.js aus Geodaten: node tools/karten.mjs <Ordner mit GeoJSON> <node_modules mit topojson>
// Quellen und Lizenzen: research/lizenzen.md. Vereinfachung über gemeinsame Bögen (TopoJSON), daher keine Lücken zwischen Nachbarn.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const [ein, mod] = process.argv.slice(2), W = path.resolve(import.meta.dirname, '..'), req = createRequire(path.resolve(mod) + '/x.js');
const { topology } = req('topojson-server'), { presimplify, simplify, filterWeight } = req('topojson-simplify'), { feature, mesh, merge } = req('topojson-client');
const lies = f => JSON.parse(fs.readFileSync(path.join(ein, f), 'utf8')), rad = g => g * Math.PI / 180;
// Flächentreue Kegelprojektion (Albers) mit eigenen Schnittbreiten
const albers = (l0, p0, p1, p2) => { const n = (Math.sin(rad(p1)) + Math.sin(rad(p2))) / 2, C = Math.cos(rad(p1)) ** 2 + 2 * n * Math.sin(rad(p1)), r = p => Math.sqrt(C - 2 * n * Math.sin(rad(p))) / n, r0 = r(p0); return ([l, p]) => { const t = n * rad(l - l0), q = r(p); return [q * Math.sin(t), -(r0 - q * Math.cos(t))]; }; };
const jede = (g, f) => { const t = c => typeof c[0] === 'number' ? f(c) : c.map(t); return { type: g.type, coordinates: t(g.coordinates) }; };
const grenzen = (gs) => { let b = [1e9, 1e9, -1e9, -1e9]; const t = c => typeof c[0] === 'number' ? b = [Math.min(b[0], c[0]), Math.min(b[1], c[1]), Math.max(b[2], c[0]), Math.max(b[3], c[1])] : c.forEach(t); gs.forEach(g => t(g.coordinates)); return b; };
const passe = (proj, gs, [x, y, w, h]) => { const b = grenzen(gs.map(g => jede(g, proj))), k = Math.min(w / (b[2] - b[0]), h / (b[3] - b[1])), dx = x + (w - k * (b[2] - b[0])) / 2 - k * b[0], dy = y + (h - k * (b[3] - b[1])) / 2 - k * b[1]; return Object.assign(c => { const q = proj(c); return [q[0] * k + dx, q[1] * k + dy]; }, { k }); };
const Z = n => { const s = (Math.round(n * 10) / 10).toString(); return s.replace(/^(-?)0\./, '$1.'); };
// kompakter relativer Pfad
const zug = (p, zu) => { let d = `M${Z(p[0][0])} ${Z(p[0][1])}l`, x = Math.round(p[0][0] * 10) / 10, y = Math.round(p[0][1] * 10) / 10; const o = []; for (const q of p.slice(1, zu ? -1 : undefined)) { const a = Math.round(q[0] * 10) / 10, b = Math.round(q[1] * 10) / 10; if (a === x && b === y) continue; const u = Z(a - x), v = Z(b - y); o.push(u + (v[0] === '-' ? '' : ' ') + v); x = a; y = b; } o.forEach((s, i) => { d += (i && s[0] !== '-' ? ' ' : '') + s; }); if (!o.length) return ''; return d + (zu ? 'z' : ''); };
const flaeche = r => { let a = 0; for (let i = 0; i < r.length - 1; i++) a += r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]; return Math.abs(a / 2); };
const pfad = (g, min = 3) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).flatMap(p => p.filter(r => flaeche(r) > min).map(r => zug(r, true))).join('');
const linien = (g, min = 0) => (g.type === 'LineString' ? [g.coordinates] : g.coordinates).filter(c => c.length > 1).map(c => zug(c, false)).join('');
// Vieleck auf einen Kasten beschneiden (Sutherland-Hodgman), für Nachbarländer
const schneide = (ring, [x0, y0, x1, y1]) => { let p = ring.slice(0, -1); for (const [i, g, s] of [[0, x0, 1], [0, x1, -1], [1, y0, 1], [1, y1, -1]]) { const o = []; p.forEach((b, j) => { const a = p[(j + p.length - 1) % p.length], ia = s * (a[i] - g) >= 0, ib = s * (b[i] - g) >= 0; if (ia !== ib) { const t = (g - a[i]) / (b[i] - a[i]); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } if (ib) o.push(b); }); p = o; if (!p.length) return null; } return [...p, p[0]]; };
const topo = (obj, gew, q = 1e5) => { let t = topology(obj, q); t = presimplify(t); return simplify(t, gew); };
const col = fs => ({ type: 'GeometryCollection', geometries: fs });
const aus = {};

// UTM Zone 32N (GRS80) → [Länge, Breite]
const utm32 = ([E, N]) => { const a = 6378137, f = 1 / 298.257222101, k = .9996, e2 = f * (2 - f), n = f / (2 - f), A = a / (1 + n) * (1 + n * n / 4 + n ** 4 / 64); const x = N / (k * A), y = (E - 5e5) / (k * A); const b = [n / 2 - 2 * n * n / 3 + 37 * n ** 3 / 96, n * n / 48 + n ** 3 / 15, 17 * n ** 3 / 480], d = [2 * n - 2 * n * n / 3 - 2 * n ** 3, 7 * n * n / 3 - 8 * n ** 3 / 5, 56 * n ** 3 / 15]; let X = x, Y = y; b.forEach((c, i) => { const j = 2 * (i + 1); X -= c * Math.sin(j * x) * Math.cosh(j * y); Y -= c * Math.cos(j * x) * Math.sinh(j * y); }); const s = Math.asin(Math.sin(X) / Math.cosh(Y)); let p = s; d.forEach((c, i) => { p += c * Math.sin(2 * (i + 1) * s); }); return [9 + Math.atan2(Math.sinh(Y), Math.cos(X)) * 180 / Math.PI, p * 180 / Math.PI]; };
// ---- Bayern: 7 Regierungsbezirke ----
{
  // Amtliche Grenzen: © GeoBasis-DE / BKG (VG250, Stand 01.01.2021), Datenlizenz Deutschland – Namensnennung – Version 2.0
  // Bezug: npm-Paket german-administrative-areas, regierungsbezirke.geo.json, nur AGS 09…; Lage in UTM 32N (ETRS89), hier in Längen- und Breitengrade umgerechnet
  const rb = lies('bkg_regierungsbezirke_bayern.json').map(f => ({ geometry: jede(f.geometry, utm32), properties: { NAME_2: f.properties.GEN } }));
  const pr = passe(albers(11.4, 49, 47.6, 50.4), rb.map(f => f.geometry), [40, 22, 620, 716]);
  const o = { type: 'FeatureCollection', features: rb.map(f => ({ type: 'Feature', properties: { n: f.properties.NAME_2 }, geometry: jede(f.geometry, pr) })) };
  const t = topo({ a: o }, 2.6, 2e4), fs2 = feature(t, t.objects.a).features;
  aus.bayern = { bezirke: Object.fromEntries(fs2.map(f => [f.properties.n, pfad(f.geometry)])), innen: linien(mesh(t, t.objects.a, (a, b) => a !== b)), umriss: pfad(merge(t, t.objects.a.geometries), 20) };
  const O = { 'München': [11.576, 48.137], 'Nürnberg': [11.077, 49.454], 'Augsburg': [10.898, 48.371], 'Regensburg': [12.101, 49.019], 'Würzburg': [9.932, 49.794], 'Bayreuth': [11.578, 49.945], 'Ansbach': [10.572, 49.301], 'Landshut': [12.152, 48.537], 'Passau': [13.461, 48.574], 'Ingolstadt': [11.425, 48.766] };
  aus.bayern.orte = Object.fromEntries(Object.entries(O).map(([n, c]) => [n, pr(c).map(v => Math.round(v * 10) / 10)]));
  // Flüsse: Natural Earth, ergänzt um Stützpunkte (Lech, Iller, Altmühl, Regen, Naab-Unterlauf)
  const eu = lies('ne_10m_rivers_europe.geojson').features, we = lies('ne_10m_rivers_lake_centerlines.geojson').features;
  const ne = (fs, n) => fs.filter(f => f.geometry && [f.properties.name, f.properties.name_de, f.properties.name_en].includes(n)).flatMap(f => f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates);
  const hand = {
    Lech: [[10.660, 47.535], [10.702, 47.567], [10.728, 47.612], [10.752, 47.655], [10.793, 47.700], [10.830, 47.745], [10.880, 47.780], [10.902, 47.815], [10.885, 47.865], [10.868, 47.930], [10.880, 47.990], [10.872, 48.050], [10.862, 48.095], [10.890, 48.170], [10.925, 48.265], [10.937, 48.330], [10.925, 48.375], [10.893, 48.425], [10.870, 48.490], [10.868, 48.555], [10.885, 48.620], [10.912, 48.680], [10.935, 48.735]],
    Iller: [[10.278, 47.436], [10.272, 47.475], [10.265, 47.515], [10.225, 47.555], [10.245, 47.600], [10.285, 47.650], [10.318, 47.700], [10.322, 47.735], [10.275, 47.770], [10.245, 47.805], [10.200, 47.835], [10.150, 47.870], [10.118, 47.905], [10.102, 47.950], [10.110, 47.995], [10.075, 48.045], [10.078, 48.110], [10.083, 48.170], [10.075, 48.225], [10.058, 48.280], [10.030, 48.325], [9.995, 48.360], [9.976, 48.385]],
    'Altmühl': [[10.345, 49.420], [10.395, 49.385], [10.412, 49.345], [10.412, 49.298], [10.455, 49.262], [10.500, 49.232], [10.580, 49.200], [10.655, 49.172], [10.715, 49.135], [10.755, 49.110], [10.800, 49.055], [10.845, 49.005], [10.905, 48.960], [10.955, 48.940], [10.985, 48.918], [10.992, 48.892], [11.065, 48.868], [11.130, 48.885], [11.180, 48.890], [11.250, 48.905], [11.310, 48.925], [11.365, 48.945], [11.385, 48.990], [11.430, 49.015], [11.475, 49.030], [11.535, 49.040], [11.590, 49.030], [11.635, 48.995], [11.690, 48.965], [11.745, 48.938], [11.800, 48.932], [11.850, 48.918], [11.880, 48.913]],
  };
  const schaerfe = p => { const q = []; for (let i = 0; i < p.length - 1; i++) { const [a, b, c, d] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]]; for (let j = 0; j < 4; j++) { const t = j / 4, f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); q.push([f(0), f(1)]); } } q.push(p.at(-1)); return q; };
  const F = { Donau: ne(we, 'Donau'), Inn: ne(we, 'Inn'), Main: ne(we, 'Main'), Isar: ne(eu, 'Isar'), Naab: ne(eu, 'Waldnaab'), Salzach: ne(eu, 'Salzach'), Regnitz: ne(eu, 'Regnitz') };
  for (const [n, p] of Object.entries(hand)) F[n] = [schaerfe(p)];
  const dp = (p, e) => { if (p.length < 3) return p; const [a, b] = [p[0], p.at(-1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9; let m = 0, k = 0; p.forEach((c, i) => { const d = a[0] === b[0] && a[1] === b[1] ? Math.hypot(c[0] - a[0], c[1] - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - c[1]) - (a[0] - c[0]) * (b[1] - a[1])) / L; if (d > m) { m = d; k = i; } }); return m > e ? [...dp(p.slice(0, k + 1), e).slice(0, -1), ...dp(p.slice(k), e)] : [a, b]; };
  aus.bayern.fluesse = Object.fromEntries(Object.entries(F).map(([n, ls]) => [n, ls.map(l => dp(l.map(pr), .35)).filter(l => l.some(([x, y]) => x > -60 && x < 760 && y > -60 && y < 820)).map(l => zug(l, false)).join('')]));
  for (const [n, ls] of Object.entries(F)) console.log(n, ls.length, ls.map(l => [l[0], l.at(-1)].map(c => c.map(v => v.toFixed(2)).join('/')).join(' → ')).join(' ; '));
  const se = [...lies('ne_10m_lakes_europe.geojson').features, ...lies('ne_10m_lakes.geojson').features].filter(f => ['CHIEMSEE', 'Starnberger See', 'Ammersee', 'Bodensee'].includes(f.properties.name));
  aus.bayern.seen = se.map(f => pfad(jede(f.geometry, pr), .3)).join('');
  // Nachbarn als ruhige Umgebung
  aus.bayern.geoXY = pr([11.4, 49]);
}
// ---- Deutschland: 16 Länder (Natural Earth, gemeinfrei) ----
{
  const l = lies('ne_10m_admin_1.geojson').features.filter(f => f.properties.adm0_a3 === 'DEU' && f.geometry);
  const pr = passe(albers(10.4, 51.2, 48.5, 53.5), l.map(f => f.geometry), [70, 24, 560, 712]);
  const t = topo({ a: { type: 'FeatureCollection', features: l.map(f => ({ type: 'Feature', properties: { n: f.properties.name_de || f.properties.name }, geometry: jede(f.geometry, pr) })) } }, 1.1, 2e4), fe = feature(t, t.objects.a).features;
  aus.deutschland = { laender: {}, innen: linien(mesh(t, t.objects.a, (a, b) => a !== b)), umriss: pfad(merge(t, t.objects.a.geometries), 2.5) };
  for (const f of fe) aus.deutschland.laender[f.properties.n] = (aus.deutschland.laender[f.properties.n] || '') + pfad(f.geometry, .9);
  aus.deutschland.mitte = Object.fromEntries(Object.entries({ Berlin: [13.4, 52.52], Hamburg: [10.0, 53.55], Bremen: [8.8, 53.09], Bremerhaven: [8.59, 53.55], Saarland: [6.95, 49.38], Bayern: [11.6, 48.75], 'Baden-Württemberg': [9.15, 48.55], Hessen: [9.0, 50.6], 'Thüringen': [11.0, 50.88], Sachsen: [13.35, 51.05], 'Rheinland-Pfalz': [7.35, 49.95], 'Nordrhein-Westfalen': [7.5, 51.5], Niedersachsen: [9.35, 52.75], 'Sachsen-Anhalt': [11.7, 52.15], Brandenburg: [13.75, 51.95], 'Mecklenburg-Vorpommern': [12.6, 53.75], 'Schleswig-Holstein': [9.75, 54.25] }).map(([n, c]) => [n, pr(c).map(Math.round)]));
  const se = lies('ne_10m_lakes.geojson').features.filter(f => f.properties.name === 'Bodensee'); aus.deutschland.seen = se.map(f => pfad(jede(f.geometry, pr), .3)).join('');
}
// ---- Deutschland und Nachbarländer (Natural Earth, gemeinfrei) ----
{
  const l = lies('ne_10m_admin_0_countries.geojson').features, N = ['DEU', 'DNK', 'POL', 'CZE', 'AUT', 'CHE', 'FRA', 'LUX', 'BEL', 'NLD', 'SWE', 'ITA', 'SVK', 'HUN', 'SVN', 'GBR', 'LIE', 'HRV', 'NOR'];
  const de = l.find(f => f.properties.ADM0_A3 === 'DEU'), pr0 = albers(10.4, 51, 47.5, 54.5), rahmen = { type: 'MultiPoint', coordinates: [[3.9, 51], [16.9, 51], [10.4, 46.2], [10.4, 56.6]] };
  const pr = passe(pr0, [rahmen], [0, 0, 700, 760]), K = [-20, -20, 720, 780];
  const fe0 = l.filter(f => N.includes(f.properties.ADM0_A3)).map(f => { const g = jede(f.geometry, pr), ps = (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).map(p => p.map(r => schneide(r, K)).filter(Boolean)).filter(p => p.length); return ps.length ? { type: 'Feature', properties: { n: f.properties.NAME_DE, c: f.properties.ADM0_A3 }, geometry: { type: 'MultiPolygon', coordinates: ps } } : null; }).filter(Boolean);
  const t = topo({ a: { type: 'FeatureCollection', features: fe0 } }, 1.1, 2e4);
  aus.nachbarn = { laender: Object.fromEntries(feature(t, t.objects.a).features.map(f => [f.properties.c, pfad(f.geometry, 3)])), innen: linien(mesh(t, t.objects.a, (a, b) => a !== b)) };
  aus.nachbarn.orte = Object.fromEntries(Object.entries({ DNK: [9.4, 55.9], POL: [16.0, 52.6], CZE: [15.2, 49.75], AUT: [14.3, 47.6], CHE: [8.2, 46.9], FRA: [5.7, 47.9], LUX: [6.13, 49.75], BEL: [5.0, 50.6], NLD: [5.7, 52.3], BER: [13.4, 52.52] }).map(([n, c]) => [n, pr(c).map(Math.round)]));
}
fs.writeFileSync(W + '/src/grafik/technik-geo.js', '// Automatisch erzeugt von tools/karten.mjs – echte Grenzen. Quellen/Lizenzen: research/lizenzen.md\nexport default ' + JSON.stringify(aus, null, 1) + ';\n');
for (const [n, o] of Object.entries(aus)) console.log(n, (JSON.stringify(o).length / 1024).toFixed(1) + ' KB', JSON.stringify(o.orte || o.mitte), Object.keys(o.laender || o.bezirke).join(','));
