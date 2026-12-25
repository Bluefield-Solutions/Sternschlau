// „So geht’s“: erklärt Kindern Sterne, Tagesaufgaben, Spielchips, Tickets und Spielzeit. Öffnet sich einmal von selbst, danach über das Fragezeichen.
import { useState } from 'preact/hooks';
import { Bild, Chip, Dialog, Figur, Knopf, Stern, Ticket, Z } from './basis.jsx';
import { spielzeitVon, tauschVon } from '../core/lohn.js'; import { useStand } from '../core/speicher.js';
import { TAUSCHSATZ } from './spielzeit.jsx';

// Jeder Text wird vorgelesen (tools/stimme/zusatz.mjs holt ihn von hier)
const SEITEN = [
  { id: 'sterne', h: 'Lernen bringt Sterne', p: ['Auf dem Sternenpfad entdeckst du Neues und übst.', 'Für jede richtige Aufgabe bekommst du Sterne.', 'Mit deinen Sternen richtest du dein Baumhaus ein.'] },
  { id: 'ziele', h: 'Deine Tagesaufgaben', p: ['Jeden Tag suche ich ein paar Aufgaben für dich aus.', 'Tippe auf eine Aufgabe und löse sie. Dann bekommt sie einen Haken.', 'Haben alle einen Haken? Dann bekommst du 15 Sterne und einen Spielchip.'] },
  { id: 'chip', h: 'Der Spielchip', p: ['Ein Spielchip ist deine Eintrittskarte für ein kleines Spiel.', 'Du bekommst ihn, wenn du beim Üben zwei oder drei Sterne schaffst.'] },
  { id: 'ticket', h: 'Das goldene Ticket', p: ['Ein goldenes Ticket ist deine Eintrittskarte für ein großes Spiel.', 'Du bekommst es, wenn du eine Probe bestehst.', 'Oder wenn du an fünf Tagen alle Tagesaufgaben schaffst.'] },
  { id: 'zeit', h: 'Deine Spielzeit', p: ['Wer lernt, sammelt Spielzeit.', 'Ist die Spielzeit leer, lernst du weiter. Dann kommt neue dazu.', 'Auch die Zeit im Baumhaus zählt mit.'] },
];
const Haken = ({ an }) => <span class={'hi-haken ' + (an ? 'an' : '')}>{an && <Z n="haken" g={20} d={4} />}</span>;
function Zeichnung({ id, tausch }) {
  if (id === 'sterne') return <div class="hi-bild"><Bild n="puzzle-piece" g={70} /><Z n="vor" g={30} /><Stern g={70} /><Z n="vor" g={30} /><Bild n="hut" g={76} /></div>;
  if (id === 'ziele') return <div class="hi-bild"><ul class="hi-liste">{[['open-book', 1], ['abacus', 1], ['leaf-fluttering-in-wind', 0]].map(([b, an]) => <li key={b}><Bild n={b} g={34} /><i /><Haken an={an} /></li>)}</ul><Z n="vor" g={30} /><span class="hi-lohn"><span><Stern g={34} />+15</span><span><Chip g={34} />+1</span></span></div>;
  if (id === 'chip') return <div class="hi-bild"><span class="hi-drei"><Stern g={40} /><Stern g={40} /><Stern g={40} an={false} /></span><Z n="vor" g={30} /><Chip g={74} /><Z n="vor" g={30} /><Bild n="spiel-tiermemo" g={84} kl="hi-spiel" /></div>;
  if (id === 'ticket') return <div class="hi-bild"><span class="hi-wege"><span><Bild n="memo" g={48} /><small>Probe bestanden</small></span><em>oder</em><span><span class="hi-tage">{[1, 2, 3, 4, 5].map(i => <Haken key={i} an />)}</span><small>5 Tage geschafft</small></span></span><Z n="vor" g={30} /><Ticket g={92} /></div>;
  return <div class="hi-bild">{tausch > 0 && <><span class="hi-min">{Array.from({ length: tausch }, (_, i) => <b class="lern" key={i}>1 min<small>lernen</small></b>)}</span><Z n="vor" g={30} /><span class="hi-min"><b class="spiel">1 min<small>spielen</small></b></span></>}{!tausch && <Z n="uhr" g={90} />}</div>;
}
export function Hilfe({ kind, zu, ab = 'sterne' }) {
  const S = useStand(); const t = tauschVon(S, kind.id), g = spielzeitVon(S, kind.id); const l = SEITEN.filter(s => s.id !== 'zeit' || t || g); const [nr, sN] = useState(Math.max(0, l.findIndex(s => s.id === ab))); const s = l[nr]; const p = s.id === 'zeit' ? [t ? s.p[0] : '', TAUSCHSATZ[t] || '', g ? `Am Tag kannst du höchstens ${g} Minuten spielen.` : '', t ? s.p[1] : '', s.p[2]].filter(Boolean) : s.p; const letzte = nr === l.length - 1;
  return <Dialog key={s.id} zu={zu} kl="hilfe" titel="So geht’s" sag={`${s.h}. ${p.join(' ')}`}><div class="hi-kopf"><Figur f={kind.figur} stimmung="froh" /><h3>{s.h}</h3></div><Zeichnung id={s.id} tausch={t} />{p.map(x => <p key={x}>{x}</p>)}<div class="hi-punkte" aria-label={`Seite ${nr + 1} von ${l.length}`}>{l.map((x, i) => <i key={x.id} class={i === nr ? 'an' : ''} />)}</div><div class="d-knoepfe">{nr > 0 && <Knopf art="neben" an={() => sN(nr - 1)}>Zurück</Knopf>}<Knopf an={() => (letzte ? zu() : sN(nr + 1))}>{letzte ? 'Alles klar!' : 'Weiter'}</Knopf></div></Dialog>;
}
export const Fragezeichen = ({ an, kl = '' }) => <button type="button" class={'rund frage-k ' + kl} aria-label="So geht’s: Erklärung öffnen" title="So geht’s" onClick={an}>?</button>;
