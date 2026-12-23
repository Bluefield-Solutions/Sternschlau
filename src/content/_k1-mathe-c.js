// Mathematik Klasse 1, Etappen 5–8: Zahlen bis 20, Geld, Rechnen bis 20 ohne und mit Übergang.
import * as H from './_mathe12.js';
const { U, P, M, T, KINDER, SACHEN, versch, falsch, mit, wort, rech, plusTeen, plusTeenG, minusTeen, plusUe, plusUeG, minusUe, uePlus, ueMinus } = H;
const feld20 = (n, m) => ({ v: 'feld', n, von: 20, ...(m ? { m } : {}) });
const stell = (z, e) => ({ v: 'stellen', z, e });

// ---------- Zahlen bis 20 ----------
const stangen = (x = {}) => r => { const e = r.int(1, 9); return { t: 'eingabe', num: true, f: 'Welche Zahl ist gelegt?', vis: stell(1, e), r: [10 + e], tipp: 'Die lange Stange ist 1 Zehner. Das sind 10.', e: `1 Zehner und ${e} Einer: Das ist die ${10 + e}.`, ...x }; };
const zahlwort = (x = {}) => r => { const n = r.int(11, 20); return { t: 'eingabe', num: true, f: `Schreibe die Zahl: **${wort(n)}**`, bild: 'speaking-head', r: [n], tipp: n > 12 && n < 20 ? 'Du hörst zuerst die Einer und dann „zehn“.' : 'Zähle leise von 10 weiter.', e: `Du schreibst ${wort(n)} so: ${n}.`, ...x }; };
const zehnEin = (x = {}) => r => { const l = versch(r, 3, q => q.int(11, 19)); return { t: 'luecke', num: true, f: 'Zehner und Einer: Was fehlt?', text: l.map((n, i) => (i === 1 ? `10 + ${n - 10} = {${n}}` : `${n} = 10 + {${n - 10}}`)).join('\n'), tipp: 'Vorne steht der Zehner, hinten stehen die Einer.', e: `${l[0]} hat 1 Zehner und ${l[0] - 10} Einer.`, ...x }; };
const buendel = (x = {}) => r => { const n = r.int(12, 19), [w, k, b] = r.pick([['Eier', 'In eine Schachtel passen 10 Eier', 'egg'], ['Stifte', 'In ein Etui passen 10 Stifte', 'pencil'], ['Kekse', 'In eine Dose passen 10 Kekse', 'cookie'], ['Äpfel', 'In einen Korb passen 10 Äpfel', 'red-apple']]); return { t: 'eingabe', num: true, f: `Es sind ${n} ${w}. ${k}. Wie viele ${w} bleiben übrig?`, bild: b, einheit: w, r: [n - 10], tipp: 'Packe zuerst eine Zehnerpackung voll.', e: `${n} sind 10 und ${n - 10}.`, ...x }; };
const gerade = (x = {}) => r => { const g = r.sample([2, 4, 6, 8, 10, 12, 14, 16, 18, 20], 4), u = r.sample([1, 3, 5, 7, 9, 11, 13, 15, 17, 19], 4); return { t: 'sortieren', f: 'Gerade oder ungerade?', gruppen: { gerade: g, ungerade: u }, tipp: 'Kannst du lauter Paare bilden? Dann ist die Zahl gerade.', e: 'Gerade Zahlen enden auf 0, 2, 4, 6 oder 8.', ...x }; };
const geradeKreuz = (x = {}) => r => { const ge = r.chance(.5), A = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], B = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]; return { t: 'mehrfach', f: `Kreuze alle **${ge ? 'geraden' : 'ungeraden'}** Zahlen an.`, r: r.sample(ge ? A : B, 3), x: r.sample(ge ? B : A, 3), tipp: 'Schau nur auf die letzte Ziffer.', e: ge ? 'Gerade Zahlen kannst du in zwei gleiche Teile teilen.' : 'Bei ungeraden Zahlen bleibt beim Paare-Bilden immer 1 übrig.', ...x }; };
const doppelt = (x = {}) => r => { const n = r.int(3, 10); return { t: 'eingabe', num: true, f: r.pick([`Verdopple die ${n}.`, `Was ist das Doppelte von ${n}?`, `In jeder Hand sind ${n} Perlen. Wie viele sind es zusammen?`]), ...(n < 10 ? { vis: feld20(n, n) } : {}), r: [2 * n], tipp: `Rechne ${n} + ${n}.`, e: `${n} + ${n} = ${2 * n}.`, ...x }; };
const halb = (x = {}) => r => { const n = r.int(2, 10), [a, b] = r.sample(KINDER, 2); return { t: 'eingabe', num: true, f: r.pick([`Halbiere die ${2 * n}.`, `${a} und ${b} teilen ${2 * n} Kekse gerecht. Wie viele Kekse bekommt jedes Kind?`, `Was ist die Hälfte von ${2 * n}?`]), bild: 'handshake', r: [n], tipp: 'Verteile gerecht: eins links, eins rechts.', e: `${2 * n} sind ${n} und ${n}. Die Hälfte ist ${n}.`, ...x }; };
const wer20 = (x = {}) => r => { const n = r.int(11, 19), e = n - 10; const [f, tipp] = r.pick([[`Meine Zahl hat 1 Zehner und ${e} Einer.`, 'Schreibe zuerst den Zehner, dann die Einer.'], [`Meine Zahl ist um 1 größer als ${n - 1}.`, 'Zähle eins weiter.'], [`Meine Zahl liegt genau zwischen ${n - 1} und ${n + 1}.`, 'Denk an den Zahlenstrahl.'], [`Meine Zahl ist um 10 größer als ${e}.`, 'Lege eine Zehnerstange dazu.']]); return { t: 'eingabe', num: true, f: `Zahlenrätsel: ${f} Wie heißt sie?`, bild: r.pick(['owl', 'detective', 'thinking-face']), r: [n], tipp, e: `Es ist die ${n}.`, ...x }; };
const zahl20 = r => { const a = r.int(8, 20), b = r.chance(.2) ? a : r.pick([r.int(8, 20), a > 11 ? a - 10 : a + 2]); return [a, a, Math.min(b, 20), Math.min(b, 20)]; };
const falsch20 = (x = {}) => r => { const a = r.int(9, 14), l = Array.from({ length: 6 }, (_, i) => a + i), w = r.int(1, 4), f = l[w] > 11 && l[w] < 20 ? l[w] - 10 : a > 9 ? a - 2 : a + 8; return { t: 'markieren', f: 'Ein Wagen hat eine falsche Nummer. Tippe ihn an.', bild: 'locomotive', text: l.map((z, i) => (i === w ? `[${f}]` : `<${z}>`)).join(' '), tipp: 'Zähle laut mit.', e: `Dort gehört die ${l[w]} hin.`, ...x }; };

