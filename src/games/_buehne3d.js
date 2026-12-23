// Bühne für die 3D-Belohnungsspiele: Zeichner, Größe, Eingabe (Finger, Maus, Tasten), Anzeigen, Bildschleife, Aufräumen.
import { WebGLRenderer, Scene, PerspectiveCamera, NoToneMapping, LinearSRGBColorSpace } from 'three';

const PIXEL = 1.6e6; // Obergrenze der Zeichenfläche
const STIL = `
.b3{position:absolute;inset:0;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:var(--titel),'Grandstander',sans-serif;color:#2b2140;background:#9fdcf2;cursor:default}
.b3 canvas.b3-bild{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.b3-hud{position:absolute;left:0;right:0;top:0;padding:max(12px,env(safe-area-inset-top)) 80px 0 12px;display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;pointer-events:none;transition:opacity .6s}
.b3-pille{display:flex;align-items:center;gap:7px;height:46px;padding:0 16px 0 8px;border-radius:23px;background:#fff6e6;box-shadow:0 3px 0 rgba(43,33,64,.16),0 8px 20px rgba(43,33,64,.16);font-weight:750;font-size:25px;line-height:1;font-variant-numeric:tabular-nums}
.b3-pille img{width:32px;height:32px;object-fit:contain}
.b3-pille b{font-weight:750;padding-top:3px;min-width:1.1em;text-align:left}
.b3-feuer{flex:1 1 240px;max-width:460px;padding-right:12px;position:relative}
.b3-feuer s{position:relative;flex:1;height:18px;border-radius:9px;background:#ead9bd;text-decoration:none;box-shadow:inset 0 2px 3px rgba(43,33,64,.18)}
.b3-feuer s::before{content:'';position:absolute;left:0;top:0;bottom:0;width:calc(var(--p,0)*100%);min-width:18px;border-radius:9px;background:linear-gradient(90deg,#ff5a4f,#ff9a3c 55%,#ffd23d);transition:width .35s cubic-bezier(.3,1.4,.5,1)}
.b3-feuer s img{position:absolute;top:50%;width:34px;height:34px;margin:-19px 0 0 -17px;filter:grayscale(1) brightness(1.18) opacity(.75);transition:filter .3s,transform .5s cubic-bezier(.3,1.9,.5,1)}
.b3-feuer s img.an{filter:drop-shadow(0 2px 2px rgba(43,33,64,.35));transform:scale(1.18)}
.b3-serie{min-width:52px;height:46px;padding:0 12px;border-radius:23px;display:grid;place-items:center;font-weight:800;font-size:27px;color:#fff6e6;background:#c2356e;box-shadow:0 3px 0 rgba(43,33,64,.22),0 8px 20px rgba(43,33,64,.2);transform:scale(0);opacity:0;transition:transform .35s cubic-bezier(.3,1.8,.5,1),opacity .2s;line-height:1;padding-top:3px;box-sizing:border-box}
.b3-serie.an{transform:scale(1);opacity:1}.b3-serie.drei{background:#ff8a1e}
.b3-weg{position:relative;flex:1 1 230px;max-width:460px;height:38px;margin:0 10px 0 6px;min-width:200px}
.b3-weg i{position:absolute;left:8px;right:8px;top:15px;height:9px;border-radius:5px;background:rgba(255,246,230,.75);box-shadow:0 1px 6px rgba(43,33,64,.3);overflow:hidden}
.b3-weg i::after{content:'';position:absolute;inset:0;border-radius:5px;background:#ffc233;transform-origin:0 50%;transform:scaleX(var(--p,0))}
.b3-weg img.b3-fahne{position:absolute;right:-12px;top:-2px;width:30px;height:30px;filter:drop-shadow(0 2px 2px rgba(43,33,64,.3))}
.b3-renner{position:absolute;left:calc(8px + (100% - 16px)*var(--x,0));top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:#fff6e6;box-shadow:0 2px 5px rgba(43,33,64,.4);overflow:hidden;display:grid;place-items:center}
.b3-renner img,.b3-renner canvas{width:26px;height:26px;object-fit:contain}
.b3-renner.ich{width:40px;height:40px;margin:-20px 0 0 -20px;border:3px solid #ff5a4f;box-sizing:border-box;z-index:3}.b3-renner.ich img,.b3-renner.ich canvas{width:34px;height:34px}
.b3-renner.geist{opacity:.72;background:#cfe6ff;border:2px dashed #6f98ec;box-sizing:border-box}
.b3-ruf{position:absolute;left:50%;top:27%;transform:translate(-50%,-50%);font-weight:800;font-size:clamp(30px,6.4vmin,58px);color:#fff6e6;text-align:center;line-height:1.05;width:max-content;max-width:92%;text-wrap:balance;pointer-events:none;text-shadow:0 3px 0 #2b2140,0 -1px 0 #2b2140,2px 1px 0 #2b2140,-2px 1px 0 #2b2140,1.5px -1px 0 #2b2140,-1.5px -1px 0 #2b2140,0 8px 22px rgba(43,33,64,.45)}
.b3-ruf.gold{color:#ffd65c}.b3-ruf img{display:block;margin:0 auto 2px;width:clamp(64px,13vmin,110px);height:clamp(64px,13vmin,110px);object-fit:contain;filter:drop-shadow(0 5px 6px rgba(43,33,64,.4))}
.b3-hilfe{position:absolute;left:50%;bottom:max(26px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:14px;padding:10px 26px 10px 14px;background:#fff6e6;border-radius:38px;box-shadow:0 4px 0 rgba(43,33,64,.16),0 12px 28px rgba(43,33,64,.22);font-weight:700;font-size:22px;line-height:1.1;pointer-events:none;transition:opacity .5s,transform .5s;width:max-content;max-width:92%;box-sizing:border-box}
.b3-hilfe.weg{opacity:0;transform:translate(-50%,30px)}
.b3-hilfe>img{width:56px;height:56px;object-fit:contain;flex:none}
.b3-geste{position:relative;width:96px;height:52px;flex:none}
.b3-geste::before{content:'';position:absolute;left:10px;right:10px;top:12px;height:8px;border-radius:4px;background:#9fdcf2}
.b3-geste.kreuz::after{content:'';position:absolute;left:44px;top:-8px;width:8px;height:48px;border-radius:4px;background:#9fdcf2}
.b3-geste img{position:absolute;left:50%;top:8px;width:42px;height:42px;margin-left:-21px;z-index:1}
.b3-tasten{display:grid;grid-template-columns:repeat(3,26px);gap:4px;flex:none}
.b3-tasten span{display:block;height:24px;border-radius:7px;background:#2b2140;position:relative}
.b3-tasten span::after{content:'';position:absolute;left:50%;top:50%;border:6px solid transparent;border-left:9px solid #fff6e6;border-right:0;transform:translate(-50%,-50%) rotate(var(--r))}
.b3-tasten s{visibility:hidden}
.b3-vorhang{position:absolute;inset:0;background:#fff6e6;pointer-events:none;transition:opacity .55s}
.b3-karte{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,84%);padding:28px 26px;border-radius:30px;background:#fff6e6;text-align:center;box-shadow:0 6px 0 rgba(43,33,64,.14),0 18px 40px rgba(43,33,64,.2);font-size:22px;font-weight:650;line-height:1.35}
.b3-karte img,.b3-karte canvas{width:130px;height:130px;object-fit:contain;display:block;margin:0 auto 12px}
@media (max-height:440px){.b3-karte{padding:14px 22px;font-size:18px}.b3-karte img,.b3-karte canvas{width:84px;height:84px;margin-bottom:6px}}
.b3-karte button{margin-top:18px;min-height:60px;padding:0 34px;border:0;border-radius:30px;background:#ff5a4f;color:#fff;font:inherit;font-weight:750;font-size:24px;cursor:pointer;box-shadow:0 5px 0 #c93b32}
@media (max-width:640px){.b3-weg{order:3;flex-basis:100%;max-width:none;margin:2px -56px 0 8px}.b3-feuer{order:3;flex-basis:100%;max-width:none;margin-right:-68px}.b3-pille,.b3-serie{height:42px;font-size:22px}.b3-pille{padding-right:13px}.b3-hilfe{font-size:18px}.b3-hilfe>img{width:46px;height:46px}}
@media (max-height:460px){.b3-pille,.b3-serie{height:38px;font-size:20px}.b3-pille img{width:26px;height:26px}.b3-hilfe{padding:6px 20px 6px 10px}.b3-hilfe>img{width:40px;height:40px}}
`;
const mache = (tag, klasse, eltern) => { const e = document.createElement(tag); if (klasse) e.className = klasse; eltern?.append(e); return e; };
const klemme = (x, a, b) => Math.max(a, Math.min(b, x));

