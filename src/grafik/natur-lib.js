// Zeichenhilfen für die Sachbilder der Gruppe A (natur*.js)
const R = n => Math.round(n * 10) / 10;
export const rad = g => g * Math.PI / 180;
export const F = {
  tinte: '#2b2140', mohn: '#ff5a4f', sonne: '#ffc233', apri: '#ffb27a', wiese: '#5bb85a', tanne: '#1f7a5c',
  himmel: '#9fdcf2', see: '#1b8f9c', beere: '#c2356e', erde: '#8a5a3b', creme: '#fff6e6',
};
export function zufall(s = 7) { s = (s * 7919) % 2147483647; return (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + (b - a) * s / 2147483647; }; }
export const pol = (x, y, r, w, ry = r) => [x + r * Math.cos(rad(w)), y + ry * Math.sin(rad(w))];

// Steuerpunkte einer weichen Kurve (Punkt [x,y,1] = Ecke)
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
export function glatt(p, zu = true) {
  return `M${R(p[0][0])} ${R(p[0][1])}` + steuer(p, zu).map(s => 'C' + s.slice(1).map(q => `${R(q[0])} ${R(q[1])}`).join(' ')).join('') + (zu ? 'Z' : '');
}
export const kurve = p => glatt(p, false);
// Punkte entlang der weichen Kurve: [x,y,winkelGrad,t]
export function entlang(p, n = 6, zu = false) {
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
// Band mit wechselnder Breite (Stängel, Arm, Ast, Wurzel …)
export function band(p, w, n = 4) {
  const W = Array.isArray(w) ? w : p.map(() => w), q = entlang(p, n), m = p.length - 1;
  const br = t => { const s = Math.min(m - 1e-6, t * m), i = Math.floor(s), f = s - i; const a = W[i], e = W[i + 1], m0 = i ? (e - W[i - 1]) / 2 : e - a, m1 = i < m - 1 ? (W[i + 2] - a) / 2 : e - a, f2 = f * f, f3 = f2 * f; return Math.max(.2, (2 * f3 - 3 * f2 + 1) * a + (f3 - 2 * f2 + f) * m0 + (3 * f2 - 2 * f3) * e + (f3 - f2) * m1); };
  const li = [], re = [];
  q.forEach(([x, y, a, t]) => { const h = br(t) / 2, c = Math.cos(rad(a + 90)), s = Math.sin(rad(a + 90)); li.push([x + c * h, y + s * h]); re.push([x - c * h, y - s * h]); });
  const kappe = (e, d) => { const [x, y, a] = e, h = (d > 0 ? W[m] : W[0]) / 2; return h < 1 ? [] : [[x + d * Math.cos(rad(a)) * h, y + d * Math.sin(rad(a)) * h]]; };
  const spitzA = W[0] < 2, spitzE = W[m] < 2;
  if (spitzE) { li.pop(); re[re.length - 1] = [q.at(-1)[0], q.at(-1)[1], 1]; }
  if (spitzA) { li.shift(); re[0] = [q[0][0], q[0][1], 1]; }
  return glatt([...li, ...kappe(q.at(-1), 1), ...re.reverse(), ...kappe(q[0], -1)]);
}
export function ell(x, y, rx, ry = rx, w = 0) {
  const k = .5523, c = Math.cos(rad(w)), s = Math.sin(rad(w)), P = (a, b) => `${R(x + a * c - b * s)} ${R(y + a * s + b * c)}`;
  return `M${P(-rx, 0)}C${P(-rx, -ry * k)} ${P(-rx * k, -ry)} ${P(0, -ry)}C${P(rx * k, -ry)} ${P(rx, -ry * k)} ${P(rx, 0)}C${P(rx, ry * k)} ${P(rx * k, ry)} ${P(0, ry)}C${P(-rx * k, ry)} ${P(-rx, ry * k)} ${P(-rx, 0)}Z`;
}
// Pfad (nur M L C Q Z, absolute Paare) verschieben, drehen, skalieren
export function T(d, x = 0, y = 0, w = 0, sx = 1, sy = sx) {
  const c = Math.cos(rad(w)), s = Math.sin(rad(w));
  return d.replace(/-?[\d.]+e-\d+/g, '0').replace(/(-?[\d.]+)[ ,]*(-?[\d.]+)/g, (_, a, b) => { a *= sx; b *= sy; return `${R(x + a * c - b * s)} ${R(y + a * s + b * c)}`; });
}
// Blütenblatt / Blatt entlang +x: Länge l, Breite b, m = Lage der breitesten Stelle, r = Rundung der Spitze 0…1, u = Breite am Grund 0…1
export function blatt(x, y, l, b, w = 0, { m = .5, r = 0, u = .5, kerbe = 0 } = {}) {
  const h = b / 2, a = l * m, e = l - a, z = l - kerbe;
  const seite = s => [[a * .1, s * h * u], [a * .45, s * h], [a, s * h], [a + e * (.45 + r * .1), s * h], [l - e * .25 * (1 - r), s * h * (.12 + r * .75)], [l, s * h * r * .25 * (kerbe ? 1 : 0)]];
  const o = seite(-1), v = seite(1), P = q => q.map(n => n.join(' ')).join(' ');
  return T(`M0 0C${P(o)}${kerbe ? `Q${l - kerbe * .3} 0 ${z} 0Q${l - kerbe * .3} 0 ${v[5].join(' ')}` : ''}C${P([v[4], v[3], v[2]])} ${P([v[1], v[0]])} 0 0Z`, x, y, w);
}
export const wolke = (x, y, rx, ry, n, tiefe, z, w0 = 0) => { // buschige Kontur
  const p = []; for (let i = 0; i < n; i++) { const a = w0 + i * 360 / n, k = 1 + z(-.06, .06); p.push(pol(x, y, rx * k, a, ry * k)); const q = pol(x, y, rx * (1 - tiefe), a + 180 / n, ry * (1 - tiefe)); p.push([q[0], q[1], 1]); }
  let d = `M${R(p[0][0])} ${R(p[0][1])}`; const m = p.length;
  d = `M${R(p[m - 1][0])} ${R(p[m - 1][1])}`;
  for (let i = 0; i < m; i += 2) { const a = p[(i - 1 + m) % m], s = p[i], e = p[i + 1], f = 1.28; const c1 = [a[0] + (s[0] - x) * .30 + (s[0] - a[0]) * .1, a[1] + (s[1] - y) * .30 + (s[1] - a[1]) * .1], c2 = [e[0] + (s[0] - x) * .30 + (s[0] - e[0]) * .1, e[1] + (s[1] - y) * .30 + (s[1] - e[1]) * .1]; d += `C${R(c1[0])} ${R(c1[1])} ${R(c2[0])} ${R(c2[1])} ${R(e[0])} ${R(e[1])}`; }
  return d + 'Z';
};
export const ring = (x, y, ra, ri, a, b) => { const g = b - a > 180 ? 1 : 0, P = (r, w) => pol(x, y, r, w).map(R).join(' '); return `M${P(ra, a)}A${ra} ${ra} 0 ${g} 1 ${P(ra, b)}L${P(ri, b)}A${ri} ${ri} 0 ${g} 0 ${P(ri, a)}Z`; };

export function bild(id, titel, vb, teile, malen) {
  const defs = [], merk = new Map(); let n = 0;
  const def = (schl, f) => { if (!merk.has(schl)) { const i = `${id}-g${++n}`; merk.set(schl, i); defs.push(f(i)); } return `url(#${merk.get(schl)})`; };
  const stops = c => c.map((x, i) => `<stop offset="${R(i / (c.length - 1) * 100)}%" stop-color="${x}"/>`).join('');
  const g = {
    id,
    // Verläufe
    lin: (c, a = [.15, 0, .75, 1]) => def('l' + c + a, i => `<linearGradient id="${i}" x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}">${stops(c)}</linearGradient>`),
    linU: (c, a) => def('u' + c + a, i => `<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${R(a[0])}" y1="${R(a[1])}" x2="${R(a[2])}" y2="${R(a[3])}">${stops(c)}</linearGradient>`),
    rad: (c, x = .35, y = .3, r = .75) => def('r' + c + [x, y, r], i => `<radialGradient id="${i}" cx="${x}" cy="${y}" r="${r}">${stops(c)}</radialGradient>`),
    radU: (c, x, y, r) => def('v' + c + [x, y, r], i => `<radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="${R(x)}" cy="${R(y)}" r="${R(r)}">${stops(c)}</radialGradient>`),
    clip: d => def('c' + d, i => `<clipPath id="${i}"><path d="${d}"/></clipPath>`),
    fuell: f => Array.isArray(f) ? g.lin(f) : f,
    // Fläche ohne / mit Licht und Schatten
    f: (d, f, x = '') => `<path d="${d}" fill="${g.fuell(f)}"${x ? ' ' + x : ''}/>`,
    form(d, f, o = {}) {
      const { s = [5, 7], so = .15, sf = F.tinte, l = [4, 5], lo = .35, lf = '#fff', innen = '', opa } = o;
      const gr = `M-900-900H1800V1800H-900Z${d}`;
      return `<g${opa ? ` opacity="${opa}"` : ''}><path d="${d}" fill="${g.fuell(f)}"/><g clip-path="${g.clip(d)}">${innen}`
        + (so ? `<path d="${gr}" fill-rule="evenodd" fill="${sf}" opacity="${so}" transform="translate(${-s[0]} ${-s[1]})"/>` : '')
        + (lo ? `<path d="${gr}" fill-rule="evenodd" fill="${lf}" opacity="${lo}" transform="translate(${l[0]} ${l[1]})"/>` : '') + '</g></g>';
    },
    l: (d, f, b = 3, x = '') => `<path d="${d}" fill="none" stroke="${g.fuell(f)}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"${x ? ' ' + x : ''}/>`,
    // mehrere Teilformen als eine Figur: gemeinsamer Rand, gemeinsame Füllung
    verbund: (D, f, rand, b = 3, opa = 1) => (rand ? `<path d="${D.join('')}" fill="${rand}" stroke="${rand}" stroke-width="${b}" stroke-linejoin="round"${opa < 1 ? ` opacity="${opa}"` : ''}/>` : '') + `<g fill="${g.fuell(f)}">${D.map(d => `<path d="${d}"/>`).join('')}</g>`,
    boden: (x, y, rx, ry = rx * .16, o = .16) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${F.tinte}" opacity="${o}"/>`,
    glanz: (x, y, rx, ry, w = -30, o = .55) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${w} ${R(x)} ${R(y)})"/>`,
    t: (inh, x = 0, y = 0, s = 1, w = 0, sy = s) => `<g transform="translate(${R(x)} ${R(y)})${w ? ` rotate(${w})` : ''} scale(${s} ${sy})">${inh}</g>`,
    o: (inh, o) => `<g opacity="${o}">${inh}</g>`,
    // Pfeil im Uhrzeigersinn / frei
    pfeil(p, f = F.see, b = 12) { const q = entlang(p, 8), e = q.at(-1), k = b * 1.9; return g.l(kurve(p), f, b) + `<path d="${T(`M${-k * .2} ${-k}L${k * 1.25} 0L${-k * .2} ${k}Z`, e[0], e[1], e[2])}" fill="${g.fuell(f)}" stroke="${g.fuell(f)}" stroke-width="${b * .5}" stroke-linejoin="round"/>`; },
  };
  // erst beim ersten Zugriff zeichnen (spart Startzeit), danach gemerkt
  let fertig; return { titel, vb, teile, get svg() { if (!fertig) { const inhalt = malen(g); fertig = `<defs>${defs.join('')}</defs><g>${inhalt}</g>`; } return fertig; } };
}
// Grashalme als eine Fläche
export function gras(x1, x2, y, h, z, n = (x2 - x1) / 7) {
  let d = ''; for (let i = 0; i < n; i++) { const x = z(x1, x2), H = h * z(.55, 1.1), b = z(2.5, 5), k = z(-.5, .5) * H; d += `M${R(x - b)} ${R(y + 4)}Q${R(x - b * .4 + k * .2)} ${R(y - H * .6)} ${R(x + k)} ${R(y - H)}Q${R(x + b * .9 + k * .2)} ${R(y - H * .5)} ${R(x + b)} ${R(y + 4)}Z`; } return d;
}
// spitzer Halm / Haar / Stachel: Grund (x,y), Richtung w, Länge L, Breite b, Biegung k (Grad)
export function halm(x, y, w, L, b, k = 0) {
  const n = pol(0, 0, b / 2, w + 90), m = pol(x, y, L * .55, w - k * .3), e = pol(x, y, L, w + k * .5), I = v => (Math.round(v * 10) / 10);
  return `M${I(x + n[0])} ${I(y + n[1])}Q${I(m[0] + n[0] * .8)} ${I(m[1] + n[1] * .8)} ${I(e[0])} ${I(e[1])}Q${I(m[0] - n[0] * .8)} ${I(m[1] - n[1] * .8)} ${I(x - n[0])} ${I(y - n[1])}Z`;
}
