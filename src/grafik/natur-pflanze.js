import { bild, F, rad, pol, glatt, kurve, band, ell, T, blatt, ring, zufall, entlang, halm, gras } from './natur-lib.js';

const sp = (cx, p) => [...p.map(([x, y, e]) => [cx - x, y, e]), ...p.slice().reverse().filter(q => q[0]).map(([x, y, e]) => [cx + x, y, e])];
export const GRUEN = ['#8fd07a', '#3f9a4c'], GRUEN2 = ['#5fb867', '#1f7a5c'];
// Laubblatt mit Adern; (x,y) = Grund, w = Richtung
export function laub(g, x, y, l, b, w, o = {}) {
  const { f = GRUEN, m = .42, n = 5, ader = '#d8f2b8', r = 0, s: S = [4, 5], u = .6 } = o; let a = `M0 0L${l * .93} 0`;
  for (let i = 1; i <= n; i++) { const t = i / (n + 1) * .82, h = b * .43 * Math.sin(Math.min(1, t / .82 + .18) * Math.PI); a += `M${l * t} 0Q${l * (t + .07)} ${-h * .6} ${l * (t + .15)} ${-h}M${l * t} 0Q${l * (t + .07)} ${h * .6} ${l * (t + .15)} ${h}`; }
  return g.form(blatt(x, y, l, b, w, { m, r, u }), f, { s: S, l: [S[0] * .7, S[1] * .7], innen: g.l(T(a, x, y, w), ader, Math.max(1.4, l / 70), 'opacity=".6"') });
}
// Erdschicht mit Steinchen
export function erde(g, x, y, b, h, z, o = {}) {
  const { r = 40, welle = 5, gras: G } = o, p = []; for (let i = 0; i <= 8; i++) p.push(`${x + b * i / 8} ${(y + (i % 2 ? -welle : welle) * .6).toFixed(1)}`);
  const d = `M${x} ${y + 3}C${p.slice(1).map((q, i) => { const [a, c] = q.split(' ').map(Number), [e, f] = p[i].split(' ').map(Number); return `${(e + a) / 2} ${i ? f : y + 3} ${(e + a) / 2} ${c} ${a} ${c}`; }).join('C')}L${x + b} ${y + h - r}C${x + b} ${y + h - r * .4} ${x + b - r * .4} ${y + h} ${x + b - r} ${y + h}L${x + r} ${y + h}C${x + r * .4} ${y + h} ${x} ${y + h - r * .4} ${x} ${y + h - r}Z`;
  let st = '', kr = '', kd = ''; const n = b * h / 2600; for (let i = 0; i < n; i++) st += ell(z(x + 12, x + b - 12), z(y + 26, y + h - 12), z(4, 11), z(3, 7), z(-30, 30)); for (let i = 0; i < n * 3; i++) { const q = ell(z(x + 6, x + b - 6), z(y + 10, y + h - 6), z(1.5, 3.4)); if (i % 2) kr += q; else kd += q; }
  return (G ? g.f(gras(x + 6, x + b - 6, y + 4, G[0], z, G[1]), g.linU(['#a5dc86', '#4aa353'], [0, y - G[0], 0, y + 4])) : '') + g.form(d, g.linU(['#a8714a', '#7c4c30', '#5b3524'], [x, y, x, y + h]), { s: [6, 8], l: [0, 6], lo: .22, so: .14, innen: g.f(kr, '#c99a6e', 'opacity=".55"') + g.f(kd, '#4a2a1c', 'opacity=".45"') + g.f(st, g.lin(['#d9c3a4', '#a3866a']), 'opacity=".6"') });
}
export const wurzeln = (g, x, y, n, L, z, o = {}) => { // Büschelwurzeln
  const { f = '#f1dfbd', r = '#c7a77a', von = 40, bis = 140, b = 4.5, breit = 30 } = o; const D = [];
  for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) : .5, w = bis + (von - bis) * t + z(-5, 5), l = L * z(.7, 1.05), x0 = x + (t - .5) * breit, a = pol(x0, y, l * .35, w + z(-12, 12)), c = pol(x0, y, l * .7, w + z(-10, 10)), e = pol(x0, y, l, w + z(-8, 8)); D.push(band([[x0, y], a, c, e], [b, b * .8, b * .55, .6], 3)); }
  return g.verbund(D, f, r, 1.6);
};

