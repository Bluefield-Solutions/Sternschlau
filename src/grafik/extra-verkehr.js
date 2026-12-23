// Radfahrprüfung von oben: toter Winkel und Linksabbiegen (Rechtsverkehr)
import { F, R, bild, pol, kr, el, rr, eck, band, linie, reihe, hell, dunkel, rad, sektor, zufall } from './technik-lib.js';
import { wolke } from './natur-lib.js';

const STAHL = ['#dfe6f0', '#7f8ba1'], DUNKEL = ['#5a5468', '#2b2140'], HAUT = ['#ffdcc0', '#eeb189'];
const drehe = ([a, b], w) => { const c = Math.cos(rad(w)), s = Math.sin(rad(w)); return [R(a * c - b * s), R(a * s + b * c)]; };
// gedrehte Figur (w = Fahrtrichtung, 0° = nach oben, im Uhrzeigersinn); Licht und Schatten bleiben in Bildrichtung
const dreh = (g, x, y, w, k, malen) => {
  const v = p => drehe(p, -w), K = (d, f, o = {}) => g.k(d, f, { ...o, s: v(o.s ?? [3, 4]), l: v(o.l ?? [2, 2.5]) }), S = (d, h = [5, 8], o = .24) => `<path d="${d}" transform="translate(${v(h).join(' ')})" fill="${F.tinte}" opacity="${o}"/>`;
  return g.t(malen(K, S), x, y, k, w);
};

// Kind auf dem Fahrrad von oben, ca. 144 lang. kopf = Blickrichtung zur Fahrtrichtung, arm: 'links' = Handzeichen, stand = Fuß am Boden, lenk = Lenkeinschlag
const kind = (g, x, y, w, k, { helm = '#ffc233', jacke = '#ff5a4f', hose = '#3b5f9a', ranzen = '#1b8f9c', haar = '#6b4226', rahmen = '#1f7a5c', kopf = 0, arm, stand, lenk = 0 }) => dreh(g, x, y, w, k, (K, S) => {
  const reifen = y => g.f(rr(-4.8, y, 9.6, 48, 4.8), '=#2b2140') + g.f(rr(-1.3, y + 5, 2.6, 38, 1.3), '=#a39fb8');
  const armR = [[18, 6], [28, -8], [25, -29]], armL = arm === 'links' ? [[-17, 5], [-42, 0], [-66, -3]] : armR.map(([a, b]) => [-a, b]);
  let s = S(rr(-5, -76, 10, 146, 5) + el(0, 8, 27, 26)) + (arm === 'links' ? S(band(armL, [12, 11, 12])) : '') + (stand ? S(el(34, 12, 8, 12)) : '');
  // Rad
  s += reifen(22) + `<g transform="rotate(${lenk} 0 -34)">${reifen(-76)}${K(rr(-3.6, -60, 7.2, 28, 3), rahmen, { s: [1, 1], l: [1, 1] })}</g>` + K(rr(-3.8, -36, 7.6, 80, 3.8), rahmen, { s: [1.4, 1.4], l: [1, 1] }) + K(rr(-8, 30, 16, 24, 3), STAHL, { s: [1, 1.5], l: [1, 1] }) + g.f(rr(-6.5, 60, 13, 7, 3), '=#e23c46');
  s += `<g transform="rotate(${lenk} 0 -34)">` + g.l('M-29 -27Q-25 -37 -12 -38H12Q25 -37 29 -27', '#6c7890', 5) + g.l('M-29 -27L-31 -20M29 -27L31 -20', '#2b2140', 7.5) + K(rr(-6.5, -53, 13, 10, 4), ['#fffbe0', '#ffd257'], { s: [1, 1], l: [1, 1] }) + '</g>';
  // Beine und Schuhe
  const bein = (q, [kx, ky, fx, fy]) => K(rr(q * fx - 6, fy - 12, 12, 22, 6), ['#ffffff', '#b9c3d3'], { s: [1.4, 2], l: [1, 1] }) + K(band([[q * 9, 15], [q * kx, ky], [q * fx, fy + 3]], [17, 15, 11]), hose, { s: [2, 2.5], l: [1.5, 2] });
  s += bein(-1, [16, -3, 14, -9]) + (stand ? bein(1, [22, 4, 33, 12]) : bein(1, [16, 5, 14, 12]));
  // Arme und Hände
  const hand = p => K(el(p[0], p[1], 6.4, 6), HAUT, { s: [1.2, 1.6], l: [1, 1] }), AO = { s: [2, 2.5], l: [1.5, 2] };
  s += hand(armR[2]) + K(band(armR, [15, 13, 10]), jacke, AO);
  s += arm === 'links' ? K(el(-72, -4, 9, 5.6, 4), HAUT, { s: [1.2, 1.6], l: [1, 1] }) + g.l('M-66 -8L-69 -13', '#ffd2b0', 4) + K(band(armL, [15, 13, 11]), jacke, AO) + g.l('M-60 -8L-59 3', '#fff6a8', 3.4) : hand(armL[2]) + K(band(armL, [15, 13, 10]), jacke, AO);
  // Schultern, Schulranzen mit Leuchtstreifen
  s += K('M-25 7C-25 -5 -13 -8 0 -8C13 -8 25 -5 25 7C25 19 14 24 0 24C-14 24 -25 19 -25 7Z', jacke) + K(rr(-17, 9, 34, 27, 9), ranzen) + g.f(rr(-13, 26, 26, 4.5, 2), '=#fff6a8') + g.l('M-11 9L-13 -3M11 9L13 -3', dunkel(ranzen, .2), 4);
  // Kopf: das Gesicht schaut unter dem Helm hervor, damit die Blickrichtung erkennbar ist
  const L = { s: drehe([3, 4], -w), l: drehe([2.5, 3], -w), lo: .5 };
  return s + dreh(g, 0, -5, kopf, 1, K2 => g.f(el(0, 9, 13, 11), '=' + haar) + g.f(el(0, -14.5, 11, 9.5), HAUT) + g.f(el(-6, -19, 3, 2.2, -30) + el(6, -19, 3, 2.2, 30), '=#ff9d8a', 'opacity=".7"') + g.f(el(0, -23.6, 3.2, 3.4), '=#f0b48c') + K2('M0 -17C12 -17 17 -8 17 2C17 13 10 19 0 19C-10 19 -17 13 -17 2C-17 -8 -12 -17 0 -17Z', helm, L) + g.l('M0 -10V12M-8 -7Q-10 3 -7 12M8 -7Q10 3 7 12', dunkel(helm, .38), 3.4, 'opacity=".75"'));
});