/** Freundlicher Ausweg, wenn das Gerät kein WebGL kann. */
function ohne3d(wurzel, api) {
  let fertig = false, t = 0; const k = mache('div', 'b3-karte', wurzel); const p = mache('div', '', k); p.textContent = 'Dieses Gerät kann das große 3D-Spiel leider nicht zeigen. Deine Sterne bekommst du trotzdem!';
  api.figurBild?.(260).then(b => { if (!fertig) k.prepend(b); }).catch(() => {});
  const ende = () => { if (fertig) return; fertig = true; clearTimeout(t); api.ende({ punkte: 0, sterne: 2, text: 'Super gemacht! Such dir ein anderes Spiel aus.' }); };
  const b = mache('button', '', k); b.textContent = 'Weiter'; b.onclick = ende; t = setTimeout(ende, 12000);
  return { stopp() { fertig = true; clearTimeout(t); wurzel.remove(); }, pause() {} };
}

/**
 * Startet eine 3D-Bühne. aufbau(b) baut die Welt und gibt { bild(dt), fertig() } zurück.
 * leiste: 'feuer' = Feuerbalken mit zwei Sternmarken (Ziel, Extra), 'rennen' = Strecke mit fahrenden Köpfen.
 * idee: [Bild, kurzer Satz] der neuen Stufe, wird statt der bloßen Lenkhilfe gezeigt.
 */
