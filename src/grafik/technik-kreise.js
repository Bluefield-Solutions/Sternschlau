// Kreise und Tafeln: Jahreskreis, Windrose, Farbkreis, Festkreis, Verbrennungsdreieck, Ernährung, Noten, Aggregatzustände
import { F, R, bild, pol, kr, el, rr, eck, glatt, kurve, band, feld, sektor, stern, linie, reihe, hell, dunkel, mix, ton, rad, P, zufall } from './technik-lib.js';

const flamme = 'M0 -58C10 -36 30 -26 30 2C30 22 17 34 0 34C-17 34 -30 22 -30 2C-30 -12 -20 -18 -16 -30C-8 -26 -4 -20 -3 -14C4 -26 4 -40 0 -58Z';
export const feuer = (g, x, y, s = 1) => g.t(g.k(flamme, ['#ffb12e', '#f0442f'], { s: [4, 5], so: .1, lo: .3 }) + g.f('M1 -26C6 -14 17 -8 17 9C17 21 10 28 0 28C-10 28 -17 21 -17 10C-17 1 -10 -3 -7 -9C-3 -6 -2 -3 -1 0C2 -8 3 -16 1 -26Z', ['#fff0a0', '#ffc233']), x, y, s);

const jahreskreis = bild('jahreskreis', 'Der Jahreskreis', [700, 700], g => {
  const M = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const W = '#7cc4ee', FR = '#7ccb6a', S = '#ffcb3d', H = '#f0894a', farbe = [W, W, FR, FR, FR, S, S, S, H, H, H, W], c = 350, teile = {};
  let s = g.karte(['#fffaf0', '#ffeccf']) + `<circle cx="${c + 4}" cy="${c + 8}" r="331" fill="${F.tinte}" opacity=".1"/><circle cx="${c}" cy="${c}" r="334" fill="#fff"/>`;
  M.forEach((m, i) => {
    const w = -90 + i * 30, col = mix(farbe[i], '#ffffff', [0, 5, 10].includes(i) ? .0 : .1);
    s += g.k(feld(c, c, 326, 148, w - 15, w + 15, 6, 16), [hell(col, .3), dunkel(col, .05)], { s: [3, 5], so: .1, l: [3, 4] });
    teile[m] = pol(c, c, 291, w).map(Math.round);
  });
  // Monatszeichen
  const Z = i => pol(c, c, 214, -90 + i * 30);
  const em = (n, i, gr, dx = 0, dy = 0, w = 0) => g.em(n, Z(i)[0] + dx, Z(i)[1] + dy, gr * 1.14, w);
  s += em('snowman', 0, 82) + em('party-popper', 1, 74) + em('tulip', 2, 78) + em('umbrella-with-rain-drops', 3, 80) + em('strawberry', 5, 70) + em('ice-cream', 6, 80) + em('sunflower', 7, 80) + em('kite', 9, 78) + em('christmas-tree', 11, 84);
  // Mai: Maibaum weiß-blau
  s += g.t(g.boden(0, 42, 26, 6) + g.k(rr(-4, -44, 8, 86, 4), ['#ffffff', '#dfe9f4'], { innen: reihe(6, i => `<path d="M-6 ${-34 + i * 15}L6 ${-42 + i * 15}V${-35 + i * 15}L-6 ${-27 + i * 15}Z" fill="#3b8fd6"/>`), s: [1.5, 0] })
    + g.l('M-26 -8H26M-19 10H19', '#8a5a3b', 4) + [[-24, -8], [0, -8], [24, -8], [-17, 10], [17, 10]].map(([x, y], i) => i === 1 ? '' : g.k(rr(x - 6, y - 1, 12, 13, 3), ['#ff5a4f', '#ffc233', '#5bb85a', '#3b8fd6', '#c2356e'][i], { s: [1, 1.5], l: [1, 1] })).join('')
    + `<ellipse cx="0" cy="-27" rx="19" ry="7" fill="none" stroke="#2f8f58" stroke-width="7"/><ellipse cx="0" cy="-29" rx="19" ry="6" fill="none" stroke="#7ccb6a" stroke-width="2.5"/>` + g.k(eck([[-9, -44], [0, -62], [9, -44]], 3), '#2f8f58', { s: [1, 1], l: [1, 1] }), Z(4)[0], Z(4)[1] + 4, 1.04);
  // September: Schultüte
  s += g.t(g.k(eck([[-24, -20], [24, -20], [2, 44], [-2, 44]], 4), ['#ff7a70', '#e0403c'], { innen: `<path d="M-30 -2L30 -14V-4L-30 8ZM-20 20L20 10V18L-20 28Z" fill="#ffd35c"/>` }) + g.k('M-24 -20C-30 -34 -20 -40 -12 -46C-6 -38 6 -38 12 -46C20 -40 30 -34 24 -20C10 -14 -10 -14 -24 -20Z', ['#9fdcf2', '#3f9fd0']) + g.k(eck([[-14, -32], [-2, -26], [-2, -20], [-14, -14]], 3), F.sonne, { s: [1, 1], l: [1, 1] }) + g.k(eck([[14, -32], [2, -26], [2, -20], [14, -14]], 3), F.sonne, { s: [1, 1], l: [1, 1] }), Z(8)[0], Z(8)[1] + 2, 1.08, 8);
  // November: Martinslaterne
  s += g.t(g.schein(0, 12, 46, '#fff3b0', .9) + g.l('M-20 -46L18 -34', '#8a5a3b', 5) + g.l('M0 -38V-22', F.tinte, 2) + g.k(rr(-22, -20, 44, 54, 14), ['#ffd35c', '#ff8a3c'], { innen: g.f(stern(0, 8, 15, 7, 5), '=#fff6c8') }) + g.k(rr(-17, -25, 34, 9, 4), '#c2356e', { s: [1, 1.5], l: [1, 1] }) + g.k(rr(-17, 30, 34, 9, 4), '#c2356e', { s: [1, 1.5], l: [1, 1] }), Z(10)[0], Z(10)[1] + 2, 1.08);
  // Mitte: vier Jahreszeiten
  const mitte = kr(c, c, 134), q = [['#d9f0fb', '#a9d8f2'], ['#e3f6d2', '#b5e29a'], ['#fff0b8', '#ffd766'], ['#ffdfc0', '#f7b27a']];
  let i4 = ''; q.forEach((f, i) => { i4 += g.f(sektor(c, c, 140, 0, -135 + i * 90, -45 + i * 90), f); });
  i4 += g.f(`M250 250Q300 ${c - 58} 350 ${c - 60}T450 250L350 350Z`, '=none');
  const stamm = 'M-5 0C-3 -14 -3 -22 -4 -30L-16 -44M-3 -28L0 -52M0 -28L15 -44';
  const bm = (x, y, kr2, extra = '') => g.t(g.boden(0, 0, 24, 5) + g.l(stamm, '#8a5a3b', 6) + (kr2 ? g.k('M-26 -42C-34 -54 -24 -68 -12 -67C-6 -80 14 -78 18 -66C32 -66 36 -48 26 -40C18 -30 -16 -30 -26 -42Z', kr2, { s: [3, 5] }) : '') + extra, x, y, 1);
  i4 += bm(350, 296, null, g.l('M-20 -46L-10 -40M-1 -55V-46M12 -46L19 -45', '#fff', 5) + [[-30, -20], [26, -62], [34, -22], [-26, -64], [-12, -58]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#fff"/>`).join(''));
  i4 += bm(422, 384, ['#ffd9ea', '#f39cc3'], [[-14, -56], [6, -64], [16, -50], [-4, -46]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="#fff"/>`).join(''));
  i4 += bm(350, 466, '#5bb85a', [[-12, -52], [8, -60], [14, -46]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#ff5a4f"/>`).join(''));
  i4 += bm(278, 384, '#ee7f35', g.f('M-24 -14l7 -3l1 7ZM18 -18l7 2l-4 6ZM24 -2l6 -4l2 6Z', '=#e4572e'));
  s += `<circle cx="${c}" cy="${c}" r="141" fill="#fff"/>` + g.k(mitte, '=#fff', { innen: i4 + g.l(`M${P([pol(c, c, 140, -135)])}L${P([pol(c, c, 140, 45)])}M${P([pol(c, c, 140, -45)])}L${P([pol(c, c, 140, 135)])}`, '#fff', 5), so: .07, s: [4, 6] });
  return { svg: s, teile };
});

const windrose = bild('windrose', 'Die Windrose', [700, 700], g => {
  const c = 350, N = ['Norden', 'Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten'], teile = {};
  let s = g.karte(['#e6f6fb', '#bfe6ee']) + `<circle cx="${c + 4}" cy="${c + 9}" r="332" fill="${F.tinte}" opacity=".12"/>`;
  s += g.k(kr(c, c, 332), ['#f2c46b', '#b9772f'], { s: [5, 8] }) + g.k(kr(c, c, 318), ['#fffaf0', '#ffe9c4'], { so: 0, lo: 0 }) + `<circle cx="${c}" cy="${c}" r="262" fill="${g.rad(['#ffffff', '#d8f0f3'], .4, .35, .8)}"/><circle cx="${c}" cy="${c}" r="262" fill="none" stroke="#c98f42" stroke-width="4"/>`;
  s += g.l(reihe(72, i => { if (i % 9 === 0) return ''; const w = i * 5; return `M${P([pol(c, c, 268, w)])}L${P([pol(c, c, i % 3 ? 276 : 284, w)])}`; }), '#a9783f', 2.5);
  s += `<circle cx="${c}" cy="${c}" r="206" fill="none" stroke="#1b8f9c" stroke-width="2.5" opacity=".45"/><circle cx="${c}" cy="${c}" r="196" fill="none" stroke="#1b8f9c" stroke-width="1.5" opacity=".45"/>`;
  const zacke = (w, r, ri, a, b) => { const S = pol(c, c, r, w), L = pol(c, c, ri, w - 45), M = pol(c, c, ri, w + 45); return g.f(linie([[c, c], L, S]) + 'Z', a) + g.f(linie([[c, c], S, M]) + 'Z', b); };
  let st = `<g transform="translate(4 7)" opacity=".13">` + g.f([0, 1, 2, 3].map(i => linie([[c, c], pol(c, c, 62, i * 90 - 45), pol(c, c, 252, i * 90), pol(c, c, 62, i * 90 + 45)]) + 'Z' + linie([[c, c], pol(c, c, 48, i * 90), pol(c, c, 186, i * 90 + 45), pol(c, c, 48, i * 90 + 90)]) + 'Z').join(''), '=' + F.tinte) + '</g>';
  [-45, 45, 135, 225].forEach(w => { st += zacke(w, 188, 52, ['#ffe08a', '#ffc233'], ['#f0a02c', '#d98324']); });
  [0, 90, 180].forEach(w => { st += zacke(w, 254, 66, ['#5cc3cc', '#2f9fab'], ['#1b8f9c', '#12646f']); });
  st += zacke(-90, 254, 66, ['#ff8b80', '#ff5a4f'], ['#e2443d', '#b92f35']);
  s += st + g.k(kr(c, c, 26), ['#ffe08a', '#d98a2b'], { s: [3, 4] }) + g.k(kr(c, c, 11), ['#fff', '#cfd8e6'], { s: [1.5, 2] });
  N.forEach((n, i) => { const p = pol(c, c, 291, -90 + i * 45); teile[n] = p.map(Math.round); s += `<circle cx="${R(p[0])}" cy="${R(p[1])}" r="15" fill="#fff" stroke="#c98f42" stroke-width="3"/>`; });
  return { svg: s, teile };
});

const farbkreis = bild('farbkreis', 'Der Farbkreis', [700, 700], g => {
  const c = 350, L = [['Gelb', '#ffdf1f'], ['Orange', '#ff8a1c'], ['Rot', '#e3242f'], ['Violett', '#7d3c9e'], ['Blau', '#1e66c9'], ['Grün', '#3da83f']], teile = {};
  let s = g.karte(['#fffdf8', '#f1e8db']);
  L.forEach(([n, f], i) => {
    const w = -90 + i * 60, gr = i % 2 === 0, ra = gr ? 326 : 298, d = feld(c, c, ra, 168, w - 30, w + 30, 12, 26);
    s += `<path d="${d}" transform="translate(4 8)" fill="${F.tinte}" opacity=".13"/>` + g.k(d, [hell(f, .12), dunkel(f, .06)], { s: [6, 9], so: .13, l: [4, 6], lo: .35 });
    const [a, b] = [pol(c, c, ra - 26, w - 19), pol(c, c, ra - 26, w - 6)];
    s += g.l(`M${P([a])}A${ra - 26} ${ra - 26} 0 0 1 ${P([b])}`, '#fff', 10, 'opacity=".45"') + `<circle cx="${R(pol(c, c, ra - 26, w - 1)[0])}" cy="${R(pol(c, c, ra - 26, w - 1)[1])}" r="5" fill="#fff" opacity=".45"/>`;
    teile[n] = pol(c, c, gr ? 246 : 234, w).map(Math.round);
  });
  // Mitte: Grundfarben überlagern sich zu Mischfarben
  const [Y, Ro, Bl] = [0, 2, 4].map(i => kr(...pol(c, c, 44, -90 + i * 60), 74));
  s += `<circle cx="${c}" cy="${c}" r="140" fill="#fff"/><circle cx="${c}" cy="${c}" r="140" fill="none" stroke="#e2d3bd" stroke-width="4"/>`;
  s += g.f(Y, '=' + L[0][1]) + g.f(Ro, '=' + L[2][1]) + g.f(Bl, '=' + L[4][1]);
  s += `<g clip-path="${g.clip(Y)}">${g.f(Ro, '=' + L[1][1])}${g.f(Bl, '=' + L[5][1])}</g><g clip-path="${g.clip(Ro)}">${g.f(Bl, '=' + L[3][1])}<g clip-path="${g.clip(Y)}">${g.f(Bl, '=#5c3b2a')}</g></g>`;
  s += g.glanz(326, 262, 20, 8, -28, .5);
  return { svg: s, teile };
});

const feste = bild('feste', 'Das Kirchenjahr', [700, 700], g => {
  const c = 350, teile = {}, N = [['Advent', '#8a4fb0'], ['Weihnachten', '#fff1c4'], ['Fastenzeit', '#8a4fb0'], ['Ostern', '#fff1c4'], ['Pfingsten', '#e8433f'], ['Erntedank', '#55b058']];
  let s = g.karte(['#fffaf0', '#ffe6c4']) + `<circle cx="${c + 4}" cy="${c + 9}" r="332" fill="${F.tinte}" opacity=".12"/><circle cx="${c}" cy="${c}" r="334" fill="#fff"/>`;
  N.forEach(([n, f], i) => { const w = -90 + i * 60; s += g.k(feld(c, c, 326, 112, w - 30, w + 30, 7, 20), f === '#fff1c4' ? ['#fffbe9', '#ffe39a'] : [hell(f, .25), dunkel(f, .08)], { s: [4, 7], so: .1 }); teile[n] = pol(c, c, 293, w).map(Math.round); });
  const Z = i => pol(c, c, 203, -90 + i * 60);
  const kerze = (x, y, h, f, an) => g.k(rr(x - 7, y - h, 14, h, 3), f, { s: [2, 1], l: [2, 2] }) + (an ? g.schein(x, y - h - 14, 24, '#fff3b0', .9) + g.k(`M${x} ${y - h - 26}C${x + 5} ${y - h - 16} ${x + 8} ${y - h - 12} ${x + 7} ${y - h - 6}A7 7 0 0 1 ${x - 7} ${y - h - 6}C${x - 8} ${y - h - 12} ${x - 4} ${y - h - 15} ${x} ${y - h - 26}Z`, ['#fff0a0', '#ff9b2e'], { so: 0, lo: 0 }) : g.l(`M${x} ${y - h}v-7`, F.tinte, 2));
  // Advent: Kranz mit vier Kerzen
  { const [x, y] = Z(0); let k = kerze(-22, -4, 34, F.mohn, 1) + kerze(24, -4, 34, F.mohn, 0); const z = zufall(4);
    k += `<ellipse cx="0" cy="14" rx="54" ry="20" fill="none" stroke="#1f6b4c" stroke-width="22"/>` + g.l(reihe(46, i => { const p = pol(0, 14, 54 + z(-9, 9), i * 7.8, 20 + z(-7, 7)), w = z(0, 360), q = pol(p[0], p[1], 11, w); return `M${P([p])}L${P([q])}`; }), '#3da06c', 3.4) + [[-50, 16], [44, 24], [2, 38], [30, -4], [-14, -6]].map(p => g.k(kr(p[0], p[1], 5), F.mohn, { s: [1, 1.5], l: [1, 1] })).join('');
    s += g.t(g.boden(0, 40, 66, 12) + k + kerze(-40, 22, 38, F.mohn, 1) + kerze(8, 32, 40, F.mohn, 0), x, y + 8, 1.2); }
  // Weihnachten: Stall, Krippe, Stern
  { const [x, y] = Z(1); s += g.t(g.boden(0, 50, 62, 10) + g.k(eck([[-44, 48], [-44, -8], [44, -8], [44, 48]], 3), ['#8d6243', '#6b4530'], { innen: g.schein(0, 24, 44, '#ffe08a', .85) }) + g.k(eck([[-60, -2], [0, -44], [60, -2], [54, 8], [0, -28], [-54, 8]], 4), ['#d29a5f', '#a56c3c']) + g.k('M-26 24H26L18 40H-18Z', ['#c98f55', '#94602f'], { s: [2, 3], l: [2, 2] }) + g.l('M-18 40L-24 50M18 40L24 50', '#94602f', 5) + g.f('M-30 24Q-20 14 0 16T30 24Z', ['#ffe08a', '#eeb23c']) + g.k(el(2, 15, 18, 8), ['#fff', '#dbe7f5'], { s: [2, 2] }) + g.k(kr(-13, 12, 8), ['#ffdcc0', '#f0b48c'], { s: [1, 2], l: [1, 1] })
    + g.schein(0, -56, 34, '#ffe08a', .9) + g.k(stern(0, -56, 18, 7.5, 5), ['#ffe890', '#f2a71e'], { s: [2, 2] }), x + 8, y + 12, 1.16); }
  // Fastenzeit: Kreuz mit violettem Tuch und Aschenschale
  { const [x, y] = Z(2); s += g.t(g.boden(4, 54, 50, 9) + g.k(eck([[-8, 52], [-8, -16], [-36, -16], [-36, -32], [-8, -32], [-8, -62], [8, -62], [8, -32], [36, -32], [36, -16], [8, -16], [8, 52]], 3), ['#c58a55', '#8a5a3b']) + g.k('M-34 -34C-20 -20 -8 -22 0 -22C10 -22 22 -20 34 -34L38 -16C38 0 30 14 34 30C26 32 22 28 20 26C22 10 22 -4 12 -8C4 -10 -6 -10 -14 -8C-22 0 -20 20 -22 38C-28 38 -34 34 -36 34C-30 14 -38 0 -38 -16Z', ['#c79be0', '#6e3490']) + g.k('M10 34H54C52 50 44 56 32 56C20 56 12 50 10 34Z', ['#e7ecf4', '#9aa7bb'], { s: [2, 3] }) + g.k(el(32, 34, 22, 6), ['#6d6a78', '#3f3a4d'], { so: 0, lo: .2 }), x - 2, y + 2, 1.18); }
  // Ostern: Osterkerze vor aufgehender Sonne, Eier
  { const [x, y] = Z(3); let st = ''; for (let i = 0; i < 9; i++) st += linie([[0, 40], pol(0, 40, 74, 180 + i * 20 + 6), pol(0, 40, 74, 180 + i * 20 + 14)]) + 'Z';
    s += g.t(g.f(st, '=#ffd35c', 'opacity=".8"') + g.f('M-46 40A46 46 0 0 1 46 40Z', ['#ffe890', '#ffb52e']) + g.k(rr(-11, -28, 22, 72, 4), ['#ffffff', '#efe2c8'], { innen: g.f('M-2.5 -14h5v9h8v5h-8v18h-5v-18h-8v-5h8Z', '=#d8343a') + g.f('M-12 24H12V30H-12Z', '=#eeb23c') }) + g.schein(0, -44, 26, '#fff3b0', .9) + g.k('M0 -62C6 -50 9 -46 8 -38A8 8 0 0 1 -8 -38C-9 -46 -4 -50 0 -62Z', ['#fff0a0', '#ff9b2e'], { so: 0, lo: 0 })
      + g.k(el(-36, 34, 13, 17, -8), ['#8fd0f2', '#3b8fd6'], { innen: g.l('M-52 30L-44 36L-36 30L-28 36L-20 30', '#fff', 3) }) + g.k(el(36, 34, 13, 17, 10), ['#ff9a90', '#e0403c'], { innen: [[30, 26], [40, 30], [33, 38], [42, 42]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.8" fill="#fff"/>`).join('') }) + g.f('M-60 46Q0 38 60 46Q64 54 56 54H-56Q-64 54 -60 46Z', '#5bb85a'), x, y - 4, 1.2); }
  // Pfingsten: Taube mit Feuerzungen
  { const [x, y] = Z(4); s += g.t(g.schein(0, -8, 62, '#ffd35c', .75) + g.k('M2 -10C-4 -34 -30 -46 -58 -42C-54 -26 -40 -8 -20 0ZM-2 -10C4 -34 30 -46 58 -42C54 -26 40 -8 20 0Z', ['#ffffff', '#cfdff0'], { innen: g.l('M-48 -36C-36 -28 -28 -20 -22 -8M-36 -38C-24 -28 -18 -20 -14 -8M48 -36C36 -28 28 -20 22 -8M36 -38C24 -28 18 -20 14 -8', '#b9cde3', 2) }) + g.k('M0 -34C10 -34 14 -26 12 -18C20 -4 18 12 8 20L20 36C10 40 -10 40 -20 36L-8 20C-18 12 -20 -4 -12 -18C-14 -26 -10 -34 0 -34Z', ['#ffffff', '#d5e3f2']) + `<circle cx="-5" cy="-24" r="2" fill="${F.tinte}"/><circle cx="5" cy="-24" r="2" fill="${F.tinte}"/>` + g.f('M-3 -20H3L0 -13Z', '=#ffa33a') + [[-44, 28, .42], [-22, 56, .46], [22, 56, .46], [44, 28, .42]].map(p => feuer(g, ...p)).join(''), x + 2, y - 6, 1.18); }
  // Erntedank: Korb
  { const [x, y] = Z(5); s += g.t(g.boden(0, 44, 58, 10) + g.l('M-44 8C-44 -58 44 -58 44 8', '#8a5a3b', 8) + g.l('M-44 6C-44 -58 44 -58 44 6', '#d6a064', 3) + g.em('ear-of-corn', -28, -14, 56, -18) + g.em('sheaf-of-rice', 26, -18, 56, 14) + g.em('leafy-green', 2, -24, 44) + g.em('red-apple', -8, -6, 40) + g.em('pear', 20, -2, 40, 12) + g.em('grapes', -30, 6, 34) + g.em('carrot', 34, -2, 34, 150) + g.k('M-50 4H50L42 40Q40 44 34 44H-34Q-40 44 -42 40Z', ['#d9a469', '#a26c3b'], { innen: g.l('M-50 16H50M-48 28H48', '#8a5a3b', 2.5) + g.l('M-36 4L-32 44M-18 4L-16 44M0 4V44M18 4L16 44M36 4L32 44', '#8a5a3b', 2.5) }) + g.k(rr(-53, 0, 106, 9, 4.5), ['#e3b57e', '#b17a45'], { s: [1, 2], l: [1, 1.5] }), x - 4, y + 10, 1.2); }
  // Mitte: Weg im Kreis
  s += `<circle cx="${c}" cy="${c}" r="106" fill="#fff"/>` + g.k(kr(c, c, 98), ['#bfe9f7', '#7cc4e2'], { innen: g.f('M240 380Q350 330 460 380V460H240Z', '#6cc067') + g.wolke(272, 292, .22) + g.wolke(392, 306, .2) });
  s += g.t(g.boden(4, 50, 46, 7) + g.k(eck([[-40, 48], [-40, 8], [-4, -14], [40, 8], [40, 48]], 3), ['#fffaf0', '#ecd9bb']) + g.k(eck([[-6, 12], [2, -14], [38, -14], [48, 12]], 4), '#d9583f') + g.k(rr(-40, -26, 32, 74, 2), ['#fffdf6', '#ecd9bb']) + g.k(eck([[-46, -24], [-24, -66], [-2, -24]], 3), '#1b8f9c') + g.l('M-24 -78V-62M-30 -73H-18', '#c98f2e', 4) + g.k('M-31 -4a7 7 0 0 1 14 0v12h-14Z', '=#5a6f8f', { s: [1, 1] }) + g.k('M6 48V30a9 9 0 0 1 18 0V48Z', '#8a5a3b', { s: [1, 1] }), c, c + 12, .92);
  return { svg: s, teile };
});

const feuerdreieck = bild('feuerdreieck', 'Das Verbrennungsdreieck', [800, 640], g => {
  const A = [400, 40], B = [724, 600], C = [76, 600], m = [400, 413], k = .44, i = p => [m[0] + (p[0] - m[0]) * k, m[1] + (p[1] - m[1]) * k];
  let s = g.karte(['#fff4dd', '#ffd9a8']) + g.schein(400, 420, 330, '#fff6c0', .9);
  const lue = (p, q) => { const a = [p, q, i(q), i(p)], z = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], mz = [(z[0] - m[0]) * .02, (z[1] - m[1]) * .02]; return eck(a.map((u, j) => { const o = a[[1, 0, 3, 2][j]], l = Math.hypot(o[0] - u[0], o[1] - u[1]), f = j < 2 ? 9 : 6; return [u[0] + (o[0] - u[0]) / l * f + mz[0], u[1] + (o[1] - u[1]) / l * f + mz[1], j < 2 ? 46 : 12]; })); };
  const stk = (p, q, f, innen = '') => { const d = lue(p, q); return `<path d="${d}" transform="translate(4 9)" fill="${F.tinte}" opacity=".14"/>` + g.k(d, f, { s: [6, 9], so: .14, l: [5, 6], innen }); };
  s += stk(C, A, ['#8fdcf5', '#2f93c4']) + stk(A, B, ['#ff8b78', '#d93a35']) + stk(B, C, ['#d9a469', '#8a5a3b']);
  // Sauerstoff: O2-Teilchen (je zwei verbundene Kugeln)
  const o2 = (x, y, w, q = 1) => g.t(g.k(kr(-10, 0, 14), ['#ffffff', '#bfe6f7'], { s: [2, 3] }) + g.k(kr(11, 0, 14), ['#ffffff', '#bfe6f7'], { s: [2, 3] }), x, y, q, w);
  s += o2(300, 286, -30, 1.15) + o2(262, 366, 40, 1.1) + o2(346, 206, 60, .9) + o2(214, 440, -10, .95);
  // Zündtemperatur: Thermometer und Streichholz
  s += g.t(g.k('M-15 40V-62a15 15 0 0 1 30 0V40a27 27 0 1 1 -30 0Z', ['#ffffff', '#dde6f2'], { s: [3, 4] }) + g.f(kr(0, 61, 18), ['#ff7a6e', '#c4262e']) + g.l('M0 58V-44', '#e0342f', 11) + g.l('M8 -52H15M8 -38H15M8 -24H15M8 -10H15M8 4H15M8 18H15', F.tinte, 2.4, 'opacity=".7"') + g.glanz(-6, 55, 4, 6, 30, .7), 486, 262, 1, -30);
  s += g.t(g.k(rr(-4, -4, 8, 74, 3), ['#f0c88c', '#c98f55'], { s: [2, 1], l: [1, 1] }) + g.k(el(0, -6, 8, 11), '#8a2f2f', { s: [1, 2], l: [1, 1] }) + feuer(g, 0, -20, .62), 574, 420, 1.05, -28);
  // Brennstoff: Holzscheite, Zweig, Kohle
  const holz = (x, y, l, w = 0) => g.t(g.k(rr(0, -16, l, 32, 12), ['#b97a4a', '#75482c'], { innen: g.l(`M22 -7H${l * .5}M30 5H${l * .75}M${l * .55} -4H${l - 12}`, '#5e3820', 2.5, 'opacity=".55"') }) + g.k(el(9, 0, 10, 16), ['#ffe2b5', '#e0ab6e'], { s: [1, 2], l: [1, 1] }) + `<ellipse cx="9" cy="0" rx="6" ry="10" fill="none" stroke="#b97a4a" stroke-width="2"/><ellipse cx="9" cy="0" rx="2.5" ry="4.5" fill="none" stroke="#b97a4a" stroke-width="2"/>`, x, y, 1, w);
  s += g.boden(400, 588, 110, 10) + holz(312, 568, 130) + holz(400, 572, 118) + holz(350, 536, 124, -2);
  s += [[540, 574, 20], [568, 580, 15], [554, 556, 15]].map(([x, y, r]) => g.k(eck([0, 1, 2, 3, 4, 5].map(j => pol(x, y, r * (j % 2 ? .86 : 1.05), j * 60 + x)), 4), ['#655f73', '#2b2140'], { s: [3, 3], lo: .3 })).join('');
  // Flamme
  s += g.schein(400, 440, 105, '#ffb52e', .75) + feuer(g, 400, 462, 1.52);
  return { svg: s, teile: { 'Brennstoff': [232, 566], 'Sauerstoff': [168, 510], 'Zündtemperatur': [640, 520] } };
});

export default { jahreskreis, windrose, farbkreis, feste, feuerdreieck };
