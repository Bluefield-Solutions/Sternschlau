// „Hier hakt es“: Kinder und Eltern merken eine Aufgabe vor. Bleibt auf dem Gerät und im eigenen Lernstand, nichts wird verschickt.
import { useState } from 'preact/hooks';
import { Bild, Dialog, Figur, Knopf, Rund, T, useSag } from './basis.jsx';
import { bereite, loesung } from '../core/aufgabe.js';
import { useInhalt } from '../core/pakete.js';
import { kapitel } from '../core/weg.js';
import { aender, KINDER } from '../core/speicher.js';
import { heute, schoen } from '../core/kalender.js';
import { klang } from '../core/audio.js';

export const GRUND = { schwer: ['weary-face', 'Zu schwer'], frage: ['thinking-face', 'Ich verstehe die Frage nicht'], fehler: ['warning', 'Da stimmt etwas nicht'], ton: ['muted-speaker', 'Ich höre nichts'] };
export function merkeMeldung(kid, x) { aender(kid, k => { const l = (k.mel || []).filter(y => !(y.k === x.k && y.i === x.i && y.p === x.p && !y.ok)); k.mel = [...l, { t: Date.now(), d: heute(), ...x }].slice(-40); }); }
export function Melden({ kind, ort, vorlesen }) {
  const [auf, sA] = useState(false); const [dank, sD] = useState(false);
  return <><Rund n="fahne" titel="Hier hakt es" kl="melden" an={() => { klang('klick'); sD(false); sA(true); }} />{auf && <Dialog titel="Hier hakt es" zu={() => sA(false)} sag={vorlesen ? (dank ? 'Danke!' : 'Was ist los? Tippe auf ein Bild.') : null}>{dank ? <Dank kind={kind} zu={() => sA(false)} vorlesen={vorlesen} /> : <div class="melde"><h3>Was ist los?</h3><div class="melde-g">{Object.entries(GRUND).map(([g, [b, t]]) => <button type="button" key={g} onClick={() => { klang('plopp'); merkeMeldung(kind.id, { ...ort, g }); sD(true); }}><Bild n={b} g={60} /><b>{t}</b></button>)}</div></div>}</Dialog>}</>;
}
function Dank({ kind, zu, vorlesen }) { useSag('Danke! Das sehen deine Eltern. Mach ruhig weiter.', vorlesen, 200); return <div class="hinweis-d"><Figur f={kind.figur} stimmung="froh" /><div><h3>Danke!</h3><p>Das sehen deine Eltern im Elternbereich. Mach ruhig weiter.</p><div class="d-knoepfe"><Knopf an={zu}>Weiter</Knopf></div></div></div>; }

const frage = a => (a.f || (a.t === 'diktat' ? 'Diktat' : a.t === 'spur' ? `Nachspuren: ${a.zeichen}` : 'Aufgabe')) + (a.t === 'luecke' ? '\n' + a.text.replace(/\{[^}]*\}/g, '…') : a.t === 'rechnen' ? '\n' + a.aufg.map(x => x[0]).join(' · ') : '');
function Zeile({ m, kind }) {
  const kap = kapitel(m.k); const [x] = useInhalt(kap); let a = null; try { const roh = x && (m.p ? x.probe : x.ueben)[m.i]; if (roh) a = bereite(roh, m.s, kap.fach); } catch { /* Aufgabe gibt es nicht mehr */ }
  return <li><Bild n={GRUND[m.g]?.[0] || 'warning'} g={36} /><div><b>{kind.name}: {GRUND[m.g]?.[1] || 'Gemeldet'}</b><small>{kap?.titel}, {m.p ? 'Probe' : 'Übung'} {m.i + 1}, {schoen(m.d)}</small>{a && <p><T t={frage(a)} /></p>}{a && <p class="b-klein">Lösung: <T t={loesung(a) || '–'} /></p>}</div><Knopf art="neben" an={() => aender(kind.id, k => { const y = (k.mel || []).find(q => q.t === m.t); if (y) y.ok = 1; })}>Erledigt</Knopf></li>;
}
const offen = k => (k.mel || []).filter(m => !m.ok && kapitel(m.k));
export const offeneMeldungen = S => KINDER.flatMap(id => offen(S.kinder[id]).map(m => [S.kinder[id], m])).sort((a, b) => b[1].t - a[1].t);
export const meldungZeile = m => `${m.k} ${m.p ? 'probe' : 'ueben'} ${m.i} (Zufall ${m.s}): ${GRUND[m.g]?.[1] || m.g}, ${m.d}`;
export function Meldungen({ S, Box }) {
  const [text, sT] = useState(false); const l = offeneMeldungen(S); if (!l.length) return null;
  return <Box titel="Hier hat es gehakt"><p>Diese Aufgaben sind mit der Fahne markiert.</p><ul class="melde-l">{l.slice(0, 12).map(([k, m]) => <Zeile key={m.t} m={m} kind={k} />)}</ul>{l.length > 12 && <p class="b-klein">Und {l.length - 12} ältere.</p>}<button type="button" class="link" aria-expanded={text} onClick={() => sT(!text)}>Als Text für Änderungswünsche</button>{text && <><p class="b-klein">Kopiere die Zeilen in den Chat mit Claude, dann lassen sich die Aufgaben gezielt verbessern. Namen stehen nicht darin.</p><textarea class="feld melde-t" readOnly rows={Math.min(10, l.length + 1)} onFocus={e => e.currentTarget.select()} value={l.map(([, m]) => meldungZeile(m)).join('\n')} /></>}</Box>;
}
