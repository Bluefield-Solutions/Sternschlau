// Zeichenhilfen für die Sachbilder der Gruppe B (technik*.js)
import EM from './technik-emoji.js';
export const R = n => Math.round(n * 10) / 10;
export const rad = g => g * Math.PI / 180;
export const F = {
  tinte: '#2b2140', mohn: '#ff5a4f', sonne: '#ffc233', apri: '#ffb27a', wiese: '#5bb85a', tanne: '#1f7a5c',
  himmel: '#9fdcf2', see: '#1b8f9c', beere: '#c2356e', erde: '#8a5a3b', creme: '#fff6e6', weiss: '#ffffff', stahl: '#b9c3d3', gold: '#eeb23c',
};
// Farbmischung
const hex = c => { c = c.slice(1); if (c.length === 3) c = [...c].map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16)); };
export const mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const hell = (c, t = .3) => mix(c, '#ffffff', t);
export const dunkel = (c, t = .2) => mix(c, '#3a2350', t);
export const ton = (c, h = .22, d = .14) => [hell(c, h), dunkel(c, d)]; // sanfter Zwei-Stopp-Verlauf einer Farbe
export function zufall(s = 7) { s = (s * 7919) % 2147483647; return (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + (b - a) * s / 2147483647; }; }
export const pol = (x, y, r, w, ry = r) => [x + r * Math.cos(rad(w)), y + ry * Math.sin(rad(w))]; // 0° = rechts, im Uhrzeigersinn
export const P = q => q.map(p => `${R(p[0])} ${R(p[1])}`).join(' ');
export const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

