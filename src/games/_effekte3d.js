// Besondere Effekte: Feuerwerk (samt Spiegelung im See), Windbänder an den Flügelspitzen, Regenbogen, Wasserfall, Ringschimmer.
import { BufferGeometry, BufferAttribute, ShaderMaterial, Points, Mesh, AdditiveBlending, NormalBlending, DoubleSide, EqualStencilFunc, Color, RingGeometry, DynamicDrawUsage } from 'three';
import { KOPF, LUFT } from './_maler3d.js';

export class Feuerwerk {
  constructor(welt, { plaetze = 12, je = 150, spiegel = true } = {}) {
    this.pl = plaetze; this.je = je; this.i = 0; this.welt = welt; const n = plaetze * je, g = new BufferGeometry(); this.a = {};
    for (const [k, s] of [['position', 3], ['aV', 4], ['aC', 3], ['aT', 4]]) g.setAttribute(k, this.a[k] = new BufferAttribute(new Float32Array(n * s), s)); this.a.aT.array.fill(-99);
    const mk = sp => new ShaderMaterial({
      uniforms: welt, transparent: true, depthWrite: false, depthTest: !sp, blending: AdditiveBlending, defines: sp ? { SPIEGEL: 1 } : {}, ...(sp ? { stencilWrite: true, stencilRef: 1, stencilFunc: EqualStencilFunc } : {}),
      vertexShader: `float sst(float a, float b, float x){ float t = clamp((x-a)/(b-a), 0.0, 1.0); return t*t*(3.0-2.0*t); } uniform float uZeit,uPx,uKruemm; attribute vec4 aV,aT; attribute vec3 aC; varying vec3 vC; varying float vA; void main(){ float t = uZeit-aT.x, d = aT.y, q = t/d; vec3 p = position + aV.xyz*(1.0-exp(-aV.w*max(t,0.0)))/aV.w; p.y -= aT.z*t*t;
        #ifdef SPIEGEL
        p.y = -p.y; p.x += sin(p.y*.6+uZeit*3.0)*.6;
        #endif
        vec2 dd = p.xz-cameraPosition.xz; p.y -= dot(dd,dd)*uKruemm; vec4 m = viewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*m; vA = t<0.0||q>1.0 ? 0.0 : pow(1.0-q,.7)*mix(1.0, step(.35,fract(sin(aV.x*91.7+floor(uZeit*14.0)*7.1)*437.5)), sst(.45,.75,q)*aT.w)*mix(.05, 1.0, sst(.03,.19,q));
        gl_PointSize = clamp((8.2-3.6*q)*clamp(length(aV.xyz)*.0196,.34,1.0)*uPx*projectionMatrix[1][1]*300.0/max(-m.z,1.0), 2.6*uPx, 70.0*uPx); vC = mix(vec3(1.0,.96,.85), aC, sst(.0,.16,q)); if (vA<=0.0) gl_Position = vec4(2.0,2.0,2.0,1.0); }`,
      fragmentShader: `precision highp float; varying vec3 vC; varying float vA; void main(){ vec2 q = gl_PointCoord*2.0-1.0; float r = length(q), a = exp(-r*r*6.5)*.62, k = exp(-r*r*40.0)*.5;
        #ifdef SPIEGEL
        a *= .5; k *= .3;
        #endif
        vec3 f = pow(vC,vec3(.72)); gl_FragColor = vec4((f*(a+k*.8) + k*.45)*vA*1.55, 1.0); }`,
    });
    this.netz = new Points(g, mk(false)); this.netz.renderOrder = 17; this.netz.frustumCulled = false; this.spiegel = null; if (spiegel) { this.spiegel = new Points(g, mk(true)); this.spiegel.renderOrder = 7; this.spiegel.frustumCulled = false; } this.f = new Color(); this.g = new Color();
  }
  /** art: 'kugel','ring','weide','herz','stern' ; wx/wy: Blickebene für Herz und Stern */
  zuende(x, y, z, art, f1, f2, r = 26, verz = 0) {
    const { a, je } = this, b = (this.i++ % this.pl) * je, t = this.welt.uZeit.value + verz, k = 1.7; this.f.set(f1); this.g.set(f2 ?? f1);
    for (let i = 0; i < je; i++) {
      let vx, vy, vz, d = 1.9 + Math.random() * .5, g = 1.1, fl = 1, c = i % 2 ? this.f : this.g;
      const u = Math.random() * 2 - 1, w = Math.random() * 6.283, s = Math.sqrt(1 - u * u);
      if (art === 'herz') { const q = i / je * 6.283; vx = 16 * Math.sin(q) ** 3 / 16; vy = (13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q)) / 16; vz = 0; if (i % 5 === 0) { vx *= .55; vy *= .55; } g = .5; d = 2.3; fl = .4; }
      else if (art === 'stern') { const q = i / je * 10, m = Math.floor(q), e = q - m, p = j => [Math.sin(j * Math.PI / 5) * (j % 2 ? .46 : 1), Math.cos(j * Math.PI / 5) * (j % 2 ? .46 : 1)], [x1, y1] = p(m), [x2, y2] = p(m + 1); vx = x1 + (x2 - x1) * e; vy = y1 + (y2 - y1) * e; vz = 0; g = .5; d = 2.3; fl = .4; }
      else if (art === 'ring') { const q = i / je * 6.283; vx = Math.cos(q); vy = Math.sin(q) * .45; vz = Math.sin(q) * .9; if (i % 3 === 0) { vx = s * Math.cos(w) * .5; vy = u * .5; vz = s * Math.sin(w) * .5; } }
      else { const m = i % 4 ? 1 : .62; vx = s * Math.cos(w) * m; vy = u * m; vz = s * Math.sin(w) * m; if (art === 'weide') { g = 2.9; d = 2.7 + Math.random() * .6; c = this.f; } }
      const j = b + i, m = r * k * (1 + Math.random() * .04); a.position.setXYZ(j, x, y, z); a.aV.setXYZW(j, vx * m, vy * m, vz * m, k); a.aC.setXYZ(j, c.r, c.g, c.b); a.aT.setXYZW(j, t, d, g, fl);
    }
    for (const n in a) { a[n].addUpdateRange(b * a[n].itemSize, je * a[n].itemSize); a[n].needsUpdate = true; }
    return this.f;
  }
  /** aufsteigende Rakete als dünne Spur */
  rakete(tl, x, y, z) { for (let i = 0; i < 3; i++) tl.neu(x + Math.random() * .5, y - i * 1.2, z, 0, 6, 0, 0xffd9a0, .55, .55, 0, 4, 1); }
}

