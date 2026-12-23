// Ernährungspyramide, Noten, Aggregatzustände
import { F, R, bild, pol, kr, el, rr, eck, glatt, kurve, band, stern, linie, reihe, hell, dunkel, mix, rad, P } from './technik-lib.js';

const ernaehrung = bild('ernaehrung', 'Die Ernährungspyramide', [800, 640], g => {
  const X = 430, y0 = 24, hh = 99, w = y => 116 + (y - y0) / (6 * hh) * 590, teile = {};
  const N = [['Süßes und Knabberzeug', '#e8504a'], ['Fette und Öle', '#f0894a'], ['Milch, Käse, Fisch, Fleisch und Eier', '#ffc94a'], ['Getreide und Kartoffeln', '#a9cf5a'], ['Gemüse und Obst', '#62b75c'], ['Getränke', '#4fb3dd']];
  let s = g.karte(['#fffdf5', '#ffe9c4']);
  N.forEach(([n, f], i) => {
    const a = y0 + i * hh + 3, b = a + hh - 6, wa = w(a) / 2, wb = w(b) / 2, d = eck([[X - wa, a, i ? 10 : 34], [X + wa, a, i ? 10 : 34], [X + wb, b, 16], [X - wb, b, 16]]);
    s += `<path d="${d}" transform="translate(3 6)" fill="${F.tinte}" opacity=".12"/>` + g.k(d, [hell(f, .45), hell(f, .05)], { s: [4, 6], so: .1, l: [4, 5], innen: `<ellipse cx="${X}" cy="${b - 6}" rx="${wb - 26}" ry="7" fill="${F.tinte}" opacity=".12"/>` });
    teile[n] = [Math.round(X - (wa + wb) / 2 + 12), Math.round(a + 46), Math.round(X - (wa + wb) / 2 - 52), Math.round(a + 46)];
  });
  const Y = i => y0 + i * hh + 50;
  // Getränke: Wasser und ungesüßter Tee
  const glas = (x, y) => g.t(g.k(eck([[-19, -32], [19, -32], [15, 34], [-15, 34]], 5), ['#ffffff', '#cfeaf7'], { x: 'opacity=".95"', innen: g.f('M-24 -14Q-10 -19 0 -14T24 -14V40H-24Z', ['#a5e1f8', '#3d9fd8']) + g.glanz(-9, 4, 3, 17, 4, .6) }), x, y);
  const flasche = (x, y) => g.t(g.k('M-7 -40H7V-32C7 -26 17 -24 17 -12V28A7 7 0 0 1 10 35H-10A7 7 0 0 1 -17 28V-12C-17 -24 -7 -26 -7 -32Z', ['#c9f0fb', '#58b4dd'], { innen: g.f('M-20 -4H20V16H-20Z', ['#fff', '#dff1fa']) }) + g.k(rr(-8, -44, 16, 9, 3), '#2f7fc0', { s: [1, 2], l: [1, 1] }) + g.tropfen(0, 6, .55), x, y);
  const tee = (x, y) => g.t(g.l('M18 -2C36 -8 38 20 14 18', '#f3f7fb', 6) + g.k('M-24 -10H24C24 14 14 28 0 28S-24 14 -24 -10Z', ['#ffffff', '#d5e3ef']) + g.k(el(0, -10, 24, 7), ['#e9a054', '#b8652a'], { so: .1, lo: .2 }) + g.l('M-8 -22c-5 -7 5 -10 0 -18M7 -22c-5 -7 5 -10 0 -18', '#fff', 4, 'opacity=".9"') + g.k(el(0, 30, 32, 6), ['#fff', '#ccdbe9'], { s: [1, 2], l: [1, 1] }), x, y);
  s += flasche(180, Y(5) + 4) + glas(258, Y(5)) + glas(338, Y(5)) + tee(430, Y(5) + 2) + glas(522, Y(5)) + glas(602, Y(5)) + flasche(680, Y(5) + 4);
  const e = (n, x, i, gr = 74, dy = 0) => g.em(n, x, Y(i) + dy, gr);
  s += e('broccoli', 218, 4, 74) + e('tomato', 304, 4, 70, 2) + e('carrot', 388, 4, 74) + e('leafy-green', 470, 4, 74) + e('red-apple', 556, 4, 72) + e('banana', 640, 4, 72);
  s += e('bread', 270, 3, 74) + e('cooked-rice', 350, 3, 70, 2) + e('potato', 432, 3, 74) + e('pretzel', 512, 3, 72) + e('spaghetti', 592, 3, 70, 2);
  s += e('glass-of-milk', 316, 2, 68) + e('cheese-wedge', 374, 2, 60, 5) + e('egg', 430, 2, 56, 6) + e('fish', 488, 2, 66, 2) + e('cut-of-meat', 550, 2, 62, 4);
  // Öl und Butter
  s += g.t(g.k('M-7 -36H7V-24C7 -18 15 -14 15 -4V26A6 6 0 0 1 9 32H-9A6 6 0 0 1 -15 26V-4C-15 -14 -7 -18 -7 -24Z', ['#ffe680', '#dba51f'], { innen: g.f('M-18 2H18V20H-18Z', '=#fff6dc') + `<ellipse cx="0" cy="11" rx="5" ry="6.5" fill="#6d9a3a"/>` }) + g.k(rr(-8, -42, 16, 9, 3), '#3f7f3f', { s: [1, 2], l: [1, 1] }), 386, Y(1) + 2);
  s += g.t(g.k(rr(-42, 14, 84, 10, 5), ['#ffffff', '#cdd9e6'], { s: [1, 2], l: [1, 2] }) + g.k(eck([[-32, -10], [-20, -22], [34, -22], [24, -10]], 2), '=#fff3a8', { so: 0 }) + g.k(eck([[24, -10], [34, -22], [34, 4], [24, 16]], 2), '=#e5b93a', { so: 0, lo: .15 }) + g.k(rr(-32, -10, 56, 26, 2), ['#ffe97a', '#f3cf4a'], { s: [2, 3], l: [2, 2] }) + g.l('M10 -9V15', '#dcae33', 2), 468, Y(1) + 4);
  s += g.em('candy', 402, Y(0) + 6, 50) + g.em('french-fries', 458, Y(0) + 4, 56);
  return { svg: s, teile };
});

