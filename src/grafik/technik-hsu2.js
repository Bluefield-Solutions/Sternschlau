// Schaltplan, Wippe, Zahnräder, Papierprofile, Hundesprache, Stempel auf dem Ei
import { F, R, bild, pol, kr, el, rr, eck, glatt, kurve, band, entlang, linie, reihe, hell, dunkel, rad, P, zufall, gras } from './technik-lib.js';
import { halm } from './natur-lib.js';

const METALL = ['#f3f6fb', '#98a5ba'], MESSING = ['#ffe6a0', '#c98f2e'], HOLZ = ['#e3b179', '#a86f3f'];

// ───────── Links der Stromkreis als Bild, rechts derselbe als Schaltplan (gleiche Anordnung, Schalter offen, Lampe aus)
const schaltplan = bild('schaltplan', 'Vom Stromkreis zum Schaltplan', [880, 560], g => {
  const rot = '#f04a43', blau = '#2f7fd0', st = '#2b2140'; let s = g.karte(['#f1fafc', '#cbe7ef']);
  s += g.kachel(18, 18, 412, 524, ['#fff8ea', '#ffe3b8'], 26) + g.kachel(450, 18, 412, 524, '=#fffefa', 26);
  // ── Bild ──
  s += g.boden(222, 508, 104, 11) + g.boden(222, 246, 82, 9, .16) + g.boden(352, 352, 66, 8, .18);
  s += g.rohr(kurve([[154, 220], [104, 224], [66, 270], [62, 350], [92, 398], [134, 384], [166, 372]]), blau, 10);
  s += g.rohr(kurve([[270, 376], [300, 380], [312, 412], [348, 424], [390, 404], [398, 356], [384, 326]]), rot, 10);
  s += g.rohr(kurve([[314, 326], [290, 306], [302, 270], [326, 246], [320, 222], [290, 218]]), rot, 10);
  // Glühlampe, dunkel
  const glas = 'M222 44C262 44 288 72 288 106C288 136 264 148 252 172H192C180 148 156 136 156 106C156 72 182 44 222 44Z';
  s += g.k(glas, ['#ffffff', '#b9c9d6'], { s: [5, 7], so: .1, l: [4, 5], lo: .8, innen: g.schein(206, 88, 54, '#ffffff', .9) });
  s += g.k('M214 174L216 142Q222 137 228 142L230 174Z', ['#ffffff', '#cddbe2'], { s: [2, 2] }) + g.l('M218 144L200 110M226 144L244 110', '#8794aa', 2.8) + g.l('M200 111q3.700 -10 7.400 0t7.400 0t7.400 0t7.400 0t7.400 0t7 -1', '#6d6679', 3.4) + `<path d="${glas}" fill="none" stroke="#8fa6b6" stroke-width="2.500" opacity=".8"/>` + g.glanz(184, 78, 8, 17, 32, .95);
  s += reihe(3, i => g.k(rr(195, 172 + i * 11, 54, 11, 5), ['#f4f7fb', '#93a1b7'], { s: [0, 3], l: [0, 2] }));
  s += g.k(eck([[182, 226], [188, 196], [256, 196], [262, 226]], 6), ['#6a7fa3', '#3c4d70'], { s: [3, 3] }) + g.k(rr(144, 214, 156, 30, 10), ['#6a7fa3', '#3c4d70'], { s: [4, 5] });
  const klemme = (x, y, r = 10) => g.k(kr(x, y, r), METALL, { s: [2, 2.5], l: [1.5, 1.5] }) + g.l(`M${x - r * .5} ${y + r * .32}L${x + r * .5} ${y - r * .32}`, '#5d6a82', 3);
  s += klemme(162, 228) + klemme(282, 228);
  // Schalter, offen: Hebel steht schräg nach oben
  s += g.k(rr(292, 316, 122, 30, 9), HOLZ, { s: [3, 5], innen: g.l('M298 326Q350 320 410 328M298 338Q356 333 412 338', '#8a5a3b', 1.4, 'opacity=".45"') });
  s += g.k(rr(388, 292, 5, 28, 2), METALL, { s: [1, 1], l: [1, 1] }) + g.k(rr(309, 296, 11, 24, 3), METALL, { s: [2, 2] });
  s += g.t(g.k(rr(-4, -4.500, 84, 9, 4), ['#ffffff', '#8e9cb3'], { s: [1, 2], l: [1, 1.5] }) + g.k(rr(62, -9, 34, 18, 9), '#e0403c', { s: [2, 3] }) + g.k(kr(0, 0, 7), METALL, { s: [1, 2], l: [1, 1] }), 315, 300, 1, -38);
  s += g.k(rr(395, 292, 5, 28, 2), METALL, { s: [1, 1], l: [1, 1] }) + klemme(314, 330, 8.5) + klemme(394, 330, 8.5);
  // Flachbatterie 4,5 V: kurze Lasche = Plus, lange Lasche = Minus
  s += g.k(eck([[164, 412], [164, 352], [186, 348], [186, 412]], 4), MESSING, { s: [2, 2] }) + g.k(eck([[256, 412], [256, 368], [278, 364], [278, 412]], 4), MESSING, { s: [2, 2] });
  s += g.k(rr(138, 402, 168, 102, 11), ['#4a6fc4', '#27408c'], { s: [5, 7], innen: g.f('M130 436H314V476H130Z', ['#ffd35c', '#f2a71e']) + g.f(eck([[230, 440], [207, 458], [221, 459], [214, 473], [238, 453], [224, 452]], 2), '=#27408c') }) + g.k(rr(138, 398, 168, 17, 7), ['#35518f', '#1f3370'], { s: [2, 3], l: [2, 2] });
  s += g.l('M259 425H275M267 417V433', '#fff', 4.5) + g.l('M167 425H183', '#fff', 4.5);
  const kroko = (x, y, w, f) => g.t(g.k(eck([[-26, -8], [5, -7], [18, -3], [18, 0], [-26, 0]], 3), f, { s: [1, 1], l: [1, 1.5] }) + g.k(eck([[-26, 1], [18, 1], [18, 4], [5, 8], [-26, 9]], 3), f, { s: [1, 2], l: [1, 1] }) + g.k(kr(-8, 0, 3.5), METALL, { s: [1, 1], l: [1, 1] }), x, y, 1, w);
  s += kroko(170, 370, 0, blau) + kroko(272, 377, 180, rot);
  // ── Schaltplan auf Karopapier ──
  let karo = ''; for (let i = 1; i < 21; i++) karo += `M${450 + i * 20} 18V542`; for (let i = 1; i < 27; i++) karo += `M450 ${18 + i * 20}H862`;
  s += `<g clip-path="${g.clip(rr(450, 18, 412, 524, 26))}"><path d="${karo}" stroke="#a9d3e6" stroke-width="1.500" opacity=".7"/></g>`;
  const L = 510, X = 800, O = 152, U = 412, M = 655, H = (O + U) / 2, r = 40, l = (d, b = 7, x = '') => `<path d="${d}" fill="none" stroke="${st}" stroke-width="${b}" stroke-linejoin="miter"${x}/>`;
  s += l(`M${M - 9} ${U}H${L}V${O}H${M - r}M${M + r} ${O}H${X}V${H - 46}M${X} ${H + 46}V${U}H${M + 11}`); // Leitung
  s += `<circle cx="${M}" cy="${O}" r="${r}" fill="#fffefa" stroke="${st}" stroke-width="7"/>` + l(linie([pol(M, O, r, 45), pol(M, O, r, 225)])) + l(linie([pol(M, O, r, 135), pol(M, O, r, 315)])); // Lampe
  s += l(`M${X} ${H + 48}L${X - 47} ${H - 42}`, 7, ' stroke-linecap="round"'); // Schalter, offen
  s += l(`M${M - 13} ${U - 25}V${U + 25}`, 15) + l(`M${M + 13} ${U - 50}V${U + 50}`, 6.5); // Batterie: kurz und dick = Minus, lang = Plus
  s += g.l(`M${M + 34} ${U - 38}H${M + 58}M${M + 46} ${U - 50}V${U - 26}`, '#e0403c', 6) + g.l(`M${M - 58} ${U - 38}H${M - 34}`, '#2f7fd0', 6);
  return { svg: s, teile: { 'Batterie': [M - 13, U + 12, 556, 492], 'Schalter': [X - 24, H, 664, H], 'Lampe': [M - 28, O - 28, 552, 74], 'Leitung': [L, H] } };
});