export class Windbaender {
  constructor(welt, n = 26, farbe = 0xffffff, { boden = false } = {}) {
    this.n = n; this.boden = boden; // boden: Kufenspur im Schnee statt Windband
    const g = new BufferGeometry(), ix = []; this.p = new BufferAttribute(new Float32Array(n * 4 * 3), 3); this.p.setUsage(DynamicDrawUsage); const a = new Float32Array(n * 4);
    for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) { const k = (s * n + i) * 2; a[k] = a[k + 1] = Math.pow(1 - i / (n - 1), 1.4) * Math.min(1, i / 2.5); if (i) ix.push(k - 2, k - 1, k, k - 1, k + 1, k); }
    g.setAttribute('position', this.p); g.setAttribute('aA', new BufferAttribute(a, 1)); g.setIndex(ix); this.sp = new Float32Array(n * 6); this.neu = true;
    this.netz = new Mesh(g, new ShaderMaterial({ uniforms: { ...welt, uF: { value: new Color(farbe) }, uS: { value: 0 } }, transparent: true, depthWrite: false, side: DoubleSide, blending: boden ? NormalBlending : AdditiveBlending,
      vertexShader: `uniform float uKruemm; attribute float aA; varying float vA; void main(){ vec4 w = vec4(position,1.0); vA = aA*clamp((length(w.xyz-cameraPosition)-3.0)/6.0,0.0,1.0); vec2 dd=w.xz-cameraPosition.xz; w.y-=dot(dd,dd)*uKruemm; ${boden ? 'vec3 zk = cameraPosition-w.xyz; w.xyz += zk*min(.3, .8/length(zk));' : ''} gl_Position = projectionMatrix*viewMatrix*w; }`, fragmentShader: `precision highp float; uniform vec3 uF; uniform float uS; varying float vA; void main(){ gl_FragColor = ${boden ? 'vec4(pow(uF,vec3(1.0/2.2)), vA*uS)' : 'vec4(uF*vA*uS, 1.0)'}; }` })); this.netz.frustumCulled = false; this.netz.renderOrder = 15;
  }
  schritt(l, r, staerke) {
    const { n, sp, p } = this; if (this.neu) { this.neu = false; for (let i = 0; i < n; i++) { sp.set(l, i * 6); sp.set(r, i * 6 + 3); } } if ((l[0] - sp[6]) ** 2 + (l[1] - sp[7]) ** 2 + (l[2] - sp[8]) ** 2 > .16) sp.copyWithin(6, 0, (n - 1) * 6); sp[0] = l[0]; sp[1] = l[1]; sp[2] = l[2]; sp[3] = r[0]; sp[4] = r[1]; sp[5] = r[2];
    for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) { const q = i * 6 + s * 3, k = (s * n + i) * 2, w = this.boden ? .13 : .075 * (1 - i / n * .5), h = this.boden ? 0 : w * .4; p.setXYZ(k, sp[q] - w, sp[q + 1] + h, sp[q + 2]); p.setXYZ(k + 1, sp[q] + w, sp[q + 1] - h, sp[q + 2]); }
    p.needsUpdate = true; const u = this.netz.material.uniforms.uS; u.value += (staerke - u.value) * .1;
  }
}

