// Prüft Inhaltsdateien: node tools/pruefe.mjs k3-hsu [k1-deutsch …] | alle
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { FARBE, FARBE_EN, gemischt, GERAETE, GEWICHTE, MACHEN, MALBILD, MITMACH, ORTE, schlaege, zutaten } from '../src/core/machen.js'; import { lesNoten } from '../src/core/audio.js';
import { TYPEN, bereite, bewerte, musterW, teile, punkte, lueckenTeile, markTeile, glatt, vergleiche } from '../src/core/aufgabe.js';
import { zufall } from '../src/core/zufall.js';
const W = path.resolve(import.meta.dirname, '..');
const bilder = new Set(fs.readFileSync(W + '/spec/bilder.txt', 'utf8').split('\n'));
const { PLAN } = await import(pathToFileURL(W + '/src/content/plan.js'));
let grafiken = {}; const gl = fs.existsSync(W + '/spec/grafiken.json') ? JSON.parse(fs.readFileSync(W + '/spec/grafiken.json')) : null; if (gl) grafiken = gl;
const VIS = 'feld wuerfelbild uhr geld strahl stellen stellentafel hunderter tabelle saeulen strichliste form formen koerper wuerfelbau netz gitter winkel lineal waage thermometer messbecher bilder balken zahlenmauer rechendreieck gluecksrad urne noten rhythmus grafik schrift zitat fleck braille'.split(' ');
const INSTR = 'klavier floete geige trompete glockenspiel xylophon marimba harfe orgel querfloete klarinette horn cello kontrabass streicher gitarre trommel triangel pauke schellen rassel klanghoelzer tamburin becken holzblock gong trommelgross'.split(' '), GERAEUSCHE = 'regen donner wind vogel biene klingel trommel triangel wasser uhr'.split(' ');
const LPKURZ = { deutsch: 'D', mathe: 'M', hsu: 'HSU' };
const KERN = ['deutsch', 'mathe', 'hsu'];
let arg = process.argv.slice(2); if (arg[0] === 'alle') arg = fs.readdirSync(W + '/src/content').filter(f => /^k\d-/.test(f)).map(f => f.replace('.js', ''));
let gesamtF = 0;
for (const name of arg) {
  const fehler = [], warn = []; const [, kl, fach] = name.match(/^k(\d)-(\w+)$/); const klasse = +kl;
  let kap; try { kap = (await import(pathToFileURL(`${W}/src/content/${name}.js`) + '?' + Date.now())).default; } catch (e) { console.log(`✗ ${name}: lädt nicht – ${e.message}`); gesamtF++; continue; }
  const F = (o, m) => fehler.push(`${o}: ${m}`), Wn = (o, m) => warn.push(`${o}: ${m}`);
  const soll = PLAN.filter(p => p.k === klasse && p.fach === fach).map(p => p.id);
  soll.filter(i => !kap.some(k => k.id === i)).forEach(i => F(i, 'Kapitel fehlt')); kap.filter(k => !soll.includes(k.id)).forEach(k => F(k.id, 'nicht im Plan'));
  const text = (o, t) => {
    if (t === undefined || t === null) return; const s = String(t);
    for (const m of s.matchAll(/:([a-z0-9-]{2,}):/g)) if (!bilder.has(m[1])) F(o, `Bild :${m[1]}: unbekannt`);
    if (/[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/u.test(s)) F(o, 'Unicode-Emoji: ' + s.slice(0, 40));
    if (/\b(ae|oe|ue)\b|undefined|NaN|\[object/.test(s)) F(o, 'verdächtiger Text: ' + s.slice(0, 60));
    if ((s.match(/\*\*/g) || []).length % 2) F(o, 'ungerade ** in: ' + s.slice(0, 50));
  };
  const tief = (o, x) => { if (typeof x === 'string') text(o, x); else if (Array.isArray(x)) x.forEach(y => tief(o, y)); else if (x && typeof x === 'object') Object.entries(x).forEach(([k, y]) => { if (['gen', 'ton', 't', 'v', 'grafik', 'noten', 'werte'].includes(k)) return; text(o, k.length > 3 ? k : ''); tief(o, y); }); };
  const bild = (o, b) => b && [].concat(b).forEach(x => { if (!bilder.has(x)) F(o, `bild '${x}' unbekannt`); });
  const vis = (o, v) => { if (!v) return; if (Array.isArray(v)) return v.forEach(x => vis(o, x)); if (!VIS.includes(v.v)) return F(o, `vis '${v.v}' unbekannt`); if (v.v === 'grafik') graf(o, v.id, v.zeig ? [v.zeig] : []); if (v.v === 'bilder') bild(o, v.liste || v.bild); };
  const ton = (o, t) => { if (!t) return; if (Array.isArray(t)) return t.forEach(x => ton(o, x)); if (t.geraeusch) { if (!GERAEUSCHE.includes(t.geraeusch)) F(o, `Geräusch '${t.geraeusch}' unbekannt`); return; } const st = t.stimmen || [t]; st.forEach(s => { const i = s.instr || 'klavier'; if (!INSTR.includes(i)) F(o, `Instrument '${i}' unbekannt`); const n = [].concat(s.noten || []).join(' ').trim(); if (!n) return F(o, 'Ton ohne Noten'); n.split(/[\s|]+/).filter(Boolean).forEach(x => { if (!/^(r|x|[a-h](is|es|s)?[,']*)\d*\.?$/.test(x)) F(o, `Note '${x}' unlesbar`); }); const l = [].concat(s.laut ?? 1); if (l.some(x => !(x >= .05 && x <= 1.2))) F(o, 'Lautstärke außerhalb: ' + l); }); if (t.tempo && !(t.tempo >= 40 && t.tempo <= 232)) Wn(o, 'Tempo ' + t.tempo); };
  const graf = (o, id, t = []) => { if (!gl) return; if (!grafiken[id]) return F(o, `grafik '${id}' unbekannt`); t.forEach(x => { if (!grafiken[id].includes(x)) F(o, `Teil '${x}' fehlt in grafik ${id}`); }); };
  const eind = (o, l, was) => { const s = l.map(x => glatt(x)); s.forEach((x, i) => { if (s.indexOf(x) !== i) F(o, `${was} doppelt: '${x}'`); }); };
  // Hörtext: nicht leer, ohne Auszeichnung (er wird gesprochen), 3–7 Sätze; was sichtbar ist, darf ihn nicht wiederholen
  const wortliste = t => String(t ?? '').toLowerCase().replace(/[^a-zäöüß0-9 \n-]/g, ' ').split(/\s+/).filter(Boolean);
  const sichtbar = x => typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(sichtbar) : x && typeof x === 'object' ? Object.values(x).flatMap(sichtbar) : [];
  function hoertext(o, a) {
    if (typeof a.hoer !== 'string' || !a.hoer.trim()) return F(o, 'hoer ist leer oder kein Text');
    if (/\*\*|__|~|:[a-z0-9-]{2,}:/.test(a.hoer)) F(o, 'hoer mit Auszeichnung oder Bild, der Text wird aber gesprochen');
    const saetze = a.hoer.split(/[.!?…]+/).filter(x => /[a-zäöü]/i.test(x)); if (saetze.length < 3 || saetze.length > 9) Wn(o, `hoer hat ${saetze.length} Sätze (üblich 3–6)`);
    const h = ` ${wortliste(a.hoer).join(' ')} `;
    for (const [feld, t] of [['f', a.f], ['sag', a.sag], ['tipp', a.tipp], ...sichtbar(a.vis).map(x => ['vis', x])]) {
      const w = wortliste(t), n = 6; let treffer = saetze.map(x => wortliste(x)).find(x => x.length >= 4 && ` ${w.join(' ')} `.includes(` ${x.join(' ')} `))?.join(' ');
      for (let i = 0; !treffer && i + n <= w.length; i++) { const teil = w.slice(i, i + n).join(' '); if (h.includes(` ${teil} `)) treffer = teil; }
      if (treffer) F(o, `${feld} wiederholt den Hörtext: „${treffer.slice(0, 50)}“`);
    }
  }
  function pruef(o, a, tiefe) {
    if (!TYPEN.includes(a.t)) return F(o, `Typ '${a.t}' unbekannt`);
    tief(o, a); bild(o, a.bild); vis(o, a.vis); ton(o, a.ton); if (a.hoer !== undefined) hoertext(o, a);
    if (!a.f && !['diktat', 'sprechen', 'spur'].includes(a.t)) F(o, 'f fehlt'); if (a.hoerEn !== undefined && (typeof a.hoerEn !== 'string' || !a.hoerEn.trim())) F(o, 'hoerEn leer');
    try {
      switch (a.t) {
        case 'wahl': if (!(a.a?.length >= 2 && a.a.length <= 6)) F(o, 'wahl braucht 2–6 Antworten'); eind(o, a.a, 'Antwort'); if (a.fest && !(a.r < a.a.length)) F(o, 'fest ohne gültiges r'); break;
        case 'mehrfach': if (a.r.length < 2 || a.x.length < 1) F(o, 'mehrfach: ≥2 richtige, ≥1 falsche'); eind(o, [...a.r, ...a.x], 'Antwort'); break;
        case 'wahrfalsch': if (a.aussagen.length < 2 || a.aussagen.some(x => typeof x[1] !== 'boolean')) F(o, 'aussagen prüfen'); break;
        case 'eingabe': if (!Array.isArray(a.r) || !a.r.length || a.r.some(x => x === undefined || x === '' || (typeof x === 'number' && !Number.isFinite(x)))) F(o, 'r muss Liste sein'); break;
        case 'luecke': if (!lueckenTeile(a.text).some(x => x.r)) F(o, 'keine Lücke'); if (a.w) { const ri = lueckenTeile(a.text).filter(x => x.r).flatMap(x => x.r); a.w.forEach(x => { if (ri.includes(x)) F(o, `Ablenker '${x}' ist richtig`); }); } break;
        case 'rechnen': if (a.aufg.length < 1 || a.aufg.length > 10) F(o, 'aufg 1–10'); a.aufg.forEach(([x, y]) => { if (y === undefined || y === '' || Number.isNaN(y)) F(o, 'Ergebnis fehlt: ' + x); rechne(o, x, y); }); break;
        case 'paare': if (a.paare.length < 2 || a.paare.length > 8) F(o, 'paare 2–8'); eind(o, a.paare.map(p => p[0]), 'linke Seite'); eind(o, a.paare.map(p => p[1]), 'rechte Seite'); break;
        case 'ordnen': if (a.reihe.length < 2 || a.reihe.length > 12) F(o, 'reihe 2–12'); break;
        case 'sortieren': { const g = Object.keys(a.gruppen); if (g.length < 2 || g.length > 4) F(o, '2–4 Gruppen'); eind(o, Object.values(a.gruppen).flat(), 'Begriff'); if (Object.values(a.gruppen).flat().length > 16) Wn(o, 'sehr viele Begriffe'); break; }
        case 'markieren': if (!markTeile(a.text).some(x => x.r)) F(o, 'nichts markiert'); break;
        case 'beschriften': graf(o, a.grafik, a.teile); if (a.teile.length < 2) F(o, 'zu wenig Teile'); break;
        case 'diktat': if (!a.w) F(o, 'w fehlt'); break;
        case 'schreiben': if (!a.muster || !a.kriterien?.length || !a.min) F(o, 'muster, kriterien, min nötig'); break;
        case 'uhr': if (!/^\d{1,2}:\d\d$/.test(a.zeit)) F(o, 'zeit'); break;
        case 'geld': if (!(a.cent > 0)) F(o, 'cent'); break;
        case 'klatschen': if (a.silben) { if (!/^[A-ZÄÖÜa-zäöüß]+(-[a-zäöüß]+)*$/.test(a.silben)) F(o, 'silben: Ba-na-ne'); } else { const n = schlaege(a.werte || '').length; if (n < 3 || n > 12) F(o, 'werte: 3–12 Schläge'); if (!/^(r?\d+\.?|\|)( (r?\d+\.?|\|))*$/.test(a.werte || '')) F(o, 'werte-Form'); } break;
        case 'nachspielen': { const l = lesNoten(a.noten || ''); const st = (a.tasten || "c' d' e' f' g' a' h' c''").split(/\s+/); if (l.length < 2 || l.length > 10) F(o, 'noten: 2–10 Töne'); l.filter(x => !x.pause).forEach(x => { const r = x.roh.replace(/\d+\.?$/, ''); if (!st.includes(r)) F(o, `Ton ${r} fehlt in tasten`); }); if (st.length < 3 || st.length > 9) F(o, 'tasten: 3–9'); if (a.still && !a.vis) F(o, 'still braucht Noten in vis'); if (a.still && [].concat(a.vis).some(v => v.v === 'noten' && !v.stumm)) F(o, 'still: vis noten braucht stumm:true, sonst hört das Kind die Lösung'); if (INSTR.indexOf(a.instr || 'xylophon') < 0) F(o, 'instr'); break; }
        case 'mischen': if (!FARBE[a.ziel]) F(o, `Farbe '${a.ziel}' unbekannt`); else if (!(a.misch || zutaten(a.ziel))) F(o, `'${a.ziel}' lässt sich nicht mischen`); else if (gemischt(a.misch || zutaten(a.ziel)) !== a.ziel) F(o, 'misch ergibt nicht ziel'); break;
        case 'ausmalen': if (a.felder) { if (a.felder.length < 4 || a.felder.length > 12) F(o, 'felder 4–12'); eind(o, a.felder.map(x => x[0]), 'Feld'); a.felder.forEach(x => { const c = a.legende ? a.legende[x[1]] : x[1]; if (!FARBE[c]) F(o, `Farbe für '${x[1]}' fehlt`); }); if (new Set(a.felder.map(x => x[1])).size < 2) F(o, 'nur eine Farbe'); if (a.legende && new Set(Object.values(a.legende)).size !== Object.keys(a.legende).length) F(o, 'legende: Farbe doppelt'); } else { if (!MALBILD[a.szene]) { F(o, `szene '${a.szene}' unbekannt`); break; } const k = Object.keys(a.auftrag || {}); if (!k.length) F(o, 'auftrag fehlt'); k.forEach(x => { if (!(x in MALBILD[a.szene])) F(o, `Teil '${x}' gibt es in ${a.szene} nicht`); if (!FARBE[a.auftrag[x]]) F(o, `Farbe '${a.auftrag[x]}' unbekannt`); }); } (a.farben || []).forEach(c => { if (!FARBE[c]) F(o, `farben '${c}'`); }); if (a.farben && (a.felder ? a.felder.map(x => a.legende ? a.legende[x[1]] : x[1]) : Object.values(a.auftrag)).some(c => !a.farben.includes(c))) F(o, 'farben: Lösungsfarbe fehlt'); break;
        case 'hinstellen': if (!ORTE[a.ort]) { F(o, `ort '${a.ort}'`); break; } if (a.stell.length < 2 || a.stell.length > 6) F(o, 'stell 2–6'); eind(o, a.stell.map(x => x[0]), 'Ding'); eind(o, a.stell.map(x => x[1]), 'Platz'); a.stell.forEach(([d, p]) => { bild(o, d); if (!ORTE[a.ort][p]) F(o, `Platz '${p}' gibt es in ${a.ort} nicht`); }); break;
        case 'einstellen': { const g = GERAETE[a.geraet]; if (!g) { F(o, `geraet '${a.geraet}'`); break; } const [v, b, s] = [a.von ?? g[0], a.bis ?? g[1], a.schritt ?? g[2]]; if (a.ziel < v || a.ziel > b || Math.abs((a.ziel - v) / s - Math.round((a.ziel - v) / s)) > 1e-6) F(o, 'ziel ist nicht einstellbar'); break; }
        case 'wiegen': { if (!(a.gramm > 0)) F(o, 'gramm'); const st = a.gewichte || GEWICHTE; if (st.some(x => !GEWICHTE.includes(x))) F(o, 'gewichte: nur ' + GEWICHTE.join(' ')); const m = MACHEN.wiegen.muster(bereite(a, 5, fach)); if (m.reduce((x, y) => x + y, 0) !== a.gramm) F(o, 'gramm ist nicht zu legen'); if (m.length > 10) F(o, `braucht ${m.length} Gewichte`); break; }
        case 'bewegen': if (!(a.dauer >= 5 && a.dauer <= 90) && !(a.mal >= 1 && a.mal <= 20)) F(o, 'dauer 5–90 s oder mal 1–20'); break;
        case 'zeichnen': (a.farben || []).forEach(c => { if (!FARBE[c]) F(o, `farben '${c}'`); }); if (a.spiegel && ![1, 2, 4, 6, 8].includes(a.spiegel)) F(o, 'spiegel 2|4|6|8'); break;
        case 'suchgitter': { if (a.woerter.length < 2 || a.woerter.length > 8) F(o, 'woerter 2–8'); if (a.woerter.some(x => !/^[A-ZÄÖÜa-zäöü]{3,10}$/.test(x))) F(o, 'woerter: 3–10 Buchstaben, ohne ß und Leerzeichen'); if (a.hinweise && a.hinweise.length !== a.woerter.length) F(o, 'hinweise passen nicht'); for (const sd of [1, 77, 4711]) if (!bereite(a, sd, fach).gitter.length) F(o, 'Gitter lässt sich nicht bauen'); break; }
        case 'schriftlich': if (!'+-*:'.includes(a.op)) F(o, 'op'); if (a.op === '-' && a.a < a.b) F(o, 'negativ'); break;
        case 'strahl': if (Math.abs((a.ziel - a.von) / a.schritt % 1) > 1e-6 || a.ziel > a.bis) F(o, 'ziel nicht auf Teilstrich'); break;
        case 'gitter': if (a.modus === 'spiegeln' && a.zellen.some(([x]) => x >= a.breite / 2)) F(o, 'Vorlage muss links der Achse liegen'); break;
      }
      const b = bereite(a, 5, fach); const mu = MACHEN[a.t] ? musterW(b) : muster(b); if (MACHEN[a.t] && !MITMACH.includes(a.t) && bewerte(b, musterW(b, true)).ok) F(o, 'falsche Musterantwort wird anerkannt'); if (mu !== undefined) { const e = bewerte(b, mu); if (!e.ok) F(o, `Musterlösung wird nicht anerkannt (${a.t}) ${JSON.stringify(mu).slice(0, 60)}`); }
    } catch (e) { F(o, 'Absturz: ' + e.message); }
  }
  function rechne(o, x, y) {
    let s = String(x).replace(/\s/g, ''); if (/[a-zäöü€²%]/i.test(s)) return; const yy = String(y).replace(',', '.'); if (!/^-?[\d.]+$/.test(yy)) return;
    s = s.includes('__') ? s.replace('__', yy) : (s.endsWith('=') ? s + yy : null); if (!s || (s.match(/=/g) || []).length !== 1) return;
    s = s.replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2').replace(/(\d),(\d)/g, '$1.$2').replace(/[·×]/g, '*').replace(/:/g, '/').replace(/[−–]/g, '-'); if (!/^[\d.+\-*/()=]+$/.test(s)) return;
    try { const [l, r] = s.split('=').map(t => Function(`return (${t})`)()); if (Math.abs(l - r) > 1e-6) F(o, `Rechnung falsch: ${x} ${y}`); } catch { /* egal */ }
  }
  const muster = b => ({ wahl: () => b.ri, mehrfach: () => b.soll.map((s, i) => s ? i : -1).filter(i => i >= 0), wahrfalsch: () => b.aussagen.map(x => x[1]), eingabe: () => String(b.r[0]), luecke: () => b.teile.filter(x => x.r).map(x => x.r[0]), rechnen: () => b.aufg.map(x => String(x[1])), paare: () => b.soll, ordnen: () => b.richtig.map(x => b.liste.indexOf(x)), sortieren: () => b.soll, markieren: () => b.teile.map((x, i) => x.r ? i : -1).filter(i => i >= 0), beschriften: () => Object.fromEntries(b.teile.map(t => [t, t])), diktat: () => b.w, schriftlich: () => ({ erg: b.soll }), strahl: () => b.ziel }[b.t] || (() => undefined))();
  const zeile = [];
  for (const k of kap) {
    const nk = k.id; bild(nk, k.bild); if (!k.bild) F(nk, 'bild fehlt'); if (!k.kurz) F(nk, 'kurz fehlt'); if (!(k.ziele?.length >= 2)) F(nk, 'ziele fehlen'); if (!k.lehrplan) F(nk, 'lehrplan fehlt'); if (!k.lp?.length) Wn(nk, 'lp fehlt'); else k.lp.forEach(x => { if (!/^[A-Za-zÄÖÜ]+ ?[1-4]\/[1-4] \d(\.\d+)*/.test(x)) Wn(nk, 'lp-Form: ' + x); });
    const kern = KERN.includes(fach), min = kern ? { l: 6, u: 24, s: 7, p: 14, P: klasse < 3 ? 45 : 60 } : { l: 5, u: 15, s: 4, p: 10, P: 30 };
    if (k.lernen.length < min.l) F(nk, `nur ${k.lernen.length} Lernkarten (min ${min.l})`);
    k.lernen.forEach((c, i) => { const o = `${nk} lernen[${i}]`; tief(o, c); bild(o, c.bild); vis(o, c.vis); ton(o, c.ton); if (!['text', 'grafik', 'vis', 'schritte', 'versuch', 'frage', 'wusste'].includes(c.t)) F(o, `Karte '${c.t}'`); if (c.t === 'grafik') graf(o, c.grafik, c.zeige.map(z => z[0])); if (c.t === 'frage') pruef(o, c.item); if (c.t === 'schritte') c.schritte.forEach(s => { bild(o, s.bild); vis(o, s.vis); }); });
    let nU = 0, nP = 0, P = 0; const st = { 1: 0, 2: 0, 3: 0 }, tu = new Set(), tp = new Set(), alle = [];
    const lauf = (liste, wo) => liste.forEach((a, i) => {
      const o = `${nk} ${wo}[${i}]`; const w = a.gen ? (wo === 'ueben' ? 4 : 2) : 1;
      if (wo === 'ueben') { if (![1, 2, 3].includes(a.s)) return F(o, 's fehlt'); st[a.s] += w; nU += w; } else nP += w;
      const T = wo === 'ueben' ? tu : tp; let pz = 0;
      if (a.gen) { const v = new Set(); for (let j = 0; j < 150; j++) { let x; try { x = a.gen(zufall(j * 7919 + 13)); } catch (e) { F(o, 'gen Absturz: ' + e.message); break; } T.add(x.t); v.add(JSON.stringify(x)); pz = a.p ?? punkte(x); const n = fehler.length; pruef(o + ' gen', x); if (fehler.length > n + 2) break; } if (v.size < 4) Wn(o, `gen liefert nur ${v.size} Varianten`); }
      else { T.add(a.t); pruef(o, a); pz = punkte(a); alle.push(JSON.stringify([a.f, a.a, a.text, a.r, a.w, a.paare, a.aufg, a.gruppen, a.aussagen, a.bild, a.vis, a.reihe, a.zeichen, a.satz, a.hoer, ...(MACHEN[a.t] ? [{ ...a, s: 0, e: 0, tipp: 0 }] : [])])); }
      if (wo === 'probe') { P += pz * w; if (pz > 14) F(o, `zu viele Punkte ${pz}`); if ([...MITMACH, 'wiegen', 'suchgitter'].includes(a.t)) F(o, 'nicht in Proben'); }
    });
    lauf(k.ueben, 'ueben'); lauf(k.probe, 'probe'); alle.forEach((x, i) => { if (alle.indexOf(x) !== i) F(nk, 'doppelte Aufgabe: ' + x.slice(0, 80)); });
    if (nU < min.u) F(nk, `ueben ${nU} < ${min.u}`); [1, 2, 3].forEach(s => { if (st[s] < min.s) F(nk, `Stufe ${s}: ${st[s]} < ${min.s}`); });
    if (nP < min.p) F(nk, `probe ${nP} < ${min.p}`); if (P < min.P) F(nk, `probe-Punkte ${P} < ${min.P}`);
    if (tu.size < 5) F(nk, `ueben nur ${tu.size} Typen`); if (tp.size < 5) F(nk, `probe nur ${tp.size} Typen`);
    zeile.push(`   ${k.id}: ${k.lernen.length} Karten, ${nU} Üben (${st[1]}/${st[2]}/${st[3]}), ${nP} Probe, ${P} P`);
  }
  console.log(`${fehler.length ? '✗' : '✓'} ${name}: ${kap.length} Kapitel, ${fehler.length} Fehler, ${warn.length} Hinweise`); if (process.argv.length < 5) console.log(zeile.join('\n'));
  fehler.slice(0, 60).forEach(f => console.log('  FEHLER ' + f)); warn.slice(0, 15).forEach(f => console.log('  Hinweis ' + f)); gesamtF += fehler.length;
}
process.exit(gesamtF ? 1 : 0);
