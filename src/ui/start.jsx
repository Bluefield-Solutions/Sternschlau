import { useMemo, useState } from 'preact/hooks';
import { Bild, Dialog, Figur, Knopf, Rund, ruhig, Stern, T, Vorlesen, Z } from './basis.jsx';
import { TIERE } from '../art/figur.js';
import { landschaft } from '../art/landschaft.js';
import { aender, KINDER, useStand } from '../core/speicher.js';
import { etappe, ferienAm, jetzt, schoen, heute, TAGE } from '../core/kalender.js';
import { standort } from '../core/weg.js';
import { klang, starteAudio } from '../core/audio.js';
import { sprich } from '../core/sprache.js';
import { useK } from './kontext.js';
import { APPNAME } from '../core/marke.js';
import { Installieren, sollInstallieren } from './installieren.jsx';

export function Landschaft({ b, kl = '' }) { const html = useMemo(() => landschaft(b, { ruhig: ruhig() }), [b]); return <div class={'landschaft ' + kl} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />; }
export const Logo = ({ kl = '' }) => <h1 class={'logo ' + kl}><Bild n="marke-stern" g={128} /><span>{APPNAME}</span></h1>;

export function Start({ geh }) {
  const [, sI] = useState(0); const S = useStand(); const e = etappe(); const h = jetzt().getHours(); const f = ferienAm(); const neu = !S.eltern.startklar && !S.eltern.spaeter; const gruss = f ? `Schöne ${f}!` : h < 5 ? 'So spät noch wach?' : h < 11 ? 'Guten Morgen!' : h < 17 ? 'Hallo!' : 'Guten Abend!';
  return <main class="start"><Landschaft b={e.b} /><div class="start-inhalt"><Logo /><p class="start-gruss">{gruss} Wer geht heute auf den Sternenpfad?</p>
    <div class="profile">{KINDER.map((id, i) => { const k = S.kinder[id]; const s = standort(k); return <button type="button" class={'profil-karte p' + i} key={id} onClick={() => { starteAudio(); klang('gut'); geh(k.figur ? 'weg' : 'figur', { kind: id }); }}><Figur f={k.figur || { art: i ? 'katze' : 'hase' }} stimmung="jubel" /><span class="pk-schild"><b>{k.name}</b><small>{s.fertig ? 'Grundschule geschafft' : s.k + '. Klasse'}</small></span>{k.sterneGesamt > 0 && <span class="pk-sterne"><Stern g={22} />{k.sterne}</span>}</button>; })}</div>
    {sollInstallieren() ? <Installieren fertig={() => sI(1)} /> : neu && <section class="startkarte"><div><h2>Für Erwachsene: In zwei Minuten startklar</h2><p>Sag uns, was in der Schule gerade dran ist. Dann passen die Aufgaben von Anfang an.</p></div><div class="sk-knoepfe"><Knopf an={() => geh('einrichten')}>{S.eltern.einrichtung ? 'Weiter einrichten' : 'Jetzt einrichten'}</Knopf><Knopf art="neben" an={() => aender('eltern', x => { x.spaeter = 1; })}>Später</Knopf></div></section>}
    <button type="button" class="eltern-knopf" onClick={() => geh('eltern')}><Z n="eltern" g={22} />Für Eltern{!S.eltern.startklar && S.eltern.spaeter ? <small>Noch nicht eingerichtet</small> : null}</button><p class="start-datum">{TAGE[jetzt().getDay()]}, {schoen(heute(), true)}</p></div></main>;
}
const VORSCHLAG = { fuchs: 'Flitzi', katze: 'Minka', hase: 'Hoppel', eule: 'Schuhu', panda: 'Bambu', otter: 'Otti', einhorn: 'Glitzer', drache: 'Funki' };
export function Figurwahl({ geh, kind }) {
  const S = useStand(); const k = S.kinder[kind]; const [art, sA] = useState(k.figur?.art || (kind === KINDER[1] ? 'fuchs' : 'einhorn')); const [name, sN] = useState(k.figur?.name || ''); const frage = `Hallo ${k.name}! Wer soll dich begleiten?`;
  return <main class="figurwahl"><Landschaft b={etappe().b} kl="weich" /><div class="fw-inhalt"><div class="fw-kopf"><Rund n="zurueck" titel="Zurück" an={() => geh(k.figur ? 'haus' : 'start')} /><h2>{frage}</h2><Vorlesen t={frage + ' Tippe auf ein Tier.'} /></div>
    <div class="fw-buehne"><Figur f={{ art, an: k.figur?.art === art ? k.figur.an : [] }} stimmung="jubel" kl="gross" /></div><div class="fw-reihe" role="radiogroup" aria-label="Tiere">{Object.entries(TIERE).map(([a, t]) => <button type="button" role="radio" aria-checked={a === art} class={a === art ? 'an' : ''} key={a} onClick={() => { sA(a); klang('sprung'); if (S.eltern.vorlesen[kind]) sprich(t.name); }}><Figur f={{ art: a }} kopf /><span>{t.name}</span></button>)}</div>
    <div class="fw-name"><label>Wie heißt {art === 'drache' || art === 'fuchs' || art === 'hase' || art === 'panda' || art === 'otter' ? 'er' : art === 'einhorn' ? 'es' : 'sie'}? <input class="feld" maxLength={14} value={name} placeholder={VORSCHLAG[art]} onInput={e => sN(e.currentTarget.value)} autocomplete="off" spellcheck={false} /></label><Knopf an={() => { klang('fanfare'); aender(kind, x => { x.figur = { art, name: name.trim() || VORSCHLAG[art], an: x.figur?.art === art ? x.figur.an : [] }; }); geh('weg', { kind }); }}>Los geht’s</Knopf></div></div></main>;
}
