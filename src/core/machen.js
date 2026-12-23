// Aufgaben zum Selbermachen: klatschen, nachspielen, mischen, ausmalen, hinstellen, einstellen, wiegen, bewegen, zeichnen, Wörter suchen.
// Reine Logik ohne Oberfläche. Jede Art liefert: bereite, teile, bewerte, loesung, muster, da (vollständig genug zum Prüfen).
import { zufall } from './zufall.js';

export const FARBE = {
  rot: '#e5383b', orange: '#f77f1e', gelb: '#ffd23f', grün: '#3f9f4f', hellgrün: '#a5d86e', dunkelgrün: '#1f6135', blau: '#2f6fd0', hellblau: '#8fcbf5', dunkelblau: '#1d3b7a', türkis: '#20a5a5',
  violett: '#8a4fbf', rosa: '#ff9ec4', braun: '#8b5a34', schwarz: '#2a2630', grau: '#9b96a3', weiß: '#ffffff',
};
export const FARBE_EN = { rot: 'red', orange: 'orange', gelb: 'yellow', grün: 'green', blau: 'blue', violett: 'purple', rosa: 'pink', braun: 'brown', schwarz: 'black', grau: 'grey', weiß: 'white' };
/** Farbmischung mit Deckfarben: Zutaten (alphabetisch) → Ergebnis */
const MISCHUNG = {
  'gelb+rot': 'orange', 'blau+gelb': 'grün', 'blau+rot': 'violett', 'rot+weiß': 'rosa', 'blau+weiß': 'hellblau', 'schwarz+weiß': 'grau', 'blau+gelb+rot': 'braun', 'blau+schwarz': 'dunkelblau',
  'blau+gelb+weiß': 'hellgrün', 'blau+gelb+schwarz': 'dunkelgrün',
};
const schluessel = l => [...new Set(l)].sort((a, b) => a.localeCompare(b, 'de')).join('+');
/** Was in der Schale zu sehen ist: Farbname oder null, wenn die Mischung keinen eigenen Namen hat. */
export const gemischt = l => (l?.length ? (new Set(l).size === 1 ? l[0] : MISCHUNG[schluessel(l)] || null) : null);
export const zutaten = ziel => Object.entries(MISCHUNG).find(([, z]) => z === ziel)?.[0].split('+');