// Auto von oben, 84 × 186
const auto = (g, x, y, w, k, f) => dreh(g, x, y, w, k, (K, S) => {
  const um = 'M-30 -92C-16 -96 16 -96 30 -92C39 -89 41 -80 41 -70L42 70C42 84 38 91 28 93C14 95 -14 95 -28 93C-38 91 -42 84 -42 70L-41 -70C-41 -80 -39 -89 -30 -92Z', glas = ['#7fb4d6', '#2f5d86'];
  let s = S(um, [7, 11], .3) + reihe(4, i => g.f(rr(i % 2 ? 37 : -44, i < 2 ? -66 : 36, 7, 32, 3), '=#2b2140')) + K(eck([[-52, -34], [-40, -38], [-40, -28], [-51, -25]], 3), f, { s: [1, 2], l: [1, 1] }) + K(eck([[52, -34], [40, -38], [40, -28], [51, -25]], 3), f, { s: [1, 2], l: [1, 1] });
  s += K(um, f, { s: [6, 7], l: [4, 5] }) + g.l('M-22 -88Q-26 -66 -28 -50M22 -88Q26 -66 28 -50', dunkel(f, .25), 2.4, 'opacity=".6"');
  s += K('M-33 -46C-20 -56 20 -56 33 -46L28 -20C14 -25 -14 -25 -28 -20Z', glas, { s: [2, 3], l: [2, 2] }) + K('M-28 52C-14 47 14 47 28 52L32 72C18 79 -18 79 -32 72Z', glas, { s: [2, 3], l: [2, 2] }) + g.f('M-36 -38L-31 -16V46L-36 62Q-38 12 -36 -38ZM36 -38L31 -16V46L36 62Q38 12 36 -38Z', glas);
  s += K('M-28 -20C-14 -25 14 -25 28 -20C30 4 30 32 28 52C14 47 -14 47 -28 52C-30 32 -30 4 -28 -20Z', [hell(f, .34), f], { s: [2, 3], l: [3, 3] });
  return s + g.l('M-22 -44L-12 -26M-14 -47L-4 -28', '#fff', 4, 'opacity=".45"') + g.f(el(-28, -88, 8, 4.5, -18) + el(28, -88, 8, 4.5, 18), '=#fffbd6') + g.f(rr(-37, 86, 14, 6, 3) + rr(23, 86, 14, 6, 3), '=#d3202c');
});

