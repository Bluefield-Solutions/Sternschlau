// Malkasten für die beiden 3D-Belohnungsspiele: eigene Shader statt der three.js-Standardmaterialien.
// Alle Materialien teilen sich dieselben Licht-, Luft- und Zeitwerte (WELT), dadurch passt die Farbstimmung überall zusammen.
import {
  ShaderMaterial, DataTexture, RGBAFormat, HalfFloatType, UnsignedByteType, RepeatWrapping, LinearFilter,
  LinearMipmapLinearFilter, Color, Vector3, Vector2, Vector4, DoubleSide, FrontSide, BackSide, AdditiveBlending, NormalBlending,
  DataUtils, SphereGeometry, Mesh, BufferGeometry, BufferAttribute, Points, InstancedBufferGeometry, InstancedBufferAttribute, AlwaysStencilFunc, ReplaceStencilOp, EqualStencilFunc,
} from 'three';

/* ---------- Rauschen (Prozessor) ---------- */
const H = new Uint16Array(65536);
{ let s = 1234567; for (let i = 0; i < 65536; i++) { s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5 | 0; H[i] = (s ^ (s >>> 14)) & 65535; } }
const gitter = (x, y) => H[(H[x & 65535] + y) & 65535] / 65535;
/** weiches Werterauschen 0…1 */
export function rausch(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y); let a = x - xi, b = y - yi;
  a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
  const p = gitter(xi, yi), q = gitter(xi + 1, yi), r = gitter(xi, yi + 1), s = gitter(xi + 1, yi + 1);
  return p + (q - p) * a + (r - p + (p - q - r + s) * a) * b;
}
export function fbm(x, y, n = 4) { let v = 0, a = .5, s = 0; for (let i = 0; i < n; i++) { v += a * rausch(x, y); s += a; a *= .5; x = x * 2.03 + 17.1; y = y * 2.03 - 9.7; } return v / s; }
export function grat(x, y, n = 4) { let v = 0, a = .5, s = 0, w = 1; for (let i = 0; i < n; i++) { let k = 1 - Math.abs(2 * rausch(x, y) - 1); k *= k; v += a * k * w; s += a; w = Math.min(1, k * 1.6); a *= .5; x = x * 2.07 + 31.3; y = y * 2.07 + 11.9; } return v / s; }

function rauschTextur() {
  const N = 256, d = new Uint8Array(N * N * 4), f = new Float32Array(N * N);
  const per = (x, y, p, o) => { const xi = Math.floor(x), yi = Math.floor(y); let a = x - xi, b = y - yi; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
    const g = (i, j) => gitter(((i % p) + p) % p + o * 131, ((j % p) + p) % p + o * 57); const A = g(xi, yi), B = g(xi + 1, yi), C = g(xi, yi + 1), D = g(xi + 1, yi + 1); return A + (B - A) * a + (C - A + (A - B - C + D) * a) * b; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N; let r = 0, g = 0, a = .5, p = 6;
    for (let i = 0; i < 5; i++) { const n = per(u * p, v * p, p, i); r += a * n; g += a * (1 - Math.abs(2 * per(u * p, v * p, p, i + 9) - 1)); a *= .5; p *= 2; }
    f[y * N + x] = r; const k = (y * N + x) * 4; d[k] = Math.min(255, Math.max(0, (r - .22) * 1.8 * 255)); d[k + 1] = Math.min(255, g * 262); d[k + 3] = per(u * 64, v * 64, 64, 21) * 255;
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) d[(y * N + x) * 4 + 2] = Math.max(0, Math.min(255, 128 + (f[y * N + (x + 2) % N] - f[y * N + (x + N - 2) % N]) * 900));
  const t = new DataTexture(d, N, N, RGBAFormat, UnsignedByteType); t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
// Gratlinien der fernen Bergketten als eindimensionale Höhentextur (3 Ketten + Kleinform)
function gratTextur(seed) {
  const N = 2048, d = new Uint16Array(N * 4), z = new Array(4);
  const p1 = (x, p, o) => { const i = Math.floor(x); let a = x - i; a = a * a * (3 - 2 * a); const g = k => gitter(((k % p) + p) % p + 7 + o * 311, seed + o); return g(i) + (g(i + 1) - g(i)) * a; };
  const spitz = (x, p, o) => { const i = Math.floor(x), a = x - i; const g = k => gitter(((k % p) + p) % p + 7 + o * 311, seed + o); return g(i) + (g(i + 1) - g(i)) * a; };
  const roh = [0, 1, 2, 3].map(k => { // je Kette: schroffe Gipfel aus gefalteten Oktaven, auf 0…1 gestreckt
    const f = new Float32Array(N), b = [10, 14, 16, 40][k]; let lo = 9, hi = -9;
    for (let i = 0; i < N; i++) { const u = i / N; let v = 0, a = .55, p = b; for (let o = 0; o < 6; o++) { let n = o > 1 ? spitz(u * p, p, k * 9 + o) : p1(u * p, p, k * 9 + o); if (k < 2 && o < 3) n = Math.pow(1 - Math.abs(2 * n - 1), 1.25); v += a * n; a *= k < 2 ? .50 : .47; p *= 2; } f[i] = v; lo = Math.min(lo, v); hi = Math.max(hi, v); }
    return f.map(v => (v - lo) / (hi - lo));
  });
  for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++) d[i * 4 + k] = DataUtils.toHalfFloat(roh[k][i]);
  const t = new DataTexture(d, N, 1, RGBAFormat, HalfFloatType); t.wrapS = RepeatWrapping; t.magFilter = t.minFilter = LinearFilter; t.needsUpdate = true; return t;
}

/* ---------- gemeinsame Weltwerte ---------- */
export function neueWelt(seed = 1) {
  return {
    uZeit: { value: 0 }, uSonne: { value: new Vector3(-.5, .6, -.4).normalize() }, uSonnenlicht: { value: new Color(1, 1, 1) },
    uHimmelslicht: { value: new Color(.5, .6, .8) }, uBodenlicht: { value: new Color(.3, .3, .2) }, uZenit: { value: new Color(.1, .35, .8) },
    uHorizont: { value: new Color(.7, .85, .95) }, uGlut: { value: new Color(1, .7, .4) }, uNebel: { value: .0016 }, uTalnebel: { value: 0 },
    uLampen: { value: 0 }, uNacht: { value: 0 }, uBlitz: { value: new Color(0, 0, 0) }, uKruemm: { value: .00006 }, uFuell: { value: .12 },
    uRausch: { value: rauschTextur() }, uGrate: { value: gratTextur(seed) }, uPan: { value: 0 }, uFern: { value: new Vector3(.2, .15, .1) }, uFernFarbe: { value: new Color(.3, .4, .5) },
    uSchneeFern: { value: .55 }, uWolken: { value: .5 }, uMond: { value: new Vector3(.4, .45, -.8).normalize() }, uAurora: { value: 0 }, uPx: { value: 1 }, uWind: { value: 1 },
    uStreif: { value: 0 }, uFernDunst: { value: new Vector2(.50, .55) }, uLochA: { value: new Vector4(0, -999, 0, 0) }, uLochB: { value: new Vector4(0, -999, 0, 0) }, uLochAi: { value: new Vector3(0, -999, 0) }, uLochBi: { value: new Vector3(0, -999, 0) },
  };
}