const noten = bild('noten-tafel', 'Notenwerte', [800, 480], g => {
  const teile = {}, N = ['ganze Note', 'halbe Note', 'Viertelnote', 'Achtelnote', 'Viertelpause'], T = F.tinte, wert = [4, 2, 1, .5, 1], C = ['#5bb85a', '#ffc233', '#ff5a4f', '#c2356e', '#1b8f9c'];
  let s = g.karte(['#e9f6fa', '#bfe3ec']);
  const kopf = (x, y, voll) => voll ? `<ellipse cx="${x}" cy="${y}" rx="31" ry="22" fill="${T}" transform="rotate(-22 ${x} ${y})"/>` : `<path fill-rule="evenodd" fill="${T}" d="${el(x, y, 31, 22, -22)}${el(x, y, 27, 10.5, -33)}"/>`;
  N.forEach((n, i) => {
    const x = 24 + i * 152, m = x + 72, y = 270;
    s += g.kachel(x, 28, 144, 424, ['#ffffff', '#fff8ea'], 24) + `<path d="${rr(x, 28, 144, 14, [24, 24, 0, 0])}" fill="${C[i]}"/>`;
    if (i === 0) s += `<path fill-rule="evenodd" fill="${T}" d="${el(m, y, 39, 23)}${el(m, y, 21, 14.5, 58)}"/>`;
    if (i === 1) s += kopf(m, y, 0) + `<path d="${rr(m + 23.5, y - 148, 6, 140, 2)}" fill="${T}"/>`;
    if (i === 2) s += kopf(m, y, 1) + `<path d="${rr(m + 23.5, y - 148, 6, 140, 2)}" fill="${T}"/>`;
    if (i === 3) s += kopf(m - 14, y, 1) + `<path d="${rr(m + 9.5, y - 148, 6, 140, 2)}" fill="${T}"/><path d="M${m + 9.5} ${y - 148}h5C${m + 17} ${y - 118} ${m + 52} ${y - 104} ${m + 50} ${y - 62}C${m + 49} ${y - 48} ${m + 45} ${y - 38} ${m + 41} ${y - 30}C${m + 48} ${y - 66} ${m + 38} ${y - 84} ${m + 10} ${y - 96}Z" fill="${T}"/>`;
    if (i === 4) s += `<g transform="translate(${m - 27} ${y - 140})"><path fill="${T}" d="M15 0C17 -2 20 -1 22 2L50 38C52 41 52 44 50 47C40 58 36 68 38 78C40 88 47 97 55 106C57 109 54 112 51 110C38 103 27 105 25 115C23 124 30 133 38 140C41 143 38 147 34 145C16 136 2 122 5 107C7 96 20 91 34 95L8 62C6 59 6 57 9 54C22 43 27 30 14 5C13 3 13 1 15 0Z"/></g>`;
    // vier Schläge als Kästchen
    s += `<path d="${rr(x + 14, 322, 116, 2.5, 1)}" fill="${C[i]}" opacity=".35"/>`;
    for (let k = 0; k < 4; k++) {
      const bx = x + 13 + k * 30, fu = Math.max(0, Math.min(1, wert[i] - k)), d = rr(bx, 386, 27, 27, 7);
      s += `<path d="${d}" fill="#ece6da"/>`; if (fu && i < 4) s += `<g clip-path="${g.clip(rr(bx, 386, 27 * fu, 27, 0))}">${g.k(d, C[i], { s: [2, 3], l: [2, 2] })}</g>`;
      if (fu && i === 4) s += `<path d="${d}" fill="#fff" stroke="${C[i]}" stroke-width="3" stroke-dasharray="5 4"/>`;
    }
    teile[n] = [m, 74];
  });
  return { svg: s, teile };
});