// Baum und Hausdach von oben
const baum = (g, x, y, r, f, z) => g.f(wolke(x + 9, y + 13, r, r, 10, .1, z), '=' + F.tinte, 'opacity=".18"') + g.k(wolke(x, y, r, r, 10, .1, z), [hell(f, .16), dunkel(f, .16)], { s: [r * .16, r * .2], l: [r * .1, r * .12], lo: .28 }) + g.f(wolke(x - r * .16, y - r * .18, r * .56, r * .54, 8, .12, z), '=' + hell(f, .26), 'opacity=".55"') + g.f(wolke(x - r * .26, y - r * .3, r * .26, r * .24, 6, .12, z), '=' + hell(f, .5), 'opacity=".55"');
const dach = (g, x, y, b, h, f) => { // Walmdach, Licht von oben links
  const q = Math.min(b, h) / 2, laengs = b >= h, A = [x, y], B = [x + b, y], C = [x + b, y + h], D = [x, y + h], E = [x + q, y + q], G = laengs ? [x + b - q, y + q] : [x + q, y + h - q], t = (p, c) => g.f(linie(p) + 'Z', '=' + c);
  let s = g.f(rr(x + 10, y + 14, b, h, 6), '=' + F.tinte, 'opacity=".22"') + (laengs ? t([A, B, G, E], hell(f, .24)) + t([D, C, G, E], dunkel(f, .16)) + t([A, D, E], hell(f, .1)) + t([B, C, G], dunkel(f, .3)) : t([A, D, G, E], hell(f, .24)) + t([B, C, G, E], dunkel(f, .16)) + t([A, B, E], hell(f, .1)) + t([D, C, G], dunkel(f, .3)));
  const n = Math.floor(q / 11); let zi = ''; for (let i = 1; i <= n; i++) { const o = i * q / (n + 1); zi += `M${R(x + o)} ${R(y + o)}H${R(x + b - o)}V${R(y + h - o)}H${R(x + o)}Z`; }
  s += g.l(zi, dunkel(f, .35), 1.6, 'opacity=".35"') + g.l(linie([E, G]) + (laengs ? linie([A, E, D]) + linie([B, G, C]) : linie([A, E, B]) + linie([D, G, C])), hell(f, .5), 3, 'opacity=".8"');
  return s + g.f(rr(x + b * .66 + 4, y + h * .24 + 6, 18, 18, 2), '=' + F.tinte, 'opacity=".25"') + g.k(rr(x + b * .66, y + h * .24, 18, 18, 2), ['#d9a68c', '#96604c'], { s: [2, 3], l: [2, 2] }) + g.f(rr(x + b * .66 + 5, y + h * .24 + 5, 8, 8, 2), '=#4a2f2a');
};
// Kreuzung: Fahrbahn als Grund, vier Eckblöcke mit Bordstein, Gehweg und Wiese. fx/fy = [Anfang, Mitte, Ende] der Fahrbahnen
const kreuzung = (g, [B, H], fx, fy, ge = 54, r = 46) => {
  let s = g.karte(['#8d97aa', '#6f7a90']);
  for (const [l, o] of [[1, 1], [0, 1], [1, 0], [0, 0]]) {
    const bl = (i, q) => { const x0 = l ? -80 : fx[2] + i, x1 = l ? fx[0] - i : B + 80, y0 = o ? -80 : fy[2] + i, y1 = o ? fy[0] - i : H + 80, c = [0, 0, 0, 0]; c[o ? (l ? 2 : 3) : (l ? 1 : 0)] = q; return x1 > x0 + q && y1 > y0 + q ? rr(x0, y0, x1 - x0, y1 - y0, c) : ''; };
    s += g.f(bl(-3, r + 3), '=#5d667b', 'opacity=".7"') + g.f(bl(0, r), ['#eef1f6', '#c9cfda']) + g.f(bl(9, r - 8), ['#f7ead2', '#ecd9b8']); let p = '';
    for (let i = 1; i < 40; i++) { const x = l ? fx[0] - 9 - i * 27 : fx[2] + 9 + i * 27, y = o ? fy[0] - 9 - i * 27 : fy[2] + 9 + i * 27; if (x > -30 && x < B + 30) p += `M${x} ${o ? fy[0] - 9 : fy[2] + 9}v${o ? -ge : ge}`; if (y > -30 && y < H + 30) p += `M${l ? fx[0] - 9 : fx[2] + 9} ${y}h${l ? -ge : ge}`; }
    s += `<g clip-path="${g.clip(bl(9, r - 8))}">${g.l(p + bl(9 + ge / 2, 20), '#cdb68d', 1.6, 'opacity=".8"')}</g>`; const w = bl(9 + ge, 16); if (w) s += g.f(bl(6 + ge, 18), '=#fff8ea') + g.f(w, ['#a4dd90', '#6cc067']);
  }
  return s;
};
const strich = (x, y0, y1, l = 30, a = 26, b = 6) => { let d = ''; for (let y = y0; y < y1; y += l + a) d += rr(x - b / 2, y, b, Math.min(l, y1 - y), 1.5); return d; }, strichQ = (y, x0, x1, l = 30, a = 26, b = 6) => { let d = ''; for (let x = x0; x < x1; x += l + a) d += rr(x, y - b / 2, Math.min(l, x1 - x), b, 1.5); return d; };
const halme = (g, x1, x2, y1, y2, n, z) => { let d = '', e = ''; for (let i = 0; i < n; i++) { const x = z(x1, x2), y = z(y1, y2); d += `M${R(x)} ${R(y)}l-3 -9M${R(x + 2)} ${R(y)}l1 -11M${R(x + 4)} ${R(y)}l5 -8`; if (i % 3 === 0) e += kr(x + 14, y - 4, 3); } return g.l(d, '#4fa552', 2.4, 'opacity=".7"') + g.f(e, '=#fff6c8'); };

