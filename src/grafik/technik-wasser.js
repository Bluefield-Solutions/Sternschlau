// Wasserkreislauf, Trinkwasser, Kläranlage
import { F, R, bild, pol, kr, el, rr, eck, glatt, kurve, band, stern, linie, reihe, hell, dunkel, mix, rad, P, zufall, gras } from './technik-lib.js';
const METALL = ['#f3f6fb', '#98a5ba'], BETON = ['#ece8e1', '#b0a89d'];

const wasserkreislauf = bild('wasserkreislauf', 'Der Kreislauf des Wassers', [800, 620], g => {
  const z = zufall(5);
  let s = g.karte(['#d5f1fc', '#8fd3ee']) + g.schein(716, 74, 130, '#fff3a0', .95);
  s += reihe(12, i => g.l(linie([pol(716, 74, 54, i * 30), pol(716, 74, i % 2 ? 68 : 76, i * 30)]), '#ffc233', 7)) + g.k(kr(716, 74, 42), ['#ffe27a', '#ffb01e'], { s: [4, 6] });
  // ferne Berge, Hauptberg
  s += g.k('M250 330L330 226L372 262L430 214L560 350Z', ['#a9c8dc', '#8fb3cb'], { so: .08, lo: .2 });
  s += g.k(eck([[-40, 440], [-40, 236], [30, 190], [70, 214], [146, 128], [214, 214], [244, 200], [350, 330], [470, 440]], 12), ['#b0a4b4', '#6f6480'], { s: [10, 6], innen: g.f('M146 100L70 214L100 228L124 208L146 232L168 206L192 226L214 214ZM30 180L-20 236L14 232L34 246L70 214Z', ['#ffffff', '#d5e6f3']) });
  // Vorland und Wiesen
  s += g.f('M-10 330Q80 300 180 338T392 362T612 408L640 470H-10Z', ['#9bd888', '#5bb85a']) + g.f('M-10 392Q140 356 300 396T620 426V470H-10Z', ['#7cca6c', '#4aa553']);
  // Fluss vom Berg ins Meer
  s += g.f('M170 296C196 316 168 330 214 344C278 362 240 384 318 392C392 400 380 414 456 414C520 414 560 412 616 418L620 404C566 398 526 398 470 398C410 396 420 386 346 376C290 368 318 350 250 336C206 326 214 312 184 292Z', ['#8fdcf5', '#2b93cc']) + g.l('M192 306C206 324 226 334 250 342M300 372C330 384 360 384 390 394M440 404C480 408 520 404 560 408', '#fff', 3, 'opacity=".7"');
  // Meer mit Strand
  const kueste = 'M640 398C612 404 584 404 572 410C552 420 548 430 566 438C590 446 606 454 622 472';
  s += g.l(kueste, '#f3d9a4', 16) + g.f(kueste + 'V640H820V399Q730 402 640 398Z', ['#62c8e4', '#1b7fb8']) + g.l('M556 414Q574 408 590 410M560 422Q580 418 602 420', '#c9eefa', 3, 'opacity=".7"');
  s += g.f('M530 401.500C556 401 580 403 606 405L604 420C580 418 556 417 530 416Z', g.linU(['#3a9fd3', '#5cc2e2'], [530, 0, 600, 0]));
  s += g.tanne(56, 372, .62) + g.tanne(96, 364, .52, '#3da06c') + g.tanne(30, 392, .7, '#3da06c') + g.baum(420, 372, .5) + g.baum(468, 384, .56, '#6cc067') + g.tanne(120, 388, .6);
  // Schnitt durch den Boden
  const ob = 'M-10 440Q120 424 280 436T560 438Q596 442 622 470';
  s += g.f(ob + 'C660 520 720 560 810 580V640H-10Z', ['#b98352', '#94623a']) + g.l(ob, '#6cc067', 13) + g.l(ob, '#a5e08d', 4, 'transform="translate(0 -4)"') + g.l(ob, '#6b4428', 9, 'transform="translate(-2 11)"');
  s += Array.from({ length: 46 }, () => [z(8, 600), z(466, 508)]).map(([x, y]) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(z(2, 5))}" ry="${R(z(1.5, 3.500))}" fill="${z() > .5 ? '#d9ab7c' : '#7a4e2e'}" opacity=".6"/>`).join('');
  const gw = 'M-10 520Q160 508 330 522T640 524L664 514C690 538 716 552 744 562L690 578Q420 566 240 574T-10 572Z';
  s += g.k(gw, ['#7fd0ee', '#2f8fc9'], { s: [0, 3], innen: Array.from({ length: 90 }, () => [z(-5, 720), z(516, 576)]).map(([x, y]) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(z(4, 9))}" ry="${R(z(3, 6))}" fill="${z() > .5 ? '#cfe9f2' : '#8a7a74'}" opacity=".5"/>`).join('') });
  s += g.l('M-10 580Q240 584 420 576T700 588L810 600', '#5f3d26', 6, 'opacity=".55"') + g.f('M-10 582Q240 586 420 578T700 590L810 604V640H-10Z', ['#8d6a86', '#64486a'], 'opacity=".75"');
  s += g.l(reihe(7, i => `M${640 + (i % 3) * 52} ${424 + i * 15}q9 -7 18 0t18 0`), '#fff', 3, 'opacity=".5"');
  s += g.t(g.k('M-28 0H30L20 14H-16Z', ['#ff7a6e', '#c53a30'], { s: [2, 3], l: [1, 1] }) + g.l('M0 0V-44', '#8a5a3b', 3) + g.k('M4 -42Q34 -26 30 -4H4Z', ['#fff', '#dbe7f2'], { s: [2, 2], l: [1, 1] }) + g.k('M-4 -38Q-22 -20 -20 -4H-4Z', ['#fff', '#dbe7f2'], { s: [2, 2], l: [1, 1] }), 748, 414, .8);
  // Wolken
  s += g.wolke(26, 26, 1.22, ['#b9c6d8', '#7f90aa']) + g.wolke(140, 60, .8, ['#cdd7e4', '#94a4bb']);
  s += g.wolke(420, 40, 1, ['#ffffff', '#d3e6f4']) + g.wolke(392, 84, .5, ['#ffffff', '#dcebf6']) + g.wolke(560, 92, .44, ['#ffffff', '#e2eff8']);
  // Niederschlag
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) s += g.tropfen(58 + i * 33 - r * 9 + (r % 2) * 12, 146 + r * 32 + (i % 2) * 8, .62);
  // Pfeile
  const blau = '#2b86d1';
  const auf = (x, y, h) => g.pfeil([[x, y], [x + 11, y - h * .25], [x - 9, y - h * .5], [x + 9, y - h * .75], [x, y - h]], '#ffffff', 9, 1.1);
  s += auf(640, 392, 150) + auf(696, 388, 176) + auf(752, 392, 150);
  s += g.pfeil([[402, 64], [372, 54], [342, 56]], blau, 11);
  s += g.pfeil([[150, 452], [150, 476], [150, 500]], blau, 10) + g.pfeil([[232, 452], [232, 476], [232, 500]], blau, 10) + g.pfeil([[314, 454], [314, 478], [314, 502]], blau, 10);
  s += g.pfeil([[440, 546], [500, 546], [560, 548]], '#ffffff', 9);
  return { svg: s, teile: { 'Verdunstung': [696, 296], 'Wolkenbildung': [520, 86], 'Niederschlag': [150, 216], 'Versickerung': [232, 470, 346, 486], 'Grundwasser': [90, 546], 'Fluss': [340, 384, 380, 316], 'Meer': [724, 470] } };
});

const wasserwerk = bild('wasserwerk', 'Der Weg des Trinkwassers', [800, 600], g => {
  const z = zufall(9);
  let s = g.karte(['#dcf4fc', '#a3dbf0'], g.wolke(60, 40, .7) + g.wolke(330, 30, .5) + g.wolke(650, 60, .6));
  // Gelände: Tal links, Hügel Mitte, Ort rechts
  const ob = [[-20, 344], [120, 340], [270, 338], [350, 300], [430, 196], [500, 158], [570, 188], [640, 296], [720, 344], [820, 350]];
  const d = kurve(ob);
  s += g.f('M-10 330Q90 270 220 300T420 280V400H-10Z', '#b5e29a') + g.f(d + 'L820 620L-20 620Z', ['#c4905e', '#8d5c37']) + g.l(d, '#6cc067', 18) + g.l(d, '#a5e08d', 5, 'transform="translate(0 -6)"') + g.l(d, '#6b4428', 7, 'transform="translate(0 12)" opacity=".7"');
  s += Array.from({ length: 80 }, () => [z(8, 792), z(376, 500)]).map(([x, y]) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(z(2, 6))}" ry="${R(z(2, 4))}" fill="${z() > .5 ? '#dcb184' : '#7a4e2e'}" opacity=".5"/>`).join('');
  s += g.k('M-20 508Q200 496 420 510T820 504V572Q400 566 -20 574Z', ['#7fd0ee', '#2f8fc9'], { s: [0, 3], innen: Array.from({ length: 80 }, () => [z(-5, 800), z(504, 574)]).map(([x, y]) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(z(4, 9))}" ry="${R(z(3, 6))}" fill="${z() > .5 ? '#cfe9f2' : '#8a7a74'}" opacity=".5"/>`).join('') }) + g.f('M-20 574Q400 566 820 572V620H-20Z', ['#8d6a86', '#64486a'], 'opacity=".75"');
  s += g.tanne(20, 338, .7) + g.tanne(170, 334, .5, '#3da06c') + g.baum(384, 262, .42) + g.tanne(610, 252, .5) + g.tanne(636, 292, .56, '#3da06c');
  const blau = '#3b9fdc', rohr = (p, b = 17) => g.rohr(linie(p).replace(/^/, ''), blau, b), E = (p, b = 17) => g.rohr(eck(p, 16, false), blau, b);
  // Rohre: Brunnen → Werk → Hügel → Ort
  s += E([[78, 470], [78, 374], [236, 374], [236, 330]]) + E([[318, 330], [318, 374], [392, 374], [470, 262], [470, 226]]) + E([[534, 226], [534, 300], [620, 404], [830, 404]]);
  s += E([[668, 404], [668, 352]], 11) + E([[752, 404], [752, 352]], 11);
  // Brunnen
  s += g.k(rr(66, 392, 24, 146, 4), ['#cfd8e6', '#8593aa'], { s: [5, 0], l: [3, 0], innen: g.l(reihe(6, i => `M66 ${508 + i * 6}H90`), '#4f5d78', 2.4) }) + g.k(rr(71, 474, 14, 34, 5), ['#ff7a6e', '#c53a30'], { s: [3, 2] });
  s += g.boden(80, 340, 54, 8, .3) + g.k(rr(44, 292, 70, 46, 5), BETON, { s: [5, 4] }) + g.k(eck([[34, 296], [79, 262], [124, 296]], 5), ['#ff7a6e', '#c53a30'], { s: [3, 4] }) + g.k(rr(68, 306, 22, 32, 3), ['#5cc3cc', '#1b8f9c'], { s: [2, 2], l: [1, 1] });
  // Wasserwerk mit Filterbecken
  s += g.boden(276, 342, 84, 10, .3) + g.k(rr(204, 244, 146, 96, 5), ['#fffaf0', '#dccdb4'], { s: [6, 5] }) + g.k(eck([[196, 250], [196, 216], [244, 236], [244, 216], [294, 236], [294, 216], [358, 250]], 4), ['#5cc3cc', '#1b7f8c'], { s: [3, 4] }) + g.k(rr(318, 190, 18, 56, 3), BETON, { s: [4, 0] });
  s += g.k(rr(216, 262, 122, 58, 6), ['#dff3fb', '#b9dcec'], { s: [2, 2], innen: [0, 1, 2].map(i => g.f(rr(220 + i * 40, 276, 34, 42, 3), ['#9fdcf2', '#3b9fdc']) + g.f(rr(220 + i * 40, 300, 34, 20, 0), ['#f0d9a8', '#c99a58']) + g.l(`M${228 + i * 40} 291h18M${231 + i * 40} 285h12`, '#fff', 2, 'opacity=".7"')).join('') + g.l('M257 262V322M297 262V322', '#8fb6c9', 4) });
  // Hochbehälter, aufgeschnitten
  s += g.k(rr(440, 160, 124, 76, 12), BETON, { s: [5, 6] }) + g.k(rr(452, 172, 100, 54, 6), ['#e6f6fc', '#cfe6f0'], { so: 0, lo: 0, innen: g.f('M448 190q13 -6 26 0t26 0t26 0t30 0V240H448Z', ['#7fd6f7', '#2388c9']) }) + g.f(rr(498, 172, 7, 54, 0), ['#d6d0c6', '#b0a89d']) + g.k(rr(488, 140, 30, 24, 4), BETON, { s: [3, 3] }) + g.k(eck([[480, 142], [503, 126], [526, 142]], 3), ['#5cc3cc', '#1b7f8c'], { s: [2, 2], l: [1, 1] });
  // Häuser mit Wasserhahn (rechtes Haus aufgeschnitten)
  const haus = (x, b, h, f, dach, inh = '') => g.boden(x + b / 2, 350, b * .62, 7, .3) + g.k(rr(x, 350 - h, b, h, 3), f, { s: [5, 4], innen: '' }) + inh + g.k(eck([[x - 10, 352 - h], [x + b / 2, 352 - h - b * .5], [x + b + 10, 352 - h]], 5), dach, { s: [3, 5] });
  const fenster = (x, y, w = 17, h = 19) => g.k(rr(x, y, w, h, 3), ['#fff3b8', '#ffd35c'], { s: [1, 1], l: [1, 1] }) + g.l(`M${x + w / 2} ${y + 1}V${y + h - 1}M${x + 1} ${y + h / 2}H${x + w - 1}`, '#fff', 2);
  s += haus(640, 60, 74, ['#ffd9a8', '#eeb074'], ['#ff7a6e', '#c53a30'], fenster(650, 288) + fenster(674, 288) + g.k(rr(654, 318, 18, 32, 3), '#8a5a3b', { s: [2, 2] }));
  s += haus(712, 78, 96, ['#fffaf0', '#e8d5b8'], ['#6b84b5', '#3c4d70'], g.k(rr(718, 262, 66, 82, 4), ['#dff3fb', '#bfe0ec'], { s: [2, 2], so: .1 }) + g.k(rr(738, 312, 42, 9, 3), ['#ffffff', '#cbd8e4'], { s: [1, 2], l: [1, 1] }) + g.k('M742 320H776L770 334H748Z', ['#ffffff', '#c3d2df'], { s: [2, 2], l: [1, 1] }) + g.l('M752 350V286Q752 280 758 280H764Q769 280 769 286V292', '#8593aa', 6) + g.l('M752 284Q752 279 758 279H764', '#e9eef6', 2) + g.l('M758 274H768M763 274V280', '#5d6a82', 4) + g.tropfen(769, 303, .52));
  // Fließrichtung
  const pf = (x, y, w) => g.t(`<path d="M-7 -6L3 0L-7 6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`, x, y, 1, w);
  s += pf(78, 424, -90) + pf(150, 374, 0) + pf(362, 374, 0) + pf(434, 313, -56) + pf(534, 262, 90) + pf(576, 350, 50) + pf(640, 404, 0) + pf(716, 404, 0);
  return { svg: s, teile: { 'Brunnen': [78, 452, 160, 452], 'Wasserwerk': [277, 250, 250, 160], 'Hochbehälter': [474, 206, 400, 120], 'Rohrnetz': [690, 404, 690, 466], 'Haushalt': [668, 268, 640, 176] } };
});

const klaeranlage = bild('klaeranlage', 'Die Kläranlage', [800, 480], g => {
  const z = zufall(12), O = 250, TI = 420; // Oberkante Gelände, Beckenboden
  const kopf = g.karte(['#dcf4fc', '#a9def2']); let s = '' + (g.wolke(170, 92, .56) + g.wolke(390, 96, .66) + g.wolke(610, 78, .5) + g.f('M0 214Q160 170 330 206T640 196T800 206V270H0Z', '#b5e29a'));
  s += g.tanne(300, 246, .62) + g.baum(560, 246, .6) + g.tanne(26, 246, .5, '#3da06c') + g.baum(742, 236, .7) + g.tanne(676, 240, .5);
  // Betriebsgebäude
  s += g.k(rr(56, 172, 66, 78, 3), ['#fffaf0', '#dccdb4'], { s: [5, 4] }) + g.k(eck([[46, 176], [89, 142], [132, 176]], 4), ['#5cc3cc', '#1b7f8c'], { s: [3, 4] }) + g.k(rr(66, 190, 18, 18, 3), ['#fff3b8', '#ffd35c'], { s: [1, 1], l: [1, 1] }) + g.k(rr(94, 190, 18, 18, 3), ['#fff3b8', '#ffd35c'], { s: [1, 1], l: [1, 1] });
  s += g.f(`M0 ${O - 8}H800V600H0Z`, ['#b98352', '#8d5c37']) + g.l(`M-10 ${O - 8}H700`, '#6cc067', 14) + g.l(`M-10 ${O - 12}H700`, '#a5e08d', 4);
  s += Array.from({ length: 60 }, () => [z(8, 790), z(440, 512)]).map(([x, y]) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(z(2, 6))}" ry="${R(z(2, 4))}" fill="${z() > .5 ? '#dcb184' : '#7a4e2e'}" opacity=".5"/>`).join('');
  const WS = 282; // Wasserspiegel
  // Becken: x, Breite, Wasserfarben, Tiefe, Form
  const wanne = (x, b, f, t, inhalt = '', form) => { const inn = form || `M${x + 9} ${O - 14}H${x + b - 9}V${t - 10}Q${x + b - 9} ${t} ${x + b - 19} ${t}H${x + 19}Q${x + 9} ${t} ${x + 9} ${t - 10}Z`; return g.k(form ? eck([[x - 1, O - 16], [x + b + 1, O - 16], [x + b + 1, O + 80], [x + b / 2 + 34, t + 14], [x + b / 2 - 34, t + 14], [x - 1, O + 80]], 8) : rr(x - 1, O - 16, b + 2, t - O + 28, 8), BETON, { s: [5, 6] }) + `<g clip-path="${g.clip(inn)}"><path d="${inn}" fill="#e2ecf0"/>` + g.f(`M${x} ${WS}q${b / 8} -5 ${b / 4} 0t${b / 4} 0t${b / 4} 0t${b / 4} 0V${t + 20}H${x}Z`, f) + inhalt + '</g>'; };
  const punkte = (n, x1, x2, y1, y2, f, r1, r2, o = 1) => Array.from({ length: n }, () => `<circle cx="${R(z(x1, x2))}" cy="${R(z(y1, y2))}" r="${R(z(r1, r2))}" fill="${f}" opacity="${o}"/>`).join('');
  // Zulauf
  s += g.k(rr(-10, 296, 60, 40, 4), ['#aab6c9', '#6a7892'], { s: [0, 8] }) + g.k(el(48, 316, 9, 21), ['#6a7892', '#3c4d70'], { s: [1, 1] }) + g.f('M44 304Q66 306 70 330L74 420H40Z', '=#86683f', 'opacity="0"');
  // 1 Rechen
  s += wanne(44, 104, ['#a3824f', '#735732'], 384, g.k(rr(58, 296, 17, 12, 3), ['#fff', '#cdd8e4'], { x: 'transform="rotate(-20 66 302)"', s: [1, 1], l: [1, 1] }) + g.f(eck([[62, 326], [80, 322], [82, 338], [66, 342]], 2), '=#ff7a6e') + g.f(el(74, 356, 9, 5, 30), '=#6cc067') + g.k(rr(80, 304, 9, 18, 3), ['#9fdcf2', '#3b9fdc'], { x: 'transform="rotate(24 84 312)"', s: [1, 1], l: [1, 1] }) + punkte(16, 58, 138, 292, 376, '#4d3920', 1.5, 3, .5));
  s += g.l(reihe(6, i => `M${R(92 + i * 6.400)} 246L${R(106 + i * 6.400)} 382`), '#4f5d78', 4.6) + g.l(reihe(6, i => `M${R(91 + i * 6.400)} 246L${R(105 + i * 6.400)} 382`), '#e9eef6', 1.8) + g.rohr('M88 246H128', '#8794aa', 9) + g.rohr('M100 382H142', '#8794aa', 9) + g.rohr('M92 300H136', '#ee9d1c', 8) + g.l(reihe(6, i => `M${R(97 + i * 6.400)} 300l-7 5`), '#ee9d1c', 3.4);
  // 2 Sandfang
  s += wanne(158, 112, ['#a68a5a', '#7d6440'], 408, g.f('M160 392Q190 376 214 384T272 380V420H160Z', ['#f3d58f', '#c99a4c']) + punkte(34, 170, 262, 312, 386, '#f3d58f', 1.5, 3) + punkte(16, 170, 262, 382, 404, '#a8752c', 1, 2, .6)) + g.l('M196 304v26M196 330l-7 -8M196 330l7 -8M232 312v26M232 338l-7 -8M232 338l7 -8', '#fff', 4, 'opacity=".75"');
  // 3 Vorklärbecken
  s += wanne(280, 130, ['#a59a68', '#827648'], TI, g.f('M280 398Q330 388 412 402V430H280Z', ['#6b5236', '#45321f']) + punkte(18, 292, 400, 310, 392, '#5d4a2c', 1.5, 3.500, .6)) + g.k(rr(290, 232, 112, 9, 3), METALL, { s: [0, 2], l: [0, 1] }) + g.l('M384 240V388', '#8794aa', 5) + g.k(eck([[372, 380], [392, 376], [394, 396], [376, 398]], 2), ['#ffd35c', '#ee9d1c'], { s: [1, 2], l: [1, 1] }) + g.k(rr(330, 218, 28, 16, 4), ['#ffd35c', '#ee9d1c'], { s: [2, 3], l: [1, 1] });
  // 4 Belebungsbecken
  s += wanne(420, 130, ['#93a58c', '#6d8a7e'], TI, punkte(60, 432, 540, 294, 404, '#ffffff', 2, 5.500, .7) + [[452, 330], [506, 316], [482, 366], [524, 370], [446, 384]].map(([x, y], i) => g.t(`<path d="M-11 0C-11 -8 -3 -9 2 -7S12 -4 11 2S0 9 -5 7S-11 5 -11 0Z" fill="${i % 2 ? '#8fd07f' : '#ffb27a'}"/><circle cx="-3" cy="-1" r="1.600" fill="${F.tinte}"/><circle cx="4" cy="0" r="1.600" fill="${F.tinte}"/>` + g.l('M-11 2l-5 3M11 3l5 3M0 8l0 5', i % 2 ? '#5bb85a' : '#e8874a', 1.8), x, y)).join('')) + g.rohr('M414 226H440V408H536', '#5cc3cc', 8) + g.l(reihe(6, i => `M${452 + i * 15} 404v-5`), '#fff', 4);
  // 5 Nachklärbecken (Trichter)
  { const x = 560, b = 128, t = 432; s += wanne(x, b, ['#9fdcf2', '#5fb0d6'], t, g.f('M556 392Q624 380 692 392V450H556Z', ['#a08a62', '#6b5236']) + g.l('M588 312q8 -6 16 0t16 0M636 330q8 -6 16 0t16 0', '#fff', 3, 'opacity=".7"') + punkte(12, 590, 662, 340, 388, '#7a6a4a', 1.5, 2.500, .6), `M${x + 9} ${O - 14}H${x + b - 9}V${O + 76}L${x + b / 2 + 26} ${t}H${x + b / 2 - 26}L${x + 9} ${O + 76}Z`) + g.k(rr(570, 232, 108, 8, 3), METALL, { s: [0, 2], l: [0, 1] }) + g.k(rr(616, 218, 16, 80, 4), METALL, { s: [4, 0], l: [2, 0] }); }
  // Überläufe von Becken zu Becken
  s += [[139, 168], [261, 290], [401, 430], [541, 570], [679, 712]].map(([a, b], i) => g.k(rr(a, 288, b - a, 16, 3), ['#aab6c9', '#6a7892'], { s: [0, 3], l: [0, 1] }) + g.l(`M${(a + b) / 2 - 7} 296H${(a + b) / 2 + 6}M${(a + b) / 2 + 1} 291l6 5l-6 5`, '#fff', 3)).join('');
  // 6 Bach
  s += g.f('M692 234H810V300H722Q712 262 692 244Z', ['#bfe5b0', '#9fd48c']) + g.f(`M714 ${WS}q12 -5 24 0t24 0t24 0t30 0V376H760Q718 356 714 ${WS}Z`, ['#7fdcf7', '#2388c9']) + g.l('M690 242Q712 246 716 286Q722 352 762 374', '#6b4428', 7) + g.l('M686 240Q708 242 713 276', '#6cc067', 10);
  s += g.f('M744 356Q770 346 810 352V374H760Z', ['#f0d9a8', '#c99a58']) + g.k('M750 316C758 306 774 306 782 314L794 306V326L782 318C774 326 758 326 750 316Z', ['#ffb27a', '#f0703a'], { s: [1, 3], l: [1, 2] }) + `<circle cx="757" cy="314" r="2" fill="${F.tinte}"/>` + g.l('M776 356C772 344 780 338 776 328M786 356C790 346 784 340 790 332', '#2f9d56', 4) + g.l('M728 292q7 -5 14 0t14 0', '#fff', 3, 'opacity=".8"');
  return { svg: kopf + g.t(s, 0, -62), teile: { 'Rechen': [104, 238, 96, 378], 'Sandfang': [214, 334, 214, 400], 'Vorklärbecken': [345, 278], 'Belebungsbecken': [492, 284, 485, 412], 'Nachklärbecken': [624, 288], 'Bach': [764, 278, 748, 378] } };
});

export default { wasserkreislauf, wasserwerk, klaeranlage };
