// Mathematik Klasse 1, Etappen 3–4: Zerlegen, Plus bis 10, Minus bis 10, Formen.
import * as H from './_mathe12.js';
const { U, P, M, T, KINDER, versch, falsch, mal, mit, plusBis, minusBis } = H;
const feld = (n, m) => ({ v: 'feld', n, von: 10, ...(m ? { m } : {}) });
const bilder = (bild, n) => ({ v: 'bilder', n, bild });
const p10 = plusBis(10, 2, 5), p10k = plusBis(7, 1, 3), p10g = plusBis(10, 2, 7), m10 = minusBis(10), m10k = minusBis(7, 1, 1), m10g = r => { const a = r.int(7, 10); return [a, r.int(2, a - 1)]; };
const okP = (a, b) => a + b <= 10, okM = (a, b) => a <= 10 && a - b >= 0;

// ---------- Zerlegen ----------
const rotBlau = (von, bis, x = {}) => r => { const n = r.int(von, bis), a = r.int(1, n - 1); return { t: 'luecke', num: true, f: 'Zähle die roten und die blauen Plättchen.', vis: { v: 'bilder', liste: [...Array(a).fill('red-circle'), ...Array(n - a).fill('blue-circle')], reihen: 1 }, text: `rot: {${a}}\nblau: {${n - a}}\nzusammen: {${n}}`, tipp: 'Zähle erst Rot, dann Blau, dann alle.', e: `${n} sind ${a} und ${n - a}.`, ...x }; };
const box = (von, bis, x = {}) => r => { const n = r.int(von, bis), a = r.int(1, n - 1), [b, , m] = r.pick([['red-apple', 0, 'Äpfel'], ['gem-stone', 0, 'Edelsteine'], ['coin', 0, 'Münzen'], ['chestnut', 0, 'Kastanien'], ['cookie', 0, 'Kekse'], ['key', 0, 'Schlüssel']]); return { t: 'eingabe', num: true, f: `Es sind ${n} ${m}. So viele siehst du. Die anderen sind in der Box versteckt. Wie viele sind in der Box?`, vis: bilder(b, a), r: [n - a], tipp: `Zähle weiter, bis du bei ${n} bist.`, e: `${a} siehst du, ${n - a} ${n - a === 1 ? 'ist' : 'sind'} versteckt. Zusammen sind es ${n}.`, ...x }; };
const haus = (von, bis, x = {}) => r => { const n = r.int(von, bis), l = r.sample(Array.from({ length: n + 1 }, (_, i) => i), 4); return { t: 'rechnen', f: `Im Zahlenhaus der ${n} wohnen immer zwei Zahlen. Zusammen sind sie ${n}. Wer fehlt?`, bild: 'house', aufg: l.map((a, i) => (i % 2 ? [`__ und ${n - a}`, a] : [`${a} und`, n - a])), tipp: 'Nimm Plättchen oder deine Finger.', e: `Immer beide Zahlen zusammen ergeben ${n}.`, ...x }; };
const partner = (n, x = {}) => r => { const l = r.sample(Array.from({ length: n + 1 }, (_, i) => i), 4); return { t: 'paare', f: `Finde die Partner. Zusammen sind sie immer ${n}.`, paare: l.map(a => [a, n - a]), tipp: `Wie viel fehlt noch bis ${n}?`, e: n === 10 ? 'Die Partner der 10 brauchst du beim Rechnen immer wieder!' : `Alle Paare ergeben ${n}.`, ...x }; };
const finger = (x = {}) => r => { const n = r.int(3, 9), k = r.pick(KINDER); return { t: 'eingabe', num: true, f: `${k} hat 10 Finger und streckt ${n} Finger aus. Wie viele Finger sind eingeklappt?`, bild: 'hand-with-fingers-splayed', r: [10 - n], tipp: 'Mach es mit deinen Fingern nach.', e: `10 sind ${n} und ${10 - n}.`, ...x }; };
const leer = (x = {}) => r => { const n = r.int(2, 9); return { t: 'eingabe', num: true, f: 'Wie viele Felder sind noch leer?', vis: feld(n), r: [10 - n], tipp: 'Das ganze Feld hat 10 Plätze.', e: `Voll: ${n}. Leer: ${10 - n}. Zusammen sind es 10.`, ...x }; };
const welche = (von, bis, x = {}) => r => { const n = r.int(von, bis), l = r.sample(Array.from({ length: Math.floor(n / 2) }, (_, i) => i + 1), Math.min(3, Math.floor(n / 2))), f = versch(r, 3, q => { const a = q.int(1, n - 1), d = q.pick([-1, 1]); return [a, n - a + d]; }, ([a, b]) => Math.min(a, b) + '/' + Math.max(a, b)).filter(([, b]) => b > 0); return { t: 'mehrfach', f: `Welche Paare ergeben zusammen ${n}? Kreuze alle an.`, r: l.map(a => `${a} und ${n - a}`), x: f.map(([a, b]) => `${a} und ${b}`), tipp: 'Lege jedes Paar mit Plättchen.', e: `${l.map(a => `${a} und ${n - a}`).join(', ')}: zusammen immer ${n}.`, ...x }; };
const zSort = (x = {}) => r => { const n = r.int(5, 9), m = n + 1, a = r.sample(Array.from({ length: n }, (_, i) => i), 3), b = r.sample(Array.from({ length: m }, (_, i) => i), 3); return { t: 'sortieren', f: `Ergibt das Paar ${n} oder ${m}?`, gruppen: { [`zusammen ${n}`]: a.map(i => `${i} und ${n - i}`), [`zusammen ${m}`]: b.map(i => `${i} und ${m - i}`) }, tipp: `Rechne nach: ${m} ist eins mehr als ${n}.`, ...x }; };
const drache = (x = {}) => r => { const n = r.int(5, 10), l = r.sample(Array.from({ length: n - 1 }, (_, i) => i + 1), 4), f = r.int(0, 3); return { t: 'markieren', f: `Der kleine Drache wollte immer ${n} Funken spucken. Einmal hat er sich verzählt. Wo?`, bild: 'dragon-face', text: l.map((a, i) => (i === f ? `[${a} und ${n - a + (n - a > 1 ? -1 : 1)}]` : `<${a} und ${n - a}>`)).join(' '), tipp: `Zähle jedes Paar zusammen. Kommt ${n} heraus?`, e: `Richtig wäre ${l[f]} und ${n - l[f]}.`, ...x }; };
const drei = (x = {}) => r => { const n = r.int(5, 10), a = r.int(1, n - 3), b = r.int(1, n - a - 1); return { t: 'eingabe', num: true, f: `Drei Mäuse teilen sich ${n} Käsestücke. Die erste bekommt ${a}, die zweite bekommt ${b}. Den Rest bekommt die dritte Maus. Wie viele sind das?`, bild: 'mouse', r: [n - a - b], tipp: `Lege ${n} Plättchen und nimm erst ${a}, dann ${b} weg.`, e: `${n} sind ${a} und ${b} und ${n - a - b}.`, ...x }; };
const zweiSeiten = (x = {}) => r => { const n = r.int(6, 10), a = r.int(2, n - 2), [w, b, wo] = r.pick([['Marienkäfer', 'lady-beetle', 'Punkte. Auf dem linken Flügel sind'], ['Busfahrer', 'bus', 'Plätze. Vorne sind'], ['Baum', 'deciduous-tree', 'Äpfel. Oben hängen']]); return { t: 'eingabe', num: true, f: `Der ${w === 'Busfahrer' ? 'kleine Bus' : w} hat ${n} ${wo} ${a}. Wie viele sind ${w === 'Marienkäfer' ? 'auf dem rechten Flügel' : w === 'Baum' ? 'weiter unten' : 'hinten'}?`, bild: b, r: [n - a], tipp: `Von ${a} bis ${n}: Wie viele fehlen?`, e: `${n} sind ${a} und ${n - a}.`, ...x }; };

