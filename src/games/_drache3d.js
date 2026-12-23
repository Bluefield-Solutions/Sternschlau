// Der freundliche Drache: ein durchgehend geformter Körper, biegsame Flügel (Shader), beweglicher Kopf mit großen Augen, Sattel.
import { Group, Mesh, BufferGeometry, BufferAttribute, MathUtils } from 'three';
import { Bau, lage, kugel, kappe, knubbel, schlauch, walze, reif, form, glaetten, mix } from './_modell3d.js';
import { malMaterial } from './_maler3d.js';

export const DRACHENFARBEN = {
  koralle: { haupt: 0xff6a52, ruecken: 0xe0405f, bauch: 0xfff0cf, haut: 0xffc05c, haut2: 0xff8a62, horn: 0xffd873, tuch: 0x1f9aa5, tuch2: 0xffd65c, iris: 0x1f8f7a },
  mint: { haupt: 0x57cfb4, ruecken: 0x2c9fa6, bauch: 0xfdf6d8, haut: 0xffe08a, haut2: 0xa9efc9, horn: 0xffb27a, tuch: 0xc2356e, tuch2: 0xffd65c, iris: 0x8a4fc7 },
  himmel: { haupt: 0x6aaef5, ruecken: 0x4a6fd6, bauch: 0xf2f6ff, haut: 0xffd0e6, haut2: 0xa8d4ff, horn: 0xffe08a, tuch: 0xff5a4f, tuch2: 0xffd65c, iris: 0x2f6f9f },
  rosa: { haupt: 0xff9cc2, ruecken: 0xe0609c, bauch: 0xfff2e0, haut: 0xffe08a, haut2: 0xffc2dc, horn: 0xffd873, tuch: 0x1f9aa5, tuch2: 0xffd65c, iris: 0x7a4fc7 },
  sonne: { haupt: 0xffc23e, ruecken: 0xf08a34, bauch: 0xfff6dc, haut: 0xff9a70, haut2: 0xffe08a, horn: 0xff8a5c, tuch: 0x3f6fd0, tuch2: 0xffffff, iris: 0x2f8f5a },
};
/** Die Drachenkinder: Name und Farben */
export const KINDER = [['Minzi', 'mint'], ['Wölkchen', 'himmel'], ['Rosi', 'rosa'], ['Sonni', 'sonne']];
const PFAD = [[0, 1.36, -2.02], [0, 1.08, -1.72], [0, .5, -1.18], [0, .12, -.45], [0, 0, .4], [0, .02, 1.15], [0, .1, 1.95], [0, .22, 2.8], [0, .36, 3.65], [0, .46, 4.45]];
const RAD = [.36, .4, .52, .82, .9, .74, .46, .28, .16, .07];