const KOPF = /* glsl */`
precision highp float;
uniform float uZeit, uNebel, uTalnebel, uLampen, uNacht, uKruemm, uFuell;
uniform vec3 uSonne, uSonnenlicht, uHimmelslicht, uBodenlicht, uZenit, uHorizont, uGlut, uBlitz;
uniform sampler2D uRausch;
float sst(float a, float b, float x){ float t = clamp((x-a)/(b-a), 0.0, 1.0); return t*t*(3.0-2.0*t); }
`;
const LUFT = /* glsl */`
vec3 luft(vec3 r){
  float h = clamp(r.y, 0.0, 1.0), s = max(dot(r, uSonne), 0.0);
  vec3 c = mix(uHorizont, uZenit, 1.0 - exp(-h * 3.4));
  float s2 = s*s, s8 = s2*s2*s2*s2;
  c += uGlut * (s2*s2*.22*exp(-h*2.6) + s8*.34*exp(-h*1.2));
  return c;
}
vec3 dunst(vec3 farbe, vec3 weltPos){
  vec3 v = weltPos - cameraPosition; float d = length(v); vec3 r = v/d;
  float f = d*uNebel; f = 1.0 - exp(-f*f*.62 - f*.28);
  float tal = uTalnebel * exp(-max(weltPos.y,0.0)*.085) * (1.0-exp(-d*.006));
  f = clamp(f + tal*(1.0-f), 0.0, 1.0);
  return mix(farbe, luft(vec3(r.x, max(r.y,0.0)*.6+.015, r.z)), f);
}
vec3 licht(vec3 farbe, vec3 n, vec3 v, float schatten, float glanz){
  float l = dot(n, uSonne), w = sst(-.32, .95, l);
  vec3 hemi = mix(uBodenlicht, uHimmelslicht, n.y*.5+.5) + uBlitz*(n.y*.4+.6);
  vec3 c = farbe * (hemi + uSonnenlicht*w*schatten);
  float rand = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  c += (uHimmelslicht*.55 + uSonnenlicht*max(0.0, .35+l*.5)*.5) * rand * (.22 + farbe*.5) * schatten;
  if (glanz > .01) { vec3 hv = normalize(uSonne + v); float sp = pow(max(dot(n, hv), 0.0), 48.0); c += (uSonnenlicht*sp*1.1 + luft(reflect(-v, n))*.18*rand) * glanz; }
  return c;
}
vec4 fertig(vec3 c, float a){
  c = max(c, vec3(0.0));
  c = c * (1.0 + c*.05) / (1.0 + c*.24);        // sanfte Schulter, damit Lichter nicht ausreißen
  c = mix(vec3(dot(c, vec3(.2126,.7152,.0722))), c, 1.06);
  c = pow(max(c, vec3(0.0)), vec3(1.0/2.2));
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453) - .5) / 200.0;
  return vec4(c, a);
}
`;
const HIMMEL = /* glsl */`
uniform sampler2D uGrate; uniform vec3 uFern, uFernFarbe, uMond; uniform vec2 uFernDunst; uniform float uPan, uSchneeFern, uWolken, uAurora;
vec3 himmel(vec3 r){
  vec3 c = luft(r);
  float s = dot(r, uSonne);
  c += uGlut * (sst(.99935,.99975,s)*3.2 + pow(max(s,0.0),420.0)*.9) * (1.0-uNacht);
  if (uNacht > .01) {                               // Mond mit Hof und weichen Flecken
    float m = dot(r, uMond); vec3 q = normalize(cross(uMond, vec3(0.,1.,0.))), o = cross(q, uMond); vec2 mp = vec2(dot(r,q), dot(r,o))/.052;
    float sch = sst(1.0,.94,length(mp))*step(0.0,m);
    float fl = sst(.45,.62,textureLod(uRausch, mp*.055+.31, 1.0).r);
    c = mix(c, vec3(1.5,1.42,1.18)*(1.0-.17*fl)*(1.0-.16*dot(mp,mp)), sch*uNacht);
    c += vec3(.55,.62,.85)*(pow(max(m,0.0),60.0)*.22 + pow(max(m,0.0),700.0)*.5)*uNacht*(1.0-sch);
  }
  if (r.y > .01 && uWolken > .01) {                 // Schleierwolken
    vec2 p = r.xz/(r.y+.16); float a = textureLod(uRausch, p*vec2(.045,.12)+vec2(uZeit*.0012,.2), .5).r, b = textureLod(uRausch, p*vec2(.16,.3)-vec2(uZeit*.002,0.), .5).r;
    float w = sst(.60,1.02,a*.72+b*.36)*sst(.03,.2,r.y)*uWolken;
    c = mix(c, uHorizont*.62 + uSonnenlicht*.34*(1.0-uNacht) + uHimmelslicht*.25 + uGlut*pow(max(s,0.0),6.0)*.6, w*.8);
  }
#ifdef AURORA
  if (r.y > .04 && uAurora > .01) {                 // Nordlicht: drei wehende Vorhänge, unten hell, nach oben auslaufend
    float u = atan(r.x, -r.z), t = uZeit*.012; vec3 au = vec3(0.0);
    for (int i=0;i<3;i++){ float k = float(i), fa = textureLod(uRausch, vec2(u*.085+t*.6+k*.37, .21+k*.31+t*.25), 1.0).r-.5;
      float saum = .20 + k*.105 + fa*.34 + .045*sin(u*(3.1+k)+t*22.0+k*2.0), h = (r.y-saum)/(.30+.10*k);
      float falte = u*(5.5+k*1.7) + fa*9.0 + h*.35, strahl = textureLod(uRausch, vec2(falte*.11+t*1.4, .13+k*.3), 0.0).a*.75 + textureLod(uRausch, vec2(falte*.36-t*2.0, .57+k*.2), 0.0).r*.55;
      float kraft = sst(-.02,.09,h)*exp(-max(h,0.0)*(2.1-.7*strahl))*sst(.22,.95,strahl)*(.55+.9*textureLod(uRausch, vec2(u*.06-t*.8, .8+k*.13), 1.0).g);
      vec3 f = mix(vec3(.16,1.0,.55), vec3(.10,.74,.98), sst(.12,.55,h)); f = mix(f, vec3(.74,.30,.98), sst(.45,1.15,h)); au += f*kraft*(1.15-.25*k); }
    c += au*uAurora*sst(.05,.16,r.y)*sst(3.1,2.3,abs(u))*.62;
  }
#endif
  return c;
}
// Himmel samt drei Bergketten in Luftperspektive; derselbe Aufruf liefert auch die Spiegelung im See
vec3 panorama(vec3 r){
  vec3 c = himmel(r); float e = r.y/max(length(r.xz), .001), px = max(fwidth(e), .0004)*.9;
  if (e < .75) {
    float u = atan(r.x, -r.z)*.1591549; vec3 bod = luft(vec3(r.x,.015,r.z));
    vec2 g3 = textureLod(uGrate, vec2(u*1.0+uPan*.25, .5), 0.0).xw; float k3 = uFern.x*(.30+.78*g3.x)+.010*g3.y, a3 = sst(-px,px,k3-e);
    vec2 g2 = textureLod(uGrate, vec2(u*1.0+uPan*.5+.37, .5), 0.0).yw; float k2 = uFern.y*(.20+.85*g2.x)+.006*g2.y, a2 = sst(-px,px,k2-e);
    float g1 = textureLod(uGrate, vec2(u*2.0+uPan+.71, .5), 0.0).z; float k1 = uFern.z*(.15+.85*g1), a1 = sst(-px,px,k1-e);
    vec4 n = textureLod(uRausch, vec2(u*17.0+uPan*8.0, e*2.4+u*5.0), 0.0), m = textureLod(uRausch, vec2(u*41.0+e*3.0+uPan*16.0, e*6.0), 0.0);
    float seite = ((n.b-.5)*2.6 + (m.b-.5)*1.1)*sign(uSonne.x);
    float hell = sst(-.45,.55,seite);
    float sn3 = sst(uSchneeFern-.16, uSchneeFern+.1, e/max(k3,.001) + (n.r-.5)*.62 + (m.g-.45)*.22 + hell*.05);
    float sn2 = sst(uSchneeFern+.02, uSchneeFern+.3, e/max(k2,.001) + (n.a*.0+m.r-.5)*.5);
    vec3 lk = uHimmelslicht*.75 + uSonnenlicht*hell*.62 + uBlitz*.3;
    vec3 f3 = mix(uFernFarbe, vec3(.93,.96,1.0), sn3)*lk, f2 = mix(uFernFarbe*.72, vec3(.9,.94,1.0), sn2*.85)*lk, f1 = uFernFarbe*vec3(.42,.6,.5)*(uHimmelslicht*.8+uSonnenlicht*(.2+.4*hell));
    c = mix(c, mix(f3, bod, uFernDunst.x + (.985-uFernDunst.x)*sst(uFern.x*uFernDunst.y,.0,e)), a3);
    c = mix(c, mix(f2, bod, .34 + uFernDunst.x*.45 + (.64-uFernDunst.x*.45)*sst(.10,-.01,e)), a2);
    c = mix(c, mix(f1, bod, .30 + uFernDunst.x*.4 + (.68-uFernDunst.x*.4)*sst(.06,-.02,e)), a1);
  }
  return c;
}
`;

