// Tortenmodell für die „Tortenwerkstatt“: echte Körper (Umriss × Höhe), gedreht, schattiert und in 2D gezeichnet.
import { TAU, klemm, misch, weich, rausQ, ueber, wuerfel, rgb, mf, hell, dunkel, mitA, vorlage, setze, verlauf, kreisverlauf, rund, ei, glatt, pfad, leinwand } from './_2d.js';

export const SIN = .4, COS = .917, H0 = .47; // Kippung der Kamera, Höhe eines Bodens
export const FORMEN = { rund: 'Runder Boden', herz: 'Herz', stern: 'Stern', blume: 'Blume' };
export const SORTEN = { vanille: ['Vanille', '#f6cf82', '#fff4dd'], schoko: ['Schokolade', '#7d4b35', '#ffeeda'], erdbeer: ['Erdbeere', '#f78fa9', '#fff4f4'], zitrone: ['Zitrone', '#fbe065', '#fffbe6'], pistazie: ['Pistazie', '#a5d577', '#fdfbe8'], blaubeer: ['Blaubeere', '#a493ea', '#f8f2ff'], himmel: ['Himmelblau', '#86cdf3', '#f5fcff'], bunt: ['Regenbogen', '#ff7b7b', '#ffffff'] };
export const GLASUREN = { schoko: ['Schokoglasur', '#6a3a28'], rosa: ['Himbeerglasur', '#ff86ae'], weiss: ['Zuckerguss', '#fff6ea'], blau: ['Blaue Glasur', '#6cc0f0'], mint: ['Minzglasur', '#83dcb2'], gelb: ['Zitronenglasur', '#ffdc52'], lila: ['Veilchenglasur', '#b08cf0'], karamell: ['Karamell', '#dc8c3c'] };
export const CREMES = { weiss: ['Sahne', '#fffaf0'], rosa: ['Rosa Creme', '#ffa9c6'], mint: ['Minzcreme', '#a5ead0'], blau: ['Blaue Creme', '#a0d8f8'], gelb: ['Vanillecreme', '#ffe48a'], lila: ['Lila Creme', '#cbb0fa'], schoko: ['Schokocreme', '#9a6246'] };
export const MUSTER = { tupfen: 'Tupfenkranz', seil: 'Seilkranz', perlen: 'Perlenkranz', girlande: 'Girlande', frei: 'Einzelne Tupfen' };
const BUNT = ['#ff6b6b', '#ffa94d', '#ffe066', '#7ddb85', '#5cb8f5', '#a07cf0'];
export const etageR = i => .76 ** i;

