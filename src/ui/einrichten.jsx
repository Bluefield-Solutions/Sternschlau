// Für Erwachsene: Elternschranke (PIN oder Rechenfrage), gemeinsame Bausteine und der Assistent „In zwei Minuten startklar“.
import { useEffect, useRef, useState } from 'preact/hooks';
import { Knopf, Rund, Z } from './basis.jsx';
import { FAECHER, KERN, PLAN } from '../content/plan.js';
import { ETAPPEN } from '../art/landschaft.js';
import { aender, aenderEltern, alsText, fernAktiv, fernZuletzt, KINDER, liesSicherung, stand, starteProbelauf, useStand } from '../core/speicher.js';
import { heute, schoen } from '../core/kalender.js';
import { buchVon, FIBELN, MATHEBUECHER, mathehefte, VERZEICHNIS } from '../core/buecher.js';
import { bezug, dranGilt, kapitel, nachKalender, REIHEN, setzeBuch, setzeBuchstaben, setzeDran, setzeKlasse, standort, vorschlagBuchstaben, vorschlagStoff } from '../core/weg.js';
import { mission, spielzeitVon } from '../core/lohn.js';
import { probeEmpfehlung, probeRegel } from '../core/probe.js';
import { klang, starteAudio } from '../core/audio.js';
import { sprich, stimmeQuelle } from '../core/sprache.js';
import { APPNAME } from '../core/marke.js';
import { FAMILIE, ohneNamen } from '../core/familie.js';

