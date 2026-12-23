// Winterliche Modelle für den Rodelspaß: Schlitten, Laternen, Lichterketten, Eisbögen, Schneemänner, Rehe, Schanzen, Christbaum.
import { MathUtils, BufferGeometry, BufferAttribute } from 'three';
import { Bau, lage, kugel, kappe, knubbel, rundbox, klotz, dreh, walze, reif, form, schlauch, glaetten, mix } from './_modell3d.js';

const SCHNEE = 0xf1f6ff, SCHNEE2 = 0xc9dcfa, HOLZ = 0xb9793f, HOLZ2 = 0xe2ad6c;
/** Holzschlitten mit geschwungenen Kufen, rotem Polster und Laterne am Bug; fährt nach -z */
export function schlitten() {
  const b = new Bau();
  b.add(schlauch([[.52, .08, 1.15], [.52, .055, .2], [.52, .06, -.85], [.52, .2, -1.3], [.5, .52, -1.55], [.47, .8, -1.45]], [.06, .06, .06, .06, .055, .05], { seg: 26, ring: 8 }), { farbe: 0x8d5530, farbe2: HOLZ2, spiegel: true });
  b.add(schlauch([[.52, .01, 1.15], [.52, -.01, .2], [.52, .0, -.85], [.52, .13, -1.33], [.5, .45, -1.62]], [.028, .028, .028, .028, .02], { seg: 20, ring: 5 }), { farbe: 0xc7d3e6, glanz: 1, spiegel: true });
  for (const z of [-.75, .1, .95]) { b.add(walze(.045, .055, .4, 7), { m: lage(.5, .25, z, 0, 0, .08), farbe: HOLZ, spiegel: true }); b.add(rundbox(1.12, .09, .11, .03), { m: lage(0, .44, z), farbe: HOLZ }); }
  for (let i = 0; i < 5; i++) b.add(rundbox(.17, .07, 2.2, .03), { m: lage((i - 2) * .215, .52, .08), farbe: mix(HOLZ, HOLZ2, .35 + (i % 2) * .4), farbe2: HOLZ2 });
  b.add(knubbel(.5, 14, 9, .02), { m: lage(0, .6, .3, 0, 0, 0, [1.0, .24, 1.35]), farbe: 0xd8413c, farbe2: 0xff7a5c }); for (const [x, z] of [[.0, .1], [.0, .55], [.26, .3], [-.26, .3]]) b.add(kugel(.045, 6, 5), { m: lage(x, .72, z), farbe: 0xffd65c });
  b.add(walze(.04, .04, 1.05, 7), { m: lage(0, .8, -1.45, 0, 0, Math.PI / 2), farbe: HOLZ2 }); b.add(reif(.09, .02, 5, 10), { m: lage(0, .72, -1.5), farbe: 0xffd65c }); b.add(kugel(.13, 10, 8), { m: lage(0, .56, -1.52), farbe: 0xffc748, leucht: 1.95 }); b.add(walze(.03, .1, .08, 8), { m: lage(0, .69, -1.52), farbe: 0x7b4630 });
  b.add(kugel(.085, 8, 6), { m: lage(.42, .72, -1.47), farbe: 0xffd65c, glanz: 1, spiegel: true }); return b.geo();
}
/** Wegweiserlaterne mit Schneehaube */
export function laterne() {
  const b = new Bau(); b.add(walze(.09, .13, 2.9, 6, true), { m: lage(0, 1.35, 0), farbe: 0x6b4432, farbe2: 0x9b6a45 }); b.add(schlauch([[0, 2.65, 0], [.32, 3.0, 0], [.68, 2.98, 0]], [.055, .05, .04], { seg: 5, ring: 5 }), { farbe: 0x7b4f38 });
  b.add(walze(.27, .2, .5, 6), { m: lage(.68, 2.55, 0), farbe: 0xffb23e, farbe2: 0xffe08a, leucht: 1.95 }); b.add(walze(.05, .37, .22, 6), { m: lage(.68, 2.9, 0), farbe: 0x4a3340 }); b.add(kappe(.36, 8, 4, 1.4), { m: lage(.68, 2.88, 0, 0, 0, 0, [1, .55, 1]), farbe: SCHNEE }); b.add(walze(.22, .24, .07, 6), { m: lage(.68, 2.28, 0), farbe: 0x4a3340 });
  b.add(kappe(.2, 7, 4, 1.5), { m: lage(0, 2.76, 0, 0, 0, 0, [1, .8, 1]), farbe: SCHNEE }); b.add(knubbel(.5, 8, 5, .1), { m: lage(0, .02, 0, 0, 0, 0, [1.2, .5, 1.2]), farbe: SCHNEE2, farbe2: SCHNEE }); return b.geo();
}
/** Lichterkette quer über die Bahn, zwischen zwei Masten */
export function lichterkette(weite = 20, h = 7) {
  const b = new Bau(), w = weite / 2, f = [0xffcf5a, 0xff6b5a, 0x7fe0a0, 0x7cc8ff, 0xffa24a, 0xff9fd0]; for (const s of [-1, 1]) { b.add(walze(.12, .17, h + .6, 6), { m: lage(s * w, h / 2, 0), farbe: 0x6b4432, farbe2: 0xa06b43 }); b.add(kugel(.24, 8, 6), { m: lage(s * w, h + .35, 0), farbe: 0xffd65c, leucht: 1.7 }); }
  const y = t => h - 1.75 * (1 - (2 * t - 1) ** 2) - Math.abs(Math.sin(t * Math.PI * 3)) * .0; const p = []; for (let i = 0; i <= 10; i++) p.push([(i / 10 * 2 - 1) * w, y(i / 10), 0]); b.add(schlauch(p, [.028, .028], { seg: 18, ring: 3, seite: [0, 0, 1], rund: false }), { farbe: 0x2c3a5c });
  for (let i = 1; i < 16; i++) { const t = i / 16; b.add(kugel(.2, 6, 5), { m: lage((t * 2 - 1) * w, y(t) - .22, 0, 0, 0, 0, [.85, 1.2, .85]), farbe: f[i % 6], leucht: 1.95 }); }
  return { geo: b.geo(), licht: [2, 5, 8, 11, 14].map(i => { const t = i / 16; return [(t * 2 - 1) * w, y(t) - .22, f[i % 6]]; }) };
}
/** Bogen aus Eiskristallen; Farbe kommt je Bogen dazu */
export function eisbogen(R = 9.2) {
  const b = new Bau(); const n = 15; let z = 7; const r = () => (z = (z * 16807) % 2147483647) / 2147483647;
  b.add(reif(R, .42, 6, 22, Math.PI), { m: lage(0, -.6, 0), farbe: 0x8fd4f7, farbe2: 0xe9fbff, leucht: 1.3, glanz: 1 });
  for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) { const w = (i + .5 * k + .25) / n * Math.PI, l = 1.3 + r() * 1.9, d = .26 + r() * .3, innen = k === 1; const q = lage(Math.cos(w) * R, Math.sin(w) * R - .6, (r() - .5) * 2.2, (r() - .5) * .6, 0, w - Math.PI / 2 + (r() - .5) * .5 + (innen ? Math.PI : 0)); b.add(dreh([[d * .8, 0], [d, l * .55], [0, l]], 5), { m: q, farbe: 0x86c9f5, farbe2: 0xffffff, leucht: innen ? 1.42 : 1.28, glanz: 1 }); }
  return b.geo();
}
export function schneemann() {
  const b = new Bau(); for (const [y, r] of [[.72, .82], [1.85, .6], [2.72, .44]]) b.add(knubbel(r, 12, 9, .02), { m: lage(0, y, 0, 0, 0, 0, [1, .95, 1]), farbe: SCHNEE2, farbe2: 0xffffff }); b.add(schlauch([[0, 2.72, .4], [0, 2.7, .7], [.03, 2.67, 1.0]], [.085, .055, .012], { seg: 5, ring: 6 }), { farbe: 0xff8a2e });
  for (const s of [-1, 1]) { b.add(kugel(.065, 7, 5), { m: lage(s * .16, 2.86, .38), farbe: 0x241a33, glanz: 1 }); b.add(schlauch([[s * .5, 1.95, .1], [s * 1.0, 2.2, .1], [s * 1.3, 2.62, .15]], [.05, .04, .025], { seg: 5, ring: 5 }), { farbe: 0x6b4432 }); b.add(schlauch([[s * 1.12, 2.35, .12], [s * 1.38, 2.38, .16]], [.03, .02], { seg: 2, ring: 4 }), { farbe: 0x6b4432 }); }
  for (let i = -2; i < 3; i++) b.add(kugel(.035, 5, 4), { m: lage(i * .075, 2.55 + i * i * .018, .41 - i * i * .008), farbe: 0x241a33 }); for (const y of [1.65, 1.9, 2.1]) b.add(kugel(.06, 6, 5), { m: lage(0, y, .59 - Math.abs(y - 1.85) * .15), farbe: 0x2f2745 });
  b.add(reif(.4, .12, 7, 16), { m: lage(0, 2.33, 0, Math.PI / 2), farbe: 0xff5a4f }); b.add(schlauch([[.2, 2.3, .35], [.3, 1.95, .55], [.32, 1.6, .6]], [[.13, .05], [.14, .05], [.15, .05]], { seg: 5, ring: 6 }), { farbe: 0xff5a4f, farbe2: 0xff8a76 }); b.add(walze(.5, .5, .07, 14), { m: lage(0, 3.05, -.02, -.1), farbe: 0x3a2f55 }); b.add(walze(.32, .34, .5, 14), { m: lage(0, 3.3, -.04, -.1), farbe: 0x3a2f55, farbe2: 0x51437a }); b.add(walze(.35, .355, .13, 14), { m: lage(0, 3.14, -.03, -.1), farbe: 0xffc233 }); b.add(kappe(.33, 9, 4, 1.5), { m: lage(0, 3.52, -.06, -.1, 0, 0, [1, .4, 1]), farbe: 0xffffff }); return b.geo();
}
/** Reh oder Hirsch, schaut nach -z */
export function reh({ hirsch = false } = {}) {
  const b = new Bau(), f = hirsch ? 0x9a6238 : 0xb9763f, h = 0xfff0d8; b.add(kugel(1, 11, 8), { m: lage(0, 1.55, .1, 0, 0, 0, [.42, .46, .86]), fn: (p, n) => mix(f, h, MathUtils.smoothstep(-n.y, .35, .8)) }); b.add(schlauch([[0, 1.7, -.55], [0, 2.15, -.9], [0, 2.6, -1.02]], [.27, .19, .16], { seg: 5, ring: 8 }), { fn: (p, n) => mix(f, h, MathUtils.smoothstep(-n.z, .4, .85)) });
  b.add(kugel(.24, 9, 7), { m: lage(0, 2.72, -1.1, 0, 0, 0, [.9, .95, 1.1]), farbe: f }); b.add(schlauch([[0, 2.68, -1.2], [0, 2.6, -1.55]], [.16, .09], { seg: 2, ring: 7 }), { farbe: f, farbe2: h }); b.add(kugel(.06, 6, 5), { m: lage(0, 2.63, -1.63), farbe: 0x2f2745 }); b.add(kugel(.05, 6, 5), { m: lage(.18, 2.79, -1.24), farbe: 0x241a33, glanz: 1, spiegel: true });
  b.add(kugel(.17, 7, 5), { m: lage(.3, 2.92, -1.0, 0, 0, -.55, [1.25, .55, .5]), farbe: mix(f, h, .35), spiegel: true }); for (const [x, z] of [[.2, -.42], [-.2, -.42], [.2, .68], [-.2, .68]]) b.add(schlauch([[x, 1.5, z], [x * 1.05, .8, z + .05], [x, .06, z - .02]], [.13, .065, .06], { seg: 3, ring: 5, rund: false }), { farbe: 0x5b3a28, farbe2: f }); b.add(kugel(.13, 6, 5), { m: lage(0, 1.75, .95), farbe: 0xffffff });
  if (hirsch) { b.add(schlauch([[.1, 2.92, -1.0], [.32, 3.3, -.88], [.3, 3.75, -1.02]], [.04, .035, .012], { seg: 5, ring: 4 }), { farbe: 0xf0d9b0, spiegel: true }); b.add(schlauch([[.3, 3.25, -.9], [.52, 3.45, -1.05]], [.028, .01], { seg: 2, ring: 4 }), { farbe: 0xf0d9b0, spiegel: true }); b.add(schlauch([[.33, 3.5, -.94], [.55, 3.78, -.9]], [.025, .01], { seg: 2, ring: 4 }), { farbe: 0xf0d9b0, spiegel: true }); }
  else for (const [y, z] of [[1.8, .0], [1.72, .35], [1.65, -.2], [1.85, .55], [1.6, .15]]) b.add(kugel(.055, 5, 4), { m: lage(.37 - (y - 1.55) * .35, y, z), farbe: h, spiegel: true }); return b.geo();
}
/** Schneeschanze: 7 lang, steigt nach -z an */
export function schanze(w = 4.6, l = 7, h = 1.7) {
  const b = new Bau(), n = 12, m = 8, g = new BufferGeometry(); const p = [], ix = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) { const t = j / n, u = i / m * 2 - 1, k = Math.abs(u) ** 6; p.push(u * w / 2 * (1 + k * .06), h * t * t * (1.25 - .25 * t) * (1 - k * .25) - k * .1 + .03, (0.5 - t) * l); if (i && j) { const d = j * (m + 1) + i, c = d - m - 1; ix.push(c - 1, c, d - 1, c, d, d - 1); } }
  g.setIndex(ix); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); glaetten(g); b.add(g, { fn: (q, nn, L) => { const t = .5 - L.z / l; return Math.abs(L.x) > w * .40 ? 0x52b7f2 : (Math.floor(t * 6) % 2 ? 0xffb347 : 0xfff6e6); }, hart: true, leucht: 0 });
  b.add(form([[-w / 2, -.1], [w / 2, -.1], [w / 2, h * .85], [0, h * 1.0], [-w / 2, h * .85]], .1, { bev: .04, seg: 1 }), { m: lage(0, 0, -l / 2), farbe: 0x7fb6ea, farbe2: 0xdcedff }); for (const s of [-1, 1]) { b.add(walze(.05, .06, 1.7, 5), { m: lage(s * w / 2, h + .5, -l / 2), farbe: 0xfff6e6 }); b.add(form([[0, 0], [.85, .28], [0, .56]], .05, { bev: 0 }), { m: lage(s * w / 2, h + .75, -l / 2, 0, s < 0 ? Math.PI : 0), farbe: 0xff5a4f, leucht: 1.4 }); } return b.geo();
}
export function pfeilfeld() { const b = new Bau(); for (let i = 0; i < 3; i++) b.add(form([[-1.5, 0], [0, 1.1], [1.5, 0], [1.5, .65], [0, 1.75], [-1.5, .65]], .06, { bev: .05, seg: 1 }), { m: lage(0, .1, 1.6 - i * 1.7, -Math.PI / 2), farbe: [0xffc233, 0xff9a3c, 0xff6b4a][i], leucht: 1.75 }); return b.geo(); }
export function schneehaufen() { const b = new Bau(); for (const [x, z, r] of [[0, 0, 1], [.9, .2, .65], [-.85, .1, .7]]) b.add(knubbel(r, 10, 6, .12), { m: lage(x, r * .2, z, 0, 0, 0, [1, .8, 1]), farbe: SCHNEE2, farbe2: 0xffffff }); b.add(schlauch([[.2, .6, 0], [.35, 1.35, .1], [.15, 1.75, .0]], [.05, .04, .02], { seg: 4, ring: 5 }), { farbe: 0x7b4f38 }); return b.geo(); }
/** großer Christbaum fürs Ziel */
export function christbaum() {
  const b = new Bau(), n = 7, f = [0xff5a4f, 0xffd23d, 0x7cc8ff, 0xff9fd0, 0x8ff0b0]; b.add(walze(.55, .75, 2.4, 9), { m: lage(0, 1, 0), farbe: 0x6b4432 });
  for (let i = 0; i < n; i++) { const t = i / n, r = 5.4 * (1 - t * .86), y = 1.9 + i * 2.05, h = 3.7 - i * .2, g = dreh([[r * .4, .5], [r, 0], [r * .62, h * .36], [r * .25, h * .75], [0, h]], 16), q = g.attributes.position; for (let k = 0; k < q.count; k++) { const w = Math.atan2(q.getX(k), q.getZ(k)), R = Math.hypot(q.getX(k), q.getZ(k)); if (R > r * .5) { const z = 1 + .07 * Math.cos(w * 8); q.setX(k, q.getX(k) * z); q.setZ(k, q.getZ(k) * z); } } glaetten(g);
    b.add(g, { m: lage(0, y, 0, 0, i), fn: (P, N, L) => mix(mix(0x0f6a42, 0x45b070, L.y / h * .7 + (N.y > .2 ? .2 : 0)), SCHNEE, N.y > .3 && L.y > h * .1 ? .2 : 0) }); const m = Math.max(4, Math.round(r * 3.2)); for (let k = 0; k < m; k++) { const w = k / m * 6.283 + i * .5; b.add(kugel(.27, 7, 5), { m: lage(Math.sin(w) * r * 1.0, y + .02 - (k % 2) * .06, Math.cos(w) * r * 1.0), farbe: f[(k + i) % 5], leucht: 1.95 }); } }
  const s = []; for (let i = 0; i < 10; i++) { const w = i * Math.PI / 5, r = i % 2 ? .75 : 1.65; s.push([Math.sin(w) * r, Math.cos(w) * r]); } b.add(form(s.reverse(), .3, { bev: .18 }), { m: lage(0, 17.6, 0), farbe: 0xffd23d, farbe2: 0xfff2b0, leucht: 1.9 }); return b.geo();
}
/** Marktbude mit gestreiftem Dach */
export function bude(f1 = 0xe0483f) {
  const b = new Bau(); b.add(rundbox(4.2, 1.2, 2.6, .08), { m: lage(0, .6, 0), farbe: 0x8d5a3a, farbe2: 0xb67a4c }); b.add(klotz(4.5, .14, 3), { m: lage(0, 1.25, 0), farbe: 0xe2ad6c }); b.add(klotz(4.0, 1.7, .1), { m: lage(0, 2.1, -1.2), farbe: 0xffcf7a, leucht: 1.5 }); for (const [x, z] of [[-2, 1.2], [2, 1.2], [-2, -1.2], [2, -1.2]]) b.add(walze(.09, .09, 3, 6), { m: lage(x, 1.6, z), farbe: 0x7b4f38 });
  b.add(form([[-2.6, 0], [0, 1.4], [2.6, 0], [2.6, .22], [0, 1.65], [-2.6, .22]], 3.4, { bev: .05, seg: 1 }), { m: lage(0, 3, 0), fn: p => (Math.floor((p.z + 10) * 1.6) % 2 ? f1 : 0xfff6e6), hart: true }); b.add(form([[-2.65, .24], [0, 1.67], [2.65, .24], [2.65, .42], [0, 1.98], [-2.65, .42]], 3.5, { bev: .1, seg: 1 }), { m: lage(0, 3.02, 0), farbe: SCHNEE }); for (let i = 0; i < 6; i++) b.add(kugel(.13, 6, 5), { m: lage(i * .8 - 2, 2.92, 1.72), farbe: i % 2 ? 0xffd23d : 0xff6b5a, leucht: 1.95 });
  for (let i = 0; i < 5; i++) b.add(kugel(.2, 7, 5), { m: lage(i * .7 - 1.4, 1.45, .7), farbe: [0xc2356e, 0xffc233, 0xff5a4f, 0x8fdcc7, 0xffb27a][i] }); return b.geo();
}
export function zieltor(w = 19) {
  const b = new Bau(); for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) b.add(walze(.44, .46, .94, 10, true), { m: lage(s * w / 2, .3 + i * .93, 0), farbe: i % 2 ? 0xff5a4f : 0xfff6e6 }); b.add(kugel(.72, 12, 9), { m: lage(s * w / 2, 8.6, 0), farbe: 0xffd23d, leucht: 1.7 }); } for (let i = 0; i < 17; i++) { const t = i / 16 * 2 - 1; b.add(kugel(.2, 6, 5), { m: lage(t * w / 2, 8.55 + (1 - t * t) * .9, .2), farbe: i % 2 ? 0xffd23d : 0xff6b5a, leucht: 1.95 }); } return b.geo();
}