/* ---------- Malmaterial für alle Figuren und Bauten ---------- */
const STENCIL0 = { stencilWrite: true, stencilRef: 0, stencilFunc: AlwaysStencilFunc, stencilZPass: ReplaceStencilOp };
/**
 * opt: wind (Bäume), fluegel (Flügelbiegung), schweif (Schwanzbiegung), durch (durchscheinende Membran),
 *      wolke, spiegelnd, doppel, lampe (Lampenlicht je Instanz), nahweg (Nahausblendung), schnee
 */
export function malMaterial(welt, opt = {}) {
  const def = {}; for (const k of ['wind', 'fluegel', 'schweif', 'durch', 'wolke', 'lampe', 'nahweg', 'vogel', 'tuch']) if (opt[k]) def[k.toUpperCase()] = 1;
  const m = new ShaderMaterial({
    uniforms: { ...welt, uSchlag: { value: new Vector2(0, 0) }, uBiege: { value: new Vector2(0, 0) }, uTon: { value: new Color(1, 1, 1) }, uEigen: { value: 0 } },
    defines: def, vertexColors: true, side: opt.doppel || opt.durch ? DoubleSide : FrontSide, ...STENCIL0,
    vertexShader: /* glsl */`
      uniform float uZeit, uKruemm, uWind; uniform vec2 uSchlag, uBiege;
      attribute vec3 aExtra;
      #ifdef LAMPE
      attribute float iLicht;
      #endif
      varying vec3 vN, vW, vF, vE; varying float vL;
      void main(){
        vec3 p = position, n = normal; vF = color; vE = aExtra; vL = 0.0;
        #ifdef FLUEGEL
          { float s = p.x < 0.0 ? -1.0 : 1.0, r = max(abs(p.x)-.34, 0.0);
            float a0 = uSchlag.x, k = uSchlag.y + .001; float th = a0 + k*r;                  // Winkel wächst zur Spitze: weiche Biegung
            vec2 q = vec2((sin(th)-sin(a0))/k, (cos(a0)-cos(th))/k); vec2 nn = vec2(-sin(th), cos(th));
            p = vec3(s*(.34 + q.x + nn.x*p.y), q.y + nn.y*p.y, p.z + r*r*.018*sin(a0*1.3)); float nx = n.x*s; n = vec3(s*(cos(th)*nx + nn.x*n.y), sin(th)*nx + nn.y*n.y, n.z); }
        #endif
        #ifdef SCHWEIF
          { float t = max(p.z-.7, 0.0), t2 = t*t; p.x += t2*(uBiege.x*.075) + sin(uZeit*2.3 - t*1.15)*t*.075; p.y += t2*uBiege.y*.05 + sin(uZeit*1.9 - t*.9 + .7)*t*.065;
            n.z -= n.x*(uBiege.x*.15*t) + n.y*uBiege.y*.1*t; }
        #endif
        #ifdef TUCH
          { float t = aExtra.z; p.y += sin(uZeit*9.0 - t*5.0)*t*.12*uWind; p.x += (sin(uZeit*6.3 - t*4.0)*.10*uWind + uBiege.x*.3*t)*t; }
        #endif
        #ifdef VOGEL
          { float t = aExtra.z; p.y += sin(uZeit*7.0 + instanceMatrix[3][0]*1.7 + instanceMatrix[3][2]*.9)*t; }
        #endif
        mat4 mm = modelMatrix;
        #ifdef USE_INSTANCING
          mm = modelMatrix*instanceMatrix;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vF *= instanceColor;
        #endif
        #ifdef LAMPE
          vL = iLicht;
        #endif
        vec4 w = mm*vec4(p,1.0);
        #ifdef WIND
          { float t = aExtra.z*uWind; w.x += sin(uZeit*1.3 + w.x*.13 + w.z*.17)*t; w.z += cos(uZeit*1.1 + w.x*.11)*t*.6; }
        #endif
        vN = mat3(mm)*n; vW = w.xyz;
        vec2 dd = w.xz - cameraPosition.xz; w.y -= dot(dd,dd)*uKruemm;
        gl_Position = projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader: KOPF + LUFT + /* glsl */`
      uniform vec3 uTon; uniform float uEigen;
      varying vec3 vN, vW, vF, vE; varying float vL;
      void main(){
        #ifdef NAHWEG
          { float d = length(vW-cameraPosition), g = fract(52.9829189*fract(dot(floor(gl_FragCoord.xy), vec2(.06711056,.00583715)))); if (d < 26.0 && g > sst(7.0,26.0,d)) discard; }
        #endif
        vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; vec3 v = normalize(cameraPosition - vW), f = vF*uTon;
        float lampe = min(vE.x, 1.0), eigen = max(vE.x-1.0, 0.0);
        #ifdef WOLKE
          float o = n.y*.5+.5, s = dot(n,uSonne)*.5+.5, rand = pow(1.0-max(dot(n,v),0.0), 2.0), g = max(dot(-v,uSonne),0.0);
          vec3 c = mix(uHorizont*.55+uHimmelslicht*.38, uHimmelslicht*.62 + uSonnenlicht*.62 + uHorizont*.12, sst(.12,.95,o*.55+s*.5)) * f;
          c += uGlut*rand*(.10 + .75*g*g*g) + uBlitz*.5;
          gl_FragColor = fertig(dunst(c, vW), 1.0);
        #else
          if (lampe > .5 && eigen <= 0.0) f = mix(vec3(.10,.17,.25), f, uLampen);              // Fenster: tags Glas, nachts warm
          vec3 c = licht(f, n, v, 1.0, vE.y);
          #ifdef DURCH
            float gegen = max(dot(-n, uSonne), 0.0)*.75 + pow(max(dot(-v,uSonne),0.0),3.0)*.4; c += f*f*uSonnenlicht*gegen*.95 + f*uHimmelslicht*.16;
          #endif
          c += f*uFuell;                                                                    // kleiner Eigenton gegen tote Schatten
          c += f*vec3(1.0,.62,.28)*vL*1.5;
          if (lampe > .5 && eigen <= 0.0) c = mix(c, f*1.75, uLampen);
          c = mix(c, f*1.35, min(eigen,1.0)) + f*max(eigen-1.0,0.0); c += f*uEigen;
          gl_FragColor = fertig(dunst(c, vW), 1.0);
        #endif
      }`,
  });
  return m;
}

/* ---------- Boden ---------- */
export function bodenMaterial(welt, opt = {}) {
  return new ShaderMaterial({
    uniforms: { ...welt, uSchneeH: { value: opt.schneeHoehe ?? 95 }, uSand: { value: new Color(...(opt.sand ?? [.72, .62, .42])) } }, defines: opt.winter ? { WINTER: 1 } : {}, vertexColors: true, ...STENCIL0,
    vertexShader: /* glsl */`
      uniform float uKruemm; attribute vec3 aExtra; varying vec3 vN, vW, vF, vE;
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vN = normal; vW = w.xyz; vF = color; vE = aExtra; vec2 dd = w.xz-cameraPosition.xz; w.y -= dot(dd,dd)*uKruemm; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: KOPF + LUFT + /* glsl */`
      uniform float uSchneeH, uStreif; uniform vec4 uLochA, uLochB; uniform vec3 uLochAi, uLochBi; uniform vec3 uSand; varying vec3 vN, vW, vF, vE;
      float stollen(vec3 p, vec3 a, vec3 b){ if (b.y < -900.0) return distance(p,a); vec3 d = b-a; return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.0,1.0)); }   // Abstand zum Stollen
      void main(){
        if (stollen(vW,uLochA.xyz,uLochAi) < uLochA.w || stollen(vW,uLochB.xyz,uLochBi) < uLochB.w) discard;                     // Höhleneingänge
        vec3 n = normalize(vN), v = normalize(cameraPosition-vW); float d = length(cameraPosition-vW);
        vec4 a = texture2D(uRausch, vW.xz*.0065), b = texture2D(uRausch, vW.xz*.043 + a.rg*.2); vec3 f;
        #ifdef WINTER
          vec4 k = texture2D(uRausch, vW.xz*.21);
          n = normalize(n + vec3((b.b-.5)*.30 + (k.b-.5)*.16, 0.0, (b.r-.5)*.22));
          f = vF*(.94 + .1*b.r);
          float eis = clamp(vE.y-1.0, 0.0, 1.0), spur = min(vE.y,1.0)*(1.0-eis), qf = vE.z*13.0, zart = 1.0-sst(.9,2.6,fwidth(qf)); // frisch gewalzte Piste: feine Längsrillen
          float rille = sin(qf + (b.r-.5)*.8); f = mix(f, f*vec3(.80,.89,1.0), spur*(.30 + .30*zart*rille)); n = normalize(n + vec3(cos(qf)*.16*zart*spur, 0.0, 0.0));
          float walz = sst(.10,.0,abs(fract(vW.z*.125 + (b.r-.5)*.05)-.5))*spur*sst(70.0,20.0,d); f *= 1.0-.055*walz;
          float schatten = 1.0;
          if (uStreif > .01) { vec2 r = normalize(uSonne.xz), q2 = vec2(dot(vW.xz, r), dot(vW.xz, vec2(-r.y, r.x)));       // Schatten der Stämme und Wipfel quer über die Bahn
            float s1 = texture2D(uRausch, vec2(q2.x*.0042, q2.y*.034)).r, s2 = texture2D(uRausch, vec2(q2.x*.011+.4, q2.y*.10)).r; schatten = 1.0 - uStreif*.62*sst(.44,.66, s1*.72+s2*.36)*(1.0-.6*eis); }
          if (eis > .01) { vec4 e = texture2D(uRausch, vW.xz*vec2(.12,.035)); n = normalize(mix(n, vec3((e.b-.5)*.10, 1.0, 0.0), eis*.8)); f = mix(f, mix(vec3(.28,.66,.86), vec3(.80,.95,1.0), sst(.35,.75,e.r)), eis*.85); }
          vec3 c = licht(f, n, v, schatten, eis*.9) + f*uFuell; c += eis*luft(reflect(-v, n))*.22*pow(1.0-max(dot(n,v),0.0), 2.0);
          c += f*vec3(1.0,.50,.17)*vE.x*(1.0+.25*b.r);
          float fl = texture2D(uRausch, vW.xz*.9).a*texture2D(uRausch, vW.xz*1.37+.3).a; fl *= sst(.62,.8,fl)*sst(46.0,6.0,d);   // Schneeglitzer
          float tw = sin(uZeit*3.0 + vW.x*7.0 + vW.z*5.0 + v.x*60.0)*.5+.5;
          c += (vec3(.6,.75,1.0) + vec3(1.0,.7,.35)*vE.x*2.0 + uSonnenlicht*.8*schatten)*fl*tw*2.4;
        #else
          float steil = 1.0-n.y;
          float fels = sst(.20,.31, steil + (b.r-.5)*.24 + vE.y), sand = sst(2.1,.5, vW.y + (b.r-.5)*1.6);
          f = vF*(.74 + .40*b.r); f = mix(f, f*vec3(1.10,1.02,.76), sst(.55,.8,a.g)*.45);
          float blum = texture2D(uRausch, vW.xz*.33).a; blum = sst(.80,.90,blum)*sst(.45,.7,a.r)*sst(170.0,20.0,d)*(1.0-vE.z);
          f = mix(f, mix(vec3(1.0,.78,.16), vec3(.96,.93,.98), step(.5,b.a)), blum*.75);
          if (fels > .01) { vec4 w = texture2D(uRausch, vec2((vW.x*.8+vW.z)*.017, vW.y*.042+a.r*.2)); vec3 st = mix(vec3(.22,.21,.26), vec3(.60,.55,.52), sst(.10,.95,w.g*.85+.09*sin(vW.y*.30+w.r*4.0+a.r*3.0))); st = mix(st, vec3(.28,.40,.20), sst(.55,.75,w.r)*sst(85.0,40.0,vW.y)*.45); f = mix(f, st, fels); }
          float schnee = sst(-9.0, 9.0, vW.y - uSchneeH + (a.r-.5)*46.0 + (b.r-.5)*22.0)*sst(.66,.46, steil+(b.g-.5)*.2);
          f = mix(f, vec3(.92,.95,1.0), schnee); f = mix(f, uSand, sand*(1.0-fels));
          n = normalize(n + vec3((b.b-.5)*(.25+.5*fels), 0.0, (b.r-.5)*.3*fels));
          float ws = texture2D(uRausch, vW.xz*.0021 + uZeit*.0022).r, schatten = mix(1.0, .56, sst(.54,.70,ws)*(1.0-uNacht)*(1.0-uTalnebel*.8));      // Wolkenschatten
          vec3 c = licht(f, n, v, schatten, 0.0) + f*uFuell*.6;
          c += f*vec3(1.0,.62,.28)*vE.x*uLampen*1.7;
        #endif
        gl_FragColor = fertig(dunst(c, vW), 1.0);
      }`,
  });
}