/** Stufenschrift 1Z 4E */
const stufe20 = (x = {}) => r => { const [a, b, c] = r.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3); return { t: 'luecke', num: true, f: 'Was gehört in die Lücke?', text: `1Z ${a}E = {${10 + a}}\n${10 + b} = 1Z {${b}}E\n10 + ${c} = 1Z {${c}}E`, tipp: 'Z heißt Zehner, E heißt Einer.', e: `1Z ${a}E heißt: 1 Zehner und ${a} Einer. Das ist die ${10 + a}.`, ...x }; };
/** Was sagt die Zahl? Anzahl, Platz, Maß oder nur ein Kennzeichen */
const zahlSinn = (x = {}) => r => { const D = { 'wie viele': ['12 Eier', '7 Zwerge', '20 Kinder', '4 Reifen', '11 Spieler'], 'der wievielte Platz': ['Platz 1', 'das 2. Tor', 'die 3. Reihe', 'der 5. Stock'], 'eine Nummer als Name': ['Telefon 110', 'Bus Nummer 8', 'Trikot Nummer 9', 'Hausnummer 17'], 'gemessen': ['3 Meter', '2 Liter', '5 Kilogramm', '10 Zentimeter'] }; const g = r.sample(Object.keys(D), 3); return { t: 'paare', f: 'Was sagt dir die Zahl?', paare: g.map(k => [r.pick(D[k]), k]), tipp: 'Frag dich: Zählen? Reihenfolge? Messen? Oder nur eine Nummer?', e: g.includes('eine Nummer als Name') ? 'Mit einer Telefonnummer oder Busnummer kannst du nicht rechnen. Sie ist nur ein Name aus Ziffern.' : 'Die gleiche Zahl kann ganz Verschiedenes bedeuten.', ...x }; };
const zahlen20 = {
  id: 'k1-mathe-zahlen-20', bild: 'abacus', kurz: 'Nach der 10 geht es weiter! Entdecke Zehner und Einer.',
  ziele: ['Ich kann bis 20 zählen.', 'Ich weiß, was Zehner und Einer sind.', 'Ich erkenne gerade und ungerade Zahlen.', 'Ich kann verdoppeln und halbieren.'],
  lehrplan: 'Mathematik 1/2, Lernbereich 1.1: Zahlen bis 20 bündeln, ordnen, gerade und ungerade Zahlen', lp: ['M1/2 1.1'],
  lernen: [
    { t: 'schritte', titel: 'Aus 10 wird 1 Zehner', schritte: [{ text: 'Hier liegen 10 einzelne Würfel. Das sind 10 Einer.', vis: stell(0, 10) }, { text: 'Klebe sie zusammen. Das ist **1 Zehner**.', vis: stell(1, 0) }, { text: 'Dazu kommen 4 Einer: 10 und 4 ist die **14**.', vis: stell(1, 4) }] },
    { t: 'text', titel: 'Kurz geschrieben', bild: 'memo', text: '1 Zehner und 4 Einer kannst du ganz kurz schreiben: **1Z 4E**. Z heißt Zehner. E heißt Einer.', merke: '14 = **1Z 4E** = 10 + 4' },
    { t: 'vis', titel: 'So schreibst du die 14', text: 'Vorne steht der Zehner. Hinten stehen die Einer. Du sprichst: vierzehn. Du schreibst: erst 1, dann 4.', vis: { v: 'stellentafel', spalten: ['Z', 'E'], zeilen: [[1, 4]] } },
    { t: 'text', titel: 'Zwei freche Zahlen', bild: 'zany-face', text: '13 heißt dreizehn. 14 heißt vierzehn. Aber 11 heißt elf und 12 heißt zwölf!', merke: '**11 = elf, 12 = zwölf**. Diese zwei musst du dir merken.' },
    { t: 'vis', titel: 'Zwei volle Reihen', text: 'Eine Reihe hat 10. Hier ist eine Reihe voll und unten sind noch 6. Das sind 16.', vis: feld20(16) },
    { t: 'schritte', titel: 'Gerade oder ungerade?', schritte: [{ text: '6 Kinder bilden Paare. Alle haben einen Partner. 6 ist **gerade**.', vis: { v: 'bilder', n: 6, bild: 'child', reihen: 2 } }, { text: '7 Kinder bilden Paare. Ein Kind bleibt allein. 7 ist **ungerade**.', vis: { v: 'bilder', n: 7, bild: 'child', reihen: 2 } }, { text: 'Gerade sind: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20.' }] },
    { t: 'text', titel: 'Doppelt und halb', bild: ['mirror', 'scissors'], text: 'Verdoppeln heißt: noch einmal so viel. 7 und 7 sind 14. Halbieren heißt: gerecht in zwei Teile teilen. Die Hälfte von 14 ist 7.' },
    { t: 'frage', item: { t: 'wahl', f: 'Welche Zahl hat 1 Zehner und 7 Einer?', vis: stell(1, 7), a: [17, 71, 7], e: 'Der Zehner steht vorne: 17.' } },
    { t: 'text', titel: 'Zahlen erzählen Verschiedenes', bild: 'thinking-face', text: '**14 Äpfel:** So viele sind es. **Platz 3:** So ist die Reihenfolge. **5 Meter:** Das ist gemessen. **110:** Das ist eine Telefonnummer. Damit rechnet niemand!', merke: 'Frag immer: Was sagt mir diese Zahl?' },
  ],
  ueben: [
    ...U(1, stangen(), H.feldZahl(11, 20, 20), H.reihe(8, 20, 5, 1, { rueck: false }), H.nachbar(11, 19), zahlwort(), buendel(),
      stufe20()),
    ...U(2, zehnEin(), H.ordneZ(9, 20, 5), H.strahlLies(0, 20, 5), H.strahlTipp(0, 20), H.vergl(zahl20, 4), gerade(), doppelt(), H.reihe(2, 20, 6, 2, { d: 2, rueck: false, f: 'Zähle in Zweierschritten weiter.', tipp: 'Es sind lauter gerade Zahlen.' }),
      { t: 'paare', f: 'Welche Zahl gehört zum Wort?', paare: [['elf', 11], ['zwölf', 12], ['dreizehn', 13], ['zwanzig', 20]], tipp: 'Zwei Namen musst du dir einfach merken.' },
      zahlSinn()),
    ...U(3, wer20(), halb(), geradeKreuz(), falsch20(), H.reihe(9, 20, 7, 3, { rueck: true }), H.zwischen(10, 20),
      { t: 'wahl', f: 'Die Hausnummern auf einer Straßenseite sind 2, 4, 6, 8. Welche Nummer hat das nächste Haus?', bild: 'houses', a: [10, 9, 12], tipp: 'Immer 2 weiter.', e: 'Auf dieser Seite sind alle Nummern gerade.' },
      { t: 'wahrfalsch', f: 'Stimmt das?', aussagen: [['15 hat 5 Einer.', true], ['12 hat 2 Zehner.', false], ['20 hat 2 Zehner.', true], ['Die Hälfte von 8 ist 4.', true]], tipp: 'Der Zehner steht vorne.', e: '12 hat 1 Zehner und 2 Einer.' }),
  ],
  probe: [
    P(2, stangen()), P(2, zahlwort()), P(3, zehnEin()), P(3, H.reihe(8, 20, 7, 3, { rueck: false, f: 'Schreibe die fehlenden Zahlen auf.' })), P(4, H.vergl(zahl20, 4)), P(3, H.ordneZ(6, 20, 6)), P(4, gerade()), P(2, H.strahlLies(0, 20, 5)), P(2, wer20()), P(2, doppelt()), P(3, halb()), P(3, r => { const n = r.int(11, 19); return { t: 'luecke', num: true, f: 'Schreibe die Nachbarn auf.', text: `{${n - 1}}  ${n}  {${n + 1}}`, tipp: 'Eins zurück und eins weiter.', e: `${n - 1}, ${n}, ${n + 1}` }; }),
    { t: 'eingabe', num: true, p: 3, f: 'Meine Zahl ist größer als 12 und kleiner als 16. Sie ist gerade. Wie heißt sie?', bild: 'detective', r: [14], tipp: 'Welche Zahlen kommen infrage? 13, 14, 15.', e: '13 und 15 sind ungerade. Nur die 14 ist gerade.' },
    { t: 'wahl', p: 2, f: 'Der Drache schreibt für „dreizehn“ die Zahl 31. Was meinst du?', bild: 'dragon-face', a: ['Falsch. Richtig ist 13.', 'Alles richtig.', 'Falsch. Richtig ist 30.'], tipp: 'Wo steht der Zehner?', e: 'Du hörst zuerst drei, schreibst aber zuerst den Zehner: 13.' },
    P(3, stufe20()), P(3, zahlSinn()),
  ],
};

