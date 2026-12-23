// Nur in der App-Fassung (dist/app): Betrieb ohne Netz und Wechsel auf eine neue Fassung. Der Dienst selbst steht in src/app/sw.js.
const SP = (globalThis.SP ??= {});
export const istApp = () => !!SP.app;
/** Läuft die Seite als App vom Home-Bildschirm? */
export const alsApp = () => !!(globalThis.navigator?.standalone || globalThis.matchMedia?.('(display-mode: standalone)').matches || globalThis.matchMedia?.('(display-mode: fullscreen)').matches);
export const istApfel = () => { const n = globalThis.navigator || {}; return /iPhone|iPad|iPod/.test(n.userAgent || '') || (n.platform === 'MacIntel' && n.maxTouchPoints > 1); };
/** Erst wenn alle Dateien auf dem Gerät liegen, übernimmt der Dienst die Seite. */
export const offlineBereit = () => !!globalThis.navigator?.serviceWorker?.controller;
/** ruhig(): true, wenn gerade niemand mitten in einer Aufgabe ist. Nur dann wird auf eine neue Fassung gewechselt, und nur beim Öffnen oder Zurückkommen. */
export function starteOffline(ruhig) {
  const sw = globalThis.navigator?.serviceWorker; if (!SP.app || !sw || !globalThis.isSecureContext) return; let wechsel = false;
  sw.addEventListener('controllerchange', () => { if (wechsel) location.reload(); });
  sw.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
    const nimm = () => { if (reg.waiting && sw.controller && ruhig()) { wechsel = true; reg.waiting.postMessage('uebernimm'); } };
    nimm(); document.addEventListener('visibilitychange', () => { if (document.hidden) return; nimm(); reg.update().catch(() => {}); });
  }).catch(() => {});
  navigator.storage?.persist?.().catch(() => {}); // bittet das Gerät, den Spielstand nicht von selbst zu löschen
}
