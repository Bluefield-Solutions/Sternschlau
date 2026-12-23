// Deutsch Klasse 1, Teil B: Buchstabengruppen 4 bis 6 und Wörter lesen
import { H, W, M, B, E, L, A, O, S, K, D, V, SP, Z, DR, lies, s, P, G, GP, WB, MB, SB, AB, bi, im, farb, namen, gSilben, gAnlaut, gBildZu, gWo, gWortBild, gBildWort, gBauen, gFehlt, gDiktat, gJagd } from './_k12-deutsch-hilfen.js';

// ---------------------------------------------------------------- Buchstaben 4: H D Ei Au
const B4 = ['M', 'A', 'O', 'I', 'L', 'E', 'S', 'T', 'N', 'U', 'R', 'W', 'F', 'H', 'D', 'Ei', 'Au'];
const l4 = ['Hund', 'Haus', 'Maus', 'Hand', 'Hose', 'Hase', 'Hut', 'Dose', 'Dino', 'Eis', 'Seil', 'Leiter', 'Seife', 'Auto', 'Eimer', 'Rad', 'Radio', 'Mond', 'Mund', 'Hammer', 'Hemd', 'Ameise', 'Mandarine', 'Einhorn', 'Nashorn', 'Delfin', 'Limonade', 'Hamster', 'Mauer', 'Motorrad', 'Nadel', 'Feder'];
const eiAu = ['H{au}s', 'M{au}s', 'L{ei}ter', 'S{ei}fe', 'S{ei}l', 'Am{ei}se', '{Au}to', '{Ei}s', '{Ei}mer', 'M{au}er', '{Ei}nhorn', 'D{au}men', 'R{ei}s'];
const gEiAu = () => GP(eiAu, t => { const z = t.match(/\{(.+?)\}/)[1], w = t.replace(/[{}]/g, ''), gr = z[0] !== z[0].toLowerCase(), l = gr ? ['Ei', 'Au'] : ['ei', 'au'];
  return L('**Ei** oder **Au**? Was fehlt?', t, l.filter(x => x !== z), `Sprich langsam: ${w}. Tut da jemandem etwas weh? Dann ist es Au.`, `**${w}**`, { bild: bi(w), sag: `${w}. Ei oder Au? Was fehlt in ${w}?`, lies: true }); });