const apfel = bild('apfel', 'Der Apfel im Längsschnitt', [800, 640], {
  'Stiel': [418, 74, 520, 44], 'Schale': [640, 330, 730, 286], 'Fruchtfleisch': [246, 350], 'Kerngehäuse': [424, 426, 548, 492], 'Kern': [364, 366], 'Blütenrest': [400, 568, 262, 604],
}, g => {
  const um = glatt(sp(400, [[0, 172], [44, 124], [116, 104], [196, 140], [246, 236], [240, 366], [190, 488], [112, 562], [52, 572], [0, 552]].reverse()).reverse());
  let s = g.boden(410, 590, 190, 18);
  // Blatt und Stiel
  s += laub(g, 410, 112, 172, 84, -158, { f: ['#8fd07a', '#2f8a4c'], n: 6 });
  s += g.form(band([[404, 260], [402, 180], [408, 120], [424, 58]], [9, 12, 12, 20], 5), ['#a87145', '#6b4027'], { s: [3, 3], l: [2.5, 2.5] });
  // Schale, Fruchtfleisch
  s += g.form(um, g.radU(['#ff8a70', '#f04a44', '#b81f35'], 300, 200, 420), { s: [6, 8], l: [4, 5], lo: .4 });
  const inn = T(um, 400 * .055, 338 * .055, 0, .945);
  s += g.form(inn, g.radU(['#fffdf0', '#fff5d2', '#f8e3a4'], 380, 300, 300), { s: [-4, -5], so: .05, lo: 0, sf: '#a35a00' });
  s += g.l(T(um, 400 * .072, 338 * .072, 0, .928), '#e9efae', 5, 'opacity=".8"');
  // Stielansatz im Fleisch
  s += g.form(band([[404, 280], [402, 200], [406, 150]], [6, 11, 13], 4), ['#a87145', '#7b4c2e'], { s: [2, 2], l: [2, 2] });
  // Leitbündellinie
  const herz = glatt(sp(400, [[0, 246], [60, 240], [108, 286], [112, 356], [80, 432], [30, 486], [0, 498]].reverse()).reverse());
  s += g.f(herz, '#fbe9b2', 'opacity=".75"') + g.l(herz, '#b9c469', 3.5, 'stroke-dasharray="1 9"');
  // Kerngehäuse: zwei Kammern mit Kernen
  const kam = q => glatt([[400 + q * 6, 268], [400 + q * 40, 286], [400 + q * 70, 338], [400 + q * 62, 398], [400 + q * 30, 446], [400 + q * 6, 464]]);
  s += g.l('M400 262L400 548', '#d9c27a', 5, 'opacity=".9"');
  [-1, 1].forEach(q => { s += g.form(kam(q), ['#efd492', '#cfa65c'], { s: [-5, -6], so: .16, l: [-3, -4], lo: .5 }) + g.l(kam(q), '#b98d46', 3);
    s += g.form(T('M0 -48C10 -34 23 -6 21 16C19 34 9 42 0 42C-9 42 -19 34 -21 16C-23 -6 -10 -34 0 -48Z', 400 + q * 36, 366, q * 9), ['#a5602f', '#5a2e17'], { s: [4, 4], l: [3, 3], lo: .3 }) + g.glanz(400 + q * 36 - 7, 366, 4, 13, 8, .5); });
  // Blütenrest
  const br = []; [-58, -34, -8, 16, 40, 62].forEach((w, i) => br.push(halm(400 + (i - 2.5) * 7, 546, 90 - w * .9, 40 - Math.abs(i - 2.5) * 3, 13, (i - 2.5) * 12)));
  s += g.verbund(br, ['#8a6a3b', '#4f3a24'], '#4a3320', 1.5) + g.l('M392 548L386 528M400 548L400 524M408 548L414 528', '#8a6a3b', 2.5);
  return s + g.l('M196 210C206 176 230 152 262 142', '#fff', 9, 'opacity=".55"');
});

