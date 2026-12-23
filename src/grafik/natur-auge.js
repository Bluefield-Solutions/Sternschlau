import { bild, F, rad, pol, glatt, kurve, band, ell, T, blatt, ring, zufall, entlang, halm } from './natur-lib.js';

const auge = bild('auge', 'Das Auge im Querschnitt', [800, 600], {
  'Hornhaut': [221, 262, 92, 196], 'Pupille': [292, 300, 60, 300], 'Iris': [294, 366, 60, 392], 'Linse': [345, 300],
  'Glaskörper': [500, 212], 'Netzhaut': [595, 164, 700, 74], 'Sehnerv': [716, 364],
}, g => {
  const X = 460, Y = 300, pk = (r, w) => pol(X, Y, r, w), sp = d => T(d, 0, 600, 0, 1, -1);
  const R1 = 225, z = zufall(11);
  let s = '';
  // Kopfgewebe mit Ober- und Unterlid (Hautkontur links)
  const gew = glatt([[430, 12], [352, 14], [282, 28], [236, 58], [232, 84], [250, 102], [238, 116], [212, 142], [204, 164], [212, 180], [232, 184], [262, 178, 1], [420, 300, 1], [262, 424, 1], [234, 416], [214, 422], [210, 440], [226, 464], [250, 486], [258, 502], [262, 524], [292, 556], [350, 578], [430, 588], [600, 578], [712, 538], [756, 440], [764, 300], [756, 160], [712, 62], [600, 20]]);
  let fett = ''; for (let i = 0; i < 34; i++) { const w = z(-112, 112), q = pol(X, Y, z(254, 292), w, 262); if (!(w > 0 && w < 36)) fett += g.f(ell(q[0], q[1], z(12, 24), z(9, 17), w + 90), '#fff1e2', `opacity="${z(.22, .45).toFixed(2)}"`); }
  let wi = ''; for (let i = 0; i < 7; i++) { const f = i / 6; wi += halm(222 - f * 4, 172 - f * 34, 174 + f * 18, 74 + f * 12, 5.5, 62) + (i < 6 ? halm(228 - f * 4, 426 + f * 26, 188 - f * 22, 62 + f * 6, 5, -46) : ''); }
  s += g.f(wi, F.tinte);
  s += g.form(gew, g.linU(['#ffd9bd', '#fbbf9d', '#f0a07c'], [240, 20, 780, 590]), { s: [8, 9], l: [6, 7], so: .1, innen: fett + g.l(ell(X, Y, 233), '#d9795c', 16, 'opacity=".28"') });
  s += g.l(kurve([[250, 103], [276, 96], [304, 80]]), '#c96f4c', 4, 'opacity=".55"') + g.l(kurve([[258, 502], [280, 506], [306, 520]]), '#c96f4c', 4, 'opacity=".45"');
  // Sehnerv
  const N = [pk(178, 14), [676, 354], [716, 364], [738, 367], [768, 369]];
  const ner = band(N, [50, 54, 58, 60, 60], 4), nin = band(N, [34, 40, 43, 44, 44], 4);
  // Lederhaut (weiße Hülle)
  s += g.f(ell(X, Y, R1), g.radU(['#ffffff', '#ffffff', '#d5cfe4'], 400, 200, 330));
  let nv = '';
  nv += g.form(ner, ['#ffffff', '#cfc7e0'], { lo: .2 });
  nv += g.form(nin, ['#ffd97a', '#f0a53a'], { so: .12, innen: [-13, -5, 4, 12].map(o => g.l(kurve(N.map(([x, y]) => [x + o * .1, y + o])), '#c9762a', 2, 'opacity=".55"')).join('') });
  s += `<g clip-path="${g.clip('M600 300L768 300L768 440L600 440Z')}">${nv}</g>`;
  s += g.form(ell(768, 369, 13, 30, 2), ['#ffffff', '#cfc7e0'], { so: .1 }) + g.f(ell(769, 369, 9, 22, 2), ['#ffd97a', '#f0a53a']) + [[767, 358], [772, 365], [767, 372], [772, 379]].map(q => g.f(ell(...q, 2.4), '#c9762a')).join('');
  // Aderhaut, Netzhaut (mit Austritt des Sehnervs), Glaskörper
  s += g.f(ring(X, Y, 209, 196, 217, 366.5) + ring(X, Y, 209, 196, 381.5, 503), g.radU(['#d94f63', '#a52a4c'], 380, 180, 380));
  s += g.f(ell(X, Y, 183), g.radU(['#f3fcff', '#d3f0fa', '#a9dcef'], 420, 210, 260));
  s += g.f(ring(X, Y, 200, 178, 235, 367) + ring(X, Y, 200, 178, 381, 485), g.radU(['#ffb066', '#ff9147', '#f07a3a'], 420, 200, 330));
  s += g.l(`M${pk(179, 239).join(' ')}A179 179 0 0 1 ${pk(179, 367).join(' ')}`, '#ffd2a1', 4) + g.l(`M${pk(179, 381).join(' ')}A179 179 0 0 1 ${pk(179, 481).join(' ')}`, '#ffd2a1', 4);
  // feine Blutgefäße der Netzhaut
  [[366, 292], [382, 455]].forEach(([a, b]) => { const p = []; for (let i = 0; i <= 8; i++) p.push(pk(189 + (i % 2 ? 2.5 : -2.5), a + (b - a) * i / 8)); s += g.l(kurve(p), '#c5324a', 2.4, 'opacity=".75"'); });
  // Gelber Fleck
  s += g.f(ell(X + 187, Y - 1, 8, 17), g.radU(['#fff27a', '#ffd23f'], X + 185, Y, 18));
  // Glanz im Glaskörper
  s += g.l(`M${pol(X, Y, 158, 285).join(' ')}A158 158 0 0 1 ${pol(X, Y, 158, 326).join(' ')}`, '#ffffff', 11, 'opacity=".6"') + g.f(ell(...pol(X, Y, 158, 334), 6), '#fff', 'opacity=".6"');
  // vordere Augenkammer
  const vorn = glatt([[284, 190, 1], [236, 222], [214, 268], [211, 300], [214, 332], [236, 378], [284, 410, 1], [322, 440], [352, 400], [356, 300], [352, 200], [322, 160]]);
  s += g.f(vorn, g.lin(['#e6f8ff', '#c2eaf7']));
  // Lichtbündel: durch Hornhaut, Pupille und Linse auf den Gelben Fleck
  s += `<path d="M20 262L212 262L292 274L342 278L640 299L342 322L292 326L212 338L20 338Z" fill="${g.linU(['#ffe58a00', '#ffe06bcc', '#ffd84fe6'], [20, 300, 640, 300])}"/>`;
  // Linse
  const lin = 'M340 211C318 212 303 260 303 300C303 340 318 388 340 389C368 388 388 344 388 300C388 256 368 212 340 211Z';
  // Aufhängebänder der Linse
  [0, 1].forEach(u => { let b = ''; for (let i = 0; i < 7; i++) b += g.l(`M${324 + i * 6} ${178 - i * 1.5}L${330 + i * 3.2} ${216 + (i > 3 ? (i - 3) * 3 : 0)}`, '#b99bb0', 1.8); s += u ? g.t(b, 0, 600, 1, 0, -1) : b; });
  s += g.form(lin, g.radU(['#fffbe6', '#ffe9a8', '#f4bd4a'], 330, 270, 125), { s: [7, 6], so: .12, l: [5, 4], lo: .7, sf: '#a35a00', innen: g.l('M341 232C326 234 317 270 317 300C317 330 326 366 341 368C360 366 373 330 373 300C373 270 360 234 341 232Z', '#e3a02c', 2, 'opacity=".5"') + g.l('M343 256C335 258 330 280 330 300C330 320 335 342 343 344C353 342 358 320 358 300C358 280 353 258 343 256Z', '#e3a02c', 2, 'opacity=".4"') });
  s += g.glanz(323, 262, 6, 20, 14, .85);
  // Ziliarkörper und Iris (oben, unten gespiegelt)
  const zil = 'M284 178C292 160 314 142 344 124C352 119 362 124 358 132C352 144 350 152 352 162C346 160 344 166 345 173C339 171 337 177 338 184C331 181 329 188 328 194C320 194 304 200 292 198C284 196 280 188 284 178Z';
  const iris = 'M284 186C290 180 304 182 308 190C313 208 308 232 302 252C299 263 296 269 290 269C284 269 282 262 281 252C278 230 277 204 284 186Z';
  const halb = (d1, d2) => {
    const fas = []; for (let i = 0; i < 6; i++) { const a = 285 + i * 3.6; fas.push(g.l(`M${a} ${190}C${a + 1.5} 215 ${a - 1} 240 ${288 + i * .9} 262`, i % 2 ? '#0c5560' : '#8fe0dc', 1.5, 'opacity=".75"')); }
    return [d1, d2, fas.join('')];
  };
  const [a1, a2, fas] = halb(zil, iris);
  s += g.form(a1, ['#c9506d', '#8c2a4b'], { so: .12 }) + g.form(a2, g.linU(['#33bcc0', '#1b8f9c', '#0f6b79'], [280, 185, 306, 268]), { s: [3, 4], l: [2.5, 3], innen: fas });
  s += g.form(sp(a1), ['#c9506d', '#8c2a4b'], { so: .12 }) + g.form(sp(a2), g.linU(['#33bcc0', '#1b8f9c', '#0f6b79'], [280, 332, 306, 415]), { s: [3, 4], l: [2.5, 3], innen: g.t(fas, 0, 600, 1, 0, -1) });
  // Hornhaut (durchsichtige Kuppel)
  const HX = 358, w = 54.6;
  s += g.f(ring(HX, Y, 153, 132, 180 - w, 180 + w), g.linU(['#d8f5ff', '#7cc8e8', '#4fa9d3'], [200, 180, 270, 420]), 'opacity=".93"');
  s += g.l(`M${pol(HX, Y, 146, 180 + 12).join(' ')}A146 146 0 0 1 ${pol(HX, Y, 146, 180 + 44).join(' ')}`, '#ffffff', 5, 'opacity=".9"');
  s += g.l(`M${pol(HX, Y, 132, 180 - 50).join(' ')}A132 132 0 0 1 ${pol(HX, Y, 132, 180 + 50).join(' ')}`, '#3d93bd', 2, 'opacity=".6"');
  // Lider mit Wimpern
  return s;
});

