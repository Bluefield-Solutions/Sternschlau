// Entwicklung des Siebenpunkt-Marienkäfers im Kreis (Aufbau wie frosch und schmetterling in natur-kreis.js)
import { bild, F, rad, pol, glatt, kurve, band, ell, T, blatt, zufall, entlang, halm } from './natur-lib.js';
import { GRUEN, GRUEN2 } from './natur-pflanze.js';

const scheibe = (g, x, y, r, f, innen) => { const d = ell(x, y, r); return g.f(ell(x + 3, y + 6, r), F.tinte, 'opacity=".1"') + g.f(d, f) + `<g clip-path="${g.clip(d)}">${innen}</g>` + g.l(ell(x, y, r - 3), '#ffffff', 6, 'opacity=".85"'); };
// großes Blatt mit Adern, Stielansatz (x,y), Richtung w
const bl = (g, x, y, l, b, w, f, ader = '#cdeeb0') => { const d = blatt(x, y, l, b, w, { m: .46, r: .22, u: .7 }); let a = `M0 0L${l * .96} 0`, n = ''; for (let i = 1; i < 8; i++) { const t = i / 8.6, W = b * .47 * Math.sin(Math.PI * Math.pow(t + .07, .85)); for (const q of [-1, 1]) { a += `M${l * t} 0Q${l * (t + .05)} ${q * W * .62} ${l * (t + .13)} ${q * W}`; n += `M${l * (t + .035)} ${q * W * .34}Q${l * (t + .1)} ${q * W * .3} ${l * (t + .15)} ${q * W * .44}`; } } return g.form(d, f, { s: [6, 8], l: [5, 5], innen: g.f(T(`M0 0C${l * .3} ${b * .05} ${l * .7} ${b * .05} ${l} 0C${l} ${b} 0 ${b} 0 0Z`, x, y, w), F.tinte, 'opacity=".07"') + g.l(T(n, x, y, w), ader, 1.6, 'opacity=".4"') + g.l(T(a, x, y, w), ader, 3.4, 'opacity=".7"') }); };
// Blattlaus von oben, Kopf nach rechts, ca. 34 lang
const laus = (g, x, y, k = 1, w = 0) => g.t(g.l('M4 -7L9 -16M-2 -8L-4 -17M-7 -6L-15 -13M4 7L9 16M-2 8L-4 17M-7 6L-15 13', '#5f8f3a', 1.8) + g.l('M13 -3Q20 -9 10 -15M13 3Q20 9 10 15', '#5f8f3a', 1.4) + g.form(ell(-2, 0, 13, 9.5), ['#e4f79a', '#9fce4e'], { s: [2, 2.5], l: [2, 2] }) + g.form(ell(11, 0, 5.5, 6), ['#dff28f', '#9fce4e'], { s: [1, 1.5], l: [1, 1] }) + g.l('M-11 -4L-17 -6M-11 4L-17 6', '#4c7430', 2) + g.f(ell(13, -4, 1.5) + ell(13, 4, 1.5), F.tinte), x, y, k, w);

// Ei: aufrecht, spindelförmig, Mitte unten = (0,0)
const eiForm = g => (g.form('M0 -40C5 -36 9 -25 9 -15C9 -6 5 0 0 0C-5 0 -9 -6 -9 -15C-9 -25 -5 -36 0 -40Z', g.lin(['#fff6b0', '#ffd13d', '#ee9a17'], [.1, 0, .9, .9]), { s: [2.4, 2], l: [2, 2], lo: .55 }) + g.l('M-3.500 -27Q-5.500 -20 -5 -13', '#fff', 2, 'opacity=".7"'));