// ---------- Geld ----------
const EUR = n => `${n} €`;
const KOMBI = [[5, 2], [5, 1], [2, 2], [2, 1], [5, 2, 1], [2, 2, 1], [5, 5], [5, 2, 2], [2, 2, 2], [2, 2, 2, 1], [5, 1, 1], [5, 2, 2, 1], [1, 1, 1]];
const geldM = (r, gross) => { const k = r.pick(KOMBI); return gross ? [10, ...k] : k; };
const summe = l => l.reduce((a, b) => a + b, 0);
const zaehlGeld = (gross, x = {}) => r => { const l = geldM(r, gross === 'mix' ? r.chance(.6) : gross), s = summe(l); return { t: 'eingabe', num: true, f: 'Wie viel Geld ist das?', vis: { v: 'geld', teile: l.map(z => z * 100) }, einheit: '€', r: [s], tipp: 'Beginne mit dem größten Geldstück.', e: `${l.join(' + ')} = ${s}. Das sind ${s} €.`, ...x }; };
const zaehlCent = (x = {}) => r => { const l = r.pick([[10, 5, 2], [10, 2, 1], [5, 2, 2], [10, 5], [5, 5], [2, 2, 1], [10, 5, 1], [10, 2, 2, 1], [10, 10], [5, 2, 1]]), s = summe(l); return { t: 'eingabe', num: true, f: 'Wie viele Cent sind das?', vis: { v: 'geld', teile: l }, einheit: 'ct', r: [s], tipp: 'Lies die Zahl auf jeder Münze.', e: `${l.join(' + ')} = ${s}. Das sind ${s} Cent.`, ...x }; };
const NAMEN = [[1, '1 ct'], [2, '2 ct'], [5, '5 ct'], [10, '10 ct'], [20, '20 ct'], [50, '50 ct'], [100, '1 €'], [200, '2 €'], [500, '5 €'], [1000, '10 €'], [2000, '20 €']];
const welcheM = (x = {}) => r => { const [c, n] = r.pick(NAMEN), z = n.split(' '), andere = NAMEN.filter(y => y[1] !== n); const k = andere.filter(y => y[1].split(' ')[0] === z[0] || y[1].split(' ')[1] === z[1]); return { t: 'wahl', f: c >= 500 ? 'Welcher Geldschein ist das?' : 'Welche Münze ist das?', vis: { v: 'geld', teile: [c] }, a: [n, ...r.sample(k, 3).map(y => y[1])], tipp: 'Lies die Zahl. Dann schau: Cent oder Euro?', e: `Das ${c >= 500 ? 'ist ein Schein' : 'ist eine Münze'}: ${n}.`, ...x }; };
// Dinge mit glaubwürdigen Preisen: [Name, Bild, von, bis, im Satz „kauft …“]
const LADEN = [['Das Eis', 'soft-ice-cream', 1, 4, 'ein Eis'], ['Die Breze', 'pretzel', 1, 2, 'eine Breze'], ['Das Heft', 'notebook', 1, 3, 'ein Heft'], ['Der Kakao', 'hot-beverage', 2, 4, 'einen Kakao'], ['Das Stück Kuchen', 'shortcake', 2, 5, 'ein Stück Kuchen'], ['Die Pizza', 'pizza', 5, 10, 'eine Pizza'], ['Das Spielauto', 'racing-car', 3, 12, 'ein Spielauto'], ['Der Ball', 'soccer-ball', 4, 16, 'einen Ball'], ['Das Puzzle', 'puzzle-piece', 4, 15, 'ein Puzzle'], ['Das Buch', 'closed-book', 5, 18, 'ein Buch'], ['Die Mütze', 'billed-cap', 6, 18, 'eine Mütze'], ['Der Teddy', 'teddy-bear', 7, 20, 'einen Teddy'], ['Der Drachen', 'kite', 8, 20, 'einen Drachen']];
const ware = (r, n, nicht) => r.pick(LADEN.filter(l => l[2] <= n && l[3] >= n && l !== nicht));
const lege = (von, bis, x = {}) => r => { const n = r.int(von, bis), [w, b] = ware(r, n); return { t: 'geld', cent: n * 100, bild: b, f: `${w} kostet ${n} €. Lege genau so viel Geld.`, tipp: n >= 10 ? 'Fang mit einem 10-Euro-Schein an.' : n >= 5 ? 'Fang mit einem 5-Euro-Schein an.' : 'Nimm 1-Euro- und 2-Euro-Münzen.', e: 'Es gibt mehrere richtige Wege. Hauptsache, es stimmt genau!', ...x }; };
const legeCent = (x = {}) => r => { const n = r.int(3, 20); return { t: 'geld', cent: n, f: `Lege genau ${n} Cent.`, tipp: 'Fang mit der größten Münze an, die passt.', e: 'Prüfe noch einmal: Zähle alle Münzen zusammen.', ...x }; };
const ruck = (x = {}) => r => { const z = r.pick([5, 10, 10]), n = r.int(1, z - 1), k = r.pick(KINDER), [, b, , , w] = ware(r, n); return { t: 'eingabe', num: true, f: `${k} kauft ${w} für ${n} €. ${k} zahlt mit einem ${z}-Euro-Schein. Wie viel Euro bekommt ${k} zurück?`, bild: b, einheit: '€', r: [z - n], tipp: `Von ${n} bis ${z}: Wie viel fehlt?`, e: `${z} ${M} ${n} = ${z - n}. ${k} bekommt ${z - n} € zurück.`, ...x }; };
const zahlWomit = (x = {}) => r => { const [n, ri, fa] = r.pick([[7, ['5 € und 2 €', '2 €, 2 €, 2 € und 1 €'], ['5 € und 1 €', '2 €, 2 € und 2 €']], [10, ['5 € und 5 €', '5 €, 2 €, 2 € und 1 €'], ['5 €, 2 € und 2 €', '5 €, 1 € und 1 €']], [6, ['5 € und 1 €', '2 €, 2 € und 2 €'], ['5 € und 2 €', '2 €, 2 € und 1 €']], [12, ['10 € und 2 €', '5 €, 5 € und 2 €'], ['10 € und 1 €', '5 €, 5 € und 5 €']], [15, ['10 € und 5 €', '5 €, 5 € und 5 €'], ['10 € und 2 €', '5 € und 5 €']], [8, ['5 €, 2 € und 1 €', '2 €, 2 €, 2 € und 2 €'], ['5 € und 2 €', '5 €, 2 € und 2 €']], [20, ['10 € und 10 €', '5 €, 5 € und 10 €'], ['10 € und 5 €', '10 € und 2 €']]]); return { t: 'mehrfach', f: `Womit kannst du genau ${n} € bezahlen? Kreuze alles Richtige an.`, bild: 'purse', r: ri, x: fa, tipp: 'Zähle jede Reihe zusammen.', e: `Beides zusammen ergibt ${n} €. Es gibt oft mehrere Wege.`, ...x }; };
const zweiDinge = (x = {}) => r => { const a = r.int(2, 7), b = r.int(2, 10 - a), plus = r.chance(.35) ? 10 : 0, w1 = ware(r, a + plus), l = [w1, ware(r, b, w1)]; return { t: 'eingabe', num: true, f: `${l[0][0]} kostet ${a + plus} €. ${l[1][0]} kostet ${b} €. Du kaufst beides. Wie viel bezahlst du?`, bild: [l[0][1], l[1][1]], einheit: '€', r: [a + plus + b], tipp: 'Zähle beide Preise zusammen.', e: `${a + plus} + ${b} = ${a + plus + b}.`, ...x }; };
const reicht = (x = {}) => r => { const h = geldM(r, false), s = summe(h), ja = r.chance(.5), p = ja ? r.int(1, s) : s + r.int(1, 3), k = r.pick(KINDER); return { t: 'wahl', f: `${k} hat dieses Geld. Das Spiel kostet ${p} €. Reicht das Geld?`, vis: { v: 'geld', teile: h.map(z => z * 100) }, a: ja ? ['Ja, es reicht.', 'Nein, es reicht nicht.'] : ['Nein, es reicht nicht.', 'Ja, es reicht.'], tipp: 'Zähle zuerst das Geld.', e: `${k} hat ${s} €. ${ja ? 'Das ist genug.' : `${p - s === 1 ? "Es fehlt" : "Es fehlen"} noch ${p - s} €.`}`, ...x }; };
const ordneGeld = (x = {}) => r => ({ t: 'ordnen', f: 'Ordne das Geld. Beginne mit dem kleinsten Wert.', reihe: r.sample(NAMEN.map((_, i) => i), 5).sort((a, b) => a - b).map(i => NAMEN[i][1]), tipp: 'Cent sind weniger wert als Euro.', e: 'Schon 1 € ist mehr als 50 ct.', ...x });

