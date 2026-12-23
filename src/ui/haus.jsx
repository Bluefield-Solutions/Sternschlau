// Baumhaus: ein Raum zum Einrichten, Spielen und Herzeigen. Dazu Kleiderschrank, Schätze (Pokale, Sticker, Fundstücke, Torten) und Pflege.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Bild, Dialog, Figur, Knopf, Konfetti, Rund, ruhig, Stern, useSag, Vorlesen, Z } from './basis.jsx'; import SPIELE from '../games/verzeichnis.js'; import { spielstand } from '../core/spielapi.js';
import { fachName, Schatz } from './weg.jsx';
import { ETAPPEN, landschaft } from '../art/landschaft.js';
import { DINGE } from '../art/figur.js';
import { brettSVG, HIMMEL, himmelSVG, MOEBEL, moebelSVG, PLAETZE, raumBild, raumPlan, regalSVG, START } from '../art/moebel.js';
import { FAECHER } from '../content/plan.js';
import { aender, stand, useStand } from '../core/speicher.js';
import { etappe, iso, jetzt, schoen } from '../core/kalender.js';
import { kapitel, kapitelListe, standort, vonPos } from '../core/weg.js';
import { NOTENNAME } from '../core/probe.js';
import { klang, musikstueck, spiele, stoppMelodie } from '../core/audio.js';
import { autoAn, sprich } from '../core/sprache.js';
import { stickerBild } from './sticker.js';
import { noteAn } from './probe.jsx';
import { APPNAME } from '../core/marke.js';

const KLEIDER = { kopf: 'Kopf', augen: 'Brille', hals: 'Hals', ruecken: 'Rücken' };
const gross = t => t[0].toUpperCase() + t.slice(1); const der = m => `${m.a} ${m.n}`;
/** Möbel und Kleidung in einer Form: {id, n, preis, a, art} */
const ware = id => { if (MOEBEL[id]) return { ...MOEBEL[id], art: 'moebel' }; const d = DINGE[id]; return d ? { id, n: d[0], platz: d[1], preis: d[2], art: 'kleid' } : null; };
/** Einrichtung eines Kindes mit Vorgaben. Alte Spielstände ohne kind.zimmer bekommen die Startausstattung. */
export function zimmerVon(kind) {
  const z = kind.zimmer || {}, hat = kind.besitz || [], n = {}; for (const p of Object.keys(PLAETZE)) { const m = MOEBEL[z[p]]; n[p] = m && m.platz === p && (!m.preis || hat.includes(m.id)) ? m.id : START[p]; }
  return { ...n, licht: z.licht === 0 ? 0 : 1, name: typeof z.name === 'string' ? z.name : '', poster: (Array.isArray(z.poster) ? z.poster : []).filter(i => kind.sticker?.[i] && kapitel(i)).slice(0, 3) };
}
const setze = (id, fn) => aender(id, k => { k.zimmer = { ...(k.zimmer || {}) }; fn(k.zimmer, k); });
const hausName = (kind, z) => (z.name ? { vor: '', name: z.name } : { vor: 'Baumhaus von', name: kind.figur?.name || kind.name });
const Roh = ({ html, kl = '', stil }) => <span class={'roh ' + kl} style={stil} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />;

