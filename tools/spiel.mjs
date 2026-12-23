// Testrahmen für Spiele, siehe spec/SPIELE.md
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { createRequire } from 'node:module'; import { build } from 'esbuild';
const { chromium } = createRequire(import.meta.url)('playwright'); const W = path.resolve(import.meta.dirname, '..');
const [id, ...o] = process.argv.slice(2); const opt = n => { const i = o.indexOf('--' + n); return i < 0 ? null : (o[i + 1] && !o[i + 1].startsWith('--') ? o[i + 1] : true); };
const aus = W + '/tmp/spiele'; fs.mkdirSync(aus, { recursive: true });
await build({ stdin: { contents: `
import S from '${W}/src/games/${id}.js'; import { spielApi } from '${W}/src/core/spielapi.js'; import { setzeMusik } from '${W}/src/core/audio.js'; import { figurSVG, TIERE } from '${W}/src/art/figur.js'; const el=document.getElementById('s'); const cache={}; setzeMusik(2);
const lade=u=>cache[u]??=new Promise((r,x)=>{const i=new Image();i.onload=()=>r(i);i.onerror=x;i.src=u});
const art='${opt('figur') || 'einhorn'}'; const svg=px=>new Promise((ok,nein)=>{const s=figurSVG({art,an:[],stimmung:'froh'});const m=s.match(/viewBox="([\\d.\\s-]+)"/);const [,,w,h]=m?m[1].split(/\\s+/).map(Number):[0,0,200,220];const W=Math.round(px*w/h);const t=s.replace(/<svg([^>]*)>/,(q,a)=>'<svg'+(/xmlns=/.test(a)?a:' xmlns="http://www.w3.org/2000/svg"'+a).replace(/\\s(width|height)="[^"]*"/g,'')+' width="'+W+'" height="'+px+'">');const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=px;c.getContext('2d').drawImage(i,0,0,W,px);ok(c)};i.onerror=nein;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(t)});
const T=TIERE[art]; const kind={rekorde:{${id}:120},spiele:{${id}:{n:${(+(opt('nr') || 1)) - 1},stufe:${+(opt('stufe') || 1)},funde:0}}};
const api=spielApi({kind,id:'${id}',leicht:${!opt('gross')},figur:{art,name:T.name||'Glitzer',farbe:T.farbe,farbe2:T.farbe2},figurBild:svg,ruhig:${!!opt('ruhig')},ton:true,vorlesen:false,ende:e=>{window.ende=e;console.log('ENDE '+JSON.stringify(e))}});
api.bild=n=>lade('/bilder/'+n+'.webp'); const ton0=api.ton; api.ton=(n,o)=>{(window.toeneAn??=[]).push(n);ton0(n,o)}; api.sag=t=>console.log('SAGT: '+t);
let f=0;const z=()=>{f++;requestAnimationFrame(z)};z();window.fps=()=>{const x=f;f=0;return x}; if(${opt('dauer') ? +opt('dauer') : 0})S.dauer=${opt('dauer') ? +opt('dauer') : 0}; window.spiel=S.start(el,api);`, resolveDir: W }, bundle: true, outfile: aus + '/' + id + '.js', format: 'iife', logLevel: 'error', jsx: 'automatic', jsxImportSource: 'preact' });
const html = `<!doctype html><meta charset=utf8><style>@font-face{font-family:Grandstander;src:url(/font.woff2);font-weight:100 900}:root{--titel:'Grandstander',sans-serif}html,body{margin:0;height:100%;overflow:hidden;font-family:var(--titel);color:#2b2140}#s{position:fixed;inset:0}</style><div id=s></div><script src="/spiele/${id}.js"></script>`;
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; const f = u === '/' ? null : u === '/font.woff2' ? W + '/node_modules/@fontsource-variable/grandstander/files/grandstander-latin-wght-normal.woff2' : u.startsWith('/bilder/') ? W + '/assets' + u : u.startsWith('/ton/') ? W + '/dist/web' + u : W + '/tmp' + u; if (!f) { r.setHeader('content-type', 'text/html'); return r.end(html); } fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; return r.end(); } r.end(d); }); }).listen(0);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const vp = opt('hoch') ? { width: 390, height: 780 } : { width: 1100, height: 720 }; const p = await b.newPage({ viewport: vp, hasTouch: !!opt('hoch') });
p.on('console', m => console.log('[' + m.type() + ']', m.text())); p.on('pageerror', e => console.log('FEHLER', e.message)); p.on('requestfailed', r => console.log('fehlt', r.url())); p.on('response', r => r.status() === 404 && !/favicon/.test(r.url()) && console.log('404', r.url()));
await p.goto('http://localhost:' + srv.address().port); const sek = +(opt('sek') || 10); const suf = (opt('stufe') ? '-s' + opt('stufe') : '') + (opt('nr') ? '-n' + opt('nr') : '') + (opt('hoch') ? '-hoch' : ''); let n = 0;
const tasten = String(opt('tasten') || '').split(',').filter(Boolean).map(t => { const [k, ms] = t.split(':'); return [k, +ms || 100]; });
const t0 = Date.now(); let naechst = 1500, ti = 0; 
while (Date.now() - t0 < sek * 1000) {
  if (tasten.length) { const [k, ms] = tasten[ti++ % tasten.length]; if (k === 'warte') await p.waitForTimeout(ms); else { await p.keyboard.down(k === 'Space' ? ' ' : k); await p.waitForTimeout(ms); await p.keyboard.up(k === 'Space' ? ' ' : k); } }
  else if (opt('auto')) { const x = vp.width * (.15 + .7 * Math.random()), y = vp.height * (.2 + .7 * Math.random()); await p.mouse.move(x, y, { steps: 4 }); await p.mouse.down(); await p.waitForTimeout(80); await p.mouse.up(); await p.waitForTimeout(120); } else await p.waitForTimeout(200);
  if (Date.now() - t0 > naechst) { await p.screenshot({ path: `${aus}/${id}${suf}-${n++}.png` }); naechst += Math.max(2000, sek * 1000 / 5); }
}
console.log('Bilder/s (Software-GL, nur grob):', Math.round(await p.evaluate('fps()') / sek), '| Screenshots:', n, '| Ende:', await p.evaluate('JSON.stringify(window.ende||null)'));
await p.evaluate('window.spiel&&window.spiel.stopp()'); await p.waitForTimeout(200); await b.close(); srv.close(); process.exit(0);