const bluete = bild('bluete', 'Die Kirschblüte im Schnitt', [800, 680], {
  'Kronblatt': [220, 236], 'Staubblatt': [519, 254, 706, 176], 'Stempel': [400, 226, 400, 100], 'Fruchtknoten': [420, 450, 576, 500], 'Kelchblatt': [308, 452, 196, 532], 'Blütenstiel': [400, 610],
}, g => {
  const z = zufall(9); let s = '';
  const PF = ['#fff3f7', '#ffdfe9', '#f598b9'];
  const kron = (w, l, b, x = 400, y = 424) => { let a = ''; for (let i = -3; i <= 3; i++) a += `M${l * .12} ${i * 2.5}C${l * .4} ${i * b * .06} ${l * .6} ${i * b * .115} ${l * (.86 - Math.abs(i) * .035)} ${i * b * .125}`; const e = pol(x, y, l, w); return g.form(blatt(x, y, l, b, w, { m: .62, r: 1, u: .22, kerbe: 16 }), g.linU(PF, [e[0], e[1], x, y]), { s: [6, 8], so: .09, sf: '#8c2450', l: [5, 6], lo: .8, innen: g.l(T(a, x, y, w), '#ee8fb1', 2.2, 'opacity=".55"') }) + g.l(blatt(x, y, l, b, w, { m: .62, r: 1, u: .22, kerbe: 16 }), '#ee9dbb', 2, 'opacity=".8"'); };
  // fünf Kronblätter: hinten Mitte, hinten links/rechts, vorn links/rechts
  s += kron(-90, 372, 226) + kron(-134, 350, 214) + kron(-46, 350, 214) + kron(-172, 340, 176) + kron(-8, 340, 176);
  // Kelchblätter (zurückgeschlagen)
  [-1, 1].forEach(q => { s += g.form(T(glatt([[0, -10], [34, -4], [70, 18], [104, 56], [66, 52], [30, 40], [-4, 22]]), 400 + q * 56, 420, 0, q, 1), ['#a9d47a', '#5c9a45'], { s: [4, 5], l: [3, 4], innen: g.l(T(kurve([[0, 6], [40, 20], [96, 52]]), 400 + q * 56, 420, 0, q, 1), '#e3f3b9', 2.5, 'opacity=".7"') }); });
  // Stiel und aufgeschnittener Blütenbecher
  s += g.form(band([[400, 504], [402, 560], [398, 620], [400, 690]], [30, 21, 20, 22], 4), ['#a3d07a', '#4f9447'], { s: [5, 3], l: [4, 2] });
  const be = glatt(sp(400, [[74, 408], [80, 440], [66, 486], [34, 520], [0, 532]]));
  s += g.form(be, ['#a9d47a', '#4f9447'], { s: [6, 7], l: [5, 5] }) + g.form(glatt(sp(400, [[60, 406], [64, 440], [52, 476], [26, 504], [0, 512]])), g.linU(['#f1f7c8', '#d2e69a'], [400, 400, 400, 510]), { s: [-6, -7], so: .1, lo: 0 });
  // hintere Staubblätter
  const staub = (x, y, ex, ey, k, dun) => { const w = Math.atan2(ey - y, ex - x) * 180 / Math.PI; return g.f(band([[x, y], [(x + ex) / 2 + k, (y + ey) / 2], [ex, ey]], [6, 5, 4], 4), dun ? '#f3cfdc' : '#fff7fa', `stroke="#d98aa8" stroke-width="1.2"`) + g.form(T(glatt([[-12, -2], [-8, -11], [0, -7], [8, -11], [12, -2], [10, 10], [2, 13], [-2, 13], [-10, 10]]), ex, ey - 6, w + 90, 1.15), dun ? ['#f7b82c', '#cf7f12'] : ['#ffe066', '#f2a01e'], { s: [2.5, 3], l: [2, 2.5], innen: g.l(T('M0 -10L0 12', ex, ey - 6, w + 90, 1.15), '#b96f12', 2) }); };
  [[-46, -128, 268], [-34, -92, 214], [-22, -52, 184], [-10, -18, 168], [12, 24, 178], [22, 60, 200], [34, 98, 226], [46, 134, 282]].forEach(([a, b, y]) => { s += staub(400 + a, 416, 400 + b, y, b * .12, 1); });
  // Stempel: Fruchtknoten, Griffel, Narbe
  s += g.form(glatt([[388, 214], [394, 208], [408, 208], [413, 215], [408, 300], [410, 400], [430, 440], [434, 474], [420, 500], [400, 507], [380, 500], [366, 474], [370, 440], [391, 400], [394, 300]]), g.linU(['#c9e58a', '#7fbb4d'], [370, 210, 430, 500]), { s: [5, 5], l: [4, 4] });
  s += g.form(ell(400, 208, 19, 10), ['#f2ee9a', '#c3c748'], { s: [2, 3], l: [2, 3] });
  s += g.f(ell(400, 466, 19, 26), '#eaf4c0', 'stroke="#5c9a45" stroke-width="2"') + g.form(ell(400, 468, 10, 15), ['#fffdf0', '#d9cf8a'], { s: [2, 3], l: [2, 2] });
  // vordere Staubblätter
  [[-66, -168, 330], [-60, -122, 340], [-52, -78, 304], [52, 80, 296], [60, 122, 254], [66, 168, 326]].forEach(([a, b, y]) => { s += staub(400 + a, 414, 400 + b, y, b * .16, 0); });
  return s;
});