// ---- Pfade ----
export const kr = (x, y, r) => el(x, y, r, r);
export function el(x, y, rx, ry = rx, w = 0) {
  if (!w) return `M${R(x - rx)} ${R(y)}a${R(rx)} ${R(ry)} 0 1 1 ${R(2 * rx)} 0a${R(rx)} ${R(ry)} 0 1 1 ${R(-2 * rx)} 0Z`;
  const a = pol(0, 0, rx, w); return `M${R(x - a[0])} ${R(y - a[1])}a${R(rx)} ${R(ry)} ${w} 1 1 ${R(2 * a[0])} ${R(2 * a[1])}a${R(rx)} ${R(ry)} ${w} 1 1 ${R(-2 * a[0])} ${R(-2 * a[1])}Z`;
}
export function rr(x, y, b, h, r = 8) { // r: Zahl oder [lo,ro,ru,lu]
  let [a, c, d, e] = Array.isArray(r) ? r : [r, r, r, r]; const m = Math.min(b, h) / 2; [a, c, d, e] = [a, c, d, e].map(v => Math.min(v, Array.isArray(r) ? Math.min(b, h) : m));
  return `M${R(x + a)} ${R(y)}h${R(b - a - c)}${c ? `a${c} ${c} 0 0 1 ${c} ${c}` : ''}v${R(h - c - d)}${d ? `a${d} ${d} 0 0 1 ${-d} ${d}` : ''}h${R(-(b - d - e))}${e ? `a${e} ${e} 0 0 1 ${-e} ${-e}` : ''}v${R(-(h - e - a))}${a ? `a${a} ${a} 0 0 1 ${a} ${-a}` : ''}Z`;
}
// Vieleck mit gerundeten Ecken; Punkt [x,y,r] eigener Radius
export function eck(p, r = 8, zu = true) {
  const n = p.length; let d = '';
  p.forEach((b, i) => {
    if (!zu && (i === 0 || i === n - 1)) { d += `${i ? 'L' : 'M'}${R(b[0])} ${R(b[1])}`; return; }
    const a = p[(i - 1 + n) % n], c = p[(i + 1) % n], la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]), k = Math.min(b[2] ?? r, la / 2, lc / 2);
    const s = [b[0] + (a[0] - b[0]) / la * k, b[1] + (a[1] - b[1]) / la * k], e = [b[0] + (c[0] - b[0]) / lc * k, b[1] + (c[1] - b[1]) / lc * k];
    d += `${i ? 'L' : 'M'}${P([s])}` + (k > .1 ? `Q${P([b, e])}` : '');
  });
  return d + (zu ? 'Z' : '');
}
function steuer(p, zu) {
  const n = p.length, G = i => zu ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))], aus = [];
  const tan = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  for (let i = 0; i < (zu ? n : n - 1); i++) {
    const a = G(i - 1), b = G(i), c = G(i + 1), e = G(i + 2), L = Math.hypot(c[0] - b[0], c[1] - b[1]) * .36;
    const t1 = b[2] ? tan(b, c) : tan(a, c), t2 = c[2] ? tan(b, c) : tan(b, e);
    aus.push([b, [b[0] + t1[0] * L, b[1] + t1[1] * L], [c[0] - t2[0] * L, c[1] - t2[1] * L], c]);
  }
  return aus;
}
// weiche Kurve durch Punkte ([x,y,1] = Ecke)
export const glatt = (p, zu = true) => `M${P([p[0]])}` + steuer(p, zu).map(s => 'C' + P(s.slice(1))).join('') + (zu ? 'Z' : '');
export const kurve = p => glatt(p, false);
export function entlang(p, n = 6, zu = false) { // [x,y,winkelGrad,t]
  const S = steuer(p, zu), aus = [], m = S.length;
  S.forEach(([a, b, c, d], i) => {
    for (let j = 0; j < n + (i === m - 1 && !zu ? 1 : 0); j++) {
      const t = j / n, u = 1 - t, f = k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
      const g = k => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k]);
      aus.push([f(0), f(1), Math.atan2(g(1), g(0)) * 180 / Math.PI, (i + t) / m]);
    }
  });
  return aus;
}
export function band(p, w, n = 5) { // Band mit wechselnder Breite
  const W = Array.isArray(w) ? w : p.map(() => w), q = entlang(p, n), m = p.length - 1;
  const br = t => { const s = Math.min(m - 1e-6, t * m), i = Math.floor(s), f = s - i; return W[i] + (W[i + 1] - W[i]) * f; };
  const li = [], re = []; q.forEach(([x, y, a, t]) => { const h = br(t) / 2, c = Math.cos(rad(a + 90)), s = Math.sin(rad(a + 90)); li.push([x + c * h, y + s * h]); re.push([x - c * h, y - s * h]); });
  li[0][2] = re[0][2] = li.at(-1)[2] = re.at(-1)[2] = 1; return glatt([...li, ...re.reverse()]);
}
export const sektor = (x, y, ra, ri, a, b) => { const g = b - a > 180 ? 1 : 0, p = (r, w) => P([pol(x, y, r, w)]); return `M${p(ra, a)}A${ra} ${ra} 0 ${g} 1 ${p(ra, b)}L${p(ri, b)}` + (ri ? `A${ri} ${ri} 0 ${g} 0 ${p(ri, a)}` : '') + 'Z'; };
// Ringsegment mit gerundeten Ecken und Lücke (px) zu den Nachbarn
export function feld(x, y, ra, ri, a, b, lu = 6, r = 14) {
  const wa = lu / 2 / ra * 57.3, wi = lu / 2 / ri * 57.3, ka = r / ra * 57.3, ki = r / ri * 57.3, p = (q, w) => P([pol(x, y, q, w)]), [a1, b1, a2, b2] = [a + wa, b - wa, a + wi, b - wi];
  return `M${p(ra, a1 + ka)}A${ra} ${ra} 0 0 1 ${p(ra, b1 - ka)}Q${p(ra, b1)} ${p(ra - r, b1)}L${p(ri + r, b2)}Q${p(ri, b2)} ${p(ri, b2 - ki)}A${ri} ${ri} 0 0 0 ${p(ri, a2 + ki)}Q${p(ri, a2)} ${p(ri + r, a2)}L${p(ra - r, a1)}Q${p(ra, a1)} ${p(ra, a1 + ka)}Z`;
}
export const stern = (x, y, ra, ri, n, w0 = -90, r = 3) => eck(Array.from({ length: 2 * n }, (_, i) => pol(x, y, i % 2 ? ri : ra, w0 + i * 180 / n)), r);
export const linie = p => 'M' + p.map(q => `${R(q[0])} ${R(q[1])}`).join('L');

