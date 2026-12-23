// Gemeinsame Helfer der kleinen Belohnungsspiele: Bühne, Uhr, Anzeige, Teilchen, Klang, Zeichenbausteine.
export const T = Math.PI * 2;
export const FARBE = { tinte: '#2b2140', mohn: '#ff5a4f', sonne: '#ffc233', aprikose: '#ffb27a', wiese: '#5bb85a', tanne: '#1f7a5c', himmel: '#9fdcf2', see: '#1b8f9c', beere: '#c2356e', creme: '#fff6e6' };
const SCHRIFT = "'Grandstander','Grandstander Variable',sans-serif";
export const klemme = (x, a, b) => x < a ? a : x > b ? b : x;
export const misch = (a, b, t) => a + (b - a) * t;
export const zufall = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const wahl = l => l[Math.random() * l.length | 0];
export const mische = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Fester Zufall für Kulissen, damit sie beim Drehen des Tablets gleich bleiben. */
export function saat(n) { let a = n >>> 0 || 1; const f = (x, y) => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; const r = ((t ^ t >>> 14) >>> 0) / 4294967296; return x === undefined ? r : y === undefined ? r * x : x + r * (y - x); }; return f; }
export const E = {
  raus: t => 1 - (1 - t) ** 3, rein: t => t * t * t, sanft: t => t * t * (3 - 2 * t),
  feder: t => t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.cos(t * T * 1.15) * Math.exp(-5.2 * t),
  ueber: t => { const s = 1.9; t -= 1; return t * t * ((s + 1) * t + s) + 1; }
};
const hexzahl = h => { const n = parseInt(h.slice(1), 16); return h.length === 4 ? [(n >> 8 & 15) * 17, (n >> 4 & 15) * 17, (n & 15) * 17] : [n >> 16, n >> 8 & 255, n & 255]; };
export const mischfarbe = (a, b, t) => { const x = hexzahl(a), y = hexzahl(b); return '#' + x.map((v, i) => Math.round(misch(v, y[i], t)).toString(16).padStart(2, '0')).join(''); };
export const durch = (h, a) => { const x = hexzahl(h); return `rgba(${x[0]},${x[1]},${x[2]},${a})`; };
export const heller = (h, t) => mischfarbe(h, '#ffffff', t), dunkler = (h, t) => mischfarbe(h, '#1a1138', t);

let sammel = null; // Ebenen, die beim nächsten Größenwechsel wieder freigegeben werden (iPads haben wenig Bildspeicher)
const frei = l => { for (const k of l) k.width = k.height = 0; };
/** Vorgerenderte Ebene in CSS-Maßen. */
export function ebene(b, h, dpr, male) {
  const k = document.createElement('canvas'); k.width = Math.max(1, Math.ceil(b * dpr)); k.height = Math.max(1, Math.ceil(h * dpr)); k.b = b; k.h = h; sammel?.push(k);
  const c = k.getContext('2d'); c.scale(dpr, dpr); male(c, b, h); return k;
}
export function verlauf(c, x0, y0, x1, y1, ...stufen) { const g = c.createLinearGradient(x0, y0, x1, y1); stufen.forEach((s, i) => Array.isArray(s) ? g.addColorStop(s[0], s[1]) : g.addColorStop(i / (stufen.length - 1), s)); return g; }
export function schein(c, x, y, r0, r1, ...stufen) { const g = c.createRadialGradient(x, y, r0, x, y, r1); stufen.forEach((s, i) => Array.isArray(s) ? g.addColorStop(s[0], s[1]) : g.addColorStop(i / (stufen.length - 1), s)); return g; }
export function rund(c, x, y, b, h, r) { r = Math.min(r, b / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + b, y, x + b, y + h, r); c.arcTo(x + b, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + b, y, r); c.closePath(); }
export function kreis(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, T); }
export function oval(c, x, y, a, b, w = 0) { c.beginPath(); c.ellipse(x, y, a, b, w, 0, T); }
/** Weich gerundeter Stern als Pfad. */
export function sternpfad(c, x, y, r, zacken = 5, innen = .52, dreh = -Math.PI / 2, weich = .34) {
  const n = zacken * 2, p = []; for (let i = 0; i < n; i++) { const q = i % 2 ? r * innen : r, a = dreh + i * T / n; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
  c.beginPath(); for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], d = p[(i + 1) % n], k = i % 2 ? weich * .5 : weich; const x1 = misch(b[0], a[0], k), y1 = misch(b[1], a[1], k), x2 = misch(b[0], d[0], k), y2 = misch(b[1], d[1], k); i ? c.lineTo(x1, y1) : c.moveTo(x1, y1); c.quadraticCurveTo(b[0], b[1], x2, y2); } c.closePath();
}
export function herzpfad(c, x, y, r) { c.beginPath(); c.moveTo(x, y + r * .9); c.bezierCurveTo(x - r * 1.5, y - r * .1, x - r * .95, y - r * 1.15, x, y - r * .4); c.bezierCurveTo(x + r * .95, y - r * 1.15, x + r * 1.5, y - r * .1, x, y + r * .9); c.closePath(); }
/** Hügellinie als Funktion x → y. */
export function linie(seed, hoehe, laenge) { const z = saat(seed), a = z(T), b = z(T), d = z(T); return x => hoehe * (.55 * Math.sin(x / laenge * T + a) + .3 * Math.sin(x / laenge * T * 2.13 + b) + .15 * Math.sin(x / laenge * T * 4.7 + d)); }
/** Wie linie, aber nach breite Pixeln nahtlos wiederholbar. */
export function kachellinie(seed, hoehe, breite, wellen = 2) { const z = saat(seed), a = z(T), b = z(T), d = z(T), k = T / breite; return x => hoehe * (.55 * Math.sin(x * k * wellen + a) + .3 * Math.sin(x * k * (wellen * 2 + 1) + b) + .15 * Math.sin(x * k * (wellen * 4 + 1) + d)); }
export function flaeche(c, b, h, y, schritt = 8) { c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= b + schritt; x += schritt) c.lineTo(x, y(x)); c.lineTo(b + schritt, h); c.closePath(); }

