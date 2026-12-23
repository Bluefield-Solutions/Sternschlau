// Fahrrad, Brücken, Straßenkreuzung, Verkehrszeichen
import { F, R, bild, pol, kr, el, rr, eck, glatt, kurve, band, stern, linie, reihe, hell, dunkel, mix, rad, P, zufall, sektor, gras } from './technik-lib.js';
const METALL = ['#f3f6fb', '#98a5ba'], DUNKEL = ['#5a5468', '#2b2140'];
const bogen = (x, y, r, a, b) => `M${P([pol(x, y, r, a)])}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${P([pol(x, y, r, b)])}`;

const fahrrad = bild('fahrrad', 'Das verkehrssichere Fahrrad', [800, 560], g => {
  const H = [208, 380], V = [592, 380], T = [372, 398], rr0 = 126;
  let s = g.karte(['#e4f6fc', '#b4e0f0'], g.wolke(70, 40, .7) + g.wolke(610, 30, .55) + g.f('M0 420Q200 372 420 402T800 380V560H0Z', ['#a5dc93', '#6cbf68']) + g.f('M0 484H800V560H0Z', ['#a9b3c4', '#7f8ba1']) + g.l('M20 534H140M200 534H320M380 534H500M560 534H680M740 534H800', '#fff', 6, 'opacity=".8"'));
  s += g.boden(400, 512, 330, 12, .28);
  const rahmen = '#1b8f9c';
  const rad2 = ([x, y], nabe) => `<circle cx="${x}" cy="${y}" r="${rr0 - 7}" fill="none" stroke="#2b2140" stroke-width="14"/><circle cx="${x}" cy="${y}" r="${rr0 - 9}" fill="none" stroke="#6d6a78" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${rr0 - 19}" fill="none" stroke="#c5cede" stroke-width="8"/><circle cx="${x}" cy="${y}" r="${rr0 - 16.5}" fill="none" stroke="#fff" stroke-width="2"/>`
    + g.l(reihe(24, i => linie([pol(x, y, nabe - 2, i * 15 + (i % 2 ? 42 : -42)), pol(x, y, rr0 - 22, i * 15)])), '#8794aa', 1.8);
  const refl = ([x, y], w) => g.k(eck([[-11, -15], [11, -15], [16, 15], [-16, 15]].map(([a, b]) => { const c = pol(x, y, 74, w), t = rad(w + 90); return [c[0] + a * Math.cos(t) - b * Math.sin(t), c[1] + a * Math.sin(t) + b * Math.cos(t)]; }), 5), ['#ffe27a', '#ff9d1c'], { s: [2, 3], l: [2, 2] });
  s += rad2(H, 14) + rad2(V, 18) + refl(H, 215) + refl(H, 35) + refl(V, 230) + refl(V, 50);
  // hintere Strebe des linken Kurbelarms
  const pedal = (x, y) => g.k(rr(x - 21, y - 8, 42, 16, 5), DUNKEL, { s: [2, 3], l: [1, 1], lo: .25 }) + g.k(rr(x - 15, y - 4, 12, 8, 2), ['#ffe27a', '#ff9d1c'], { s: [0, 1], l: [0, 1] }) + g.k(rr(x + 3, y - 4, 12, 8, 2), ['#ffe27a', '#ff9d1c'], { s: [0, 1], l: [0, 1] });
  s += g.rohr(linie([T, [318, 366]]), '#aab6c9', 11) + pedal(312, 364);
  // Ständer
  s += g.rohr('M262 402L236 500', '#8794aa', 8) + g.l('M226 503H246', '#5d6a82', 7);
  // Gepäckträger
  s += g.rohr('M330 236H112', '#8794aa', 9) + g.rohr(linie([[150, 238], H]), '#8794aa', 7) + g.rohr('M178 236L186 226H262L272 236', '#8794aa', 6);
  // Schutzbleche
  const blech = (m, a, b) => g.l(bogen(...m, 139, a, b), '#a83a2f', 13) + g.l(bogen(...m, 140, a, b), '#ff5a4f', 9) + g.l(bogen(m[0] - 1, m[1] - 2, 141, a + 2, b - 2), '#ffb0a6', 2.6);
  s += g.l(linie([V, pol(...V, 137, 172)]), '#8794aa', 3.5) + g.l(linie([H, pol(...H, 137, 190)]), '#8794aa', 3.5) + blech(H, 172, 322) + blech(V, 168, 312);
  // Kette mit Kettenblatt und Ritzel
  const kette = `M${H[0]} ${H[1] - 17}L${T[0]} ${T[1] - 35}A35 35 0 0 1 ${T[0]} ${T[1] + 35}L${H[0]} ${H[1] + 17}A17 17 0 0 1 ${H[0]} ${H[1] - 17}Z`;
  s += `<path fill-rule="evenodd" d="${Array.from({ length: 36 }, (_, i) => `${i ? 'L' : 'M'}${P([pol(...T, i % 2 ? 37 : 31, i * 10)])}`).join('')}Z${[0, 72, 144, 216, 288].map(w => kr(...pol(...T, 20, w), 6.5)).join('')}" fill="${g.lin(METALL)}"/>` + g.k(kr(...H, 14), METALL, { s: [2, 3] });
  // Rahmen
  const G1 = [330, 222], S1 = [520, 196], S2 = [533, 240];
  s += g.rohr(linie([H, G1]), rahmen, 12) + g.rohr(linie([H, T]), rahmen, 13) + g.l(kette, '#2b2140', 7.5) + `<path d="${kette}" fill="none" stroke="#c5cede" stroke-width="3.4" stroke-dasharray="6 5"/>`;
  s += g.rohr(linie([[322, 196], [312, 164]]), '#c5cede', 12) + g.rohr(kurve([[534, 244], [546, 284], [562, 326], V]), rahmen, 14) + g.rohr(linie([G1, S1]), rahmen, 17) + g.rohr(linie([T, S2]), rahmen, 19) + g.rohr(linie([T, [321, 190]]), rahmen, 18) + g.rohr(linie([[516, 180], [536, 248]]), rahmen, 21);
  s += g.k(kr(...H, 9), METALL, { s: [2, 2] }) + g.k(kr(...V, 17), METALL, { s: [3, 3] }) + g.k(kr(...V, 7), ['#aab6c9', '#5d6a82'], { s: [1, 1] });
  // Kurbel rechts
  s += g.k(kr(...T, 12), METALL, { s: [2, 3] }) + g.rohr(linie([T, [426, 430]]), '#dfe6f0', 13) + g.k(kr(...T, 6), ['#aab6c9', '#5d6a82'], { s: [1, 1] }) + pedal(434, 434);
  // Felgenbremse vorn, Bremszug
  s += g.l('M494 142C540 128 566 170 556 232', '#2b2140', 3.6) + g.k(eck([[540, 240], [560, 236], [574, 268], [562, 276]], 5), DUNKEL, { s: [2, 3], lo: .25 });
  // Sattel
  s += g.k('M254 146C256 134 276 130 296 136C318 142 344 144 372 146C384 148 384 160 372 162C346 166 326 164 310 172C292 182 262 180 256 166Q252 156 254 146Z', ['#8a5a3b', '#4d2f24'], { s: [4, 6] }) + g.l('M268 143C288 140 312 149 350 151', '#d6a27c', 3.5, 'opacity=".8"') + g.l('M284 178Q302 190 322 166', '#8794aa', 4);
  // Vorbau, Lenker, Griff
  s += g.rohr('M516 180L506 142', '#c5cede', 13) + g.rohr(kurve([[506, 140], [536, 126], [528, 112], [496, 116], [440, 128]]), '#c5cede', 12) + g.k(eck([[430, 120], [476, 111], [479, 127], [433, 138]], 7), DUNKEL, { s: [2, 3], lo: .3 });
  // Handbremse: Griff unter dem Lenkergriff
  s += g.k(rr(484, 112, 14, 22, 5), DUNKEL, { s: [2, 2], lo: .3 }) + g.l('M490 134C478 150 458 154 434 158', '#7f8ba1', 9) + g.l('M489 133C477 148 458 152 435 155.500', '#f3f6fb', 4.5);
  // Klingel
  s += g.k(rr(511, 98, 9, 14, 3), DUNKEL, { s: [1, 1], lo: .3 }) + g.k('M496 100C496 84 504 77 515.500 77S535 84 535 100Z', ['#ffe890', '#e0982a'], { s: [3, 4] }) + g.k(kr(515.500, 76, 4), METALL, { s: [1, 1], l: [1, 1] }) + g.l('M497 100H534', '#a8691a', 3);
  // Scheinwerfer mit weißem Licht
  s += `<path d="M602 190L770 150V282L602 222Z" fill="${g.lin([['#fff8c8', .95], ['#fff8c8', 0]], [0, 0, 1, 0])}"/>` + g.l('M538 212L570 208', '#5d6a82', 7) + g.k('M564 196Q564 188 574 187L596 182V230L576 224Q564 222 564 212Z', DUNKEL, { s: [3, 4], lo: .3 }) + g.k(el(597, 206, 8, 24), ['#ffffff', '#ffe890'], { s: [1, 3] });
  // Rücklicht rot mit Schein
  s += g.schein(98, 246, 56, '#ff5a4f', .5) + g.k(rr(98, 226, 16, 40, 5), DUNKEL, { s: [2, 3], lo: .3 }) + g.k(rr(86, 228, 17, 36, 7), ['#ff8b80', '#d3202c'], { s: [2, 3] }) + g.l('M87 246H102', '#8f1522', 2);
  return { svg: s, teile: { 'Klingel': [516, 84, 556, 38], 'Lenker': [508, 114, 440, 48], 'Scheinwerfer': [582, 206, 668, 128], 'Rücklicht': [94, 240, 54, 176], 'Handbremse': [462, 151, 396, 112], 'Pedal': [434, 436, 472, 494], 'Kette': [292, 407, 306, 462], 'Sattel': [286, 152, 236, 92], 'Speichenreflektor': [544, 323, 484, 316], 'Schutzblech': [158, 249, 158, 164] } };
});