const geld1 = {
  id: 'k1-mathe-geld-1', bild: 'coin', kurz: 'Zähle Münzen und Scheine und geh einkaufen.',
  ziele: ['Ich kenne die Münzen und Scheine bis 20 €.', 'Ich kann Geld zusammenzählen.', 'Ich kann einen Preis genau legen.'],
  lehrplan: 'Mathematik 1/2, Lernbereiche 3.1 bis 3.3: Geldwerte bestimmen, Münzen und Scheine ordnen, Beträge verschieden legen', lp: ['M1/2 3.1', 'M1/2 3.2', 'M1/2 3.3'],
  lernen: [
    { t: 'text', titel: 'Wozu brauchen wir Geld?', bild: ['pretzel', 'coin'], text: 'In der Bäckerei bekommst du eine Breze. Dafür gibst du Geld. Unser Geld heißt **Euro** und **Cent**.', merke: '€ heißt Euro. ct heißt Cent.' },
    { t: 'vis', titel: 'Die Cent-Münzen', text: 'Diese Münzen sind Cent: 1, 2, 5, 10, 20 und 50. Cent ist kleines Geld.', vis: { v: 'geld', teile: [1, 2, 5, 10, 20, 50] } },
    { t: 'vis', titel: 'Die Euro-Münzen', text: 'Diese Münzen sind Euro: 1 Euro und 2 Euro. Sie haben zwei Farben: silbern und golden.', vis: { v: 'geld', teile: [100, 200] } },
    { t: 'vis', titel: 'Die Geldscheine', text: 'Scheine sind aus besonderem Papier. Das sind 5 Euro, 10 Euro und 20 Euro.', vis: { v: 'geld', teile: [500, 1000, 2000] } },
    { t: 'schritte', titel: 'So zählst du Geld', schritte: [{ text: 'Sortiere: Der größte Wert kommt zuerst.', vis: { v: 'geld', teile: [500, 200, 100] } }, { text: 'Beginne bei 5.', vis: { v: 'geld', teile: [500] } }, { text: 'Dann 2 dazu: 7.', vis: { v: 'geld', teile: [500, 200] } }, { text: 'Dann 1 dazu: 8. Es sind **8 €**.', vis: { v: 'geld', teile: [500, 200, 100] } }] },
    { t: 'frage', item: { t: 'wahl', f: 'Was ist mehr wert?', a: ['1 €', '50 ct', '20 ct'], tipp: 'Schau auf Euro und Cent, nicht nur auf die Zahl.', e: '1 Euro ist mehr als 50 Cent.' } },
    { t: 'wusste', bild: 'castle', text: 'Jedes Euro-Land hat eigene Rückseiten auf den Münzen. Schau nach: Auf der deutschen 1-Euro-Münze ist ein Adler!' },
  ],
  ueben: [
    ...U(1, welcheM(), zaehlGeld(false), zaehlCent(), lege(1, 7), reicht(),
      { t: 'sortieren', f: 'Münze oder Schein?', gruppen: { Münze: ['1 €', '2 €', '50 ct', '5 ct'], Schein: ['5 €', '10 €', '20 €'] }, tipp: 'Scheine beginnen bei 5 Euro.', e: 'Alle Cent sind Münzen. Ab 5 Euro gibt es Scheine.' }),
    ...U(2, zaehlGeld('mix'), lege(8, 20), ordneGeld(), zweiDinge(), legeCent(), zahlWomit(),
      { t: 'wahl', f: 'Was passt? Eine Kugel Eis kostet ungefähr …', bild: 'soft-ice-cream', a: ['2 €', '2 ct', '20 €'], tipp: 'Denk an deinen letzten Besuch in der Eisdiele.', e: 'Für 2 ct bekommst du kein Eis. 20 € sind viel zu viel.' },
      { t: 'paare', f: 'Immer 10 Euro! Was gehört zusammen?', paare: [['5 €', 'noch 5 €'], ['8 €', 'noch 2 €'], ['9 €', 'noch 1 €'], ['4 €', 'noch 6 €']], tipp: 'Denk an die Partnerzahlen der 10.', e: 'Zusammen sind es immer 10 €.' }),
    ...U(3, ruck(), zahlWomit({ tipp: 'Lege es mit Rechengeld nach.' }), lege(11, 20, { f: 'Ein Geschenk. Lege den Preis genau.' }), zweiDinge({ tipp: 'Rechne erst die Einer zusammen.' }), reicht({ tipp: 'Zähle das Geld und vergleiche mit dem Preis.' }),
      { t: 'wahrfalsch', f: 'Stimmt das?', aussagen: [['1 € ist mehr als 20 ct.', true], ['Es gibt einen Schein mit 2 €.', false], ['Zwei 5-Euro-Scheine sind 10 €.', true], ['Viele Münzen sind immer mehr wert als ein Schein.', false]], tipp: 'Zähle den Wert, nicht die Stücke.', e: '5 Münzen zu 1 ct sind nur 5 ct. Ein Schein ist viel mehr wert.' },
      { t: 'eingabe', num: true, f: 'Du willst 9 € mit möglichst wenigen Scheinen und Münzen bezahlen. Wie viele Stücke brauchst du?', bild: 'purse', r: [3], tipp: 'Nimm zuerst den größten Wert, der passt.', e: '5 € und 2 € und 2 €: Das sind 3 Stücke.' },
      { t: 'mehrfach', f: 'Kann das stimmen? Kreuze alles an, was stimmen kann.', bild: 'shopping-cart', r: ['Ein Heft kostet 1 €.', 'Eine Breze kostet 1 €.', 'Ein Ball kostet 12 €.'], x: ['Ein Eis kostet 40 €.', 'Ein Fahrrad kostet 2 €.'], tipp: 'Denke an den letzten Einkauf.', e: 'Für 40 € bekommst du viele Kugeln Eis. Und ein Fahrrad kostet viel mehr als 2 €.' }),
  ],
  probe: [
    P(2, welcheM()), P(3, zaehlGeld(true)), P(2, zaehlGeld(false)), P(3, zaehlCent()), P(3, lege(6, 19)), P(3, ordneGeld()), P(3, zweiDinge()), P(3, ruck()), P(3, zahlWomit()), P(2, reicht()),
    { t: 'wahrfalsch', p: 4, f: 'Stimmt das?', aussagen: [['2 € sind mehr als 50 ct.', true], ['5 € ist ein Schein.', true], ['10 ct sind mehr als 1 €.', false], ['Es gibt eine Münze mit 3 €.', false]], tipp: 'Achte auf Euro und Cent.' },
    { t: 'eingabe', num: true, p: 3, f: 'Tarik hat 10 €. Er kauft ein Buch für 5 € und einen Stift für 2 €. Wie viel Euro bleiben übrig?', bild: ['closed-book', 'pencil'], einheit: '€', r: [3], tipp: 'Rechne in zwei Schritten.', e: `10 ${M} 5 = 5 und 5 ${M} 2 = 3.` },
  ],
};
geld1.ueben.forEach(a => { if (a.gen && a.s === 3) { const g = a.gen; a.gen = r => { const x = g(r); return x.t === 'geld' ? { ...x, bild: 'wrapped-gift', f: `Das Geschenk kostet ${x.cent / 100} €. Lege genau so viel Geld. Schaffst du es mit wenigen Stücken?` } : x; }; } });

