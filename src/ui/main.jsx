import { stimmeAufraeumen, stimmeVorladen } from '../core/tonstimme.js';
import { render } from 'preact'; import { useCallback, useEffect, useState } from 'preact/hooks';
import { Component } from 'preact';
import { Figurwahl, Start } from './start.jsx'; import { Weg } from './weg.jsx'; import { Training } from './training.jsx';
import { Kapitel } from './kapitel.jsx'; import { Lernen } from './lernen.jsx'; import { Kiste, Runde, Ueben } from './ueben.jsx'; import { Heft, Probe } from './probe.jsx'; import { Spielwiese } from './spiele.jsx'; import { Haus } from './haus.jsx'; import { Haustuer } from './spielzeit.jsx'; import { Druck } from './druck.jsx'; import { Eltern } from './eltern.jsx'; import { Einrichten } from './einrichten.jsx'; import { ProbelaufLasche } from './check.jsx';
import { aender, echterStand, KINDER, ladeLokal, stand, useStand, verbindeFern } from '../core/speicher.js'; import { merkeFehler } from '../core/geraet.js'; import { heute, setzeDatum } from '../core/kalender.js'; import { setzeTon, starteAudio } from '../core/audio.js'; import { ladeBilder, ladeGrafiken } from '../core/pakete.js'; import { beiSprache, hoere, schweig, setzeKind, verbindeStimme } from '../core/sprache.js'; import { merkeZeit } from '../core/lohn.js'; import { kapitel } from '../core/weg.js'; import { Knopf } from './basis.jsx'; import { musterW } from '../core/aufgabe.js'; import { MALBILD } from '../core/machen.js'; import { starteOffline } from '../core/offline.js';

/** Nur für Prüfläufe (SPTEST.geh('schau', …)): zeigt einzelne Aufgaben ohne Spielstand. */
const Schau = ({ kind, geh, roh, fach = 'deutsch', klasse = 3, vorlesen = false, seed = 5 }) => <Runde liste={[{ roh, s: seed, i: 0, fach, klasse, kap: 'schau', keinWdh: true }]} kind={kind} fach={fach} F={{ farbe: '#2f6fd0', hell: '#dcebff' }} ctx={{ vorlesen, klasse, kind: kind.id, verb: true }} abbruch={() => geh('weg')} onEnde={() => geh('weg')} />;
const SEITE = { schau: Schau, druck: Druck, start: Start, figur: Figurwahl, weg: Weg, kapitel: Kapitel, lernen: Lernen, ueben: Ueben, probe: Probe, kiste: Kiste, spiele: Spielwiese, haus: p => <Haustuer C={Haus} {...p} />, training: Training, heft: Heft, eltern: Eltern, einrichten: Einrichten }; const OHNEKIND = ['start', 'eltern', 'einrichten']; const LERNZEIT = ['lernen', 'ueben', 'probe', 'kiste', 'training'];
let ortJetzt = { s: 'start' };
const fehler = f => merkeFehler(f?.message || f, ortJetzt.s + (ortJetzt.kap ? ' ' + ortJetzt.kap : ''), heute()); addEventListener('error', e => e.message && fehler(e.message)); addEventListener('unhandledrejection', e => fehler(e.reason));
// Lernzeit zählt nur, solange jemand etwas tut: 90 Sekunden nach der letzten Eingabe hält sie an. Vorlesen gilt als Tun. In der Probe sind es fünf Minuten, dort wird auch auf Papier gerechnet.
let zuletztAktiv = 0, spricht = false; const aktiv = () => { zuletztAktiv = Date.now(); }; ['pointerdown', 'keydown', 'input', 'wheel', 'touchmove'].forEach(e => addEventListener(e, aktiv, { capture: true, passive: true })); beiSprache(b => { spricht = b; aktiv(); });
function misst(id, seite) {
  aktiv(); let t0 = Date.now(), da = !document.hidden; const ruhe = seite === 'probe' ? 3e5 : 9e4; const buche = () => { const n = Date.now(); const bis = Math.min(n, spricht ? n : zuletztAktiv + ruhe); const s = da ? Math.round((bis - t0) / 1000) : 0; if (s > 0) merkeZeit(id, s); t0 = n; };
  const sicht = () => { buche(); da = !document.hidden; }; const t = setInterval(buche, 15000); document.addEventListener('visibilitychange', sicht); return () => { clearInterval(t); document.removeEventListener('visibilitychange', sicht); buche(); };
}
class Netz extends Component { componentDidCatch(f) { console.error(f); fehler(f); this.setState({ f }); } render() { return this.state.f ? <main class="spieler"><div class="laden"><p>Hier ist etwas schiefgegangen. Dein Spielstand ist gesichert.</p><Knopf an={() => { this.setState({ f: null }); this.props.raus(); }}>Weiter</Knopf></div></main> : this.props.children; } }
function App({ anfang }) {
  const S = useStand(); const [ort, sO] = useState(anfang || { s: 'start' }); ortJetzt = ort; setzeKind(OHNEKIND.includes(ort.s) ? null : ort.kind); const geh = useCallback((s, d = {}) => { schweig(); sO(o => ({ s, kind: d.kind || o.kind, ...d, n: (o.n || 0) + 1 })); }, []);
  useEffect(() => { if (!LERNZEIT.includes(ort.s) || !ort.kind) return; return misst(ort.kind, ort.s); }, [ort.s, ort.kind]);
  globalThis.SPTEST.geh = geh; const C = SEITE[ort.s] || Start; const kind = ort.kind && S.kinder[ort.kind]; const los = !OHNEKIND.includes(ort.s) && !kind; const fremd = !los && ort.kap && !kapitel(ort.kap); const P = los ? Start : fremd ? Weg : C; const { s, kind: kid, n, ...d } = ort; return <><Netz key={ort.s + n} raus={() => geh(kid ? 'weg' : 'start')}><P geh={geh} {...d} kind={ort.s === 'figur' ? kid : kind} /></Netz><ProbelaufLasche key="pl" geh={geh} /></>;
}
export function los(vorab) {
  const q = new URLSearchParams(location.search); if (q.get('datum')) setzeDatum(q.get('datum')); ladeLokal(vorab?.stand); setzeTon(stand().eltern.toene, stand().eltern.tonlaut); const el = document.getElementById('app'); el.textContent = ''; render(<App anfang={vorab?.ort} />, el);
  ladeBilder().then(ladeGrafiken).then(() => stimmeVorladen('ui')).then(stimmeAufraeumen).catch(() => {}); verbindeFern(); verbindeStimme(); starteOffline(() => ortJetzt.s === 'start'); const frei = () => { starteAudio(); removeEventListener('pointerdown', frei); }; addEventListener('pointerdown', frei);
  globalThis.claude?.hot?.snapshot?.(() => ({ stand: echterStand(), ort: ortJetzt }));
}
globalThis.SPTEST = { MALBILD, stand, aender, hoere, setzeDatum, loese(falsch) { const j = this.jetzt; if (!j) return false; const m = musterW(j.a, falsch); if (m === undefined) return false; j.setz(m); return j.a.t; } };
globalThis.SPLOESE = f => globalThis.SPTEST.loese(f);
const h = globalThis.claude?.hot; if (h?.ready) h.ready(los); else los(h?.data ?? {});
