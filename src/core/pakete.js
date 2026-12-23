// Nachladen von Bildern, Inhalten und Spielen über klassische Skripte. Funktioniert im Netz, als Datei und in der Einzeldatei.
import { stimmeVorladen } from './tonstimme.js';
import { useEffect, useState } from 'preact/hooks';
const SP = (globalThis.SP ??= {}); SP.bilder ??= {}; SP.inhalt ??= {}; SP.spiele ??= {}; SP.grafik ??= {}; SP.eingebettet ??= {};
const laden = {};
export function skript(pfad) {
  if (SP.bilder && pfad === SP.bildPakete?.[0]) return Promise.resolve(true); // steht schon in der Seite
  return (laden[pfad] ??= new Promise((ok, nein) => {
    const e = SP.eingebettet[pfad] || document.querySelector?.(`script[type="text/plain"][data-pfad="${pfad}"]`);
    const s = document.createElement('script'); s.async = true;
    if (e) { s.src = URL.createObjectURL(new Blob([e.textContent ?? e], { type: 'text/javascript' })); } else s.src = './' + pfad + (SP.version ? '?v=' + SP.version : '');
    s.onload = () => ok(true); s.onerror = () => { delete laden[pfad]; s.remove(); nein(new Error('Konnte ' + pfad + ' nicht laden')); }; document.head.append(s);
  }));
}
// ---------- Bilder ----------
const url = {}; const hoerer = new Set(); let runde = 0;
export function bildUrl(name) {
  if (url[name]) return url[name]; const b = SP.bilder[name]; if (!b) return null;
  try { const r = atob(b); const u = new Uint8Array(r.length); for (let i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); url[name] = URL.createObjectURL(new Blob([u], { type: 'image/webp' })); } catch { url[name] = 'data:image/webp;base64,' + b; }
  delete SP.bilder[name]; return url[name];
}
export const neueBilder = () => { runde++; hoerer.forEach(h => h(runde)); };
export function useBild(name) { const [, s] = useState(0); const u = bildUrl(name); useEffect(() => { if (u) return; hoerer.add(s); return () => hoerer.delete(s); }, [name, !!u]); return u; }
export async function ladeBilder() { for (const p of SP.bildPakete || []) { try { await skript(p); } catch { try { await new Promise(r => setTimeout(r, 1500)); await skript(p); } catch { /* bleibt leer */ } } neueBilder(); } }
const imgs = {};
export const bildElement = name => (imgs[name] ??= new Promise((ok, nein) => { const los = n => { const u = bildUrl(name); if (!u) return n > 60 ? nein(new Error('Bild fehlt: ' + name)) : setTimeout(los, 150, n + 1); const i = new Image(); i.onload = () => ok(i); i.onerror = nein; i.src = u; }; los(0); }));

// ---------- Inhalte ----------
export async function ladeInhalt(kap) { const d = `k${kap.klasse ?? kap.k}-${kap.fach}`; stimmeVorladen(kap.id); if (!SP.inhalt[d]) await skript(`inhalt/${d}.js`); const x = SP.inhalt[d]?.find(y => y.id === kap.id); if (!x) throw new Error('Kapitel fehlt: ' + kap.id); return x; }
export function inhaltDa(kap) { return SP.inhalt[`k${kap.klasse ?? kap.k}-${kap.fach}`]?.find(y => y.id === kap.id); }
export function useInhalt(kap) { const [x, s] = useState(() => (kap ? inhaltDa(kap) : null)); const [f, sf] = useState(null); useEffect(() => { if (!kap) return; let da = true; stimmeVorladen(kap.id); const e = inhaltDa(kap); s(e || null); sf(null); if (!e) ladeInhalt(kap).then(y => da && s(y), y => da && sf(y)); return () => { da = false; }; }, [kap?.id]); return [x, f]; }
export async function ladeGrafiken() { if (!SP.grafik.auge) await skript('grafiken.js'); neueBilder(); }
export async function ladeSpiel(id) { if (!SP.spiele[id]) await skript(SP.spielDatei?.[id] || 'spiele.js'); return SP.spiele[id]; }