/* ---------- See mit Spiegelung ---------- */
export function wasserMaterial(welt, opt = {}) {
  return new ShaderMaterial({
    uniforms: { ...welt, uTief: { value: new Color(opt.tief ?? 0x0c8ea8) }, uFlach: { value: new Color(opt.flach ?? 0x74e6d2) } }, defines: { ...(opt.aurora ? { AURORA: 1 } : {}), ...(opt.eis ? { EIS: 1 } : {}) },
    stencilWrite: true, stencilRef: 1, stencilFunc: AlwaysStencilFunc, stencilZPass: ReplaceStencilOp,
    vertexShader: /* glsl */`
      uniform float uKruemm; attribute float aTiefe; varying vec3 vW; varying float vT;
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vT = aTiefe; vec2 dd = w.xz-cameraPosition.xz; w.y -= dot(dd,dd)*uKruemm; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: KOPF + LUFT + HIMMEL + /* glsl */`
      uniform vec3 uTief, uFlach; varying vec3 vW; varying float vT;
      void main(){
        vec3 v = normalize(vW-cameraPosition); float d = length(vW-cameraPosition);
        vec2 p = vW.xz; vec4 a = texture2D(uRausch, p*vec2(.020,.034)+vec2(uZeit*.010,uZeit*.017)), b = texture2D(uRausch, p*vec2(.075,.11)-vec2(uZeit*.021,-uZeit*.012));
        float ruhe = 1.0/(1.0+d*.012); vec2 w = (vec2(a.b,a.r)-.5)*.055 + (vec2(b.b,b.r)-.5)*.12*ruhe;
        #ifdef EIS
          w *= .16;
        #endif
        vec3 n = normalize(vec3(w.x*.8, 1.0, w.y*1.1)), r = reflect(v, n); r.y = abs(r.y)+.004;
        float fr = .05 + .80*pow(1.0-max(dot(n,-v),0.0), 3.6);
        #ifdef EIS
          fr = .16 + .74*pow(1.0-max(dot(n,-v),0.0), 2.6);
        #endif
        vec3 sp = panorama(normalize(vec3(r.x, r.y*1.0, r.z)));
        float t = clamp(-vT/7.0, 0.0, 1.0); vec3 tief = mix(uFlach, uTief, sst(0.0,.75,t))*(uHimmelslicht*.95+uSonnenlicht*.42*max(uSonne.y,.35)+uBlitz*.6);
        vec3 c = mix(tief, sp, fr);
        vec3 l = uNacht > .5 ? uMond : uSonne; float g = pow(max(dot(r,l),0.0), 220.0), funk = sst(.60,.78,b.a*.55+b.r*.5);
        c += mix(uGlut*2.4, vec3(1.0,.98,.86), step(.5,uNacht))*(g*mix(1.3,.42,step(.5,uNacht)) + pow(max(dot(r,l),0.0),26.0)*funk*mix(.55,.30,step(.5,uNacht)));
        float welle = sin(vT*3.2 + uZeit*1.1 + a.r*7.0)*.5+.5, schaum = sst(-1.5,-.1,vT)*sst(.45,.8,welle*.7+b.r*.5) + sst(-.35,.0,vT)*.7;
        #ifdef EIS
          vec4 e = texture2D(uRausch, p*.021), k = texture2D(uRausch, p*.09); float riss = pow(1.0-abs(e.g*2.0-1.0), 22.0) + pow(1.0-abs(k.g*2.0-1.0), 26.0)*.6, schnee = sst(.56,.74, e.r*.7+k.r*.36);
          c += vec3(.62,.9,1.0)*(uHimmelslicht+uSonnenlicht*.3)*riss*.5*sst(260.0,20.0,d); c = mix(c, vec3(.86,.93,1.0)*(uHimmelslicht*.8+uSonnenlicht*.5), schnee*.62); schaum = sst(-1.2,.0,vT);
        #endif
        c = mix(c, (uHimmelslicht+uSonnenlicht)*.75, clamp(schaum,0.0,1.0)*.6);
        gl_FragColor = fertig(dunst(c, vW), 1.0);
      }`,
  });
}

/* ---------- Wolkenmeer: liegt dort, wo sonst der See wäre ---------- */
export function wolkenmeerMaterial(welt) {
  return new ShaderMaterial({
    uniforms: welt, stencilWrite: true, stencilRef: 0, stencilFunc: AlwaysStencilFunc, stencilZPass: ReplaceStencilOp,
    vertexShader: /* glsl */`
      uniform float uKruemm, uZeit; attribute float aTiefe; varying vec3 vW; varying float vT;
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vT = aTiefe; w.y += sin(w.x*.045+uZeit*.10)*1.5 + sin(w.z*.052-uZeit*.08+w.x*.02)*1.7; vW = w.xyz; vec2 dd = w.xz-cameraPosition.xz; w.y -= dot(dd,dd)*uKruemm; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: KOPF + LUFT + /* glsl */`
      varying vec3 vW; varying float vT;
      float ballen(vec2 p){ vec2 z = vec2(uZeit*.0011, uZeit*.0007); float a = textureLod(uRausch, p*.0040+z, 2.6).g, b = textureLod(uRausch, p*.0105-z*1.6+a*.08, 2.4).g, k = textureLod(uRausch, p*.027+z*2.0, 2.2).g; return 1.0 - (a*.60 + b*.40 + k*.16); }
      void main(){
        vec3 v = normalize(cameraPosition-vW); float d = length(cameraPosition-vW), e = 2.4 + d*.012; vec2 p = vW.xz - v.xz/max(v.y,.25)*7.0*ballen(vW.xz);
        float h = ballen(p), hx = ballen(p+vec2(e,0.0)), hz = ballen(p+vec2(0.0,e)); vec3 n = normalize(vec3((h-hx)*24.0/e, 1.0, (h-hz)*24.0/e));
        float s = dot(n,uSonne)*.5+.5, tief = sst(.22,.62,h), g = max(dot(-v,uSonne),0.0);
        vec3 schatten = uHimmelslicht*.62+uZenit*.22+uHorizont*.20, hell = uHimmelslicht*.62+uSonnenlicht*.44+uHorizont*.24;
        vec3 c = mix(schatten, hell, sst(.40,.95, s*.72+tief*.42)); c = mix(c, schatten*.92, (1.0-tief)*.45);
        c += uGlut*(.06+.55*g*g*g)*tief; c += uBlitz*.4*tief;
        gl_FragColor = fertig(dunst(c, vW + vec3(0.0,14.0,0.0)), 1.0);
      }`,
  });
}