// Larve von oben, Kopf nach rechts, ca. 200 lang: Kopf, 3 Brustringe mit je einem Beinpaar, 9 Hinterleibsringe
function larve(g) {
  const mi = entlang([[-94, 16], [-58, 6], [-12, 0], [34, -2], [78, -12]], 3), n = mi.length, B = [11, 18, 25, 31, 36, 40, 43, 44, 44, 42, 37, 30], S = ['#8d9bb8', '#55617f', '#2f3752']; let s = '', beine = '';
  // sechs Beine an den drei Brustringen
  for (const [i, v] of [[9, -34], [10, -4], [11, 26]]) for (const q of [-1, 1]) { const [x, y, a] = mi[i], o = pol(x, y, B[i] * .4, a + q * 90), k = pol(o[0], o[1], 24, a + q * (90 - v)), e = pol(k[0], k[1], 21, a + q * (90 - v * 1.5 + (v < 0 ? 26 : -34))), t = pol(e[0], e[1], 7, a + q * (v < 0 ? 128 : 36)); beine += band([o, [...k, 1], [...e, 1], t], [9, 8, 5.5, 3], 3); }
  s += g.f(T(beine, 2, 5), F.tinte, 'opacity=".18"') + g.verbund([beine], ['#454e6b', '#1f253a'], '#1a1f31', 1.5);
  // Körperringe vom Ende zum Kopf
  let warze = '', borst = '', licht = '';
  for (let i = 0; i < 12; i++) {
    const [x, y, a] = mi[i], h = B[i] / 2, brust = i > 8; s += g.form(ell(x, y, brust ? 11.5 : 10.5, h, a), g.linU(S, [...pol(x, y, h, a - 90), ...pol(x, y, h, a + 90)]), { s: [2, 3.5], l: [2, 2.5], lo: .3, so: .18 });
    // orange Flecken: Hinterleibsring 1 und 4 seitlich, dazu der Rand des Halsschildes
    if (i === 8 || i === 5) s += [-1, 1].map(q => { const o = pol(x, y, h * .66, a + q * 90); return g.form(ell(o[0], o[1], 7.4, h * .27, a), ['#ffc15a', '#f57a1c'], { s: [1.2, 1.6], l: [1.2, 1.4], lo: .5 }); }).join('');
    if (i === 11) s += [-1, 1].map(q => { const o = pol(x, y, h * .7, a + q * 90); return g.f(ell(o[0], o[1], 7, 3.6, a), '#ff9a33'); }).join('') + g.f(ell(...pol(x, y, 7, a), 3, 8, a), '#ff9a33');
    if (i > 0 && i < 11) for (const u of [-.86, -.3, .3, .86]) { if ((i === 8 || i === 5) && Math.abs(u) > .5) { const o = pol(x, y, h * 1.02, a + (u > 0 ? 90 : -90)); borst += halm(o[0], o[1], a + (u > 0 ? 100 : -100), 8, 2); continue; } const o = pol(x, y, h * Math.abs(u), a + (u > 0 ? 90 : -90)); warze += ell(o[0], o[1], 3.1, 3.4, a); if (Math.abs(u) > .5) for (const k of [-14, 14]) borst += halm(o[0], o[1], a + (u > 0 ? 100 : -100) + k, 10, 2); }
  }
  // Kopf mit Augen und kurzen Fühlern
  const [hx, hy, ha] = mi[n - 1], K = pol(hx, hy, 5, ha);
  s = g.f(borst, '#1a1f31') + s + g.f(warze, '#1d2236') + g.l(kurve([pol(K[0], K[1], 10, ha - 34), pol(K[0], K[1], 19, ha - 30)]) + kurve([pol(K[0], K[1], 10, ha + 34), pol(K[0], K[1], 19, ha + 30)]), '#1a1f31', 2.4) + g.form(ell(K[0], K[1], 10, 11.5, ha), ['#5a6482', '#1c2135'], { s: [2, 2.5], l: [2, 2], lo: .35 });
  return s + [-1, 1].map(q => { const o = pol(K[0], K[1], 7.6, ha + q * 50); return g.f(ell(o[0], o[1], 2.6), '#fff') + g.f(ell(o[0] + .7, o[1], 1.5), F.tinte); }).join('');
}
// Puppe von oben: mit dem Hinterende am Blatt festgeklebt, dort sitzt die abgestreifte Larvenhaut; w = Richtung zum Hinterende.
// Alle Pfade werden gedreht, nicht die Gruppe, damit das Licht von oben links kommt.
function puppe(g, X, Y, k, w) {
  const D = d => T(d, X, Y, w + 90, k), S = d => D(d) + D(T(d, 0, 0, 0, -1, 1)); // S: gespiegelt an der Längsachse
  const um = D(glatt([[0, -56], [18, -51], [33, -35], [46, -10], [53, 16], [50, 40], [34, 57], [0, 63], [-34, 57], [-50, 40], [-53, 16], [-46, -10], [-33, -35], [-18, -51]]));
  // geknitterte Larvenhaut mit Borstenresten
  let bo = ''; for (let i = 0; i < 9; i++) bo += halm(...pol(0, -56, 17, -164 + i * 18.5, 11), -164 + i * 18.5, 9 + (i % 2) * 4, 4);
  const haut = glatt([[-22, -44], [-27, -54], [-20, -60], [-17, -68], [-7, -67], [0, -72], [8, -67], [17, -68], [20, -59], [27, -53], [22, -43], [0, -38]]);
  let ringe = '', fl = ''; [[-43, 25], [-30, 34], [-16, 34], [-1, 29], [14, 24]].forEach(([y, b], i) => { ringe += `M${-b} ${y - 4}Q0 ${y + 7} ${b} ${y - 4}`; if (i > 0) fl += ell([0, 14, 15, 14, 11][i], y - 5.5, 5.8, 4.2, -10); });
  const fluegel = glatt([[44, -14], [54, 14], [50, 40], [34, 52], [14, 44, 1], [22, 24], [31, 2], [34, -14]]);
  let s = g.f(T(um, 6, 10), F.tinte, 'opacity=".22"') + g.f(D(bo), '#262c44') + g.form(D(haut), ['#707a98', '#2f3752'], { s: [3, 4], l: [2, 2], lo: .3, innen: g.l(D('M-14 -62Q-8 -54 -12 -44M-2 -68Q2 -56 -2 -44M12 -64Q8 -54 12 -46'), '#1d2236', 2.4, 'opacity=".6"') });
  s += g.form(um, g.radU(['#ffd07a', '#fb9630', '#d4560e'], X - 26 * k, Y - 24 * k, 88 * k), { s: [8, 9], l: [6, 7], so: .18, lo: .38, innen: g.l(D(ringe), '#b9480c', 3, 'opacity=".75"')
    + g.f(S(fluegel), '#f58a25') + g.l(S(fluegel), '#a63f0a', 3, 'opacity=".75"') + g.f(D(glatt([[-37, 47], [-14, 41], [0, 39], [14, 41], [37, 47], [36, 72], [-36, 72]])), '#ffa53c') + g.l(D('M-37 47Q0 32 37 47'), '#a63f0a', 3, 'opacity=".75"')
    + g.f(S(fl) + S(ell(41, 12, 5, 7, -8)) + S(ell(33, 37, 6, 5)) + S(ell(13, 51, 6.4, 4.6)), F.tinte) });
  return s + g.glanz(X - 27 * k, Y - 24 * k, 7, 15, 52, .55);
}
// Siebenpunkt von oben, Kopf nach oben, ca. 190 × 200
function kaefer(g) {
  let b = ''; for (const q of [-1, 1]) for (const [x, y, kx, ky, ex, ey, tx, ty] of [[46, -30, 76, -46, 88, -68, 97, -74], [58, 6, 88, 4, 104, 20, 114, 21], [48, 46, 73, 62, 80, 85, 89, 92]]) b += band([[q * x, y], [q * kx, ky, 1], [q * ex, ey, 1], [q * tx, ty]], [14, 11, 7, 4], 4);
  let s = g.f(T(b, 5, 9), F.tinte, 'opacity=".2"') + g.f(ell(8, 20, 72, 78), F.tinte, 'opacity=".2"') + g.verbund([b], ['#4d4058', '#17111f'], '#120d1a', 1.5);
  // Fühler mit Keule, Kopf
  s += g.l('M-13 -82Q-22 -94 -34 -95M13 -82Q22 -94 34 -95', '#17111f', 4) + g.f(ell(-36, -95, 6, 4.4, 10) + ell(36, -95, 6, 4.4, -10), '#17111f');
  s += g.form(ell(0, -72, 23, 17), ['#5a4e6a', '#17111f'], { s: [3, 4], l: [2, 3], lo: .3 }) + g.f(ell(-9, -77, 5, 4) + ell(9, -77, 5, 4), '#fff');
  // Halsschild mit weißen Ecken
  s += g.form(glatt([[-41, -44], [-37, -62], [-24, -72], [0, -66], [24, -72], [37, -62], [41, -44], [26, -36], [0, -32], [-26, -36]]), ['#4d4058', '#120d1a'], { s: [3, 4], l: [3, 3], lo: .28, innen: g.f(glatt([[-46, -46], [-42, -66], [-26, -76], [-21, -62], [-29, -50]]) + glatt([[46, -46], [42, -66], [26, -76], [21, -62], [29, -50]]), ['#ffffff', '#e2dcea']) });
  // Flügeldecken: rot, sieben Punkte (je drei und ein gemeinsamer vorn auf der Naht)
  s += g.form(ell(0, 16, 68, 69), g.radU(['#ff8d68', '#ec3a35', '#a3152a'], -22, -16, 104), { s: [9, 10], l: [6, 7], so: .16, lo: .3, innen: g.f(ell(0, -40, 14, 12) + ell(-35, -14, 13, 12) + ell(35, -14, 13, 12) + ell(-26, 24, 13.5, 13) + ell(26, 24, 13.5, 13) + ell(-34, 56, 10, 9, 30) + ell(34, 56, 10, 9, -30), '#1d1526') + g.l('M0 -56L0 88', '#5c0d1c', 3.4) });
  return s + g.glanz(-34, -36, 7, 13, 48, .6) + g.glanz(-52, -8, 3.4, 7, 20, .4);
}

