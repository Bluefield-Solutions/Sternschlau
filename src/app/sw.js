// Dienst für den Betrieb ohne Netz. build.mjs setzt FASSUNG und DATEIEN (Pfad → Prüfsumme) ein.
// Eine Fassung ist immer vollständig: Erst wenn jede Datei geladen und geprüft ist, steht sie bereit. Seite, Skripte und Inhalte passen dadurch immer zusammen.
// Bei einer neuen Fassung wird nur geladen, was sich geändert hat. Den Wechsel stößt die App an (src/core/offline.js), nie mitten in einer Aufgabe.
const FASSUNG = '__FASSUNG__', DATEIEN = __DATEIEN__;
const ORT = new URL('./', self.location).pathname, SIPPE = 'lernapp' + ORT.replace(/\W+/g, '-'), LAGER = SIPPE + FASSUNG;
const ziel = p => `${ORT}${p}?h=${DATEIEN[p]}`;
const summe = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
async function hole(p, lager, alte) {
  const u = ziel(p); if (await lager.match(u)) return; for (const a of alte) { const r = await a.match(u); if (r) return lager.put(u, r); }
  const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error(p + ' ' + r.status); const b = await r.arrayBuffer(); if (await summe(b) !== DATEIEN[p]) throw new Error(p + ' passt nicht zur Fassung');
  await lager.put(u, new Response(b, { headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream' } }));
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const lager = await caches.open(LAGER); const alte = await Promise.all((await caches.keys()).filter(n => n.startsWith(SIPPE) && n !== LAGER).map(n => caches.open(n)));
  const l = Object.keys(DATEIEN); await Promise.all([0, 1, 2, 3].map(async () => { while (l.length) await hole(l.shift(), lager, alte); }));
})()));
self.addEventListener('message', e => { if (e.data === 'uebernimm') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const n of await caches.keys()) if (n.startsWith(SIPPE) && n !== LAGER) await caches.delete(n); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(ORT)) return;
  const p = e.request.mode === 'navigate' ? 'index.html' : decodeURIComponent(u.pathname.slice(ORT.length)); if (!(p in DATEIEN)) return;
  if (e.request.mode === 'navigate' && u.pathname !== ORT && !u.pathname.endsWith('/index.html')) return;
  e.respondWith(caches.open(LAGER).then(l => l.match(ziel(p))).then(r => r || fetch(e.request)));
});