/* ---------- Himmelskuppel ---------- */
export function himmelskuppel(welt, opt = {}) {
  const m = new ShaderMaterial({
    uniforms: welt, side: BackSide, depthWrite: false, depthTest: true, defines: opt.aurora ? { AURORA: 1 } : {},
    vertexShader: `varying vec3 vR; void main(){ vR = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.0); gl_Position = p.xyww; }`,
    fragmentShader: KOPF + LUFT + HIMMEL + `varying vec3 vR; void main(){ gl_FragColor = fertig(panorama(normalize(vR)), 1.0); }`,
  });
  const k = new Mesh(new SphereGeometry(10, 32, 20), m); k.frustumCulled = false; k.renderOrder = 5; return k; // nach dem Boden: spart Füllrate
}

export function sternenfeld(welt, anzahl = 520, zz = Math.random) {
  const g = new BufferGeometry(), p = new Float32Array(anzahl * 3), a = new Float32Array(anzahl * 3), c = new Float32Array(anzahl * 3), f = new Color();
  for (let i = 0; i < anzahl; i++) {
    const milch = i < anzahl * .45; let y = .2 + .8 * Math.pow(zz(), 1.25), w = zz() * 6.283;
    if (milch) { const t = zz() * 2 - 1; w = 5.2 + t * 1.5 + (zz() - .5) * .35; y = .2 + .75 * (t * .5 + .5) + (zz() - .5) * .28; }
    y = Math.min(.98, Math.max(.16, y)); const r = Math.sqrt(1 - y * y); p.set([Math.cos(w) * r, y, Math.sin(w) * r], i * 3);
    a.set([Math.pow(zz(), 6) * 3.2 + (milch ? .9 : 1.2), zz() * 6.28, .6 + zz() * 2.4], i * 3);
    f.set([0xffffff, 0xcfe2ff, 0xffe7bd, 0xffd0c0][Math.floor(zz() * 4)]); c.set([f.r, f.g, f.b], i * 3);
  }
  g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('aA', new BufferAttribute(a, 3)); g.setAttribute('aC', new BufferAttribute(c, 3));
  const m = new ShaderMaterial({
    uniforms: welt, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `uniform float uZeit,uPx; attribute vec3 aA,aC; varying vec3 vC; varying float vG; void main(){ vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*10.0,1.0); gl_Position = p.xyww; vG = aA.x; gl_PointSize = (aA.x*2.6+1.6)*uPx; vC = aC*(.65+.35*sin(uZeit*aA.z+aA.y)); }`,
    fragmentShader: `precision highp float; uniform float uNacht; varying vec3 vC; varying float vG; void main(){ vec2 q = gl_PointCoord*2.0-1.0; float r = length(q), a = exp(-r*r*7.0)*1.2; if (vG>2.2) a += max(0.0,1.0-abs(q.x)*9.0)*exp(-abs(q.y)*3.4)*.7+max(0.0,1.0-abs(q.y)*9.0)*exp(-abs(q.x)*3.4)*.7; gl_FragColor = vec4(vC*a*uNacht, 1.0); }`,
  });
  const s = new Points(g, m); s.frustumCulled = false; s.renderOrder = 6; return s;
}