// ---------- Bausteine der Landschaft ----------
/** Fichte mit geschwungenen Etagen; Licht von oben links. */
export function tanne(c, x, y, h, o = {}) {
  const { hell = '#4fae7b', mittel = '#1f7a5c', dunkel = '#12493f', stamm = '#6b4530', schnee = 0, etagen = 4, licht = 1 } = o, b = h * (o.breit || .5);
  c.save(); c.translate(x, y); c.fillStyle = stamm; rund(c, -h * .035, -h * .14, h * .07, h * .15, h * .02); c.fill();
  for (let i = 0; i < etagen; i++) {
    const q = i / (etagen - 1), u = -h * .08 - q * h * .56, breite = b * (1 - q * .66), hoch = h * (.4 - q * .07), s = u - hoch, z = 5;
    c.beginPath(); c.moveTo(0, s); c.bezierCurveTo(-breite * .1, s + hoch * .45, -breite * .3, u - hoch * .22, -breite * .5, u - hoch * .03);
    for (let k = 0; k < z; k++) { const x0 = -breite * .5 + breite * k / z, x1 = x0 + breite / z, tief = hoch * (.1 + .06 * Math.sin(Math.PI * (k + .5) / z)); c.quadraticCurveTo((x0 + x1) / 2 - breite * .02, u + tief, x1, u - hoch * .03 + (k === z - 1 ? 0 : hoch * .04)); }
    c.bezierCurveTo(breite * .3, u - hoch * .22, breite * .1, s + hoch * .45, 0, s); c.closePath();
    c.fillStyle = verlauf(c, -breite * .5, s, breite * .45, u, hell, [.42, mittel], [1, dunkel]); c.fill();
    if (i < etagen - 1) { c.save(); c.clip(); c.fillStyle = durch(dunkel, .38); oval(c, breite * .04, s + hoch * .3, breite * .32, hoch * .22); c.fill(); c.restore(); }
    if (licht) { c.lineCap = 'round'; const m = h > 150 ? 13 : 7; for (let k = 0; k < m; k++) { const q2 = (k + .5) / m * 2 - 1, r = Math.abs(q2), xx = q2 * breite * .43, yy = u - hoch * (.05 + .1 * (1 - r)) - (k % 2) * hoch * .12, l = hoch * .13; c.strokeStyle = q2 < .1 ? durch(heller(hell, .3), .5) : durch(dunkler(dunkel, .3), .4); c.lineWidth = Math.max(.7, h * .007); c.beginPath(); c.moveTo(xx * .9, yy - l); c.quadraticCurveTo(xx * .95, yy - l * .3, xx + q2 * l * .5, yy); c.stroke(); } }
    if (schnee) {
      c.fillStyle = verlauf(c, -breite * .5, s, breite * .5, u, '#ffffff', '#e8f3ff', '#b9d0ee'); c.beginPath(); c.moveTo(0, s - h * .012); c.bezierCurveTo(-breite * .1, s + hoch * .4, -breite * .34, u - hoch * .3, -breite * .53, u - hoch * .05);
      c.quadraticCurveTo(-breite * .42, u + hoch * .03, -breite * .33, u - hoch * .13); c.quadraticCurveTo(-breite * .22, u - hoch * .02, -breite * .14, u - hoch * .24); c.quadraticCurveTo(-breite * .02, u - hoch * .1, breite * .05, u - hoch * .32); c.quadraticCurveTo(breite * .14, u - hoch * .16, breite * .2, u - hoch * .24); c.quadraticCurveTo(breite * .34, u - hoch * .02, breite * .5, u - hoch * .05); c.bezierCurveTo(breite * .3, u - hoch * .28, breite * .1, s + hoch * .4, 0, s - h * .012); c.fill();
    }
  }
  c.restore();
}
/** Laubbaum aus vielen Blätterballen. */
export function laubbaum(c, x, y, h, o = {}) {
  const { hell = '#a4dc6b', mittel = '#5bb85a', dunkel = '#2f8a55', stamm = '#8a5a3c', seed = 1, kahl = 0, schnee = 0 } = o, z = saat(seed * 977 + 5), sb = h * .055;
  c.save(); c.translate(x, y); c.strokeStyle = verlauf(c, -sb, 0, sb, 0, heller(stamm, .22), dunkler(stamm, .3)); c.lineCap = 'round'; c.lineJoin = 'round';
  const ast = (x0, y0, x1, y1, d) => { c.lineWidth = d; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(misch(x0, x1, .3), misch(y0, y1, .7), x1, y1); c.stroke(); };
  if (kahl) {
    const zweige = []; const wachs = (x0, y0, w, l, d, n) => { const x1 = x0 + Math.sin(w) * l, y1 = y0 - Math.cos(w) * l, k = z(-.12, .12) * l; c.lineWidth = d; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + k, (y0 + y1) / 2, x1, y1); c.stroke(); if (Math.abs(w) > .45 && d > h * .008) zweige.push([x0, y0 - d * .45, (x0 + x1) / 2 + k, (y0 + y1) / 2 - d * .45, x1, y1 - d * .4, d]); if (n) { const m = n > 3 ? 3 : 2; for (let i = 0; i < m; i++) wachs(x1, y1, w * .7 + (i - (m - 1) / 2) * z(.62, .95) + z(-.12, .12), l * z(.66, .82), d * .64, n - 1); } };
    c.beginPath(); c.moveTo(-sb * 1.3, 0); c.quadraticCurveTo(-sb * .6, -h * .06, -sb * .5, -h * .2); c.lineTo(sb * .5, -h * .2); c.quadraticCurveTo(sb * .6, -h * .06, sb * 1.4, 0); c.fillStyle = c.strokeStyle; c.fill(); wachs(0, -h * .16, z(-.06, .06), h * .24, sb, 4);
    if (schnee) { c.strokeStyle = '#ffffff'; for (const q of zweige) { c.lineWidth = q[6] * .5; c.beginPath(); c.moveTo(q[0], q[1]); c.quadraticCurveTo(q[2], q[3], q[4], q[5]); c.stroke(); } } c.restore(); return;
  }
  c.fillStyle = c.strokeStyle; c.beginPath(); c.moveTo(-sb * 1.5, 0); c.quadraticCurveTo(-sb * .6, -h * .1, -sb * .55, -h * .42); c.lineTo(sb * .55, -h * .42); c.quadraticCurveTo(sb * .6, -h * .1, sb * 1.6, 0); c.closePath(); c.fill();
  for (let i = 0; i < 4; i++) { const s = i % 2 ? 1 : -1, y0 = -h * (.3 + .035 * i), l = h * z(.18, .32) * (1 - i * .05); ast(0, y0, s * l * z(.6, 1), y0 - l * z(.7, 1.1), sb * (.75 - i * .055)); }
  const p = []; for (let i = 0; i < 15; i++) { const a = i / 15 * T, r = i < 11 ? 1 : .35; p.push([Math.cos(a) * h * .27 * r, -h * .66 + Math.sin(a) * h * .2 * r, h * z(.1, .15)]); }
  const schicht = (farbe, dx, dy, k) => { c.fillStyle = farbe; c.beginPath(); for (const q of p) { c.moveTo(q[0] + dx + q[2] * k, q[1] + dy); c.arc(q[0] + dx, q[1] + dy, q[2] * k, 0, T); } c.fill(); };
  schicht(dunkel, 0, 0, 1.05); c.fillStyle = dunkel; oval(c, 0, -h * .66, h * .28, h * .22); c.fill();
  c.save(); c.beginPath(); for (const q of p) { c.moveTo(q[0] + q[2] * 1.05, q[1]); c.arc(q[0], q[1], q[2] * 1.05, 0, T); } c.ellipse(0, -h * .66, h * .28, h * .22, 0, 0, T); c.clip();
  schicht(mittel, -h * .035, -h * .045, 1); c.fillStyle = mittel; oval(c, -h * .04, -h * .7, h * .24, h * .18); c.fill();
  for (let i = 0; i < 26; i++) { const a = z(T), r = Math.sqrt(z()) * h * .27, bx = Math.cos(a) * r - h * .07, by = -h * .72 + Math.sin(a) * r * .72; c.fillStyle = durch(i % 3 ? hell : heller(hell, .3), by < -h * .7 && bx < h * .06 ? .8 : .26); kreis(c, bx, by, h * z(.018, .05)); c.fill(); }
  c.restore(); if (schnee) { c.fillStyle = '#fff'; oval(c, -h * .03, -h * .87, h * .2, h * .06); c.fill(); } c.restore();
}
/** Bergkette mit Schneekappen und Licht-/Schattenseite. */
export function berge(c, b, y, h, seed, o = {}) {
  const { licht = '#b7c6ea', schatten = '#8496cc', schneeL = '#ffffff', schneeS = '#d5dff5', dunst = '#ffffff', anzahl = 5, schnee = .42, dunstTiefe = .75 } = o, z = saat(seed), l = [];
  for (let i = 0; i < anzahl; i++) l.push({ x: b * (i + .5 + z(-.28, .28)) / anzahl, h: h * z(.55, 1), b: b / anzahl * z(1.15, 1.6) }); l.sort((p, q) => q.h - p.h);
  for (const g of l) {
    const L = [[g.x - g.b, y]], R = [[g.x + g.b, y]], n = 6; for (let i = 1; i < n; i++) { const q = i / n; L.push([g.x - g.b * (1 - q) ** 1.12 + z(-1, 1) * g.b * .05, y - g.h * (q ** 1.08) + z(-1, 1) * g.h * .03]); R.push([g.x + g.b * (1 - q) ** 1.12 + z(-1, 1) * g.b * .05, y - g.h * (q ** 1.12) + z(-1, 1) * g.h * .03]); }
    const s = [g.x, y - g.h], grat = [s]; for (let i = 1; i <= 7; i++) grat.push([g.x + g.b * (.03 + .035 * i) * (i % 2 ? 1 : .45), y - g.h * (1 - i / 7)]);
    const weg = (p, q) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (const a of p) c.lineTo(a[0], a[1]); for (const a of q) c.lineTo(a[0], a[1]); c.closePath(); };
    c.lineJoin = 'round'; c.fillStyle = verlauf(c, 0, y - g.h, 0, y, licht, mischfarbe(licht, dunst, dunstTiefe)); weg([...L, s], [...grat]); c.fill();
    c.fillStyle = verlauf(c, 0, y - g.h, 0, y, schatten, mischfarbe(schatten, dunst, dunstTiefe)); weg([...R, s], [...grat]); c.fill();
    if (schnee) {
      const u = y - g.h * (1 - schnee), auf = (p, yy) => { for (let i = 0; i < p.length - 1; i++) if (p[i][1] >= yy && p[i + 1][1] <= yy) { const q = (p[i][1] - yy) / (p[i][1] - p[i + 1][1] || 1); return misch(p[i][0], p[i + 1][0], q); } return g.x; };
      const LL = [...L, s], RR = [...R, s], gx = g.x + g.b * .06; let xl = auf(LL, u), xr = auf(RR, u);
      c.fillStyle = schneeL; c.beginPath(); c.moveTo(s[0], s[1]); for (let i = LL.length - 2; i > 0; i--) if (LL[i][1] < u) c.lineTo(LL[i][0], LL[i][1]); c.lineTo(xl, u); const k = 5; for (let i = 1; i <= k; i++) c.lineTo(misch(xl, gx, (i - .5) / k), u + (i % 2 ? .1 : -.05) * g.h), c.lineTo(misch(xl, gx, i / k), u - g.h * .03 * (i % 2 ? -1 : 1.6)); for (let i = 3; i >= 0; i--) c.lineTo(grat[i][0], Math.min(grat[i][1], u)); c.closePath(); c.fill();
      c.fillStyle = schneeS; c.beginPath(); c.moveTo(s[0], s[1]); for (let i = RR.length - 2; i > 0; i--) if (RR[i][1] < u) c.lineTo(RR[i][0], RR[i][1]); c.lineTo(xr, u); for (let i = 1; i <= 4; i++) c.lineTo(misch(xr, gx, (i - .5) / 4), u + (i % 2 ? .09 : .02) * g.h), c.lineTo(misch(xr, gx, i / 4), u - g.h * .05); for (let i = 3; i >= 0; i--) c.lineTo(grat[i][0], Math.min(grat[i][1], u)); c.closePath(); c.fill();
    }
  }
}
/** Bauschige Wolke als fertiges Bild. */
export function wolkenbild(b, h, dpr, seed, o = {}) {
  const { hell = '#ffffff', mittel = '#eef6ff', schatten = '#b9d3f0', rand = null } = o;
  return ebene(b, h, dpr, c => {
    const z = saat(seed), n = Math.max(4, Math.round(b / h * 2.6)), p = []; const m = h * .1;
    for (let i = 0; i < n; i++) { const q = (i + .5) / n, bogen = Math.sin(Math.PI * q) ** .75, r = h * (.15 + .17 * bogen) * z(.88, 1.08); p.push([m + r + (b - 2 * m - 2 * r) * q, h * .8 - r * .62 - bogen * h * .2 * z(.7, 1.05), r]); }
    for (let i = 0; i < n; i++) { const q = (i + .5) / n, r = h * .17; p.push([m + r + (b - 2 * m - 2 * r) * q, h * .92 - r, r]); }
    const weg = (k, dx = 0, dy = 0) => { c.beginPath(); for (const q of p) { c.moveTo(q[0] + dx + q[2] * k, q[1] + dy); c.arc(q[0] + dx, q[1] + dy, q[2] * k, 0, T); } };
    if (rand) { c.fillStyle = rand; weg(1.07); c.fill(); }
    c.fillStyle = verlauf(c, 0, h * .1, 0, h * .95, hell, mittel, schatten); weg(1); c.fill(); c.save(); weg(1); c.clip();
    for (const q of p.slice(0, n)) { c.fillStyle = schein(c, q[0] - q[2] * .3, q[1] - q[2] * .35, 0, q[2] * 1.05, durch(hell, .85), [.55, durch(hell, .4)], durch(hell, 0)); kreis(c, q[0], q[1], q[2] * 1.1); c.fill(); }
    c.fillStyle = verlauf(c, 0, h * .62, 0, h * .95, durch(schatten, 0), durch(schatten, .75)); c.fillRect(0, h * .6, b, h * .4);
    c.restore();
  });
}
/** Alpenhaus. */
export function haus(c, x, y, b, o = {}) {
  const { licht = 0, holz = '#a9683c', putz = '#fff3df', dach = '#8b3f35', schnee = 0, blumen = '#ff5a4f', seed = 1 } = o, h = b * .78; c.save(); c.translate(x, y);
  c.fillStyle = verlauf(c, -b * .4, 0, b * .4, 0, putz, dunkler(putz, .2)); rund(c, -b * .4, -h * .48, b * .8, h * .48, b * .02); c.fill();
  c.fillStyle = verlauf(c, -b * .4, 0, b * .4, 0, heller(holz, .12), dunkler(holz, .3)); c.beginPath(); c.moveTo(-b * .42, -h * .46); c.lineTo(-b * .42, -h * .66); c.lineTo(0, -h * 1.06); c.lineTo(b * .42, -h * .66); c.lineTo(b * .42, -h * .46); c.closePath(); c.fill();
  c.strokeStyle = durch('#3a2020', .22); c.lineWidth = b * .008; for (let i = 0; i < 5; i++) { const yy = -h * (.52 + i * .085), q = Math.min(b * .42, (h * 1.06 + yy) / h * b * 1.05); c.beginPath(); c.moveTo(-q, yy); c.lineTo(q, yy); c.stroke(); }
  c.fillStyle = dunkler(dach, .1); rund(c, b * .17, -h * 1.12, b * .1, h * .3, b * .01); c.fill();
  c.strokeStyle = dach; c.lineWidth = b * .085; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-b * .54, -h * .6); c.lineTo(0, -h * 1.12); c.lineTo(b * .54, -h * .6); c.stroke();
  c.strokeStyle = schnee ? '#ffffff' : heller(dach, .28); c.lineWidth = b * (schnee ? .06 : .02); c.beginPath(); c.moveTo(-b * .54, -h * (schnee ? .64 : .63)); c.lineTo(0, -h * (schnee ? 1.17 : 1.155)); if (schnee) c.lineTo(b * .54, -h * .64); c.stroke();
  const glas = licht ? '#ffd872' : '#8fcbe6', fenster = (fx, fy, fb, fh) => { if (licht) { c.fillStyle = schein(c, fx, fy, 0, fb * 1.7, durch('#ffcf6b', .5), durch('#ffcf6b', 0)); kreis(c, fx, fy, fb * 1.7); c.fill(); } c.fillStyle = '#fffaf0'; rund(c, fx - fb * .6, fy - fh * .6, fb * 1.2, fh * 1.2, fb * .12); c.fill(); c.fillStyle = verlauf(c, fx - fb * .5, fy - fh * .5, fx + fb * .5, fy + fh * .5, heller(glas, .45), glas); rund(c, fx - fb * .48, fy - fh * .48, fb * .96, fh * .96, fb * .08); c.fill(); c.fillStyle = '#fffaf0'; c.fillRect(fx - fb * .05, fy - fh * .5, fb * .1, fh); c.fillRect(fx - fb * .5, fy - fh * .05, fb, fh * .1); c.fillStyle = '#3f8f6b'; rund(c, fx - fb * .92, fy - fh * .55, fb * .3, fh * 1.1, fb * .06); c.fill(); rund(c, fx + fb * .62, fy - fh * .55, fb * .3, fh * 1.1, fb * .06); c.fill(); };
  fenster(-b * .2, -h * .62, b * .11, h * .15); fenster(b * .2, -h * .62, b * .11, h * .15); fenster(-b * .22, -h * .24, b * .12, h * .17); fenster(b * .22, -h * .24, b * .12, h * .17);
  c.fillStyle = dunkler(holz, .25); rund(c, -b * .07, -h * .32, b * .14, h * .32, b * .06); c.fill(); herzpfad(c, 0, -h * .2, b * .018); c.fillStyle = licht ? '#ffd872' : '#fff3df'; c.fill();
  c.fillStyle = heller(holz, .1); rund(c, -b * .46, -h * .5, b * .92, h * .1, b * .012); c.fill(); c.fillStyle = dunkler(holz, .3); for (let i = 0; i < 13; i++) c.fillRect(-b * .44 + i * b * .0715, -h * .485, b * .01, h * .07);
  const z = saat(seed); for (let i = 0; i < 16; i++) { c.fillStyle = i % 3 ? blumen : '#4d9a57'; kreis(c, -b * .43 + i * b * .057, -h * .5 + z(-1, 1) * b * .008, b * .02); c.fill(); }
  c.restore();
}
/** Grasbüschel entlang einer Linie. */
export function gras(c, b, y, hoehe, dichte, farben, seed = 3) {
  const z = saat(seed); c.lineCap = 'round'; for (let x = 0; x < b; x += dichte * z(.6, 1.4)) { const h = hoehe * z(.5, 1), n = 3 + z(3) | 0, yy = y(x) + 3; for (let i = 0; i < n; i++) { const w = (i - n / 2) * hoehe * .16; c.strokeStyle = farben[z(farben.length) | 0]; c.lineWidth = Math.max(1, hoehe * .1); c.beginPath(); c.moveTo(x + w * .4, yy); c.quadraticCurveTo(x + w * .5, yy - h * .6, x + w * 1.5 + z(-2, 2), yy - h * z(.8, 1)); c.stroke(); } }
}

