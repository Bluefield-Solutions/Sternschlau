// Arbeitsblätter und Proben auf Papier, mit Lösungsblatt.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Knopf, Rund, Z } from './basis.jsx';
import { fachName } from './weg.jsx';
import { Laden } from './kapitel.jsx';
import { Papieraufgabe, Papierloesung } from './papier.jsx';
import { FAECHER } from '../content/plan.js';
import { baueBlatt, bauePapierprobe, blattMoeglich } from '../core/papier.js';
import { grenzen, probeRegel } from '../core/probe.js';
import { ladeBilder, useInhalt } from '../core/pakete.js';
import { dranGilt, kapitel, kapitelListe, standort, vorschlagStoff, niveauVon } from '../core/weg.js';
import { useStand } from '../core/speicher.js';
import { klang } from '../core/audio.js';
import { APPNAME } from '../core/marke.js';

const zahl = p => String(p).replace('.', ',');
const Wahl = ({ n, w, l, an }) => <label class="dr-w"><span>{n}</span><select value={w} onChange={e => { klang('klick'); an(e.currentTarget.value); }}>{l.map(x => (Array.isArray(x[1]) ? <optgroup key={x[0]} label={x[0]}>{x[1].map(([v, t]) => <option key={v} value={v}>{t}</option>)}</optgroup> : <option key={x[0]} value={x[0]}>{x[1]}</option>))}</select></label>;

/** Zeichnungen mit Verläufen brauchen eigene Kennungen: Die der Vorschau sind beim Drucken ausgeblendet und gelten dann nicht. */
const eigen = html => html.replace(/\bid="([^"]+)"/g, 'id="dr-$1"').replace(/url\((&quot;|"|')?#([^)"'&]+)(&quot;|"|')?\)/g, 'url(#dr-$2)').replace(/href="#([^"]+)"/g, 'href="#dr-$1"');
/** Seite in den Druckbogen legen; gedruckt wird nur dieser Bogen. */
function legeBogen(html, kl) { let d = document.getElementById('druckbogen'); if (!d) { d = document.createElement('div'); d.id = 'druckbogen'; document.body.append(d); } d.className = kl; d.innerHTML = eigen(html); document.documentElement.classList.add('druckt'); return d; }
const raeumeBogen = () => { document.getElementById('druckbogen')?.remove(); document.documentElement.classList.remove('druckt'); };
/** Eigene Datei mit allem darin, für Umgebungen ohne Druckfunktion */
async function alsDatei(html, kl, titel) {
  const d = document.createElement('div'); d.innerHTML = html;
  await Promise.all([...d.querySelectorAll('img')].map(async i => { try { const b = new Image(); b.src = i.src; await b.decode(); const c = document.createElement('canvas'); const g = Math.min(256, b.naturalWidth || 256); c.width = g; c.height = Math.round(g * (b.naturalHeight || g) / (b.naturalWidth || g)); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); i.src = c.toDataURL('image/webp', .9); } catch { i.remove(); } }));
  let css = ''; const v = document.querySelector('link[rel=stylesheet]'); if (v) { try { css = await (await fetch(v.href)).text(); } catch { try { css = [...document.styleSheets].flatMap(s => [...s.cssRules]).map(r => r.cssText).join('\n'); } catch { /* ohne Gestaltung */ } } } else css = [...document.querySelectorAll('style')].map(s => s.textContent).join('\n');
  return `<!DOCTYPE html><html lang="de" class="druckt datei"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${titel.replace(/[<&]/g, '')}</title><style>${css.replace(/<\/style/gi, '')}</style></head><body><p class="nur-schirm"><b>Zum Drucken:</b> am Computer Strg+P (Mac: Cmd+P), auf dem iPad „Teilen“ und dann „Drucken“.</p><div id="druckbogen" class="${kl}">${d.innerHTML}</div></body></html>`;
}