const aggregat = bild('aggregat', 'Zustandsformen des Wassers', [800, 560], g => {
  let s = g.karte(['#f6fbff', '#d3ebf6']);
  const med = (x, c, innen) => `<circle cx="${x + 4}" cy="292" r="122" fill="${F.tinte}" opacity=".12"/><circle cx="${x}" cy="284" r="122" fill="#fff"/>` + g.k(kr(x, 284, 112), c, { s: [5, 8], so: .1, innen });
  // Eis
  const wuerfel = (x, y, b, w) => g.t(g.k(eck([[-b, -b * .5], [0, -b], [b, -b * .5], [b, b * .55], [0, b * 1.08], [-b, b * .55]], b * .16), ['#dff6ff', '#6fc0ea'], { s: [2, 3], innen: g.f(linie([[-b, -b * .5], [0, -b], [b, -b * .5], [0, 0]]) + 'Z', ['#ffffff', '#d2f0fc']) + g.f(linie([[0, 0], [b, -b * .5], [b, b * .6], [0, b * 1.1]]) + 'Z', ['#8ed0f0', '#4a9fd6'], 'opacity=".75"') + g.l(`M${-b * .7} ${-b * .12}L${-b * .7} ${b * .3}M${-b * .45} ${b * .02}V${b * .16}`, '#fff', b * .09, 'opacity=".9"') + g.l(`M0 ${b}V0L${-b} ${-b * .5}M0 0L${b} ${-b * .5}`, '#fff', 2.5, 'opacity=".7"') }), x, y, 1, w);
  s += med(134, ['#c9ecfb', '#7fbfe6'], g.f('M10 350Q134 326 260 350V420H10Z', ['#f4fbff', '#c3e2f3']) + g.boden(140, 356, 84, 12, .22) + wuerfel(94, 312, 42, -4) + wuerfel(174, 316, 40, 5) + wuerfel(134, 246, 41, -8) + g.em('snowflake', 72, 226, 30) + g.em('snowflake', 204, 238, 24));
  // Wasser
  s += med(400, ['#d9f4fb', '#8fd6ea'], g.f('M280 350Q400 330 520 350V420H280Z', ['#ffe9c4', '#f0c88c']) + g.boden(402, 366, 76, 11, .25) + g.k(eck([[336, 212], [464, 212], [452, 366], [348, 366]], 16), ['#ffffff', '#d9eff8'], { x: 'opacity=".96"', innen: g.f('M320 258Q360 244 400 258T480 258V380H320Z', ['#7fd6f7', '#2388c9']) + g.f(el(400, 256, 62, 7), '=#b9ecfb', 'opacity=".8"') + g.glanz(356, 300, 6, 44, 4, .6) + `<circle cx="420" cy="320" r="5" fill="#fff" opacity=".6"/><circle cx="406" cy="296" r="3.5" fill="#fff" opacity=".6"/><circle cx="432" cy="286" r="3" fill="#fff" opacity=".6"/>` }) + g.tropfen(400, 196, 1.05));
  // Wasserdampf
  const dampf = (d, b, o) => g.l(d, '#fff', b, `opacity="${o}"`);
  s += med(666, ['#fff0d0', '#ffc78a'], g.f(rr(540, 364, 260, 80, 0), ['#c98f55', '#9a6638']) + g.k(rr(618, 348, 96, 20, 6), ['#d9a469', '#a26c3b'], { s: [2, 3] }) + g.k(rr(606, 300, 120, 52, [4, 4, 16, 16]), ['#e9eef6', '#8d9ab0'], { s: [5, 6] }) + g.k(rr(588, 308, 22, 10, 5), '#4a4458', { s: [1, 2], l: [1, 1] }) + g.k(rr(722, 308, 22, 10, 5), '#4a4458', { s: [1, 2], l: [1, 1] }) + g.k(rr(598, 292, 136, 12, 6), ['#ffffff', '#9fabc0'], { s: [2, 3], l: [1, 2] })
    + dampf('M634 284C616 262 650 248 632 222', 13, .75) + dampf('M668 284C650 258 688 240 668 206', 15, .8) + dampf('M702 284C684 262 718 248 700 222', 13, .75) + g.wolke(608, 184, .36, ['#ffffff', '#f3e6d6'], 'opacity=".95"') + g.wolke(664, 194, .3, ['#ffffff', '#f3e6d6'], 'opacity=".9"'));
  // Pfeile: oben erwärmen (rot), unten abkühlen (blau)
  const o = x => [[x - 78, 152], [x - 40, 112], [x, 100], [x + 40, 112], [x + 70, 140]], u = x => o(x).map(([a, b]) => [2 * x - a, 568 - b]);
  s += g.pfeil(o(267), F.mohn, 18) + g.pfeil(o(533), F.mohn, 18) + g.pfeil(u(267), '#2b86d1', 18) + g.pfeil(u(533), '#2b86d1', 18);
  s += g.em('sun', 267, 40, 50) + g.em('sun', 533, 40, 50) + g.em('snowflake', 267, 522, 46) + g.em('snowflake', 533, 522, 46);
  return { svg: s, teile: { 'Eis': [134, 384], 'Wasser': [400, 384], 'Wasserdampf': [666, 384], 'schmelzen': [267, 100], 'gefrieren': [267, 468], 'verdunsten': [533, 100], 'kondensieren': [533, 468] } };
});

export default { ernaehrung, 'noten-tafel': noten, aggregat };