/* ---------- Gletscher, Winterfest und Bahnteile ---------- */
const zz = n => { let z = n; return () => (z = (z * 16807) % 2147483647) / 2147483647; };
/** Eistürme: kantige Blöcke, wie sie am Gletscherbruch stehen */
export function eisturm(seed = 11) {
  const b = new Bau(), r = zz(seed), n = 6; for (let i = 0; i < n; i++) { const w = i / n * 6.283, a = i ? 1.7 + r() * 1.6 : 0, h = (i ? 2.6 : 6.4) + r() * 3.6, d = (i ? .8 : 1.5) + r() * .8; b.add(dreh([[d, 0], [d * .98, h * .55], [d * .72, h * .9], [d * .3, h], [0, h * .96]], 5), { m: lage(Math.sin(w) * a, -.4, Math.cos(w) * a, (r() - .5) * .35, r() * 6, (r() - .5) * .35), fn: (p, nn) => mix(0x4aa3dc, 0xf2fbff, nn.y > .45 ? 1 : .15 + p.y * .07), hart: true, glanz: .8 }); }
  b.add(knubbel(2.7, 11, 6, .1), { m: lage(0, -.3, 0, 0, 0, 0, [1.2, .35, 1.2]), farbe: SCHNEE2, farbe2: SCHNEE }); return b.geo();
}
/** leuchtende Kristallgruppe */
export function leuchtkristall(seed = 5, { l1 = 1.35, l2 = 1.6 } = {}) { const b = new Bau(), r = zz(seed); for (let i = 0; i < 7; i++) { const w = i * .9, a = i ? .5 + r() * .5 : 0, h = (i ? 1.0 : 2.6) + r() * 1.1, d = .2 + r() * .22; b.add(dreh([[d * .7, 0], [d, h * .3], [d * .9, h * .72], [0, h]], 6), { m: lage(Math.sin(w) * a, -.1, Math.cos(w) * a, Math.cos(w) * a * .5, 0, -Math.sin(w) * a * .5), farbe: 0x9adcf5, farbe2: 0xffffff, leucht: i % 2 ? l1 : l2, glanz: 1 }); } return b.geo(); }
export function schneekugel() { const b = new Bau(); b.add(knubbel(1, 18, 13, .05, 3), { fn: p => mix(SCHNEE2, 0xffffff, .5 + .5 * Math.sin(p.x * 9 + Math.sin(p.y * 4) * 1.2)) }); b.add(schlauch([[.55, .7, .2], [.75, 1.0, .3], [.6, 1.25, .4]], [.05, .035, .015], { seg: 3, ring: 5 }), { farbe: 0x7b4f38 }); b.add(kugel(.09, 6, 5), { m: lage(-.7, .55, .5), farbe: 0x2f8a4d }); return b.geo(); }
/** Tor aus zwei Zuckerstangen mit Lichterbogen */
export function lichtertor(w = 2.3) {
  const b = new Bau(); for (const s of [-1, 1]) { const g = walze(.17, .19, 3.2, 10, false); b.add(g, { m: lage(s * w, 1.5, 0), fn: p => (Math.floor(p.y * 2.6 + Math.atan2(p.z, p.x - s * w) * .5 + 20) % 2 ? 0xff5a4f : 0xfff6e6), hart: true }); b.add(kugel(.4, 10, 8), { m: lage(s * w, 3.3, 0), farbe: 0xffe08a, leucht: 1.95 }); }
  for (let i = 1; i < 10; i++) { const t = i / 10 * Math.PI; b.add(kugel(.17, 6, 5), { m: lage(Math.cos(t) * w, 3.3 + Math.sin(t) * 1.1, 0), farbe: [0xffcf5a, 0xff6b5a, 0x7cc8ff][i % 3], leucht: 1.95 }); } return b.geo();
}
export function geschenk() { const b = new Bau(); b.add(rundbox(1.3, 1.1, 1.3, .14), { m: lage(0, .55, 0), farbe: 0xe0483f, farbe2: 0xff7a5c }); for (const r of [0, Math.PI / 2]) b.add(rundbox(.24, 1.14, 1.35, .06), { m: lage(0, .55, 0, 0, r), farbe: 0xffd23d, leucht: 1.3 }); for (const s of [-1, 1]) b.add(kugel(.26, 9, 7), { m: lage(s * .24, 1.25, 0, 0, 0, s * .6, [1.2, .7, .5]), farbe: 0xffd23d, leucht: 1.3 }); return b.geo(); }
/** Wegweiser: Holzpfahl mit leuchtendem Pfeil (zeigt nach +x) */
export function wegweiser() { const b = new Bau(); b.add(walze(.12, .15, 3.4, 7), { m: lage(0, 1.6, 0), farbe: 0x6b4432, farbe2: 0x9b6a45 }); b.add(form([[-1.5, -.5], [.6, -.5], [.6, -1.05], [1.9, 0], [.6, 1.05], [.6, .5], [-1.5, .5]], .16, { bev: .07, seg: 1 }), { m: lage(.1, 3.0, .12), farbe: 0x2fa8ff, farbe2: 0x9be8ff, leucht: 1.75 }); b.add(kappe(.34, 8, 4, 1.4), { m: lage(0, 4.0, .1, 0, 0, 0, [2.6, .6, 1]), farbe: SCHNEE }); return b.geo(); }
/** Gletscherspalte quer zur Bahn, mit Schneebrücke bei x = 0 (die Spalte selbst reicht weit nach beiden Seiten) */
export function spalte(breit = 26, bruecke = 1.9) {
  const b = new Bau(), r = zz(77), n = 30, p = [], ix = [], f = []; for (let i = 0; i <= n; i++) { const x = (i / n - .5) * breit, a = 1.5 + Math.sin(i * 1.7) * .32 + r() * .4; for (const [z, y, h] of [[-a, .26, .55], [-a * .6, .26, .12], [0, .26, 0], [a * .6, .26, .12], [a, .26, .55]]) { p.push(x, y, z); f.push(h); } if (i) for (let k = 0; k < 4; k++) { const c = i * 5 + k, d = c - 5; ix.push(d, d + 1, c, c, d + 1, c + 1); } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex(ix); g.computeVertexNormals(); b.add(g, { fn: (q, nn, L) => mix(0x021238, 0x2f8fd6, Math.min(1, Math.abs(L.z) / 1.8) ** 2.4), leucht: 1.6 });
  for (let i = 0; i < 26; i++) { const x = (i / 25 - .5) * breit; for (const s of [-1, 1]) if (Math.abs(x) > bruecke + .3) b.add(knubbel(.42 + r() * .22, 7, 5, .15, 2, i), { m: lage(x, .2, s * (1.75 + r() * .3), 0, 0, 0, [1.25, .55, .8]), farbe: 0xa9d4f5, farbe2: 0xffffff }); }
  b.add(rundbox(bruecke * 2, .42, 5.6, .2), { m: lage(0, .16, 0), farbe: 0xcfe4fb, farbe2: 0xffffff }); for (const s of [-1, 1]) for (const z of [-2.3, 2.3]) { b.add(walze(.07, .08, 1.7, 6), { m: lage(s * (bruecke + .1), .8, z), farbe: 0xff5a4f }); b.add(kugel(.24, 9, 7), { m: lage(s * (bruecke + .1), 1.75, z), farbe: 0xffd23d, leucht: 1.95 }); } return b.geo();
}
/** Landefeld: leuchtende Ringe flach auf dem Schnee */
export function landefeld() { const b = new Bau(); for (const [r, d, f] of [[1.9, .13, 0xff8a3c], [1.25, .12, 0xffd23d], [.6, .12, 0xffffff]]) b.add(reif(r, d, 5, 28), { m: lage(0, .1, 0, Math.PI / 2, 0, 0, [1, 1, .5]), farbe: f, leucht: 1.9 }); return b.geo(); }
export const zuckerstange = () => { const b = new Bau(); const g = schlauch([[0, 0, 0], [0, 2.2, 0], [0, 4.2, 0], [.35, 5.0, 0], [1.1, 5.15, 0], [1.55, 4.5, 0]], [.27, .27, .27, .27, .27, .25], { seg: 34, ring: 9 }); b.add(g, { fn: (p, n, l) => (Math.floor(l.y * 1.5 + l.x * 1.2 + 20) % 2 ? 0xff5a4f : 0xfff6e6), hart: true, glanz: .7 }); b.add(knubbel(.8, 9, 5, .1), { m: lage(0, 0, 0, 0, 0, 0, [1.2, .5, 1.2]), farbe: SCHNEE2, farbe2: SCHNEE }); return b.geo(); };
/** Riesenrad in drei Teilen: Gestell, drehendes Rad, Gondel */
export const RAD_R = 12;
export function riesenrad() {
  const g = new Bau(), r = new Bau(), k = new Bau(), R = RAD_R; for (const z of [-1.5, 1.5]) for (const s of [-1, 1]) g.add(schlauch([[s * 6.5, 0, z * 1.5], [0, R + 2.6, z]], [.32, .24], { seg: 2, ring: 7 }), { farbe: 0xe0483f, farbe2: 0xff9a7a }); g.add(walze(.6, .6, 4, 12), { m: lage(0, R + 2.6, 0, Math.PI / 2), farbe: 0xffd23d, leucht: 1.4 }); g.add(knubbel(4, 12, 5, .08), { m: lage(0, 0, 0, 0, 0, 0, [2.2, .2, 1]), farbe: SCHNEE2, farbe2: SCHNEE });
  for (const z of [-1.1, 1.1]) { r.add(reif(R, .16, 6, 48), { m: lage(0, 0, z), farbe: 0x7cc8ff, leucht: 1.35 }); r.add(reif(R * .62, .1, 5, 36), { m: lage(0, 0, z), farbe: 0xff9fd0, leucht: 1.35 }); for (let i = 0; i < 12; i++) r.add(walze(.07, .07, R, 5), { m: lage(0, 0, z, 0, 0, i / 12 * 6.283).multiply(lage(0, R / 2, 0)), farbe: 0xfff6e6, leucht: 1.1 }); }
  for (let i = 0; i < 48; i++) { const w = i / 48 * 6.283; r.add(kugel(.24, 6, 5), { m: lage(Math.sin(w) * R, Math.cos(w) * R, 1.25), farbe: [0xffd23d, 0xff6b5a, 0x7dffb0, 0x7cc8ff][i % 4], leucht: 1.95 }); }
  k.add(dreh([[.5, -1.9], [1.15, -1.6], [1.25, -.9], [1.1, -.9], [1.0, -1.5]], 12), { farbe: 0xffffff }); k.add(dreh([[1.35, -.1], [.8, .35], [0, .6]], 12), { farbe: 0xffffff, farbe2: 0xfff6e6 }); for (const s of [-1, 1]) k.add(walze(.05, .05, 1.1, 5), { m: lage(s * .95, -.5, 0), farbe: 0xffd23d }); k.add(kugel(.3, 8, 6), { m: lage(0, -.55, 0), farbe: 0xffe9a8, leucht: 1.95 }); return { gestell: g.geo(), rad: r.geo(), gondel: k.geo() };
}
export function iglu() { const b = new Bau(); b.add(kappe(2.6, 18, 8, 1.57), { fn: p => mix(0xb9d8f5, 0xffffff, (Math.floor(p.y * 2.2) + Math.floor(Math.atan2(p.x, p.z) * 3 + (Math.floor(p.y * 2.2) % 2) * .5)) % 2 ? 1 : .55), hart: true }); b.add(reif(1.1, .38, 7, 14, Math.PI), { m: lage(0, 0, 2.55), farbe: 0xe3f1ff }); b.add(kappe(1.0, 12, 5, 1.57), { m: lage(0, 0, 2.5, 0, 0, 0, [1, 1, .3]), farbe: 0xffb45a, leucht: 1.8 }); return b.geo(); }
