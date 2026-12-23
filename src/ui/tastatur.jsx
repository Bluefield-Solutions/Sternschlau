// Eigene Bildschirmtastatur ohne Autokorrektur: Beim Schreiben zählt, was das Kind weiß, nicht was das Gerät ergänzt.
import { useEffect, useRef, useState } from 'preact/hooks';
import { Z } from './basis.jsx';
import { klang } from '../core/audio.js';

let aktiv = null; const hoerer = new Set(); const melde = () => hoerer.forEach(h => h({}));
let finger = false; try { addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !finger) { finger = true; melde(); } }, true); } catch { /* egal */ }
export const touch = () => { try { return finger || matchMedia('(pointer: coarse)').matches; } catch { return finger; } };
let zeigen = null; // null = automatisch (nur Touch), true/false = vom Kind umgeschaltet
export const tastaturAn = () => (zeigen ?? touch());
/** Jede Runde beginnt mit der Voreinstellung des Geräts. */
export const tastaturVoreinstellung = () => { zeigen = null; };
export function schalteTastatur() { zeigen = !tastaturAn(); melde(); aktiv?.el?.focus({ preventScroll: true }); }

/** Eingabefeld, das mit der Bildschirmtastatur und mit einer echten Tastatur funktioniert. */
export function Feld({ wert, setz, num, weiter, kl = '', breite, auto, zu, mehrzeilig, max, beschr = 'Antwort', en, zeilen = 6, extra, ...x }) {
  const r = useRef(null); const set = v => { let t = v; if (max) t = t.slice(0, max); setz(t); };
  const info = useRef({}); info.current = { el: null, num, set, weiter, mehrzeilig, en, extra }; useEffect(() => { info.current.el = r.current; });
  useEffect(() => { if (auto && !zu) { const t = setTimeout(() => r.current?.focus({ preventScroll: true }), 60); return () => clearTimeout(t); } }, []);
  useEffect(() => () => { if (aktiv?.info === info) { aktiv = null; melde(); } }, []);
  const p = { ref: r, value: wert ?? '', class: `feld ${num ? 'feld-num' : ''} ${kl}`, readOnly: zu, 'aria-label': beschr, autocomplete: 'off', autocorrect: 'off', autocapitalize: 'none', spellcheck: false, lang: en ? 'en' : 'de', inputMode: tastaturAn() ? 'none' : num ? 'decimal' : 'text', enterKeyHint: 'next', style: breite ? { width: breite } : undefined,
    onInput: e => set(e.currentTarget.value), onFocus: e => { aktiv = { info, get el() { return r.current; } }; melde(); const el = e.currentTarget; setTimeout(() => el.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' }), 80); },
    onKeyDown: e => { if (e.key === 'Enter' && !mehrzeilig) { e.preventDefault(); e.stopPropagation(); weiter?.(); } }, ...x };
  return mehrzeilig ? <textarea {...p} rows={zeilen} /> : <input type="text" {...p} />;
}
function tippe(z) {
  const i = aktiv?.info?.current; const el = aktiv?.el; if (!i || !el || el.readOnly) return; klang('tick'); const v = el.value; let a = el.selectionStart ?? v.length, b = el.selectionEnd ?? v.length; if (document.activeElement !== el) { el.focus({ preventScroll: true }); a = b = v.length; }
  if (z === 'weiter') { if (i.mehrzeilig) z = '\n'; else return i.weiter?.(); } let n, c; if (z === 'loesch') { if (a === b) a = Math.max(0, a - 1); n = v.slice(0, a) + v.slice(b); c = a; } else { n = v.slice(0, a) + z + v.slice(b); c = a + z.length; }
  i.set(n); requestAnimationFrame(() => { try { el.setSelectionRange(c, c); } catch { /* egal */ } });
}
/* Löschen gedrückt halten löscht weiter */
let dauer = 0; const lass = () => { clearTimeout(dauer); dauer = 0; }; const halte = () => { lass(); const los = () => { tippe('loesch'); dauer = setTimeout(los, 75); }; dauer = setTimeout(los, 420); };
const BUCH = ['qwertzuiopü', 'asdfghjklöä', 'yxcvbnmß'];
export function Tastatur({ klein }) {
  const [, s] = useState(0); const [gross, setG] = useState(false); const [zi, setZi] = useState(false); useEffect(() => { hoerer.add(s); return () => hoerer.delete(s); }, []);
  if (!aktiv || !tastaturAn()) return null; const i = aktiv.info.current; if (!i || aktiv.el?.readOnly) return null;
  const T = ({ z, an, kl = '', children, titel }) => <button type="button" tabIndex={-1} class={'taste ' + kl} aria-label={titel || z} onPointerDown={e => { e.preventDefault(); an ? an() : tippe(z); if (gross && !an) setG(false); if (z === 'loesch') halte(); }} onPointerUp={lass} onPointerLeave={lass} onPointerCancel={lass}>{children ?? z}</button>;
  if (i.num) { const x = klein ? [...new Set(i.extra || '')].filter(z => ',−:R'.includes(z)) : ['−', ':', ',', 'R'];
    if (klein) return <div class="tastatur zahlen klein1" role="group" aria-label="Zahlentasten">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map(z => <T key={z} z={z} />)}{x.map(z => <T key={z} z={z} kl="fn" />)}<T z="loesch" kl="fn lo" titel="Löschen"><Z n="loesch" g={34} /></T><T z="weiter" kl="ok" titel="Fertig"><Z n="haken" g={38} d={3.4} /></T></div>;
    return <div class="tastatur zahlen" role="group" aria-label="Zahlentasten">{['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(z => <T key={z} z={z} />)}<T z="loesch" kl="fn lo" titel="Löschen"><Z n="loesch" g={28} /></T><T z="0" kl="null" /><T z="weiter" kl="ok" titel="Weiter"><Z n="haken" g={30} /></T><div class="extra">{x.map(z => <T key={z} z={z} />)}<T z=" " kl="leer" titel="Leerzeichen">{'\u00a0'}</T></div></div>; }
  const b = zi ? ['1234567890', '+−·:=<>€%', '.,!?;„“-()'] : BUCH;
  return <div class="tastatur" role="group" aria-label="Tastatur">{b.map((r, k) => <div class="reihe" key={k}>{k === 2 && !zi && <T kl={'fn ' + (gross ? 'an' : '')} an={() => setG(!gross)} titel="Großschreiben"><Z n="hoch" g={26} /></T>}{[...r].map(z => { const y = gross && z !== 'ß' ? z.toUpperCase() : z; return <T key={z} z={y} />; })}{k === 2 && <T z="loesch" kl="fn" titel="Löschen"><Z n="loesch" g={26} /></T>}</div>)}<div class="reihe"><T kl="fn breit" an={() => setZi(!zi)} titel="Ziffern und Zeichen">{zi ? 'abc' : '123'}</T><T z="," /><T z=" " kl="leer" titel="Leerzeichen">{'\u00a0'}</T><T z="." /><T z={i.en ? "'" : '?'} /><T z="!" /><T z="weiter" kl="ok breit" titel={i.mehrzeilig ? 'Neue Zeile' : 'Weiter'}><Z n={i.mehrzeilig ? 'rad' : 'haken'} g={26} /></T></div></div>;
}
