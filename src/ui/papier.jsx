// Eine Aufgabe auf Papier und ihre Lösung.
import { Bild, Bilder, T, nurBild } from './basis.jsx';
import { Vis, Strahl, UhrBild, Gitter, Grafik } from '../vis/vis.jsx';
import { Malbild } from '../vis/szenen.jsx';
import { FARBE, gross } from '../core/machen.js';
import { papierText } from '../core/papier.js';
import { gitterZiel, loesung } from '../core/aufgabe.js';

const reihe = n => Array.from({ length: n }, (_, i) => i);
/** Schreiblinien: Klasse 1 und 2 mit vier Linien, Klasse 3 mit zwei, Klasse 4 eine Zeile */
const Zeilen = ({ n = 1, k }) => <div class={'pz k' + k}>{reihe(n).map(i => <i key={i}>{k <= 2 && <><b /><b /></>}{k === 3 && <b />}</i>)}</div>;
const W = ({ t, g = 46 }) => (nurBild(t) ? <Bilder t={t} g={g} /> : <T t={String(t)} />);
const Loch = ({ l = 8, voll }) => <span class={'p-loch' + (voll ? ' voll' : '')} style={{ minWidth: `${Math.max(3, l) * .74 + 1.2}em` }}>{voll || '\u00a0'}</span>;
const Kasten = () => <span class="p-kasten" />;

