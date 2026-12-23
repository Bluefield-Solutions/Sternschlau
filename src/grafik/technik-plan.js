// Ortsplan, Kartenzeichen, Höhenlinien, Straßenkreuzung
import { F, R, bild, pol, kr, el, rr, eck, glatt, kurve, band, stern, linie, reihe, hell, dunkel, mix, rad, P, zufall, gras } from './technik-lib.js';
import { zeichen } from './technik-verkehr.js';
const METALL = ['#f3f6fb', '#98a5ba'], DUNKEL = ['#5a5468', '#2b2140'];

const ortsplan = bild('ortsplan', 'Ortsplan mit Planquadraten', [800, 640], g => {
  const z = zufall(21), X0 = 46, Y0 = 46, B = 720, H = 560, q = B / 4, h = H / 4;
  let s = g.karte(['#fffaf0', '#ffe9c9']) + `<path d="${rr(X0 + 3, Y0 + 7, B, H, 14)}" fill="${F.tinte}" opacity=".14"/>`;
  const rahmen = rr(X0, Y0, B, H, 14); let k = `<path d="${rahmen}" fill="#f7ead0"/>`;
  // Grünflächen, Wald, Fluss
  k += g.f('M30 30H206Q226 84 198 134T112 176Q70 184 30 174Z', ['#8ed07c', '#5fb45c']) + g.f(rr(420, 470, 164, 124, 22), ['#c9ecb2', '#a5dc93']);
  k += g.f('M560 30H790V210Q700 196 640 150T560 30Z', ['#d5efc0', '#b5e29a']);
  const fl = [[246, 660], [258, 560], [300, 474], [376, 408], [470, 378], [560, 362], [660, 320], [720, 250], [800, 210]];
  k += g.l(kurve(fl), '#e6d3ab', 62) + g.l(kurve(fl), '#3f9fd6', 50) + g.l(kurve(fl), '#7fd0ee', 38) + g.l('M262 584q6 -30 26 -52M452 386q30 -10 60 -12M640 328q24 -14 40 -34', '#fff', 4, 'opacity=".75"');
  // Straßen
  const str = ['M40 246H480Q560 246 620 226T790 128', 'M334 40V246Q334 330 366 420T400 610', 'M334 246Q240 250 190 290T40 336', 'M560 40V240', 'M800 524H676Q640 524 640 560V620', 'M650 520V400L640 360'];
  const S2 = [str[0], str[1], str[2], str[3], str[4]];
  k += S2.map(d => g.l(d, '#d9bf92', 34)).join('') + S2.map(d => g.l(d, '#ffffff', 27)).join('') + S2.map(d => `<path d="${d}" fill="none" stroke="#e6d3ab" stroke-width="2.500" stroke-dasharray="12 10"/>`).join('');
  // Brücke über den Fluss (Straße Nord-Süd)
  k += g.t(g.k(rr(-23, -43, 46, 86, 5), ['#e3b179', '#a86f3f'], { s: [4, 3], innen: g.l(reihe(9, i => `M-26 ${-36 + i * 9}H26`), '#7a4e2e', 2, 'opacity=".55"') }) + g.k(rr(-28, -47, 8, 94, 4), ['#c98f55', '#7a4e2e'], { s: [2, 2], l: [1, 1] }) + g.k(rr(20, -47, 8, 94, 4), ['#c98f55', '#7a4e2e'], { s: [2, 2], l: [1, 1] }), 363, 414, 1, -15);
  // Häuserblöcke
  const haus = (x, y, b, t, f) => g.k(rr(x, y, b, t, 3), '=' + f, { s: [3, 4], so: .16 }) + g.f(`M${x} ${y}H${x + b}L${x + b - t / 2} ${y + t / 2}H${x + t / 2}Z`, '=#fff', 'opacity=".22"') + g.l(`M${x} ${y}L${x + t / 2} ${y + t / 2}H${x + b - t / 2}L${x + b} ${y}M${x} ${y + t}L${x + t / 2} ${y + t / 2}M${x + b} ${y + t}L${x + b - t / 2} ${y + t / 2}`, dunkel(f, .35), 1.6, 'opacity=".6"');
  const C = ['#e98a72', '#e8a36a', '#d9765f', '#eab07c'];
  k += [[362, 194, 34, 26], [414, 196, 40, 26], [462, 196, 34, 26], [66, 270, 40, 26], [114, 268, 36, 26], [366, 60, 34, 26], [366, 94, 34, 26], [430, 268, 40, 26], [480, 268, 40, 26], [378, 270, 36, 24], [430, 304, 40, 24], [590, 262, 34, 24], [590, 180, 32, 26], [700, 420, 36, 26], [700, 456, 36, 26], [470, 428, 40, 26], [524, 428, 40, 26], [60, 470, 40, 26], [60, 508, 40, 26], [60, 546, 40, 26], [116, 474, 40, 26], [170, 540, 40, 26], [170, 500, 40, 26], [596, 410, 40, 26], [596, 446, 40, 26], [480, 304, 40, 24], [700, 556, 40, 26], [744, 556, 34, 26], [596, 500, 34, 26], [746, 420, 34, 26]].map((a, i) => haus(...a, C[i % 4])).join('');
  // Wald
  for (let r = 0; r < 4; r++) for (let i = 0; i < [5, 4, 4, 2][r]; i++) k += (r + i) % 2 ? g.tanne(66 + i * 34 + (r % 2) * 14, 86 + r * 32, .36) : g.baum(66 + i * 34 + (r % 2) * 14, 86 + r * 32, .36, '#4aa553');
  // Bahnlinie und Bahnhof
  k += g.l('M590 40Q640 130 700 158T800 176', '#4f4a5c', 13) + `<path d="M590 40Q640 130 700 158T800 176" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="14 12"/>`;
  k += g.t(g.boden(0, 30, 56, 7, .3) + g.k(rr(-52, -12, 104, 42, 3), ['#fff3dc', '#e6cfa6'], { s: [4, 4] }) + g.k(eck([[-60, -10], [-46, -32], [46, -32], [60, -10]], 4), ['#ff7a6e', '#c53a30'], { s: [2, 4] }) + g.k(rr(-20, -40, 40, 70, 3), ['#fffaf0', '#ecd9bb'], { s: [4, 3] }) + g.k(eck([[-26, -38], [0, -60], [26, -38]], 4), ['#ff7a6e', '#c53a30'], { s: [2, 3] }) + g.k(kr(0, -20, 11), ['#fff', '#dbe7f2'], { s: [1, 1] }) + g.l('M0 -27V-20L5 -17', F.tinte, 2.4) + g.k('M-10 30V12a10 10 0 0 1 20 0V30Z', '#8a5a3b', { s: [1, 1] }) + g.f(rr(-44, 4, 14, 16, 2) + rr(30, 4, 14, 16, 2), '=#6fb7d6'), 700, 112, .92);
  // Kirche
  k += g.t(g.boden(0, 34, 50, 7, .3) + g.k(rr(-14, -8, 60, 42, 3), ['#fffaf0', '#ecd9bb'], { s: [4, 4] }) + g.k(eck([[-18, -4], [-8, -28], [40, -28], [52, -4]], 4), ['#e8765f', '#b84a38'], { s: [2, 3] }) + g.k(rr(-42, -36, 30, 70, 2), ['#fffdf6', '#ecd9bb'], { s: [4, 3] }) + g.k(eck([[-47, -34], [-27, -76], [-7, -34]], 3), ['#4a7fa8', '#2f5478'], { s: [3, 3] }) + g.l('M-27 -90V-74M-33 -84H-21', '#c98f2e', 4) + g.f('M-33 -14a6 6 0 0 1 12 0v12h-12ZM4 6a6 6 0 0 1 12 0v14H4ZM24 6a6 6 0 0 1 12 0v14H24Z', '=#6fb7d6'), 270, 134, .84);
  // Rathaus
  k += g.t(g.boden(0, 36, 54, 7, .3) + g.k(eck([[-48, 34], [-48, -16], [48, -16], [48, 34]], 3), ['#ffd98a', '#e9ae4a'], { s: [4, 4] }) + g.k(eck([[-54, -14], [-40, -36], [40, -36], [54, -14]], 4), ['#d9583f', '#a83a2f'], { s: [2, 3] }) + g.k(rr(-13, -50, 26, 40, 2), ['#ffe7b0', '#f0bd5c'], { s: [3, 2] }) + g.k(eck([[-18, -48], [0, -74], [18, -48]], 3), ['#d9583f', '#a83a2f'], { s: [2, 3] }) + g.k(kr(0, -34, 8), ['#fff', '#dbe7f2'], { s: [1, 1], l: [1, 1] }) + g.l('M0 -39V-34L4 -32', F.tinte, 2) + g.f('M-10 34V18a10 10 0 0 1 20 0V34Z', '=#8a5a3b') + g.f(rr(-40, -6, 11, 14, 2) + rr(-24, -6, 11, 14, 2) + rr(13, -6, 11, 14, 2) + rr(29, -6, 11, 14, 2) + rr(-40, 14, 11, 14, 2) + rr(29, 14, 11, 14, 2), '=#fffbe9') + g.l('M36 -36V-62', '#8a5a3b', 2.5) + g.f('M37 -62H56V-55H37Z', '=#fff') + g.f('M37 -55H56V-48H37Z', '=#3b8fd6'), 478, 138, 1);
  // Schule
  k += g.t(g.boden(0, 34, 64, 7, .3) + g.k(rr(-60, -20, 120, 52, 3), ['#ffb27a', '#e8874a'], { s: [4, 5] }) + g.k(rr(-64, -28, 128, 13, 4), ['#c2356e', '#8f2350'], { s: [2, 3], l: [1, 1] }) + g.k(eck([[-24, -26], [0, -46], [24, -26], [24, 32], [-24, 32]], 3), ['#ffc592', '#f09a5c'], { s: [3, 4] }) + g.f(rr(-52, -8, 12, 13, 2) + rr(-36, -8, 9, 13, 2) + rr(27, -8, 9, 13, 2) + rr(41, -8, 12, 13, 2) + rr(-52, 12, 12, 13, 2) + rr(-36, 12, 9, 13, 2) + rr(27, 12, 9, 13, 2) + rr(41, 12, 12, 13, 2), '=#dff3fb') + g.k(rr(-10, 10, 20, 22, 2), '#1b8f9c', { s: [1, 1] }) + g.k(rr(-13, -14, 26, 17, 3), ['#2f7a5c', '#1c5540'], { s: [1, 2], l: [1, 1] }) + g.l('M-7 -8H2M-7 -3H7', '#fff', 2), 126, 410, .9);
  // Spielplatz: Rutsche, Schaukel, Sandkasten
  k += g.t(g.boden(-4, 30, 60, 7, .22) + g.l('M-46 28L-36 -16L-26 28M10 28L4 -16L-8 28M-36 -16H4', '#8a5a3b', 5) + g.l('M-24 -14V10M-10 -14V10', '#6a7892', 2) + g.k(rr(-28, 8, 22, 6, 3), F.mohn, { s: [1, 1], l: [1, 1] }) + g.l('M26 28V-14H40V28M26 0H40M26 14H40', '#3b8fd6', 4.5) + g.l('M40 -14C58 -8 56 22 76 26', '#c98f1c', 10) + g.l('M40 -15C58 -9 56 21 76 25', '#ffd35c', 6), 492, 532, 1) + g.k(el(470, 578, 28, 9), ['#ffe7b0', '#e9c179'], { s: [2, 2] });
  // Planquadrate
  let gl = ''; for (let i = 1; i < 4; i++) gl += `M${X0 + i * q} ${Y0}V${Y0 + H}M${X0} ${Y0 + i * h}H${X0 + B}`;
  k += `<path d="${gl}" fill="none" stroke="#c2356e" stroke-width="2.500" opacity=".6"/>`;
  s += `<g clip-path="${g.clip(rahmen)}">${k}</g><path d="${rahmen}" fill="none" stroke="#c2356e" stroke-width="4"/>`;
  const txt = (t, x, y) => `<circle cx="${x}" cy="${y}" r="15.500" fill="#c2356e"/><text data-ok="1" x="${x}" y="${y + 7}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="20" fill="#fff">${t}</text>`;
  'ABCD'.split('').forEach((t, i) => { s += txt(t, X0 + (i + .5) * q, 23) + txt(t, X0 + (i + .5) * q, 623); });
  '1234'.split('').forEach((t, i) => { s += txt(t, 22, Y0 + (i + .5) * h) + txt(t, 784 - .5, Y0 + (i + .5) * h); });
  return { svg: s, teile: { 'Kirche': [282, 146, 290, 214], 'Schule': [150, 414, 214, 376], 'Rathaus': [496, 148, 546, 90], 'Spielplatz': [520, 540, 550, 584], 'Bahnhof': [670, 118, 610, 162], 'Fluss': [560, 362], 'Wald': [110, 110], 'Brücke': [363, 414, 420, 440] } };
});