const N = 180, umrisse = {};
export function umriss(form) {
  if (umrisse[form]) return umrisse[form]; let p = [];
  if (form === 'herz') { for (let i = 0; i < 400; i++) { const t = i / 400 * TAU; p.push([16 * Math.sin(t) ** 3 / 16.4, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 2.6) / 15.2]); } }
  else for (let i = 0; i < 400; i++) { const t = i / 400 * TAU; let r = 1; if (form === 'stern') { const c = Math.cos(5 * (t - Math.PI / 2)); r = .83 + .24 * (c > 0 ? c ** 1.15 : -((-c) ** .9) * .8); } if (form === 'blume') r = .93 + .11 * Math.cos(6 * t); p.push([Math.cos(t) * r, Math.sin(t) * r]); }
  let fl = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; fl += a[0] * b[1] - b[0] * a[1]; }); if (fl < 0) p.reverse();
  let L = 0; const l = [0]; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; L += Math.hypot(b[0] - a[0], b[1] - a[1]); l.push(L); }
  const x = new Float32Array(N), z = new Float32Array(N), nx = new Float32Array(N), nz = new Float32Array(N); let k = 0;
  for (let i = 0; i < N; i++) { const s = i / N * L; while (l[k + 1] < s) k++; const a = p[k % p.length], b = p[(k + 1) % p.length], t = (s - l[k]) / (l[k + 1] - l[k] || 1); x[i] = misch(a[0], b[0], t); z[i] = misch(a[1], b[1], t); }
  for (let i = 0; i < N; i++) { const a = (i + N - 1) % N, b = (i + 1) % N, dx = x[b] - x[a], dz = z[b] - z[a], n = Math.hypot(dx, dz) || 1; nx[i] = dz / n; nz[i] = -dx / n; }
  for (let d = 0; d < 2; d++) { const a = nx.slice(), b = nz.slice(); for (let i = 0; i < N; i++) { const q = (i + N - 1) % N, w = (i + 1) % N, u = a[q] + 2 * a[i] + a[w], v = b[q] + 2 * b[i] + b[w], n = Math.hypot(u, v) || 1; nx[i] = u / n; nz[i] = v / n; } }
  return (umrisse[form] = { x, z, nx, nz, L });
}
export function drin(form, R, x, z, rand = 1) { const u = umriss(form), q = R * rand; let c = false; for (let i = 0, j = N - 1; i < N; j = i++) { const xi = u.x[i] * q, zi = u.z[i] * q, xj = u.x[j] * q, zj = u.z[j] * q; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; }

export const neueTorte = () => ({ boeden: [], dinge: [], tupfen: [], streusel: [] });
export function neuerBoden(form, sorte, seed) { const r = wuerfel(seed); const lauf = [], n = 13 + Math.floor(r() * 4); for (let i = 0; i < n; i++) lauf.push([(i + r.zw(-.3, .3)) / n, r.zw(.016, .03), r.zw(.22, .86) * (i % 3 ? 1 : .55), r.zw(0, .3)]); return { form, sorte, seed, lauf, fall: 1, glasur: null, gt: 0, oben: null, unten: null, seite: null }; }

// ---------- Creme ----------
const cremes = {};
export function creme(art, farbe, sk = 2) { // Vorlage um 60 Einheiten breit
  const n = art + farbe + sk; if (cremes[n]) return cremes[n]; const f = CREMES[farbe]?.[1] || farbe, hz = rgb(f).reduce((a, b) => a + b, 0) / 765, d = mf(f, hz > .9 ? '#d9a98f' : '#8a4a78', hz > .9 ? .42 : .34), dd = mf(f, '#8a4a68', .6), h = hell(f, .7);
  if (art === 'tupfen') return (cremes[n] = vorlage(76, 72, sk, 38, 54, g => { // Sahnetupfen aus der Sterntülle
    g.fillStyle = 'rgba(110,50,70,.2)'; ei(g, 3, 5, 31, 9); g.fill();
    const K = 5, sp = [3, -47], fuss = w => [29 * Math.sin(w), 9 * Math.cos(w) - 2], reihe = [];
    for (let k = -K; k <= K; k++) reihe.push(k); reihe.sort((q, w) => Math.abs(w) - Math.abs(q));
    for (const k of reihe) { const w0 = (k - .56) / K * 1.42, w1 = (k + .56) / K * 1.42, wm = k / K * 1.42, a = fuss(w0), e = fuss(w1), m = [32.5 * Math.sin(wm), 11.5 * Math.cos(wm) - 1], li = klemm(.62 - Math.sin(wm - .1) * .5, 0, 1), fb = li > .5 ? mf(f, h, (li - .5) * 1.7) : mf(d, f, li * 2);
      const zug = () => { g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(m[0], m[1] + 3, e[0], e[1]); g.bezierCurveTo(e[0] * 1.02 + 7, e[1] - 19, e[0] * .52 + 9, e[1] - 29, sp[0] + 1, sp[1]); g.bezierCurveTo(a[0] * .52 + 7, a[1] - 29, a[0] * 1.02 + 5, a[1] - 19, a[0], a[1]); g.closePath(); };
      zug(); g.fillStyle = verlauf(g, a[0], 0, e[0] + 3, 0, mf(fb, h, .55), [.4, fb], [1, mf(fb, d, .6)]); g.fill(); g.strokeStyle = mitA(dd, .16); g.lineWidth = 1; g.stroke(); }
    g.fillStyle = verlauf(g, -4, -52, 7, -38, h, f, d); g.beginPath(); g.moveTo(-3.5, -36); g.bezierCurveTo(-3, -44, 1, -47, 5, -53); g.bezierCurveTo(5.5, -46, 9, -42, 7.5, -36); g.quadraticCurveTo(2, -33, -3.5, -36); g.fill(); }));
  if (art === 'seil') return (cremes[n] = vorlage(78, 52, sk, 39, 30, g => { g.fillStyle = 'rgba(110,50,70,.16)'; ei(g, 2, 12, 30, 8); g.fill(); const zug = () => { g.beginPath(); g.moveTo(-34, 9); g.bezierCurveTo(-32, -14, -12, -26, 9, -22); g.bezierCurveTo(27, -19, 36, -6, 33, 5); g.bezierCurveTo(27, 13, 14, 2, 3, 7); g.bezierCurveTo(-10, 14, -24, 20, -34, 9); g.closePath(); }; zug(); g.fillStyle = verlauf(g, -14, -24, 14, 18, h, [.42, f], [1, d]); g.fill(); g.save(); g.clip(); for (const k of [-1, 0, 1]) { g.strokeStyle = mitA(dd, .2); g.lineWidth = 2.6; g.beginPath(); g.moveTo(-34, 6 + k * 6); g.bezierCurveTo(-26, -6 + k * 7, -4, -14 + k * 8, 34, -5 + k * 8); g.stroke(); g.strokeStyle = mitA(h, .7); g.lineWidth = 2.2; g.beginPath(); g.moveTo(-34, 3 + k * 6); g.bezierCurveTo(-26, -9 + k * 7, -4, -17 + k * 8, 34, -8 + k * 8); g.stroke(); } g.restore(); }));
  return (cremes[n] = vorlage(48, 48, sk, 24, 30, g => { g.fillStyle = 'rgba(90,40,60,.18)'; ei(g, 2, 9, 17, 6); g.fill(); g.fillStyle = kreisverlauf(g, -6, -11, 2, 26, h, [.45, f], [1, d]); g.beginPath(); g.arc(0, -4, 16.5, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; ei(g, -6, -11, 5, 3.4, -.5); g.fill(); }));
}
export const KRANZ = { tupfen: [.235, 1], seil: [.19, .92], perlen: [.13, .82] };
/** Punkte eines Kranzes: Liste [u, y, s] mit u = Lage am Umriss */
export function kranzpunkte(b, i, ring, art) {
  const R = etageR(i), L = umriss(b.form).L * R;
  if (art === 'girlande') { const n = Math.max(5, Math.round(L / .72)), m = 9, o = []; for (let k = 0; k < n; k++) for (let j = 0; j < m; j++) { const t = j / m, q = Math.sin(t * Math.PI); o.push([(k + t) / n, H0 * (.8 - .42 * q), .52 + .2 * q, j === 0]); } return o; }
  const n = Math.max(6, Math.round(L * (ring === 'oben' ? .9 : 1.02) / (KRANZ[art][0] * (.55 + .45 * R)))); return Array.from({ length: n }, (_, k) => [k / n, ring === 'oben' ? H0 : 0, KRANZ[art][1] * (.55 + .45 * R)]);
}

export const kerze = (() => { const c = {}; return (f, sk = 2) => (c[f] ??= vorlage(30, 84, sk, 15, 78, g => { g.fillStyle = verlauf(g, -7, 0, 7, 0, hell(f, .5), f, dunkel(f, .25)); rund(g, -6.5, -58, 13, 60, 4); g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 5; for (let y = -70; y < 10; y += 15) { g.beginPath(); g.moveTo(-9, y + 10); g.lineTo(9, y - 2); g.stroke(); } g.restore(); g.fillStyle = 'rgba(255,255,255,.4)'; rund(g, -4.4, -56, 3, 54, 1.5); g.fill(); g.fillStyle = hell(f, .6); ei(g, 0, -57, 6.4, 2.6); g.fill(); g.strokeStyle = '#4a3246'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -57); g.quadraticCurveTo(1, -62, 0, -66); g.stroke(); })); })();
export const KERZENFARBEN = { kerzeRot: '#ff5a6e', kerzeBlau: '#4aa8f0', kerzeGelb: '#ffc233', kerzeGruen: '#5cc98a' };
export function flamme(g, x, y, s, t, a) { const w = 1 + Math.sin(t * 13 + x) * .08, h = 1 + Math.sin(t * 9 + x * 2) * .1; g.save(); g.translate(x, y); g.scale(s * w * a, s * h * a); g.rotate(Math.sin(t * 7 + x) * .07); for (const [c, q] of [['#ff9a2e', 1], ['#ffd84a', .68], ['#fffbe0', .36]]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, -24 * q); g.bezierCurveTo(9 * q, -12 * q, 8 * q, 1, 0, 1); g.bezierCurveTo(-8 * q, 1, -9 * q, -12 * q, 0, -24 * q); g.fill(); } g.restore(); }

