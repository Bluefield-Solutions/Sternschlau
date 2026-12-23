// Die Begleitfigur als kleines rundes 3D-Tier (von hinten, von der Seite und beim Umdrehen gleich hübsch). Blickt nach -z.
import { Group, Mesh, MathUtils } from 'three';
import { Bau, lage, kugel, kappe, knubbel, rundbox, schlauch, dreh, walze, reif, form, mix } from './_modell3d.js';
import { malMaterial } from './_maler3d.js';

const DUNKEL = 0x2f2745;
/* Kleidung aus dem Laden (Kennungen wie in src/art/figur.js), passend zum runden Kopf */
const stern5 = (r, i = .46) => { const p = []; for (let k = 0; k < 10; k++) { const w = k * Math.PI / 5, q = k % 2 ? r * i : r; p.push([Math.sin(w) * q, Math.cos(w) * q]); } return p.reverse(); };
const KOPFPUTZ = {
  krone(k) { const g = dreh([[.36, 0], [.40, .3], [.37, .3], [.33, 0]], 20), q = g.attributes.position; for (let i = 0; i < q.count; i++) if (q.getY(i) > .2) { const w = Math.atan2(q.getX(i), q.getZ(i)); q.setY(i, q.getY(i) + .13 * Math.cos(w * 5)); } g.computeVertexNormals(); k.add(g, { m: lage(0, .7, .02, .12), farbe: 0xe2952a, farbe2: 0xffe08a, glanz: 1 }); for (let i = 0; i < 5; i++) { const w = i / 5 * 6.283; k.add(kugel(.05, 7, 5), { m: lage(Math.sin(w) * .4, 1.14, Math.cos(w) * .4 + .08), farbe: i % 2 ? 0xff5a4f : 0x1b8f9c, glanz: 1 }); } },
  zauberhut(k) { k.add(dreh([[.62, 0], [.6, .06], [.42, .1], [.3, .45], [.16, .85], [0, 1.15]], 20), { m: lage(0, .66, .05, .2), farbe: 0x35428f, farbe2: 0x6f80dc }); k.add(reif(.42, .05, 6, 20), { m: lage(0, .75, .06, Math.PI / 2 + .2), farbe: 0xffc233 }); for (const [w, y, r] of [[0, 1.05, .28], [2.2, 1.2, .23], [4.1, 1.0, .3]]) k.add(form(stern5(.1), .03, { bev: .02, seg: 1 }), { m: lage(Math.sin(w) * r, y, Math.cos(w) * r + .12, 0, w), farbe: 0xffe08a, leucht: 1.4 }); },
  blumenkranz(k) { k.add(reif(.40, .06, 7, 22), { m: lage(0, .68, .02, Math.PI / 2 + .12), farbe: 0x4aa35a }); for (let i = 0; i < 9; i++) { const w = i / 9 * 6.283; k.add(knubbel(.1, 8, 6, .2, 3, i), { m: lage(Math.sin(w) * .41, .72 - Math.cos(w) * .05, Math.cos(w) * .41 + .02, 0, 0, 0, [1, .8, 1]), farbe: [0xff5a4f, 0xffb3cf, 0xffc233][i % 3] }); } },
  seppel(k) { k.add(dreh([[.6, 0], [.58, .05], [.4, .1], [.36, .38], [.2, .46], [0, .4]], 20), { m: lage(0, .66, .04, .15), farbe: 0x3c7443, farbe2: 0x72b277 }); k.add(reif(.39, .045, 6, 20), { m: lage(0, .77, .05, Math.PI / 2 + .15), farbe: 0x5a3b2a }); k.add(schlauch([[.36, .8, .1], [.44, 1.05, .16], [.4, 1.3, .3]], [[.05, .05], [.09, .03], [.02, .01]], { seg: 6, ring: 6 }), { farbe: 0xfff6e6 }); },
  schleife(k) { for (const s of [-1, 1]) k.add(kugel(.17, 10, 8), { m: lage(.24 + s * .15, .82, .0, 0, 0, s * .5 - .35, [1.15, .8, .5]), farbe: 0xff6f91, farbe2: 0xff97b0 }); k.add(kugel(.08, 8, 6), { m: lage(.24, .82, -.02), farbe: 0xd8446d }); },
  helm(k) { k.add(kappe(.5, 20, 8, 1.5), { m: lage(0, .46, .03, .1, 0, 0, [1.08, 1, 1.08]), farbe: 0xe9c58a, farbe2: 0xfbe3b8 }); k.add(reif(.52, .05, 6, 24), { m: lage(0, .5, .03, Math.PI / 2 + .1, 0, 0, [1.08, 1.1, 1]), farbe: 0xcfa365 }); k.add(walze(.09, .12, .12, 12), { m: lage(0, .72, -.46, Math.PI / 2 - .3), farbe: 0x6b5a4a }); k.add(kugel(.08, 8, 6), { m: lage(0, .74, -.52), farbe: 0xfff3b8, leucht: 1.8 }); },
};
const HALS = {
  tuch(b) { b.add(reif(.215, .06, 7, 18), { m: lage(0, .76, -.01, Math.PI / 2, 0, 0, [1.1, 1, 1.1]), farbe: 0xff5a4f }); b.add(form([[-.2, 0], [.2, 0], [0, -.3]], .03, { bev: .02, seg: 1 }), { m: lage(0, .74, -.25, .25), farbe: 0xff5a4f }); },
  medaille(b) { b.add(reif(.22, .03, 6, 18), { m: lage(0, .74, -.02, Math.PI / 2 + .35, 0, 0, [1.1, 1.25, 1]), farbe: 0x3f6fd0 }); b.add(walze(.12, .12, .05, 16), { m: lage(0, .5, -.37, Math.PI / 2 - .2), farbe: 0xffc233, glanz: 1 }); },
  glocke(b) { b.add(reif(.225, .05, 7, 18), { m: lage(0, .755, -.01, Math.PI / 2, 0, 0, [1.08, 1.1, 1]), farbe: 0x8a5a3b }); b.add(dreh([[.12, 0], [.1, .06], [.08, .16], [0, .2]], 12), { m: lage(0, .48, -.36), farbe: 0xffc233, farbe2: 0xffe08a, glanz: 1 }); },
};
const RUECKEN = {
  rucksack(b) { b.add(rundbox(.46, .46, .24, .08), { m: lage(0, .5, .36), farbe: 0x3f6fd0, farbe2: 0x6f98ec }); b.add(rundbox(.34, .18, .1, .04), { m: lage(0, .4, .5), farbe: 0xffc233 }); },
  fluegel(b) { for (const s of [-1, 1]) for (const [w, l, y] of [[.7, .62, .62], [1.6, .46, .5]]) b.add(kugel(.3, 12, 8), { m: lage(s * .3, y, .36, 0, 0, s * -w).multiply(lage(0, l * .5, 0, 0, 0, 0, [.62, l * 1.7, .12])), farbe: s * w > 0 ? 0xc9f0ff : 0xffd3ea, leucht: 1.15 }); },
};
export function figur3d(welt, figur, { schal = 0xff5a4f, muetze = null, brille = false } = {}) {
  const an = [].concat(figur?.an || []), hat = l => an.find(x => l[x]), kopfputz = hat(KOPFPUTZ), hals = hat(HALS), ruecken = hat(RUECKEN); if (kopfputz) muetze = null; if (an.includes('muetze')) muetze = 0xff5a4f; if (hals) schal = null; if (an.includes('schal')) schal = 0x1b8f9c;
  const art = figur?.art || 'fuchs', f1 = figur?.farbe || '#f58a3c', f2 = figur?.farbe2 || '#fff1dc', panda = art === 'panda', eule = art === 'eule';
  const haupt = panda ? '#fbf7f2' : f1, bauch = panda ? '#ffffff' : f2, glied = panda ? '#3d3650' : f1, spitze = art === 'fuchs' ? 0x3a2b3d : null;
  const mat = malMaterial(welt), tuchMat = malMaterial(welt, { tuch: true, doppel: true }); tuchMat.uniforms.uWind = { value: 1 }; const wurzel = new Group(), rumpf = new Group(), kopf = new Group(), armL = new Group(), armR = new Group(), schwanz = new Group();
  const netz = (b, m = mat) => new Mesh(b.geo(), m);

  /* Rumpf mit Bauchlatz und Beinen */
  const r = new Bau(); const zone = (p, n) => mix(haupt, bauch, MathUtils.smoothstep(-n.z, .28, .62));
  r.add(dreh([[0, 0], [.27, .02], [.37, .14], [.385, .3], [.33, .52], [.24, .7], [.16, .8], [0, .84]], 18), { fn: zone });
  r.add(schlauch([[.2, .12, -.06], [.27, .13, -.32], [.29, .07, -.52]], [.15, .125, .11], { seg: 6, ring: 9 }), { farbe: glied, spiegel: true });
  r.add(kugel(.135, 10, 8), { m: lage(.29, .1, -.58, 0, 0, 0, [1, 1.15, .95]), farbe: panda || art === 'fuchs' ? 0x3d3245 : bauch, spiegel: true });
  if (art === 'drache') for (let i = 0; i < 3; i++) r.add(walze(0, .07, .15, 6), { m: lage(0, .24 + i * .2, .37 - i * .055, 1.1), farbe: f2 });
  rumpf.add(netz(r)); wurzel.add(rumpf);

  /* Arme */
  for (const [g, s] of [[armL, -1], [armR, 1]]) {
    const a = new Bau();
    if (eule) a.add(knubbel(.2, 10, 8, .05), { m: lage(s * .06, -.17, -.03, 0, 0, s * .12, [.55, 1.35, .9]), farbe: f1, farbe2: mix(f1, DUNKEL, .25) });
    else { a.add(schlauch([[0, 0, 0], [s * .1, -.13, -.09], [s * .07, -.2, -.27]], [.098, .085, .085], { seg: 6, ring: 8 }), { farbe: glied }); a.add(kugel(.098, 9, 7), { m: lage(s * .06, -.2, -.31), farbe: art === 'fuchs' ? 0x3d3245 : panda ? glied : bauch }); }
    g.position.set(s * .25, .64, -.03); g.add(netz(a)); rumpf.add(g);
  }

  /* Kopf */
  const k = new Bau(); const gesicht = (p, n) => {
    if (eule) return mix(haupt, bauch, MathUtils.smoothstep(-p.z, .2, .32) * MathUtils.smoothstep(.22 - p.y, -.1, .05));
    if (panda) return mix('#fbf7f2', '#fff', .5);
    return mix(haupt, bauch, MathUtils.smoothstep(-n.z * .7 - n.y * .75 + Math.abs(n.x) * .25, .22, .46));
  };
  k.add(kugel(.44, 22, 16), { m: lage(0, .34, 0, 0, 0, 0, [1.1, .96, 1]), fn: gesicht });
  // Augen
  const ax = eule ? .17 : .165, ay = eule ? .4 : .37, az = eule ? -.40 : -.405;
  if (eule) { k.add(kugel(.17, 14, 10), { m: lage(ax, ay, -.345, 0, -.3, 0, [1, 1, .42]), farbe: 0xfffdf6, spiegel: true }); }
  if (panda) k.add(kugel(.13, 12, 9), { m: lage(ax + .01, ay - .01, -.365, 0, -.35, .5, [.9, 1.15, .4]), farbe: 0x3d3650, spiegel: true });
  k.add(kugel(eule ? .083 : .068, 12, 9), { m: lage(ax, ay, az - (panda ? .02 : 0), 0, -.35, 0, [.86, 1.12, .55]), farbe: 0x241a33, glanz: 1, spiegel: true });
  k.add(kugel(.023, 7, 6), { m: lage(ax - .022, ay + .035, az - (panda ? .062 : .042)), farbe: 0xffffff, leucht: 1.8 }); k.add(kugel(.023, 7, 6), { m: lage(-ax - .022, ay + .035, az - (panda ? .062 : .042)), farbe: 0xffffff, leucht: 1.8 });
  // Schnauze
  if (eule) k.add(schlauch([[0, .36, -.40], [0, .31, -.53], [0, .22, -.5]], [.055, .05, .012], { seg: 6, ring: 8 }), { farbe: 0xffb02e });
  else {
    const lang = art === 'fuchs' || art === 'einhorn' || art === 'drache' ? 1 : .62;
    k.add(kugel(.17, 14, 10), { m: lage(0, .235, -.35 - .03 * lang, 0, 0, 0, [1.12, .8, .75 + lang * .35]), farbe: art === 'einhorn' ? mix(f2, 0xffc3d2, .5) : bauch });
    if (art !== 'einhorn') k.add(kugel(art === 'drache' ? .02 : .05, 9, 7), { m: lage(art === 'drache' ? .055 : 0, .29, -.45 - .085 * lang, 0, 0, 0, [1.25, .85, .8]), farbe: art === 'katze' || art === 'hase' ? 0xf0798c : DUNKEL, glanz: .8, spiegel: art === 'drache' });
    k.add(schlauch([[-.07, .2, -.455 - .07 * lang], [0, .172, -.475 - .085 * lang], [.07, .2, -.455 - .07 * lang]], [.011, .013, .011], { seg: 6, ring: 5 }), { farbe: DUNKEL });
  }
  if (!panda) k.add(kugel(.07, 9, 7), { m: lage(.3, .25, -.31, 0, -.8, 0, [1, .7, .35]), farbe: mix(f1, 0xff6f86, .55), spiegel: true });
  // Ohren und Besonderheiten
  const ohr = (h, b, d, x, y, z, neig, innen, spitzF) => { const g = schlauch([[0, 0, 0], [0, h * .5, 0], [0, h, .02]], [[b, d], [b * .72, d * .8], [b * .12, d * .2]], { seg: 7, ring: 9 }); k.add(g, { m: lage(x, y, z, 0, 0, -neig), fn: (p, n, l) => (n.z < -.45 && l.y > h * .08 && l.y < h * .72 ? innen : spitzF && l.y > h * .62 ? spitzF : haupt), spiegel: true }); };
  if (art === 'fuchs') ohr(.4, .155, .085, .27, .6, .02, .3, 0xfff1dc, spitze);
  if (art === 'katze') { ohr(.3, .15, .075, .27, .62, 0, .32, 0xffb7b7); for (let i = -1; i < 2; i++) k.add(schlauch([[i * .1, .76, -.06], [i * .11, .77, .1], [i * .11, .7, .26]], [.012, .032, .012], { seg: 5, ring: 6 }), { farbe: mix(f1, DUNKEL, .35) }); }
  if (art === 'hase') ohr(.72, .115, .065, .16, .68, .02, .16, 0xffb9c2);
  if (art === 'otter') k.add(kugel(.1, 10, 8), { m: lage(.38, .6, .02), farbe: mix(f1, DUNKEL, .18), spiegel: true });
  if (panda) k.add(kugel(.15, 12, 9), { m: lage(.33, .7, .02, 0, 0, 0, [1, 1, .62]), farbe: 0x3d3650, spiegel: true });
  if (eule) k.add(schlauch([[.2, .66, -.02], [.31, .8, -.02], [.36, .92, .02]], [.1, .06, .012], { seg: 5, ring: 7 }), { farbe: mix(f1, DUNKEL, .2), spiegel: true });
  if (art === 'einhorn') {
    ohr(.24, .08, .06, .24, .68, .04, .25, 0xffc3d2);
    k.add(schlauch([[0, .72, -.2], [0, .92, -.29], [0, 1.12, -.36]], [.075, .05, .008], { seg: 10, ring: 9 }), { fn: (p, n, l) => (Math.floor(l.y * 22) % 2 ? 0xffd659 : 0xffb52e), glanz: .9, hart: true });
    const reg = [0xff8fb1, 0xffc16b, 0x8fdcc7, 0x9fb8ff, 0xd6a2ff]; for (let i = 0; i < 6; i++) k.add(knubbel(.15, 9, 7, .1), { m: lage((i % 2 ? .05 : -.05), .8 - i * .13, .05 + Math.sin(i * .5) * .36, 0, 0, 0, [.8, 1, 1]), farbe: reg[i % 5] });
  }
  if (art === 'drache') { k.add(schlauch([[.17, .7, 0], [.23, .86, .06], [.2, .98, .16]], [.06, .045, .01], { seg: 6, ring: 7 }), { farbe: 0xffd98a, spiegel: true }); ohr(.24, .1, .03, .4, .45, .08, 1.1, 0xffc7a0); for (let i = 0; i < 3; i++) k.add(walze(0, .07, .15, 6), { m: lage(0, .74 - i * .17, .2 + i * .13, .9 + i * .3), farbe: f2 }); }
  // Mütze oder Fliegerbrille
  if (muetze) {
    k.add(dreh([[.475, .0], [.49, .07], [.47, .2], [.36, .36], [.17, .47], [0, .5]], 20), { m: lage(0, .44, .03, .18), farbe: muetze, farbe2: mix(muetze, 0xffffff, .18) });
    k.add(reif(.465, .075, 8, 22), { m: lage(0, .47, .03, Math.PI / 2 + .18), farbe: 0xfff6e6 }); k.add(knubbel(.145, 10, 8, .16, 3), { m: lage(0, .98, .13), farbe: 0xfff6e6 });
    for (let i = 0; i < 10; i++) { const w = i / 10 * 6.283; k.add(kugel(.035, 6, 5), { m: lage(Math.sin(w) * .455, .635 + .0 - Math.cos(w) * .07, .06 + Math.cos(w) * .44), farbe: i % 2 ? 0xffc233 : 0xfff6e6 }); }
  }
  if (brille) { k.add(reif(.445, .03, 6, 26), { m: lage(0, .5, .0, Math.PI / 2 - .12, 0, 0, [1.1, 1, 1]), farbe: 0x6b4630 }); for (const s of [-1, 1]) { k.add(reif(.105, .032, 7, 16), { m: lage(s * .15, .62, -.36, -.55, -s * .3), farbe: 0xd9a441, glanz: 1 }); k.add(kugel(.1, 10, 7), { m: lage(s * .15, .62, -.35, -.55, -s * .3, 0, [1, 1, .4]), farbe: 0x9fdcf2, glanz: 1 }); } }
  if (kopfputz) KOPFPUTZ[kopfputz](k);
  const gl = ['brille', 'sonnenbrille', 'sternbrille'].find(x => an.includes(x));
  if (gl) for (const s of [-1, 1]) { const M = lage(s * ax, ay + .01, az - .075, 0, -s * .2); if (gl === 'brille') k.add(reif(.12, .02, 6, 18), { m: M, farbe: 0x2b2140 }); else if (gl === 'sonnenbrille') k.add(kugel(.125, 12, 8), { m: M.multiply(lage(0, 0, 0, 0, 0, 0, [1.1, .85, .3])), farbe: 0x2b2140, farbe2: 0x6a5f96, glanz: 1 }); else { k.add(form(stern5(.17, .55), .03, { bev: .02, seg: 1 }), { m: M, farbe: 0xffc233, glanz: 1 }); } k.add(schlauch([[s * (ax + .11), ay, az - .02], [s * .43, ay + .02, -.12]], [.018, .018], { seg: 2, ring: 5 }), { farbe: gl === 'sternbrille' ? 0xe2952a : 0x2b2140 }); }
  kopf.position.set(0, .72, -.02); kopf.add(netz(k)); rumpf.add(kopf);

  /* Schwanz */
  const s = new Bau();
  if (art === 'fuchs') s.add(schlauch([[0, 0, 0], [0, .06, .22], [.02, .26, .44], [.03, .54, .5], [.02, .78, .42]], [.07, .16, .215, .19, .02], { seg: 16, ring: 12 }), { fn: (p, n, l) => mix(haupt, 0xfff6e6, MathUtils.smoothstep(l.y, .5, .56)) });
  else if (art === 'katze') s.add(schlauch([[0, 0, 0], [0, 0, .28], [.05, .2, .46], [.02, .5, .46], [-.08, .66, .38]], [.06, .062, .06, .058, .05], { seg: 16, ring: 8 }), { fn: (p, n, l) => (Math.sin(l.y * 26) > .5 ? mix(f1, DUNKEL, .35) : null), farbe: f1 });
  else if (art === 'hase' || panda) s.add(knubbel(.14, 10, 8, .12, 3), { m: lage(0, .05, .06), farbe: panda ? 0xfbf7f2 : 0xffffff });
  else if (art === 'otter') s.add(schlauch([[0, 0, 0], [0, -.03, .3], [0, .03, .62], [0, .13, .86]], [[.14, .1], [.13, .075], [.09, .05], [.03, .02]], { seg: 10, ring: 9 }), { farbe: mix(f1, DUNKEL, .1) });
  else if (eule) s.add(kugel(.15, 9, 7), { m: lage(0, 0, .1, .5, 0, 0, [.9, .3, 1.3]), farbe: mix(f1, DUNKEL, .25) });
  else if (art === 'einhorn') { const reg = [0xff8fb1, 0xffc16b, 0x8fdcc7, 0x9fb8ff, 0xd6a2ff]; for (let i = 0; i < 6; i++) s.add(knubbel(.13 - i * .008, 9, 7, .1), { m: lage(Math.sin(i) * .03, .1 + .06 * i - i * i * .02, .06 + i * .1), farbe: reg[i % 5] }); }
  else s.add(schlauch([[0, 0, 0], [0, -.02, .3], [.02, .1, .58], [.0, .32, .72]], [.12, .09, .055, .015], { seg: 12, ring: 9 }), { farbe: f1 });
  schwanz.position.set(0, .13, .31); schwanz.add(netz(s)); rumpf.add(schwanz);

  if (hals || (ruecken && ruecken !== 'umhang')) { const b = new Bau(); if (hals) HALS[hals](b); if (ruecken) RUECKEN[ruecken](b); rumpf.add(netz(b)); }
  if (an.includes('umhang')) { const t = new Bau(); t.add(schlauch([[0, .02, 0], [0, -.16, .24], [0, -.42, .46], [0, -.6, .74]], [[.2, .03], [.33, .03], [.42, .03], [.48, .02]], { seg: 12, ring: 8, rund: false }), { farbe: 0xff6b70, farbe2: 0xd93a4f, wind: p => Math.max(0, p.z) * .8 }); const m = new Mesh(t.geo(), tuchMat); m.position.set(0, .74, .16); rumpf.add(m); }
  /* Schal mit wehenden Enden */
  if (schal) {
    const b = new Bau(); b.add(reif(.215, .085, 8, 20), { m: lage(0, .755, -.01, Math.PI / 2, 0, 0, [1.08, 1, 1.1]), farbe: schal, farbe2: mix(schal, 0xffffff, .12) }); rumpf.add(netz(b));
    const t = new Bau(); for (const [x, l, y] of [[-.05, 1.15, 0], [.1, .85, -.03]]) t.add(schlauch([[x, y, 0], [x * 1.4, y + .03, l * .5], [x * 1.8, y + .0, l]], [[.085, .022], [.1, .022], [.115, .02]], { seg: 12, ring: 6 }), { fn: (p, n, q) => (Math.floor(q.z * 7) % 2 ? mix(schal, 0xffffff, .7) : schal), wind: p => Math.max(0, p.z), hart: true });
    const m = new Mesh(t.geo(), tuchMat); m.position.set(0, .77, .2); rumpf.add(m);
  }
  let blick = 0, jubel = 0;
  return {
    gruppe: wurzel, rumpf, kopf, armL, armR, schwanz, material: mat, tuch: tuchMat,
    /** z: {jubel 0…1, blick −1…1 (Umdrehen zur Kamera bei |1|), lenk −1…1, hops} */
    animiere(t, dt, { jubel: j = 0, blick: b = 0, lenk = 0, tempo = 1 } = {}) {
      const w = 1 - Math.exp(-dt * 7); jubel += (j - jubel) * w; blick += (b - blick) * (1 - Math.exp(-dt * 5));
      kopf.rotation.set(Math.sin(t * 2.1) * .03 - jubel * .12, -blick * 2.5 - lenk * .35, -lenk * .16 + Math.sin(t * 1.4) * .03);
      rumpf.rotation.set(jubel * .06 - .02, -blick * .45, -lenk * .16); rumpf.scale.set(1 - Math.sin(t * 3.1) * .008, 1 + Math.sin(t * 3.1) * .012 + jubel * Math.sin(t * 13) * .02, 1);
      const wink = jubel * (2.45 + Math.sin(t * 13) * .22); armR.rotation.set(-jubel * .5, 0, wink * .95); armL.rotation.set(-jubel * .5, 0, -(jubel * (2.45 + Math.cos(t * 13) * .22)) * .95);
      schwanz.rotation.set(Math.sin(t * 2.3) * .08, Math.sin(t * (2.6 + jubel * 8)) * (.22 + jubel * .25) + lenk * .4, 0); tuchMat.uniforms.uBiege.value.x = lenk; tuchMat.uniforms.uWind.value = tempo;
    },
  };
}