const zerlegen = {
  id: 'k1-mathe-zerlegen', bild: 'puzzle-piece', kurz: 'Teile Zahlen auf und finde die besten Partner.',
  ziele: ['Ich kann Zahlen bis 10 zerlegen.', 'Ich weiß, wie viele versteckt sind.', 'Ich kenne die Partnerzahlen der 10.'],
  lehrplan: 'Mathematik 1/2, Lernbereich 1.1: Zahlen bis 10 zerlegen und Zusammenhänge erkennen', lp: ['M1/2 1.1'],
  lernen: [
    { t: 'text', titel: 'Ein Keksteller, zwei Kinder', bild: ['cookie', 'child', 'child'], text: 'Auf dem Teller sind 5 Kekse. Ein Kind nimmt 2. Das andere nimmt 3. Alle Kekse sind verteilt.', merke: '5 sind **2 und 3**.' },
    { t: 'schritte', titel: '5 hat viele Gesichter', schritte: [{ text: '1 rotes und 4 blaue: 5 Plättchen.', vis: feld(1, 4) }, { text: '2 rote und 3 blaue: wieder 5!', vis: feld(2, 3) }, { text: '3 rote und 2 blaue: immer noch 5.', vis: feld(3, 2) }, { text: '4 rote und 1 blaues: auch 5. Die Zahl bleibt gleich. Nur die Teile ändern sich.', vis: feld(4, 1) }] },
    { t: 'versuch', titel: 'Bastle eine Schüttelbox', material: ['eine kleine Schachtel', 'einen Streifen Pappe', '7 Perlen oder Erbsen'], schritte: ['Klebe den Streifen als Wand in die Mitte.', 'Lege 7 Perlen hinein und mach den Deckel zu.', 'Schüttle und öffne nur eine Seite.'], frage: 'Wie viele Perlen sind auf der anderen Seite?', antwort: 'Beide Seiten zusammen ergeben immer 7. Siehst du 4, sind 3 versteckt.' },
    { t: 'vis', titel: 'Die 10 ist besonders', text: '7 Felder sind voll. 3 Felder sind leer. 7 und 3 sind Partner. Zusammen sind sie 10.', vis: feld(7) },
    { t: 'text', titel: 'Die verliebten Zahlen', bild: 'two-hearts', text: '1 und 9. 2 und 8. 3 und 7. 4 und 6. 5 und 5. Sie gehören zusammen.', merke: 'Diese Partner ergeben immer **10**.' },
    { t: 'frage', item: { t: 'wahl', f: 'Welche Zahl ist der Partner von 8? Zusammen sind sie 10.', vis: feld(8), a: [2, 1, 3], tipp: 'Zähle die leeren Felder.', e: '8 und 2 sind 10.' } },
  ],
  ueben: [
    ...U(1, rotBlau(3, 6), box(3, 5), leer(), haus(4, 6, { tipp: 'Lege Plättchen und verschiebe sie.' }), partner(5)),
    ...U(2, rotBlau(6, 10), box(6, 8), haus(7, 9), finger(), welche(5, 8), partner(10), zweiSeiten(),
      { t: 'wahl', f: 'Ida hat 6 Bonbons in zwei Händen. In jeder Hand sind gleich viele. Wie viele sind in einer Hand?', bild: 'candy', a: [3, 2, 6], tipp: 'Verteile: links eins, rechts eins …', e: '6 sind 3 und 3.' }),
    ...U(3, box(8, 10), drache(), drei(), zSort(), haus(10, 10), welche(9, 10),
      { t: 'ordnen', f: 'Zerlege die 6. Beginne mit der 0. Was kommt der Reihe nach?', reihe: ['0 und 6', '1 und 5', '2 und 4', '3 und 3', '4 und 2'], tipp: 'Die vordere Zahl wird immer um 1 größer.', e: 'Vorne kommt 1 dazu, hinten geht 1 weg. So findest du alle Paare!' }),
  ],
  probe: [
    P(3, rotBlau(5, 9)), P(4, haus(6, 10)), P(4, partner(10, { f: 'Verbinde. Zusammen sind es immer 10.' })), P(3, welche(6, 9)), P(2, box(7, 10)), P(2, finger()), P(3, zSort()), P(2, drache()), P(3, drei()), P(2, zweiSeiten()),
    { t: 'wahrfalsch', p: 4, f: 'Stimmt das?', aussagen: [['4 und 3 sind zusammen 7.', true], ['5 und 5 sind zusammen 10.', true], ['2 und 6 sind zusammen 9.', false], ['8 und 0 sind zusammen 8.', true]], tipp: 'Lege jedes Paar mit Plättchen.', e: '2 und 6 sind zusammen 8.' },
    { t: 'eingabe', num: true, p: 3, f: 'Du verteilst 3 Äpfel auf den linken und den rechten Korb. Ein Korb darf auch leer sein. Wie viele Möglichkeiten gibt es?', bild: ['basket', 'basket'], r: [4], tipp: 'Beginne so: links 0 und rechts 3.', e: '0 und 3, 1 und 2, 2 und 1, 3 und 0: Das sind 4 Möglichkeiten.' },
  ],
};