// ---------- Zeichnen ----------
const LX = -.6, LZ = .55; let proj = null;
const farbstufen = {};
function schatt(f, k) { // k 0..1 → vorberechnete Schattierung in 24 Stufen
  const l = farbstufen[f] ??= Array.from({ length: 65 }, (_, i) => { const t = i / 64, c = rgb(f), hellig = klemm((c[0] + c[1] + c[2]) / 520, 0, 1) ** 2, warm = mf(mf(f, '#7a3a5a', .34), '#3a1a40', (1 - (c[0] + c[1] + c[2]) / 765) * .12); return t < .55 ? mf(warm, f, t / .55) : mf(f, mf('#f0a878', '#fffaf0', hellig), (t - .55) / .45 * (.2 + .22 * hellig)); }); return l[klemm(Math.round(k * 64), 0, 64)]; }
export function stelleP(T, i, u, y, raus, v) { // Punkt am Umriss
  const b = T.boeden[i], q = umriss(b.form), R = etageR(i), n = ((u % 1) + 1) % 1 * N, a = n | 0, c = (a + 1) % N, f = n - a, x = misch(q.x[a], q.x[c], f) * R, z = misch(q.z[a], q.z[c], f) * R, nx = misch(q.nx[a], q.nx[c], f), nz = misch(q.nz[a], q.nz[c], f); return punktP(x + nx * raus, i * H0 + y, z + nz * raus, v, nx, nz); }
export function punktP(x, y, z, v, nx = 0, nz = 0) { const c = Math.cos(v.phi), s = Math.sin(v.phi), rx = x * c - z * s, rz = x * s + z * c; return { x: v.cx + v.S * rx, y: v.cy + v.S * (rz * SIN - y * COS), z: rz, nx: nx * c - nz * s, nz: nx * s + nz * c }; }

/** T Modell, v = {cx, cy, S, phi}, o = {bild(name), t, flamme, ohne, licht:[]} */
export function zeichneTorte(g, T, v, o = {}) {
  const n = T.boeden.length; if (!n) return; g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = 'rgba(110,60,80,.22)'; umrissPfad(g, T, 0, 0, 1.05, v, 0, .02); g.fill();
  etage(g, T, 0, v, o);
}
function umrissPfad(g, T, i, y, k, v, von = 0, dy = 0) { const b = T.boeden[i], q = umriss(b.form), R = etageR(i) * k, c = Math.cos(v.phi), s = Math.sin(v.phi), yy = v.cy - v.S * ((i * H0 + y) * COS - dy); g.beginPath(); for (let j = 0; j < N; j++) { const x = q.x[j] * R, z = q.z[j] * R; g.lineTo(v.cx + v.S * (x * c - z * s), yy + v.S * (x * s + z * c) * SIN); } g.closePath(); void von; }

