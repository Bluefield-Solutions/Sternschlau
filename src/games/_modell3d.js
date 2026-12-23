// Modellierwerkzeug: baut runde, von Hand gefärbte Modelle zu je einer einzigen Geometrie zusammen (wenig Zeichenaufrufe).
import {
  BufferGeometry, BufferAttribute, SphereGeometry, CylinderGeometry, LatheGeometry, TorusGeometry, BoxGeometry, ExtrudeGeometry, Shape,
  CatmullRomCurve3, Vector2, Vector3, Matrix4, Quaternion, Euler, Color, InstancedMesh, InstancedBufferAttribute, DynamicDrawUsage, CircleGeometry, PlaneGeometry,
} from 'three';
import { rausch, fbm } from './_maler3d.js';

const F = new Color(), F2 = new Color(), alsF = (z, c) => (Array.isArray(c) ? z.setRGB(c[0], c[1], c[2]) : z.set(c)), P = new Vector3(), N = new Vector3();
/** Lagematrix aus Ort, Drehung (Bogenmaß) und Größe */
export function lage(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) {
  const g = typeof s === 'number' ? new Vector3(s, s, s) : new Vector3(...s);
  return new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz, 'YXZ')), g);
}
/** Glättet Normalen über gleiche Orte hinweg (keine Naht an Kugelpolen und Texturkanten) */
export function glaetten(g) {
  g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, m = new Map();
  const key = i => Math.round(p.getX(i) * 500) + ',' + Math.round(p.getY(i) * 500) + ',' + Math.round(p.getZ(i) * 500);
  for (let i = 0; i < p.count; i++) { const k = key(i); let e = m.get(k); if (!e) m.set(k, e = [0, 0, 0]); e[0] += n.getX(i); e[1] += n.getY(i); e[2] += n.getZ(i); }
  for (let i = 0; i < p.count; i++) { const e = m.get(key(i)), l = Math.hypot(...e) || 1; n.setXYZ(i, e[0] / l, e[1] / l, e[2] / l); }
  return g;
}
export class Bau {
  constructor() { this.p = []; this.n = []; this.c = []; this.e = []; this.i = []; }
  /** farbe/farbe2: Verlauf entlang der lokalen Hochachse; fn(ort, normale, lokalerOrt) → [farbe] überschreibt; leucht, glanz, wind siehe malMaterial */
  add(g, { m = null, farbe = 0xffffff, farbe2 = null, leucht = 0, glanz = 0, wind = 0, fn = null, spiegel = false, hart = false } = {}) {
    if (hart && g.index) g = g.toNonIndexed(); // Farbe je Dreieck statt je Ecke: scharfe Farbkanten bei weicher Schattierung
    const p = g.attributes.position, n = g.attributes.normal, basis = this.p.length / 3; let lo = Infinity, hi = -Infinity;
    if (farbe2 !== null) for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < lo) lo = y; if (y > hi) hi = y; }
    const a = alsF(F, farbe).toArray(), b = farbe2 !== null ? alsF(F2, farbe2).toArray() : null; const M = m || new Matrix4(), kehr = M.determinant() < 0;
    const it = M.clone().invert().transpose(); const L = new Vector3(), LM = new Vector3(), PM = new Vector3(); let hc = null;
    for (let i = 0; i < p.count; i++) {
      L.fromBufferAttribute(p, i); P.copy(L).applyMatrix4(M); N.fromBufferAttribute(n, i).transformDirection(it);
      let c = a; if (b) { const t = (L.y - lo) / (hi - lo || 1); c = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
      if (fn && hart) { if (i % 3 === 0) { LM.set(0, 0, 0); for (let q = 0; q < 3; q++) { LM.x += p.getX(i + q) / 3; LM.y += p.getY(i + q) / 3; LM.z += p.getZ(i + q) / 3; } PM.copy(LM).applyMatrix4(M); const r = fn(PM, N, LM); hc = r === undefined || r === null ? a : typeof r === 'object' ? r : F.set(r).toArray(); } c = hc; }
      else if (fn) { const r = fn(P, N, L); if (r !== undefined && r !== null) c = typeof r === 'object' ? r : F.set(r).toArray(); }
      this.p.push(P.x, P.y, P.z); this.n.push(N.x, N.y, N.z); this.c.push(c[0], c[1], c[2]); this.e.push(leucht, glanz, typeof wind === 'function' ? wind(P, L) : wind);
    }
    const ix = g.index ? g.index.array : Array.from({ length: p.count }, (_, k) => k);
    for (let i = 0; i < ix.length; i += 3) kehr ? this.i.push(basis + ix[i], basis + ix[i + 2], basis + ix[i + 1]) : this.i.push(basis + ix[i], basis + ix[i + 1], basis + ix[i + 2]);
    if (spiegel) this.add(g, { m: new Matrix4().makeScale(-1, 1, 1).multiply(M), farbe, farbe2, leucht, glanz, wind, fn, hart });
    return this;
  }
  geo() {
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(this.n), 3));
    g.setAttribute('color', new BufferAttribute(new Float32Array(this.c), 3)); g.setAttribute('aExtra', new BufferAttribute(new Float32Array(this.e), 3));
    g.setIndex(new BufferAttribute(this.p.length / 3 > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), 1)); g.computeBoundingSphere(); return g;
  }
}
export const mix = (a, b, t) => alsF(F, a).lerp(alsF(F2, b), Math.min(1, Math.max(0, t))).toArray();