// ───────── Toter Winkel
const lkw = (g, x, y) => dreh(g, x, y, 0, 1, (K, S) => { // 124 × 306, Mitte (0,0), Front oben
  const kab = 'M-40 -153C-18 -158 18 -158 40 -153C54 -150 58 -141 58 -128V-78H-58V-128C-58 -141 -54 -150 -40 -153Z', kof = rr(-62, -72, 124, 225, 7), blau = '#1b8f9c';
  let s = S(kab + kof, [10, 15], .3) + reihe(6, i => g.f(rr(i % 2 ? 55 : -65, [-132, 66, 104][i >> 1], 10, 32, 4), '=#2b2140')) + g.k(rr(-16, -84, 32, 20, 3), DUNKEL);
  // Spiegel an beiden Seiten
  for (const q of [-1, 1]) s += g.l(`M${q * 54} -136L${q * 70} -142`, '#3c3650', 5) + K(rr(q * 74 - 7, -150, 14, 22, 5), DUNKEL, { s: [2, 3], lo: .3 });
  s += K(kab, blau, { s: [6, 8], l: [5, 6] }) + K('M-48 -139C-22 -148 22 -148 48 -139L43 -116C20 -122 -20 -122 -43 -116Z', ['#8cc3e0', '#2f5d86'], { s: [2, 3], l: [2, 2] }) + g.l('M-34 -140L-24 -122M-22 -143L-12 -124', '#fff', 5, 'opacity=".45"') + K(rr(-40, -110, 80, 27, 8), [hell(blau, .35), hell(blau, .08)], { s: [3, 4], l: [2, 3] });
  s += K(kof, ['#ffffff', '#dcd9e6'], { s: [7, 8], l: [5, 6], lo: .8, innen: g.l(reihe(7, i => `M-62 ${-44 + i * 28}H62`), '#b9b6c9', 2.4, 'opacity=".75"') + g.f('M-62 -72H-46V153H-62ZM46 -72H62V153H46Z', '=#c3cfd9', 'opacity=".6"') + g.f(rr(-46, 30, 92, 28, 0), '=' + F.sonne, 'opacity=".9"') + g.f(rr(-46, 58, 92, 28, 0), '=' + blau, 'opacity=".85"') });
  s += g.f(el(-44, -151, 9, 4.5, -12) + el(44, -151, 9, 4.5, 12), '=#fffbd6') + g.f(rr(-58, 149, 18, 6, 2) + rr(40, 149, 18, 6, 2), '=#d3202c');
  // Blinker rechts: vorn, Seite, hinten
  return s + [[58, -146], [64, 6], [60, 150]].map(([a, b]) => g.schein(a, b, 24, '#ff9a1c', .9) + g.f(el(a, b, 5.5, 6.5), '=#ffa21f') + g.f(el(a - 1, b - 2, 2, 2.4), '=#fff')).join('');
});
const toterwinkel = bild('toterwinkel', 'Der tote Winkel beim Lkw', [800, 846], g => {
  const z = zufall(17), fx = [130, 376, 622], fy = [26, 138, 250]; let s = kreuzung(g, [800, 846], fx, fy);
  // Markierungen: Mittellinien, Haltelinien, Schutzstreifen für Räder
  s += g.f(strich(376, 286, 860) + strichQ(138, -8, 124) + strichQ(138, 640, 810), '=#ffffff', 'opacity=".95"') + g.f(rr(382, 264, 238, 12, 2), '=#ffffff', 'opacity=".95"') + g.f(strich(530, 290, 860, 20, 20, 5) + strich(222, 290, 860, 20, 20, 5), '=#ffffff', 'opacity=".85"');
  s += halme(g, 700, 780, 620, 840, 8, z) + halme(g, 6, 50, 340, 840, 6, z) + baum(g, 742, 740, 54, '#4aa553', z) + baum(g, 14, 400, 46, '#5bb85a', z) + baum(g, 8, 596, 56, '#4aa553', z) + baum(g, 26, 764, 40, '#6cc067', z);
  // roter Bereich: hier sieht der Fahrer nichts (rechts daneben, dicht davor, dicht dahinter)
  const X = 454, Y = 440, zone = eck([[522, 290], [694, 308], [768, 596], [522, 596]], 18), kl = rr(394, 598, 120, 50, 12), vo = rr(398, 248, 112, 34, 10); let ha = ''; for (let i = -20; i < 34; i++) ha += `M${240 + i * 24} 720l480 -480`;
  s += [vo, zone, kl].map(d => g.f(d, '=#ff3b30', 'opacity=".38"') + `<g clip-path="${g.clip(d)}">${g.l(ha, '#d3121f', 6, 'opacity=".62"')}</g>` + g.l(d, '#c20f1c', 4.5)).join('');
  // sicherer Platz: grüne Fläche mit Abstand hinter dem Lkw
  const gr = rr(386, 676, 136, 160, 28); s += g.f(gr, '=#3fd06a', 'opacity=".5"') + g.l(gr, '#e9ffe9', 5, 'stroke-dasharray="14 11"') + lkw(g, X, Y);
  // Weg des Lkw nach rechts
  s += g.o(g.pfeil([[X, 274], [X + 6, 236], [X + 46, 203], [X + 120, 195], [X + 262, 195]], '#ff9a1c', 20, .95), .94);
  s += kind(g, 578, 392, 0, 1.12, { helm: '#3b8fd6', jacke: '#ffd23f', hose: '#3c4d70', ranzen: '#5bb85a', haar: '#6b4226', rahmen: '#8a5fc0' });
  s += kind(g, 452, 760, 0, 1.02, { helm: '#ffc233', jacke: '#ff7a3c', hose: '#3c4d70', ranzen: '#c2356e', haar: '#2b1d1a', rahmen: '#3b8fd6', stand: 1 });
  return { svg: s, teile: { 'Lkw': [448, 470], 'toter Winkel': [668, 536], 'Kind in Gefahr': [594, 392, 722, 392], 'sicherer Platz': [426, 758, 288, 758] } };
});

