// Musikinstrumente
import { F, R, bild, pol, kr, el, rr, eck, glatt, kurve, band, stern, linie, reihe, hell, dunkel, mix, rad, P, sektor } from './technik-lib.js';
const SILBER = ['#f8fafd', '#94a2b8'], DUNKEL = ['#5a5468', '#2b2140'], HOLZ = ['#e3b179', '#a86f3f'], MES = '#f0b43e', MESSING = ['#ffe79a', '#cf8f24'];

// ---- Geigenfamilie: Korpuslänge L, Ursprung = Oberkante Korpus Mitte ----
const korpusPfad = (L, bass) => { const q = a => a.map(([x, y]) => [x * L, y * L]), sp = a => a.map(([x, y]) => [-x, y]);
  const re = bass ? [[0, 0], [.05, 0], [.075, .015], [.09, .05], [.13, .12], [.228, .10], [.228, .22], [.228, .275], [.19, .31], [.205, .36], [.150, .41], [.150, .53], [.236, .60], [.228, .65], [.300, .68], [.300, .80], [.300, .94], [.16, 1], [0, 1]]
    : [[0, 0], [.12, -.004], [.2366, .035], [.2366, .165], [.2366, .235], [.176, .270], [.222, .334], [.221, .341], [.219, .347], [.216, .353], [.168, .352], [.153, .400], [.153, .465], [.153, .535], [.170, .592], [.240, .600], [.243, .607], [.244, .612], [.244, .618], [.206, .668], [.293, .690], [.293, .800], [.293, .935], [.15, 1.004], [0, 1]];
  // Kurvenstücke zu je drei Punkten
  const li = sp(re).reverse(), zug = r => { let d = ''; for (let i = 1; i < r.length; i += 3) d += 'C' + P(q(r.slice(i, i + 3))); return d; };
  return `M${P(q([re[0]]))}${zug(re)}${zug(li)}Z`; };