/* ---------- Grundformen ---------- */
export const kugel = (r = 1, s = 14, h = 10) => new SphereGeometry(r, s, h);
export const kappe = (r = 1, s = 14, h = 6, w = 1.1) => new SphereGeometry(r, s, h, 0, Math.PI * 2, 0, w);
export function knubbel(r = 1, s = 12, h = 9, st = .15, f = 1.6, seed = 0) {
  const g = new SphereGeometry(r, s, h), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { P.fromBufferAttribute(p, i); const k = 1 + (fbm(P.x / r * f + P.z * .7 / r * f + seed * 7.3 + 50, P.y / r * f - P.z / r * f * .6 + seed * 3.1 + 50, 2) - .5) * 2 * st; p.setXYZ(i, P.x * k, P.y * k, P.z * k); }
  return glaetten(g);
}
/** Quader mit gerundeten Kanten */
export function rundbox(w, h, d, r = .1, tief = false) {
  const g = new BoxGeometry(w, h, d, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal; r = Math.min(r, w / 2, h / 2, d / 2); const a = [w / 2, h / 2, d / 2];
  for (let i = 0; i < p.count; i++) {
    const q = [p.getX(i), p.getY(i), p.getZ(i)], k = q.map((v, j) => { const s = Math.sign(v), rand = Math.abs(Math.abs(v) - a[j]) < 1e-4; return rand ? s * (a[j] - r) : s * (a[j] - r); });
    const v = q.map((x, j) => Math.abs(Math.abs(x) - a[j]) < 1e-4 ? Math.sign(x) * r : 0); const l = Math.hypot(...v) || 1;
    p.setXYZ(i, k[0] + v[0] / l * r, k[1] + v[1] / l * r, k[2] + v[2] / l * r); n.setXYZ(i, v[0] / l, v[1] / l, v[2] / l);
  }
  if (!tief) g.deleteAttribute('uv'); return g;
}
/** schlichter Klotz für kleine Bauteile (12 Dreiecke) */
export const klotz = (w, h, d) => new BoxGeometry(w, h, d);
export const dreh = (profil, seg = 14) => new LatheGeometry(profil.map(([x, y]) => new Vector2(x, y)), seg);
export const walze = (r1, r2, h, s = 12, offen = false) => new CylinderGeometry(r1, r2, h, s, 1, offen);
export const reif = (R, r, a = 8, b = 32, bogen = Math.PI * 2) => new TorusGeometry(R, r, a, b, bogen);
export const scheibe = (r, s = 16) => new CircleGeometry(r, s);
export const flaeche = (w, h, a = 1, b = 1) => new PlaneGeometry(w, h, a, b);
export function form(pfad, tiefe, { bev = .05, seg = 2, kurven = 6 } = {}) {
  const s = new Shape(pfad.map(([x, y]) => new Vector2(x, y))); const g = new ExtrudeGeometry(s, { depth: tiefe, bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bev, bevelSegments: seg, curveSegments: kurven }); g.translate(0, 0, -tiefe / 2); return g;
}
/** Schlauch mit veränderlichem Querschnitt: punkte [[x,y,z],…], radien [r | [rx,ry]] ; seite = Vorzugsrichtung für die Breite */
export function schlauch(punkte, radien, { seg = 24, ring = 12, seite = [1, 0, 0], rund = true } = {}) {
  const k = new CatmullRomCurve3(punkte.map(p => new Vector3(...p)), false, 'centripetal'), pos = [], idx = [], uv = [], S = new Vector3(...seite), T = new Vector3(), U = new Vector3(), A = new Vector3(), C = new Vector3();
  const nR = radien.length - 1, R = t => { const x = t * nR, i = Math.min(nR - 1, Math.floor(x)), f = x - i, e = f * f * (3 - 2 * f), a = [].concat(radien[i]), b = [].concat(radien[i + 1]); return [a[0] + (b[0] - a[0]) * e, (a[1] ?? a[0]) + ((b[1] ?? b[0]) - (a[1] ?? a[0])) * e]; };
  const uP = []; { let s = 0; const l = [0]; for (let i = 1; i < punkte.length; i++) { s += Math.hypot(punkte[i][0] - punkte[i - 1][0], punkte[i][1] - punkte[i - 1][1], punkte[i][2] - punkte[i - 1][2]); l.push(s); } l.forEach(v => uP.push(v / s)); }
  const auf = rund ? 3 : 0; const st = []; for (let i = 0; i <= seg; i++) st.push([i / seg, 1, 0]);
  if (auf) { const v = [], h = []; for (let i = 0; i < auf; i++) { const w = i / auf * Math.PI / 2; v.push([0, Math.sin(w), -Math.cos(w)]); h.unshift([1, Math.sin(w), Math.cos(w)]); } st.unshift(...v); st.push(...h); }
  st.forEach(([t, f, d], j) => {
    k.getPoint(t, C); k.getTangent(t, T); A.copy(S).addScaledVector(T, -S.dot(T)).normalize(); U.crossVectors(T, A).normalize(); const [rx, ry] = R(t); C.addScaledVector(T, d * Math.min(rx, ry));
    for (let i = 0; i <= ring; i++) { const w = i / ring * Math.PI * 2, c = Math.cos(w) * rx * f, s = Math.sin(w) * ry * f; pos.push(C.x + A.x * c + U.x * s, C.y + A.y * c + U.y * s, C.z + A.z * c + U.z * s); uv.push(i / ring, t); if (j && i) { const b = j * (ring + 1) + i, a = b - ring - 1; idx.push(a - 1, b - 1, a, a, b - 1, b); } }
  });
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(idx); glaetten(g);
  // Außenrichtung sicherstellen
  const p0 = new Vector3().fromBufferAttribute(g.attributes.position, (auf + 1) * (ring + 1)), n0 = new Vector3().fromBufferAttribute(g.attributes.normal, (auf + 1) * (ring + 1)); k.getPoint(1 / seg, C);
  if (n0.dot(p0.sub(C)) < 0) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) { const q = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = q; } glaetten(g); }
  return g;
}