// ---------- Klang ----------
const STUMM = { an: false, jetzt: () => 0, ton() {}, musik() {}, musikAus() {}, still() {}, stopp() {}, rausch() {} };
function klangwerk(api) {
  const A = api.audio, W = api.toene, stumm = { ...STUMM, note() {}, schlag() {}, leiter() {}, akkord() {}, staerke() {}, tempo() {}, beat: () => 0 }; if (!A || !W) return stumm;
  const ART = { zupf: ['harfe', 1.5], glocke: ['glocken', 1.1], floete: ['querfloete', 1.6], bass: ['cellozupf', 1.8], holz: ['marimba', 1.6], vibra: ['vibraphon', 1.4], pizz: ['zupf', 1.6], klari: ['klarinette', 1.6] }; let lied = null, still = false, aus = false;
  const rein = wann => Math.max(0, (wann || 0) - A.currentTime);
  const K = {
    an: true, jetzt: () => A.currentTime,
    /** Einzelton (MIDI). art: zupf (Harfe) | glocke | floete | bass | holz (Marimba) | vibra | pizz | klari. Tonhöhe absolut; zur Musik passend über leiter()/akkord(). */
    ton(m, { art = 'zupf', laut = .2, wann = 0, lang = 1, pan = 0 } = {}) { if (aus || still) return; const [i, f] = ART[art] || ART.zupf; W.note(i, m, { in: rein(wann), dauer: .55 * lang, laut: Math.min(1, laut * f * 1.6), pan, fest: true }); },
    note(i, m, o = {}) { if (!aus && !still) W.note(i, m, o); }, schlag(n, o = {}) { if (!aus && !still) W.schlag(n, o); },
    /** Stufe n der fünftönigen Leiter in der Tonart des laufenden Stücks (n = 0 … 12), klingt immer schön zur Musik. */
    leiter(n, { art = 'zupf', laut = .3, wann = 0, lang = 1, okt = 0, pan = 0 } = {}) { if (aus || still) return; const L = [0, 2, 4, 7, 9]; n = Math.max(0, Math.min(14, n | 0)); K.ton(72 + W.tonart - (W.tonart > 6 ? 12 : 0) + L[n % 5] + 12 * Math.floor(n / 5) + 12 * okt, { art, laut, wann, lang, pan }); },
    akkord(art = 'zupf', laut = .3) { [0, 2, 3, 5].forEach((n, i) => K.leiter(n, { art, laut, wann: A.currentTime + i * .05 })); },
    /** Musikstück aus src/core/stuecke.js: name = Kennung */
    musik(name) { if (typeof name !== 'string') return; lied?.stopp(.3); lied = api.musikstueck(name, { ein: .6 }); lied.staerke(0); }, musikAus(z = 1) { lied?.stopp(z); lied = null; }, staerke(x) { lied?.staerke(x); }, tempo(x) { lied?.tempo(x); }, beat: () => lied?.beat() ?? 0,
    still(b) { still = !!b; lied?.pause(still); }, stopp() { aus = true; lied?.stopp(.25); lied = null; },
    rausch(d = .2, o = {}) { if (!aus && !still) W.rausch(typeof d === 'number' ? d : .2, typeof d === 'object' ? d : o); },
  }; return K;
}

