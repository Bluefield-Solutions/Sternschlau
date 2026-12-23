// Für den ersten Testabend: Probelauf für Erwachsene, Gerätecheck und Testbericht. Nichts davon verlässt das Gerät von selbst.
import { useRef, useState } from 'preact/hooks';
import { Knopf, Z } from './basis.jsx';
import { Wahl } from './einrichten.jsx';
import { offeneMeldungen, meldungZeile } from './melden.jsx';
import { beendeProbelauf, fernAktiv, fernZuletzt, KINDER, lokalGeht, probelaufAn, stand, starteProbelauf, useStand } from '../core/speicher.js';
import { fehlerListe, geraet } from '../core/geraet.js';
import { klang, setzeTon, starteAudio } from '../core/audio.js';
import { kannHoeren, sprich, stimmeQuelle } from '../core/sprache.js';
import { bezug } from '../core/weg.js';
import { schoen } from '../core/kalender.js';
import { APPNAME } from '../core/marke.js'; import { alsApp, istApfel, istApp, offlineBereit } from '../core/offline.js';

const schluss = geh => { beendeProbelauf(); const e = stand().eltern; setzeTon(e.toene, e.tonlaut); geh('start'); };
/** Kleine Lasche am linken Rand, solange der Probelauf läuft. */
export function ProbelaufLasche({ geh }) {
  useStand(); if (!probelaufAn()) return null;
  return <button type="button" class="pl-lasche" onClick={() => { klang('klick'); schluss(geh); }}><span>Probelauf</span><b>beenden</b></button>;
}
export function Probelauf({ geh, Gruppe }) {
  return <Gruppe titel="Selbst ausprobieren" kurz={probelaufAn() ? 'Probelauf läuft' : 'Ohne den Stand der Kinder zu ändern'}><p>Im Probelauf spielst du alles wie ein Kind. Alle Kapitel sind offen, und beide Kinder haben genug Spielchips. Sterne, Antworten und Tiere sind danach wieder wie vorher. Nur die Fahnen, die du setzt, bleiben für den Testbericht erhalten.</p>
    <div class="d-knoepfe links">{probelaufAn() ? <Knopf an={() => schluss(geh)}>Probelauf beenden</Knopf> : <Knopf an={() => { starteProbelauf(); geh('start'); }}>Probelauf starten</Knopf>}</div></Gruppe>;
}

