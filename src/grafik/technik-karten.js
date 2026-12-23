// Karten mit echten Grenzen (Daten: technik-geo.js, erzeugt mit tools/karten.mjs)
import { F, R, bild, pol, kr, el, rr, eck, stern, linie, reihe, hell, dunkel, mix, P } from './technik-lib.js';
import GEO from './technik-geo.js';

const VB = [700, 760], WEISS = '#ffffff';
const land = (g, d, f, x = '') => g.nutz(d, `fill="${g.lin([hell(f, .22), dunkel(f, .03)])}"${x}`);
// Landkörper als dicke Platte: Schatten, Seitenkante, dann die Flächen
const platte = (g, umriss, f = '#8a6a4a') => g.nutz(umriss, `transform="translate(7 15)" fill="${F.tinte}" opacity=".16"`) + g.nutz(umriss, `transform="translate(3 8)" fill="${dunkel(f, .25)}"`) + g.nutz(umriss, `transform="translate(1.5 4)" fill="${f}"`);
const lichtrand = (g, d, b = 9) => `<g clip-path="${g.clipN(d)}">${g.nutz(d, `fill="none" stroke="#fff" stroke-width="${b}" opacity=".35"`)}</g>`;
const grenze = (g, d, b = 3, f = WEISS) => g.nutz(d, `fill="none" stroke="${f}" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round"`);
const fluss = (g, d, b = 4) => g.nutz(d, `fill="none" stroke="#fff" stroke-width="${b + 2.5}" stroke-linejoin="round" stroke-linecap="round" opacity=".75"`) + g.nutz(d, `fill="none" stroke="#2583c9" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round"`);
const see = '#57b6e4';
const B = GEO.bayern;

const bayern = bild('bayern', 'Bayern und seine Regierungsbezirke', VB, g => {
  const C = { Oberbayern: '#6db9ea', Niederbayern: '#8ccf5c', Oberpfalz: '#ffc63d', Oberfranken: '#f27d6c', Mittelfranken: '#bd8edb', Unterfranken: '#ffa65c', Schwaben: '#4fbfae' };
  let s = g.karte(['#fdf6e8', '#f3dfbd']) + platte(g, B.umriss);
  s += Object.entries(C).map(([n, f]) => land(g, B.bezirke[n], f, ` stroke="${f}" stroke-width=".8"`)).join('');
  s += lichtrand(g, B.umriss) + grenze(g, B.innen, 4) + grenze(g, B.umriss, 3);
  s += `<path d="${B.seen}" fill="${see}" stroke="#fff" stroke-width="1"/>`;
  const st = (n, gross) => { const [x, y] = B.orte[n]; return `<circle cx="${x + 1}" cy="${y + 2}" r="${gross ? 11 : 8}" fill="${F.tinte}" opacity=".3"/><circle cx="${x}" cy="${y}" r="${gross ? 11 : 8}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${gross ? 7.5 : 5}" fill="${gross ? '#e0342f' : F.tinte}"/>`; };
  s += ['Landshut', 'Regensburg', 'Bayreuth', 'Ansbach', 'Würzburg', 'Augsburg'].map(n => st(n)).join('') + st('München', 1);
  return { svg: s, teile: { Oberbayern: [392, 594], Niederbayern: [524, 442], Oberpfalz: [440, 268], Oberfranken: [326, 120], Mittelfranken: [284, 336], Unterfranken: [170, 128], Schwaben: [226, 548] } };
});