// ---------- Teilchen ----------
class Teilchen {
  constructor(n) { this.p = Array.from({ length: n }, () => ({ an: false })); this.i = 0; }
  neu(x, y, bild, o) { const p = this.p[this.i]; this.i = (this.i + 1) % this.p.length; p.an = true; p.x = x; p.y = y; p.bild = bild; p.vx = o.vx || 0; p.vy = o.vy || 0; p.g = o.g || 0; p.luft = o.luft ?? .6; p.t = -(o.warte || 0); p.leben = o.leben || .8; p.r = o.r || 8; p.r2 = o.r2 ?? 0; p.dreh = o.dreh || 0; p.vd = o.vd || 0; p.hell = !!o.hell; p.a = o.a ?? 1; p.flatter = o.flatter || 0; p.boden = o.boden ?? 1e9; return p; }
  schritt(dt) { for (const p of this.p) { if (!p.an) continue; p.t += dt; if (p.t < 0) continue; if (p.t >= p.leben) { p.an = false; p.bild = null; continue; } p.vy += p.g * dt; const k = Math.exp(-p.luft * dt); p.vx *= k; p.vy *= k; p.x += p.vx * dt; p.y += p.vy * dt; p.dreh += p.vd * dt; if (p.y > p.boden) { p.y = p.boden; p.vy *= -.35; p.vx *= .6; } } }
  male(c, dx = 0, dy = 0) { let h = false; for (const p of this.p) { if (!p.an || p.t < 0) continue; const q = p.t / p.leben, r = misch(p.r, p.r2, q * q); if (r < .3) continue; if (p.hell !== h) { h = p.hell; c.globalCompositeOperation = h ? 'lighter' : 'source-over'; } c.globalAlpha = p.a * (q > .7 ? (1 - q) / .3 : 1); const s = Math.sin(p.dreh), k = Math.cos(p.dreh), f = p.flatter ? Math.cos(p.t * p.flatter) : 1; c.save(); c.translate(p.x + dx, p.y + dy); c.transform(k, s, -s * f, k * f, 0, 0); c.drawImage(p.bild, -r, -r, r * 2, r * 2); c.restore(); } c.globalAlpha = 1; if (h) c.globalCompositeOperation = 'source-over'; }
  leer() { for (const p of this.p) { p.an = false; p.bild = null; } }
}

