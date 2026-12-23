// Deutsch Klasse 1, Teil A: Silben und Reime, Buchstabengruppen 1 bis 3
import { H, W, M, B, E, L, A, O, S, K, D, V, SP, Z, DR, lies, s, P, G, GP, WB, MB, SB, AB, bi, im, farb, namen, gReim, gSilben, gAnlaut, gBildZu, gWo, gWortBild, gBildWort, gBauen, gFehlt, gDiktat, BW, gJagd } from './_k12-deutsch-hilfen.js';

// ---------------------------------------------------------------- Silben und Reime
const kurz = ['Maus', 'Mond', 'Haus', 'Ball', 'Löwe', 'Katze', 'Sonne', 'Banane', 'Tomate', 'Hund', 'Tiger', 'Fisch', 'Blume', 'Giraffe', 'Rakete', 'Buch', 'Hase', 'Melone', 'Schaf', 'Pizza'];
const lang = ['Elefant', 'Krokodil', 'Schokolade', 'Schmetterling', 'Regenbogen', 'Fledermaus', 'Limonade', 'Mandarine', 'Schildkröte', 'Papagei', 'Regenschirm', 'Hubschrauber', 'Sonnenblume', 'Ananas', 'Roboter', 'Igel', 'Brot', 'Stern'];
const gleichAn = [['Maus', 'Mond', 'Mund'], ['Affe', 'Ananas', 'Apfel'], ['Sonne', 'Salat', 'Sofa'], ['Löwe', 'Leiter', 'Löffel'], ['Nase', 'Nest', 'Nashorn'], ['Fisch', 'Feder', 'Fahne'], ['Hund', 'Hase', 'Hammer'], ['Rose', 'Ring', 'Rakete'], ['Wolke', 'Wal', 'Wurm'], ['Tiger', 'Tomate', 'Tasse'], ['Banane', 'Ball', 'Bus'], ['Gabel', 'Gitarre', 'Gans']];
const gGleich = () => G(r => { const g = r.sample(gleichAn, 4), [w, z] = r.sample(g[0], 2), l = [z, ...g.slice(1).map(x => r.pick(x))];
  return W('Was fängt genauso an?', l.map(im), 'Sprich nur den Anfang der Wörter und halte ihn lange fest.', `**${w}** und **${z}** fangen gleich an.`, { bild: bi(w), sag: `${w}. Was fängt genauso an wie ${w}? ${namen(l)}` }); });
const roboter = ['Banane', 'Tomate', 'Elefant', 'Krokodil', 'Rakete', 'Limonade', 'Papagei', 'Regenbogen', 'Schokolade', 'Fledermaus', 'Giraffe', 'Ameise'];
const gRobo = () => G(r => { const l = r.sample(roboter, 4), si = [...hs(l[0])]; const mix = [si[si.length - 1], ...si.slice(0, -1)];
  return W('Robo hat die Silben vertauscht. Welches Wort meint er?', l.map(im), 'Sprich die Silben ein paar Mal hintereinander, immer im Kreis.', `Robo meint ${farb(l[0])}.`, { sag: `Robo hat die Silben vertauscht. Er sagt: ${mix.join(' … ')}. Welches Wort meint er? ${namen(l)}` }); });
const hs = w => BW[w].sil;