/** Rückt Aufgaben so zusammen, dass wenig Papier leer bleibt: Passt die nächste nicht mehr auf die Seite, kommt zuerst eine, die passt. Gemessen wird in echter A4-Breite. */
function packe(html, kl, n) {
  const d = document.createElement('div'); d.className = kl; d.style.cssText = 'position:absolute;left:-9999px;top:0;width:210mm;max-width:none;visibility:hidden'; d.innerHTML = html; document.body.append(d);
  try { const mm = d.offsetWidth / 210, seite = 268 * mm; const h = [...d.querySelectorAll('.p-blatt:not(.p-los) .p-aufg')].map(x => x.offsetHeight + parseFloat(getComputedStyle(x).marginBottom)); if (h.length !== n) return null; const rest = h.map((_, i) => i), l = []; let frei = seite - (d.querySelector('.p-kopf').offsetHeight + 5 * mm);
    while (rest.length) { let j = rest.findIndex(i => h[i] <= frei + 6 * mm); if (j < 0) { frei = seite; j = 0; } const i = rest.splice(j, 1)[0]; l.push(i); frei -= h[i]; } return l; } finally { d.remove(); }
}

export function Druck({ geh, kind, kap: kap0, eltern }) {
  const S = useStand(); const liste = useMemo(() => kapitelListe(kind), [kind.id]); const st = standort(kind);
  const [id, sId] = useState(() => kap0 || liste.find(p => dranGilt(kind, p.id, st))?.id || vorschlagStoff(kind, 'deutsch') || liste[0].id); const kap = liste.find(p => p.id === id) || kapitel(id); const [x, f] = useInhalt(kap); const F = FAECHER[kap.fach];
  const [art, sArt] = useState('ueben'); const [stufe, sStufe] = useState(niveauVon(kind) === 2 ? '2' : '0'); const [n, sN] = useState('8'); const [los, sLos] = useState(true); const [seed, sSeed] = useState(() => (Math.random() * 1e6) | 0); const [sagt, sS] = useState(''); const [dauer0, sD] = useState(''); const ref = useRef(null); useEffect(() => { ladeBilder(); }, []);
  const regel = probeRegel(S, kind, kap); const dauer = +(dauer0 || regel.dauer); const probe = art === 'probe' && eltern;
  const auf0 = useMemo(() => { if (!x) return []; const k = { ...kap, klasse: kap.k }; return probe ? bauePapierprobe(x, k, { dauer, seed }) : baueBlatt(x, k, { stufe: +stufe, n: +n, seed }); }, [x, probe, stufe, n, seed, dauer]);
  const [folge, sFo] = useState(null); useEffect(() => { if (!auf0.length || !ref.current || folge?.auf === auf0) return; const l = packe(ref.current.innerHTML, 'papier kl' + kap.k, auf0.length); if (l) sFo({ auf: auf0, l }); }, [auf0]); const auf = folge?.auf === auf0 ? folge.l.map(i => auf0[i]) : auf0;
  const max = auf.reduce((s, a) => s + a.punkte, 0); const gr = grenzen(max, S.eltern.schluessel); const nah = liste.filter(p => dranGilt(kind, p.id, st)); const name = p => p.titel; const fach = fachName(kap.fach, kind, S); const geht = x && blattMoeglich(x);
  const gruppen = [...(nah.length ? [['Gerade in der Schule', nah.map(p => [p.id, name(p)])]] : []), ...Object.keys(FAECHER).map(q => [fachName(q, kind, S), liste.filter(p => p.fach === q).map(p => [p.id, `${p.k}. Kl.: ${name(p)}`])]).filter(g => g[1].length)];
  const titel = `${probe ? 'Probe' : 'Arbeitsblatt'}: ${kap.titel}`; const kl = 'papier kl' + kap.k; useEffect(() => { const vor = () => { if (ref.current) legeBogen(ref.current.innerHTML, kl); }; addEventListener('beforeprint', vor); addEventListener('afterprint', raeumeBogen); return () => { removeEventListener('beforeprint', vor); removeEventListener('afterprint', raeumeBogen); raeumeBogen(); }; }, [kl]);
  const drucke = async () => {
    klang('klick'); sS(''); const html = ref.current.innerHTML;
    if (globalThis.claude) { try { const d = await Promise.race([globalThis.claude.use?.('downloads') ?? null, new Promise(r => setTimeout(() => r(null), 4000))]); if (d) { await d.save({ filename: `${titel.replace(/[^\wäöüÄÖÜß]+/g, '-')}.html`, data: new Blob([await alsDatei(html, kl, titel)], { type: 'text/html' }) }); return sS('Das Blatt ist als Datei gespeichert. Öffne sie und drucke sie von dort.'); } } catch { /* unten weiter */ } return sS('Hier geht Drucken leider nicht. Öffne die Datei sternenpfad.html am Computer, dort klappt es direkt.'); }
    const b = legeBogen(html, kl); await Promise.all([...b.querySelectorAll('img')].map(i => i.decode().catch(() => {}))); globalThis.print();
  };
  const Kopf = ({ l }) => <header class="p-kopf"><div class="p-oben"><span>{fach}, {kap.k}. Klasse{probe && !l ? ` · ${dauer} Minuten` : ''}</span><span>{l ? 'Lösungen' : APPNAME}</span></div><h1>{l ? `Lösungen: ${kap.titel}` : titel}</h1>{!l && <div class="p-name"><span>Name: <i /></span><span>Datum: <i class="kurz" /></span></div>}{!l && probe && <div class="p-ergebnis"><span>Punkte: <i class="kurz" /> von {max}</span>{regel.noten && <span>Note: <i class="kurz" /></span>}<span>Unterschrift: <i /></span></div>}</header>;
  return <main class="druck" style={{ '--f': F.farbe, '--h': F.hell }}><header class="leiste"><Rund n="zurueck" titel="Zurück" an={() => (eltern ? geh('eltern') : geh('kapitel', { kap: id }))} /><span class="leiste-t">Auf Papier</span><span class="rund-platz" /></header>
    <div class="dr-steuer">{eltern && <><Wahl n="Thema" w={id} l={gruppen} an={sId} /><Wahl n="Art" w={art} l={[['ueben', 'Übungsblatt'], ['probe', 'Probe']]} an={sArt} /></>}{probe ? <Wahl n="Dauer" w={String(dauer)} l={[15, 20, 30, 45].map(m => [String(m), `${m} Minuten`])} an={sD} /> : <><Wahl n="Stufe" w={stufe} l={[['0', 'gemischt'], ['1', '1 leicht'], ['2', '2 mittel'], ['3', '3 knifflig']]} an={sStufe} /><Wahl n="Aufgaben" w={n} l={[4, 6, 8, 10].map(m => [String(m), String(m)])} an={sN} /></>}
      <label class="dr-los"><input type="checkbox" checked={los} onChange={() => sLos(!los)} />Lösungsblatt dazu</label><Knopf art="neben" an={() => { klang('blatt'); sSeed(seed + 1); }}><Z n="rad" g={22} />Andere Aufgaben</Knopf><Knopf an={drucke} aus={!auf.length}>Drucken</Knopf></div>{sagt && <p class="dr-sagt" role="status">{sagt}</p>}{geht && !probe && auf.length < +n && <p class="dr-sagt">Zu diesem Thema passen hier nur {auf.length} Aufgaben auf Papier. Die anderen brauchen Ton oder den Bildschirm.</p>}
    {!x ? <Laden fehler={f} zurueck={() => geh(eltern ? 'eltern' : 'weg')} /> : <div class="dr-tisch"><article class={kl} ref={ref}><div class="p-blatt"><Kopf />{auf.map((a, i) => <Papieraufgabe key={`${seed}-${id}-${auf0.indexOf(a)}`} a={a} nr={i + 1} k={kap.k} punkte={probe} />)}</div>
      {los && <div class="p-blatt p-los"><Kopf l /><ol class="p-lliste">{auf.map((a, i) => <Papierloesung key={i} a={a} nr={i + 1} punkte={probe} />)}</ol>{probe && regel.noten && <table class="p-noten"><tbody><tr><th>Note</th>{gr.map((_, i) => <td key={i}>{i + 1}</td>)}</tr><tr><th>Punkte</th>{gr.map(([o, u], i) => <td key={i}>{zahl(o)}–{zahl(u)}</td>)}</tr></tbody></table>}</div>}</article></div>}</main>;
}