const kartenzeichen = bild('kartenzeichen', 'Kartenzeichen', [800, 560], g => {
  const N = ['Kirche', 'Burg', 'Laubwald', 'Nadelwald', 'Wiese', 'Bahnlinie', 'Autobahn', 'Gewässer'], teile = {}, T = F.tinte;
  let s = g.karte(['#fff6e6', '#ffdcae']);
  const Z = {
    'Kirche': g => g.f('M0 0H172V208H0Z', '=#fdf3dc') + g.f(kr(86, 116, 26), '=' + T) + g.l('M86 90V34M66 54H106', T, 11, 'stroke-linecap="butt"'),
    'Burg': g => g.f('M0 0H172V208H0Z', '=#fdf3dc') + g.f('M48 146V60H62V74H78V44H94V74H110V60H124V146H98V122A12 12 0 0 0 74 122V146Z', '=' + T),
    'Laubwald': g => g.f('M0 0H172V208H0Z', '=#a9dc97') + [[46, 50], [120, 44], [84, 92], [138, 104], [36, 116], [96, 148]].map(([x, y]) => g.f(kr(x, y - 6, 15), '=#2f8f4e') + g.l(`M${x} ${y + 8}V${y + 20}M${x - 9} ${y + 20}H${x + 9}`, '#2f8f4e', 4)).join(''),
    'Nadelwald': g => g.f('M0 0H172V208H0Z', '=#86c9a0') + [[46, 58], [120, 50], [84, 98], [138, 112], [36, 124], [96, 156]].map(([x, y]) => g.f(eck([[x - 15, y + 6], [x, y - 28], [x + 15, y + 6]], 2), '=#14674a') + g.l(`M${x} ${y + 6}V${y + 14}`, '#14674a', 4.5)).join(''),
    'Wiese': g => g.f('M0 0H172V208H0Z', '=#d3efb4') + [[40, 48], [104, 40], [140, 84], [66, 92], [28, 136], [112, 136]].map(([x, y]) => g.l(`M${x - 7} ${y}V${y + 16}M${x} ${y - 5}V${y + 16}M${x + 7} ${y}V${y + 16}`, '#5fae4a', 3.6)).join(''),
    'Bahnlinie': g => { const d = 'M-10 172C50 160 60 110 92 90S150 60 184 24'; return g.f('M0 0H172V208H0Z', '=#fdf3dc') + g.l(d, T, 17, 'stroke-linecap="butt"') + `<path d="${d}" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="21 19" stroke-dashoffset="6"/>`; },
    'Autobahn': g => { const d = 'M-10 40C40 60 60 100 96 112S160 130 186 174'; return g.f('M0 0H172V208H0Z', '=#fdf3dc') + g.l(d, '#b52a24', 30) + g.l(d, '#ffb52e', 23) + g.l(d, '#b52a24', 3.5); },
    'Gewässer': g => g.f('M0 0H172V208H0Z', '=#fdf3dc') + g.l('M-10 34C24 38 40 52 56 78M112 140C130 160 140 178 186 182', '#2f86c4', 13) + g.f('M40 92C44 62 82 54 110 66S142 104 130 130S76 156 54 138S36 114 40 92Z', '=#5cb8e6') + `<path d="M40 92C44 62 82 54 110 66S142 104 130 130S76 156 54 138S36 114 40 92Z" fill="none" stroke="#2f86c4" stroke-width="4"/>` + g.l('M66 96q8 -6 16 0t16 0M78 118q8 -6 16 0t16 0', '#fff', 3.6),
  };
  N.forEach((n, i) => {
    const x = 24 + (i % 4) * 192, y = 24 + Math.floor(i / 4) * 264, d = rr(0, 0, 176, 248, 20);
    s += g.t(`<path d="${d}" transform="translate(3 7)" fill="${F.tinte}" opacity=".14"/><path d="${d}" fill="${g.lin(['#ffffff', '#f6ead6'])}"/><g transform="translate(10 10)"><g clip-path="${g.clip(rr(0, 0, 156, 178, 12))}">${g.t(Z[n](g), -8, 0)}</g><path d="${rr(0, 0, 156, 178, 12)}" fill="none" stroke="#d9bf92" stroke-width="3"/></g>`, x, y);
    teile[n] = [x + 88, y + 218];
  });
  return { svg: s, teile };
});