function Teil({ a, k, voll }) {
  switch (a.t) {
    case 'wahl': case 'mehrfach': { const richtig = i => (a.t === 'wahl' ? i === a.ri : a.soll[i]); const kurz = a.liste.every(x => nurBild(x) || String(x).length < 22); return <ul class={'p-wahl' + (kurz ? ' kurz' : '')}>{a.liste.map((x, i) => <li key={i}><span class={'p-kasten' + (voll && richtig(i) ? ' x' : '')} /><span><W t={x} /></span></li>)}</ul>; }
    case 'wahrfalsch': return <table class="p-wf"><thead><tr><th /><th>stimmt</th><th>stimmt nicht</th></tr></thead><tbody>{a.aussagen.map(([s, w], i) => <tr key={i}><td><T t={s} /></td><td><span class={'p-kasten' + (voll && w ? ' x' : '')} /></td><td><span class={'p-kasten' + (voll && !w ? ' x' : '')} /></td></tr>)}</tbody></table>;
    case 'eingabe': { const l = String(a.r[0]).length; return l > 26 ? <Zeilen n={l > 60 ? 2 : 1} k={k} /> : <p class="p-antwort">Antwort: <Loch l={a.num ? 7 : l + 5} /> {a.einheit && <T t={a.einheit} />}</p>; }
    case 'luecke': { const g = Math.max(...a.teile.filter(x => x.r).map(x => String(x.r[0]).length)); return <>{a.w && <p class="p-bank">{a.bank.map((x, i) => <span key={i}><W t={x} g={30} /></span>)}</p>}<p class="p-text">{a.teile.map((x, i) => (x.r ? <Loch key={i} l={g + 1} /> : <T key={i} t={x} />))}</p></>; }
    case 'rechnen': return <ul class={'p-rechnen' + (a.aufg.some(([x]) => x.length > 21) ? ' lang' : '')}>{a.aufg.map(([x, y], i) => <li key={i}>{x.includes('__') ? x.split('__').flatMap((z, q) => (q ? [<Loch key={'l' + q} l={5} />, <T key={q} t={z} />] : [<T key={q} t={z} />])) : <><T t={x} /> <Loch l={6} /></>}{a.einheit && !x.includes('__') ? ' ' + a.einheit : ''}</li>)}</ul>;
    case 'paare': return <div class="p-paare"><ul>{a.links.map((x, i) => <li key={i}><W t={x} /><i /></li>)}</ul><ul>{a.rechts.map((x, i) => <li key={i}><i /><W t={x} /></li>)}</ul></div>;
    case 'ordnen': return a.quer ? <><p class="p-bank">{a.liste.map((x, i) => <span key={i}><W t={x} g={30} /></span>)}</p><Zeilen n={a.liste.join(' ').length > 46 ? 2 : 1} k={k} /></> : <ul class="p-ordnen">{a.liste.map((x, i) => <li key={i}><span class="p-nr" /><W t={x} /></li>)}</ul>;
    case 'sortieren': { const h = Math.max(...a.namen.map(g => a.gruppen[g].length)); return <><p class="p-bank">{a.liste.map((x, i) => <span key={i}><W t={x} g={38} /></span>)}</p><table class="p-tab"><thead><tr>{a.namen.map(g => <th key={g}><T t={g} /></th>)}</tr></thead><tbody>{reihe(h).map(z => <tr key={z}>{a.namen.map(g => <td key={g}>{'\u00a0'}</td>)}</tr>)}</tbody></table></>; }
    case 'markieren': return <p class="p-text weit">{a.teile.map((x, i) => <span key={i}>{x.vor}<T t={x.w} />{x.nach} </span>)}</p>;
    case 'beschriften': return <div class="p-besch"><Grafik id={a.grafik} marken={a.teile} beschriftet={{}} /><div>{!a.tippen && <p class="p-bank">{a.bank.map(x => <span key={x}>{x}</span>)}</p>}<ol>{a.teile.map((x, i) => <li key={i}><span class="p-nr z">{i + 1}</span><Loch l={12} /></li>)}</ol></div></div>;
    case 'diktat': return <Zeilen n={Math.max(1, Math.ceil(a.w.length / (k === 1 ? 14 : k === 2 ? 24 : 38)))} k={k} />;
    case 'schreiben': return <>{a.hilfen?.length > 0 && <p class="p-bank">{a.hilfen.map((x, i) => <span key={i}><T t={x} /></span>)}</p>}<Zeilen n={Math.min(k <= 2 ? 6 : 12, Math.max(3, a.min * 2 + 1))} k={k} /></>;
    case 'spur': return <div class={'p-spur k' + k + (a.schrift === 'schreib' ? ' schreib-s' : '')}>{reihe(2).map(z => <i key={z}><b /><b /><span>{z ? a.zeichen : reihe(Math.max(1, Math.min(8, Math.floor(16 / Math.max(1, a.zeichen.length))))).map(() => a.zeichen).join('  ')}</span></i>)}</div>;
    case 'uhr': return <div class="p-uhr"><UhrBild h={0} m={0} g={190} /></div>;
    case 'geld': return <div class="p-frei" style={{ height: '34mm' }} />;
    case 'schriftlich': return <Rechenblatt a={a} />;
    case 'strahl': return <Strahl von={a.von} bis={a.bis} schritt={a.schritt} beschr={a.beschr} />;
    case 'gitter': return a.modus === 'spiegeln' ? <Gitter breite={a.breite} hoehe={a.hoehe} zellen={a.zellen} achse={a.breite / 2} /> : <div class="p-zwei"><Gitter breite={a.breite} hoehe={a.hoehe} zellen={a.zellen} /><Gitter breite={a.breite} hoehe={a.hoehe} /></div>;
    case 'mischen': return <p class="p-antwort">{a.soll.map((_, i) => <>{i ? ' + ' : ''}<Loch key={i} l={8} /></>)} = {a.geheim ? <Loch l={8} /> : gross(a.ziel)}</p>;
    case 'ausmalen': return a.felder ? <><div class={'p-felder n' + a.felder.length}>{a.felder.map(([x], i) => <span key={i}><W t={x} /></span>)}</div>{a.legende && <p class="p-leg">{Object.entries(a.legende).map(([n, c]) => <span key={n}><i style={{ background: FARBE[c] }} />{n}: {c}</span>)}</p>}</> : <div class="p-mal"><Malbild id={a.szene} druck /></div>;
    case 'einstellen': return <div class="p-geraet"><Vis v={a.geraet === 'thermometer' ? { v: 'thermometer', c: a.von, von: a.von, bis: a.bis } : a.geraet === 'messbecher' ? { v: 'messbecher', ml: 0, max: a.bis } : { v: 'lineal', cm: 0, bis: a.bis }} /></div>;
    case 'bewegen': return <>{a.schritte && <ol class="p-schritte">{a.schritte.map(s => <li key={s}><T t={s} /></li>)}</ol>}<p class="p-antwort"><Kasten /> geschafft</p></>;
    case 'zeichnen': return <>{a.kriterien && <ul class="p-krit">{a.kriterien.map(s => <li key={s}><T t={s} /></li>)}</ul>}<div class={'p-frei' + (a.karo ? ' p-karo' : '')} style={{ height: '80mm' }} /></>;
    case 'suchgitter': return <div class="p-such"><Suchblatt a={a} /><ul>{(a.hinweise || (a.verdeckt ? a.soll.map(x => '_ '.repeat(x.length)) : a.soll)).map((x, i) => <li key={i}>{a.verdeckt ? x : <T t={x} />}</li>)}</ul></div>;
    default: return null;
  }
}
const Suchblatt = ({ a, voll }) => { const f = new Set(voll ? a.soll.flatMap(x => { const [q, y, dx, dy] = a.lage[x]; return reihe(x.length).map(i => `${q + dx * i},${y + dy * i}`); }) : []); return <table class={'p-gitter' + (voll ? ' klein' : '')}><tbody>{a.gitter.map((z, y) => <tr key={y}>{z.map((c, x) => <td key={x} class={f.has(x + ',' + y) ? 'an' : ''}>{c}</td>)}</tr>)}</tbody></table>; };
/** Karoraster mit der gestellten Rechnung, darunter Platz zum Rechnen */
function Rechenblatt({ a }) {
  const { op } = a; const B = 17; const z = op === '+' ? a.z || [a.a, a.b] : [a.a, a.b]; const zeilen = [];
  if (op === '*' || op === ':') { const t = `${a.a}${op === '*' ? '·' : ':'}${a.b}${op === ':' ? '=' : ''}`; zeilen.push([...t]); reihe(op === ':' ? Math.min(8, String(Math.floor(a.a / a.b)).length * 2 + 1) : String(a.b).length + 3).forEach(() => zeilen.push([])); }
  else { const br = Math.max(...z.map(x => String(x).length), a.soll.length) + 1; z.forEach((x, i) => zeilen.push([...((i ? (op === '+' ? '+' : '−') : ' ') + String(x).padStart(br - 1, ' '))])); zeilen.push([], [], []); }
  return <table class="p-karo"><tbody>{zeilen.map((l, y) => <tr key={y}>{reihe(B).map(x => <td key={x}>{(l[x - 1] || '').trim()}</td>)}</tr>)}</tbody></table>;
}