function etage(g, T, i, v, o) {
  const b = T.boeden[i], q = umriss(b.form), R = etageR(i), S = v.S, c = Math.cos(v.phi), s = Math.sin(v.phi), y0 = i * H0 + (b.fall < 1 ? (1 - b.fall) * 3 : 0), fallend = b.fall < 1, sq = b.quetsch || 0;
  const px = new Float32Array(N), pz = new Float32Array(N), licht = new Float32Array(N), vorn = new Uint8Array(N); const breit = 1 + sq * .08, hoch = H0 * (1 - sq * .2);
  for (let j = 0; j < N; j++) { const x = q.x[j] * R * breit, z = q.z[j] * R * breit; px[j] = v.cx + S * (x * c - z * s); pz[j] = x * s + z * c; const nx = q.nx[j] * c - q.nz[j] * s, nz = q.nx[j] * s + q.nz[j] * c; vorn[j] = nz > -.06 ? 1 : 0; licht[j] = klemm(.5 + (nx * LX + nz * LZ) * .56, 0, 1); }
  const Y = (j, y) => v.cy + S * (pz[j] * SIN - (y0 + y) * COS);
  const kanten = []; for (let j = 0; j < N; j++) { const k = (j + 1) % N; if (vorn[j] || vorn[k]) kanten.push(j); } kanten.sort((a, d) => pz[a] - pz[d]);
  const liste = { hint: [], vor: [], seit: [] }; sammle(T, i, v, o, liste, hoch);
  // Seitenwand: Kanten und alles, was daran klebt, gemeinsam von hinten nach vorn
  const [, sf, cf] = SORTEN[b.sorte], lagen = b.sorte === 'bunt' ? BUNT.map((f, k) => [1 - (k + 1) / 6, 1 - k / 6, f]) : [[0, .4, sf], [.4, .53, cf], [.53, 1, sf]];
  const gl = b.glasur ? glasurlauf(b, hoch, R) : null, wand = liste.seit.sort((a, d) => a.z - d.z); let wi = 0; const poren = porenBei(b, sf);
  const teig = j => { const k = (j + 1) % N, l = (licht[j] + licht[k]) / 2, x0 = px[j], x1 = px[k];
    for (const [a, d, f] of lagen) { const e = x1 > x0 ? .6 : -.6; g.fillStyle = schatt(f, l - (a < .1 ? .05 : 0)); g.beginPath(); g.moveTo(x0 - e, Y(j, a * hoch) + .5); g.lineTo(x1 + e, Y(k, a * hoch) + .5); g.lineTo(x1 + e, Y(k, d * hoch) - .4); g.lineTo(x0 - e, Y(j, d * hoch) - .4); g.fill(); }
    if (b.sorte !== 'bunt') { g.strokeStyle = mitA(dunkel(sf, .5), .18); g.lineWidth = Math.max(1, S * .008); g.beginPath(); g.moveTo(x0, Y(j, .4 * hoch)); g.lineTo(x1, Y(k, .4 * hoch)); g.moveTo(x0, Y(j, .53 * hoch)); g.lineTo(x1, Y(k, .53 * hoch)); g.stroke(); } };
  const pore = j => { for (const [y, w, f] of poren[j] || []) { g.fillStyle = f; ei(g, px[j], Y(j, y * hoch), S * w * (.4 + licht[j] * .7), S * w * .8); g.fill(); } };
  // Versatz in der Tiefe: Nachbarkanten sind höchstens .055 auseinander und können so nichts übermalen
  const n4 = kanten.length, zeiger = [0, 0, 0], glasig = gl && gl.basis > 0, bis = z => { for (;;) { const a = zeiger[0] < n4 ? pz[kanten[zeiger[0]]] : 99, d = zeiger[1] < n4 ? pz[kanten[zeiger[1]]] + .055 : 99, e = zeiger[2] < n4 ? pz[kanten[zeiger[2]]] + .11 : 99, m = Math.min(a, d, e); if (m >= z || m === 99) return; if (m === a) teig(kanten[zeiger[0]++]); else if (m === d) { const j = kanten[zeiger[1]++]; pore(j); if (glasig) glasurschatten(g, gl, j, (j + 1) % N, px, Y); } else { const j = kanten[zeiger[2]++], k = (j + 1) % N; if (glasig) glasurkante(g, b, gl, j, k, (licht[j] + licht[k]) / 2, px[j], px[k], Y); } } };
  for (; wi < wand.length; wi++) { bis(wand[wi].z); wand[wi].f(); } bis(98);
  if (glasig) glasurglanz(g, b, gl, px, vorn, licht, Y, hoch, S);
  // Oberseite
  const deck = (k, y, f) => { g.beginPath(); for (let j = 0; j < N; j++) g.lineTo(v.cx + (px[j] - v.cx) * k, v.cy + S * (pz[j] * k * SIN - (y0 + y) * COS)); g.closePath(); g.fillStyle = f; g.fill(); };
  const ym = v.cy - S * (y0 + hoch) * COS, ob = b.sorte === 'bunt' ? BUNT[0] : sf;
  deck(1, hoch, verlauf(g, v.cx - S * R, ym - S * R * SIN, v.cx + S * R * .8, ym + S * R * SIN, hell(ob, .38), [.5, hell(ob, .12)], [1, mf(ob, '#b0607a', .12)])); { g.save(); g.clip(); const r = wuerfel(b.seed + 9); for (let k = 0; k < 40; k++) { const w = r() * TAU, d = Math.sqrt(r()) * R, x = Math.cos(w + v.phi) * d, z = Math.sin(w + v.phi) * d; g.fillStyle = mitA(k % 3 ? dunkel(ob, .4) : hell(ob, .7), .2); ei(g, v.cx + S * x, ym + S * z * SIN, S * .012, S * .006); g.fill(); } g.restore(); if (!b.glasur || b.gt < .2) { deck(1, hoch, 'rgba(0,0,0,0)'); g.strokeStyle = mitA(hell(ob, .7), .7); g.lineWidth = Math.max(1.2, S * .012); g.stroke(); } }
  // Schatten der oberen Etage
  if (T.boeden[i + 1] && T.boeden[i + 1].fall >= .6) { g.save(); umrissPfad(g, T, i, hoch, 1, v); g.clip(); g.fillStyle = 'rgba(100,40,70,.2)'; umrissPfad(g, T, i + 1, 0, 1.09, { ...v, cx: v.cx + S * .03 }, 0, .035); g.fill(); g.restore(); }
  // Glasur
  if (b.glasur) glasurdeck(g, b, v, { px, pz, hoch, y0, R, ym });
  liste.hint.sort((a, d) => a.z - d.z).forEach(q2 => q2.f());
  if (T.boeden[i + 1]) etage(g, T, i + 1, v, o);
  liste.vor.sort((a, d) => a.z - d.z).forEach(q2 => q2.f());
}
const porenC = {};
function porenBei(b, sf) { const n = b.seed + b.sorte; if (porenC[n]) return porenC[n]; const o = {}, r = wuerfel(b.seed + 3); for (let k = 0; k < 100; k++) { const j = Math.floor(r() * N), y = r() < .5 ? r.zw(.03, .37) : r.zw(.57, .96); (o[j] ??= []).push([y, r.zw(.006, .016), r() < .6 ? mitA(dunkel(sf, .45), .26) : mitA(hell(sf, .6), .4)]); } return (porenC[n] = o); }
function glasurlauf(b, hoch, R) { const gt = b.gt, laufT = klemm((gt - .22) / .78, 0, 1), d = new Float32Array(N), basis = .055 * weich((gt - .2) / .15), enden = []; for (let j = 0; j < N; j++) d[j] = basis + (basis ? .01 * Math.sin(j * .7) : 0);
  if (laufT > 0) for (const [u, w, l, z] of b.lauf) { const L = l * hoch * rausQ(klemm((laufT - z) / (1 - z), 0, 1)), m = u * N, bw = w * N * (R < .7 ? 1.3 : 1.08); for (let j = Math.floor(m - bw * 1.7); j <= m + bw * 1.7; j++) { const k = ((j % N) + N) % N, q = Math.abs(j - m) / bw, e = q < 1 ? L - bw / N * 3.2 * R * (1 - Math.sqrt(1 - q * q)) - (q > .8 ? (q - .8) * L * 1.6 : 0) : L * .68 * Math.max(0, 1 - (q - 1) / .7) ** 3; d[k] = Math.max(d[k], basis + Math.max(0, e)); } enden.push([((Math.round(m) % N) + N) % N, basis + L, L, bw]); }
  return { d, basis, enden, oben: hoch + .022 }; }