// ---------- Rechnen bis 20 ohne Übergang ----------
const okPT = (a, b) => { const g = Math.max(a, b), k = Math.min(a, b); return g >= 10 && k <= 10 && g - 10 + k <= 10; }, okMT = (a, b) => a > 10 && a <= 20 && b <= 10 && a - b >= 10;
const p20 = H.misch(plusTeen, plusTeen, plusTeen, r => [10, r.int(2, 9)], r => { const e = r.int(1, 9); return [10 + e, 10 - e]; }), m20 = H.misch(minusTeen, minusTeen, minusTeen, r => { const e = r.int(1, 9); return [10 + e, e]; }, r => [20, r.int(1, 9)]);
const analog = (x = {}) => r => { const o = r.pick(['+', M]), l = versch(r, 2, q => (o === '+' ? H.plusBis(9, 2, 5)(q) : H.minusBis(9)(q))); return { t: 'rechnen', f: 'Die kleine Aufgabe hilft der großen. Rechne.', aufg: l.flatMap(([a, b]) => [[`${T(a, o, b)} =`, rech(a, o, b)], [`${T(a + 10, o, b)} =`, rech(a + 10, o, b)]]), tipp: 'Rechne erst die kleine Aufgabe. Dann kommt ein Zehner dazu.', e: `${T(l[0][0], o, l[0][1])} = ${rech(l[0][0], o, l[0][1])}, also ist ${T(l[0][0] + 10, o, l[0][1])} = ${rech(l[0][0] + 10, o, l[0][1])}.`, ...x }; };
const analogP = (x = {}) => r => ({ t: 'paare', f: 'Welche kleine Aufgabe hilft?', paare: versch(r, 4, q => { const o = q.pick(['+', M]), [a, b] = o === '+' ? H.plusBis(9, 2, 5)(q) : H.minusBis(9)(q); return [T(a + 10, o, b), T(a, o, b)]; }), tipp: 'Lass den Zehner weg. Was bleibt übrig?', e: 'Die Einer rechnest du gleich. Nur der Zehner kommt dazu.', ...x });
const stelleA = (x = {}) => r => { const [a, b] = plusTeenG(r); return { t: 'eingabe', num: true, f: `Dazu kommen ${b} Einer. Welche Zahl ist es dann?`, vis: stell(1, a - 10), r: [a + b], tipp: 'Der Zehner bleibt. Nur die Einer werden mehr.', e: `${a} + ${b} = ${a + b}`, ...x }; };
const stelleM = (x = {}) => r => { const [a, b] = minusTeen(r); return { t: 'eingabe', num: true, f: `Nimm ${b} Einer weg. Welche Zahl bleibt?`, vis: stell(1, a - 10), r: [a - b], tipp: 'Der Zehner bleibt liegen.', e: `${a} ${M} ${b} = ${a - b}`, ...x }; };
const stock = (x = {}) => r => { const auf = r.chance(.5), [a, b] = auf ? plusTeenG(r) : minusTeen(r), k = r.pick(KINDER); return { t: 'eingabe', num: true, f: `${k} fährt mit dem Aufzug. Start ist im Stock ${a}. Es geht ${b} Stockwerke ${auf ? 'hoch' : 'runter'}. In welchem Stock ist ${k} jetzt?`, bild: 'elevator', r: [auf ? a + b : a - b], tipp: auf ? 'Hoch heißt plus.' : 'Runter heißt minus.', e: `${T(a, auf ? '+' : M, b)} = ${auf ? a + b : a - b}`, ...x }; };

/** Zahlenmauer im zweiten Zehner: unten drei Steine, oben höchstens 20 */
const mauer20 = r => { const a = r.int(1, 3), b = r.int(1, 3), c = 10 + r.int(0, 10 - a - 2 * b); return r.chance(.5) ? [c, b, a] : [a, b, c]; };
/** Muster in Aufgaben erklären */
const warumMuster = (x = {}) => r => { const [l, a, e, ...x2] = r.pick([
  [['11 + 5 = 16', '12 + 4 = 16', '13 + 3 = 16'], 'Eine Zahl wird größer, die andere kleiner.', 'Was die eine Zahl mehr hat, hat die andere weniger. Darum bleibt das Ergebnis gleich.', 'Beide Zahlen werden größer.', 'Alle Zahlen bleiben gleich.'],
  [['14 + 1 = 15', '14 + 2 = 16', '14 + 3 = 17'], 'Die zweite Zahl wird immer um 1 größer.', 'Du legst jedes Mal 1 mehr dazu. Also wächst das Ergebnis auch um 1.', 'Die erste Zahl wird immer um 1 größer.', 'Die zweite Zahl wird immer kleiner.'],
  [['19 − 2 = 17', '19 − 3 = 16', '19 − 4 = 15'], 'Du nimmst immer 1 mehr weg.', 'Wer mehr wegnimmt, behält weniger. Darum wird das Ergebnis kleiner.', 'Du nimmst immer 1 weniger weg.', 'Du nimmst immer gleich viel weg.'],
  [['15 − 2 = 13', '16 − 3 = 13', '17 − 4 = 13'], 'Beide Zahlen werden um 1 größer.', 'Du hast 1 mehr und nimmst auch 1 mehr weg. Darum bleibt das Ergebnis gleich.', 'Nur die erste Zahl wird größer.', 'Beide Zahlen werden kleiner.'],
]); return { t: 'wahl', f: `Schau genau: ${l.join(', ')}. Was passiert hier?`, bild: 'detective', a: [a, ...x2], tipp: 'Lies zuerst nur die ersten Zahlen. Dann nur die zweiten.', e, ...x }; };
const plusminus20 = {
  id: 'k1-mathe-plusminus-20', bild: 'elevator', kurz: 'Kleine Aufgaben helfen großen Aufgaben.',
  ziele: ['Ich kann im zweiten Zehner plus und minus rechnen.', 'Ich nutze die kleine Hilfsaufgabe.', 'Ich erkenne Muster und erkläre sie.', 'Ich finde Rechenfehler.'],
  lehrplan: 'Mathematik 1/2, Lernbereich 1.2: analoge Aufgaben im Zahlenraum bis 20', lp: ['M1/2 1.2'],
  lernen: [
    { t: 'schritte', titel: 'Der große Bruder', schritte: [{ text: 'Das kannst du schon: 3 + 4 = 7.', vis: stell(0, 7) }, { text: 'Jetzt kommt ein Zehner dazu: 13 + 4.', vis: stell(1, 3) }, { text: 'Die Einer rechnest du genauso: 3 + 4 = 7.' }, { text: 'Der Zehner bleibt liegen. Also: **13 + 4 = 17**.', vis: stell(1, 7) }] },
    { t: 'schritte', titel: 'Bei minus geht das auch', schritte: [{ text: `Das kannst du schon: 8 ${M} 5 = 3.`, vis: stell(0, 8) }, { text: `Jetzt mit Zehner: 18 ${M} 5.`, vis: stell(1, 8) }, { text: `Nimm nur Einer weg. Der Zehner bleibt: **18 ${M} 5 = 13**.`, vis: stell(1, 3) }] },
    { t: 'vis', titel: 'Einfach mit der 10', text: '10 + 6 = 16. Das ist leicht: 1 Zehner und 6 Einer.', vis: feld20(10, 6) },
    { t: 'schritte', titel: 'Vom vollen Zwanziger weg', schritte: [{ text: 'Rechne 20 − 3. Alle 20 Plätze sind voll.', vis: { v: 'feld', n: 20, von: 20 } }, { text: 'Nimm 3 weg. Eine Reihe bleibt ganz. In der anderen sind es noch 7.', vis: { v: 'feld', n: 17, von: 20 } }, { text: 'Die kleine Aufgabe hilft: 10 − 3 = 7. Also ist **20 − 3 = 17**.' }] },
    { t: 'text', titel: 'Tauschen hilft', bild: 'left-right-arrow', text: '4 + 12 sieht schwer aus. Tausche: 12 + 4. Schon ist es leicht: 16.', merke: 'Fang mit der **größeren** Zahl an.' },
    { t: 'frage', item: { t: 'wahl', f: 'Welche Aufgabe hilft dir bei 15 + 3?', a: ['5 + 3', '1 + 3', `5 ${M} 3`], tipp: 'Denk dir den Zehner weg.', e: '5 + 3 = 8. Also ist 15 + 3 = 18.' } },
    { t: 'versuch', titel: 'Rechnen mit Eierkartons', material: ['2 Eierkartons mit je 10 Plätzen (oder male zwei Zehner-Reihen)', '20 Knöpfe'], schritte: ['Fülle den ersten Karton ganz. Das ist 1 Zehner.', 'Lege in den zweiten Karton 4 Knöpfe. Das ist die 14.', 'Lege noch 3 Knöpfe dazu.'], frage: 'Welchen Karton hast du beim Rechnen gar nicht angefasst?', antwort: 'Den vollen! Der Zehner bleibt liegen. Du rechnest nur 4 + 3 = 7. Also 14 + 3 = 17.' },
  ],
  ueben: [
    ...U(1, analog(), stelleA(), stelleM(), H.paeckchen(p20, '+', 4), H.huepf(plusTeenG, '+', 20), H.paeckchen(m20, M, 4)),
    ...U(2, analogP(), H.gesch(H.PLUS1, plusTeen, '+'), H.gesch(H.MINUS1, minusTeen, M), H.schoen(p20, '+', okPT, 4), H.schoen(m20, M, okMT, 4), stock(), H.gemischt([[p20, '+'], [m20, M]], 6), H.paareErg(p20, '+'), H.huepf(minusTeen, M, 20),
      warumMuster()),
    ...U(3, H.platz(plusTeenG, '+', 4), H.platz(minusTeen, M, 4), H.fehler([[p20, '+'], [m20, M]], 5, 2), H.waage(plusTeenG, { ok: c => c >= 10 }), H.denk(minusTeen, M), H.fehlen(plusTeenG), H.vergl(H.termZahl([[p20, '+'], [m20, M]], 2, 20), 3),
      { t: 'wahl', f: 'Der Drache sagt: 14 + 2 = 34. Was ist passiert?', bild: 'dragon-face', a: ['Er hat die 2 zum Zehner gezählt.', 'Er hat minus statt plus gerechnet.', 'Er hat richtig gerechnet.'], tipp: 'Schau auf die Zehner und die Einer.', e: 'Die 2 sind Einer. Richtig ist 14 + 2 = 16.' },
      H.mauerGanz(mauer20)),
  ],
  probe: [
    P(0, H.gemischt([[p20, '+'], [m20, M]], 6, { f: 'Rechne aus. Achte auf das Zeichen.' })), P(4, analog()), P(4, analogP({ f: 'Verbinde die große Aufgabe mit der kleinen Hilfsaufgabe.' })), P(4, H.platz(plusTeenG, '+', 4)), P(2, H.gesch(H.PLUS1, plusTeen, '+')), P(2, H.gesch(H.MINUS1, minusTeen, M)), P(3, H.fehler([[p20, '+'], [m20, M]], 6, 3)), P(3, H.vergl(H.termTerm([[p20, '+'], [m20, M]]), 3)), P(3, H.fehlen(plusTeenG)), P(3, stock()), P(3, H.ordneErg([[p20, '+'], [m20, M]], 4)), P(3, H.ziel([[p20, '+'], [m20, M]], [15, 16, 17])),
    { t: 'eingabe', num: true, p: 3, f: 'Auf dem Fest sind 12 Kinder. 5 Kinder kommen dazu. Dann gehen 3 Kinder nach Hause. Wie viele Kinder sind noch da?', bild: 'balloon', einheit: 'Kinder', r: [14], tipp: 'Rechne erst plus, dann minus.', e: `12 + 5 = 17 und 17 ${M} 3 = 14.` },
    P(3, H.mauerGanz(mauer20)), P(3, warumMuster()),
  ],
};