/** Bilder zum Ausmalen: Teile mit deutschem und englischem Namen. Gezeichnet in vis/szenen.jsx */
export const MALBILD = {
  schneemann: { Hut: 'hat', Schal: 'scarf', Nase: 'nose', Besen: 'broom', Himmel: 'sky' },
  haus: { Dach: 'roof', Wand: 'wall', Tür: 'door', Fenster: 'window', Schornstein: 'chimney', Wiese: 'grass', Himmel: 'sky' },
  kind: { Mütze: 'hat', Pullover: 'jumper', Hose: 'trousers', Schuhe: 'shoes', Schal: 'scarf', Handschuhe: 'gloves' },
  landschaft: { Himmel: 'sky', Sonne: 'sun', Berge: 'mountains', Wiese: 'meadow', See: 'lake', Boot: 'boat', Wald: 'forest' },
  zug: { Lok: 'engine', 'erster Wagen': 'first carriage', 'zweiter Wagen': 'second carriage', 'dritter Wagen': 'third carriage', Räder: 'wheels', Rauch: 'smoke' },
  schmetterling: { 'links oben': 'top left', 'rechts oben': 'top right', 'links unten': 'bottom left', 'rechts unten': 'bottom right', Körper: 'body' },
  gesicht: { Haare: 'hair', Nase: 'nose', Mund: 'mouth', Ohren: 'ears', Augen: 'eyes' },
  kreise: { 'innerer Kreis': 'inner circle', 'mittlerer Ring': 'middle ring', 'äußerer Ring': 'outer ring' },
  streifen: { oben: 'top', Mitte: 'middle', unten: 'bottom' },
  ampel: { oben: 'top', Mitte: 'middle', unten: 'bottom' },
  obst: { Apfel: 'apple', Birne: 'pear', Banane: 'banana', Pflaume: 'plum', Orange: 'orange' },
  tier: { Kopf: 'head', Bauch: 'tummy', Ohren: 'ears', Schwanz: 'tail', Beine: 'legs' },
};
/** Orte zum Hinstellen: Platz → [englisch, x %, y %]. Gezeichnet in vis/szenen.jsx */
export const ORTE = {
  zimmer: { 'auf dem Tisch': ['on the table', 47, 45], 'unter dem Tisch': ['under the table', 47, 74], 'auf dem Stuhl': ['on the chair', 17, 55], 'auf dem Bett': ['on the bed', 83, 48], 'unter dem Bett': ['under the bed', 83, 77], 'im Regal': ['on the shelf', 17, 15], 'am Fenster': ['at the window', 48, 14] },
  wiese: { 'im Teich': ['in the pond', 19, 81], 'auf dem Baum': ['in the tree', 84, 26], 'unter dem Baum': ['under the tree', 84, 72], 'vor dem Haus': ['in front of the house', 48, 74], 'auf dem Dach': ['on the roof', 48, 22], 'am Himmel': ['in the sky', 16, 14] },
  regal: { 'oben links': ['top left', 19, 19], 'oben in der Mitte': ['top middle', 50, 19], 'oben rechts': ['top right', 81, 19], 'in der Mitte links': ['middle left', 19, 50], 'genau in der Mitte': ['in the middle', 50, 50], 'in der Mitte rechts': ['middle right', 81, 50], 'unten links': ['bottom left', 19, 81], 'unten in der Mitte': ['bottom middle', 50, 81], 'unten rechts': ['bottom right', 81, 81] },
};
/** Geräte zum Einstellen: [von, bis, Schritt, Einheit, Start] */
export const GERAETE = { thermometer: [-20, 40, 1, '°C', 0], messbecher: [0, 1000, 50, 'ml', 0], lineal: [0, 12, .5, 'cm', 0] };
export const GEWICHTE = [5, 10, 20, 50, 100, 200, 500, 1000, 2000];

const farbenAus = (a, n = 6) => { const soll = [...new Set(Object.values(a.auftrag || {}).concat((a.felder || []).map(f => a.legende?.[f[1]] || f[1])))]; if (a.farben) return a.farben; const l = [...soll]; for (const f of ['rot', 'blau', 'gelb', 'grün', 'braun', 'orange', 'violett', 'schwarz']) { if (l.length >= Math.max(n, soll.length + 2)) break; if (!l.includes(f)) l.push(f); } const o = Object.keys(FARBE); return l.sort((x, y) => o.indexOf(x) - o.indexOf(y)); };

// ---------- Rhythmus ----------
/** "4 8 8 r4 4" → Abstände der Schläge in Vierteln (Pausen verlängern den Abstand davor) */
export const schlaege = werte => { const l = []; let t = 0; for (const x of String(werte).split(/[\s|]+/).filter(Boolean)) { const d = (4 / +x.replace(/\D/g, '')) * (x.endsWith('.') ? 1.5 : 1); if (!x.startsWith('r')) l.push(t); t += d; } return l; };
function rhythmusOk(soll, z) {
  if (z.length !== soll.length) return [false];
  if (soll.length < 2) return [true]; const a = soll.slice(1).map((x, i) => x - soll[i]), b = z.slice(1).map((x, i) => x - z[i]); const f = b.reduce((x, y) => x + y, 0) / a.reduce((x, y) => x + y, 0);
  // Jeder Abstand muss ungefähr stimmen, und lang muss neben kurz hörbar länger sein (sonst gilt gleichmäßiges Klopfen als richtig)
  const kontrast = i => [i - 1, i + 1].every(j => a[j] === undefined || !(a[i] / a[j] >= 1.4) || b[i] / b[j] >= 1.22) && [i - 1, i + 1].every(j => a[j] === undefined || !(a[j] / a[i] >= 1.4) || b[j] / b[i] >= 1.22);
  return [true, ...a.map((x, i) => Math.abs(b[i] / f - x) <= Math.max(.3, x * .38) && kontrast(i))];
}