// ---------- Plus bis 10 ----------
const feldRechne = (x = {}) => r => { const [a, b] = p10(r); return { t: 'eingabe', num: true, f: `Schau auf das Feld und rechne: ${a} + ${b}`, vis: feld(a, b), r: [a + b], tipp: 'Zähle von der ersten Zahl aus weiter.', e: `${a} + ${b} = ${a + b}`, ...x }; };
const dino = (x = {}) => r => { const [a, b] = p10(r), k = r.pick(KINDER); return { t: 'eingabe', num: true, f: `${k} würfelt zweimal. Erst eine ${Math.min(a, 6)}, dann eine ${Math.min(b, 4)}. Wie viele Punkte sind es zusammen?`, vis: { v: 'wuerfelbild', n: [Math.min(a, 6), Math.min(b, 4)] }, r: [Math.min(a, 6) + Math.min(b, 4)], tipp: 'Beginne bei der größeren Zahl und zähle weiter.', e: `${Math.min(a, 6)} + ${Math.min(b, 4)} = ${Math.min(a, 6) + Math.min(b, 4)}`, ...x }; };
const doppel = (von, bis, x = {}) => r => { const n = r.int(von, bis); return { t: 'eingabe', num: true, ...r.pick([{ f: `Verdopple die ${n}: Wie viel ist ${n} + ${n}?`, vis: feld(n, n) }, { f: `Der Zauberspiegel macht aus ${n} Hasen doppelt so viele. Wie viele Hasen sind es dann?`, bild: ['mirror', 'rabbit'] }, { f: `Ein Fahrrad hat 2 Räder. Hier stehen ${n} Fahrräder. Wie viele Räder sind es?`, bild: 'bicycle' }]), r: [2 * n], tipp: `Rechne ${n} + ${n}.`, e: `${n} + ${n} = ${2 * n}. Das ist das Doppelte.`, ...x }; };
const mitNull = r => r.pick([[0, r.int(3, 9)], [r.int(3, 9), 0]]);

const plus10 = {
  id: 'k1-mathe-plus-10', bild: 'plus', kurz: 'Es wird mehr! Rechne mit Bussen, Schätzen und Monstern.',
  ziele: ['Ich weiß, wann ich plus rechne.', 'Ich kann bis 10 plus rechnen.', 'Ich nutze Tauschaufgaben.', 'Ich finde die fehlende Zahl.'],
  lehrplan: 'Mathematik 1/2, Lernbereich 1.2: Additionen im Zahlenraum bis 10, Tauschaufgaben', lp: ['M1/2 1.2'],
  lernen: [
    { t: 'schritte', titel: 'Plus heißt: Es kommt etwas dazu', schritte: [{ text: '3 Enten sind auf dem Teich.', vis: bilder('duck', 3) }, { text: '2 Enten kommen dazu.', vis: bilder('duck', 2) }, { text: 'Jetzt sind es 5 Enten.', vis: bilder('duck', 5) }, { text: 'Das schreiben wir so: **3 + 2 = 5**. Sprich: 3 plus 2 gleich 5.' }] },
    { t: 'vis', titel: 'Plus im Zehnerfeld', text: 'Erst 4, dann noch 3 dazu. Zähle weiter: 5, 6, 7. Also: 4 + 3 = 7.', vis: feld(4, 3) },
    { t: 'schritte', titel: 'Der Tausch-Trick', schritte: [{ text: '2 + 6 ist ein langer Weg: 3, 4, 5, 6, 7, 8.', vis: feld(2, 6) }, { text: 'Tausche die Zahlen: 6 + 2. Jetzt geht es schnell: 7, 8!', vis: feld(6, 2) }, { text: 'Beide Aufgaben ergeben 8. Beginne immer mit der **größeren** Zahl.' }] },
    { t: 'text', titel: 'Doppelte sind leicht', bild: 'mirror', text: '1 + 1 = 2, 2 + 2 = 4, 3 + 3 = 6, 4 + 4 = 8, 5 + 5 = 10.', merke: 'Lerne die Doppelten auswendig. Dann hilft dir **3 + 3** auch bei **3 + 4**.' },
    { t: 'vis', titel: 'Welche Zahl fehlt?', text: 'Hier steht 5 + ? = 8. Gehe von der 5 bis zur 8. Das sind 3 Schritte. Also fehlt die 3.', vis: { v: 'strahl', von: 0, bis: 10, schritt: 1, beschr: 1, sprung: [[5, 6], [6, 7], [7, 8]] } },
    { t: 'frage', item: { t: 'wahl', f: '4 Kinder spielen. 3 Kinder kommen dazu. Welche Rechnung passt?', bild: 'soccer-ball', a: ['4 + 3', `4 ${M} 3`, '4 + 4'], e: 'Es kommen Kinder dazu. Also rechnest du plus.' } },
    { t: 'vis', titel: 'So geht die Zahlenmauer', text: '2 Steine tragen immer 1 Stein. Rechne die unteren zusammen: 2 + 3 = 5. Oben steht die 5.', vis: { v: 'zahlenmauer', reihen: [[2, 3], [5]] } },
  ],
  ueben: [
    ...U(1, H.gesch(H.PLUS1, p10k, '+'), feldRechne(), H.feldAufg(p10k), dino(), H.paeckchen(p10k, '+', 4), H.huepf(p10k, '+', 10)),
    ...U(2, H.gesch(H.PLUS1, p10, '+'), H.tausch(p10, 4), H.schoen(p10, '+', okP, 4), H.paareErg(p10, '+'), H.passt(H.PLUS1, p10, '+'), doppel(2, 5), H.paeckchen(H.misch(p10, p10, mitNull), '+', 6),
      { t: 'wahrfalsch', f: 'Stimmt das?', aussagen: [['Bei plus wird es mehr.', true], ['2 + 5 ist so viel wie 5 + 2.', true], ['7 + 0 = 0', false], ['4 + 4 = 8', true]], tipp: 'Plus 0 heißt: Es kommt nichts dazu.', e: '7 + 0 = 7. Es kommt nichts dazu.' }),
    ...U(3, H.platz(p10, '+', 4), H.fehler([[p10, '+']], 5, 2), H.mauer(H.basis(10), [0, 1, 2]), H.waage(p10g), H.weiter(p10, '+', okP), H.fehlen(p10), H.denk(p10, '+'), H.vergl(H.termZahl([[p10, '+']], 2, 10), 3), H.dreieck(10, 'aussen'),
      { t: 'wahl', f: 'Ein kleines Monster hat 3 Augen vorne und 3 Augen hinten. Es bekommt noch 1 Auge oben. Wie viele Augen hat es?', bild: 'alien-monster', a: [7, 6, 8], tipp: 'Rechne zuerst 3 + 3.', e: '3 + 3 = 6 und noch 1 dazu: 7 Augen.' }),
  ],
  probe: [
    P(0, H.paeckchen(p10, '+', 6, { f: 'Rechne aus.' })), P(2, H.gesch(H.PLUS1, p10g, '+')), P(2, H.gesch(H.PLUS1, p10, '+')), P(4, H.platz(p10g, '+', 4)), P(4, H.tausch(p10, 4, { f: 'Verbinde Aufgabe und Tauschaufgabe.' })), P(3, H.mauerGanz(H.basis(10))),
    P(3, H.vergl(H.termTerm([[p10, '+']]), 3)), P(2, H.fehler([[p10, '+']], 5, 2)), P(3, H.ziel([[p10, '+']], [6, 7, 8, 9])), P(3, H.schoen(p10, '+', okP, 3, 1, { f: 'Rechne das Päckchen aus. Nutze das Muster.' })), P(3, H.fehlen(p10g)), P(2, H.weiter(p10, '+', okP)),
    { t: 'wahl', p: 2, f: 'Welche Aufgabe hilft dir bei 4 + 5?', a: ['4 + 4', '9 + 9', '1 + 1'], tipp: 'Suche eine leichte Aufgabe, die fast gleich ist.', e: '4 + 4 = 8. Eins mehr ist 9.' },
    { t: 'eingabe', num: true, p: 3, f: 'Aylin hat 2 rote, 3 blaue und 4 gelbe Perlen. Wie viele Perlen sind es zusammen?', bild: ['red-circle', 'blue-circle', 'yellow-circle'], einheit: 'Perlen', r: [9], tipp: 'Rechne zuerst Rot und Blau zusammen.', e: '2 + 3 = 5 und 5 + 4 = 9.' },
  ],
};

