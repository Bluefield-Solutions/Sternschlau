// Rendert Sachbilder zur Kontrolle: node tools/grafik.mjs tier|technik [id …]  → tmp/grafik/<id>.png (mit Punkten und Teilnamen)
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright'); const W = path.resolve(import.meta.dirname, '..');
const [datei, ...ids] = process.argv.slice(2); const soll = JSON.parse(fs.readFileSync(W + '/spec/grafiken.json'));
const G = (await import(pathToFileURL(`${W}/src/grafik/${datei}.js`))).default; fs.mkdirSync(W + '/tmp/grafik', { recursive: true });
const b = await chromium.launch(); const p = await b.newPage(); let f = 0;
for (const [id, g] of Object.entries(G)) {
  if (ids.length && !ids.includes(id)) continue; const [w, h] = g.vb; const F = m => { f++; console.log(`FEHLER ${id}: ${m}`); };
  (soll[id] || F('nicht in spec') || []).forEach(t => { if (!g.teile[t]) F(`Teil fehlt: ${t}`); }); Object.keys(g.teile).forEach(t => { if (!soll[id]?.includes(t)) F(`Teil zu viel: ${t}`); });
  const pk = Object.entries(g.teile).map(([t, [x, y, lx, ly]]) => ({ t, x, y, px: lx ?? x, py: ly ?? y }));
  pk.forEach((a, i) => pk.slice(i + 1).forEach(c => { const d = Math.hypot(a.px - c.px, a.py - c.py); if (d < 62) F(`Punkte zu nah (${d | 0}): ${a.t} / ${c.t}`); })); pk.forEach(a => { if (a.px < 24 || a.py < 24 || a.px > w - 24 || a.py > h - 24) F(`Punkt am Rand: ${a.t}`); });
  (g.svg.match(/id="([^"]+)"/g) || []).forEach(x => { if (!x.startsWith(`id="${id}-`)) F('id ohne Präfix: ' + x); }); if (/<text/.test(g.svg) && !/data-ok/.test(g.svg)) console.log(`Hinweis ${id}: enthält <text> (verrät es die Lösung?)`);
  const d = pk.map((a, i) => `${a.px !== a.x || a.py !== a.y ? `<line x1="${a.x}" y1="${a.y}" x2="${a.px}" y2="${a.py}" stroke="#2b2140" stroke-width="3"/><circle cx="${a.x}" cy="${a.y}" r="5" fill="#2b2140"/>` : ''}<circle cx="${a.px}" cy="${a.py}" r="20" fill="#fff" stroke="#2b2140" stroke-width="3"/><text x="${a.px}" y="${a.py + 7}" text-anchor="middle" font-size="20" font-family="sans-serif" font-weight="700">${i + 1}</text>`).join('');
  await p.setViewportSize({ width: w * 2 + 20, height: h + 60 });
  await p.setContent(`<body style="margin:0;background:#fffaf0;font:15px sans-serif"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${g.svg}</svg><svg style="margin-left:20px" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${g.svg.replaceAll(`${id}-`, `${id}2-`)}${d}</svg><div>${id}: ${pk.map((a, i) => `${i + 1} ${a.t}`).join(' · ')}</div>`);
  await p.screenshot({ path: `${W}/tmp/grafik/${id}.png` }); console.log(`ok ${id} (${(g.svg.length / 1024).toFixed(1)} KB)`);
}
await b.close(); process.exit(f ? 1 : 0);