// ---------- Plus über die 10 ----------
const pU = H.misch(plusUe, plusUeG), mU = minusUe;
const bisZehn = (x = {}) => r => { const [a, b] = plusUeG(r), f = 10 - a; if (b <= f) return bisZehn(x)(r); return { t: 'luecke', num: true, f: `Rechne ${a} + ${b} in zwei Schritten. Erst bis zur 10!`, vis: feld20(a, b), text: `${a} + {${f}} = 10\n10 + {${b - f}} = {${a + b}}`, tipp: `Wie viel fehlt der ${a} bis zur 10?`, e: `${b} ist ${f} und ${b - f}. Also ${a} + ${f} + ${b - f} = ${a + b}.`, ...x }; };
const zerleg = (x = {}) => r => { const [a, b] = plusUeG(r), f = 10 - a; const k = [`${f} und ${b - f}`, ...versch(r, 8, q => { const i = q.int(1, b - 1); return `${i} und ${b - i}`; }).filter(s => s !== `${f} und ${b - f}` && s !== `${b - f} und ${f}`)].slice(0, 3); if (k.length < 3) return zerleg(x)(r); return { t: 'wahl', f: `Du rechnest ${a} + ${b} und willst zuerst zur 10. Wie teilst du die ${b} auf?`, vis: feld20(a), a: k, tipp: `Der Partner der ${a} hilft dir.`, e: `${a} + ${f} = 10. Dann noch ${b - f} dazu: ${a + b}.`, ...x }; };
const fastDoppelt = (x = {}) => r => { const n = r.int(5, 9), o = r.pick([1, 1, -1]); const b = n + o; if (b > 9 || n + b <= 10) return fastDoppelt(x)(r); return { t: 'rechnen', f: 'Die Verdopplung hilft dir. Rechne.', aufg: [[`${n} + ${n} =`, 2 * n], [`${n} + ${b} =`, n + b]], tipp: `Beim zweiten ist es nur 1 ${o > 0 ? 'mehr' : 'weniger'}.`, e: `${n} + ${n} = ${2 * n}. Eins ${o > 0 ? 'mehr' : 'weniger'} ist ${n + b}.`, ...x }; };
const neuner = (x = {}) => r => { const b = r.int(3, 9), a = r.pick([9, 9, 8]); return { t: 'rechnen', f: `Der ${a === 9 ? 'Neuner' : 'Achter'}-Trick: Rechne erst mit der 10.`, aufg: [[`10 + ${b} =`, 10 + b], [`${a} + ${b} =`, a + b]], tipp: `Die ${a} ist nur ${10 - a} kleiner als die 10.`, e: `10 + ${b} = ${10 + b}. ${10 - a} weniger ist ${a + b}.`, ...x }; };
const gleichZehn = (x = {}) => r => ({ t: 'paare', f: 'Welche Aufgaben haben das gleiche Ergebnis?', paare: versch(r, 4, pU, ([a, b]) => a + b).map(([a, b]) => [T(a, '+', b), T(10, '+', a + b - 10)]), tipp: 'Mach aus der ersten Aufgabe eine Aufgabe mit 10.', e: 'So wird aus einer schweren Aufgabe eine leichte mit 10.', ...x });
const dreiZ = (x = {}) => r => { const a = r.int(1, 9), b = 10 - a, c = r.int(2, 9), l = r.shuffle([a, b, c]), k = r.pick(KINDER); return { t: 'eingabe', num: true, f: `${k} wirft drei Pfeile und trifft die ${l[0]}, die ${l[1]} und die ${l[2]}. Wie viele Punkte sind es zusammen?`, bild: 'bullseye', einheit: 'Punkte', r: [10 + c], tipp: 'Findest du zwei Zahlen, die 10 ergeben?', e: `${a} + ${b} = 10 und 10 + ${c} = ${10 + c}.`, ...x }; };
const uePass = (x = {}) => r => { const l = versch(r, 6, q => (q.chance(.5) ? pU(q) : H.plusBis(10, 2, 5)(q))), a = l.filter(([p, q]) => p + q > 10).map(([p, q]) => T(p, '+', q)), b = l.filter(([p, q]) => p + q <= 10).map(([p, q]) => T(p, '+', q)); if (a.length < 2 || b.length < 2) return uePass(x)(r); return { t: 'sortieren', f: 'Kommst du über die 10 oder nicht?', gruppen: { 'über die 10': a, 'höchstens 10': b }, tipp: 'Denk an die Partnerzahlen der 10.', e: 'So siehst du schon vorher, ob du in zwei Schritten rechnest.', ...x }; };
const b20 = r => { for (;;) { const b = [r.int(2, 8), r.int(1, 6), r.int(2, 8)]; if (b[0] + 2 * b[1] + b[2] <= 20 && b[0] + 2 * b[1] + b[2] > 11 && Math.max(b[0] + b[1], b[1] + b[2]) <= 10) return b; } };