// ---------- Wortgitter ----------
function legeGitter(a) {
  const W = a.woerter.map(x => x.toUpperCase()); const lang = Math.max(...W.map(x => x.length)); const N = Math.max(a.groesse || 0, lang, Math.ceil(Math.sqrt(W.join('').length * 1.9)), 6); const FU = 'ENRISTADHULGOMBKWZFP', UNFEIN = ['NAZI', 'TOT', 'SAU', 'MIST', 'DOOF', 'DUMM', 'MORD', 'POPO', 'SEX', 'GOTT', 'AFFE', 'HITL'];
  const RI = a.schraeg ? [[1, 0], [0, 1], [1, 1]] : [[1, 0], [0, 1]];
  for (let versuch = 0; versuch < 400; versuch++) {
    const r = zufall(a.seed + versuch * 101); const G = Array.from({ length: N }, () => Array(N).fill('')); const lage = {}; let gut = true;
    for (const w of [...W].sort((x, y) => y.length - x.length)) {
      let da = false; for (let k = 0; k < 90 && !da; k++) { const [dx, dy] = r.pick(RI); const x = r.int(0, N - 1 - dx * (w.length - 1)), y = r.int(0, N - 1 - dy * (w.length - 1)); if (x < 0 || y < 0) continue; if ([...w].every((c, i) => !G[y + dy * i][x + dx * i] || G[y + dy * i][x + dx * i] === c)) { [...w].forEach((c, i) => { G[y + dy * i][x + dx * i] = c; }); lage[w] = [x, y, dx, dy]; da = true; } }
      if (!da) { gut = false; break; }
    }
    if (!gut) continue; for (const z of G) for (let x = 0; x < N; x++) z[x] ||= r.pick([...FU]);
    // Jedes Wort darf nur einmal vorkommen (auch rückwärts), sonst ist „gefunden“ nicht eindeutig
    const zeilen = []; for (let i = 0; i < N; i++) { zeilen.push(G[i].join(''), G.map(z => z[i]).join('')); } for (let d = -N + 1; d < N; d++) { let s = ''; for (let i = 0; i < N; i++) if (i + d >= 0 && i + d < N) s += G[i][i + d]; zeilen.push(s); }
    const zahl = w => zeilen.reduce((n, z) => n + z.split(w).length - 1, 0); if (zeilen.some(z => UNFEIN.some(u => z.includes(u) && !W.some(w => w.includes(u))))) continue; if (W.some(w => zahl(w) !== 1 + W.filter(v => v !== w && v.includes(w)).length || (w !== [...w].reverse().join('') && zahl([...w].reverse().join(''))))) continue;
    return { N, G, lage, W };
  }
  return { N, G: [], lage: {}, W };
}

const gib = (t, extra) => { const n = t.length || 1, g = t.filter(Boolean).length; return { anteil: g / n, ok: g === n, teile: t, ...extra }; };
const zahlwort = v => String(v).replace('.', ',').replace('-', '−');