export function regenbogen(welt, R = 36, breit = 6.5) {
  const g = new RingGeometry(R - breit, R, 56, 6, 0, Math.PI); const m = new ShaderMaterial({ uniforms: { ...welt, uR: { value: R }, uB: { value: breit } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
    vertexShader: `uniform float uKruemm; varying vec2 vP; varying vec3 vW; void main(){ vP = position.xy; vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vec2 dd=w.xz-cameraPosition.xz; w.y-=dot(dd,dd)*uKruemm; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `precision highp float; float sst(float a, float b, float x){ float t = clamp((x-a)/(b-a), 0.0, 1.0); return t*t*(3.0-2.0*t); } uniform float uR,uB,uNebel,uNacht; varying vec2 vP; varying vec3 vW; void main(){ float t = (length(vP)-uR+uB)/uB; vec3 c = clamp(vec3(1.5*exp(-pow((t-.86)*3.0,2.0))+.55*exp(-pow((t-.04)*7.0,2.0)), 1.15*exp(-pow((t-.52)*3.6,2.0)), 1.3*exp(-pow((t-.2)*4.0,2.0))),0.,1.5); float a = sst(0.,.12,t)*sst(1.,.88,t)*sst(0.,14.,vP.y)*exp(-length(vW-cameraPosition)*uNebel*.7)*sst(24.,110.,length(vW-cameraPosition)); gl_FragColor = vec4(c*a*.42*(1.-uNacht), 1.0); }` });
  const n = new Mesh(g, m); n.renderOrder = 12; n.frustumCulled = false; return n;
}
export function wasserfall(welt, breit, hoehe, tiefe) {
  const a = 10, b = 18, g = new BufferGeometry(), p = [], uv = [], ix = [];
  for (let j = 0; j <= b; j++) { const t = j / b, y = hoehe * (1 - t * t * .15 - t * .85), vor = tiefe * (t < .08 ? t * 2 : .16 + (1 - Math.pow(1 - (t - .08) / .92, 2)) * .5 + t * .34); for (let i = 0; i <= a; i++) { const u = i / a - .5; p.push(u * breit * (1 + t * .35), y, vor - Math.abs(u) * 1.2 + Math.sin(i * 2.4) * .35); uv.push(i / a, t); if (i && j) { const d = j * (a + 1) + i, c = d - a - 1; ix.push(c - 1, d - 1, c, c, d - 1, d); } } }
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(ix);
  const n = new Mesh(g, new ShaderMaterial({ uniforms: welt, transparent: true, side: DoubleSide, depthWrite: false, blending: NormalBlending,
    vertexShader: `uniform float uKruemm; varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vec2 dd=w.xz-cameraPosition.xz; w.y-=dot(dd,dd)*uKruemm; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: KOPF + LUFT + `varying vec2 vU; varying vec3 vW; void main(){ float v = vU.y; vec4 a = texture2D(uRausch, vec2(vU.x*1.1, v*.55-uZeit*.42)), b = texture2D(uRausch, vec2(vU.x*2.7+.3, v*1.1-uZeit*.75)); float s = a.r*.6+b.r*.5; vec3 c = mix(vec3(.38,.68,.80), vec3(1.0), sst(.35,.75,s+v*.25)); c *= uHimmelslicht*.85+uSonnenlicht*.55; float r = sst(0.,.16,vU.x+(a.r-.5)*.12)*sst(1.,.84,vU.x+(b.r-.5)*.12); gl_FragColor = fertig(dunst(c, vW), r*mix(.72,.98,sst(.3,.7,s))*sst(1.02,.9,v)); }` }));
  n.renderOrder = 9; return n;
}
/** zarter Schimmer in der Ringmitte (Instanzen) */
export function schimmerMaterial(welt, farbe = 0xffd98a) {
  return new ShaderMaterial({ uniforms: { ...welt, uF: { value: new Color(farbe) } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
    vertexShader: `uniform float uKruemm; varying vec2 vQ; varying vec3 vW; void main(){ mat4 mm = modelMatrix;
      #ifdef USE_INSTANCING
      mm = modelMatrix*instanceMatrix;
      #endif
      vec4 w = mm*vec4(position,1.0); vQ = uv*2.0-1.0; vW = w.xyz; vec2 dd=w.xz-cameraPosition.xz; w.y-=dot(dd,dd)*uKruemm; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `precision highp float; uniform vec3 uF; uniform float uZeit,uNebel; varying vec2 vQ; varying vec3 vW; void main(){ float r = length(vQ); if(r>1.0) discard; float w = atan(vQ.y,vQ.x); float s = .5+.5*sin(w*3.0+r*9.0-uZeit*3.2); float a = (pow(r,3.0)*.22 + s*r*(1.0-r)*.24)*exp(-length(vW-cameraPosition)*uNebel*.9); gl_FragColor = vec4(uF*a, 1.0); }` });
}