const JN = [[1, 'ja'], [0, 'nein']]; const webgl = () => { try { const c = document.createElement('canvas'); const g = c.getContext('webgl2') || c.getContext('webgl'); g?.getExtension('WEBGL_lose_context')?.loseContext(); return !!g; } catch { return false; } };
const uhr = t => `${new Date(t).getHours()}:${String(new Date(t).getMinutes()).padStart(2, '0')}`;
/** Der Bericht nennt keine Namen, nur die Klasse. */
export function testbericht(ant = {}) {
  const S = stand(); const L = [`${APPNAME} Testbericht`, `Gerät: ${navigator.userAgent}`, `Bildschirm: ${innerWidth} × ${innerHeight}, Schärfe ${devicePixelRatio}, 3D ${webgl() ? 'ja' : 'nein'}`, `Speichern: Gerät ${lokalGeht() ? 'ja' : 'nein'}, Claude-Konto ${fernAktiv() ? 'ja' + (fernZuletzt() ? ', zuletzt ' + uhr(fernZuletzt()) : '') : 'nein'}`, `Stimme: ${stimmeQuelle()}, Zuhören ${kannHoeren() ? 'möglich' : 'nicht möglich'}`];
  const hoer = Object.entries({ ton: 'Töne', de: 'Deutsch', en: 'Englisch' }).filter(([k]) => ant[k] !== undefined).map(([k, t]) => `${t} ${ant[k] ? 'ja' : 'NEIN'}`); if (hoer.length) L.push('Gehört: ' + hoer.join(', '));
  const tempo = Object.entries(geraet().tempo).map(([i, t]) => `${i} ${t.bps}`); L.push('Spiele, Bilder je Sekunde: ' + (tempo.join(', ') || 'noch keins gespielt'));
  for (const id of KINDER) { const k = S.kinder[id]; for (const [d, t] of Object.entries(k.tage).sort().slice(-7)) L.push(`${bezug(k).k}. Klasse, ${d}: ${Math.round((t.m || 0) / 60)} min, ${t.a} Aufgaben, ${t.r} gleich richtig${t.k ? ' (' + Object.entries(t.k).map(([i, [a, r]]) => `${i} ${r}/${a}`).join(', ') + ')' : ''}`); }
  const m = offeneMeldungen(S); L.push('Fahnen: ' + (m.length ? '' : 'keine')); m.forEach(([k, x]) => L.push(`- ${bezug(k).k}. Klasse, ${meldungZeile(x)}`));
  const f = fehlerListe(); L.push('Technische Fehler: ' + (f.length ? '' : 'keine')); f.forEach(x => L.push(`- ${schoen(x.d)} ${uhr(x.t)}, Seite ${x.s}: ${x.m}`)); return L.join('\n');
}
function Zeile({ n, h, ok }) { return <li class={ok ? 'ok' : 'nein'}><Z n={ok ? 'haken' : 'zu'} g={18} d={3.2} /><div><b>{n}</b><small>{h}</small></div></li>; }
export function Geraetecheck({ Gruppe }) {
  const S = useStand(); const [ant, sA] = useState({}); const [text, sT] = useState(''); const [k, sK] = useState(''); const feld = useRef(null); const q = stimmeQuelle(); const lokal = lokalGeht(), fern = fernAktiv(), drei = webgl(); const setz = (f, v) => { sA(a => ({ ...a, [f]: v })); sT(''); };
  const Hoer = ({ f, n, an }) => <li class={ant[f] === undefined ? '' : ant[f] ? 'ok' : 'nein'}><Knopf art="neben" an={an}><Z n="ton" g={20} />{n}</Knopf><span class="gc-frage">Gehört? <Wahl name={'Gehört: ' + n} w={ant[f]} l={JN} an={v => setz(f, v)} /></span></li>;
  const kopiere = async () => { try { await navigator.clipboard.writeText(text); return sK('Kopiert.'); } catch { /* im eingebetteten Fenster oft gesperrt */ } const f = feld.current; f?.focus(); f?.select(); f?.setSelectionRange?.(0, text.length); let ok = false; try { ok = document.execCommand('copy'); } catch { /* unten Hinweis */ } if (ok) sK('Kopiert.'); else { sK('Kopieren geht hier nicht von selbst. Tippe in den Text und wähle „Kopieren“.'); } };
  return <Gruppe titel="Gerätecheck und Testbericht" kurz="Eine Minute vor dem ersten Abend"><h3>1. Hörst du alles?</h3>
    <ul class="gc-hoer"><Hoer f="ton" n="Ton" an={() => { starteAudio(); if (!S.eltern.toene) { setzeTon(true, S.eltern.tonlaut); setTimeout(() => setzeTon(false, S.eltern.tonlaut), 2500); } klang('fanfare'); }} /><Hoer f="de" n="Deutsch" an={() => sprich('Hallo! Schön, dass du da bist. Heute gehen wir auf den Sternenpfad.')} /><Hoer f="en" n="Englisch" an={() => sprich('Hello! Nice to meet you.', 'en')} /></ul>
    {(ant.ton === 0 || ant.de === 0 || ant.en === 0) && <p class="ew-hinweis">Prüfe zuerst die Lautstärke und am iPad den Stummschalter im Kontrollzentrum. {ant.ton !== 0 && 'Fehlt nur die Stimme, stelle weiter unten bei „Stimme, Töne und Musik“ auf „nur Gerät“.'}</p>}
    <h3>2. Das prüft die App selbst</h3><ul class="gc-l"><Zeile ok={lokal || fern} n="Spielstand wird gespeichert" h={fern ? 'In deinem Claude-Konto' + (lokal ? ' und auf diesem Gerät.' : '.') : lokal ? 'Auf diesem Gerät.' : 'Hier kann nichts gespeichert werden. Öffne die App in einem normalen Browserfenster, nicht privat und nicht als Vorschau.'} /><Zeile ok={q !== 'keine'} n="Vorlesestimme" h={{ eigen: 'Eigene Stimme von Sternschlau. Fehlt eine Aufnahme, liest das Gerät.', claude: 'Claude-Stimme, danach die Stimme des Geräts.', geraet: 'Stimme des Geräts.', keine: 'Dieses Gerät hat keine passende Stimme.' }[q]} /><Zeile ok={drei} n="3D-Spiele" h={drei ? 'Werden unterstützt.' : 'Hier zeigen die Spiele ein einfacheres Bild.'} />{istApp() && <Zeile ok={offlineBereit()} n="Ohne Internet" h={offlineBereit() ? 'Alles liegt auf dem Gerät.' : 'Die App lädt noch Dateien. Lass sie bei WLAN ein paar Minuten offen und schau noch einmal nach.'} />}{istApp() && istApfel() && <Zeile ok={alsApp()} n="Vom Home-Bildschirm geöffnet" h={alsApp() ? 'Die App läuft im eigenen Fenster.' : 'Du bist gerade in Safari. Die App auf dem Home-Bildschirm hat einen eigenen Spielstand.'} />}</ul>
    <h3>3. Nach dem Testabend</h3><p>Der Bericht fasst Gerät, Zeiten, Fahnen und technische Fehler zusammen. Ohne Namen. Kopiere ihn in den Chat mit Claude, dann lässt sich gezielt nachbessern.</p><div class="d-knoepfe links"><Knopf an={() => { sK(''); sT(testbericht(ant)); }}>Bericht erstellen</Knopf>{text && <Knopf art="neben" an={kopiere}>Kopieren</Knopf>}</div>{k && <p class="b-klein" role="status">{k}</p>}{text && <textarea ref={feld} class="feld melde-t" readOnly rows={12} aria-label="Testbericht" onFocus={e => e.currentTarget.select()} value={text} />}</Gruppe>;
}