// ---------- Elternschranke ----------
/** Nach dem Öffnen bleibt der Bereich 15 Minuten offen und merkt sich Kind und Reiter. Nur im Arbeitsspeicher, nach Neuladen ist wieder zu. */
export const ORT = { bis: 0, id: KINDER[0], tab: 'woche', sagt: '' };
export const istOffen = () => Date.now() < ORT.bis; export const haeltOffen = () => { ORT.bis = Date.now() + 15 * 60e3; }; export const schliesse = () => { ORT.bis = 0; ORT.tab = 'woche'; };
const SCHLOSS = 'sternenpfad-schranke'; let schlossS = null;
const schloss = () => { if (!schlossS) { try { schlossS = JSON.parse(localStorage.getItem(SCHLOSS)); } catch { /* gesperrt */ } schlossS = { n: 0, bis: 0, frei: 0, ...schlossS }; } return schlossS; };
const setzeSchloss = x => { schlossS = { ...schloss(), ...x }; try { localStorage.setItem(SCHLOSS, JSON.stringify(schlossS)); } catch { /* bleibt im Arbeitsspeicher */ } };
const uhr = t => { const s = Math.max(0, Math.ceil(t / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const wann = t => { const d = new Date(t); return `${d.getDate()}.${d.getMonth() + 1}. um ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')} Uhr`; };

export function Sperre({ S, auf, zu }) {
  const frage = () => [12 + Math.floor(Math.random() * 7), 6 + Math.floor(Math.random() * 4)]; const [[a, b], sF] = useState(frage); const [w, sW] = useState(''); const [m, sM] = useState(''); const [seite, sS] = useState(''); const [, tick] = useState(0); const dt = useRef(null);
  const Q = schloss(), warte = Q.bis - Date.now(), pin = S.eltern.pin, frei = Q.frei && Date.now() >= Q.frei; useEffect(() => { if (warte <= 0) return; const t = setInterval(() => tick(x => x + 1), 500); return () => clearInterval(t); }, [warte > 0]);
  const drin = () => { if (Q.frei && !frei && pin) ORT.sagt = 'Jemand wollte die PIN neu setzen. Das ist jetzt abgebrochen.'; setzeSchloss({ n: 0, bis: 0, frei: 0 }); haeltOffen(); auf(); };
  const pruefe = e => { e.preventDefault(); if (warte > 0 || !w) return; if (pin ? w === pin : +w === a * b) return drin(); const n = Q.n + 1; setzeSchloss({ n, bis: n % 5 ? 0 : Date.now() + [5, 15, 60][Math.min(2, n / 5 - 1)] * 60e3 }); sW(''); sF(frage()); klang('oh'); sM(n % 5 ? 'Das stimmt nicht.' : ''); tick(x => x + 1); };
  const lies = async f => { try { liesSicherung(await f.text()); aender('eltern', x => { x.pin = ''; }); setzeSchloss({ n: 0, bis: 0, frei: 0 }); sS('neu'); } catch (e) { sM(e.message); } };
  if (seite === 'neu') return <main class="eltern sperre"><div class="dialog el-dialog"><h2>Neue PIN</h2><p>Die alte PIN gilt nicht mehr.</p><PinFeld S={S} /><div class="d-knoepfe"><Knopf an={drin}>Weiter</Knopf></div></div></main>;
  if (seite === 'vergessen') return <main class="eltern sperre"><div class="dialog el-dialog"><h2>PIN vergessen</h2><p>Wähle eine Sicherungsdatei von {APPNAME} aus. Dann setzt du die PIN neu. Der Spielstand bleibt dabei, wie er ist.</p><div class="d-knoepfe links"><Knopf an={() => dt.current.click()}>Sicherungsdatei wählen</Knopf><input ref={dt} type="file" accept=".json,application/json" hidden onChange={e => { const f = e.currentTarget.files[0]; e.currentTarget.value = ''; f && lies(f); }} /></div>{m && <p class="fehler-t" role="alert">{m}</p>}
    <h3>Keine Datei zur Hand?</h3>{frei ? <><p>Die 24 Stunden sind um.</p><Knopf art="neben" an={() => { aender('eltern', x => { x.pin = ''; }); setzeSchloss({ n: 0, bis: 0, frei: 0 }); sS('neu'); }}>PIN neu setzen</Knopf></> : Q.frei ? <p>Ab {wann(Q.frei)} kannst du die PIN hier neu setzen.</p> : <><p>Dann geht es mit 24 Stunden Wartezeit.</p><Knopf art="neben" an={() => { setzeSchloss({ frei: Date.now() + 864e5 }); tick(x => x + 1); }}>Wartezeit starten</Knopf></>}<div class="d-knoepfe"><Knopf art="neben" an={() => { sM(''); sS(''); }}>Zurück</Knopf></div></div></main>;
  return <main class="eltern sperre"><form class="dialog el-dialog" onSubmit={pruefe}><h2>Für Eltern</h2>{warte > 0 ? <p role="status">Das war ein paar Mal falsch. Weiter geht es in {uhr(warte)} Minuten.</p> : <><p>{pin ? 'Bitte gib deine PIN ein.' : `Kurze Frage für Erwachsene: Wie viel ist ${a} · ${b}?`}</p><input class="feld feld-num" type={pin ? 'password' : 'text'} inputMode="numeric" autocomplete="off" value={w} onInput={e => sW(e.currentTarget.value)} aria-label={pin ? 'PIN' : 'Ergebnis'} />{m && <p class="fehler-t" role="alert">{m}</p>}</>}<div class="d-knoepfe">{warte <= 0 && <button type="submit" class="knopf k-haupt">Öffnen</button>}<Knopf art="neben" an={zu}>Zurück</Knopf></div>{pin && <button type="button" class="link" onClick={() => { sM(''); sS('vergessen'); }}>PIN vergessen?</button>}</form></main>;
}
/** Eine angefangene PIN geht nicht verloren: Ab vier Ziffern wird sie beim Verlassen gespeichert, darunter sagt die App Bescheid. */
const ENTWURF = { pin: '' }; const pinGut = t => /^\d{4,6}$/.test(t); const setzePin = t => { aender('eltern', x => { x.pin = t; x.pinNein = 0; }); ENTWURF.pin = ''; };
export const pinOffen = () => (ENTWURF.pin && !pinGut(ENTWURF.pin) ? 'Die PIN ist noch nicht gespeichert. Sie braucht 4 bis 6 Ziffern.' : '');
export function PinFeld({ S, sag }) {
  const [neu, sN] = useState(!S.eltern.pin); const [t, sT] = useState(ENTWURF.pin); const [m, sM] = useState(pinOffen); const sagR = useRef(sag); sagR.current = sag; const sichern = () => { const x = ENTWURF.pin; if (pinGut(x)) { setzePin(x); sT(''); sN(false); sM(`Gespeichert: ${x}. Merk sie dir gut.`); } else sM(pinOffen()); };
  useEffect(() => () => { const x = ENTWURF.pin; if (!x) return; setTimeout(() => { if (ENTWURF.pin !== x) return; if (pinGut(x)) { setzePin(x); sagR.current?.(`Die PIN ${x} ist gespeichert.`); } else sagR.current?.(pinOffen()); }, 0); }, []);
  if (!neu) return <div class="pin"><p class="pin-da"><Z n="haken" g={20} d={3.4} />{m || 'Eine PIN ist gesetzt.'}</p><button type="button" class="link" onClick={() => { sM(''); sN(true); }}>ändern</button><button type="button" class="link" onClick={() => { aender('eltern', x => { x.pin = ''; }); sN(true); sM('Die PIN ist entfernt. Jetzt genügt wieder eine Rechenfrage.'); }}>entfernen</button></div>;
  return <div class="pin"><input class="feld klein" inputMode="numeric" maxLength={6} autocomplete="off" placeholder="4 bis 6 Ziffern" value={t} aria-label="Neue PIN" onInput={e => { const x = e.currentTarget.value.replace(/\D/g, ''); e.currentTarget.value = x; ENTWURF.pin = x; sT(x); sM(''); }} onBlur={() => setTimeout(() => ENTWURF.pin && sichern(), 350)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), sichern())} />{t && <Knopf art="neben" an={sichern}>PIN speichern</Knopf>}{m && <p class="b-klein" role="status">{m}</p>}</div>;
}

// ---------- Bausteine ----------
/** Auswahl aus wenigen Möglichkeiten. l: [[Wert, Text], …] */
export const Wahl = ({ l, w, an, name }) => <div class="ew-wahl" role="group" aria-label={name}>{l.map(([v, n]) => <button type="button" key={String(v)} class={v === w ? 'an' : ''} aria-pressed={v === w} onClick={() => an(v)}>{v === w && <Z n="haken" g={16} d={3.8} />}{n}</button>)}</div>;
export const ZWEIGE = [['k', 'Katholisch'], ['e', 'Evangelisch'], ['t', 'Ethik']]; export const SPIELZEITEN = [[10, '10 min'], [20, '20 min'], [30, '30 min'], [0, 'ohne Grenze']];
export const setzeZweig = (id, v) => aender('eltern', x => { x.zweig = { ...x.zweig, [id]: v }; }); export const setzeVorlesen = (id, v) => aender('eltern', x => { x.vorlesen = { ...x.vorlesen, [id]: v }; }); export const setzeSpielzeit = (id, v) => aender('eltern', x => { x.spielzeitJe = { ...x.spielzeitJe, [id]: v }; }); export const setzeProbe = (id, v) => aender('eltern', x => { x.proben = { ...x.proben, [id]: { ...x.proben[id], ...v } }; });
export const probenText = r => `${r.dauer} Minuten, ${r.noten ? 'mit Note' : 'ohne Note'}`;
const PUNKT = f => <span class="fp" style={{ background: FAECHER[f].farbe }} />;

/** Fibel oder Mathebuch der Klasse. Freiwillig, nur Titel aus dem amtlichen Verzeichnis. */
export function Buchwahl({ kind, art }) {
  const b = buchVon(kind, art), fibel = art === 'fibel', k = bezug(kind).k; const h = b && (fibel ? b.hefte : b.hefte?.[k]);
  return <div class="buchwahl"><label class="el-feld"><b>{fibel ? 'Welche Fibel habt ihr?' : 'Welches Mathebuch habt ihr?'}</b><select value={b?.id || ''} onChange={e => setzeBuch(kind.id, art, e.currentTarget.value)}><option value="">weiß ich nicht oder ein anderes</option>{(fibel ? FIBELN : MATHEBUECHER).map(x => <option key={x.id} value={x.id}>{x.t} ({x.v})</option>)}</select></label>
    {b && <p class="b-klein">{h ? (fibel ? 'Unten stehen die Buchstaben jetzt so wie in euren Buchstabenheften.' : b.nebeneinander ? 'Die Hefte sind nach Themen geteilt. Du kannst in jedem Heft antippen, was gerade dran ist.' : 'Unten stehen die Kapitel jetzt nach euren Themenheften. Was in den Heften davor liegt, gilt als „hatten wir schon“.') : `Zu diesem Buch kennt die App nur den Titel, nicht die Reihenfolge. Tippe deshalb unten an, ${fibel ? 'welche Buchstaben ihr schon hattet' : 'was gerade dran ist'}.`}{k === 2 && b.id === 'einstern' && !fibel ? ' Das 1. Heft fehlt im Verzeichnis und deshalb auch hier.' : ''}</p>}
    <details class="buch-q"><summary>Woher kommt die Liste?</summary><p class="b-klein">Aus dem Verzeichnis der zugelassenen Lernmittel des bayerischen Kultusministeriums, Stand {VERZEICHNIS.stand}. {h && !fibel ? 'Die Themen der Hefte stehen dort. Welches unserer Kapitel dazu passt, haben wir selbst zugeordnet.' : 'Seiten und Inhalte der Bücher kennt die App nicht.'}</p></details></div>;
}
/** Was ist gerade dran? Kapitel des vorigen, laufenden und nächsten Abschnitts, der Rest hinter „Etwas anderes“. Mit Themenheften im Mathebuch: Kapitel je Heft. */
export function Stoffwahl({ kind, fach, w, an }) {
  const [alle, sA] = useState(false); const r = bezug(kind); const hefte = !alle && fach === 'mathe' && mathehefte(kind, r.k);
  if (hefte) { const so = standort(kind); const da = id => (id === w || (buchVon(kind, 'mathe').nebeneinander && dranGilt(kind, id, so))); return <><ol class="heftwahl">{hefte.map(x => <li key={x.t}><b>{x.n ? `Heft ${x.n}: ` : ''}{x.t}</b><div class="ew-chips">{x.kap.map(id => <button type="button" key={id} class={da(id) ? 'an' : ''} aria-pressed={da(id)} onClick={() => an(id)}>{da(id) && <Z n="haken" g={16} d={3.8} />}<span>{kapitel(id).titel}</span></button>)}</div></li>)}</ol><div class="ew-chips"><button type="button" class="mehr" onClick={() => sA(true)}>Etwas anderes …</button></div></>; }
  const l = PLAN.filter(p => p.k === r.k && p.fach === fach && (!p.eltern || kind.frei[p.id] === 1)); const nah = l.filter(p => alle || Math.abs(p.b - r.b) <= 1 || p.id === w);
  return <div class="ew-chips" role="group" aria-label={FAECHER[fach].name}>{nah.map(p => <button type="button" key={p.id} class={p.id === w ? 'an' : ''} aria-pressed={p.id === w} onClick={() => an(p.id)}>{p.id === w && <Z n="haken" g={16} d={3.8} />}<span>{p.titel}{alle && <small>{ETAPPEN[p.b - 1].zeit}</small>}</span></button>)}{nah.length < l.length ? <button type="button" class="mehr" onClick={() => sA(true)}>Etwas anderes …</button> : alle && <button type="button" class="mehr" onClick={() => sA(false)}>Weniger zeigen</button>}</div>;
}
/** „Diese Buchstaben hatten wir schon“ */
export function Buchstabenwahl({ kind, w, an }) {
  const buch = buchVon(kind, 'fibel')?.hefte; const alleB = REIHEN.flatMap(r => r.l); const heft = buch?.map((l, i) => ({ id: 'h' + i, n: `Heft ${i + 1}`, l: l.filter(x => alleB.includes(x)) })); const rest = heft && alleB.filter(x => !heft.some(h => h.l.includes(x))); const zeilen = heft ? [...heft, ...(rest.length ? [{ id: 'rest', n: 'nicht im Heft', l: rest }] : [])] : REIHEN;
  const setz = (l, da) => an(da ? [...new Set([...w, ...l])] : w.filter(x => !l.includes(x))); const teil = REIHEN.some(r => { const n = r.l.filter(x => w.includes(x)).length; return n > 0 && n < r.l.length; });
  return <div class="abc"><ol>{zeilen.map((r, i) => <li key={r.id}>{r.n && <small>{r.n}</small>}<button type="button" class="abc-bis" onClick={() => an(zeilen.slice(0, i + 1).flatMap(x => x.l))} aria-label={`Bis ${r.l.at(-1)} alles auswählen`}>bis hier</button><span>{r.l.map(x => { const da = w.includes(x); return <button type="button" key={x} class={'abc-t ' + (da ? 'an' : '')} aria-pressed={da} onClick={() => setz([x], !da)}>{x}{da && <Z n="haken" g={13} d={4.4} />}</button>; })}</span></li>)}</ol>
    <p class="b-klein"><b>{w.length} ausgewählt.</b> „bis hier“ wählt die Reihe und alles darüber.{w.length > 0 && <button type="button" class="link" onClick={() => an([])}>Auswahl leeren</button>}</p><p class="b-klein">{teil ? `Die App übt Buchstaben in kleinen Gruppen. Was ${kind.name} noch nicht hatte, wird hier zuerst gezeigt.` : 'Jede Fibel hat ihre eigene Reihenfolge. Wähle deshalb ruhig auch einzelne Buchstaben.'}</p></div>;
}
/** Speichert den Spielstand als Datei. text ist gesetzt, wenn das Gerät keine Datei speichern kann. */
export function useSicherung() {
  const [m, sM] = useState(''); const [text, sT] = useState(null);
  const speichern = async () => { const t = alsText(), name = `${APPNAME.toLowerCase()}-${heute()}.json`; if (!globalThis.claude) { const f = new File([t], name, { type: 'application/json' }); if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return sM('Die Sicherung ist übergeben. Mit „In Dateien sichern“ bleibt sie auf dem Gerät, mit AirDrop geht sie direkt auf ein anderes.'); } catch (e) { if (e?.name === 'AbortError') return; } } } try { const d = await Promise.race([globalThis.claude?.use?.('downloads') ?? null, new Promise(r => setTimeout(() => r(null), 4000))]); if (d) { await d.save({ filename: name, data: new Blob([t], { type: 'application/json' }) }); return sM('Die Sicherung ist gespeichert.'); } } catch { /* unten weiter */ } if (location.protocol === 'file:' || !globalThis.claude) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'application/json' })); a.download = name; a.click(); sM('Die Sicherung liegt in deinem Download-Ordner.'); } else sT(t); };
  return { speichern, anzeige: <>{m && <p class="ew-gut" role="status"><Z n="haken" g={18} d={3.4} />{m}</p>}{text && <><p>Speichern ist hier nicht möglich. Kopiere den Text und bewahre ihn als Datei auf:</p><textarea class="feld" rows="5" readOnly onFocus={e => e.currentTarget.select()}>{text}</textarea></>}</> };
}
export function ZweitesGeraet({ S }) {
  const { speichern, anzeige } = useSicherung(); const z = fernZuletzt(); if (fernAktiv()) return <p><b>Zweites Gerät:</b> Öffne {APPNAME} dort mit demselben Claude-Konto. Mehr ist nicht nötig.{z > 0 && ` Zuletzt gesichert um ${new Date(z).getHours()}:${String(new Date(z).getMinutes()).padStart(2, '0')} Uhr.`}</p>;
  return <><p><b>Zweites Gerät:</b> Der Spielstand liegt nur hier. So nimmst du ihn mit:</p><ol class="ew-liste"><li>Hier „Sicherung speichern“ tippen.</li><li>Die Datei auf das andere Gerät schicken, zum Beispiel per AirDrop, USB-Stick oder an dich selbst.</li><li>Dort: Für Eltern → Einstellungen → „Sicherung einspielen“.</li></ol><Knopf art="neben" an={speichern}>Sicherung speichern</Knopf>{anzeige}</>;
}
/** Vorschläge für Übungsproben: zuerst, was die Schule in dieser Klasse macht. */
export function ProbenWahl({ S, kind }) {
  const k = bezug(kind).k, em = probeEmpfehlung(k), r = probeRegel(S, kind); const satz = { 1: 'so wie in der Schule', 2: 'so wie in der Schule im ersten Halbjahr', 3: 'so wie in der Schule', 4: 'so wie in der Schule' }[k];
  const l = [[em, satz, 1], ...(k > 2 ? [[{ dauer: 45, noten: false }, 'volle Länge, aber ohne Druck'], [{ dauer: 20, noten: true }, 'kurz, für zwischendurch']] : [[{ dauer: 45, noten: true }, 'wie in Klasse 3 und 4']])];
  return <div class="ew-karten" role="group" aria-label={`Übungsproben für ${kind.name}`}>{l.map(([x, s, e]) => { const an = r.dauer === x.dauer && r.noten === x.noten; return <button type="button" key={s} class={an ? 'an' : ''} aria-pressed={an} onClick={() => setzeProbe(kind.id, x)}><b>{an && <Z n="haken" g={18} d={3.6} />}{probenText(x)}</b><small>{s}</small>{e && <em>Empfehlung</em>}{an && !r.gewaehlt && !e && <em class="gilt">gilt gerade</em>}</button>; })}</div>;
}