// ---------- Minus bis 10 ----------
const wegBild = (x = {}) => r => { const [a, b] = m10(r), [w, m, bi, v] = r.pick([['Kekse', 'Kekse', 'cookie', 'Der Hund mopst'], ['Karotten', 'Karotten', 'carrot', 'Der Hase knabbert'], ['Erdbeeren', 'Erdbeeren', 'strawberry', 'Die Schnecke frisst'], ['Sterne', 'Sterne', 'star', 'Der Wind verweht'], ['Schlüssel', 'Schlüssel', 'key', 'Die Elster stiehlt']]); return { t: 'eingabe', num: true, f: `Hier sind ${a} ${w}. ${v} ${b} davon. Wie viele bleiben übrig?`, vis: bilder(bi, a), einheit: m, r: [a - b], tipp: `Halte ${b} Bilder mit dem Finger zu. Zähle den Rest.`, e: `${a} ${M} ${b} = ${a - b}`, ...x }; };
const mNull = r => { const a = r.int(3, 10); return r.pick([[a, 0], [a, a]]); };
const kegel = (x = {}) => r => { const b = r.int(2, 8), k = r.pick(KINDER); return { t: 'eingabe', num: true, f: `Es stehen 10 Kegel. ${k} wirft ${b} Kegel um. Wie viele Kegel stehen noch?`, bild: 'bowling', einheit: 'Kegel', r: [10 - b], tipp: 'Denk an die Partnerzahlen der 10.', e: `10 ${M} ${b} = ${10 - b}`, ...x }; };
const rueck = (x = {}) => r => { const [a, b] = m10(r); return { t: 'wahl', f: `Welche Aufgabe macht **${a} ${M} ${b} = ${a - b}** wieder rückgängig?`, a: [`${a - b} + ${b} = ${a}`, `${a} ${M} ${a - b} = ${b}`, `${a - b} + ${b - 1} = ${a - 1}`], tipp: 'Du hast etwas weggenommen. Jetzt legst du es zurück.', e: `Lege die ${b} wieder dazu: ${a - b} + ${b} = ${a}.`, ...x }; };
const zeichen = (x = {}) => r => { const l = versch(r, 4, q => { const o = q.pick(['+', M]), [a, b] = o === '+' ? p10(q) : m10(q); return [a, o, b]; }); return { t: 'luecke', f: 'Plus oder minus? Setze das richtige Zeichen ein.', text: l.map(([a, o, b]) => `${a} {${o}} ${b} = ${H.rech(a, o, b)}`).join('\n'), w: ['+', M].filter(o => !l.some(y => y[1] === o)), tipp: 'Ist das Ergebnis größer oder kleiner als die erste Zahl?', e: 'Wird es mehr, steht plus. Wird es weniger, steht minus.', ...x }; };

