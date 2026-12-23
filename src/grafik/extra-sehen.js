// Sehvorgang (umgekehrtes Netzhautbild) und zwei optische Täuschungen
import { bild, F, pol, glatt, kurve, band, ell, ring, wolke, zufall, entlang, halm, gras } from './natur-lib.js';

// ───────── Sehvorgang. Alle Strahlen sind Geraden durch den Knotenpunkt N, das Netzhautbild ist die Punktspiegelung des Baums.
const N = [600, 290], FUSS = [128, 410], SPITZE = [128, 152], E = [666, 290], RI = 104; // N: Kreuzungspunkt, E/RI: Mitte und Innenradius der Netzhaut
const treffer = P => { const d = [N[0] - P[0], N[1] - P[1]], l = Math.hypot(...d), u = [d[0] / l, d[1] / l], m = [N[0] - E[0], N[1] - E[1]], b = u[0] * m[0] + u[1] * m[1], t = -b + Math.sqrt(b * b - (m[0] ** 2 + m[1] ** 2 - RI * RI)); return [N[0] + u[0] * t, N[1] + u[1] * t]; };
const sehvorgang = bild('sehvorgang', 'So entsteht das Bild auf der Netzhaut', [1000, 560], {
  'Gegenstand': [146, 372, 268, 482], 'Lichtstrahlen': [380, 224, 380, 92], 'Linse': [584, 318, 540, 482], 'Netzhaut mit Bild': [756, 252, 730, 84], 'Sehnerv': [796, 393, 772, 486], 'Gehirn': [902, 196, 908, 80],
}, g => {
  const z = zufall(61); let s = '';
  s += g.form('M36 0L964 0C988 0 1000 12 1000 36L1000 524C1000 548 988 560 964 560L36 560C12 560 0 548 0 524L0 36C0 12 12 0 36 0Z', g.linU(['#cfeffb', '#eef8f6', '#fff3dc'], [0, 60, 820, 420]), { so: 0, lo: 0, innen:
    g.f(ell(74, 74, 120), g.rad(['#fff2a8dd', '#ffe98a55', '#ffe98a00'], .5, .5, .5)) + g.form(glatt([[-60, 430], [40, 404], [150, 400], [260, 424], [350, 470], [400, 530], [420, 600], [-60, 600]]), ['#a9e08f', '#58ad5c'], { s: [6, 7], l: [3, 5], so: .1 }) + g.f(Array.from({ length: 13 }, (_, i) => { const x = 14 + (i * 97) % 350, y = 446 + (i * 41) % 100; return gras(x, x + 20, y + (x > 250 ? 24 : 0), 18, z, 4); }).join(''), '#4a9f55', 'opacity=".55"')
    + [[36, 470], [206, 454], [72, 526], [330, 520], [180, 520]].map(([x, y], i) => g.f([0, 72, 144, 216, 288].map(w => ell(...pol(x, y, 6, w), 4.4)).join(''), i % 2 ? '#fff' : '#ffd1e2') + g.f(ell(x, y, 3.4), F.sonne)).join('') });
  let sr = ''; for (let i = 0; i < 12; i++) sr += halm(...pol(74, 74, 38, i * 30 + 8), i * 30 + 8, i % 2 ? 13 : 19, 10); s += g.f(sr, '#ffb52e') + g.form(ell(74, 74, 33), ['#fff0a0', '#ffc233', '#f79a1e'], { s: [4, 5], so: .1, l: [4, 4], lo: .5 });
  // Baum: Fuß (0,0), Spitze (0,-258)
  const H = FUSS[1] - SPITZE[1], blaetter = [[0, -218, 38, 40, 7], [-40, -172, 44, 42, 8], [42, -170, 44, 42, 8], [0, -150, 62, 50, 9], [-52, -124, 40, 34, 8], [54, -122, 40, 34, 8], [0, -112, 54, 34, 9]];
  const kro = blaetter.map(([x, y, rx, ry, n]) => wolke(x, y, rx, ry, n, .08, z, -90)), baum = g.boden(8, 2, 62, 11, .2) + g.form(glatt([[-13, -100], [-11, -50], [-15, -20], [-28, 0, 1], [0, -3], [28, 0, 1], [15, -20], [11, -50], [13, -100]]), ['#a8744a', '#6b4226'], { s: [6, 3], l: [3, 2] })
    + g.verbund(kro, g.linU(['#a5dd7c', '#58b058', '#27804f'], [-60, -240, 60, -80]), '#2b7d4c', 3) + g.f(wolke(-22, -190, 30, 28, 7, .1, z) + wolke(-46, -140, 22, 18, 6, .1, z), '#c9f09a', 'opacity=".55"') + g.f(wolke(40, -116, 34, 20, 7, .1, z) + wolke(12, -96, 30, 14, 6, .1, z), '#1d6b45', 'opacity=".3"') + [[-50, -132], [-18, -166], [28, -138], [54, -166], [8, -206], [-2, -112], [66, -124]].map(([x, y]) => g.form(ell(x, y, 8), ['#ff8d77', '#d3202c'], { s: [1.5, 2], l: [1.5, 1.5] })).join('');
  s += `<g transform="translate(${FUSS.join(' ')})"><g id="${g.id}-baum">${baum}</g></g>`;
  // ── Auge im Querschnitt
  const [X, Y] = E, R = RI + 20, kreis = r => ell(X, Y, r);
  s += g.f(ell(X + 8, Y + 14, R), F.tinte, 'opacity=".13"');
  // Sehnerv zum Gehirn (liegt hinter dem Augapfel)
  const NV = [pol(X, Y, 96, 46), pol(X, Y, 134, 44), [796, 393], [838, 386], [872, 352], [884, 312]];
  s += g.f(band(NV.map(([x, y]) => [x + 4, y + 9]), [40, 36, 34, 32, 30, 28], 5), F.tinte, 'opacity=".13"') + g.form(band(NV, [44, 38, 34, 32, 30, 28], 5), ['#ffffff', '#cfc7e0'], { lo: .3 }) + g.form(band(NV, [30, 26, 23, 21, 20, 18], 5), ['#ffd97a', '#f0a53a'], { so: .12, innen: [-6, 0, 6].map(o => g.l(kurve(NV.map(([x, y], i) => { const a = i > 3 ? 1 : i / 3; return [x + o * a, y + o * (1 - a * .3)]; })), '#c9762a', 1.8, 'opacity=".55"')).join('') });
  s += g.f(kreis(R), g.radU(['#ffffff', '#ffffff', '#d5cfe4'], X - 36, Y - 60, 190)) + g.f(ring(X, Y, RI + 13, RI + 7, 222, 402) + ring(X, Y, RI + 13, RI + 7, 416, 498), g.radU(['#d94f63', '#a52a4c'], X - 40, Y - 70, 210));
  s += g.f(kreis(RI), g.radU(['#f3fcff', '#d8f2fb', '#b4e1f1'], X - 24, Y - 50, 150)) + g.f(ring(X, Y, RI + 9, RI - 3, 232, 402) + ring(X, Y, RI + 9, RI - 3, 416, 488), g.radU(['#ffb066', '#ff9147', '#f07a3a'], X - 24, Y - 56, 190));
  // Vordere Augenkammer, Strahlenkörper, Iris, Linse, Hornhaut
  s += g.f(glatt([[574, 212, 1], [549, 236], [535, 264], [531, 290], [535, 316], [549, 344], [574, 368, 1], [596, 384], [606, 330], [606, 250], [596, 196]]), g.lin(['#e6f8ff', '#c2eaf7']));
  const sp = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${a} ${580 - b}`), zil = 'M572 222C578 206 592 196 612 188C618 187 620 192 616 198C612 206 612 212 610 218C604 226 594 234 582 234C574 234 570 228 572 222Z', iris = 'M568 226C573 221 580 224 581 230C583 244 580 256 577 264C575 270 570 270 568 264C565 250 564 236 568 226Z';
  [zil, sp(zil)].forEach(d => { s += g.form(d, ['#c9506d', '#8c2a4b'], { so: .12, s: [3, 3], l: [2, 2] }); });
  s += g.l('M592 232L586 252M599 228L592 250M606 224L597 250', '#b99bb0', 1.6) + g.l('M592 348L586 328M599 352L592 330M606 356L597 330', '#b99bb0', 1.6);
  const linse = 'M583 246C572 248 566 270 566 290C566 310 572 332 583 334C594 332 600 310 600 290C600 270 594 248 583 246Z';
  s += g.form(linse, g.radU(['#fffbe6', '#ffe9a8', '#f4bd4a'], 578, 276, 58), { s: [4, 4], so: .12, l: [3, 3], lo: .7, sf: '#a35a00' });
  [iris, sp(iris)].forEach((d, i) => { s += g.form(d, g.linU(['#33bcc0', '#1b8f9c', '#0f6b79'], [566, i ? 312 : 224, 584, i ? 356 : 268]), { s: [2, 2], l: [1.6, 2] }); });
  s += g.form(glatt([[578, 204, 1], [548, 226], [530, 256], [524, 290], [530, 324], [548, 354], [578, 376, 1], [570, 362], [547, 336], [537, 312], [533, 290], [537, 268], [547, 244], [570, 218]]), g.lin(['#bfeaf8', '#6fbfe0']), { s: [2, 3], l: [2, 2], lo: .6 }) + g.l('M536 262Q544 240 557 228', '#fff', 3.4, 'opacity=".9"');
  s += g.l(`M${pol(X, Y, 88, 282).join(' ')}A88 88 0 0 1 ${pol(X, Y, 88, 316).join(' ')}`, '#ffffff', 7, 'opacity=".7"');
  // ── Netzhautbild: Punktspiegelung; Spitze und Fuß liegen genau auf den Auftreffpunkten der Strahlen
  const T2 = treffer(SPITZE), F2 = treffer(FUSS), k = Math.hypot(T2[0] - F2[0], T2[1] - F2[1]) / H, w = Math.atan2(T2[0] - F2[0], F2[1] - T2[1]) * 180 / Math.PI;
  s += g.l(`M${pol(X, Y, RI, 332).join(' ')}A${RI} ${RI} 0 0 1 ${pol(X, Y, RI, 392).join(' ')}`, '#fff3c0', 9, 'opacity=".85"') + `<use href="#${g.id}-baum" transform="translate(${F2.map(v => v.toFixed(2)).join(' ')}) rotate(${w.toFixed(2)}) scale(${(k * .62).toFixed(4)} ${k.toFixed(4)})"/>`;
  // ── Strahlen als exakte Geraden
  for (const [P, Q, f] of [[SPITZE, T2, '#ff6a1c'], [FUSS, F2, '#7a4fc0']]) {
    const c = v => v.toFixed(2), a = Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180 / Math.PI, pf = t => { const x = P[0] + (Q[0] - P[0]) * t, y = P[1] + (Q[1] - P[1]) * t; return `<path d="M-9 -9L11 0L-9 9Z" transform="translate(${c(x)} ${c(y)}) rotate(${c(a)})" fill="${f}" stroke="${f}" stroke-width="4" stroke-linejoin="round"/>`; };
    s += `<path d="M${P.map(c).join(' ')}L${Q.map(c).join(' ')}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/><path d="M${P.map(c).join(' ')}L${Q.map(c).join(' ')}" stroke="${f}" stroke-width="4.500" stroke-linecap="round"/>` + pf(.3) + pf(.56) + [P, Q].map((q, i) => `<circle cx="${c(q[0])}" cy="${c(q[1])}" r="${i ? 5 : 7}" fill="${f}" stroke="#fff" stroke-width="2.500"/>`).join('');
  }
  // ── Gehirn von der Seite, Stirn links
  const HI = glatt([[812, 262], [810, 226], [828, 192], [862, 172], [902, 168], [940, 180], [966, 208], [972, 244], [958, 270], [930, 282], [896, 284], [868, 296], [840, 292]]);
  s += g.form(band([[896, 262], [894, 296], [902, 330]], [30, 26, 22], 5), ['#ffc9b5', '#d98a7c'], { s: [4, 3], l: [2, 2] }) + g.form(glatt([[904, 282], [926, 270], [954, 272], [958, 292], [942, 308], [918, 306]]), ['#f4a59b', '#c9685f'], { s: [3, 4], l: [2, 2], innen: g.l('M906 284Q934 276 960 282M908 291Q934 284 958 290M912 299Q934 293 954 298', '#a84c4a', 2, 'opacity=".55"') });
  s += g.form(HI, g.radU(['#ffd3cd', '#f7a9a4', '#dd7b7b'], 862, 200, 120), { s: [6, 8], l: [5, 6], so: .12, innen: g.l('M826 262Q846 262 850 244Q852 228 836 226M852 278Q876 280 880 262Q884 244 906 250Q926 256 938 246M846 206Q864 208 866 224Q868 240 886 234M880 176Q876 194 892 200Q908 206 904 222Q902 234 918 234M918 178Q914 196 930 202Q944 206 940 224M966 232Q950 232 948 246M906 268Q922 270 928 262', '#b9525a', 3.4, 'opacity=".6"') + g.l('M828 252Q842 250 840 240M858 196Q872 198 878 210M894 184Q894 192 904 194', '#fff', 2.6, 'opacity=".5"') });
  return s;
});