const bruecken = bild('bruecken', 'Vier Brückenarten', [800, 600], g => {
  let s = g.karte(['#fff6e6', '#ffe0b8']); const B = 372, HH = 272;
  const feldB = (x, y, inh, h1 = ['#d5f1fb', '#a3dbf0'], w = ['#6cc6e6', '#2f8fc4']) => { const d = rr(0, 0, B, HH, 22); return g.t(`<path d="${d}" transform="translate(3 7)" fill="${F.tinte}" opacity=".13"/><g clip-path="${g.clip(d)}"><path d="${d}" fill="${g.lin(h1)}"/>${inh(w)}</g>`, x, y); };
  const wasser = (w, y) => g.f(`M-5 ${y}H380V280H-5Z`, w) + g.l(reihe(7, i => `M${20 + i * 53} ${y + 14 + (i % 3) * 15}q8 -6 16 0t16 0`), '#fff', 3, 'opacity=".5"');
  const ufer = (y, c = '#6cc067') => g.k(`M-10 ${y}H46Q62 ${y + 2} 70 ${y + 30}L92 280H-10Z`, c) + g.k(`M382 ${y}H326Q310 ${y + 2} 302 ${y + 30}L280 280H382Z`, c);
  const beton = ['#e9e4dc', '#b3a99c'];
  const auto = (x, y, f, r = 1) => g.t(g.k('M-26 0V-10Q-26 -14 -20 -15L-13 -26Q-11 -28 -7 -28H8Q12 -28 14 -25L20 -15Q27 -14 27 -8V0Z', f, { s: [2, 3], l: [2, 2] }) + g.f('M-9 -16L-5 -24H1V-16ZM4 -16V-24H9L14 -16Z', '=#dff3fb') + g.k(kr(-14, 0, 6.5), DUNKEL, { s: [1, 1], lo: .3 }) + g.k(kr(15, 0, 6.5), DUNKEL, { s: [1, 1], lo: .3 }), x, y, r);
  // 1 Balkenbrücke
  s += feldB(20, 20, w => g.wolke(40, 30, .42) + g.wolke(250, 50, .34) + wasser(w, 200) + ufer(150) + [136, 226].map(x => g.k(eck([[x, 160], [x + 24, 160], [x + 27, 250], [x - 3, 250]], 3), beton, { s: [6, 0] }) + g.k(el(x + 12, 246, 22, 6), ['#dff3fb', '#8fd0e8'], { so: 0, lo: 0 })).join('') + g.k(rr(-10, 136, 400, 26, 3), beton, { s: [0, 7] }) + g.l('M-5 114H380', '#8794aa', 4) + g.l(reihe(16, i => `M${6 + i * 25} 115V136`), '#8794aa', 3) + auto(120, 130, F.mohn) + auto(250, 130, F.see));
  // 2 Bogenbrücke
  s += feldB(408, 20, w => { const stein = ['#e6c49a', '#b98a5c'], d = 'M-10 128Q186 96 384 128V280H318A132 128 0 0 0 54 280H-10Z'; return g.wolke(24, 26, .4) + g.wolke(268, 34, .34) + g.f('M-5 190Q80 150 190 184T380 176V280H-5Z', '#8fd07f') + wasser(w, 218) + g.k(d, stein, { s: [4, 7], innen: g.l(reihe(9, r => `M-10 ${126 + r * 17}H384`) + reihe(9, r => reihe(13, i => `M${-4 + i * 31 + (r % 2) * 15} ${126 + r * 17}v17`)), '#9a6f45', 1.6, 'opacity=".42"') }) + g.f('M54 280A132 128 0 0 1 318 280H298A112 108 0 0 0 74 280Z', ['#f3dbb8', '#caa072']) + g.l(reihe(13, i => { const a = 180 + i * 15, p = pol(186, 280, 112, a, 108), q = pol(186, 280, 132, a, 128); return linie([p, q]); }), '#9a6f45', 2.4, 'opacity=".7"') + g.k('M-10 116Q186 84 384 116V130Q186 98 -10 130Z', ['#f7e4c6', '#d2a878'], { s: [0, 4] }); });
  // 3 Hängebrücke
  s += feldB(20, 308, w => { const t1 = 92, t2 = 280, kab = (x) => { const t = (x - 186) / 94; return 58 + 88 * t * t; }, k2 = x => { const u = x => { const t = (x - 186) / 94; return 146 - 0; }; return 0; }; const y = x => 148 - 96 * ((x - 186) / 94) ** 2; let h = ''; for (let x = 104; x < 276; x += 12) h += `M${x} ${R(y(x))}V170`; for (let x = 14; x < 86; x += 12) h += `M${x} ${R(168 - (x + 6) * 116 / 98)}V170`; for (let x = 294; x < 372; x += 12) h += `M${x} ${R(52 + (x - 280) * 116 / 98)}V170`;
    return g.wolke(120, 24, .34) + g.wolke(290, 60, .3) + wasser(w, 212) + ufer(180, '#4fae79') + g.l(h, '#7f8ba1', 2.2) + [t1, t2].map(x => g.k(eck([[x - 11, 250], [x - 8, 44], [x + 8, 44], [x + 11, 250]], 3), ['#ff7a6e', '#c53a30'], { s: [5, 0] }) + g.k(rr(x - 12, 40, 24, 10, 3), ['#ff8b80', '#c53a30'], { s: [2, 2], l: [1, 1] }) + g.k(rr(x - 20, 238, 40, 40, 4), beton, { s: [5, 0] })).join('') + g.l(`M-6 168L${t1} 52Q186 244 ${t2} 52L378 168`, '#a8322a', 6.5) + g.l(`M-6 167L${t1} 51Q186 243 ${t2} 51L378 167`, '#ff9d90', 2) + g.k(rr(-10, 168, 400, 15, 2), ['#ff7a6e', '#c53a30'], { s: [0, 5] }) + auto(186, 162, F.sonne, .8) + auto(40, 162, '#3b8fd6', .8); });
  // 4 Fachwerkbrücke
  s += feldB(408, 308, w => { const u = 172, o = 98, n = 6, a = 36, b = 336, st = (b - a) / n; let d = `M${a} ${u}L${a + st / 1} ${o}`; const f = '#3f7f8f'; let z = ''; for (let i = 0; i < n; i++) { const x = a + i * st; z += `M${x} ${u}L${x + st / 2} ${o}L${x + st} ${u}`; } const obn = `M${a + st / 2} ${o}H${b - st / 2}`;
    return g.wolke(30, 24, .36) + g.wolke(240, 18, .42) + g.f('M-5 176Q100 120 200 168T380 150V280H-5Z', '#a5dc93') + wasser(w, 224) + ufer(184) + g.k(rr(46, 188, 34, 90, 3), beton, { s: [6, 0] }) + g.k(rr(292, 188, 34, 90, 3), beton, { s: [6, 0] })
      + g.t(g.k(rr(0, -44, 74, 40, 6), ['#ff7a6e', '#c53a30'], { s: [3, 5] }) + reihe(3, i => g.f(rr(8 + i * 21, -36, 15, 15, 3), '=#fff3c0')) + g.k(rr(80, -44, 74, 40, 6), ['#ff7a6e', '#c53a30'], { s: [3, 5] }) + reihe(3, i => g.f(rr(88 + i * 21, -36, 15, 15, 3), '=#fff3c0')) + [12, 60, 92, 142].map(x => g.k(kr(x, -3, 6), DUNKEL, { s: [1, 1], lo: .3 })).join(''), 112, 168)
      + g.rohr(z, f, 9) + g.rohr(obn, f, 11) + g.k(rr(-10, 168, 400, 18, 2), ['#5fa3b3', '#2f6675'], { s: [0, 5] }) + Array.from({ length: n }, (_, i) => g.k(kr(a + (i + .5) * st, o, 7), ['#8cc6d3', '#2f6675'], { s: [1, 2], l: [1, 1] })).join('') + Array.from({ length: n + 1 }, (_, i) => g.k(kr(a + i * st, 173, 7), ['#8cc6d3', '#2f6675'], { s: [1, 2], l: [1, 1] })).join(''); });
  return { svg: s, teile: { 'Balkenbrücke': [168, 226], 'Bogenbrücke': [594, 178], 'Hängebrücke': [112, 426], 'Fachwerkbrücke': [594, 498] } };
});