// ───────── Linksabbiegen: dasselbe Kind an fünf Stationen
const linksabbiegen = bild('linksabbiegen', 'Mit dem Rad links abbiegen', [800, 960], g => {
  const z = zufall(29), fx = [236, 396, 556], fy = [230, 380, 530], KI = { helm: '#ff5a4f', jacke: '#ffd23f', hose: '#3c4d70', ranzen: '#1b8f9c', haar: '#6b4226', rahmen: '#8a5fc0' }; let s = kreuzung(g, [800, 960], fx, fy);
  s += g.f(strich(396, -10, 212) + strich(396, 556, 970) + strichQ(380, -8, 226) + strichQ(380, 574, 810), '=#ffffff', 'opacity=".95"');
  // Gärten, Häuser und Bäume
  s += halme(g, 4, 160, 30, 150, 9, z) + halme(g, 640, 790, 30, 150, 9, z) + halme(g, 4, 160, 620, 940, 16, z) + halme(g, 640, 790, 620, 940, 16, z);
  s += dach(g, 16, 30, 124, 92, '#d9583f') + dach(g, 664, 22, 104, 118, '#7a5aa0') + dach(g, 18, 742, 106, 142, '#1b8f9c') + dach(g, 668, 604, 116, 84, '#d9583f');
  s += baum(g, 34, 640, 34, '#6cc067', z) + baum(g, 126, 672, 40, '#4aa553', z) + baum(g, 138, 924, 34, '#5bb85a', z) + baum(g, 776, 742, 36, '#4aa553', z) + baum(g, 768, 924, 44, '#5bb85a', z);
  // Spur des Fahrrads: rechts am Rand, zur Mitte, warten, weiter Bogen in die rechte Fahrspur der Querstraße
  const ST = [[512, 864], [512, 730], [432, 610], [426, 468], [214, 276]], spur = [[512, 975], [512, 864], [512, 730], [486, 666], [440, 616], [428, 562], [426, 468], [424, 404], [398, 336], [340, 292], [262, 277], [168, 275], [44, 275]];
  s += ST.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="60" fill="#fff" opacity=".2"/>`).join('') + g.pfeil(spur, '#ffc233', 15, 1.15);
  // Gegenverkehr fährt geradeaus und hat Vorrang
  s += g.o(g.pfeil([[316, 214], [316, 330], [316, 420], [316, 560]], '#6db9ea', 13, 1.15), .92) + auto(g, 316, 112, 180, 1, '#3b8fd6');
  // 1 Umschauen: Blick über die linke Schulter nach hinten
  s += `<path d="${sektor(503, 868, 132, 0, 112, 168)}" fill="${g.linU([['#fff6a8', .95], ['#fff6a8', .12]], [500, 870, 414, 944])}"/>`;
  s += kind(g, ...ST[0], 0, .85, { ...KI, kopf: -132 }) + kind(g, ...ST[1], 0, .85, { ...KI, arm: 'links' }) + kind(g, ...ST[2], -8, .85, KI) + kind(g, ...ST[3], 0, .85, { ...KI, stand: 1 }) + kind(g, ...ST[4], -90, .85, KI);
  return { svg: s, teile: { 'Umschauen': [530, 866, 690, 866], 'Handzeichen links': [530, 732, 676, 746], 'zur Fahrbahnmitte einordnen': [414, 612, 292, 660], 'Gegenverkehr durchlassen': [444, 470, 572, 456], 'in weitem Bogen abbiegen': [214, 292, 156, 446] } };
});
export default { toterwinkel, linksabbiegen };