const plusUeb = {
  id: 'k1-mathe-plus-uebergang', bild: 'bridge-at-night', kurz: 'Baue eine Brücke über die 10.',
  ziele: ['Ich rechne zuerst bis zur 10 und dann weiter.', 'Ich nutze Verdopplungen als Hilfe.', 'Ich kann Plusaufgaben bis 20 lösen.'],
  lehrplan: 'Mathematik 1/2, Lernbereich 1.2: Additionen bis 20 mit Zehnerübergang, schrittweises Rechnen', lp: ['M1/2 1.2', 'M1/2 1.3'],
  lernen: [
    { t: 'schritte', titel: 'So rechnest du 8 + 5', schritte: [{ text: 'Im Feld liegen 8 Plättchen. 2 Plätze sind noch frei.', vis: feld20(8) }, { text: 'Teile die 5 auf: in 2 und 3.', vis: { v: 'bilder', liste: ['blue-circle', 'blue-circle', 'yellow-circle', 'yellow-circle', 'yellow-circle'], reihen: 1 } }, { text: 'Mit 2 machst du die Reihe voll: 8 + 2 = 10.', vis: feld20(8, 2) }, { text: 'Jetzt kommen noch 3 dazu: 10 + 3 = 13.', vis: feld20(10, 3) }, { text: 'Fertig: **8 + 5 = 13**. Erst bis zur 10, dann weiter!', vis: feld20(8, 5) }] },
    { t: 'text', titel: 'Der Trick mit den Doppelten', bild: 'mirror', text: '6 + 6 = 12 kannst du auswendig. Dann ist 6 + 7 ganz leicht: nur eins mehr. Also 13!', merke: '5 + 5 = 10, 6 + 6 = 12, 7 + 7 = 14, 8 + 8 = 16, 9 + 9 = 18.' },
    { t: 'vis', titel: 'Der Neuner-Trick', text: '9 + 6: Rechne erst 10 + 6 = 16. Die 9 ist um 1 kleiner. Also 15.', vis: feld20(9, 6) },
    { t: 'vis', titel: 'Zwei Hüpfer am Zahlenstrahl', text: '7 + 6: Hüpfe erst 3 bis zur 10. Dann noch 3. Du landest auf der 13.', vis: { v: 'strahl', von: 0, bis: 20, schritt: 1, beschr: 5, sprung: [[7, 10, '+3'], [10, 13, '+3']] } },
    { t: 'text', titel: 'Tauschen macht es leichter', bild: 'light-bulb', text: '3 + 9 ist lang. Tausche: 9 + 3. Von der 9 zur 10 fehlt nur 1. Dann noch 2. Das sind 12.' },
    { t: 'frage', item: { t: 'wahl', f: 'Du rechnest 7 + 6. Wie viel brauchst du von der 6, um zur 10 zu kommen?', vis: feld20(7), a: [3, 6, 4], tipp: 'Wie viele Plätze sind in der ersten Reihe frei?', e: '7 + 3 = 10. Dann bleiben noch 3. Also 13.' } },
    { t: 'versuch', titel: 'Eierkarton-Rechnen', material: ['einen 10er-Eierkarton', '20 Nüsse oder Steine'], schritte: ['Lege 8 Steine in den Karton.', 'Nimm 5 Steine in die Hand.', 'Fülle zuerst den Karton voll.'], frage: 'Wie viele Steine bleiben in deiner Hand?', antwort: 'Es bleiben 3 Steine. 10 im Karton und 3 in der Hand: Das sind 13.' },
  ],
  ueben: [
    ...U(1, bisZehn(), zerleg(), fastDoppelt(), neuner(), H.feldAufg(plusUeG, 20), H.huepf(plusUeG, '+', 20)),
    ...U(2, H.paeckchen(pU, '+', 5), H.gesch(H.PLUS1, pU, '+'), gleichZehn(), H.schoen(pU, '+', uePlus, 4), H.tausch(pU, 4), H.paareErg(pU, '+'), dreiZ(), uePass()),
    ...U(3, H.platz(pU, '+', 4), H.fehler([[pU, '+']], 5, 2), H.mauer(b20, [0, 2]), H.waage(pU, { ok: (c, d) => c <= 10 && d <= 10 }), H.dreieck(18, 'aussen'), H.denk(pU, '+'), H.weiter(pU, '+', uePlus), H.fehlen(plusUeG), H.vergl(H.termZahl([[pU, '+']], 2, 20), 3),
      { t: 'mehrfach', f: 'Welche Rechenwege für 8 + 6 sind richtig? Kreuze alle an.', r: ['8 + 2 + 4', '6 + 4 + 4', '7 + 7'], x: ['8 + 2 + 6', '8 + 1 + 4'], tipp: 'Kommt immer 14 heraus?', e: 'Es gibt viele gute Wege. Wichtig ist: Am Ende sind es 14.' }),
  ],
  probe: [
    P(0, H.paeckchen(pU, '+', 6, { f: 'Rechne aus.' })), P(3, bisZehn({ f: 'Rechne in zwei Schritten. Erst bis zur 10, dann weiter.' })), P(2, H.gesch(H.PLUS1, pU, '+')), P(3, H.gesch(H.PLUS1, plusUeG, '+', { p: 3 })), P(4, H.platz(plusUeG, '+', 4)), P(4, gleichZehn({ f: 'Verbinde Aufgaben mit gleichem Ergebnis.' })), P(3, H.mauerGanz(b20)), P(3, H.fehler([[pU, '+']], 6, 3)), P(3, H.vergl(H.termTerm([[pU, '+']]), 3)), P(3, dreiZ()), P(3, H.ziel([[pU, '+']], [11, 12, 13, 14, 15])), P(3, uePass()),
    { t: 'wahl', p: 2, f: 'Emir rechnet 9 + 7 so: „10 + 7 = 17, minus 1 ist 16.“ Was sagst du?', bild: 'boy', a: ['Ein schlauer Weg. Das stimmt!', 'Das ist falsch, es sind 17.', 'Das ist falsch, es sind 15.'], tipp: 'Rechne selbst nach.', e: 'Die 9 ist um 1 kleiner als die 10. Also nimmt Emir am Ende 1 weg.' },
  ],
};

