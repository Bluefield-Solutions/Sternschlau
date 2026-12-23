// Pupillenreaktion: dasselbe Auge im hellen Licht und im Dunkeln
import { bild, F, pol, glatt, band, ell, zufall, entlang, halm } from './natur-lib.js';

const HAUT = 'M104 12L696 12C756 12 788 44 788 104L788 726C788 786 756 818 696 818L104 818C44 818 12 786 12 726L12 104C12 44 44 12 104 12Z';
const TAG = {
  haut: ['#ffe4c9', '#f7b48e'], hof: '#e0805c', lid: ['#ffdcc0', '#f6af89', '#e8946d'], falte: '#c46b49', unter: '#fcc7ac', rand: '#d9835f', braue: ['#553221', '#6d4129', '#8f5f41'],
  weiss: ['#ffffff', '#ffffff', '#dcd6ea'], winkel: ['#f59a94', '#f8b7b0'], iris: ['#7fe0da', '#27a3ad', '#0e6674'], irand: '#0b4c59', f1: '#c9f8f0', f2: '#0b5563', kragen: '#ffd87a', kante: F.tinte, licht: 1,
};
const NACHT = {
  haut: ['#8d86b8', '#4d4784'], hof: '#2f2a63', lid: ['#8a83b6', '#675f9c', '#4f4886'], falte: '#373069', unter: '#7d76ab', rand: '#3f3873', braue: ['#231b3b', '#2f2549', '#4a3d66'],
  weiss: ['#d5d9f1', '#c3c8e8', '#8f92c4'], winkel: ['#a57fae', '#bb97c0'], iris: ['#59b9c8', '#2b8a9d', '#145568'], irand: '#0c3a4d', f1: '#a4e6ea', f2: '#0b4053', kragen: '#9fd0c0', kante: '#17102b', licht: .5,
};
// Auge von vorn, Zeichenfeld 800 × 830, Mitte der Iris (400,430), Irisradius 124, pr = Radius der Pupille
function auge(g, c, pr) {
  const z = zufall(5), cx = 400, cy = 430, r = 124; let s = '';
  s += g.form(HAUT, c.haut, { so: .08, lo: .25 * c.licht + .05, s: [8, 11], l: [7, 9] }) + g.f(ell(400, 420, 366, 250), g.rad([c.hof + '99', c.hof + '44', c.hof + '00'], .5, .5, .5));
  // Augenbraue: Haare entlang einer Mittellinie
  let h = ['', '', '']; const dick = t => 38 * Math.min(1, .55 + t * 2.4) * Math.max(.1, 1 - Math.max(0, t - .45) * 1.55);
  entlang([[134, 196], [230, 138], [340, 116], [470, 116], [590, 136], [686, 188]], 10).forEach(([x, y, a, t], i) => { for (const u of [-.8, -.3, .2, .7]) { const o = (u + z(-.25, .25)) * dick(t) * .62, d = halm(x, y + o, a - 26 * (1 - t) + (u < 0 ? 12 : -14) * t + z(-5, 5), 38 + z(0, 16), 10, 22), k = (i * 4 + u * 10) % 3; h[u < -.5 ? 2 : k < 1.2 ? 1 : 0] += d; } });
  s += h.map((d, i) => g.f(d, c.braue[i])).join('');
  const auf = 'M112 462C166 356 262 290 400 290C540 290 636 350 690 430C654 512 548 566 404 566C268 566 172 528 112 462Z';
  const lid = 'M94 456C134 304 258 194 404 194C556 194 664 276 704 410C708 428 700 438 690 430C636 350 540 290 400 290C262 290 166 356 112 462C104 474 88 470 94 456Z';
  let au = g.f(auf, g.radU(c.weiss, 370, 404, 310)) + g.f(ell(124, 462, 40, 32), c.winkel[0]) + g.f(ell(136, 460, 18, 15), c.winkel[1]);
  au += g.l('M652 446Q600 436 562 450M660 466Q604 470 566 490M160 456Q206 448 244 456M166 470Q208 482 240 498', '#f08a8a', 2.6, `opacity="${.45 * c.licht + .1}"`);
  // Iris: Farbring mit Fasern, die von der Pupille zum Rand laufen; die Pupille ist ein Loch
  au += g.f(ell(cx, cy, r), g.radU(c.iris, cx, cy + 22, r)) + g.l(ell(cx, cy, r - 4), c.irand, 9, 'opacity=".8"');
  let f1 = '', f2 = ''; const br = r - 12 - pr; for (let i = 0; i < 80; i++) { const a = i * 4.5 + z(-1, 1), p = pol(cx, cy, pr + 6 + br * z(0, .16), a), q = pol(cx, cy, pr + br * z(.62, .98), a + z(-3, 3)), d = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; if (i % 2) f1 += d; else f2 += d; }
  au += g.l(f1, c.f1, 2.8, 'opacity=".6"') + g.l(f2, c.f2, 3.2, 'opacity=".5"');
  au += g.f(ell(cx, cy, pr + 8), c.kragen, `opacity="${c.licht === 1 ? .5 : .35}"`) + g.f(ell(cx, cy, pr), g.radU(['#2c2046', '#0f081d'], cx - pr * .2, cy - pr * .2, pr * 1.15));
  // Spiegelungen: Sonne als heller Fleck, Mond als kleiner
  au += c.licht === 1 ? g.f(ell(cx - 62, cy - 58, 27, 22, -30), '#fff', 'opacity=".96"') + g.f(ell(cx + 56, cy + 58, 12, 10), '#fff', 'opacity=".7"') : g.f(ell(cx + 70, cy - 66, 16, 13, 30), '#eef2ff', 'opacity=".9"') + g.f(ell(cx - 68, cy + 66, 8, 7), '#eef2ff', 'opacity=".45"');
  au += g.f('M86 460C166 350 262 288 400 288C540 288 636 344 704 432L704 462C636 386 540 330 400 330C262 330 182 384 106 494Z', c.kante, `opacity="${c.licht === 1 ? .16 : .3}"`);
  s += g.f('M96 460C164 550 268 600 404 600C552 600 660 536 706 428L690 430C654 520 548 566 404 566C268 566 172 528 112 462Z', c.unter) + g.l('M136 520C204 584 304 616 404 616C526 616 616 584 674 520', c.rand, 4, 'opacity=".45"');
  s += `<g clip-path="${g.clip(auf)}">${au}</g>`;
  let wu = ''; entlang([[166, 506], [264, 550], [404, 567], [546, 544], [654, 478]], 4).forEach(([x, y], i) => { if (!i) return; const k = (x - 400) / 280, L = 30 + z(-3, 4); wu += band([[x, y + 4], [x + k * L * .45, y + L * .6], [x + k * L * 1.15, y + L]], [6, 4, 0], 2); });
  s += g.f(wu, c.kante) + g.form(lid, g.linU(c.lid, [400, 190, 400, 296]), { so: 0, lo: 0 }) + g.l('M92 454C134 300 258 192 404 192C556 192 664 274 706 408', c.falte, 6, 'opacity=".7"') + g.l('M258 232C338 198 462 196 544 230', '#fff', 9, `opacity="${.38 * c.licht}"`);
  s += g.l('M110 464C166 356 262 290 400 290C540 290 636 350 692 432', c.kante, 11);
  let wo = ''; entlang([[138, 418], [258, 317], [400, 289], [546, 313], [684, 420]], 6).forEach(([x, y], i) => { const k = (x - 390) / 280, L = 36 + Math.abs(k) * 38 + z(-3, 4); wo += band([[x, y - 1], [x + k * L * .35, y - L * .38], [x + k * L * 1.05, y - L * .9]], [8.5, 6.5, 0], 2); });
  return s + g.f(wo, c.kante);
}

