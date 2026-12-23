// Rastert Fluent-Emojis (MIT) zu WebP: node tools/bilder.mjs [px]  → assets/bilder/<name>.webp
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const rq = createRequire(import.meta.url); const { chromium } = rq('playwright'); const W = path.resolve(import.meta.dirname, '..'); const px = +process.argv[2] || 176;
const j = rq('@iconify-json/fluent-emoji/icons.json').icons; const out = W + '/assets/bilder'; fs.mkdirSync(out, { recursive: true });
const namen = fs.readFileSync(W + '/spec/bilder.txt', 'utf8').split('\n').filter(n => n && !fs.existsSync(`${out}/${n}.webp`));
const b = await chromium.launch(); const seiten = await Promise.all([1, 2, 3].map(() => b.newPage())); let g = 0; const q = [...namen];
await Promise.all(seiten.map(async p => { await p.setContent('<canvas></canvas>'); while (q.length) { const n = q.pop(); const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 32 32">${j[n].body}</svg>`;
  const d = await p.evaluate(async ([svg, px]) => { const i = new Image(); i.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); await i.decode(); const c = document.createElement('canvas'); c.width = c.height = px; c.getContext('2d').drawImage(i, 0, 0, px, px); return c.toDataURL('image/webp', .85); }, [svg, px]);
  const buf = Buffer.from(d.split(',')[1], 'base64'); g += buf.length; fs.writeFileSync(`${out}/${n}.webp`, buf); } }));
await b.close(); console.log(namen.length, 'Bilder,', (g / 1e6).toFixed(1), 'MB');