const hoehenlinien = bild('hoehenlinien', 'Vom Berg zur Höhenlinie', [800, 640], g => {
  // Profil: links flach, rechts steil
  const L = [[60, 0], [180, 34], [285, 78], [370, 124], [430, 168], [474, 214], [506, 246]], Rr = [[506, 246], [540, 222], [566, 172], [586, 126], [608, 80], [636, 34], [676, 0]], y0 = 330;
  const ein = (p, h) => { for (let i = 0; i < p.length - 1; i++) { const [a, b] = [p[i], p[i + 1]]; if ((h - a[1]) * (h - b[1]) <= 0) return a[0] + (b[0] - a[0]) * (h - a[1]) / (b[1] - a[1]); } };
  const ST = [0, 48, 96, 144, 192], FA = ['#8fd07f', '#cfe07a', '#ffd766', '#f0a45c', '#c9744a'];
  let s = g.karte(['#dcf3fb', '#b2e0f0'], g.wolke(60, 40, .7) + g.wolke(620, 34, .6));
  const prof = kurve([...L, ...Rr.slice(1)].map(([x, h]) => [x, y0 - h])) + `L676 ${y0}H60Z`;
  // Tal mit Bach und Häusern links und rechts
  s += g.f(`M-10 ${y0 - 8}H810V356H-10Z`, ['#8fd07f', '#5bb85a']);
  s += g.k(prof, '=' + FA[0], { s: [9, 6], innen: ST.slice(1).map((h, i) => `<path d="M0 ${y0 - h}H800V0H0Z" fill="${FA[i + 1]}"/>`).join('') + ST.slice(1).map(h => `<path d="M0 ${y0 - h}H800" stroke="#8a4a2e" stroke-width="3" stroke-dasharray="9 7" opacity=".85"/>`).join('') });
  s += g.l('M506 84V52', '#8a5a3b', 4) + g.l('M496 62H516', '#8a5a3b', 4);
  s += g.tanne(120, 312, .3) + g.tanne(150, 304, .32) + g.tanne(212, 288, .3) + g.tanne(240, 278, .3) + g.tanne(182, 298, .26);
  s += g.t(g.k(rr(-13, -16, 26, 16, 2), ['#fffaf0', '#e8d5b8'], { s: [2, 2] }) + g.k(eck([[-17, -14], [0, -28], [17, -14]], 2), '#d9583f', { s: [1, 2], l: [1, 1] }), 720, 338) + g.t(g.k(rr(-13, -16, 26, 16, 2), ['#fffaf0', '#e8d5b8'], { s: [2, 2] }) + g.k(eck([[-17, -14], [0, -28], [17, -14]], 2), '#d9583f', { s: [1, 2], l: [1, 1] }), 752, 344, .9) + g.baum(782, 342, .3);
  // Kartenbild
  const yc = 494, kx = 34, d0 = rr(kx, 372, 732, 248, 16); let k = `<path d="${d0}" fill="#b9e3a4"/>`;
  const ring = i => { const h = ST[i], a = ein(L, h || .001), b = ein(Rr, h || .001), hb = [112, 88, 66, 44, 23][i], m = a + (b - a) * .60; return glatt([[a, yc + 3], [a + (m - a) * .30, yc - hb * .66], [m - 6, yc - hb], [b - (b - m) * .28, yc - hb * .70], [b, yc - 2], [b - (b - m) * .24, yc + hb * .74], [m, yc + hb * .98], [a + (m - a) * .34, yc + hb * .72]]); };
  ST.forEach((h, i) => { k += `<path d="${ring(i)}" fill="${FA[i]}" stroke="#8a4a2e" stroke-width="${i ? 3 : 3}"/>`; });
  k += g.f(eck([[506, yc - 9], [515, yc + 7], [497, yc + 7]], 1), '=' + F.tinte);
  k += g.l('M700 366Q716 420 708 480T730 630', '#3f9fd6', 8) + g.f(rr(724, 420, 13, 13, 1) + rr(742, 444, 13, 13, 1), '=#a83a2f');
  s += `<path d="${d0}" transform="translate(3 6)" fill="${F.tinte}" opacity=".15"/><g clip-path="${g.clip(d0)}">${k}</g><path d="${d0}" fill="none" stroke="#fff" stroke-width="6"/>`;
  // Lotlinien
  ST.forEach((h, i) => { [[L, 1], [Rr, 0]].forEach(([p]) => { const x = ein(p, h || .001); s += `<path d="M${R(x)} ${R(y0 - h)}V${yc}" stroke="${F.tinte}" stroke-width="1.800" stroke-dasharray="3 6" opacity=".55"/><circle cx="${R(x)}" cy="${yc}" r="3.200" fill="${F.tinte}"/>`; }); });
  s += `<path d="M506 ${y0 - 246}V${yc - 6}" stroke="${F.tinte}" stroke-width="1.800" stroke-dasharray="3 6" opacity=".55"/>`;
  return { svg: s, teile: { 'Gipfel': [506, 86, 420, 50], 'steiler Hang': [588, 206, 668, 176], 'flacher Hang': [262, 262, 214, 196], 'Höhenlinie': [213, 496, 128, 470], 'Tal': [738, 338, 748, 262] } };
});

