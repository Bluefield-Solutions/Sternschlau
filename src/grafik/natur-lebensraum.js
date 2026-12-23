import { bild, F, rad, pol, glatt, kurve, band, ell, T, blatt, ring, wolke, zufall, entlang, halm, gras } from './natur-lib.js';
import { laub, erde, wurzeln, bluete5, GRUEN, GRUEN2 } from './natur-pflanze.js';
import { stiel, riemen } from './natur-pflanze2.js';
import { igelTier, amselTier, bieneTier } from './natur-tier.js';
import { froschTier, seerose, pfauenauge } from './natur-kreis.js';
import { heuschrecke, schnecke, regenwurm, maulwurf, eidechse, marienkaefer, libelle, ente, karpfen, wasserlaeufer, eichhoernchen, specht, maus } from './natur-tier2.js';

const STG2 = ['#a9d97f', '#4f9a4a'];
const RAHMEN = (b, h) => `M60 14L${b - 60} 14C${b - 28} 14 ${b - 14} 30 ${b - 14} 62L${b - 14} ${h - 62}C${b - 14} ${h - 30} ${b - 28} ${h - 14} ${b - 60} ${h - 14}L60 ${h - 14}C28 ${h - 14} 14 ${h - 30} 14 ${h - 62}L14 62C14 30 28 14 60 14Z`;
const szene = (g, b, h, inn) => `<g clip-path="${g.clip(RAHMEN(b, h))}">${inn}</g>`;
const wolken = (g, L) => L.map(([x, y, k]) => g.f(ell(x, y, 58 * k, 16 * k) + ell(x + 18 * k, y - 14 * k, 34 * k, 20 * k) + ell(x - 22 * k, y - 8 * k, 26 * k, 14 * k), '#fff', 'opacity=".8"')).join('');
const loewenzahn = (g, x, y, h, k = 1, knick = 0) => {
  const z = zufall(x | 0); let s = '';
  const bl = (w, l) => { const p = [[0, 3]]; for (let i = 0; i < 5; i++) { const t = .14 + i * .155; p.push([l * (t + .02), 6 + i * 1.2], [l * (t + .01), 12 + i * 2.6, 1], [l * (t + .11), 5 + i * 1.4]); } p.push([l * .93, 10]); return g.form(T(glatt([...p.map(([a, b, e]) => [a, -b, e]), [l, 0, 1], ...p.slice().reverse()]), x, y, w, k), ['#7ac96f', '#2b8450'], { s: [2, 3], l: [2, 2], innen: g.l(T(`M0 0L${l * .9} 0`, x, y, w, k), '#d5f0b5', 2, 'opacity=".7"') }); };
  s += bl(-164, 74) + bl(-16, 74) + bl(-142, 80) + bl(-38, 80);
  s += stiel(g, [[x, y], [x - knick, y - h * .5], [x + knick, y - h]], [7 * k, 6 * k, 6 * k], ['#d3e6a0', '#93b85a'], 4);
  const c = [x + knick, y - h - 6 * k]; let a = '', b = '', d = ''; for (let i = 0; i < 40; i++) a += halm(c[0], c[1], i * 9 + z(-4, 4), 27 * k * z(.92, 1.05), 7 * k); for (let i = 0; i < 30; i++) b += halm(c[0], c[1], i * 12 + z(-4, 4), 19 * k, 6 * k); for (let i = 0; i < 18; i++) d += halm(c[0], c[1], i * 20, 10 * k, 5 * k);
  return s + g.f(a, '#f2a51e') + g.f(b, '#ffc92e') + g.f(d, '#ffe45e');
};
const gaense = (g, x, y, h, k = 1, kn = 0) => {
  let s = [-150, -30, -110, -70].map(w => g.form(blatt(x, y, 30 * k, 15 * k, w, { m: .72, r: .7, u: .3 }), GRUEN, { s: [2, 2], l: [1, 1] })).join('') + stiel(g, [[x, y], [x + kn * .3, y - h * .5], [x + kn, y - h]], [4.5 * k, 4 * k, 4 * k], ['#a9d97f', '#5b9a4a'], 3);
  const c = [x + kn, y - h]; const P = (n, r, f, o) => Array.from({ length: n }, (_, i) => blatt(c[0], c[1], r * k, 7.6 * k, i * 360 / n + o, { m: .7, r: .9, u: .4 })).map(d => `<path d="${d}"/>`).join('');
  return s + `<g fill="${g.radU(['#ffffff', '#ffffff', '#ffc9dc'], c[0], c[1], 25 * k)}" stroke="#d9b3c4" stroke-width=".8">${P(16, 24, 0, 0)}${P(16, 21, 0, 11)}</g>` + g.form(ell(c[0], c[1], 8.6 * k), ['#ffdc4f', '#f0981c'], { s: [1.5, 2], l: [1.5, 2] });
};
const mohn = (g, x, y, h, k) => stiel(g, [[x, y], [x + 5, y - h * .5], [x - 2, y - h]], [4, 4, 4], ['#9fcf74', '#4f9447'], 3) + [[-150, 30], [-30, 30], [-90, 32]].map(([w, l]) => g.form(blatt(x - 2, y - h + 6 * k, l * k, 34 * k, w, { m: .65, r: 1, u: .5 }), ['#ff7a5e', '#d92e3a'], { s: [2, 3], l: [2, 2] })).join('') + g.form(ell(x - 2, y - h - 2 * k, 7 * k, 6 * k), ['#4d4760', '#1d1729'], { s: [1, 1], l: [1, 1] });