function streicher(g, L, { bass = false, cello = false, farbe = ['#e08a3c', '#a04a1c'], fein = 1 } = {}) {
  const u = L / 100, X = (x, y) => `${R(x * u)} ${R(y * u)}`, d = korpusPfad(L, bass), hals = bass ? -40 : -37, kopf = hals - (bass ? 17 : 19); let s = '';
  if (bass || cello) s += g.k(rr(-1.3 * u, 98 * u, 2.6 * u, (bass ? 9 : 14) * u, 1.2 * u), SILBER, { s: [1, 0], l: [1, 0] }) + g.k(eck([[-4 * u, 98 * u], [4 * u, 98 * u], [2.4 * u, 102.5 * u], [-2.4 * u, 102.5 * u]], 1), DUNKEL, { lo: .2 });
  // Hals, Wirbelkasten, Wirbel, Schnecke
  const wb = bass ? 9.5 : 10.5; const w = [[-1, .24], [1, .42], [-1, .6], [1, .78]].map(([r, t]) => { const y = (hals + (kopf - hals) * t) * u; return bass || 0 ? g.k(rr(r > 0 ? 2 * u : -wb * u, y - 1 * u, (wb - 2) * u, 2 * u, .8 * u), SILBER, { s: [1, 1], l: [.5, .5] }) + g.k(el(r * wb * u, y, 1.6 * u, 2.7 * u), SILBER, { s: [1, 1], l: [.5, .5] }) : g.k(rr(r > 0 ? 1.5 * u : -wb * u, y - .9 * u, (wb - 1.5) * u, 1.8 * u, .8 * u), DUNKEL, { s: [.5, .5], l: [.5, .5], lo: .3 }) + g.k(el(r * (wb + .6) * u, y, 1.7 * u, 2.9 * u), DUNKEL, { s: [1, 1], l: [.7, .7], lo: .35 }); }).join('');
  s += w + g.k(eck([[-3.4 * u, 3 * u], [-2.5 * u, hals * u], [-3.2 * u, (hals - 1) * u], [-2.2 * u, kopf * u], [2.2 * u, kopf * u], [3.2 * u, (hals - 1) * u], [2.5 * u, hals * u], [3.4 * u, 3 * u]], .8 * u), farbe, { s: [1.2 * u, 0], l: [.6 * u, 0] });
  s += g.f(eck([[-1.3 * u, (hals - 2) * u], [1.3 * u, (hals - 2) * u], [1 * u, (kopf + 3) * u], [-1 * u, (kopf + 3) * u]], .6 * u), '=#4d2412');
  s += g.k(kr(0, (kopf - 2.6) * u, 5.2 * u), farbe, { s: [.9 * u, 1.1 * u], l: [.6 * u, .7 * u] }) + g.l(`M${X(1.9, kopf + 1.6)}C${X(5.2, kopf - 1)} ${X(3.4, kopf - 6.6)} ${X(-.4, kopf - 6)}C${X(-4, kopf - 5.4)} ${X(-3.8, kopf - .4)} ${X(-.4, kopf - .4)}C${X(2, kopf - .5)} ${X(1.8, kopf - 3.8)} ${X(-.2, kopf - 3.6)}`, '#6b2c10', Math.max(.8, .8 * u));
  // Korpus mit Randeinlage
  s += g.k(d, farbe, { s: [2.4 * u, 2.6 * u], so: .22, l: [1.1 * u, 1.3 * u], lo: .26, innen: g.f(el(-8 * u, 26 * u, 9 * u, 20 * u, 8), g.rad([['#ffd9a0', .7], ['#ffd9a0', 0]], .5, .5, .5)) + g.f(el(-9 * u, 78 * u, 14 * u, 17 * u, 12), g.rad([['#ffd9a0', .65], ['#ffd9a0', 0]], .5, .5, .5)) });
  s += `<path d="${d}" fill="none" stroke="#6b2c10" stroke-width="${R(Math.max(.7, .55 * u))}" opacity=".55" transform="translate(0 ${R(1.9 * u)}) scale(.944 .962)"/>`;
  // F-Löcher
  const f = r => g.l(`M${X(r * 6, 47.5)}C${X(r * 5, 51.5)} ${X(r * 9.6, 53)} ${X(r * 11, 57)}C${X(r * 12.2, 60.5)} ${X(r * 16, 62)} ${X(r * 14, 66)}`, '#2b1410', Math.max(1.4, 1.5 * u)) + `<circle cx="${R(r * 6.9 * u)}" cy="${R(48 * u)}" r="${R(1.35 * u)}" fill="#2b1410"/><circle cx="${R(r * 13 * u)}" cy="${R(65.8 * u)}" r="${R(1.7 * u)}" fill="#2b1410"/>` + g.l(`M${X(r * 8.6, 57.6)}L${X(r * 12.8, 56)}`, '#2b1410', Math.max(.8, .6 * u));
  s += f(1) + f(-1);
  // Kinnhalter (nur Geige und Bratsche)
  if (!bass && !cello) s += g.k(`M${X(-2.5, 98)}C${X(-7, 101)} ${X(-22, 98)} ${X(-24, 88)}C${X(-25, 82)} ${X(-17, 79)} ${X(-12, 82)}C${X(-6, 85)} ${X(-6, 92)} ${X(-2.5, 94)}Z`, DUNKEL, { s: [.8 * u, u], l: [.6 * u, .7 * u], lo: .3 });
  // Saitenhalter, Griffbrett, Steg, Saiten
  s += g.k(eck([[-4.6 * u, 68 * u], [4.6 * u, 68 * u], [2.2 * u, 93 * u], [-2.2 * u, 93 * u]], 1.2 * u), DUNKEL, { s: [.8 * u, .8 * u], l: [.5 * u, .6 * u], lo: .3 }) + g.l(`M${X(-1.2, 93)}L${X(0, 99)}L${X(1.2, 93)}`, '#2b2140', Math.max(.8, .6 * u));
  s += g.k(eck([[-2.3 * u, hals * u], [2.3 * u, hals * u], [4.2 * u, 41 * u], [-4.2 * u, 41 * u]], .8 * u), DUNKEL, { s: [.9 * u, .5 * u], l: [.6 * u, .4 * u], lo: .3 }) + g.k(rr(-2.5 * u, (hals - 1) * u, 5 * u, 1.3 * u, .3 * u), '#fff6e6', { so: 0, lo: 0 });
  s += g.k(`M${X(-6, 57)}L${X(-5.2, 54.6)}Q${X(0, 52.6)} ${X(5.2, 54.6)}L${X(6, 57)}H${R(3.6 * u)}Q${X(3, 55.8)} ${X(1.8, 56)}H${R(-1.8 * u)}Q${X(-3, 55.8)} ${X(-3.6, 57)}Z`, ['#ffe9bf', '#d9a765'], { s: [.5 * u, .5 * u], l: [.4 * u, .4 * u] });
  s += g.l([-1.5, -.5, .5, 1.5].map(i => `M${X(i * 1.05, hals)}L${X(i * 2.7, 54.2)}L${X(i * 1.9, 69.5)}`).join(''), '#f4f6fa', Math.max(.8, .42 * u * fein));
  return s;
}
const bogen = (g, l) => g.k(rr(-3, 0, 6, l, 3), ['#b8643a', '#6e3216'], { s: [2, 0], l: [1.5, 0] }) + g.k(eck([[-3, 0], [-1, -14], [16, -4], [13, 8], [3, 14]], 3), ['#b8643a', '#6e3216'], { s: [2, 2] }) + g.k(eck([[2, l - 66], [16, l - 62], [16, l - 26], [2, l - 22]], 4), DUNKEL, { s: [2, 2], lo: .3 }) + g.k(kr(9, l - 44, 4.5), ['#fff', '#cfd8e6'], { s: [1, 1], l: [1, 1] }) + g.k(rr(-3.5, l - 4, 7, 14, 3), SILBER, { s: [1, 1], l: [1, 1] }) + g.k(rr(-4, l - 104, 8, 34, 3), SILBER, { s: [2, 0], l: [1, 0], innen: g.l(reihe(9, i => `M-5 ${l - 102 + i * 4}H5`), '#7d8ba3', 1) }) + g.f(`M11 4H15V${l - 62}H8.500Z`, ['#fffdf5', '#e6dcc6']) + g.l(`M12 6L10.500 ${l - 62}`, '#cbbfa4', .8);

const geige = bild('geige', 'Die Geige', [800, 640], g => {
  let s = g.karte(['#fdf0e2', '#f6d2b8']) + `<g transform="translate(332 244) rotate(-3) translate(10 14)" opacity=".18"><path d="${korpusPfad(350)}" fill="${F.tinte}"/><path d="${rr(-12, -190, 24, 200, 8)}" fill="${F.tinte}"/></g>`;
  s += g.t(streicher(g, 350), 332, 244, 1, -3) + `<g transform="translate(610 46) rotate(8) translate(8 10)" opacity=".16"><path d="${rr(-3, 0, 18, 530, 5)}" fill="${F.tinte}"/></g>` + g.t(bogen(g, 530), 610, 46, 1, 8);
  return { svg: s, teile: { 'Schnecke': [322, 40, 430, 50], 'Wirbel': [282, 82, 176, 62], 'Griffbrett': [335, 280, 470, 240], 'Saite': [341, 412, 480, 330], 'Steg': [356, 436, 492, 420], 'F-Loch': [302, 440, 156, 400], 'Bogen': [592, 240, 700, 220] } };
});

