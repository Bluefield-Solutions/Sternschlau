// Gemeinsame Bausteine für Mathematik Klasse 1 und 2: Zufallspaare, Rechengeschichten, Aufgabenfabriken.
// Jede Fabrik liefert eine Funktion r => Aufgabe (siehe spec/INHALT.md, dynamische Aufgaben).
export const M = '−', MAL = '·';
export const KINDER = ['Mila', 'Emir', 'Jonas', 'Aylin', 'Ben', 'Paula', 'Nora', 'Luis', 'Hana', 'Theo', 'Zoe', 'Amina', 'Korbinian', 'Milan', 'Ida', 'Tarik', 'Marie', 'Xaver', 'Sofia', 'Noah'];
export const TIERE = [['rabbit', 'Hase', 'Hasen'], ['hedgehog', 'Igel', 'Igel'], ['frog', 'Frosch', 'Frösche'], ['duck', 'Ente', 'Enten'], ['ewe', 'Schaf', 'Schafe'], ['honeybee', 'Biene', 'Bienen'],
  ['snail', 'Schnecke', 'Schnecken'], ['lady-beetle', 'Marienkäfer', 'Marienkäfer'], ['butterfly', 'Schmetterling', 'Schmetterlinge'], ['fish', 'Fisch', 'Fische'], ['dog', 'Hund', 'Hunde'], ['cat', 'Katze', 'Katzen'],
  ['owl', 'Eule', 'Eulen'], ['penguin', 'Pinguin', 'Pinguine'], ['turtle', 'Schildkröte', 'Schildkröten'], ['fox', 'Fuchs', 'Füchse'], ['cow', 'Kuh', 'Kühe'], ['baby-chick', 'Küken', 'Küken']];
export const SACHEN = [['red-apple', 'Apfel', 'Äpfel'], ['pear', 'Birne', 'Birnen'], ['strawberry', 'Erdbeere', 'Erdbeeren'], ['soccer-ball', 'Ball', 'Bälle'], ['star', 'Stern', 'Sterne'], ['balloon', 'Luftballon', 'Luftballons'],
  ['pretzel', 'Breze', 'Brezen'], ['cookie', 'Keks', 'Kekse'], ['tulip', 'Tulpe', 'Tulpen'], ['pencil', 'Stift', 'Stifte'], ['mushroom', 'Pilz', 'Pilze'], ['chestnut', 'Kastanie', 'Kastanien'],
  ['carrot', 'Karotte', 'Karotten'], ['gem-stone', 'Edelstein', 'Edelsteine'], ['key', 'Schlüssel', 'Schlüssel'], ['wrapped-gift', 'Geschenk', 'Geschenke'], ['lemon', 'Zitrone', 'Zitronen']];
export const ALLES = [...TIERE, ...SACHEN];