export function bild(id, titel, vb, malen) {
  const defs = [], merk = new Map(); let n = 0;
  const ref = (schl, f) => { if (!merk.has(schl)) { const i = `${id}-g${(++n).toString(36)}`; merk.set(schl, i); const t = f(i); defs.push(t); } return merk.get(schl); };
  const def = (s, f) => `url(#${ref(s, f)})`;
  const stops = c => c.map((x, i) => { const [f, o] = Array.isArray(x) ? x : [x]; return `<stop offset="${R(i / (c.length - 1) * 100)}%" stop-color="${f}"${o !== undefined ? ` stop-opacity="${o}"` : ''}/>`; }).join('');
  const g = {
    id, vb,
    lin: (c, a = [.12, 0, .72, 1]) => def('l' + c + a, i => `<linearGradient id="${i}" x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}">${stops(c)}</linearGradient>`),
    linU: (c, a) => def('u' + c + a, i => `<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${R(a[0])}" y1="${R(a[1])}" x2="${R(a[2])}" y2="${R(a[3])}">${stops(c)}</linearGradient>`),
    rad: (c, x = .35, y = .3, r = .75) => def('r' + c + [x, y, r], i => `<radialGradient id="${i}" cx="${x}" cy="${y}" r="${r}">${stops(c)}</radialGradient>`),
    // große Pfade nur einmal ablegen und mehrfach verwenden
    nutz: (d, x = '') => `<use href="#${ref('p' + d, i => `<path id="${i}" d="${d}"/>`)}"${x ? ' ' + x : ''}/>`,
    wieder: (schl, inh, x = '') => `<use href="#${ref('w' + schl, i => `<g id="${i}">${inh()}</g>`)}"${x ? ' ' + x : ''}/>`, // Gruppe einmal ablegen, mehrfach zeigen
    clipN: d => def('n' + d, i => `<clipPath id="${i}">${g.nutz(d)}</clipPath>`),
    clip: d => def('c' + d, i => `<clipPath id="${i}"><path d="${d}"/></clipPath>`),
    // Füllung: '#hex' = automatisch sanfter Verlauf, [a,b] = Verlauf, 'url'/'none' = direkt, '=#hex' = glatt
    fuell: f => Array.isArray(f) ? g.lin(f) : f[0] === '=' ? f.slice(1) : f[0] === '#' ? g.lin(ton(f)) : f,
    f: (d, f, x = '') => `<path d="${d}" fill="${g.fuell(f)}"${x ? ' ' + x : ''}/>`,
    // Körper mit Lichtkante oben links und Schattenfläche unten rechts
    k(d, f, o = {}) {
      const { s = [4, 5], so = .16, sf = F.tinte, l = [3, 3.5], lo = .4, innen = '', x = '' } = o, gr = `M-900-900H1900V1900H-900Z${d}`;
      return `<g${x ? ' ' + x : ''}><path d="${d}" fill="${g.fuell(f)}"/><g clip-path="${g.clip(d)}">${innen}`
        + (so ? `<path d="${gr}" fill-rule="evenodd" fill="${sf}" opacity="${so}" transform="translate(${-s[0]} ${-s[1]})"/>` : '')
        + (lo ? `<path d="${gr}" fill-rule="evenodd" fill="#fff" opacity="${lo}" transform="translate(${l[0]} ${l[1]})"/>` : '') + '</g></g>';
    },
    l: (d, f, b = 3, x = '') => `<path d="${d}" fill="none" stroke="${Array.isArray(f) ? g.lin(f) : f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"${x ? ' ' + x : ''}/>`,
    // Rohr/Kabel mit Licht: drei Striche
    rohr: (d, f, b = 10, x = '') => g.l(d, dunkel(f, .28), b, x) + g.l(d, f, b * .72, `transform="translate(${R(-b * .06)} ${R(-b * .08)})"`) + g.l(d, hell(f, .55), b * .2, `transform="translate(${R(-b * .16)} ${R(-b * .2)})" opacity=".75"`),
    boden: (x, y, rx, ry = rx * .16, o = .2) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(rx)}" ry="${R(ry)}" fill="${g.rad([[F.tinte, 1], [F.tinte, .75], [F.tinte, 0]], .5, .5, .5)}" opacity="${o * 1.5}"/>`,
    glanz: (x, y, rx, ry, w = -30, o = .55) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${w} ${R(x)} ${R(y)})"/>`,
    schein: (x, y, r, f, o = .8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${g.rad([[f, o], [f, 0]], .5, .5, .5)}"/>`,
    t: (inh, x = 0, y = 0, s = 1, w = 0, sy = s) => `<g transform="translate(${R(x)} ${R(y)})${w ? ` rotate(${w})` : ''}${s !== 1 || sy !== 1 ? ` scale(${s} ${sy})` : ''}">${inh}</g>`,
    em: (n, x, y, gr, w = 0) => `<g fill="none" transform="translate(${R(x)} ${R(y)})${w ? ` rotate(${w})` : ''} scale(${Math.round(gr / 32 * 1000) / 1000}) translate(-16 -16)">${EM[n] ?? (() => { throw new Error('Emoji fehlt: ' + n); })()}</g>`, // Beigabe, Mitte x,y, Kantenlänge gr
    o: (inh, o) => `<g opacity="${o}">${inh}</g>`,
    pfeil(p, f, b = 14, ko = 1) { // weicher Pfeil entlang Punkten, f = Farbe
      const q = entlang(p, 8), e = q.at(-1), k = b * 1.5 * ko, sp = pol(e[0], e[1], k * 1.15, e[2]), L = pol(e[0], e[1], k, e[2] - 100), M = pol(e[0], e[1], k, e[2] + 100), S = kurve(p), kopf = eck([L, sp, M], b * .3);
      const alles = (c, dx, dy, o = 1) => `<g transform="translate(${dx} ${dy})"${o < 1 ? ` opacity="${o}"` : ''}>${g.l(S, c, b)}<path d="${kopf}" fill="${c}" stroke="${c}" stroke-width="${R(b * .5)}" stroke-linejoin="round"/></g>`;
      return alles(dunkel(f, .35), 1.5, 3) + alles(f, 0, 0) + g.l(S, hell(f, .5), b * .22, `transform="translate(${-b * .12} ${-b * .2})" opacity=".8"`);
    },
    // Hintergrundkarte
    karte: (c = [F.creme, '#ffe9c9'], x = '') => { const d = rr(0, 0, vb[0], vb[1], 32); return `<path d="${d}" fill="${g.lin(c, [.2, 0, .6, 1])}"/>${x}`; },
    kachel: (x, y, b, h, f = '#ffffff', r = 22) => `<path d="${rr(x + 2, y + 5, b, h, r)}" fill="${F.tinte}" opacity=".1"/><path d="${rr(x, y, b, h, r)}" fill="${g.fuell(f)}"/>`,
    wolke(x, y, s = 1, c = ['#ffffff', '#cfe6f5'], x2 = '') { // Haufenwolke, 200 breit bei s=1
      const d = 'M34 78C12 78 0 64 0 48C0 32 13 21 29 22C33 8 48 0 64 3C73 -11 96 -18 116 -9C127 -4 135 5 138 16C147 11 160 13 167 23C186 22 200 34 200 51C200 67 188 78 170 78Z';
      return `<g transform="translate(${R(x)} ${R(y)}) scale(${s})"${x2 ? ' ' + x2 : ''}>${g.k(d, c, { s: [5, 9], so: .1, l: [4, 5], lo: .7 })}</g>`;
    },
    tropfen: (x, y, s = 1, c = ['#8fdcf7', '#2388c9']) => g.t(g.k('M0 -16C6 -7 10 -2 10 4A10 10 0 0 1 -10 4C-10 -2 -6 -7 0 -16Z', c, { s: [2, 2.5], l: [1.5, 2], lo: .5 }), x, y, s),
    baum: (x, y, s = 1, c = '#5bb85a') => g.t(g.boden(4, 2, 34, 8, .16) + g.k('M-6 0L-4 -40H5L8 0Z', '#8a5a3b') + g.k('M-34 -52C-44 -66 -34 -84 -20 -84C-18 -102 6 -110 18 -96C34 -98 44 -82 37 -68C44 -54 32 -38 17 -42C8 -32 -10 -32 -16 -42C-26 -38 -34 -44 -34 -52Z', c, { s: [5, 7] }), x, y, s),
    tanne: (x, y, s = 1, c = '#2f8f68') => g.t(g.boden(3, 2, 26, 6, .16) + g.k('M-5 0V-14H5V0Z', '#8a5a3b') + g.k(eck([[-28, -12], [-14, -36], [-22, -36], [-9, -60], [-16, -60], [0, -92], [16, -60], [9, -60], [22, -36], [14, -36], [28, -12]], 5), c, { s: [5, 6] }), x, y, s),
  };
  const erg = malen(g); return { titel, vb, teile: erg.teile, svg: ((c = g.clip(rr(0, 0, vb[0], vb[1], 32))) => `<defs>${defs.join('')}</defs><g clip-path="${c}">${erg.svg}</g>`)() };
}
// Grasbüschel
export function gras(x1, x2, y, h, z, n = (x2 - x1) / 9) {
  let d = ''; for (let i = 0; i < n; i++) { const x = z(x1, x2), H = h * z(.5, 1.1), b = z(2, 4), k = z(-.4, .4) * H; d += `M${R(x - b)} ${R(y + 3)}Q${R(x - b * .4 + k * .2)} ${R(y - H * .6)} ${R(x + k)} ${R(y - H)}Q${R(x + b * .9 + k * .2)} ${R(y - H * .5)} ${R(x + b)} ${R(y + 3)}Z`; }
  return d;
}