const minus10 = {
  id: 'k1-mathe-minus-10', bild: 'minus', kurz: 'Es wird weniger! Rechne minus und entdecke den Rückwärts-Trick.',
  ziele: ['Ich weiß, wann ich minus rechne.', 'Ich kann bis 10 minus rechnen.', 'Ich kenne die Umkehraufgabe.', 'Ich achte auf + und −.'],
  lehrplan: 'Mathematik 1/2, Lernbereich 1.2: Subtraktion im Zahlenraum bis 10 als Wegnehmen, Ergänzen und Unterschied', lp: ['M1/2 1.2'],
  lernen: [
    { t: 'schritte', titel: 'Minus heißt: Es geht etwas weg', schritte: [{ text: 'Auf dem Teller sind 6 Kekse.', vis: bilder('cookie', 6) }, { text: 'Du isst 2 Kekse auf. Mmh!', bild: 'face-savoring-food' }, { text: 'Es bleiben 4 Kekse.', vis: bilder('cookie', 4) }, { text: `Das schreiben wir so: **6 ${M} 2 = 4**. Sprich: 6 minus 2 gleich 4.` }] },
    { t: 'vis', titel: 'Zurück am Zahlenstrahl', text: `Bei minus hüpfst du zurück. Start bei 9, dann 3 Hüpfer nach links: 8, 7, 6. Also: 9 ${M} 3 = 6.`, vis: { v: 'strahl', von: 0, bis: 10, schritt: 1, beschr: 1, sprung: [[9, 8], [8, 7], [7, 6]] } },
    { t: 'schritte', titel: 'Plus und minus sind Gegner', schritte: [{ text: `Du hast 5 Äpfel. 2 gibst du her: 5 ${M} 2 = 3.`, vis: bilder('red-apple', 3) }, { text: 'Du bekommst die 2 zurück: 3 + 2 = 5.', vis: bilder('red-apple', 5) }, { text: 'Alles ist wieder wie vorher. Das ist die **Umkehraufgabe**. Mit ihr prüfst du dein Ergebnis.' }] },
    { t: 'text', titel: 'Nichts und alles', bild: 'magic-wand', text: `Nimmst du nichts weg, bleibt alles da: 7 ${M} 0 = 7. Nimmst du alles weg, bleibt nichts: 7 ${M} 7 = 0.`, merke: 'Minus **0** ändert nichts.' },
    { t: 'vis', titel: 'Die 10 leert sich', text: `Im Feld sind 10. Decke 4 mit der Hand zu. Du siehst noch 6. Also: 10 ${M} 4 = 6.`, vis: feld(10) },
    { t: 'frage', item: { t: 'wahl', f: '7 Vögel sitzen auf dem Ast. 3 fliegen weg. Welche Rechnung passt?', bild: 'bird', a: [`7 ${M} 3`, '7 + 3', `3 ${M} 3`], e: 'Vögel fliegen weg. Es wird weniger. Also minus.' } },
    { t: 'wusste', bild: 'lizard', text: 'Eine Eidechse kann ihren Schwanz abwerfen. Das ist minus! Später wächst ein neuer nach.' },
  ],
  ueben: [
    ...U(1, H.gesch(H.MINUS1, m10k, M), wegBild(), H.paeckchen(m10k, M, 4), H.huepf(m10k, M, 10), kegel(), H.passt(H.MINUS1, m10, M)),
    ...U(2, H.gesch(H.MINUS1, m10, M), H.schoen(m10, M, okM, 4), H.umkehr(p10, 3), H.familie(p10), H.gemischt([[p10, '+'], [m10, M]], 6), H.paareErg(m10, M), H.paeckchen(H.misch(m10, m10, mNull), M, 6), rueck(),
      { t: 'sortieren', f: 'Wird es mehr oder weniger?', gruppen: { 'mehr (plus)': ['Ich bekomme Kekse.', 'Kinder steigen ein.', 'Es schneit noch mehr.'], 'weniger (minus)': ['Ich esse Kekse auf.', 'Kinder steigen aus.', 'Eis schmilzt weg.'] }, tipp: 'Stell dir vor, was passiert.' }),
    ...U(3, H.platz(m10, M, 4), H.fehler([[m10, M], [p10, '+']], 5, 2), zeichen(), H.denk(m10, M), H.kette(10, 3), H.mehrAls(m10), H.weiter(m10, M, okM), H.vergl(H.termZahl([[m10, M], [p10, '+']], 2, 10), 3),
      { t: 'wahl', f: 'Im Bus sitzen 6 Kinder. 2 steigen aus und 3 steigen ein. Wie viele Kinder sind jetzt im Bus?', bild: 'bus', a: [7, 5, 9], tipp: 'Rechne in zwei Schritten.', e: `6 ${M} 2 = 4 und 4 + 3 = 7.` }),
  ],
  probe: [
    P(0, H.gemischt([[p10, '+'], [m10, M]], 6, { f: 'Rechne aus. Achte auf das Zeichen.' })), P(0, H.paeckchen(m10g, M, 5, { f: 'Rechne aus.' })), P(2, H.gesch(H.MINUS1, m10g, M)), P(2, r => r.chance(.5) ? H.gesch(H.PLUS1, p10, '+', { tipp: 'Wird es mehr oder weniger?' })(r) : H.gesch(H.MINUS1, m10, M, { tipp: 'Wird es mehr oder weniger?' })(r)),
    P(4, H.familie(p10)), P(4, zeichen()), P(4, H.platz(m10, M, 4)), P(3, H.umkehr(p10, 3)), P(3, H.fehler([[m10, M], [p10, '+']], 6, 3)), P(3, H.mehrAls(m10)), P(3, H.kette(10, 3)), P(3, H.vergl(H.termTerm([[m10, M], [p10, '+']]), 3)),
    { t: 'wahl', p: 2, f: 'Welche Geschichte passt zu 8 − 3?', a: ['8 Autos stehen da. 3 fahren weg.', '8 Autos stehen da. 3 kommen dazu.', '3 Autos stehen da. 8 fahren weg.'], bild: 'automobile', tipp: 'Bei minus wird es weniger.', e: 'Erst sind es 8, dann gehen 3 weg.' },
    { t: 'eingabe', num: true, p: 3, f: 'In der Dose sind 10 Kekse. Hana isst 3 Kekse. Luis isst 2 Kekse. Wie viele Kekse sind noch in der Dose?', bild: 'cookie', einheit: 'Kekse', r: [5], tipp: 'Nimm erst 3 weg, dann noch 2.', e: `10 ${M} 3 = 7 und 7 ${M} 2 = 5.` },
  ],
};