function gitarre(g, L) { // Gesamtlänge L, Ursprung oben Mitte
  const u = L / 100, X = (x, y) => `${R(x * u)} ${R(y * u)}`; let s = '';
  s += [0, 1, 2].map(i => [-1, 1].map(r => g.k(rr(r > 0 ? 3 * u : -6 * u, (2.6 + i * 3.600) * u, 3 * u, 1.2 * u, .5 * u), SILBER, { so: 0 }) + g.k(el(r * 6.3 * u, (3.2 + i * 3.600) * u, 1.2 * u, 1.5 * u), '#fff6e6', { s: [.5, 1], l: [.5, .5] })).join('')).join('');
  s += g.k(eck([[-3.9 * u, 1 * u], [0, 0], [3.9 * u, 1 * u], [3.3 * u, 14.5 * u], [-3.3 * u, 14.5 * u]], u), ['#a8683a', '#6b3a1c'], { s: [u, u], l: [.7 * u, .7 * u] }) + g.f(rr(-2.3 * u, 2.5 * u, 1.3 * u, 9.500 * u, .6 * u) + rr(1 * u, 2.5 * u, 1.3 * u, 9.5 * u, .6 * u), '=#3a1c10');
  const d = `M${X(0, 48)}C${X(9, 47)} ${X(14.300, 51)} ${X(14.300, 58)}C${X(14.300, 65)} ${X(11.900, 66)} ${X(12, 71)}C${X(12, 76)} ${X(18.500, 77)} ${X(18.500, 86)}C${X(18.500, 96)} ${X(9, 99)} ${X(0, 99)}C${X(-9, 99)} ${X(-18.500, 96)} ${X(-18.500, 86)}C${X(-18.500, 77)} ${X(-12, 76)} ${X(-12, 71)}C${X(-11.900, 66)} ${X(-14.300, 65)} ${X(-14.300, 58)}C${X(-14.300, 51)} ${X(-9, 47)} ${X(0, 48)}Z`;
  s += g.k(d, ['#ffd694', '#e09a4a'], { s: [1.500 * u, 1.700 * u], l: [u, 1.200 * u], innen: `<path d="${d}" fill="none" stroke="#8a4a22" stroke-width="${R(1.800 * u)}"/>` });
  s += `<circle cx="0" cy="${R(66 * u)}" r="${R(5.800 * u)}" fill="none" stroke="#b5562a" stroke-width="${R(1.500 * u)}"/><circle cx="0" cy="${R(66 * u)}" r="${R(5.800 * u)}" fill="none" stroke="#ffe9bf" stroke-width="${R(.5 * u)}" stroke-dasharray="${R(.8 * u)} ${R(.7 * u)}"/><circle cx="0" cy="${R(66 * u)}" r="${R(4.700 * u)}" fill="#3a1c10"/>`;
  s += g.k(eck([[-2.600 * u, 14.500 * u], [2.600 * u, 14.500 * u], [3.100 * u, 61.500 * u], [-3.100 * u, 61.500 * u]], .3 * u), ['#6b4030', '#3f2118'], { s: [.6 * u, 0], l: [.4 * u, 0], lo: .3 });
  let b = '', y = 14.5; for (let i = 1; i <= 17; i++) { y = 14.5 + 65 * (1 - 2 ** (-i / 12)); const h = 2.6 + .5 * (y - 14.5) / 47; b += `M${X(-h, y)}H${R(h * u)}`; } s += g.l(b, '#d9dfe9', Math.max(.8, .35 * u)) + g.k(rr(-2.700 * u, 14 * u, 5.400 * u, 1 * u, .3), '#fff6e6', { so: 0, lo: 0 });
  s += g.k(rr(-6.800 * u, 79 * u, 13.600 * u, 2.600 * u, .8 * u), ['#8a4a22', '#5a2c14'], { s: [.5 * u, .7 * u], l: [.4 * u, .4 * u] }) + g.k(rr(-3.800 * u, 79.300 * u, 7.600 * u, .8 * u, .3), '#fff6e6', { so: 0, lo: 0 });
  s += g.l([-2.5, -1.5, -.5, .5, 1.5, 2.5].map((i, k) => `M${X(i * .8, 14.5)}L${X(i * 1.300, 80)}`).join(''), '#fffdf5', Math.max(.8, .32 * u)); return s;
}
function harfe(g) { // 230 breit, 480 hoch; Säule links
  const G = ['#ffe28a', '#cf8f24'], hals = [[16, 26], [44, 6], [78, 22], [112, 74], [150, 104], [196, 92]], decke = t => [26 + 178 * t, 440 - 318 * t]; let s = '';
  s += g.k(eck([[-14, 446], [70, 446], [84, 470], [84, 480], [-22, 480], [-22, 468]], 6), G, { s: [4, 5] }) + [6, 26, 46, 62].map(x => g.k(rr(x, 470, 9, 7, 3), DUNKEL, { s: [1, 1], lo: .3 })).join('');
  // Resonanzkörper, unten breit
  s += g.k(glatt([[10, 452, 1], [30, 420], [116, 266], [196, 104, 1], [214, 96], [224, 112, 1], [170, 262], [96, 420], [66, 456, 1]]), ['#d98a45', '#8f4a1e'], { s: [6, 6], innen: g.l('M44 448L212 116', '#7a3c16', 2, 'opacity=".5"') + g.l('M62 450L220 116', '#ffcf94', 2, 'opacity=".5"') });
  // Saiten
  const hy = x => { for (let i = 0; i < hals.length - 1; i++) { const [a, b] = [hals[i], hals[i + 1]]; if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 95; };
  let w = '', r = '', b = ''; const N = 30; for (let i = 0; i < N; i++) { const t = .06 + .86 * i / (N - 1), [x, y] = decke(t), z = `M${R(x)} ${R(y)}L${R(x - 6 + 4 * t)} ${R(hy(x - 6) + 6)}`; if (i % 7 === 2) r += z; else if (i % 7 === 5) b += z; else w += z; }
  s += g.l(w, '#8f97a8', 1.100) + g.l(r, '#e0342f', 1.500) + g.l(b, '#2f5fb0', 1.500);
  // Säule
  s += g.k(rr(-6, 40, 22, 410, 5), G, { s: [7, 0], l: [4, 0], innen: g.l('M1 60V440M6 60V440', '#a8691a', 1.400, 'opacity=".5"') }) + g.k(rr(-11, 430, 32, 20, 5), G, { s: [4, 4] }) + g.k(rr(-10, 56, 30, 12, 4), G, { s: [3, 3], l: [2, 2] });
  // Hals (Kopfbogen) mit Stimmwirbeln
  s += g.k(band([[2, 34], [18, 22], [44, 10], [78, 24], [112, 72], [152, 100], [208, 92]], [30, 30, 26, 24, 24, 24, 26]), G, { s: [4, 6], l: [3, 4] }) + g.k(kr(4, 28, 21), G, { s: [4, 5] }) + g.l('M4 28m-9 0a9 9 0 1 1 9 9a5 5 0 1 1 0 -9', '#a8691a', 3) + Array.from({ length: 17 }, (_, i) => { const x = 40 + i * 9.600; return `<circle cx="${R(x)}" cy="${R(hy(x) + 1)}" r="2.200" fill="#fff"/>`; }).join(''); return s;
}
const streich = bild('instrumente-streich', 'Streich- und Zupfinstrumente', [800, 640], g => {
  let s = g.karte(['#fff4e0', '#f9d3ae'], g.f('M0 548H800V640H0Z', ['#d9a469', '#b17a45']) + g.l('M0 550H800', '#f3cf9d', 4) + g.l('M60 578H260M330 604H560M620 578H770M20 616H200', '#9a6638', 2, 'opacity=".4"') + g.k(rr(22, 296, 108, 12, 4), HOLZ, { s: [2, 4] }) + g.k(rr(22, 540, 108, 12, 4), HOLZ, { s: [2, 4] }));
  const sch = (x, y, L, b) => `<g transform="translate(${x + 7} ${y + 8})" opacity=".15"><path d="${korpusPfad(L, b)}" fill="${F.tinte}"/><path d="${rr(-.035 * L, -.56 * L, .07 * L, .6 * L, 4)}" fill="${F.tinte}"/></g>`;
  // Maßstab: 2,75 Einheiten = 1 cm (Geige 60 cm, Bratsche 69 cm, Cello 124 cm, Bass 182 cm, Gitarre 100 cm, Harfe 178 cm)
  s += sch(76, 196, 100) + g.t(streicher(g, 100, { fein: 1.3 }), 76, 194);
  s += sch(76, 422, 117) + g.t(streicher(g, 117, { fein: 1.3, farbe: ['#c9702f', '#83381a'] }), 76, 420);
  s += g.boden(210, 588, 50, 8, .3) + sch(208, 348, 208) + g.t(streicher(g, 208, { cello: true, fein: 1.1, farbe: ['#d9803a', '#93431c'] }), 208, 346);
  s += g.boden(372, 604, 74, 10, .3) + sch(368, 262, 308, true) + g.t(streicher(g, 308, { bass: true, farbe: ['#c06a30', '#73301a'] }), 368, 260);
  s += g.boden(536, 600, 76, 10, .3) + g.t(harfe(g), 484, 112, 1.01);
  s += g.boden(738, 606, 48, 8, .3) + g.t(gitarre(g, 275), 738, 330);
  return { svg: s, teile: { 'Geige': [76, 280, 134, 200], 'Bratsche': [76, 520, 134, 440], 'Cello': [208, 530], 'Kontrabass': [368, 540], 'Harfe': [568, 420], 'Gitarre': [738, 576] } };
});

// ---- Blasinstrumente ----
const glocke = (g, p, w, f = MESSING) => g.k(band(p, w), f, { s: [3, 4], l: [2.5, 3] });
const mundst = (x, y, w = 0, s = 1) => g => g.t(g.k(eck([[-14, -7], [-9, -7], [2, -3], [14, -2.500], [14, 2.500], [2, 3], [-9, 7], [-14, 7]], 1.500), SILBER, { s: [1, 1.500], l: [1, 1] }), x, y, s, w);
const trompete = g => { let s = mundst(-160, -24)(g) + g.rohr('M-146 -24H60', MES, 9) + g.rohr(rrOffen(-104, -24, 176, 48, 23), MES, 10);
  s += glocke(g, [[-60, -24], [30, -24], [76, -24], [104, -24], [126, -24], [140, -24], [147, -24], [150, -24]], [10, 11, 14, 21, 34, 52, 70, 83]) + g.k(el(150, -24, 8, 42), ['#fff0b0', '#b87a1c'], { s: [2, 3] }) + g.f(el(151, -24, 4.500, 35), ['#a8691a', '#6b3d0c']);
  s += g.rohr('M34 -4H52a10 10 0 0 1 0 20H34', MES, 7) + g.rohr('M-52 0H-74a8 8 0 0 0 0 16H-52', MES, 7);
  [-40, -14, 12].forEach(x => { s += g.k(rr(x - 3, -62, 6, 22, 2), SILBER, { s: [1, 0], l: [1, 0] }) + g.k(rr(x - 9, -68, 18, 8, 4), ['#fff', '#cfe0ec'], { s: [1, 2], l: [1, 1] }) + g.k(rr(x - 11, -44, 22, 88, 5), MESSING, { s: [5, 2], l: [3, 2] }) + g.k(rr(x - 12, -46, 24, 10, 3), SILBER, { s: [3, 1], l: [2, 1] }) + g.k(rr(x - 12, 36, 24, 10, 3), SILBER, { s: [3, 1], l: [2, 1] }); });
  return s + g.l('M38 -33q14 -14 24 0', '#cf8f24', 4); };
const rrOffen = (x, y, b, h, r) => rr(x, y, b, h, r);
const posaune = g => { let s = '';
  // Zug: zwei parallele Rohre, vorne U-Bogen
  s += g.rohr('M-52 60H226a16 16 0 0 0 0 -32H-60', ['#e9c15a'][0], 9) + g.rohr('M-20 60H214M-20 28H214', '#f7d98a', 11);
  s += g.rohr('M-190 28H-40', MES, 10) + g.rohr('M-186 -40A34 34 0 0 0 -186 28', MES, 11);
  s += glocke(g, [[-190, -40], [-60, -40], [0, -40], [40, -40], [68, -40], [88, -40], [100, -40], [106, -40]], [11, 13, 17, 25, 38, 58, 84, 113]) + g.k(el(106, -40, 10, 57), ['#fff0b0', '#b87a1c'], { s: [2, 3] }) + g.f(el(107.500, -40, 5.500, 49), ['#a8691a', '#6b3d0c']);
  s += mundst(-66, 60)(g) + [[-30, 1], [34, 1]].map(([x]) => g.k(rr(x - 3, 28, 6, 32, 2), SILBER, { s: [2, 0], l: [1, 0] })).join('') + g.k(rr(-126, -40, 6, 68, 2), SILBER, { s: [2, 0], l: [1, 0] }) + g.k(rr(-46, 21, 12, 15, 3), SILBER, { s: [2, 2], l: [1, 1] }) + g.k(rr(-26, 53, 10, 14, 3), SILBER, { s: [2, 2], l: [1, 1] }) + g.k(rr(-26, 21, 10, 14, 3), SILBER, { s: [2, 2], l: [1, 1] }) + g.k(el(238, 58, 4, 6), SILBER, { s: [1, 1], l: [1, 1] });
  return s; };
const horn = g => { let s = g.rohr(kurve([[-104, -78], [-70, -84], [-30, -80], [10, -66]]), MES, 7) + mundst(-114, -76, -6, .9)(g);
  s += `<circle cx="0" cy="0" r="66" fill="none"/>` + g.rohr(kr(0, 0, 68), MES, 11) + g.rohr(kr(0, 0, 54), MES, 9) + g.rohr('M-44 -8C-20 -30 14 -30 30 -10M-46 8C-20 26 10 30 34 14M-20 -48V44', MES, 7);
  [-26, 0, 26].forEach((y, i) => { s += g.k(kr(-12 + Math.abs(i - 1) * 3, y, 13), SILBER, { s: [2, 3], l: [2, 2] }) + g.k(kr(-12 + Math.abs(i - 1) * 3, y, 6), MESSING, { s: [1, 1], l: [1, 1] }); });
  s += [-22, 0, 22].map(y => g.l(`M-24 ${y}C-46 ${y - 6} -66 ${y - 2} -88 ${y - 8}`, '#cfd8e6', 5)).join('');
  // Schalltrichter
  s += glocke(g, [[10, -68], [44, -52], [64, -22], [68, 10], [62, 42], [52, 66], [43, 83], [37, 93]], [11, 12, 14, 19, 29, 47, 80, 124]) + g.k(el(34, 95, 64, 21, 22), ['#fff0b0', '#c08020'], { s: [3, 4] }) + g.f(el(35, 97, 55, 15, 22), ['#a8691a', '#5f3508']); return s; };
const tuba = g => { let s = '';
  s += g.rohr('M-22 -60C-22 -96 -60 -96 -60 -60V56C-60 92 -14 92 -14 60V-40', MES, 14) + g.rohr('M-40 -40V46C-40 66 -2 66 -2 46V-20', MES, 10);
  s += glocke(g, [[-78, -20], [-78, 50], [-60, 104], [-10, 126], [34, 104], [44, 50], [40, -40], [34, -96], [30, -130], [28, -150]], [22, 25, 30, 36, 40, 42, 44, 56, 96, 150]);
  s += g.rohr('M-78 -20C-78 -58 -50 -60 -50 -36V30', MES, 15) + g.k(el(28, -150, 76, 17), ['#fff0b0', '#c08020'], { s: [3, 4] }) + g.f(el(28, -148, 66, 12), ['#a8691a', '#5f3508']);
  [-34, -12, 10].forEach(x => { s += g.k(rr(x - 2.500, -34, 5, 18, 2), SILBER, { s: [1, 0], l: [1, 0] }) + g.k(rr(x - 8, -40, 16, 7, 3), ['#fff', '#cfe0ec'], { s: [1, 1], l: [1, 1] }) + g.k(rr(x - 10, -18, 20, 76, 4), MESSING, { s: [5, 2], l: [3, 2] }) + g.k(rr(x - 11, -20, 22, 9, 3), SILBER, { s: [3, 1], l: [2, 1] }) + g.k(rr(x - 11, 52, 22, 9, 3), SILBER, { s: [3, 1], l: [2, 1] }); });
  s += g.rohr(kurve([[-104, -70], [-84, -78], [-58, -74], [-42, -52], [-40, -30]]), MES, 9) + mundst(-114, -66, -16, 1.150)(g); return s; };
const klarinette = g => { const S = ['#5d5870', '#1f1930'], o = { s: [6, 0], so: .35, l: [3, 0], lo: .3 }; let s = '';
  s += g.k(eck([[-4, 0], [3, 0], [9, 40], [9, 58], [-9, 58], [-9, 40]], 2), S, o) + g.f('M4 2L9 40V52H3Z', '=#e9c98a') + g.k(rr(-11, 36, 22, 14, 3), SILBER, { s: [3, 1], l: [2, 1] });
  s += g.k(eck([[-10, 60], [-12, 74], [-10, 96], [10, 96], [12, 74], [10, 60]], 3), S, o) + g.k(rr(-10, 98, 20, 126, 2), S, o) + g.k(rr(-10.500, 226, 21, 118, 2), S, o) + g.k('M-11 346H11C12 372 20 392 28 404Q28 410 0 410T-28 404C-20 392 -12 372 -11 346Z', S, { ...o, s: [8, 2] });
  s += [58, 95, 222, 342].map(y => g.k(rr(-12.500, y, 25, 6, 2), SILBER, { s: [3, 1], l: [2, 1] })).join('') + g.k('M-28 401Q0 411 28 401V406Q0 416 -28 406Z', SILBER, { s: [3, 1], l: [2, 1] });
  s += g.l('M10 108V214M-10 232V330', '#cfd8e6', 3.500) + [124, 150, 176, 246, 270, 294].map(y => g.k(kr(0, y, 7.500), SILBER, { s: [1, 2], l: [1, 1.500] }) + `<circle cx="0" cy="${y}" r="3.600" fill="#1f1930"/>`).join('') + [[14, 112, -30], [14, 136, -30], [15, 198, 20], [-15, 206, 20], [-15, 318, -14], [15, 318, 14], [-15, 254, -20]].map(([x, y, w]) => g.t(g.k(rr(-4, -10, 8, 20, 4), SILBER, { s: [1, 2], l: [1, 1] }), x, y, 1, w)).join(''); return s; };
const blockfloete = g => { const H = ['#f0c48c', '#b5763c'], W = '#fff6e6', o = { s: [7, 0], so: .2, l: [4, 0] }; let s = '';
  s += g.k('M-9 14C-9 4 -4 0 2 0H8C13 4 14 14 14 30V84H-14V30C-14 22 -9 22 -9 14Z', H, o) + g.f('M-7 44H7V54H-7Z', '=#4d2412') + g.f('M-7 54H7L9 74H-9Z', ['#ffe0b0', '#d9a062']);
  s += g.k(rr(-17, 78, 34, 22, 6), W, { ...o, s: [7, 2] }) + g.k(eck([[-13, 100], [13, 100], [11, 220], [-11, 220]], 2), H, o) + g.k(rr(-15, 216, 30, 14, 5), W, { ...o, s: [7, 2] }) + g.k('M-12 230H12C12 240 17 244 17 254C17 266 11 268 11 280H-11C-11 268 -17 266 -17 254C-17 244 -12 240 -12 230Z', H, o);
  s += [114, 130, 146, 166, 183, 200].map((y, i) => `<circle cx="0" cy="${y}" r="4.200" fill="#4d2412"/><path d="M-3 ${y + 3.400}a4.500 4.500 0 0 0 6 0" fill="none" stroke="#ffe9c9" stroke-width="1.200"/>` + (i > 3 ? `<circle cx="7.500" cy="${y + 1}" r="2.200" fill="#4d2412"/>` : '')).join('') + `<circle cx="3" cy="248" r="3.800" fill="#4d2412"/>`; return s; };
const querfloete = g => { const o = { s: [0, 5], so: .24, l: [0, 3.500], lo: .7 }; let s = '';
  s += g.k(rr(-224, -7.500, 120, 15, 5), SILBER, o) + g.k(rr(-232, -7, 12, 14, 3), SILBER, o) + g.k(el(-166, -3, 21, 10), SILBER, { s: [1, 3], l: [1, 2] }) + g.f(el(-166, -5, 6.500, 4), '=#2b2140');
  s += g.k(rr(-106, -8.500, 260, 17, 4), SILBER, o) + g.k(rr(150, -8, 74, 16, 4), SILBER, o) + [-110, 144].map(x => g.k(rr(x, -10, 12, 20, 3), SILBER, o)).join('') + g.l('M-80 -10H134M154 -10H206', '#7d8ba3', 3.500);
  s += [-76, -56, -38, -20, -2, 20, 40, 60, 80, 102, 122].map((x, i) => g.k(kr(x, -1, i === 0 ? 6 : 8.500), SILBER, { s: [1.500, 2], l: [1, 1.500] }) + `<circle cx="${x}" cy="-1" r="${i === 0 ? 2.500 : 4}" fill="none" stroke="#7d8ba3" stroke-width="1.300"/>`).join('') + [164, 182, 200].map(x => g.k(kr(x, -1, 7.500), SILBER, { s: [1.500, 2], l: [1, 1.500] })).join('') + g.l('M-30 9L-22 18H-10M88 9L98 18H112M154 9L170 17H188', '#9aa7bb', 4); return s; };
const blas = bild('instrumente-blas', 'Blasinstrumente', [800, 640], g => {
  let s = g.karte(['#eaf6fb', '#bcdcec']);
  const mitSch = (inh, x, y, k = 1, w = 0) => g.t(inh, x, y, k, w);
  s += g.boden(64, 470, 40, 7, .3) + mitSch(klarinette(g), 62, 40, 1.040);
  s += g.boden(152, 606, 30, 6, .3) + mitSch(blockfloete(g), 150, 320, 1.010);
  s += mitSch(querfloete(g), 372, 58, 1.080, -3);
  s += g.boden(330, 262, 150, 9, .2) + mitSch(trompete(g), 318, 188, 1);
  s += g.boden(390, 520, 190, 10, .2) + mitSch(posaune(g), 384, 436, .9);
  s += g.boden(690, 318, 90, 9, .25) + mitSch(horn(g), 684, 172, 1.120);
  s += g.boden(697, 610, 78, 10, .3) + mitSch(tuba(g), 703, 486, .84);
  return { svg: s, teile: { 'Blockflöte': [150, 486], 'Querflöte': [486, 52, 560, 112], 'Klarinette': [62, 340], 'Trompete': [408, 164, 440, 262], 'Posaune': [510, 462, 510, 540], 'Horn': [712, 262, 612, 296], 'Tuba': [739, 540] } };
});

// ---- Schlaginstrumente ----
const schlag = bild('instrumente-schlag', 'Schlaginstrumente', [800, 600], g => {
  let s = g.karte(['#fff1f5', '#f6cdd9']); const teile = {};
  const N = ['Pauke', 'Trommel', 'Triangel', 'Becken', 'Xylophon', 'Klanghölzer', 'Rassel', 'Tamburin'];
  const schlegel = (x, y, w, l = 92, k = 11, f = '#ffffff') => g.t(g.k(rr(-3, 0, 6, l, 3), HOLZ, { s: [2, 0], l: [1, 0] }) + (k ? g.k(kr(0, 0, k), f, { s: [3, 4], l: [2, 2] }) : g.k(el(0, 0, 4.500, 7), HOLZ, { s: [1, 2], l: [1, 1] })), x, y, 1, w);
  const M = {
    'Pauke': () => { let q = g.l('M-46 60L-64 104M46 60L64 104M0 70V104', '#6a7892', 8) + g.l('M-58 92H58', '#8794aa', 5) + g.k('M-76 -26H76C76 34 44 74 0 74S-76 34 -76 -26Z', ['#f2a76a', '#a8501f'], { s: [9, 9], l: [6, 5] }); q += [-68, -42, -12, 18, 46, 70].map(x => g.k(rr(x - 3, -30, 6, 40, 2), SILBER, { s: [2, 0], l: [1, 0] }) + g.k(rr(x - 6, 4, 12, 9, 3), SILBER, { s: [2, 2], l: [1, 1] })).join('') + g.k(el(0, -30, 82, 22), SILBER, { s: [2, 5], l: [2, 2] }) + g.k(el(0, -33, 74, 17), ['#fffdf5', '#ecdfc6'], { s: [2, 2], so: .08 }); return q + schlegel(-22, -42, 128, 78) + schlegel(30, -44, -128, 78); },
    'Trommel': () => { let q = g.k('M-74 -30V44C-74 58 -40 70 0 70S74 58 74 44V-30Z', ['#ff7a6e', '#c1322d'], { s: [12, 6], l: [7, 4], innen: g.l('M-74 -14L-52 60L-28 -8L0 66L28 -8L52 60L74 -14', '#fff6e6', 4) }); q += g.k('M-78 40C-78 56 -40 70 0 70S78 56 78 40V52C78 68 40 82 0 82S-78 68 -78 52Z', HOLZ, { s: [6, 3], l: [3, 2] }) + g.k('M-78 -34C-78 -18 -40 -4 0 -4S78 -18 78 -34V-22C78 -6 40 8 0 8S-78 -6 -78 -22Z', HOLZ, { s: [6, 3], l: [3, 2] }) + g.k(el(0, -34, 78, 25), HOLZ, { s: [2, 4], l: [2, 2] }) + g.k(el(0, -35, 69, 20), ['#fffdf5', '#ecdfc6'], { s: [2, 2], so: .08 }); return q + schlegel(-14, -40, 128, 84, 0) + schlegel(22, -38, -132, 84, 0); },
    'Triangel': () => { const d = 'M46 60H-52Q-64 60 -58 49L-6 -44Q0 -54 6 -44L52 38'; return g.l('M0 -46C-8 -66 -4 -84 0 -92', '#c2356e', 4) + g.rohr(d, '#b9c3d3', 12) + g.rohr('M78 -34L36 30', '#b9c3d3', 7) + g.k(rr(-7, -100, 14, 14, 5), '#c2356e', { s: [2, 2], l: [1, 1] }); },
    'Becken': () => { const b = (x, y, w, r) => g.t(g.k(el(0, 0, 66, 30), ['#ffe890', '#cf9126'], { s: [3, 5], l: [3, 3] }) + `<ellipse cx="0" cy="0" rx="54" ry="24" fill="none" stroke="#b87a1c" stroke-width="1.500" opacity=".6"/><ellipse cx="0" cy="-1" rx="40" ry="17" fill="none" stroke="#b87a1c" stroke-width="1.500" opacity=".6"/>` + g.k(el(0, -4 * r, 20, 11), ['#fff0b0', '#d99a2b'], { s: [2, 3], l: [2, 2] }), x, y, 1, w); return g.l('M-44 62C-70 70 -78 50 -60 36', '#8a3f2a', 9) + b(-26, 34, 28, 1) + b(26, -14, 22, 1) + g.k(kr(28, -20, 5), '#8a3f2a', { s: [1, 1], l: [1, 1] }) + g.l('M28 -22C34 -46 62 -48 66 -30C68 -20 54 -12 44 -16', '#8a3f2a', 9) + g.l('M-66 -40l-14 -12M-50 -58l-8 -16M74 40l14 10M58 58l8 15', '#f0a02c', 5); },
    'Xylophon': () => { let q = g.k(eck([[-88, -46], [88, -26], [88, 40], [-88, 62]], 8), ['#c98f55', '#8a5a3b'], { s: [5, 7] }) + g.k(eck([[-80, -34], [82, -16], [82, -8], [-80, -24]], 2), '#6b4428') + g.k(eck([[-80, 40], [82, 22], [82, 30], [-80, 50]], 2), '#6b4428'); for (let i = 0; i < 11; i++) { const x = -83 + i * 15.200, h = 66 - i * 3.200; q += g.k(rr(x, -h + 8, 13, 2 * h, 4), ['#f7c987', '#c98a4a'], { s: [3, 3], l: [2, 2] }) + `<circle cx="${x + 6.500}" cy="${R(-h * .52 + 8)}" r="2" fill="#6b4428"/><circle cx="${x + 6.500}" cy="${R(h * .52 + 8)}" r="2" fill="#6b4428"/>`; } return q + schlegel(-26, -4, -156, 100, 10, '#ff5a4f') + schlegel(26, 20, -146, 96, 10, '#3b8fd6'); },
    'Klanghölzer': () => { const h = (x, y, w) => g.t(g.k(rr(-84, -14, 168, 28, 13), ['#f0b878', '#a8632f'], { s: [2, 8], l: [2, 5] }) + g.k(el(76, 0, 8, 13), ['#ffe0b0', '#d9a062'], { s: [1, 2], l: [1, 1] }) + `<ellipse cx="76" cy="0" rx="3.500" ry="6.500" fill="none" stroke="#b5763c" stroke-width="1.500"/>` + g.l('M-60 -3H-10M4 3H56', '#8a4a22', 1.600, 'opacity=".5"'), x, y, 1, w); return h(-4, 24, 24) + h(4, -8, -34) + g.l('M-14 -58l-6 -16M10 -62l2 -17M34 -58l9 -14', '#f0a02c', 5); },
    'Rassel': () => { const r = (x, y, w, f, f2) => g.t(g.k(rr(-6, 20, 12, 84, 6), HOLZ, { s: [4, 0], l: [2, 0] }) + g.k('M0 -56C26 -56 38 -34 36 -12C34 8 16 26 8 34H-8C-16 26 -34 8 -36 -12C-38 -34 -26 -56 0 -56Z', f, { s: [7, 8], l: [5, 6], innen: g.f('M-42 -22Q0 -8 42 -22V-6Q0 8 -42 -6Z', f2) + [-22, 0, 22].map(q => `<circle cx="${q}" cy="${-34 + Math.abs(q) / 6}" r="4" fill="#fff" opacity=".85"/>`).join('') }) + g.k(rr(-10, 30, 20, 9, 3), '#fff6e6', { s: [3, 2], l: [2, 1] }), x, y, 1, w); return r(-34, -16, -24, '#1b8f9c', '#ffc233') + r(36, -6, 26, '#ff5a4f', '#ffc233'); },
    'Tamburin': () => { const sp = (w) => { const p = pol(0, 0, 70, w, 62); return g.t(g.k(rr(-15, -7, 30, 14, 3), '#5a3320', { so: 0, lo: .1 }) + g.k(el(0, -3, 15, 5.500), ['#ffe890', '#cf9126'], { s: [1, 2], l: [1, 1] }) + g.k(el(0, 4, 15, 5.500), ['#ffe890', '#cf9126'], { s: [1, 2], l: [1, 1] }), p[0], p[1] + 4, 1, w + 90); }; return `<path d="${el(0, 8, 78, 70)}" fill="#7a4524"/>` + g.k(el(0, 0, 78, 70), ['#ff9d6a', '#c8502a'], { s: [6, 8], l: [4, 5] }) + g.k(el(0, 0, 60, 53), ['#fffdf5', '#ecdcc0'], { s: [-3, -4], so: .14, lo: 0 }) + [18, 63, 108, 153, 198, 243, 288, 333].map(sp).join('') + g.f(stern(0, 0, 20, 8.500, 5), '=#f3b8a0', 'opacity=".7"'); },
  };
  N.forEach((n, i) => { const x = 104 + (i % 4) * 197.500, y = i < 4 ? 140 : 424; s += g.kachel(x - 92, y - 122, 184, 268, ['#ffffff', '#fff3f6'], 24) + g.boden(x, y + (n === 'Pauke' ? 106 : 88), 62, 7, .22) + g.t(M[n](), x, y - 4 + (n === 'Triangel' ? 14 : 0), .98); teile[n] = [Math.round(x), y + 122]; });
  return { svg: s, teile };
});

export default { geige, 'instrumente-streich': streich, 'instrumente-blas': blas, 'instrumente-schlag': schlag };