// ---- Verkehrszeichen ----
const ROT = '#d0121f', BLAU = '#1459a8';
const fuss = (g, f, k = 1) => g.t(`<circle cx="1" cy="-41" r="8.500" fill="${f}"/>` + g.l('M0 -24V0', f, 15) + g.l('M-1 2L-6 20L-15 40', f, 8.5) + g.l('M2 2L10 19L15 40', f, 8.5) + g.l('M-4 -25L-14 -10L-11 3M5 -25L15 -12L22 -4', f, 5.5), 0, 0, k);
const frauKind = (g, f, k = 1) => g.t(`<circle cx="-12" cy="-43" r="8.500" fill="${f}"/><circle cx="21" cy="-12" r="6.500" fill="${f}"/>` + `<path d="M-19 -32H-5Q-1 -31 0 -27L6 6Q6 9 3 9H-27Q-30 9 -29 6L-23 -28Q-22 -32 -19 -32Z" fill="${f}"/>` + g.l('M-18 10L-22 40M-7 10L-2 40', f, 7.5) + g.l('M-2 -26L8 -8L14 1M-22 -25L-31 -8L-29 2', f, 5) + `<path d="M17 -3H25Q28 -3 29 0L33 20Q33 22 31 22H12Q10 22 11 20L14 0Q14 -3 17 -3Z" fill="${f}"/>` + g.l('M17 23L16 40M26 23L29 40M27 0L35 11', f, 5), 0, 0, k);
const velo = (g, f, k = 1) => g.t(`<g fill="none" stroke="${f}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="-27" cy="12" r="18"/><circle cx="27" cy="12" r="18"/><path d="M-27 12L-13 -14H15L-3 12H-27M-3 12L-17 -23M27 12L13 -24M-25 -24H-9M13 -24Q15 -31 22 -30"/></g>`, 0, 0, k);
const zeichen = {
  206: g => g.f(eck([0, 1, 2, 3, 4, 5, 6, 7].map(i => pol(0, 0, 72, 22.5 + i * 45)), 5), '=#ffffff') + g.f(eck([0, 1, 2, 3, 4, 5, 6, 7].map(i => pol(0, 0, 67, 22.5 + i * 45)), 4), '=' + ROT) + `<text data-ok="1" x="0" y="15" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="43" textLength="104" lengthAdjust="spacingAndGlyphs" fill="#fff">STOP</text>`,
  205: g => { const d = (r, q) => eck([90, 210, 330].map(w => pol(0, -12, r, w)), q); return g.f(d(86, 12), '=#ffffff') + g.f(d(80, 10), '=' + ROT) + g.f(d(48, 4), '=#ffffff'); },
  306: g => { const d = (r, q) => eck([0, 90, 180, 270].map(w => pol(0, 0, r, w)), q); return g.f(d(80, 9), '=#1d1a22') + g.f(d(77, 8), '=#ffffff') + g.f(d(52, 4), '=#1d1a22') + g.f(d(49.5, 3), '=#ffc800'); },
  301: g => { const d = (r, q) => eck([-90, 30, 150].map(w => pol(0, 12, r, w)), q); return g.f(d(86, 12), '=#ffffff') + g.f(d(80, 10), '=' + ROT) + g.f(d(54, 4), '=#ffffff') + g.f('M-5.500 33V-4H-13L0 -26L13 -4H5.500V33ZM-19 8H19V15H-19Z', '=#1d1a22'); },
  350: g => g.f(rr(-68, -68, 136, 136, 10), '=#ffffff') + g.f(rr(-64, -64, 128, 128, 8), '=' + BLAU) + g.f(eck([[0, -56], [57, 48], [-57, 48]], 3), '=#ffffff') + g.t(fuss(g, '#1d1a22', .74), 0, 4) + g.f('M-46 46L-40 35H-31L-35 46ZM-27 46L-23.500 35H-14L-16 46ZM-8 46L-6.500 35H3.500L4 46ZM12 46L11 35H20.500L23 46ZM31 46L28 35H37.500L43 46Z', '=#1d1a22'),
  237: g => g.f(kr(0, 0, 70), '=#ffffff') + g.f(kr(0, 0, 66), '=' + BLAU) + g.t(velo(g, '#fff', 1.08), 0, 4),
  239: g => g.f(kr(0, 0, 70), '=#ffffff') + g.f(kr(0, 0, 66), '=' + BLAU) + g.t(frauKind(g, '#fff', 1), 0, 3),
  240: g => g.f(kr(0, 0, 70), '=#ffffff') + g.f(kr(0, 0, 66), '=' + BLAU) + g.t(frauKind(g, '#fff', .56), 0, -29) + g.f('M-66 -2.500H66V2.500H-66Z', '=#ffffff') + g.t(velo(g, '#fff', .74), 0, 30),
  267: g => g.f(kr(0, 0, 70), '=#ffffff') + g.f(kr(0, 0, 66), '=' + ROT) + g.f(rr(-49, -12, 98, 24, 1), '=#ffffff'),
  254: g => g.f(kr(0, 0, 70), '=#ffffff') + g.f(kr(0, 0, 66), '=' + ROT) + g.f(kr(0, 0, 50), '=#ffffff') + g.t(velo(g, '#1d1a22', .84), 0, 2),
};
const verkehrszeichen = bild('verkehrszeichen', 'Wichtige Verkehrszeichen', [800, 600], g => {
  const N = [['Halt! Vorfahrt gewähren', 206], ['Vorfahrt gewähren', 205], ['Vorfahrtstraße', 306], ['Vorfahrt', 301], ['Fußgängerüberweg', 350], ['Radweg', 237], ['Gehweg', 239], ['Gemeinsamer Geh- und Radweg', 240], ['Verbot der Einfahrt', 267], ['Verbot für Radverkehr', 254]], teile = {};
  let s = g.karte(['#dff4fb', '#aadcf0'], g.wolke(20, 236, .55) + g.wolke(300, 262, .42) + g.wolke(620, 240, .6) + g.f('M0 268Q220 236 430 262T800 250V320H0Z', ['#b5e29a', '#8fd07f']) + g.f('M0 288H800V600H0Z', ['#cfeefa', '#a3d8ee']) + g.f('M0 566Q220 540 430 562T800 552V600H0Z', ['#a5dc93', '#6cbf68']));
  N.forEach(([n, z], i) => {
    const x = 80 + (i % 5) * 160, y = i < 5 ? 100 : 390, b = i < 5 ? 284 : 578; teile[n] = [x, y + 130];
    s += g.boden(x + 2, b, 34, 6, .3) + g.k(rr(x - 6, y - 30, 12, b - y + 28, 3), METALL, { s: [4, 0], l: [2, 0] }) + g.t(`<g transform="translate(3 6)" opacity=".18">${zeichen[z](g).replace(/fill="(#[^"]+)"/g, 'fill="#2b2140"').replace(/<text[\s\S]*?<\/text>/, '')}</g>` + zeichen[z](g), x, y);
  });
  return { svg: s, teile };
});

export default { fahrrad, bruecken, verkehrszeichen };
export { zeichen };