// ---------- Formen und Muster ----------
const FN = { kreis: 'Kreis', dreieck: 'Dreieck', quadrat: 'Quadrat', rechteck: 'Rechteck' };
const formName = (x = {}) => r => { const k = r.pick(Object.keys(FN)); return { t: 'wahl', f: 'Wie heißt diese Form genau?', vis: { v: 'form', typ: k }, a: [FN[k], ...Object.values(FN).filter(n => n !== FN[k])], tipp: 'Zähle die Ecken. Sind alle Seiten gleich lang?', e: { kreis: 'Der Kreis ist rund und hat keine Ecken.', dreieck: 'Das Dreieck hat 3 Ecken.', quadrat: 'Beim Quadrat sind alle 4 Seiten gleich lang.', rechteck: 'Das Rechteck hat 4 Ecken. Gegenüber sind die Seiten gleich lang. Aber nicht alle 4 sind gleich lang.' }[k], ...x }; };
const ecken = (x = {}) => r => { const [k, n] = r.pick([['kreis', 0], ['dreieck', 3], ['quadrat', 4], ['rechteck', 4]]); return { t: 'eingabe', num: true, f: 'Wie viele Ecken hat diese Form?', vis: { v: 'form', typ: k }, r: [n], tipp: 'Fahre mit dem Finger außen herum. Wo macht es einen Knick?', e: n ? `Es sind ${n} Ecken.` : 'Ein Kreis ist ganz rund. Er hat 0 Ecken.', ...x }; };
const formZahl = (was, x = {}) => r => { const [n1, typen] = was === 'vier' ? ['Vierecke', ['quadrat', 'rechteck']] : r.pick([['Kreise', ['kreis']], ['Dreiecke', ['dreieck']], ['Quadrate', ['quadrat']]]); const n = r.int(2, 5), rest = Object.keys(FN).filter(k => !typen.includes(k)); const liste = r.shuffle([...Array.from({ length: n }, (_, i) => (was === 'vier' ? typen[i % 2] : typen[0])), ...Array.from({ length: r.int(3, 4) }, () => r.pick(rest))]); return { t: 'eingabe', num: true, f: `Wie viele ${n1} findest du?`, vis: { v: 'formen', liste }, r: [n], tipp: was === 'vier' ? 'Auch ein Quadrat ist ein Viereck!' : 'Schau dir jede Form einzeln an.', e: `Es sind ${n} ${n1}.`, ...x }; };
const FARB = ['red', 'blue', 'green', 'yellow', 'orange', 'purple'], FO = ['circle', 'square'];
const kern = (r, arten) => { const f = r.sample(FARB, 3), g = r.pick([FO, ['circle', 'circle'], ['square', 'square']]); const A = `${f[0]}-${g[0]}`, B = `${f[1]}-${g[1]}`, C = `${f[2]}-${r.pick(FO)}`; const k = { AB: [A, B], AAB: [A, A, B], ABB: [A, B, B], ABC: [A, B, C], AABB: [A, A, B, B], ABAC: [A, B, A, C] }[r.pick(arten)]; return [k, [A, B, C], `${f[0]}-${g[0] === 'circle' ? 'square' : 'circle'}`]; };
const muster = (arten, x = {}) => r => { const [k, abc, fremd] = kern(r, arten), n = k.length * 2 + r.int(k.length === 2 ? 1 : 0, k.length - 1), l = Array.from({ length: n + 1 }, (_, i) => k[i % k.length]), z = l[n]; return { t: 'wahl', f: `Wie geht das Muster weiter?\n${l.slice(0, n).map(b => `:${b}:`).join('')}`, a: [z, ...[...new Set([...abc, fremd])].filter(b => b !== z)].slice(0, 4).map(b => `:${b}:`), tipp: 'Sprich das Muster laut mit. Was wiederholt sich?', e: `Das wiederholt sich: ${k.map(b => `:${b}:`).join('')}`, ...x }; };
const musterFehler = (arten, x = {}) => r => { const [k, abc] = kern(r, arten), l = Array.from({ length: k.length * 3 }, (_, i) => k[i % k.length]), w = r.int(k.length, l.length - 2), f = r.pick(abc.filter(b => b !== l[w])); return { t: 'markieren', f: 'Im Muster ist ein Stein falsch. Tippe ihn an.', bild: 'magnifying-glass-tilted-right', text: l.map((b, i) => (i === w ? `[:${f}:]` : `<:${b}:>`)).join(' '), tipp: 'Schau auf den Anfang. Wie sollte es weitergehen?', e: `Dort gehört :${l[w]}: hin.`, ...x }; };
const musterLuecke = (arten, x = {}) => r => { const [k, abc] = kern(r, arten), l = Array.from({ length: k.length * 3 }, (_, i) => k[i % k.length]), w = r.int(k.length, l.length - 2), z = l[w]; return { t: 'wahl', f: `Eine Perle fehlt in der Kette. Welche?\n${l.map((b, i) => (i === w ? ' ? ' : `:${b}:`)).join('')}`, a: [z, ...abc.filter(b => b !== z)].map(b => `:${b}:`), tipp: 'Finde zuerst den Teil, der sich wiederholt.', e: `Das wiederholt sich: ${k.map(b => `:${b}:`).join('')}`, ...x }; };
const raetselF = (x = {}) => r => { const l = [['Ich bin rund und habe keine Ecken. Wer bin ich?', 'Kreis'], ['Ich habe genau 3 Ecken. Wer bin ich?', 'Dreieck'], ['Ich habe 4 Ecken. Alle meine Seiten sind gleich lang. Wer bin ich?', 'Quadrat'], ['Ich habe 4 Ecken, zwei lange und zwei kurze Seiten. Wer bin ich?', 'Rechteck'], ['Ein Pizzastück sieht fast so aus wie ich. Wer bin ich?', 'Dreieck'], ['Ein Teller von oben sieht aus wie ich. Wer bin ich?', 'Kreis'], ['Eine Tür sieht aus wie ich. Ich bin höher als breit. Wer bin ich?', 'Rechteck'], ['Eine Seite vom Würfel sieht aus wie ich. Wer bin ich?', 'Quadrat']], [f, a] = r.pick(l); return { t: 'wahl', f, bild: 'thinking-face', a: [a, ...Object.values(FN).filter(n => n !== a)], tipp: 'Male es mit dem Finger in die Luft.', e: `Das ist ${a === 'Kreis' ? 'der' : 'das'} ${a}.`, ...x }; };
const formDing = (x = {}) => r => { const D = { Kreis: ['cookie', 'coin', 'three-oclock', 'doughnut'], Dreieck: ['warning', 'triangular-ruler', 'red-triangle-pointed-down'], Viereck: ['door', 'closed-book', 'envelope', 'window'] }; const g = {}; Object.keys(D).forEach(k => { g[k] = r.sample(D[k], 2).map(b => `:${b}:`); }); return { t: 'sortieren', f: 'Welche Form siehst du? Sortiere die Dinge.', gruppen: g, tipp: 'Fahre außen herum und zähle die Ecken.', e: 'Formen stecken überall. Schau dich im Zimmer um!', ...x }; };
const gitterForm = (x = {}) => r => { const [n, z] = r.pick([['ein großes Quadrat', [[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3], [3, 3]]], ['ein kleines Quadrat', [[1, 1], [2, 1], [1, 2], [2, 2]]], ['ein Rechteck', [[0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2]]], ['ein hohes Rechteck', [[1, 0], [2, 0], [1, 1], [2, 1], [1, 2], [2, 2], [1, 3], [2, 3]]], ['einen Rahmen', [[1, 0], [2, 0], [3, 0], [1, 1], [3, 1], [1, 2], [2, 2], [3, 2]]], ['ein Karomuster', [[0, 0], [2, 0], [1, 1], [3, 1], [0, 2], [2, 2], [1, 3], [3, 3]]]]); return { t: 'gitter', modus: 'nachbauen', breite: 5, hoehe: 4, zellen: z, f: `Baue ${n} nach.`, tipp: 'Zähle die Kästchen in jeder Reihe.', ...x }; };

