import { useEffect, useRef, useState } from 'preact/hooks';
import { useBild } from '../core/pakete.js';
import { klang } from '../core/audio.js';
import { autoAn, sprich, schweig, beiSprache } from '../core/sprache.js';
import { figurSVG } from '../art/figur.js';

export function Bild({ n, g, kl = '', stil }) { const u = useBild(n); return u ? <img class={'bild ' + kl} src={u} alt="" draggable={false} style={{ ...(g ? { width: g, height: g } : {}), ...stil }} /> : <span data-bild={n} class={'bild bild-leer ' + kl} style={g ? { width: g, height: g } : null} />; }

const NUR_BILD = /^\s*(:[a-z0-9-]+:\s*)+$/;
export const nurBild = t => NUR_BILD.test(String(t));
/** Ein oder mehrere Bilder aus „:apfel: :birne:“; mehrere teilen sich die Breite. */
export function Bilder({ t, g }) { const l = String(t).match(/[a-z0-9-]+/g) || []; return l.length < 2 ? <Bild n={l[0]} g={g} /> : <span class="bilder-n">{l.map((n, i) => <Bild key={i} n={n} g={Math.round(g * (l.length > 2 ? .5 : .64))} />)}</span>; }
/** Text mit Auszeichnung: **fett**, :bild:, ~Sil-ben~, __Schreibschrift__, Zeilenumbruch */
export function T({ t }) {
  const s = String(t ?? '').replace(/(\d|_) ([·:+−]) (?=\d|_)/g, '$1\u00a0$2\u00a0').replace(/(\d) (?=(?:m|cm|mm|km|g|kg|t|ml|l|s|min|h|ct|€|°C|Uhr|Euro|Cent|mal|cm²|m²|P)(?![a-zäöüß]))/g, '$1\u00a0'); if (!/[*:~_\n]/.test(s)) return s; const re = /\*\*([\s\S]+?)\*\*|:([a-z0-9]+(?:-[a-z0-9]+)*):|~([^~]+)~|__([^_\n]+?)__|(\n)|(_{2,})/g; const l = []; let i = 0, m, k = 0;
  while ((m = re.exec(s))) {
    if (m[2] && !/[a-z]/.test(m[2])) continue; if (m.index > i) l.push(s.slice(i, m.index)); i = re.lastIndex;
    if (m[1] !== undefined) l.push(<b key={k++}><T t={m[1]} /></b>); else if (m[2]) l.push(<Bild key={k++} n={m[2]} kl="im-text" />);
    else if (m[3]) l.push(<span key={k++} class="silben">{m[3].split(/(\s+)/).map((w, j) => (/^\s+$/.test(w) ? w : <span class="nb" key={j}>{w.split('-').map((x, q) => <span key={q} class={q % 2 ? 'si2' : 'si1'}>{x}</span>)}</span>))}</span>);
    else if (m[4]) l.push(<span key={k++} class="schreib">{m[4]}</span>); else if (m[5]) l.push(<br key={k++} />); else l.push(<span key={k++} class="leerstelle" />);
  }
  if (i < s.length) l.push(s.slice(i)); return l;
}