// ruhige Reliefkarte als Grund für Städte und Flüsse
const grund = g => {
  const berge = [[190, 688, 1], [214, 664, .9], [246, 650, .8], [276, 674, 1.1], [300, 680, 1.25], [326, 676, 1.1], [352, 664, .9], [384, 654, .85], [410, 648, .8], [532, 636, .85], [546, 660, 1.1], [560, 652, .8]];
  const wald = (x, y, r, k = 1) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${R(r * k)}" fill="${g.rad([['#4d9f57', .6], ['#4d9f57', 0]], .5, .5, .5)}"/>`;
  return g.karte(['#e9f4ea', '#cfe3d6']) + platte(g, B.umriss, '#9c7a55') + g.nutz(B.umriss, `fill="${g.linU(['#c9e8a0', '#a8da86', '#94d07c', '#c5c592'], [200, 40, 380, 740])}"`)
    + `<g clip-path="${g.clipN(B.umriss)}">` + wald(560, 370, 90, .8) + wald(610, 410, 60) + wald(480, 250, 70, 1.2) + wald(450, 170, 50) + wald(200, 80, 60, .7) + wald(360, 90, 60, .7) + wald(100, 180, 50) + '</g>' + lichtrand(g, B.umriss) + grenze(g, B.umriss, 3)
    + berge.map(([x, y, k]) => g.t(g.k(eck([[-24, 0], [-2, -34], [24, 0]], 3), ['#b9adc4', '#7f7292'], { s: [7, 0], l: [2, 2], lo: .3, innen: g.f(eck([[-14, -18], [-2, -38], [12, -18], [4, -23], [-3, -16], [-8, -22]], 1), '=#ffffff') }), x, y, k * .8)).join('');
};

const stadt = (g, haupt) => g.boden(1, 9, 26, 6, .35) + g.k(eck([[-22, 8], [-22, -6], [-14, -14], [-6, -6], [-6, 8]], 1.5), ['#fff4dc', '#e6c794'], { s: [2, 2], l: [1, 1] }) + g.k(eck([[-24, -5], [-14, -16], [-4, -5]], 1), '#e4573f', { s: [1, 1], l: [1, 1] }) + g.k(eck([[7, 8], [7, -4], [15, -12], [23, -4], [23, 8]], 1.5), ['#fff4dc', '#e6c794'], { s: [2, 2], l: [1, 1] }) + g.k(eck([[5, -3], [15, -14], [25, -3]], 1), '#e4573f', { s: [1, 1], l: [1, 1] }) + g.k(rr(-7, -20, 15, 29, 1.5), ['#ffffff', '#ecd3a6'], { s: [3, 1], l: [1, 1] }) + g.k(eck([[-9, -18], [.5, -36], [10, -18]], 1.5), haupt ? '#1f7a5c' : '#c2356e', { s: [2, 1], l: [1, 1] }) + g.f(rr(-2, -13, 5, 7, 2), '=#6fb7d6');

const staedte = bild('bayern-staedte', 'Städte und Flüsse in Bayern', VB, g => {
  let s = grund(g) + `<g clip-path="${g.clip(rr(0, 0, 700, 760, 32))}">` + ['Regnitz', 'Salzach', 'Altmühl', 'Naab', 'Iller', 'Lech', 'Isar', 'Inn', 'Main', 'Donau'].map(n => fluss(g, B.fluesse[n], n === 'Donau' ? 5 : 3)).join('') + `</g><path d="${B.seen}" fill="${see}" stroke="#fff" stroke-width="1"/>`;
  const teile = {};
  for (const [n, [x, y]] of Object.entries(B.orte)) {
    const k = { 'München': 1.45, 'Nürnberg': 1.25, Augsburg: 1.12, Regensburg: 1.05, Ingolstadt: 1.05, 'Würzburg': 1.05 }[n] || .92;
    // kleine Stadt aus drei Häusern, Mitte unten = Ort
    s += g.wieder('stadt' + (n === 'München'), () => stadt(g, n === 'München'), `transform="translate(${x} ${R(y - 4)}) scale(${k})"`);
    teile[n] = [Math.round(x), Math.round(y + 12 * k)];
  }
  teile.Ansbach[0] -= 3; teile.Ansbach[1] += 3;
  return { svg: s, teile };
});

const fluesse = bild('bayern-fluesse', 'Flüsse in Bayern', VB, g => {
  let s = grund(g) + `<g clip-path="${g.clip(rr(0, 0, 700, 760, 32))}">` + ['Regnitz', 'Salzach'].map(n => fluss(g, B.fluesse[n], 3)).join('') + ['Altmühl', 'Naab', 'Iller', 'Lech', 'Isar', 'Inn', 'Main'].map(n => fluss(g, B.fluesse[n], 5.5)).join('') + fluss(g, B.fluesse.Donau, 9) + `</g><path d="${B.seen}" fill="${see}" stroke="#fff" stroke-width="1"/>`;
  return { svg: s, teile: { Donau: [350, 412], Isar: [427, 460], Inn: [500, 514], Lech: [275, 561], Main: [160, 215], 'Altmühl': [258, 340], Naab: [440, 290], Iller: [174, 578] } };
});

