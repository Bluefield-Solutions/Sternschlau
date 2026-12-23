// Bilderwelt des Wolkenhopsers: Himmel, ferne Kulissen, Wolken, Gäste und die zehn Ziele.
// Maße in Welteinheiten (Figur etwa 92 hoch). Gemalt wird mit y nach unten, der Nullpunkt liegt auf der Trittfläche.
import { T, E as K, klemme, misch, saat, ebene, verlauf, schein, kreis, oval, rund, durch, heller, dunkler, mischfarbe, berge, tanne, laubbaum, haus, gras, linie, flaeche, sternpfad, herzpfad } from './_klein.js';

const aus = (r, l) => l[r(l.length) | 0];
const strich = (c, farbe, dick) => { c.strokeStyle = farbe; c.lineWidth = dick; c.lineCap = c.lineJoin = 'round'; };
const kurve = (c, ...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 4) c.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]); };

// ---------- Die vier Bühnen ----------
export const BUEHNEN = [
  { // Bergdorf am Morgen
    himmel: [[0, '#fff1d6'], [.05, '#ffe6c6'], [.13, '#ddf0ee'], [.26, '#a9e0f4'], [.5, '#74c9f0'], [.8, '#4fb2ea'], [1, '#43a3e4']], stern: 0,
    wolke: { hell: '#ffffff', mittel: '#f4f9ff', schatten: '#a9cdf0', rand: 'rgba(92,150,205,.38)' }, gesicht: '#51689f',
    turm: ['#ffffff', '#eaf5fd', '#a7d2ee'], turmFern: ['#f4fbff', '#cdeaf8', '#9bd3f0'], licht: '#fff6d2', funken: ['#ffffff', '#fff2b8']
  },
  { // Abendhimmel
    himmel: [[0, '#ffe2a0'], [.07, '#ffc98a'], [.2, '#ffab86'], [.36, '#fb8d92'], [.54, '#d873a4'], [.74, '#9a5cb4'], [.9, '#6549a8'], [1, '#4c3c98']], stern: .55,
    wolke: { hell: '#fffaf0', mittel: '#ffe0d0', schatten: '#ea93a6', rand: 'rgba(150,62,110,.36)' }, gesicht: '#8a4672',
    turm: ['#ffe9cf', '#ffb39c', '#d9739c'], turmFern: ['#ffd9b4', '#f9a194', '#d079a2'], licht: '#ffdf9a', funken: ['#ffe9b8', '#ffb9a0']
  },
  { // Weltraum
    himmel: [[0, '#6a7be0'], [.05, '#4a4fc0'], [.15, '#312d94'], [.35, '#201f6c'], [.65, '#191650'], [1, '#22124e']], stern: 0,
    wolke: { hell: '#f3ecff', mittel: '#bfaff2', schatten: '#5f4fb8', rand: 'rgba(20,12,70,.5)' }, gesicht: '#3b2c86',
    turm: ['#7f6fd0', '#4f45a8', '#2b2676'], turmFern: ['#5b56b4', '#3a3690', '#262264'], licht: '#b9b0ff', funken: ['#ffffff', '#bfe9ff', '#ffd9f2']
  },
  { // Wolkenschloss
    himmel: [[0, '#ffe7ee'], [.08, '#ffd3e6'], [.24, '#eebcf0'], [.45, '#c9aef6'], [.68, '#8f8df0'], [.86, '#5f5fce'], [1, '#403a9e']], stern: .62,
    wolke: { hell: '#ffffff', mittel: '#ffeaf6', schatten: '#cba2ea', rand: 'rgba(120,70,170,.34)' }, gesicht: '#7a55b0',
    turm: ['#fff4fb', '#f7cdee', '#c49be8'], turmFern: ['#ffe6f5', '#e8bff0', '#bfa2ee'], licht: '#fff0c4', funken: ['#ffffff', '#ffe58a', '#ffc4e6']
  }
];

/** Quellwolke mit vielen Ballen, unten weich auslaufend. */
function turm(g, b, h, seed, [licht, mitte, schatten], n = 46) {
  const r = saat(seed), l = []; for (let i = 0; i < n; i++) { const q = i / n, y = h * (.16 + q * .62), breit = b * (.13 + .32 * Math.sqrt(q)) * r(.72, 1.1); const R = h * (.075 + q * .075) * r(.8, 1.25); l.push([klemme(b / 2 + r(-1, 1) * breit, R + 2, b - R - 2), y + r(-.05, .05) * h, R]); }
  for (const [x, y, R] of l) { g.fillStyle = schein(g, x - R * .36, y - R * .45, R * .05, R * 1.12, licht, [.42, mischfarbe(licht, mitte, .55)], [.78, mitte], mischfarbe(mitte, schatten, .6)); kreis(g, x, y, R); g.fill(); }
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = verlauf(g, 0, h * .3, 0, h, durch(schatten, 0), durch(schatten, .75)); g.fillRect(0, 0, b, h);
  g.globalCompositeOperation = 'destination-in'; g.fillStyle = verlauf(g, 0, 0, 0, h, '#000', [.55, '#000'], [.97, 'rgba(0,0,0,0)'], 'rgba(0,0,0,0)'); g.fillRect(0, 0, b, h); g.globalCompositeOperation = 'source-over';
}
/** Breites Wolkenmeer aus mehreren Reihen. */
function wolkenmeer(g, b, h, reihen, quer, seed = 21) {
  const r = saat(seed); reihen.forEach(([f, f2], ze) => {
    const n = quer ? 9 : 6, oben = h * (.2 + ze * .15), p = []; for (let i = -1; i <= n; i++) { p.push([(i + r(.25, .75)) * b / n, oben + r(-.03, .05) * h, h * r(.11, .2) * (quer ? 1 : .8)]); p.push([(i + r(.7, 1.1)) * b / n, oben + h * .07, h * r(.08, .12)]); }
    const weg = () => { g.beginPath(); for (const q of p) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], q[2], 0, T); } g.rect(-10, oben + h * .04, b + 20, h); };
    g.save(); weg(); g.clip(); g.fillStyle = verlauf(g, 0, oben - h * .16, 0, oben + h * .34, f, f2); g.fillRect(0, 0, b, h); for (const q of p) { g.fillStyle = schein(g, q[0] - q[2] * .3, q[1] - q[2] * .45, 0, q[2] * 1.05, durch(heller(f, .6), .85), durch(f, 0)); kreis(g, q[0], q[1], q[2]); g.fill(); } g.restore();
  });
}
const ausblenden = (g, b, h, ab) => { g.globalCompositeOperation = 'destination-in'; g.fillStyle = verlauf(g, 0, 0, 0, h, '#000', [ab, '#000'], [1, 'rgba(0,0,0,0)']); g.fillRect(0, 0, b, h); g.globalCompositeOperation = 'source-over'; };

