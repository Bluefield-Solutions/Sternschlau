// Bayerische Kulissen für beide Spiele: Bauernhaus, Zwiebelturmkirche, Märchenschloss, Bäume, Ballone, Tiere …
import { BufferGeometry, BufferAttribute, MathUtils } from 'three';
import { Bau, lage, kugel, kappe, knubbel, rundbox, klotz, dreh, walze, reif, scheibe, flaeche, form, schlauch, glaetten, mix, fbm } from './_modell3d.js';

const FENSTER = 0xffc765;
/** Satteldach: breit, tief, First entlang z, rundliche Traufe; s = Schneedicke */
function dach(b, xw, yTraufe, hoehe, tiefe, farbe, { dicke = .32, schnee = 0, ueber = 1.25, farbe2 = null } = {}) {
  const w = xw / 2 + ueber, st = hoehe / (xw / 2), yu = yTraufe - ueber * st, yo = yTraufe + hoehe; const lin = d => [[-w, yu + d], [0, yo + d], [w, yu + d]];
  const prof = (u, o, r = 0) => { const a = lin(u), c = lin(o); return [...a, [w + r, yu + (u + o) / 2], c[2], [0, c[1][1] - (o > dicke + .01 ? .12 : 0)], c[0], [-w - r, yu + (u + o) / 2]]; };
  b.add(form(prof(.02, dicke, .1), tiefe, { bev: .07, seg: 1 }), { fn: (p, n) => (n.y > .3 ? mix(farbe, farbe2 ?? mix(farbe, 0xffffff, .14), .5 + .5 * Math.sin(p.z * 2.4) * Math.sin(p.x * 3.1)) : mix(farbe, 0x4a2c24, .55)) });
  if (schnee) b.add(form(prof(dicke + .02, dicke + schnee, .22), tiefe + .25, { bev: .16, seg: 2 }), { farbe: 0xf4f8ff });
}
const fenster = (b, x, y, z, ry, { w = .85, h = 1.05, laden = 0x2f7d5b, kasten = null } = {}) => {
  const O = lage(x, y, z, 0, ry), L = (dx, dy, dz) => O.clone().multiply(lage(dx, dy, dz));
  b.add(klotz(w + .2, h + .2, .12), { m: L(0, 0, .03), farbe: 0xfffaf0 }); b.add(flaeche(w, h), { m: L(0, 0, .1), farbe: FENSTER, leucht: 1 });
  b.add(flaeche(.08, h), { m: L(0, 0, .12), farbe: 0xfffaf0 }); b.add(flaeche(w, .08), { m: L(0, .1, .12), farbe: 0xfffaf0 });
  if (laden) for (const s of [-1, 1]) b.add(klotz(.42, h + .16, .08), { m: L(s * (w / 2 + .32), 0, .06), farbe: laden, farbe2: mix(laden, 0xffffff, .12) });
  if (kasten) for (let i = 0; i < 4; i++) b.add(kugel(.18, 5, 4), { m: L((i - 1.5) * .26, -h / 2 - .12, .2), farbe: i % 2 ? kasten : mix(kasten, 0xffffff, .3) });
};
/** Bauernhaus mit Holzobergeschoss, Balkon und Geranien. Giebel zeigt nach +z (zur Kamera hin). */
export function bauernhaus({ art = 0, schnee = 0 } = {}) {
  const b = new Bau(), putz = [0xfff4e0, 0xfdeccf, 0xf7f3ea][art % 3], holz = [0x8f5b38, 0x74452c, 0xa06b43][art % 3], blume = [0xff4b52, 0xff6fa0, 0xff5a4f][art % 3], laden = [0x2f7d5b, 0x8c3b34, 0x3f6f95][art % 3], W = [8.6, 9.6, 7.8][art % 3], T = [10.5, 12, 9.5][art % 3];
  b.add(klotz(W + .15, .8, T + .15), { m: lage(0, .1, 0), farbe: 0xb9aa9c }); b.add(rundbox(W, 3.3, T, .16), { m: lage(0, 1.8, 0), farbe: mix(putz, 0xd9b48e, .2), farbe2: putz }); b.add(rundbox(W + .22, 2.5, T + .22, .12), { m: lage(0, 4.55, 0), farbe: holz, farbe2: mix(holz, 0xffffff, .1) });
  const gh = W * .27; b.add(form([[-W / 2 - .1, 0], [W / 2 + .1, 0], [0, gh]], T + .16, { bev: 0 }), { m: lage(0, 5.75, 0), farbe: holz, farbe2: mix(holz, 0x3a2018, .25) });
  dach(b, W, 5.75, gh, T + 2.3, [0xc25a3a, 0xa8482f, 0x9c5a4a][art % 3], { schnee: schnee ? .55 : 0 });
  // Balkon vorn mit Brettern und Blumen
  const zb = T / 2 + .75; b.add(klotz(W + .5, .2, 1.4), { m: lage(0, 3.45, T / 2 + .55), farbe: mix(holz, 0, .18) }); b.add(rundbox(W + .5, .9, .16, .05), { m: lage(0, 4.0, zb + .42), farbe: mix(holz, 0xffc58a, .22) });
  for (let i = 0; i < 9; i++) b.add(klotz(.09, .82, .08), { m: lage((i - 4) * W / 9, 4.0, zb + .53), farbe: mix(holz, 0, .25) });
  const nB = Math.round(W * 1.9); for (let i = 0; i < nB; i++) b.add(kugel(.25, 5, 4), { m: lage((i / (nB - 1) - .5) * (W + .1), 4.52 + Math.sin(i * 2.3) * .06, zb + .52, i), farbe: schnee ? (i % 3 ? 0x2f7d5b : 0xf4f8ff) : i % 4 === 3 ? 0x5bb85a : i % 3 ? blume : mix(blume, 0xffffff, .35) });
  for (const x of [-W * .3, 0, W * .3]) fenster(b, x, 5.05, T / 2 + .1, 0, { w: .8, h: 1, laden: 0 }); fenster(b, 0, 6.6, T / 2 + .06, 0, { w: .7, h: .7, laden: 0 });
  for (const x of [-W * .31, W * .31]) fenster(b, x, 1.95, T / 2, 0, { laden, kasten: schnee ? 0 : blume });
  // Tür mit Rundbogen, Bank
  b.add(klotz(1.5, 2.4, .16), { m: lage(0, 1.45, T / 2 + .02), farbe: 0xe6d3b5 }); b.add(klotz(1.15, 2.1, .16), { m: lage(0, 1.35, T / 2 + .08), farbe: laden, farbe2: mix(laden, 0xffffff, .2) }); b.add(kugel(.06, 6, 5), { m: lage(.38, 1.35, T / 2 + .2), farbe: 0xffd65c, glanz: 1 });
  for (const s of [-1, 1]) { for (const z of [-T * .28, T * .02, T * .3]) { fenster(b, s * W / 2, 1.95, z, s * Math.PI / 2, { laden }); fenster(b, s * (W / 2 + .1), 4.75, z, s * Math.PI / 2, { laden: 0, w: .75, h: .9 }); } }
  b.add(klotz(.95, 2.2, .95), { m: lage(-W * .22, 5.9 + gh * .6, -T * .2), farbe: 0xe9d6bd }); b.add(klotz(1.15, .25, 1.15), { m: lage(-W * .22, 7.05 + gh * .6, -T * .2), farbe: schnee ? 0xf4f8ff : 0x8c5140 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) b.add(walze(.18, .18, .5, 5), { m: lage(W / 2 - 1.1 - i * .34 + 0, .75 + j * .3, T / 2 + .3, Math.PI / 2), farbe: 0xd9a26b, farbe2: 0xe8bb85 });  // Brennholz
  return b.geo();
}
export function stadel({ schnee = 0 } = {}) {
  const b = new Bau(); b.add(rundbox(5.4, 3, 6.6, .1), { m: lage(0, 1.5, 0), fn: p => mix(0x7a4d33, 0x95613f, .5 + .5 * Math.sin((p.x + p.z) * 9)) }); b.add(form([[-2.75, 0], [2.75, 0], [0, 1.6]], 6.6, { bev: 0 }), { m: lage(0, 2.95, 0), farbe: 0x7f5136 });
  dach(b, 5.4, 2.95, 1.6, 7.8, 0x8a5f4b, { schnee: schnee ? .5 : 0, ueber: .9 }); b.add(rundbox(2.2, 2.3, .14, .04), { m: lage(0, 1.2, 3.32), farbe: 0x5f3a27 }); b.add(rundbox(.16, 2.9, .1, .02), { m: lage(0, 1.2, 3.42, 0, 0, .75), farbe: 0x95613f });
  if (!schnee) b.add(knubbel(1.0, 9, 7, .2), { m: lage(3.4, .5, 2.2, 0, 0, 0, [1, .85, 1]), farbe: 0xe8c25a, farbe2: 0xf7dd84 }); return b.geo();
}
const zwiebel = (b, y, r, farbe, x = 0, z = 0) => {
  b.add(dreh([[r * .98, 0], [r * 1.06, r * .08], [r * .8, r * .3], [r * .84, r * .5], [r * 1.12, r * .95], [r * 1.1, r * 1.35], [r * .78, r * 1.8], [r * .38, r * 2.15], [r * .15, r * 2.6], [r * .05, r * 3.1], [0, r * 3.15]], 16), { m: lage(x, y, z), farbe: mix(farbe, 0x2b2140, .12), farbe2: mix(farbe, 0xffffff, .16), glanz: .6 });
  b.add(kugel(r * .15, 9, 7), { m: lage(x, y + r * 3.2, z), farbe: 0xffd65c, glanz: 1 }); b.add(klotz(r * .07, r * .7, r * .07), { m: lage(x, y + r * 3.65, z), farbe: 0xffd65c, glanz: 1 }); b.add(klotz(r * .4, r * .07, r * .07), { m: lage(x, y + r * 3.75, z), farbe: 0xffd65c, glanz: 1 });
};
/** Dorfkirche mit Zwiebelturm; Turm steht vorn (+z) */
export function kirche({ schnee = 0, kuppel = 0x3f9a86, dachF = 0xb5523a } = {}) {
  const b = new Bau(), weiss = 0xfff6e6, gelb = 0xf6d79a; b.add(rundbox(8, 7.4, 15, .2), { m: lage(0, 3.5, -4.5), farbe: mix(weiss, 0xe0b98c, .15), farbe2: weiss }); b.add(form([[-4, 0], [4, 0], [0, 4.6]], 15, { bev: 0 }), { m: lage(0, 7.1, -4.5), farbe: weiss }); dach(b, 8, 7.1, 4.6, 15.6, dachF, { schnee: schnee ? .5 : 0, ueber: .6 });
  b.add(walze(3.4, 3.4, 6.4, 14), { m: lage(0, 3.1, -12), farbe: weiss }); b.add(dreh([[3.8, 0], [3.4, 1.2], [1.8, 2.6], [0, 3.2]], 14), { m: lage(0, 6.2, -12), farbe: schnee ? 0xf4f8ff : dachF });
  b.add(rundbox(4.6, 15, 4.6, .18), { m: lage(0, 7.4, 4.2), farbe: mix(weiss, 0xe0b98c, .15), farbe2: weiss }); for (const y of [9.7, 14.9]) b.add(rundbox(5.05, .4, 5.05, .1), { m: lage(0, y, 4.2), farbe: gelb });
  for (let i = 0; i < 4; i++) { const w = i * Math.PI / 2, s = Math.sin(w), c = Math.cos(w), z0 = 4.2; b.add(walze(1.15, 1.15, .12, 16), { m: lage(s * 2.33, 11.05, z0 + c * 2.33, 0, w).multiply(lage(0, 0, 0, Math.PI / 2)), farbe: 0x2f4a7a }); b.add(reif(1.15, .11, 5, 16), { m: lage(s * 2.38, 11.05, z0 + c * 2.38, 0, w), farbe: 0xffd65c, glanz: .9 }); b.add(klotz(.12, .8, .06), { m: lage(s * 2.44, 11.05, z0 + c * 2.44, 0, w).multiply(lage(0, .32, 0)), farbe: 0xffd65c }); b.add(klotz(.12, .62, .06), { m: lage(s * 2.44, 11.05, z0 + c * 2.44, 0, w).multiply(lage(.2, .12, 0, 0, 0, -1.1)), farbe: 0xffd65c });
    b.add(klotz(1.2, 1.7, .14), { m: lage(s * 2.32, 13.4, z0 + c * 2.32, 0, w), farbe: 0x6b4a3a, leucht: 0 }); b.add(klotz(1.0, 1.5, .16), { m: lage(s * 2.34, 13.4, z0 + c * 2.34, 0, w), farbe: FENSTER, leucht: 1 }); }
  zwiebel(b, 15.1, 2.55, kuppel, 0, 4.2); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { b.add(klotz(.2, 3.4, 1.35), { m: lage(s * 4.0, 3.9, .6 - i * 3.3), farbe: gelb }); b.add(klotz(.22, 3.0, 1.0), { m: lage(s * 4.04, 3.9, .6 - i * 3.3), farbe: [0xffc765, 0xff9d6b, 0x9fdcf2, 0xffc765][i], leucht: 1 }); }
  b.add(klotz(2.2, 3.4, .2), { m: lage(0, 1.7, 6.5), farbe: gelb }); b.add(klotz(1.6, 2.9, .22), { m: lage(0, 1.5, 6.55), farbe: 0x7f4b33 }); return b.geo();
}
/** Kapelle am See mit roten Kuppeln (erinnert an St. Bartholomä) */
export function seekapelle() {
  const b = new Bau(), w = 0xfffaf0, r = 0xc9453c; b.add(rundbox(7, 6, 12, .3), { m: lage(0, 3, 0), farbe: w }); b.add(form([[-3.5, 0], [3.5, 0], [0, 3.4]], 12, { bev: 0 }), { m: lage(0, 5.8, 0), farbe: w }); dach(b, 7, 5.8, 3.4, 12.6, 0xb5523a, { ueber: .5 });
  for (const [x, z, R] of [[-3.2, 5.4, 2.1], [3.2, 5.4, 2.1]]) { b.add(walze(R, R, 9.4, 16), { m: lage(x, 4.6, z), farbe: w }); zwiebel(b, 9.3, R * 1.05, r, x, z); for (let i = 0; i < 5; i++) b.add(klotz(.5, 1.1, .3), { m: lage(x + Math.sin(i * 1.25 - 1.2) * R * .95, 7, z + Math.cos(i * 1.25 - 1.2) * R * .95, 0, i * 1.25 - 1.2), farbe: FENSTER, leucht: 1 }); }
  for (const [x, z] of [[-3.4, -5], [3.4, -5], [0, -7]]) { b.add(walze(2.6, 2.6, 5, 16), { m: lage(x, 2.5, z), farbe: w }); b.add(kappe(2.8, 16, 7, 1.57), { m: lage(x, 4.9, z, 0, 0, 0, [1, .9, 1]), farbe: r, farbe2: mix(r, 0xffffff, .2), glanz: .3 }); }
  b.add(klotz(1.6, 2.6, .3), { m: lage(0, 1.4, 6.05), farbe: 0x7f4b33 }); for (const s of [-1, 1]) for (const z of [-2, 1.4]) b.add(klotz(.3, 2, 1), { m: lage(s * 3.5, 3.2, z), farbe: FENSTER, leucht: 1 }); return b.geo();
}

/** Märchenschloss mit blauen Dächern, Zinnen, Bergfried und Fahnen; Schauseite nach +z */
export function schloss() {
  const b = new Bau(), st = 0xfdf4e6, st2 = 0xe6cfb4, blau = 0x3f6ea8, blau2 = 0x7ba6d8, rot = 0xcf5a45, gold = 0xffd65c;
  const turm = (x, z, y0, r, h, dh, { f = st, zin = true, erker = 0, fen = 3 } = {}) => {
    b.add(walze(r * .96, r * 1.06, h, 16), { m: lage(x, y0 + h / 2, z), farbe: mix(f, st2, .75), farbe2: f }); if (zin) b.add(dreh([[r * .97, 0], [r * 1.26, r * .5], [r * 1.26, r * 1.15], [r * 1.1, r * 1.15], [r * 1.1, r * .9]], 16), { m: lage(x, y0 + h - r * .75, z), farbe: st2, farbe2: st });
    b.add(dreh([[r * 1.34, 0], [r * 1.28, dh * .05], [r * .78, dh * .38], [r * .36, dh * .72], [r * .09, dh * .97], [0, dh]], 16), { m: lage(x, y0 + h + r * .2, z), farbe: blau, farbe2: blau2, glanz: .25 }); b.add(kugel(r * .15, 8, 6), { m: lage(x, y0 + h + dh + r * .25, z), farbe: gold, glanz: 1 });
    for (let i = 0; i < fen; i++) for (let j = 0; j < 3; j++) { const w = i * .9 - .55 + j * 2.1; b.add(klotz(.7, 1.35, .35), { m: lage(x + Math.sin(w) * r * .97, y0 + h * (.35 + .5 * i / fen), z + Math.cos(w) * r * .97, 0, w), farbe: FENSTER, leucht: 1 }); }
    if (erker) { b.add(walze(r * .42, .2, r * 1.1, 10), { m: lage(x + r * erker, y0 + h * .62 - r * .8, z + r * .5), farbe: st2 }); b.add(walze(r * .42, r * .42, r * 1.7, 10), { m: lage(x + r * erker, y0 + h * .62 + r * .5, z + r * .5), farbe: st }); b.add(dreh([[r * .56, 0], [r * .2, r * 1.0], [0, r * 1.7]], 10), { m: lage(x + r * erker, y0 + h * .62 + r * 1.3, z + r * .5), farbe: blau, farbe2: blau2 }); }
  };
  const haus = (x, z, y0, w, h, t, dh, ry = 0) => {
    const M = lage(x, y0, z, 0, ry), L = (...a) => M.clone().multiply(lage(...a)); b.add(rundbox(w, h, t, .25), { m: L(0, h / 2, 0), farbe: st2, farbe2: st }); b.add(form([[-w / 2, 0], [w / 2, 0], [0, dh]], t, { bev: .05, seg: 1 }), { m: L(0, h - .1, 0), farbe: st });
    const q = [[-w / 2 - .5, -.4], [0, dh + .35], [w / 2 + .5, -.4], [w / 2 + .5, .1], [0, dh + .95], [-w / 2 - .5, .1]]; b.add(form(q, t - .6, { bev: .1, seg: 1 }), { m: L(0, h - .1, 0), farbe: blau, farbe2: blau2, glanz: .2 });
    const n = Math.max(2, Math.round(t / 3)), zl = Math.max(1, Math.floor(h / 4.2)); for (const s of [-1, 1]) for (let i = 0; i < n; i++) for (let j = 0; j < zl; j++) b.add(klotz(.3, 1.7, .95), { m: L(s * w / 2, 2.8 + j * 4, (i - (n - 1) / 2) * (t / n)), farbe: FENSTER, leucht: 1 });
    const m = Math.max(2, Math.round(w / 2.8)); for (let i = 0; i < m; i++) for (let j = 0; j < zl; j++) b.add(klotz(.95, 1.7, .3), { m: L((i - (m - 1) / 2) * (w / m), 2.8 + j * 4, t / 2), farbe: FENSTER, leucht: 1 }); b.add(walze(.8, .8, .3, 14), { m: L(0, h + dh * .3, t / 2).multiply(lage(0, 0, 0, Math.PI / 2)), farbe: FENSTER, leucht: 1 });
  };
  haus(0, -4, 0, 13, 20, 24, 9); haus(-11.5, 3, 0, 9, 13, 15, 6); haus(10.5, -1, 0, 8, 15, 14, 6);
  turm(-6.5, 9, 0, 2.9, 27, 12, { erker: 1.05 }); turm(6.8, 8.6, 0, 2.4, 21, 10); turm(7.4, -15, 0, 3.4, 37, 15, { erker: -1.05, fen: 4 }); turm(-8, -14, 0, 2.6, 24, 10); turm(-16.5, 10.5, 0, 2.2, 14, 8); turm(15, 6.5, 0, 2.0, 14, 7.5); turm(-16.4, -4.6, 0, 2, 16, 8);
  // Torhaus und Mauer
  haus(0, 20, -2, 10, 9, 6, 4); b.add(rundbox(3.4, 5, .5, .5), { m: lage(0, .4, 23.1), farbe: rot, farbe2: mix(rot, 0xffffff, .25) }); b.add(rundbox(2.5, 4.4, .6, .5), { m: lage(0, 0, 23.2), farbe: 0x6b432f }); turm(-6.2, 20.6, -2, 1.7, 11, 6, { fen: 1 }); turm(6.2, 20.6, -2, 1.7, 11, 6, { fen: 1 });
  for (const s of [-1, 1]) { const m = lage(s * 12.4, 1, 15.4, 0, s * .9); b.add(rundbox(1.3, 6, 14, .2), { m, farbe: st2, farbe2: st }); for (let i = 0; i < 6; i++) b.add(klotz(1.35, 1, 1.2), { m: m.clone().multiply(lage(0, 3.4, (i - 2.5) * 2.3)), farbe: st }); }
  // Fahnen
  for (const [x, y, z, f] of [[7.4, 53.5, -15, 0xff5a4f], [-6.5, 40.6, 9, 0xffc233], [6.8, 32, 8.6, 0x9fdcf2]]) { b.add(walze(.09, .09, 4, 6), { m: lage(x, y + 1.4, z), farbe: gold }); b.add(glaetten(form([[0, 0], [2.9, .5], [0, 1.4]], .06, { bev: 0 })), { m: lage(x, y + 1.9, z, 0, .3), farbe: f }); }
  return b.geo();
}

/* ---------- Bäume ---------- */
export function fichte({ fein = true, schnee = 0, dunkel = 0x14573f, hell = 0x4fae72 } = {}) {
  const b = new Bau(), n = fein ? 3 : 2, s = fein ? 8 : 5; if (fein) b.add(walze(.26, .36, 1.8, 5, true), { m: lage(0, .8, 0), farbe: 0x6b4432 });
  for (let i = 0; i < n; i++) {
    const t = i / n, r = fein ? 2.6 - i * .66 : 2.35 - i * .8, y = fein ? 1.2 + i * 2.15 : 1.0 + i * 3.1, h = fein ? 3.6 - i * .2 : 4.8 - i * .5; const p = [[r, 0], [r * .60, h * .36], [r * .22, h * .78], [0, h]]; const g = dreh(fein ? p : [[r, 0], [0, h]], s), q = g.attributes.position;
    for (let k = 0; k < q.count; k++) { const w = Math.atan2(q.getX(k), q.getZ(k)), R = Math.hypot(q.getX(k), q.getZ(k)); if (R > r * .55) { const z = 1 + .12 * Math.cos(w * (fein ? 4.5 : 2.5) * 2 + i * 1.7); q.setX(k, q.getX(k) * z); q.setZ(k, q.getZ(k) * z); q.setY(k, q.getY(k) - (z - 1) * 1.4 - .1); } }
    glaetten(g); b.add(g, { m: lage(0, y, 0, 0, i * .7), fn: (P, N, L) => { const u = L.y / h; let c = mix(dunkel, hell, .12 + t * .35 + u * .3 + (N.y > .2 ? .22 : 0)); if (schnee && (N.y > .30 || !fein)) { const w = MathUtils.smoothstep(u, fein ? .02 : .1, .32); c = mix(c, 0xf2f7ff, w * (.86 + .14 * t)); } return c; }, wind: P => P.y * .022 });
  }
  return b.geo();
}
export function laubbaum({ hell = 0x9ccf56, dunkel = 0x3c8f45 } = {}) {
  const b = new Bau(); b.add(schlauch([[0, 0, 0], [.1, 1.4, 0], [0, 2.6, .1]], [.42, .28, .22], { seg: 2, ring: 5, rund: false }), { farbe: 0x6f4a35 });
  for (const [x, y, z, r] of [[0, 4.4, 0, 2.1], [-1.35, 3.5, .5, 1.35], [1.35, 3.8, -.1, 1.5], [.1, 5.7, -.2, 1.45]]) b.add(knubbel(r, 7, 5, .1, 1.7, x + y), { m: lage(x, y, z), farbe: dunkel, farbe2: hell, wind: P => P.y * .018 }); return b.geo();
}
export function busch() { const b = new Bau(); for (const [x, y, z, r] of [[0, .5, 0, .85], [.75, .35, .2, .6], [-.7, .35, -.1, .62]]) b.add(knubbel(r, 6, 4, .12, 1.7, x), { m: lage(x, y, z), farbe: 0x2f8a4d, farbe2: 0x93cf5f }); return b.geo(); }

/* ---------- Wolken, Ballone, Tiere, Boote ---------- */
export function wolke(v = 0) {
  const b = new Bau(), l = [[[0, 0, 0, 3.4], [-3.4, -.6, .5, 2.4], [3.5, -.5, -.2, 2.6], [1.4, 1.5, .4, 2.3], [-1.6, 1.2, -.5, 2.2], [5.8, -1.1, .4, 1.5], [-5.6, -1.2, 0, 1.4], [.8, -.7, 1.9, 2]],
    [[0, 0, 0, 2.7], [2.6, -.4, .3, 2.1], [-2.6, -.5, 0, 1.9], [.7, 1.4, -.2, 1.8], [-4.2, -.9, .2, 1.1], [4.5, -.8, 0, 1.2]], [[0, .4, 0, 3], [-2.8, .1, .6, 2.6], [2.9, -.2, .2, 2.1], [-1, 2.2, 0, 2.2], [-5.2, -.7, .3, 1.8], [5.2, -.9, 0, 1.4], [1.6, 1.6, .8, 1.7]]][v % 3];
  for (const [x, y, z, r] of l) { const g = knubbel(r, 9, 6, .1, 1.5, x + v * 3); const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < -r * .45) p.setY(i, -r * .45 + (p.getY(i) + r * .45) * .3); glaetten(g); b.add(g, { m: lage(x, y, z), farbe: 0xf3f0fb, farbe2: 0xffffff }); }
  return b.geo();
}
export function ballon(f1, f2, f3 = 0xfff6e6) {
  const b = new Bau(), prof = [[.7, -5.4], [1.1, -4.9], [2.4, -3.2], [3.8, -1.2], [4.5, .8], [4.35, 2.6], [3.4, 4.2], [1.9, 5.15], [0, 5.5]]; const g = dreh(prof, 24), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const w = Math.atan2(p.getX(i), p.getZ(i)), k = 1 - .035 * (1 - Math.abs(Math.cos(w * 6))); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } glaetten(g);
  b.add(g, { fn: (q, n, l) => { const s = Math.floor((Math.atan2(l.x, l.z) / Math.PI * .5 + .5) * 12 + .01) % 2; return l.y > 4.0 || l.y < -3.4 ? f2 : Math.abs(l.y - .8) < .5 ? f3 : s ? f1 : f3; }, glanz: .15, hart: true });
  for (let i = 0; i < 6; i++) { const w = i / 6 * 6.283; b.add(form([[0, .62], [.16, .2], [.6, .18], [.26, -.1], [.38, -.54], [0, -.28], [-.38, -.54], [-.26, -.1], [-.6, .18], [-.16, .2]], .08, { bev: .03, seg: 1 }), { m: lage(Math.sin(w) * 4.28, 2.35, Math.cos(w) * 4.28, 0, w).multiply(lage(0, 0, 0, -.28)), farbe: f2 }); }
  b.add(rundbox(1.5, 1.2, 1.5, .25), { m: lage(0, -8.2, 0), fn: q => mix(0xb9793f, 0xe0a862, .5 + .5 * Math.sin(q.y * 16) * Math.sin((q.x + q.z) * 10)) }); b.add(reif(.95, .13, 6, 14), { m: lage(0, -7.6, 0, Math.PI / 2, 0, Math.PI / 4), farbe: 0x7b4630 });
  for (const [x, z] of [[.6, .6], [-.6, .6], [.6, -.6], [-.6, -.6]]) b.add(schlauch([[x, -7.6, z], [x * 1.1, -5.2, z * 1.1]], [.035, .035], { seg: 1, ring: 4, rund: false }), { farbe: 0x7b4630 }); b.add(kugel(.3, 8, 7), { m: lage(0, -6.2, 0, 0, 0, 0, [.7, 1.5, .7]), farbe: 0xffb347, leucht: 1.9 });
  for (const [x, f] of [[-.35, 0xf5a76b], [.35, 0x8cc7ee]]) b.add(kugel(.32, 9, 7), { m: lage(x, -7.25, .1), farbe: f }); return b.geo();
}
export function vogel(farbe = 0xfffdf6) { const p = [0, 0, -.85, -.2, 0, .1, .2, 0, .1, 0, 0, .75, -1.5, 0, .35, 1.5, 0, .35], g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex([0, 1, 2, 1, 3, 2, 0, 4, 1, 0, 2, 5]); g.computeVertexNormals(); const b = new Bau(); b.add(g, { farbe, wind: q => Math.abs(q.x) * .42 }); return b.geo(); }
export function kuh() {
  const b = new Bau(), fleck = p => (fbm(p.x * 1.3 + 9, p.z * 1.1 + p.y * .8 + 4, 2) > .52 ? 0x7a4a35 : 0xfff7ea); b.add(kugel(1, 10, 7), { m: lage(0, 1.45, 0, 0, 0, 0, [.62, .68, 1.12]), fn: fleck, hart: true }); b.add(kugel(.36, 6, 5), { m: lage(0, 1.85, -1.05, -.6, 0, 0, [.9, .9, 1.4]), farbe: 0xfff7ea });
  b.add(kugel(.4, 7, 5), { m: lage(0, 2.15, -1.5, 0, 0, 0, [.85, .9, 1.05]), farbe: 0x7a4a35 }); b.add(kugel(.26, 6, 4), { m: lage(0, 1.98, -1.85, 0, 0, 0, [1.1, .85, .7]), farbe: 0xffc4b5 }); b.add(kugel(.08, 4, 3), { m: lage(.24, 2.3, -1.76), farbe: 0x241a33, spiegel: true });
  b.add(kugel(.2, 5, 3), { m: lage(.45, 2.25, -1.4, 0, 0, -.3, [1.2, .5, .7]), farbe: 0x8d5a42, spiegel: true }); b.add(walze(.01, .06, .36, 4, true), { m: lage(.27, 2.62, -1.46, 0, 0, -.35), farbe: 0xfff1cf, spiegel: true });
  for (const [x, z] of [[.36, .75], [-.36, .75], [.36, -.7], [-.36, -.7]]) b.add(walze(.15, .13, 1.0, 5, true), { m: lage(x, .5, z), farbe: 0x6b4432, farbe2: 0xfff1e0 }); b.add(kugel(.17, 5, 4), { m: lage(0, 1.38, -1.35), farbe: 0xffd65c, glanz: 1 }); b.add(walze(.05, .09, .95, 4), { m: lage(0, 1.35, 1.2, -.12), farbe: 0x7a4a35 }); return b.geo();
}
export function segelboot() {
  const b = new Bau(), g = schlauch([[0, .25, -3.1], [0, .12, -1.6], [0, .08, .4], [0, .2, 2.4]], [[.05, .1], [.85, .5], [1.1, .58], [.75, .45]], { seg: 14, ring: 14 }); b.add(g, { fn: (p, n) => (p.y > .42 ? 0xe3b17a : p.y > .16 ? 0xfff6e6 : 0xc2356e) }); b.add(walze(.07, .09, 7.2, 7), { m: lage(0, 3.8, -.3), farbe: 0xb37a4a });
  const seg = (pf, f, x, k) => { const q = form(pf, .03, { bev: 0 }), p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + Math.sin(Math.min(1, Math.abs(p.getX(i)) / 3) * 2.4) * k); glaetten(q); b.add(q, { m: lage(0, .9, x, 0, Math.PI / 2 - .35), farbe: f, farbe2: 0xffffff }); }; seg([[-.1, 0], [-3, .15], [-.1, 6.1]], 0xfff1dc, -.3, .5); seg([[.15, .2], [2.6, .1], [.15, 5.2]], 0xffc9a3, -.4, -.4); b.add(form([[0, 0], [.8, .22], [0, .44]], .04, { bev: 0 }), { m: lage(0, 7.1, -.3, 0, -.5), farbe: 0xff5a4f }); return b.geo();
}
export function gipfelkreuz() { const b = new Bau(); b.add(rundbox(.5, 7, .5, .12), { m: lage(0, 3.4, 0), farbe: 0x8d5a3a, farbe2: 0xc98b58 }); b.add(rundbox(3.6, .46, .46, .12), { m: lage(0, 5.1, 0), farbe: 0xb0744a }); for (const [x, y] of [[0, 6.95], [1.85, 5.1], [-1.85, 5.1]]) b.add(kugel(.34, 9, 7), { m: lage(x, y, 0), farbe: 0xffd65c, glanz: 1 }); b.add(knubbel(1.6, 10, 7, .25), { m: lage(0, 0, 0, 0, 0, 0, [1.3, .7, 1.2]), farbe: 0x7d747c, farbe2: 0xeef4ff }); return b.geo(); }
/** gutmütiger Schneemensch, der vom Gipfel winkt */
export function yeti() {
  const b = new Bau(), w = 0xf3f8ff, s = 0xc5d8f2; b.add(knubbel(2.2, 14, 11, .06, 5), { m: lage(0, 2.4, 0, 0, 0, 0, [1, 1.15, .85]), farbe: s, farbe2: w }); b.add(knubbel(1.45, 14, 11, .05, 5), { m: lage(0, 5.3, 0), farbe: s, farbe2: w }); b.add(kugel(1.05, 14, 10), { m: lage(0, 5.2, .62, 0, 0, 0, [1, .85, .8]), farbe: 0x9cc4ea });
  for (const x of [-.4, .4]) { b.add(kugel(.2, 9, 7), { m: lage(x, 5.45, 1.42, 0, 0, 0, [1, 1.25, .6]), farbe: 0x241a33, glanz: 1 }); b.add(kugel(.07, 6, 5), { m: lage(x - .06, 5.55, 1.55), farbe: 0xffffff, leucht: 1.8 }); } b.add(schlauch([[-.5, 4.95, 1.36], [0, 4.72, 1.48], [.5, 4.95, 1.36]], [.05, .08, .05], { seg: 8, ring: 5 }), { farbe: 0x2f4a7a }); b.add(kugel(.17, 8, 6), { m: lage(0, 5.2, 1.5), farbe: 0x5a86bd });
  b.add(kugel(.6, 9, 7), { m: lage(.8, .5, .6, 0, 0, 0, [1, .6, 1.4]), farbe: 0x9cc4ea, spiegel: true }); b.add(schlauch([[-1.7, 3.4, 0], [-2.7, 2.4, .4], [-2.6, 1.4, .8]], [.62, .55, .5], { seg: 7, ring: 9 }), { farbe: s, farbe2: w }); b.add(reif(1.15, .3, 7, 18), { m: lage(0, 4.1, 0, Math.PI / 2), farbe: 0xff5a4f }); return b.geo();
}
export const yetiArm = () => { const b = new Bau(); b.add(schlauch([[0, 0, 0], [1.3, .7, 0], [1.6, 2.1, .1]], [.62, .52, .5], { seg: 8, ring: 9 }), { farbe: 0xdce9fb, farbe2: 0xf3f8ff }); b.add(kugel(.55, 9, 7), { m: lage(1.62, 2.5, .1), farbe: 0x9cc4ea }); return b.geo(); };