/* ---------- Teilchen (Funken, Sternchen, Schneestaub, Wolkenflocken) ---------- */
export class Teilchen {
  // art: 0 Funke, 1 Sternchen, 2 weiche Flocke (deckend gemischt), 3 Ring
  constructor(welt, max = 500) {
    this.max = max; this.n = 0; this.p = new Float32Array(max * 3); this.c = new Float32Array(max * 4); this.a = new Float32Array(max * 3); this.v = new Float32Array(max * 3); this.l = new Float32Array(max * 4);
    const g = new BufferGeometry(); g.setAttribute('position', this.ap = new BufferAttribute(this.p, 3)); g.setAttribute('aC', this.ac = new BufferAttribute(this.c, 4)); g.setAttribute('aA', this.aa = new BufferAttribute(this.a, 3));
    const m = new ShaderMaterial({
      uniforms: welt, transparent: true, depthWrite: false, blending: NormalBlending, premultipliedAlpha: true,
      vertexShader: `uniform float uPx,uKruemm; attribute vec4 aC; attribute vec3 aA; varying vec4 vC; varying vec2 vA; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vec2 dd=w.xz-cameraPosition.xz; w.y-=dot(dd,dd)*uKruemm; float weich = step(1.5,aA.y)*step(aA.y,2.5); vec3 zk = cameraPosition-w.xyz; float zd = length(zk); w.xyz += zk*weich*min(.25, 1.1/zd); vec4 m = viewMatrix*w; gl_Position = projectionMatrix*m; gl_PointSize = min(aA.x*uPx*projectionMatrix[1][1]*420.0/max(-m.z,.6), 220.0*uPx); vC = aC; vC.a *= mix(1.0, smoothstep(2.0,7.0,zd), weich); vA = aA.yz; if (aC.a<=0.0) gl_Position = vec4(2.0,2.0,2.0,1.0); }`,
      fragmentShader: `precision highp float; varying vec4 vC; varying vec2 vA; float sst(float a, float b, float x){ float t = clamp((x-a)/(b-a), 0.0, 1.0); return t*t*(3.0-2.0*t); }
        float stern5(vec2 p, float r, float rf){ const vec2 k1=vec2(.809016994,-.587785252), k2=vec2(-.809016994,-.587785252); p.x=abs(p.x); p-=2.*max(dot(k1,p),0.)*k1; p-=2.*max(dot(k2,p),0.)*k2; p.x=abs(p.x); p.y-=r; vec2 ba=rf*vec2(.587785252,.809016994)-vec2(0.,1.); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r); return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y); }
        void main(){ vec2 q = gl_PointCoord*2.0-1.0; float s=sin(vA.y),c=cos(vA.y); q = mat2(c,-s,s,c)*q; float r=length(q), a, add=1.0;
        if (vA.x<.5) a = exp(-r*r*5.0)+.8*exp(-r*r*30.0);
        else if (vA.x<1.5) { a = sst(.05,-.05, stern5(vec2(q.x,-q.y), .74, .5)-.08) + exp(-r*r*6.0)*.35; add=.35; }
        else if (vA.x<2.5) { a = sst(1.0,.15,r); add=0.0; }
        else { a = sst(.16,.0,abs(r-.78)); }
        a*=vC.a; if (a<.004) discard; vec3 f = pow(max(vC.rgb,0.0), vec3(1.0/2.2)); gl_FragColor = vec4(f*min(a,1.5), clamp(a,0.0,1.0)*(1.0-add)); }`,
    });
    this.netz = new Points(g, m); this.netz.frustumCulled = false; this.netz.renderOrder = 20; this.f = new Color();
  }
  neu(x, y, z, vx, vy, vz, farbe, groesse, dauer, art = 0, schwer = 0, brems = 1) {
    const i = this.n; this.n = (i + 1) % this.max; const j = i * 3, k = i * 4; this.f.set(farbe);
    this.p[j] = x; this.p[j + 1] = y; this.p[j + 2] = z; this.v[j] = vx; this.v[j + 1] = vy; this.v[j + 2] = vz;
    this.c[k] = this.f.r; this.c[k + 1] = this.f.g; this.c[k + 2] = this.f.b; this.c[k + 3] = 1; this.a[j] = groesse; this.a[j + 1] = art; this.a[j + 2] = Math.random() * 6.28;
    this.l[k] = dauer; this.l[k + 1] = dauer; this.l[k + 2] = schwer; this.l[k + 3] = brems;
  }
  schritt(dt, zug = 0) {
    const { p, v, l, c, a } = this;
    for (let i = 0; i < this.max; i++) {
      const k = i * 4; if (l[k] <= 0) continue; l[k] -= dt; const j = i * 3; if (l[k] <= 0) { c[k + 3] = 0; continue; }
      const b = Math.exp(-l[k + 3] * dt); v[j] *= b; v[j + 1] = v[j + 1] * b - l[k + 2] * dt; v[j + 2] *= b;
      p[j] += v[j] * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += (v[j + 2] + zug) * dt; a[j + 2] += dt * 1.6;
      const t = l[k] / l[k + 1]; c[k + 3] = a[j + 1] === 2 ? Math.min(1, (1 - t) * 6) * t * .75 : Math.min(1, t * 1.7);
      if (a[j + 1] === 2) a[j] *= 1 + dt * .9;
    }
    this.ap.needsUpdate = this.ac.needsUpdate = this.aa.needsUpdate = true;
  }
}

/* ---------- Lichthöfe (Laternen, Himmelslaternen, Feuerfliegen) als eine Punktwolke ---------- */
export class Lichter {
  constructor(welt, max, { spiegel = false } = {}) {
    this.max = max; this.p = new Float32Array(max * 3); this.c = new Float32Array(max * 4);
    const g = new BufferGeometry(); g.setAttribute('position', this.ap = new BufferAttribute(this.p, 3)); g.setAttribute('aC', this.ac = new BufferAttribute(this.c, 4));
    const mk = sp => new ShaderMaterial({
      uniforms: welt, transparent: true, depthWrite: false, depthTest: !sp, blending: AdditiveBlending, defines: sp ? { SPIEGEL: 1 } : {},
      ...(sp ? { stencilWrite: true, stencilRef: 1, stencilFunc: EqualStencilFunc } : {}),
      vertexShader: `uniform float uPx,uKruemm,uZeit,uNebel; attribute vec4 aC; varying vec3 vC; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vec2 dd=w.xz-cameraPosition.xz; if (aC.a < 1.3) w.xyz += vec3(sin(uZeit*.9+w.z*3.1), sin(uZeit*1.3+w.x*2.3)*.7, cos(uZeit*.8+w.x*3.7))*.9;   // kleine Lichter schwirren wie Glühwürmchen
        #ifdef SPIEGEL
        w.y = -w.y; w.x += sin(uZeit*2.0+w.z*.7)*.25;
        #endif
        w.y-=dot(dd,dd)*uKruemm; vec4 m = viewMatrix*w; gl_Position = projectionMatrix*m; float s = aC.a*uPx*projectionMatrix[1][1]*420.0/max(-m.z,.6);
        gl_PointSize = clamp(s, aC.a>0.0?3.0*uPx:0.0, 300.0*uPx); float f = length(dd)*uNebel; vC = aC.rgb*exp(-f*f*.62-f*.2)*(.9+.1*sin(uZeit*5.0+w.x*3.0+w.z)); if (aC.a<=0.0) gl_Position = vec4(2.0,2.0,2.0,1.0); }`,
      fragmentShader: `precision highp float; varying vec3 vC; void main(){ vec2 q = gl_PointCoord*2.0-1.0;
        #ifdef SPIEGEL
        q.x *= 2.2; q.y *= .9;
        #endif
        float r=length(q); if (r>1.0) discard; float a = exp(-r*r*9.0)*.55 + exp(-r*r*60.0)*1.3 + pow(1.0-r,2.0)*.16;
        #ifdef SPIEGEL
        a *= .5;
        #endif
        gl_FragColor = vec4(pow(vC*a, vec3(.8)), 1.0); }`,
    });
    this.netz = new Points(g, mk(false)); this.netz.frustumCulled = false; this.netz.renderOrder = 18; this.spiegel = null;
    if (spiegel) { this.spiegel = new Points(g, mk(true)); this.spiegel.frustumCulled = false; this.spiegel.renderOrder = 8; }
    this.f = new Color();
  }
  setze(i, x, y, z, farbe, groesse, staerke = 1) { this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z; const f = this.f.set(farbe); this.c[i * 4] = f.r * staerke; this.c[i * 4 + 1] = f.g * staerke; this.c[i * 4 + 2] = f.b * staerke; this.c[i * 4 + 3] = groesse; }
  aus(i) { this.c[i * 4 + 3] = 0; }
  neu() { this.ap.needsUpdate = this.ac.needsUpdate = true; }
}