// ---------- Pokal ----------
const PF = { 1: ['#ffc233', '#e09a12', '#fff0b8'], 2: ['#cdd3dc', '#9aa3b2', '#f6f8fb'], 3: ['#d9935c', '#b06a38', '#f7cba6'], 4: ['#8fd0a6', '#4f9f70', '#d8f3e0'] };
/** zahl = false: Stern statt Note (wenn die Eltern Noten ausgeschaltet haben) */
const Pokal = ({ n, g = 92, zahl = true }) => { const F = PF[n] || PF[4]; const y = n === 4 ? 66 : 35; return <svg class="pokal-b" width={g} height={g} viewBox="0 0 100 100" aria-hidden="true">{n === 4 ? <><path d="M34 8h32L56 46H44z" fill="#ff5a4f" /><path d="M46 8h8l-1 38h-6z" fill="#fff6e6" /><circle cx="50" cy="66" r="25" fill={F[0]} stroke={F[1]} stroke-width="5" /></> : <><path d="M22 20H8c0 22 8 34 24 36M78 20h14c0 22-8 34-24 36" fill="none" stroke={F[1]} stroke-width="7" /><path d="M20 10h60c0 34-8 56-30 56S20 44 20 10z" fill={F[0]} /><path d="M58 64c14-6 20-26 21-54H66c0 26-2 44-8 54z" fill={F[1]} opacity=".6" /><path d="M28 16c1 18 4 30 10 38" stroke={F[2]} stroke-width="6" stroke-linecap="round" fill="none" /><path d="M44 64h12v14H44z" fill={F[1]} /><path d="M30 78h40l4 14H26z" fill="#6b4a3a" /></>}{zahl ? <text x="50" y={y + 9} text-anchor="middle" font-size="25" font-weight="700" font-family="Grandstander" fill="#2b2140">{n}</text> : <path d={`M50 ${y - 13}l4 8.500 9 1.200-6.600 6.300 1.700 9-8.100-4.400-8.100 4.400 1.700-9-6.600-6.300 9-1.200z`} fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round" />}</svg>; };
const besteZuerst = kind => [...(kind.pokale || [])].filter(p => kapitel(p.kap)).sort((a, b) => a.note - b.note || b.t - a.t);
/** Fundstücke, zuletzt entdeckte zuerst. Der Stand merkt sich je Spiel nur die Zahl, darum reihum das jeweils neueste. */
function neueFunde(kind, n = 8) { const l = SPIELE.filter(s => s.funde?.length).map(s => ({ s, h: Math.min(s.funde.length, spielstand(kind, s.id).funde) })); const w = []; for (let r = 1; w.length < n && l.some(x => x.h >= r); r++) for (const x of l) if (x.h >= r && w.length < n) w.push(x.s.funde[x.h - r]); return w; }

// ---------- Pflege: füttern, kitzeln, schlafen. Ohne Pflicht: Die Figur ist nie traurig und hat nie Hunger. ----------
const LIEBLING = { fuchs: 'grapes', katze: 'fish', hase: 'carrot', eule: 'cookie', panda: 'herb', otter: 'fish', einhorn: 'red-apple', drache: 'hot-pepper' };
const ESSEN = { grapes: 'Trauben', fish: 'Fisch', carrot: 'Karotte', cookie: 'Keks', herb: 'Bambus und Kräuter', 'red-apple': 'Apfel', 'hot-pepper': 'Pfefferschote', strawberry: 'Erdbeere', banana: 'Banane', watermelon: 'Melone', pretzel: 'Breze', pancakes: 'Pfannkuchen' };
const teller = art => [...new Set([LIEBLING[art] || 'red-apple', 'strawberry', 'pretzel', 'banana', 'pancakes', 'watermelon'])].slice(0, 5);
const reihum = (l, r) => l[(r.current = (r.current ?? -1) + 1) % l.length];
function usePflege(kind) {
  const f = kind.figur || {}; const [st, sS] = useState('froh'); const [ort, sO] = useState('mitte'); const [n, sN] = useState(0); const [blase, sB] = useState(''); const [happen, sH] = useState(null); const [effekt, sE] = useState(''); const uhren = useRef([]), ruhe = useRef(0); const z = { k: useRef(), s: useRef(), i: useRef() };
  const spaeter = (fn, ms) => { uhren.current.push(setTimeout(fn, ms)); }; useEffect(() => () => { uhren.current.forEach(clearTimeout); clearTimeout(ruhe.current); }, []);
  const beruhige = ms => { clearTimeout(ruhe.current); ruhe.current = setTimeout(() => { sS('froh'); sB(''); sE(''); }, ms); };
  const sag = (t, ms = 2600) => { sB(t); if (autoAn()) sprich(t); beruhige(ms); }; const jubel = (t, ms = 2400) => { sS('jubel'); sN(x => x + 1); t ? sag(t, ms) : beruhige(ms); };
  const wecken = leise => { sO('mitte'); if (!leise) { klang('gut'); jubel('Guten Morgen!'); } };
  return {
    f, st, ort, n, blase, happen, effekt, sag, jubel, wecken, schlaeft: ort === 'bett',
    fuettern(w) { if (ort === 'bett') wecken(true); if (happen) return; sH({ w, i: n }); sS('oh'); sB(''); clearTimeout(ruhe.current); klang('wusch', { laut: .4 }); [560, 860, 1160].forEach((d, i) => spaeter(() => { klang('klick', { hoehe: -5 }); if (!i) sS('jubel'); }, d)); spaeter(() => { sH(null); sE(w === LIEBLING[f.art] ? 'herzen' : ''); klang(w === LIEBLING[f.art] ? 'jubel' : 'gut'); jubel(w === LIEBLING[f.art] ? 'Mein Lieblingsessen! Danke!' : reihum(['Mmh, lecker!', 'Das schmeckt gut!', 'Schmatz, schmatz!', 'Danke, das war fein!'], z.s)); }, 1420); },
    kitzeln() { if (ort === 'bett') return wecken(); sE('feder'); [0, 90, 180, 300, 390, 520].forEach((d, i) => spaeter(() => klang('sprung', { hoehe: 7 + (i % 4) * 2, laut: .5 }), d)); jubel(reihum(['Hihihi, das kitzelt!', 'Hahaha, nicht am Bauch!', 'Hihi, noch einmal!', 'Hahaha, meine Füße!'], z.k)); },
    schlafen() { if (ort === 'bett') return wecken(); sO('bett'); sS('schlaf'); sE(''); klang('schlaf'); sB(''); clearTimeout(ruhe.current); if (autoAn()) sprich(`Gute Nacht, ${f.name}!`); },
    sitzen(p, t) { if (ort === p) { sO('mitte'); klang('sprung'); return jubel('Hopp!', 1500); } sO(p); klang('sprung'); sag(t); },
  };
}

// ---------- Tippen im Raum ----------
const AUSBLICK = ['', 'Draußen ist September. Der Herbst fängt an.', 'Draußen ist Oktober. Die Blätter sind bunt.', 'Draußen ist November. Die Laternen leuchten.', 'Draußen ist Dezember. Bald ist Weihnachten!', 'Draußen ist Januar. Alles ist weiß.', 'Draußen ist Februar. Es ist Fasching!', 'Draußen ist März. Der Frühling kommt.', 'Draußen ist April. Die Bäume blühen.', 'Draußen blüht die Wiese. Der Sommer kommt.', 'Draußen ist Sommer. Die Sonne scheint.'];
const SATZ = {
  'm-tier-schnecke': 'Die Schnecke winkt mit den Fühlern.', 'm-tier-fisch': 'Blubb, blubb!', 'm-tier-hamster': 'Der Hamster rennt im Rad!', 'm-tier-schildkroete': 'Ganz langsam voran!', 'm-tier-sittich': 'Piep, piep! Guten Tag!', 'm-tier-aquarium': 'Hör mal, der Wasserfall rauscht!',
  'm-spiel-kloetze': 'Wir bauen einen Turm!', 'm-spiel-pferd': 'Hopp, hopp, hopp!', 'm-spiel-bahn': 'Tuff, tuff, die Eisenbahn!', 'm-spiel-murmel': 'Klick, klack, roll!', 'm-spiel-tipi': 'Hier kann man sich gut verstecken.',
  'm-pflanze-kaktus': 'Vorsicht, der piekst!', 'm-pflanze-sonne': 'Die Sonnenblume lacht.', 'm-pflanze-zitrone': 'Hm, das riecht nach Zitrone!',
  'm-draussen-vogelhaus': 'Piep! Da wohnt ein Küken.', 'm-draussen-windrad': 'Hui, der Wind dreht das Rad!', 'm-draussen-liege': 'Hier ist es gemütlich.', 'm-draussen-rutsche': 'Juhu, ab in den Garten!', 'm-draussen-reifen': 'Hui, ich schaukle!',
  'm-jahr-korb': 'Äpfel, Orangen und Bananen!', 'm-jahr-kuerbis': 'Buh! Hab keine Angst.', 'm-jahr-laterne': 'Ich geh mit meiner Laterne.', 'm-jahr-baum': 'Wie schön der Baum glitzert!', 'm-jahr-kugel': 'Schau, es schneit!', 'm-jahr-ballons': 'So viele bunte Ballons!', 'm-jahr-ostern': 'Bunte Eier am Strauch!', 'm-jahr-sand': 'Das ist unsere Ritterburg!',
  'm-sitz-schaukel': 'Hin und her, hin und her!', 'm-sitz-haengeei': 'Hui, das schwingt!', 'm-sitz-sack': 'Plumps! Schön weich.', 'm-sitz-sessel': 'Ah, wie bequem!', 'm-sitz-pilz': 'Ich sitze auf einem Pilz!', 'm-sitz-stumpf': 'Hier sitze ich gern.',
};
const RUF = { vogel: { geraeusch: 'vogel' }, wasser: { geraeusch: 'wasser' }, kuckuck: { noten: "g''4 e''2 g''4 e''2", instr: 'floete', tempo: 120 } };
const tonAn = () => stand().eltern.toene;
const ruf = r => { if (!r) klang('plopp'); else if (r === 'blubb') [0, 160, 340].forEach((d, i) => setTimeout(() => klang('plopp', { hoehe: i * 3 }), d)); else if (RUF[r]) { if (tonAn()) spiele(RUF[r]).catch(() => {}); } else klang(r); };

/** Ein Platz im Raum: Zeichnung, die auf Tippen reagiert */
function Ort({ o, e, n, id, c, tut, an, titel, aus, probe, spielt, kinder }) {
  const m = MOEBEL[id]; const v = m.gross || 1; const w = o.w * v, h = o.h * v; const x = Math.max(4, Math.min(o.x + (o.w - w) / 2, (o.W || 1e9) - w - 6)); const bett = n === 'bett';
  const html = useMemo(() => (bett ? '' : moebelSVG(id, { c })), [id, c?.h, c?.m, c?.name, c?.vor, c?.oben]); const hv = useMemo(() => (bett ? [moebelSVG(id, { teil: 'h' }), moebelSVG(id, { teil: 'v' })] : null), [id]);
  return <button type="button" class={`ort o-${n} ${tut ? 'tut' : ''} ${aus ? 'aus' : ''} ${probe ? 'probe' : ''} ${spielt ? 'spielt' : ''}`} style={{ left: x * e + 'px', top: (o.y + o.h - h) * e + 'px', width: w * e + 'px', height: h * e + 'px', zIndex: o.z }} aria-label={titel || m.n} onClick={an}><span class="ort-i" key={tut || 0}>{bett ? <><Roh html={hv[0]} />{kinder}<Roh html={hv[1]} kl="vorn" /></> : <Roh html={html} />}</span></button>;
}

export function Haus({ geh, kind, tab: t0 }) {
  const S = useStand(); const z = zimmerVon(kind); const f = kind.figur || { art: 'fuchs', name: 'Flitzi', an: [] }; const P = usePflege(kind);
  const [blatt, sBl] = useState({ schrank: 'kleider', moebel: 'moebel', regal: 'schaetze', album: 'schaetze', pokale: 'schaetze', torten: 'schaetze' }[t0] || null); const [fachK, sFk] = useState('kopf'); const [platz, sPl] = useState('bett'); const [sch, sSch] = useState({ regal: 'regal', album: 'album', torten: 'torten' }[t0] || 'pokale'); const [probe, sPr] = useState(null);
  const [buehne, sBu] = useState(false); const [urk, sUr] = useState(null); const [fern, sFe] = useState(false); const [namen, sNa] = useState(false); const [teller_, sTe] = useState(false); const [neu, sNe] = useState(0); const [tut, sTu] = useState({}); const [lied, sLi] = useState(false); const [zeit, sZe] = useState(jetzt()); const musik = useRef(null); const laeuft = useRef(false); const figEl = useRef(null);
  const feld = useRef(null); const [mass, sMa] = useState([innerWidth, innerHeight - 68]); useLayoutEffect(() => { const el = feld.current; if (!el) return; const m = () => sMa(a => { const w = el.clientWidth, h = el.clientHeight; return w && h && (a[0] !== w || a[1] !== h) ? [w, h] : a; }); m(); if (!globalThis.ResizeObserver) { addEventListener('resize', m); return () => removeEventListener('resize', m); } const ro = new ResizeObserver(m); ro.observe(el); return () => ro.disconnect(); }, []);
  useEffect(() => { const t = setInterval(() => sZe(jetzt()), 15000); return () => { clearInterval(t); musik.current?.stopp?.(.3); stoppMelodie(); }; }, []);
  useEffect(() => { if (!neu) return; const t = setTimeout(() => sNe(0), 3600); return () => clearTimeout(t); }, [neu]);
  const [w, h] = mass; const plan = useMemo(() => raumPlan(w, h, w <= 700 ? 84 : h < 420 ? 74 : 104), [w, h]); const quer = w > h && w >= 700; const std = zeit.getHours(), abend = std >= 17 || std < 6; const b = etappe().b; const wunsch = ware(kind.wunsch); const offen = wunsch && !(kind.besitz || []).includes(wunsch.id) ? wunsch : null; const hN = hausName(kind, z);
  const pw = probe && ware(probe); const zeig = { ...z, ...(pw?.art === 'moebel' ? { [pw.platz]: probe } : {}) }; const anf = f.an || []; const figur = { ...f, an: pw?.art === 'kleid' ? [...anf.filter(x => DINGE[x]?.[1] !== pw.platz), probe] : anf };
  useSag(blatt ? '' : `Das Baumhaus von ${f.name}. ${offen && kind.sterne >= offen.preis ? `Du hast genug Sterne für dein Wunschding: ${offen.n}!` : 'Tippe auf die Dinge im Zimmer. Probier alles aus!'}`, true, 600);
  const auf = (wo, sprech) => { klang('auf'); sTe(false); sPr(null); sBl(wo); if (P.schlaeft) P.wecken(true); if (sprech && autoAn()) sprich(sprech); }; const zu = () => { klang('zu'); sBl(null); sPr(null); };
  const tue = n => sTu(x => ({ ...x, [n]: (x[n] || 0) + 1 })); useEffect(() => { if (!Object.keys(tut).length) return; const t = setTimeout(() => sTu({}), 4200); return () => clearTimeout(t); }, [tut]);
  const licht = !!z.licht && !P.schlaeft;
  const spielMusik = m => { if (lied) { musik.current?.stopp?.(.4); musik.current = null; stoppMelodie(); sLi(false); return; } if (!tonAn()) { P.jubel('Der Ton ist gerade aus. Ich tanze trotzdem!'); return; } sLi(true); P.jubel(m.stueck ? 'Tanz mit mir!' : 'La, la, la!', 5200); if (m.stueck) musik.current = musikstueck('hopser', { laut: .9, runden: 1, fertig: () => sLi(false) }); else spiele(m.lied).catch(() => {}).then(() => sLi(false)); };
  const rutsche = () => { const el = figEl.current; P.jubel(SATZ['m-draussen-rutsche'], 4200); klang('wusch'); if (!el?.animate || ruhig() || laeuft.current) return; laeuft.current = true; const o = plan.orte.draussen, e = plan.e, F = plan.figur; const pt = (x, y, s, o1 = 1, at) => ({ offset: at, opacity: o1, transform: `translate(${(o.x + x / 300 * o.w - F.x) * e}px,${(o.y + y / 480 * o.h - F.y) * e}px) scale(${s})` }); const a = el.animate([{ offset: 0, transform: 'none' }, pt(76, 470, .5, 1, .16), pt(76, 274, .36, 1, .34), pt(122, 276, .36, 1, .4), pt(172, 372, .36, 1, .5), pt(214, 436, .36, 1, .57), pt(300, 462, .36, 1, .64), pt(380, 470, .36, 0, .68), { offset: .7, opacity: 0, transform: 'translate(0,0) scale(.6)' }, { offset: .8, opacity: 1, transform: 'translate(0,-40px) scale(1)' }, { offset: 1, opacity: 1, transform: 'none' }], { duration: 4200, easing: 'ease-in-out' }); a.onfinish = a.oncancel = () => { laeuft.current = false; }; };
  const tippe = n => {
    const m = MOEBEL[z[n]]; tue(n); if (P.schlaeft && n !== 'bett' && n !== 'lampe') P.wecken(true);
    if (n === 'bett') return P.schlafen();
    if (n === 'lampe') { klang('schalter'); if (P.schlaeft) return; const l = z.licht ? 0 : 1; setze(kind.id, x => { x.licht = l; }); return P.sag(l ? 'Licht an!' : 'Licht aus. Wie gemütlich!', 1900); }
    if (n === 'sitz' || m.id === 'm-draussen-reifen') return P.sitzen(n, SATZ[m.id]);
    if (n === 'musik') return spielMusik(m);
    if (n === 'uhr') { const q = jetzt(), mi = q.getMinutes(); ruf(m.ruf || 'gong'); return setTimeout(() => P.sag(`Es ist ${q.getHours()} Uhr${mi ? ' ' + mi : ''}.`, 3400), m.ruf ? 900 : 200); }
    if (n === 'fenster') { klang('wusch', { laut: .5 }); return P.sag(abend ? 'Guten Abend! Draußen funkeln die Sterne.' : AUSBLICK[b], 3600); }
    if (n === 'teppich') { klang('sprung'); return P.jubel('Hüpf, hüpf, hüpf!'); }
    if (n === 'pflanze') { klang('plopp'); return P.sag(SATZ[m.id] || 'Pitsch, patsch, frisch gegossen!'); }
    if (n === 'schild') { if (buehne) { klang('glitzer'); return P.jubel(`Willkommen! ${hN.vor ? hN.vor + ' ' : ''}${hN.name}!`); } klang('klick'); return sNa(true); }
    if (m.id === 'm-draussen-teleskop') { klang('auf'); return sFe(true); }
    if (m.id === 'm-draussen-rutsche') return rutsche();
    ruf(m.ruf || (n === 'jahr' ? 'glitzer' : n === 'spiel' ? 'sprung' : '')); P.jubel(SATZ[m.id] || gross(der(m)) + '!', 3000);
  };
  const waehle = id => { const m = ware(id); const hat = !m.preis || (kind.besitz || []).includes(id); if (P.schlaeft) P.wecken(true);
    if (hat) { sPr(null); klang('plopp'); if (m.art === 'moebel') { setze(kind.id, x => { x[m.platz] = id; }); P.jubel('', 1500); if (autoAn()) sprich(m.n); } else { const an = !anf.includes(id); aender(kind.id, k => { const l = k.figur.an || []; k.figur.an = an ? [...l.filter(x => DINGE[x]?.[1] !== m.platz), id] : l.filter(x => x !== id); }); P.jubel('', 1500); if (autoAn()) sprich(an ? m.n : m.n + ' ausgezogen'); } return; }
    klang('klick'); if (probe === id) return sPr(null); sPr(id); if (autoAn()) sprich(kind.sterne >= m.preis ? `${m.n}. Das kostet ${m.preis} Sterne. Du hast genug! Tippe auf den grünen Knopf, dann gehört es dir.` : `${m.n}. Das kostet ${m.preis} Sterne. Es fehlen noch ${m.preis - kind.sterne}. Tippe auf das Herz, dann merken wir es uns.`); };
  const kaufe = () => { const m = ware(probe); let ok = false; aender(kind.id, k => { k.besitz ??= []; if (k.besitz.includes(m.id) || k.sterne < m.preis) return; ok = true; k.sterne -= m.preis; k.besitz.push(m.id); if (k.wunsch === m.id) k.wunsch = null; if (m.art === 'moebel') k.zimmer = { ...(k.zimmer || {}), [m.platz]: m.id }; else k.figur.an = [...(k.figur.an || []).filter(x => DINGE[x]?.[1] !== m.platz), m.id]; }); if (!ok) return; klang('fanfare'); sPr(null); sNe(Date.now()); if (m.art === 'moebel') tue(m.platz); P.jubel(m.viele ? `Juhu! Die ${m.n} gehören jetzt dir!` : m.a ? `Juhu! ${gross(der(m))} gehört jetzt dir!` : `Juhu! ${m.n}! Das steht mir gut!`, 3200); };
  const merke = id => { const an = kind.wunsch !== id; klang(an ? 'stern' : 'klick'); aender(kind.id, k => { k.wunsch = an ? id : null; }); if (autoAn()) sprich(an ? 'Gemerkt! Beim Üben kommen neue Sterne dazu.' : 'Nicht mehr gemerkt.'); };
  const zumWunsch = () => { const m = offen; if (!m) return; if (probe === m.id) return; klang('auf'); sBl(m.art === 'moebel' ? 'moebel' : 'kleider'); if (m.art === 'moebel') sPl(m.platz); else sFk(m.platz); waehle(m.id); };

  // Kamera: Mit offenem Blatt rückt der Platz, um den es geht, in den freien Teil
  const bw = Math.min(470, Math.max(340, w * .39)), bh = Math.round(blatt === 'schaetze' ? h * .66 : Math.min(470, Math.max(296, h * .46))); const frei = blatt ? (quer ? [w - bw, h] : [w, h - bh]) : [w, h]; const wo = P.ort in plan.orte ? P.ort : 'mitte';
  const kamera = (() => { if (!blatt) return 'none'; const e = plan.e, F = plan.figur; const raumweit = blatt === 'schaetze' || platz === 'wand'; const B = blatt === 'kleider' ? { x: F.x - F.h * .37, y: F.y - F.h * 1.03, w: F.h * .74, h: F.h * 1.06 } : raumweit ? { x: 0, y: plan.fy * .1, w: plan.W, h: plan.fy * .8 } : platz === 'boden' ? { x: 0, y: plan.fy, w: plan.W, h: plan.H - plan.fy } : plan.orte[platz]; const q = raumweit || platz === 'boden' && blatt === 'moebel' ? 1 : Math.max(1, Math.min(1.5, frei[0] / (B.w * e * 1.35), frei[1] / (B.h * e * 1.16))); const kl = (v, a) => Math.min(0, Math.max(a, v)); return `translate(${Math.round(kl(frei[0] / 2 - (B.x + B.w / 2) * e * q, frei[0] - w * q))}px,${Math.round(kl(frei[1] / 2 - (B.y + B.h / 2) * e * q, frei[1] - h * q))}px) scale(${q.toFixed(3)})`; })();
  const c = { h: std, m: zeit.getMinutes(), ...hN }; const pokale = besteZuerst(kind); const oeffneUrkunde = i => { klang('auf'); sUr(i); };
  return <main class={`haus hs ${buehne ? 'hs-schau' : ''} ${blatt ? 'hs-offen' : ''} ${quer ? 'hs-quer' : 'hs-hoch'}`} style={{ '--bw': bw + 'px', '--bh': bh + 'px' }}>
    {!buehne && <header class="leiste hs-leiste"><Rund n="zurueck" titel="Zurück" an={() => (blatt ? zu() : geh('weg'))} /><span class="leiste-t">Baumhaus</span><button type="button" class="hs-frei" onClick={() => { klang('trommel'); setTimeout(() => klang('fanfare'), 700); sBl(null); sPr(null); sTe(false); sBu(true); if (autoAn()) sprich('Bühne frei!'); }}><Bild n="performing-arts" g={34} /><span>Bühne frei</span></button><Schatz kind={kind} geh={geh} /></header>}
    <section class="hs-feld" ref={feld}>
      <div class="hs-blick" onScroll={e => e.currentTarget.scrollTo(0, 0)}><div class="hs-raum" style={{ width: w + 'px', height: h + 'px', transform: kamera }}>
        <Kulisse plan={plan} wand={zeig.wand} boden={zeig.boden} b={b} abend={abend} />
        {ETAPPEN[b - 1].extra.includes('schnee') && <Schnee plan={plan} />}
        {Object.keys(PLAETZE).filter(n => plan.orte[n]).map(n => { const o = { ...plan.orte[n], W: plan.W }; const id = zeig[n]; const m = MOEBEL[id]; const c1 = n === 'uhr' ? c : n === 'schild' ? { ...c, oben: plan.art === 'quer' ? 80 : 16 } : n === 'draussen' ? { oben: Math.max(0, (o.y - plan.oy) / (o.w / 300) + (plan.oy ? -6 : 20)) } : undefined;
          return <Ort key={n} n={n} o={o} e={plan.e} id={id} c={c1} tut={tut[n]} aus={!licht && !['uhr', 'schild'].includes(n)} probe={probe === id} spielt={n === 'musik' && lied} titel={n === 'bett' ? (P.schlaeft ? `${f.name} wecken` : `${m.n}: schlafen legen`) : n === 'schild' ? `Schild: ${hN.vor} ${hN.name}` : m.n} an={() => tippe(n)} kinder={n === 'bett' && P.schlaeft && <span class="bett-kopf" style={{ left: m.kopf[0] / 4.4 + '%', top: m.kopf[1] / 2.9 + '%', width: m.kopf[2] / 4.4 + '%', '--r': m.kopf[3] + 'deg' }}><Figur f={{ art: f.art, an: anf.filter(x => DINGE[x]?.[1] === 'kopf' && x !== 'raumhelm') }} kopf stimmung="schlaf" /><Zzz /></span>} />; })}
        <Verdientes plan={plan} kind={kind} S={S} z={z} pokale={pokale} an={n => { if (n === 'brett') { if (pokale.length) return oeffneUrkunde(0); klang('klick'); return P.sag('Hier stehen bald deine Pokale. In jedem Kapitel deiner Klasse kannst du einen holen.', 4200); } if (buehne) { klang('glitzer'); return P.jubel(n === 'regal' ? 'Das sind unsere Fundstücke!' : n === 'poster' ? 'Das sind unsere schönsten Sticker!' : 'Mmh, unsere Torten!'); } sSch({ regal: 'regal', poster: 'album', fotos: 'torten' }[n]); auf('schaetze', { regal: 'Deine Fundstücke aus den Spielen.', poster: 'Deine Sticker. Such dir drei aus, die an der Wand hängen.', fotos: 'Deine Torten aus der Tortenwerkstatt.' }[n]); }} />
        <Spielfigur P={P} plan={plan} wo={wo} id={wo === 'mitte' ? null : zeig[wo]} figur={figur} el={figEl} lied={lied} frei={blatt === 'moebel' ? platz : null} still={!!blatt} />
        <div class="hs-dunkel" style={{ opacity: P.schlaeft ? .56 : licht ? (abend ? .1 : 0) : abend ? .46 : .24 }} />
        <div class={'hs-schein ' + (licht ? 'an' : '')} style={{ left: (plan.orte.lampe.x + plan.orte.lampe.w / 2) * plan.e + 'px', top: (plan.orte.lampe.y + plan.orte.lampe.h * .55) * plan.e + 'px', width: plan.W * .7 * plan.e + 'px', height: plan.W * .7 * plan.e + 'px', '--an': abend ? .8 : .3 }} />
        {P.schlaeft && <div class="hs-traum" aria-hidden="true">{[[12, 14], [27, 7], [40, 19], [55, 8], [66, 22], [79, 12], [90, 26], [20, 30], [73, 34]].map(([x, y], i) => <i key={i} style={{ left: x + '%', top: y + '%', '--d': i * .4 + 's' }}><Stern g={i % 3 ? 18 : 26} /></i>)}</div>}
      </div></div>
      {blatt && P.blase && <span class="hs-blase oben" key={P.blase} style={{ left: frei[0] / 2 + 'px' }}>{P.blase}</span>}
      {offen && !buehne && !(blatt && !quer) && <Wunschpille m={offen} kind={kind} an={zumWunsch} />}
      {buehne && <Buehne hN={hN} zu={() => { klang('klick'); sBu(false); }} pokale={pokale.length} urkunden={() => oeffneUrkunde(0)} />}
      {!blatt && !buehne && <>{teller_ && <div class="hs-teller" role="group" aria-label="Essen">{teller(f.art).map((x, i) => <button type="button" key={x} style={{ '--i': i }} aria-label={ESSEN[x]} onClick={() => P.fuettern(x)}><Bild n={x} g={54} /></button>)}</div>}
        <nav class="hs-dock" aria-label="Baumhaus">{[['couch-and-lamp', 'Möbel', () => auf('moebel', 'Hier richtest du das Baumhaus ein. Tippe auf ein Ding, dann siehst du es im Zimmer.')], ['t-shirt', 'Kleider', () => auf('kleider', `Hier ziehst du ${f.name} an.`)], ['trophy', 'Schätze', () => { sSch('pokale'); auf('schaetze', pokale.length ? 'Hier sind deine Pokale, Sticker und Fundstücke.' : T_POKAL); }], null, [LIEBLING[f.art] || 'red-apple', 'Füttern', () => { klang('klick'); if (P.schlaeft) P.wecken(true); if (!teller_ && autoAn()) sprich(`Was soll ${f.name} essen?`); sTe(!teller_); }, teller_], ['feather', 'Kitzeln', () => { sTe(false); P.kitzeln(); }], P.schlaeft ? ['sun', 'Wecken', () => P.wecken(), true] : ['crescent-moon', 'Schlafen', () => { sTe(false); P.schlafen(); }]].map((x, i) => (x ? <button type="button" key={x[1]} class={(i < 3 ? 'haupt ' : '') + (x[3] ? 'an' : '')} onClick={x[2]}><Bild n={x[0]} g={38} /><span>{x[1]}</span></button> : <i key="t" aria-hidden="true" />))}</nav></>}
      {blatt && <section class={'hs-blatt ' + (pw && blatt !== 'schaetze' ? 'kauft' : '')} aria-label={{ moebel: 'Möbel', kleider: 'Kleider', schaetze: 'Schätze' }[blatt]}>
        <div class="hs-reiter" role="tablist">{[['moebel', 'Möbel', 'couch-and-lamp'], ['kleider', 'Kleider', 't-shirt'], ['schaetze', 'Schätze', 'trophy']].map(([k, n, bi]) => <button type="button" role="tab" key={k} aria-selected={blatt === k} class={blatt === k ? 'an' : ''} onClick={() => { klang('klick'); sPr(null); sBl(k); if (autoAn()) sprich(n); }}><Bild n={bi} g={30} />{n}</button>)}<Rund n="haken" titel="Fertig" kl="hs-fertig" an={zu} /></div>
        {blatt === 'moebel' && <Moebelwahl kind={kind} z={z} platz={platz} sPlatz={p => { klang('klick'); sPr(null); sPl(p); if (autoAn()) sprich(PLAETZE[p].n); }} waehle={waehle} probe={probe} b={b} quer={quer} c={c} />}
        {blatt === 'kleider' && <Kleiderwahl kind={kind} f={f} fach={fachK} sFach={p => { klang('klick'); sPr(null); sFk(p); if (autoAn()) sprich(KLEIDER[p]); }} waehle={waehle} probe={probe} geh={geh} />}
        {blatt === 'schaetze' && <Schaetze kind={kind} S={S} geh={geh} z={z} teil={sch} sTeil={sSch} urkunde={i => oeffneUrkunde(i)} pokale={pokale} />}
        {pw && blatt !== 'schaetze' && <Kaufleiste m={pw} kind={kind} kaufe={kaufe} merke={() => merke(pw.id)} zu={() => { klang('klick'); sPr(null); }} />}
      </section>}
    </section>
    {neu > 0 && <Konfetti n={46} />}
    {urk !== null && pokale[urk] && <Urkunde kind={kind} S={S} l={pokale} i={urk} sI={sUr} zu={() => { klang('zu'); sUr(null); }} />}
    {fern && <Fernrohr zu={() => { klang('zu'); sFe(false); }} />}
    {namen && <Namenswahl kind={kind} z={z} zu={() => sNa(false)} />}
  </main>;
}

// ---------- Raum ----------
function Kulisse({ plan, wand, boden, b, abend }) {
  const url = useMemo(() => 'data:image/svg+xml,' + encodeURIComponent(landschaft(b, { ruhig: true })), [b]);
  const html = useMemo(() => raumBild(plan, { wand, boden, aussicht: url, baum: ETAPPEN[b - 1].baum, abend }), [plan, wand, boden, url, abend]); return <div class="hs-kulisse" aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />;
}
/** Schneeflocken nur vor Fenster und Terrasse: wenige, reine Verschiebungen */
function Schnee({ plan }) {
  if (ruhig()) return null; const e = plan.e, f = plan.orte.fenster, z = f.w / 420; const T = [[f.x + 46 * z, f.y + 60 * z, 328 * z, 258 * z, 7], [plan.ox + 22, plan.oy ? plan.oy + 40 : 34, plan.W - plan.ox - 22, plan.fy - (plan.oy ? plan.oy + 40 : 34) - 118, 8]];
  return <>{T.map(([x, y, w, h, n], j) => <div key={j} class="hs-schnee" aria-hidden="true" style={{ left: x * e + 'px', top: y * e + 'px', width: w * e + 'px', height: h * e + 'px', '--h': h * e + 'px' }}>{Array.from({ length: n }, (_, i) => <i key={i} style={{ left: (i * 61 + 9) % 100 + '%', '--d': -(i * 1.7) + 's', '--t': 6 + (i * 1.3) % 4 + 's', '--g': 4 + i % 3 * 2 + 'px' }} />)}</div>)}</>;
}
const Zzz = () => <span class="zzz" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></span>;
function Spielfigur({ P, plan, wo, id, figur, el, lied, frei, still }) {
  const F = plan.figur, e = plan.e; let x = F.x, y = F.y, h = F.h, zi = F.z; const sitz = id && MOEBEL[id].sitz;
  if (sitz) { const o = plan.orte[wo]; const [, kh] = PLAETZE[wo].k; x = o.x + o.w / 2; y = o.y + o.h * (1 - (sitz - 14) / kh); h = F.h * (wo === 'draussen' ? .52 : .7); zi = o.z + 1; if (wo === 'draussen') y = o.y + o.h * .845; }
  const o1 = frei && !sitz && plan.orte[frei]; if (o1 && frei !== 'teppich') { const b = h * .37, ue = Math.min(x + b, o1.x + o1.w) - Math.max(x - b, o1.x); if (ue > 0 && Math.min(y, o1.y + o1.h) - Math.max(y - h, o1.y) > o1.h * .3) x += (o1.x + o1.w / 2 < x ? 1 : -1) * (ue + 6); } // beim Aussuchen tritt die Figur zur Seite
  const schw = { 'm-sitz-schaukel': 'wippt', 'm-sitz-haengeei': 'schwingt', 'm-draussen-reifen': 'schwingt weit' }[id] || '';
  return <><button type="button" ref={el} class={`hs-figur ${P.schlaeft ? 'weg' : ''}`} style={{ width: h * .741 * e + 'px', height: h * e + 'px', transform: 'none', left: (x - h * .3705) * e + 'px', top: (y - h) * e + 'px', zIndex: zi }} onClick={P.kitzeln} aria-label={(figur.name || 'Figur') + ' kitzeln'} tabIndex={P.schlaeft ? -1 : 0}><span class={'hs-fi ' + schw + (lied ? ' tanzt' : '')}><Figur key={P.n} f={figur} stimmung={P.st === 'schlaf' ? 'froh' : P.st} /></span>
      {P.happen && <span class="hs-happen" key={P.happen.w + P.happen.i}><Bild n={P.happen.w} /></span>}{P.effekt === 'feder' && <span class="hs-feder" key={'f' + P.n}><Bild n="feather" /></span>}{P.effekt === 'herzen' && <span class="hs-herzen" key={'h' + P.n}>{[0, 1, 2, 3, 4].map(i => <i key={i} style={{ '--i': i }}><Bild n="red-heart" /></i>)}</span>}</button>
    {P.blase && !P.schlaeft && !still && <span class="hs-blase" key={P.blase} style={{ left: Math.max(130, Math.min(plan.W * e - 130, x * e)) + 'px', top: (y - h * .99) * e + 'px' }}>{P.blase}</span>}</>;
}
/** Kinderbilder als erste Poster, solange noch keine Sticker ausgesucht sind */
const KRITZEL = ['<rect width="100" height="100" fill="#fff8e8"/><circle cx="76" cy="24" r="12" fill="#ffc233"/><path d="M76 5v5M95 24h-5M89 11l-4 4M57 24h5M63 11l4 4" stroke="#ffc233" stroke-width="4" stroke-linecap="round"/><path d="M0 74q26 -12 50 0t50 0v26H0z" fill="#8fd48a"/><path d="M24 76V52l18 -16 18 16v24z" fill="#ff8a7c"/><path d="M20 54l22 -20 22 20" stroke="#d13b38" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 76V62h12v14z" fill="#8a5a3b"/>', '<rect width="100" height="100" fill="#e9f6ff"/><path d="M12 82a38 38 0 0 1 76 0" stroke="#ff7a6e" stroke-width="9" fill="none"/><path d="M22 82a28 28 0 0 1 56 0" stroke="#ffc233" stroke-width="9" fill="none"/><path d="M32 82a18 18 0 0 1 36 0" stroke="#5bb85a" stroke-width="9" fill="none"/><path d="M41 82a9 9 0 0 1 18 0" stroke="#4f7fd9" stroke-width="8" fill="none"/><path d="M4 88q8 -12 18 -6q10 -4 14 6zM64 88q6 -12 16 -6q12 -6 16 6z" fill="#fff"/><circle cx="24" cy="24" r="3" fill="#8f9fd0"/><path d="M60 22q6 -8 11 0q6 -8 11 0" stroke="#6a5d7b" stroke-width="3.500" fill="none" stroke-linecap="round"/>', '<rect width="100" height="100" fill="#fff0f5"/><path d="M50 84C10 58 18 24 36 26q11 1 14 13q3 -12 14 -13C82 24 90 58 50 84z" fill="#ff6f91"/><path d="M30 38q-4 10 4 20" stroke="#ffc2d2" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M14 16l3 6 6 1 -5 4 1 7 -5 -4 -6 4 1 -7 -4 -4 6 -1zM84 74l3 6 6 1 -5 4 1 7 -5 -4 -6 4 1 -7 -4 -4 6 -1z" fill="#ffc233"/>'];
/** Was das Kind verdient hat: Pokalbrett, Fundregal, Sticker als Poster, Tortenbilder */
function Verdientes({ plan, kind, S, z, pokale, an }) {
  const e = plan.e; const stil = n => { const o = plan.orte[n]; return { left: o.x * e + 'px', top: o.y * e + 'px', width: o.w * e + 'px', height: o.h * e + 'px', zIndex: 2 }; }; const sechs = pokale.slice(0, 6); const funde = neueFunde(kind, 8); const torten = (kind.andenken || []).filter(a => a?.b).slice(0, 3); const [bs, rs] = useMemo(() => [brettSVG(), regalSVG()], []); const g = plan.orte.poster.w * e;
  return <>
    <button type="button" class="ort v-brett" style={stil('brett')} aria-label={sechs.length ? `Pokalbrett mit ${sechs.length} Pokalen` : 'Pokalbrett, noch leer'} onClick={() => an('brett')}><Roh html={bs} /><span class="vb-reihe">{sechs.map(p => <Pokal key={p.t} n={p.note} zahl={noteAn(S, kind, kapitel(p.kap))} g="100%" />)}{Array.from({ length: Math.max(0, 3 - sechs.length) }, (_, i) => <svg key={i} class="vb-platz" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 10h60c0 34-8 56-30 56S20 44 20 10zM44 64h12v14H44zM30 78h40l4 14H26z" fill="#6b3f22" opacity=".2" /></svg>)}</span></button>
    <button type="button" class="ort v-regal" style={stil('regal')} aria-label={`Regal mit ${funde.length} Fundstücken`} onClick={() => an('regal')}><Roh html={rs} /><span class="vr-fach">{Array.from({ length: 8 }, (_, i) => (funde[i] ? <Bild key={i} n={funde[i][0]} /> : <i key={i} />))}</span>{funde.length < 5 && <svg class="vr-start" viewBox="0 0 250 210" aria-hidden="true">{!funde.length && <>{[['#ff5a4f', 26, 50], ['#4f7fd9', 42, 44], ['#ffc233', 58, 52], ['#5bb85a', 74, 46]].map(([c, x, h]) => <rect key={x} x={x} y={106 - h} width="14" height={h} rx="3" fill={c} />)}<path d="M150 106c-14-10-14-30 4-32 18 2 18 22 4 32z" fill="#22a0ad" /><path d="M146 72c-4-14 4-22 8-24 6 4 10 12 4 24" fill="#5bb85a" /><circle cx="206" cy="90" r="16" fill="#9470d8" /><path d="M196 86q10 8 20 0" stroke="#c9b0f3" stroke-width="4" fill="none" /></>}<path d="M34 190v-30h40v30z" fill="#cf9156" /><path d="M34 168h40" stroke="#efc18a" stroke-width="5" /><circle cx="112" cy="176" r="14" fill="#f58a3c" /><path d="M140 190l12-34 12 34z" fill="#dc4c85" />{[['#dc4c85', 184, 48], ['#22a0ad', 200, 42], ['#ffc233', 216, 50]].map(([c, x, h]) => <rect key={x} x={x} y={190 - h} width="13" height={h} rx="3" fill={c} />)}</svg>}</button>
    <button type="button" class="ort v-poster" style={stil('poster')} aria-label="Poster an der Wand" onClick={() => an('poster')}>{[0, 1, 2].map(i => { const k = z.poster[i] && kapitel(z.poster[i]); return <span class="vp" key={i} style={{ '--r': [-4, 2, 5][i] + 'deg', '--a': k ? FAECHER[k.fach].hell : '#fff' }}>{k ? <Bild n={stickerBild(k.id, FAECHER[k.fach].bild)} g={g * .2} /> : <svg viewBox="0 0 100 100" aria-hidden="true" dangerouslySetInnerHTML={{ __html: KRITZEL[i] }} />}</span>; })}</button>
    <button type="button" class="ort v-fotos" style={stil('fotos')} aria-label={torten.length ? 'Bilder deiner Torten' : 'Platz für Tortenbilder'} onClick={() => an('fotos')}>{[0, 1, 2].map(i => <span class="vf" key={i} style={{ '--r': [2, -2, 1][i] + 'deg' }}>{torten[i] ? <img src={torten[i].b} alt="" draggable={false} /> : <Bild n={['birthday-cake', 'cupcake', 'shortcake'][i]} g={g * .15} kl="blass" />}</span>)}</button></>;
}
function Wunschpille({ m, kind, an }) { const q = Math.min(1, kind.sterne / m.preis); const da = q >= 1; return <button type="button" class={'hs-pille ' + (da ? 'da' : '')} onClick={an} aria-label={da ? `${m.n}: genug Sterne` : `${m.n}: es fehlen noch ${m.preis - kind.sterne} Sterne`}><Ware m={m} f={kind.figur} /><span><b>{da ? 'Geschafft!' : <>noch {m.preis - kind.sterne}<Stern g={18} /></>}</b><span class="balken"><i style={{ width: q * 100 + '%' }} /></span></span></button>; }
/** Bild einer Ware: Möbel oder Kleidungsstück an der eigenen Figur */
function Ware({ m, f, c }) { const html = useMemo(() => (m.art === 'kleid' ? '' : moebelSVG(m.id, { c: c || { h: 10, m: 10, name: f?.name || '', vor: '' } })), [m.id, f?.name]); return m.art === 'kleid' ? <span class="ware kleid"><Figur f={{ art: f?.art, an: [m.id] }} kopf={m.platz === 'kopf' || m.platz === 'augen'} /></span> : <span class={`ware w-${m.platz}`}><Roh html={html} /></span>; }

// ---------- Auswahl ----------
function Karte({ m, kind, f, c, an, gewaehlt, waehle, passt, text }) {
  const hat = !m.preis || (kind.besitz || []).includes(m.id); const q = Math.min(1, kind.sterne / (m.preis || 1));
  return <button type="button" class={`hk ${hat ? 'hat' : ''} ${an ? 'an' : ''} ${gewaehlt ? 'gew' : ''}`} aria-pressed={an} onClick={() => waehle(m.id)} aria-label={hat ? `${m.n}, ${an ? text[0] : text[1]}` : `${m.n}, ${m.preis} Sterne`}>{passt && <em class="hk-jetzt">passt jetzt</em>}{kind.wunsch === m.id && !hat && <span class="hk-herz"><Bild n="red-heart" g={24} /></span>}<Ware m={m} f={f} c={c} /><b>{m.n}</b>{hat ? <small class={an ? 'da' : ''}>{an && <Z n="haken" g={16} d={4} />}{an ? text[0] : text[1]}</small> : <><small class="hk-preis"><Stern g={20} />{m.preis}</small><span class={'balken ' + (q >= 1 ? 'voll' : '')}><i style={{ width: q * 100 + '%' }} /></span></>}</button>;
}
function useRolle(dep) { const r = useRef(null); useEffect(() => { const l = r.current, a = l?.querySelector('.an'); if (a) l.scrollLeft = a.offsetLeft - (l.clientWidth - a.offsetWidth) / 2; }, [dep]); return r; }
function Moebelwahl({ kind, z, platz, sPlatz, waehle, probe, b, c }) {
  const r = useRolle(platz); const liste = Object.values(PLAETZE[platz].d).sort((x, y) => x.preis - y.preis); const oben = useRef(null); useEffect(() => { oben.current?.scrollTo?.(0, 0); }, [platz]);
  return <><div class="hs-plaetze" ref={r} role="tablist" aria-label="Plätze">{Object.entries(PLAETZE).map(([p, P]) => <button type="button" role="tab" key={p} aria-selected={p === platz} class={p === platz ? 'an' : ''} onClick={() => sPlatz(p)}><Ware m={{ ...MOEBEL[z[p]], art: 'moebel' }} c={c} /><small>{P.n}</small></button>)}</div>
    <div class="hs-karten" ref={oben}>{liste.map(m => <Karte key={m.id} m={{ ...m, art: 'moebel' }} kind={kind} c={c} an={z[platz] === m.id} gewaehlt={probe === m.id} waehle={waehle} passt={m.zeit?.includes(b)} text={['im Zimmer', 'aufstellen']} />)}</div></>;
}
function Kleiderwahl({ kind, f, fach, sFach, waehle, probe, geh }) {
  const an = f.an || []; const liste = Object.entries(DINGE).filter(([, d]) => d[1] === fach).sort((a, b) => a[1][2] - b[1][2]).map(([id]) => ware(id)); const bei = { kopf: 'krone', augen: 'brille', hals: 'schal', ruecken: 'fluegel' }; const oben = useRef(null); useEffect(() => { oben.current?.scrollTo?.(0, 0); }, [fach]);
  return <><div class="hs-plaetze kleider" role="tablist" aria-label="Kleidung">{Object.entries(KLEIDER).map(([p, n]) => <button type="button" role="tab" key={p} aria-selected={p === fach} class={p === fach ? 'an' : ''} onClick={() => sFach(p)}><Ware m={ware(an.find(x => DINGE[x]?.[1] === p) || bei[p])} f={f} /><small>{n}</small></button>)}<button type="button" class="tier" onClick={() => { klang('klick'); geh('figur'); }}><span class="ware"><Bild n="paw-prints" g={44} /></span><small>Tier</small></button></div>
    <div class="hs-karten" ref={oben}>{liste.map(m => <Karte key={m.id} m={m} f={f} kind={kind} an={an.includes(m.id)} gewaehlt={probe === m.id} waehle={waehle} text={['angezogen', 'anziehen']} />)}</div></>;
}
/** Zehn Sterne als Mengenbild: So viele sind schon gefüllt */
function Kaufleiste({ m, kind, kaufe, merke, zu }) {
  const reicht = kind.sterne >= m.preis; const voll = reicht ? 10 : Math.floor(kind.sterne / m.preis * 10); const gem = kind.wunsch === m.id;
  return <div class={'hs-kauf ' + (reicht ? 'reicht' : '')} role="group" aria-label={m.n}><button type="button" class="hs-kauf-x" aria-label="Nicht jetzt" onClick={zu}><Z n="zu" g={20} d={3.4} /></button><div class="hs-kauf-t"><b>{m.n}</b><span class="hs-kauf-p"><Stern g={26} />{m.preis}</span></div><div class="hs-zehn" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <Stern key={i} an={i < voll} g={22} />)}</div><small>{reicht ? 'Du hast genug Sterne!' : `Es fehlen noch ${m.preis - kind.sterne} Sterne.`}</small>
    <div class="hs-kauf-k"><button type="button" class={'hs-merk ' + (gem ? 'an' : '')} aria-pressed={gem} onClick={merke}><Bild n={gem ? 'red-heart' : 'white-heart'} g={30} /><span>{gem ? 'Gemerkt' : 'Merken'}</span></button>{reicht ? <Knopf art="gruen" an={kaufe}><Z n="haken" g={24} d={3.6} />Holen</Knopf> : null}</div></div>;
}

// ---------- Schätze ----------
function Schaetze({ kind, S, geh, z, teil, sTeil, urkunde, pokale }) {
  const o = useRef(null); useEffect(() => { o.current?.scrollTo?.(0, 0); }, [teil]);
  return <><div class="hs-teile" role="tablist">{[['pokale', 'Pokale', 'trophy'], ['album', 'Sticker', 'glowing-star'], ['regal', 'Fundstücke', 'gem-stone'], ['torten', 'Torten', 'birthday-cake']].map(([k, n, bi]) => <button type="button" role="tab" key={k} aria-selected={teil === k} class={teil === k ? 'an' : ''} onClick={() => { klang('klick'); sTeil(k); if (autoAn()) sprich(k === 'pokale' && !pokale.length ? T_POKAL : k === 'torten' && !(kind.andenken || []).some(a => a?.b) ? T_TORTE : k === 'album' ? n + '. Tippe auf einen Sticker, dann kannst du ihn an die Wand hängen.' : n); }}><Bild n={bi} g={32} /><small>{n}</small></button>)}</div>
    <div class="hs-inhalt" ref={o}>{teil === 'pokale' && <Pokale kind={kind} S={S} geh={geh} l={pokale} urkunde={urkunde} />}{teil === 'album' && <Album kind={kind} S={S} z={z} />}{teil === 'regal' && <Funde kind={kind} geh={geh} />}{teil === 'torten' && <Torten kind={kind} geh={geh} />}</div></>;
}
const T_POKAL = 'Hier stehen bald deine Pokale. In jedem Kapitel deiner Klasse kannst du mit der Probe einen holen. Schaffst du sie später noch besser, wird auch dein Pokal schöner.';
const T_TORTE = 'Backe in der Tortenwerkstatt eine Torte. Dein Bild davon hängt dann hier und an der Wand.';
function Pokale({ kind, S, geh, l, urkunde }) {
  if (!l.length) return <div class="leer-gross"><Pokal n={1} g={96} zahl={false} /><p>{T_POKAL}</p><Vorlesen t={T_POKAL} /></div>;
  return <div class="pokale">{l.map((p, i) => { const k = kapitel(p.kap); const heft = kind.hefte?.some(h => h.t === p.t); const mit = noteAn(S, kind, k); return <div class="pokal" key={p.t}><button type="button" class="pokal-k" onClick={() => urkunde(i)} aria-label={'Urkunde: ' + k.titel}><Pokal n={p.note} zahl={mit} /><b>{k.titel}</b><small>{fachName(k.fach, kind, S)}{mit ? ' · ' + NOTENNAME[p.note] : ''}</small><span class="pokal-u"><Bild n="scroll" g={24} />Urkunde</span></button>{heft && <button type="button" class="pokal-h" onClick={() => { klang('klick'); geh('heft', { t: p.t, zurueck: 'haus' }); }}>Probe ansehen</button>}</div>; })}</div>;
}
/** Sticker: Die ausgesuchten drei hängen als Poster im Raum */
function Album({ kind, S, z }) {
  const alle = kapitelListe(kind); const so = standort(kind); const seiten = []; for (let p = Math.max(1, so.pos - 29); p <= 40; p++) { const l = alle.filter(x => x.pos === p); if (l.length) seiten.push([p, l]); } const erst = Math.max(0, seiten.findIndex(s => s[0] === so.pos)); const [i, sI] = useState(erst); const [w, sW] = useState(null); const [p, l] = seiten[i] || seiten[0]; const { k, b } = vonPos(p); const E = ETAPPEN[b - 1]; const n = Object.keys(kind.sticker || {}).length; const vor = S.eltern.vorlesen[kind.id];
  const haengt = w && z.poster.includes(w.id); const haenge = () => { klang(haengt ? 'zu' : 'stempel'); setze(kind.id, x => { x.poster = haengt ? z.poster.filter(q => q !== w.id) : [...z.poster, w.id].slice(-3); }); if (vor) sprich(haengt ? 'Abgenommen.' : 'Hängt an der Wand!'); };
  return <div class="album"><p class="album-kopf">Du hast <b>{n}</b> Sticker gesammelt. Jedes Kapitel hat einen eigenen. Drei dürfen an die Wand.</p><div class="album-nav"><Rund n="zurueck" titel="Vorige Seite" an={() => { sW(null); sI(Math.max(0, i - 1)); }} /><h3><Bild n={E.bild} g={30} />{E.name} · Klasse {k}</h3><Rund n="vor" titel="Nächste Seite" an={() => { sW(null); sI(Math.min(seiten.length - 1, i + 1)); }} /></div>
    <div class="album-seite" style={{ '--a': E.akzent }}>{l.map((x, q) => <StickerK key={x.id} hat={kind.sticker?.[x.id]} n={stickerBild(x.id, FAECHER[x.fach].bild)} titel={x.titel} q={q} vor={vor} haengt={z.poster.includes(x.id)} an={w?.id === x.id} waehle={() => sW(x)} />)}</div>
    {w && <div class="album-wahl"><Bild n={stickerBild(w.id, FAECHER[w.fach].bild)} g={56} /><b>{w.titel}</b><Knopf art={haengt ? 'neben' : 'gruen'} an={haenge}><Bild n="framed-picture" g={30} />{haengt ? 'Abnehmen' : 'Aufhängen'}</Knopf></div>}</div>;
}
function StickerK({ hat, n, titel, q, vor, haengt, an, waehle }) { const [x, s] = useState(0); return <button type="button" class={`sticker ${hat ? 'hat' : ''} ${an && hat ? 'an' : ''}`} style={{ '--r': ((q * 47) % 13) - 6 + 'deg' }} onClick={() => { s(x + 1); klang(hat ? 'glitzer' : 'klick', { hoehe: (q * 5) % 12 }); if (vor) sprich(hat ? titel : titel + '. Dieser Sticker kommt noch.'); if (hat) waehle(); }}><span key={x} class={x && hat ? 'huepft h' + x % 3 : ''}><Bild n={n} g={74} />{haengt && <em class="haengt"><Bild n="framed-picture" g={28} /></em>}</span><small>{titel}</small></button>; }
/** Fundstücke aus den Spielen */
function Funde({ kind, geh }) {
  const [auf, sA] = useState(null); const l = SPIELE.filter(s => s.funde?.length); const hab = s => Math.min(s.funde.length, spielstand(kind, s.id).funde); const n = l.reduce((x, s) => x + hab(s), 0); const alle = l.reduce((x, s) => x + s.funde.length, 0); const vor = autoAn();
  return <div class="funde-regal"><p class="album-kopf">Du hast <b>{n}</b> von {alle} Fundstücken entdeckt. Für jede geschaffte Aufgabe in einem Spiel gibt es eins.</p>
    {[...l].sort((a, b) => (hab(b) > 0) - (hab(a) > 0)).map(s => { const h = hab(s); return <div class="fr-brett" key={s.id}><b>{s.name}</b><div class="fr-reihe">{s.funde.map(([b, name, satz], i) => <button type="button" key={name} class={i < h ? 'hat' : ''} aria-label={i < h ? name : 'Noch nicht entdeckt'} onClick={() => { if (i < h) { klang('glitzer', { hoehe: i * 2 }); sA({ b, name, satz }); } else { klang('klick'); if (vor) sprich('Noch nicht entdeckt.'); } }}><Bild n={b} g={44} /></button>)}</div></div>; })}{!n && <Knopf art="spiel" an={() => geh('spiele')}>Zu den Spielen</Knopf>}
    {auf && <Dialog zu={() => sA(null)} titel={auf.name} sag={`${auf.name}. ${auf.satz}`}><div class="kauf"><Bild n={auf.b} g={140} /><h3>{auf.name}</h3><p>{auf.satz}</p><Knopf an={() => sA(null)}>Schön!</Knopf></div></Dialog>}</div>;
}
function Torten({ kind, geh }) { const l = (kind.andenken || []).filter(a => a?.b); if (!l.length) return <div class="leer-gross"><Bild n="birthday-cake" g={96} /><p>{T_TORTE}</p><Vorlesen t={T_TORTE} /><Knopf art="spiel" an={() => geh('spiele')}>Zu den Spielen</Knopf></div>; return <div class="torten">{l.map(a => <figure key={a.t}><img src={a.b} alt="Deine Torte" /><figcaption>{schoen(iso(new Date(a.t)))}</figcaption></figure>)}</div>; }

// ---------- Herzeigen ----------
function Buehne({ hN, zu, pokale, urkunden }) { return <><div class="hs-vorhang" aria-hidden="true"><i /><i /></div><div class="hs-titel"><span>{hN.vor && <small>{hN.vor}</small>}<b>{hN.name}</b></span></div><button type="button" class="hs-schluss" aria-label="Bühne schließen" onClick={zu}><Z n="zu" g={24} d={3} /></button>{pokale > 0 && <button type="button" class="hs-urk" aria-label="Urkunden zeigen" onClick={urkunden}><Bild n="scroll" g={36} /></button>}</>; }
const KRANZ = (() => { let s = ''; const L = [[0, 0, 0], [1, 0, 90], [1, 1, 180], [0, 1, 270]]; for (const [x, y, w] of L) s += `<svg x="${x * 100}%" y="${y * 100}%" overflow="visible"><g transform="rotate(${w})"><path d="M18 70C18 38 38 18 70 18" stroke="#5bb85a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M18 74c-10 6 -12 18 -6 26c10 -4 12 -16 6 -26zM22 52c-14 -2 -16 -14 -12 -22c10 2 16 12 12 22zM52 22c-2 -14 -14 -16 -22 -12c2 10 12 16 22 12zM74 18c6 -10 18 -12 26 -6c-4 10 -16 12 -26 6zM44 44c12 -2 20 6 20 16c-12 2 -20 -6 -20 -16z" fill="#7ccf6d"/><path d="M28 10l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="#ffc233" stroke="#ffc233" stroke-width="4" stroke-linejoin="round"/></g></svg>`; return s; })();
function Urkunde({ kind, S, l, i, sI, zu }) {
  const p = l[i], k = kapitel(p.kap), mit = noteAn(S, kind, k); const tag = schoen(iso(new Date(p.t)), true); const el = useRef(null); const f = kind.figur || {}; useSag(`Urkunde für ${kind.name}. ${k.titel} geschafft, am ${tag}. Bravo!`, true, 500);
  useEffect(() => { klang('fanfare'); el.current?.focus({ preventScroll: true }); }, [i]); useEffect(() => { const t = e => { if (e.key === 'Escape') { e.stopPropagation(); zu(); } if (e.key === 'ArrowRight' && i < l.length - 1) sI(i + 1); if (e.key === 'ArrowLeft' && i) sI(i - 1); }; document.addEventListener('keydown', t, true); return () => document.removeEventListener('keydown', t, true); }, [i]);
  return <div class="urk" role="dialog" aria-modal="true" aria-label={'Urkunde: ' + k.titel} tabIndex={-1} ref={el}><div class="urk-blatt" key={i} style={{ '--f': FAECHER[k.fach].farbe }}><svg class="urk-rand" aria-hidden="true" dangerouslySetInnerHTML={{ __html: KRANZ }} />
      <div class="urk-kopf"><small>{APPNAME}</small><h2>Urkunde</h2></div><div class="urk-text"><p>für</p><p class="urk-name">{kind.name}</p><p>Du hast diese Probe geschafft:</p><p class="urk-kap">{k.titel}</p><p class="urk-klein">{fachName(k.fach, kind, S)} · {k.k}. Klasse{mit && ` · Note: ${NOTENNAME[p.note]}`}</p></div>
      <div class="urk-figur"><Figur f={f} stimmung="jubel" /></div><div class="urk-pokal"><Pokal n={p.note} zahl={mit} g="100%" /></div><div class="urk-fuss"><span><b>{tag}</b><small>Tag</small></span><span><b class="urk-name2">{f.name}</b><small>dein Begleiter im Baumhaus</small></span></div></div>
    <Konfetti n={34} key={'k' + i} /><button type="button" class="hs-schluss" aria-label="Urkunde schließen" onClick={zu}><Z n="zu" g={24} d={3} /></button>{l.length > 1 && <><Rund n="zurueck" titel="Vorige Urkunde" kl="urk-zur" disabled={!i} an={() => sI(i - 1)} /><Rund n="vor" titel="Nächste Urkunde" kl="urk-vor" disabled={i === l.length - 1} an={() => sI(i + 1)} /></>}</div>;
}
/** Blick durchs Fernrohr: gehört zum Teleskop-Turm */
function Fernrohr({ zu }) {
  const [i, sI] = useState(0); const h = HIMMEL[i]; const html = useMemo(() => himmelSVG(i), [i]); useSag(`${h.n}. ${h.s}`, true, 450); useEffect(() => { const t = e => { if (e.key === 'Escape') { e.stopPropagation(); zu(); } }; document.addEventListener('keydown', t, true); return () => document.removeEventListener('keydown', t, true); }, []);
  const weiter = d => { klang('schalter'); sI((i + d + HIMMEL.length) % HIMMEL.length); };
  return <div class="fernrohr" role="dialog" aria-modal="true" aria-label="Blick durchs Fernrohr"><button type="button" class="fr-rund" key={i} onClick={() => { klang('glitzer'); if (autoAn()) sprich(`${h.n}. ${h.s}`); }} aria-label={h.n}><Roh html={html} /></button><div class="fr-text"><h3>{h.n}</h3><p>{h.s}</p></div><Rund n="zurueck" titel="Zurückdrehen" kl="urk-zur" an={() => weiter(-1)} /><Rund n="vor" titel="Weiterdrehen" kl="urk-vor" an={() => weiter(1)} /><button type="button" class="hs-schluss" aria-label="Fernrohr schließen" onClick={zu}><Z n="zu" g={24} d={3} /></button></div>;
}
const NAMEN = ['Sternennest', 'Villa Kicher', 'Blätterburg', 'Wolkenschloss', 'Zauberbaum', 'Kuschelhöhle'];
function Namenswahl({ kind, z, zu }) {
  const std = `Baumhaus von ${kind.figur?.name || kind.name}`; const [w, sW] = useState(NAMEN.includes(z.name) ? '' : z.name); const nimm = n => { klang('stempel'); setze(kind.id, x => { x.name = n; }); if (autoAn()) sprich(n || std); }; const eigen = w.trim().slice(0, 18);
  return <Dialog zu={zu} titel="Name für das Baumhaus" sag="Wie soll dein Baumhaus heißen? Tippe auf einen Namen."><div class="hs-namen"><h3>Wie soll dein Baumhaus heißen?</h3><div>{['', ...NAMEN].map(n => <button type="button" key={n} class={z.name === n ? 'an' : ''} aria-pressed={z.name === n} onClick={() => nimm(n)}>{n || std}</button>)}</div><label>Oder ein eigener Name: <span><input class="feld" maxLength={18} value={w} onInput={e => sW(e.currentTarget.value)} autocomplete="off" spellcheck={false} /><Knopf art="neben" aus={!eigen || eigen === z.name} an={() => nimm(eigen)}>Nehmen</Knopf></span></label><Knopf an={zu}>Fertig</Knopf></div></Dialog>;
}