/* ---------- Instanzenschwarm: je Landschaftsstück eine Liste, lückenlos gepackt (nur Sichtbares wird gezeichnet) ---------- */
const M4 = new Matrix4(), Q = new Quaternion(), E = new Euler(), S3 = new Vector3(), V3 = new Vector3();
export class Schwarm {
  constructor(szene, geo, mat, jeStueck, stuecke, { farbe = false, licht = false } = {}) {
    this.je = jeStueck; this.st = 0; this.zahl = 0; this.fach = Array.from({ length: stuecke }, () => ({ n: 0, m: new Float32Array(jeStueck * 16), f: farbe ? new Float32Array(jeStueck * 3) : null, l: licht ? new Float32Array(jeStueck) : null }));
    this.netz = new InstancedMesh(geo, mat, jeStueck * stuecke); this.netz.frustumCulled = false; this.netz.instanceMatrix.setUsage(DynamicDrawUsage); this.netz.count = 0; this.netz.visible = false;
    if (farbe) this.netz.instanceColor = new InstancedBufferAttribute(new Float32Array(jeStueck * stuecke * 3).fill(1), 3);
    if (licht) { this.licht = new InstancedBufferAttribute(new Float32Array(jeStueck * stuecke), 1); geo.setAttribute('iLicht', this.licht); } szene.add(this.netz);
  }
  beginne(st) { this.st = st; this.zahl = 0; }
  setze(x, y, z, ry = 0, s = 1, { farbe = null, licht = 0, sy = null, rx = 0, rz = 0, quat = null } = {}) {
    const f = this.fach[this.st], i = this.zahl; if (i >= this.je) return -1; this.zahl++;
    if (quat) Q.copy(quat); else Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')); M4.compose(V3.set(x, y, z), Q, S3.set(s, sy ?? s, s)).toArray(f.m, i * 16);
    if (f.f) { f.f[i * 3] = farbe ? farbe[0] : 1; f.f[i * 3 + 1] = farbe ? farbe[1] : 1; f.f[i * 3 + 2] = farbe ? farbe[2] : 1; } if (f.l) f.l[i] = licht; return i;
  }
  beende() {
    const alt = this.fach[this.st].n; this.fach[this.st].n = this.zahl; if (!alt && !this.zahl) return; let n = 0; const M = this.netz.instanceMatrix.array, C = this.netz.instanceColor?.array, L = this.licht?.array;
    for (const f of this.fach) { if (!f.n) continue; M.set(f.n === this.je ? f.m : f.m.subarray(0, f.n * 16), n * 16); if (C) C.set(f.f.subarray(0, f.n * 3), n * 3); if (L) L.set(f.l.subarray(0, f.n), n); n += f.n; }
    this.netz.count = n; this.netz.visible = n > 0; this.netz.instanceMatrix.needsUpdate = true; if (C) this.netz.instanceColor.needsUpdate = true; if (L) this.licht.needsUpdate = true;
  }
}