export function welt(S, V) {
  const { stufe } = S, bn = S.etappe, B = BUEHNEN[bn], z0 = saat(99), punkte = Array.from({ length: 110 }, () => [z0(), z0(), z0(.5, 1.7), z0(T), z0(1, 3)]);
  /** Wie S.bildMale, aber auf jede Fläche (auch auf die Anzeige). */
  const bm = (c, n, x, y, gr, dreh = 0, kx = 1, ky = 1) => { const b = S.bild[n]; if (!b) return; const k = gr / Math.max(b.width, b.height), w = b.width * k * kx, h = b.height * k * ky; if (dreh || kx < 0) { c.save(); c.translate(x, y); if (dreh) c.rotate(dreh); if (kx < 0) c.scale(-1, 1); c.drawImage(b, -Math.abs(w) / 2, -h / 2, Math.abs(w), h); c.restore(); } else c.drawImage(b, x - w / 2, y - h / 2, w, h); };
  let himmelE, turmN = [], turmF = [], boden = [], vorne = null, nebel = null; const M = {}; // M: vorgerechnete Zielbilder

  // ---------- Himmel und Ferne ----------
  function bauen() {
    const { w, h, u } = V, d = Math.min(S.dpr, 1.5), quer = S.quer;
    himmelE = ebene(4, 1024, 1, g => { g.fillStyle = verlauf(g, 0, 1024, 0, 0, ...B.himmel); g.fillRect(0, 0, 4, 1024); });
    const tb = 440 * u, th = 420 * u; turmN = [3, 8].map(s => ebene(tb, th, Math.min(d, 1.1), (g, b, hh) => turm(g, b, hh, s, B.turm))); turmF = [5].map(s => ebene(tb * .7, th * .62, 1, (g, b, hh) => turm(g, b, hh, s, B.turmFern, 34)));
    boden = []; vorne = null; nebel = null; [dorf, abendland, erde, gaerten][bn](w, h, u, d, quer);
    ZIELE[stufe].bauen?.((n, b, hh, male) => { M[n] = ebene(b * u, hh * u, Math.min(S.dpr, 1.6), g => { g.scale(u, u); male(g, b, hh); }); M[n].B = b; M[n].H = hh; });
  }
  /** Ebene, die am Boden liegt und beim Steigen langsam versinkt: [Bild, Abstand vom unteren Rand, Tempo] */
  const lage = (bildE, unten, p) => boden.push([bildE, unten, p]);

  function dorf(w, h, u, d, quer) {
    lage(ebene(w + 40, h * .66, d, (g, b, hh) => { berge(g, b, hh, hh * .76, 31, { licht: '#b3c9ee', schatten: '#88a6da', schneeL: '#fffdf6', schneeS: '#d6e4f7', dunst: '#fff0da', dunstTiefe: .8, anzahl: quer ? 6 : 4 }); berge(g, b, hh, hh * .46, 58, { licht: '#93c8ba', schatten: '#6babaa', dunst: '#dff1dc', dunstTiefe: .7, anzahl: quer ? 7 : 5, schnee: 0 }); }), h * .14, .2);
    lage(ebene(w + 40, h * .52, d, (g, b, hh) => {
      const a = linie(4, hh * .1, b * .8), r = saat(8); g.fillStyle = verlauf(g, 0, hh * .4, 0, hh, '#b4e08c', '#5bb06a'); flaeche(g, b, hh, k => hh * .55 + a(k)); g.fill();
      for (let i = 0; i < b / 12; i++) { const k = r(b); tanne(g, k, hh * .555 + a(k) + r(6), hh * r(.12, .24), { hell: '#74c598', mittel: '#3f9775', dunkel: '#276e5d', licht: 0, etagen: 3 }); }
      const e = linie(14, hh * .07, b * .55); g.fillStyle = verlauf(g, 0, hh * .6, 0, hh, '#c9ea82', '#6cc06a'); flaeche(g, b, hh, k => hh * .72 + e(k)); g.fill();
      const n = quer ? 7 : 4; for (let i = 0; i < n; i++) { const k = b * (i + .5 + r(-.2, .2)) / n; haus(g, k, hh * .755 + e(k), klemme(b / n * .62, 62, 120) * r(.85, 1.1), { holz: aus(r, ['#b06d3f', '#a0592f', '#c08048']), dach: aus(r, ['#c2503f', '#9d463a', '#b4603c']), blumen: aus(r, ['#ff5a4f', '#ff8ab0', '#ffc233']), seed: i + 1 }); if (i < n - 1) laubbaum(g, k + b / n * .5, hh * .79 + e(k + b / n * .5), hh * r(.18, .26), { seed: i + 3 }); }
      const kx = b * (quer ? .4 : .5), ky = hh * .74 + e(kx), s = hh * .1; g.fillStyle = verlauf(g, kx - s * .5, 0, kx + s * .5, 0, '#fffaf0', '#e3cfae'); g.fillRect(kx - s * .4, ky - s * 3.1, s * .8, s * 3.1); rund(g, kx - s * .15, ky - s * 2.7, s * .3, s * .5, s * .15); g.fillStyle = '#6a4a3a'; g.fill(); g.fillStyle = '#fff'; kreis(g, kx, ky - s * 1.7, s * .22); g.fill(); strich(g, '#2b2140', s * .05); g.beginPath(); g.moveTo(kx, ky - s * 1.86); g.lineTo(kx, ky - s * 1.7); g.lineTo(kx + s * .1, ky - s * 1.66); g.stroke();
      g.fillStyle = verlauf(g, kx - s * .5, 0, kx + s * .5, 0, '#58ab8c', '#22705a'); g.beginPath(); g.moveTo(kx - s * .52, ky - s * 3.05); g.bezierCurveTo(kx - s * .6, ky - s * 3.7, kx - s * .1, ky - s * 3.7, kx, ky - s * 4.6); g.bezierCurveTo(kx + s * .1, ky - s * 3.7, kx + s * .6, ky - s * 3.7, kx + s * .52, ky - s * 3.05); g.closePath(); g.fill(); g.fillStyle = '#ffc233'; kreis(g, kx, ky - s * 4.62, s * .1); g.fill();
    }), h * .01, .4);
    vorne = ebene(w, 150 * u, d, (g, b, hh) => { const e = k => hh * .42 + Math.pow((k - b / 2) / b, 2) * hh * .5, r = saat(2); g.fillStyle = verlauf(g, 0, hh * .3, 0, hh, '#a2dd6f', [.3, '#5bb85a'], '#2f8f5b'); flaeche(g, b, hh, e); g.fill(); gras(g, b, e, 14 * u, 12, ['#8bd663', '#4fae58', '#bdea80'], 6); blumen(g, b, hh, e, u, r); });
  }
  const blumen = (g, b, hh, e, u, r, farben = ['#ffffff', '#fff0a8', '#ff9fc0', '#ff7a66']) => { for (let i = 0; i < b / 15; i++) { const k = r(b), yy = e(k) + r(8, hh * .45), s = r(2.4, 5) * u; g.fillStyle = aus(r, farben); for (let j = 0; j < 5; j++) { const a = j / 5 * T; kreis(g, k + Math.cos(a) * s, yy + Math.sin(a) * s * .75, s * .62); g.fill(); } g.fillStyle = '#ffc233'; kreis(g, k, yy, s * .5); g.fill(); } };

  function abendland(w, h, u, d, quer) {
    lage(ebene(w + 40, h * .8, Math.min(d, 1.2), (g, b, hh) => { const X = b * .7, Y = hh * .42, r = Math.min(w, h) * .11; g.fillStyle = schein(g, X, Y, 0, Math.min(r * 6, Y), 'rgba(255,246,196,.95)', [.25, 'rgba(255,226,150,.55)'], 'rgba(255,210,140,0)'); g.fillRect(0, 0, b, hh); g.fillStyle = verlauf(g, 0, Y - r, 0, Y + r, '#fffbe4', '#ffd98a'); kreis(g, X, Y, r); g.fill(); }), h * .2, .1);
    lage(ebene(w + 40, h * .56, d, (g, b, hh) => { berge(g, b, hh, hh * .8, 44, { licht: '#f5a392', schatten: '#b06a9e', schneeL: '#fff0da', schneeS: '#e4a9bd', dunst: '#ffcf9c', dunstTiefe: .8, anzahl: quer ? 6 : 4 }); berge(g, b, hh, hh * .5, 71, { licht: '#c9749c', schatten: '#8c5499', dunst: '#ffb48e', dunstTiefe: .7, anzahl: quer ? 7 : 5, schnee: .25, schneeL: '#ffd9c4', schneeS: '#cf8aae' }); }), h * .12, .2);
    lage(ebene(w + 40, h * .56, Math.min(d, 1.2), (g, b, hh) => { wolkenmeer(g, b, hh, [['#fff0d2', '#ffc49c'], ['#ffdfc6', '#f8a08f'], ['#ffc8bc', '#dd7f9f'], ['#ffb0b8', '#a65fa6']], quer); ausblenden(g, b, hh, .8); }), -h * .02, .42);
    vorne = ebene(w, 190 * u, d, (g, b, hh) => { // Gipfel mit Hüttenterrasse
      const m = b / 2, o = 96 * u; g.fillStyle = verlauf(g, m - 300 * u, 0, m + 300 * u, 0, '#c98a86', '#7b5488'); g.beginPath(); g.moveTo(m - 420 * u, hh); g.quadraticCurveTo(m - 260 * u, o + 30 * u, m - 200 * u, o + 6 * u); g.lineTo(m + 210 * u, o + 6 * u); g.quadraticCurveTo(m + 270 * u, o + 44 * u, m + 430 * u, hh); g.fill();
      gras(g, b, k => Math.abs(k - m) < 205 * u ? o + 12 * u : hh + 40, 13 * u, 9, ['#a9c46a', '#7fa65a', '#d6cf7a'], 5); haus(g, m - 158 * u, o + 10 * u, 118 * u, { licht: 1, holz: '#9a5a3c', dach: '#7d3a3c', blumen: '#ff7a5c' });
      g.fillStyle = verlauf(g, 0, o, 0, o + 14 * u, '#d79a62', '#94593a'); rund(g, m - 96 * u, o, 290 * u, 13 * u, 4); g.fill(); for (let i = 0; i < 7; i++) { g.fillStyle = '#8a5236'; g.fillRect(m + (-90 + i * 46) * u, o + 11 * u, 7 * u, 22 * u); }
      g.fillStyle = '#8a5236'; g.fillRect(m + 183 * u, o - 84 * u, 7 * u, 88 * u); strich(g, '#8a5236', 3 * u); const P = q => [misch(m - 60 * u, m + 186 * u, q), o + (-76 + 104 * q * (1 - q) - 4 * q) * u]; g.beginPath(); for (let i = 0; i <= 16; i++) g.lineTo(...P(i / 16)); g.stroke();
      for (let i = 1; i < 8; i++) { const [X, Y] = P(i / 8); g.fillStyle = schein(g, X, Y + 6 * u, 0, 15 * u, 'rgba(255,240,180,.95)', 'rgba(255,220,140,0)'); kreis(g, X, Y + 6 * u, 15 * u); g.fill(); g.fillStyle = ['#ffd75e', '#ff8a5c', '#ff6b8a', '#fff0b8'][i % 4]; kreis(g, X, Y + 6 * u, 5 * u); g.fill(); }
    });
  }

  function erde(w, h, u, d, quer) {
    const R = Math.max(w, h) * (quer ? 1.05 : 1.2);
    lage(ebene(w + 40, h * .62, Math.min(d, 1.3), (g, b, hh) => {
      const X = b / 2, Y = hh * .42 + R; g.fillStyle = schein(g, X, Y, R * .94, R * 1.16, 'rgba(150,215,255,.95)', [.3, 'rgba(120,180,255,.5)'], 'rgba(110,130,255,0)'); g.fillRect(0, 0, b, hh);
      g.save(); kreis(g, X, Y, R); g.clip(); g.fillStyle = verlauf(g, 0, hh * .42, 0, hh, '#7fdcf4', [.25, '#3aa6e2'], '#1f5fb4'); g.fillRect(0, 0, b, hh); const r = saat(6);
      for (let i = 0; i < 11; i++) { const x = r(b), y = hh * r(.48, .95), s = b * r(.05, .13); g.fillStyle = i % 3 ? '#74cf83' : '#a6dc7c'; g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * T, q = s * r(.5, .8); g.moveTo(x + Math.cos(a) * s * .6 + q * .6, y + Math.sin(a) * s * .2); g.ellipse(x + Math.cos(a) * s * .6, y + Math.sin(a) * s * .2, q * .6, q * .26, 0, 0, T); } g.fill(); }
      for (let i = 0; i < 16; i++) { const x = r(b), y = hh * r(.46, .96), s = b * r(.05, .12); g.fillStyle = 'rgba(255,255,255,.72)'; for (let k = 0; k < 4; k++) { oval(g, x + (k - 1.5) * s * .5, y + r(-3, 3), s * .4, s * .1); g.fill(); } }
      g.fillStyle = schein(g, X, Y, R * .9, R, 'rgba(190,235,255,0)', 'rgba(220,246,255,.75)'); g.fillRect(0, 0, b, hh); g.restore();
    }), -h * .1, .16);
    vorne = ebene(w, 190 * u, d, (g, b, hh) => { // kleiner Startplanet
      const m = b / 2, o = 96 * u, r = saat(3), rr = 330 * u; g.fillStyle = schein(g, m - 90 * u, o + 30 * u, 10, rr * 1.3, '#ffe0a8', [.3, '#f7ae7c'], [.7, '#c4688f'], '#5d3a8e'); kreis(g, m, o + rr, rr); g.fill(); g.save(); kreis(g, m, o + rr, rr); g.clip(); for (let i = 0; i < 9; i++) { const x = m + r(-240, 240) * u, y = o + r(26, 90) * u, s = r(12, 30) * u; g.fillStyle = 'rgba(120,50,100,.28)'; oval(g, x, y, s, s * .42); g.fill(); g.fillStyle = 'rgba(255,236,196,.4)'; oval(g, x + 2, y + s * .16, s * .9, s * .3); g.fill(); } g.restore();
      strich(g, '#d9d2f2', 5 * u); g.beginPath(); g.moveTo(m - 150 * u, o + 38 * u); g.lineTo(m - 150 * u, o - 62 * u); g.stroke(); g.fillStyle = '#ff6b8a'; g.beginPath(); g.moveTo(m - 148 * u, o - 62 * u); g.quadraticCurveTo(m - 118 * u, o - 72 * u, m - 88 * u, o - 56 * u); g.lineTo(m - 88 * u, o - 22 * u); g.quadraticCurveTo(m - 118 * u, o - 36 * u, m - 148 * u, o - 26 * u); g.fill(); sternpfad(g, m - 118 * u, o - 46 * u, 12 * u); g.fillStyle = '#ffe07a'; g.fill();
    });
    nebel = ebene(320, 640, 1, (g, b, hh) => { const r = saat(12); for (const [x, y, R2, f, a] of [[60, 90, 170, '#e05cb8', .3], [270, 200, 190, '#3f9de0', .28], [110, 360, 180, '#7f5cf0', .34], [250, 480, 170, '#ff8a9c', .2], [60, 560, 170, '#2fc0c8', .22]]) for (const o of [0, -hh, hh]) { g.fillStyle = schein(g, x, y + o, 0, R2, durch(f, a), [.5, durch(f, a * .4)], durch(f, 0)); g.fillRect(0, 0, b, hh); } for (let i = 0; i < 240; i++) { const q = r(hh), x = b * .5 + Math.sin(q / hh * T) * 70 + r(-1, 1) * r(90); g.fillStyle = `rgba(255,255,255,${r(.1, .5)})`; kreis(g, x, q, r(.3, 1.1)); g.fill(); } });
  }

  function gaerten(w, h, u, d, quer) {
    lage(ebene(w + 40, h * .8, Math.min(d, 1.2), (g, b, hh) => { const X = b * .3, Y = hh * .4, r = Math.min(w, h) * .3; g.fillStyle = schein(g, X, Y, 0, Math.min(r * 2.6, Y), 'rgba(255,250,214,.9)', [.3, 'rgba(255,226,190,.4)'], 'rgba(255,214,230,0)'); g.fillRect(0, 0, b, hh); ['#ff9aa8', '#ffc48a', '#fff0a0', '#b4ecb4', '#a4dcff', '#cdb6ff'].forEach((f, i) => { strich(g, durch(f, .6), r * .07); g.beginPath(); g.arc(b * .62, hh * .98, r * (2.1 - i * .068), Math.PI, T); g.stroke(); }); }), h * .1, .12);
    lage(ebene(w + 40, h * .56, Math.min(d, 1.2), (g, b, hh) => { wolkenmeer(g, b, hh, [['#fff6fb', '#ffd6ec'], ['#ffeaf6', '#f3bde6'], ['#fbdcf4', '#d3a2e6'], ['#eecdf6', '#a98be0']], quer, 34); ausblenden(g, b, hh, .8); }), 0, .32);
    vorne = ebene(w, 210 * u, d, (g, b, hh) => { // Schlossgarten auf einer Wolke
      const o = 116 * u, m = b / 2, e = k => o + Math.pow((k - m) / b, 2) * hh * .6, r = saat(5); g.fillStyle = verlauf(g, 0, o, 0, hh, '#a9e59a', [.3, '#62c08a'], '#3f9f8c'); flaeche(g, b, hh, e); g.fill(); g.fillStyle = 'rgba(255,240,214,.95)'; g.beginPath(); g.moveTo(m - 46 * u, e(m)); g.lineTo(m + 46 * u, e(m)); g.lineTo(m + 130 * u, hh); g.lineTo(m - 130 * u, hh); g.fill();
      gras(g, b, k => Math.abs(k - m) < 50 * u ? hh + 50 : e(k), 11 * u, 11, ['#bdf0a4', '#7dd394', '#e2f7a8'], 6);
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = m + s * (128 + i * 105) * u, y = e(x) + 4, k = (40 - i * 4) * u; g.fillStyle = '#f7eefc'; rund(g, x - k * .3, y - k * .5, k * .6, k * .55, 4); g.fill(); for (let q = 0; q < 3; q++) { const R2 = k * (.72 - q * .19); g.fillStyle = schein(g, x - R2 * .4, y - k * (.95 + q * .8) - R2 * .4, 1, R2 * 1.2, '#b9f0b0', [.6, '#5fbf92'], '#3a9684'); kreis(g, x, y - k * (.95 + q * .8), R2); g.fill(); } for (let q = 0; q < 6; q++) { g.fillStyle = ['#ff8ab5', '#fff', '#ffd75e'][q % 3]; kreis(g, x + r(-.6, .6) * k, y - k * r(.6, 2.6), 3.4 * u); g.fill(); } }
      blumen(g, b, hh, e, u, r, ['#ffffff', '#ffe58a', '#ff9fd0', '#c4a0ff']);
    });
  }

  /** Bildschirmhöhe eines fernen Dings auf Welthöhe wy mit Tempo p. */
  const fernY = (wy, p) => V.h * .5 - (wy - V.cam - V.sicht * .5) * V.u * p;
  function hinten(c, t) {
    const { w, h, u, cam, sicht, ges } = V, a = klemme(cam / ges, 0, 1), b = klemme((cam + sicht) / ges, 0, 1), px = (V.x / V.feld - .5) || 0; if (!himmelE) return;
    const o = (1 - b) * 1023, n = Math.max(1, (b - a) * 1023); c.drawImage(himmelE, 0, o, 4, n, 0, 0, w, h);
    if (nebel) { const H = h * 1.7, y = (cam * u * .08) % H; c.globalAlpha = klemme((a + .1) * 4, .3, 1); c.drawImage(nebel, 0, y - H, w, H); c.drawImage(nebel, 0, y, w, H); c.globalAlpha = 1; }
    const nacht = bn === 2 ? 1 : B.stern ? klemme((b - B.stern) / .22, 0, 1) : 0; if (nacht > 0) { const f = S.form('funke', '#fff6e6'); for (const p of punkte) { const Y = ((p[1] * h * 1.1 + cam * u * .06) % (h * 1.1)) - h * .05, s = p[2] * 2.5; c.globalAlpha = nacht * (.3 + .7 * Math.max(0, Math.sin(t * p[4] + p[3]))) * (bn === 2 ? 1 : klemme(1.2 - Y / h, .15, 1)); c.drawImage(f, p[0] * w - s, Y - s, s * 2, s * 2); } c.globalAlpha = 1; }
    if (bn === 0) { const s = h * .95; c.globalAlpha = klemme(1 - cam / 1500, .25, 1); c.drawImage(S.fleck('#fff3c4'), -s * .3, -s * .3, s, s); c.globalAlpha = 1; }
    for (const q of V.fern) if (q.p < .3) F[q.art](c, w * q.f - px * 30 * q.p, fernY(q.y, q.p), q, t);
    const m = cam * u; for (const [E, unten, p] of boden) { const Y = h - unten - E.h + m * p; if (Y < h) c.drawImage(E, -20 - px * 34 * p, Y, E.b, E.h); }
    for (const q of V.fern) if (q.p >= .3) F[q.art](c, w * q.f - px * 30 * q.p, fernY(q.y, q.p), q, t);
    if (vorne && m < vorne.h) c.drawImage(vorne, 0, h - vorne.h + m, w, vorne.h);
  }

  // ---------- Ferne Dinge, viele davon antippbar (q.r = Rest der Reaktion) ----------
  const inSicht = (Y, s) => Y > -s && Y < V.h + s;
  const F = {
    turm(c, X, Y, q) { const b = q.p < .3 ? turmF[0] : turmN[q.n % 2]; if (!b || !inSicht(Y, b.h)) return; c.save(); c.translate(X, Y); c.scale(q.sp ? -1 : 1, 1); c.globalAlpha = q.a || 1; c.drawImage(b, -b.b / 2, -b.h / 2, b.b, b.h); c.restore(); },
    schwarm(c, X, Y, q, t) { const u = V.u, W2 = V.w + 200; if (!inSicht(Y, 90)) return; strich(c, q.farbe || 'rgba(60,50,100,.6)', 3 * u); const bx = ((X + t * 26) % W2) - 60; q.X = bx; q.Y = Y; const r = q.r > 0 ? Math.sin(q.r * 9) * 16 * u : 0; for (let i = 0; i < 7; i++) { const k = i - 3, x = bx - Math.abs(k) * 24 * u, y = Y + k * 15 * u - r * (i % 2 ? 1 : -1), f = Math.sin(t * 8 + i) * 6 * u, R = 10 * u; c.beginPath(); c.moveTo(x - R, y - f); c.quadraticCurveTo(x - R * .4, y - 4 * u, x, y); c.quadraticCurveTo(x + R * .4, y - 4 * u, x + R, y - f); c.stroke(); } },
    sonne(c, X, Y, q, t) {
      const s = q.s * V.u; if (!inSicht(Y, s * 2)) return; q.X = X; q.Y = Y; c.drawImage(S.fleck('#ffe39a'), X - s * 2, Y - s * 2, s * 4, s * 4); c.save(); c.translate(X, Y); c.rotate(t * .08); c.fillStyle = 'rgba(255,214,90,.9)'; for (let i = 0; i < 12; i++) { c.rotate(T / 12); const l = s * (.68 + .05 * Math.sin(t * 2 + i * 2)); c.beginPath(); c.moveTo(-s * .09, -s * .52); c.quadraticCurveTo(0, -l * 1.12, s * .09, -s * .52); c.fill(); } c.restore();
      gesichtBall(c, X, Y, s * .5, ['#fff3b0', '#ffc93f', '#f79d2f'], t, q.r > 0 ? 2 : 0); if (!(q.r > 0)) return; c.fillStyle = '#2b2140'; for (const k of [-1, 1]) { rund(c, X + k * s * .18 - s * .15, Y - s * .16, s * .3, s * .2, s * .08); c.fill(); } c.fillRect(X - s * .08, Y - s * .13, s * .16, s * .05); c.fillStyle = 'rgba(255,255,255,.5)'; for (const k of [-1, 1]) { oval(c, X + k * s * .18 - s * .05, Y - s * .1, s * .05, s * .02, -.6); c.fill(); }
    },
    heiss(c, X, Y, q, t) { const s = q.s * V.u, r = q.r > 0 ? q.r : 0; if (!inSicht(Y, s * 1.5)) return; X += Math.sin(t * .3 + q.y) * 14; Y += Math.sin(t * .8 + q.y) * 6 - Math.sin(Math.min(1, r) * Math.PI) * 40 * V.u; q.X = X; q.Y = Y; if (r > 0) c.drawImage(S.fleck('#ffd35e'), X - s * .3, Y - s * .05, s * .6, s * .6); c.globalAlpha = q.a || 1; heissluft(c, X, Y, s, q.farben || ['#ff5a4f', '#fff6e6']); c.globalAlpha = 1; },
    bild(c, X, Y, q, t) { const s = q.s * V.u, r = q.r > 0 ? q.r : 0; if (!inSicht(Y, s)) return; X += q.flug ? Math.sin(t * .5 + q.y) * 34 * V.u : 0; Y += Math.sin(t * .9 + q.y) * 8; q.X = X; q.Y = Y; c.globalAlpha = q.a || 1; bm(c, q.b, X, Y - Math.sin(Math.min(1, r) * Math.PI) * s * .3, s, Math.sin(t * .8 + q.y) * .1 + K.sanft(klemme(r, 0, 1)) * T, q.sp ? -1 : 1, 1); c.globalAlpha = 1; },
    ufo(c, X, Y, q, t) { const s = q.s * V.u, bx = X + Math.sin(t * .6) * 50 * V.u; if (!inSicht(Y, s)) return; q.X = bx; q.Y = Y; if (q.r > 0) { c.globalAlpha = Math.min(1, q.r) * .5; c.fillStyle = verlauf(c, 0, Y, 0, Y + s * 1.4, '#fff7a0', 'rgba(255,247,160,0)'); c.beginPath(); c.moveTo(bx - s * .1, Y + s * .1); c.lineTo(bx - s * .5, Y + s * 1.4); c.lineTo(bx + s * .5, Y + s * 1.4); c.lineTo(bx + s * .1, Y + s * .1); c.fill(); c.globalAlpha = 1; } bm(c, 'flying-saucer', bx, Y, s, Math.sin(t * 1.4) * .12 + (q.r > 0 ? Math.sin(q.r * 20) * .2 : 0)); },
    mondbaer(c, X, Y, q, t) { const s = q.s * V.u; if (!inSicht(Y, s)) return; q.X = X; q.Y = Y; c.drawImage(S.fleck('#ffe9b0'), X - s, Y - s, s * 2, s * 2); c.save(); c.translate(X, Y); c.rotate(Math.sin(t * .7) * .05 + (q.r > 0 ? Math.sin(q.r * 14) * .12 : 0)); c.drawImage(sichel(), -s / 2, -s / 2, s, s); bm(c, 'bear', s * .03, s * .06, s * .36, -.25, 1, 1 + .03 * Math.sin(t * 1.8)); if (!(q.r > 0)) { const e = t * .4 % 1; c.globalAlpha = Math.sin(e * Math.PI); bm(c, 'zzz', s * .2, -s * (.18 + e * .16), s * .2); } c.restore(); c.globalAlpha = 1; },
    planet(c, X, Y, q) { const s = q.s * V.u * (1 + (q.r > 0 ? Math.sin(q.r * 12) * .05 : 0)); if (!inSicht(Y, s)) return; q.X = X; q.Y = Y; c.globalAlpha = q.a || 1; c.drawImage(planetBild(q.n), X - s * .75, Y - s * .5, s * 1.5, s); c.globalAlpha = 1; },
    insel(c, X, Y, q, t) { const s = q.s * V.u; if (!inSicht(Y, s)) return; q.X = X; q.Y = Y += Math.sin(t * .5 + q.y) * 6 - (q.r > 0 ? Math.abs(Math.sin(q.r * 6)) * 10 : 0); c.save(); c.translate(X, Y); c.scale(q.sp ? -s / 200 : s / 200, s / 200); c.globalAlpha = q.a || 1; c.drawImage(inselBild(q.n), -100, -110, 200, 220); c.restore(); },
    laterne(c, X, Y, q, t) { const u = V.u, s = q.s * u; if (!inSicht(Y, 120 * u)) return; for (let i = 0; i < 5; i++) { const x = X + Math.sin(t * .4 + i * 2.1) * 20 * u + (i - 2) * 70 * u, y = Y + Math.cos(i * 1.9) * 90 * u + Math.sin(t * .7 + i) * 8; c.drawImage(S.fleck('#ffd27a'), x - s, y - s, s * 2, s * 2); c.drawImage(laternchen(i % 3), x - s * .36, y - s * .5, s * .72, s); } }
  };
  const sichel = () => S.merke('sichel', 200, 200, g => { g.beginPath(); g.arc(100, 100, 92, .25 * Math.PI - .35, 1.25 * Math.PI + .1); g.bezierCurveTo(60, 60, 60, 150, 100 + 92 * Math.cos(.25 * Math.PI - .35), 100 + 92 * Math.sin(.25 * Math.PI - .35)); g.closePath(); g.fillStyle = verlauf(g, 10, 30, 150, 190, '#fffbe0', '#f6c46a'); g.fill(); g.fillStyle = 'rgba(230,170,90,.35)'; kreis(g, 45, 120, 10); g.fill(); kreis(g, 80, 165, 8); g.fill(); kreis(g, 38, 90, 6); g.fill(); });
  const laternchen = n => S.merke('lat' + n, 60, 84, g => { const f = ['#ff9f5c', '#ff7fa8', '#ffd35e'][n]; g.fillStyle = schein(g, 30, 50, 2, 42, '#fff8d0', [.4, heller(f, .3)], f); g.beginPath(); g.moveTo(14, 10); g.lineTo(46, 10); g.quadraticCurveTo(62, 40, 50, 74); g.lineTo(10, 74); g.quadraticCurveTo(-2, 40, 14, 10); g.fill(); g.fillStyle = dunkler(f, .3); rund(g, 9, 71, 42, 7, 3); g.fill(); rund(g, 13, 6, 34, 6, 3); g.fill(); });
  const inselBild = n => S.merke('insel' + n, 200, 220, g => {
    const r = saat(n * 7 + 3), bl = { hell: '#ffe3f2', mittel: '#ffb3d6', dunkel: '#e07fb8' }; g.fillStyle = verlauf(g, 0, 110, 0, 210, '#c79ae0', '#8463c0'); g.beginPath(); g.moveTo(10, 112); g.quadraticCurveTo(30, 150, 62, 158); g.quadraticCurveTo(84, 196, 104, 206); g.quadraticCurveTo(120, 180, 142, 160); g.quadraticCurveTo(176, 146, 190, 112); g.fill(); g.fillStyle = verlauf(g, 0, 96, 0, 128, '#c3f0a8', '#6cc494'); g.beginPath(); g.ellipse(100, 112, 92, 17, 0, 0, T); g.fill();
    if (n % 3 === 0) { turmbau(g, 78, 112, 30, 62, '#ff8ab5'); turmbau(g, 118, 114, 24, 44, '#8f9bf5'); } else if (n % 3 === 1) { laubbaum(g, 74, 116, 78, { ...bl, seed: 3 }); laubbaum(g, 126, 118, 60, { ...bl, seed: 5 }); } else { turmbau(g, 100, 112, 34, 74, '#ffb54f'); tanne(g, 52, 116, 48, { hell: '#a8ecc0', mittel: '#5dbf9a', dunkel: '#3d9688', licht: 0 }); }
    g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.moveTo(148, 118); g.quadraticCurveTo(156, 150, 150, 200); g.lineTo(162, 200); g.quadraticCurveTo(166, 150, 160, 116); g.fill(); for (let i = 0; i < 7; i++) { g.fillStyle = ['#fff', '#ffe07a', '#ff9fd0'][i % 3]; kreis(g, r(24, 176), r(108, 122), 2.2); g.fill(); }
  });
  const antippen = (x, y) => { for (const q of V.fern) { if (!q.klang || q.r > .3 || q.X === undefined) continue; const s = Math.max(46, (q.s || 70) * V.u * .55); if (Math.abs(x - q.X) < s && Math.abs(y - q.Y) < s * 1.2) { q.r = 1.6; return q; } } return null; };

  // ---------- Wolken und Trittflächen ----------
  const PAL = { feder: { hell: '#fff0f5', mittel: '#ffbdd2', schatten: '#ee7fa6', rand: 'rgba(190,60,110,.4)' }, grau: { hell: '#aeb6d6', mittel: '#7d86b4', schatten: '#4d5488', rand: 'rgba(30,30,80,.45)' }, zug: { hell: '#ffffff', mittel: '#fff3d6', schatten: '#f2bf74', rand: 'rgba(170,110,40,.36)' }, fang: { hell: '#ffffff', mittel: '#fff6fb', schatten: '#ffc3d8', rand: 'rgba(190,90,130,.3)' }, n: B.wolke };
  [['#ffd9d9', '#ff8f8f', '#d95a6b'], ['#ffe6c9', '#ffb56b', '#e0813a'], ['#fff6cf', '#ffe06b', '#e5b23a'], ['#dcf8d6', '#93dd8c', '#57ac66'], ['#d6f0ff', '#8accf7', '#4f94d6'], ['#eadfff', '#b9a2f5', '#7f63cf']].forEach(([a, b, d], i) => { PAL['r' + i] = { hell: a, mittel: b, schatten: d, rand: 'rgba(70,40,110,.35)' }; });
  /** Trittwolke, 200 × 112, Trittfläche etwa bei y = 38. */
  const wolke = (form, farbe = 'n') => S.merke(`wo${farbe}${form}`, 200, 112, g => {
    const P = PAL[farbe], r = saat(11 + form * 7), p = [], n = 5; for (let i = 0; i < n; i++) { const q = (i + .5) / n, bo = Math.sin(Math.PI * q) ** .7, R = 112 * (.16 + .13 * bo) * r(.92, 1.08); p.push([14 + R + (172 - 2 * R) * q, 60 - bo * 10 * r(.6, 1.2), R]); } for (let i = 0; i < 5; i++) { const q = (i + .5) / 5; p.push([30 + 140 * q, 74 + Math.sin(q * Math.PI) * 9, 17 + Math.sin(q * Math.PI) * 5]); }
    const weg = k => { g.beginPath(); for (const q of p) { g.moveTo(q[0] + q[2] + k, q[1]); g.arc(q[0], q[1], q[2] + k, 0, T); } }; g.fillStyle = P.rand; weg(2.4); g.fill(); g.fillStyle = verlauf(g, 0, 26, 0, 106, P.hell, [.42, P.mittel], P.schatten); weg(0); g.fill();
    g.save(); weg(0); g.clip(); for (const q of p.slice(0, n)) { g.fillStyle = schein(g, q[0] - q[2] * .3, q[1] - q[2] * .4, 0, q[2] * 1.1, durch(P.hell, .95), [.55, durch(P.hell, .45)], durch(P.hell, 0)); kreis(g, q[0], q[1], q[2] * 1.1); g.fill(); } g.fillStyle = verlauf(g, 0, 78, 0, 106, durch(P.schatten, 0), durch(P.schatten, .8)); g.fillRect(0, 70, 200, 42); g.fillStyle = durch(B.licht, bn === 1 ? .5 : .28); oval(g, 62, 98, 60, 7); g.fill(); g.restore();
    strich(g, 'rgba(255,255,255,.95)', 3.4); for (const q of p.slice(0, 3)) { g.beginPath(); g.arc(q[0], q[1], q[2] - 5, 3.6, 4.6); g.stroke(); } strich(g, durch(P.schatten, .75), 2.4); g.beginPath(); g.arc(p[1][0] + 8, p[1][1] + 12, 9, .3, 2.5); g.stroke(); g.beginPath(); g.arc(p[3][0] - 2, p[3][1] + 13, 8, .4, 2.6); g.stroke();
  });
  /** Gesicht um (0, yy), Augenabstand e. laune: 0 schläft, 1 staunt, 2 lacht, 3 brummt */
  function gesicht(c, e, yy, farbe, laune) {
    c.fillStyle = farbe; strich(c, farbe, 2.6); for (const s of [-1, 1]) { if (laune === 1 || laune === 3) { oval(c, s * e, yy, 3, laune === 3 ? 3.4 : 4.2); c.fill(); } else { c.beginPath(); laune === 2 ? c.arc(s * e, yy + 2, 4.2, Math.PI + .3, T - .3) : c.arc(s * e, yy - 2, 4, .3, Math.PI - .3); c.stroke(); } if (laune === 3) { c.beginPath(); c.moveTo(s * (e - 6), yy - 6); c.lineTo(s * (e + 5), yy - 10); c.stroke(); } }
    c.beginPath(); if (laune === 1) { oval(c, 0, yy + 8, 3, 3.8); c.fill(); } else if (laune === 2) { c.fillStyle = '#e4476c'; c.arc(0, yy + 5, 6, 0, Math.PI); c.closePath(); c.fill(); c.stroke(); } else if (laune === 3) { c.arc(0, yy + 12, 5, Math.PI + .4, T - .4); c.stroke(); } else { c.arc(0, yy + 4, 4.4, .35, Math.PI - .35); c.stroke(); }
    c.fillStyle = 'rgba(255,120,140,.45)'; kreis(c, -e * 1.8, yy + 5, 4.4); c.fill(); kreis(c, e * 1.8, yy + 5, 4.4); c.fill();
  }
  const planetBild = n => S.merke('pl' + n, 240, 160, g => {
    const F2 = [['#ffe9a8', '#ffb347', '#c4622f'], ['#c8fff0', '#4fd0b8', '#1c7f94'], ['#ffd9ea', '#ff7fae', '#a83a86'], ['#e4f6ff', '#7cc4f2', '#3a62b8'], ['#f3e0ff', '#b58af0', '#5c3fa8']][n % 5], ring = n % 5 === 0 || n % 5 === 3, R = 58, X = 120, Y = 80;
    if (ring) { strich(g, durch(F2[0], .55), 10); g.beginPath(); g.ellipse(X, Y, 104, 25, -.2, Math.PI, T); g.stroke(); }
    g.save(); kreis(g, X, Y, R); g.clip(); g.fillStyle = schein(g, X - 22, Y - 26, 4, R * 1.5, F2[0], [.45, F2[1]], F2[2]); g.fillRect(0, 0, 240, 160); const r = saat(n + 4); if (n % 2 === 0) for (let i = 0; i < 6; i++) { g.fillStyle = durch(i % 2 ? F2[2] : F2[0], .3); oval(g, X + r(-20, 20), Y - 50 + i * 20, 80, r(4, 8), -.12); g.fill(); } else for (let i = 0; i < 9; i++) { const x = X + r(-50, 50), y = Y + r(-50, 50), s = r(5, 13); g.fillStyle = durch(F2[2], .32); oval(g, x, y, s, s * .8); g.fill(); g.fillStyle = durch(F2[0], .3); oval(g, x + 1.5, y + 2, s * .8, s * .6); g.fill(); }
    g.fillStyle = schein(g, X - 26, Y - 30, 30, 104, 'rgba(20,10,70,0)', [.62, 'rgba(20,10,70,0)'], 'rgba(20,10,70,.55)'); g.fillRect(0, 0, 240, 160); g.fillStyle = 'rgba(255,255,255,.6)'; oval(g, X - 26, Y - 36, 15, 7, -.6); g.fill(); g.restore();
    if (ring) { strich(g, F2[0], 10); g.beginPath(); g.ellipse(X, Y, 104, 25, -.2, 0, Math.PI); g.stroke(); strich(g, durch(F2[1], .9), 3); g.beginPath(); g.ellipse(X, Y, 104, 25, -.2, 0, Math.PI); g.stroke(); }
  });
  function gesichtBall(c, X, Y, r, f, t, laune = 0) { c.fillStyle = schein(c, X - r * .35, Y - r * .4, r * .1, r * 1.3, f[0], [.5, f[1]], f[2]); kreis(c, X, Y, r); c.fill(); c.save(); c.translate(X, Y); c.scale(r / 26, r / 26); gesicht(c, 8, -2, '#8a4a1c', laune); c.restore(); }
  function heissluft(c, X, Y, s, f) {
    const b = S.merke('hl' + f[0], 160, 220, g => { g.save(); g.beginPath(); g.moveTo(56, 146); g.bezierCurveTo(40, 116, 6, 104, 6, 66); g.bezierCurveTo(6, 24, 42, 4, 80, 4); g.bezierCurveTo(118, 4, 154, 24, 154, 66); g.bezierCurveTo(154, 104, 120, 116, 104, 146); g.closePath(); g.clip(); streifenhuelle(g, f); g.restore(); strich(g, '#7a4a2a', 2); g.beginPath(); g.moveTo(58, 146); g.lineTo(64, 182); g.moveTo(102, 146); g.lineTo(96, 182); g.stroke(); g.fillStyle = verlauf(g, 60, 0, 100, 0, '#d59a58', '#8f5a30'); rund(g, 60, 180, 40, 32, 7); g.fill(); g.fillStyle = '#efc083'; rund(g, 57, 178, 46, 8, 4); g.fill(); });
    c.drawImage(b, X - s * .5, Y - s * .7, s, s * 1.375);
  }
  function streifenhuelle(g, f) { g.fillStyle = f[1]; g.fillRect(0, 0, 160, 160); g.fillStyle = f[0]; for (const k of [0, .42, .8]) { const a = 74 * (1 - k * .98), i = 74 * (1 - Math.min(1, k + .2) * .98); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(80, 0); g.bezierCurveTo(80 + s * a * 1.25, 10, 80 + s * a * 1.3, 100, 80 + s * a * .34, 150); g.lineTo(80 + s * i * .34, 150); g.bezierCurveTo(80 + s * i * 1.3, 100, 80 + s * i * 1.25, 10, 80, 0); g.fill(); } } g.fillStyle = schein(g, 50, 40, 5, 130, 'rgba(255,255,255,.55)', [.4, 'rgba(255,255,255,0)'], 'rgba(40,20,80,.42)'); g.fillRect(0, 0, 160, 160); }
  function luftballon(c, X, Y, r, farbe, kipp, schnur) {
    const b = S.merke('bal' + farbe, 80, 100, g => { g.fillStyle = schein(g, 28, 28, 4, 58, heller(farbe, .6), [.35, farbe], dunkler(farbe, .28)); g.beginPath(); g.moveTo(40, 88); g.bezierCurveTo(10, 70, 4, 50, 4, 38); g.bezierCurveTo(4, 14, 20, 2, 40, 2); g.bezierCurveTo(60, 2, 76, 14, 76, 38); g.bezierCurveTo(76, 50, 70, 70, 40, 88); g.fill(); g.beginPath(); g.moveTo(34, 95); g.lineTo(46, 95); g.lineTo(40, 85); g.fill(); g.fillStyle = 'rgba(255,255,255,.65)'; oval(g, 24, 24, 11, 6, -.8); g.fill(); });
    c.save(); c.translate(X, Y); c.rotate(kipp); strich(c, 'rgba(255,246,230,.9)', 2); c.beginPath(); c.moveTo(0, r * 1.15); c.quadraticCurveTo(kipp * 60, r * 1.15 + schnur * .5, -kipp * 30, r * 1.15 + schnur); c.stroke(); c.drawImage(b, -r, -r * 1.25, r * 2, r * 2.5); c.restore();
  }
  /** Schlossturm, Fuß bei (x,y). */
  function turmbau(g, x, y, b, h, dach, o = {}) {
    const w = o.wand || ['#ffffff', '#f4e4fa', '#c9aee6']; g.fillStyle = verlauf(g, x - b / 2, 0, x + b / 2, 0, ...w); g.fillRect(x - b / 2, y - h, b, h); g.fillStyle = w[1]; rund(g, x - b * .6, y - h - b * .12, b * 1.2, b * .26, b * .06); g.fill(); g.fillStyle = durch(w[2], .8); g.fillRect(x - b * .58, y - h + b * .08, b * 1.16, b * .06);
    g.fillStyle = verlauf(g, x - b * .6, 0, x + b * .6, 0, heller(dach, .35), dach, dunkler(dach, .28)); g.beginPath(); g.moveTo(x - b * .68, y - h - b * .1); g.quadraticCurveTo(x - b * .16, y - h - b * .6, x, y - h - b * (o.spitz || 1.6)); g.quadraticCurveTo(x + b * .16, y - h - b * .6, x + b * .68, y - h - b * .1); g.quadraticCurveTo(x, y - h + b * .08, x - b * .68, y - h - b * .1); g.fill(); g.fillStyle = '#ffd75e'; kreis(g, x, y - h - b * (o.spitz || 1.6), b * .08); g.fill();
    const n = o.fenster ?? Math.max(1, Math.floor(h / b / .9)); for (let i = 0; i < n; i++) { const yy = y - h + b * .42 + i * b * .85, k = b * .15; g.fillStyle = o.licht || '#ffe28a'; g.beginPath(); g.arc(x, yy, k, Math.PI, 0); g.lineTo(x + k, yy + k * 1.7); g.lineTo(x - k, yy + k * 1.7); g.closePath(); g.fill(); strich(g, w[2], b * .035); g.stroke(); }
  }

  /** Freundlicher großer Vogel (Blick nach rechts); g = Höhe des Körpers. */
  function vogel(c, X, Y, g, t, ri, o = {}) {
    const f = o.f || ['#8be3e0', '#36b3bd', '#1b8795'], ruhig = o.sitzt; c.save(); c.translate(X, Y + (ruhig ? 0 : Math.sin(t * 9) * 4)); c.scale(ri, 1); const fl = ruhig ? .32 - Math.max(0, Math.sin(t * 1.1) - .8) * 3.4 : Math.sin(t * 15), s = g / 100; c.scale(s, s); strich(c, '#ff9f3d', 6); c.beginPath(); c.moveTo(-9, 26); c.lineTo(-11, 44); c.moveTo(9, 26); c.lineTo(11, 44); c.stroke();
    const flg = (v, f1, f2) => { c.save(); c.translate(v, -14); c.rotate(-fl * .75 - .1); c.fillStyle = verlauf(c, 0, -10, -70, 16, f1, f2); c.beginPath(); c.moveTo(12, 2); c.bezierCurveTo(-8, -40, -60, -46, -92, -24); c.quadraticCurveTo(-78, -20, -76, -10); c.quadraticCurveTo(-60, -10, -56, 2); c.quadraticCurveTo(-38, 0, -30, 12); c.quadraticCurveTo(-8, 18, 12, 2); c.fill(); c.restore(); };
    if (!ruhig) flg(8, f[2], dunkler(f[2], .25)); c.fillStyle = f[2]; c.beginPath(); c.moveTo(-34, 0); c.lineTo(-68, -12); c.lineTo(-60, 2); c.lineTo(-70, 14); c.lineTo(-34, 14); c.fill();
    c.fillStyle = schein(c, -6, -18, 4, 54, f[0], [.55, f[1]], f[2]); c.beginPath(); c.ellipse(0, 2, 42, 33, 0, 0, T); c.fill(); kreis(c, 32, -20, 24); c.fillStyle = schein(c, 24, -30, 2, 30, heller(f[0], .2), [.6, f[1]], f[2]); c.fill(); c.fillStyle = '#fff6e6'; oval(c, 8, 14, 26, 17); c.fill(); c.fillStyle = '#ffb347'; c.beginPath(); c.moveTo(52, -24); c.quadraticCurveTo(74, -20, 78, -12); c.quadraticCurveTo(64, -8, 51, -12); c.closePath(); c.fill();
    if (o.froh || (t % 3.4) < .14) { strich(c, '#2b2140', 3.4); c.beginPath(); c.arc(38, -22, 6.5, Math.PI + .2, T - .2); c.stroke(); } else { c.fillStyle = '#fff'; kreis(c, 38, -25, 8); c.fill(); c.fillStyle = '#2b2140'; kreis(c, 40.5, -25, 4.8); c.fill(); c.fillStyle = '#fff'; kreis(c, 42, -27, 1.7); c.fill(); } c.fillStyle = 'rgba(255,120,130,.5)'; kreis(c, 33, -11, 5); c.fill(); strich(c, f[2], 5); c.beginPath(); c.moveTo(27, -43); c.quadraticCurveTo(20, -56, 12, -54); c.moveTo(32, -44); c.quadraticCurveTo(30, -58, 23, -61); c.stroke(); flg(-2, f[0], f[2]); c.restore();
  }

  // ---------- Kleine Gäste, die hinterherflattern ----------
  /** Mittelpunkt (X,Y), Größe s in Bildpunkten. */
  function gast(c, art, X, Y, s, t, o = {}) {
    const fl = Math.sin(t * 17 + (o.p || 0)), ruht = o.sitzt; c.save(); c.translate(X, Y); if (o.dreh) c.rotate(o.dreh);
    const fluegel = (f1, f2, y = 0, k = 1) => { for (const r of [-1, 1]) { c.save(); c.translate(r * s * .3, s * y); c.scale(r, 1); c.rotate(ruht ? .5 : -.35 + fl * .6); c.fillStyle = verlauf(c, 0, -s * .1, s * .4 * k, 0, f1, f2); c.beginPath(); c.moveTo(0, s * .06); c.bezierCurveTo(s * .06, -s * .26 * k, s * .36 * k, -s * .3 * k, s * .44 * k, -s * .14 * k); c.bezierCurveTo(s * .4 * k, 0, s * .2 * k, s * .12, 0, s * .06); c.fill(); c.restore(); } };
    if (art === 'kueken') { c.scale(1 + (ruht ? 0 : fl * .1), 1 - (ruht ? 0 : fl * .05)); bm(c, 'front-facing-baby-chick', 0, 0, s); }
    else if (art === 'maus') { if (!ruht) luftballon(c, s * .08, -s * .95, s * .27, ['#ff6b8a', '#4fb0e8', '#ffc233', '#7bcf6a'][(o.n || 0) % 4], Math.sin(t * 2 + (o.p || 0)) * .12, s * .34); bm(c, 'mouse-face', 0, 0, s * .9, ruht ? 0 : Math.sin(t * 3 + (o.p || 0)) * .12); }
    else if (art === 'falter') { c.rotate(.35 + Math.sin(t * 2 + (o.p || 0)) * .15); c.scale(.3 + .7 * Math.abs(Math.sin(t * (ruht ? 3 : 10) + (o.p || 0))), 1); bm(c, 'butterfly', 0, 0, s * .95); }
    else if (art === 'gans' || art === 'mama') { // Gänschen: selbst gemalt, gelb wie echte Gänseküken
      const G2 = art === 'gans' ? ['#fff3b0', '#ffd84f', '#e9a52c'] : ['#ffffff', '#fff2ea', '#dcb0c4']; c.fillStyle = G2[2]; c.beginPath(); c.moveTo(-s * .3, s * .06); c.lineTo(-s * .52, -s * .06); c.lineTo(-s * .34, s * .24); c.fill(); c.strokeStyle = '#ff9f3d'; c.lineWidth = s * .055; c.lineCap = 'round'; c.beginPath(); c.moveTo(-s * .08, s * .34); c.lineTo(-s * .1, s * .47); c.moveTo(s * .08, s * .34); c.lineTo(s * .07, s * .47); c.stroke();
      c.fillStyle = schein(c, -s * .1, 0, s * .04, s * .5, ...G2); oval(c, -s * .03, s * .14, s * .35, s * .25); c.fill(); c.fillStyle = verlauf(c, 0, -s * .4, 0, s * .2, G2[1], G2[1]); c.beginPath(); c.moveTo(s * .04, s * .06); c.quadraticCurveTo(s * .16, -s * .1, s * .07, -s * .28); c.lineTo(s * .32, -s * .22); c.quadraticCurveTo(s * .36, 0, s * .27, s * .16); c.fill(); c.fillStyle = schein(c, s * .12, -s * .36, s * .02, s * .28, ...G2); kreis(c, s * .19, -s * .27, s * .185); c.fill();
      c.fillStyle = '#ff9f3d'; c.beginPath(); c.moveTo(s * .34, -s * .32); c.quadraticCurveTo(s * .5, -s * .28, s * .54, -s * .22); c.quadraticCurveTo(s * .44, -s * .18, s * .33, -s * .2); c.fill(); c.fillStyle = '#2b2140'; kreis(c, s * .25, -s * .31, s * .036); c.fill(); c.fillStyle = 'rgba(255,120,130,.5)'; kreis(c, s * .2, -s * .21, s * .05); c.fill();
      c.save(); c.translate(-s * .02, s * .08); c.rotate(ruht ? .12 : -.5 + fl * .7); c.fillStyle = verlauf(c, 0, 0, -s * .36, 0, heller(G2[1], .35), G2[2]); c.beginPath(); c.moveTo(s * .08, 0); c.bezierCurveTo(0, -s * .16, -s * .22, -s * .16, -s * .4, -s * .04); c.quadraticCurveTo(-s * .2, s * .16, s * .08, 0); c.fill(); c.restore(); }
    else if (art === 'hamster') { bm(c, 'hamster', 0, 0, s * .92, ruht ? 0 : Math.sin(t * 3 + (o.p || 0)) * .1); c.fillStyle = '#ff5a4f'; rund(c, -s * .05, -s * .52, s * .1, s * .14, 2); c.fill(); c.fillStyle = 'rgba(255,246,230,.9)'; oval(c, 0, -s * .54, s * (ruht ? .34 : .16 + .2 * Math.abs(fl)), s * .045); c.fill(); }
    else if (art === 'eule') { fluegel('#b98a62', '#6a4632', 0, 1); bm(c, 'owl', 0, 0, s); }
    else if (art === 'hase') { bm(c, 'rabbit-face', 0, s * .04, s * .8, ruht ? 0 : Math.sin(t * 2.4 + (o.p || 0)) * .14); helm(c, 0, 0, s * .56); }
    else if (art === 'alien') { bm(c, 'alien', 0, -s * .2, s * .62); c.fillStyle = verlauf(c, 0, s * .05, 0, s * .4, '#f4f0ff', '#8d86c8'); oval(c, 0, s * .2, s * .52, s * .17); c.fill(); for (let i = -1; i <= 1; i++) { c.fillStyle = ['#ffe07a', '#ff8ab5', '#7fe3d0'][(i + 1 + (t * 4 | 0)) % 3]; kreis(c, i * s * .26, s * .23, s * .05); c.fill(); } }
    else if (art === 'stern') { c.rotate(Math.sin(t * 2.2 + (o.p || 0)) * .2); c.drawImage(S.fleck('#ffe58a'), -s * .8, -s * .8, s * 1.6, s * 1.6); c.drawImage(sternkind(), -s * .5, -s * .5, s, s); }
    if (o.hut) { c.fillStyle = o.hut; c.beginPath(); c.moveTo(-s * .15, -s * .38); c.lineTo(s * .02, -s * .78); c.lineTo(s * .17, -s * .38); c.fill(); c.fillStyle = '#fff6e6'; kreis(c, s * .02, -s * .78, s * .06); c.fill(); }
    c.restore();
  }
  const sternkind = () => S.merke('gstern', 100, 100, g => { sternpfad(g, 50, 54, 47); g.fillStyle = '#ef8f2a'; g.fill(); sternpfad(g, 50, 51, 45); g.fillStyle = verlauf(g, 20, 8, 80, 96, '#fff8d6', [.4, '#ffd34d'], '#ffa62e'); g.fill(); g.save(); g.translate(50, 50); g.scale(1.5, 1.5); gesicht(g, 7, -1, '#8a4a1c', 1); g.restore(); });
  function helm(c, X, Y, r) { c.fillStyle = 'rgba(190,230,255,.2)'; kreis(c, X, Y, r); c.fill(); strich(c, 'rgba(235,246,255,.85)', Math.max(1.5, r * .06)); c.stroke(); strich(c, 'rgba(255,255,255,.9)', r * .12); c.beginPath(); c.arc(X, Y, r * .76, 3.5, 4.3); c.stroke(); }

  // ---------- Die zehn Ziele ----------
  // hinten/vorn(c, t, q): q = Sekunden seit der Ankunft (0 = noch nicht da). platz = Standort der Figur, gast(i,t,q) = Plätze der Gäste, steig(q) = Abheben.
  const bildE = (c, n, x, y) => { const b = M[n]; if (b) c.drawImage(b, x, y, b.B, b.H); };
  const laub = (g, p, f) => { const z = saat(41), s = (farbe, dx, dy, k) => { g.fillStyle = farbe; g.beginPath(); for (const q of p) { g.moveTo(q[0] + dx + q[2] * k, q[1] + dy); g.arc(q[0] + dx, q[1] + dy, q[2] * k, 0, T); } g.fill(); }; s(f[2], 0, 0, 1); s(f[1], -5, -8, .86); for (const q of p) for (let i = 0; i < 12; i++) { const a = z(T), R = Math.sqrt(z()) * q[2] * .8; g.fillStyle = durch(z() < .5 ? f[0] : heller(f[0], .3), .55); oval(g, q[0] - 8 + Math.cos(a) * R, q[1] - 12 + Math.sin(a) * R * .8, z(3, 9), z(2, 6), a); g.fill(); } };
  const steg = n => n('steg', 640, 130, g => stegwolke(g, 640, 130));
  const ZIELE = {
    1: { // Vogelnest auf dem höchsten Baum
      bauen(n) {
        n('baum', 720, 900, g => {
          g.translate(360, 60); g.fillStyle = verlauf(g, -70, 0, 80, 0, '#c08a5c', [.4, '#96613f'], '#5c3a34'); g.beginPath(); g.moveTo(-46, 40); g.quadraticCurveTo(-50, 400, -84, 840); g.lineTo(92, 840); g.quadraticCurveTo(54, 400, 48, 40); g.fill(); const r = saat(4); for (let i = 0; i < 60; i++) { strich(g, i % 2 ? 'rgba(60,30,30,.3)' : 'rgba(255,220,170,.25)', r(2, 5)); const x = r(-46, 46), y = r(120, 800); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + r(-6, 6), y + 20, x + r(-4, 4), y + r(30, 70)); g.stroke(); }
          for (const [x, y, a] of [[-40, 330, -1], [44, 470, 1]]) { strich(g, '#96613f', 20); kurve(g, x, y, x + a * 70, y - 16, x + a * 120, y - 66); g.stroke(); laub(g, [[x + a * 130, y - 80, 44], [x + a * 172, y - 64, 34], [x + a * 96, y - 104, 32]], ['#c4ea74', '#66bd5c', '#33895a']); }
          laub(g, [[-250, 90, 70], [-190, 40, 74], [-110, 20, 78], [-20, 34, 80], [80, 20, 78], [170, 38, 76], [250, 92, 68], [-180, 130, 78], [-70, 130, 90], [60, 134, 88], [170, 134, 78], [-110, 200, 60], [20, 212, 66], [120, 196, 56]], ['#c9ee78', '#68c05e', '#33895a']);
          g.globalCompositeOperation = 'destination-in'; g.fillStyle = verlauf(g, 0, -60, 0, 840, '#000', [.72, '#000'], 'rgba(0,0,0,0)'); g.fillRect(-360, -60, 720, 900); g.globalCompositeOperation = 'source-over';
        });
        n('nestH', 330, 90, g => { g.fillStyle = '#5a3a2c'; oval(g, 165, 50, 146, 34); g.fill(); zweige(g, 165, 50, 150, 36, 0, 90, 1); });
        n('nestV', 360, 140, g => { g.fillStyle = verlauf(g, 0, 20, 0, 130, '#c99258', [.5, '#9c6a40'], '#6a4430'); g.beginPath(); g.moveTo(26, 48); g.quadraticCurveTo(180, 100, 334, 48); g.quadraticCurveTo(320, 128, 180, 132); g.quadraticCurveTo(40, 128, 26, 48); g.fill(); zweige(g, 180, 62, 158, 56, 1, 190, 2); for (let i = 0; i <= 26; i++) { const q = i / 26, x = 24 + q * 312, y = 44 + Math.sin(q * Math.PI) * 29; strich(g, ['#e0b078', '#c08a52', '#a06e42', '#d9a066'][i % 4], 4.6); g.beginPath(); g.moveTo(x - 19, y + ((i * 7) % 5) - 2 - Math.cos(q * Math.PI) * 5); g.quadraticCurveTo(x, y - 3, x + 19, y + ((i * 5) % 5) - 2 + Math.cos(q * Math.PI) * 5); g.stroke(); } for (const [x, y, f] of [[70, 70, '#7ac968'], [250, 86, '#ff9fc0'], [160, 100, '#ffd75e'], [300, 62, '#7ac968']]) { g.fillStyle = f; oval(g, x, y, 13, 6, -.5); g.fill(); } });
      },
      platz: [-34, 2], gast: i => [[62, -14], [112, -6], [-104, -8], [20, -30]][i],
      hinten(c, t, q) { bildE(c, 'baum', -360, -40); bildE(c, 'nestH', -165, -52); vogel(c, 196, -66 - (q > 0 ? Math.abs(Math.sin(q * 6)) * 16 : 0), 118, t, -1, { sitzt: !(q > 0 && q < 2.2), froh: q > 0, f: ['#ffd0a0', '#ff8f5c', '#d9553f'] }); if (!q) for (let i = 0; i < 2; i++) { const e = (t * .5 + i * .5) % 1; c.globalAlpha = Math.sin(e * Math.PI); herzpfad(c, 150 - i * 20, -130 - e * 46, 9); c.fillStyle = '#ff6b8a'; c.fill(); } c.globalAlpha = 1; },
      vorn(c) { bildE(c, 'nestV', -180, -52); }
    },
    2: { // Heißluftballon
      bauen(n) {
        n('huelle', 340, 340, g => { g.translate(10, 6); g.scale(2, 2); g.save(); g.beginPath(); g.moveTo(56, 150); g.bezierCurveTo(40, 116, 6, 104, 6, 66); g.bezierCurveTo(6, 24, 42, 4, 80, 4); g.bezierCurveTo(118, 4, 154, 24, 154, 66); g.bezierCurveTo(154, 104, 120, 116, 104, 150); g.closePath(); g.clip(); streifenhuelle(g, ['#ff6b5e', '#fff3d9']); g.fillStyle = '#ffc233'; g.fillRect(0, 60, 160, 16); g.fillStyle = '#fff6e6'; for (let i = 0; i < 9; i++) { sternpfad(g, 12 + i * 17.4, 68.5, 5.4); g.fill(); } g.fillStyle = schein(g, 50, 40, 5, 130, 'rgba(255,255,255,.35)', [.4, 'rgba(255,255,255,0)'], 'rgba(40,20,80,.3)'); g.fillRect(0, 0, 160, 160); g.restore(); });
        n('korb', 170, 90, g => { g.fillStyle = verlauf(g, 10, 0, 160, 0, '#e3ab68', '#96603a'); rund(g, 14, 12, 142, 74, 18); g.fill(); strich(g, 'rgba(90,50,30,.35)', 3); for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) { g.beginPath(); g.moveTo(20 + x * 15, 24 + y * 13 + (x % 2) * 5); g.lineTo(32 + x * 15, 24 + y * 13 + (x % 2) * 5); g.stroke(); } g.fillStyle = verlauf(g, 0, 4, 0, 22, '#f7cf94', '#c08a50'); rund(g, 6, 4, 158, 18, 9); g.fill(); }); steg(n);
      },
      platz: [0, -16], gast: i => [[52, -58], [-54, -58], [-24, -112], [34, -108]][i], steig: q => q < 1.3 ? 0 : (q - 1.3) ** 2 * 30 / (1 + (q - 1.3) * .32),
      hinten(c, t, q) { bildE(c, 'steg', -320, -26); c.save(); this.fahrt(c, t, q); strich(c, '#8a5a38', 4); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 46, -186); c.lineTo(s * 72, -58); c.stroke(); } const fl = 1 + Math.sin(t * 20) * .12 + (q > 1 ? .5 : 0); c.drawImage(S.fleck('#ffd35e'), -44, -196, 88, 70 * fl); bildE(c, 'huelle', -170, -496); c.restore(); },
      vorn(c, t, q) { c.save(); this.fahrt(c, t, q); bildE(c, 'korb', -85, -72); c.restore(); wimpel(c, -250, 0, t); wimpel(c, 250, 0, t + 1); },
      fahrt(c, t, q) { c.translate(0, -(this.steig(q) || 0)); c.rotate(Math.sin(t * .9) * .025); }
    },
    3: { // Regenbogentor
      bauen(n) {
        n('tor', 620, 460, g => { g.translate(310, 420); g.fillStyle = schein(g, 0, -110, 10, 190, 'rgba(255,255,240,1)', [.5, 'rgba(255,246,196,.8)'], 'rgba(255,240,180,0)'); g.fillRect(-300, -400, 600, 420); ['#ff6b6b', '#ff9f4f', '#ffd84f', '#7ad67a', '#5fb8f5', '#9d86f0'].forEach((f, i) => { strich(g, f, 17); g.lineCap = 'butt'; g.beginPath(); g.ellipse(0, -40, 226 - i * 16, 292 - i * 16, 0, Math.PI, T); g.stroke(); }); strich(g, 'rgba(255,255,255,.55)', 5); g.beginPath(); g.ellipse(0, -40, 230, 296, 0, Math.PI * 1.08, Math.PI * 1.45); g.stroke(); });
        n('fuss', 200, 130, g => wolkenfuss(g, 200, 130)); steg(n); n('fluegel', 130, 260, g => { g.fillStyle = verlauf(g, 0, 0, 130, 0, '#ffe9a0', '#f2b43f'); g.beginPath(); g.moveTo(4, 256); g.lineTo(4, 110); g.quadraticCurveTo(20, 20, 126, 4); g.lineTo(126, 256); g.closePath(); g.fill(); strich(g, '#fff6d8', 6); g.stroke(); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(26 + i * 26, 250); g.lineTo(26 + i * 26, 96 - i * 22); g.stroke(); } g.fillStyle = '#ff7f9f'; herzpfad(g, 78, 150, 17); g.fill(); });
      },
      platz: [0, 0], gast: (i, t) => [Math.cos(t * 1.6 + i * 1.7) * 120, -120 - Math.sin(t * 2.1 + i * 1.7) * 60],
      hinten(c, t, q) { bildE(c, 'steg', -320, -26); bildE(c, 'tor', -310, -420); const auf = K.sanft(klemme((q - .3) / 1.1, 0, 1)); for (const s of [-1, 1]) { c.save(); c.scale(s, 1); c.translate(-130, -256); c.scale(1 - auf * .82, 1); bildE(c, 'fluegel', 0, 0); c.restore(); } if (auf > 0) { c.save(); c.translate(0, -110); c.rotate(t * .3); for (let i = 0; i < 10; i++) { c.rotate(T / 10); c.fillStyle = `rgba(255,250,210,${.28 * auf})`; c.beginPath(); c.moveTo(0, 0); c.lineTo(-22, -260); c.lineTo(22, -260); c.fill(); } c.restore(); } },
      vorn(c) { bildE(c, 'fuss', -310, -92); c.save(); c.scale(-1, 1); bildE(c, 'fuss', -310, -92); c.restore(); }
    },
    4: { // Gänsemama
      bauen(n) {
        steg(n); n('gans', 340, 240, g => {
          g.translate(150, 130); g.fillStyle = verlauf(g, -100, -20, -160, 20, '#fffaf2', '#e6c9d6'); g.beginPath(); g.moveTo(-80, -26); g.quadraticCurveTo(-130, -40, -146, -18); g.quadraticCurveTo(-128, -4, -138, 14); g.quadraticCurveTo(-100, 26, -70, 20); g.fill();
          g.fillStyle = schein(g, -20, -50, 10, 150, '#ffffff', [.5, '#fff2ea'], '#dcb0c4'); g.beginPath(); g.moveTo(-100, 4); g.bezierCurveTo(-90, -60, 20, -66, 70, -30); g.bezierCurveTo(100, -8, 90, 58, 0, 62); g.bezierCurveTo(-60, 64, -104, 44, -100, 4); g.fill();
          g.fillStyle = verlauf(g, 50, 0, 130, 0, '#ffffff', '#f3d6dc'); g.beginPath(); g.moveTo(36, -30); g.bezierCurveTo(84, -40, 74, -84, 92, -104); g.bezierCurveTo(108, -124, 146, -112, 140, -84); g.bezierCurveTo(134, -62, 118, -66, 116, -44); g.bezierCurveTo(114, -10, 100, 22, 66, 34); g.fill();
          g.fillStyle = '#ff9f3d'; g.beginPath(); g.moveTo(138, -96); g.quadraticCurveTo(168, -92, 180, -80); g.quadraticCurveTo(160, -72, 136, -78); g.fill(); g.fillStyle = 'rgba(150,60,20,.5)'; g.fillRect(140, -85, 34, 2.5); g.fillStyle = '#2b2140'; kreis(g, 122, -97, 5.6); g.fill(); g.fillStyle = '#fff'; kreis(g, 124, -99, 2); g.fill(); g.fillStyle = 'rgba(255,120,130,.5)'; kreis(g, 116, -84, 7); g.fill();
          strich(g, '#4fb0b8', 17); g.beginPath(); g.moveTo(84, -52); g.quadraticCurveTo(100, -44, 120, -52); g.stroke(); strich(g, '#fff6e6', 3); g.beginPath(); g.moveTo(92, -55); g.lineTo(96, -42); g.moveTo(106, -54); g.lineTo(110, -43); g.stroke();
        });
      },
      platz: [16, -100], gast: (i, t, q) => q > 1.6 ? [-150 - (i % 3) * 66, -60 + (i % 2 ? -1 : 1) * (50 + (i >> 1) * 56) + Math.sin(t * 3 + i) * 8] : [[-190, -30], [-250, -30], [190, -30], [240, -30]][i], steig: q => q < 1.6 ? 0 : (q - 1.6) ** 2 * 60 / (1 + (q - 1.6) * .5),
      hinten(c, t, q) { bildE(c, 'steg', -320, -26); c.save(); this.fahrt(c, t, q); this.schwinge(c, t, q, 1); if (q <= 1.6) { strich(c, '#ff9f3d', 8); c.beginPath(); c.moveTo(-16, -18); c.lineTo(-16, 2); c.lineTo(0, 2); c.moveTo(20, -18); c.lineTo(20, 2); c.lineTo(36, 2); c.stroke(); } bildE(c, 'gans', -150, -196); c.restore(); if (!q && t % 4 < 1.6) { c.globalAlpha = Math.sin((t % 4) / 1.6 * Math.PI); bm(c, 'musical-note', 180, -190 - (t % 4) * 20, 40, .2); c.globalAlpha = 1; } },
      schwinge(c, t, q, hint) { const f = Math.sin(t * 6); c.save(); c.translate(-14, -92); c.rotate(q > 1.2 ? -f * .55 * (hint ? .8 : 1) : .16); c.scale(1, q > 1.2 ? 1 : .8); c.fillStyle = verlauf(c, 0, 0, -150, 0, hint ? '#ecd2dc' : '#ffffff', hint ? '#c99ab8' : '#f0ccd8'); c.beginPath(); c.moveTo(34, 8); c.bezierCurveTo(-10, -50, -90, -60, -160, -30); c.quadraticCurveTo(-140, -22, -142, -8); c.quadraticCurveTo(-116, -8, -112, 8); c.quadraticCurveTo(-84, 6, -78, 22); c.quadraticCurveTo(-20, 36, 34, 8); c.fill(); c.restore(); },
      vorn(c, t, q) { c.save(); this.fahrt(c, t, q); this.schwinge(c, t, q, 0); c.restore(); }, fahrt(c, t, q) { c.translate(0, -(this.steig(q) || 0) + (q > 1.6 ? Math.sin(t * 6) * 5 : 0)); }
    },
    5: { // Luftschiff
      bauen(n) {
        steg(n); n('schiff', 600, 270, g => {
          g.translate(300, 130); g.fillStyle = verlauf(g, 0, -90, 0, 90, '#5fc4c4', '#1b8f9c', '#125f78'); for (const y of [-96, 96]) { g.beginPath(); g.moveTo(-190, y * .25); g.quadraticCurveTo(-240, y * .95, -286, y); g.quadraticCurveTo(-268, y * .4, -272, 0); g.lineTo(-190, 0); g.fill(); }
          g.save(); g.beginPath(); g.moveTo(-270, 0); g.bezierCurveTo(-200, -104, -60, -120, 60, -116); g.bezierCurveTo(200, -110, 290, -60, 290, 0); g.bezierCurveTo(290, 60, 200, 110, 60, 116); g.bezierCurveTo(-60, 120, -200, 104, -270, 0); g.clip(); g.fillStyle = '#fff1d2'; g.fillRect(-300, -130, 600, 260); g.fillStyle = '#ff7a5c'; for (const y of [-92, -26, 44]) { g.beginPath(); g.moveTo(-300, y * .1); g.bezierCurveTo(-160, y * 1.05, 160, y * 1.15, 300, y * .2); g.lineTo(300, (y + 34) * .2); g.bezierCurveTo(160, (y + 34) * 1.15, -160, (y + 34) * 1.05, -300, (y + 34) * .1); g.fill(); } g.fillStyle = verlauf(g, 0, -120, 0, 120, 'rgba(255,255,255,.6)', [.35, 'rgba(255,255,255,0)'], [.6, 'rgba(90,30,100,0)'], 'rgba(90,30,100,.5)'); g.fillRect(-300, -130, 600, 260); g.restore();
          g.fillStyle = '#ffc233'; kreis(g, 20, -4, 40); g.fill(); g.fillStyle = '#fff6e6'; sternpfad(g, 20, -2, 30); g.fill();
        });
        n('gondel', 330, 130, g => { g.translate(150, 8); g.fillStyle = verlauf(g, 0, 0, 0, 100, '#b5714a', '#6e4038'); g.beginPath(); g.moveTo(-130, 6); g.lineTo(40, 6); g.lineTo(40, 48); g.lineTo(168, 48); g.quadraticCurveTo(160, 104, 110, 106); g.lineTo(-96, 106); g.quadraticCurveTo(-138, 84, -130, 6); g.fill(); g.fillStyle = '#efc083'; rund(g, -138, 0, 186, 12, 6); g.fill(); rund(g, 34, 42, 144, 11, 5); g.fill(); for (let i = 0; i < 4; i++) { g.fillStyle = schein(g, -100 + i * 38, 44, 2, 30, 'rgba(255,232,150,.8)', 'rgba(255,220,120,0)'); kreis(g, -100 + i * 38, 44, 30); g.fill(); g.fillStyle = '#ffe58a'; kreis(g, -100 + i * 38, 44, 13); g.fill(); strich(g, '#efc083', 4); g.stroke(); } });
      },
      platz: [96, -34], gast: i => [[36, -128], [-40, -128], [150, -80], [-90, -126]][i], steig: q => q < 1.5 ? 0 : (q - 1.5) ** 2 * 26 / (1 + (q - 1.5) * .3),
      hinten(c, t, q) {
        bildE(c, 'steg', -320, -26); c.save(); this.fahrt(c, t, q); strich(c, '#7a4a3c', 4); c.beginPath(); for (const x of [-120, 30, 160]) { c.moveTo(x, -196); c.lineTo(x * .95, x > 100 ? -58 : -104); } c.stroke(); bildE(c, 'schiff', -300, -404); c.save(); c.translate(-150, -60); c.scale(.25 + .75 * Math.abs(Math.sin(t * (q > 1 ? 30 : 9))), 1); c.fillStyle = '#ffd98a'; oval(c, 0, -26, 8, 28); c.fill(); oval(c, 0, 26, 8, 28); c.fill(); c.restore(); c.fillStyle = '#7a4a3c'; kreis(c, -146, -60, 8); c.fill();
        bm(c, 'bear', -92, -128 + Math.sin(t * 2) * 2, 58); c.fillStyle = '#2f5f9c'; oval(c, -92, -154, 25, 9); c.fill(); rund(c, -112, -172, 40, 18, 8); c.fill(); c.fillStyle = '#ffd75e'; kreis(c, -92, -162, 4); c.fill(); c.restore();
      },
      vorn(c, t, q) { c.save(); this.fahrt(c, t, q); bildE(c, 'gondel', -150, -110); c.restore(); }, fahrt(c, t, q) { c.translate(0, -(this.steig(q) || 0) + Math.sin(t * 1.1) * 4); }
    },
    6: { // Sternwarte
      bauen(n) {
        n('gipfel', 760, 420, g => { g.translate(380, 40); g.fillStyle = verlauf(g, -300, 0, 320, 0, '#a487c8', [.45, '#7a62ad'], '#463a86'); g.beginPath(); g.moveTo(-370, 380); g.lineTo(-300, 190); g.lineTo(-262, 60); g.lineTo(-210, 4); g.lineTo(230, 4); g.lineTo(272, 70); g.lineTo(312, 200); g.lineTo(376, 380); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.moveTo(-262, 62); g.lineTo(-210, 0); g.lineTo(230, 0); g.lineTo(272, 72); g.lineTo(230, 44); g.lineTo(190, 78); g.lineTo(130, 40); g.lineTo(70, 74); g.lineTo(10, 38); g.lineTo(-60, 80); g.lineTo(-120, 40); g.lineTo(-190, 76); g.closePath(); g.fill(); g.globalCompositeOperation = 'destination-in'; g.fillStyle = verlauf(g, 0, 0, 0, 380, '#000', [.5, '#000'], 'rgba(0,0,0,0)'); g.fillRect(-380, -40, 760, 420); });
        n('haus', 250, 150, g => { g.fillStyle = verlauf(g, 20, 0, 230, 0, '#fffdf8', '#e6dcf2', '#9d8cc8'); rund(g, 22, 22, 206, 126, 6); g.fill(); g.fillStyle = '#c9b8e4'; g.fillRect(14, 16, 222, 12); for (const x of [58, 192]) { g.fillStyle = schein(g, x, 80, 4, 44, 'rgba(255,224,130,.7)', 'rgba(255,224,130,0)'); kreis(g, x, 80, 44); g.fill(); g.fillStyle = '#ffe28a'; g.beginPath(); g.arc(x, 76, 15, Math.PI, 0); g.lineTo(x + 15, 104); g.lineTo(x - 15, 104); g.fill(); } g.fillStyle = '#7a4f8c'; g.beginPath(); g.arc(125, 92, 22, Math.PI, 0); g.lineTo(147, 148); g.lineTo(103, 148); g.fill(); sternpfad(g, 125, 98, 10); g.fillStyle = '#ffd75e'; g.fill(); });
        n('kuppel', 250, 130, g => { g.fillStyle = schein(g, 86, 40, 8, 180, '#d8f2f2', [.4, '#6fc0cc'], '#2c6c96'); g.beginPath(); g.arc(125, 124, 114, Math.PI, 0); g.fill(); strich(g, 'rgba(255,255,255,.35)', 3); for (const k of [-.7, .7]) { g.beginPath(); g.ellipse(125, 124, 114 * Math.abs(k), 114, 0, k < 0 ? Math.PI : Math.PI * 1.5, k < 0 ? Math.PI * 1.5 : T); g.stroke(); } });
      },
      platz: [-120, 0], gast: i => [[-196, -22], [-56, -22], [40, -160], [170, -160]][i],
      hinten(c, t, q) {
        bildE(c, 'gipfel', -380, -40); const auf = K.sanft(klemme((q - .4) / 1, 0, 1)); if (auf > 0) { c.save(); c.translate(106, -190); c.rotate(-.75 + Math.sin(t * .5) * .06); c.fillStyle = verlauf(c, 0, -20, 0, 20, '#fff6e6', '#c9a86a', '#8a6238'); const l = 130 * auf; rund(c, -10, -20, l, 40, 8); c.fill(); c.fillStyle = '#6a4a8c'; rund(c, l - 22, -26, 20, 52, 5); c.fill(); c.fillStyle = '#bff0ff'; oval(c, l - 2, 0, 6, 23); c.fill(); c.restore(); }
        bildE(c, 'kuppel', -19, -272); if (auf > 0) { c.save(); c.beginPath(); c.arc(106, -148, 114, Math.PI, T); c.clip(); c.fillStyle = '#2b2a6e'; c.beginPath(); c.moveTo(96, -148); c.lineTo(140 - 20 * auf, -280); c.lineTo(140 + 60 * auf, -262); c.lineTo(126, -148); c.fill(); c.restore(); } bildE(c, 'haus', -19, -150);
        if (auf > .6) { const s = [[-250, -330], [-196, -352], [-146, -334], [-98, -318], [-90, -262], [-30, -270], [-24, -322]]; strich(c, 'rgba(255,240,190,.8)', 2.5); c.beginPath(); s.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineTo(-98, -318); c.stroke(); s.forEach((p, i) => { const r = 11 + Math.sin(t * 4 + i) * 2.5; c.drawImage(S.form('funke', '#fff3b8'), p[0] - r, p[1] - r, r * 2, r * 2); }); } bm(c, 'telescope', -34, -36, 74);
      },
      vorn() { }
    },
    7: { // Mond
      bauen(n) { n('mond', 900, 420, g => { const r = saat(8); g.translate(450, 14); g.fillStyle = schein(g, -120, 40, 20, 700, '#fffdf0', [.3, '#f3e4b8'], [.6, '#c9b08c'], '#8a7490'); kreis(g, 0, 720, 720); g.fill(); g.save(); kreis(g, 0, 720, 720); g.clip(); for (let i = 0; i < 17; i++) { const x = r(-400, 400), y = r(46, 330), s = r(16, 52); g.fillStyle = 'rgba(140,110,90,.35)'; oval(g, x, y, s, s * .4); g.fill(); g.fillStyle = 'rgba(255,250,225,.6)'; oval(g, x + 2, y + s * .13, s * .86, s * .3); g.fill(); g.fillStyle = 'rgba(200,172,130,.7)'; oval(g, x + 1, y + s * .05, s * .8, s * .27); g.fill(); } g.restore(); g.globalCompositeOperation = 'destination-in'; g.fillStyle = verlauf(g, 0, 0, 0, 400, '#000', [.5, '#000'], 'rgba(0,0,0,0)'); g.fillRect(-450, -14, 900, 420); }); },
      platz: [-40, 0], gast: (i, t) => [[70, 130, -130, 180][i], -26 - Math.abs(Math.sin(t * 1.5 + i)) * 60],
      hinten(c, t, q) {
        c.drawImage(S.fleck('#9fd8ff'), -90, -435, 420, 420); bm(c, 'globe-showing-europe-africa', 120, -240, 170, Math.sin(t * .2) * .08); bildE(c, 'mond', -450, -14); bm(c, 'rocket', -210, -40, 130, -.78); c.fillStyle = 'rgba(80,60,90,.3)'; oval(c, -210, 26, 60, 9); c.fill(); const h = q > 0 ? K.feder(klemme(q / 1.1, 0, 1)) : 0; strich(c, '#f6f0ff', 6); c.beginPath(); c.moveTo(20, 6); c.lineTo(20, -128); c.stroke();
        if (h > 0) { const y = -40 - 84 * h, wv = k => Math.sin(t * 5 + k) * 5; c.fillStyle = '#ff5a4f'; c.beginPath(); c.moveTo(22, y); c.quadraticCurveTo(56, y - 8 + wv(0), 98, y + wv(1)); c.lineTo(98, y + 52 + wv(1)); c.quadraticCurveTo(56, y + 46 + wv(0), 22, y + 52); c.fill(); sternpfad(c, 60, y + 26 + wv(.5), 17); c.fillStyle = '#ffe07a'; c.fill(); }
      },
      vorn() { }
    },
    8: { // Raumstation
      bauen(n) {
        n('station', 720, 480, g => {
          g.translate(360, 330); strich(g, '#b9b2e6', 44); g.beginPath(); g.ellipse(0, -150, 236, 66, 0, 0, T); g.stroke(); strich(g, '#f1edff', 30); g.beginPath(); g.ellipse(0, -154, 236, 66, 0, 0, T); g.stroke(); for (let i = 0; i < 26; i++) { const a = i / 26 * T; g.fillStyle = ['#ffe07a', '#7fe3f0', '#ff9fc8'][i % 3]; oval(g, Math.cos(a) * 236, -152 + Math.sin(a) * 66, 8, 6); g.fill(); }
          g.fillStyle = verlauf(g, -30, 0, 30, 0, '#e4e0fa', '#8f86cc', '#5d549e'); rund(g, -30, -210, 60, 210, 14); g.fill(); g.fillStyle = '#ff7a8a'; g.fillRect(-30, -176, 60, 14); g.fillStyle = '#ffd35e'; g.fillRect(-30, -60, 60, 12);
          g.fillStyle = 'rgba(170,235,255,.35)'; g.beginPath(); g.arc(0, -206, 92, Math.PI, 0); g.fill(); strich(g, 'rgba(235,250,255,.9)', 5); g.stroke(); g.fillStyle = '#6cc494'; oval(g, 0, -208, 90, 14); g.fill(); tanne(g, -40, -206, 60, { hell: '#a8ecc0', mittel: '#4fb08a', dunkel: '#2f7f74', licht: 0 }); laubbaum(g, 34, -204, 66, { seed: 4 }); strich(g, 'rgba(255,255,255,.85)', 7); g.beginPath(); g.arc(0, -206, 78, 3.6, 4.3); g.stroke(); g.fillStyle = verlauf(g, 0, -206, 0, -186, '#f1edff', '#a49bd8'); rund(g, -104, -206, 208, 20, 10); g.fill();
          strich(g, '#d9d2f2', 5); g.beginPath(); g.moveTo(0, -298); g.lineTo(0, -326); g.stroke(); g.fillStyle = '#ff5a6f'; kreis(g, 0, -326, 7); g.fill(); g.fillStyle = verlauf(g, 0, -10, 0, 60, '#f7f3ff', '#a49bd8', '#5d549e'); g.beginPath(); g.moveTo(-320, 0); g.lineTo(320, 0); g.quadraticCurveTo(300, 46, 180, 58); g.lineTo(-180, 58); g.quadraticCurveTo(-300, 46, -320, 0); g.fill(); g.fillStyle = '#ffd35e'; for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(-316 + i * 40, 0); g.lineTo(-298 + i * 40, 0); g.lineTo(-308 + i * 40, 13); g.lineTo(-326 + i * 40, 13); g.fill(); }
        });
      },
      platz: [-110, 0], gast: i => [[80, -30], [150, -30], [-190, -30], [220, -34]][i],
      hinten(c, t, q) { bildE(c, 'station', -360, -330); for (let i = 0; i < 12; i++) { const an = q > 0 ? (Math.floor(t * 9) + i) % 3 === 0 : (Math.floor(t * 2) + i) % 6 === 0; if (an) c.drawImage(S.fleck(['#ffe07a', '#7fe3f0', '#ff9fc8'][i % 3]), -296 + i * 52, 6, 36, 36); } bm(c, 'robot', 0, -40 - (q > 0 ? Math.abs(Math.sin(q * 7)) * 18 : 0), 78, Math.sin(t * 3) * .08); },
      vorn() { }
    },
    9: { // Sternenkarussell
      bauen(n) {
        n('sockel', 560, 120, g => { g.translate(280, 24); g.fillStyle = verlauf(g, -260, 0, 260, 0, '#ff9ac0', '#d85a9c', '#7a3f9c'); g.beginPath(); g.ellipse(0, 26, 262, 48, 0, 0, T); g.fill(); g.fillStyle = verlauf(g, -260, 0, 260, 0, '#fff3d0', '#ffd98a', '#d99a5c'); g.beginPath(); g.ellipse(0, 4, 262, 46, 0, 0, T); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; oval(g, -40, 0, 180, 28); g.fill(); for (let i = 0; i < 17; i++) { const a = Math.PI * (i + .5) / 17; g.fillStyle = i % 2 ? '#fff6e6' : '#ffd75e'; kreis(g, Math.cos(a) * 262, 16 + Math.sin(a) * 48, 7); g.fill(); } });
        n('dach', 600, 230, g => { g.translate(300, 150); const n2 = 12; g.save(); g.beginPath(); g.moveTo(0, -140); g.quadraticCurveTo(90, -60, 286, 0); g.quadraticCurveTo(0, 76, -286, 0); g.quadraticCurveTo(-90, -60, 0, -140); g.clip(); for (let i = 0; i < n2; i++) { const a = Math.PI * i / n2, b = Math.PI * (i + 1) / n2; g.fillStyle = i % 2 ? '#fff3dc' : '#ff7f9f'; g.beginPath(); g.moveTo(0, -142); g.lineTo(-Math.cos(a) * 310, 50 * Math.sin(a) + 6); g.lineTo(-Math.cos(b) * 310, 50 * Math.sin(b) + 6); g.fill(); } g.fillStyle = verlauf(g, -280, 0, 280, 0, 'rgba(255,255,255,.4)', [.4, 'rgba(255,255,255,0)'], 'rgba(60,20,90,.45)'); g.fillRect(-300, -150, 600, 230); g.restore(); for (let i = 0; i < 13; i++) { const a = Math.PI * (i + .5) / 13, x = -Math.cos(a) * 280, y = Math.sin(a) * 36; g.fillStyle = i % 2 ? '#9d86f0' : '#ffc233'; g.beginPath(); g.arc(x, y + 4, 23, 0, Math.PI); g.fill(); g.fillStyle = '#fff6e6'; kreis(g, x, y + 16, 5); g.fill(); } });
      },
      platz: [0, -46], gast: (i, t) => [Math.cos(t * 1.1 + i * 1.6) * 250, -300 - Math.sin(t * 2.2 + i * 1.6) * 40],
      ort(i, t, q) { const a = i / 6 * T + t * (q > 0 ? .7 : .3) + Math.PI / 2; return [Math.cos(a) * 190, Math.sin(a), Math.sin(t * 2.4 + i * 1.7) * 10]; },
      pferd(c, i, t, q) { const [x, z, y] = this.ort(i, t, q), s = 96 * (1 + z * .16), Y = 4 + z * 26 + y; strich(c, '#ffe29a', 6); c.beginPath(); c.moveTo(x, -190 + z * 20); c.lineTo(x, 6 + z * 26); c.stroke(); bm(c, 'carousel-horse', x, Y - s * .62, s, 0, -1, 1); },
      hinten(c, t, q) { bildE(c, 'sockel', -280, -28); c.fillStyle = verlauf(c, -30, 0, 30, 0, '#ffe9a8', '#e09a4f'); c.fillRect(-20, -220, 40, 220); for (let i = 0; i < 6; i++) if (this.ort(i, t, q)[1] < 0) this.pferd(c, i, t, q); },
      vorn(c, t, q) { for (let i = 0; i < 6; i++) if (this.ort(i, t, q)[1] >= 0) this.pferd(c, i, t, q); bildE(c, 'dach', -300, -350); c.drawImage(S.fleck('#ffe58a'), -70, -410, 140, 140); sternpfad(c, 0, -340, 30 + Math.sin(t * 3) * 3); c.fillStyle = '#ffd34d'; c.fill(); for (let i = 0; i < 13; i++) { const a = Math.PI * (i + .5) / 13; if ((i + (t * (q > 0 ? 8 : 3) | 0)) % 3) continue; c.drawImage(S.fleck('#fff2b0'), -Math.cos(a) * 280 - 18, -186 + Math.sin(a) * 36 - 18, 36, 36); } }
    },
    10: { // Wolkenschloss
      bauen(n) {
        n('steg', 760, 160, g => stegwolke(g, 760, 160)); n('schloss', 680, 560, g => {
          g.translate(340, 540); const W2 = ['#ffffff', '#fbeaf9', '#cfaee8'], tu = (x, y, b, h, f, o) => turmbau(g, x, y, b, h, f, { wand: W2, ...o }); tu(-196, 0, 74, 210, '#8f7bf0'); tu(196, 0, 74, 230, '#8f7bf0'); tu(-84, -110, 60, 230, '#ff8ab5'); tu(92, -110, 56, 200, '#ff8ab5'); tu(2, -120, 84, 250, '#6fa8f5', { spitz: 1.5 });
          g.fillStyle = verlauf(g, -170, 0, 170, 0, '#ffffff', '#f8e6f8', '#d4b4ea'); g.fillRect(-166, -176, 332, 176); for (let i = 0; i < 9; i++) { g.fillStyle = '#fbeffc'; rund(g, -170 + i * 38, -200, 26, 30, 4); g.fill(); } g.fillStyle = 'rgba(180,140,215,.5)'; g.fillRect(-166, -172, 332, 7); tu(-272, 0, 54, 120, '#ffb54f'); tu(272, 0, 54, 134, '#ffb54f');
          for (const x of [-120, 120]) { g.fillStyle = '#ffe28a'; g.beginPath(); g.arc(x, -112, 17, Math.PI, 0); g.lineTo(x + 17, -78); g.lineTo(x - 17, -78); g.fill(); strich(g, '#cfaee8', 4); g.stroke(); } g.fillStyle = '#c9a0e4'; g.beginPath(); g.arc(0, -92, 66, Math.PI, 0); g.lineTo(66, 0); g.lineTo(-66, 0); g.fill(); g.fillStyle = schein(g, 0, -30, 6, 100, '#fffbe0', [.5, '#ffdf8a'], '#f0a054'); g.beginPath(); g.arc(0, -90, 54, Math.PI, 0); g.lineTo(54, 0); g.lineTo(-54, 0); g.fill(); sternpfad(g, 0, -176, 21); g.fillStyle = '#ffd34d'; g.fill();
        });
      },
      platz: [-6, 0], gast: i => [[92, -24], [146, -24], [-104, -24], [-156, -24]][i],
      hinten(c, t, q) {
        bildE(c, 'steg', -380, -30); bildE(c, 'schloss', -340, -536); for (const [x, y, f] of [[-196, -330, '#ff8ab5'], [196, -350, '#ff8ab5'], [-84, -438, '#8f7bf0'], [92, -402, '#8f7bf0']]) fahne(c, x, y, f, t); strich(c, '#fff6e6', 3); kurve(c, -196, -212, -90, -160, 0, -196, 90, -160, 196, -230); c.stroke();
        for (let i = 0; i < 12; i++) { const p = (i + .5) / 12, x = misch(-196, 196, p), y = -200 + Math.abs(Math.sin(p * T)) * 22 - (p > .5 ? (p - .5) * 34 : 0); c.fillStyle = ['#ff7f9f', '#ffd35e', '#7fd6c8', '#9d86f0'][i % 4]; c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x + 9, y); c.lineTo(x + Math.sin(t * 3 + i) * 3, y + 19); c.fill(); }
        [['fox', -230], ['rabbit-face', 214], ['bear', 276], ['owl', -286]].forEach(([b, x], i) => bm(c, b, x, -30 - Math.abs(Math.sin(t * (q > 0 ? 6 : 2.4) + i)) * (q > 0 ? 22 : 6), 60)); bm(c, 'birthday-cake', 60, -34, 78);
      },
      vorn() { }
    }
  };
  function fahne(c, x, y, f, t) { strich(c, '#fff6e6', 3); c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x, y - 34); c.stroke(); c.fillStyle = f; c.beginPath(); c.moveTo(x, y - 34); c.quadraticCurveTo(x + 16, y - 38 + Math.sin(t * 5 + x) * 5, x + 34, y - 24 + Math.sin(t * 5 + x + 1) * 4); c.quadraticCurveTo(x + 16, y - 20, x, y - 14); c.fill(); }
  function wimpel(c, x, y, t) { strich(c, '#a86a3c', 6); c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x, y - 90); c.stroke(); c.fillStyle = '#ff5a4f'; c.beginPath(); c.moveTo(x + 2, y - 90); c.quadraticCurveTo(x + 24, y - 96 + Math.sin(t * 5) * 6, x + 52, y - 74 + Math.sin(t * 5 + 1) * 5); c.lineTo(x + 2, y - 58); c.fill(); }
  function stegwolke(g, b, h) { const P = B.wolke, r = saat(9), p = []; for (let i = 0; i < 11; i++) { const q = (i + .5) / 11; p.push([30 + (b - 60) * q, 58 + r(-5, 5) - Math.sin(q * Math.PI) * 6, 30 + Math.sin(q * Math.PI) * 10]); } for (let i = 0; i < 9; i++) { const q = (i + .5) / 9; p.push([70 + (b - 140) * q, 84 + Math.sin(q * Math.PI) * 10, 22 + Math.sin(q * Math.PI) * 10]); } g.save(); g.beginPath(); for (const q of p) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], q[2], 0, T); } g.fillStyle = verlauf(g, 0, 16, 0, h, P.hell, [.4, P.mittel], P.schatten); g.fill(); g.clip(); for (const q of p.slice(0, 11)) { g.fillStyle = schein(g, q[0] - 8, q[1] - 14, 0, q[2] * 1.1, durch(P.hell, .95), durch(P.hell, 0)); kreis(g, q[0], q[1], q[2] * 1.1); g.fill(); } g.restore(); }
  function wolkenfuss(g, b, h) { const P = B.wolke; g.fillStyle = verlauf(g, 0, 10, 0, h, P.hell, [.5, P.mittel], P.schatten); g.beginPath(); for (const [x, y, r] of [[40, 86, 30], [78, 60, 36], [120, 54, 38], [160, 84, 32], [100, 92, 34]]) { g.moveTo(x + r, y); g.arc(x, y, r, 0, T); } g.fill(); }
  function zweige(g, X, Y, a, b, unten, n, seed) { const r = saat(seed * 13); for (let i = 0; i < n; i++) { const w = unten ? r(.12, Math.PI - .12) : r(T), k = r(.82, 1.06), x = X + Math.cos(w) * a * k, y = Y + Math.sin(w) * b * k * (unten ? r(.2, 1) : 1); strich(g, aus(r, ['#e0b078', '#c08a52', '#8f6040', '#d9a066', '#74503a']), r(2.5, 5)); g.beginPath(); g.moveTo(x - r(14, 30), y + r(-7, 7)); g.quadraticCurveTo(x, y + r(-8, 4), x + r(14, 30), y + r(-7, 7)); g.stroke(); } }
  return { B, bauen, hinten, F, antippen, wolke, gesicht, planetBild, gesichtBall, heissluft, luftballon, vogel, gast, helm, ziel: ZIELE[stufe], sichel, fernY };
}