export const MACHEN = {
  /** Rhythmus nachklatschen (werte) oder Silben klatschen (silben:'Ba-na-ne') */
  klatschen: {
    bereite(a) { a.soll = a.silben ? a.silben.split('-').length : schlaege(a.werte).length; },
    teile: () => 2, da: (a, w) => (w?.z?.length || 0) >= Math.min(2, a.soll),
    bewerte(a, w) { const z = w?.z || []; if (a.silben) return gib([z.length === a.soll], { sag: `Du hast ${z.length}-mal geklatscht. Sprich das Wort langsam und klatsche bei jeder Silbe.` }); const s = schlaege(a.werte); return gib(rhythmusOk(s, z), { sag: z.length !== s.length ? `Du hast ${z.length}-mal geschlagen, es sind ${s.length} Schläge.` : 'Die Zahl der Schläge stimmt. Achte auf lange und kurze Abstände.' }); },
    loesung: a => (a.silben ? `~${a.silben}~ hat ${a.soll} ${a.soll === 1 ? 'Silbe' : 'Silben'}.` : `${a.soll} Schläge, genau in diesem Takt.`),
    muster: (a, f) => ({ z: a.silben ? Array.from({ length: a.soll + (f ? 2 : 0) }, (_, i) => i * 400) : schlaege(a.werte).map(x => x * 600).concat(f ? [9999, 10500] : []) }),
  },
  /** Töne auf dem Stabspiel nachspielen. still:true = nur nach Noten, ohne Vorspielen */
  nachspielen: {
    bereite(a) { a.soll = a.noten.replace(/\|/g, ' ').split(/\s+/).filter(x => x && x[0] !== 'r').map(x => x.replace(/\d+\.?$/, '')); a.staebe = (a.tasten || "c' d' e' f' g' a' h' c''").split(/\s+/); },
    teile: a => a.soll?.length || a.noten.replace(/\|/g, ' ').split(/\s+/).filter(x => x && x[0] !== 'r').length, da: (a, w) => (w?.length || 0) >= a.soll.length,
    bewerte: (a, w) => (w && w.length > a.soll.length ? { ...gib([false, ...a.soll.map(() => false)]) } : gib(a.soll.map((x, i) => w?.[i] === x))),
    loesung: a => a.soll.map(tonname).join(' – '), muster: (a, f) => (f ? a.soll.map(x => a.staebe.find(y => y !== x)) : [...a.soll]),
  },
  /** Farbe aus Tuben mischen */
  mischen: {
    bereite(a) { a.soll = a.misch || zutaten(a.ziel); a.tuben = a.farben || ['rot', 'gelb', 'blau', 'weiß', 'schwarz']; }, teile: () => 1, da: (a, w) => (w?.length || 0) >= 2,
    bewerte: (a, w) => gib([!!w && schluessel(w) === schluessel(a.soll)]), loesung: a => `${gross(a.ziel)} entsteht aus ${a.soll.map(gross).join(' und ').replace(/ und (?=.* und )/g, ', ')}.`,
    muster: (a, f) => (f ? a.tuben.filter(x => !a.soll.includes(x)).concat(a.soll).slice(0, 2) : [...a.soll]),
  },
  /** Bild ausmalen (szene + auftrag) oder beschriftete Felder färben (felder + legende) */
  ausmalen: {
    bereite(a, r) { if (a.felder) { a.felder = r.shuffle(a.felder); a.teil = a.felder.map((_, i) => 'f' + i); a.soll = Object.fromEntries(a.felder.map((f, i) => ['f' + i, a.legende?.[f[1]] || f[1]])); } else { a.teil = Object.keys(a.auftrag); a.soll = { ...a.auftrag }; } a.palette = farbenAus(a); },
    teile: a => (a.felder ? a.felder.length : Object.keys(a.auftrag).length), da: (a, w) => !!w && a.teil.every(x => w[x]), bewerte: (a, w) => gib(a.teil.map(x => w?.[x] === a.soll[x])),
    loesung: a => (a.felder ? a.felder.map(f => `${f[0]}: ${a.legende ? `${f[1]} (${a.legende[f[1]]})` : f[1]}`).join('\n') : a.teil.map(x => `${gross(x)}: ${a.soll[x]}`).join('\n')),
    muster: (a, f) => Object.fromEntries(a.teil.map(x => [x, f ? a.palette.find(y => y !== a.soll[x]) : a.soll[x]])),
  },
  /** Dinge an den richtigen Platz stellen: stell:[['cat','auf dem Tisch'], …] */
  hinstellen: {
    bereite(a, r) { a.dinge = r.shuffle(a.stell.map(x => x[0])); a.soll = Object.fromEntries(a.stell); a.plaetze = Object.keys(ORTE[a.ort]); }, teile: a => a.stell.length, da: (a, w) => !!w && a.dinge.every(x => w[x]),
    bewerte: (a, w) => gib(a.dinge.map(x => w?.[x] === a.soll[x])), loesung: a => a.stell.map(([d, o]) => `:${d}: ${a.en ? ORTE[a.ort][o][0] : o}`).join('\n'),
    muster: (a, f) => (f ? Object.fromEntries(a.dinge.map((x, i) => [x, a.plaetze.filter(p => p !== a.soll[x])[i]])) : { ...a.soll }),
  },
  /** Regler auf einen Wert schieben */
  einstellen: {
    bereite(a) { const g = GERAETE[a.geraet]; a.von ??= g[0]; a.bis ??= g[1]; a.schritt ??= g[2]; a.einheit ??= g[3]; a.start ??= a.von < 0 ? 0 : a.von; if (a.start === a.ziel) a.start = a.von; }, teile: () => 1, da: (a, w) => typeof w === 'number',
    bewerte: (a, w) => gib([typeof w === 'number' && Math.abs(w - a.ziel) <= (a.genau || 0) + 1e-6]), loesung: a => `${zahlwort(a.ziel)} ${a.einheit}`, muster: (a, f) => (f ? (a.ziel === a.bis ? a.von : a.bis) : a.ziel),
  },
  /** Gewichte auflegen, bis die Waage im Gleichgewicht ist */
  wiegen: {
    bereite(a) { const g = GEWICHTE.filter(x => x <= a.gramm); const n = new Set(MACHEN.wiegen.muster({ gramm: a.gramm })); for (const x of [...g].reverse()) { if (n.size >= 6) break; n.add(x); } a.steine = a.gewichte || [...n].sort((x, y) => x - y); }, teile: () => 1, da: (a, w) => (w?.length || 0) > 0, bewerte: (a, w) => gib([!!w && w.reduce((x, y) => x + y, 0) === a.gramm]),
    loesung: a => { const l = MACHEN.wiegen.muster(a); return `${l.map(gewicht).join(' + ')} = ${gewicht(a.gramm)}`; },
    muster(a, f) { let c = a.gramm; const l = []; for (const s of [...(a.steine || GEWICHTE)].sort((x, y) => y - x)) while (c >= s) { l.push(s); c -= s; } return f ? (l.length > 1 ? l.slice(1) : [...l, ...l]) : l; },
  },
  /** Mitmachen mit Uhr (dauer in Sekunden) oder mit Zahl (mal). Zählt immer als geschafft. */
  bewegen: { bereite() {}, teile: () => 1, da: (a, w) => !!w?.ok, bewerte: (a, w) => gib([!!w?.ok]), loesung: () => '', muster: () => ({ ok: true }) },
  /** Freies Malen, auf Wunsch mit Spiegelung. Zählt, sobald etwas auf dem Blatt ist. */
  zeichnen: { bereite(a) { a.palette = a.farben || ['rot', 'orange', 'gelb', 'grün', 'blau', 'violett', 'rosa', 'braun', 'schwarz']; }, teile: () => 1, da: (a, w) => (w?.n || 0) >= (a.min || 5), bewerte: (a, w) => gib([(w?.n || 0) >= (a.min || 5)]), loesung: () => '', muster: a => ({ n: a.min || 5 }) },
  /** Wörter im Buchstabengitter finden */
  suchgitter: {
    bereite(a) { const g = legeGitter(a); a.gitter = g.G; a.lage = g.lage; a.soll = g.W; }, teile: a => a.woerter.length, da: (a, w) => (w?.length || 0) >= a.soll.length, bewerte: (a, w) => gib(a.soll.map(x => !!w?.includes(x))), loesung: a => a.woerter.join(', '),
    muster: (a, f) => (f ? a.soll.slice(1) : [...a.soll]),
  },
};
export const gross = s => String(s)[0].toUpperCase() + String(s).slice(1);
export const gewicht = g => (g >= 1000 && g % 1000 === 0 ? `${g / 1000} kg` : `${g} g`);
export const tonname = x => { const m = String(x).match(/^([a-h])(is|es|s)?('*)$/); return m ? (m[1] + (m[2] || '')) + (m[3].length > 1 ? "''" : "'") : x; };
/** Diese Arten zählen immer als geschafft und stehen nicht in Proben. */
export const MITMACH = ['sprechen', 'spur', 'klatschen', 'bewegen', 'zeichnen'];