const CSS = `.kl{position:absolute;inset:0;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;outline:none;font-family:var(--titel,'Grandstander',sans-serif);color:#2b2140;background:#cfe9f2}
.kl canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.kl-hud{position:absolute;left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));right:76px;display:flex;gap:8px;align-items:center;pointer-events:none;flex-wrap:wrap}
.kl-pille{display:flex;align-items:center;gap:7px;height:48px;padding:0 16px 0 7px;border-radius:24px;background:#fff6e6;box-shadow:0 3px 0 rgba(43,33,64,.18),0 6px 18px rgba(43,33,64,.18);font-weight:800;font-size:27px;line-height:1;font-variant-numeric:tabular-nums}
.kl-pille b{font-weight:800;min-width:1.1em;padding-top:3px;text-align:center}
.kl-pille svg,.kl-pille img,.kl-pille canvas{position:static;width:36px;height:36px;display:block;flex:none}
.kl-pille.hops{animation:klhops .32s ease-out}
.kl-ruf{position:absolute;left:50%;top:clamp(74px,15%,150px);transform:translateX(-50%);max-width:86%;background:#fff6e6;border-radius:26px;padding:12px 24px 9px;font-weight:800;font-size:clamp(20px,3.6vmin,32px);line-height:1.15;text-align:center;box-shadow:0 4px 0 rgba(43,33,64,.16),0 10px 26px rgba(43,33,64,.22);pointer-events:none;opacity:0;display:flex;gap:12px;align-items:center;white-space:nowrap}
.kl-ruf img{width:1.7em;height:1.7em;margin:-.3em 0 -.2em -.3em}
.kl-ruf.da{animation:klruf var(--zeit,1.9s) both}
.kl-ruf.bleibt{animation:klruf2 .5s both cubic-bezier(.2,1.5,.4,1);font-size:clamp(34px,8vmin,66px);padding:20px 40px 14px;border-radius:44px;top:17%}
.kl-hilfe{position:absolute;left:50%;bottom:7%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none;transition:opacity .45s;opacity:0}
.kl-hilfe.da{opacity:1}
.kl-hilfe .hand{width:84px;height:84px;filter:drop-shadow(0 5px 8px rgba(43,33,64,.38))}
.kl-hilfe .spur{position:relative;width:230px;height:92px;display:flex;justify-content:center;align-items:center}
.kl-hilfe .spur:before{content:'';position:absolute;inset:auto 0 30px;height:16px;border-radius:8px;background:rgba(255,246,230,.75);opacity:0}
.kl-hilfe.wischen .spur:before{opacity:1}.kl-hilfe.wischen .hand{animation:klwisch 1.7s infinite ease-in-out}
.kl-hilfe.tippen .hand{animation:kltipp .85s infinite}.kl-hilfe.halten .hand{animation:klhalt 1.7s infinite}
.kl-hilfe .ring{position:absolute;width:62px;height:62px;border-radius:50%;border:6px solid #fff6e6;top:-8px;left:50%;margin-left:-38px;opacity:0}
.kl-hilfe.tippen .ring{animation:klring .85s infinite}.kl-hilfe.halten .ring{animation:klring2 1.7s infinite}
.kl-hilfe .satz{background:#fff6e6;border-radius:20px;padding:9px 18px 6px;font-weight:700;font-size:20px;box-shadow:0 3px 0 rgba(43,33,64,.18);display:flex;flex-wrap:wrap;justify-content:center;gap:4px 9px;align-items:center;width:max-content;max-width:calc(100vw - 28px);box-sizing:border-box;text-align:center}
.kl-hilfe kbd{font:inherit;font-size:16px;border:2px solid #2b2140;border-bottom-width:4px;border-radius:8px;min-width:26px;height:28px;display:inline-grid;place-items:center;padding:1px 6px 0;margin-top:-3px}
.kl-hilfe i:not(.ring){font-style:normal;font-size:17px}
.kl-hilfe kbd svg{width:14px;height:14px}
.kl-ruhig *{animation-duration:.01s!important;animation-iteration-count:1!important}
@keyframes klhops{35%{transform:scale(1.13) rotate(-2deg)}}
@keyframes klruf{0%{opacity:0;transform:translateX(-50%) scale(.5)}14%{opacity:1;transform:translateX(-50%) scale(1.07)}20%,80%{opacity:1;transform:translateX(-50%) scale(1)}100%{opacity:0;transform:translateX(-50%) translateY(-22px)}}
@keyframes klruf2{0%{opacity:0;transform:translateX(-50%) scale(.3) rotate(-6deg)}100%{opacity:1;transform:translateX(-50%) scale(1) rotate(-1.5deg)}}
@keyframes klwisch{0%,100%{transform:translateX(-76px) rotate(-8deg)}50%{transform:translateX(76px) rotate(8deg)}}
@keyframes kltipp{0%,100%{transform:translateY(10px)}45%{transform:translateY(-3px) scale(.92)}}
@keyframes klhalt{0%,100%{transform:translateY(12px)}25%,75%{transform:translateY(-3px) scale(.9)}}
@keyframes klring{40%{opacity:0;transform:scale(.4)}50%{opacity:.95}100%{opacity:0;transform:scale(1.5)}}
@keyframes klring2{20%{opacity:0;transform:scale(.4)}30%{opacity:.95}75%{opacity:.95;transform:scale(1.25)}90%{opacity:0;transform:scale(1.5)}}`;
const PFEIL = { links: 'M10 2 4 7l6 5', rechts: 'M4 2l6 5-6 5', hoch: 'M2 10l5-6 5 6', runter: 'M2 4l5 6 5-6' };

