// Weltkarte mit sieben Kontinenten (Daten: extra-geo.js, erzeugt mit tools/weltkarte.mjs)
import { F, bild, hell, dunkel, kr } from './technik-lib.js';
import GEO from './extra-geo.js';

const FARBE = { Nordamerika: '#f27d6c', 'Südamerika': '#8ccf5c', Europa: '#b583dc', Asien: '#ffa04d', Afrika: '#ffcb42', Australien: '#e4619a', Antarktis: '#f2f6fb' };

const weltkarte = bild('weltkarte', 'Die Kontinente und Ozeane der Erde', [800, 512], g => {
  const L = GEO.land, alle = Object.values(L);
  // Erdkörper: Meer mit Licht oben links, Gradnetz, Tiefe am Rand
  let s = g.karte(['#fdf6e8', '#f3dfbd']) + g.nutz(GEO.rand, `transform="translate(3 9)" fill="${F.tinte}" opacity=".16"`) + g.nutz(GEO.rand, `fill="${g.linU(['#bfe9f8', '#86cdeb', '#58a9d8'], [160, 20, 560, 500])}"`);
  let i = `<path d="${GEO.netz}" fill="none" stroke="#fff" stroke-width="1.200" opacity=".45"/>`;
  i += g.l([[60, 200, 2], [54, 300, 3], [128, 330, 2], [286, 160, 2], [292, 232, 2], [356, 396, 2], [506, 286, 2], [520, 352, 3], [600, 372, 2], [690, 180, 2], [706, 268, 2], [180, 400, 3], [566, 404, 2]].map(([x, y, n]) => `M${x} ${y}` + 'q5 -4 10 0t10 0'.repeat(n)).join(''), '#fff', 2.2, 'opacity=".6"');
  // Landkörper: Schatten auf dem Wasser, helle Küste, Seitenkante, Fläche
  i += `<g transform="translate(3 6)" fill="#1f5f8a" opacity=".3">${alle.map(d => g.nutz(d)).join('')}</g><g fill="none" stroke="#e6f8fd" stroke-width="6" stroke-linejoin="round" opacity=".5">${alle.map(d => g.nutz(d)).join('')}</g>`;
  i += Object.entries(L).map(([n, d]) => g.nutz(d, `transform="translate(1 2.600)" fill="${n === 'Antarktis' ? '#a9bdd3' : dunkel(FARBE[n], .38)}"`)).join('');
  for (const [n, d] of Object.entries(L)) i += g.nutz(d, `fill="${g.lin([hell(FARBE[n], .28), dunkel(FARBE[n], .05)])}"`) + `<g clip-path="${g.clipN(d)}">${g.nutz(d, 'fill="none" stroke="#fff" stroke-width="4" opacity=".32"')}</g>`;
  i += `<path d="${GEO.seen}" fill="#8fd2ee" stroke="#3f93c4" stroke-width=".6"/><g fill="none" stroke="#fff" stroke-width="1" stroke-linejoin="round">${alle.map(d => g.nutz(d)).join('')}</g>`;
  i += `<path d="${GEO.grenze}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  i += `<path d="${GEO.aequator}" fill="none" stroke="#c2356e" stroke-width="1.800" stroke-dasharray="7 6" opacity=".7"/>`;
  // Segelschiff und Wal als kleine Begleiter
  i += g.t(g.f('M-20 9Q0 15 22 9L18 13Q0 19 -17 13Z', '=#ffffff', 'opacity=".7"') + g.k('M-19 1H20L14 11H-13Z', ['#b9784a', '#7a4628'], { s: [2, 2], l: [1, 1.5] }) + g.l('M0 1V-25', '#7a4628', 2.4) + g.k('M2 -25Q19 -14 17 -3H2Z', ['#ffffff', '#dfe3ee'], { s: [2, 2], l: [1, 1] }) + g.k('M-2 -21Q-15 -12 -14 -3H-2Z', ['#ff8d77', '#e0463f'], { s: [1.5, 1.5], l: [1, 1] }), 722, 236, .95)
    + g.t(g.k('M-22 1C-22 -9 -10 -13 2 -10C12 -8 16 -2 21 -4C19 -9 21 -13 25 -14C26 -10 28 -9 32 -10C31 -4 27 -1 24 1C20 9 8 11 -4 10C-14 10 -22 8 -22 1Z', ['#5b8fc4', '#2f5d93'], { s: [2, 3], l: [1.5, 2] }) + g.f('M-21 4C-14 8 -4 7 2 5C0 9 -4 10 -8 10C-15 10 -20 8 -21 4Z', '=#dcecf8') + g.f(kr(-14, -1, 1.7), '=#1d2a44') + g.l('M-8 -14Q-9 -20 -14 -21M-8 -14Q-7 -20 -2 -21', '#ffffff', 2.2), 338, 352, .95);
  s += `<g clip-path="${g.clipN(GEO.rand)}">${i}</g>` + g.nutz(GEO.rand, 'fill="none" stroke="#fff" stroke-width="5"') + g.nutz(GEO.rand, 'fill="none" stroke="#3f86b4" stroke-width="1.500"');
  // Marken so gesetzt, dass sie sich auch bei 340 px Breite nicht berühren
  return { svg: s, teile: { Europa: [426, 118], Asien: [562, 130], Afrika: [428, 238], Nordamerika: [194, 128], 'Südamerika': [252, 304], 'Australien (Ozeanien)': [656, 326], Antarktis: [430, 455], 'Atlantischer Ozean': [308, 202], 'Pazifischer Ozean': [82, 250], 'Indischer Ozean': [536, 318] } };
});
export default { weltkarte };