const deutschland = bild('deutschland', 'Die 16 Bundesländer', VB, g => {
  const D = GEO.deutschland, L = Object.fromEntries(Object.entries(D.laender).map(([n, d]) => [n === 'Freie Hansestadt Bremen' ? 'Bremen' : n, d]));
  const C = { Bayern: '#6db9ea', 'Baden-Württemberg': '#ffc63d', Hessen: '#f27d6c', 'Thüringen': '#8ccf5c', Sachsen: '#4fbfae', 'Rheinland-Pfalz': '#8ccf5c', Saarland: '#6db9ea', 'Nordrhein-Westfalen': '#bd8edb', Niedersachsen: '#ffc63d', 'Sachsen-Anhalt': '#6db9ea', Brandenburg: '#bd8edb', Berlin: '#e23c46', 'Mecklenburg-Vorpommern': '#ffa65c', 'Schleswig-Holstein': '#4fbfae', Hamburg: '#e23c46', Bremen: '#e23c46' };
  let s = g.karte(['#dff3fb', '#b4def0']) + platte(g, D.umriss);
  s += Object.entries(C).map(([n, f]) => land(g, L[n], f, ` stroke="${f}" stroke-width=".8"`)).join('');
  s += lichtrand(g, D.umriss, 8) + grenze(g, D.innen, 3) + grenze(g, D.umriss, 2.6) + `<path d="${D.seen}" fill="${see}" stroke="#fff" stroke-width="1"/>`;
  const M = D.mitte, t = {}; for (const n of Object.keys(C)) t[n] = M[n].slice();
  t.Berlin.push(620, 250); t.Hamburg.push(396, 70); t.Bremen.push(112, 168); t.Saarland.push(66, 560);
  return { svg: s, teile: t };
});

const nachbarn = bild('nachbarn', 'Deutschland und seine Nachbarn', VB, g => {
  const N = GEO.nachbarn, C = { DNK: '#f27d6c', POL: '#ff9f6b', CZE: '#8ccf5c', AUT: '#f27d6c', CHE: '#bd8edb', FRA: '#6db9ea', LUX: '#e0578c', BEL: '#8ccf5c', NLD: '#ff9f4a' };
  let s = g.karte(['#c4e8f6', '#8ccbe6']) + g.l(reihe(14, i => `M${30 + (i % 4) * 62} ${66 + Math.floor(i / 4) * 40}q8 -6 16 0t16 0`), '#fff', 3, 'opacity=".55"') + g.l('M470 60q8 -6 16 0t16 0M530 96q8 -6 16 0t16 0M600 74q8 -6 16 0t16 0', '#fff', 3, 'opacity=".55"');
  s += `<g transform="translate(3 7)" fill="#4a7f96" opacity=".45">${Object.values(N.laender).map(d => g.nutz(d)).join('')}</g>`;
  for (const [n, d] of Object.entries(N.laender)) if (n !== 'DEU') s += C[n] ? land(g, d, mix(C[n], '#ffffff', .12), ` stroke="${C[n]}" stroke-width=".8"`) : g.nutz(d, 'fill="#dcd8cf" stroke="#dcd8cf" stroke-width=".8"');
  s += `<g fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round">${Object.values(N.laender).map(d => g.nutz(d)).join('')}</g>`;
  const D = N.laender.DEU; s += g.nutz(D, `transform="translate(5 10)" fill="${F.tinte}" opacity=".22"`) + g.nutz(D, 'transform="translate(2 5)" fill="#b97a14"') + land(g, D, '#ffcf3f') + lichtrand(g, D, 10) + grenze(g, D, 3.4);
  const [bx, by] = N.orte.BER; s += g.k(stern(bx, by, 14, 6, 5), ['#ff7a6e', '#c53a30'], { s: [2, 2], l: [1, 1] });
  const O = N.orte; return { svg: s, teile: { 'Dänemark': O.DNK, Polen: O.POL, Tschechien: O.CZE, 'Österreich': O.AUT, Schweiz: O.CHE, Frankreich: O.FRA, Luxemburg: [...O.LUX, 226, 474], Belgien: O.BEL, Niederlande: O.NLD } };
});

export default { bayern, 'bayern-staedte': staedte, 'bayern-fluesse': fluesse, deutschland, nachbarn };