const BLITZ = { und: ['uns', 'rund', 'um', 'Hund'], der: ['den', 'er', 'dem', 'das'], die: ['das', 'dir', 'nie', 'sie'], ist: ['im', 'isst', 'Ast', 'in'], mit: ['mir', 'im', 'Mitte', 'am'], ein: ['eins', 'sein', 'nein', 'fein'], wir: ['wie', 'mir', 'wird', 'ihr'], auf: ['aus', 'lauf', 'Haus', 'faul'], das: ['da', 'was', 'den', 'dann'], im: ['in', 'am', 'um', 'mir'] };
const gBlitz = () => G(r => { const w = r.pick(Object.keys(BLITZ)), n = r.int(3, 5); return K(`Blitzwort-Jagd! Tippe jedes **${w}** an.`, r.shuffle([...Array(n).fill('[' + w + ']'), ...BLITZ[w], ...r.sample(BLITZ[w], 2)]).join(' '), 'Lies jedes Wort bis zum letzten Buchstaben.', `**${w}** war ${n}-mal dabei. Solche kleinen Wörter kommen in fast jedem Text vor.`, lies); });
const KANN = [['Der Hund hat eine Nase.', 'Der Hut hat eine Nase.', 'Die Nase hat einen Hund.'], ['Der Hase rennt.', 'Die Hose rennt.', 'Die Dose rennt.'], ['Die Maus ist im Haus.', 'Das Haus ist in der Maus.', 'Die Maus isst ein Haus.'], ['Im Sommer ist es warm.', 'Im Sommer ist es Winter.', 'Im Eimer ist es Sommer.'], ['Oma holt Wasser im Eimer.', 'Oma holt den Mond im Eimer.', 'Der Eimer holt Oma.'], ['Das Auto hat Reifen.', 'Das Auto hat eine Nase.', 'Das Auto hat Hosen an.'], ['Der Esel frisst Salat.', 'Der Sessel frisst Salat.', 'Der Salat frisst den Esel.'], ['Der Mond ist am Himmel.', 'Der Mund ist am Himmel.', 'Der Hammer ist am Himmel.'], ['Die Ente ist im Wasser.', 'Das Meer ist in der Ente.', 'Die Ente ist im Telefon.'], ['Mia hat einen Hut auf.', 'Mia hat ein Haus auf.', 'Der Hut hat Mia auf.']];
const gKann = () => GP(KANN, l => W('Zwei Sätze sind Unsinn. Welcher Satz kann stimmen?', l, 'Lies jedes Wort genau. Manchmal ist nur ein Buchstabe anders.', `**${l[0]}** Das gibt es wirklich. Die anderen Sätze sind Quatsch.`, lies));
const wintertext = Z('Im Winter', 'Es ist Winter.\nMia und Ali rodeln.\nDa ist ein Hase!\nDer Hase hat einen roten Hut auf.\nNanu?');
const b4 = {
  id: 'k1-deutsch-buchstaben-4', kurz: 'Hund, Haus, Eis und Auto: Jetzt wird es winterlich', bild: 'snowman',
  ziele: ['Ich erkenne H, D, Ei und Au.', 'Ich weiß: Ei und Au bestehen aus zwei Buchstaben.', 'Ich kann kurze Sätze mit „der“ und „das“ lesen.'],
  lp: ['D1/2 2.2', 'D1/2 2.3', 'D1/2 3.1', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 Vokale, Konsonanten, Zwielaute; 4.4 Laute zuordnen, Wörter verlängern; 2.2 kurze Sätze lesen; 2.3 Fragen zum Text beantworten',
  lernen: [
    { t: 'text', titel: 'H wie Hund', bild: ['dog', 'house', 'rabbit'], text: 'Hauche deine Hände warm.\nDas klingt wie das **H**!\nDas große **H** ist eine Leiter mit einer Sprosse. Das kleine **h** sieht aus wie ein Stuhl.' },
    { t: 'text', titel: 'D wie Dino', bild: ['sauropod', 'canned-food', 'dragon'], text: 'Das große **D** hat einen dicken Bauch.\nDas kleine **d** hat den Bauch links und einen langen Rücken.\nDino, Dose, Drache fangen mit D an.' },
    { t: 'text', titel: 'Zwei Buchstaben, ein Ei', bild: ['egg', 'ice-cream', 'bucket'], text: '**E** und **i** halten zusammen. Dann heißen sie **Ei**.\nDu findest es am Anfang: Eis.\nUnd in der Mitte: Leiter.' },
    { t: 'text', titel: 'Au! Das tut weh', bild: ['automobile', 'house', 'mouse'], text: '**A** und **u** halten auch zusammen: **Au**!\nAuto beginnt damit.\nIn Haus und Maus steckt es in der Mitte.' },
    { t: 'schritte', titel: 'Lies einen ganzen Satz', schritte: [{ text: 'Das kleine Wort kennst du bald auswendig.', vis: DR('Der') }, { text: 'Wer ist es?', vis: DR('Der Hund') }, { text: 'Wo ist er? Am Punkt ist Schluss.', vis: DR('Der Hund ist im Haus.') }] },
    { t: 'frage', item: W('Lies das Wort. Welches Bild passt?', [':ladder:', ':soap:', ':lion:'], 'In der Mitte steht **ei**.', 'Da steht **Leiter**.', { vis: DR('Leiter'), ...lies }) },
    { t: 'versuch', titel: 'Auf und nieder: Ei oder Au?', material: ['ein Stuhl', 'jemand, der Wörter vorliest'], schritte: ['Hörst du **Ei**? Dann steh auf!', 'Hörst du **Au**? Dann setz dich hin!', 'Los: Seife, Haus, Bein, Baum, Leiter, Maus, Eis, Auge.', 'Tauscht dann die Rollen.'], frage: 'Wo steckt das Ei in Leiter: vorne, in der Mitte oder hinten?', antwort: 'In der **Mitte**: L-**ei**-ter. In Eis steht das Ei ganz vorne, in Auge das Au.' },
    { t: 'text', titel: 'Das versteckte d', bild: 'dog', text: 'Sprich: Hund. Am Ende klingt es wie ein T.\nJetzt sprich: viele Hun-**d**e. Da ist das **d**!\nDarum schreibst du Hun**d** mit d. Genauso: Ra**d** und viele Rä-**d**er.' },
    { t: 'wusste', bild: 'ox', text: 'Dreh ein großes A auf den Kopf. Vor langer Zeit war das ein Ochsenkopf mit zwei Hörnern!' },
  ],
  ueben: [
    ...s(1,
      SP('H', 'Spure das große H nach.'), SP('D', 'Spure das große D nach. Mit dickem Bauch!'), SP('Ei', 'Spure das Ei nach.'), SP('Au', 'Spure das Au nach.'),
      gAnlaut(['Hund', 'Haus', 'Hase', 'Hut', 'Hammer', 'Hand', 'Dino', 'Dose', 'Daumen', 'Delfin', 'Eis', 'Eimer', 'Einhorn', 'Auto', 'Auge'], ['H', 'D', 'Ei', 'Au', 'M', 'L', 'S', 'T', 'R']),
      A('Verbinde groß und klein.', [['H', 'h'], ['D', 'd'], ['Ei', 'ei'], ['Au', 'au']], 'd hat den Bauch links.', 'H h, D d, Ei ei, Au au.', lies),
      K('Tippe alle D und d an.', '[D] h [d] O [d] H [D] a [d]', 'Das d hat einen Bauch und einen langen Rücken.', 'Zwei große D und drei kleine d.', lies),
      MB('Kreuze alle Bilder an, die mit H anfangen.', ['Hose', 'Hahn', 'Hamster'], ['Mund', 'Dino'], 'Hauche in deine Hand.', 'Hose, Hahn, Hamster.')),
    ...s(2,
      SP('h', 'Spure das kleine h nach.'), SP('d', 'Spure das kleine d nach.'), gEiAu(),
      gBauen(['H-u-n-d', 'H-a-s-e', 'D-o-s-e', 'D-i-n-o', 'M-au-s', 'H-au-s', 'S-ei-l', 'L-ei-t-e-r', 'A-mei-se', 'Man-da-ri-ne', 'Li-mo-na-de', 'M-o-n-d']),
      gFehlt(['{H}und', '{H}aus', '{D}ino', '{D}ose', 'Mon{d}', 'Ra{d}', '{H}ut', 'Na{d}el', 'Fe{d}er', '{H}emd'], ['H', 'D', 'M', 'L', 'R', 'F', 'W']),
      SB('Hörst du **Ei** oder **Au**? Sortiere.', { Ei: ['Leiter', 'Seife', 'Ameise'], Au: ['Haus', 'Maus', 'Daumen'] }, 'Sprich langsam und höre in die Mitte.', 'Leiter, Seife, Ameise / Haus, Maus, Daumen.'),
      W('Lies den Satz. Welches Bild passt?', [':rabbit:', ':dog:', ':house:'], 'Lies das zweite Wort.', 'Der **Hase** rennt.', { vis: DR('Der Hase rennt.'), ...lies })),
    ...s(3,
      gWortBild(l4), gDiktat(['Hut', 'Hose', 'Hase', 'Dose', 'Dino', 'Haus', 'Maus', 'Eis', 'Seil', 'Eimer', 'Auto', 'Seife']),
      W('Lies die Geschichte. Wer hat einen Hut auf?', [':rabbit:', ':dog:', ':donkey:'], 'Lies den vierten Satz noch einmal.', 'Der Hase hat einen roten Hut auf. Nanu!', { vis: wintertext, ...lies }),
      W('Lies die Geschichte. Was machen Mia und Ali?', [':sled:', ':soccer-ball:', ':bed:'], 'rodeln: Was braucht man dafür?', 'Mia und Ali **rodeln**. Dafür braucht man einen Schlitten.', { vis: wintertext, ...lies }),
      B('Wahr oder Unsinn? Lies genau.', [['Eis ist warm.', false], ['Im Winter ist es warm.', false], ['Der Wal ist im Meer.', true], ['Ein Auto hat Reifen.', true]], 'Mach dir ein Bild im Kopf.', 'Eis und Winter sind kalt. Brrr!', lies),
      L('Welche Wörter passen?', 'Der {Mond} ist am Himmel. Das {Auto} ist laut.', ['Eimer', 'Ei'], 'Was leuchtet nachts? Was fährt?', 'Der Mond ist am Himmel. Das Auto ist laut.', lies),
      O('Baue den Satz.', ['Das', 'Einhorn', 'redet', 'mit', 'Oma.'], 'Der Satz fängt groß an und hört mit einem Punkt auf.', '**Das Einhorn redet mit Oma.**', { quer: true, sag: 'Baue den Satz: Das Einhorn redet mit Oma.', ...lies }),
      V('Das Eis ist am Seil.', 'Lies den Quatschsatz laut vor.')),
    ...s(1,
      gJagd([['H', 'h'], ['D', 'd'], ['Ei', 'ei'], ['Au', 'au']], ['N', 'n', 'b', 'E', 'A', 'a', 'R', 'O', 'o', 'T', 'L', 'M'])
    ),
  ],
  probe: [
    P(1, { gen: gAnlaut(['Hund', 'Hase', 'Hut', 'Hammer', 'Dino', 'Dose', 'Drache', 'Eis', 'Eimer', 'Auto', 'Auge', 'Wolf', 'Rose', 'Feder'], ['H', 'D', 'Ei', 'Au', 'W', 'R', 'F', 'T']).gen }),
    P(2, { gen: gWortBild(l4).gen }), P(2, { gen: gEiAu().gen }), P(2, { gen: gDiktat(['Hut', 'Hose', 'Hase', 'Dose', 'Dino', 'Haus', 'Maus', 'Eis', 'Eimer', 'Auto']).gen }),
    P(4, A('Verbinde Bild und Wort.', [[':house:', 'Haus'], [':mouse:', 'Maus'], [':raised-hand:', 'Hand'], [':dog:', 'Hund']], 'Haus, Hand, Hund: Lies bis zum Ende.', 'Haus, Maus, Hand, Hund.', lies)),
    P(4, B('Schau genau. Steht da das richtige Wort?', [[':canned-food: Dose', true], [':jeans: Hase', false], [':bucket: Eimer', true], [':automobile: Ameise', false]], 'Lies bis zum letzten Buchstaben.', 'Zur Hose gehört das Wort Hose. Hase ist ein Tier.', { ...lies, sag: 'Schau genau. Steht neben dem Bild das richtige Wort?' })),
    P(3, O('Baue das Wort aus den Silben.', ['A', 'mei', 'se'], 'Klatsche: Ameise.', '~A-mei-se~', { bild: 'ant', quer: true, sag: 'Ameise. Baue das Wort aus den Silben.', ...lies })),
    P(4, O('Baue den Satz.', ['Der', 'Esel', 'hat', 'Durst.'], 'Das erste Wort beginnt groß.', '**Der Esel hat Durst.**', { quer: true, sag: 'Baue den Satz: Der Esel hat Durst.', ...lies })),
    P(4, L('Welche Wörter passen?', 'Im {Winter} rodeln wir. Mia hat einen {Hut} auf.', ['Salat', 'Mund'], 'Was setzt man auf den Kopf?', 'Im Winter rodeln wir. Mia hat einen Hut auf.', lies)),
    P(4, B('Wahr oder Unsinn? Lies genau.', [['Im Haus ist es warm.', true], ['Der Hut ist ein Hund.', false], ['Ein Hund hat eine Nase.', true], ['Dinos fahren Auto.', false]], 'Stell dir jeden Satz vor.', 'Ein Dino am Steuer? Das wäre was!', lies)),
    P(5, K('Tippe alle Wörter mit **au** an.', '[Maus] Hund [laut] Seil [Haus] Leiter [Raum] Mond', 'Suche a und u nebeneinander.', 'Maus, laut, Haus, Raum.', lies)),
    P(3, W('Lies die Geschichte. Was hat der Hase auf?', [':top-hat:', ':glasses:', ':crown:'], 'Lies den vierten Satz.', 'Der Hase hat einen **Hut** auf.', { vis: wintertext, ...lies })),
    P(4, S('Tier oder Ding? Lies und sortiere.', { Tier: ['Hund', 'Hase', 'Ameise', 'Hamster'], Ding: ['Dose', 'Seil', 'Eimer', 'Radio'] }, 'Tiere sind lebendig.', 'Hund, Hase, Ameise, Hamster sind Tiere.', lies)),
    P(2, W('Lies die Wörter. Was ist auf dem Bild?', ['Hund mit Eis', 'Hase mit Eis', 'Hund mit Hose'], 'Lies alle drei Wörter.', 'Hund mit Eis', { bild: ['dog', 'ice-cream'], sag: 'Lies genau. Was passt zu den Bildern?', ...lies })),
  ],
};

// ---------------------------------------------------------------- Wörter lesen
const tausch = [['Hose', 'Rose'], ['Haus', 'Maus'], ['Wand', 'Hand'], ['Hund', 'Mund'], ['Nase', 'Hase'], ['Rose', 'Dose'], ['Tonne', 'Sonne'], ['Turm', 'Wurm'], ['Maus', 'Haus'], ['Sand', 'Hand'], ['Mund', 'Hund'], ['Dose', 'Hose'], ['Sonne', 'Tonne'], ['Hase', 'Nase']];
const gTausch = () => GP(tausch, ([v, n]) => E('Tausche nur den ersten Buchstaben. Welches Wort passt zum Bild?', [n], 'Schreibe das Wort ab. Nur der Anfang wird neu.', `Aus **${v}** wird **${n}**.`, { vis: DR(v), bild: bi(n), sag: `Hier steht ${v}. Tausche den ersten Buchstaben. Daraus wird ${n}. Schreibe ${n}.` }));
const l5a = [...l4, 'Esel', 'Ente', 'Tomate', 'Salat', 'Insel', 'Elefant', 'Telefon', 'Laterne', 'Wolf', 'Affe', 'Waffel', 'Roller', 'Trommel', 'Ufo', 'Rose'];
const raetsel = [['Er rennt und wedelt.', 'Hund', 'Wal', 'Ente'], ['Rund und rot. Toll im Salat!', 'Tomate', 'Rad', 'Mond'], ['Es hat ein Horn auf der Nase.', 'Nashorn', 'Esel', 'Elefant'], ['Er ist rund und hell am Himmel.', 'Mond', 'Hut', 'Hammer'],
  ['Rundum ist Wasser. In der Mitte ist Land.', 'Insel', 'Haus', 'Leiter'], ['Damit rollst du los.', 'Roller', 'Nadel', 'Hemd'], ['Du isst es im Sommer. Hmm!', 'Eis', 'Seil', 'Sofa'], ['Haut man drauf, ist es laut.', 'Trommel', 'Feder', 'Hemd'], ['Hallo? Wer ist da?', 'Telefon', 'Hose', 'Leiter']];
const gRaetsel = () => GP(raetsel, l => W('Lies das Rätsel. Welches Bild passt?', l.slice(1).map(im), 'Lies noch einmal, Wort für Wort.', `Lösung: **${l[1]}**.`, { vis: { v: 'zitat', text: l[0] }, lies: true }));
const lesen = {
  id: 'k1-deutsch-woerter-lesen', kurz: 'Du wirst Wort-Detektiv', bild: 'magnifying-glass-tilted-left',
  ziele: ['Ich kann Wörter Silbe für Silbe lesen.', 'Ich kann Wörter aus Silben und Buchstaben bauen.', 'Ich lese genau bis zum letzten Buchstaben.'],
  lp: ['D1/2 2.2', 'D1/2 2.3', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 2.2 genau lesen, häufige Wörter auf einen Blick, mit einem Partner üben; 4.3 Wörter zusammensetzen; 4.4 kleine Texte schreiben',
  lernen: [
    { t: 'text', titel: 'Detektive lesen genau', bild: 'detective', text: 'Haus, Hans, Hase: Die Wörter sehen ähnlich aus.\nEin Detektiv liest **bis zum letzten Buchstaben**.\nNimm deinen Finger als Lupe!' },
    { t: 'schritte', titel: 'Ein Wort in Stücken', schritte: [{ text: 'Uff, ein langes Wort!', vis: DR('Limonade') }, { text: 'Lies in Silben.', vis: DR('Li mo na de') }, { text: 'Jetzt alles zusammen. Lecker!', bild: 'tropical-drink' }] },
    { t: 'text', titel: 'Ein Buchstabe ändert alles', bild: ['jeans', 'rose', 'canned-food'], text: 'Aus **Hose** wird **Rose**.\nAus **Rose** wird **Dose**.\nNur der erste Buchstabe ist neu. Wie gezaubert!' },
    { t: 'versuch', titel: 'Blitz-Karten', material: ['10 kleine Zettel', 'ein Stift', 'ein Lesepartner'], schritte: ['Schreibe auf jeden Zettel ein kleines Wort: der, die, das, und, ist, im, mit, auf, ein, wir.', 'Dein Partner zeigt eine Karte ganz kurz. Lies!', 'Richtig? Dann gehört die Karte dir.', 'Falsch? Dann kommt sie noch einmal dran.'], frage: 'Wie viele Karten schaffst du heute? Und morgen?', antwort: 'Schreib dir die Zahl auf. Mit jedem Tag werden es mehr, denn dein Kopf macht von jedem Wort ein **Foto**.' },
    { t: 'text', titel: 'Aus zwei mach eins', bild: ['sun', 'top-hat'], text: '**Sonne** und **Hut**: Das wird ein **Sonnenhut**.\nLange Wörter sind oft zwei kurze, die sich an der Hand halten.' },
    { t: 'text', titel: 'Kleine Wörter blitzschnell', bild: 'high-voltage', text: 'Manche Wörter kommen dauernd vor:\n**der, das, ist, und, im, mit**.\nDie erkennst du bald auf einen Blick.' },
    { t: 'text', titel: 'Zu zweit liest es sich leichter', bild: 'two-hearts', text: 'Setz dich neben jemanden, der gut liest.\nLest **zusammen** und halblaut. Dein Finger wandert mit.\nStolperst du? Dann lest das Wort noch einmal in Silben.\nFünf Minuten am Tag reichen!' },
    { t: 'wusste', bild: 'mirror', text: 'Manche Wörter kann man vorwärts und rückwärts lesen: Anna, Otto und Uhu. Probiere es aus!' },
  ],
  ueben: [
    ...s(1,
      gWortBild(l5a), gBildWort([['Hund', 'Mund', 'Hand', 'rund'], ['Hase', 'Hose', 'Nase', 'Haus'], ['Dose', 'Rose', 'Dino', 'Hose'], ['Mond', 'Mund', 'Mann', 'Mode'], ['Seife', 'Seile', 'Reifen', 'Seite'], ['Leiter', 'Leine', 'Eimer', 'Reiter'], ['Esel', 'Insel', 'Ente', 'Eis'], ['Roller', 'Teller', 'Rolle', 'Retter'], ['Hammer', 'Hamster', 'Hummer', 'Himmel'], ['Eimer', 'Ameise', 'Reime', 'Eisen']]),
      A('Verbinde Bild und Wort.', [[':sauropod:', 'Dino'], [':t-shirt:', 'Hemd'], [':wheel:', 'Rad'], [':feather:', 'Feder']], 'Lies zuerst alle Wörter.', 'Dino, Hemd, Rad, Feder.', lies),
      W('Welches kleine Wort ist das?', ['und', 'der', 'mit', 'im'], 'Es verbindet zwei Dinge: Hund … Maus.', 'Hund **und** Maus.', { sag: 'Welches kleine Wort ist „und“? Hund und Maus.', ...lies }),
      K('Tippe jedes **der** an.', '[der] das [der] dir er [der] den [der]', 'Lies auch den letzten Buchstaben.', 'Viermal **der**. Den und dir sehen nur so ähnlich aus.', lies)),
    ...s(2,
      gBauen(['E-le-fant', 'Mo-tor-rad', 'Ra-di-o', 'La-ter-ne', 'Man-da-ri-ne', 'Li-ne-al', 'Li-mo-na-de', 'A-mei-se', 'Te-le-fon', 'M-u-n-d', 'W-o-l-f']), gTausch(),
      S('Echtes Wort oder Quatschwort? Lies genau.', { 'echtes Wort': ['Seife', 'Wand', 'Ofen', 'Reifen'], Quatschwort: ['Lufa', 'Somul', 'Hunf', 'Reisel'] }, 'Kennst du das Ding? Dann ist es echt.', 'Seife, Wand, Ofen und Reifen gibt es wirklich.', lies),
      A('Setze zusammen. Was gehört zusammen?', [['Sonnen', 'hut'], ['Hunde', 'leine'], ['Motor', 'rad'], ['Tomaten', 'salat']], 'Lies beide Teile schnell hintereinander.', 'Sonnenhut, Hundeleine, Motorrad, Tomatensalat.', lies),
      W('Welches Wort hat die meisten Silben?', ['Mandarine', 'Hamster', 'Eis', 'Leiter'], 'Lies und klatsche.', '~Man-da-ri-ne~: vier Silben.', lies),
      E('Ein Buchstabe fehlt. Schreibe das ganze Wort.', ['Ente'], 'Sprich: En … te. Was steht nach dem n?', '**Ente**', { bild: 'duck', vis: DR('En_e'), sag: 'Ente. Ein Buchstabe fehlt. Schreibe das ganze Wort.' })),
    ...s(3,
      gRaetsel(),
      M('Kreuze alle Wörter an, die du auch rückwärts lesen kannst.', ['Anna', 'Otto', 'Uhu'], ['Emil', 'Dose'], 'Lies von hinten nach vorne. Kommt dasselbe Wort heraus?', 'Anna, Otto, Uhu. Rückwärts bleibt alles gleich!', lies),
      A('In jedem Wort steckt ein kleines Wort. Verbinde.', [['Reis', 'Eis'], ['Wald', 'Wal'], ['Tomate', 'Oma'], ['Nashorn', 'Horn']], 'Decke Buchstaben mit dem Finger zu.', 'R-Eis, Wal-d, T-oma-te, Nas-horn.', lies),
      O('Wörterkette: Immer nur ein Buchstabe ändert sich. Beginne mit Mund.', ['Mund', 'Hund', 'Hand', 'Wand'], 'Vergleiche zwei Wörter: Was ist anders?', 'Mund – Hund – Hand – Wand.', { sag: 'Eine Wörterkette. Immer nur ein Buchstabe ändert sich. Beginne mit Mund.', ...lies }),
      W('Welcher Satz passt zum Bild?', ['Der Hund ist im Haus.', 'Der Hund ist im Auto.', 'Das Haus ist im Hund.', 'Der Mond ist im Haus.'], 'Schau: Wer ist da? Und wo?', 'Der Hund ist im Haus.', { bild: ['dog', 'house'], ...lies }),
      B('Wahr oder Unsinn?', [['Ein Motorrad ist laut.', true], ['Limonade ist ein Tee.', false], ['Der Hamster ist ein Hund.', false], ['Ein Haus hat Mauern.', true]], 'Lies jeden Satz zweimal.', 'Limonade ist kein Tee und ein Hamster kein Hund.', lies)),
    ...s(1,
      gBlitz()
    ),
    ...s(3,
      gKann()
    ),
  ],
  probe: [
    P(2, { gen: gWortBild(l5a).gen }), P(3, { gen: gTausch().gen }), P(2, { gen: gRaetsel().gen }),
    P(4, A('Verbinde Bild und Wort.', [[':rabbit:', 'Hase'], [':jeans:', 'Hose'], [':house:', 'Haus'], [':nose:', 'Nase']], 'Die Wörter sehen ähnlich aus. Lies genau!', 'Hase, Hose, Haus, Nase.', lies)),
    P(3, O('Baue das Wort aus den Silben.', ['Mo', 'tor', 'rad'], 'Klatsche: Motorrad.', '~Mo-tor-rad~', { bild: 'motorcycle', quer: true, sag: 'Motorrad. Baue das Wort aus den Silben.', ...lies })),
    P(4, O('Baue das Wort.', ['H', 'e', 'm', 'd'], 'Sprich langsam: Hemd.', '**Hemd**', { bild: 't-shirt', quer: true, sag: 'Hemd. Baue das Wort.', ...lies })),
    P(4, S('Was kann man essen? Lies und sortiere.', { 'kann man essen': ['Reis', 'Salat', 'Waffel', 'Mandarine'], 'kann man nicht essen': ['Reifen', 'Seife', 'Wand', 'Leiter'] }, 'Denk an deinen Teller.', 'Reis, Salat, Waffel, Mandarine. Guten Appetit!', lies)),
    P(4, A('Setze zusammen. Was gehört zusammen?', [['Winter', 'wald'], ['Ein', 'rad'], ['Meer', 'wasser'], ['Salat', 'teller']], 'Lies beide Teile schnell.', 'Winterwald, Einrad, Meerwasser, Salatteller.', lies)),
    P(3, W('Welcher Satz passt zum Bild?', ['Der Affe hat eine Trommel.', 'Der Affe hat eine Tomate.', 'Der Esel hat eine Trommel.'], 'Prüfe das zweite und das letzte Wort.', 'Der Affe hat eine Trommel.', { bild: ['monkey', 'drum'], ...lies })),
    P(4, K('Tippe jedes **ist** an.', '[ist] im [ist] isst Ast [ist] mit in [ist]', 'Es sind genau drei Buchstaben.', 'Viermal **ist**. Und **isst** hat mit Essen zu tun.', lies)),
    P(4, L('Welche Wörter passen?', 'Der Hund {rennt} aus dem Haus. Im {Eimer} ist Wasser.', ['Mond', 'Feder'], 'Was macht der Hund? Wo ist Wasser?', 'Der Hund rennt aus dem Haus. Im Eimer ist Wasser.', lies)),
    P(4, B('Lies genau: Stimmt es?', [['Der Mond ist am Himmel.', true], ['Ein Hut ist ein Auto.', false], ['Ein Hase hat Hosen an.', false], ['Ein Rad ist rund.', true]], 'Lies jeden Satz zweimal.', 'Der Mond ist am Himmel und ein Rad ist rund.', lies)),
    P(3, W('Ein Wort ist falsch geschrieben. Welches?', ['Tomte', 'Eimer', 'Laterne', 'Hammer'], 'Lies laut: Fehlt irgendwo ein Buchstabe?', 'Bei Tomte fehlt das a: **Tomate**.', lies)),
    P(4, D('Der Hund ist im Haus.', 'Fang groß an. Am Ende kommt ein Punkt.', '**Der Hund ist im Haus.**', { f: 'Hör genau zu und schreibe den Satz.' })),
  ],
};

export default [b4, lesen];