const wiese = bild('wiese', 'Die Wiese', [800, 680], {
  'Schmetterling': [168, 128, 268, 70], 'Biene': [570, 138, 668, 84], 'Heuschrecke': [440, 280, 462, 184], 'Löwenzahn': [130, 292, 58, 240], 'Gänseblümchen': [716, 268, 750, 186], 'Schnecke': [640, 412, 746, 404], 'Regenwurm': [212, 618, 312, 634], 'Maulwurf': [632, 558],
}, g => {
  const z = zufall(33); let s = '';
  s += g.f('M0 0L800 0L800 680L0 680Z', g.linU(['#b9e6f7', '#e6f7fb', '#f7fbe0'], [0, 0, 0, 400])) + wolken(g, [[380, 66, 1], [700, 120, .8], [60, 60, .7]]);
  s += g.f(glatt([[-20, 330], [140, 262], [330, 300], [520, 250], [820, 290], [840, 500], [-20, 500]]), g.linU(['#cdeaa0', '#8fcf7a'], [0, 250, 0, 460])) + g.f(ell(650, 262, 44, 30) + ell(690, 268, 36, 24) + ell(612, 270, 30, 20) + ell(80, 280, 40, 26) + ell(118, 286, 30, 19), '#6fb873');
  s += g.f(gras(0, 800, 470, 190, z, 90), g.linU(['#b9e08a', '#6fbf6a'], [0, 280, 0, 470])) ;
  s += mohn(g, 330, 460, 170, .9) + mohn(g, 296, 460, 126, .75) + mohn(g, 536, 460, 128, .75);
  s += g.f(gras(0, 800, 474, 130, z, 90), g.linU(['#8fd07a', '#4aa353'], [0, 340, 0, 474]));
  s += loewenzahn(g, 124, 468, 176, 1.35, 6) + loewenzahn(g, 218, 470, 108, 1.05, -5);
  // Pusteblume
  { const c = [54, 340]; s += stiel(g, [[66, 468], [58, 410], [54, 350]], [6, 5, 5], ['#d3e6a0', '#93b85a'], 3); let l = '', t = ''; for (let i = 0; i < 34; i++) { const w = i * 360 / 34, r = i % 2 ? 26 : 19, p = pol(...c, r, w); l += `M${c[0]} ${c[1]}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; for (const k of [-40, 0, 40]) { const q = pol(...p, 6, w + k); t += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; } } s += g.f(ell(...c, 32), '#fff', 'opacity=".5"') + g.l(l, '#b9b2a4', 1) + g.l(t, '#ffffff', 1.6) + g.f(ell(...c, 5), '#a58a5a'); }
  s += gaense(g, 706, 468, 190, 1.35, 10) + gaense(g, 756, 470, 126, 1.05, 4) + gaense(g, 664, 470, 128, 1, -6);
  // Halm mit Heuschrecke
  s += riemen(g, [[470, 474], [450, 400], [420, 330], [330, 286]], [11, 12, 10, 0], ['#a5dc86', '#4aa353']) + riemen(g, [[400, 474], [420, 380], [480, 310], [560, 296]], [11, 13, 12, 0], ['#a5dc86', '#3f9a4c']);
  s += g.t(heuschrecke(g), 446, 286, .86, 4);
  s += g.t(pfauenauge(g), 160, 132, .56, -16) + g.t(bieneTier(g, .3), 570, 138, .34, -62);
  s += g.f(gras(0, 800, 480, 54, z, 120), g.linU(['#7ac96f', '#2f8a4c'], [0, 420, 0, 480]));
  s += g.t(schnecke(g), 622, 446, .92);
  // Boden mit Maulwurfgang
  s += erde(g, 0, 480, 800, 210, z, { r: 2, gras: [22, 120] });
  s += g.form(glatt([[330, 484], [366, 448], [410, 432], [452, 446], [486, 484, 1]]), ['#a8714a', '#6b4129'], { s: [6, 6], innen: g.f([[380, 462, 7], [414, 448, 8], [440, 466, 6], [398, 474, 5], [354, 474, 6]].map(a => ell(a[0], a[1], a[2], a[2] * .7)).join(''), '#4a2a1c', 'opacity=".45"') });
  s += g.f(glatt([[384, 470], [430, 470], [452, 506], [520, 524], [640, 520], [726, 536], [760, 578], [724, 624], [600, 640], [450, 632], [398, 596], [408, 534]]), g.radU(['#5b3524', '#33201a'], 560, 580, 220));
  s += g.t(maulwurf(g), 588, 570, .95);
  s += g.f(glatt([[60, 594], [100, 570], [160, 590], [210, 616], [270, 586], [314, 574], [320, 590], [276, 612], [212, 640], [150, 616], [104, 596], [70, 612]]), '#4a2a1c', 'opacity=".55"') + g.t(regenwurm(g), 190, 594, 1.05);
  s += wurzeln(g, 124, 482, 3, 56, z, { von: 70, bis: 110, breit: 8 }) + wurzeln(g, 706, 482, 5, 34, z, { breit: 14, b: 3 });
  return szene(g, 800, 680, s);
});

const beere = (g, x, y, r, f) => g.form(ell(x, y, r), g.radU(f, x - r * .3, y - r * .3, r * 1.4), { s: [r * .14, r * .18], l: [r * .1, r * .12] }) + g.glanz(x - r * .35, y - r * .38, r * .2, r * .14, -30, .8);
const hecke = bild('hecke', 'Die Hecke', [800, 700], {
  'Igel': [200, 560, 60, 520], 'Amsel': [404, 146], 'Zauneidechse': [606, 588, 640, 510], 'Haselnuss': [146, 336, 222, 392], 'Heckenrose': [388, 344], 'Schlehe': [628, 382, 566, 448], 'Marienkäfer': [286, 480, 380, 524],
}, g => {
  const z = zufall(44); let s = '';
  s += g.f('M0 0L800 0L800 700L0 700Z', g.linU(['#bde8f8', '#ecf8f6', '#fdf6d8'], [0, 0, 0, 420])) + wolken(g, [[640, 66, 1], [150, 60, .8]]);
  // drei Sträucher: Hasel, Heckenrose, Schlehe
  const busch = (x, y, a, b, n, f) => g.form(wolke(x, y, a, b, n, .1, z), f, { s: [9, 11], l: [6, 8], lo: .16, so: .14, sf: '#0c3b2c' });
  s += busch(400, 420, 250, 236, 15, ['#5fb867', '#1f6e4c']) + busch(130, 380, 214, 240, 14, ['#7ac96f', '#2f8450']) + busch(674, 392, 196, 224, 14, ['#6cbf78', '#23704f']);
  const inB = (x, y) => ((x - 400) / 226) ** 2 + ((y - 420) / 210) ** 2 < 1 || ((x - 130) / 190) ** 2 + ((y - 380) / 214) ** 2 < 1 || ((x - 674) / 170) ** 2 + ((y - 392) / 198) ** 2 < 1;
  let b1 = '', b2 = ''; for (let i = 0; i < 420; i++) { const x = z(0, 800), y = z(150, 600); if (!inB(x, y)) continue; const d = blatt(x, y, z(16, 25), z(9, 14), z(0, 360), { m: .45, u: 1 }); if (i % 2) b1 += d; else b2 += d; }
  s += g.f(b1, '#a5dc86', 'opacity=".5"') + g.f(b2, '#17573f', 'opacity=".4"');
  const zweig = (p, w = [9, 7, 5, 3]) => g.form(band(p, w, 5), ['#a3714c', '#5f3a24'], { s: [2, 3], l: [1.5, 2] });
  // Hasel: runde Blätter, Nüsse in zerschlitzter Hülle
  s += zweig([[34, 640], [58, 420], [92, 306], [150, 210]]) + zweig([[86, 336], [140, 300], [196, 280]], [6, 5, 3]);
  const hb = (x, y, l, w, f = GRUEN) => laub(g, x, y, l, l * .82, w, { m: .56, u: 1.1, n: 5, f, s: [3, 4] });
  s += hb(74, 400, 82, 164, GRUEN2) + hb(148, 214, 84, -78) + hb(120, 250, 80, -164) + hb(190, 282, 84, -14) + hb(84, 360, 78, 26) + hb(100, 292, 72, 196, GRUEN2);
  const nuss = (x, y, w) => g.form(T(glatt([[-20, -6], [-14, -20], [14, -20], [20, -6], [26, 14, 1], [15, 9], [9, 24, 1], [2, 12], [-8, 25, 1], [-14, 10], [-26, 16, 1]]), x, y, w), ['#b9df82', '#6fa845'], { s: [2, 3], l: [2, 2] }) + g.form(T('M-16 0C-18 16 -8 28 0 32C8 28 18 16 16 0C8 -6 -8 -6 -16 0Z', x, y, w), ['#e0a566', '#9a602e'], { s: [3, 4], l: [2, 3], innen: g.l(T('M-6 0Q-6 16 -2 28M6 0Q6 16 2 28', x, y, w), '#7c4a20', 1.6, 'opacity=".5"') }) + g.form(T(glatt([[-18, -4], [-12, -18], [12, -18], [18, -4], [14, 6, 1], [6, -1], [0, 9, 1], [-6, -1], [-14, 6, 1]]), x, y, w), ['#cdea96', '#86bb55'], { s: [2, 2], l: [1.5, 2] });
  s += g.l('M118 286L118 300M104 300L96 316M134 300L142 316', '#7f9a4a', 4) + nuss(90, 326, 14) + nuss(146, 328, -14) + nuss(118, 316, 0);
  // Heckenrose: Bogenzweig, gefiederte Blätter, Blüten, Hagebutten
  s += zweig([[300, 560], [310, 440], [360, 330], [470, 280], [540, 330]], [10, 9, 7, 5, 3]) + g.f([[308, 470, 190], [320, 410, 10], [340, 366, 220], [392, 310, 250], [440, 288, 90]].map(([x, y, w]) => halm(x, y, w, 15, 9, 30)).join(''), '#8a4a3a');
  const fied = (x, y, w, l = 74) => { const e = pol(x, y, l, w); return g.l(`M${x} ${y}L${e[0]} ${e[1]}`, '#5b9a4a', 3) + [.42, .78].map(t => { const p = pol(x, y, l * t, w); return laub(g, p[0], p[1], 32, 20, w - 62, { n: 3, s: [2, 2] }) + laub(g, p[0], p[1], 32, 20, w + 62, { n: 3, s: [2, 2] }); }).join('') + laub(g, e[0], e[1], 36, 23, w, { n: 3, s: [2, 2] }); };
  s += fied(312, 430, 200) + fied(336, 372, -130) + fied(420, 296, -84) + fied(500, 292, -40) + fied(470, 284, 74) + fied(316, 460, 24);
  const rose = (x, y, r, w) => bluete5(g, x, y, r, w, ['#fff0f5', '#ff9dbd', '#e0648f'], { b: 1.06, kerbe: r * .12, rand: '#e27fa3', sm: 19 });
  s += rose(388, 344, 56, -84) + rose(486, 376, 44, -110) + rose(330, 306, 40, -60);
  [[548, 344, 6], [526, 352, 22]].forEach(([x, y, w]) => { s += g.l(`M540 322L${x} ${y - 8}`, '#5b9a4a', 3) + g.form(T(glatt([[0, -4], [12, 6], [14, 22], [6, 36], [-6, 36], [-14, 22], [-12, 6]]), x, y, w), ['#ff7a4f', '#d0282f'], { s: [3, 4], l: [2, 3] }) + g.f([-24, 0, 24].map(a => T(halm(0, 35, 90 + a, 11, 4), x, y, w)).join(''), '#5b3a24'); });
  // Schlehe: dornige Zweige, blauschwarze bereifte Früchte
  s += zweig([[760, 560], [742, 440], [690, 340], [600, 262]]) + zweig([[716, 380], [738, 310], [730, 230]], [7, 5, 3]) + zweig([[690, 340], [630, 350], [580, 384]], [6, 4, 3]);
  s += g.f([[744, 450, 200], [738, 420, -30], [712, 376, 170], [668, 322, 130], [640, 296, 250], [736, 300, -14], [734, 262, 190], [640, 348, 80], [606, 368, 250], [752, 500, -10]].map(([x, y, w]) => halm(x, y, w, 25, 7)).join(''), '#5f3a24');
  s += [[604, 266, -150], [630, 288, -80], [662, 312, -60], [730, 232, -100], [738, 280, -30], [732, 330, 10], [584, 382, 150], [620, 352, 120], [742, 440, 180], [748, 480, 0], [700, 356, 200]].map(([x, y, w], i) => laub(g, x, y, 50, 24, w, { m: .6, r: .3, n: 4, f: i % 2 ? GRUEN : GRUEN2, s: [2, 3] })).join('');
  s += [[652, 328, 19], [684, 300, 21], [714, 332, 19], [628, 380, 18], [604, 312, 17], [722, 272, 17], [682, 372, 18]].map(([x, y, r]) => g.l(`M${x} ${y - r}l3 -9`, '#7f9a4a', 3) + beere(g, x, y, r, ['#a9b8ec', '#4a4f9c', '#23224f'])).join('');
  // Amsel oben auf dem Zweig
  s += zweig([[300, 214], [380, 200], [470, 196], [560, 176]], [8, 9, 8, 4]) + laub(g, 556, 178, 50, 30, -30) + laub(g, 306, 214, 46, 28, 190) + g.t(amselTier(g), 278, 38, .33);
  // Boden
  s += g.f(gras(0, 800, 640, 90, z, 110), g.linU(['#7ac96f', '#2f8a4c'], [0, 550, 0, 640]));
  s += erde(g, 0, 634, 800, 80, z, { r: 2 });
  // Blatt mit Marienkäfer
  s += zweig([[230, 640], [236, 570], [250, 510]], [6, 5, 4]) + laub(g, 248, 516, 104, 66, -22, { n: 6 }) + laub(g, 238, 566, 70, 42, 30, { f: GRUEN2 }) + g.t(marienkaefer(g), 290, 484, .52, 68);
  s += g.t(igelTier(g, .4), 26, 452, .4);
  s += g.form(glatt([[466, 646], [490, 612], [560, 596], [680, 592], [760, 606], [792, 640], [760, 664], [560, 668]]), ['#cfc7d3', '#8f879a'], { s: [7, 9], l: [5, 6], innen: g.f(ell(540, 640, 30, 8) + ell(700, 646, 40, 9), '#7ba86a', 'opacity=".6"') }) + g.t(eidechse(g), 612, 588, .82);
  s += g.f(gras(0, 470, 690, 34, z, 50) + gras(470, 800, 696, 26, z, 40), g.linU(['#a5dc86', '#4aa353'], [0, 650, 0, 700]));
  return szene(g, 800, 700, s);
});

const teich = bild('teich', 'Der Teich', [800, 700], {
  'Seerose': [408, 356], 'Schilf': [108, 88, 56, 40], 'Rohrkolben': [711, 168], 'Frosch': [148, 380, 246, 452], 'Libelle': [440, 142, 540, 84], 'Stockente': [548, 296], 'Karpfen': [474, 560], 'Wasserläufer': [286, 320, 286, 246],
}, g => {
  const z = zufall(55), Y = 330; let s = '';
  s += g.f('M0 0L800 0L800 700L0 700Z', g.linU(['#bde8f8', '#eefaf7'], [0, 0, 0, 330])) + wolken(g, [[250, 70, 1], [600, 90, .9]]);
  s += g.f(glatt([[-20, 260], [120, 216], [300, 240], [480, 212], [820, 236], [820, 330], [-20, 330]]), g.linU(['#b9e08a', '#7cc078'], [0, 210, 0, 320])) + g.f(ell(330, 226, 46, 30) + ell(372, 232, 36, 22) + ell(560, 214, 40, 28) + ell(596, 222, 34, 20), '#5fa86c');
  // Wasser
  s += g.f(`M0 ${Y - 34}C200 ${Y - 44} 600 ${Y - 44} 800 ${Y - 34}L800 700L0 700Z`, g.linU(['#a5dfec', '#4fb0c8', '#1b7f93', '#125868'], [0, Y - 40, 0, 700]));
  s += g.f(`M0 ${Y + 46}C160 ${Y + 38} 300 ${Y + 54} 460 ${Y + 46}C600 ${Y + 38} 700 ${Y + 54} 800 ${Y + 46}L800 700L0 700Z`, g.linU(['#3f9fb8', '#1b7f93', '#0f4c5c'], [0, Y + 40, 0, 700]), 'opacity=".6"') + g.l(`M0 ${Y + 46}C160 ${Y + 38} 300 ${Y + 54} 460 ${Y + 46}C600 ${Y + 38} 700 ${Y + 54} 800 ${Y + 46}`, '#e3f8fb', 4, 'opacity=".75"');
  s += g.l([[180, 310], [330, 300], [620, 306], [560, 344], [300, 362], [680, 350]].map(([x, y]) => `M${x} ${y}q14 -6 28 0t28 0`).join(''), '#fff', 3, 'opacity=".6"');
  // Lichtstrahlen, Grund
  s += g.f('M250 376L330 376L250 680L120 680ZM470 376L520 376L540 680L440 680Z', '#fff', 'opacity=".07"');
  s += g.form(glatt([[-20, 640], [120, 622], [300, 650], [500, 632], [680, 652], [830, 620], [830, 730], [-20, 730]]), ['#a58a5e', '#5f4a34'], { s: [0, 0], so: 0, l: [0, 6], lo: .2 }) + g.form(ell(230, 660, 46, 22), ['#cfc7d3', '#7d7488'], {}) + g.form(ell(290, 672, 28, 15), ['#b9b0c0', '#6d6478'], {}) + g.form(ell(620, 668, 40, 18), ['#cfc7d3', '#7d7488'], {});
  const wasserpf = (x, h, n) => { let o = ''; for (let i = 0; i < n; i++) { const xx = x + i * 13 - n * 6; o += g.l(kurve([[x, 654], [xx + z(-10, 10), 654 - h * .5], [xx + z(-14, 14), 654 - h * z(.8, 1)]]), i % 2 ? '#3f9a6c' : '#6cc07a', 5); const q = entlang([[x, 654], [xx, 654 - h * .5], [xx + 6, 654 - h * .85]], 5); o += g.f(q.slice(1).map(([a, b, w]) => halm(a, b, w - 48, 17, 5) + halm(a, b, w + 48, 17, 5)).join(''), i % 2 ? '#3f9a6c' : '#6cc07a'); } return o; };
  s += wasserpf(130, 130, 3) + wasserpf(690, 170, 4) + wasserpf(350, 90, 3);
  // Seerose mit Stängel und Blättern
  s += g.l('M408 372C420 460 380 560 398 650M330 366C350 460 400 560 398 650M500 368C480 480 410 560 400 650', '#2f7a5c', 6, 'opacity=".75"');
  const sb = (x, y, a, b, w) => g.form(`M${x} ${y}L${T(`M${a * .96} ${-b * .3}`, x, y, 0, 1).slice(1)}C${x + a * 1.05} ${y + b * .5} ${x + a * .6} ${y + b} ${x} ${y + b}C${x - a * .6} ${y + b} ${x - a} ${y + b * .6} ${x - a} ${y}C${x - a} ${y - b * .6} ${x - a * .6} ${y - b} ${x} ${y - b}C${x + a * .4} ${y - b} ${x + a * .7} ${y - b * .85} ${x + a * .84} ${y - b * .62}Z`, ['#7ac96f', '#2b8450'], { s: [3, 5], l: [3, 3], innen: g.l([-.8, -.45, 0, .4].map(k => `M${x} ${y}L${x + a * k * 1.1} ${y + b * (1 - Math.abs(k) * .5)}`).join('') + `M${x} ${y}L${x - a * .8} ${y - b * .5}M${x} ${y}L${x - a * .2} ${y - b * .9}`, '#c5eab0', 2, 'opacity=".55"') });
  s += sb(322, 366, 62, 17) + sb(504, 368, 60, 16) + sb(410, 378, 70, 18) + seerose(g, 408, 366, .86);
  // Karpfen
  s += g.t(karpfen(g), 470, 552, .92) + g.l('M300 470q6 -8 0 -16M312 500q6 -8 0 -16', '#fff', 2, 'opacity=".5"') + g.f([[318, 520, 5], [310, 496, 7], [322, 470, 5], [312, 446, 4]].map(a => ell(a[0], a[1], a[2])).join(''), '#e3f8fb', 'opacity=".55"');
  // Ente mit Spiegelung
  s += g.f(ell(546, 330, 124, 9), '#0f4c5c', 'opacity=".22"') + `<g clip-path="${g.clip('M380 100L720 100L720 316C640 332 520 336 380 320Z')}">${g.t(ente(g), 556, 290, .8)}</g>` + g.l('M436 322C510 336 610 334 682 320', '#fff', 3.4, 'opacity=".7"');
  // Wasserläufer
  s += g.t(wasserlaeufer(g), 288, 322, .72);
  // Schilf links (Halme mit Rispe)
  const schilf = (x, y, h, k, q) => { let r = ''; const t = [x + q * 20, y - h]; for (let i = 0; i < 26; i++) { const u = i / 25, p = [t[0] - q * u * 6, t[1] + 6 + u * 62]; r += halm(p[0], p[1], -90 + q * 18 + (i % 2 ? 1 : -1) * z(18, 44), z(20, 34) * (1 - u * .3), 5, 24); } return riemen(g, [[x + q * 2, y - h * .3], [x + q * 34, y - h * .52], [x + q * 74, y - h * .5]], [9, 11, 0], GRUEN2) + riemen(g, [[x + q * 4, y - h * .45], [x - q * 26, y - h * .68], [x - q * 58, y - h * .68]], [9, 10, 0], GRUEN) + stiel(g, [[x, y], [x + q * 4, y - h * .5], t], [8, 7, 4], ['#c9d982', '#7f9a4a']) + g.f(r, k ? '#8a5a4a' : '#a8785c'); };
  s += schilf(40, 420, 330, 1, 1) + schilf(150, 380, 240, 0, 1) + schilf(88, 420, 370, 0, 1);
  // Rohrkolben rechts
  const kolben = (x, y, h, q) => stiel(g, [[x, y], [x + q * 3, y - h * .5], [x + q * 6, y - h]], [8, 7, 4], ['#a9d97f', '#4f9a4a']) + g.form(band([[x + q * 4.4, y - h * .62], [x + q * 5.4, y - h * .86]], [25, 25], 4), ['#a8683a', '#5b3320'], { s: [4, 4], l: [4, 3] }) + g.form(band([[x + q * 5.5, y - h * .89], [x + q * 6, y - h * 1.02]], [9, 4], 3), ['#e6c98a', '#b08a4a'], { s: [1, 1] });
  s += riemen(g, [[700, 440], [690, 300], [668, 190], [640, 140]], [13, 15, 12, 0], GRUEN2) + riemen(g, [[770, 440], [776, 300], [784, 170], [776, 90]], [13, 16, 13, 0], GRUEN2) + kolben(764, 430, 296, -1) + kolben(706, 430, 354, 1) + riemen(g, [[722, 440], [736, 330], [742, 220], [770, 160]], [13, 16, 13, 0], GRUEN) + kolben(682, 430, 240, -1);
  // Ufer mit Frosch
  s += g.form(glatt([[-20, 372], [60, 384], [150, 394], [236, 412], [246, 432], [180, 462], [80, 500], [-20, 520]]), ['#c3a06c', '#7c5c3a'], { s: [6, 8], l: [0, 6], lo: .25 }) + g.f(gras(-10, 60, 392, 52, z, 14), g.lin(GRUEN)) + g.t(froschTier(g), 140, 364, .84);
  s += g.form(glatt([[620, 452], [700, 418], [820, 400], [820, 520], [720, 498]]), ['#c3a06c', '#7c5c3a'], { s: [6, 8], l: [0, 6], lo: .25 }) + g.f(gras(690, 800, 426, 44, z, 20), g.lin(GRUEN));
  s += g.t(libelle(g), 420, 138, .84, 10);
  return szene(g, 800, 700, s);
});

const farn = (g, x, y, l, w, k = 1) => { const p = [[x, y], pol(x, y, l * .5, w), pol(x, y, l, w + k * 26)], q = entlang(p, 9); let a = '', b = ''; q.slice(1).forEach(([u, v, c], i) => { const L = l * .3 * Math.sin(Math.PI * Math.min(1, (i + 3) / 19)) + 3; a += blatt(u, v, L, L * .32, c - 62, { m: .4, r: .4 }); b += blatt(u, v, L, L * .32, c + 62, { m: .4, r: .4 }); }); return g.f(b, '#2f8a4c') + g.f(a, '#6cc06a') + g.l(kurve(p), '#4f9447', 3.4); };
const wald = bild('wald', 'Die Stockwerke des Waldes', [800, 800], {
  'Baumschicht': [46, 172], 'Strauchschicht': [46, 404], 'Krautschicht': [46, 528], 'Moosschicht': [46, 610], 'Wurzelschicht': [46, 712],
}, g => {
  const z = zufall(66), G = [330, 478, 576, 636]; let s = '';
  s += g.f('M0 0L800 0L800 800L0 800Z', g.linU(['#c5ebf6', '#e6f5dc', '#d3ebb9'], [0, 0, 0, 630]));
  // ferner Wald
  s += g.f([90, 170, 252, 340, 430, 520, 610, 700, 780].map((x, i) => band([[x, 630], [x + 4, 360], [x, 120]], [16 - i % 3 * 3, 12, 7], 3)).join(''), '#9cc79a', 'opacity=".55"') + g.f([120, 260, 400, 540, 690].map((x, i) => wolke(x, 120 + i % 2 * 30, 110, 74, 11, .1, z)).join(''), '#a5d6a0', 'opacity=".5"');
  const H = ['#a8805c', '#7c5838', '#573a26'];
  // Fichte rechts
  s += g.verbund([band([[668, 660], [668, 400], [668, 90]], [40, 28, 6], 4)], g.linU(['#b07c58', '#6b4530'], [650, 0, 690, 0]), '#4a2a1a', 2.4);
  for (let i = 0; i < 7; i++) { const y = 300 - i * 32.5, w = 128 - i * 15; const p = []; for (let j = 0; j <= 8; j++) { const t = -1 + j / 4; p.push([668 + t * w, y + 12 - Math.abs(t) * -14 + (j % 2 ? -13 : 5), j % 2 ? 0 : 1]); } s += g.form(glatt([...p, [668 + w * .3, y - 44], [668, y - 66 - (i === 6 ? 14 : 0), i === 6 ? 1 : 0], [668 - w * .3, y - 44]]), g.linU(['#4aa06a', '#1f6e4c', '#164f3c'], [668 - w, y - 60, 668 + w, y + 30]), { s: [6, 8], l: [4, 5], lo: .2 }); }
  s += [[602, 270, 30], [738, 276, 30], [632, 196, 26], [710, 238, 28]].map(([x, y, l]) => g.form(blatt(x, y, l, 12, 90, { m: .5, r: .6, u: .8 }), ['#c98a52', '#7c4a26'], { s: [2, 2], l: [2, 2] })).join('');
  // Buche/Eiche links mit Ästen
  const st = band([[270, 660], [262, 520], [270, 380], [266, 220]], [86, 58, 52, 34], 5);
  s += g.form(wolke(290, 140, 226, 128, 15, .11, z), ['#5fb867', '#1f7a4c'], { s: [9, 11], l: [6, 8], lo: .15, sf: '#0c3b2c' });
  s += g.verbund([st, band([[268, 330], [330, 280], [410, 262], [490, 256]], [30, 22, 16, 8], 5), band([[266, 300], [210, 236], [150, 200]], [26, 17, 8], 5), band([[266, 250], [300, 180], [330, 120]], [24, 15, 6], 5)], g.linU(['#b08a68', '#8a6446', '#5f412c'], [230, 0, 320, 0]), '#4a2a1a', 2.4) + g.l('M250 640C256 560 250 480 256 400M272 640C268 560 276 470 270 370M286 620C282 540 288 480 282 420M262 470q8 14 0 28', '#4a2a1a', 3, 'opacity=".4"');
  const lk = (x, y, a, b, n, f) => g.form(wolke(x, y, a, b, n, .12, z), f, { s: [8, 10], l: [6, 7], lo: .16, sf: '#0c3b2c' });
  s += lk(180, 150, 108, 74, 11, ['#8ad27a', '#3f9a4c']) + lk(290, 84, 128, 66, 12, ['#9bdc86', '#4aa353']) + lk(414, 150, 106, 70, 11, ['#7ac96f', '#2f8a4c']);
  let b1 = '', b2 = ''; for (let i = 0; i < 230; i++) { const x = z(90, 505), y = z(30, 210); if (!(((x - 180) / 92) ** 2 + ((y - 150) / 60) ** 2 < 1 || ((x - 290) / 112) ** 2 + ((y - 84) / 54) ** 2 < 1 || ((x - 414) / 92) ** 2 + ((y - 150) / 57) ** 2 < 1)) continue; const d = blatt(x, y, z(12, 17), z(7, 10), z(0, 360), { m: .45, u: 1 }); if (i % 2) b1 += d; else b2 += d; }
  s += g.f(b1, '#c5eda5', 'opacity=".6"') + g.f(b2, '#1f7a4c', 'opacity=".45"');
  // Tiere der Baumschicht
  s += g.t(eichhoernchen(g), 428, 206, .56) + g.t(specht(g), 216, 296, .47);
  // Strauchschicht: Hasel und Holunder
  const strauch = (x, y, a, b, f, bl) => { let o = [-60, -30, 0, 30, 60].map(k => g.l(kurve([[x + k * .2, 630], [x + k * .6, 540], [x + k * 1.3, y]]), '#7c5838', 6)).join('') + g.form(wolke(x, y, a, b, 11, .13, z), f, { s: [7, 9], l: [5, 6], lo: .16, sf: '#0c3b2c' }); for (let i = 0; i < 16; i++) { const p = pol(x, y, a * z(.2, .85), z(0, 360), b * z(.2, .85)); o += laub(g, p[0], p[1], 30, 22, z(0, 360), { n: 3, f: bl, s: [2, 2] }); } return o; };
  s += strauch(152, 412, 82, 62, ['#6cc06a', '#2b8450'], GRUEN) + strauch(456, 416, 100, 66, ['#5fb878', '#1f7a5c'], ['#8fd68a', '#3a9460']) + strauch(740, 428, 74, 54, ['#7ac96f', '#2f8a4c'], GRUEN);
  s += [[408, 400], [500, 384], [470, 440]].map(([x, y]) => g.l([-16, -8, 0, 8, 16].map(k => `M${x} ${y - 14}L${x + k} ${y + 4 + Math.abs(k) * -.3}`).join(''), '#a83a5a', 1.6) + [[-17, 0], [-9, 5], [0, 7], [9, 5], [17, 0], [-5, -3], [6, -3]].map(([a, b]) => beere(g, x + a, y + b, 5.4, ['#6d5a9c', '#2f2350', '#17102c'])).join('')).join('');
  s += g.t(amselTier(g), 390, 286, .17);
  // Krautschicht: Farne, Gräser, Blumen, Schmetterling
  s += g.f(gras(80, 800, 612, 92, z, 74), g.linU(['#a5dc86', '#4aa353'], [0, 520, 0, 612]));
  [[196, 612, 96, -128, -1], [196, 612, 100, -96, 1], [196, 612, 92, -58, 1], [370, 614, 92, -124, -1], [370, 614, 98, -90, -1], [370, 614, 88, -52, 1], [604, 614, 90, -122, -1], [604, 614, 96, -86, 1], [604, 614, 88, -50, 1]].forEach(a => { s += farn(g, ...a); });
  [[520, 610, 84], [546, 610, 62], [310, 612, 74], [710, 612, 80], [748, 612, 60]].forEach(([x, y, h], i) => { s += stiel(g, [[x, y], [x + 3, y - h * .5], [x, y - h]], [4, 4, 3], STG2, 3) + bluete5(g, x, y - h, 15, i * 30, i % 2 ? ['#ffffff', '#efe6ff', '#b99ae6'] : ['#d9ecff', '#7f9cf0', '#4a63c4'], { sm: 5, rand: '#8a9ad6' }); });
  s += g.t(pfauenauge(g), 462, 528, .23, 18);
  // Moosschicht: Moospolster, Pilze, Laub, Schnecke, Igel
  const moos = (x, y, a, b) => { let h = ''; for (let i = 0; i < a * .9; i++) { const w = z(-172, -8), r = z(.6, 1.02); const p = pol(x, y, a * r, w, b * r); h += halm(p[0], p[1] + 3, -90 + (p[0] - x) / a * 40 + z(-20, 20), z(7, 12), 4); } return g.form(`M${x - a} ${y + 8}C${x - a} ${y - b * 1.1} ${x - a * .4} ${y - b} ${x} ${y - b}C${x + a * .4} ${y - b} ${x + a} ${y - b * 1.1} ${x + a} ${y + 8}Z`, ['#a9d65a', '#4f9438'], { s: [5, 6], l: [3, 4] }) + g.f(h, '#c5ea7a', 'opacity=".85"'); };
  s += g.f('M0 604C200 596 500 610 800 600L800 660L0 660Z', g.linU(['#7fb24a', '#4f7f34'], [0, 600, 0, 650]));
  s += moos(140, 632, 52, 24) + moos(246, 638, 66, 26) + moos(420, 634, 62, 26) + moos(700, 636, 74, 28) + moos(560, 638, 60, 20);
  const pz = (x, y, k) => g.form(glatt([[x - 6 * k, y - 26 * k], [x + 6 * k, y - 26 * k], [x + 9 * k, y], [x, y + 4 * k], [x - 9 * k, y]]), ['#fffdf4', '#e0cfa9'], { s: [2, 2] }) + g.form(`M${x - 22 * k} ${y - 22 * k}C${x - 22 * k} ${y - 48 * k} ${x + 22 * k} ${y - 48 * k} ${x + 22 * k} ${y - 22 * k}C${x + 12 * k} ${y - 17 * k} ${x - 12 * k} ${y - 17 * k} ${x - 22 * k} ${y - 22 * k}Z`, ['#d99a5a', '#8a5227'], { s: [3, 3], l: [2, 3] });
  s += pz(330, 634, .95) + pz(352, 638, .7) + pz(786, 632, .8);
  s += g.t(schnecke(g), 684, 600, .3) + g.t(igelTier(g, .25), 460, 566, .14);
  // Wurzelschicht
  s += erde(g, 0, 636, 800, 180, z, { r: 2, welle: 7 });
  s += g.verbund([[[250, 640], [200, 672], [130, 690]], [[258, 644], [236, 700], [180, 748]], [[272, 646], [276, 710], [262, 770]], [[284, 644], [320, 700], [390, 742]], [[292, 640], [350, 666], [430, 672]]].map(p => band(p, [26, 13, .8], 5)).concat([[[654, 640], [610, 668], [540, 676]], [[668, 642], [664, 690], [640, 720]], [[682, 640], [730, 664], [790, 668]]].map(p => band(p, [20, 10, .8], 5))), g.linU(['#a8805c', '#7c5838'], [0, 640, 0, 770]), '#3f2417', 2.4);
  s += g.f(glatt([[474, 706], [540, 694], [600, 712], [680, 744], [760, 700], [800, 690], [810, 716], [760, 730], [690, 778], [580, 786], [490, 776], [452, 742]]), g.radU(['#5b3524', '#2f1d18'], 560, 740, 190)) + g.f(Array.from({ length: 22 }, () => halm(z(480, 640), 780, -90 + z(-80, 80), z(16, 30), 3)).join(''), '#c9a866') + g.t(maus(g), 556, 742, .72);
  s += g.t(regenwurm(g), 160, 726, .6, -8);
  // Trennlinien und farbige Leiste der Stockwerke
  s += g.l(G.map(y => `M82 ${y}L786 ${y}`).join(''), '#ffffff', 3.4, 'stroke-dasharray="2 11" opacity=".95"');
  const FB = [['#8ad27a', '#2f8a4c'], ['#5fc4a0', '#1f7a5c'], ['#ffd766', '#f0a030'], ['#b9dc5a', '#6d9a35'], ['#b98458', '#6b4129']], gr = [14, ...G, 786];
  s += FB.map((f, i) => g.f(`M14 ${gr[i] + 2}L78 ${gr[i] + 2}L78 ${gr[i + 1] - 2}L14 ${gr[i + 1] - 2}Z`, g.lin(f, [0, 0, 0, 1]))).join('');
  return szene(g, 800, 800, s);
});

export default { wiese, hecke, teich, wald };