const silben = {
  id: 'k1-deutsch-silben', kurz: 'Reimen, klatschen und genau hinhören', bild: 'clapping-hands',
  ziele: ['Ich kann Wörter in Silben klatschen.', 'Ich kann Reimwörter finden.', 'Ich höre, ob zwei Wörter gleich anfangen.'],
  lp: ['D1/2 1.1', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 Wörter in Silben gliedern, Reime und Laute unterscheiden; 1.1 Aufmerksamkeit auf das Gesagte richten, Gehörtes wiedergeben, höflich nachfragen',
  lernen: [
    { t: 'text', titel: 'Wörter kann man klatschen', bild: 'banana', text: 'Klatsche mit: ~Ba-na-ne~!\nDas sind drei Klatscher.\nJeder Klatscher ist eine **Silbe**.' },
    { t: 'schritte', titel: 'So findest du die Silben', schritte: [{ text: 'Sprich das Wort langsam: Tomate.', bild: 'tomato' }, { text: 'Klatsche bei jedem Stück: ~To-ma-te~.', bild: 'clapping-hands' }, { text: 'Zähle: Das sind **drei** Silben!', bild: 'thumbs-up' }] },
    { t: 'text', titel: 'Kurze und lange Wörter', bild: ['mouse', 'elephant'], text: 'Die ~Maus~ ist klein. Ihr Wort auch: eine Silbe.\nDer ~E-le-fant~ hat drei Silben.\nAber Achtung: Der ~Wal~ ist riesig und hat nur eine!', merke: 'Das Ohr zählt, nicht das Auge.' },
    { t: 'frage', item: W('Wie viele Silben hat das Wort? Klatsche mit!', ['1', '2', '3'], 'Sprich langsam: A … mei … se.', '~A-mei-se~: drei Silben. Ein kleines Tier mit langem Namen!', { bild: 'ant', sag: 'Ameise. Wie viele Silben hat Ameise? Klatsche mit!', fest: true, r: 2 }) },
    { t: 'text', titel: 'Das reimt sich!', bild: ['house', 'mouse'], text: 'Im **Haus** sitzt eine **Maus**.\nHörst du es? Haus und Maus klingen am Ende gleich.\nDas ist ein **Reim**.' },
    { t: 'versuch', titel: 'Der Reim-Ball', material: ['ein weicher Ball oder ein Socken-Knäuel', 'jemand zum Spielen'], schritte: ['Sag ein Wort und wirf den Ball: Hose!', 'Der andere fängt und sagt einen Reim: Dose!', 'Quatschwörter gelten auch: Flose!', 'Fällt euch nichts mehr ein? Dann kommt ein neues Wort dran.'], frage: 'Bei welchem Wort ging es am längsten?', antwort: 'Zu **Haus** gibt es viele Reime: Maus, Laus, raus, aus. Zu **Mond** findest du fast nur: wohnt, belohnt.' },
    { t: 'text', titel: 'Ohren auf den Anfang', bild: ['mouse', 'crescent-moon', 'mouth'], text: 'Maus, Mond, Mund.\nDeine Lippen sind am Anfang immer zu.\nAlle drei Wörter fangen **gleich** an.' },
    { t: 'text', titel: 'Ohren spitzen', bild: 'ear', text: 'Schau den an, der spricht. Mach es leise. Hör bis zum Ende zu.\nHast du etwas nicht verstanden? Dann frag:\n**Kannst du das bitte noch einmal sagen?**\nDas ist schlau und höflich.' },
    { t: 'wusste', bild: 't-rex', text: 'Der Tyrannosaurus hat fünf Silben: ~Ty-ran-no-sau-rus~. Schaffst du es, ihn zu klatschen?' },
  ],
  ueben: [
    ...s(1,
      gSilben(kurz, 3), gReim(),
      AB('Verbinde, was sich reimt.', [['Haus', 'Maus'], ['Hose', 'Rose'], ['Hund', 'Mund']], 'Sprich beide Wörter hintereinander.', 'Haus – Maus, Hose – Rose, Hund – Mund.'),
      B('Reimt sich das?', [['Hase und Nase', true], ['Kuh und Schuh', true], ['Hund und Katze', false], ['Brot und Boot', true], ['Mond und Mund', false]], 'Hör auf das Ende der Wörter.', 'Mond und Mund fangen gleich an. Reimen tun sie sich aber nicht.'),
      WB('Welches Wort hat nur eine Silbe?', ['Wal', 'Ameise', 'Hase', 'Papagei'], 'Klatsche alle Wörter.', 'Der ~Wal~ ist groß, aber sein Wort hat nur eine Silbe.'),
      MB('Frosch Fridolin hüpft nur einmal. Kreuze alle Wörter mit einer Silbe an.', ['Hund', 'Ball', 'Brot'], ['Tiger', 'Banane'], 'Einmal klatschen heißt: eine Silbe.', '~Hund~, ~Ball~, ~Brot~: je ein Hüpfer.')),
    ...s(2,
      gGleich(),
      SB('Sortiere nach Silben.', { '1 Silbe': ['Maus', 'Fisch'], '2 Silben': ['Löwe', 'Blume'], '3 Silben': ['Tomate', 'Elefant'] }, 'Klatsche jedes Wort leise mit.', '~Maus~, ~Lö-we~, ~To-ma-te~.'),
      E('Klatsche und zähle. Wie viele Silben?', ['4'], 'Halte bei jeder Silbe einen Finger hoch.', '~Li-mo-na-de~: vier Silben.', { bild: 'tropical-drink', sag: 'Limonade. Wie viele Silben hat Limonade?', num: true }),
      O('Ordne: Das Wort mit den wenigsten Silben kommt zuerst.', ['Bär', 'Hase', 'Giraffe', 'Regenbogen'].map(im), 'Klatsche erst alle Wörter.', '~Bär~ 1, ~Ha-se~ 2, ~Gi-raf-fe~ 3, ~Re-gen-bo-gen~ 4.', { sag: 'Ordne: Das Wort mit den wenigsten Silben kommt zuerst. Bär, Giraffe, Hase, Regenbogen.' }),
      AB('Verbinde, was gleich anfängt.', [['Sonne', 'Salat'], ['Affe', 'Ananas'], ['Fisch', 'Feder'], ['Löwe', 'Leiter']], 'Halte den Anfang lange fest.', 'Sonne – Salat, Affe – Ananas, Fisch – Feder, Löwe – Leiter.'),
      WB('Welches Wort reimt sich hier? Eine Fliege saß auf einer …', ['Ziege', 'Schnecke', 'Kuh', 'Katze'], 'Suche den Reim zu Fliege.', 'Fliege und Ziege, das reimt sich!'),
      MB('Schnecke Trudi packt nur Sachen ein, die wie Sonne anfangen. Kreuze alle an.', ['Salat', 'Sofa', 'Seife'], ['Banane', 'Mond'], 'Sprich: Sonne. Und dann die anderen Wörter.', 'Sonne, Salat, Sofa, Seife. Alle fangen gleich an.')),
    ...s(3,
      gRobo(), gSilben(lang, 4),
      WB('Ein Wort passt nicht zum Reim. Welches?', ['Hammer', 'Hose', 'Rose', 'Dose'], 'Drei Wörter klingen am Ende gleich.', 'Hose, Rose, Dose reimen sich. Hammer nicht.'),
      WB('Sage Regenschirm. Lass den Regen weg. Was bleibt?', ['Schirm', 'Regen', 'Wolke', 'Stiefel'], 'Sprich: Regen … schirm.', 'Regen-Schirm ohne Regen: Es bleibt der Schirm.'),
      WB('Setze zusammen: Schnee und Mann. Was wird daraus?', ['Schneemann', 'Schnee', 'Mann', 'Schlitten'], 'Sprich beide Wörter schnell hintereinander.', 'Schnee + Mann = Schneemann.'),
      B('Stimmt das?', [['Krokodil hat drei Silben.', true], ['Schmetterling hat drei Silben.', true], ['Wurm hat zwei Silben.', false], ['Hai und Ei reimen sich.', true], ['Tisch und Tasche reimen sich.', false]], 'Klatsche mit und sprich laut.', '~Kro-ko-dil~, ~Schmet-ter-ling~, ~Wurm~.')),
    ...s(2,
      H('Im Zoo hat der Löwe Geburtstag. Der Affe bringt ihm eine Banane. Der Elefant bringt einen Ball. Der Igel bringt einen Kuchen. Der Löwe brüllt vor Freude.', AB('Wer bringt was? Verbinde.', [['Affe', 'Banane'], ['Elefant', 'Ball'], ['Igel', 'Kuchen']], 'Hör noch einmal zu. Mach dir ein Bild im Kopf.', 'Affe und Banane, Elefant und Ball, Igel und Kuchen. Gut zugehört!'))
    ),
    ...s(2,
      G(r => { const alle = [...new Set([...kurz, ...lang, ...roboter])], w = r.pick(alle), n = BW[w].sil.length, l = [w, ...r.sample(alle.filter(x => BW[x].sil.length !== n), 3)], z = ['eine Silbe', 'zwei Silben', 'drei Silben', 'vier Silben'][n - 1]; return W(`Klatsche alle Wörter. Welches hat **${z}**?`, l.map(im), 'Sprich jedes Wort langsam und klatsche mit.', `${farb(w)}: ${z}.`, { sag: `Klatsche alle Wörter. Welches hat ${z}? ${namen(l)}` }); })
    ),
  ],
  probe: [
    P(2, { gen: gReim().gen }), P(2, { gen: gSilben([...kurz, 'Elefant', 'Papagei', 'Krokodil'], 3).gen }), P(2, { gen: gGleich().gen }),
    P(4, AB('Verbinde die Reimwörter.', [['Zahn', 'Hahn'], ['Kuh', 'Schuh'], ['Krone', 'Zitrone'], ['Tasche', 'Flasche']], 'Sprich die Wörter laut.', 'Zahn – Hahn, Kuh – Schuh, Krone – Zitrone, Tasche – Flasche.')),
    P(6, SB('Ordne die Bilder nach Silben.', { '1 Silbe': ['Schiff', 'Hut'], '2 Silben': ['Nadel', 'Wolke'], '3 Silben': ['Karotte', 'Trompete'] }, 'Klatsche leise.', '~Schiff~, ~Na-del~, ~Ka-rot-te~.')),
    P(3, MB('Kreuze alle Wörter mit zwei Silben an.', ['Hammer', 'Ente', 'Robbe'], ['Gans', 'Ananas'], 'Zweimal klatschen!', '~Ham-mer~, ~En-te~, ~Rob-be~.')),
    P(4, B('Reimt sich das?', [['Bein und Stein', true], ['Turm und Wurm', true], ['Buch und Bach', false], ['Tanne und Pfanne', true]], 'Hör auf das Ende.', 'Buch und Bach fangen nur gleich an.')),
    P(2, E('Wie viele Silben hat das Wort?', ['5'], 'Nimm die Finger zu Hilfe.', '~Ty-ran-no-sau-rus~: fünf Silben!', { bild: 't-rex', sag: 'Tyrannosaurus. Wie viele Silben hat Tyrannosaurus?', num: true })),
    P(2, WB('Ein Wort fängt anders an als die anderen. Welches?', ['Tomate', 'Nase', 'Nest', 'Nashorn'], 'Drei Wörter fangen gleich an.', 'Nase, Nest, Nashorn fangen gleich an. Tomate nicht.')),
    P(2, WB('Der Fuchs hat Hunger und reimt. Er sagt: Ich möchte Reis und zum Nachtisch ein …', ['Eis', 'Ei', 'Apfel', 'Brot'], 'Es soll sich auf Reis reimen.', 'Reis und Eis, das reimt sich.')),
    P(4, O('Ordne: Das Wort mit den wenigsten Silben kommt zuerst.', ['Fuchs', 'Käse', 'Papagei', 'Schokolade'].map(im), 'Klatsche erst alle Wörter.', '~Fuchs~ 1, ~Kä-se~ 2, ~Pa-pa-gei~ 3, ~Scho-ko-la-de~ 4.', { sag: 'Ordne: Das Wort mit den wenigsten Silben kommt zuerst. Fuchs, Käse, Papagei, Schokolade.' })),
    P(3, MB('Kreuze alle Wörter an, die wie Hund anfangen.', ['Hase', 'Hammer', 'Hut'], ['Mund', 'Katze'], 'Sprich: Hund. Du hörst am Anfang nur einen Hauch.', 'Hund, Hase, Hammer, Hut. Mund reimt sich nur auf Hund.')),
    P(2, WB('Sage Handschuh. Lass die Hand weg. Was bleibt?', ['Schuh', 'Hand', 'Hut', 'Hose'], 'Sprich: Hand … schuh.', 'Handschuh ohne Hand: Schuh.')),
    P(4, AB('Verbinde, was gleich anfängt.', [['Rose', 'Ring'], ['Gabel', 'Gitarre'], ['Wurm', 'Wolke'], ['Banane', 'Bus']], 'Achte nur auf den Anfang.', 'Rose – Ring, Gabel – Gitarre, Wurm – Wolke, Banane – Bus.')),
    P(4, B('Stimmt das?', [['Biene hat zwei Silben.', true], ['Elefant hat vier Silben.', false], ['Rakete reimt sich auf Trompete.', true], ['Löwe und Lampe fangen gleich an.', true]], 'Klatsche und sprich mit.', '~E-le-fant~ hat drei Silben.')),
  ],
};

// ---------------------------------------------------------------- Buchstaben 1: M A O I L
const B1 = ['M', 'A', 'O', 'I', 'L'];
const b1 = {
  id: 'k1-deutsch-buchstaben-1', kurz: 'Deine ersten Buchstaben und die ersten Wörter', bild: 'llama',
  ziele: ['Ich erkenne M, A, O, I und L, groß und klein.', 'Ich höre diese Laute in Wörtern.', 'Ich kann erste Wörter wie Mama und Oma lesen.'],
  lp: ['D1/2 2.2', 'D1/2 3.1', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 3.1 Druckschrift schreiben, Stift locker halten; 2.2 Buchstaben und erste Wörter erlesen; 4.3 und 4.4 Laute heraushören und Buchstaben zuordnen',
  lernen: [
    { t: 'text', titel: 'M wie Maus', bild: ['mouse', 'crescent-moon', 'watermelon'], text: 'Das große **M** hat zwei Berge.\nDas kleine **m** hat zwei Hügel.\nMaus, Mond, Melone: Alle fangen mit M an.' },
    { t: 'text', titel: 'A wie Affe', bild: ['monkey', 'red-apple', 'pineapple'], text: 'Bei **A** machst du den Mund weit auf.\nWie beim Zahnarzt!\nDas große **A** sieht aus wie ein Zelt. Daneben das kleine **a**.' },
    { t: 'text', titel: 'O wie Oma', bild: ['old-woman', 'olive', 'ear'], text: 'Bei **O** wird dein Mund ganz rund.\nSo rund wie der Buchstabe!\nDas große **O** und das kleine **o** sehen gleich aus.' },
    { t: 'text', titel: 'I wie Igel und L wie Löwe', bild: ['hedgehog', 'lion', 'ladder'], text: 'Das große **I** ist ein gerader Strich.\nDas kleine **i** trägt einen Punkt als Hut.\nDas große **L** hat unten einen Fuß. Löwe und Leiter fangen damit an.' },
    { t: 'schritte', titel: 'Buchstaben geben sich die Hand', schritte: [{ text: 'Das ist ein M.', vis: DR('M') }, { text: 'Das ist ein a.', vis: DR('a') }, { text: 'Zusammen wird daraus eine Silbe.', vis: DR('Ma') }, { text: 'Zweimal hintereinander. Du liest: Mama!', vis: DR('Mama') }] },
    { t: 'frage', item: W('Lies das Wort. Welches Bild passt?', [':old-woman:', ':llama:', ':mouse:'], 'Schau: Vorne steht ein O.', 'Da steht **Oma**.', { vis: DR('Oma'), ...lies }) },
    { t: 'versuch', titel: 'Buchstaben im Mehl', material: ['ein Backblech', 'etwas Mehl oder Sand'], schritte: ['Frag einen Erwachsenen, ob du darfst.', 'Streue Mehl dünn auf das Blech.', 'Schreibe mit dem Finger ein großes M: hoch, runter, hoch, runter.', 'Schüttle das Blech. Weg! Jetzt kommen A, O, I und L.'], frage: 'Welchen Buchstaben kannst du mit geschlossenen Augen schreiben?', antwort: 'Probiere es aus! Deine Hand merkt sich den Weg. Darum üben wir Buchstaben oft und groß.' },
    { t: 'text', titel: 'So hältst du den Stift', bild: 'writing-hand', text: 'Daumen und Zeigefinger halten den Stift. Der Mittelfinger ist das Kissen darunter.\nDie andere Hand hält das Blatt fest.\nDrücke nur ganz leicht. Wird die Hand müde? Dann schüttle sie aus!' },
    { t: 'wusste', bild: 'water-wave', text: 'Das M ist uralt. Vor langer Zeit war es ein Bild für Wasser. Siehst du die Wellen?' },
  ],
  ueben: [
    ...s(1,
      SP('M', 'Spure das große M nach.'), SP('A', 'Spure das große A nach.'), SP('O', 'Spure das große O nach. Einmal rundherum!'), SP('I', 'Spure das große I nach.'), SP('L', 'Spure das große L nach.'),
      K('Tippe alle M und m an.', '[M] A O [m] I [M] L [m] a', 'Suche die Berge und Hügel.', 'Es waren zwei große M und zwei kleine m.', lies),
      A('Verbinde groß und klein.', [['M', 'm'], ['A', 'a'], ['I', 'i'], ['L', 'l']], 'Das kleine i hat einen Punkt.', 'Jeder große Buchstabe hat einen kleinen Freund.', lies),
      gAnlaut(['Maus', 'Mond', 'Mund', 'Melone', 'Affe', 'Apfel', 'Ananas', 'Oma', 'Ohr', 'Olive', 'Igel', 'Insel', 'Löwe', 'Leiter', 'Lama', 'Löffel'], B1),
      MB('Lama Lola mag alles, was mit L anfängt. Kreuze alle an.', ['Löffel', 'Leiter', 'Lolli'], ['Mond', 'Apfel'], 'Sprich: Lola. Dann die anderen Wörter.', 'Löffel, Leiter, Lolli: Lola freut sich!')),
    ...s(2,
      SP('m', 'Spure das kleine m nach.'), SP('a', 'Spure das kleine a nach.'), SP('i', 'Spure das kleine i nach. Vergiss den Punkt nicht!'), SP('l', 'Spure das kleine l nach.'),
      gWo('M', [['Maus', 0], ['Mond', 0], ['Melone', 0], ['Turm', 2], ['Baum', 2], ['Arm', 2], ['Wurm', 2], ['Lampe', 1], ['Kamel', 1], ['Blume', 1], ['Tomate', 1]]),
      gFehlt(['{M}ama', '{O}ma', '{L}ama', '{L}imo', 'O{m}a', 'L{i}mo', 'Lim{o}'], B1),
      SB('Womit fangen die Wörter an? Sortiere.', { M: ['Maus', 'Mond'], A: ['Affe', 'Apfel'], I: ['Igel', 'Insel'] }, 'Sprich jedes Wort langsam.', 'Maus, Mond / Affe, Apfel / Igel, Insel.'),
      W('Welche Silbe hörst du am Anfang?', ['Li', 'La', 'Lo', 'Mi'], 'Sprich das Wort ganz langsam. Was hörst du zuerst?', '~Li-mo~ beginnt mit **Li**.', { bild: 'cup-with-straw', sag: 'Limo. Welche Silbe hörst du am Anfang von Limo?', ...lies }),
      W('Welcher Buchstabe ist das kleine l?', ['l', 'i', 'm', 'a'], 'Es ist lang und hat keinen Punkt.', 'Das kleine l ist ein langer Strich.', lies)),
    ...s(3,
      gWortBild(['Oma', 'Mama', 'Lama', 'Limo', 'Lolli']),
      gBauen(['O-m-a', 'L-a-m-a', 'L-i-m-o', 'M-a-m-a']),
      gBildWort([['Oma', 'Omi', 'Lama', 'Limo'], ['Lama', 'Mama', 'Oma', 'Lola'], ['Limo', 'Lama', 'Milo', 'Oma'], ['Mama', 'Mimi', 'Lama', 'Oma'], ['Lolli', 'Lola', 'Limo', 'Olli']]),
      W('Lies die Farbe. Welcher Kreis passt?', [':purple-circle:', ':green-circle:', ':red-circle:'], 'Lies Buchstabe für Buchstabe. Welche Farbe steht da?', 'Da steht **lila**.', { vis: DR('lila'), ...lies }),
      V('Mama am Lama', 'Lies laut. Das klingt lustig!'),
      W('Wo steht zweimal das Gleiche?', ['Mimi – Mimi', 'Lilo – Lola', 'Omi – Oma', 'Mia – Mama'], 'Vergleiche Buchstabe für Buchstabe.', 'Nur Mimi steht zweimal gleich da.', lies)),
  ],
  probe: [
    P(1, { gen: gAnlaut(['Maus', 'Mund', 'Mann', 'Affe', 'Ananas', 'Apfel', 'Oma', 'Ohr', 'Igel', 'Insel', 'Löwe', 'Leiter', 'Löffel', 'Laterne'], B1).gen }),
    P(2, { gen: gWortBild(['Oma', 'Mama', 'Lama', 'Limo', 'Lolli']).gen }),
    P(2, { gen: gWo('L', [['Löwe', 0], ['Leiter', 0], ['Lampe', 0], ['Ball', 2], ['Wal', 2], ['Igel', 2], ['Wolke', 1], ['Palme', 1], ['Tulpe', 1], ['Melone', 1]]).gen }),
    P(5, A('Verbinde groß und klein.', [['L', 'l'], ['O', 'o'], ['A', 'a'], ['M', 'm'], ['I', 'i']], 'Welche zwei gehören zusammen?', 'M m, A a, O o, I i, L l.', lies)),
    P(4, K('Tippe alle A und a an.', 'O [A] m [a] L i [a] M [A] o l', 'Es gibt große und kleine.', 'Du findest zwei große A und zwei kleine a.', lies)),
    P(3, MB('Kreuze alle Bilder an, die mit A anfangen.', ['Ameise', 'Apfel', 'Ananas'], ['Oma', 'Igel', 'Löwe'], 'Mund weit auf: A!', 'Ameise, Apfel, Ananas.')),
    P(6, SB('Womit fangen die Wörter an? Sortiere.', { M: ['Mandarine', 'Mund'], O: ['Oma', 'Olive'], L: ['Löffel', 'Leiter'] }, 'Sprich nur den Anfang.', 'Mandarine, Mund / Oma, Olive / Löffel, Leiter.')),
    P(3, O('Baue das Wort.', ['O', 'm', 'a'], 'Womit fängt Oma an?', '**Oma**', { bild: 'old-woman', quer: true, sag: 'Oma. Baue das Wort.', ...lies })),
    P(4, O('Baue das Wort.', ['L', 'i', 'm', 'o'], 'Sprich langsam: Limo.', '**Limo**', { bild: 'cup-with-straw', quer: true, sag: 'Limo. Baue das Wort.', ...lies })),
    P(3, A('Verbinde Bild und Wort.', [[':llama:', 'Lama'], [':old-woman:', 'Oma'], [':lollipop:', 'Lolli']], 'Lies zuerst die Wörter.', 'Lama, Oma, Lolli.', lies)),
    P(2, L('Was fehlt?', '{L}ama', ['M', 'O'], 'Womit fängt Lama an?', '**Lama**', { bild: 'llama', sag: 'Lama. Was fehlt in Lama?', ...lies })),
    P(2, W('Welches Wort heißt Mimi?', ['Mimi', 'Mama', 'Mila', 'Limo'], 'Mimi hat zweimal die gleiche Silbe.', 'Mi und mi: Mimi.', lies)),
    P(2, E('Tippe den ersten Buchstaben.', ['M', 'm'], 'Deine Lippen sind am Anfang zu.', '**Mond** beginnt mit **M**.', { bild: 'crescent-moon', sag: 'Mond. Womit fängt Mond an? Tippe den Buchstaben.' })),
    P(4, B('Schau genau. Steht da das richtige Wort?', [[':old-woman: Oma', true], [':llama: Lola', false], [':cup-with-straw: Limo', true], [':lollipop: Lama', false]], 'Lies bis zum letzten Buchstaben.', 'Lama und Lola sehen ähnlich aus. Genau lesen lohnt sich!', { ...lies, sag: 'Schau genau. Steht neben dem Bild das richtige Wort?' })),
    P(4, S('Sortiere: groß oder klein?', { 'große Buchstaben': ['M', 'A', 'L', 'I'], 'kleine Buchstaben': ['m', 'a', 'l', 'i'] }, 'Das kleine i hat einen Punkt.', 'M, A, L, I sind groß. m, a, l, i sind klein.', lies)),
  ],
};

// ---------------------------------------------------------------- Buchstaben 2: E S T N
const B2 = [...B1, 'E', 'S', 'T', 'N'];
const l2 = ['Esel', 'Ente', 'Nase', 'Tasse', 'Tomate', 'Salat', 'Nest', 'Insel', 'Sonne', 'Tonne', 'Tanne', 'Tee', 'Melone', 'Ananas', 'Oma', 'Lama', 'Limo'];
const b2 = {
  id: 'k1-deutsch-buchstaben-2', kurz: 'Mit E, S, T und N liest du schon ganze Sätze', bild: 'donkey',
  ziele: ['Ich erkenne E, S, T und N, groß und klein.', 'Ich kann Wörter wie Esel und Tomate lesen.', 'Ich kann Wörter aus Silben bauen.'],
  lp: ['D1/2 2.2', 'D1/2 3.1', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 2.2 Silben, Wörter und erste Sätze erlesen; 3.1 Druckschrift, Größe und Höhe der Buchstaben; 4.4 Laute den Buchstaben zuordnen, Silben mitsprechen',
  lernen: [
    { t: 'text', titel: 'E wie Esel', bild: ['donkey', 'duck', 'elephant'], text: 'Das große **E** sieht aus wie ein Kamm.\nDas kleine **e** ist rund mit einem Strich.\nEsel, Ente, Elefant fangen mit E an.' },
    { t: 'text', titel: 'S wie Sonne', bild: ['sun', 'green-salad', 'couch-and-lamp'], text: 'Das **S** schlängelt sich wie eine Schlange.\nDas kleine **s** sieht genauso aus, nur kleiner.\nSonne, Salat, Sofa fangen mit S an.' },
    { t: 'text', titel: 'T wie Tomate', bild: ['tomato', 'tiger', 'hot-beverage'], text: 'Das große **T** trägt ein Dach.\nDas kleine **t** sieht aus wie ein Kreuz mit Haken.\nTomate, Tiger, Tasse fangen mit T an.' },
    { t: 'text', titel: 'N wie Nase', bild: ['nose', 'nest-with-eggs', 'rhinoceros'], text: 'Halte dir die Nase zu und sprich: Nase.\nDas klingt komisch! Das **N** kommt nämlich aus der Nase.\nDas kleine **n** hat einen Hügel, das m hat zwei.' },
    { t: 'schritte', titel: 'Lange Wörter? Silbe für Silbe!', schritte: [{ text: 'Lies nur das erste Stück.', vis: DR('To') }, { text: 'Jetzt das zweite Stück.', vis: DR('ma') }, { text: 'Und das letzte.', vis: DR('te') }, { text: 'Alles zusammen: Tomate!', vis: DR('Tomate') }] },
    { t: 'versuch', titel: 'Buchstaben-Safari', material: ['eine Verpackung, zum Beispiel von Nudeln oder Tee', 'ein Stift'], schritte: ['Such dir einen Buchstaben aus: E, S, T oder N.', 'Kreise ihn auf der Verpackung überall ein.', 'Zähle deine Beute.', 'Nimm dann einen anderen Buchstaben und vergleiche.'], frage: 'Welchen Buchstaben hast du am häufigsten gefangen?', antwort: 'Fast immer gewinnt das **e**. Es kommt in deutschen Wörtern am häufigsten vor.' },
    { t: 'text', titel: 'Dein erster Satz', bild: 'green-salad', text: 'Lies langsam mit:\n**Esel Emil isst Salat.**\nGeschafft? Dann kannst du jetzt Sätze lesen!' },
    { t: 'text', titel: 'Kleine und große Zimmer', bild: 'house', text: 'Stell dir ein Haus vor. Unten ist das Zimmer, oben ist das Dach.\n**e, s, n, m, a** bleiben klein im Zimmer.\n**t** und **l** strecken den Kopf bis ins Dach.\nGroße Buchstaben gehen immer bis unters Dach.' },
    { t: 'wusste', bild: 'trophy', text: 'Das E ist der Sieger! Kein Buchstabe kommt in deutschen Texten so oft vor.' },
  ],
  ueben: [
    ...s(1,
      SP('E', 'Spure das große E nach.'), SP('S', 'Spure das große S nach. Wie eine Schlange!'), SP('T', 'Spure das große T nach.'), SP('N', 'Spure das große N nach.'),
      gAnlaut(['Esel', 'Ente', 'Elefant', 'Sonne', 'Salat', 'Sofa', 'Salz', 'Tomate', 'Tiger', 'Tasse', 'Tor', 'Telefon', 'Nase', 'Nest', 'Nadel', 'Nashorn'], ['E', 'S', 'T', 'N', 'M', 'L', 'O', 'I']),
      A('Verbinde groß und klein.', [['E', 'e'], ['T', 't'], ['N', 'n'], ['S', 's'], ['M', 'm']], 'n hat einen Hügel, m hat zwei.', 'E e, T t, N n, S s, M m.', lies),
      K('Tippe alle E und e an.', '[E] s [e] T n [E] a [e] o [e]', 'Suche den Kamm und das runde e.', 'Fünf Treffer!', lies),
      gBildZu({ S: ['Sonne', 'Salat', 'Sofa', 'Seife'], T: ['Tiger', 'Tomate', 'Tasse', 'Telefon'], N: ['Nase', 'Nest', 'Nadel', 'Nashorn'], E: ['Esel', 'Ente', 'Elefant'], M: ['Maus', 'Mond', 'Melone'] })),
    ...s(2,
      SP('e', 'Spure das kleine e nach.'), SP('n', 'Spure das kleine n nach.'), SP('t', 'Spure das kleine t nach.'),
      gWo('S', [['Sonne', 0], ['Salat', 0], ['Sofa', 0], ['Maus', 2], ['Haus', 2], ['Bus', 2], ['Eis', 2], ['Nase', 1], ['Hase', 1], ['Rose', 1], ['Dose', 1]]),
      gFehlt(['{E}sel', '{N}ase', '{T}asse', '{S}alat', '{S}onne', '{N}est', 'En{t}e', 'Na{s}e', 'Es{e}l', 'Tom{a}te'], B2),
      gBauen(['To-ma-te', 'Me-lo-ne', 'A-na-nas', 'N-e-s-t', 'E-s-e-l', 'E-n-t-e'], 'Baue das Wort.'),
      SB('Womit fangen die Wörter an? Sortiere.', { S: ['Sofa', 'Salz'], T: ['Tor', 'Tiger'], N: ['Nadel', 'Nase'] }, 'Sprich nur den Anfang.', 'Sofa, Salz / Tor, Tiger / Nadel, Nase.'),
      W('Welche Silbe fehlt?', ['lat', 'mo', 'sel', 'ne'], 'Sprich das Wort in zwei Stücken. Welches Stück fehlt noch?', '~Sa-lat~', { bild: 'green-salad', vis: DR('Sa …'), sag: 'Salat. Welche Silbe fehlt?', ...lies })),
    ...s(3,
      gWortBild(l2),
      gBildWort([['Tasse', 'Tanne', 'Tasten', 'Nase'], ['Sonne', 'Tonne', 'Salat', 'Nonne'], ['Nase', 'Name', 'Nest', 'Oase'], ['Ente', 'Esel', 'Tante', 'Tinte'], ['Insel', 'Esel', 'Mantel', 'Amsel'], ['Salat', 'Salami', 'Tomate', 'satt'], ['Nest', 'nett', 'Mast', 'Nase'], ['Melone', 'Limone', 'Sonne', 'Matte']]),
      W('Lies den Satz. Welches Bild passt?', [':tomato:', ':green-salad:', ':watermelon:'], 'Was isst Tim? Lies das letzte Wort.', 'Tim isst **Tomaten**.', { vis: DR('Tim isst Tomaten.'), ...lies }),
      L('Welches Wort passt?', 'Oma {isst} Salami.', ['Nest', 'Ton'], 'Was macht Oma mit der Salami?', 'Oma isst Salami.', lies),
      B('Stimmt das? Lies genau.', [['Tanten essen Salat.', true], ['Tomaten lesen.', false], ['Tee ist nass.', true], ['Salat malt.', false]], 'Stell dir jeden Satz als Bild vor.', 'Eine Tomate, die liest? Das wäre lustig!', lies),
      V('Esel Emil isst Salat.', 'Lies den Satz laut vor.')),
  ],
  probe: [
    P(1, { gen: gAnlaut(['Esel', 'Ente', 'Elefant', 'Sonne', 'Salat', 'Sofa', 'Tomate', 'Tiger', 'Telefon', 'Nase', 'Nest', 'Nadel', 'Löffel', 'Mond'], ['E', 'S', 'T', 'N', 'M', 'L']).gen }),
    P(2, { gen: gWortBild(l2).gen }),
    P(2, { gen: gWo('T', [['Tiger', 0], ['Tasse', 0], ['Tor', 0], ['Salat', 2], ['Nest', 2], ['Hut', 2], ['Boot', 2], ['Ente', 1], ['Leiter', 1], ['Rakete', 1], ['Auto', 1]]).gen }),
    P(2, { gen: gFehlt(['{E}sel', '{N}ase', '{T}asse', '{T}anne', '{S}alat', '{N}est', 'Tan{n}e', 'So{n}ne', 'In{s}el', 'Tomat{e}'], ['E', 'S', 'T', 'N', 'M', 'L', 'O']).gen }),
    P(4, A('Verbinde groß und klein.', [['N', 'n'], ['E', 'e'], ['S', 's'], ['T', 't']], 'Schau auf die Form.', 'N n, E e, S s, T t.', lies)),
    P(5, K('Tippe alle N und n an.', 'm [N] e [n] T M [n] s [N] m [n]', 'Vorsicht: m hat zwei Hügel, n nur einen.', 'Zwei große N und drei kleine n.', lies)),
    P(4, A('Verbinde Bild und Wort.', [[':donkey:', 'Esel'], [':desert-island:', 'Insel'], [':duck:', 'Ente'], [':evergreen-tree:', 'Tanne']], 'Lies jedes Wort bis zum Ende.', 'Esel, Insel, Ente, Tanne.', lies)),
    P(3, O('Baue das Wort aus den Silben.', ['To', 'ma', 'te'], 'Klatsche: Tomate.', '~To-ma-te~', { bild: 'tomato', quer: true, sag: 'Tomate. Baue das Wort aus den Silben.', ...lies })),
    P(4, O('Baue den Satz.', ['Tante', 'Ella', 'isst', 'Melone.'], 'Am Satzende steht ein Punkt.', '**Tante Ella isst Melone.**', { quer: true, sag: 'Baue den Satz: Tante Ella isst Melone.', ...lies })),
    P(3, MB('Kreuze alle Bilder an, die mit T anfangen.', ['Trommel', 'Tulpe', 'Teddy'], ['Nase', 'Sonne'], 'Sprich: Tomate. Dann die anderen.', 'Trommel, Tulpe, Teddy.')),
    P(4, B('Stimmt das? Lies genau.', [['Tanten essen Tomaten.', true], ['Tassen lesen.', false], ['Tee ist nass.', true], ['Esel malen Tanten.', false]], 'Denk nach: Geht das wirklich?', 'Tassen können nicht lesen.', lies)),
    P(3, L('Welche Wörter passen?', 'Tim {malt} mit Tinte. Lisa {isst} Salat.', ['Nest'], 'Was macht man mit Tinte? Was mit Salat?', 'Tim malt mit Tinte. Lisa isst Salat.', lies)),
    P(2, W('Welches Wort ist das?', ['Sonne', 'Tonne', 'Tanne', 'Sonnen'], 'Schau auf den ersten und den letzten Buchstaben.', '**Sonne**', { bild: 'sun', sag: 'Sonne. Wo steht Sonne?', ...lies })),
    P(2, E('Tippe den ersten Buchstaben.', ['N', 'n'], 'Das Wort kommt aus der Nase.', '**Nest** beginnt mit **N**.', { bild: 'nest-with-eggs', sag: 'Nest. Womit fängt Nest an? Tippe den Buchstaben.' })),
    P(2, W('Lies die zwei Wörter. Was ist auf dem Bild?', ['nasse Nase', 'alte Tasse', 'tolle Tonne'], 'Lies beide Wörter.', 'nasse Nase', { bild: ['droplet', 'nose'], sag: 'Lies genau. Was passt zu den Bildern?', ...lies })),
  ],
};

// ---------------------------------------------------------------- Buchstaben 3: U R W F
const B3 = [...B2, 'U', 'R', 'W', 'F'];
const l3 = ['Wal', 'Wolf', 'Elefant', 'Telefon', 'Tor', 'Turm', 'Wurm', 'Arm', 'Affe', 'Waffel', 'Wolle', 'Roller', 'Ufo', 'Rose', 'Laterne', 'Trommel', 'Sofa', 'Fee', 'Muffin', 'Wasser'];
const b3 = {
  id: 'k1-deutsch-buchstaben-3', kurz: 'U, R, W und F: Jetzt landet ein Ufo', bild: 'flying-saucer',
  ziele: ['Ich erkenne U, R, W und F, groß und klein.', 'Ich kann Wörter wie Wolf und Rose lesen.', 'Ich schreibe meine ersten Wörter nach Gehör.'],
  lp: ['D1/2 2.2', 'D1/2 3.1', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 2.2 Wörter und Sätze erlesen, häufige Wörter auf einen Blick; 4.4 beim Schreiben deutlich mitsprechen, Laut für Laut schreiben; 3.1 Druckschrift',
  lernen: [
    { t: 'text', titel: 'U wie Ufo', bild: ['flying-saucer', 'watch'], text: 'Das **U** ist wie eine Tasse: unten rund, oben offen.\nUfo und Uhr fangen damit an.\nSprich U: Dein Mund wird ein kleiner Kuss!' },
    { t: 'text', titel: 'R wie Rose', bild: ['rose', 'rocket', 'ring'], text: 'Kannst du knurren wie ein Hund?\nDann kannst du das **R**!\nRose, Rakete, Ring fangen mit R an.' },
    { t: 'text', titel: 'W wie Wolf', bild: ['wolf', 'whale', 'cloud'], text: 'Lege den Finger an die Lippe und sprich: Wolf.\nEs kitzelt!\nDas **W** hat zwei Täler. Das M hat zwei Berge.' },
    { t: 'text', titel: 'F wie Feder', bild: ['feather', 'fish', 'triangular-flag'], text: 'Puste eine Feder weg.\nDas klingt wie das **F**.\nFeder, Fisch, Fahne fangen mit F an.' },
    { t: 'schritte', titel: 'So schreibst du ein Wort', schritte: [{ text: 'Sprich das Wort langsam: Wolf.', bild: 'wolf' }, { text: 'Was hörst du zuerst? Ein W!', vis: DR('W') }, { text: 'Und dann? Noch ein Stück weiter …', vis: DR('Wol') }, { text: 'Fertig! Lies nach, ob es stimmt.', vis: DR('Wolf') }] },
    { t: 'frage', item: W('Lies das Wort. Welches Bild passt?', [':worm:', ':tokyo-tower:', ':wolf:'], 'Schau auf den ersten Buchstaben.', 'Da steht **Wurm**. Turm fängt mit T an.', { vis: DR('Wurm'), ...lies }) },
    { t: 'versuch', titel: 'Der Einkaufszettel', material: ['ein Zettel', 'ein Stift'], schritte: ['Frag, was ihr einkaufen müsst.', 'Sprich ein Wort ganz langsam: Sa-lat.', 'Schreibe jeden Laut auf, den du hörst.', 'Lies den Zettel im Laden vor.'], frage: 'Konnten andere deinen Zettel lesen?', antwort: 'Bestimmt! Auch wenn noch ein Buchstabe fehlt. Wer beim Schreiben **mitspricht**, vergisst fast nichts.' },
    { t: 'text', titel: 'Blitzwörter', bild: 'high-voltage', text: 'Diese kleinen Wörter kommen in jeder Geschichte vor:\n**im, am, ist, mit, so, wo**\nLies sie dreimal, jedes Mal schneller. Bald erkennst du sie auf einen Blick.' },
    { t: 'wusste', bild: 'speech-balloon', text: 'In England heißt das W „Doppel-U“. Dabei sieht es aus wie zwei V.' },
  ],
  ueben: [
    ...s(1,
      SP('U', 'Spure das große U nach.'), SP('R', 'Spure das große R nach.'), SP('W', 'Spure das große W nach. Zwei Täler!'), SP('F', 'Spure das große F nach.'),
      gAnlaut(['Ufo', 'Uhr', 'Rose', 'Rakete', 'Ring', 'Roboter', 'Rad', 'Wolf', 'Wal', 'Wolke', 'Wurm', 'Waffel', 'Fisch', 'Feder', 'Fahne', 'Fuchs', 'Fee'], ['U', 'R', 'W', 'F', 'S', 'T', 'M', 'L', 'N']),
      A('Verbinde groß und klein.', [['U', 'u'], ['R', 'r'], ['W', 'w'], ['F', 'f'], ['N', 'n']], 'Achtung: u und n sind umgedreht.', 'U u, R r, W w, F f, N n.', lies),
      K('Das Ufo sammelt U und u ein. Tippe alle an.', '[U] n [u] R w [u] F [U] n m', 'Das u ist oben offen, das n unten.', 'Vier Stück sind an Bord!', lies),
      MB('Wolf Willi mag alles, was mit W anfängt. Kreuze alle an.', ['Waffel', 'Wolle', 'Wasser'], ['Rose', 'Mond'], 'Finger an die Lippe: Kitzelt es?', 'Waffel, Wolle, Wasser.')),
    ...s(2,
      SP('u', 'Spure das kleine u nach.'), SP('r', 'Spure das kleine r nach.'), SP('f', 'Spure das kleine f nach.'),
      gWo('F', [['Fisch', 0], ['Feder', 0], ['Fahne', 0], ['Wolf', 2], ['Schaf', 2], ['Schiff', 2], ['Elefant', 1], ['Sofa', 1], ['Ufo', 1], ['Affe', 1], ['Giraffe', 1]]),
      gFehlt(['{W}olf', '{R}ose', '{U}fo', '{W}al', 'T{u}rm', 'A{r}m', 'U{f}o', 'So{f}a', 'Wol{f}', '{F}ee', 'W{u}rm'], B3),
      gBauen(['W-o-l-f', 'R-o-s-e', 'U-f-o', 'T-u-r-m', 'E-le-fant', 'Te-le-fon', 'La-ter-ne', 'W-u-r-m']),
      W('Lies. Wer rennt?', [':wolf:', ':old-woman:', ':monkey:'], 'Lies das erste Wort.', 'Der **Wolf** rennt.', { vis: DR('Wolf rennt.'), ...lies }),
      W('Lies. Was ist rot?', [':rose:', ':flying-saucer:', ':whale:'], 'Lies das zweite Wort.', 'rote **Rose**', { vis: DR('rote Rose'), ...lies })),
    ...s(3,
      gWortBild(l3),
      gBildWort([['Turm', 'Wurm', 'Tor'], ['Wurm', 'Turm', 'warm', 'Wal'], ['Rose', 'Rosa', 'Nase', 'Rest'], ['Wolf', 'Wolle', 'Wal', 'Ofen'], ['Roller', 'Rolle', 'Trommel', 'Retter'], ['Waffel', 'Affe', 'Wasser', 'Wolle'], ['Laterne', 'Lasso', 'Tanne', 'Natur'], ['Elefant', 'Telefon', 'Elfe', 'Affe'], ['Sofa', 'Foto', 'Ufo', 'Rosa']]),
      gDiktat(['Ufo', 'Rose', 'Wolf', 'Wal', 'Turm', 'Wurm', 'Arm', 'Sofa', 'Tor', 'Nase', 'Tomate']),
      S('Tier oder Ding? Lies und sortiere.', { Tier: ['Wolf', 'Affe', 'Elefant', 'Wurm'], Ding: ['Sofa', 'Telefon', 'Roller', 'Messer'] }, 'Kann es fressen? Dann ist es ein Tier.', 'Wolf, Affe, Elefant und Wurm sind Tiere.', lies),
      L('Welches Wort passt?', 'Uli {ruft} Oma an.', ['rot', 'Ofen'], 'Uli hat ein Telefon.', 'Uli ruft Oma an.', { bild: 'telephone', ...lies }),
      B('Wahr oder Unsinn? Lies genau.', [['Im Wasser ist es nass.', true], ['Im Ofen ist es warm.', true], ['Rosen rufen.', false], ['Affen fressen Telefone.', false]], 'Mach dir ein Bild im Kopf.', 'Rosen können nicht rufen. Und Telefone schmecken nicht!', lies)),
    ...s(1,
      gJagd([['U', 'u'], ['R', 'r'], ['W', 'w'], ['F', 'f']], ['N', 'n', 'M', 'm', 'E', 'T', 't', 'A', 'a', 'L', 'S', 'I'])
    ),
  ],
  probe: [
    P(1, { gen: gAnlaut(['Ufo', 'Uhr', 'Rose', 'Rakete', 'Ring', 'Wolf', 'Wal', 'Wolke', 'Fisch', 'Feder', 'Fuchs', 'Sonne', 'Tiger', 'Nase', 'Leiter'], ['U', 'R', 'W', 'F', 'S', 'T', 'N', 'L', 'M']).gen }),
    P(2, { gen: gWortBild(l3).gen }),
    P(2, { gen: gDiktat(['Ufo', 'Rose', 'Wolf', 'Wal', 'Turm', 'Arm', 'Sofa', 'Tor', 'Tomate', 'Salat']).gen }),
    P(2, { gen: gFehlt(['{W}olf', '{R}ose', '{U}fo', '{F}ee', 'T{u}rm', 'U{f}o', 'So{f}a', '{W}asser', 'Tele{f}on', 'T{o}r'], ['U', 'R', 'W', 'F', 'S', 'M', 'O', 'A']).gen }),
    P(4, A('Verbinde groß und klein.', [['F', 'f'], ['U', 'u'], ['R', 'r'], ['T', 't']], 'f hat oben einen Bogen.', 'F f, U u, R r, T t.', lies)),
    P(4, A('Verbinde Bild und Wort.', [[':elephant:', 'Elefant'], [':telephone:', 'Telefon'], [':tokyo-tower:', 'Turm'], [':worm:', 'Wurm']], 'Turm und Wurm: Schau auf den Anfang.', 'Elefant, Telefon, Turm, Wurm.', lies)),
    P(6, SB('Womit fangen die Wörter an? Sortiere.', { R: ['Ring', 'Radio'], W: ['Wind', 'Wolke'], F: ['Feder', 'Fuchs'] }, 'Sprich nur den Anfang.', 'Ring, Radio / Wind, Wolke / Feder, Fuchs.')),
    P(3, O('Baue das Wort aus den Silben.', ['La', 'ter', 'ne'], 'Klatsche: Laterne.', '~La-ter-ne~', { bild: 'red-paper-lantern', quer: true, sag: 'Laterne. Baue das Wort aus den Silben.', ...lies })),
    P(4, O('Baue den Satz.', ['Oma', 'wartet', 'am', 'Tor.'], 'Am Ende steht ein Punkt.', '**Oma wartet am Tor.**', { quer: true, sag: 'Baue den Satz: Oma wartet am Tor.', ...lies })),
    P(4, B('Wahr oder Unsinn? Lies genau.', [['Rosen essen Waffeln.', false], ['Wasser ist nass.', true], ['Elefanten fressen Sofas.', false], ['Im Sommer ist es warm.', true]], 'Mach dir ein Bild im Kopf.', 'Elefanten fressen lieber Gras und Blätter.', lies)),
    P(3, L('Welche Wörter passen?', 'Es ist {warm}. Uwe isst {Waffeln}.', ['Ufo'], 'Was kann man essen?', 'Es ist warm. Uwe isst Waffeln.', lies)),
    P(3, M('Lies. Kreuze alle Tiere an.', ['Wolf', 'Ente', 'Esel'], ['Ofen', 'Rose', 'Tasse'], 'Tiere können laufen oder fliegen.', 'Wolf, Ente und Esel sind Tiere.', lies)),
    P(2, W('Lies die Wörter. Was ist auf dem Bild?', ['Affe mit Roller', 'Oma mit Roller', 'Affe mit Trommel'], 'Lies alle Wörter genau.', 'Affe mit Roller', { bild: ['monkey', 'kick-scooter'], sag: 'Lies genau. Was passt zu den Bildern?', ...lies })),
    P(2, E('Tippe das Wort.', ['Ufo'], 'Drei Buchstaben. Fang groß an.', '**Ufo**', { bild: 'flying-saucer', sag: 'Ufo. Tippe das Wort.' })),
  ],
};

export default [silben, b1, b2, b3];
