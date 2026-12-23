import { bild, F, rad, pol, glatt, kurve, band, ell, T, blatt, ring, wolke, zufall, entlang, halm, gras } from './natur-lib.js';
import { laub, bluete5, GRUEN, GRUEN2 } from './natur-pflanze.js';

// ───────── Frosch, nach rechts sitzend, ca. 210 × 140, Mitte (0,0)
export function froschTier(g, o = {}) {
  const { schwanz = 0, f = ['#a5da5e', '#5aa845', '#2f7a3c'], dun = '#2f7a3c' } = o; let s = '';
  const F1 = g.linU(f, [-60, -70, 60, 70]), hell = '#f4f3c2';
  const fuss = (x, y, w, L, n = 4) => { let d = [], h = []; for (let i = 0; i < n; i++) { const a = w + (i - (n - 1) / 2) * 17, e = pol(x, y, L * (i === 1 || i === 2 ? 1.05 : .84), a); h.push(e); d.push(band([[x, y], [(x + e[0]) / 2, (y + e[1]) / 2 - 1], e], [7, 5, 5], 2), ell(e[0], e[1], 3.6)); } return g.f(`M${x} ${y}` + h.map((e, i) => i ? `Q${(x + e[0] + h[i - 1][0]) / 3} ${(y + e[1] + h[i - 1][1]) / 3} ${e[0]} ${e[1]}` : `L${e[0]} ${e[1]}`).join('') + 'Z', f[1], 'opacity=".75"') + g.verbund(d, F1, dun, 1.6); };
  if (schwanz) s += g.form(glatt([[-60, 14], [-92, 12], [-128, 26], [-152, 46, 1], [-118, 48], [-84, 46], [-56, 40]]), [f[1], f[2]], { s: [3, 4], l: [2, 2] });
  // hinteres Beinpaar (Rückseite)
  s += g.form(band([[66, 14], [78, 36], [74, 58]], [18, 13, 11], 4), [f[1], f[2]], { lo: .15 }) + fuss(74, 58, 12, 24);
  // Rumpf
  const ru = glatt([[-86, 24], [-74, -10], [-40, -40], [2, -58], [34, -66], [66, -62], [94, -44], [104, -26], [96, -10], [76, 4], [66, 30], [40, 48], [-16, 54], [-66, 50]]);
  s += g.form(ru, F1, { s: [6, 8], l: [4, 5], innen: g.f(glatt([[108, -24], [70, -10], [46, 6], [20, 34], [-20, 60], [60, 70], [110, 20]]), hell) + g.f(ell(-44, -8, 13, 9, -24) + ell(-16, -26, 11, 8, -18) + ell(-62, 14, 9, 7) + ell(12, -40, 9, 6) + ell(-20, 4, 8, 6) + ell(14, -14, 7, 5), dun, 'opacity=".55"') + g.l('M-80 14C-50 -22 -4 -44 26 -50', '#d9f08a', 5, 'opacity=".6"') });
  // Hinterbein vorn
  s += fuss(-18, 60, 6, 34, 4) + g.form(band([[-70, 34], [-46, 56], [-14, 60]], [22, 17, 12], 4), F1, { s: [3, 4], l: [2, 3] }) + g.form(glatt([[-88, 40], [-76, 8], [-46, -4], [-14, 6], [-6, 28], [-28, 48], [-66, 58]]), F1, { s: [5, 6], l: [4, 5], innen: g.f(ell(-54, 14, 10, 7, -20) + ell(-32, 26, 8, 6), dun, 'opacity=".5"') });
  // Vorderbein vorn
  s += fuss(46, 62, 16, 26) + g.form(band([[40, 14], [54, 38], [46, 62]], [24, 16, 12], 4), F1, { s: [3, 4], l: [3, 3] });
  // Auge, Trommelfell, Maul
  s += g.l('M102 -26C80 -14 54 -18 38 -30', dun, 3.4) + g.f(ell(92, -38, 2.4, 1.8), dun) + g.f(ell(30, -28, 8.5), '#8a6a3b', 'opacity=".7"') + g.l(ell(30, -28, 8.5), dun, 2);
  s += g.form(ell(54, -62, 18), F1, { s: [3, 4], l: [3, 3] }) + g.f(ell(56, -63, 12.5), g.radU(['#ffe27a', '#e0a020'], 54, -66, 14)) + g.f(ell(56, -63, 8, 5), F.tinte) + g.f(ell(52, -67, 3), '#fff');
  return s;
}
// ───────── Kaulquappe, Kopf nach rechts, ca. 190 lang; hb / vb = Beinlänge 0…1
export function quappe(g, o = {}) {
  const { hb = 0, vb = 0, k = 1 } = o; let s = ''; const f = vb ? ['#93a855', '#5b7a36', '#35542a'] : hb ? ['#7d8450', '#515b34', '#313b25'] : ['#6b6258', '#3f3838', '#231f26'];
  const L = vb ? .86 : 1;
  s += g.form(glatt([[6, -14], [-36 * L, -30], [-84 * L, -26], [-122 * L, 2, 1], [-84 * L, 26], [-36 * L, 26], [6, 14]]), g.linU([f[0] + 'bb', f[1] + '99'], [-100, -30, 0, 30]), { s: [3, 3], so: .08, l: [2, 2], innen: g.l([0, 1, 2, 3, 4, 5].map(i => `M${-22 - i * 15} -4L${-34 - i * 15} -22M${-22 - i * 15} 4L${-34 - i * 15} 20`).join(''), f[2], 1.6, 'opacity=".4"') }) + g.f(band([[14, 0], [-50 * L, 0], [-114 * L, 2]], [26, 13, 1], 4), f[1]);
  const bein = (x, y, q, l, h) => { const p = h ? [[x, y], [x - 16 * l, y + q * 22 * l], [x - 40 * l, y + q * 18 * l], [x - 46 * l, y + q * 38 * l]] : [[x, y], [x + 6 * l, y + q * 20 * l], [x + 20 * l, y + q * 30 * l]], e = p.at(-1); return g.form(band(p, h ? [15 * l, 13 * l, 9 * l, 7 * l] : [11, 9, 7], 4), f, { s: [2, 2], l: [2, 2] }) + g.l([-28, 0, 28].map(a => { const t = pol(e[0], e[1], 13 * l, (h ? q * 120 : q * 60) + a); return `M${e[0]} ${e[1]}L${t[0]} ${t[1]}`; }).join(''), f[1], 4 * Math.max(.8, l)); };
  if (hb) s += bein(-12, 18, 1, hb, 1) + bein(-12, -18, -1, hb, 1); if (vb) s += bein(42, 24, 1, vb, 0) + bein(42, -24, -1, vb, 0);
  s += g.form(vb ? glatt([[-24, 0], [-12, -22], [24, -32], [58, -24], [76, 0], [58, 24], [24, 32], [-12, 22]]) : ell(26, 0, 46, 33), g.radU(f, 12, -12, 72), { s: [5, 6], l: [4, 4], innen: g.f(ell(4, 8, 5) + ell(20, -14, 4) + ell(24, 14, 4) + ell(-4, -8, 4), '#fff', 'opacity=".16"') });
  [-1, 1].forEach(q => { s += g.f(ell(50, q * 17, 8.5), '#f6e7a8') + g.f(ell(51, q * 17, 5.4), F.tinte) + g.f(ell(49, q * 17 - 2.4, 2), '#fff'); });
  return s;
}
const scheibe = (g, x, y, r, f, innen = '') => { const d = ell(x, y, r); return g.f(ell(x + 3, y + 6, r), F.tinte, 'opacity=".1"') + g.f(d, f) + `<g clip-path="${g.clip(d)}">${innen}</g>` + g.l(ell(x, y, r - 3), '#ffffff', 6, 'opacity=".85"'); };
const wellen = (g, x, y, r) => g.l([-.62, -.2, .3, .68].map((v, i) => { const w = Math.sqrt(1 - v * v) * r * .62; return `M${x - w + i * 9} ${y + v * r}q10 -7 20 0t20 0t20 0`; }).join(''), '#ffffff', 3.5, 'opacity=".45"');
const WAS = g => g.lin(['#b9ecf4', '#5fc0d6'], [.2, 0, .8, 1]);
const kreisPfeil = (g, cx, cy, R, a, b, f, w = 13) => { const p = []; for (let i = 0; i <= 5; i++) p.push(pol(cx, cy, R, a + (b - a) * i / 5)); return g.pfeil(p, f, w); };