/* ---------- Gelände in fortlaufenden Stücken ---------- */
export class Gelaende {
  /** bahn(z)→x, hoehe(x,z,d)→y, farbe(x,z,d,y,n,aus) schreibt aus.f[3], aus.e[3]; spalten = Querabstände d; stueck(k,z0,z1) bestückt */
  constructor({ szene, material, wasser = null, bahn, hoehe, farbe, spalten, laenge = 120, reihen = 16, anzahl = 9, stueck, hinten = 1 }) {
    Object.assign(this, { bahn, hoehe, farbe, spalten, laenge, reihen, anzahl, stueck, hinten }); this.st = []; const C = spalten.length, R = reihen + 1; this.h = new Float32Array((R + 2) * C); this.aus = { f: [0, 0, 0], e: [0, 0, 0] };
    const ix = []; for (let r = 0; r < reihen; r++) for (let c = 0; c < C - 1; c++) { const a = r * C + c, b = a + 1, d = a + C, e = d + 1; if ((r + c) & 1) ix.push(a, b, d, b, e, d); else ix.push(a, b, e, a, e, d); }
    const index = new BufferAttribute(new Uint16Array(ix), 1);
    for (let i = 0; i < anzahl; i++) {
      const g = new BufferGeometry(); for (const [n, k] of [['position', 3], ['normal', 3], ['color', 3], ['aExtra', 3], ['aTiefe', 1]]) g.setAttribute(n, new BufferAttribute(new Float32Array(R * C * k), k)); g.setIndex(index);
      const netz = new MeshC(g, material); netz.frustumCulled = false; szene.add(netz); let see = null;
      if (wasser) { const w = new BufferGeometry(); w.setAttribute('position', new BufferAttribute(new Float32Array(R * C * 3), 3)); w.setAttribute('aTiefe', g.attributes.aTiefe); w.setIndex(index); see = new MeshC(w, wasser); see.frustumCulled = false; see.renderOrder = 1; szene.add(see); }
      this.st.push({ k: null, netz, see });
    }
  }
  /** erzeugt fehlende Stücke; hoechstens = max. Neubauten pro Bild */
  aktualisiere(weg, hoechstens = 1) {
    const k0 = Math.floor(weg / this.laenge) - this.hinten; let n = 0;
    if (this.offen) { const o = this.offen; this.offen = null; this.stueck?.(...o); if (++n >= hoechstens) return n; } // Bestückung erst im Bild nach dem Gelände: kein Ruckler
    for (let k = k0; k < k0 + this.anzahl && n < hoechstens; k++) { const s = ((k % this.anzahl) + this.anzahl) % this.anzahl; if (this.st[s].k !== k) { this.fuelle(this.st[s], k, s, hoechstens > 1); n++; } }
    return n;
  }
  fuelle(st, k, platz, gleich = true) {
    st.k = k; const { laenge: L, reihen, spalten, h } = this, C = spalten.length, R = reihen + 1, dz = L / reihen, z0 = -k * L, p = st.netz.geometry.attributes, aus = this.aus; let nass = false;
    for (let r = -1; r <= R; r++) { const z = z0 - r * dz, x0 = this.bahn(z); for (let c = 0; c < C; c++) h[(r + 1) * C + c] = this.hoehe(x0 + spalten[c], z, spalten[c]); }
    for (let r = 0; r < R; r++) { const z = z0 - r * dz, x0 = this.bahn(z), xa = this.bahn(z + dz), xb = this.bahn(z - dz);
      for (let c = 0; c < C; c++) {
        const i = r * C + c, y = h[(r + 1) * C + c], cl = Math.max(0, c - 1), cr = Math.min(C - 1, c + 1), gx = (h[(r + 1) * C + cr] - h[(r + 1) * C + cl]) / (spalten[cr] - spalten[cl]);
        const gz = ((h[r * C + c] - h[(r + 2) * C + c]) - gx * (xa - xb)) / (2 * dz); const l = 1 / Math.hypot(gx, 1, gz), ny = l;
        p.position.setXYZ(i, x0 + spalten[c], y, z); p.normal.setXYZ(i, -gx * l, l, -gz * l); aus.e[0] = aus.e[1] = aus.e[2] = 0; this.farbe(x0 + spalten[c], z, spalten[c], y, ny, aus);
        p.color.setXYZ(i, aus.f[0], aus.f[1], aus.f[2]); p.aExtra.setXYZ(i, aus.e[0], aus.e[1], aus.e[2]); p.aTiefe.setX(i, y); if (y < .4) nass = true;
        if (st.see) st.see.geometry.attributes.position.setXYZ(i, x0 + spalten[c], 0, z);
      } }
    for (const n of ['position', 'normal', 'color', 'aExtra', 'aTiefe']) p[n].needsUpdate = true;
    if (st.see) { st.see.visible = nass; st.see.geometry.attributes.position.needsUpdate = true; }
    if (gleich) this.stueck?.(k, platz, z0, z0 - L); else this.offen = [k, platz, z0, z0 - L];
  }
}
import { Mesh as MeshC } from 'three';
export { rausch, fbm };