export function Papieraufgabe({ a, nr, k, punkte }) {
  const bl = a.bild ? [].concat(a.bild) : null;
  return <section class={'p-aufg t-' + a.t}><h3><span class="p-num">{nr}</span><span class="p-f"><T t={papierText(a)} /></span>{punkte && <span class="p-pkt">___ / {a.punkte} P.</span>}</h3>
    <div class="p-koerper">{bl && <div class="p-bild">{bl.map((b, i) => <Bild key={i} n={String(b).replace(/:/g, '')} g={bl.length > 4 ? 46 : bl.length > 1 ? 60 : 78} />)}</div>}{a.vis && <div class="p-vis"><Vis v={a.vis} /></div>}<Teil a={a} k={k} /></div></section>;
}
/** Kurzlösung für Erwachsene */
export function Papierloesung({ a, nr, punkte }) {
  let l; if (a.t === 'uhr') { const [h, m] = a.zeit.split(':').map(Number); l = <div class="pl-klein"><UhrBild h={h} m={m} g={90} /><span>{a.zeit} Uhr</span></div>; } else if (a.t === 'gitter') l = <div class="pl-klein breit"><Gitter breite={a.breite} hoehe={a.hoehe} zellen={a.modus === 'spiegeln' ? [...a.zellen, ...gitterZiel(a)] : a.zellen} achse={a.modus === 'spiegeln' ? a.breite / 2 : undefined} /></div>;
  else if (a.t === 'ausmalen' && !a.felder) l = <div class="pl-klein breit"><Malbild id={a.szene} farben={a.soll} druck /><span><T t={loesung(a)} /></span></div>; else if (a.t === 'suchgitter') l = <Suchblatt a={a} voll />; else if (a.t === 'spur') l = 'Schau auf Schreibrichtung und Linien.'; else if (a.t === 'bewegen') l = 'Gemacht ist gemacht.'; else if (a.t === 'zeichnen') l = 'Freies Bild, jede Lösung zählt.';
  else if (a.t === 'schreiben') l = <><span>Freier Text. {a.kriterien?.length ? 'Darauf kommt es an:' : ''}</span>{a.kriterien && <ul>{a.kriterien.map(x => <li key={x}><T t={x} /></li>)}</ul>}{a.muster && <p class="pl-muster"><b>Beispiel:</b> <T t={a.muster} /></p>}</>;
  else if (a.t === 'beschriften') l = a.teile.map((x, i) => `${i + 1} ${x}`).join(' · '); else if (a.t === 'diktat') l = <span><b>Vorlesen:</b> {a.w}</span>; else l = <T t={String(loesung(a)).replace(/\n/g, a.t === 'rechnen' ? ' · ' : '\n')} />;
  return <li><b class="p-num">{nr}</b><div>{l}{a.t === 'eingabe' && a.r.length > 1 && !a.num && <small>Auch richtig: {a.r.slice(1, 5).join(', ')}</small>}{a.e && a.t !== 'rechnen' && !['bewegen', 'zeichnen'].includes(a.t) && <small><T t={a.e} /></small>}</div>{punkte && <span class="p-pkt">{a.punkte} P.</span>}</li>;
}