// ---------- Minus über die 10 ----------
const zurZehn = (x = {}) => r => { const [a, b] = mU(r), e = a - 10; return { t: 'luecke', num: true, f: `Rechne ${a} ${M} ${b} in zwei Schritten. Erst zurück zur 10!`, vis: feld20(a), text: `${a} ${M} {${e}} = 10\n10 ${M} {${b - e}} = {${a - b}}`, tipp: `Wie viele Einer hat die ${a}?`, e: `${b} ist ${e} und ${b - e}. Also ${a} ${M} ${e} ${M} ${b - e} = ${a - b}.`, ...x }; };
const zerlegM = (x = {}) => r => { const [a, b] = mU(r), f = a - 10; const k = [`${f} und ${b - f}`, ...versch(r, 8, q => { const i = q.int(1, b - 1); return `${i} und ${b - i}`; }).filter(s => s !== `${f} und ${b - f}` && s !== `${b - f} und ${f}`)].slice(0, 3); if (k.length < 3) return zerlegM(x)(r); return { t: 'wahl', f: `Du rechnest ${a} ${M} ${b} und willst zuerst zur 10. Wie teilst du die ${b} auf?`, vis: feld20(a), a: k, tipp: `Nimm zuerst alle Einer der ${a} weg.`, e: `${a} ${M} ${f} = 10. Dann noch ${b - f} weg: ${a - b}.`, ...x }; };
const umk = (x = {}) => r => { const [a, b] = pU(r); if (a === b) return umk(x)(r); return { t: 'rechnen', f: 'Plus hilft bei minus. Rechne.', aufg: [[`${a} + ${b} =`, a + b], [`${a + b} ${M} ${b} =`, a], [`${a + b} ${M} ${a} =`, b]], tipp: 'Hast du die erste Aufgabe, hast du auch die anderen.', e: `Zusammen gehören ${Math.min(a, b)}, ${Math.max(a, b)} und ${a + b}.`, ...x }; };
const halbM = (x = {}) => r => { const n = r.int(6, 9), o = r.pick([1, -1]), b = n + o; if (b > 9 || 2 * n - b > 9) return halbM(x)(r); return { t: 'rechnen', f: 'Die Hälfte hilft dir. Rechne.', aufg: [[`${2 * n} ${M} ${n} =`, n], [`${2 * n} ${M} ${b} =`, 2 * n - b]], tipp: `Du nimmst 1 ${o > 0 ? 'mehr' : 'weniger'} weg.`, e: `Nimmst du 1 ${o > 0 ? 'mehr' : 'weniger'} weg, bleibt 1 ${o > 0 ? 'weniger' : 'mehr'} übrig.`, ...x }; };
const neunM = (x = {}) => r => { const a = r.int(11, 17); return { t: 'rechnen', f: 'Der Neuner-Trick: Rechne erst minus 10.', aufg: [[`${a} ${M} 10 =`, a - 10], [`${a} ${M} 9 =`, a - 9]], tipp: 'Du nimmst 1 zu viel weg. Gib sie wieder zurück.', e: `${a} ${M} 10 = ${a - 10}. Eins zurück: ${a - 9}.`, ...x }; };
const zeichen20 = (x = {}) => r => { const l = versch(r, 4, q => { const o = q.pick(['+', M]), [a, b] = o === '+' ? pU(q) : mU(q); return [a, o, b]; }); return { t: 'luecke', f: 'Plus oder minus? Setze das richtige Zeichen ein.', text: l.map(([a, o, b]) => `${a} {${o}} ${b} = ${rech(a, o, b)}`).join('\n'), w: ['+', M].filter(o => !l.some(y => y[1] === o)), tipp: 'Ist das Ergebnis größer oder kleiner als die erste Zahl?', e: 'Wird es mehr, steht plus. Wird es weniger, steht minus.', ...x }; };
const gemU = [[pU, '+'], [mU, M]];

const minusUeb = {
  id: 'k1-mathe-minus-uebergang', bild: 'rainbow', kurz: 'Geh zurück über die 10, Schritt für Schritt.',
  ziele: ['Ich rechne zuerst zurück bis zur 10 und dann weiter.', 'Ich nutze die Umkehraufgabe.', 'Ich kann Minusaufgaben bis 20 lösen.'],
  lehrplan: 'Mathematik 1/2, Lernbereich 1.2: Subtraktionen bis 20 mit Zehnerübergang, Umkehraufgaben', lp: ['M1/2 1.2'],
  lernen: [
    { t: 'schritte', titel: `So rechnest du 13 ${M} 5`, schritte: [{ text: 'Hier liegen 13 Plättchen: 10 und 3.', vis: feld20(13) }, { text: 'Teile die 5 auf: in 3 und 2.', vis: { v: 'bilder', liste: ['blue-circle', 'blue-circle', 'blue-circle', 'yellow-circle', 'yellow-circle'], reihen: 1 } }, { text: `Nimm zuerst die 3 weg: 13 ${M} 3 = 10.`, vis: feld20(10) }, { text: `Nimm dann noch 2 weg: 10 ${M} 2 = 8.`, vis: feld20(8) }, { text: `Fertig: **13 ${M} 5 = 8**. Erst zur 10, dann weiter!` }] },
    { t: 'vis', titel: 'Zwei Hüpfer zurück', text: `15 ${M} 7: Hüpfe erst 5 zurück zur 10. Dann noch 2. Du landest auf der 8.`, vis: { v: 'strahl', von: 0, bis: 20, schritt: 1, beschr: 5, sprung: [[15, 10, `${M}5`], [10, 8, `${M}2`]] } },
    { t: 'schritte', titel: 'Plus ist dein Geheimhelfer', schritte: [{ text: `Du suchst: 14 ${M} 6.` }, { text: 'Frage dich: 6 und wie viel sind 14?', vis: feld20(6, 8) }, { text: `6 + 8 = 14. Also ist **14 ${M} 6 = 8**.` }] },
    { t: 'text', titel: 'Der Neuner-Trick', bild: 'magic-wand', text: `16 ${M} 9: Nimm erst 10 weg, das sind 6. Du hast 1 zu viel weggenommen. Gib sie zurück: 7!` },
    { t: 'frage', item: { t: 'wahl', f: `Du rechnest 12 ${M} 4. Was nimmst du zuerst weg, um zur 10 zu kommen?`, vis: feld20(12), a: [2, 4, 1], tipp: 'Wie viele liegen in der zweiten Reihe?', e: `12 ${M} 2 = 10. Dann noch 2 weg: 8.` } },
    { t: 'text', titel: 'Rechne die Probe', bild: 'check-mark', text: `Stimmt 11 ${M} 4 = 7? Prüfe mit plus: 7 + 4 = 11. Ja, es stimmt!`, merke: 'Mit der **Umkehraufgabe** findest du Fehler selbst.' },
  ],
  ueben: [
    ...U(1, zurZehn(), zerlegM(), umk(), halbM(), neunM(), H.huepf(mU, M, 20)),
    ...U(2, H.paeckchen(mU, M, 5), H.gesch(H.MINUS1, mU, M), H.umkehr(pU, 3), H.schoen(mU, M, ueMinus, 4), H.paareErg(mU, M), H.gemischt(gemU, 6), H.familie(pU), H.mehrAls(mU), H.passt(H.MINUS1, mU, M)),
    ...U(3, H.platz(mU, M, 4), H.fehler(gemU, 5, 2), H.denk(mU, M), zeichen20(), H.kette(20, 3, { ok: (a, o, b) => a > 8 && b > 1 }), H.weiter(mU, M, ueMinus), H.vergl(H.termZahl([[mU, M]], 2, 20), 3), H.ordneErg([[mU, M]], 4),
      { t: 'eingabe', num: true, f: 'Ein Tausendfüßler-Kind hat 14 Schuhe. 6 Schuhe sind im Schlamm stecken geblieben. Dann findet es 2 wieder. Wie viele Schuhe hat es jetzt?', bild: 'mans-shoe', einheit: 'Schuhe', r: [10], tipp: 'Rechne in zwei Schritten.', e: `14 ${M} 6 = 8 und 8 + 2 = 10.` }),
  ],
  probe: [
    P(0, H.paeckchen(mU, M, 6, { f: 'Rechne aus.' })), P(0, H.gemischt(gemU, 6, { f: 'Rechne aus. Achte auf das Zeichen.' })), P(3, zurZehn({ f: 'Rechne in zwei Schritten. Erst zurück zur 10.' })), P(2, H.gesch(H.MINUS1, mU, M)), P(3, H.mehrAls(mU)), P(4, H.familie(pU)), P(3, H.umkehr(pU, 3)), P(4, H.platz(mU, M, 4)), P(3, H.fehler(gemU, 6, 3)), P(3, H.vergl(H.termTerm(gemU), 3)), P(4, zeichen20()), P(3, H.sortErg([[mU, M]], 6)),
    { t: 'wahl', p: 2, f: `Paula rechnet 13 ${M} 6 = 13. Dann merkt sie: Das kann nicht stimmen. Warum?`, bild: 'thinking-face', a: ['Bei minus muss es weniger werden.', 'Bei minus muss es mehr werden.', 'Die Zahl 13 gibt es nicht.'], tipp: 'Was passiert, wenn du etwas wegnimmst?', e: `Richtig ist 13 ${M} 6 = 7.` },
    { t: 'eingabe', num: true, p: 3, f: 'Im Zoo leben 15 Pinguine. 7 Pinguine schwimmen. 5 Pinguine schlafen. Die anderen fressen. Wie viele Pinguine fressen?', bild: 'penguin', einheit: 'Pinguine', r: [3], tipp: 'Nimm erst 7 weg, dann 5.', e: `15 ${M} 7 = 8 und 8 ${M} 5 = 3.` },
  ],
};
export const teilC = [zahlen20, geld1, plusminus20, plusUeb, minusUeb];