// ───────── Zahnräder: Evolventenverzahnung, 24 und 12 Zähne, gleiche Teilung, Achsabstand = Summe der Teilkreisradien
export function zahnrad(z, m, w0 = 0, { al = 25, spiel = .5 } = {}) { // Umriss um (0,0); Mitte eines Zahns bei w0 Grad
  const r = z * m / 2, ra = r + m, rf = r - 1.22 * m, rb = r * Math.cos(rad(al)), inv = a => Math.tan(a) - a, s0 = Math.PI / 2 / z - spiel / 2 / r + inv(rad(al)), q = [];
  const halb = ro => s0 - inv(Math.acos(Math.min(1, rb / ro))); // halbe Zahndicke als Winkel
  const ros = [rf, Math.max(rb, rf + .1), ...[.25, .5, .75, 1].map(t => Math.max(rb, rf) + (ra - Math.max(rb, rf)) * t)];
  for (let i = 0; i < z; i++) { const w = rad(w0) + i * 2 * Math.PI / z, p = (ro, v) => [ro * Math.cos(w + v), ro * Math.sin(w + v)]; q.push(...ros.map(ro => p(ro, -halb(Math.max(ro, rb)))), ...[...ros].reverse().map(ro => p(ro, halb(Math.max(ro, rb))))); }
  return { pfad: linie(q) + 'Z', punkte: q, jeZahn: q.length / z, r, ra, rf };
}
const zahnraeder = bild('zahnraeder', 'Zwei Zahnräder greifen ineinander', [800, 560], g => {
  const m = 14.8, A = [280, 304], B = [280 + 18 * m, 304], G = zahnrad(24, m, 0), K = zahnrad(12, m, 15), D = 16; // Tiefe der Räder
  let s = g.karte(['#fff4df', '#ffdca8']);
  // Werkstattwand mit Brett
  s += g.f(rr(28, 28, 744, 504, 26), g.lin(['#e9c18d', '#c98f58'], [.1, 0, .9, 1])) + g.o(reihe(4, i => g.l(`M28 ${128 + i * 101}H772`, '#8a5a3b', 3)), .28) + g.o(reihe(9, i => g.l(kurve([[44 + (i % 3) * 246, 62 + i * 51], [130 + (i % 3) * 240, 56 + i * 51 + (i % 2) * 8], [214 + (i % 3) * 230, 64 + i * 51]]), '#8a5a3b', 2)), .22);
  const rad1 = (Z, [x, y], f, loch, nabe, marke) => {
    const ganz = Z.pfad + loch.join(''), N = 9;
    // erst Schatten und Dicke beider Räder, dann die Vorderseiten: so sieht man die Zähne ineinandergreifen
    const unten = g.o(g.nutz(Z.pfad, `fill="${F.tinte}" transform="translate(${D + 8} ${D + 12})"`), .16) + `<g fill="${dunkel(f, .5)}" fill-rule="evenodd">${reihe(N, i => g.nutz(ganz, `transform="translate(${R(D * .55 * (N - i) / N)} ${R(D * (N - i) / N)})"`))}</g>`;
    let t = g.nutz(ganz, `fill-rule="evenodd" fill="${g.lin([hell(f, .32), f, dunkel(f, .2)], [.15, .05, .85, .95])}"`);
    if (marke !== undefined) { const i = marke * Z.jeZahn; t += `<path d="${linie(Z.punkte.slice(i + 1, i + Z.jeZahn - 1))}Z" fill="${g.lin(['#ff7d70', '#dc2f2a'])}"/>`; }
    t += g.nutz(Z.pfad, 'fill="none" stroke="#fff" stroke-width="1.600" opacity=".45" transform="scale(.985)"') + g.nutz(ganz, `fill="none" stroke="${dunkel(f, .55)}" stroke-width="2" stroke-linejoin="round"`);
    t += g.k(kr(0, 0, nabe), [hell(f, .4), dunkel(f, .16)], { s: [4, 5], l: [3, 3.5], so: .2 }) + `<path d="${kr(0, 0, nabe)}" fill="none" stroke="${dunkel(f, .5)}" stroke-width="2"/>`;
    t += g.k(kr(0, 0, nabe * .54), METALL, { s: [3, 4], so: .22, l: [2, 2.5], lo: .8 }) + `<path d="${kr(0, 0, nabe * .54)}" fill="none" stroke="#5d6a82" stroke-width="2"/>`;
    return [g.t(unten, x, y), g.t(t, x, y)];
  };
  const speiche = (n, ri, ra, lu, w0) => Array.from({ length: n }, (_, i) => { const a = w0 + i * 360 / n, b = a + 360 / n, wa = lu / ra * 57.3, wi = lu / ri * 57.3; const p = (r, w) => P([pol(0, 0, r, w)]); return `M${p(ra, a + wa)}A${ra} ${ra} 0 0 1 ${p(ra, b - wa)}L${p(ri, b - wi)}A${ri} ${ri} 0 0 0 ${p(ri, a + wi)}Z`; });
  const gr = rad1(G, A, '#f39a2b', speiche(5, 62, 122, 13, -90), 45, 9), kl = rad1(K, B, '#2a9bb0', [], 32); s += gr[0] + kl[0] + gr[1] + kl[1];
  // Drehrichtung: links im Uhrzeigersinn, rechts dagegen
  const bogen = (c, r, a, b, f) => g.pfeil(Array.from({ length: 7 }, (_, i) => pol(...c, r, a + (b - a) * i / 6)), f, 13);
  s += bogen(A, 226, -146, -58, '#e0403c') + bogen(B, 138, -20, -112, '#1f7a9c');
  return { svg: s, teile: { 'großes Zahnrad': [A[0] + 40, A[1] + 138], 'kleines Zahnrad': [B[0] + 40, B[1] + 44, B[0] + 70, 490], 'Zahn': [...pol(...A, G.r + 3, 9 * 15), 76, 494], 'Achse': [A[0], A[1]] } };
});