const frosch = bild('frosch', 'Vom Laich zum Frosch', [800, 800], {
  'Laich': [400, 238], 'Kaulquappe': [540, 321], 'Kaulquappe mit Hinterbeinen': [540, 483], 'Kaulquappe mit Vorderbeinen': [400, 564], 'Jungfrosch': [260, 483], 'Frosch': [260, 321],
}, g => {
  const z = zufall(91), C = [400, 402], R = 280, r = 108; let s = ''; const P = i => pol(C[0], C[1], R, -90 + i * 60).map(Math.round);
  s += g.f(ell(C[0], C[1], 188), g.rad(['#e9f9fb', '#d3f1ee'], .5, .5, .6));
  for (let i = 0; i < 6; i++) s += kreisPfeil(g, C[0], C[1], R, -90 + i * 60 + 25, -90 + i * 60 + 31.5, '#1f7a5c', 11);
  // 1 Laich
  let [x, y] = P(0); { let li = ''; const e = []; for (let i = 0; i < 46; i++) { const a = i * 137.5, q = 8.6 * Math.sqrt(i); e.push([x + q * Math.cos(rad(a)) * 1.28, y - 6 + q * Math.sin(rad(a)) * .98]); } s += scheibe(g, x, y, r, WAS(g), wellen(g, x, y, r) + g.f(glatt([[x - 110, y + 40], [x - 80, y - 10], [x - 96, y - 70]].concat([[x - 120, y - 40]])), '#3f9a4c', 'opacity=".5"') + e.map(([a, b]) => g.f(ell(a, b, 13), g.rad(['#ffffffee', '#e6fafdcc', '#a5dbe6cc'], .35, .3, .75)) + g.l(ell(a, b, 13), '#7fc3d4', 1.4)).join('') + g.f(e.map(([a, b]) => ell(a + z(-1, 1), b + z(-1, 1), 5.4)).join(''), g.lin(['#5b4a55', '#1d1729'])) + g.f(e.map(([a, b]) => ell(a - 5, b - 6, 2.6, 1.8, -30)).join(''), '#fff')); }
  // 2 – 4 Kaulquappen
  const pfl = (x, y, q) => g.f(halm(x + q * 70, y + 104, -90 - q * 6, 120, 12, 24) + halm(x + q * 84, y + 100, -90 + q * 8, 92, 12, -24) + halm(x + q * 56, y + 108, -90, 74, 11, 20), g.lin(GRUEN2), 'opacity=".75"');
  [x, y] = P(1); s += scheibe(g, x, y, r, WAS(g), wellen(g, x, y, r) + pfl(x, y, 1) + g.t(quappe(g), x + 14, y - 22, .9, -16) + g.t(quappe(g), x + 2, y + 52, .44, 160));
  [x, y] = P(2); s += scheibe(g, x, y, r, WAS(g), wellen(g, x, y, r) + pfl(x, y, -1) + g.t(quappe(g, { hb: 1 }), x + 16, y - 6, .92, -14));
  [x, y] = P(3); s += scheibe(g, x, y, r, WAS(g), wellen(g, x, y, r) + pfl(x, y, 1) + g.t(quappe(g, { hb: 1.25, vb: 1 }), x + 6, y - 6, .92, -12));
  // 5 Jungfrosch mit Schwanzrest, am Ufer
  [x, y] = P(4); s += scheibe(g, x, y, r, WAS(g), wellen(g, x, y - 10, r) + g.form(glatt([[x - 60, y + 38], [x + 10, y + 26], [x + 90, y + 34], [x + 130, y + 80], [x, y + 130], [x - 80, y + 90]]), ['#cdb892', '#8f7853'], { s: [5, 6] }) + g.t(froschTier(g, { schwanz: 1, f: ['#a9c45e', '#6d9440', '#456a30'], dun: '#456a30' }), x + 16, y + 2, .66));
  // 6 Frosch auf Seerosenblatt
  [x, y] = P(5); s += scheibe(g, x, y, r, WAS(g), wellen(g, x, y - 20, r) + g.form(ell(x, y + 58, 92, 26), ['#7ac96f', '#2b8450'], { s: [4, 6], innen: g.l([-70, -36, 0, 36, 70].map(k => `M${x} ${y + 56}L${x + k * 1.2} ${y + 58 + (Math.abs(k) > 50 ? 10 : 22)}`).join(''), '#c5eab0', 2, 'opacity=".6"') }) + g.t(froschTier(g), x - 4, y - 4, .92));
  // Mitte: Seerose
  s += g.f(ell(400, 414, 82, 26) , g.lin(GRUEN2)) + g.f('M400 414L470 396L480 412Z', '#d8f3ee') + seerose(g, 400, 402, .92);
  return s;
});
export function seerose(g, x, y, k = 1, f = ['#ffffff', '#ffd9e6', '#f29bbb']) {
  let s = ''; const P = (w, l, b) => g.form(blatt(x, y, l * k, b * k, w, { m: .55, r: .15, u: .6 }), g.linU(f, [...pol(x, y, l * k, w), x, y]), { s: [2 * k, 3 * k], l: [2 * k, 2.5 * k], so: .1, lo: .6 });
  [[-90, 66, 28], [-120, 66, 28], [-60, 66, 28], [-150, 68, 26], [-30, 68, 26]].forEach(a => { s += P(...a); }); [[-172, 64, 24], [-8, 64, 24], [-105, 52, 26], [-75, 52, 26], [-138, 54, 26], [-42, 54, 26]].forEach(a => { s += P(...a); });
  s += g.form(ell(x, y - 14 * k, 17 * k, 11 * k), ['#ffe066', '#f0981c'], { s: [2, 2], l: [2, 2] }); [[-160, 42, 22], [-20, 42, 22], [-90, 30, 26], [-125, 36, 24], [-55, 36, 24]].forEach(([w, l, b]) => { s += P(w, l * .8, b); }); return s;
}