// ---------- Eigene Zeichen (keine Emojis) ----------
const P = {
  fahne: 'M6 21V4M6 5c4-2.6 7 2.6 12 0v9c-5 2.600-8-2.600-12 0', zu: 'M6 6 18 18M18 6 6 18', zurueck: 'M15 5 8 12l7 7', vor: 'm9 5 7 7-7 7', haken: 'm5 12.5 4.5 4.5L19 7.5', ton: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11', stumm: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5', schloss: 'M6.5 11h11v8.5h-11zM8.5 11V8a3.5 3.5 0 0 1 7 0v3', haus: 'M4 11.5 12 5l8 6.5M6.5 10v9h11v-9M10.5 19v-5h3v5', uhr: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 7.5V12l3 2', stift: 'm5 19 1-4L16.5 4.5l3 3L9 18z', rad: 'M9 4 4.5 9 9 13.5M4.5 9H14a5 5 0 0 1 0 10h-3', auge: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6', birne: 'M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.5 10.9V17h7v-2.6A6 6 0 0 0 12 3.5', mikro: 'M12 3.5a2.8 2.8 0 0 0-2.8 2.8v5a2.8 2.8 0 0 0 5.6 0v-5A2.8 2.8 0 0 0 12 3.5M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6', eltern: 'M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11M3.5 19.5c0-3.5 2.4-5.6 5.5-5.6s5.5 2.1 5.5 5.6M17 12.5a2.4 2.4 0 1 0 0-4.8M16.8 14.8c2.3 0 3.9 1.6 3.9 4.7', loesch: 'M8 6h12v12H8l-5-6zM11.5 9.5l5 5M16.5 9.5l-5 5', hoch: 'M12 19V6M6.5 11 12 5.5 17.5 11', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', noten: 'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0', spielen: 'M8 5.5v13l11-6.5z', pause: 'M8.5 5.5v13M15.5 5.5v13', liste: 'M5 6.5h14M5 12h14M5 17.5h14',
};
export const Z = ({ n, g = 24, d = 2.6 }) => <svg class="z" width={g} height={g} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width={d} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={P[n]} fill={n === 'spielen' ? 'currentColor' : 'none'} /></svg>;
const STERNPFAD = 'M12 2.2c.7 0 1.2.4 1.5 1l2.2 4.6 5 .7c1.5.2 2.1 2 1 3.1l-3.6 3.5.9 5c.2 1.5-1.3 2.6-2.6 1.9L12 19.6 7.6 22c-1.3.7-2.8-.4-2.6-1.9l.9-5-3.6-3.5c-1.1-1.1-.5-2.9 1-3.1l5-.7 2.2-4.6c.3-.6.8-1 1.5-1z';
export const Stern = ({ an = true, g = 28, kl = '' }) => <svg class={'stern ' + (an ? 'an ' : '') + kl} width={g} height={g} viewBox="0 0 24 24" aria-hidden="true"><path d={STERNPFAD} fill={an ? '#ffc233' : '#e6dccb'} stroke={an ? '#e09a12' : '#d3c6b0'} stroke-width="1.2" />{an && <path d="M8.3 9.8c.9-.2 1.6-.6 2-1.5" stroke="#fff3c4" stroke-width="1.6" stroke-linecap="round" fill="none" />}</svg>;
export const Sterne3 = ({ n, g = 22 }) => <span class="sterne3" aria-label={`${n} von 3 Sternen`}>{[1, 2, 3].map(i => <Stern key={i} an={n >= i} g={g} />)}</span>;
export const Chip = ({ g = 26 }) => <svg width={g} height={g} viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="17" r="14" fill="#8f1f4d" /><circle cx="16" cy="15.5" r="14" fill="#c2356e" /><circle cx="16" cy="15.5" r="10.4" fill="#e8578f" /><g stroke="#fff6e6" stroke-width="3.4">{[0, 60, 120, 180, 240, 300].map(w => <path key={w} d="M16 1.9v3.4" transform={`rotate(${w} 16 15.5)`} />)}</g><path d="M13 10.6v9.8l8-4.9z" fill="#fff6e6" stroke="#fff6e6" stroke-width="1.6" stroke-linejoin="round" /></svg>;
export const Ticket = ({ g = 30 }) => <svg width={g} height={g * .72} viewBox="0 0 50 36" aria-hidden="true"><path d="M4 5h42a2 2 0 0 1 2 2v6a5 5 0 0 0 0 10v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6a5 5 0 0 0 0-10V7a2 2 0 0 1 2-2z" fill="#d58a08" transform="translate(0 2)" /><path d="M4 3h42a2 2 0 0 1 2 2v6a5 5 0 0 0 0 10v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6a5 5 0 0 0 0-10V5a2 2 0 0 1 2-2z" fill="#ffc233" /><path d="M4 3h42a2 2 0 0 1 2 2v2H2V5a2 2 0 0 1 2-2z" fill="#ffe08a" /><path d="M35 5v23" stroke="#d58a08" stroke-width="2" stroke-dasharray="3 3" /><path d="m18.5 8.6 2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#fff6e6" /></svg>;