// ---- Straßenkreuzung, isometrisch ----
const strasse = bild('strasse', 'An der Straßenkreuzung', [800, 640], g => {
  const cx = 400, cy = 318, a = 24, b = 13.2, zz = 26, I = (u, v, h = 0) => [cx + (u - v) * a, cy + (u + v) * b - h * zz], pf = (p, r = 0) => eck(p.map(q => I(...q)), r), W = 3, HZ = .3;
  const boden = (inh, u = 0, v = 0, s = 1, w = 0) => { const [e, f] = I(u, v, HZ); return `<g transform="matrix(${R(a * s * 10) / 1000} ${R(b * s * 10) / 1000} ${R(-a * s * 10) / 1000} ${R(b * s * 10) / 1000} ${R(e)} ${R(f)})${w ? ` rotate(${w})` : ''}">${inh}</g>`; }; // malt auf den Boden, 100 Einheiten = 1 Feld·s
  const kasten = (u0, v0, h0, u1, v1, h1, f, r = 0, ein = 0) => { const o = [[u0 + ein, v0 + ein, h1], [u1 - ein, v0 + ein, h1], [u1 - ein, v1 - ein, h1], [u0 + ein, v1 - ein, h1]]; return g.f(pf([[u0, v1, h0], [u1, v1, h0], o[2], o[3]], r), '=' + f) + g.f(pf([[u1, v0, h0], [u1, v1, h0], o[2], o[1]], r), '=' + dunkel(f, .24)) + g.f(pf(o, r), '=' + hell(f, .26)); };
  let s = g.karte(['#8d97aa', '#6f7a90']);
  // Blöcke mit abgerundeter Ecke: Linie im Abstand o vom Fahrbahnrand
  const RC = 3.4, rand = (su, sv, o, h) => { const r = Math.max(0, RC - o), m = W + RC, p = [[su * 40, sv * (W + o), h]]; if (r > .05) for (let i = 0; i <= 10; i++) { const w = i * 9; p.push([su * (m - r * Math.sin(rad(w))), sv * (m - r * Math.cos(rad(w))), h]); } else p.push([su * (W + o), sv * (W + o), h]); p.push([su * (W + o), sv * 40, h]); return p; };
  const flaeche = (su, sv, o, f, h = HZ) => g.f(linie([...rand(su, sv, o, h), [su * 40, sv * 40, h]].map(q => I(...q))) + 'Z', f);
  const Q = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  // Fahrbahnmarkierungen
  const strich = (u0, v0, u1, v1, f = '#ffffff', o = .95) => g.f(pf([[u0, v0], [u1, v0], [u1, v1], [u0, v1]]), '=' + f, `opacity="${o}"`);
  let m = ''; for (let i = 0; i < 9; i++) { const p = 7.4 + i * 1.7; m += strich(p, -.08, p + .95, .08) + strich(-p - .95, -.08, -p, .08) + strich(-.08, -p - .95, .08, -p); if (p > 11) m += strich(-.08, p, .08, p + .95); }
  m += strich(6.5, -W + .15, 6.85, -.1) + strich(-6.85, .1, -6.5, W - .15) + strich(-W + .15, -6.85, -.1, -6.5);
  for (const S of [1, -1]) for (let i = 0; i < 6; i++) { const v = -2.85 + i * 1.02; m += strich(S * 4.0, v, S * 4.0 + .18, v + .6) + strich(S * 5.7, v, S * 5.7 + .18, v + .6); }
  for (let i = 0; i < 6; i++) { const u = -2.85 + i * 1.02; m += strich(u, -4.18, u + .6, -4) + strich(u, -5.88, u + .6, -5.7); }
  for (let i = 0; i < 6; i++) m += strich(-2.86 + i * 1.02, 7.0, -2.24 + i * 1.02, 9.6);
  s += m;
  Q.forEach(([su, sv]) => {
    s += g.f(linie([...rand(su, sv, 0, 0), ...rand(su, sv, 0, HZ).reverse()].map(q => I(...q))) + 'Z', '=#8b8a92');
    s += flaeche(su, sv, 0, '=#dfe2e8') + flaeche(su, sv, .42, '=#cf6b52') + flaeche(su, sv, 1.75, '=#ffffff') + flaeche(su, sv, 1.86, ['#f7ead2', '#ecd9b8']) + flaeche(su, sv, 4.3, ['#9bd888', '#6cc067']);
    // Platten auf dem Gehweg
    let pl = ''; for (let i = 0; i < 16; i++) { const p = 5 + i * 1.22; if (p > 6.2) pl += linie([I(su * p, sv * (W + 1.86), HZ), I(su * p, sv * (W + 4.3), HZ)]) + linie([I(su * (W + 1.86), sv * p, HZ), I(su * (W + 4.3), sv * p, HZ)]); }
    pl += linie(rand(su, sv, 3.08, HZ).map(q => I(...q))); s += g.l(pl, '#cdb68d', 1.4, 'opacity=".9"');
  });
  // Radzeichen auf dem Radweg
  const velo = `<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="-27" cy="12" r="18"/><circle cx="27" cy="12" r="18"/><path d="M-27 12L-13 -14H15L-3 12H-27M-3 12L-17 -23M27 12L13 -24M-25 -24H-9M13 -24Q15 -31 22 -30"/></g>`;
  s += boden(velo, 10.4, 4.1, 1.35, 0) + boden(velo, -9.8, 4.1, 1.35, 0) + boden(velo, 4.1, -10.4, 1.35, -90) + boden(velo, -4.1, 11.6, 1.35, -90);
  // Häuser
  const haus = (u0, v0, u1, v1, h, rh, f, dach, laden) => { const vm = (v0 + v1) / 2; let o = kasten(u0, v0, HZ, u1, v1, h, f);
    o += g.f(pf([[u1, v0, h], [u1, v1, h], [u1, vm, h + rh]]), '=' + dunkel(f, .24));
    const nu = Math.round((u1 - u0) / 1.5), nv = Math.round((v1 - v0) / 1.6), et = Math.floor((h - 1) / 1.9);
    for (let e = 0; e < et; e++) { const y = 1.1 + e * 1.9; for (let i = 0; i < nu; i++) { const u = u0 + .45 + i * (u1 - u0 - .2) / nu; if (!e && laden && i === 1) { o += g.f(pf([[u, v1, HZ], [u + .85, v1, HZ], [u + .85, v1, 2.1], [u, v1, 2.1]], 2), '=#8a5a3b'); continue; } o += g.f(pf([[u, v1, y], [u + .85, v1, y], [u + .85, v1, y + 1.1], [u, v1, y + 1.1]], 2), '=#fff6cf'); } for (let i = 0; i < nv; i++) { const v = v0 + .45 + i * (v1 - v0 - .2) / nv; o += g.f(pf([[u1, v, y], [u1, v + .85, y], [u1, v + .85, y + 1.1], [u1, v, y + 1.1]], 2), '=#f5d98c'); } }
    o += g.f(pf([[u0 - .3, v1 + .4, h - .25], [u1 + .3, v1 + .4, h - .25], [u1 + .3, vm, h + rh + .1], [u0 - .3, vm, h + rh + .1]], 3), [hell(dach, .18), dunkel(dach, .1)]) + g.f(pf([[u1 + .3, v1 + .4, h - .25], [u1 + .3, vm, h + rh + .1], [u1 + .3, v0 - .4, h - .25], [u1 + .3, v0 - .15, h - .28], [u1 + .3, vm, h + rh - .25], [u1 + .3, v1 + .1, h - .28]]), '=' + dunkel(dach, .3)); return o; };
  const bm = (u, v, k = .6, c) => { const p = I(u, v, HZ); return g.baum(p[0], p[1], k, c); };
  s += haus(-20, -11.8, -14, -8, 5.2, 2, '#ffe0a8', '#d9583f') + haus(-12.6, -12.2, -7.9, -8, 5.8, 2.1, '#ffb9a0', '#7a5aa0', 1) + haus(-12, -19, -8, -13.4, 5.2, 2, '#bfe3ea', '#d9583f');
  s += bm(-8.6, -14.6, .4) + haus(9.4, -13.4, 15, -8.6, 4.6, 1.9, '#fff0cf', '#1b8f9c', 1) + bm(8.4, -7.900, .62) + bm(8.6, -10.6, .5, '#6cc067') + bm(12.4, -7.9, .55);
  s += haus(-16, 8.4, -10.5, 13, 4.6, 1.9, '#ffd0b0', '#c2356e', 1) + bm(-8.8, 8.2, .6) + bm(-8.4, 11, .52, '#6cc067');
  // Autos
  const auto = (u, v, dir, f, l = 3.5, w = 1.7) => { // dir 0:+u 1:-u 2:+v 3:-v
    const laengs = dir < 2, U = laengs ? l / 2 : w / 2, V = laengs ? w / 2 : l / 2, vorn = dir === 0 || dir === 2, Kx = (p, q, h) => laengs ? [u + p, v + q, h] : [u + q, v + p, h]; let o = '';
    o += `<path d="${pf([[u - U, v - V + .1], [u + U + .15, v - V + .1], [u + U + .15, v + V + .25], [u - U, v + V + .25]], 8)}" fill="${F.tinte}" opacity=".28"/>`;
    // Räder (sichtbare Seiten)
    const rads = laengs ? [[-1.05, V], [1.05, V]].map(([p, q]) => I(u + p, v + q, .32)) : [[U, -1.05], [U, 1.05]].map(([p, q]) => I(u + p, v + q, .32));
    o += kasten(u - U, v - V, .28, u + U, v + V, 1.08, f, 4, .06);
    const sh = vorn ? -.25 : .25, L2 = l * .29, w2 = w / 2 - .08; const c = laengs ? [u + sh - L2, v - w2, u + sh + L2, v + w2] : [u - w2, v + sh - L2, u + w2, v + sh + L2];
    o += kasten(c[0], c[1], 1.05, c[2], c[3], 1.78, f, 4, .2) ;
    const fen = (p) => g.f(pf(p, 2), '=#d5f0fa'); const E = .05, q = .2;
    // Fenster auf +v- und +u-Seite
    o += fen([[c[0] + .16, c[3] - .02, 1.12], [c[2] - .16, c[3] - .02, 1.12], [c[2] - q - .1, c[3] - q * .9, 1.68], [c[0] + q + .1, c[3] - q * .9, 1.68]]) + g.f(pf([[c[2] - .02, c[1] + .16, 1.12], [c[2] - .02, c[3] - .16, 1.12], [c[2] - q * .9, c[3] - q - .1, 1.68], [c[2] - q * .9, c[1] + q + .1, 1.68]], 2), '=#a9d6e8');
    if (laengs) o += g.l(linie([I(u + sh, c[3] - .02, 1.12), I(u + sh, c[3] - q, 1.7)]), hell(f, .1), 3); else o += g.l(linie([I(c[2] - .02, v + sh, 1.12), I(c[2] - q, v + sh, 1.7)]), dunkel(f, .24), 3);
    o += rads.map(p => { const w = laengs ? 29 : -29; return `<ellipse cx="${R(p[0])}" cy="${R(p[1])}" rx="8" ry="10" fill="#2b2140" transform="skewY(0) rotate(${laengs ? 12 : -12} ${R(p[0])} ${R(p[1])})"/><ellipse cx="${R(p[0])}" cy="${R(p[1])}" rx="3.600" ry="5" fill="#cfd8e6" transform="rotate(${laengs ? 12 : -12} ${R(p[0])} ${R(p[1])})"/>`; }).join('');
    // Lichter
    const lf = vorn ? '#fff6c0' : '#d3202c', licht = laengs ? [[u + U, v - V + .32, .75], [u + U, v + V - .32, .75]] : [[u - U + .32, v + V, .75], [u + U - .32, v + V, .75]];
    o += licht.map(p => { const e = I(...p); return `<ellipse cx="${R(e[0])}" cy="${R(e[1])}" rx="3.600" ry="4.600" fill="${lf}"/>`; }).join(''); return o; };
  s += auto(-8.6, -1.5, 1, '#3b8fd6') + auto(-11.4, 1.5, 0, '#ffc233') + auto(-1.5, -9, 2, '#5bb85a');
  s += auto(8.9, -1.5, 1, '#ff5a4f') + auto(1.5, 12.1, 3, '#8a5fc0');
  // Ampeln: Mast, Kopf zeigt zum wartenden Verkehr
  const ampel = (u, v, seite, an) => { const p = I(u, v, HZ), k = seite ? -1 : 1, li = ['#ff4338', '#ffc233', '#35c65a']; let o = g.boden(p[0] + 4, p[1] + 1, 16, 5, .4) + g.k(rr(p[0] - 3.500, p[1] - 112, 7, 114, 3), ['#aab6c9', '#4f5d78'], { s: [2, 0], l: [1, 0] });
    o += `<g transform="translate(${R(p[0])} ${R(p[1] - 126)}) skewY(${k * -20})">` + g.k(rr(-14, -34, 28, 70, 8), ['#4a4458', '#1f1930'], { s: [2, 3], l: [1.5, 1.5], lo: .3 }) + li.map((c, i) => `<circle cx="0" cy="${-21 + i * 21.500}" r="8" fill="${i === an ? c : mix(c, '#1f1930', .72)}"/>` + (i === an ? `<circle cx="-2.500" cy="${-24 + i * 21.500}" r="2.400" fill="#fff" opacity=".8"/>` + g.schein(0, -21 + i * 21.5, 19, c, .55) : '')).join('') + '</g>'; return o; };
  s += ampel(-3.7, -6.7, 1, 2) + ampel(6.7, -3.7, 0, 0);
  // Schild am Zebrastreifen
  { const p = I(-3.75, 6.3, HZ); s += g.k(rr(p[0] - 2.500, p[1] - 92, 5, 94, 2), ['#dfe6f0', '#7f8ba1'], { s: [2, 0], l: [1, 0] }) + g.t(zeichen[350](g), p[0], p[1] - 104, .3); }
  // Kinder
  const kind = (u, v, h, f, ho, haar, ranzen) => { const p = I(u, v, h); return g.t(g.boden(2, 1, 13, 4, .35) + g.l('M-4 -2V-16M5 -2V-16', ho, 6) + g.k(rr(-9, -38, 19, 25, 8), f, { s: [2, 3], l: [1.5, 1.5] }) + (ranzen ? g.k(rr(6, -37, 11, 18, 4), ranzen, { s: [1, 2], l: [1, 1] }) : '') + g.l('M-7 -32L-15 -22', hell(f, .1), 5) + g.k(kr(0, -48, 10.5), ['#ffdcc0', '#f0b48c'], { s: [2, 2], l: [1, 1] }) + g.f('M-11 -48C-12 -62 12 -62 11 -47C6 -50 4 -54 1 -55C-3 -52 -8 -51 -11 -48Z', '=' + haar) + `<circle cx="-4.500" cy="-46" r="1.500" fill="${F.tinte}"/><circle cx="3" cy="-45" r="1.500" fill="${F.tinte}"/>` + g.l('M-3 -41.500q2.500 2 4.500 .5', '#a8442f', 1.4), p[0], p[1], .98); };
  s += kind(-.4, 7.9, 0, '#ff5a4f', '#3c4d70', '#8a5a3b', '#ffc233') + kind(1.3, 8.7, 0, '#5bb85a', '#5a5468', '#f0b84a', '#3b8fd6');
  // vorderer Block: Bäume, Bank
  s += bm(9.8, 10.2, .7) + bm(11.6, 12.2, .72, '#6cc067') + bm(8.6, 14.2, .66) + bm(13.6, 8.8, .66, '#4aa553') + kind(9.6, 6.1, HZ, '#ffb52e', '#c2356e', '#5a3b28');
  return { svg: s, teile: { 'Fahrbahn': [400, 312], 'Gehweg': [I(6.6, 6.1)[0] | 0, I(6.1, 6.1)[1] | 0], 'Radweg': [I(12.6, 4.1)[0] | 0, I(12.6, 4.1)[1] | 0], 'Zebrastreifen': [I(-2.2, 9)[0] | 0, I(-2.2, 9)[1] | 0], 'Ampel': [I(6.7, -3.7)[0] | 0, (I(6.7, -3.7)[1] - 134) | 0, 736, 112], 'Bordstein': [I(3.2, 8.4, HZ)[0] | 0, I(3.2, 8.4, HZ)[1] | 0, 330, 586] } };
});

export default { ortsplan, kartenzeichen, hoehenlinien, strasse };