/** Eine Form ist kein Viereck: Auf welchem Platz steht sie? */
const keinViereck = (x = {}) => r => { const V = [['quadrat', 'Quadrat'], ['rechteck', 'Rechteck'], ['raute', 'schiefes Viereck'], ['trapez', 'schiefes Viereck'], ['parallelogramm', 'schiefes Viereck']], [t, n, ec] = r.pick([['dreieck', 'das Dreieck', '3 Ecken'], ['kreis', 'der Kreis', 'keine Ecke'], ['fuenfeck', 'das Fünfeck', '5 Ecken'], ['sechseck', 'das Sechseck', '6 Ecken']]), l = r.sample(V, 4).map(y => y[0]), i = r.int(0, 4); l.splice(i, 0, t); return { t: 'eingabe', num: true, f: 'Eine Form ist **kein** Viereck. Auf welchem Platz steht sie? Zähle von links.', vis: { v: 'formen', liste: l }, r: [i + 1], tipp: 'Zähle bei jeder Form die Ecken.', e: `Auf Platz ${i + 1} steht ${n}: ${ec}. Alle anderen haben 4 Ecken.`, ...x }; };
/** Falten, Schneiden, Zusammenlegen in der Vorstellung */
const falten = (x = {}) => r => { const [f, a, e, b] = r.pick([
  ['Du faltest ein Quadrat genau von Ecke zu Ecke. Welche Form hast du jetzt?', 'Dreieck', 'Eine Ecke liegt auf der anderen. Es bleiben 3 Ecken übrig.', 'page-facing-up'],
  ['Du faltest ein Quadrat in der Mitte, Kante auf Kante. Welche Form hast du jetzt?', 'Rechteck', 'Eine Seite wird halb so lang. Zwei Seiten sind lang, zwei sind kurz.', 'page-facing-up'],
  ['Du legst zwei gleiche Quadrate genau nebeneinander. Welche Form entsteht?', 'Rechteck', 'Zusammen sind sie länger als hoch. Das ist ein Rechteck.', ['blue-square', 'blue-square']],
  ['Du legst 4 gleiche Quadrate zusammen: 2 oben, 2 unten. Welche Form entsteht?', 'Quadrat', 'Jede Seite ist jetzt 2 kleine Quadrate lang. Alle Seiten sind gleich lang.', 'yellow-square'],
  ['Du schneidest ein Quadrat von Ecke zu Ecke durch. Welche Form hat jedes Stück?', 'Dreieck', 'Jedes Stück hat 3 Ecken und 3 Seiten.', 'scissors'],
  ['Du drehst ein Dreieck auf die Spitze. Welche Form ist es jetzt?', 'Dreieck', 'Drehen ändert die Form nicht. Es hat immer noch 3 Ecken.', 'red-triangle-pointed-down'],
]); return { t: 'wahl', f, bild: b, a: [a, ...['Dreieck', 'Rechteck', 'Quadrat', 'Kreis'].filter(y => y !== a && !(a === 'Quadrat' && y === 'Rechteck'))], tipp: 'Nimm ein Blatt Papier und probiere es aus.', e, ...x }; };
const formen = {
  id: 'k1-mathe-formen', bild: 'triangular-ruler', kurz: 'Finde Kreis, Dreieck, Quadrat und Rechteck und lege Muster.',
  ziele: ['Ich kenne Kreis, Dreieck, Viereck, Rechteck und Quadrat.', 'Ich zähle die Ecken und Seiten einer Form.', 'Ich weiß, was beim Falten und Zerschneiden entsteht.', 'Ich kann ein Muster fortsetzen.'],
  lehrplan: 'Mathematik 1/2, Lernbereiche 2.1, 2.2 und 2.4: ebene Figuren benennen und vergleichen, falten und zerlegen, Muster fortsetzen', lp: ['M1/2 2.1', 'M1/2 2.2', 'M1/2 2.4'],
  lernen: [
    { t: 'vis', titel: 'Der Kreis', text: 'Der Kreis ist ganz rund. Er hat keine Ecken. Ein Rad ist ein Kreis.', vis: { v: 'form', typ: 'kreis' } },
    { t: 'vis', titel: 'Das Dreieck', text: 'Das Dreieck hat 3 **Ecken** und 3 **Seiten**. Eine Seite geht von Ecke zu Ecke. Ein Stück Pizza sieht fast so aus.', vis: { v: 'form', typ: 'dreieck' } },
    { t: 'vis', titel: 'Das Rechteck', text: 'Das Rechteck hat 4 Ecken und 4 Seiten. Gegenüber sind die Seiten **gleich lang**. Eine Tür ist ein Rechteck.', vis: { v: 'form', typ: 'rechteck' } },
    { t: 'vis', titel: 'Das Quadrat', text: 'Das Quadrat hat auch 4 Ecken und 4 Seiten. Aber hier sind **alle** Seiten gleich lang.', vis: { v: 'form', typ: 'quadrat' } },
    { t: 'vis', titel: 'Die Familie der Vierecke', text: 'Alle diese Formen haben 4 Ecken. Sie heißen **Viereck**. Das Rechteck ist ein besonderes Viereck. Das Quadrat ist ein besonderes Rechteck: Alle Seiten sind gleich lang.', vis: { v: 'formen', liste: ['trapez', 'raute', 'rechteck', 'quadrat'] } },
    { t: 'schritte', titel: 'So findest du das Muster', schritte: [{ text: 'Schau auf die Kette: :red-circle::red-circle::blue-square::red-circle::red-circle::blue-square:' }, { text: 'Sprich mit: rot, rot, blau. Rot, rot, blau.' }, { text: 'Das wiederholt sich: :red-circle::red-circle::blue-square:' }, { text: 'Also kommt als Nächstes wieder :red-circle:.' }] },
    { t: 'versuch', titel: 'Falte ein Quadrat', material: ['ein quadratisches Blatt Papier'], schritte: ['Falte das Blatt von Ecke zu Ecke.', 'Klappe es wieder auf.', 'Falte es jetzt Kante auf Kante.'], frage: 'Welche Formen entstehen?', antwort: 'Von Ecke zu Ecke entsteht ein Dreieck. Kante auf Kante entsteht ein Rechteck.' },
    { t: 'frage', item: { t: 'wahl', f: 'Welche Form hat 3 Ecken?', a: ['Dreieck', 'Kreis', 'Quadrat'], e: 'Der Name verrät es: **Drei**eck!' } },
    { t: 'versuch', titel: 'Formen mit Stäbchen legen', material: ['12 gleich lange Stäbchen, zum Beispiel Zahnstocher'], schritte: ['Lege eine Form mit 3 Stäbchen.', 'Lege eine Form mit 4 Stäbchen.', 'Nimm 6 Stäbchen und lege ein Rechteck.', 'Hast du ein Geobrett? Spanne die Formen mit Gummis nach.'], frage: 'Warum geht mit 3 Stäbchen kein Viereck?', antwort: 'Jede Seite braucht mindestens 1 Stäbchen. Ein Viereck hat 4 Seiten.' },
  ],
  ueben: [
    ...U(1, formName(), ecken(), muster(['AB']), formZahl('eins'), formDing(), gitterForm(),
      falten()),
    ...U(2, muster(['AAB', 'ABC', 'ABB']), raetselF(), musterLuecke(['AB', 'AAB', 'ABC']), formZahl('eins', { tipp: 'Zähle erst alle Ecken, dann vergleiche die Seiten.' }), gitterForm({ f: 'Male die Form nach. Tippe die gleichen Kästchen an.' }),
      { t: 'paare', f: 'Welches Ding hat welche Form?', paare: [[':cookie:', 'Kreis'], [':warning:', 'Dreieck'], [':door:', 'Rechteck'], [':blue-square:', 'Quadrat']], tipp: 'Zähle die Ecken.' },
      keinViereck(),
      { t: 'eingabe', num: true, f: 'Du legst ein Quadrat aus Stäbchen. Jede Seite ist 2 Stäbchen lang. Wie viele Stäbchen brauchst du?', bild: 'white-large-square', r: [8], tipp: 'Ein Quadrat hat 4 Seiten. Male es auf.', e: '4 Seiten mit je 2 Stäbchen: 2 + 2 + 2 + 2 = 8.' }),
    ...U(3, musterFehler(['AAB', 'ABC']), muster(['AABB', 'ABAC']), formZahl('vier'), musterFehler(['ABB', 'AABB']), musterLuecke(['ABAC', 'AABB']),
      { t: 'wahl', f: 'Du legst zwei gleiche Quadrate genau nebeneinander. Welche Form entsteht?', bild: ['blue-square', 'blue-square'], a: ['Rechteck', 'Dreieck', 'Kreis'], tipp: 'Lege zwei quadratische Zettel aneinander.', e: 'Zwei Quadrate nebeneinander: Jetzt ist die Form länger als hoch. Das ist ein Rechteck.' },
      { t: 'wahl', f: 'Du schneidest ein Quadrat von Ecke zu Ecke durch. Was bekommst du?', bild: 'scissors', a: ['zwei Dreiecke', 'zwei Kreise', 'zwei Quadrate'], tipp: 'Probiere es mit Papier aus.', e: 'Jedes Stück hat 3 Ecken.' },
      { t: 'mehrfach', f: 'Welche Formen sind Vierecke? Kreuze alle an.', r: ['Quadrat', 'Rechteck'], x: ['Kreis', 'Dreieck'], tipp: 'Wer hat 4 Ecken?', e: 'Quadrat und Rechteck haben 4 Ecken.' },
      
      { t: 'wahrfalsch', f: 'Stimmt das?', aussagen: [['Jedes Quadrat ist auch ein Viereck.', true], ['Jedes Viereck ist ein Quadrat.', false], ['Ein Quadrat ist ein besonderes Rechteck.', true], ['Ein Dreieck auf der Spitze ist kein Dreieck mehr.', false]], tipp: 'Denke an die Familie der Vierecke.', e: 'Eine Tür ist ein Viereck, aber kein Quadrat. Und Drehen ändert die Form nicht.' }),
  ],
  probe: [
    P(2, formName()), P(2, ecken()), P(3, formZahl('eins')), P(3, formZahl('vier')), P(3, muster(['AAB', 'ABB', 'ABC'])), P(3, musterLuecke(['ABC', 'AABB', 'ABAC'])), P(3, musterFehler(['AAB', 'ABC', 'ABB'])), P(4, formDing()), P(3, gitterForm()), P(2, raetselF()),
    { t: 'wahrfalsch', p: 4, f: 'Stimmt das?', aussagen: [['Ein Kreis hat keine Ecken.', true], ['Ein Dreieck hat 4 Ecken.', false], ['Ein Quadrat hat 4 gleich lange Seiten.', true], ['Ein Rechteck ist rund.', false]], tipp: 'Male jede Form mit dem Finger.' },
    { t: 'paare', p: 4, f: 'Verbinde die Form mit der Beschreibung.', paare: [['Kreis', 'ganz rund'], ['Dreieck', '3 Ecken und 3 Seiten'], ['Quadrat', '4 gleich lange Seiten'], ['Rechteck', 'sieht aus wie eine Tür']], tipp: 'Beginne mit dem Dreieck.' },
    { t: 'eingabe', num: true, p: 3, f: 'Das Haus ist ein Quadrat. Darauf sitzt ein Dreieck als Dach. Im Haus sind 2 runde Fenster. Wie viele Formen sind es zusammen?', bild: 'house', r: [4], tipp: 'Male das Haus auf und zähle.', e: '1 Quadrat, 1 Dreieck und 2 Kreise: Das sind 4 Formen.' },
    P(3, falten()), P(3, keinViereck()),
  ],
};
export const teilB = [zerlegen, plus10, minus10, formen];
export { formName, muster, FN };
