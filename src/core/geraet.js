// Was nur für dieses Gerät gilt und nicht mit den Lernständen wandert: Grafik der Spiele und gemessenes Tempo.
const K = 'sternenpfad-geraet'; let G = null;
export function geraet() { if (!G) { let x = null; try { x = JSON.parse(localStorage.getItem(K)); } catch { /* gesperrt */ } G = { modus: 'auto', art: {}, tempo: {}, ...(x && typeof x === 'object' ? x : {}) }; } return G; }
/** Technische Fehler bleiben auf dem Gerät und stehen nur im Testbericht. */
export const fehlerListe = () => (Array.isArray(geraet().fehler) ? geraet().fehler : []);
export function merkeFehler(m, s, d) { const l = fehlerListe(); const t = String(m || 'unbekannt').replace(/\s+/g, ' ').slice(0, 180); if (l.at(-1)?.m === t || /ResizeObserver/.test(t)) return; G.fehler = [...l, { t: Date.now(), d, s, m: t }].slice(-15); sichere(); }
const sichere = () => { try { localStorage.setItem(K, JSON.stringify(G)); } catch { /* gesperrt */ } };
/** auto: beginnt so, wie es zuletzt flüssig lief · spar: von Anfang an einfach · voll: beginnt immer schön */
export function setzeGrafik(m) { geraet().modus = m; if (m !== 'auto') G.art = {}; sichere(); }
/** Für ein Spiel: womit beginnen (g = Güte 2…0, pr = Schärfe oder 0) und wohin mit dem Messwert. art: '3d', '2d' oder 'klein' */
export function grafikFuer(id) {
  const x = geraet();
  return { start(art) { if (x.modus === 'spar') return { g: 0, pr: 1 }; const a = x.modus === 'auto' && x.art[art]; if (!a) return { g: 2, pr: 0 }; const gut = a.bps >= 55; return { g: Math.min(2, a.g + (gut ? 1 : 0)), pr: a.pr ? a.pr * (gut ? 1.15 : 1) : 0 }; },
    merk(art, { g = 2, pr = 0, bps, sek }) { if (!(sek > 20) || !(bps > 0)) return; x.tempo[id] = { bps: Math.round(bps), t: Date.now(), g }; if (x.modus === 'auto') x.art[art] = { g, pr: Math.round(pr * 100) / 100, bps: Math.round(bps) }; sichere(); } };
}