// ---------- kleine Helfer ----------
export const U = (s, ...l) => l.map(x => (typeof x === 'function' ? { s, gen: x } : { s, ...x }));
export const P = (p, x) => (typeof x === 'function' ? (p ? { p, gen: x } : { gen: x }) : (p ? { p, ...x } : { ...x }));
/** überschreibt Felder einer Fabrikaufgabe, z. B. den Arbeitsauftrag */
export const mit = (g, o) => r => { const a = g(r); return { ...a, ...(typeof o === 'function' ? o(a, r) : o) }; };
export const zz = (n, ein, mehr) => `${n} ${n === 1 ? ein : mehr}`;
export const mal = (bild, n) => `:${bild}:`.repeat(n);
const EIN = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
const ZEHN = ['', 'zehn', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
export const wort = n => {
  if (n <= 12) return EIN[n]; if (n === 100) return 'hundert'; const z = Math.floor(n / 10), e = n % 10;
  if (z === 1) return ({ 6: 'sech', 7: 'sieb' }[e] || EIN[e]) + 'zehn';
  return e ? (e === 1 ? 'ein' : EIN[e]) + 'und' + ZEHN[z] : ZEHN[z];
};
/** n verschiedene Dinge erzeugen; schluessel bestimmt, was als gleich gilt */
export function versch(r, n, neu, schluessel = JSON.stringify) {
  const l = [], s = new Set();
  for (let i = 0; i < 400 && l.length < n; i++) { const x = neu(r, l), k = String(schluessel(x)); if (!s.has(k)) { s.add(k); l.push(x); } }
  return l;
}
/** falsche Antworten: erst typische Fehler, dann Nachbarn */
export function falsch(r, ok, kand = [], n = 3, min = 0, max = 100) {
  const l = []; const nimm = x => { if (Number.isInteger(x) && x >= min && x <= max && x !== ok && !l.includes(x) && l.length < n) l.push(x); };
  r.shuffle(kand).forEach(nimm); r.shuffle([ok - 1, ok + 1]).forEach(nimm); r.shuffle([ok - 2, ok + 2]).forEach(nimm);
  for (let d = 3; d < 40 && l.length < n; d++) { nimm(ok + d); nimm(ok - d); }
  return l;
}
export const rech = (a, o, b) => (o === '+' ? a + b : o === M ? a - b : o === MAL ? a * b : a / b);
export const T = (a, o, b) => `${a} ${o} ${b}`;
const bis = (r, probe, ok) => { let x; for (let i = 0; i < 500; i++) { x = probe(r); if (ok(x)) return x; } return x; };

// ---------- Zahlenpaare [a, b] ----------
export const plusBis = (max, min = 2, ab = 4) => r => { const s = r.int(Math.max(ab, 2 * min), max), a = r.int(min, s - min); return [a, s - a]; };
export const minusBis = (max, min = 2, rest = 2) => r => { const a = r.int(min + rest + 1, max); return [a, r.int(min, a - rest)]; };
/** Klasse 1 im zweiten Zehner ohne Übergang */
export const plusTeen = r => { const e = r.int(1, 7), b = r.int(2, 9 - e); return r.chance(.75) ? [10 + e, b] : [b, 10 + e]; };
export const plusTeenG = r => { const e = r.int(1, 7), b = r.int(2, 9 - e); return [10 + e, b]; };
export const minusTeen = r => { const e = r.int(3, 9), b = r.int(2, e - 1); return [10 + e, b]; };
/** mit Zehnerübergang bis 20 */
export const plusUe = r => { const a = r.int(3, 9), b = r.int(Math.max(2, 11 - a), 9); return [a, b]; };
export const plusUeG = r => { const a = r.int(6, 9), b = r.int(11 - a, Math.min(a, 9)); return [a, Math.max(2, b)]; };
export const minusUe = r => { const a = r.int(11, 17), e = a - 10, b = r.int(e + 1, 9); return [a, b]; };
export const uePlus = (a, b) => a < 10 && b < 10 && a + b > 10;
export const ueMinus = (a, b) => a > 10 && b < 10 && a - b < 10;
/** Klasse 2 bis 100 */
export const zeZ = r => { const a = 10 * r.int(1, 7) + r.int(1, 9); return [a, 10 * r.int(1, 9 - Math.floor(a / 10))]; };
export const zeZm = r => { const z = r.int(2, 9); return [10 * z + r.int(1, 9), 10 * r.int(1, z - 1)]; };
export const zeE = r => { const e = r.int(1, 7); return [10 * r.int(2, 9) + e, r.int(2, 9 - e)]; };
export const zeEm = r => { const e = r.int(3, 9); return [10 * r.int(2, 9) + e, r.int(2, e - 1)]; };
export const zeEue = r => { const e = r.int(2, 9); return [10 * r.int(1, 8) + e, r.int(11 - e, 9)]; };
export const zeEueM = r => { const e = r.int(1, 8); return [10 * r.int(2, 9) + e, r.int(e + 1, 9)]; };
export const zeZe = r => { const z = r.int(1, 7), y = r.int(1, 8 - z), e = r.int(1, 7), f = r.int(1, 9 - e); return [10 * z + e, 10 * y + f]; };
export const zeZeUe = r => { const z = r.int(1, 7), y = r.int(1, 8 - z), e = r.int(3, 9), f = r.int(11 - e, 9); return [10 * z + e, 10 * y + f]; };
export const zeZeM = r => { const z = r.int(3, 9), y = r.int(1, z - 1), e = r.int(2, 9), f = r.int(1, e - 1); return [10 * z + e, 10 * y + f]; };
export const zeZeUeM = r => { const z = r.int(3, 9), y = r.int(1, z - 2), e = r.int(1, 7), f = r.int(e + 1, 9); return [10 * z + e, 10 * y + f]; };
export const misch = (...p) => r => r.pick(p)(r);

// ---------- Rechengeschichten: [Text, Frage, Einheit, Bild] ----------
const zwei = r => r.sample(KINDER, 2);
export const PLUS1 = [
  (r, a, b) => [`Auf dem Teich sind ${a} Enten. ${b} Enten kommen dazu.`, 'Wie viele Enten sind es?', 'Enten', 'duck'],
  (r, a, b) => [`Im Bus sitzen ${a} Kinder. ${b} Kinder steigen ein.`, 'Wie viele Kinder sind im Bus?', 'Kinder', 'bus'],
  (r, a, b) => { const [k, l] = zwei(r); return [`${k} hat ${a} Muscheln. ${l} hat ${b} Muscheln.`, 'Wie viele Muscheln haben beide zusammen?', 'Muscheln', 'beach-with-umbrella']; },
  (r, a, b) => [`In der Truhe liegen ${a} Edelsteine. Du legst ${b} dazu.`, 'Wie viele Edelsteine sind es?', 'Edelsteine', 'gem-stone'],
  (r, a, b) => [`Auf der Wiese sitzen ${a} Hasen und ${b} Igel.`, 'Wie viele Tiere sind es?', 'Tiere', ['rabbit', 'hedgehog']],
  (r, a, b) => [`Im Nest liegen ${a} Eier. Das Huhn legt noch ${b} Eier.`, 'Wie viele Eier sind es?', 'Eier', 'chicken'],
  (r, a, b) => { const k = r.pick(KINDER); return [`${k} baut einen Turm aus ${a} Steinen. ${b} Steine kommen oben drauf.`, 'Wie viele Steine hat der Turm?', 'Steine', 'brick']; },
  (r, a, b) => { const k = r.pick(KINDER); return [`${k} sammelt ${a} Kastanien. Dann findet ${k} noch ${b}.`, `Wie viele Kastanien hat ${k}?`, 'Kastanien', 'chestnut']; },
  (r, a, b) => [`Im Korb liegen ${a} Äpfel und ${b} Birnen.`, 'Wie viele Früchte sind es?', 'Früchte', ['red-apple', 'pear']],
  (r, a, b) => [`Der Drache spuckt ${a} Funken. Dann spuckt er noch ${b}.`, 'Wie viele Funken sind es?', 'Funken', 'dragon-face'],
  (r, a, b) => [`Im Garten stehen ${a} Schneemänner. Die Kinder bauen noch ${b}.`, 'Wie viele Schneemänner sind es?', 'Schneemänner', 'snowman'],
  (r, a, b) => [`Auf der Party sind ${a} Kinder. Es klingelt. ${b} Kinder kommen noch.`, 'Wie viele Kinder sind da?', 'Kinder', 'birthday-cake'],
  (r, a, b) => [`In der Rakete sitzen ${a} Mäuse und ${b} Katzen.`, 'Wie viele Tiere fliegen mit?', 'Tiere', 'rocket'],
  (r, a, b) => [`Team Rot schießt ${a} Tore. Team Blau schießt ${b} Tore.`, 'Wie viele Tore sind es zusammen?', 'Tore', 'soccer-ball'],
];
export const MINUS1 = [
  (r, a, b) => [`Auf dem Ast sitzen ${a} Vögel. ${b} Vögel fliegen weg.`, 'Wie viele Vögel bleiben?', 'Vögel', 'bird'],
  (r, a, b) => [`Im Bus sitzen ${a} Kinder. ${b} Kinder steigen aus.`, 'Wie viele Kinder bleiben im Bus?', 'Kinder', 'bus'],
  (r, a, b) => { const k = r.pick(KINDER); return [`Auf dem Teller liegen ${a} Kekse. ${k} isst ${b} Kekse.`, 'Wie viele Kekse bleiben übrig?', 'Kekse', 'cookie']; },
  (r, a, b) => { const k = r.pick(KINDER); return [`${k} hat ${a} Luftballons. ${b} Luftballons platzen.`, 'Wie viele Luftballons bleiben heil?', 'Luftballons', 'balloon']; },
  (r, a, b) => [`Am Teich sitzen ${a} Frösche. ${b} Frösche hüpfen ins Wasser.`, 'Wie viele Frösche sitzen noch da?', 'Frösche', 'frog'],
  (r, a, b) => [`Auf dem Parkplatz stehen ${a} Autos. ${b} Autos fahren weg.`, 'Wie viele Autos stehen noch da?', 'Autos', 'automobile'],
  (r, a, b) => { const k = r.pick(KINDER); return [`Es brennen ${a} Kerzen. ${k} pustet ${b} Kerzen aus.`, 'Wie viele Kerzen brennen noch?', 'Kerzen', 'candle']; },
  (r, a, b) => [`Im Stall sind ${a} Schafe. ${b} Schafe laufen auf die Wiese.`, 'Wie viele Schafe bleiben im Stall?', 'Schafe', 'ewe'],
  (r, a, b) => { const k = r.pick(KINDER); return [`${k} hat ${a} Brezen. ${k} verschenkt ${b} Brezen.`, `Wie viele Brezen hat ${k} noch?`, 'Brezen', 'pretzel']; },
  (r, a, b) => [`Das Pferd bekommt ${a} Karotten. Es frisst ${b} Karotten.`, 'Wie viele Karotten bleiben übrig?', 'Karotten', ['horse', 'carrot']],
  (r, a, b) => [`Der Turm hat ${a} Steine. ${b} Steine fallen herunter.`, 'Wie viele Steine hat der Turm noch?', 'Steine', 'brick'],
  (r, a, b) => [`Am Himmel leuchten ${a} Sterne. Eine Wolke verdeckt ${b} Sterne.`, 'Wie viele Sterne siehst du noch?', 'Sterne', ['star', 'cloud']],
  (r, a, b) => [`Im Baum hängen ${a} Äpfel. ${b} Äpfel fallen herunter.`, 'Wie viele Äpfel hängen noch oben?', 'Äpfel', 'deciduous-tree'],
];
export const PLUS2 = [
  (r, a, b) => { const k = r.pick(KINDER); return [`${k} hat ${a} Sticker im Album. Zum Geburtstag kommen ${b} Sticker dazu.`, 'Wie viele Sticker sind es jetzt?', 'Sticker', 'glowing-star']; },
  (r, a, b) => [`Im Zirkus sitzen ${a} Kinder und ${b} Erwachsene.`, 'Wie viele Menschen sitzen im Zirkus?', 'Menschen', 'circus-tent'],
  (r, a, b) => [`Auf der Alm stehen ${a} weiße und ${b} schwarze Schafe.`, 'Wie viele Schafe sind es zusammen?', 'Schafe', 'ewe'],
  (r, a, b) => [`Auf den Kirchturm führen ${a} Stufen bis zur Glocke. Dann sind es noch ${b} Stufen bis ganz oben.`, 'Wie viele Stufen sind es insgesamt?', 'Stufen', 'bell'],
  (r, a, b) => { const k = r.pick(KINDER); return [`${k} liest am Samstag ${a} Seiten und am Sonntag ${b} Seiten.`, `Wie viele Seiten hat ${k} am Wochenende gelesen?`, 'Seiten', 'open-book']; },
  (r, a, b) => { const k = r.pick(KINDER); return [`${k} hat ${a} € gespart. Die Oma schenkt ${b} € dazu.`, `Wie viel Geld hat ${k} jetzt?`, '€', 'money-bag']; },
  (r, a, b) => [`Die Klasse 2a sammelt ${a} Kastanien. Die Klasse 2b sammelt ${b} Kastanien.`, 'Wie viele Kastanien sind es zusammen?', 'Kastanien', 'chestnut'],
  (r, a, b) => [`Im Zug sitzen ${a} Leute. Am nächsten Bahnhof steigen ${b} Leute ein.`, 'Wie viele Leute sitzen jetzt im Zug?', 'Leute', 'train'],
  (r, a, b) => [`Die Bäckerin backt am Morgen ${a} Brezen und am Mittag ${b} Brezen.`, 'Wie viele Brezen backt sie insgesamt?', 'Brezen', 'pretzel'],
  (r, a, b) => [`Der kleine Drache hat ${a} Schuppen am Rücken und ${b} Schuppen am Schwanz.`, 'Wie viele Schuppen sind das?', 'Schuppen', 'dragon'],
];
export const MINUS2 = [
  (r, a, b) => [`Im Regal stehen ${a} Bücher. Die Kinder leihen ${b} Bücher aus.`, 'Wie viele Bücher stehen noch im Regal?', 'Bücher', 'books'],
  (r, a, b) => [`Der Bäcker hat ${a} Brezen. Bis zum Mittag verkauft er ${b} Brezen.`, 'Wie viele Brezen sind noch da?', 'Brezen', 'pretzel'],
  (r, a, b) => [`Im Zug sitzen ${a} Leute. In Augsburg steigen ${b} Leute aus.`, 'Wie viele Leute fahren weiter?', 'Leute', 'train'],
  (r, a, b) => { const k = r.pick(KINDER); return [`${k} hat ${a} € und kauft ein Spiel für ${b} €.`, 'Wie viel Geld bleibt übrig?', '€', 'video-game']; },
  (r, a, b) => [`Am Baum hängen ${a} Kirschen. Die Amseln fressen ${b} Kirschen.`, 'Wie viele Kirschen hängen noch am Baum?', 'Kirschen', 'cherries'],
  (r, a, b) => { const k = r.pick(KINDER); return [`Ein Buch hat ${a} Seiten. ${k} hat schon ${b} Seiten gelesen.`, 'Wie viele Seiten fehlen noch?', 'Seiten', 'open-book']; },
  (r, a, b) => [`Auf dem See schwimmen ${a} Enten. ${b} Enten fliegen fort.`, 'Wie viele Enten bleiben auf dem See?', 'Enten', 'duck'],
  (r, a, b) => [`Das Puppentheater hat ${a} Plätze. ${b} Plätze sind schon besetzt.`, 'Wie viele Plätze sind noch frei?', 'Plätze', 'performing-arts'],
  (r, a, b) => { const [k, l] = zwei(r); return [`${k} hat ${a} Murmeln. ${l} hat ${b} Murmeln.`, `Wie viele Murmeln hat ${k} mehr als ${l}?`, 'Murmeln', 'blue-circle']; },
];

// ---------- Fabriken: Geschichten ----------
const tippO = o => (o === '+' ? 'Es kommt etwas dazu. Es wird mehr.' : 'Es geht etwas weg. Es wird weniger.');
const ohneEins = ([a, b]) => a > 1 && b > 1;
export const gesch = (liste, paar, o, x = {}) => r => { const [a, b] = bis(r, paar, p => ohneEins(p) && rech(p[0], o, p[1]) !== 1), [t, f, einheit, bild] = r.pick(liste)(r, a, b), e = rech(a, o, b); return { t: 'eingabe', num: true, f: `${t} ${f}`, einheit, bild, r: [e], tipp: tippO(o), e: `Du rechnest ${T(a, o, b)} = ${e}.`, ...x }; };
/** Welche Rechnung passt zur Geschichte? */
export const passt = (liste, paar, o, x = {}) => r => {
  const [a, b] = bis(r, paar, ohneEins), [t, , , bild] = r.pick(liste)(r, a, b), g = o === '+' ? M : '+';
  const kl = Math.max(1, b - 1);
  return { t: 'wahl', f: `${t} Welche Rechnung passt?`, bild, a: [T(a, o, b), o === '+' ? T(Math.max(a, b), M, Math.min(a, b)) : T(a, g, b), T(a, o, kl), T(o === '+' ? a + 1 : a - 1, o, b)], tipp: 'Wird es mehr oder weniger?', e: `${o === '+' ? 'Es wird mehr' : 'Es wird weniger'}, also ${T(a, o, b)} = ${rech(a, o, b)}.`, ...x };
};
/** Wie viele fehlen noch? */
export const fehlen = (paar, x = {}) => r => {
  const [a, b] = bis(r, paar, ohneEins), s = a + b, k = r.pick(KINDER);
  const [f, einheit, bild] = r.pick([
    [`${k} braucht ${s} Perlen für eine Kette. ${a} Perlen sind schon da. Wie viele Perlen fehlen noch?`, 'Perlen', 'prayer-beads'],
    [`Im Spiel sind ${s} Karten. ${k} findet nur ${a} Karten. Wie viele Karten fehlen?`, 'Karten', 'joker'],
    [`In den Eierkarton passen ${s} Eier. ${a} Eier sind schon drin. Wie viele Eier passen noch hinein?`, 'Eier', 'egg'],
    [`${k} will ${s} Sterne sammeln. ${a} Sterne hat ${k} schon. Wie viele Sterne fehlen noch?`, 'Sterne', 'star'],
    [`Die Schnecke will ${s} Blätter schaffen. ${a} Blätter hat sie schon geschafft. Wie viele Blätter fehlen noch?`, 'Blätter', 'snail'],
  ]);
  return { t: 'eingabe', num: true, f, einheit, bild, r: [b], tipp: `Zähle von ${a} weiter bis ${s}.`, e: `${a} + ${b} = ${s}. Es ${b === 1 ? 'fehlt' : 'fehlen'} noch ${b}.`, ...x };
};
/** Unterschied */
export const mehrAls = (paar, x = {}) => r => {
  const [a, b] = bis(r, paar, ohneEins), [k, l] = zwei(r), [bild, , m] = r.pick(SACHEN);
  return { t: 'eingabe', num: true, f: `${k} hat ${a} ${m}. ${l} hat ${b} ${m}. Wie viele ${m} hat ${k} mehr?`, einheit: m, bild, r: [a - b], tipp: 'Lege beide Reihen untereinander. Was steht über?', e: `Der Unterschied ist ${a} ${M} ${b} = ${a - b}.`, ...x };
};
/** Welche Frage passt? Liste wie oben, falsche Fragen lassen sich nicht ausrechnen */
export const frageF = (liste, paar, x = {}) => r => {
  const [a, b] = bis(r, paar, ohneEins), [t, f, , bild] = r.pick(liste)(r, a, b);
  return { t: 'wahl', f: `${t} Welche Frage kannst du ausrechnen?`, bild, a: [f, ...r.sample(['Wie heißt der Hund im Hof?', 'Wie spät ist es?', 'Welche Farbe hat das Haus?', 'Wie wird morgen das Wetter?', 'Wie alt ist wohl die Lehrerin?', 'Was essen die Kinder heute?'], 2)], tipp: 'Welche Frage passt zu den Zahlen?', e: 'Diese Frage kannst du mit den Zahlen aus der Geschichte beantworten.', ...x };
};

// ---------- Fabriken: Rechnen ----------
export const paeckchen = (paar, o, n = 4, x = {}) => r => ({ t: 'rechnen', f: 'Rechne.', aufg: versch(r, n, paar).map(([a, b]) => [`${T(a, o, b)} =`, rech(a, o, b)]), tipp: 'Fang mit der Aufgabe an, die du schon kannst.', ...x });
/** gemischt: liste = [[paar, zeichen], …] */
export const gemischt = (liste, n = 4, x = {}) => r => { const k = r.shuffle(liste); return { t: 'rechnen', f: 'Rechne. Achte auf plus und minus.', aufg: versch(r, n, (q, l) => { const [p, o] = k[l.length % k.length]; return [p(q), o]; }).map(([[a, b], o]) => [`${T(a, o, b)} =`, rech(a, o, b)]), tipp: 'Schau zuerst auf das Rechenzeichen.', ...x }; };
export const platz = (paar, o, n = 4, x = {}) => r => ({ t: 'rechnen', f: 'Welche Zahl fehlt?', aufg: versch(r, n, paar).map(([a, b], i) => (o !== MAL && (i + r.int(0, 1)) % 3 === 0 ? [`__ ${o} ${b} = ${rech(a, o, b)}`, a] : [`${a} ${o} __ = ${rech(a, o, b)}`, b])), tipp: 'Die Umkehraufgabe hilft dir.', ...x });
const DEL = {
  '+': [[0, 1, 'Die zweite Zahl wird immer größer. Das Ergebnis auch.'], [1, 0, 'Die erste Zahl wird immer größer. Das Ergebnis auch.'], [1, -1, 'Eine Zahl wird größer, die andere kleiner. Das Ergebnis bleibt gleich!'], [1, 1, 'Beide Zahlen wachsen um 1. Das Ergebnis wächst immer um 2.']],
  '−': [[0, 1, 'Du nimmst immer mehr weg. Das Ergebnis wird kleiner.'], [1, 0, 'Die erste Zahl wird größer. Das Ergebnis auch.'], [1, 1, 'Beide Zahlen wachsen gleich. Das Ergebnis bleibt gleich!']],
};
const reiheS = (r, paar, o, ok, n, d, deltas) => {
  for (let i = 0; i < 600; i++) {
    const [a, b] = paar(r), [da, db, e] = r.pick(deltas || DEL[o]); const l = Array.from({ length: n }, (_, k) => [a + k * da * d, b + k * db * d]);
    if (l.every(([x, y]) => x > 0 && y >= 0 && rech(x, o, y) >= 0 && ok(x, y))) return [l, e, da, db];
  }
  const [a, b] = paar(r); return [[[a, b]], '', 0, 0];
};
/** Rechenpäckchen mit Muster */
export const schoen = (paar, o, ok, n = 4, d = 1, x = {}) => r => { const [l, e] = reiheS(r, paar, o, ok, n, d, d > 1 ? DEL[o].slice(0, 3) : null); return { t: 'rechnen', f: 'Rechne. Entdeckst du das Muster?', aufg: l.map(([a, b]) => [`${T(a, o, b)} =`, rech(a, o, b)]), tipp: 'Schau, was sich von Zeile zu Zeile ändert.', e, ...x }; };
/** Wie geht das Päckchen weiter? */
export const weiter = (paar, o, ok, d = 1, x = {}) => r => {
  const [l] = reiheS(r, paar, o, ok, 4, d, DEL[o].slice(0, 3)); const z = l[3], v = l[2];
  const gr = Math.max(...l.flatMap(([a, b]) => [a, b, rech(a, o, b)])), lim = gr <= 10 ? 10 : gr <= 20 ? 20 : 100;
  const kand = versch(r, 12, q => [z[0] + d * q.int(-1, 1), z[1] + d * q.int(-1, 1)]).filter(([a, b]) => (a !== z[0] || b !== z[1]) && b >= 0 && a >= 0 && a <= lim && b <= lim && rech(a, o, b) >= 0 && rech(a, o, b) <= lim);
  const f3 = r.shuffle(kand).slice(0, 2); if (!f3.some(k => k[0] === v[0] && k[1] === v[1])) f3.push(v);
  return { t: 'wahl', f: `Wie geht es weiter?\n${l.slice(0, 3).map(([a, b]) => `**${T(a, o, b)}**`).join('\n')}`, a: [T(z[0], o, z[1]), ...f3.map(([a, b]) => T(a, o, b))], tipp: 'Schau erst die vorderen Zahlen an, dann die hinteren.', e: `Das Muster geht weiter mit ${T(z[0], o, z[1])} = ${rech(z[0], o, z[1])}.`, ...x };
};
export const tausch = (paar, n = 4, x = {}) => r => ({ t: 'paare', f: 'Finde die Tauschaufgaben.', paare: versch(r, n, q => bis(q, paar, ([a, b]) => a !== b), ([a, b]) => Math.min(a, b) + '/' + Math.max(a, b)).map(([a, b]) => [T(a, '+', b), T(b, '+', a)]), tipp: 'Bei der Tauschaufgabe tauschen die Zahlen den Platz.', e: 'Tauschaufgaben haben immer das gleiche Ergebnis.', ...x });
export const paareErg = (paar, o, n = 4, x = {}) => r => ({ t: 'paare', f: 'Was gehört zusammen?', paare: versch(r, n, paar, ([a, b]) => rech(a, o, b)).map(([a, b]) => [T(a, o, b), rech(a, o, b)]), tipp: 'Rechne erst links. Dann suchst du rechts.', ...x });
export const umkehr = (paar, n = 3, x = {}) => r => ({ t: 'paare', f: 'Finde die Umkehraufgaben.', paare: versch(r, n, paar, ([a, b]) => a + b).map(([a, b]) => [`${a + b} ${M} ${b} = ${a}`, `${a} + ${b} = ${a + b}`]), tipp: 'Die Umkehraufgabe macht alles wieder rückgängig.', e: 'Plus und minus sind Gegner: Was minus wegnimmt, bringt plus zurück.', ...x });
export const familie = (paar, x = {}) => r => { const [a, b] = bis(r, paar, ([c, d]) => c !== d), s = a + b; return { t: 'rechnen', f: `Aufgabenfamilie: Es gehören immer ${Math.min(a, b)}, ${Math.max(a, b)} und noch eine Zahl zusammen. Rechne.`, aufg: [[`${a} + ${b} =`, s], [`${b} + ${a} =`, s], [`${s} ${M} ${a} =`, b], [`${s} ${M} ${b} =`, a]], tipp: 'Hast du die erste Aufgabe, helfen dir ihre Zahlen weiter.', e: `Die Familie heißt ${Math.min(a, b)}, ${Math.max(a, b)} und ${s}.`, ...x }; };
/** knapp daneben, aber nie über die Grenze des Zahlenraums hinaus */
const daneben = (r, e) => (e < 2 ? e + 1 : [10, 20, 100].includes(e) ? e - 1 : r.pick([e - 1, e + 1]));
/** Falsche Rechnungen antippen */
export const fehler = (liste, n = 5, k = 2, x = {}) => r => {
  const l = versch(r, n, q => { const [p, o] = q.pick(liste); return [...p(q), o]; }); const f = new Set(r.sample(l.map((_, i) => i), k));
  const zeile = l.map(([a, b, o], i) => { const e = rech(a, o, b); if (!f.has(i)) return `<${T(a, o, b)} = ${e}>`; const w = daneben(r, e); return `[${T(a, o, b)} = ${w}]`; });
  return { t: 'markieren', f: `Der kleine Drache hat ${k === 1 ? 'einen Fehler' : k + ' Fehler'} gemacht. Tippe ${k === 1 ? 'die falsche Rechnung' : 'die falschen Rechnungen'} an.`, bild: 'dragon-face', text: zeile.join(' '), tipp: 'Rechne jede Aufgabe selbst nach.', e: 'Richtig ist: ' + [...f].sort().map(i => { const [a, b, o] = l[i]; return `${T(a, o, b)} = ${rech(a, o, b)}`; }).join(', ') + '.', ...x };
};
export const stimmt = (liste, n = 4, x = {}) => r => {
  const l = versch(r, n, q => { const [p, o] = q.pick(liste); return [...p(q), o]; }); const w = r.shuffle(l.map((_, i) => i % 2 === 0));
  return { t: 'wahrfalsch', f: 'Stimmt die Rechnung?', aussagen: l.map(([a, b, o], i) => { const e = rech(a, o, b); return [`${T(a, o, b)} = ${w[i] ? e : daneben(r, e)}`, w[i]]; }), tipp: 'Rechne selbst und vergleiche.', ...x };
};
/** mehrfach: alle Aufgaben mit gleichem Ergebnis */
export const ziel = (liste, ergebnisse, x = {}) => r => {
  const z = r.pick(ergebnisse), alle = versch(r, 60, q => { const [p, o] = q.pick(liste), [a, b] = p(q); return [T(a, o, b), rech(a, o, b)]; }, y => y[0]);
  const ri = alle.filter(y => y[1] === z).slice(0, 3), fa = alle.filter(y => y[1] !== z).sort((p, q) => Math.abs(p[1] - z) - Math.abs(q[1] - z)).slice(0, 8);
  if (ri.length < 2) return ziel(liste, ergebnisse, x)(r);
  return { t: 'mehrfach', f: `Kreuze alle Aufgaben mit dem Ergebnis ${z} an.`, r: ri.map(y => y[0]), x: r.sample(fa, 3).map(y => y[0]), tipp: 'Rechne jede Aufgabe aus.', e: `${ri.map(y => y[0]).join(' und ')} ergeben ${z}.`, ...x };
};
/** Aufgaben nach Ergebnis sortieren: kleiner / gleich / größer als g */
export const sortErg = (liste, g, x = {}) => r => {
  const alle = versch(r, 50, q => { const [p, o] = q.pick(liste), [a, b] = p(q); return [T(a, o, b), rech(a, o, b)]; }, y => y[0]);
  const kl = alle.filter(y => y[1] < g).slice(0, 3).map(y => y[0]), gr = alle.filter(y => y[1] > g).slice(0, 3).map(y => y[0]), gl = alle.filter(y => y[1] === g).slice(0, 2).map(y => y[0]);
  if (kl.length < 2 || gr.length < 2) return sortErg(liste, g, x)(r);
  const gruppen = { [`kleiner als ${g}`]: kl }; if (gl.length) gruppen[`genau ${g}`] = gl; gruppen[`größer als ${g}`] = gr;
  return { t: 'sortieren', f: `Ist das Ergebnis kleiner, gleich oder größer als ${g}?`, gruppen, tipp: 'Manchmal siehst du es, ohne genau zu rechnen.', ...x };
};
export const groesstes = (liste, wie = 'größte', n = 4, x = {}) => r => {
  const l = versch(r, n, q => { const [p, o] = q.pick(liste), [a, b] = p(q); return [T(a, o, b), rech(a, o, b)]; }, y => y[1]).sort((p, q) => (wie === 'größte' ? q[1] - p[1] : p[1] - q[1]));
  return { t: 'wahl', f: `Welche Aufgabe hat das ${wie} Ergebnis?`, a: l.map(y => y[0]), tipp: 'Rechne alle aus und vergleiche.', e: `${l[0][0]} = ${l[0][1]}. Das ist das ${wie} Ergebnis.`, ...x };
};
export const ordneErg = (liste, n = 4, x = {}) => r => ({ t: 'ordnen', f: 'Ordne die Aufgaben. Beginne mit dem kleinsten Ergebnis.', reihe: versch(r, n, q => { const [p, o] = q.pick(liste), [a, b] = p(q); return [T(a, o, b), rech(a, o, b)]; }, y => y[1]).sort((p, q) => p[1] - q[1]).map(y => y[0]), tipp: 'Schreibe dir die Ergebnisse auf.', ...x });
/** > < = zwischen Termen; terme(r) liefert [textL, wertL, textR, wertR] */
export const vergl = (terme, n = 3, x = {}) => r => {
  const l = versch(r, n, terme), z = l.map(([, a, , b]) => (a > b ? '>' : a < b ? '<' : '='));
  return { t: 'luecke', f: 'Setze ein: >, < oder =.', text: l.map(([s, , t], i) => `${s} {${z[i]}} ${t}`).join('\n'), w: ['>', '<', '='].filter(y => !z.includes(y)), tipp: 'Das Krokodil reißt sein Maul zur größeren Zahl auf.', ...(l.some(y => /[+−·:]/.test(`${y[0]}${y[2]}`)) ? { e: 'Ausgerechnet: ' + l.flatMap(([s1, u, t, v]) => [[s1, u], [t, v]]).filter(([t]) => /[+−·:]/.test(t)).map(([t, v]) => `${t} = ${v}`).join(', ') + '.' } : { e: 'Das Zeichen ist immer zur größeren Zahl hin offen.' }), ...x };
};
export const termZahl = (liste, breit = 2, max = 100) => r => { const [p, o] = r.pick(liste), [a, b] = p(r), e = rech(a, o, b), v = Math.min(max, Math.max(0, e + r.pick([0, 0, 1, -1, breit, -breit]))); return r.chance(.6) ? [T(a, o, b), e, v, v] : [v, v, T(a, o, b), e]; };
export const termTerm = liste => r => { const [p, o] = r.pick(liste), [a, b] = p(r); let u; for (let i = 0; i < 40; i++) { const [q, s] = r.pick(liste), [c, d] = q(r); u = [T(c, s, d), rech(c, s, d)]; if (u[0] !== T(a, o, b) && Math.abs(u[1] - rech(a, o, b)) <= 2) break; } return [T(a, o, b), rech(a, o, b), ...u]; };
/** Waage im Gleichgewicht */
export const waage = (paar, x = {}) => r => {
  for (;;) { const [a, b] = paar(r), s = a + b, c = r.int(1, s - 1); if (c === a || c === b || !x.ok && s - c < 1 || x.ok && !x.ok(c, s - c)) continue; const { ok, ...rest } = x; void ok;
    return { t: 'eingabe', num: true, f: 'Die Waage steht gerade. Welche Zahl fehlt?', vis: { v: 'waage', links: `${a} + ${b}`, rechts: `${c} + ?`, neigung: 0 }, r: [s - c], tipp: 'Links und rechts muss gleich viel sein. Rechne zuerst links.', e: `Links sind es ${s}. Und ${c} + ${s - c} = ${s}.`, ...rest }; }
};
/** Zahlenmauer mit 3 Grundsteinen, ein Stein fehlt. wo: 0 unten, 1 Mitte, 2 oben */
export const mauer = (basis, wo, x = {}) => r => {
  const [a, b, c] = basis(r), m = [a + b, b + c], s = m[0] + m[1], w = Array.isArray(wo) ? r.pick(wo) : wo, i = w === 2 ? 0 : r.int(0, w === 1 ? 1 : 2);
  const reihen = [[a, b, c], [...m], [s]], l = reihen[w][i]; reihen[w][i] = '?';
  return { t: 'eingabe', num: true, f: 'Welche Zahl fehlt in der Zahlenmauer?', vis: { v: 'zahlenmauer', reihen }, r: [l], tipp: w ? 'Zwei Steine zusammen ergeben den Stein darüber.' : 'Schau auf den Stein darüber. Wie viel fehlt bis dahin?', e: w === 2 ? `${m[0]} + ${m[1]} = ${s}` : w === 1 ? `${i ? b : a} + ${i ? c : b} = ${l}` : `${[a, b, c][i === 0 ? 1 : i - 1]} + ${l} = ${m[i === 0 ? 0 : i - 1]}`, ...x };
};
/** ganze Mauer ausrechnen */
export const mauerGanz = (basis, x = {}) => r => { const [a, b, c] = basis(r); return { t: 'rechnen', f: 'Rechne die Zahlenmauer aus.', vis: { v: 'zahlenmauer', reihen: [[a, b, c], ['A', 'B'], ['C']] }, aufg: [['A =', a + b], ['B =', b + c], ['C =', a + 2 * b + c]], tipp: 'Zwei Steine zusammen ergeben den Stein darüber.', e: `A: ${a} + ${b} = ${a + b}. B: ${b} + ${c} = ${b + c}. C: ${a + b} + ${b + c} = ${a + 2 * b + c}.`, ...x }; };
export const basis = (max, min = 1) => r => bis(r, q => [q.int(min, max - 3 * min), q.int(min, Math.floor(max / 2) - min), q.int(min, max - 3 * min)], ([a, b, c]) => a + 2 * b + c <= max);
/** Rechendreieck: aussen[i] = innen[i] + innen[i+1] */
export const dreieck = (max, wo, x = {}) => r => {
  const i = bis(r, q => [q.int(1, max), q.int(1, max), q.int(1, max)], ([a, b, c]) => a + b <= max && b + c <= max && a + c <= max && new Set([a, b, c]).size > 1 && a + b + c > max * .8), a = i.map((y, k) => y + i[(k + 1) % 3]);
  if (wo === 'aussen') return { t: 'rechnen', f: 'Rechne das Rechendreieck aus. Außen steht immer die Summe der zwei Zahlen daneben.', vis: { v: 'rechendreieck', innen: i, aussen: ['A', 'B', 'C'] }, aufg: [['A =', a[0]], ['B =', a[1]], ['C =', a[2]]], tipp: 'Zähle immer zwei Nachbarfelder innen zusammen.', ...x };
  const k = r.int(0, 2), innen = [...i]; innen[k] = '?';
  return { t: 'eingabe', num: true, f: 'Welche Zahl fehlt innen im Rechendreieck?', vis: { v: 'rechendreieck', innen, aussen: a }, r: [i[k]], tipp: 'Außen steht die Summe der zwei Nachbarfelder innen.', e: `${i[(k + 1) % 3]} + ${i[k]} = ${a[k]}`, ...x };
};
/** Ich denke mir eine Zahl … */
export const denk = (paar, o, x = {}) => r => { const [a, b] = paar(r), e = rech(a, o, b); const wer = r.pick([['Die Eule', 'owl'], ['Der Fuchs', 'fox'], ['Der Zauberer', 'man-mage'], ['Der Roboter', 'robot'], ['Das Einhorn', 'unicorn']]); return { t: 'eingabe', num: true, f: `${wer[0]} sagt: „Ich denke mir eine Zahl. Ich rechne ${o === '+' ? 'plus' : 'minus'} ${b}. Dann habe ich ${e}.“ Welche Zahl ist es?`, bild: wer[1], r: [a], tipp: 'Rechne rückwärts, vom Ergebnis zurück.', e: `${e} ${o === '+' ? M : '+'} ${b} = ${a}. Probe: ${T(a, o, b)} = ${e}.`, ...x }; };
export const kette = (max, n = 3, x = {}) => r => ({ t: 'rechnen', f: 'Rechne Schritt für Schritt.', aufg: versch(r, n, q => bis(q, z => { const a = z.int(2, max - 2), b = z.int(1, Math.min(5, max - a)), c = z.int(1, 5); return z.chance(.5) ? [a, '+', b, M, c] : [a, M, c, '+', b]; }, ([a, o, b, p, c]) => { const m = rech(a, o, b), e = rech(m, p, c); return m >= 0 && m <= max && e >= 0 && e <= max && b !== c && (!x.ok || x.ok(a, o, b, p, c)); })).map(l => [`${l.join(' ')} =`, rech(rech(l[0], l[1], l[2]), l[3], l[4])]), tipp: 'Rechne immer von links nach rechts.', ...x, ok: undefined });
/** Hüpfen am Zahlenstrahl */
export const huepf = (paar, o, bisZ, x = {}) => r => { const [a, b] = paar(r), [wer, bild] = r.pick([['Der Frosch', 'frog'], ['Das Känguru', 'kangaroo'], ['Der Hase', 'rabbit']]); const p = wer.startsWith('Das') ? 'Es' : 'Er'; return { t: 'strahl', von: 0, bis: bisZ, schritt: 1, ziel: rech(a, o, b), bild, f: `${wer} sitzt auf der ${a}. ${p} hüpft ${b} ${o === '+' ? 'vor' : 'zurück'}. Wo landet ${p.toLowerCase()}?`, tipp: o === '+' ? 'Vorwärts heißt: nach rechts, zu den größeren Zahlen.' : 'Zurück heißt: nach links, zu den kleineren Zahlen.', e: `${T(a, o, b)} = ${rech(a, o, b)}`, ...x }; };
/** Plättchenbild → passende Aufgabe */
export const feldAufg = (paar, von = 10, x = {}) => r => { const [a, b] = bis(r, paar, ([c, d]) => c !== d); return { t: 'wahl', f: 'Welche Aufgabe siehst du?', vis: { v: 'feld', n: a, von, m: b }, a: [T(a, '+', b), T(a, '+', b + (a + b < von ? 1 : -1)), T(a > 1 ? a - 1 : a + 1, '+', b)], tipp: 'Zähle erst die eine Farbe, dann die andere.', e: `${a} und dann ${b} dazu: ${a} + ${b} = ${a + b}.`, ...x }; };

// ---------- Fabriken: Zahlen ----------
export const zaehle = (von, bisZ, x = {}) => r => { const [b, , m] = r.pick(ALLES), n = r.int(von, bisZ); return { t: 'eingabe', num: true, f: `Wie viele ${m} siehst du?`, vis: { v: 'bilder', n, bild: b }, r: [n], tipp: 'Tippe beim Zählen jedes Bild einmal an.', e: `Es sind genau ${n}.`, ...x }; };
export const feldZahl = (von, bisZ, feld, x = {}) => r => { const n = r.int(von, bisZ); return { t: 'wahl', f: 'Wie viele Punkte sind es?', vis: { v: 'feld', n, von: feld }, a: [n, ...falsch(r, n, [n - 1, n + 1, n - 5, n + 5].filter(z => Math.abs(z - n) < 5 || bisZ > 10), 3, 0, bisZ <= 6 ? 6 : Math.max(feld, bisZ))], tipp: n > 10 ? 'Eine volle Zehnerreihe hat 10.' : 'Eine volle Reihe hat 5.', e: n > 10 ? `10 und noch ${n - 10}: Das sind ${n}.` : n > 5 ? `5 und noch ${n - 5}: Das sind ${n}.` : `Es ${n === 1 ? 'ist' : 'sind'} ${n}.`, ...x }; };
export const nachbar = (von, bisZ, x = {}) => r => { const n = r.int(von, bisZ), vor = r.chance(.5); return { t: 'eingabe', num: true, f: vor ? `Welche Zahl kommt direkt **vor** der ${n}?` : `Welche Zahl kommt direkt **nach** der ${n}?`, r: [vor ? n - 1 : n + 1], tipp: vor ? 'Zähle rückwärts.' : 'Zähle weiter.', e: `So geht die Reihe: ${n - 1}, ${n}, ${n + 1}.`, ...x }; };
export const reihe = (von, bisZ, n, k, x = {}) => r => { const rueck = x.rueck ?? r.chance(.3), d = x.d || 1; const a = von + d * r.int(0, Math.floor((bisZ - von) / d) - n + 1); let l = Array.from({ length: n }, (_, i) => a + i * d); if (rueck) l.reverse(); const w = new Set(r.sample(l.slice(1).map((_, i) => i + 1), k)); const { rueck: _r, d: _d, ...rest } = x; void _r; void _d; return { t: 'luecke', num: true, f: k > 1 ? 'Welche Zahlen fehlen?' : 'Welche Zahl fehlt?', text: l.map((z, i) => (w.has(i) ? `{${z}}` : z)).join('  '), tipp: rueck ? 'Hier geht es rückwärts.' : 'Lies die Reihe laut. Dann hörst du, was fehlt.', ...rest }; };
export const ordneZ = (von, bisZ, n, x = {}) => r => { const auf = x.auf ?? r.chance(.7), l = versch(r, n, q => q.int(von, bisZ)).sort((a, b) => (auf ? a - b : b - a)); const { auf: _a, ...rest } = x; void _a; return { t: 'ordnen', f: auf ? 'Ordne die Zahlen. Beginne mit der kleinsten.' : 'Ordne die Zahlen. Beginne mit der größten.', reihe: l, tipp: 'Stell dir den Zahlenstrahl vor.', ...rest }; };
export const strahlTipp = (von, bisZ, x = {}) => r => { const z = r.int(von + 1, bisZ - 1); return { t: 'strahl', von, bis: bisZ, schritt: 1, ziel: z, f: `Tippe auf die ${z}.`, tipp: `Zähle von ${von} an die Striche.`, ...x }; };
export const strahlLies = (von, bisZ, beschr, x = {}) => r => { const z = bis(r, q => q.int(von + 1, bisZ - 1), y => y % beschr !== 0); return { t: 'eingabe', num: true, f: 'Welche Zahl versteckt sich beim Fragezeichen?', vis: { v: 'strahl', von, bis: bisZ, schritt: 1, beschr, marke: [z], text: ['?'] }, r: [z], tipp: 'Zähle von der nächsten Zahl aus die Striche ab.', e: `Es ist die ${z}. Sie steht zwischen ${z - 1} und ${z + 1}.`, ...x }; };
export const zwischen = (von, bisZ, x = {}) => r => { const n = r.int(von + 1, bisZ - 1); return { t: 'eingabe', num: true, f: `${r.pick(['Zahlenrätsel:', 'Der Detektiv sucht eine Zahl:'])} Meine Zahl ist größer als ${n - 1} und kleiner als ${n + 1}. Welche Zahl ist es?`, bild: r.pick(['detective', 'magnifying-glass-tilted-left', 'thinking-face']), r: [n], tipp: `Welche Zahl steht zwischen ${n - 1} und ${n + 1}?`, e: `${n - 1}, ${n}, ${n + 1}: Die ${n} ist genau dazwischen.`, ...x }; };
export const mehrMenge = (von, bisZ, x = {}) => r => { const [b, , m] = r.pick(ALLES), mehr = r.chance(.6), l = versch(r, 3, q => q.int(von, bisZ)).sort((a, c) => (mehr ? c - a : a - c)); return { t: 'wahl', f: mehr ? `Wo sind am **meisten** ${m}?` : `Wo sind am **wenigsten** ${m}?`, a: l.map(n => mal(b, n)), tipp: 'Zähle jede Gruppe.', e: `Es ${l[0] === 1 ? 'ist' : 'sind'} ${l[0]}. Das ist ${mehr ? 'mehr' : 'weniger'} als ${l[1]} und ${l[2]}.`, ...x }; };
export const nurDie = (von, bisZ, ges, x = {}) => r => { const [a, b] = r.sample(TIERE, 2), n = r.int(von, bisZ); return { t: 'eingabe', num: true, f: `Zähle nur die ${a[2]}. Wie viele sind es?`, vis: { v: 'bilder', liste: r.shuffle([...Array(n).fill(a[0]), ...Array(Math.max(1, ges - n)).fill(b[0])]), reihen: 2 }, r: [n], tipp: `Lass die anderen Tiere aus.`, e: `Es sind ${n} ${n === 1 ? a[1] : a[2]}.`, ...x }; };

// ---------- Kästchenfiguren: Umfang und Flächeninhalt ----------
const NB = [[1, 0], [-1, 0], [0, 1], [0, -1]];
/** Kästchenkanten am Rand einer Figur, als Linien für vis gitter */
export const randL = l => l.flatMap(([x, y]) => NB.filter(([a, b]) => !l.some(p => p[0] === x + a && p[1] === y + b)).map(([a, b]) => (a === 1 ? [x + 1, y, x + 1, y + 1] : a === -1 ? [x, y, x, y + 1] : b === 1 ? [x, y + 1, x + 1, y + 1] : [x, y, x + 1, y])));
export const umfangZ = l => randL(l).length;
export const recht = (x, y, b, h) => Array.from({ length: b * h }, (_, i) => [x + i % b, y + Math.floor(i / b)]);
/** Rechteck, von dem an einer Ecke ein Stück fehlt */
export const lForm = (r, x, y, b, h) => { const c = r.int(1, b - 1), d = r.int(1, h - 1), li = r.chance(.5), ob = r.chance(.5); return recht(x, y, b, h).filter(([p, q]) => !((li ? p < x + c : p >= x + b - c) && (ob ? q < y + d : q >= y + h - d))); };
/** Punktwolke: k Kästen mit je ungefähr 10 Punkten, der erste (gelbe) hat genau 10 */
export function punktwolke(r, k) {
  const sp = k > 6 ? 4 : k > 4 ? 3 : 2, zl = Math.ceil(k / sp), B = 4, H = 3, punkte = [], linien = []; let n = 0;
  for (let i = 0; i < k; i++) {
    const X = (i % sp) * B, Y = Math.floor(i / sp) * H, m = i ? r.int(9, 11) : 10, l = [];
    for (let v = 0; l.length < m && v < 4000; v++) { const p = [X + r.int(35, B * 100 - 35) / 100, Y + r.int(35, H * 100 - 35) / 100]; if (l.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > (v < 2000 ? .7 : .5))) l.push(p); }
    n += l.length; punkte.push(...l); linien.push([X, Y, X + B, Y], [X, Y, X, Y + H], [X + B, Y, X + B, Y + H], [X, Y + H, X + B, Y + H]);
  }
  return { n, vis: { v: 'gitter', breite: sp * B, hoehe: zl * H, zellen: recht(0, 0, B, H).map(p => [...p, 'gelb']), linien, punkte } };
}