function glasurschatten(g, { d, oben }, j, k, px, Y) { g.fillStyle = 'rgba(90,30,60,.2)'; g.beginPath(); g.moveTo(px[j], Y(j, oben - d[j] + .004)); g.lineTo(px[k], Y(k, oben - d[k] + .004)); g.lineTo(px[k], Y(k, oben - d[k] - .032)); g.lineTo(px[j], Y(j, oben - d[j] - .032)); g.fill(); }
function glasurkante(g, b, { d, oben }, j, k, l, x0, x1, Y) { g.fillStyle = g.strokeStyle = schatt(GLASUREN[b.glasur][1], klemm(l + .04, 0, 1)); g.lineWidth = .9; g.beginPath(); g.moveTo(x0, Y(j, oben)); g.lineTo(x1, Y(k, oben)); g.lineTo(x1, Y(k, oben - d[k])); g.lineTo(x0, Y(j, oben - d[j])); g.closePath(); g.fill(); g.stroke(); }
function glasurglanz(g, b, { enden, oben }, px, vorn, licht, Y, hoch, S) { const hl = rgb(GLASUREN[b.glasur][1]).reduce((a, c) => a + c, 0) > 700 ? 1.3 : 1; for (const [j, dd, L, bw] of enden) if (vorn[j] && L > .03) { const a = (j - Math.round(bw * .4) + N) % N, fl = klemm(licht[j] * 1.1, .2, 1) * hl; g.strokeStyle = `rgba(255,255,255,${Math.min(.95, .46 * fl)})`; g.lineWidth = Math.max(1.4, S * .016); g.beginPath(); g.moveTo(px[a], Y(a, oben - .05)); g.lineTo(px[a], Y(a, oben - Math.max(.06, dd - .075))); g.stroke(); g.fillStyle = `rgba(255,255,255,${Math.min(.95, .7 * fl)})`; ei(g, px[a], Y(a, oben - dd + .045), S * .011, S * .014); g.fill(); } }
function glasurdeck(g, b, v, { px, pz, hoch, y0, R, ym }) {
  const f = GLASUREN[b.glasur][1], S = v.S, deckT = weich(b.gt / .3);
  g.save(); const k = 1.006 * deckT, yy = hoch + .022; g.beginPath(); for (let j = 0; j < N; j++) { const w = deckT < 1 ? k * (1 + .07 * Math.sin(j * .47 + b.seed) * (1 - deckT)) : k; g.lineTo(v.cx + (px[j] - v.cx) * w, v.cy + S * (pz[j] * w * SIN - (y0 + yy) * COS)); } g.closePath(); g.fillStyle = verlauf(g, v.cx - S * R, ym - S * R * SIN, v.cx + S * R, ym + S * R * SIN * 1.2, hell(f, .5), [.35, hell(f, .16)], [.7, f], [1, mf(f, '#7a3a5a', .12)]); g.fill(); g.clip();
  g.fillStyle = 'rgba(255,255,255,.34)'; ei(g, v.cx - S * R * .34 * deckT, ym - S * R * .19 * deckT, S * R * .4 * deckT, S * R * .085 * deckT, -.12); g.fill(); g.fillStyle = 'rgba(255,255,255,.22)'; ei(g, v.cx + S * R * .3 * deckT, ym + S * R * .2 * deckT, S * R * .3 * deckT, S * R * .04 * deckT, -.1); g.fill(); g.restore();
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1.4, S * .013); g.beginPath(); for (let j = 0; j < N; j++) g.lineTo(v.cx + (px[j] - v.cx) * k * .985, v.cy + S * (pz[j] * k * .985 * SIN - (y0 + yy) * COS)); g.closePath(); g.stroke();
}
export const DECKZ = .022;
function sammle(T, i, v, o, l, hoch) {
  const b = T.boeden[i], S = v.S, R = etageR(i), oben = hoch + (b.glasur ? DECKZ * weich(b.gt / .3) : 0);
  const cr = (f, p, s, dreh = 0, spiegel = 1) => { g2.save(); g2.translate(p.x, p.y); if (dreh) g2.rotate(dreh); g2.scale(s * spiegel, s); setze(g2, f); g2.restore(); }; const g2 = o.g;
  for (const ring of ['unten', 'oben', 'seite']) { const k = b[ring]; if (!k) continue; const pk = kranzpunkte(b, i, ring, k.art), sprite = creme(k.art === 'girlande' ? 'seil' : k.art, k.farbe), n = pk.length;
    for (let j = 0; j < n; j++) { const m = ((j - k.start * n) % n + n) % n, z = klemm(k.fort - m, 0, 1); if (z <= 0) continue; const [u, y, s] = pk[j]; const gr = s * S / 178 * (.35 + .65 * ueber(z)) * (ring === 'seite' ? 1 : 1.02);
      if (ring === 'seite') { const p = stelleP(T, i, u, y, .03, v); if (p.nz < -.05) continue; const p2 = stelleP(T, i, u + .012, pk[(j + 1) % n][1], .03, v), w = Math.atan2(p2.y - p.y, p2.x - p.x), q = Math.max(.35, p.nz); l.seit.push({ z: p.z + .14, f() { g2.save(); g2.translate(p.x, p.y); g2.rotate(w * .8); g2.scale(gr * misch(.6, 1, q), gr); setze(g2, sprite); g2.restore(); if (pk[j][3]) { const c2 = creme('perlen', k.farbe); g2.save(); g2.translate(p.x, p.y - S * .02); g2.scale(gr * 1.5 * misch(.6, 1, q), gr * 1.5); setze(g2, c2); g2.restore(); } } }); continue; }
      const p = stelleP(T, i, u, ring === 'oben' ? oben : .015, ring === 'oben' ? -.1 * (.6 + .4 * R) : .035, v), p2 = k.art === 'seil' ? stelleP(T, i, u + .01, ring === 'oben' ? oben : .015, ring === 'oben' ? -.1 : .035, v) : null; let w = 0, sp = 1; if (p2) { w = Math.atan2(p2.y - p.y, p2.x - p.x); if (Math.abs(w) > Math.PI / 2) { w -= Math.PI * Math.sign(w); sp = -1; } w *= .75; }
      const e = { z: p.z, f: () => cr(sprite, p, gr, w, sp) }; if (ring === 'unten') { e.z += .13 * s; l.seit.push(e); } else (p.z > (T.boeden[i + 1] ? 0 : -9) ? l.vor : l.hint).push(e); } }
  const ziel = z => (z > 0 || !T.boeden[i + 1] ? l.vor : l.hint);
  const seitlich = p => (p.nz > .1 && !verdeckt(b, i, p, v) ? l.vor : l.seit);
  for (const q of T.tupfen) { if (q.b !== i) continue; const z = q.z ?? 1; if (q.ort === 'oben') { const p = punktP(q.x, i * H0 + oben, q.zz, v); ziel(p.z).push({ z: p.z, f: () => cr(creme('tupfen', q.f), p, S / 178 * q.gr * (.35 + .65 * ueber(z))) }); } else { const p = stelleP(T, i, q.u, q.y, .03, v); if (p.nz > 0) seitlich(p).push({ z: p.z + .15, f() { g2.save(); g2.translate(p.x, p.y); g2.scale(S / 178 * q.gr * .9 * misch(.5, 1, p.nz), S / 178 * q.gr * .9); setze(g2, creme('perlen', q.f)); g2.restore(); } }); } }
  // Streusel gebündelt
  const ob = [[], []]; for (const q of T.streusel) { if (q.b !== i) continue; if (q.ort === 'oben') { const p = punktP(q.x, i * H0 + oben + .008, q.zz, v); ob[p.z > 0 || !T.boeden[i + 1] ? 1 : 0].push(p, q); } else { const p = stelleP(T, i, q.u, q.y, .012, v); if (p.nz > .05) { const e = [p, q]; l.seit.push({ z: p.z + .125, f: () => streu(g2, e, S, true) }); } } }
  if (ob[0].length) l.hint.push({ z: -99, f: () => streu(g2, ob[0], S) }); if (ob[1].length) l.vor.push({ z: -99, f: () => streu(g2, ob[1], S) });
  T.dinge.forEach((q, qi) => { if (q.b !== i || qi === o.ohne) return; const fn = dingP(T, q, v, oben); if (!fn) return; (fn.seite ? seitlich(fn) : ziel(fn.z)).push({ z: fn.z + (fn.seite ? .16 : .1), f: () => zeichneDing(g2, q, fn, v, o) }); });
}
function streu(g, l, S, seite) { for (let i = 0; i < l.length; i += 2) { const p = l[i], q = l[i + 1], a = q.d + (seite ? 0 : 0), k = S * .021 * (q.gr || 1); if (q.a === 'stab' || q.a === 'schoko') { const c = Math.cos(a) * k * 1.5, s = Math.sin(a) * k * (seite ? 1.5 : .85); g.strokeStyle = 'rgba(90,30,60,.22)'; g.lineWidth = k * .95; g.beginPath(); g.moveTo(p.x - c + 1, p.y - s + k * .5); g.lineTo(p.x + c + 1, p.y + s + k * .5); g.stroke(); g.strokeStyle = q.f; g.beginPath(); g.moveTo(p.x - c, p.y - s); g.lineTo(p.x + c, p.y + s); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = k * .28; g.beginPath(); g.moveTo(p.x - c, p.y - s - k * .22); g.lineTo(p.x + c, p.y + s - k * .22); g.stroke(); }
  else if (q.a === 'perle') { g.fillStyle = 'rgba(90,30,60,.22)'; ei(g, p.x + 1, p.y + k * .5, k, k * .7); g.fill(); g.fillStyle = q.f; g.beginPath(); g.arc(p.x, p.y, k * .95, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(p.x - k * .3, p.y - k * .35, k * .32, 0, TAU); g.fill(); }
  else { g.save(); g.translate(p.x, p.y); g.scale(k * .145, k * .145 * (seite ? 1 : .75)); g.rotate((q.d - .5) * 1.2); g.fillStyle = 'rgba(90,30,60,.22)'; g.translate(1, 3); g.fill(q.a === 'herz' ? HERZ : STERN); g.translate(-1, -3); g.fillStyle = q.f; g.fill(q.a === 'herz' ? HERZ : STERN); g.fillStyle = 'rgba(255,255,255,.6)'; ei(g, -3.4, -3.4, 2.4, 1.6, -.6); g.fill(); g.restore(); } } }
const HERZ = new Path2D('M0 9 C-16 -3 -9 -13 0 -6 C9 -13 16 -3 0 9Z'), STERN = pfad(glatt(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * TAU / 10, R = i % 2 ? 5 : 11; return [Math.cos(a) * R, Math.sin(a) * R]; }), 2));
export { HERZ, STERN };
export function dingP(T, q, v, oben) { const i = q.b, b = T.boeden[i]; if (!b) return null; oben ??= H0 + (b.glasur ? DECKZ : 0); if (q.ort === 'oben') return { ...punktP(q.x, i * H0 + oben, q.zz, v), seite: false }; const p = stelleP(T, i, q.u, q.y, .035, v); return p.nz < -.02 ? null : { ...p, seite: true }; }
export const DINGGR = .47; // Grundgröße eines Deko-Bildes in Tortenradien
export function zeichneDing(g, q, p, v, o) {
  const S = v.S, gr = q.gr * S * DINGGR * (q.auf != null ? ueber(q.auf) : 1), kz = KERZENFARBEN[q.n]; g.save(); g.translate(p.x, p.y);
  if (!p.seite) { g.fillStyle = 'rgba(90,30,60,.24)'; ei(g, gr * .05, 0, gr * (kz ? .15 : .34), gr * (kz ? .06 : .1)); g.fill(); }
  if (kz) { const k = gr / 62; g.rotate(q.dreh * .5); g.scale(k, k); if (p.seite) g.translate(0, 30); setze(g, kerze(kz)); if (o.flamme) { const a = klemm(o.flamme - (o.fi = (o.fi || 0) + 1) * .25 + .25, 0, 1); if (a > 0) { flamme(g, 0, -65, 1.15, o.t + q.x * 9, ueber(a)); o.licht?.push([p.x + Math.sin(q.dreh * .5) * 70 * k, p.y - 72 * k * Math.cos(q.dreh * .5), gr * 1.25 * a]); } } g.restore(); return; }
  const b = o.bild(q.n); if (b) { if (p.seite) { g.scale(misch(.45, 1, p.nz), 1); g.rotate(q.dreh); g.drawImage(b, -gr / 2, -gr / 2, gr, gr); } else { g.translate(0, -gr * .4); g.rotate(q.dreh); g.drawImage(b, -gr / 2, -gr * .5, gr, gr); } } g.restore();
}