// Kirschblüte von vorn (für „kirsche“, Hecke …)
export function bluete5(g, x, y, r, w0 = -90, f = ['#ffffff', '#ffd3e1'], o = {}) {
  let s = ''; const { n = 5, kerbe = r * .06, mitte = ['#ffe066', '#f2a01e'], b = .88, rand = '#eea6c0', sm = 11 } = o;
  for (let i = 0; i < n; i++) { const w = w0 + i * 360 / n; s += g.form(blatt(x, y, r, r * b, w, { m: .62, r: 1, u: .3, kerbe }), g.linU([f[1], f[0], f[0]], [x, y, ...pol(x, y, r, w)]), { s: [r * .04, r * .05], l: [r * .035, r * .04], so: .1, sf: '#8c2450', lo: .7, innen: g.l(T(`M${r * .2} 0L${r * .7} 0M${r * .2} ${-r * .05}L${r * .62} ${-r * .2}M${r * .2} ${r * .05}L${r * .62} ${r * .2}`, x, y, w), f[2] || '#f3a0bd', Math.max(1, r * .022), 'opacity=".5"') }) + g.l(blatt(x, y, r, r * b, w, { m: .62, r: 1, u: .3, kerbe }), rand, Math.max(1, r * .02), 'opacity=".75"'); }
  let l = '', a = ''; for (let i = 0; i < sm; i++) { const w = i * 360 / sm + 9, p = pol(x, y, r * (i % 2 ? .42 : .32), w); l += `M${x} ${y}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; a += ell(p[0], p[1], r * .045); }
  return s + g.l(l, '#e58aa9', Math.max(1, r * .018)) + g.f(a, mitte) + g.form(ell(x, y, r * .1), ['#c9e58a', '#7fbb4d'], { s: [1, 1], l: [1, 1] });
}
export function kirsch(g, x, y, r, f = ['#ff6f61', '#d3203f', '#8c1030']) {
  return g.form(glatt([[x, y - r * .84], [x + r * .5, y - r * .98], [x + r * .98, y - r * .3], [x + r * .84, y + r * .56], [x, y + r], [x - r * .84, y + r * .56], [x - r * .98, y - r * .3], [x - r * .5, y - r * .98]]), g.radU(f, x - r * .35, y - r * .4, r * 1.7), { s: [r * .1, r * .13], l: [r * .08, r * .1], lo: .25 }) + g.glanz(x - r * .42, y - r * .36, r * .13, r * .26, 30, .75);
}
const kirsche = bild('kirsche', 'Von der Blüte zur Kirsche', [800, 480], {
  'Knospe': [103, 274, 103, 412], 'Blüte': [300, 306, 300, 412], 'unreife Frucht': [513, 306, 513, 412], 'reife Kirsche': [724, 318, 724, 412],
}, g => {
  let s = '';
  s += g.f('M56 20L744 20C772 20 784 34 784 60L784 420C784 446 772 462 744 462L56 462C28 462 16 446 16 420L16 60C16 34 28 20 56 20Z', g.linU(['#d9f2fb', '#eaf8e4', '#fff3cf'], [0, 0, 800, 0]));
  const holz = ['#a3714c', '#6b4129'];
  // Ast
  s += g.form(band([[8, 112], [150, 96], [320, 104], [500, 88], [660, 96], [800, 74]], [40, 36, 32, 28, 26, 22], 5), holz, { s: [4, 8], l: [3, 6], innen: g.l([60, 170, 260, 380, 470, 590, 700].map((x, i) => `M${x} ${92 + i % 3 * 5}q9 5 20 1`).join(''), '#d9b391', 3.5, 'opacity=".6"') });
  const stiel = (p, f = ['#a3d07a', '#5c9a45'], b = 7) => g.form(band(p, [b * 1.3, b, b, b * 1.4], 4), f, { s: [2, 2], l: [1.5, 1.5] });
  const schup = (x, y, w) => [-26, 0, 26].map(k => g.form(blatt(x, y, 24, 14, w + k, { m: .5, u: 1 }), ['#c98a5a', '#80502f'], { s: [2, 2], l: [1.5, 1.5] })).join('');
  const knos = (x, y, w, k = 1) => g.form(T('M0 0C-22 -4 -27 28 -15 52C-8 64 8 64 15 52C27 28 22 -4 0 0Z', x, y, w, k), ['#fff0f5', '#f08fb0'], { s: [4, 4], l: [3, 4], so: .1, innen: g.l(T('M0 10C10 24 10 44 -2 60M-6 8C-16 26 -14 42 -10 52', x, y, w, k), '#dd6f97', 2.4, 'opacity=".6"') }) + g.form(T('M-9 -10C-22 -2 -24 14 -21 30C-16 24 -13 18 -11 14C-8 24 -4 30 0 36C4 30 8 24 11 14C13 18 16 24 21 30C24 14 22 -2 9 -10Z', x, y, w, k), ['#a9d47a', '#5c9a45'], { s: [3, 3], l: [2, 2] });
  // 1 Knospen
  s += stiel([[96, 118], [82, 150], [70, 180], [64, 210]]) + stiel([[100, 118], [104, 158], [104, 200], [103, 240]]) + stiel([[104, 118], [124, 146], [138, 166], [146, 188]]) + schup(100, 116, 90);
  s += knos(63, 214, 12, .92) + knos(103, 244, 0, 1.05) + knos(147, 192, -14, .8);
  // 2 Blüten
  s += stiel([[288, 116], [270, 150], [258, 180], [252, 200]]) + stiel([[296, 116], [304, 160], [304, 220], [300, 260]]) + stiel([[300, 116], [326, 140], [344, 160], [352, 180]]) + schup(294, 114, 90);
  s += bluete5(g, 354, 200, 52, -70) + bluete5(g, 246, 206, 54, -100) + bluete5(g, 300, 294, 66, -90);
  // 3 grüne Früchte
  s += laub(g, 486, 100, 96, 50, 132, { n: 5 }) + laub(g, 494, 98, 88, 46, 34, { n: 5 });
  const gr = ['#d6ee9a', '#93c94f', '#4f9447'];
  s += stiel([[484, 104], [470, 160], [462, 210], [458, 250]]) + stiel([[490, 104], [500, 160], [510, 220], [512, 276]]) + schup(487, 100, 90);
  s += kirsch(g, 456, 272, 26, gr) + kirsch(g, 513, 300, 29, gr) + g.f(ell(456, 299, 2.6) + ell(514, 330, 2.8), '#6b4129');
  // 4 reife Kirschen
  s += laub(g, 676, 98, 134, 68, 146, { n: 6, f: GRUEN2 }) + laub(g, 684, 96, 118, 62, 30, { n: 6 });
  s += stiel([[674, 100], [660, 150], [650, 200], [646, 238]]) + stiel([[680, 100], [696, 156], [714, 210], [722, 262]]) + schup(677, 98, 90);
  s += kirsch(g, 645, 278, 46) + kirsch(g, 722, 306, 49);
  // Pfeile
  [190, 396, 606].forEach(x => { s += g.pfeil([[x - 8, 384], [x + 12, 384], [x + 32, 384]], '#1b8f9c', 9); });
  return s;
});

export default { apfel, bluete, kirsche };