export function buehne(el, api, { himmel = '#9fdcf2', kreuz = true, hilfe = 'Zieh mit dem Finger', hilfeTasten = 'Steuere mit den Pfeilen', idee = null, uhr = 'alarm-clock', leiste = 'feuer', marken = [.5, .85], renner = [] }, aufbau) {
  const wurzel = mache('div', 'b3', el); mache('style', '', wurzel).textContent = STIL; wurzel.style.background = himmel;
  let zeichner; const bild = mache('canvas', 'b3-bild', wurzel);
  try { const gl = bild.getContext('webgl2', { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' }); if (!gl) throw new Error('kein WebGL2'); zeichner = new WebGLRenderer({ canvas: bild, context: gl, antialias: true, stencil: true }); } catch { bild.remove(); return ohne3d(wurzel, api); }
  zeichner.toneMapping = NoToneMapping; zeichner.outputColorSpace = LinearSRGBColorSpace; zeichner.sortObjects = true; zeichner.info.autoReset = true;
  const szene = new Scene(), kamera = new PerspectiveCamera(60, 1, .5, 2600); szene.matrixWorldAutoUpdate = true;
  let raf = 0, tot = false, still = false, letzte = 0, pr = 1, gruppe = null; const ab = [];
  const hoere = (z, t, f, o) => { z.addEventListener(t, f, o); ab.push(() => z.removeEventListener(t, f, o)); };

  /* Anzeigen */
  const hud = mache('div', 'b3-hud', wurzel), zP = mache('div', 'b3-pille', hud), zT = mache('b', '', zP); zT.style.minWidth = '2.3em';
  const setzBild = (eltern, name, vor = true) => { const i = mache('img', '', null); i.alt = ''; i.draggable = false; vor ? eltern.prepend(i) : eltern.append(i); api.bild(name).then(b => { i.src = b.src; }).catch(() => i.remove()); return i; };
  setzBild(zP, uhr); let pT = null, zaehl = null, fBalken = null, fMarken = [], serieE = null, linie = null, koepfe = {};
  if (leiste === 'feuer') {
    const f = mache('div', 'b3-pille b3-feuer', hud); zaehl = setzBild(f, 'fire'); fBalken = mache('s', '', f); fMarken = marken.map(p => { const i = setzBild(fBalken, 'star', false); i.style.left = p * 100 + '%'; return i; }); serieE = mache('div', 'b3-serie', hud);
  } else {
    const pP = mache('div', 'b3-pille', hud); pT = mache('b', '', pP); pT.textContent = '0'; zaehl = setzBild(pP, 'star'); const weg = mache('div', 'b3-weg', hud); linie = mache('i', '', weg); setzBild(weg, 'chequered-flag', false).className = 'b3-fahne';
    for (const r of renner) { const k = mache('div', 'b3-renner ' + (r.art || ''), weg); koepfe[r.id] = k; if (r.verborgen) k.style.display = 'none'; if (r.bild) setzBild(k, r.bild); else api.figurBild?.(96).then(q => { const c = mache('canvas', '', k), h = q.height || q.naturalHeight, w = q.width || q.naturalWidth, s = Math.min(w, h * .7); c.width = c.height = 80; c.getContext('2d').drawImage(q, (w - s) / 2, 0, s, s, 0, 0, 80, 80); }).catch(() => {}); }
  }
  let zAlt = -1, fAlt = -1, sAlt = 0;
  const huepf = (e, st = 1.38) => { if (e && !api.ruhig) e.animate?.([{ transform: 'scale(1)' }, { transform: `scale(${st}) rotate(-12deg)` }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,1.6,.5,1)' }); };
  const anzeige = {
    zeit(s) { s = Math.max(0, Math.ceil(s)); if (s === zAlt) return; zAlt = s; zT.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); },
    punkte(n, hops = true) { if (pT) pT.textContent = n; if (hops) huepf(zaehl); },
    /** Füllstand 0…1; Marken leuchten, sobald sie erreicht sind */
    feuer(p, hops = true) { p = klemme(p, 0, 1); if (Math.abs(p - fAlt) < .002) return; fAlt = p; fBalken?.style.setProperty('--p', p); fMarken.forEach((m, i) => m.classList.toggle('an', p >= marken[i] - .001)); if (hops) huepf(zaehl, 1.25); },
    serie(n) { if (!serieE || n === sAlt) return; serieE.textContent = n > 1 ? '×' + n : '×' + Math.max(2, sAlt); serieE.classList.toggle('an', n > 1); serieE.classList.toggle('drei', n > 2); sAlt = n; },
    renner(id, p) { const k = koepfe[id]; if (!k) return; p = Math.round(klemme(p, 0, 1) * 400) / 400; if (k.p === p) return; k.p = p; k.style.setProperty('--x', p); if (id === 'ich') linie.style.setProperty('--p', p); },
    zeige(id, an) { if (koepfe[id]) koepfe[id].style.display = an ? '' : 'none'; },
    ruf(text, { gold = false, dauer = 1500, oben = null, bild: bn = null } = {}) {
      for (const a of wurzel.querySelectorAll('.b3-ruf')) a.remove(); const r = mache('div', 'b3-ruf' + (gold ? ' gold' : ''), wurzel); r.textContent = text; if (bn) setzBild(r, bn); if (oben) r.style.top = oben;
      const mitte = 'translate(-50%,-50%) '; const a = r.animate(api.ruhig ? [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .8 }, { opacity: 0 }] : [{ opacity: 0, transform: mitte + 'scale(.5) rotate(-5deg)' }, { opacity: 1, transform: mitte + 'scale(1.12) rotate(1.5deg)', offset: .14 }, { opacity: 1, transform: mitte + 'scale(1)', offset: .24 }, { opacity: 1, transform: mitte + 'scale(1.02)', offset: .8 }, { opacity: 0, transform: mitte + 'translateY(-40px) scale(1)' }], { duration: dauer, easing: 'ease-out', fill: 'forwards' });
      a.onfinish = () => r.remove();
    },
    vorhang(an) { vorhang.style.opacity = an ? 1 : 0; },
    aus() { hud.style.opacity = 0; tafel.classList.add('weg'); },
  };
  const vorhang = mache('div', 'b3-vorhang', wurzel); vorhang.style.background = himmel;
  const grob = window.matchMedia?.('(pointer: coarse)').matches, tafel = mache('div', 'b3-hilfe', wurzel); let geste = null;
  if (grob) { geste = mache('div', 'b3-geste' + (kreuz ? ' kreuz' : ''), tafel); setzBild(geste, 'backhand-index-pointing-up'); }
  else { const t = mache('div', 'b3-tasten', tafel); t.innerHTML = kreuz ? '<s></s><span style="--r:-90deg"></span><s></s><span style="--r:180deg"></span><span style="--r:90deg"></span><span style="--r:0deg"></span>' : '<span style="--r:180deg"></span><s></s><span style="--r:0deg"></span>'; }
  if (idee) setzBild(tafel, idee[0], false); mache('span', '', tafel).textContent = idee ? idee[1] : grob ? hilfe : hilfeTasten; const zeiger = geste?.querySelector('img');
  if (zeiger && !api.ruhig) zeiger.animate?.(kreuz ? [{ transform: 'translate(0,0)' }, { transform: 'translate(-28px,0)' }, { transform: 'translate(28px,0)' }, { transform: 'translate(0,0)' }, { transform: 'translate(0,-12px)' }, { transform: 'translate(0,8px)' }, { transform: 'translate(0,0)' }] : [{ transform: 'translateX(0)' }, { transform: 'translateX(-28px)' }, { transform: 'translateX(28px)' }, { transform: 'translateX(0)' }], { duration: kreuz ? 2600 : 1700, iterations: 4, easing: 'ease-in-out' });
  const hilfeWeg = () => tafel.classList.add('weg');

  /* Eingabe. ziel: Ort des Fingers oder der Maus, x und y je −1…1 (Finger: bequeme Zone, man muss nie bis an den Rand).
     Ziehen und Halten wirken gleich: Das Kind zeigt, wohin es will. Kurzes Antippen ist kein Lenken. */
  const e = { x: 0, y: 0, ziel: null, finger: false, tipp: 0, benutzt: false, seit: 99 }, tasten = new Set();
  const RICHT = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1] };
  const achsen = () => { e.x = e.y = 0; for (const t of tasten) { const r = RICHT[t]; if (r) { e.x += r[0]; e.y += r[1]; } } e.x = klemme(e.x, -1, 1); e.y = klemme(e.y, -1, 1); if (tasten.size) e.ziel = null; };
  hoere(window, 'keydown', v => { if (still || tot) return; if (RICHT[v.code]) { tasten.add(v.code); achsen(); e.benutzt = true; v.preventDefault(); } else if (v.code === 'Space' || v.code === 'Enter') { if (v.target?.tagName === 'BUTTON') return; if (!v.repeat) e.tipp++; v.preventDefault(); } });
  hoere(window, 'keyup', v => { if (tasten.delete(v.code)) achsen(); }); hoere(window, 'blur', () => { tasten.clear(); achsen(); });
  let id = null, sx = 0, sy = 0, st = 0, lenkt = false, halt = 0;
  const zeig = v => { const r = wurzel.getBoundingClientRect(), x = (v.clientX - r.left) / r.width, y = (v.clientY - r.top) / r.height; e.ziel = v.pointerType === 'mouse' ? [klemme(x * 2 - 1, -1, 1) * 1.3, (.5 - y) * 2.5] : [(x - .5) * 2.75, (.62 - y) * 3.3]; e.ziel = [klemme(e.ziel[0], -1, 1), klemme(e.ziel[1], -1, 1)]; e.seit = 0; e.benutzt = true; };
  hoere(wurzel, 'pointerdown', v => { if (v.pointerType === 'mouse' && v.button) return; if (id !== null && v.pointerType !== 'mouse') { e.tipp++; return; } id = v.pointerId; sx = v.clientX; sy = v.clientY; st = performance.now(); lenkt = false; e.finger = v.pointerType !== 'mouse'; clearTimeout(halt); if (e.finger) halt = setTimeout(() => { if (id === v.pointerId) { lenkt = true; zeig(v); } }, 170); try { wurzel.setPointerCapture(id); } catch { /* egal */ } });
  hoere(wurzel, 'pointermove', v => { if (v.pointerType === 'mouse') return zeig(v); if (v.pointerId !== id) return; if (lenkt || Math.hypot(v.clientX - sx, v.clientY - sy) > 9) { lenkt = true; zeig(v); } });
  const los = v => { if (v.pointerId !== id) return; clearTimeout(halt); id = null; e.finger = false; if (v.type === 'pointerup' && performance.now() - st < 300 && !lenkt) e.tipp++; else if (v.type === 'pointerup' && v.pointerType === 'mouse' && performance.now() - st < 300) e.tipp++; }; hoere(wurzel, 'pointerup', los); hoere(wurzel, 'pointercancel', los);
  hoere(wurzel, 'contextmenu', v => v.preventDefault()); hoere(wurzel, 'touchmove', v => v.preventDefault(), { passive: false });

  /* Größe und Schärfe: bei zu wenig Bildern je Sekunde sinkt erst die Auflösung, dann die Güte (b.guete 2, 1, 0) */
  const b = { szene, kamera, zeichner, eingabe: e, anzeige, wurzel, breite: 1, hoehe: 1, hoch: false, welt: null, api, hilfeWeg, guete: 2, beiGuete: null };
  const groesse = () => { const w = wurzel.clientWidth || 1, h = wurzel.clientHeight || 1; b.breite = w; b.hoehe = h; b.hoch = h > w; zeichner.setPixelRatio(pr); zeichner.setSize(w, h, false); kamera.aspect = w / h; if (b.welt) b.welt.uPx.value = pr * Math.min(1.25, h / 760); kamera.updateProjectionMatrix(); b.beiGroesse?.(); };
  const dpr = Math.min(2, window.devicePixelRatio || 1), grenze = () => { const w = wurzel.clientWidth || el.clientWidth || 800, h = wurzel.clientHeight || el.clientHeight || 600; return Math.min(dpr, Math.max(.8, Math.sqrt(PIXEL / (w * h)))); }; pr = grenze(); const G0 = api.grafik?.start('3d'); if (G0?.pr) pr = Math.max(.72, Math.min(pr, G0.pr));
  const beob = new ResizeObserver(() => { if (!tot) { pr = Math.min(pr, grenze()); groesse(); if (still) zeige(); } }); let mess = 0, mn = 0, ruhig = 0, fz = 0, ft = 0;
  const schaerfe = roh => { if (roh > .25) return; fz++; ft += roh; mess += roh; if (++mn < 45) return; const m = mess / mn; mess = mn = 0; if (m > .0205) { ruhig = 0; if (b.guete > 0 && (pr < 1.02 || m > .034)) { b.guete--; b.beiGuete?.(b.guete); } if (pr > .72) { pr = Math.max(.72, pr * (m > .03 ? .78 : .88)); groesse(); } } else if (m < .0172 && pr < grenze() - .05 && ++ruhig > 14) { pr = Math.min(grenze(), pr * 1.08); ruhig = -20; groesse(); } };

  const zeige = () => { try { zeichner.render(szene, kamera); } catch (f) { console.warn(f); } };
  const lauf = t => { raf = requestAnimationFrame(lauf); if (still || tot || !gruppe) { letzte = t; return; } const roh = Math.max(0, (t - letzte) / 1000 || .016); letzte = t; schaerfe(roh); const dt = Math.min(.05, roh); e.seit += dt; gruppe.bild(dt); if (!tot) zeige(); };
  let verloren = 0; hoere(bild, 'webglcontextlost', v => { v.preventDefault(); verloren = setTimeout(() => { if (!tot) gruppe?.abbruch?.(); }, 3500); }); hoere(bild, 'webglcontextrestored', () => clearTimeout(verloren));
  hoere(document, 'visibilitychange', () => { letzte = performance.now(); });

  let rest = 0; const start = () => {
    if (tot) return; if (G0) b.guete = G0.g; try { gruppe = aufbau(b); } catch (f) { console.error(f); aufraeumen(false); wurzel.innerHTML = ''; mache('style', '', wurzel).textContent = STIL; ersatz = ohne3d(wurzel, api); return; }
    if (b.guete < 2) b.beiGuete?.(b.guete); groesse(); beob.observe(wurzel); letzte = performance.now(); raf = requestAnimationFrame(lauf); rest = setTimeout(() => anzeige.vorhang(false), 30);
  };
  let ersatz = null; const aufraeumen = (alles = true) => {
    if (tot) return; tot = true; if (ft > 0) api.grafik?.merk('3d', { g: b.guete, pr: pr < grenze() - .05 ? pr : 0, bps: fz / ft, sek: ft }); cancelAnimationFrame(raf); clearTimeout(rest); clearTimeout(verloren); clearTimeout(vor); clearTimeout(halt); beob.disconnect(); ab.forEach(f => f()); try { gruppe?.fertig?.(); } catch (f) { console.warn(f); }
    const tex = new Set(); szene.traverse(o => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { for (const u of Object.values(m.uniforms || {})) if (u?.value?.isTexture) tex.add(u.value); if (m.map) tex.add(m.map); m.dispose(); } o.dispose?.(); }); tex.forEach(t => t.dispose()); szene.clear();
    zeichner.dispose(); zeichner.forceContextLoss(); if (alles) wurzel.remove();
  };
  const vor = setTimeout(start, 20); // erst den Vorhang zeigen, dann die Welt bauen
  return { stopp() { ersatz?.stopp(); aufraeumen(); wurzel.remove(); }, pause(an) { still = !!an; if (still) { tasten.clear(); achsen(); } letzte = performance.now(); gruppe?.ruhe?.(still); ersatz?.pause(an); }, get test() { return gruppe?.test ? Object.assign(Object.create(gruppe.test), { bild: gruppe.bild, zeichner, zeige, b }) : null; } };
}