function verdeckt(b, i, p, v) { if (b.form === 'rund') return false; const u = umriss(b.form), R = etageR(i), c = Math.cos(v.phi), s = Math.sin(v.phi), rx = (p.x - v.cx) / v.S; for (let j = 0; j < N; j += 2) { const k = (j + 2) % N, x0 = (u.x[j] * c - u.z[j] * s) * R, x1 = (u.x[k] * c - u.z[k] * s) * R; if ((rx - x0) * (rx - x1) <= 0 && (u.x[j] * s + u.z[j] * c) * R > p.z + .09) return true; } return false; }
/** Holt einen Punkt auf der Oberseite vom Rand weg nach innen */
export function innen(b, i, x, z, k = .88) { const R = etageR(i); for (let n = 0; n < 30 && !drin(b.form, R, x, z, k); n++) { x *= .96; z *= .96; } return [x, z]; }

/** Trifft der Punkt die Torte? Ergebnis mit ungedrehten Koordinaten */
export function treffer(T, x, y, v) {
  for (let i = T.boeden.length - 1; i >= 0; i--) { const b = T.boeden[i], R = etageR(i), c = Math.cos(-v.phi), s = Math.sin(-v.phi), Yo = (i + 1) * H0 + (b.glasur ? DECKZ : 0), rx = (x - v.cx) / v.S, rz = ((y - v.cy) / v.S + Yo * COS) / SIN, lx = rx * c - rz * s, lz = rx * s + rz * c; if (drin(b.form, R, lx, lz)) return { b: i, ort: 'oben', x: lx, zz: lz, tief: Math.hypot(lx, lz) / R };
    let best = null; const u = umriss(b.form), cc = Math.cos(v.phi), ss = Math.sin(v.phi); for (let j = 0; j < N; j++) { const k = (j + 1) % N, x0 = (u.x[j] * cc - u.z[j] * ss) * R, x1 = (u.x[k] * cc - u.z[k] * ss) * R; if ((rx - x0) * (rx - x1) > 0) continue; const nz = u.nx[j] * ss + u.nz[j] * cc; if (nz < 0) continue; const t = Math.abs(x1 - x0) < 1e-6 ? 0 : (rx - x0) / (x1 - x0), z = misch(u.x[j] * ss + u.z[j] * cc, u.x[k] * ss + u.z[k] * cc, t) * R, h = (z * SIN - (y - v.cy) / v.S) / COS - i * H0; if (h > -.03 && h < H0 + .03 && (!best || z > best.z)) best = { z, u: (j + t) / N, y: klemm(h, .03, H0 - .03) }; }
    if (best) return { b: i, ort: 'seite', u: best.u, y: best.y }; }
  return null;
}
/** Nächster Umrisspunkt zu einem Treffer (für den Kranz) */
export function naechstesU(T, t, v) { if (t.ort === 'seite') return t.u; const b = T.boeden[t.b], q = umriss(b.form), R = etageR(t.b); let bi = 0, bd = 9; for (let j = 0; j < N; j++) { const d = Math.hypot(q.x[j] * R - t.x, q.z[j] * R - t.zz); if (d < bd) { bd = d; bi = j; } } void v; return bi / N; }