const augeAussen = bild('auge-aussen', 'Das Auge von vorn', [800, 600], {
  'Augenbraue': [400, 80], 'Augenlid': [400, 178], 'Wimpern': [676, 246, 730, 172], 'Iris': [338, 408], 'Pupille': [400, 352], 'Lederhaut': [580, 366],
}, g => {
  const z = zufall(5); let s = '';
  s += g.form('M92 16L708 16C756 16 784 46 784 94L784 506C784 554 756 584 708 584L92 584C44 584 16 554 16 506L16 94C16 46 44 16 92 16Z', ['#ffdcc0', '#f3ac86'], { so: .06, lo: .25 });
  s += g.f(ell(400, 330, 360, 215), g.rad(['#e0805c99', '#e0805c44', '#e0805c00'], .5, .5, .5));
  // Augenbraue: Haare entlang einer Mittellinie
  const mitte = entlang([[138, 142], [230, 90], [340, 70], [470, 70], [590, 88], [682, 134]], 15);
  let h1 = '', h2 = '', h3 = '';
  const dick = t => 30 * Math.min(1, .55 + t * 2.4) * Math.max(.1, 1 - Math.max(0, t - .45) * 1.55);
  mitte.forEach(([x, y, a, t], i) => { for (const u of [-.8, -.3, .2, .7]) { const D = dick(t), o = (u + z(-.25, .25)) * D * .62, L = 30 + z(0, 16), w = a - 26 * (1 - t) + (u < 0 ? 12 : -14) * t + z(-5, 5), d = halm(x, y + o, w, L, 6.5, 22); const k = (i * 4 + u * 10) % 3; if (u < -.5) h3 += d; else if (k < 1.2) h2 += d; else h1 += d; } });
  s += g.f(h1, '#553221') + g.f(h2, '#6d4129') + g.f(h3, '#8f5f41');
  const auf = 'M128 380C176 286 268 228 400 228C536 228 622 282 676 352C640 428 540 476 404 476C276 476 184 442 128 380Z';
  const lid = 'M108 374C146 236 262 132 404 132C552 132 652 206 690 334C694 350 686 358 676 352C622 282 536 228 400 228C268 228 176 286 128 380C120 390 104 388 108 374Z';
  const cx = 400, cy = 352, r = 112;
  let au = g.f(auf, g.radU(['#ffffff', '#ffffff', '#dcd6ea'], 380, 336, 290));
  au += g.f(ell(138, 380, 36, 28), '#f59a94') + g.f(ell(148, 378, 16, 13), '#f8b7b0');
  [[640, 366, 575, 358, 548, 370], [650, 381, 590, 388, 552, 406], [170, 376, 220, 370, 262, 378], [176, 388, 222, 400, 258, 416]].forEach(a => { au += g.l(`M${a[0]} ${a[1]}Q${a[2]} ${a[3]} ${a[4]} ${a[5]}`, '#f08a8a', 2, 'opacity=".45"'); });
  au += g.f(ell(cx, cy, r), g.radU(['#6fd6d2', '#27a3ad', '#0e6674'], cx, cy + 18, r)) + g.l(ell(cx, cy, r - 3), '#0b4c59', 7, 'opacity=".75"');
  let f1 = '', f2 = ''; for (let i = 0; i < 96; i++) { const a = i * 3.75 + z(-1, 1), p = pol(cx, cy, z(46, 60), a), q = pol(cx, cy, z(78, 104), a + z(-3, 3)), d = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; if (i % 2) f1 += d; else f2 += d; }
  au += g.l(f1, '#b9f3ea', 2, 'opacity=".55"') + g.l(f2, '#0b5563', 2.4, 'opacity=".5"');
  au += g.f(ell(cx, cy, 52), '#ffd87a', 'opacity=".45"') + g.f(ell(cx, cy, 42), g.radU(['#3a2c58', '#150d26'], cx - 8, cy - 8, 48));
  au += g.f(ell(cx - 42, cy - 46, 25, 21, -20), '#fff', 'opacity=".95"') + g.f(ell(cx + 40, cy + 44, 11, 9), '#fff', 'opacity=".7"');
  au += g.f('M100 380C176 286 268 228 400 228C536 228 622 282 690 352L690 380C622 316 536 262 400 262C268 262 190 312 120 406Z', F.tinte, 'opacity=".16"');
  let wu = ''; entlang([[176, 422], [270, 462], [404, 477], [540, 456], [640, 398]], 5).forEach(([x, y], i) => { if (!i) return; const k = (x - 400) / 260, L = 25 + z(-3, 4); wu += band([[x, y + 4], [x + k * L * .45, y + L * .6], [x + k * L * 1.15, y + L]], [4.5, 3, 0], 2); });
  s += g.f('M112 378C176 456 276 500 404 500C548 500 650 444 692 350L676 352C640 428 540 476 404 476C276 476 184 442 128 380Z', '#fcc7ac') + g.l('M150 430C216 484 310 512 404 512C520 512 606 484 660 430', '#d9835f', 3, 'opacity=".45"');
  s += `<g clip-path="${g.clip(auf)}">${au}</g>` + g.f(wu, F.tinte);
  s += g.form(lid, g.linU(['#ffd6b9', '#f4a983', '#e58e68'], [400, 130, 400, 232]), { so: 0, lo: 0 });
  s += g.l('M106 372C146 236 262 132 404 132C552 132 652 206 690 330', '#c46b49', 5, 'opacity=".7"') + g.l('M262 168C340 134 460 132 540 166', '#fff', 7, 'opacity=".35"');
  s += g.l('M126 382C176 286 268 228 400 228C536 228 622 282 679 354', F.tinte, 9);
  let wo = ''; entlang([[150, 342], [262, 252], [400, 227], [540, 248], [672, 344]], 7).forEach(([x, y], i) => { const k = (x - 390) / 260, L = 30 + Math.abs(k) * 34 + z(-3, 4); wo += band([[x, y - 1], [x + k * L * .35, y - L * .38], [x + k * L * 1.05, y - L * .9]], [6.5, 5, 0], 2); });
  return s + g.f(wo, F.tinte);
});

export default { auge, 'auge-aussen': augeAussen };