// ───────── Vier Papierprofile, jedes aus einem gleich großen Blatt; oben links das flache Blatt mit den Faltlinien
const papierprofile = bild('papierprofile', 'Vier Profile aus Papier', [800, 600], g => {
  let s = g.karte(['#fff3dd', '#ffdcb0']);
  const V = [118, -62], KA = 15.6; // Tiefe des Blattes in der Schrägansicht, Kästchenmaß
  // Fläche eines gefalteten Blattes zwischen zwei Knicken, mit Karolinien
  const flaeche = (a, b, f, licht) => {
    const c = [b[0] + V[0], b[1] + V[1]], d = [a[0] + V[0], a[1] + V[1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / KA), F1 = licht >= 0 ? hell(f, licht) : dunkel(f, -licht);
    let k = ''; for (let i = 1; i < n; i++) { const q = [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; k += linie([q, [q[0] + V[0], q[1] + V[1]]]); } for (let i = 1; i < 11; i++) k += linie([[a[0] + V[0] * i / 11, a[1] + V[1] * i / 11], [b[0] + V[0] * i / 11, b[1] + V[1] * i / 11]]);
    return `<path d="${linie([a, b, c, d])}Z" fill="${g.lin([hell(F1, .12), dunkel(F1, .08)], [0, 1, 1, 0])}" stroke="${dunkel(f, .3)}" stroke-width="1.500" stroke-linejoin="round"/><path d="${k}" stroke="${dunkel(f, .42)}" stroke-width="1.200" opacity=".3"/>`;
  };
  const profil = (q, f, li) => { // q: Querschnitt vorn; weiter rechts und weiter oben liegt vor dem Rest
    const t = q.slice(1).map((b, i) => ({ a: q[i], b, l: li[i], o: (q[i][0] + b[0]) * V[0] + (q[i][1] + b[1]) * V[1] })).sort((x, y) => x.o - y.o);
    return t.map(x => flaeche(x.a, x.b, f, x.l)).join('') + g.l(linie(q), dunkel(f, .38), 5) + g.l(linie(q), '#ffffff', 2.4);
  };
  const schatten = (x1, x2, y) => g.o(`<path d="${linie([[x1 + 2, y + 8], [x2 + 16, y + 8], [x2 + V[0] + 16, y + V[1] + 6], [x1 + V[0] + 2, y + V[1] + 6]])}Z" fill="${F.tinte}"/>`, .16);
  const blatt = (f, falten, roll) => g.t(`<path d="M2 4H58V88H2Z" fill="${F.tinte}" opacity=".14"/><path d="M0 0H56V84H0Z" fill="${hell(f, .3)}" stroke="${dunkel(f, .3)}" stroke-width="1.500"/>` + falten.map(x => `<path d="M${R(x * 56)} 3V84" stroke="${dunkel(f, .55)}" stroke-width="2.400" stroke-dasharray="6 4"/>`).join('') + (roll ? g.l('M12 58C14 34 40 30 42 50M42 50l-8 -5M42 50l6 -8', dunkel(f, .55), 2.8) : ''), 22, 24);
  const kachel = (x, y, bg, inh) => { const d = rr(0, 0, 372, 272, 22); return `<path d="${rr(x + 3, y + 5, 372, 272, 22)}" fill="${F.tinte}" opacity=".12"/>` + g.t(`<g clip-path="${g.clip(d)}"><path d="${d}" fill="${g.lin([bg[0], bg[1]], [.1, 0, .8, 1])}"/><path d="M0 168Q190 154 372 166V272H0Z" fill="${g.lin(bg.slice(2), [0, 0, .4, 1])}"/>${inh}</g>`, x, y); };
  const w = g.t(schatten(0, 124, 0) + profil([[0, -124], [0, 0], [124, 0]], '#ff8a63', [-.02, .34]), 104, 236);
  const u = g.t(schatten(0, 126, 0) + profil([[0, -62], [0, 0], [126, 0], [126, -62]], '#ffc83d', [-.02, .4, .06]), 100, 236);
  const zz = [0, 1, 2, 3, 4, 5, 6].map(i => [i * 25.5, i % 2 ? -34 : 0]), z = g.t(schatten(0, 153, 0) + profil(zz, '#4fb7a5', zz.slice(1).map((_, i) => i % 2 ? -.06 : .4)), 84, 236);
  // Röhre: Mantel, vorn offen, die Klebekante liegt oben auf
  const r = 40, nw = Math.atan2(V[1], V[0]) * 180 / Math.PI, f = '#9a7fd6', p1 = pol(0, 0, r, nw - 90), p2 = pol(0, 0, r, nw + 90), da = (a, b = r) => pol(0, 0, b, a);
  const mantel = `M${P([p1])}L${P([[p1[0] + V[0], p1[1] + V[1]]])}A${r} ${r} 0 0 1 ${P([[p2[0] + V[0], p2[1] + V[1]]])}L${P([p2])}Z`;
  let ka = ''; for (let i = 1; i < 11; i++) { const a = [p1[0] + V[0] * i / 11, p1[1] + V[1] * i / 11], b = [p2[0] + V[0] * i / 11, p2[1] + V[1] * i / 11]; ka += `M${P([a])}A${r} ${r} 0 0 1 ${P([b])}`; } for (let i = 0; i < 8; i++) { const a = da(nw - 78 + i * 22.4); ka += linie([a, [a[0] + V[0], a[1] + V[1]]]); }
  const naht = da(-62), naht2 = [naht[0] + V[0], naht[1] + V[1]], ro = g.t(g.o(`<path d="${glatt([[-22, 44], [40, 46], [170, -20], [150, -34], [40, 20]])}" fill="${F.tinte}"/>`, .16) + `<path d="${mantel}" fill="${g.linU([hell(f, .5), hell(f, .12), dunkel(f, .28)], [...p1, ...p2])}" stroke="${dunkel(f, .35)}" stroke-width="1.500"/><path d="${ka}" fill="none" stroke="${dunkel(f, .45)}" stroke-width="1.200" opacity=".3"/>`
    + g.l(linie([naht, naht2]), dunkel(f, .4), 2.6) + [.22, .68].map(t => g.t(`<path d="M-13 -9H13V9H-13Z" fill="#fffbe8" opacity=".82" stroke="#cbbf9a" stroke-width="1"/>`, naht[0] + V[0] * t, naht[1] + V[1] * t, 1, nw)).join('')
    + `<circle r="${r}" fill="${g.linU([dunkel(f, .62), dunkel(f, .3)], [-20, -34, 20, 36])}"/>` + g.l(kr(0, 0, r - 1), dunkel(f, .38), 5) + g.l(kr(0, 0, r - 1), '#ffffff', 2.4) + g.l(kurve([da(-58, r - 1), da(-84, r - 4), da(-112, r - 8), da(-138, r - 10)]), '#ffffff', 2.4), 142, 192);
  s += kachel(20, 20, ['#e2f4fb', '#c5e6f3', '#f0c795', '#d79f66'], blatt('#ff8a63', [.5]) + w) + kachel(408, 20, ['#fdeef0', '#f7d5da', '#e9c08e', '#cf9860'], blatt('#ffc83d', [.25, .75]) + u);
  s += kachel(20, 308, ['#fdf3d3', '#f9e2a6', '#e9c08e', '#cf9860'], blatt('#4fb7a5', [1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6]) + z) + kachel(408, 308, ['#e6f6e4', '#c9e9c8', '#f0c795', '#d79f66'], blatt('#9a7fd6', [], 1) + ro);
  return { svg: s, teile: { 'Winkelprofil': [20 + 104 + 140, 20 + 236 - 34, 334, 232], 'U-Profil': [408 + 100 + 150, 20 + 236 - 46, 722, 100], 'Zickzackprofil': [20 + 84 + 150, 308 + 236 - 48, 334, 400], 'Rundprofil': [408 + 142 + 74, 308 + 192 - 30, 722, 520] } };
});

// ───────── Ei mit Erzeugercode 1-DE-0912345 (Beispiel, erfundene Betriebsnummer), Punktschrift wie vom Eierstempel
const PUNKT = { // 5 × 7 Punkte, je Zeile fünf Bit
  0: [14, 17, 17, 17, 17, 17, 14], 1: [4, 12, 4, 4, 4, 4, 14], 2: [14, 17, 1, 2, 4, 8, 31], 3: [31, 2, 4, 2, 1, 17, 14], 4: [2, 6, 10, 18, 31, 2, 2], 5: [31, 16, 30, 1, 1, 17, 14], 9: [14, 17, 17, 15, 1, 2, 12],
  D: [30, 9, 9, 9, 9, 9, 30], E: [31, 16, 16, 30, 16, 16, 31], '-': [0, 0, 0, 14, 0, 0, 0],
};
const eiStempel = bild('ei-stempel', 'Der Stempel auf dem Ei', [800, 560], g => {
  const z = zufall(23), X = 402, Y = 236; let s = g.karte(['#e6f5e3', '#bfe0bd']);
  // Tischbrett und Nest aus Stroh
  s += g.f('M0 392H800V560H0Z', ['#e6b47c', '#bd8450']) + g.o(g.l('M0 446H800M0 506H800', '#8a5a3b', 3), .28) + g.boden(404, 506, 372, 30, .26);
  const halme = (n, o, u, breit, f, b) => { let d = ''; for (let i = 0; i < n; i++) { const t = z(-1, 1), x = X + t * breit, y = z(o, u) + (1 - t * t) * 34, l = z(60, 130), w = z(-26, 26) + t * -24, a = pol(x, y, l / 2, w), e = pol(x, y, l / 2, w + 180); d += `M${P([a])}Q${R(x + z(-8, 8))} ${R(y + z(4, 18))} ${P([e])}`; } return g.l(d, f, b); };
  s += halme(70, 372, 440, 318, '#a8772f', 8) + halme(80, 366, 440, 312, '#dcae55', 6.500) + halme(70, 366, 436, 306, '#f3d27e', 4);
  // Ei
  const ei = 'M712 236C712 356 590 444 420 444C226 444 92 366 92 246C92 118 232 32 416 32C590 32 712 118 712 236Z';
  let sp = ''; for (let i = 0; i < 120; i++) { const [x, y] = pol(X, Y + 2, Math.sqrt(z(0, 1)) * 300, z(0, 360), 200); if (y < 176 || y > 292) sp += el(x, y, z(1.2, 4), z(1.2, 3.4)); }
  s += g.k(ei, g.rad(['#fff1dc', '#f8d3a6', '#e3a566', '#c07c42'], .34, .24, .9), { s: [12, 14], so: .1, l: [6, 7], lo: .4, innen: g.f(sp, '=#a9672f', 'opacity=".42"') + g.f(el(410, 474, 330, 84), g.rad([['#7a4420', .5], ['#7a4420', 0]], .5, .5, .5)) }) + g.glanz(264, 92, 78, 24, -21, .55) + g.glanz(166, 156, 16, 9, -48, .5);
  // Stempel: folgt der Wölbung
  const text = '1-DE-0912345', q = 6.8, h = 9.8, sp1 = 6.9, bx = (text.length - 1) * sp1 + 4, wo = (c, r) => { const x = X + (c - bx / 2) * q; return [x, Y - 20 + (r - 3) * h + ((x - X) / 260) ** 2 * 10]; };
  let pk = ''; [...text].forEach((b, i) => PUNKT[b].forEach((v, r) => { for (let c = 0; c < 5; c++) if (v >> (4 - c) & 1) { const [x, y] = wo(i * sp1 + c, r); pk += kr(x + z(-.25, .25), y + z(-.25, .25), z(4.2, 4.6)); } }));
  s += g.f(pk, '=#8e1a34', 'transform="translate(.9 1.2)" opacity=".35"') + g.f(pk, '=#c22a33');
  // farbige Klammern unter den vier Teilen
  const teil = (a, b, f) => { const c1 = a * sp1 - .4, c2 = b * sp1 + 4.4, n = 5, pt = Array.from({ length: n }, (_, i) => { const p = wo(c1 + (c2 - c1) * i / (n - 1), 3); return [p[0], p[1] + 58]; }), d = `M${P([[pt[0][0], pt[0][1] - 11]])}L${kurve(pt).slice(1)}L${P([[pt[n - 1][0], pt[n - 1][1] - 11]])}`; return g.l(d, '#ffffff', 11.500, 'opacity=".7"') + g.l(d, f, 6); };
  s += teil(0, 0, '#2f8f4e') + teil(2, 3, '#e07a10') + teil(5, 6, '#2f7fd0') + teil(7, 11, '#8a4fc0');
  // Stroh vor dem Ei, Feder
  s += halme(46, 408, 446, 300, '#a8772f', 8) + halme(56, 404, 448, 306, '#e2b65e', 6.500) + halme(50, 404, 446, 300, '#f8dc8e', 4);
  s += g.t(g.k('M0 0C20 -30 70 -42 122 -30C96 -4 44 16 0 0Z', ['#ffffff', '#d9cfc4'], { s: [3, 4] }) + g.l('M-22 10Q40 -8 112 -27', '#b7a898', 3) + g.l('M36 -5L52 -28M62 -12L80 -31M44 -7L66 3M70 -14L90 -9', '#c9bdb0', 2), 610, 520, 1, -8);
  const u = (a, b) => { const m = wo((a * sp1 + b * sp1 + 4) / 2, 3); return [R(m[0]), R(m[1] + 58)]; };
  return { svg: s, teile: { 'Haltung': [...u(0, 0), 96, 392], 'Land': [...u(2, 3), 262, 400], 'Bundesland': [...u(5, 6), 412, 412], 'Betrieb': [...u(7, 11), 572, 400] } };
});

// ───────── Wippe als Hebel: langer Kraftarm, kurzer Lastarm; das Kind drückt den schweren Sack hoch
const wippe = bild('wippe', 'Die Wippe ist ein Hebel', [800, 560], g => {
  const z = zufall(31), C = [474, 366], W = -9, B = (a, h = 0) => { const c = Math.cos(rad(W)), n = Math.sin(rad(W)); return [C[0] + a * c + h * n, C[1] + a * n - h * c]; }; // a entlang des Bretts, h darüber
  const KA = -318, LA = 150, gruen = '#3fa565', rot = '#ee6a3a';
  let s = g.karte(['#dff4fd', '#a9dcf3']) + g.wolke(96, 66, .82) + g.wolke(470, 52, .62) + g.wolke(660, 104, .5);
  s += g.f('M0 380C120 326 260 340 380 372S640 330 800 356V560H0Z', ['#bfe3a0', '#8ecb7f']) + g.baum(724, 404, .86, '#5bb85a') + g.baum(372, 392, .74, '#6cc067') + g.baum(326, 394, .5, '#4aa553');
  s += g.f('M0 432C160 416 420 420 800 428V560H0Z', ['#86cb6c', '#4f9f55']) + g.f('M60 476C120 446 640 440 730 470C764 486 720 510 400 512S20 504 60 476Z', ['#f3d9a4', '#dcb374']) + g.o(g.f(Array.from({ length: 40 }, () => kr(z(110, 690), z(464, 502), z(1.500, 3))).join(''), '=#b98d50'), .5);
  s += g.f(gras(0, 800, 556, 16, z, 60), '=#3f8f4c', 'opacity=".55"') + g.f(gras(10, 110, 456, 14, z, 12) + gras(700, 800, 452, 14, z, 12), '=#4f9f55');
  // Bock mit Achse
  s += g.boden(474, 486, 84, 10, .26) + g.boden(166, 488, 80, 9, .24) + g.boden(630, 488, 78, 8, .14);
  s += g.k(eck([[C[0] - 12, C[1] - 4], [C[0] + 24, C[1] - 4], [C[0] + 66, 484], [C[0] + 34, 484], [C[0] + 6, 400], [C[0] - 22, 484], [C[0] - 54, 484]], 6), ['#7b8fb0', '#46587d'], { s: [4, 5] });
  // Brett: zwei Farben, damit man beide Arme sieht
  const brett = (a, b, f, r) => g.t(g.k(rr(a, -11, b - a, 22, r), [hell(f, .3), dunkel(f, .1)], { s: [0, 6], so: .2, l: [0, 4], lo: .45, innen: g.l(`M${a + 14} -1H${b - 14}`, dunkel(f, .3), 1.500, 'opacity=".4"') }), ...C, 1, W);
  const sitz = B(KA, 11);
  // hinteres Bein
  const bein = (dx, dy, hose, schuh) => { const [x, y] = [sitz[0] + dx, sitz[1] + dy], kn = [x + 60, y + 0], fu = [x + 50, 470 + dy * .5]; return g.k(band([[x - 6, y - 14], [x + 34, y - 15], kn, [x + 56, y + 26], fu], [34, 31, 26, 21, 19]), hose, { s: [4, 5], l: [3, 3] }) + g.k(glatt([[fu[0] - 14, fu[1] - 6], [fu[0] + 8, fu[1] - 8], [fu[0] + 34, fu[1] + 4], [fu[0] + 38, fu[1] + 14, 1], [fu[0] - 14, fu[1] + 14, 1]]), schuh, { s: [3, 4], l: [2, 3] }) + g.l(`M${R(fu[0] - 12)} ${R(fu[1] + 14)}H${R(fu[0] + 36)}`, '#fffaf0', 4.500); };
  s += bein(12, -7, ['#3f5f9c', '#2c4478'], ['#d9443c', '#a52c2c']);
  // Haltebügel, Bretter, Gummipuffer
  const hg = B(KA + 76, 8), ho = B(KA + 80, 50);
  s += g.rohr(linie([hg, ho]), '#8a97ae', 9) + brett(-372, 4, gruen, 9) + brett(-4, 206, rot, 9);
  // Sack auf dem kurzen Arm
  const [x, y] = B(LA, 9), sack = glatt([[-20, -112], [20, -112], [30, -98], [58, -62], [68, -20], [58, 0], [0, 4], [-58, 0], [-68, -20], [-58, -62], [-30, -98]]);
  const eisen = 'M-9 -14A12 12 0 1 1 9 -14L17 -14Q21 -14 22 -10L28 20Q28 25 23 25H-23Q-28 25 -28 20L-22 -10Q-21 -14 -17 -14ZM-6 -21A6 6 0 1 0 6 -21A6 6 0 1 0 -6 -21Z';
  s += g.t(g.k(glatt([[-14, -110], [-30, -136], [-12, -130], [0, -142], [14, -130], [32, -134], [14, -110]]), ['#d9b57e', '#a87c48'], { s: [3, 4] }) + g.k(sack, ['#e9c891', '#b98a52'], { s: [9, 9], l: [5, 5], innen: g.o(g.l(reihe(9, i => `M-80 ${-104 + i * 13}Q0 ${-92 + i * 13} 80 ${-104 + i * 13}`) + reihe(11, i => `M${-62 + i * 12.500} -112Q${-74 + i * 15} -50 ${-66 + i * 13} 6`), '#8a5a3b', 1.300), .28) }) + g.rohr('M-21 -110Q0 -102 21 -110', '#c0392f', 8) + g.l('M18 -107Q34 -104 36 -90M18 -107Q30 -98 26 -86', '#c0392f', 5) + `<path d="${eisen}" fill="#5c4030" fill-rule="evenodd" opacity=".85" transform="translate(0 -40) scale(1.050)"/>`, x, y, 1, W * .7);
  // Achse
  s += g.k(kr(...C, 19), METALL, { s: [3, 4], l: [2.500, 3], lo: .8 }) + g.l(kr(...C, 19), '#5d6a82', 2) + g.k(kr(...C, 8), ['#8794aa', '#4a5873'], { s: [1, 2], l: [1, 1] });
  // Kind
  const haut = ['#f3c29a', '#d9966b'], hemd = ['#ffd95a', '#f0a92a'], haar = '#5a3420', [kx, ky] = sitz, kop = [kx + 4, ky - 122];
  const hand = B(KA + 80, 54);
  s += g.k(band([[kx + 10, ky - 70], [kx + 34, ky - 50], [hand[0] - 2, hand[1] - 2]], [20, 17, 14]), [dunkel(haut[0], .12), dunkel(haut[1], .12)], { s: [2, 3] });
  s += bein(-2, 0, ['#5c82c9', '#3a5a9c'], ['#f0584d', '#c23a36']);
  s += g.k(glatt([[kx - 24, ky - 82], [kx, ky - 90], [kx + 24, ky - 80], [kx + 28, ky - 40], [kx + 24, ky + 2], [kx - 6, ky + 8], [kx - 28, ky + 2], [kx - 32, ky - 40]]), hemd, { s: [6, 6], l: [4, 5], innen: g.l(`M${R(kx - 40)} ${R(ky - 48)}Q${R(kx)} ${R(ky - 40)} ${R(kx + 40)} ${R(ky - 48)}M${R(kx - 40)} ${R(ky - 28)}Q${R(kx)} ${R(ky - 20)} ${R(kx + 40)} ${R(ky - 28)}`, '#e4572e', 7, 'opacity=".85"') });
  s += g.t(g.k('M-10 -4H10V16H-10Z', [dunkel(haut[0], .1), dunkel(haut[1], .15)], { lo: 0 }), kx + 2, ky - 96);
  // Kopf, Blick nach rechts zum Sack
  s += g.t(g.k(glatt([[-40, -8], [-30, -36], [0, -47], [30, -36], [38, -8], [32, 22], [4, 34], [-28, 22]]), [hell(haar, .16), dunkel(haar, .1)], { s: [5, 5] })
    + g.k(glatt([[-20, -14], [-8, -28], [18, -28], [35, -10], [39, 6], [34, 24], [14, 35], [-8, 30], [-20, 12]]), haut, { s: [4, 5], l: [3, 3] })
    + g.k(glatt([[-38, -14], [-28, -38], [2, -49], [32, -38], [40, -14], [30, -20], [22, -26], [6, -20], [-8, -14], [-16, 2], [-22, 14], [-34, 8]]), [hell(haar, .22), haar], { s: [4, 4], l: [4, 4], lo: .22 })
    + g.k(el(-17, 6, 7, 9), haut, { s: [2, 2], l: [1, 1] }) + g.f(el(11, 3, 4, 5.500) + el(29, 3, 3.600, 5.300), '=' + F.tinte) + g.f(kr(12.500, 1, 1.500) + kr(30, 1, 1.400), '=#ffffff') + g.l('M6 -8Q11 -12 16 -9M26 -9Q30 -12 34 -8', haar, 2.600)
    + g.f(el(4, 15, 7, 5) + el(33, 15, 4.500, 4.500), '=#f08a6a', 'opacity=".45"') + g.l('M22 6Q26 11 21 12', '#b8704a', 2.200) + g.k('M11 18Q21 24 30 18Q28 29 20 29T11 18Z', ['#a8323a', '#7d1f2e'], { so: 0, lo: 0 }) + g.f('M13 19.500Q21 24 28.500 19.500Q27 23 21 23T13 19.500Z', '=#ffffff'), ...kop, 1.06, 4);
  // vorderer Arm am Bügel
  s += g.k(kr(...hand, 9.500), haut, { s: [2, 2], l: [1, 2] }) + g.k(band([[kx - 6, ky - 70], [kx + 18, ky - 40], [kx + 48, ky - 46], [hand[0], hand[1] + 1]], [21, 18, 16, 14]), haut, { s: [3, 4], l: [2, 3] }) + g.k(band([[kx - 8, ky - 76], [kx + 6, ky - 54], [kx + 14, ky - 44]], [27, 25, 23]), hemd, { s: [3, 4], l: [3, 3] }) + g.rohr(linie([[hand[0] - 13, hand[1] - 1], [hand[0] + 13, hand[1] - 1]]), '#2b2140', 8) + g.k(rr(hand[0] - 8, hand[1] - 8, 16, 15, 7), haut, { s: [2, 2], l: [1, 2] });
  // Armlängen am Boden, Bewegung
  const mass = (a, b, f, r) => { const q = `M${a + 14} 530H${b - 14}`, sp = `M${a + 20} 519L${a + 4} 530L${a + 20} 541ZM${b - 20} 519L${b - 4} 530L${b - 20} 541Z`; return g.l(q, '#ffffff', 13) + g.l(sp, '#ffffff', 9) + g.l(q, f, 7) + `<path d="${sp}" fill="${f}" stroke="${f}" stroke-width="3" stroke-linejoin="round"/>`; }, lot = (a, o) => g.l(`M${R(a)} ${R(o)}V530`, '#ffffff', 3.500, 'stroke-dasharray="1 9" opacity=".95"');
  s += lot(sitz[0], 478) + lot(C[0], 492) + lot(x, y + 30) + mass(sitz[0], C[0], '#1f7d47', 1) + mass(C[0], x, '#d64a1c', 1);
  s += g.pfeil([[62, 226], [62, 256], [62, 290]], '#1f7d47', 15) + g.pfeil([[738, 286], [738, 254], [738, 220]], '#d64a1c', 15);
  const pa = B(-190), pl = B(62);
  return { svg: s, teile: { 'Drehpunkt': [C[0], C[1], 440, 236], 'Kraftarm': [R(pa[0]), R(pa[1]), 306, 316], 'Lastarm': [R(pl[0]), R(pl[1]), 562, 440], 'Last': [R(x), R(y - 50), 610, 172] } };
});

// ───────── Hundesprache: derselbe Hund freundlich, ängstlich und drohend (Blick nach rechts, Boden bei y = 240)
const FELL = ['#f0b46a', '#d58a3c', '#b06a28'], FERN = ['#b9773a', '#8d5526'], WEISS = ['#fffaf0', '#ecd8ba'], SATTEL = '#8a4f24';
function hund(g, o) {
  const z = zufall(o.saat); let s = '';
  const bein = (p, w, f) => { const [x, y] = p.at(-1); return g.k(band(p, w, 3), f, { s: [4, 4], l: [3, 3] }) + g.k(glatt([[x - 11, y - 12], [x + 6, y - 13], [x + 21, y - 5], [x + 23, y + 3, 1], [x - 11, y + 3, 1]]), f === FERN ? ['#d9c3a2', '#b99c76'] : WEISS, { s: [2, 3], l: [2, 2] }) + g.l(`M${x + 9} ${y + 1}V${y - 4}M${x + 16} ${y + 1}V${y - 3}`, '#b08a5e', 1.800); };
  const rute = () => { const q = entlang(o.rute, 6), n = q.length, B = o.ruteB; let d = ''; q.slice(2, -1).forEach(([x, y, a, t], i) => { const b = B * (.55 + .5 * Math.sin(Math.PI * Math.min(1, t * 1.15))); d += halm(x, y, a + 148, b * (.75 + (i % 2) * .15) * (o.straeuben ? 1.35 : 1), 9, 10) + halm(x, y, a - 148, b * (.75 + (i % 2) * .15) * (o.straeuben ? 1.35 : 1), 9, -10); }); const e = q[n - 1];
    const form = band(o.rute, o.rute.map((_, i) => B * [.72, 1, 1.12, 1, .55][Math.min(4, Math.round(i * 4 / (o.rute.length - 1)))]), 4);
    return g.f(d, '=' + FELL[1]) + g.k(form, FELL, { s: [3, 4], l: [3, 3], innen: g.f(el(e[0], e[1], B * 1.15, B * 1.15), '=#fffaf0') }) + g.f(halm(e[0], e[1], e[2], B * .8, B * .55, 14), '=#fffaf0'); };
  if (!o.ruteVorn) s += rute();
  s += bein(o.hintenFern, [40, 28, 17, 15], FERN) + bein(o.vornFern, [30, 21, 16, 15], FERN);
  if (o.ruteVorn) s += rute();
  s += bein(o.hinten, [38, 30, 18, 16], FELL) + bein(o.vorn, [36, 28, 20, 17], FELL);
  // Nackenhaare hinter dem Rücken
  if (o.straeuben) { let a = '', b = ''; entlang(o.kamm, 8).forEach(([x, y, w], i) => { const L = 30 - i * .55; a += halm(x, y + 9, w + 78 + z(-7, 7), L + z(-3, 5), 11, -8); b += halm(x + 3, y + 10, w + 82 + z(-7, 7), L * .7, 7, -8); }); s += g.f(a, '=#5a3118') + g.f(b, '=' + SATTEL); }
  s += g.k(glatt(o.leib), g.linU(FELL, [150, o.oben, 190, o.unten]), { s: [6, 8], l: [4, 5], innen: g.f(glatt(o.sattel), '=' + SATTEL, 'opacity=".8"') + g.f(glatt(o.brust), WEISS) });
  let fl = ''; o.fell.forEach(([x, y, w]) => { for (let i = 0; i < 4; i++) fl += halm(x + z(-12, 12), y + z(-7, 7), w + z(-12, 12), z(9, 14), 2.600, 14); }); s += g.f(fl, '=#ffdca6', 'opacity=".55"');
  s += g.k(glatt(o.schenkel), FELL, { s: [5, 6], l: [4, 4], so: .12 }) + g.l(kurve(o.schulter), dunkel(FELL[1], .28), 3, 'opacity=".55"');
  // Kopf
  const ohr = (x, y, w, f) => g.t(g.k(glatt([[-15, 8], [-14, -16], [-3, -46, 1], [12, -20], [15, 6], [2, 14]]), f ? FERN : [SATTEL, '#6b3a1a'], { s: [3, 3], l: [2, 3] }) + (f ? '' : g.f(glatt([[-7, 2], [-6, -14], [-1, -34, 1], [6, -16], [8, 0]]), '=#f0a898', `opacity="${o.ohrInnen ?? .8}"`)), x, y, 1, w);
  const fang = o.kopfArt === 'droh', froh = o.kopfArt === 'froh'; let k = ohr(8, -27, o.ohr + 12, 1);
  if (froh) k += g.k(glatt([[8, 16], [30, 22], [58, 26], [64, 33], [52, 42], [26, 40], [4, 30]]), WEISS, { s: [3, 3] }) + g.f(glatt([[14, 16], [62, 18], [58, 28], [28, 32], [12, 26]]), '=#7d1f2e') + g.k(glatt([[30, 24], [54, 22], [62, 30], [62, 48], [52, 57], [43, 48], [40, 34]]), ['#ff9d9a', '#e35d6c'], { s: [2, 3], l: [2, 2] }) + g.l('M52 28L53 45', '#c9455a', 2);
  if (fang) k += g.k(glatt([[4, 14], [26, 22], [56, 26], [64, 32], [54, 40], [26, 40], [2, 30]]), WEISS, { s: [3, 3] }) + g.f(glatt([[14, 10], [66, 8], [62, 28], [26, 30], [12, 24]]), '=#7d1f2e') + g.f([[24, 0], [33, 0], [42, 0]].map(([x]) => `M${x} 28L${x + 4} 20L${x + 8} 28Z`).join('') + 'M52 29L57 14L62 29Z', '=#ffffff');
  const kopf = o.kopfArt === 'angst' ? [[-34, -4], [-24, -27], [2, -34], [22, -24], [34, -10], [58, -5], [70, 3], [69, 15], [50, 25], [24, 28], [-4, 30], [-28, 20]] : fang ? [[-34, -4], [-24, -27], [2, -34], [22, -25], [34, -13], [56, -11], [70, -5], [71, 6], [60, 13], [40, 13], [22, 16], [4, 28], [-24, 24]] : [[-34, -4], [-24, -27], [2, -34], [22, -24], [34, -10], [58, -6], [70, 2], [69, 13], [54, 20], [30, 20], [14, 20], [2, 30], [-24, 24]];
  k += g.k(glatt(kopf), g.linU(FELL, [-10, -34, 10, 34]), { s: [4, 5], l: [3, 4], innen: g.f(glatt([[20, 34], [16, 8], [26, -6], [44, -14], [90, -14], [90, 34]]), WEISS) + g.f(glatt([[-40, -40], [6, -40], [12, -28], [-6, -16], [-22, 6], [-44, 20]]), '=' + SATTEL, 'opacity=".62"') });
  if (fang) k += g.f([[22, 0], [31, 0], [40, 0]].map(([x]) => `M${x} 13L${x + 4} 21L${x + 8} 13Z`).join('') + 'M52 12L57 28L62 12Z', '=#ffffff', 'stroke="#d8c8b4" stroke-width=".8"') + g.l('M14 18Q24 12 40 12.500T66 9', '#5c2230', 2.600) + g.l('M36 -7Q40 -2 38 4M44 -8Q48 -3 46 3M52 -8Q56 -4 54 2', '#a67c52', 2.400);
  if (froh) k += g.l('M8 14Q22 21 40 20T67 14', '#6b3a1a', 2.600) + g.l('M8 14Q4 11 5 7', '#6b3a1a', 2.400);
  if (o.kopfArt === 'angst') k += g.l('M14 19Q30 17 46 17T66 12', '#6b3a1a', 2.600) + g.l('M14 19Q9 21 7 17', '#6b3a1a', 2.400);
  k += g.k(glatt([[56, -9], [68, -8], [75, 0], [70, 7], [60, 4]]), ['#5a4a5e', '#231a33'], { s: [2, 2], l: [2, 2], lo: .3 }) + g.f([[40, 8], [46, 11], [48, 6]].map(([x, y]) => kr(x, y, 1.300)).join(''), '=#b08a5e');
  if (froh) k += g.f(el(16, -9, 6.200, 7), '=' + F.tinte) + g.f(kr(18.500, -12, 2.300) + kr(14, -6, 1.100), '=#ffffff') + g.l('M7 -20Q14 -25 22 -21', '#6b3a1a', 2.800);
  if (o.kopfArt === 'angst') k += g.f(el(16, -8, 8.500, 8.500), '=#ffffff') + g.f(el(12.500, -7, 5.200, 6.600), '=' + F.tinte) + g.f(kr(14, -10, 1.800), '=#ffffff') + g.l(el(16, -8, 8.500, 8.500), '#6b3a1a', 2) + g.l('M4 -17Q10 -25 20 -25', '#6b3a1a', 2.800);
  if (fang) k += g.f('M7 -11Q16 -13 26 -6Q18 -1 11 -4Z', '=#ffe27a') + g.f(kr(17.500, -7, 3.600), '=' + F.tinte) + g.l('M3 -19L27 -9', '#4a2612', 4.500);
  k += ohr(-14, -25, o.ohr, 0); const [kx, ky, kw] = o.kopf; s += g.t(k, kx, ky, 1.040, kw, 1.140);
  return s;
}
const hundesprache = bild('hundesprache', 'Was der Hund mit dem Körper sagt', [800, 640], g => {
  const POSE = {
    freundlich: { saat: 5, kopfArt: 'froh', ohr: -30, kopf: [282, 84, -4], oben: 100, unten: 190, rute: [[92, 128], [66, 122], [42, 108], [24, 90], [14, 68]], ruteB: 20,
      leib: [[84, 130], [100, 113], [140, 113], [190, 114], [222, 104], [252, 72], [290, 84], [288, 112], [272, 140], [262, 170], [232, 188], [180, 180], [136, 168], [98, 170]], sattel: [[100, 104], [190, 102], [230, 92], [226, 124], [180, 142], [120, 138]], brust: [[300, 96], [266, 116], [252, 148], [240, 176], [262, 200], [310, 160]],
      schenkel: [[84, 128], [112, 122], [140, 146], [136, 178], [110, 192], [86, 174], [78, 148]], hinten: [[108, 160], [118, 186], [92, 210], [96, 237]], hintenFern: [[128, 156], [144, 184], [122, 208], [128, 234]], vorn: [[234, 150], [231, 186], [235, 212], [236, 237]], vornFern: [[256, 150], [262, 184], [264, 210], [266, 234]], schulter: [[222, 142], [214, 160], [218, 178]], fell: [[160, 128, 170], [200, 126, 170], [240, 120, 130]] },
    aengstlich: { saat: 6, kopfArt: 'angst', ohr: -116, ohrInnen: 0, kopf: [286, 162, 9], oben: 130, unten: 206, ruteVorn: 1, rute: [[94, 162], [68, 176], [60, 204], [84, 224], [128, 222], [172, 210], [198, 206]], ruteB: 18,
      leib: [[84, 168], [98, 146], [134, 128], [176, 126], [220, 140], [254, 138], [288, 148], [284, 176], [264, 188], [244, 200], [210, 202], [166, 192], [122, 192], [92, 190]], sattel: [[94, 134], [150, 116], [210, 126], [240, 136], [214, 156], [160, 152], [112, 160]], brust: [[306, 160], [274, 174], [252, 188], [232, 198], [240, 220], [300, 200]],
      schenkel: [[80, 172], [104, 154], [134, 166], [146, 192], [124, 212], [94, 208], [76, 192]], hinten: [[106, 184], [134, 204], [96, 220], [104, 237]], hintenFern: [[126, 184], [152, 206], [120, 220], [130, 234]], vorn: [[238, 178], [216, 202], [230, 220], [240, 237]], vornFern: [[256, 178], [246, 202], [258, 220], [270, 234]], schulter: [[222, 158], [212, 172], [218, 188]], fell: [[150, 144, 168], [190, 144, 176], [230, 152, 190]] },
    drohend: { saat: 7, kopfArt: 'droh', ohr: 14, kopf: [298, 84, 5], oben: 80, unten: 176, straeuben: 1, kamm: [[258, 66], [222, 88], [170, 100], [112, 102]], rute: [[92, 116], [74, 92], [64, 62], [64, 34], [72, 10]], ruteB: 20,
      leib: [[84, 118], [100, 101], [140, 102], [190, 100], [226, 88], [258, 66], [298, 70], [298, 100], [282, 130], [272, 158], [240, 176], [186, 168], [138, 156], [98, 160]], sattel: [[100, 92], [190, 88], [236, 74], [262, 58], [262, 86], [230, 112], [180, 130], [120, 126]], brust: [[312, 86], [280, 104], [264, 136], [250, 164], [272, 188], [322, 150]],
      schenkel: [[84, 116], [112, 110], [140, 134], [134, 170], [108, 184], [86, 164], [78, 136]], hinten: [[108, 150], [112, 182], [88, 206], [86, 237]], hintenFern: [[128, 146], [138, 180], [116, 204], [114, 234]], vorn: [[246, 140], [250, 178], [254, 208], [256, 237]], vornFern: [[266, 138], [274, 176], [280, 206], [284, 234]], schulter: [[232, 130], [226, 148], [232, 164]], fell: [[160, 118, 170], [200, 112, 168]] },
  };
  let s = g.karte(['#fff3dd', '#ffdcb0']);
  const karte = (x, y, c, inh) => { const d = rr(0, 0, 376, 292, 24); return `<path d="${rr(x + 3, y + 5, 376, 292, 24)}" fill="${F.tinte}" opacity=".12"/>` + g.t(`<g clip-path="${g.clip(d)}"><path d="${d}" fill="${g.lin([c[0], c[1]], [.1, 0, .7, 1])}"/><path d="M0 232Q180 214 376 230V292H0Z" fill="${g.lin(['#a5d98a', '#6bb565'])}"/>${inh}</g>`, x, y); };
  const strich = (d, f) => g.l(d, f, 5);
  s += karte(18, 18, ['#e3f6fd', '#bfe6f5'], g.boden(176, 260, 132, 12, .26) + g.t(strich('M4 108Q-10 90 -4 66M48 58Q40 42 24 36', '#ffffff') + hund(g, POSE.freundlich), 18, 28, .96));
  s += karte(406, 18, ['#f3ecfb', '#d9cbee'], g.boden(182, 260, 136, 12, .28) + g.t(strich('M40 150Q30 158 38 166Q30 174 38 182M352 104Q362 110 354 118Q364 124 356 132', '#8f79b8') + hund(g, POSE.aengstlich), 4, 28, .96));
  s += karte(212, 328, ['#ffe9d9', '#ffc3ad'], g.boden(172, 260, 136, 12, .28) + g.t(strich('M384 62L400 55M385 88H398M384 114L400 121', '#e0403c') + hund(g, POSE.drohend), -14, 28, .96));
  const pfote = (x, y, w, k) => g.t(g.f(glatt([[-13, 4], [-6, -7], [6, -7], [13, 4], [7, 12], [-7, 12]]) + el(-15, -9, 5, 7, -20) + el(-5, -18, 5, 7) + el(6, -18, 5, 7) + el(16, -9, 5, 7, 20), '=#e2a765', 'opacity=".42"'), x, y, k, w);
  s += pfote(62, 392, -24, 1.100) + pfote(134, 452, 12, 1.100) + pfote(70, 528, -12, 1.100) + pfote(146, 590, 20, 1.100) + pfote(668, 392, 18, 1.100) + pfote(742, 450, -14, 1.100) + pfote(664, 526, 14, 1.100) + pfote(736, 588, -20, 1.100);
  return { svg: s, teile: { 'freundlich': [206, 176, 212, 78], 'ängstlich': [566, 196, 556, 88], 'drohend': [356, 498, 374, 390] } };
});

export default { schaltplan, wippe, zahnraeder, papierprofile, hundesprache, 'ei-stempel': eiStempel };