const pupille = bild('pupille', 'Die Pupille im Hellen und im Dunkeln', [800, 520], {
  'enge Pupille': [200, 320, 96, 450], 'weite Pupille': [600, 320, 496, 450], 'Iris (hell)': [234, 344, 304, 450], 'Iris (dunkel)': [643, 346, 704, 450],
}, g => {
  const z = zufall(23), K = .47, TY = 118, li = 'M32 0L400 0L400 520L32 520C12 520 0 508 0 488L0 32C0 12 12 0 32 0Z', re = 'M400 0L768 0C788 0 800 12 800 32L800 488C800 508 788 520 768 520L400 520Z'; let s = '';
  // Tag und Nacht
  s += g.f(li, g.linU(['#7fd4f2', '#c4edfa', '#fff0bd'], [120, 0, 240, 520])) + g.f(re, g.linU(['#3b448f', '#252c69', '#141638'], [520, 0, 640, 520]));
  const wo = (x, y, k) => g.t(g.form(glatt([[0, 40, 1], [-6, 22], [16, 12], [30, -8], [62, -12], [80, 6], [106, 6], [120, 26], [110, 40, 1]]), ['#ffffff', '#dff1fa'], { s: [3, 5], so: .06, l: [3, 3], lo: .8 }), x, y, k);
  s += wo(236, 44, 1) + wo(330, 26, .5);
  let st = ''; for (const [x, y, r] of [[442, 44, 6], [492, 84, 4.5], [540, 32, 5], [588, 80, 6.5], [630, 28, 4], [778, 92, 4.5], [772, 28, 5.5], [424, 100, 3.5]]) st += glatt(Array.from({ length: 8 }, (_, i) => { const q = pol(x, y, i % 2 ? r * .36 : r * 1.5, i * 45 - 90); return [q[0], q[1], 1]; }));
  for (let i = 0; i < 30; i++) { const x = z(410, 792), y = z(8, 116); if (Math.hypot(x - 712, y - 63) > 62) st += ell(x, y, z(.7, 1.7)); } s += g.f(st, '#ffeeb8');
  // Mond mit Hof
  s += g.f(ell(702, 62, 76), g.rad(['#fff3c466', '#fff3c422', '#fff3c400'], .5, .5, .5)) + g.form('M714 16C686 18 664 38 664 64C664 90 686 110 712 110C728 110 742 102 750 90C740 94 730 94 720 90C704 84 696 70 698 54C700 38 704 26 714 16Z', ['#fffbe0', '#f3cf6a'], { s: [4, 5], so: .12, l: [3, 3], lo: .6 });
  // Augenkarten mit Schatten
  for (const [x, c, pr] of [[12, TAG, 26], [412, NACHT, 82]]) s += g.t(g.f(HAUT, F.tinte, `opacity="${c === TAG ? .14 : .35}"`), x + 4, TY + 8, K) + g.t(auge(g, c, pr), x, TY, K);
  // Sonnenlicht fällt auf das Auge, die Sonne liegt darüber
  s += g.f('M120 74L278 270C284 316 252 346 206 352C166 346 144 316 142 288L58 92Z', g.linU(['#fff8cccc', '#fff8cc66', '#fff8cc00'], [90, 90, 222, 336]), 'opacity=".6"');
  // Sonne mit Strahlenkranz
  s += g.f(ell(86, 66, 96), g.rad(['#fff2a8cc', '#ffe98a55', '#ffe98a00'], .5, .5, .5)); let sr = ''; for (let i = 0; i < 12; i++) sr += halm(...pol(86, 66, 41, i * 30 + 8), i * 30 + 8, i % 2 ? 15 : 21, 11); s += g.f(sr, '#ffb52e') + g.form(ell(86, 66, 36), ['#fff0a0', '#ffc233', '#f79a1e'], { s: [4, 5], so: .1, l: [4, 4], lo: .5 });
  return s;
});
export default { pupille };