// ───────── Optische Täuschungen: Maße exakt, auf beiden Seiten nur einmal festgelegt
const LINIE = 240, KREIS = 34;
const taeuschung = bild('taeuschung', 'Zwei optische Täuschungen', [1000, 500], {
  'obere Linie': [230, 186, 230, 72], 'untere Linie': [230, 314, 230, 428], 'linker Kreis': [640, 216, 640, 428], 'rechter Kreis': [896, 216, 896, 428],
}, g => {
  let s = g.f('M36 0L964 0C988 0 1000 12 1000 36L1000 464C1000 488 988 500 964 500L36 500C12 500 0 488 0 464L0 36C0 12 12 0 36 0Z', g.linU(['#fff9ec', '#ffefd6'], [200, 0, 600, 500]));
  const feld = (x, b) => { const d = `M${x + 26} 18L${x + b - 26} 18C${x + b - 8} 18 ${x + b} 26 ${x + b} 44L${x + b} 456C${x + b} 474 ${x + b - 8} 482 ${x + b - 26} 482L${x + 26} 482C${x + 8} 482 ${x} 474 ${x} 456L${x} 44C${x} 26 ${x + 8} 18 ${x + 26} 18Z`; return `<path d="${d}" transform="translate(2 5)" fill="${F.tinte}" opacity=".09"/><path d="${d}" fill="#fff"/>`; };
  s += feld(18, 424) + feld(460, 522);
  // Müller-Lyer: gleich lange Linien, oben Winkel nach innen (sieht kürzer aus), unten nach außen (sieht länger aus)
  const x0 = 230 - LINIE / 2, x1 = x0 + LINIE, a = 40 * Math.PI / 180, dx = 54 * Math.cos(a), dy = 54 * Math.sin(a);
  for (const [y, q, f] of [[186, 1, '#1b6f8c'], [314, -1, '#1b6f8c']]) s += `<path d="M${x0} ${y}H${x1}" stroke="${f}" stroke-width="7" stroke-linecap="round"/><path d="M${x0 + q * dx} ${y - dy}L${x0} ${y}L${x0 + q * dx} ${y + dy}M${x1 - q * dx} ${y - dy}L${x1} ${y}L${x1 - q * dx} ${y + dy}" fill="none" stroke="${f}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  // Ebbinghaus: zwei gleiche orange Kreise, Lücke unten für den Zeiger
  const K = (x, y, r, f) => `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r}" fill="${g.rad(f, .36, .3, .8)}"/>`, blau = ['#8cc8f0', '#4c97d6', '#3577b8'], orange = ['#ffc070', '#ff9330', '#f07a14'];
  for (const [x, r, R, n, w0] of [[640, 50, 109, 6, 0], [896, 13, 57, 8, 22.5]]) { for (let i = 0; i < n; i++) { const p = pol(x, 196, R, w0 + i * 360 / n); s += K(p[0], p[1], r, blau); } s += K(x, 196, KREIS, orange); }
  return s;
});
export default { sehvorgang, taeuschung };