// ---------- Tortenplatte ----------
export function platte(g, v) {
  const { cx, cy, S } = v, R = 1.24; g.fillStyle = 'rgba(80,40,50,.28)'; ei(g, cx + S * .05, cy + S * .74, S * .82, S * .17); g.fill();
  g.fillStyle = verlauf(g, cx - S * .5, 0, cx + S * .5, 0, '#ffffff', '#e8f3f4', '#a9cbd2', '#d9ecee'); g.beginPath(); g.moveTo(cx - S * .15, cy + S * .1); g.bezierCurveTo(cx - S * .13, cy + S * .46, cx - S * .2, cy + S * .56, cx - S * .58, cy + S * .7); g.quadraticCurveTo(cx, cy + S * .92, cx + S * .58, cy + S * .7); g.bezierCurveTo(cx + S * .2, cy + S * .56, cx + S * .13, cy + S * .46, cx + S * .15, cy + S * .1); g.fill(); g.strokeStyle = '#ffd36b'; g.lineWidth = S * .025; g.beginPath(); g.ellipse(cx, cy + S * .69, S * .57, S * .1, 0, .12, Math.PI - .12); g.stroke(); ei(g, cx, cy + S * .43, S * .15, S * .035); g.stroke();
  // Teller
  const n = 24, p = (r, y) => { g.beginPath(); for (let i = 0; i <= n * 6; i++) { const a = i / (n * 6) * TAU, w = r * (1 + .018 * Math.abs(Math.sin(a * n / 2 + v.phi * n / 2))); g.lineTo(cx + Math.cos(a) * S * w, cy + y * S + Math.sin(a) * S * w * SIN); } g.closePath(); };
  p(R, .1); g.fillStyle = verlauf(g, cx - S * R, 0, cx + S * R, 0, '#cfe6ea', '#a8cdd5', '#7fabb8'); g.fill(); p(R, .035); g.fillStyle = verlauf(g, cx - S * R, cy - S * .4, cx + S * R, cy + S * .6, '#ffffff', '#eef8f8', '#cbe3e8'); g.fill(); g.strokeStyle = '#ffd36b'; g.lineWidth = S * .018; g.stroke();
  g.fillStyle = '#8fd0d6'; for (let i = 0; i < n; i++) { const a = i / n * TAU + v.phi; ei(g, cx + Math.cos(a) * S * 1.15, cy + S * .03 + Math.sin(a) * S * 1.15 * SIN, S * .02, S * .012); g.fill(); }
  // Tortenspitze
  g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); for (let i = 0; i <= 180; i++) { const a = i / 180 * TAU, w = 1.07 + .035 * Math.abs(Math.sin(a * 14 + v.phi * 14)); g.lineTo(cx + Math.cos(a) * S * w, cy + S * .012 + Math.sin(a) * S * w * SIN); } g.fill(); g.strokeStyle = 'rgba(150,180,200,.5)'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = 'rgba(160,195,210,.55)'; for (let i = 0; i < 28; i++) { const a = i / 28 * TAU + v.phi; ei(g, cx + Math.cos(a) * S * 1.045, cy + S * .012 + Math.sin(a) * S * 1.045 * SIN, S * .012, S * .007); g.fill(); }
}

/** Kleines Vorschaubild (für Knöpfe, Wunsch, Fotos) */
export function vorschau(T, w, h, S, o = {}) { const c = leinwand(w, h), g = c.getContext('2d'); const v = { cx: w / 2, cy: o.cy ?? h * .72, S, phi: o.phi ?? 0 }; if (o.platte) platte(g, v); zeichneTorte(g, T, v, { ...o, g, bild: o.bild || (() => null) }); return c; }