const marienkaefer = bild('marienkaefer', 'Vom Ei zum Marienkäfer', [800, 800], {
  'Eier': [400, 300], 'Larve': [500, 400], 'Puppe': [400, 500], 'Käfer': [300, 400],
}, g => {
  let s = ''; const r = 142, z = zufall(37), HI = f => g.lin(f, [.2, 0, .8, 1]);
  for (let i = 0; i < 4; i++) { const p = []; for (let j = 0; j <= 5; j++) p.push(pol(400, 400, 256, -90 + i * 90 + 35.5 + 12 * j / 5)); s += g.pfeil(p, '#d8433c', 15); }
  s += g.f(ell(400, 400, 104), '#fff6e6', 'opacity=".9"');
  // 1 Eier: aufrecht in einer Gruppe an der Blattunterseite, Blattläuse in der Nähe
  let x = 400, y = 156; { const e = []; [[4, -26], [5, -11], [6, 4], [5, 19], [4, 34]].forEach(([n, dy]) => { for (let i = 0; i < n; i++) e.push([x - 12 + (i - (n - 1) / 2) * 20 + z(-1.5, 1.5), y + dy + 20 + z(-1.5, 1.5), z(-7, 7)]); });
    s += scheibe(g, x, y, r, HI(['#fff2c9', '#ffdf9a']), bl(g, x - 176, y + 62, 344, 220, -14, ['#b9e39c', '#6db870'], '#e6f7cf') + g.f(ell(x - 8, y + 26, 66, 34), F.tinte, 'opacity=".14"') + `<g style="display:none"><g id="${g.id}-ei">${eiForm(g)}</g></g>` + e.sort((a, b) => a[1] - b[1]).map(([a, b, w]) => `<use href="#${g.id}-ei" transform="translate(${a.toFixed(1)} ${b.toFixed(1)}) rotate(${w.toFixed(1)})"/>`).join('') + laus(g, x + 84, y - 4, .8, 150) + laus(g, x + 74, y + 44, .66, 200)); }
  // 2 Larve auf der Jagd nach Blattläusen
  x = 644; y = 400; s += scheibe(g, x, y, r, HI(['#d6f1fb', '#a9dcec']), bl(g, x - 170, y + 74, 350, 210, -22, GRUEN2) + laus(g, x + 86, y - 84, .92, 130) + laus(g, x + 46, y - 100, .68, 60) + g.f(T(ell(0, 0, 102, 20), x - 12, y + 24, -18), F.tinte, 'opacity=".16"') + g.t(larve(g), x - 14, y + 8, 1.12, -14));
  // 3 Puppe, am Blatt angeheftet
  x = 400; y = 644; s += scheibe(g, x, y, r, HI(['#fde3ea', '#f6bccd']), bl(g, x - 168, y + 62, 350, 222, -16, ['#7ac96f', '#2b8450']) + puppe(g, x + 8, y - 2, 1.12, 156));
  // 4 Käfer
  x = 156; y = 400; s += scheibe(g, x, y, r, HI(['#e0f5da', '#aadfae']), bl(g, x + 168, y + 96, 360, 226, 204, GRUEN) + g.t(kaefer(g), x - 2, y + 4, .98, 24));
  // Mitte: Gänseblümchen
  let bf = ''; for (const [l, b, w0] of [[50, 13, 0], [44, 12.5, 12]]) { const d = Array.from({ length: 15 }, (_, i) => blatt(400, 400, l, b, w0 + i * 24, { m: .68, r: .8, u: .4 })); bf += g.verbund(d, g.radU(['#ffffff', '#ffffff', '#ffdbe6'], 396, 394, 56), '#d9b9cc', 1.6, .8); }
  return s + g.f(ell(402, 405, 47), F.tinte, 'opacity=".1"') + bf + g.form(ell(400, 400, 15), g.radU(['#ffe680', '#f7a81b'], 395, 394, 22), { s: [2, 3], l: [2, 2] });
});
export default { marienkaefer };