// ───────── Tagpfauenauge von oben, Mitte (0,0), Spannweite ca. 300
export function pfauenauge(g, o = {}) {
  let s = ''; const T2 = (d, q) => T(d, 0, 0, 0, q, 1), ROT = ['#e8663a', '#b8382a', '#7c2224'];
  const vo = 'M6 -26C30 -70 84 -118 134 -122C150 -122 152 -108 142 -96C146 -76 140 -52 128 -34C100 -8 50 4 8 2C4 -8 2 -18 6 -26Z', hi = 'M6 0C44 0 96 -4 118 18C126 32 118 44 114 56C106 80 82 100 58 98C40 92 20 62 6 30C2 18 2 6 6 0Z';
  const auge = (x, y, r, c) => c.map(([k, f, dx = 0]) => g.f(ell(x + dx, y, r * k), f)).join('');
  [-1, 1].forEach(q => {
    s += g.form(T2(hi, q), g.linU(ROT, [0, 0, q * 110, 90]), { s: [3, 4], l: [2.5, 3], innen: g.l(T2('M122 14C130 40 108 84 60 104', q), '#5a3a34', 15, 'opacity=".75"') + g.t(auge(0, 0, 25, [[1, '#e9c08a'], [.84, '#221a2e'], [.6, '#3f7fc4', -q * 1], [.3, '#8fd0f0', -q * 3]]), q * 84, 42) + g.l(T2('M10 8L60 30M10 16L54 66', q), '#7c2224', 2, 'opacity=".5"') });
    s += g.form(T2(vo, q), g.linU(ROT, [0, -20, q * 130, -80]), { s: [3, 4], l: [2.5, 3], innen: g.l(T2('M152 -112C148 -80 138 -40 116 -20', q), '#5a3a34', 13, 'opacity=".8"') + g.f(T2('M40 -78C52 -88 64 -98 76 -104L84 -86C74 -76 62 -70 52 -66Z', q), '#221a2e') + g.f(T2('M76 -104C84 -108 90 -112 96 -114L102 -96C96 -90 90 -88 84 -86Z', q), '#ffd06a') + g.f(ell(q * 116, -92, 22, 19, q * -30), '#ffd06a') + g.f(ell(q * 114, -88, 17, 14, q * -30), '#8c2a2c') + g.f(ell(q * 118, -94, 12, 9, q * -30), '#5a8fd0') + g.f(ell(q * 104, -72, 4) + ell(q * 118, -66, 3.4) + ell(q * 122, -52, 3), '#e6f3ff') + g.l(T2('M10 -16L96 -60M10 -10L106 -34M10 -4L90 -12', q), '#7c2224', 2, 'opacity=".5"') });
  });
  s += g.l('M-3 -40C-10 -62 -22 -80 -34 -90M3 -40C10 -62 22 -80 34 -90', '#3b2622', 3) + g.f(ell(-35, -91, 4.4, 3.6, 40) + ell(35, -91, 4.4, 3.6, -40), '#3b2622');
  return s + g.form(glatt([[0, -48], [8, -40], [8, -26], [11, -10], [8, 10], [7, 40], [0, 62], [-7, 40], [-8, 10], [-11, -10], [-8, -26], [-8, -40]]), ['#7a5140', '#3b2622'], { s: [3, 3], l: [2, 2], innen: g.l('M-9 12L9 12M-9 22L9 22M-8 32L8 32M-8 42L8 42', '#241615', 2, 'opacity=".6"') });
}
const nessel = (g, x, y, l, b, w, f = GRUEN2) => { const n = 11, p = [[0, 0]]; const h = []; for (let i = 0; i <= n; i++) { const t = i / n, W = b / 2 * Math.pow(Math.sin(Math.PI * Math.pow(t, .62)), .9); h.push([l * t, W * .9], [l * (t + .055), W + (i < n ? 4 : 0), 1]); } h.length -= 2; const d = glatt([[0, 2, 1], ...h, [l, 0, 1], ...h.slice().reverse().map(([a, c, e]) => [a, -c, e]), [0, -2, 1]]); let a = `M0 0L${l * .94} 0`; for (let i = 1; i < 7; i++) { const t = i / 8; const W = b * .42 * Math.sin(Math.PI * Math.pow(t + .1, .62)); a += `M${l * t} 0Q${l * (t + .05)} ${-W * .6} ${l * (t + .12)} ${-W}M${l * t} 0Q${l * (t + .05)} ${W * .6} ${l * (t + .12)} ${W}`; } return g.form(T(d, x, y, w), f, { s: [5, 6], l: [4, 4], innen: g.l(T(a, x, y, w), '#cdeeb0', 2.6, 'opacity=".65"') }); };