/* ---------- Schneefall: läuft ganz auf der Grafikkarte, umhüllt immer die Kamera ---------- */
export function schneefall(welt, n = 650, kasten = [46, 26, 60]) {
  const g = new BufferGeometry(), p = new Float32Array(n * 3), a = new Float32Array(n * 2); for (let i = 0; i < n; i++) { p.set([Math.random() * kasten[0], Math.random() * kasten[1], Math.random() * kasten[2]], i * 3); a.set([.5 + Math.random() * Math.random() * 1.5, Math.random() * 6.28], i * 2); }
  g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('aA', new BufferAttribute(a, 2)); const u = { ...welt, uKasten: { value: new Vector3(...kasten) }, uStark: { value: 1 } };
  const m = new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: `uniform float uZeit,uPx,uStark; uniform vec3 uKasten; attribute vec2 aA; varying float vA; void main(){ vec3 p = position; p.y -= uZeit*(1.3+aA.x*.9); p.x += sin(uZeit*.7+aA.y)*1.1 + uZeit*.5; p = mod(p-cameraPosition, uKasten)-uKasten*vec3(.5,.45,.5); vec4 m = viewMatrix*vec4(p+cameraPosition,1.0); gl_Position = projectionMatrix*m; float d = -m.z; gl_PointSize = clamp(aA.x*uPx*52.0/max(d,.5), 1.0, 13.0*uPx); vA = smoothstep(.8,4.0,d)*(1.0-smoothstep(uKasten.z*.32,uKasten.z*.5,d))*uStark; }`,
    fragmentShader: `precision highp float; uniform vec3 uHimmelslicht; varying float vA; void main(){ vec2 q = gl_PointCoord*2.0-1.0; float a = (1.0-smoothstep(.2,1.0,length(q)))*vA*.8; gl_FragColor = vec4(mix(vec3(.86,.91,1.0), vec3(1.0), .5), a); }` });
  const s = new Points(g, m); s.frustumCulled = false; s.renderOrder = 22; s.stark = u.uStark; return s;
}