// ---------- Knöpfe ----------
export function Knopf({ children, an, art = 'haupt', kl = '', aus, still, titel, ...x }) { return <button type="button" class={`knopf k-${art} ${kl}`} disabled={aus} aria-label={titel} title={titel} onClick={e => { if (!still) klang('klick'); an?.(e); }} {...x}>{children}</button>; }
export function Rund({ n, an, titel, kl = '', g = 26, aktiv, ...x }) { return <button type="button" class={`rund ${kl} ${aktiv ? 'aktiv' : ''}`} aria-label={titel} title={titel} onClick={e => { klang('klick'); an?.(e); }} {...x}><Z n={n} g={g} /></button>; }
/** Lautsprecherknopf: liest text vor, zweiter Druck stoppt. */
export function Vorlesen({ t, kl = '', g = 26, gross }) {
  const [an, s] = useState(false); const ich = useRef(false); useEffect(() => beiSprache(b => { if (!b) { ich.current = false; s(false); } else if (ich.current) s(true); else s(false); }), []);
  return <button type="button" class={`rund vorlesen ${gross ? 'vorlesen-gross' : ''} ${kl} ${an ? 'aktiv' : ''}`} aria-label={an ? 'Vorlesen beenden' : 'Vorlesen'} title="Vorlesen" onClick={e => { e.stopPropagation(); if (an) return schweig(); ich.current = false; const p = sprich(t); ich.current = true; s(true); p.catch(() => {}); }}><Z n="ton" g={g} /></button>;
}
export function Figur({ f, stimmung = 'froh', kopf, kl = '', stil }) { const html = figurSVG({ art: f?.art || 'fuchs', an: f?.an || [], stimmung, kopf }); return <div class={`figur st-${stimmung} ${kl}`} style={stil} dangerouslySetInnerHTML={{ __html: html }} />; }

/** Sagt text von selbst, wenn für das Kind automatisches Vorlesen an ist. */
export function useSag(text, an = true, nach = 380) { useEffect(() => { if (!text || !an || !autoAn()) return; const t = setTimeout(() => sprich(text), nach); return () => clearTimeout(t); }, [Array.isArray(text) ? text.join() : text, !!an]); }
/** Dialog im Bild, statt Browser-Meldungen. sag = gesprochene Fassung, dann mit Lautsprecher. */
export function Dialog({ children, zu, kl = '', titel, sag }) {
  useSag(sag); 
  const r = useRef(null); useEffect(() => { const v = document.activeElement; r.current?.querySelector('button,input,[tabindex]')?.focus({ preventScroll: true }); const t = e => { if (e.key === 'Escape') { e.stopPropagation(); zu?.(); } }; document.addEventListener('keydown', t, true); return () => { document.removeEventListener('keydown', t, true); v?.focus?.({ preventScroll: true }); }; }, []);
  return <div class="schleier" onClick={e => e.target === e.currentTarget && zu?.()}><div class={'dialog ' + kl} role="dialog" aria-modal="true" aria-label={titel} ref={r}>{sag && <Vorlesen t={sag} g={22} kl="klein d-ton" />}{children}</div></div>;
}
export const ruhig = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
/** Konfetti aus Papierschnipseln */
export function Konfetti({ n = 70 }) { if (ruhig()) return null; const F = ['#ff5a4f', '#ffc233', '#5bb85a', '#1b8f9c', '#c2356e', '#9fdcf2', '#ffb27a']; return <div class="konfetti" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} style={{ left: (i * 37.7) % 100 + '%', background: F[i % F.length], '--d': (i * .618 % 1) * 1.4 + 's', '--t': 2.6 + (i * .27 % 1.8) + 's', '--x': ((i * 53) % 160) - 80 + 'px', '--r': (i * 97) % 720 + 'deg', borderRadius: i % 3 ? '2px' : '50%', width: 7 + i % 6 + 'px', height: 9 + (i * 3) % 9 + 'px' }} />)}</div>; }