const schmetterling = bild('schmetterling', 'Vom Ei zum Schmetterling', [800, 800], {
  'Ei': [400, 300], 'Raupe': [500, 400], 'Puppe': [400, 500], 'Schmetterling': [300, 400],
}, g => {
  let s = ''; const C = [400, 400], R = 244, r = 142; const HI = f => g.lin(f, [.2, 0, .8, 1]);
  for (let i = 0; i < 4; i++) s += kreisPfeil(g, 400, 400, R + 12, -90 + i * 90 + 37, -90 + i * 90 + 51, '#c2356e', 15);
  s += g.f(ell(400, 400, 104), '#fff6e6', 'opacity=".9"');
  // Ei: Gelege an der Blattunterseite, dazu ein Ei vergrößert
  let x = 400, y = 156; { const e = []; for (let i = 0; i < 30; i++) { const a = i * 137.5, q = 7.6 * Math.sqrt(i); e.push([x - 34 + q * Math.cos(rad(a)) * 1.1, y + 6 + q * Math.sin(rad(a)) * .9]); }
    const ei = (a, b, k) => g.form(ell(a, b, 7.4 * k, 9 * k), ['#e2f3a0', '#93bf4a'], { s: [k, 1.4 * k], l: [k, k], lo: .6, innen: g.l([-4, 0, 4].map(o => `M${a + o * k} ${b - 9 * k}Q${a + o * 1.5 * k} ${b} ${a + o * k} ${b + 9 * k}`).join(''), '#6f9a35', .9 * k, 'opacity=".6"') });
    s += scheibe(g, x, y, r, HI(['#fff2c9', '#ffdf9a']), nessel(g, x - 150, y + 72, 300, 158, -22, ['#a5d98a', '#5aa864']) + e.sort((a, b) => a[1] - b[1]).map(([a, b]) => ei(a, b, 1)).join('') + g.l(`M${x + 6} ${y}L${x + 46} ${y + 22}M${x - 14} ${y + 34}L${x + 34} ${y + 70}`, F.tinte, 2, 'opacity=".5" stroke-dasharray="1 6"') + g.form(ell(x + 66, y + 44, 43), ['#fffdf4', '#ffeec4'], { s: [3, 4], so: .08 }) + ei(x + 66, y + 44, 3.3) + g.l(ell(x + 66, y + 44, 43), '#c99a6e', 4)); }
  // Raupe: schwarz, weiß gepunktet, mit Dornen
  x = 644; y = 400; { const m = entlang([[x - 100, y + 34], [x - 62, y + 26], [x - 24, y - 14], [x + 18, y - 22], [x + 52, y + 12], [x + 86, y + 8]], 3); let b = '', dorn = '', pu = '', be = ''; const SE = m.slice(1, -1);
    SE.forEach(([a, c, w], i) => { [-1, 1].forEach(q => { const o = pol(a, c, 17, w + q * 72); for (const k of [-16, 0, 16]) dorn += halm(o[0], o[1], w + q * 78 + k, 18, 2.6); }); pu += [-10, -3, 4].map((v, j) => { const o = pol(a, c, v, w + 90), u = pol(o[0], o[1], (j - 1) * 5, w); return ell(u[0], u[1], 1.7); }).join(''); if (i % 2 && i < 11) { const o = pol(a, c, 17, w + 90); be += band([[o[0], o[1] - 4], [o[0], o[1] + 12]], [12, 10], 2); } });
    s += scheibe(g, x, y, r, HI(['#d6f1fb', '#a9dcec']), nessel(g, x - 146, y + 78, 300, 150, -6, ['#7ac96f', '#2b8450']) + g.f(dorn, '#1d1729') + g.f(be, '#b5653a') + SE.map(([a, c, w]) => g.form(ell(a, c, 15.5, 20, w), ['#5a4e6a', '#1a1426'], { s: [2, 4], l: [2, 3], lo: .22 })).join('') + g.f(pu, '#fff') + g.form(ell(x + 98, y + 6, 17, 18), ['#5a4e6a', '#120d1c'], { s: [3, 4], l: [3, 3], lo: .3 }) + g.f(ell(x + 104, y + 1, 3.4) + ell(x + 108, y + 8, 2.4), '#fff')); }
  // Puppe: hängt kopfunter am Zweig
  x = 400; y = 644; s += scheibe(g, x, y, r, HI(['#fde3ea', '#f6bccd']), g.form(band([[x - 150, y - 92], [x - 40, y - 100], [x + 60, y - 92], [x + 150, y - 106]], [17, 15, 14, 12], 5), ['#a3714c', '#5f3a24'], { s: [3, 5], l: [2, 4] }) + nessel(g, x + 62, y - 90, 104, 60, 42) + nessel(g, x - 64, y - 94, 96, 56, 132, GRUEN) + g.f(ell(x, y - 88, 13, 6), '#f3efe4') + g.l(`M${x} ${y - 88}L${x} ${y - 74}`, '#6d7a3a', 7)
    + g.form(glatt([[x, y - 80], [x + 13, y - 68], [x + 25, y - 34], [x + 30, y + 4], [x + 38, y + 24], [x + 32, y + 44], [x + 36, y + 66], [x + 22, y + 84], [x + 18, y + 108, 1], [x + 4, y + 96], [x - 10, y + 98], [x - 22, y + 108, 1], [x - 26, y + 82], [x - 34, y + 60], [x - 34, y + 20], [x - 28, y - 20], [x - 14, y - 64]]), g.linU(['#d9e59a', '#a4b45c', '#6d7a3a'], [x - 30, y - 60, x + 36, y + 90]), { s: [7, 7], l: [5, 5], innen: g.l(`M${x - 34} ${y - 40}Q${x} ${y - 28} ${x + 34} ${y - 42}M${x - 34} ${y - 22}Q${x} ${y - 10} ${x + 34} ${y - 24}M${x - 34} ${y - 4}Q${x} ${y + 8} ${x + 34} ${y - 6}M${x - 24} ${y - 56}Q${x} ${y - 46} ${x + 24} ${y - 58}`, '#5c6830', 2.6, 'opacity=".55"') + g.l(`M${x + 34} ${y + 8}C${x + 10} ${y + 20} ${x - 2} ${y + 60} ${x + 4} ${y + 96}M${x - 34} ${y + 8}C${x - 18} ${y + 24} ${x - 10} ${y + 60} ${x - 4} ${y + 96}`, '#5c6830', 2.6, 'opacity=".5"') }) + g.f([[24, 24], [28, 46], [-26, 40], [22, -30], [24, -12]].map(([a, b]) => ell(x + a, y + b, 3)).join(''), '#fff2b8'));
  // Schmetterling
  x = 156; y = 400; s += scheibe(g, x, y, r, HI(['#e0f5da', '#aadfae']), g.t(pfauenauge(g), x, y + 10, .8));
  s += bluete5(g, 400, 400, 50, -90, ['#efe0ff', '#b48be6', '#8a5cc4'], { rand: '#9a70cf', sm: 9 });
  return s;
});
export default { frosch, schmetterling };
