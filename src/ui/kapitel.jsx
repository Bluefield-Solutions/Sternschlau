import { useEffect, useState } from 'preact/hooks';
import { Bild, Figur, Knopf, Rund, Stern, Sterne3, T, Vorlesen, Z } from './basis.jsx';
import { Landschaft } from './start.jsx';
import { fachName, Schatz } from './weg.jsx';
import { FAECHER } from '../content/plan.js';
import { useInhalt } from '../core/pakete.js';
import { kapitel, kapStand, naechsteStation, kapitelListe, STUFENNAME } from '../core/weg.js';
import { useStand } from '../core/speicher.js';
import { sprich } from '../core/sprache.js'; import { klang } from '../core/audio.js';
import { milde, noteAn, probeRegel } from '../core/probe.js';

export function Laden({ fehler, zurueck }) { return <div class="laden">{fehler ? <><p>Das Kapitel konnte nicht geladen werden. Prüfe die Internetverbindung und versuche es noch einmal.</p><Knopf an={zurueck}>Zurück</Knopf></> : <><span class="laden-stern"><Stern g={64} /></span><p>Einen Moment …</p></>}</div>; }
export function Kapitel({ geh, kind, kap: id }) {
  const S = useStand(); const kap = kapitelListe(kind).find(x => x.id === id) || kapitel(id); const [x, f] = useInhalt(kap); const st = kapStand(kind, id); const F = FAECHER[kap.fach]; const n = naechsteStation(kind, id); const mitNote = noteAn(S, kind, kap);
  const text = x ? `${kap.titel}. ${x.kurz}. ${x.ziele.join(' ')}` : kap.titel; useEffect(() => { if (x && S.eltern.vorlesen[kind.id]) sprich(`${kap.titel}. ${x.kurz}.`); }, [!!x]);
  const letzte = st.proben.at(-1); const pos = kap.pos ?? (kap.k - 1) * 10 + kap.b;
  return <main class="kapitel" style={{ '--f': F.farbe, '--h': F.hell }}><Landschaft b={kap.b} kl="weich" /><header class="leiste"><Rund n="zurueck" titel="Zurück zum Weg" an={() => geh('weg', { start: pos })} /><span class="leiste-t">{fachName(kap.fach, kind, S)}</span><Schatz kind={kind} geh={geh} /></header>
    {!x ? <Laden fehler={f} zurueck={() => geh('weg', { start: pos })} /> : <div class="kap-inhalt"><section class="kap-titel"><span class="kap-bild"><Bild n={x.bild} g={104} /></span><div><h2>{kap.titel}</h2><p>{x.kurz}</p></div><Vorlesen t={text} /></section>
      <ol class="stationen">
        <li class={'station ' + (n.art === 'lernen' ? 'dran' : st.lf ? 'fertig' : '')}><button type="button" onClick={() => geh('lernen', { kap: id })}><span class="st-bild"><Bild n="telescope" g={64} /></span><span class="st-text"><b>Entdecken</b><small>{x.lernen.length} Karten{st.lf ? ' · angeschaut' : st.l > 0 ? ` · bei Karte ${st.l + 1}` : ''}</small></span><span class="st-ok">{st.lf ? <Z n="haken" g={28} d={3.6} /> : <Z n="vor" g={26} />}</span></button></li>
        <li class={'station ueb ' + (n.art === 'ueben' ? 'dran' : st.stufen.every(s => st.u[s - 1]) ? 'fertig' : '')}><div class="st-kopf"><span class="st-bild"><Bild n="puzzle-piece" g={64} /></span><span class="st-text"><b>Üben</b><small>{st.stufen.length === 2 ? 'Sammle Sterne auf zwei Stufen' : 'Sammle Sterne auf drei Stufen'}</small></span></div><div class="stufen">{st.stufen.map((s, i) => <button type="button" key={s} class={(n.art === 'ueben' && n.stufe === s ? 'dran' : '') + (st.u[s - 1] ? ' ok' : '')} onClick={() => geh('ueben', { kap: id, stufe: s })}><b>{i + 1}</b><small>{STUFENNAME[s]}</small><Sterne3 n={st.u[s - 1]} g={22} /></button>)}</div></li>
        <li class={'station prb ' + (n.art === 'probe' ? 'dran' : st.bestanden ? 'fertig' : '') + (st.probeOffen ? '' : ' zu')}><button type="button" onClick={() => geh('probe', { kap: id })} disabled={!st.probeOffen}><span class="st-bild"><Bild n="memo" g={64} /></span><span class="st-text"><b>Probe</b><small>{st.probeOffen ? (kind.probe?.kap === id ? 'Du hast schon angefangen' : `${probeRegel(S, kind, kap).dauer} Minuten${mitNote ? ' · mit Note' : ''}`) : `Öffnet sich nach Entdecken und Üben: ${STUFENNAME[st.stufen[0]]} und ${STUFENNAME[st.stufen[1]]}`}</small></span>{letzte ? <span class={'mini-note n' + letzte.note}>{mitNote && !milde(kap, letzte.note) ? letzte.note : <Z n={letzte.note <= 4 ? 'haken' : 'rad'} g={24} />}</span> : <span class="st-ok"><Z n={st.probeOffen ? 'vor' : 'schloss'} g={26} /></span>}</button></li>
      </ol>
      <section class="ziele"><h3>Das kannst du danach</h3><ul>{x.ziele.map((z, i) => <li key={i} class={st.gemeistert ? 'ok' : ''}><span class="z-punkt">{st.gemeistert ? <Z n="haken" g={16} d={4} /> : null}</span><T t={z} /></li>)}</ul></section><button type="button" class="papier-k" onClick={() => { klang('blatt'); geh('druck', { kap: id }); }}><Bild n="printer" g={44} /><span><b>Auf Papier üben</b><small>Arbeitsblatt mit Lösungen zum Ausdrucken</small></span><Z n="vor" g={22} /></button></div>}</main>;
}