/* ---------- Sterne, Ringe, Winterliches ---------- */
export function stern({ farbe = 0xffd23d, hell = 0xfff2b0 } = {}) {
  const p = []; for (let i = 0; i < 10; i++) { const w = i * Math.PI / 5, r = i % 2 ? .52 : 1; p.push([Math.sin(w) * r, Math.cos(w) * r]); } const g = glaetten(form(p.reverse(), .16, { bev: .17, seg: 1 })); const b = new Bau(); b.add(g, { fn: (q, n) => mix(farbe, hell, Math.max(0, n.y * .5 + .35)), leucht: 1.55, glanz: 1 });
  b.add(kugel(.09, 6, 4), { m: lage(-.23, .1, .27, 0, 0, 0, [.8, 1.25, .6]), farbe: 0x5a3416, leucht: 1.5 }); b.add(kugel(.09, 6, 4), { m: lage(.23, .1, .27, 0, 0, 0, [.8, 1.25, .6]), farbe: 0x5a3416, leucht: 1.5 }); b.add(schlauch([[-.17, -.13, .3], [-.09, -.21, .315], [.09, -.21, .315], [.17, -.13, .3]], [.028, .032, .032, .028], { seg: 6, ring: 3, rund: false }), { farbe: 0x5a3416, leucht: 1.5 }); return b.geo();
}
export function goldring(R = 5, farbe = 0xffc233) { const b = new Bau(); b.add(reif(R, .34, 7, 36), { fn: (p, n) => mix(farbe, 0xfff3b8, Math.max(0, n.y * .5 + .3)), leucht: 1.35, glanz: 1 }); b.add(reif(R + .34, .1, 4, 36), { farbe: 0xff8a5c, leucht: 1.3 }); for (let i = 0; i < 8; i++) { const w = i / 8 * 6.283; b.add(kugel(.42, 7, 5), { m: lage(Math.sin(w) * R, Math.cos(w) * R, 0), farbe: i % 2 ? 0xff5a4f : 0xfff6e6, leucht: 1.35, glanz: 1 }); } return b.geo(); }
export function kristall() { const b = new Bau(); for (let i = 0; i < 6; i++) { const w = i * Math.PI / 3, M = lage(0, 0, 0, 0, 0, w); b.add(walze(.07, .1, 1.0, 5), { m: M.clone().multiply(lage(0, .5, 0)), farbe: 0x9fe6ff, farbe2: 0xffffff, leucht: 1.7, glanz: 1 }); for (const s of [-1, 1]) b.add(walze(.05, .07, .38, 4), { m: M.clone().multiply(lage(s * .15, .68, 0, 0, 0, -s * .85)), farbe: 0xc8f3ff, leucht: 1.7, glanz: 1 }); } b.add(kugel(.2, 8, 6), { farbe: 0xffffff, leucht: 1.8 }); return b.geo(); }

