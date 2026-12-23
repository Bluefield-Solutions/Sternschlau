// Gemeinsame Helfer für Mathematik Klasse 3 und 4 (nur Inhalte, keine Oberfläche).

// ---------- Zahlen und Größen schreiben ----------
/** 45000 → '45 000' (schmales geschütztes Leerzeichen) */
export const z = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
/** 345 (Cent) → '3,45' */
export const kz = ct => `${z(Math.floor(ct / 100))},${String(ct % 100).padStart(2, '0')}`;
/** 345 (Cent) → '3,45 €' */
export const eu = ct => (ct % 100 === 0 && ct >= 100 ? `${z(ct / 100)}\u00a0€` : `${kz(ct)}\u00a0€`);
/** immer mit Komma: 300 → '3,00 €' */
export const euk = ct => `${kz(ct)}\u00a0€`;
/** 145 (cm) → '1,45 m' */
export const mk = cm => `${kz(cm)}\u00a0m`;
export const zwei = n => String(n).padStart(2, '0');
/** Minuten seit Mitternacht → '14:05' */
export const uz = m => `${Math.floor(m / 60) % 24}:${zwei(m % 60)}`;
export const pl = (n, ein, viele) => `${z(n)} ${n === 1 ? ein : viele}`;
export const summe = l => l.reduce((a, b) => a + b, 0);