// ---------- Assistent ----------
const SEITEN = ['wer', ...KINDER, 'regeln', 'schutz', 'ende']; const SCHRITT = { wer: 1, regeln: 3, schutz: 4, ende: 4 };
export function Einrichten({ geh, von = 'start' }) {
  const S = useStand(); const [auf, sA] = useState(() => istOffen() || !(S.eltern.startklar || S.eltern.pin)); const nr = Math.min(SEITEN.length - 1, S.eltern.einrichtung || 0); const seite = SEITEN[nr]; const [notiz, sN] = useState(''); const oben = useRef(null); useEffect(() => { oben.current?.scrollTo(0, 0); }, [nr]);
  if (!auf) return <Sperre S={S} auf={() => sA(true)} zu={() => geh('start')} />; const zu = (n, t = '') => { sN(t); aender('eltern', x => { x.einrichtung = n; }); }; const weiter = t => zu(nr + 1, t); const zurueck = () => zu(nr - 1); const P = { S, weiter, zurueck, geh }; const s = SCHRITT[seite] || 2;
  return <main class="eltern ei"><header class="ei-kopf"><Rund n="zu" titel="Später weitermachen" an={() => geh(von)} /><div><b>{seite === 'ende' ? 'Fertig' : `Schritt ${s} von 4`}</b><i class="ei-balken" aria-hidden="true">{[1, 2, 3, 4].map(i => <u key={i} class={i <= s ? 'an' : ''} />)}</i></div></header><div class="ei-rollen" ref={oben}>{notiz && <p class="ew-hinweis" role="status">{notiz}</p>}{seite === 'wer' ? <Wer {...P} /> : seite === 'regeln' ? <Regeln {...P} /> : seite === 'schutz' ? <Schutz {...P} /> : seite === 'ende' ? <Ende {...P} /> : <Dran key={seite} {...P} kind={S.kinder[seite]} />}</div></main>;
}
const Fuss = ({ zurueck, children }) => <footer class="ei-fuss">{zurueck && <Knopf art="neben" an={zurueck}>Zurück</Knopf>}{children}</footer>;
const Zeile = ({ n, h, children }) => <div class="ei-zeile"><div><b>{n}</b>{h && <small>{h}</small>}</div>{children}</div>;
function Wer({ S, weiter }) {
  return <><h1>Wer lernt hier?</h1>{KINDER.map(id => { const k = S.kinder[id], z = S.eltern.zweig[id]; return <section class="el-box" key={id}><Zeile n="Name"><input class="feld klein" value={ohneNamen(k) ? '' : k.name} placeholder="Vorname" maxLength={16} aria-label="Name" autocomplete="off" onInput={x => { const v = x.currentTarget.value.trim(); aenderEltern(id, q => { q.name = v || FAMILIE.find(f => f.id === id).name; }); }} /></Zeile><Zeile n="Klasse"><Wahl name="Klasse" w={bezug(k).k} l={[1, 2, 3, 4].map(n => [n, String(n)])} an={v => setzeKlasse(id, v)} /></Zeile><Zeile n="Religion oder Ethik"><Wahl name="Religion oder Ethik" w={z} l={ZWEIGE} an={v => setzeZweig(id, v)} /></Zeile>{!z && <p class="b-klein ei-bitte">Bitte wählen. Du kannst es später ändern. Ohne Auswahl zeigt der Weg keine Kapitel zu Religion oder Ethik.</p>}</section>; })}<p class="b-klein">Im September rückt die Klasse von selbst weiter.</p><Fuss><Knopf an={() => weiter()}>Weiter</Knopf></Fuss></>;
}
function Dran({ S, kind, weiter, zurueck }) {
  const r = bezug(kind); const abc = r.k === 1; const [w, sW] = useState(() => Object.fromEntries(KERN.map(f => [f, vorschlagStoff(kind, f)]))); const [bu, sB] = useState(() => vorschlagBuchstaben(kind)); const alleB = bu.length === REIHEN.flatMap(x => x.l).length; const monat = ETAPPEN[r.b - 1].zeit;
  const passt = () => { if (abc) setzeBuchstaben(kind.id, bu); for (const f of KERN) if (f !== 'deutsch' || !abc || alleB) setzeDran(kind.id, w[f]); weiter(); };
  return <><h1>Was habt ihr gerade, {kind.name}?</h1><p class="ei-unter">Ein Blick ins Heft genügt. Ungefähr reicht.</p>
    {abc && <section class="el-box"><h2>{PUNKT('deutsch')}Diese Buchstaben hatten wir schon</h2><p>Tippe an, was {kind.name} aus der Schule kennt.</p><Buchwahl kind={kind} art="fibel" /><Buchstabenwahl kind={kind} w={bu} an={sB} /></section>}
    {KERN.filter(f => f !== 'deutsch' || !abc || alleB).map(f => <section class="el-box" key={f}><h2>{PUNKT(f)}{f === 'hsu' ? <>HSU <small>Heimat- und Sachunterricht</small></> : FAECHER[f].name}</h2>{f === 'mathe' && <Buchwahl kind={kind} art="mathe" />}<Stoffwahl kind={kind} fach={f} w={w[f]} an={v => sW({ ...w, [f]: v })} /></section>)}
    <p class="b-klein">Ausgewählt ist unser Vorschlag für {monat}. Die Reihenfolge legt jede Schule selbst fest.</p><Fuss zurueck={zurueck}><Knopf art="neben" an={() => { nachKalender(kind.id); weiter(`Kein Problem. Wir fangen bei ${kind.name} mit dem Plan für ${monat} an. Du kannst es jederzeit unter „Schule“ ändern.`); }}>Weiß ich nicht</Knopf><Knopf an={passt}>Passt so</Knopf></Fuss></>;
}
function Regeln({ S, weiter, zurueck }) {
  const [m, sM] = useState(''); const kinder = KINDER.map(i => S.kinder[i]);
  return <><h1>Ton und Regeln</h1><section class="el-box"><h2>Hör kurz rein</h2><div class="reihe-e"><Knopf art="neben" an={() => { starteAudio(); if (stimmeQuelle() === 'keine') return sM('Auf diesem Gerät gibt es gerade keine Stimme zum Vorlesen.'); sM('Nichts gehört? Prüfe Lautstärke und Stummschalter.'); sprich('Hallo! So klingt meine Stimme beim Vorlesen.'); }}><Z n="ton" g={22} />Stimme anhören</Knopf><small role="status">{m}</small></div></section>
    <section class="el-box"><h2>Aufgaben automatisch vorlesen</h2>{kinder.map(k => <Zeile key={k.id} n={k.name}><Wahl name={'Vorlesen ' + k.name} w={!!S.eltern.vorlesen[k.id]} l={[[true, 'an'], [false, 'aus']]} an={v => setzeVorlesen(k.id, v)} /></Zeile>)}</section>
    <section class="el-box"><h2>Belohnungsspiele am Tag</h2>{kinder.map(k => <Zeile key={k.id} n={k.name}><Wahl name={'Spielzeit ' + k.name} w={spielzeitVon(S, k.id)} l={SPIELZEITEN} an={v => setzeSpielzeit(k.id, v)} /></Zeile>)}</section>
    <section class="el-box"><h2>Übungsproben</h2>{kinder.map(k => <div class="ei-probe" key={k.id}><b>{k.name}, {bezug(k).k}. Klasse</b><ProbenWahl S={S} kind={k} /></div>)}</section><Fuss zurueck={zurueck}><Knopf an={() => weiter()}>Weiter</Knopf></Fuss></>;
}
function Schutz({ S, weiter, zurueck }) {
  const [m, sM] = useState(''); const online = !!globalThis.claude;
  return <><h1>Nur für dich</h1><section class="el-box"><h2>PIN für den Elternbereich</h2><p>Ohne PIN fragen wir eine Rechenaufgabe. Die schafft ein Kind in der 3. Klasse irgendwann.</p><PinFeld S={S} /><p class="b-klein">PIN vergessen? Mit einer Sicherungsdatei oder nach 24 Stunden Wartezeit setzt du sie neu.</p>{m && <p class="fehler-t" role="alert">{m}</p>}</section>
    {online && <section class="el-box"><h2>Rückmeldung von Claude zu geschriebenen Texten</h2><Wahl name="Rückmeldung von Claude" w={!!S.eltern.claudeText} l={[[false, 'aus'], [true, 'an']]} an={v => aender('eltern', x => { x.claudeText = v; })} /><p class="b-klein">An: Tippt dein Kind auf „Rückmeldung“, geht der Text an Claude, eine künstliche Intelligenz. Nachnamen und Adressen gehören nicht hinein.</p></section>}
    <section class="el-box"><ZweitesGeraet S={S} /></section><Fuss zurueck={zurueck}><Knopf an={() => { const p = pinOffen(); if (p) return sM('Bitte ergänze die Ziffern oder lösche sie.'); aender('eltern', x => { x.startklar = Date.now(); x.spaeter = 0; }); haeltOffen(); weiter(); }}>Fertig</Knopf></Fuss></>;
}
function Ende({ S, geh }) {
  // Den Tagesplan neu ziehen, falls er vor dem Einrichten entstand und noch nichts davon erledigt ist
  const [plan, sPlan] = useState({}); useEffect(() => { const p = {}; for (const id of KINDER) { const m = stand().kinder[id].mission; if (m && !m.l.some(x => x.ok)) aender(id, k => { k.mission = null; }); p[id] = mission(stand().kinder[id]).l.filter(x => x.kap); } sPlan(p); return () => aender('eltern', x => { x.einrichtung = 0; }); }, []); const zeig = l => l.map(x => `„${kapitel(x.kap).titel}“`).join(' und ');
  return <><h1>Startklar.</h1>{KINDER.map(id => { const k = S.kinder[id]; return <section class="el-box" key={id}><h2>{k.name}: gerade in der Schule</h2><ul class="el-liste">{KERN.map(f => <li key={f}>{PUNKT(f)}{(PLAN.find(p => p.fach === f && k.dran[p.id] && dranGilt(k, p.id)) || kapitel(vorschlagStoff(k, f))).titel}</li>)}</ul>{plan[id]?.length > 0 && <p><b>Heute im Plan:</b> {plan[id].some(x => x.art === 'lernen') && <>neu {zeig(plan[id].filter(x => x.art === 'lernen'))}</>}{plan[id].some(x => x.art === 'lernen') && plan[id].some(x => x.art !== 'lernen') && ', '}{plan[id].some(x => x.art !== 'lernen') && <>zum Auffrischen {zeig(plan[id].filter(x => x.art !== 'lernen'))}</>}.</p>}</section>; })}<p>Ist die Klasse weiter, genügen zwei Tipps: <b>Für Eltern → Schule</b>. Ob Ton und Stimme laufen, zeigt der <b>Gerätecheck</b> in den Einstellungen.</p><Fuss><Knopf art="neben" an={() => { starteProbelauf(); geh('start'); }}>Erst selbst ausprobieren</Knopf><Knopf an={() => geh('start')}>Zur Startseite</Knopf></Fuss></>;
}
