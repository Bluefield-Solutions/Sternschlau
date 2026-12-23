// Gemeinsames Handwerkszeug der großen 2D-Belohnungsspiele (Perlentaucher, Tortenwerkstatt)
export const TAU = Math.PI * 2;
export const klemm = (x, a, b) => (x < a ? a : x > b ? b : x);
export const misch = (a, b, t) => a + (b - a) * t;
export const weich = t => { t = klemm(t, 0, 1); return t * t * (3 - 2 * t); };
export const rausQ = t => 1 - (1 - klemm(t, 0, 1)) ** 3;
export const ueber = t => { t = klemm(t, 0, 1) - 1; return 1 + 2.7 * t * t * t + 1.7 * t * t; };
export const feder = t => (t <= 0 ? 0 : t >= 1 ? 1 : 2 ** (-9 * t) * Math.sin((t * 9 - .75) * (TAU / 3)) + 1);
export const naeher = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const FONT = "Grandstander, 'Grandstander Variable', Fredoka, sans-serif";
export const F = { tinte: '#2b2140', mohn: '#ff5a4f', sonne: '#ffc233', aprikose: '#ffb27a', wiese: '#5bb85a', tanne: '#1f7a5c', himmel: '#9fdcf2', see: '#1b8f9c', beere: '#c2356e', creme: '#fff6e6' };

export function wuerfel(s) { // reproduzierbarer Zufall
  let a = s >>> 0;
  const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.zw = (x, y) => x + (y - x) * f(); f.aus = l => l[Math.floor(f() * l.length)]; f.vz = () => (f() < .5 ? -1 : 1);
  return f;
}

const zuRgb = {};
export function rgb(h) {
  if (Array.isArray(h)) return h;
  return (zuRgb[h] ??= h[0] === '#' ? (h.length === 4 ? [1, 2, 3].map(i => parseInt(h[i] + h[i], 16)) : [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))) : h.match(/[\d.]+/g).slice(0, 3).map(Number));
}
export const mf = (a, b, t) => { a = rgb(a); b = rgb(b); return `rgb(${Math.round(misch(a[0], b[0], t))},${Math.round(misch(a[1], b[1], t))},${Math.round(misch(a[2], b[2], t))})`; };
export const hell = (f, t) => mf(f, '#ffffff', t);
export const dunkel = (f, t) => mf(f, '#2a1a4a', t);
export const mitA = (f, a) => { f = rgb(f); return `rgba(${f[0] | 0},${f[1] | 0},${f[2] | 0},${a})`; };
/** Farbverlauf-Stützstellen [[y,'#..'],…] → Farbe */
export function stufen(st, y) {
  if (y <= st[0][0]) return mf(st[0][1], st[0][1], 0);
  for (let i = 1; i < st.length; i++) if (y <= st[i][0]) return mf(st[i - 1][1], st[i][1], (y - st[i - 1][0]) / (st[i][0] - st[i - 1][0]));
  const l = st[st.length - 1][1]; return mf(l, l, 0);
}

export function leinwand(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
/** Vorgerendertes Bild: fn zeichnet in Einheiten, Ursprung bei (ox, oy) */
export function vorlage(w, h, sk, ox, oy, fn) {
  const c = leinwand(w * sk, h * sk), g = c.getContext('2d');
  g.scale(sk, sk); g.translate(ox, oy); g.lineCap = g.lineJoin = 'round'; fn(g);
  return { c, w, h, ox, oy, sk };
}
export const setze = (g, v) => g.drawImage(v.c, -v.ox, -v.oy, v.w, v.h);
export function verlauf(g, x0, y0, x1, y1, ...st) { const v = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => (Array.isArray(s) ? v.addColorStop(s[0], s[1]) : v.addColorStop(i / (st.length - 1), s))); return v; }
export function kreisverlauf(g, x, y, r0, r1, ...st) { const v = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach((s, i) => (Array.isArray(s) ? v.addColorStop(s[0], s[1]) : v.addColorStop(i / (st.length - 1), s))); return v; }
export function toenen(g, x, y, w, h, f, a) { g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = f; g.fillRect(x, y, w, h); g.restore(); }
export function rund(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : (g.moveTo(x + r, y), g.arcTo(x + w, y, x + w, y + h, r), g.arcTo(x + w, y + h, x, y + h, r), g.arcTo(x, y + h, x, y, r), g.arcTo(x, y, x + w, y, r), g.closePath()); }
export function ei(g, x, y, rx, ry, w = 0) { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), w, 0, TAU); }
export function schein(r, f, kern = .0) { const c = leinwand(r * 2, r * 2), g = c.getContext('2d'); g.fillStyle = kreisverlauf(g, r, r, 0, r, [0, mitA(f, 1)], [Math.max(.001, kern), mitA(f, .9)], [.35, mitA(f, .38)], [.65, mitA(f, .1)], [1, mitA(f, 0)]); g.fillRect(0, 0, r * 2, r * 2); return c; }
/** weiche geschlossene Kurve durch Punkte (Catmull-Rom → dichte Punktliste) */
export function glatt(p, schritt = 24, zu = true, rausch = null) {
  const n = p.length, o = [];
  for (let i = 0; i < (zu ? n : n - 1); i++) {
    const a = p[zu ? (i + n - 1) % n : Math.max(0, i - 1)], b = p[i], c = p[(i + 1) % n], d = p[zu ? (i + 2) % n : Math.min(n - 1, i + 2)];
    const m = Math.max(1, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / schritt));
    for (let k = 0; k < m; k++) {
      const t = k / m, t2 = t * t, t3 = t2 * t, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3);
      const q = [f(0), f(1)]; if (rausch) { const r = rausch(q[0], q[1]); q[0] += r[0]; q[1] += r[1]; } o.push(q);
    }
  }
  if (!zu) o.push(p[n - 1].slice());
  return o;
}
export function pfad(p, zu = true) { const P = new Path2D(); p.forEach((q, i) => (i ? P.lineTo(q[0], q[1]) : P.moveTo(q[0], q[1]))); if (zu) P.closePath(); return P; }