// ---------- Kurzformen für Aufgaben ----------
// Zufällige Zahlen dürfen die Lösung nicht schon in der Frage verraten und nie negativ werden: dann wird neu gewürfelt.
const zahlenIn = t => String(t ?? '').replace(/(\d)\u202f(?=\d)/g, '$1').match(/\d+(,\d+)?/g) || [];
const doppelt = l => new Set(l.map(String)).size !== l.length;
const brauchbar = x => !x.nochmal && !(x.t === 'wahl' && doppelt(x.a)) && !(x.t === 'mehrfach' && doppelt([...x.r, ...x.x])) && !(x.t === 'eingabe' && [...zahlenIn(x.f), ...zahlenIn(x.tipp)].includes(zahlenIn(x.r[0])[0])) && !(x.t === 'luecke' && /\{-/.test(x.text));
const sicher = gen => r => { let x; for (let i = 0; i < 25; i++) { x = gen(r); if (brauchbar(x)) break; } delete x.nochmal; return x; };
export const G = (s, gen) => ({ s, gen: sicher(gen) });
export const P = (p, gen) => ({ p, gen: sicher(gen) });
const glied = x => (typeof x === 'number' && x > 1000 ? z(x) : x); // große Lösungen lesbar zeigen
export const ein = (f, r, o) => ({ t: 'eingabe', f, r: [].concat(r).map(glied), num: true, ...o });
export const wahl = (f, a, o) => ({ t: 'wahl', f, a, ...o });
export const re = (f, aufg, o) => ({ t: 'rechnen', f, aufg: aufg.map(([x, y]) => [x, glied(y)]), ...o });
export const lu = (f, text, o) => ({ t: 'luecke', f, text, ...o });
export const wf = (f, aussagen, o) => ({ t: 'wahrfalsch', f, aussagen, ...o });
export const ord = (f, reihe, o) => ({ t: 'ordnen', f, reihe, ...o });
export const sch = (f, op, a, b, o) => ({ t: 'schriftlich', f, op, a, b, ...o });

/** Antwortliste: richtige zuerst, dann verschiedene plausible falsche (Zahlen ≥ 0). */
export const opt = (richtig, falsche, n = 4, form = x => x) => {
  const l = [richtig];
  for (const x of falsche) if (l.length < n && !l.includes(x) && !(typeof x === 'number' && (x < 0 || !Number.isInteger(x)))) l.push(x);
  return l.map(form);
};
/** n verschiedene Ergebnisse eines Erzeugers (verschieden nach schluessel). */
export const viele = (n, mach, schluessel = JSON.stringify) => {
  const l = [], s = new Set();
  for (let i = 0; l.length < n && i < 400; i++) { const x = mach(i), k = schluessel(x); if (!s.has(k)) { s.add(k); l.push(x); } }
  return l;
};
/** Zahl mit Bedingung suchen */
export const bis = (mach, ok, max = 600) => { let x; for (let i = 0; i < max; i++) { x = mach(); if (ok(x)) return x; } throw new Error('keine passende Zahl gefunden'); };
/** Zeichen einsetzen: paare = [['3 + 4', 7, '8', 8], …] */
export const vgl = (paare, f = 'Setze ein: >, < oder =', o) => {
  const zei = paare.map(([, a, , b]) => (a > b ? '>' : a < b ? '<' : '='));
  return { t: 'luecke', f, text: paare.map(([l, , r], i) => `${l} {${zei[i]}} ${r}`).join('\n'), w: ['>', '<', '='].filter(x => !zei.includes(x)), ...o };
};
export const aus = (r, liste) => r.pick(liste)();

// ---------- Kinder und Figuren ----------
const KINDER = [['Mila', 1], ['Jonas', 0], ['Amir', 0], ['Emma', 1], ['Luis', 0], ['Sofia', 1], ['Ben', 0], ['Aylin', 1], ['Paul', 0], ['Nele', 1], ['Elias', 0], ['Hanna', 1],
  ['Tarik', 0], ['Marie', 1], ['Felix', 0], ['Zoe', 1], ['Samuel', 0], ['Ida', 1], ['Leon', 0], ['Linh', 1], ['David', 0], ['Greta', 1], ['Korbinian', 0], ['Selin', 1],
  ['Theo', 0], ['Lina', 1], ['Matteo', 0], ['Vroni', 1], ['Emil', 0], ['Noor', 1], ['Xaver', 0], ['Milena', 1]];
const person = ([n, w]) => (w
  ? { n, er: 'sie', Er: 'Sie', sein: 'ihr', Sein: 'Ihr', seine: 'ihre', seinen: 'ihren', seiner: 'ihrer', ihm: 'ihr', ihn: 'sie', w: true }
  : { n, er: 'er', Er: 'Er', sein: 'sein', Sein: 'Sein', seine: 'seine', seinen: 'seinen', seiner: 'seiner', ihm: 'ihm', ihn: 'ihn', w: false });
export const kind = r => person(r.pick(KINDER));
export const kinder = (r, n) => r.sample(KINDER, n).map(person);
const FIGUREN = [['Der kleine Drache', 'dragon-face'], ['Der Roboter Rudi', 'robot'], ['Der Rabe Rupert', 'blackbird'], ['Der Waschbär', 'raccoon'], ['Der Fuchs', 'fox'],
  ['Der Papagei', 'parrot'], ['Das Schulgespenst', 'ghost'], ['Der Pinguin', 'penguin'], ['Der Zauberlehrling', 'magic-wand']];
export const figur = r => { const [n, bild] = r.pick(FIGUREN); return { n, bild, er: n.startsWith('Das') ? 'es' : 'er', Er: n.startsWith('Das') ? 'Es' : 'Er' }; };
export const LOB = ['Genau hingeschaut!', 'Gut aufgepasst!', 'Das war Detektivarbeit!'];

/** Eine von mehreren Rechnungen ist falsch. */
export const fehlerFinder = (r, richtige, falsch, e, o) => {
  const g = figur(r), links = x => String(x).split('=')[0];
  return { nochmal: [falsch, ...richtige].map(links).some((x, i, l) => l.indexOf(x) !== i), t: 'wahl', f: `${g.n} hat gerechnet. Eine Rechnung stimmt nicht. Welche?`, bild: g.bild, a: [falsch, ...richtige], e, tipp: 'Rechne jede Aufgabe selbst nach. Achte besonders auf die Einer.', ...o };
};

// ---------- typische Fehler ----------
const zif = n => String(n).split('').reverse().map(Number);
const ausZif = l => Number(l.reverse().join(''));
/** Addieren ohne Übertrag */
export const ohneUebertrag = (...l) => { const s = l.map(zif), m = Math.max(...s.map(x => x.length)); return ausZif(Array.from({ length: m }, (_, i) => summe(s.map(x => x[i] || 0)) % 10)); };
/** Subtrahieren: immer kleinere von größerer Ziffer */
export const verdreht = (a, b) => { const x = zif(a), y = zif(b); return ausZif(x.map((d, i) => Math.abs(d - (y[i] || 0)))); };
/** Subtrahieren: getauscht, aber den getauschten Zehner/Hunderter nicht weggenommen */
export const nichtGetauscht = (a, b) => { const x = zif(a), y = zif(b); return ausZif(x.map((d, i) => (d - (y[i] || 0) + 10) % 10)); };
/** Malnehmen ohne Übertrag */
export const malOhneUebertrag = (a, m) => ausZif(zif(a).map((d, i, l) => (i === l.length - 1 ? d * m : (d * m) % 10)).flatMap((d, i, l) => (i === l.length - 1 ? zif(d) : [d])));

// ---------- Bilder ----------
const STELLEN = ['M', 'HT', 'ZT', 'T', 'H', 'Z', 'E'];
/** Zahlen stellengerecht untereinander. zahlen/erg dürfen Strings mit Platzhaltern sein. merk = Übertragszeile, z. B. '1 1 ' */
export const unter = (op, zahlen, erg, merk) => {
  const l = [...zahlen, erg ?? '', merk ?? ''].map(String), w = Math.max(...l.map(x => x.length));
  const zeile = (kopf, x) => [kopf, ...String(x).padStart(w, ' ').split('').map(c => (c === ' ' ? '' : c))];
  const zeilen = zahlen.map((x, i) => zeile(i ? op : '', x));
  if (merk) zeilen.push(zeile('', merk));
  if (erg !== undefined) zeilen.push(zeile('=', erg));
  return { v: 'stellentafel', spalten: ['', ...STELLEN.slice(-w)], zeilen };
};
export const tafel = (...zahlen) => { const l = zahlen.map(String), w = Math.max(...l.map(x => x.length)); return { v: 'stellentafel', spalten: STELLEN.slice(-w), zeilen: l.map(x => x.padStart(w, ' ').split('').map(c => (c === ' ' ? '' : c))) }; };
/** Klecksaufgabe: in n Spalten ist je eine Ziffer verdeckt (A, B, C …). op '+' oder '−'. */
export function klecks(r, op, a, b, n) {
  const zeilen = [String(a), String(b), String(op === '+' ? a + b : a - b)], w = Math.max(...zeilen.map(x => x.length));
  const gross = zeilen.map(x => x.padStart(w, ' '));
  const spalten = r.sample([...Array(w).keys()].filter(i => gross.filter(x => x[i] !== ' ').length === 3), n).sort((x, y) => x - y);
  const loes = [], neu = gross.map(x => x.split(''));
  spalten.forEach((s, i) => { const y = r.int(0, 2); loes.push(neu[y][s]); neu[y][s] = 'ABCD'[i]; });
  const t = neu.map(x => x.join('').trimStart());
  return { vis: unter(op, [t[0], t[1]], t[2]), text: loes.map((x, i) => `Klecks ${'ABCD'[i]} = {${x}}`).join('\n'), loes, a, b, erg: Number(zeilen[2]) };
}
/** Zahlenmauer mit unterster Reihe b; versteckt = Liste [reihe, stelle]; Beschriftung '?' oder A, B, C */
export function mauer(basis, versteckt) {
  const reihen = [basis.slice()]; while (reihen[reihen.length - 1].length > 1) { const u = reihen[reihen.length - 1]; reihen.push(u.slice(1).map((x, i) => x + u[i])); }
  const voll = reihen.map(x => x.slice()); const loes = versteckt.map(([y, x]) => voll[y][x]);
  versteckt.forEach(([y, x], i) => { reihen[y][x] = versteckt.length === 1 ? '?' : 'ABCDEF'[i]; });
  return { vis: { v: 'zahlenmauer', reihen: reihen.map(l => l.map(x => (x > 1000 ? z(x) : x))) }, loes, voll, text: loes.map((x, i) => `${'ABCDEF'[i]} = {${z(x)}}`).join('\n') };
}

// ---------- Würfelnetze ----------
/** Rollt einen Würfel über das Netz. Ergebnis: Flächennummer je Feld oder null, wenn sich kein Würfel falten lässt. */
export function falte(felder) {
  const key = ([x, y]) => `${x},${y}`, da = new Set(felder.map(key)), erg = new Map();
  const start = { u: 0, o: 5, n: 1, s: 4, w: 2, e: 3 };
  const roll = {
    n: q => ({ u: q.n, o: q.s, n: q.o, s: q.u, w: q.w, e: q.e }), s: q => ({ u: q.s, o: q.n, n: q.u, s: q.o, w: q.w, e: q.e }),
    e: q => ({ u: q.e, o: q.w, n: q.n, s: q.s, e: q.o, w: q.u }), w: q => ({ u: q.w, o: q.e, n: q.n, s: q.s, w: q.o, e: q.u }) };
  const lauf = ([x, y], q) => { if (!da.has(`${x},${y}`) || erg.has(`${x},${y}`)) return; erg.set(`${x},${y}`, q.u); lauf([x, y - 1], roll.n(q)); lauf([x, y + 1], roll.s(q)); lauf([x + 1, y], roll.e(q)); lauf([x - 1, y], roll.w(q)); };
  lauf(felder[0], start);
  const l = felder.map(f => erg.get(key(f)));
  return l.length === 6 && new Set(l).size === 6 && !l.includes(undefined) ? l : null;
}
const bild2netz = s => s.split('/').flatMap((z, y) => [...z].map((c, x) => (c === '#' ? [x, y] : null)).filter(Boolean));
export const NETZE = ['.#../####/.#..', '#.../####/#...', '#.../####/.#..', '#.../####/..#.', '#.../####/...#', '.#../####/..#.', '###../..###', '##../.###/.#..', '##../.###/..#.', '##../.###/...#', '##../.##./..##'].map(bild2netz);
export const KEINE = ['######', '###/###', '##../####', '.##./####', '####./...##', '#..#/####', '###/.##/.#.', '##/##/.#/.#', '.#.../#####', '#..../#####', '#.#/###/.#.', '####/#.../#...'].map(bild2netz);
/** zufällig drehen und spiegeln */
export function drehe(r, felder) {
  let l = felder.map(f => f.slice()); const q = r.int(0, 3);
  for (let i = 0; i < q; i++) l = l.map(([x, y]) => [-y, x]);
  if (r.chance(.5)) l = l.map(([x, y]) => [-x, y]);
  const mx = Math.min(...l.map(f => f[0])), my = Math.min(...l.map(f => f[1]));
  return l.map(([x, y]) => [x - mx, y - my]);
}
/** Würfelbau ohne unsichtbare Türme: vordere Reihen nie höher als die dahinter. */
export function bau(r, breite, tiefe, max) {
  const p = [Array.from({ length: breite }, () => r.int(Math.min(2, max), max))];
  while (p.length < tiefe) { const h = p[p.length - 1]; p.push(h.map((_, x) => r.int(p.length === 1 ? 1 : 0, Math.min(...h.slice(Math.max(0, x - 1), x + 2))))); }
  return p;
}
export const bauplan = p => ({ v: 'tabelle', kopf: p[0].map((_, i) => `${i + 1}. Turm`), zeilen: p });
/** Rechteck als vier Linien für vis gitter */
export const kasten = (x, y, b, h) => [[x, y, x + b, y], [x + b, y, x + b, y + h], [x, y + h, x + b, y + h], [x, y, x, y + h]];
export const rechteck = (x, y, b, h) => Array.from({ length: b * h }, (_, i) => [x + (i % b), y + Math.floor(i / b)]);
/** Umfang einer Kästchenfigur */
export const umfang = f => { const s = new Set(f.map(String)); return summe(f.map(([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !s.has(`${x + a},${y + b}`)).length)); };

// ---------- Zahlwörter ----------
const EIN = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const ZIG = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const unter100 = (n, ende) => (n === 1 ? (ende ? 'eins' : 'ein') : n < 20 ? EIN[n] : (n % 10 ? EIN[n % 10] + 'und' : '') + ZIG[Math.floor(n / 10)]);
const unter1000 = (n, ende) => (n >= 100 ? EIN[Math.floor(n / 100)] + 'hundert' : '') + (n % 100 ? unter100(n % 100, ende) : '');
export const wort = n => (n === 1000000 ? 'eine Million' : (n >= 1000 ? unter1000(Math.floor(n / 1000), false) + 'tausend' : '') + unter1000(n % 1000, true));

// ---------- Lehrplan-Abgleich: Kippen, deckungsgleiche Netze, Begriffstripel, Balken, Bandornamente ----------
export { punktwolke, randL, lForm } from './_mathe12.js';
/** Würfel kippen: o oben, u unten, v vorne, h hinten, r rechts, l links */
export const KIPP = {
  'nach rechts': w => ({ ...w, o: w.l, r: w.o, u: w.r, l: w.u }), 'nach links': w => ({ ...w, o: w.r, l: w.o, u: w.l, r: w.u }),
  'nach vorne': w => ({ ...w, o: w.h, v: w.o, u: w.v, h: w.u }), 'nach hinten': w => ({ ...w, o: w.v, h: w.o, u: w.h, v: w.u }),
};
const WOHER = { 'nach rechts': ['links', 'l'], 'nach links': ['rechts', 'r'], 'nach vorne': ['hinten', 'h'], 'nach hinten': ['vorne', 'v'] };
/** Spielwürfel n-mal kippen; Ergebnis mit Schritt-für-Schritt-Erklärung */
export function kippen(r, n) {
  const R = Object.keys(KIPP), GEGEN = { 'nach rechts': 'nach links', 'nach links': 'nach rechts', 'nach vorne': 'nach hinten', 'nach hinten': 'nach vorne' };
  let w = { o: 1, u: 6, v: 2, h: 5, r: 3, l: 4 }; for (let i = r.int(2, 6); i > 0; i--) w = KIPP[r.pick(R)](w);
  const start = w, wege = [], e = [];
  for (let i = 0; i < n; i++) { const d = r.pick(R.filter(x => x !== GEGEN[wege[i - 1]])), [wo, q] = WOHER[d]; e.push(`${n > 1 ? `${i + 1}. ${d[0].toUpperCase() + d.slice(1)}` : d[0].toUpperCase() + d.slice(1)}: Die ${w[q]} von ${wo} kommt nach oben.`); w = KIPP[d](w); wege.push(d); }
  return { start, wege, oben: w.o, e: e.join(' '), ende: w };
}
/** zwei Würfelnetze: deckungsgleich (gedreht oder gespiegelt) oder verschieden */
export const netzPaar = (r, gleich) => { const i = r.int(0, NETZE.length - 1), j = gleich ? i : bis(() => r.int(0, NETZE.length - 1), x => x !== i); const a = drehe(r, NETZE[i]); return [a, bis(() => drehe(r, NETZE[j]), b => `${b.map(String).sort()}` !== `${a.map(String).sort()}`, 60)]; };
/** Begriffstripel: drei Angaben, die zusammengehören; eine fehlt */
const TRIPEL = [
  { m: 1, f: 'Der Sportverein kauft neue Bälle. Jeder kostet gleich viel.', b: 'soccer-ball', k: ['Preis für 1 Ball', 'Anzahl der Bälle', 'Gesamtpreis'], eh: ['€', 'Bälle', '€'] },
  { m: 1, f: 'Eine Gruppe macht eine Radtour. Jeden Tag fährt sie gleich weit.', b: 'bicycle', k: ['Kilometer an 1 Tag', 'Anzahl der Tage', 'ganze Strecke'], eh: ['km', 'Tage', 'km'] },
  { m: 1, f: 'Im Theater ist jede Reihe gleich lang.', b: 'performing-arts', k: ['Plätze in 1 Reihe', 'Anzahl der Reihen', 'alle Plätze'], eh: ['Plätze', 'Reihen', 'Plätze'] },
  { m: 0, f: 'Eine Kiste wird mit Äpfeln gefüllt und gewogen.', b: 'red-apple', g: [450, 1900], k: ['leere Kiste', 'Äpfel', 'volle Kiste'], eh: ['g', 'g', 'g'] },
  { m: 0, f: 'Der Kilometerzähler im Bus zählt bei jeder Fahrt weiter.', b: 'bus', k: ['Stand am Anfang', 'gefahren', 'Stand am Ende'], eh: ['km', 'km', 'km'] },
  { m: 0, f: 'Auf dem Sparbuch vom Förderverein der Schule kommt Geld dazu.', b: 'money-bag', g: [1200, 7800], k: ['Geld am Anfang', 'dazu gespart', 'Geld am Ende'], eh: ['€', '€', '€'] },
];
export function tripel(r, gross = false) {
  const t = r.pick(TRIPEL), i = r.int(0, 2); let a, b;
  if (t.m) { a = gross ? r.int(24, 68) : r.int(6, 24); b = r.int(3, 9); } else { a = gross ? r.int(...(t.g || [1200, 38000])) : r.int(120, 480); b = gross ? r.int(150, 9800) : r.int(35, 410); }
  const w = [a, b, t.m ? a * b : a + b], Z = w.map(z);
  const e = t.m ? [`${Z[2]} : ${Z[1]} = ${Z[0]}`, `${Z[2]} : ${Z[0]} = ${Z[1]}`, `${Z[0]} · ${Z[1]} = ${Z[2]}`][i] : [`${Z[2]} − ${Z[1]} = ${Z[0]}`, `${Z[2]} − ${Z[0]} = ${Z[1]}`, `${Z[0]} + ${Z[1]} = ${Z[2]}`][i];
  return { f: `${t.f} Welche Angabe fehlt im Begriffstripel?`, bild: t.b, loes: w[i], einheit: t.eh[i], w, i, mal: t.m, vis: { v: 'tabelle', kopf: t.k, zeilen: [Z.map((x, j) => (j === i ? '?' : `${x} ${t.eh[j]}`))] }, e, tipp: t.m ? (i === 2 ? 'Ein Teil und wie oft: Das nimmst du mal.' : 'Du kennst das Ganze. Teile rückwärts.') : (i === 2 ? 'Am Anfang plus das, was dazukommt.' : 'Du kennst das Ende. Rechne rückwärts mit minus.') };
}
/** Balkendiagramm (liegende Balken): daten [[Name, Kästchen], …] */
export const balkenD = (daten, kopf = ['', '']) => { const M = Math.max(...daten.map(d => d[1])); return { v: 'tabelle', kopf, zeilen: daten.map(([n, w]) => [n, '■'.repeat(w) + '□'.repeat(M - w)]) }; };
/** Grundstück eines Bandornaments (b breit, 3 hoch), achsensymmetrisch oder nicht */
export const spiegelbild = (l, b) => l.map(([x, y]) => [b - 1 - x, y]);
export const istSym = (l, b) => `${l.map(String).sort()}` === `${spiegelbild(l, b).map(String).sort()}`;
export const stueck = (r, b, sym) => bis(() => { const l = []; for (let y = 0; y < 3; y++) for (let x = 0; x < b; x++) if (r.chance(.5)) l.push([x, y]); const li = l.filter(([x]) => x < (b - 1) / 2); return sym ? [...li, ...spiegelbild(li, b), ...l.filter(([x]) => x === (b - 1) / 2)] : l; }, l => l.length >= 4 && l.length <= 3 * b - 3 && istSym(l, b) === sym && new Set(l.map(p => p[0])).size === b);
/** Band aus n Stücken; fehler = Nummer des falschen Stücks (1 …) und Kästchen, das umspringt */
export const band = (st, b, n, fehler, wo) => ({ v: 'gitter', breite: b * n, hoehe: 3, zellen: Array.from({ length: n }, (_, i) => { const l = i + 1 === fehler ? (st.some(p => p + '' === wo + '') ? st.filter(p => p + '' !== wo + '') : [...st, wo]) : st; return l.map(([x, y]) => [x + i * b, y, i % 2 ? 'gelb' : 'blau']); }).flat(), linien: Array.from({ length: n - 1 }, (_, i) => [(i + 1) * b, 0, (i + 1) * b, 3]) });
/** Fermi-Aufgabe in Schritten: mit Näherungswerten zu einer guten Schätzung */
export function fermi(r, gross = false) {
  const k = kind(r), n = r.int(3, 6) * 2, t = r.int(2, 3), p = r.int(3, 5), s = r.int(2, 4), a = r.int(18, 22), at = r.pick([15, 18, 20]);
  return r.pick(gross ? [
    { f: `Wie oft atmest du an einem ganzen Tag? ${k.n} zählt in einer Minute ungefähr ${at} Atemzüge.`, b: 'nose', text: `in 1 Stunde ungefähr {${z(60 * at)}}-mal\nin 24 Stunden ungefähr {${z(1440 * at)}}-mal`, e: `${at} · 60 = ${z(60 * at)} in einer Stunde. ${z(60 * at)} · 24 = ${z(1440 * at)} am Tag. Beim Rennen sind es mehr, beim Schlafen weniger.` },
    { f: `Wie viel Wasser verbraucht eine Familie mit ${p} Personen? Eine Person braucht ungefähr 120 l am Tag, mit Duschen, Waschen und Spülen.`, b: 'shower', text: `an einem Tag ungefähr {${p * 120}} l\nin einer Woche ungefähr {${z(p * 840)}} l`, e: `${p} · 120 l = ${p * 120} l. Mal 7 Tage: ${z(p * 840)} l. Das sind ungefähr ${Math.round(p * 840 / 150)} volle Badewannen.` },
    { f: `Wie viele Schritte machst du auf dem Schulweg in einem Schuljahr? Der Weg ist 1 km lang. Ein Schritt ist ungefähr einen halben Meter lang. Ein Schuljahr hat ungefähr 190 Tage.`, b: 'footprints', text: `ein Weg: ungefähr {${z(2000)}} Schritte\nhin und zurück: {${z(4000)}} Schritte\nim Schuljahr: {${z(760000)}} Schritte`, e: 'Zwei Schritte sind ungefähr 1 m. Für 1 km brauchst du also ungefähr 2 000 Schritte. Dann rechnest du 190 · 4 000.' },
    { f: 'Wie viele Wörter stehen in einem Kinderbuch? In einer Zeile stehen ungefähr 9 Wörter, auf einer Seite ungefähr 20 Zeilen.', b: 'open-book', text: `auf einer Seite ungefähr {180} Wörter\nauf ${n * 20} Seiten ungefähr {${z(180 * n * 20)}} Wörter`, e: `9 · 20 = 180. Dann 180 · ${n * 20} = ${z(180 * n * 20)}. Seiten mit Bildern haben weniger, aber die Größe stimmt.` },
  ] : [
    { f: `Wie viele Pausensemmeln braucht eine Schule am Tag? Es gibt ${n} Klassen mit ungefähr 25 Kindern. Ungefähr jedes zweite Kind kauft eine Semmel.`, b: 'bread', text: `Kinder in der Schule: ungefähr {${n * 25}}\nSemmeln: ungefähr {${n * 25 / 2}}`, e: `${n} · 25 = ${n * 25}. Die Hälfte davon ist ${n * 25 / 2}.` },
    { f: `Wie lange putzt du in einem Monat Zähne? Einmal putzen dauert ungefähr ${t} Minuten, und du putzt zweimal am Tag. Rechne mit 30 Tagen.`, b: 'toothbrush', text: `an einem Tag: {${2 * t}} Minuten\nin einem Monat: {${60 * t}} Minuten\nDas sind {${t}} Stunden.`, e: `2 · ${t} = ${2 * t} Minuten am Tag. 30 · ${2 * t} = ${60 * t} Minuten.` },
    { f: `Wie viel trinkt deine ganze Klasse an einem Vormittag? In der Klasse sind ${a % 2 ? a + 1 : a} Kinder. Jedes trinkt ungefähr einen halben Liter.`, b: 'cup-with-straw', text: `2 Kinder trinken zusammen {1} l.\nAlle zusammen trinken ungefähr {${(a % 2 ? a + 1 : a) / 2}} l.`, e: `Immer zwei Kinder trinken zusammen 1 l. Es sind ${(a % 2 ? a + 1 : a) / 2} Paare.` },
    { f: `Wie hoch wird ein Turm aus allen Heften der Klasse? Es sind 20 Kinder mit je ${p} Heften. 10 Hefte übereinander sind ungefähr 3 cm hoch.`, b: 'books', text: `alle Hefte: {${20 * p}}\nHöhe vom Turm: ungefähr {${6 * p}} cm`, e: `20 · ${p} = ${20 * p} Hefte. Das sind ${2 * p} Zehnerstapel mit je 3 cm: ${6 * p} cm.` },
  ]);
}