function haut(le, te, spann, seg = 26, tief = 7) {
  const p = [], ix = [], uv = []; for (let i = 0; i <= seg; i++) { const r = i / seg * spann, a = le(r), b = te(r); for (let j = 0; j <= tief; j++) { const v = j / tief; p.push(.34 + r, .10 * Math.sin(v * Math.PI) * (1 - r / spann * .6) - .03 * Math.abs(Math.sin(i * .9)), a + (b - a) * v); uv.push(r / spann, v); if (i && j) { const d = i * (tief + 1) + j, c = d - tief - 1; ix.push(c - 1, c, d - 1, c, d, d - 1); } } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(ix); return glaetten(g);
}
export function drache3d(welt, F = DRACHENFARBEN.koralle, { sattel = true } = {}) {
  const wurzel = new Group(), mat = malMaterial(welt, { schweif: true }), kopfMat = malMaterial(welt), flMat = malMaterial(welt, { fluegel: true }), hautMat = malMaterial(welt, { fluegel: true, durch: true });

  /* Körper, Hals und Schwanz */
  const k = new Bau(); const zone = (p, n) => { const b = MathUtils.smoothstep(-n.y, .18, .5); const o = mix(F.haupt, F.ruecken, MathUtils.smoothstep(n.y, .25, .95) * .8); if (b <= 0) return o; const s = .5 + .5 * Math.sin(p.z * 11); const c = mix(F.bauch, F.haut, s * .35); return o.map((v, i) => v + (c[i] - v) * b); };
  k.add(schlauch(PFAD, RAD, { seg: 46, ring: 18 }), { fn: zone });
  // Beine: vorn angezogen, hinten gestreckt
  k.add(schlauch([[.5, -.35, -.62], [.72, -.72, -.5], [.68, -.92, -.12]], [.3, .22, .17], { seg: 8, ring: 10 }), { farbe: F.haupt, spiegel: true });
  k.add(kugel(.2, 10, 8), { m: lage(.68, -.96, .0, 0, 0, 0, [1.05, .8, 1.35]), farbe: F.haupt, spiegel: true });
  k.add(kugel(.5, 12, 10), { m: lage(.6, -.22, 1.12, .5, 0, 0, [.62, .95, 1.15]), farbe: F.haupt, farbe2: mix(F.haupt, F.ruecken, .4), spiegel: true });
  k.add(schlauch([[.66, -.5, 1.3], [.72, -.72, 1.75], [.68, -.66, 2.2]], [.24, .18, .16], { seg: 8, ring: 9 }), { farbe: F.haupt, spiegel: true });
  k.add(kugel(.2, 10, 8), { m: lage(.68, -.62, 2.32, .5, 0, 0, [1.1, .75, 1.4]), farbe: F.haupt, spiegel: true });
  for (const [x, y, z] of [[.68, -.98, .26], [.68, -.7, 2.58]]) for (let i = -1; i < 2; i++) k.add(kugel(.062, 7, 6), { m: lage(x + i * .12, y, z, 0, 0, 0, [1, 1, 1.5]), farbe: F.horn, glanz: .5, spiegel: true });
  // Rückenzacken, Tupfen, Schwanzherz
  const zack = (y, z, s, n) => k.add(schlauch([[0, 0, 0], [0, s * .6, s * .12], [0, s * 1.05, s * .5]], [[.10 * s * 1.6, .2 * s * 1.5], [.075 * s * 1.6, .14 * s * 1.5], [.012, .02]], { seg: 6, ring: 8 }), { m: lage(0, y, z, n), farbe: F.haut2, farbe2: F.horn });
  zack(1.6, -1.74, .3, -.9); zack(1.18, -1.3, .4, -.75); zack(.93, -.86, .42, -.45); zack(.78, 1.12, .48, .1); zack(.6, 1.6, .42, .1); zack(.46, 2.08, .35, .1); zack(.43, 2.55, .29, .15); zack(.46, 3.0, .24, .15); zack(.5, 3.42, .19, .15);
  for (const [x, y, z, r] of [[.66, .5, -.35, .13], [.79, .22, -.02, .1], [.72, .42, 1.0, .12], [.5, .46, 1.45, .09], [.62, .15, 1.6, .08], [.36, .4, 2.05, .07], [.42, .98, -1.32, .075]]) k.add(kugel(r, 9, 7), { m: lage(x, y, z, 0, 0, 0, [.42, 1, 1.1]), farbe: mix(F.haupt, F.haut, .45), spiegel: true });
  const herz = []; for (let i = 0; i < 26; i++) { const t = i / 26 * 6.2832; herz.push([Math.sin(t) ** 3 * .46, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16 * .44]); }
  k.add(glaetten(form(herz.reverse(), .05, { bev: .05 })), { m: lage(0, .62, 4.68, Math.PI / 2 - .85, 0, 0, [1.05, 1.1, .8]), farbe: F.haut2, farbe2: F.horn });
  if (sattel) {
    // Decke mit Goldrand, Sattelpolster, Griffbogen
    const R = z => { const i = [-.45, .4, 1.15], v = [.82, .9, .74]; return z < i[1] ? v[0] + (v[1] - v[0]) * MathUtils.smoothstep(z, i[0], i[1]) : v[1] + (v[2] - v[1]) * MathUtils.smoothstep(z, i[1], i[2]); }, Y = z => (z < .4 ? .12 * (1 - MathUtils.smoothstep(z, -.45, .4)) : 0);
    const p = [], ix = [], A = 28, Bz = 14; for (let i = 0; i <= Bz; i++) { const z = -.42 + i / Bz * 1.36; for (let j = 0; j <= A; j++) { const t = (j / A * 2 - 1), w = t * 1.42, rand = Math.max(Math.abs(t) ** 6, Math.abs(i / Bz * 2 - 1) ** 8), r = R(z) + .075 - rand * .05; p.push(Math.sin(w) * r, Y(z) + Math.cos(w) * r, z); if (i && j) { const d = i * (A + 1) + j, c = d - A - 1; ix.push(c - 1, d - 1, c, c, d - 1, d); } } }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex(ix); glaetten(g); if (g.attributes.normal.getY(A / 2 + (A + 1) * 6) < 0) { for (let i = 0; i < ix.length; i += 3) [ix[i + 1], ix[i + 2]] = [ix[i + 2], ix[i + 1]]; g.setIndex(ix); glaetten(g); }
    k.add(g, { fn: (q, n, l) => { const w = Math.abs(Math.atan2(l.x, l.y - Y(l.z))) / 1.42, e = Math.max(w, Math.abs(l.z - .26) / .68); return e > .84 ? F.tuch2 : e > .66 && e < .74 ? mix(F.tuch, F.tuch2, .7) : F.tuch; }, glanz: .15 });
    k.add(knubbel(.42, 14, 10, .03), { m: lage(0, .93, .3, 0, 0, 0, [.95, .3, 1.12]), farbe: 0x8d4f35, farbe2: 0xc4764c }); k.add(kugel(.3, 12, 8), { m: lage(0, 1.0, .74, -.25, 0, 0, [1.05, .62, .32]), farbe: 0xb0643f, farbe2: 0xd98d5c });
    k.add(reif(.2, .04, 7, 14, Math.PI), { m: lage(0, .93, -.36), farbe: 0xffd65c, glanz: .8 });
    k.add(schlauch([[.2, 1.0, -.38], [.42, 1.05, -.85], [.36, 1.35, -1.5]], [.022, .022, .022], { seg: 10, ring: 5 }), { farbe: 0x7b4630, spiegel: true });
  }
  const leib = new Mesh(k.geo(), mat); wurzel.add(leib);

  /* Kopf */
  const h = new Bau(), kopf = new Group(); const gz = (p, n) => mix(mix(F.haupt, F.ruecken, MathUtils.smoothstep(n.y, .5, 1) * .55), F.bauch, MathUtils.smoothstep(-n.y - p.z * .12, .12, .42));
  h.add(kugel(.62, 22, 16), { m: lage(0, .18, 0, 0, 0, 0, [1.02, .92, 1.0]), fn: gz });
  h.add(schlauch([[0, .1, -.2], [0, .02, -.72], [0, -.02, -1.12]], [[.5, .4], [.43, .31], [.36, .25]], { seg: 12, ring: 18 }), { fn: gz });
  h.add(kugel(.125, 10, 8), { m: lage(.17, .13, -1.1, 0, 0, 0, [1, .8, 1.2]), farbe: F.haupt, spiegel: true }); h.add(kugel(.038, 8, 6), { m: lage(.19, .175, -1.225, .3, -.3, 0, [1.2, .7, .6]), farbe: mix(F.ruecken, 0x2b2140, .7), spiegel: true });
  // große freundliche Augen
  h.add(kugel(.25, 18, 13), { m: lage(.355, .41, -.39, 0, -.55, -.08, [.88, 1.1, .8]), farbe: 0xffffff, glanz: .7, spiegel: true });
  h.add(kugel(.155, 14, 10), { m: lage(.415, .4, -.535, 0, -.55, 0, [.85, 1.08, .5]), farbe: F.iris, farbe2: mix(F.iris, 0x0d2a2e, .45), glanz: .5, spiegel: true });
  h.add(kugel(.1, 12, 9), { m: lage(.437, .4, -.585, 0, -.55, 0, [.85, 1.12, .45]), farbe: 0x1e1530, glanz: 1, spiegel: true });
  for (const s of [-1, 1]) { h.add(kugel(.042, 7, 6), { m: lage(s * .425 - .03, .475, -.6 + s * -.012), farbe: 0xffffff, leucht: 1.9 }); h.add(kugel(.02, 6, 5), { m: lage(s * .435 + .02, .345, -.612 + s * .02), farbe: 0xffffff, leucht: 1.7 }); }
  h.add(kappe(.268, 20, 6, .86), { m: lage(.355, .41, -.385, .12, -.55, .16, [.88, 1.1, .82]), farbe: mix(F.haupt, F.ruecken, .55), farbe2: F.haupt, spiegel: true }); // Lid
  h.add(kugel(.1, 9, 7), { m: lage(.43, .06, -.62, 0, -.8, 0, [1.2, .75, .4]), farbe: mix(F.haupt, 0xff9fb0, .7), spiegel: true });
  h.add(schlauch([[.47, .13, -.5], [.455, .05, -.62], [.415, -.065, -.82], [.345, -.13, -1.06], [.2, -.135, -1.29], [0, -.12, -1.385]], [.022, .02, .016, .016, .016, .016], { seg: 20, ring: 5 }), { farbe: mix(F.ruecken, 0x2b2140, .75), spiegel: true });
  h.add(walze(.045, 0, .12, 7), { m: lage(.3, -.16, -1.13), farbe: 0xffffff, glanz: .6, spiegel: true });
  // Hörner, Ohrflossen, Stirnschopf
  h.add(schlauch([[.22, .62, .1], [.3, .92, .3], [.34, 1.08, .66], [.26, 1.24, .92]], [.125, .1, .066, .014], { seg: 14, ring: 10 }), { fn: (p, n, l) => mix(F.horn, 0xfff3c9, .5 + .5 * Math.sin(l.y * 34)), glanz: .5, spiegel: true });
  { const g = schlauch([[0, 0, 0], [.34, .1, .12], [.72, .3, .42]], [[.03, .2], [.03, .25], [.01, .03]], { seg: 9, ring: 9, seite: [0, 1, 0] }); h.add(g, { m: lage(.5, .22, .12), fn: (p, n, l) => mix(F.haut2, F.haut, l.x * 1.4), spiegel: true }); h.add(schlauch([[.0, .12, -.02], [.36, .3, .0], [.76, .34, .42]], [.05, .04, .012], { seg: 9, ring: 7 }), { m: lage(.5, .22, .12), farbe: F.haupt, spiegel: true }); }
  for (const [y, z, s] of [[.74, -.12, .26], [.76, .16, .3], [.62, .46, .28]]) h.add(schlauch([[0, 0, 0], [0, s * .6, s * .15], [0, s, s * .55]], [[.075, .13], [.05, .09], [.01, .01]], { seg: 5, ring: 7 }), { m: lage(0, y - .06, z), farbe: F.haut2, farbe2: F.horn });
  kopf.position.set(0, 1.5, -2.12); kopf.scale.setScalar(1.1); kopf.add(new Mesh(h.geo(), kopfMat)); wurzel.add(kopf);

  /* Flügel */
  const S = 3.9, le = r => -.5 - .55 * Math.sin(Math.min(1, r / 1.45) * Math.PI / 2) + Math.max(0, r - 1.45) ** 1.55 * .235, stuetz = [[0, 1.05], [1.15, 1.62], [2.25, 1.5], [3.15, 1.12], [S, .05]];
  const te = r => { let i = 0; while (i < 3 && r > stuetz[i + 1][0]) i++; const [a, za] = stuetz[i], [b, zb] = stuetz[i + 1], t = (r - a) / (b - a); return za + (zb - za) * t - Math.sin(t * Math.PI) * (.34 + .05 * i) * (i === 3 ? .8 : 1); };
  const fl = new Group(), mb = new Bau(), kn = new Bau(); mb.add(haut(le, te, S), { fn: (p, n, l) => { const r = (l.x - .34) / S, v = (l.z - le(l.x - .34)) / (te(l.x - .34) - le(l.x - .34) || 1); return mix(mix(F.haut2, F.haut, Math.min(1, r * .7 + v * .55)), 0xfff2c4, Math.max(0, v - .72) * 1.5); }, spiegel: true });
  const hand = [.34 + 1.45, .03, le(1.45) + .02]; kn.add(schlauch([[.3, .02, -.42], [.95, .06, -.86], hand, [.34 + 2.6, .03, le(2.6)], [.34 + S, .0, le(S) + .02]], [.17, .15, .125, .07, .02], { seg: 24, ring: 9 }), { farbe: F.haupt, spiegel: true });
  for (const [r, z] of stuetz.slice(1, 4)) kn.add(schlauch([hand, [(hand[0] + .34 + r) / 2 + .06, .09, (hand[2] + z) / 2], [.34 + r, .01, z]], [.085, .055, .02], { seg: 10, ring: 7 }), { farbe: F.haupt, farbe2: F.ruecken, spiegel: true });
  kn.add(schlauch([[hand[0], .05, hand[2]], [hand[0] + .06, .16, hand[2] - .16], [hand[0] + .16, .16, hand[2] - .3]], [.07, .05, .01], { seg: 6, ring: 7 }), { farbe: F.horn, spiegel: true });
  fl.add(new Mesh(mb.geo(), hautMat), new Mesh(kn.geo(), flMat)); fl.position.set(0, .46, -.02); fl.scale.setScalar(1.08); fl.traverse(o => { o.frustumCulled = false; }); wurzel.add(fl); leib.frustumCulled = false;
  const schlag = flMat.uniforms.uSchlag.value; hautMat.uniforms.uSchlag.value = schlag;
  let phase = 0, kraft = 1, kx = 0, ky = 0, bx = 0;
  return {
    gruppe: wurzel, kopf, leib, materialien: [mat, kopfMat, flMat, hautMat], get phase() { return phase; },
    /** kraft 0 = gleiten … 1 = schlagen; lenk −1…1; steig −1…1; blick: Kopfdrehung zur Seite */
    animiere(t, dt, { kraft: K = 1, lenk = 0, steig = 0, blick = 0, tempo = 1 } = {}) {
      kraft += (K - kraft) * (1 - Math.exp(-dt * 2.2)); phase += dt * (2.4 + kraft * 3.4) * tempo; const s = Math.sin(phase), s2 = Math.sin(phase - 1.05);
      schlag.x = .20 + s * (.05 + kraft * .56) - Math.max(0, -s) * kraft * .12; schlag.y = -.085 + s2 * (.02 + kraft * .185); wurzel.position.y = -s * kraft * .13;
      const w = 1 - Math.exp(-dt * 4); kx += (lenk * .5 + blick - kx) * w; ky += (steig * .3 - ky) * w; bx += (lenk - bx) * (1 - Math.exp(-dt * 2.6)); mat.uniforms.uBiege.value.set(bx * 1.1, -steig * .6);
      kopf.rotation.set(ky + Math.sin(t * 1.3) * .05 + s * kraft * .03, -kx + Math.sin(t * .7) * .06, -kx * .25);
    },
  };
}