/** Bühne: Canvas, Größe, Bildschleife mit Pause und automatischer Auflösungsanpassung */
export function buehne(el, { bild, groesse, grafik }) {
  const c = document.createElement('canvas');
  c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;-webkit-user-select:none;user-select:none;outline:none';
  el.appendChild(c);
  const g = c.getContext('2d', { alpha: false });
  const G0 = grafik?.start('2d'); let fz = 0, ft = 0;
  const B = { c, g, w: 1, h: 1, dpr: 1, stufe: G0 ? 2 - G0.g : 0, t: 0 };
  let raf = 0, vor = 0, zu = false, tot = false, n = 0, summe = 0, los = false;
  const messen = () => {
    if (tot) return;
    const w = Math.max(200, el.clientWidth || innerWidth), h = Math.max(200, el.clientHeight || innerHeight), voll = Math.min(2, window.devicePixelRatio || 1);
    const d = Math.max(Math.min(voll, 1), Math.min(voll, Math.sqrt(2.7e6 / (w * h))) - B.stufe * .3); // höchstens 2,7 Millionen Bildpunkte
    if (w === B.w && h === B.h && d === B.dpr) return;
    B.w = w; B.h = h; B.dpr = d; c.width = Math.round(w * d); c.height = Math.round(h * d); groesse?.(B);
  };
  const lauf = jetzt => {
    if (tot || zu) return;
    raf = requestAnimationFrame(lauf);
    const roh = vor ? jetzt - vor : 16; vor = jetzt;
    if (roh < 100) { fz++; ft += roh; summe += roh; if (++n >= 80) { if (summe / n > 21.5 && B.stufe < 3 && (window.devicePixelRatio || 1) > 1) { B.stufe++; messen(); } n = 0; summe = 0; } }
    const dt = Math.min(roh, 50) / 1000; B.t += dt; bild(dt, Math.min(roh, 250) / 1000);
  };
  const ro = new ResizeObserver(messen); ro.observe(el); messen();
  B.start = () => { los = true; if (!raf && !zu && !tot) { vor = 0; raf = requestAnimationFrame(lauf); } };
  B.pause = an => { if (an === zu) return; zu = an; cancelAnimationFrame(raf); raf = 0; if (!an && los) B.start(); };
  B.stopp = () => { if (!tot && ft) grafik?.merk('2d', { g: Math.max(0, 2 - B.stufe), bps: fz / ft * 1000, sek: ft / 1000 }); tot = true; cancelAnimationFrame(raf); ro.disconnect(); c.width = c.height = 1; c.remove(); };
  Object.defineProperty(B, 'pausiert', { get: () => zu });
  return B;
}

/** Sammelt Listener ein, damit stopp() alles wieder löst */
export function horcher() { const l = []; return { an(z, n, f, o) { z.addEventListener(n, f, o); l.push([z, n, f, o]); }, weg() { l.forEach(([z, n, f, o]) => z.removeEventListener(n, f, o)); l.length = 0; } }; }

/** Stilblatt einmal einhängen; gibt Entferner zurück */
export function stil(el, css) { const s = document.createElement('style'); s.textContent = css; el.appendChild(s); return () => s.remove(); }
export function dom(tag, klasse, eltern, text) { const e = document.createElement(tag); if (klasse) e.className = klasse; if (text != null) e.textContent = text; eltern?.appendChild(e); return e; }

/** Wecker in Spielzeit: halten bei Pause mit an und laufen im Zeitraffer mit. Zeiten in Millisekunden. */
export function wecker() {
  const l = new Set();
  return { nach(f, ms) { const q = { f, t: ms / 1000 }; l.add(q); return q; }, weg(q) { l.delete(q); }, leer() { l.clear(); }, lauf(dt) { for (const q of [...l]) if ((q.t -= dt) <= 0) { l.delete(q); q.f(); } } };
}
/** Ansagen: höchstens alle 4,2 Sekunden eine, die neueste wartet. `sofort` drängelt sich vor (Antwort auf eine Berührung). */
export function ansager(api) {
  let ruhe = 0, wartet = null; const raus = s => { ruhe = 4.2; wartet = null; api.sag?.(s); };
  return { sag(s, spaeter = false) { if (ruhe <= 0 && !spaeter) raus(s); else wartet = s; }, lauf(dt) { if (ruhe > 0) ruhe -= dt; if (ruhe <= 0 && wartet) raus(wartet); }, leer() { wartet = null; } };
}
/** Jahreszeit und Tageslicht für die Kulissen. licht: 'morgen' | 'tag' | 'abend' | 'nacht' */
export function draussen(d) {
  const m = d.getMonth() + 1, tag = d.getDate(), h = d.getHours() + d.getMinutes() / 60, [auf, ab] = [[8, 16.6], [7.4, 17.6], [6.5, 18.5], [6.4, 20], [5.6, 20.8], [5.2, 21.3], [5.4, 21.1], [6.1, 20.4], [6.9, 19.3], [7.6, 18.2], [7.2, 16.6], [8, 16.3]][m - 1];
  return { zeit: m === 12 || m < 3 ? 'winter' : m < 6 ? 'fruehling' : m < 9 ? 'sommer' : 'herbst', advent: (m === 11 && tag > 24) || m === 12 || (m === 1 && tag < 7), licht: h < auf - .6 || h > ab + .7 ? 'nacht' : h < auf + 1 ? 'morgen' : h > ab - 1 ? 'abend' : 'tag' };
}