/* ---------- Schattenfleck (Instanzen) ---------- */
export function schattenMaterial(welt, farbe = 0x16324a, staerke = .42) {
  return new ShaderMaterial({
    uniforms: { ...welt, uFarbe: { value: new Color(farbe) }, uStaerke: { value: staerke } }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: `uniform float uKruemm; varying vec2 vQ; varying vec3 vW; void main(){ mat4 mm = modelMatrix;
      #ifdef USE_INSTANCING
      mm = modelMatrix*instanceMatrix;
      #endif
      vec4 w = mm*vec4(position,1.0); vQ = uv*2.0-1.0; vW = w.xyz; vec2 dd=w.xz-cameraPosition.xz; w.y-=dot(dd,dd)*uKruemm; vec3 zk = cameraPosition-w.xyz; w.xyz += zk*min(.35, 2.6/length(zk)); gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `precision highp float; float sst(float a, float b, float x){ float t = clamp((x-a)/(b-a), 0.0, 1.0); return t*t*(3.0-2.0*t); } uniform vec3 uFarbe; uniform float uStaerke,uNebel; varying vec2 vQ; varying vec3 vW; void main(){ float r = length(vQ); if (r>1.0) discard; float f = length(vW-cameraPosition)*uNebel; gl_FragColor = vec4(pow(uFarbe,vec3(1.0/2.2)), (1.0-sst(.15,1.0,r))*uStaerke*exp(-f*1.4)); }`,
  });
}
export { KOPF, LUFT, HIMMEL };

/* ---------- Eisspur: schmales Band, auf dem Lichtpfeile nach vorn laufen ---------- */
export function eisspurMaterial(welt) {
  return new ShaderMaterial({ uniforms: { ...welt, uAn: { value: 0 } }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    vertexShader: `uniform float uKruemm; attribute vec2 aB; varying vec2 vB; varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vB = aB; vW = w.xyz; vec2 dd=w.xz-cameraPosition.xz; w.y-=dot(dd,dd)*uKruemm; vec3 zk = cameraPosition-w.xyz; w.xyz += zk*min(.3, 1.2/length(zk)); gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: KOPF + `uniform float uAn; varying vec2 vB; varying vec3 vW; void main(){ float x = vB.x, y = vB.y, d = length(vW-cameraPosition); vec4 e = texture2D(uRausch, vec2(x*.16, y*.05));
      float rand = sst(1.0,.78,abs(x)), kante = sst(.62,.86,abs(x))*rand; float pf = fract(y*.105 - uZeit*.95 + abs(x)*.20); float pfeil = sst(.0,.06,pf)*sst(.30,.16,pf)*sst(.74,.5,abs(x));
      vec3 c = mix(vec3(.05,.42,.86), vec3(.35,.86,1.0), sst(.3,.75,e.r)); c = c*(.62+uHimmelslicht*.35+uSonnenlicht*.12) + vec3(.55,.95,1.0)*kante*.75 + vec3(.8,1.0,1.0)*pfeil*(.45+uAn*.7);
      float fl = texture2D(uRausch, vW.xz*.8).a; c += vec3(1.0)*sst(.80,.95,fl)*(sin(uZeit*4.0+vW.x*9.0+vW.z*7.0)*.5+.5)*sst(50.0,8.0,d); float a = rand*(.78+.22*uAn)*exp(-d*uNebel*.8); gl_FragColor = vec4(pow(max(c,vec3(0.0)), vec3(1.0/2.2)), a); }` });
}
/* ---------- Geist der eigenen Bestfahrt: leuchtender Umriss ---------- */
export function geistMaterial(welt, farbe = 0x7fc4ff) {
  return new ShaderMaterial({ uniforms: { ...welt, uF: { value: new Color(farbe) }, uA: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `uniform float uKruemm; varying vec3 vN,vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vN = mat3(modelMatrix)*normal; vW = w.xyz; vec2 dd=w.xz-cameraPosition.xz; w.y-=dot(dd,dd)*uKruemm; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `precision highp float; uniform vec3 uF; uniform float uA,uZeit; varying vec3 vN,vW; void main(){ vec3 v = normalize(cameraPosition-vW); float r = pow(1.0-abs(dot(normalize(vN),v)), 1.7); float s = .8+.2*sin(vW.y*9.0-uZeit*5.0); float d = length(cameraPosition-vW); gl_FragColor = vec4(uF*(r*1.1+.10)*s*uA*clamp((d-2.5)/5.0,0.0,1.0), 1.0); }` });
}
/* ---------- Eishöhle und Felsenhöhle: Innenseite einer Röhre ---------- */
/** nurInnen: Röhre liegt im Berg, ihre Außenseite ist nie zu sehen (sonst hielte man in Kurven die ferne Wand dafür) */
export function hoehlenMaterial(welt, { eis = true, f1 = 0x0b4f9a, f2 = 0x7fe6ff, f3 = 0x9a6bff, nurInnen = false } = {}) {
  return new ShaderMaterial({ uniforms: { ...welt, uF1: { value: new Color(f1) }, uF2: { value: new Color(f2) }, uF3: { value: new Color(f3) }, uHell: { value: 1 } }, side: DoubleSide, defines: { ...(eis ? { EIS: 1 } : {}), ...(nurInnen ? { INNEN: 1 } : {}) }, ...STENCIL0,
    vertexShader: `uniform float uKruemm; attribute vec2 aB; varying vec3 vN,vW; varying vec2 vB; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vN = normal; vW = w.xyz; vB = aB; vec2 dd=w.xz-cameraPosition.xz; w.y-=dot(dd,dd)*uKruemm; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: KOPF + LUFT + `uniform vec3 uF1,uF2,uF3; uniform float uHell; varying vec3 vN,vW; varying vec2 vB; void main(){ vec3 n = normalize(vN), v = normalize(cameraPosition-vW); bool aussen = dot(n,v) < 0.0; if (aussen) n = -n; float d = length(cameraPosition-vW);
      #ifdef INNEN
      aussen = false;
      #endif
      vec4 a = texture2D(uRausch, vec2(vB.x*2.0, vB.y*.021)), b = texture2D(uRausch, vec2(vB.x*5.0+a.r*.2, vB.y*.075+a.g*.15)); n = normalize(n + vec3((b.b-.5)*.9, (a.b-.5)*.7, (b.r-.5)*.6)); vec3 c;
      if (aussen) { vec3 f = mix(vec3(.62,.80,.96), vec3(.93,.96,1.0), sst(-.1,.5,n.y+(a.r-.5)*.5)); c = licht(f, n, v, 1.0, .3) + f*uFuell; }
      else {
        #ifdef EIS
        float tief = sst(.25,.8,a.r*.7+b.r*.35); c = mix(uF1, uF2, tief)*(.42+.34*uHell); float ader = pow(1.0-abs(b.g*2.0-1.0), 9.0); c += uF2*ader*.32; c += mix(uF2,uF3,.5+.5*sin(vB.y*.045+vB.x*6.2832))*.30*sst(.45,.9,b.r+a.g*.4); float gl = pow(max(dot(n,v),0.0), 26.0); c += vec3(.8,.95,1.0)*gl*.7;
        #else
        float st = .5+.5*sin(vB.y*.22+a.r*9.0+vB.x*6.2832), far = .5+.5*sin(vB.y*.026+vB.x*6.2832+a.r*2.0); vec3 kf = mix(uF2,uF3,far); c = mix(uF1*.8, uF1*2.1+vec3(.03), sst(.2,.9,b.r*.7+st*.35))*(.55+.5*max(dot(n,v),0.0)); c += kf*uF1*1.5*sst(.35,.85,a.r+b.r*.25)*uHell; c += kf*.13*sst(.55,1.0,b.g)*uHell;   // Fels mit farbigem Schein
        float ader = pow(1.0-abs(a.g*2.0-1.0), 30.0)*sst(.42,.62,texture2D(uRausch, vec2(vB.x*2.0+.4, vB.y*.009)).r); c += kf*ader*.8*uHell; float gl = texture2D(uRausch, vec2(vB.x*22.0, vB.y*.31)).a; c += mix(uF2,vec3(1.0),b.r)*sst(.84,.97,gl)*(.5+.5*sin(uZeit*2.0+vB.y+vB.x*40.0))*1.5;
        #endif
        }
      gl_FragColor = fertig(aussen ? dunst(c, vW) : mix(c, uF1*.55+uF2*.10, 1.0-exp(-d*.0075)), 1.0); }` });
}
/* ---------- Lichtsäulen: weiche, schräg stehende Strahlen (Instanzen) ---------- */
export function lichtsaeulen(welt, max = 24) {
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const o = new InstancedBufferAttribute(new Float32Array(max * 4), 4), f = new InstancedBufferAttribute(new Float32Array(max * 4), 4), ig = new InstancedBufferGeometry(); ig.setAttribute('position', g.attributes.position); ig.setIndex(g.index); ig.setAttribute('iO', o); ig.setAttribute('iF', f); ig.instanceCount = 0;
  const m = new ShaderMaterial({ uniforms: { ...welt, uSchraeg: { value: new Vector2(.35, 0) }, uKraft: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: `uniform float uKruemm; uniform vec2 uSchraeg; attribute vec4 iO,iF; varying vec2 vQ; varying vec3 vF; varying float vD; void main(){ vQ = position.xy; vec2 zk = normalize(cameraPosition.xz-iO.xz), r = vec2(zk.y,-zk.x); float h = iF.w; vec3 w = iO.xyz + vec3(r.x,0.0,r.y)*position.x*iO.w*(1.0+position.y*.5) + vec3(uSchraeg.x,1.0,uSchraeg.y)*position.y*h; vF = iF.rgb; vD = length(w-cameraPosition); vec2 dd=w.xz-cameraPosition.xz; w.y-=dot(dd,dd)*uKruemm; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.0); }`,
    fragmentShader: `precision highp float; uniform float uZeit,uKraft,uNebel; varying vec2 vQ; varying vec3 vF; varying float vD; void main(){ float x = 1.0-vQ.x*vQ.x; float a = x*x*pow(1.0-vQ.y,.8)*smoothstep(0.0,.10,vQ.y)*(.75+.25*sin(uZeit*.7+vF.x*30.0+vQ.x*3.0))*smoothstep(4.0,22.0,vD)*exp(-vD*uNebel*1.2); gl_FragColor = vec4(vF*a*uKraft, 1.0); }` });
  const n = new Mesh(ig, m); n.frustumCulled = false; n.renderOrder = 16; let k = 0;
  return { netz: n, material: m, leere() { k = 0; }, setze(x, y, z, breit, hoch, farbe, st = 1) { if (k >= max) return; const c = FARBE.set(farbe); o.setXYZW(k, x, y, z, breit); f.setXYZW(k++, c.r * st, c.g * st, c.b * st, hoch); }, fertig() { ig.instanceCount = k; n.visible = k > 0; o.needsUpdate = f.needsUpdate = true; } };
}
const FARBE = new Color();
/* ---------- Fahrtwind: feine Striche, die bei Schwung an der Kamera vorbeiziehen ---------- */
export function tempostriche(welt, n = 44) {
  const p = new Float32Array(n * 12), a = new Float32Array(n * 8), ix = []; for (let i = 0; i < n; i++) { const w = i / n * 6.283 + Math.sin(i * 7.7) * .4, r = 3.4 + (i * 7 % 10) * .5, ph = (i * .618) % 1; for (let k = 0; k < 4; k++) { p.set([Math.cos(w) * r, Math.sin(w) * r, 0], (i * 4 + k) * 3); a.set([k, ph], (i * 4 + k) * 2); } ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('aS', new BufferAttribute(a, 2)); g.setIndex(ix); const u = { ...welt, uStark: { value: 0 } };
  const m = new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: `uniform float uZeit,uStark; attribute vec2 aS; varying float vA; void main(){ float k = aS.x, h = step(1.5,k), s = (k==1.0||k==2.0) ? 1.0 : -1.0, t = fract(aS.y+uZeit*2.3); vec3 q = position; float z = mix(-46.0, -3.0, t) - h*(5.0+uStark*7.0); vec2 e = normalize(vec2(-q.y,q.x)); q.xy += e*s*.018; vA = uStark*sin(t*3.1416)*(1.0-h); gl_Position = projectionMatrix*vec4(q.xy, z, 1.0); }`,
    fragmentShader: `precision highp float; varying float vA; void main(){ gl_FragColor = vec4(vec3(.8,.92,1.0)*vA*.55, 1.0); }` });
  const s = new Mesh(g, m); s.frustumCulled = false; s.renderOrder = 25; s.visible = false; return { netz: s, setze(x) { u.uStark.value = x; s.visible = x > .02; } };
}