/* ---------- Drachenflug: Tore, Inseln, Höhle, Himmelswal ---------- */
/** Burgtor zum Durchfliegen: zwei Türme mit langem Fuß, Wehrgang, Fahnen. Öffnung 24 breit, Durchflug um y = 0 */
export function burgtor() {
  const b = new Bau(), st = 0xfdf4e6, st2 = 0xe6cfb4, bl = 0x3f6ea8, bl2 = 0x7ba6d8, g = 0xffd65c;
  for (const s of [-1, 1]) { const x = s * 15.5; b.add(walze(3.1, 3.7, 58, 14), { m: lage(x, -13, 0), farbe: st2, farbe2: st }); b.add(dreh([[3.1, 0], [4.0, 1.5], [4.0, 3.4], [3.5, 3.4], [3.5, 2.6]], 14), { m: lage(x, 14.4, 0), farbe: st2, farbe2: st }); b.add(dreh([[4.3, 0], [4.1, .7], [2.4, 4.6], [1.0, 8.4], [0, 11.4]], 14), { m: lage(x, 17.2, 0), farbe: bl, farbe2: bl2, glanz: .25 }); b.add(kugel(.5, 8, 6), { m: lage(x, 28.8, 0), farbe: g, glanz: 1 });
    for (const y of [-8, 0, 9]) for (const w of [0, .8, -.8]) b.add(klotz(.9, 1.9, .4), { m: lage(x + Math.sin(w) * 3.2, y, Math.cos(w) * 3.2, 0, w), farbe: FENSTER, leucht: 1 }); b.add(form([[-1.5, 0], [1.5, 0], [1.5, -6.4], [0, -7.8], [-1.5, -6.4]], .12, { bev: .02, seg: 1 }), { m: lage(x, 7, 3.75), farbe: s < 0 ? 0xff5a4f : 0x1f9aa5, farbe2: 0xffd65c }); b.add(walze(.08, .08, 3.4, 5), { m: lage(x, 30, 0), farbe: g }); b.add(form([[0, 0], [2.6, .5], [0, 1.2]], .06, { bev: 0 }), { m: lage(x, 30.4, 0, 0, .3), farbe: 0xff5a4f }); }
  const bo = []; for (let i = 0; i <= 12; i++) { const t = i / 12 * Math.PI; bo.push([Math.cos(t) * 12.6, 9 + Math.sin(t) * 5.2]); } b.add(form([...bo, [-12.6, 17.5], [12.6, 17.5]], 3.2, { bev: .1, seg: 1 }), { farbe: st2, farbe2: st }); for (let i = 0; i < 9; i++) for (const z of [-1.4, 1.4]) b.add(klotz(1.5, 1.4, .5), { m: lage((i - 4) * 2.9, 18, z), farbe: st }); b.add(form(Array.from({ length: 10 }, (_, i) => { const w = i * Math.PI / 5, r = i % 2 ? .95 : 2; return [Math.sin(w) * r, Math.cos(w) * r]; }).reverse(), .3, { bev: .1, seg: 1 }), { m: lage(0, 16, 1.75), farbe: g, leucht: 1.4, glanz: 1 }); return b.geo();
}
/** schwebende Insel: Wiese oben, Fels nach unten spitz; hut = Farbe des Laubs, haus = kleines Häuschen darauf */
export function insel(v = 0, { gras = 0x8ac24f, laub = [0xffb648, 0xe06a34], haus = false, schnee = false } = {}) {
  const b = new Bau(), g = dreh([[0, -11 - v * 2], [1.6, -8.6], [3.4, -5.6], [5.4, -3], [7.2, -1.1], [7.8, -.1], [7.4, .55], [5, .95], [0, 1.2]], 18), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const w = Math.atan2(p.getX(i), p.getZ(i)), y = p.getY(i), k = 1 + (Math.sin(w * 3 + v * 2) * .13 + Math.sin(w * 5 + y * .8 + v) * .10) * (y < .8 ? 1 : .4); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * .86); p.setY(i, y + (y < -2 ? Math.sin(w * 4 + v) * .9 : 0)); } glaetten(g);
  b.add(g, { fn: (q, n) => (q.y > -.35 ? mix(gras, schnee ? 0xffffff : 0xd8e07a, Math.max(0, n.y - .5)) : mix(0x6a5a6c, 0xb99a8c, .5 + .5 * Math.sin(q.y * 1.6 + q.x * .4))) });
  const r = [[-3.6, -1.4, 1.1], [3.4, 1.8, .9], [1.0, -3, 1.25], [-1.4, 2.8, .8], [4.8, -1.2, .7]]; r.forEach(([x, z, s], i) => { if (haus && i === 1) return; b.add(walze(.16, .24, 1.6, 5, true), { m: lage(x, 1.6, z, 0, 0, 0, s), farbe: 0x6f4a35 }); if (schnee || i % 3 === 2) for (let e = 0; e < 3; e++) b.add(dreh([[1.4 - e * .36, 0], [.7 - e * .2, .9], [0, 2]], 7), { m: lage(x, 1.6 + e * 1.1 * s, z, 0, i, 0, s), farbe: schnee ? 0x3f7f86 : 0x1f6a4c, farbe2: schnee ? 0xffffff : 0x5aa864 }); else for (const [a, c, d, q] of [[0, 3.1, 0, 1.25], [.8, 2.6, .3, .85], [-.75, 2.7, -.2, .9]]) b.add(knubbel(q, 7, 5, .1, 1.7, x + a), { m: lage(x + a * s, .6 + c * s, z + d, 0, 0, 0, s), farbe: laub[1], farbe2: laub[0], wind: P => P.y * .006 }); });
  if (haus) { b.add(rundbox(2.6, 2, 2.4, .12), { m: lage(3, 2, 1.2, 0, -.4), farbe: 0xfffaf0 }); b.add(form([[-1.9, 0], [1.9, 0], [0, 1.9]], 3, { bev: .1, seg: 1 }), { m: lage(3, 2.9, 1.2, 0, -.4), farbe: 0xcf5a45, farbe2: 0xe88a68 }); b.add(klotz(.6, .7, .2), { m: lage(2.6, 2.2, 2.35, 0, -.4), farbe: FENSTER, leucht: 1 }); b.add(klotz(.6, 1.2, .2), { m: lage(3.6, 1.7, 1.95, 0, -.4), farbe: 0x7f4b33 }); }
  return b.geo();
}
export function zelt(f1 = 0xe0483f, f2 = 0xfff6e6) {
  const b = new Bau(), st = (p, n, l) => (Math.floor((Math.atan2(l.x, l.z) / Math.PI * .5 + .5) * 16 + .01) % 2 ? f1 : f2); b.add(walze(7, 7, 4.4, 32, true), { m: lage(0, 2.2, 0), fn: st, hart: true }); b.add(dreh([[7.6, 0], [4.6, 2.2], [1.8, 5], [.2, 7.6]], 32), { m: lage(0, 4.2, 0), fn: st, hart: true });
  for (let i = 0; i < 16; i++) { const w = i / 16 * 6.283; b.add(kugel(.32, 6, 5), { m: lage(Math.sin(w) * 7.5, 4.0, Math.cos(w) * 7.5), farbe: 0xffd65c, leucht: 1.8 }); } b.add(walze(.09, .09, 3.4, 5), { m: lage(0, 13, 0), farbe: 0xffd65c }); b.add(form([[0, 0], [2.8, .7], [0, 1.4]], .06, { bev: 0 }), { m: lage(0, 13.3, 0), farbe: 0xff5a4f }); b.add(form([[-1.6, 0], [1.6, 0], [0, 3.4]], .2, { bev: 0 }), { m: lage(0, .1, 7.0), farbe: 0xffc765, leucht: 1.5 }); return b.geo();
}
/** Felsenkranz um den Höhleneingang, Radius R, Mitte bei y = 0 */
export function hoehlentor(R = 16, { fels = [0x5c5468, 0xa89a98], f = [0x7fe6ff, 0xffb0f0] } = {}) {
  const b = new Bau(); for (let i = 0; i < 22; i++) { const w = i / 22 * 6.283, r = 3.6 + Math.sin(i * 2.7) * 1.1 + Math.sin(i * 1.3) * .6, d = R + 1.1 + Math.sin(i * 4.1) * .5; b.add(knubbel(r, 8, 6, .34, 1.3, i), { m: lage(Math.sin(w) * d, Math.cos(w) * d, Math.sin(i * 5.3) * 1.6, i, i * 2, 0), farbe: fels[0], farbe2: fels[1] }); }
  for (let i = 0; i < 12; i++) { const w = i / 12 * 6.283 + .2, h = 3 + (i * 7 % 5) * .7; b.add(dreh([[.5, 0], [.8, h * .3], [.65, h * .7], [0, h]], 6), { m: lage(Math.sin(w) * (R - .2), Math.cos(w) * (R - .2), 3.2, 1.05, 0, -w).multiply(lage(0, 0, 0, 0, i, .4)), farbe: f[i % 2], farbe2: 0xffffff, leucht: 1.5, glanz: 1 }); } return b.geo();
}
export function tropfstein() { const b = new Bau(); for (const [x, z, h, r] of [[0, 0, 5.4, .95], [1.3, .4, 3.2, .6], [-1.1, .7, 2.6, .55], [.3, -1.1, 2.0, .45]]) b.add(dreh([[r * 1.3, 0], [r * .8, h * .12], [r * .55, h * .45], [r * .3, h * .75], [0, h]], 8), { m: lage(x, -.3, z), farbe: 0xffffff, farbe2: 0xe9e4ff, glanz: .7 }); return b.geo(); }
export function leuchtpilz() { const b = new Bau(); for (const [x, z, h, r] of [[0, 0, 2.4, 1.2], [1.3, .5, 1.5, .8], [-1.0, .9, 1.1, .62]]) { b.add(schlauch([[x * .8, 0, z], [x, h * .6, z], [x, h, z]], [.22 * r + .06, .16 * r, .14 * r], { seg: 4, ring: 7 }), { farbe: 0xfff6e6, leucht: 1.15 }); b.add(kappe(r, 14, 6, 1.6), { m: lage(x, h - .1, z, 0, 0, 0, [1, .78, 1]), farbe: 0xffffff, leucht: 1.55 }); for (let i = 0; i < 5; i++) { const w = i * 1.26 + x, q = i ? .62 : 0; b.add(kugel(.14 * r, 6, 4), { m: lage(x + Math.sin(w) * r * q, h - .1 + r * .78 * Math.sqrt(1 - q * q), z + Math.cos(w) * r * q), farbe: 0xffffff, leucht: 1.95 }); } } return b.geo(); }
/** Drachenei im Nest; der Farbton kommt vom Drachenkind */
export function drachenei(f1, f2) { const b = new Bau(); b.add(dreh([[0, 0], [.7, .12], [1.12, .7], [1.16, 1.3], [.9, 2.1], [.45, 2.65], [0, 2.82]], 18), { fn: (p, n, l) => (Math.sin(l.x * 5 + 1) * Math.sin(l.y * 4.2) * Math.sin(l.z * 5 + 2) > .22 ? f2 : f1), hart: true, leucht: 1.12, glanz: 1 }); b.add(reif(1.25, .42, 7, 18), { m: lage(0, .2, 0, Math.PI / 2), farbe: 0x8d5a3a, farbe2: 0xd9a86a }); return b.geo(); }
/** kleine Gewitterwolke mit Schmollgesicht */
export function gewitter() {
  const b = new Bau(); for (const [x, y, z, r] of [[0, 0, 0, 2.1], [-2, -.3, .1, 1.5], [2.1, -.3, 0, 1.6], [.8, 1.1, -.1, 1.4], [-.9, 1.0, 0, 1.3]]) b.add(knubbel(r, 10, 7, .08, 1.5, x), { m: lage(x, y, z), farbe: 0x4c5080, farbe2: 0x8f96cc }); for (const s of [-1, 1]) { b.add(kugel(.26, 9, 7), { m: lage(s * .75, .2, 1.95, 0, 0, 0, [.8, 1.1, .5]), farbe: 0x1e1530 }); b.add(kugel(.08, 6, 4), { m: lage(s * .75 - .07, .32, 2.09), farbe: 0xffffff, leucht: 1.9 }); b.add(schlauch([[s * .42, .62, 2.02], [s * 1.08, .82, 1.9]], [.07, .07], { seg: 2, ring: 5 }), { farbe: 0x1e1530 }); }
  b.add(schlauch([[-.42, -.62, 2.0], [0, -.44, 2.1], [.42, -.62, 2.0]], [.06, .08, .06], { seg: 6, ring: 5 }), { farbe: 0x1e1530 }); for (const x of [-1.5, .2, 1.7]) b.add(form([[0, 0], [.55, 0], [.2, -.95], [.62, -.95], [-.35, -2.7], [-.05, -1.4], [-.45, -1.4]], .14, { bev: .04, seg: 1 }), { m: lage(x, -1.5, .5), farbe: 0xffe14d, leucht: 1.9 }); return b.geo();
}
/** Rollring: bunt gedrehter Ring mit Wirbelflügeln, lädt zum Mitdrehen ein */
export function rollring(R = 5) {
  const b = new Bau(), F = [0xff5a8a, 0x35c9d6, 0xfff6e6]; b.add(reif(R, .42, 8, 72), { fn: (p, n, l) => F[Math.floor((Math.atan2(l.y, l.x) / 6.2832 + .5) * 18 + .001) % 3], leucht: 1.5, glanz: 1, hart: true });
  for (let i = 0; i < 6; i++) { const M = lage(0, 0, 0, 0, 0, i / 6 * 6.2832); b.add(schlauch([[R - .2, 0, 0], [R - 1.3, .9, 0], [R - 1.9, 2.2, 0]], [[.05, .5], [.05, .34], [.02, .04]], { seg: 7, ring: 7, seite: [0, 0, 1] }), { m: M, farbe: F[i % 2], farbe2: 0xffffff, leucht: 1.6 }); } return b.geo();
}
/** Himmelswal: freundlich, mit Sternen auf dem Rücken; Kopf nach −z, Länge etwa 10 */
export function himmelswal() {
  const b = new Bau(), o = 0x4a63c8, o2 = 0x2f3f94, u = 0xe9efff; b.add(schlauch([[0, 0, -4.4], [0, .02, -3.2], [0, .1, -1.4], [0, .1, .6], [0, .2, 2.6], [0, .45, 4.2], [0, .6, 5.2]], [[.9, .7], [1.55, 1.25], [1.85, 1.6], [1.7, 1.5], [1.0, .95], [.42, .5], [.22, .26]], { seg: 34, ring: 22 }), { fn: (p, n) => { const k = MathUtils.smoothstep(-n.y, -.05, .3), r = .5 + .5 * Math.sin(p.x * 9); return k > .5 ? mix(u, 0xb8c6f2, p.z < 1.4 ? r * .7 : 0) : mix(o, o2, MathUtils.smoothstep(n.y, .3, 1)); }, hart: false });
  b.add(schlauch([[0, .55, 5.0], [1.1, .7, 5.5], [2.1, .95, 6.3]], [[.12, .36], [.12, .62], [.04, .1]], { seg: 9, ring: 9, seite: [0, 1, 0] }), { farbe: o, farbe2: o2, spiegel: true }); b.add(schlauch([[1.5, -.5, -1.8], [2.7, -.95, -1.0], [3.7, -1.1, .2]], [[.14, .5], [.13, .62], [.04, .12]], { seg: 9, ring: 9, seite: [0, 1, 0] }), { farbe: o, farbe2: o2, spiegel: true }); b.add(schlauch([[0, 1.55, .9], [0, 2.1, 1.5]], [[.1, .45], [.03, .1]], { seg: 5, ring: 8 }), { farbe: o2 });
  b.add(kugel(.24, 12, 9), { m: lage(1.62, .1, -2.95, 0, -.4, 0, [.6, 1, 1]), farbe: 0xffffff, spiegel: true }); b.add(kugel(.17, 10, 8), { m: lage(1.71, .1, -3.0, 0, -.4, 0, [.6, 1, 1]), farbe: 0x1e1530, glanz: 1, spiegel: true }); b.add(kugel(.055, 6, 5), { m: lage(1.83, .18, -3.07), farbe: 0xffffff, leucht: 1.9, spiegel: true }); b.add(kugel(.26, 9, 7), { m: lage(1.62, -.28, -2.75, 0, -.3, 0, [.3, .7, 1]), farbe: 0xff9fc0, spiegel: true });
  b.add(schlauch([[1.66, -.36, -2.5], [1.6, -.52, -3.2], [1.1, -.45, -4.3], [0, -.4, -5.08]], [.03, .035, .035, .035], { seg: 14, ring: 5 }), { farbe: 0x26306e, spiegel: true }); for (let i = 0; i < 16; i++) { const z = -3.4 + i * .42, x = Math.sin(i * 2.4) * .95, y = Math.sqrt(Math.max(.05, 1 - (x / 1.8) ** 2)) * (1.36 - Math.max(0, z) * .18) + .1; b.add(kugel(.05 + (i % 3) * .03, 6, 4), { m: lage(x, y, z), farbe: 0xfff2b0, leucht: 1.95 }); } return b.geo();
}
export function himmelslaterne() { const b = new Bau(); b.add(dreh([[.75, -1.1], [1.0, -.4], [1.05, .5], [.8, 1.15], [.3, 1.35], [0, 1.38]], 10), { fn: (p, n, l) => mix(0xffc24d, 0xff7a3c, MathUtils.smoothstep(l.y, -.9, 1.2)), leucht: 1.75 }); return b.geo(); }
export { scheibe };