/**
 * Bühne für ein kleines Spiel. bau(S) liefert die Haken:
 * {bilder:[namen], zeichen:'glowing-star', hilfe:{art,satz,tasten}, musik, groesse(), bereit(), schritt(dt), male(c), runter(x,y,id), zieh(x,y,id), hoch(x,y,id), taste(k,an), schluss(), wertung()}
 */
export function buehne(el, api, modul, bau) {
  const wurzel = document.createElement('div'); wurzel.className = 'kl' + (api.ruhig ? ' kl-ruhig' : ''); wurzel.tabIndex = -1;
  wurzel.innerHTML = `<style>${CSS}</style><canvas></canvas><div class="kl-hud"><div class="kl-pille" data-z><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" fill="#ffe3b8"/><path fill="#ff8a5c"/><circle cx="18" cy="18" r="16" fill="none" stroke="#2b2140" stroke-width="3"/><circle cx="18" cy="18" r="2.4" fill="#2b2140"/></svg><b></b></div><div class="kl-pille" data-p><img alt=""><b>0</b></div></div><div class="kl-hilfe"></div><div class="kl-ruf" role="status"></div>`;
  el.appendChild(wurzel);
  const k = wurzel.querySelector('canvas'), c = k.getContext('2d', { alpha: false }), pz = wurzel.querySelector('[data-z]'), pp = wurzel.querySelector('[data-p]'), zahlZ = pz.querySelector('b'), zahlP = pp.querySelector('b'), torte = pz.querySelector('path'), hilfe = wurzel.querySelector('.kl-hilfe'), ruf = wurzel.querySelector('.kl-ruf');
  const S = {
    api, c, wurzel, leicht: !!api.leicht, ruhig: !!api.ruhig, w: 0, h: 0, dpr: 1, zeit: 0, t: 0, dauer: modul.dauer || 90, punkte: 0, nr: api.nr || 1, stufe: klemme(api.stufe || 1, 1, 10), get etappe() { return S.stufe <= 3 ? 0 : S.stufe <= 6 ? 1 : S.stufe <= 9 ? 2 : 3; }, get ueberraschung() { return S.nr % 5 === 0; }, sag: t => api.sag?.(t), bild: {}, figur: null, figurK: 1, phase: 'laden', tasten: {}, teile: new Teilchen(260), klang: klangwerk(api), vorrat: new Map(), wackel: 0,
    get rest() { return Math.max(0, S.dauer - S.t); }, get anteil() { return Math.min(1, S.t / S.dauer); },
    plus(n, x, y, farbe) { if (S.phase === 'ende') return; S.punkte += n; zahlP.textContent = S.punkte; pp.classList.remove('hops'); void pp.offsetWidth; pp.classList.add('hops'); if (x !== undefined) S.schwebe('+' + n, x, y, farbe); if (!rekordDa && api.rekord > 0 && S.punkte > api.rekord) { rekordDa = true; S.rufe('Neuer Rekord!', 'crown'); } },
    rufe(text, bild, zeit = 1.9) { if (S.phase === 'ende') return; ruf.textContent = ''; if (bild && S.bild[bild]) { const i = new Image(); i.src = S.bild[bild].src; i.alt = ''; ruf.append(i); } ruf.append(text); ruf.style.setProperty('--zeit', zeit + 's'); ruf.classList.remove('da', 'bleibt'); void ruf.offsetWidth; ruf.classList.add('da'); },
    /** Einmal gemaltes kleines Bild, unter einem Schlüssel gemerkt. */
    merke(schluessel, b, h, male) { let q = S.vorrat.get(schluessel); if (!q) { const alt = sammel; sammel = null; q = ebene(b, h, 2, male); sammel = alt; S.vorrat.set(schluessel, q); } return q; },
    neuBauen() { messen(true); },
    schrift(text, gr, farbe = '#fff6e6', rand = '#2b2140') { return S.merke(`t${text}|${gr}|${farbe}|${rand}`, gr * (text.length * .68 + 1), gr * 1.6, (g, b, h) => { g.font = `800 ${gr}px ${SCHRIFT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (rand) { g.strokeStyle = rand; g.lineWidth = gr * .24; g.strokeText(text, b / 2, h * .54); } g.fillStyle = farbe; g.fillText(text, b / 2, h * .54); }); },
    schwebe(text, x, y, farbe = '#ffe07a', gr = 30) { const s = schweber[schwi = (schwi + 1) % schweber.length]; s.b = S.schrift(text, gr, farbe); s.x = klemme(x, s.b.b / 2, Math.max(s.b.b / 2, S.w - s.b.b / 2)); s.y = Math.max(80, y); s.t = 0; },
    fleck(farbe) { return S.merke('f' + farbe, 32, 32, g => { g.fillStyle = schein(g, 16, 16, 0, 16, durch(farbe, 1), [.25, durch(farbe, .7)], [.6, durch(farbe, .2)], durch(farbe, 0)); g.fillRect(0, 0, 32, 32); }); },
    form(art, farbe) {
      return S.merke(art + farbe, 32, 32, g => {
        g.fillStyle = farbe;
        if (art === 'stern') { sternpfad(g, 16, 17, 15); g.fillStyle = verlauf(g, 4, 2, 26, 30, heller(farbe, .45), farbe); g.fill(); } else if (art === 'herz') { herzpfad(g, 16, 16, 12); g.fillStyle = verlauf(g, 4, 2, 26, 30, heller(farbe, .4), farbe); g.fill(); } else if (art === 'funke') { sternpfad(g, 16, 16, 15.5, 4, .24, -Math.PI / 2, .08); g.fill(); } else if (art === 'papier') { rund(g, 7, 10, 18, 11, 2); g.fill(); } else if (art === 'ring') { g.strokeStyle = farbe; g.lineWidth = 2.4; kreis(g, 16, 16, 13.5); g.stroke(); } else if (art === 'tropfen') { g.fillStyle = verlauf(g, 8, 4, 24, 30, heller(farbe, .6), farbe); g.beginPath(); g.moveTo(16, 2); g.bezierCurveTo(20, 11, 26, 14, 26, 21); g.arc(16, 21, 10, 0, Math.PI); g.bezierCurveTo(6, 14, 12, 11, 16, 2); g.fill(); } else if (art === 'blatt') { g.fillStyle = verlauf(g, 4, 4, 28, 28, heller(farbe, .35), farbe); g.beginPath(); g.moveTo(3, 16); g.quadraticCurveTo(14, 2, 29, 16); g.quadraticCurveTo(14, 30, 3, 16); g.fill(); g.strokeStyle = dunkler(farbe, .3); g.lineWidth = 1.2; g.beginPath(); g.moveTo(2, 16); g.lineTo(26, 16); g.stroke(); } else if (art === 'bluete') { for (let i = 0; i < 5; i++) { const a = i / 5 * T - 1.57; oval(g, 16 + Math.cos(a) * 7.5, 16 + Math.sin(a) * 7.5, 7, 5.4, a); g.fill(); } g.fillStyle = '#ffd75e'; kreis(g, 16, 16, 4); g.fill(); } else if (art === 'note') { oval(g, 11, 24, 6.4, 4.8, -.35); g.fill(); g.fillRect(15, 6, 2.6, 18); g.beginPath(); g.moveTo(15.5, 5); g.quadraticCurveTo(26, 8, 25, 17); g.quadraticCurveTo(23, 11, 15.5, 11.5); g.fill(); } else { kreis(g, 16, 16, 15); g.fillStyle = schein(g, 11, 10, 1, 17, heller(farbe, .6), farbe); g.fill(); }
      });
    },
    /** Kleiner Freudenausbruch aus Sternchen und Funken. */
    funkeln(x, y, n = 9, farben = ['#ffc233', '#fff6e6', '#ff8a5c'], kraft = 1, art = 'stern') { if (S.ruhig) n = Math.ceil(n / 2); for (let i = 0; i < n; i++) { const a = T * (i + Math.random()) / n, v = zufall(60, 210) * kraft; S.teile.neu(x, y, S.form(i % 3 ? art : 'funke', farben[i % farben.length]), { vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50 * kraft, g: 260 * kraft, leben: zufall(.45, .95), r: zufall(5, 11) * Math.sqrt(kraft), dreh: zufall(T), vd: zufall(-5, 5), luft: 1.6 }); } S.teile.neu(x, y, S.form('ring', farben[0]), { leben: .38, r: 10 * kraft, r2: 58 * kraft, a: .8, luft: 0 }); },
    konfetti(n = 90) { const f = ['#ff5a4f', '#ffc233', '#5bb85a', '#1b8f9c', '#c2356e', '#fff6e6']; for (let i = 0; i < (S.ruhig ? n / 3 : n); i++) S.teile.neu(zufall(S.w), zufall(-S.h * .35, -10), S.form(i % 5 ? 'papier' : 'stern', f[i % 6]), { vx: zufall(-40, 40), vy: zufall(60, 190), g: 130, luft: .7, leben: zufall(2, 3.4), r: zufall(8, 14), r2: 8, dreh: zufall(T), vd: zufall(-4, 4), flatter: zufall(5, 11) }); },
    /** Begleitfigur, Füße bei (x,y), Höhe gr. */
    male(x, y, gr, sx = 1, sy = 1, dreh = 0) { const b = S.figur; if (!b) return; const iw = b.naturalWidth || b.width, ih = b.naturalHeight || b.height, g = gr * S.figurK, bb = g * iw / ih; c.save(); c.translate(x, y); if (dreh) { c.translate(0, -gr * .4); c.rotate(dreh); c.translate(0, gr * .4); } c.scale(sx, sy); c.drawImage(b, -bb / 2, -g, bb, g); c.restore(); },
    schatten(x, y, a, st = .25, farbe = '#2b2140') { c.globalAlpha = st; c.drawImage(S.fleck(farbe), x - a, y - a * .22, a * 2, a * .44); c.globalAlpha = 1; },
    bildMale(name, x, y, gr, dreh = 0, sx = 1, sy = 1) { const b = typeof name === 'string' ? S.bild[name] : name; if (!b) return; c.save(); c.translate(x, y); if (dreh) c.rotate(dreh); if (sx !== 1 || sy !== 1) c.scale(sx, sy); c.drawImage(b, -gr / 2, -gr / 2, gr, gr); c.restore(); },
    zeichneSchweber() { for (const s of schweber) { if (s.t >= 1) continue; const q = s.t, g = E.ueber(Math.min(1, q * 5)); c.globalAlpha = q > .65 ? (1 - q) / .35 : 1; const b = s.b.b * g, h = s.b.h * g; c.drawImage(s.b, s.x - b / 2, s.y - 58 * E.raus(q) - h / 2, b, h); } c.globalAlpha = 1; },
    hilfeWeg() { if (hilfeAn && S.t > hilfeZeit + .9) { hilfeAn = false; hilfe.classList.remove('da'); } }
  };
  const schweber = Array.from({ length: 14 }, () => ({ t: 2 })); let schwi = 0, rekordDa = false, hilfeAb = -1, hilfeZeit = 0, hilfeAn = false, tot = false, halt = false, raf = 0, letzt = 0, schlussZeit = 0, gemeldet = false, langsam = 0, fz = 0, ft = 0, maxDpr = Math.max(1, api.grafik?.start('klein').pr || 2), zeigteZ = -1, bereit = false, ebenen = [], mittel = .0167, probe = null, fest = false;
  const spiel = bau(S); S.spiel = spiel;
  const messen = neu => { const b = wurzel.clientWidth, h = wurzel.clientHeight; if (!b || !h || (!neu && b === S.w && h === S.h)) return; S.w = b; S.h = h; S.dpr = Math.max(.75, Math.min(maxDpr, window.devicePixelRatio || 1, Math.sqrt(2.7e6 / (b * h)))); k.width = Math.round(b * S.dpr); k.height = Math.round(h * S.dpr); S.quer = b > h; const alt = ebenen; sammel = ebenen = []; try { spiel.groesse?.(); } finally { sammel = null; } frei(alt); if (bereit) bilden(0); };
  const ro = new ResizeObserver(() => { if (!tot) messen(); }); ro.observe(wurzel);
  const uhrzeigen = () => { const r = Math.ceil(S.rest); if (r === zeigteZ) return; zeigteZ = r; zahlZ.textContent = r; const a = klemme(S.rest / S.dauer, 0, .9999) * T; torte.setAttribute('d', a < .01 ? '' : `M18 18V4A14 14 0 ${a > Math.PI ? 1 : 0} 1 ${18 + 14 * Math.sin(a)} ${18 - 14 * Math.cos(a)}Z`); };
  function bilden(dt) { c.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.imageSmoothingEnabled = true; if (S.wackel > .2 && !S.ruhig) c.translate(Math.sin(S.zeit * 60) * S.wackel, Math.cos(S.zeit * 47) * S.wackel * .6); S.wackel *= Math.exp(-7 * dt); spiel.male(c); S.zeichneSchweber(); if (S.phase === 'ende') { S.teile.male(c); } }
  function bildlauf(z) {
    if (tot) return; raf = requestAnimationFrame(bildlauf); const roh = (z - letzt) / 1000; letzt = z; if (halt) return; const dt = klemme(roh, 0, .05);
    // Bei schwacher Grafik die Auflösung senken statt zu ruckeln. Hilft das nicht (z. B. Stromsparmodus mit 30 Bildern), zurück zur vollen Schärfe.
    if (S.phase === 'spiel' && roh < .2) {
      fz++; ft += roh; mittel = misch(mittel, roh, .03); if (probe) { probe.t += roh; if (probe.t > 2.5) { if (mittel > probe.vorher * .86) { maxDpr = probe.dpr; fest = true; messen(true); } probe = null; langsam = 0; } }
      else if (!fest) { langsam = roh > .0235 ? langsam + roh : Math.max(0, langsam - roh * 2); if (langsam > 2.2 && S.dpr > 1.01) { langsam = 0; probe = { t: 0, vorher: mittel, dpr: maxDpr }; maxDpr = Math.max(1, S.dpr * .75); messen(true); } }
    }
    S.zeit += dt; for (const s of schweber) if (s.t < 1) s.t += dt / 1.05;
    if (S.phase === 'spiel') { S.t += dt; S.klang.staerke(S.anteil); if (hilfeAb >= 0 && S.t >= hilfeAb) { hilfeZeit = S.t; hilfeAb = -1; hilfeAn = true; hilfe.classList.add('da'); } if (hilfeAn && S.t > hilfeZeit + 7) { hilfeAn = false; hilfe.classList.remove('da'); } spiel.schritt(dt); if (S.t >= S.dauer && (S.t > S.dauer + 3 || !spiel.moment?.())) schliessen(); }
    else if (S.phase === 'ende') { schlussZeit += dt; spiel.schritt(dt); if (schlussZeit > 2.6 && !gemeldet) { gemeldet = true; ruf.classList.remove('bleibt'); const e = spiel.wertung(); api.ende({ punkte: Math.round(S.punkte), sterne: klemme(e.sterne | 0, 1, 3), text: e.text, sag: e.sag, ...(e.meister ? { meister: true } : {}), ...(e.merk !== undefined ? { merk: e.merk } : {}) }); } }
    S.teile.schritt(dt); uhrzeigen(); bilden(dt);
  }
  function schliessen() { S.phase = 'ende'; hilfe.classList.remove('da'); hilfeAn = false; ruf.classList.remove('da'); ruf.textContent = 'Geschafft!'; ruf.classList.add('bleibt'); spiel.schluss?.(); S.konfetti(); api.ton('fanfare'); S.klang.musikAus(1.4); }
  const ort = e => { const r = k.getBoundingClientRect(); return [(e.clientX - r.left) * S.w / (r.width || 1), (e.clientY - r.top) * S.h / (r.height || 1)]; };
  const rein = e => { if (e.button > 0) return; e.preventDefault(); wurzel.focus({ preventScroll: true }); try { k.setPointerCapture(e.pointerId); } catch { } if (S.phase !== 'spiel' || halt) return; S.hilfeWeg(); const [x, y] = ort(e); spiel.runter?.(x, y, e.pointerId); };
  const zug = e => { if (S.phase !== 'spiel' || halt) return; const g = e.buttons > 0 || e.pointerType !== 'mouse'; if (g || S.t > 3) S.hilfeWeg(); const [x, y] = ort(e); spiel.zieh?.(x, y, e.pointerId, g); };
  const raus = e => { if (S.phase !== 'spiel') return; const [x, y] = ort(e); spiel.hoch?.(x, y, e.pointerId); };
  const TASTE = { ArrowLeft: 'links', ArrowRight: 'rechts', ArrowUp: 'hoch', ArrowDown: 'runter', a: 'links', d: 'rechts', w: 'hoch', s: 'runter', ' ': 'los', Enter: 'los' };
  const tast = e => { const n = TASTE[e.key] || (/^[1-9]$/.test(e.key) ? e.key : ''), an = e.type === 'keydown'; if (!n || e.ctrlKey || e.metaKey || e.altKey) return; if (n === 'los' && e.target?.closest?.('button,a,input,textarea') && !wurzel.contains(e.target)) return; e.preventDefault(); if (an && e.repeat) return; S.tasten[n] = an && !halt; if (S.phase === 'spiel' && !halt) { if (an) S.hilfeWeg(); spiel.taste?.(n, an); } };
  const los = () => { S.tasten = {}; if (S.phase === 'spiel') spiel.taste?.('los', false); };
  const kein = e => e.preventDefault(), sicht = () => { if (!tot) S.klang.still(document.hidden || halt); };
  k.addEventListener('pointerdown', rein); k.addEventListener('pointermove', zug); k.addEventListener('pointerup', raus); k.addEventListener('pointercancel', raus); k.addEventListener('contextmenu', kein); wurzel.addEventListener('touchmove', kein, { passive: false });
  window.addEventListener('keydown', tast); window.addEventListener('keyup', tast); window.addEventListener('blur', los); document.addEventListener('visibilitychange', sicht);
  messen(); uhrzeigen(); wurzel.focus({ preventScroll: true });
  // Durchsichtigen Rand der Figur abschneiden (seitlich symmetrisch), damit die Füße wirklich auf dem Boden stehen.
  function zuschneiden(b) {
    S.figur = b; const iw = b?.naturalWidth || b?.width, ih = b?.naturalHeight || b?.height; if (!iw || !ih) return;
    try {
      const h = 420, w = Math.round(h * iw / ih), q = document.createElement('canvas'); q.width = w; q.height = h; const g = q.getContext('2d', { willReadFrequently: true }); g.drawImage(b, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data; let o = h, u = 0, l = w, r = 0;
      for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 40) { if (y < o) o = y; if (y > u) u = y; if (x < l) l = x; if (x > r) r = x; } if (u <= o) return;
      const halb = Math.min(w / 2, Math.max(w / 2 - l, r - w / 2) + 3), hh = Math.min(h, u + 3) - Math.max(0, o - 2), z = document.createElement('canvas'); z.width = Math.ceil(halb * 2); z.height = hh; z.getContext('2d').drawImage(q, w / 2 - halb, Math.max(0, o - 2), halb * 2, hh, 0, 0, z.width, hh); S.figur = z; S.figurK = klemme(hh / h / .8, .95, 1.18);
    } catch { }
  }
  const hole = n => Promise.resolve().then(() => api.bild(n)).then(b => { S.bild[n] = b; }).catch(() => { });
  const h = spiel.hilfe, zeichen = spiel.zeichen || 'glowing-star', handBild = 'backhand-index-pointing-up';
  Promise.all([...new Set([...(spiel.bilder || []), zeichen, 'crown', handBild])].map(hole).concat(Promise.resolve().then(() => api.figurBild(360)).then(b => { zuschneiden(b); }).catch(() => { }), Promise.race([document.fonts?.load?.(`800 40px 'Grandstander'`) ?? 0, new Promise(r => setTimeout(r, 900))]).catch(() => { }))).then(() => {
    if (tot) return; const zb = S.bild[zeichen]; if (zb) pp.querySelector('img').src = zb.src || ''; else pp.querySelector('img').remove();
    if (h) { const tastatur = window.matchMedia?.('(hover:hover) and (pointer:fine)').matches; hilfe.className = 'kl-hilfe ' + h.art; hilfe.innerHTML = `<div class="spur"><i class="ring"></i><img class="hand" alt="" src="${S.bild[handBild]?.src || ''}"></div><div class="satz"><span></span>${tastatur ? (h.tasten || []).map(t => t === 'bis' ? '<i>bis</i>' : `<kbd>${PFEIL[t] ? `<svg viewBox="0 0 14 14"><path d="${PFEIL[t]}" fill="none" stroke="#2b2140" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>` : t}</kbd>`).join('') : ''}</div>`; hilfe.querySelector('span').textContent = h.satz; if (h.oben) hilfe.style.bottom = h.oben; hilfeAb = h.warte || 0; }
    bereit = true; spiel.bereit?.(); S.phase = 'spiel'; if (spiel.stueck) S.klang.musik(spiel.stueck); letzt = performance.now(); raf = requestAnimationFrame(bildlauf);
  });
  return {
    pruef: S,
    pause(an) { halt = !!an; if (halt) S.tasten = {}; letzt = performance.now(); sicht(); },
    stopp() { if (tot) return; tot = true; if (ft) api.grafik?.merk('klein', { pr: maxDpr < 2 ? maxDpr : 0, bps: fz / ft, sek: ft }); cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('keydown', tast); window.removeEventListener('keyup', tast); window.removeEventListener('blur', los); document.removeEventListener('visibilitychange', sicht); spiel.weg?.(); S.klang.stopp(); S.teile.leer(); for (const b of S.vorrat.values()) b.width = b.height = 0; S.vorrat.clear(); frei(ebenen); k.width = k.height = 0; wurzel.remove(); }
  };
}
