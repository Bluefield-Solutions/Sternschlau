// Spielzeit: Uhr, Hinweise und die Tür zum Baumhaus. Die Rechnung steht in core/lohn.js (spielRest).
import { useEffect, useRef, useState } from 'preact/hooks';
import { Dialog, Figur, Knopf, Z } from './basis.jsx';
import { Landschaft } from './start.jsx'; import { stand, useStand } from '../core/speicher.js';
import { merkeSpiel, spielRest, tauschVon } from '../core/lohn.js';
import { klang } from '../core/audio.js'; import { autoAn, sprich } from '../core/sprache.js';

export const TAUSCHSATZ = ['', 'Eine Minute lernen bringt eine Minute Spielzeit.', 'Zwei Minuten lernen bringen eine Minute Spielzeit.', 'Drei Minuten lernen bringen eine Minute Spielzeit.'];
const NOCH = n => (n === 1 ? 'Lerne noch etwa eine Minute, dann kannst du spielen.' : n <= 12 ? `Lerne noch etwa ${n} Minuten, dann kannst du spielen.` : 'Lerne noch ein bisschen, dann kannst du spielen.');
export const darfSpielen = (S, id) => spielRest(S, id).art === 'frei';
/** Kleine Uhr mit der restlichen Spielzeit. Ohne Grenze und ohne Verdienen bleibt sie weg. */
export function ZeitPille({ S, id, lang }) { const r = spielRest(S, id); if (r.rest === Infinity) return null; const m = r.art === 'frei' ? Math.floor(r.rest / 60) : 0; return <span class={'zeitpille ' + r.art} aria-label={`Noch ${m} ${m === 1 ? 'Minute' : 'Minuten'} Spielzeit`}><Z n="uhr" g={24} /><b>{lang ? `${m} min Spielzeit` : `${m} min`}</b></span>; }
/** Warum gerade nicht gespielt werden kann. mitten = das Spiel wurde unterbrochen, zurueck = 'Spielchip' oder 'goldenes Ticket', wenn etwas zurückgegeben wurde. */
export function SpielHalt({ kind, geh, zu, mitten, zurueck }) {
  const S = useStand(); const [r] = useState(() => spielRest(S, kind.id)); const aus = r.art === 'schluss'; const kopf = aus ? 'Für heute ist genug gespielt' : mitten ? 'Deine Spielzeit ist um' : 'Erst lernen, dann spielen';
  const rueck = zurueck === 'Spielchip' ? 'Deinen Spielchip bekommst du zurück.' : zurueck ? 'Dein goldenes Ticket bekommst du zurück.' : ''; const text = aus ? 'Deine Chips und Tickets bleiben dir. Morgen geht es weiter.' : `${TAUSCHSATZ[tauschVon(S, kind.id)] || ''} ${NOCH(r.fehlt)}`;
  return <Dialog zu={zu} titel={kopf} kl="spiel-d" sag={`${kopf}. ${rueck} ${text}`}><div class="hinweis-d"><Figur f={kind.figur} stimmung={aus ? 'froh' : 'denk'} /><div><h3>{kopf}</h3>{rueck && <p>{rueck}</p>}<p>{text}</p><div class="d-knoepfe"><Knopf an={() => geh('weg')}>Weiter lernen</Knopf>{zu && <Knopf art="neben" an={zu}>Schließen</Knopf>}</div></div></div></Dialog>;
}
/** Zählt die gespielte Zeit, solange laeuft.current gilt, und ruft um(), sobald die Spielzeit verbraucht ist. Liefert true, wenn die letzte Minute gerade begonnen hat. */
export function useSpieluhr(id, laeuft, um) {
  const [warn, sW] = useState(false); const f = useRef(um); f.current = um;
  useEffect(() => {
    let vor = Date.now(), acc = 0, gewarnt = spielRest(stand(), id).rest <= 75, aus = false, z = 0; const buche = () => { const s = Math.floor(acc); if (s) { acc -= s; merkeSpiel(id, s); } };
    const t = setInterval(() => { const n = Date.now(), d = Math.min(3, (n - vor) / 1000); vor = n; if (!laeuft.current || document.hidden || aus) return; acc += d; if (acc >= 15) buche(); const rest = spielRest(stand(), id).rest - acc; if (rest <= 0) { aus = true; acc = Math.ceil(acc); buche(); klang('gong'); return f.current(); } if (rest <= 60 && !gewarnt) { gewarnt = true; sW(true); if (autoAn()) sprich('Noch eine Minute.'); z = setTimeout(() => sW(false), 7000); } }, 500);
    return () => { clearInterval(t); clearTimeout(z); buche(); };
  }, []);
  return warn;
}
export const LetzteMinute = () => <div class="letzte-minute" role="status"><Z n="uhr" g={22} />Noch eine Minute</div>;
/** Das Baumhaus zählt als Spielzeit. */
export function Haustuer({ C, ...p }) {
  const S = useStand(); const id = p.kind.id; const [drin] = useState(() => darfSpielen(S, id)); const [um, sUm] = useState(false); const laeuft = useRef(true); laeuft.current = drin && !um; const warn = useSpieluhr(id, laeuft, () => sUm(true));
  if (!drin) return <main class="spielwiese"><Landschaft b={10} kl="weich" /><SpielHalt kind={p.kind} geh={p.geh} zu={() => p.geh('weg')} /></main>;
  return <><C {...p} />{warn && !um && <LetzteMinute />}{um && <SpielHalt kind={p.kind} geh={p.geh} mitten />}</>;
}
