// Deutsch Klasse 1, Teil E: Nomen, kleine Geschichten, Vokale und ABC
import { H, W, M, B, E, L, A, O, S, K, D, V, Z, DR, lies, s, P, G, GP, bi, im, farb, gFehltX, gAbcReihe, gAbcNachbar, ABC, gJagd } from './_k12-deutsch-hilfen.js';

// ---------------------------------------------------------------- Nomen und ihre Artikel
const ART = {
  der: ['Hund', 'Igel', 'Löwe', 'Ball', 'Baum', 'Hut', 'Mond', 'Apfel', 'Bus', 'Tiger', 'Löffel', 'Fisch', 'Esel', 'Stern', 'Schuh', 'Roller', 'Vogel', 'Käse', 'Pilz', 'Koffer', 'Schlüssel', 'Stuhl', 'Traktor', 'Frosch'],
  die: ['Maus', 'Katze', 'Banane', 'Sonne', 'Blume', 'Rose', 'Ente', 'Kuh', 'Tasse', 'Lampe', 'Nase', 'Hose', 'Biene', 'Ziege', 'Gabel', 'Tomate', 'Uhr', 'Krone', 'Schere', 'Schule', 'Spinne', 'Tulpe', 'Leiter', 'Schnecke'],
  das: ['Haus', 'Auto', 'Buch', 'Bett', 'Ei', 'Eis', 'Schaf', 'Schwein', 'Pferd', 'Boot', 'Brot', 'Zebra', 'Krokodil', 'Kamel', 'Fahrrad', 'Zelt', 'Flugzeug', 'Sofa', 'Telefon', 'Radio', 'Geschenk', 'Schiff', 'Nashorn', 'Küken'],
};
const alleArt = Object.entries(ART).flatMap(([a, l]) => l.map(w => [w, a]));
const gArtikel = () => GP(alleArt, ([w, a]) => W('**der**, **die** oder **das**?', ['der', 'die', 'das'], `Sprich laut: der ${w}, die ${w}, das ${w}. Was klingt richtig?`, `Es heißt: **${a} ${w}**.`, { bild: bi(w), sag: `${w}. Heißt es der, die oder das ${w}?`, fest: true, r: ['der', 'die', 'das'].indexOf(a) }));
const gArtikelSort = n => G(r => S('Sortiere zum richtigen Artikel.', Object.fromEntries(Object.entries(ART).map(([a, l]) => [a, r.sample(l, n)])), 'Sprich jedes Wort mit der, die und das. Was klingt richtig?', 'Merke dir jedes Nomen gleich mit seinem Artikel.'));
const WAS = { Menschen: ['Kind', 'Mutter', 'Opa', 'Lehrerin', 'Schwester', 'Baby', 'Freund', 'Bub', 'Ärztin'], Tiere: ['Hund', 'Biene', 'Fisch', 'Pferd', 'Igel', 'Vogel', 'Katze', 'Kuh'], Pflanzen: ['Baum', 'Rose', 'Gras', 'Tulpe', 'Tanne', 'Busch', 'Moos'], Dinge: ['Tisch', 'Stift', 'Auto', 'Buch', 'Tasse', 'Lampe', 'Ball', 'Schuh'] };
const gWas = n => G(r => S('Menschen, Tiere, Pflanzen oder Dinge? Sortiere.', Object.fromEntries(Object.entries(WAS).map(([a, l]) => [a, r.sample(l, n)])), 'Frage dich: Ist es ein Mensch? Lebt es? Wächst es in der Erde?', 'Für alle vier gibt es Nomen.'));
const keinN = ['lacht', 'schnell', 'läuft', 'kalt', 'singt', 'klein', 'isst', 'müde', 'malt', 'leise', 'springt', 'lustig', 'schläft', 'warm', 'liest', 'hungrig'];
const nomenL = ['Tisch', 'Hund', 'Blume', 'Oma', 'Baum', 'Tasche', 'Katze', 'Lehrer', 'Fenster', 'Rose', 'Kind', 'Fisch', 'Stift', 'Gras'];
const gNomenFinden = () => G(r => { const n = r.pick(nomenL), l = r.sample(keinN, 3); return W('Alles ist großgeschrieben. Welches Wort ist ein Nomen?', [n, ...l].map(x => x.toUpperCase()), 'Probiere: Passt der, die oder das davor?', `**${n}** ist ein Nomen. Es ist der Name für ${WAS.Menschen.includes(n) || ['Oma', 'Lehrer'].includes(n) ? 'einen Menschen' : ['Hund', 'Katze', 'Fisch'].includes(n) ? 'ein Tier' : ['Blume', 'Baum', 'Rose', 'Gras'].includes(n) ? 'eine Pflanze' : 'ein Ding'}.`, lies); });
const gNomenBild = () => G(r => { const l = r.sample(alleArt.filter(([w]) => !['Blume', 'Vogel'].includes(w)), 4); return A('Verbinde Bild und Nomen.', l.map(([w, a]) => [im(w), `${a} ${w}`]), 'Lies jedes Nomen genau bis zum Ende.', l.map(([w, a]) => `${a} **${w}**`).join(', ') + '.', lies); });
const gEinEine = () => G(r => S('**ein** oder **eine**? Sortiere.', { ein: r.sample([...ART.der, ...ART.das], 3), eine: r.sample(ART.die, 3) }, 'Sprich beides laut: ein Wolke? Eine Wolke!', 'Zu **der** und **das** gehört **ein**. Zu **die** gehört **eine**.', lies));
const VIELE = [[['Haus', 'Häuser'], ['Hase', 'Hasen'], ['Hose', 'Hosen'], ['Hand', 'Hände'], ['Hund', 'Hunde']], [['Baum', 'Bäume'], ['Ball', 'Bälle'], ['Buch', 'Bücher'], ['Blume', 'Blumen'], ['Bus', 'Busse']], [['Tisch', 'Tische'], ['Tasche', 'Taschen'], ['Tiger', 'Tiger'], ['Tür', 'Türen'], ['Tasse', 'Tassen']], [['Stern', 'Sterne'], ['Stuhl', 'Stühle'], ['Stift', 'Stifte'], ['Stein', 'Steine'], ['Stadt', 'Städte']], [['Kuh', 'Kühe'], ['Kind', 'Kinder'], ['Katze', 'Katzen'], ['Kamm', 'Kämme'], ['Kissen', 'Kissen']]];
const gViele = () => G(r => { const l = r.sample(r.pick(VIELE), 4); return A('Eins oder viele? Verbinde, was zusammengehört.', l.map(([a, b]) => [a, 'viele ' + b]), 'Die Wörter fangen gleich an. Lies bis zum Ende.', l.map(([a, b]) => `${a} – viele **${b}**`).join(', ') + '.', lies); });
const nomen = {
  id: 'k1-deutsch-nomen-1', kurz: 'Alles hat einen Namen: der, die, das', bild: 'label',
  ziele: ['Ich weiß: Nomen sind Namen für Menschen, Tiere, Pflanzen und Dinge.', 'Ich schreibe Nomen groß.', 'Ich finde den richtigen Artikel: der, die oder das.'],
  lp: ['D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 Nomen als Namen für Lebewesen und Dinge, Artikel; 4.4 Großschreibung der Nomen',
  lernen: [
    { t: 'text', titel: 'Alles hat einen Namen', bild: ['chair', 'dog', 'tulip'], text: 'Schau dich um. Stuhl, Hund, Tulpe: Für alles gibt es ein Wort.\nDiese Namen heißen **Nomen**.' },
    { t: 'text', titel: 'Vier große Schubladen', bild: ['girl', 'honeybee', 'deciduous-tree', 'soccer-ball'], text: 'Nomen sind Namen für\n**Menschen**: das Kind,\n**Tiere**: die Biene,\n**Pflanzen**: der Baum\nund **Dinge**: der Ball.' },
    { t: 'text', titel: 'Nomen tragen einen großen Hut', bild: 'top-hat', text: 'Der erste Buchstabe ist immer groß:\n**H**und, **B**all, **O**ma.\nAuch mitten im Satz: Ich habe einen **H**und.', merke: 'Nomen schreibt man groß.' },
    { t: 'schritte', titel: 'Jedes Nomen hat einen Begleiter', schritte: [{ text: '**der** Apfel', bild: 'red-apple' }, { text: '**die** Banane', bild: 'banana' }, { text: '**das** Brot', bild: 'bread' }, { text: 'Diese kleinen Wörter heißen **Artikel**.', bild: 'light-bulb' }] },
    { t: 'text', titel: 'Der Nomen-Test', bild: 'detective', text: 'Ist es ein Nomen? Setze der, die oder das davor.\n**der Tisch**: Klingt gut! Tisch ist ein Nomen.\n**der schnell**: Klingt komisch! Schnell ist kein Nomen.' },
    { t: 'frage', item: W('Welches Wort ist ein Nomen?', ['Lampe', 'laufen', 'lustig'], 'Mach den Nomen-Test mit der, die, das.', '**die Lampe**. Das klingt richtig.') },
    { t: 'versuch', titel: 'Alles bekommt ein Namensschild', material: ['12 kleine Zettel', 'ein blauer, ein roter und ein grüner Stift', 'Klebestreifen'], schritte: ['Such zwölf Dinge in deinem Zimmer.', 'Schreibe das Nomen mit Artikel auf: **der** blau, **die** rot, **das** grün.', 'Klebe jeden Zettel an sein Ding.', 'Welche Farbe siehst du am häufigsten?'], frage: 'Woher weißt du, ob es der, die oder das heißt?', antwort: 'Sprich alle drei: der Lampe, **die Lampe**, das Lampe. Nur eines klingt richtig. Bist du unsicher, frag jemanden.' },
    { t: 'text', titel: 'Ein, eine und viele', bild: ['hatching-chick', 'chicken'], text: 'Auch **ein** und **eine** sind Artikel: **ein** Huhn, **eine** Ente.\nEinmal ist die **Einzahl**: ein Huhn.\nMehrmals ist die **Mehrzahl**: viele Hühner.\nImmer schreibst du das Nomen groß.' },
    { t: 'wusste', bild: 'globe-showing-europe-africa', text: 'Fast nirgends auf der Welt schreibt man Nomen groß. In England steht im Satz einfach „dog“. Bei uns bekommt der Hund einen großen Buchstaben!' },
  ],
  ueben: [
    ...s(1,
      gArtikel(),
      A('Verbinde Bild und Nomen.', [[':owl:', 'die Eule'], [':bucket:', 'der Eimer'], [':tent:', 'das Zelt'], [':pear:', 'die Birne']], 'Lies den Artikel mit.', 'die Eule, der Eimer, das Zelt, die Birne.', lies),
      M('Kreuze alle Tiere an.', ['Igel', 'Kuh', 'Spatz'], ['Stuhl', 'Rose', 'Tante'], 'Tiere leben. Aber nicht alles, was lebt, ist ein Tier.', 'Igel, Kuh und Spatz sind Tiere.', lies),
      W('Wie schreibt man das Wort richtig?', ['Blume', 'blume', 'bLume'], 'Nomen tragen einen großen Hut.', '**Blume** ist ein Nomen. Vorne groß!', { bild: 'hibiscus', ...lies }),
      B('Stimmt das?', [['Nomen schreibt man groß.', true], ['Hund ist ein Nomen.', true], ['Schnell ist ein Nomen.', false], ['Der, die und das heißen Artikel.', true]], 'Mach den Nomen-Test.', 'Der schnell? Das klingt komisch. Schnell ist kein Nomen.')),
    ...s(2,
      gWas(2), gNomenFinden(),
      L('Welcher Artikel passt?', '{Der} Mond scheint. {Die} Eule wacht auf. {Das} Kind schläft.', [], 'Sprich jeden Satz mit allen drei Artikeln.', 'Der Mond, die Eule, das Kind.', lies),
      K('Tippe alle Nomen an.', 'Der [Hund] frisst die [Wurst].', 'Nomen sind großgeschrieben. Aber Vorsicht am Satzanfang!', 'Hund und Wurst. **Der** steht nur am Satzanfang groß.', lies)),
    ...s(3,
      gArtikelSort(2),
      GP([['Hund', 'hund', 'der'], ['Lampe', 'lampe', 'die'], ['Buch', 'buch', 'das'], ['Katze', 'katze', 'die'], ['Baum', 'baum', 'der'], ['Auto', 'auto', 'das'], ['Tisch', 'tisch', 'der'], ['Rose', 'rose', 'die']], ([g, k, a]) => E('Hier fehlt der große Hut. Schreibe das Nomen mit Artikel richtig auf.', [`${a} ${g}`, `${a[0].toUpperCase() + a.slice(1)} ${g}`], 'Erst der Artikel, dann das Nomen mit großem Anfang.', `**${a} ${g}**`, { vis: DR(k), lies: true })),
      K('Tippe alle Nomen an.', 'Am [Abend] sitzt die [Katze] auf dem [Sofa] und schnurrt.', 'Suche die großen Buchstaben. Am Satzanfang musst du extra prüfen.', 'der Abend, die Katze, das Sofa. **Am** ist kein Nomen.', lies),
      S('**ein** oder **eine**? Sortiere.', { ein: ['Hund', 'Haus', 'Ball'], eine: ['Katze', 'Blume', 'Tasse'] }, 'Sprich: ein Hund, eine Hund. Was klingt richtig?', 'ein Hund, ein Haus, ein Ball / eine Katze, eine Blume, eine Tasse.'),
      W('In einem Satz ist ein Fehler. In welchem?', ['Der hund bellt.', 'Die Maus piepst.', 'Das Pferd trabt.'], 'Prüfe jedes Nomen: Hat es einen großen Hut?', 'Der **H**und bellt. Hund ist ein Nomen.', lies),
      D('Die Katze jagt den Ball.', 'Zwei Nomen verstecken sich im Satz.', '**Die Katze jagt den Ball.** Katze und Ball sind Nomen.', { f: 'Hör genau zu und schreibe den Satz.' })),
    ...s(1,
      gNomenBild(),
      gEinEine()
    ),
    ...s(2,
      gViele()
    ),
  ],
  probe: [
    P(1, { gen: gArtikel().gen }), P(6, { gen: gArtikelSort(2).gen }), P(8, { gen: gWas(2).gen }), P(2, { gen: gNomenFinden().gen }),
    P(3, M('Kreuze alle Nomen an.', ['Garten', 'Freundin', 'Tulpe'], ['tanzen', 'süß', 'fröhlich'], 'Setze der, die oder das davor.', 'der Garten, die Freundin, die Tulpe.', lies)),
    P(4, L('Welcher Artikel passt?', '{Das} Auto hält. {Die} Ampel ist rot. {Der} Bus wartet auch.', [], 'Sprich leise mit.', 'Das Auto, die Ampel, der Bus.', lies)),
    P(4, K('Tippe alle Nomen an.', 'Im [Garten] wächst ein kleiner [Baum] neben der [Schaukel]. Dort singt ein [Vogel].', 'Prüfe auch die Wörter am Satzanfang.', 'Garten, Baum, Schaukel, Vogel. **Im** und **Dort** stehen nur am Satzanfang groß.', lies)),
    P(2, E('Schreibe das Nomen mit seinem Artikel auf.', ['die Sonne', 'Die Sonne'], 'Heißt es der, die oder das?', '**die Sonne**', { bild: 'sun', sag: 'Sonne. Schreibe das Nomen mit seinem Artikel auf.' })),
    P(2, E('Schreibe das Nomen mit seinem Artikel auf.', ['das Haus', 'Das Haus'], 'Heißt es der, die oder das?', '**das Haus**', { bild: 'house', sag: 'Haus. Schreibe das Nomen mit seinem Artikel auf.' })),
    P(4, B('Stimmt das?', [['Tulpe ist ein Name für eine Pflanze.', true], ['Lehrer ist ein Name für ein Ding.', false], ['Wir **lachen**: Hier schreibt man lachen klein.', true], ['Nomen schreibt man nur am Satzanfang groß.', false]], 'Denk an die vier Schubladen.', 'Nomen sind überall im Satz groß.')),
    P(3, W('In einem Satz ist ein Fehler. In welchem?', ['Oma pflückt eine rose.', 'Der Fisch schwimmt schnell.', 'Das Kind malt ein Bild.'], 'Prüfe jedes Nomen.', 'Oma pflückt eine **R**ose.', lies)),
    P(4, D('Der Igel frisst den Käfer.', 'Zwei Tiere kommen vor. Beide sind Nomen.', '**Der Igel frisst den Käfer.**', { f: 'Hör genau zu und schreibe den Satz.' })),
  ],
};

// ---------------------------------------------------------------- Kleine Geschichten lesen
const g1 = Z('Der Frosch im Stiefel', 'Ben will in den Garten.\nEr zieht seine Stiefel an.\nHuch! Da ist etwas Kaltes am Fuß.\nIm Stiefel sitzt ein Frosch.\nQuak!, sagt der Frosch und hüpft ins Gras.\nBen lacht: Das ist mein Stiefel, nicht dein Haus!');
const g2 = Z('Omas Brille', 'Oma sucht ihre Brille.\nSie schaut unter das Bett.\nSie schaut sogar in den Kühlschrank.\nAli sieht Oma an und kichert.\nDie Brille sitzt auf Omas Kopf!');
const g3 = Z('Der Regenwurm', 'Der Regenwurm lebt in der Erde.\nEr hat keine Beine und keine Augen.\nEr frisst alte Blätter.\nSeine Gänge machen die Erde locker.\nDas ist gut für die Pflanzen.');
const g4 = Z('Der Schatz', 'Nuri und Lina finden eine Karte.\nAuf der Karte ist ein rotes Kreuz.\nDas Kreuz ist bei dem alten Baum.\nSie graben und graben.\nDa! Eine Kiste!\nIn der Kiste liegt ein Zettel: Gut gemacht! Jetzt gibt es Eis.');
const g5 = Z('Trudi und der Hase', 'Die Schnecke Trudi will zum Salat.\nDer Hase lacht: Du bist so langsam!\nDann legt er sich unter einen Busch und schläft ein.\nTrudi kriecht weiter und weiter.\nAls der Hase aufwacht, ist der Salat weg.\nTrudi ist satt und lächelt.');
const g6 = Z('Die Eule', 'Die Eule schläft am Tag.\nIn der Nacht ist sie wach.\nSie fliegt ganz leise.\nMit ihren großen Augen sieht sie auch im Dunkeln gut.\nAm liebsten frisst sie Mäuse.');
const g7 = Z('Wer bin ich?', 'Ich habe vier Beine und ein weiches Fell.\nIn der Nacht jage ich Mäuse.\nIch schnurre, wenn du mich streichelst.\nWasser mag ich gar nicht.');
const g8 = Z('Wer bin ich?', 'Ich habe keine Beine.\nMein Haus trage ich auf dem Rücken.\nIch mag Regen.\nHinter mir glänzt eine nasse Spur.');
const mini = [['Mia hat einen roten Ball. Er rollt unter das Auto.', 'Wo ist der Ball?', 'unter dem Auto', 'im Haus', 'auf dem Baum'], ['Opa backt ein Brot. Es duftet im ganzen Haus.', 'Was backt Opa?', 'ein Brot', 'eine Pizza', 'einen Kuchen'], ['Der Hund hat Durst. Tom gibt ihm Wasser.', 'Wer hat Durst?', 'der Hund', 'Tom', 'die Katze'], ['Es regnet. Amira nimmt den Schirm mit.', 'Was nimmt Amira mit?', 'den Schirm', 'die Tasche', 'den Hut'], ['Die Katze jagt die Maus. Aber die Maus ist schneller.', 'Wer ist schneller?', 'die Maus', 'die Katze', 'der Hund'],
  ['Papa sucht den Schlüssel. Er steckt noch in der Tür.', 'Wo ist der Schlüssel?', 'in der Tür', 'in der Tasche', 'im Auto'], ['Im Nest liegen drei Eier. Bald schlüpfen die Küken.', 'Wie viele Eier sind im Nest?', 'drei', 'zwei', 'vier'], ['Leo hat heute Geburtstag. Er wird sieben.', 'Wie alt wird Leo?', 'sieben', 'sechs', 'acht'], ['Am Himmel ist ein Regenbogen. Emma malt ihn ab.', 'Was malt Emma?', 'einen Regenbogen', 'eine Sonnenblume', 'einen Apfelbaum'], ['Der Bus ist weg. Samira muss laufen.', 'Warum muss Samira laufen?', 'Der Bus ist weg.', 'Sie hat Hunger.', 'Es ist Nacht.']];
const PASST = [['Es hat lange Ohren und frisst gern Karotten.', 'Hase', 'Fisch', 'Vogel', 'Schlange'], ['Damit putzt Ali am Abend die Zähne.', 'Zahnbürste', 'Löffel', 'Schere', 'Hammer'], ['Es regnet. Was nimmt Mia mit?', 'Regenschirm', 'Ball', 'Kuchen', 'Stuhl'], ['Emma hat Durst. Sie trinkt etwas Weißes.', 'Milch', 'Brot', 'Apfel', 'Käse'], ['Papa fährt damit zur Arbeit. Es hat zwei Räder.', 'Fahrrad', 'Auto', 'Bus', 'Schiff'], ['Opa ist müde. Wo legt er sich hin?', 'Bett', 'Tasse', 'Topf', 'Baum'], ['Es ist Nacht. Lina schaut in den Himmel.', 'Mond', 'Sonne', 'Regenbogen', 'Blume'], ['Tom friert am Hals. Was hilft ihm?', 'Schal', 'Hose', 'Schuh', 'Brille'], ['Nuri isst Suppe. Was braucht er dazu?', 'Löffel', 'Schere', 'Stift', 'Buch'], ['Es liegt im Nest. Bald schlüpft ein Küken.', 'Ei', 'Apfel', 'Ball', 'Nuss']];
const gPasst = () => GP(PASST, ([t, ...l]) => W('Lies genau. Welches Bild passt?', l.map(im), 'Lies den Text zweimal. Welches Wort hilft dir?', `Hier passt: **${l[0]}**.`, { vis: { v: 'zitat', text: t }, lies: true }));
const EINW = [['Nele hat ein neues Rad. Es ist grün. Am Lenker ist eine Hupe.', 'Was ist am Lenker?', 'Hupe', 'eine'], ['Tante Olga hat drei Hühner. Jeden Tag legen sie Eier. Heute liegt ein Ball im Nest!', 'Was liegt heute im Nest?', 'Ball', 'ein'], ['Im Zoo schläft der Löwe. Der Affe turnt. Das Kamel kaut Heu.', 'Wer schläft?', 'Löwe', 'der'], ['Im Zoo schläft der Löwe. Der Affe turnt. Das Kamel kaut Heu.', 'Was kaut das Kamel?', 'Heu', 'das'], ['Oma backt einen Kuchen. Mia wiegt das Mehl. Der Hund leckt die Schüssel aus.', 'Wer leckt die Schüssel aus?', 'Hund', 'der'], ['Oma backt einen Kuchen. Mia wiegt das Mehl. Der Hund leckt die Schüssel aus.', 'Wer wiegt das Mehl?', 'Mia', 'die'], ['Emil baut einen Schneemann. Die Nase ist eine Karotte. Am Morgen ist die Nase weg. Im Schnee sind Spuren von einem Hasen.', 'Wer war der Dieb?', 'Hase', 'ein', 'der Hase'], ['Jan und Ida spielen Verstecken. Ida ist hinter dem Sofa. Jan ist im Schrank.', 'Wer ist im Schrank?', 'Jan', 'der'], ['Das Auto ist kaputt. Papa ruft Onkel Kurt an. Onkel Kurt hat Werkzeug dabei.', 'Was ist kaputt?', 'Auto', 'das']];
const gEinWort = () => GP(EINW, ([t, f, w, a, ...m]) => E(f + ' Schreibe das Wort.', [w, ...[a + ' ' + w, ...m].flatMap(z => [z, z[0].toUpperCase() + z.slice(1)])], 'Suche die Stelle im Text. Namen und Dinge schreibst du groß.', `**${w}**: Das verrät dir der Text.`, { vis: { v: 'zitat', text: t }, lies: true }));
const SACH = [['Die Spinne', 'Eine Spinne hat acht Beine. Viele Spinnen bauen ein Netz. Darin fangen sie Fliegen.', [['Eine Spinne hat acht Beine.', true], ['Im Netz fangen sie Fische.', false], ['Viele Spinnen bauen ein Netz.', true]]], ['Der Igel', 'Der Igel hat Stacheln. Hat er Angst, dann rollt er sich ein. Im Winter schläft er lange.', [['Im Winter schläft der Igel.', true], ['Hat er Angst, dann bellt er.', false], ['Der Igel hat Stacheln.', true]]], ['Die Kuh', 'Eine Kuh frisst Gras und Heu. Sie gibt Milch. Ihr Kind heißt Kalb.', [['Das Kind der Kuh heißt Fohlen.', false], ['Eine Kuh frisst Heu.', true], ['Eine Kuh gibt Saft.', false]]], ['Der Apfel', 'Äpfel wachsen am Baum. Im Herbst sind viele reif. Innen sind kleine Kerne.', [['Äpfel wachsen in der Erde.', false], ['Im Herbst sind viele Äpfel reif.', true], ['Innen sind Kerne.', true]]], ['Der Frosch', 'Der Frosch lebt am Teich. Aus seinen Eiern kommen kleine Kaulquappen. Sie haben zuerst keine Beine.', [['Kaulquappen haben zuerst vier Beine.', false], ['Der Frosch lebt am Teich.', true], ['Kaulquappen kommen aus Eiern.', true]]], ['Die Feuerwehr', 'Die Feuerwehr löscht Feuer. Sie rettet auch Katzen vom Baum. Man ruft sie mit 112.', [['Die Feuerwehr löscht Feuer.', true], ['Man ruft sie mit 5.', false], ['Die Feuerwehr rettet auch Tiere.', true]]]];
const gSach = () => GP(SACH, ([u, t, l]) => B('Was stimmt? Lies den Sachtext.', l, 'Suche zu jedem Satz die Stelle im Text.', `Das steht im Text: **${l.find(z => z[1])[0]}**`, { vis: { v: 'zitat', titel: u, text: t }, lies: true }));
const gMini = l => GP(l, m => W(m[1], m.slice(2), 'Lies den Text noch einmal. Die Antwort steht drin.', `**${m[2]}**`, { vis: { v: 'zitat', text: m[0] }, lies: true }));
const x = v => ({ vis: v, lies: true });
const geschichten = {
  id: 'k1-deutsch-lesen-1', kurz: 'Deine ersten echten Geschichten', bild: 'open-book',
  ziele: ['Ich kann kurze Geschichten selbst lesen.', 'Ich kann Fragen zum Text beantworten.', 'Ich weiß, was zuerst und was danach passiert.'],
  lp: ['D1/2 1.1', 'D1/2 1.5', 'D1/2 2.1', 'D1/2 2.2', 'D1/2 2.3', 'D1/2 2.4', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 2.3 Fragen zu Texten beantworten, Überschrift und Bilder nutzen; 2.4 Reihenfolge und Fortgang einer Handlung; 2.1 Geschichte, Gedicht und Sachtext unterscheiden, freie Lesezeit; 1.5 Figuren spielen; 1.1 Gehörtes wiedergeben',
  lernen: [
    { t: 'text', titel: 'Du kannst Geschichten lesen!', bild: 'open-book', text: 'Du kennst jetzt alle Buchstaben.\nDamit gehört dir jede Geschichte der Welt.\nWir fangen mit kleinen an.' },
    { t: 'schritte', titel: 'So liest du wie ein Profi', schritte: [{ text: 'Lies die **Überschrift**. Worum geht es wohl?', bild: 'thinking-face' }, { text: 'Lies Satz für Satz. Am **Punkt** machst du eine kleine Pause.', bild: 'open-book' }, { text: 'Mach dir im Kopf ein **Bild** dazu.', bild: 'thought-balloon' }] },
    { t: 'vis', titel: 'Lies einmal mit', text: 'Lies die Geschichte. Wo ist die Brille?', vis: g2 },
    { t: 'frage', item: W('Wo ist Omas Brille?', ['auf Omas Kopf', 'unter dem Bett', 'im Kühlschrank'], 'Lies den letzten Satz.', 'Die Brille sitzt auf Omas Kopf. Darum kichert Ali!', x(g2)) },
    { t: 'text', titel: 'Die Antwort steht im Text', bild: 'magnifying-glass-tilted-left', text: 'Weißt du eine Antwort nicht?\nRate nicht! Geh zurück in den Text.\n**Suche den Satz**, in dem die Antwort steckt.' },
    { t: 'text', titel: 'Geschichte oder Sachtext?', bild: ['dragon', 'worm'], text: 'Eine **Geschichte** ist oft ausgedacht.\nEin **Sachtext** erklärt dir, wie etwas wirklich ist.\nBeides macht schlau.' },
    { t: 'versuch', titel: 'Fingerpuppen-Theater', material: ['Papier', 'Stift', 'Schere', 'Klebestreifen'], schritte: ['Male Ben und den Frosch klein auf Papier. Schneide sie aus.', 'Klebe jede Figur mit einem Papierring auf einen Finger.', 'Spiele die Geschichte vom Frosch im Stiefel nach.', 'Ben erschrickt! Der Frosch quakt! Gib beiden eine eigene Stimme.'], frage: 'Woran merken die Zuschauer, dass Ben erschrickt?', antwort: 'An deiner **Stimme**: Huch! Und an der **Bewegung**: Ben springt zurück. Frag die Zuschauer, was ihnen gefallen hat.' },
    { t: 'text', titel: 'Deine Lesezeit', bild: 'couch-and-lamp', text: 'Such dir einen gemütlichen Platz.\nHol dir ein Buch, das **dir** gefällt: mit Tieren, mit Piraten oder mit vielen Bildern.\nLies jeden Tag zehn Minuten. Erzähle danach: Was war lustig?' },
    { t: 'wusste', bild: 'worm', text: 'Ein Regenwurm hat keine Augen. Trotzdem merkt er, ob es hell oder dunkel ist. Er spürt das Licht mit der Haut!' },
  ],
  ueben: [
    ...s(1,
      gMini(mini.slice(0, 5)),
      W('Was sitzt im Stiefel?', [':frog:', ':mouse:', ':spider:'], 'Lies den vierten Satz.', 'Im Stiefel sitzt ein **Frosch**.', x(g1)),
      L('Welches Wort fehlt? Schau im Text nach.', 'Ben will in den {Garten}.', ['Keller', 'Wald'], 'Lies den ersten Satz.', 'Im ersten Satz steht: Ben will in den **Garten**.', x(g1)),
      B('Stimmt das? Schau in der Geschichte nach.', [['Ben zieht Stiefel an.', true], ['Der Frosch bellt.', false], ['Ben lacht.', true]], 'Suche jeden Satz im Text.', 'Der Frosch sagt natürlich Quak!', x(g1)),
      V('Quak!, sagt der Frosch.', 'Lies den Satz mit Froschstimme vor.')),
    ...s(2,
      gMini(mini.slice(5)),
      W('Warum kichert Ali?', ['Er sieht die Brille auf Omas Kopf.', 'Er hat Omas Brille im Bett versteckt.', 'Oma erzählt ihm einen lustigen Witz.'], 'Was sieht Ali, aber Oma nicht?', 'Ali sieht die Brille. Oma merkt es nicht!', x(g2)),
      O('Was passiert zuerst, was danach? Ordne.', ['Ben zieht die Stiefel an.', 'Etwas ist kalt am Fuß.', 'Der Frosch hüpft ins Gras.', 'Ben lacht.'], 'Lies die Geschichte noch einmal von vorn.', 'Stiefel an – kalter Fuß – Frosch hüpft – Ben lacht.', x(g1)),
      L('Welche Wörter fehlen?', 'Oma schaut unter das {Bett}. Sie schaut auch in den {Kühlschrank}.', ['Garten', 'Kopf'], 'Schau im Text nach.', 'unter das Bett, in den Kühlschrank.', x(g2)),
      E('Wie heißt der Bub in der Geschichte?', ['Ben'], 'Der Name steht im ersten Satz.', 'Er heißt **Ben**.', x(g1))),
    ...s(3,
      L('Schreibe das Wort aus dem Text ab.', 'Der Regenwurm frisst alte {Blätter}.', null, 'Lies den dritten Satz.', 'Er frisst alte **Blätter**. Beim Abschreiben schaust du genau hin: ä und tt.', x(g3)),
      B('Was stimmt? Lies den Sachtext.', [['Der Regenwurm lebt in der Erde.', true], ['Er hat acht Beine.', false], ['Er hat keine Augen.', true], ['Er schadet den Pflanzen.', false]], 'Prüfe jeden Satz am Text.', 'Der Regenwurm hilft den Pflanzen. Er macht die Erde locker.', x(g3)),
      K('Tippe die drei Wörter an, die sagen, wo der Regenwurm lebt.', 'Der Regenwurm lebt [in] [der] [Erde].', 'Frage: Wo?', '**in der Erde**', lies),
      M('Was macht der Regenwurm? Kreuze alle richtigen Antworten an.', ['Er frisst alte Blätter.', 'Er macht die Erde locker.'], ['Er baut ein Nest.', 'Er singt am Abend.'], 'Zwei Antworten stehen im Text.', 'Er frisst alte Blätter und macht die Erde locker.', x(g3)),
      S('Woher kommt der Satz? Aus einer Geschichte oder aus einem Sachtext?', { Geschichte: ['Der Besen kichert und fliegt davon.', 'Die Maus kocht für den König.'], Sachtext: ['Der Regenwurm lebt in der Erde.', 'Kühe fressen Gras.'] }, 'Stimmt das wirklich? Dann passt es in einen Sachtext.', 'Besen kichern nicht. Das ist ausgedacht. Dass Kühe Gras fressen, stimmt wirklich.', lies),
      W('Lies das Rätsel. Wer spricht da?', [':cat:', ':dog:', ':cow:'], 'Wer schnurrt?', 'Es ist die **Katze**. Nur sie schnurrt.', x(g7)),
      M('Was macht die Katze aus dem Rätsel gern? Kreuze alles an.', ['Mäuse jagen', 'schnurren'], ['ins Wasser springen', 'bellen'], 'Lies das Rätsel noch einmal.', 'Mäuse jagen und schnurren. Wasser mag sie nicht.', x(g7)),
      D('Der Frosch hüpft ins Gras.', 'Zwei Nomen, vorne groß, hinten ein Punkt.', '**Der Frosch hüpft ins Gras.**', { f: 'Hör genau zu und schreibe den Satz.' }),
      A('Wer gehört zu welcher Geschichte?', [['Ben', 'Stiefel'], ['Ali', 'Brille'], ['Regenwurm', 'Erde']], 'Erinnere dich an die drei Texte.', 'Ben und der Stiefel, Ali und Omas Brille, der Regenwurm in der Erde.', lies)),
    ...s(1,
      W('Eine Geschichte heißt: **Der Pinguin im Kühlschrank**. Was erwartest du?', ['Es wird lustig.', 'Ich lerne, wie man Fahrrad fährt.', 'Es ist ein Rezept für Suppe.'], 'Sitzt ein Pinguin wirklich im Kühlschrank?', 'Die **Überschrift** verrät schon viel: Das ist bestimmt eine lustige, ausgedachte Geschichte.', { bild: 'penguin', ...lies })
    ),
    ...s(2,
      H('Paul baut einen Turm aus Bausteinen. Der Turm ist höher als sein Stuhl. Da kommt Kater Rudi. Er will nur einmal schnuppern. Rums! Paul schimpft nicht. Er lacht, denn Rudi sitzt mit einem Baustein auf dem Kopf da.', O('Was passiert der Reihe nach?', ['Paul baut einen Turm.', 'Der Kater schnuppert.', 'Der Turm fällt um.', 'Paul lacht.'], 'Hör noch einmal zu. Was war zuerst da?', 'Turm bauen – schnuppern – rums – lachen.', { bild: 'cat', ...lies })),
      W('Tim hört nachts ein Rascheln in der Küche. Er macht das Licht an. Was passiert wohl als Nächstes?', ['Er sieht, wer da raschelt.', 'Er fährt mit dem Bus ans Meer.', 'Er hat auf einmal Geburtstag.'], 'Was siehst du, wenn das Licht angeht?', 'Das passt zur Geschichte: Licht an, und schon sieht er, wer raschelt. Vielleicht eine Maus?', { bild: 'light-bulb', ...lies })
    ),
    ...s(3,
      A('Das ist ein **Gedicht**. Welche Wörter reimen sich?', [['Schnecke', 'Hecke'], ['Haus', 'aus'], ['Tag', 'mag']], 'Lies die Zeilen laut und klatsche mit.', 'Schnecke – Hecke, Haus – aus, Tag – mag. Mit Reimen klingt es fast wie ein Lied.', { vis: Z('Die Schnecke', 'Unter einer Hecke\nsitzt die kleine Schnecke.\nSie ruht in ihrem Haus\nsich von der Reise aus.\nEs regnet schon den ganzen Tag.\nDas ist es, was sie gerne mag!'), ...lies })
    ),
    ...s(1,
      gPasst()
    ),
    ...s(2,
      gEinWort()
    ),
    ...s(3,
      gSach()
    ),
  ],
  probe: [
    P(2, { gen: gMini(mini).gen }),
    P(2, W('Wer schläft unter dem Busch ein?', [':rabbit:', ':snail:', ':dog:'], 'Lies den dritten Satz.', 'Der **Hase** schläft ein.', x(g5))),
    P(4, B('Stimmt das? Schau in der Geschichte nach.', [['Trudi ist eine Schnecke.', true], ['Trudi will zum Salat.', true], ['Der Hase isst den Salat.', false], ['Trudi ist am Ende satt.', true]], 'Suche jeden Satz im Text.', 'Trudi hat den Salat gefressen, nicht der Hase.', x(g5))),
    P(5, O('Was passiert zuerst, was danach? Ordne.', ['Der Hase lacht über Trudi.', 'Der Hase schläft ein.', 'Trudi kriecht weiter.', 'Der Hase wacht auf.'], 'Lies die Geschichte noch einmal von vorn.', 'Lachen – Einschlafen – Trudi kriecht – Aufwachen.', x(g5))),
    P(3, W('Warum lächelt Trudi am Ende?', ['Sie hat den Salat bekommen.', 'Sie war schneller als ein Hund.', 'Sie hat sehr gut geschlafen.'], 'Was hat Trudi geschafft?', 'Trudi hat nicht aufgegeben. Das hat sich gelohnt!', x(g5))),
    P(2, L('Schreibe das Wort aus dem Text ab.', 'Auf der Karte ist ein rotes {Kreuz}.', null, 'Lies den zweiten Satz.', 'Im zweiten Satz steht: ein rotes **Kreuz**.', x(g4))),
    P(3, L('Schreibe das Wort aus dem Text ab.', 'Das Kreuz ist bei dem alten {Baum}.', null, 'Lies den dritten Satz.', 'Dort, bei dem alten **Baum**, graben Nuri und Lina.', x(g4))),
    P(2, W('Was bekommen Nuri und Lina?', [':ice-cream:', ':birthday-cake:', ':red-apple:'], 'Was steht auf dem Zettel?', 'Auf dem Zettel steht: Jetzt gibt es **Eis**.', x(g4))),
    P(3, L('Welche Wörter fehlen?', 'Nuri und Lina finden eine {Karte}. In der Kiste liegt ein {Zettel}.', ['Baum', 'Stiefel'], 'Schau im Text nach.', 'eine Karte, ein Zettel.', x(g4))),
    P(2, L('Wann ist die Eule wach? Schreibe das Wort.', 'In der {Nacht} ist sie wach.', null, 'Lies den zweiten Satz.', 'In der **Nacht** ist die Eule wach. Am Tag schläft sie.', x(g6))),
    P(3, M('Was stimmt über die Eule? Kreuze alle richtigen Antworten an.', ['Sie fliegt leise.', 'Sie hat große Augen.', 'Sie frisst Mäuse.'], ['Sie schläft in der Nacht.', 'Sie frisst am liebsten Gras.'], 'Prüfe jede Antwort am Text.', 'Leise Flügel, große Augen, Mäuse zum Fressen.', x(g6))),
    P(2, E('Was frisst die Eule am liebsten? Schreibe das Wort.', ['Mäuse', 'Maus', 'die Mäuse'], 'Lies den letzten Satz und schreibe das Wort ab.', 'Am liebsten frisst sie **Mäuse**.', x(g6))),
    P(2, W('Lies das Rätsel. Wer spricht da?', [':snail:', ':hedgehog:', ':frog:'], 'Wer trägt sein Haus herum?', 'Es ist die **Schnecke**.', x(g8))),
    P(3, B('Lies das Rätsel noch einmal. Was stimmt?', [['Das Tier hat keine Beine.', true], ['Das Tier mag Regen.', true], ['Das Haus steht im Wald.', false]], 'Prüfe jeden Satz am Text.', 'Das Haus ist auf dem Rücken!', x(g8))),
    P(4, A('Welche Überschrift passt? Verbinde.', [['Ein Fisch hüpft aus dem Glas.', 'Der freche Fisch'], ['Tim sucht seinen Schuh.', 'Der Schuh ist weg'], ['Der Bär schläft im Winter.', 'Pssst, leise!']], 'Was passiert in jedem Satz?', 'Die Überschrift verrät, worum es geht.', lies)),
    P(4, S('Was kann es wirklich geben? Sortiere.', { 'gibt es wirklich': ['Ein Hund bellt.', 'Es regnet.', 'Oma lacht.'], 'nur im Märchen': ['Ein Frosch wird ein Prinz.', 'Der Besen kann fliegen.', 'Ein Drache kocht Suppe.'] }, 'Hast du das schon einmal gesehen?', 'Fliegende Besen gibt es nur in Geschichten.', lies)),
  ],
};

// ---------------------------------------------------------------- Vokale, Konsonanten, ABC
const VOK = ['A', 'E', 'I', 'O', 'U'];
const gVok = () => GP(ABC.filter(b => !['Y', 'J', 'Q'].includes(b)), b => W('Ist das ein Vokal oder ein Konsonant?', ['ein Vokal', 'ein Konsonant'], 'Die Vokale sind a, e, i, o, u.', VOK.includes(b) ? `**${b}** ist ein Vokal.` : `**${b}** ist ein Konsonant.`, { vis: DR(b), fest: true, r: VOK.includes(b) ? 0 : 1, sag: `${b}. Ist das ein Vokal oder ein Konsonant?` }));
const vLuecke = ['H{u}nd', 'M{o}nd', 'F{i}sch', 'B{a}ll', 'B{e}tt', 'P{i}lz', 'T{o}pf', 'B{u}s', 'N{e}st', 'H{a}nd', 'S{o}nne', 'L{a}mpe', 'B{i}rne', 'G{u}rke', 'G{a}bel'].map(t => { const z = t.match(/\{(.)\}/)[1]; return [t, ['a', 'e', 'i', 'o', 'u'].filter(v => v !== z)]; });
const abcW = ['Affe', 'Ball', 'Clown', 'Dose', 'Ente', 'Fisch', 'Gabel', 'Hund', 'Igel', 'Jacke', 'Katze', 'Lampe', 'Maus', 'Nase', 'Oma', 'Pilz', 'Qualle', 'Rose', 'Sonne', 'Tasse', 'Ufo', 'Vogel', 'Wolke', 'Zebra'];
const gAbcWoerter = n => G(r => { const l = r.sample(abcW, n).sort((a, b) => a.localeCompare(b, 'de')); return O('Ordne die Wörter nach dem ABC.', l, 'Schau nur auf den ersten Buchstaben. Sprich dann das ABC.', `**${l.map(w => w[0]).join(', ')}**: So stehen sie im ABC.`, lies); });
const gErster = () => G(r => { const l = r.sample(abcW, 4).sort((a, b) => a.localeCompare(b, 'de')); return W('Welches Wort kommt im ABC zuerst?', l, 'Vergleiche die ersten Buchstaben.', `**${l[0]}** kommt zuerst.`, lies); });
const satzBild = [['Die Katze schläft.', 'schläft – Katze – die', 'cat', 'Schläft die Katze?'], ['Der Hund bellt.', 'bellt – der – Hund', 'dog', 'Bellt der Hund?'], ['Das Baby lacht.', 'Baby – lacht – das', 'baby', 'Lacht das Baby?'], ['Die Sonne scheint.', 'scheint – Sonne – die', 'sun', 'Scheint die Sonne?'], ['Der Fisch schwimmt.', 'Fisch – schwimmt – der', 'fish', 'Schwimmt der Fisch?'], ['Das Auto hupt.', 'hupt – das – Auto', 'automobile', 'Hupt das Auto?'], ['Der Vogel singt.', 'singt – Vogel – der', 'bird', 'Singt der Vogel?'], ['Die Biene summt.', 'die – summt – Biene', 'honeybee', 'Summt die Biene?']];
const gSatzBild = () => GP(satzBild, ([t, w, b, frage]) => E('Schreibe mit den Wörtern einen Satz.', [t, frage], 'Vorne groß, hinten ein Punkt. Nomen groß.', `**${t}**`, { bild: b, vis: DR(w), streng: true, lies: true }));
const abc = {
  id: 'k1-deutsch-abc-1', kurz: 'Fünf Vokale, viele Konsonanten und das ganze ABC', bild: 'input-latin-letters',
  ziele: ['Ich kenne die Vokale a, e, i, o, u.', 'Ich kann das ABC aufsagen.', 'Ich kann Wörter nach dem ABC ordnen.', 'Ich schreibe eigene kleine Sätze.'],
  lp: ['D1/2 3.2', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 Vokale und Konsonanten unterscheiden, Rolle des Vokals in der Silbe; 4.4 Alphabet zum Nachschlagen nutzen; 3.2 eigene kleine Sätze schreiben',
  lernen: [
    { t: 'text', titel: 'Fünf Buchstaben können singen', bild: 'microphone', text: '**A, E, I, O, U**: Diese Buchstaben kannst du laut und lange singen.\nProbiere es: Aaaa! Oooo!\nSie heißen **Vokale**. Auch Ä, Ö und Ü gehören dazu.' },
    { t: 'text', titel: 'Alle anderen heißen Konsonanten', bild: 'bookmark-tabs', text: '**B, D, F, K, L, M** und viele mehr.\nBei ihnen helfen die Lippen, die Zunge oder die Zähne mit.\nDas sind die **Konsonanten**.' },
    { t: 'schritte', titel: 'Jede Silbe braucht einen Vokal', schritte: [{ text: 'Klatsche: ~To-ma-te~.', bild: 'tomato' }, { text: 'In jeder Silbe steckt ein Vokal: T**o** – m**a** – t**e**.', bild: 'magnifying-glass-tilted-left' }, { text: 'Drei Silben, drei Vokale. Der Vokal ist der König der Silbe!', bild: 'crown' }] },
    { t: 'frage', item: W('Welcher Buchstabe ist ein Vokal?', ['O', 'M', 'T', 'S'], 'Welchen kannst du laut singen?', '**O** ist ein Vokal.', lies) },
    { t: 'text', titel: 'Das ABC hat eine feste Reihe', bild: 'input-latin-uppercase', text: '**A B C D E F G**\n**H I J K L M N**\n**O P Q R S T U**\n**V W X Y Z**\nSo findest du Wörter in jeder Liste.' },
    { t: 'text', titel: 'Wörter nach dem ABC ordnen', bild: ['monkey', 'soccer-ball', 'duck'], text: 'Schau auf den **ersten Buchstaben**.\n**A**ffe, **B**all, **E**nte: A kommt vor B, B kommt vor E.\nSo stehen auch die Wörter in deiner Wörterliste.' },
    { t: 'versuch', titel: 'Die Familien-Liste', material: ['kleine Zettel', 'ein Stift'], schritte: ['Schreibe auf jeden Zettel einen Namen: Familie, Freunde, Kuscheltiere.', 'Kreise den ersten Buchstaben ein.', 'Lege die Zettel nach dem **ABC** untereinander.', 'Zwei Namen fangen gleich an? Dann entscheidet der zweite Buchstabe.'], frage: 'Wer steht ganz oben? Wer ganz unten?', antwort: 'So ordnen auch Lehrkräfte ihre Klassenliste. Wer das ABC kann, findet jeden Namen sofort.' },
    { t: 'text', titel: 'Bild an, Satz dazu', bild: 'pencil', text: 'Such dir ein Bild aus einem Buch aus. Was siehst du?\nSag erst den Satz: **Der Bär fährt Rad.**\nDann schreibst du ihn. Sprich jede Silbe leise mit.\nZum Schluss prüfst du: Vorne groß? Nomen groß? Punkt?' },
    { t: 'wusste', bild: 'boxing-glove', text: 'In diesem Satz steckt das ganze ABC: Zwölf Boxkämpfer jagen Viktor quer über den großen Sylter Deich.' },
  ],
  ueben: [
    ...s(1,
      gVok(), gFehltX(vLuecke),
      K('Tippe alle Vokale an.', 'B [A] K [E] M [I] T [O] S [U]', 'Welche Buchstaben kannst du singen?', 'A, E, I, O, U. Alle fünf gefunden!', lies),
      gAbcReihe(4),
      S('Vokal oder Konsonant? Sortiere.', { Vokale: ['a', 'e', 'o', 'u'], Konsonanten: ['m', 'k', 's', 't'] }, 'Vokale kannst du lange singen.', 'a, e, o, u sind Vokale. m, k, s, t sind Konsonanten.')),
    ...s(2,
      gAbcNachbar(true), gErster(), gAbcWoerter(4),
      E('Wie viele Vokale hat das Wort?', ['4'], 'Lies: Li … mo … na … de.', 'L**i**m**o**n**a**d**e**: vier Silben, vier Vokale.', { num: true, vis: DR('Limonade') }),
      B('Stimmt das?', [['E ist ein Vokal.', true], ['F ist ein Vokal.', false], ['Das ABC endet mit Z.', true], ['In jeder Silbe steckt ein Vokal.', true]], 'Denk an A, E, I, O, U.', 'F ist ein Konsonant. Die Zähne helfen mit.')),
    ...s(3,
      gSatzBild(), gAbcWoerter(5),
      M('Welche Kinder stehen in der Liste vor **Mia**? Kreuze alle an.', ['Anton', 'Ella', 'Karim'], ['Olga', 'Tuan'], 'Welche Buchstaben kommen vor dem M?', 'A, E und K kommen im ABC vor dem M.', lies),
      A('Jedem Wort fehlen die Vokale. Verbinde.', [['H _ s _', 'Hose'], ['K _ n d', 'Kind'], ['B l _ m _', 'Blume'], ['S _ f _', 'Sofa']], 'Vergleiche die Konsonanten.', 'Hose, Kind, Blume, Sofa. Auch ohne Vokale erkennst du sie!', lies),
      L('Zu jedem Bild ein Satz: Welche Wörter passen?', ':dog: Der Hund {frisst}. :flute: Tim {spielt} Flöte. :sun: Die Sonne {scheint}.', ['blüht'], 'Was tut der Hund? Was tut man mit einer Flöte?', 'Der Hund frisst. Tim spielt Flöte. Die Sonne scheint.', lies),
      D('Der Affe hat ein Eis.', 'Vorne groß, hinten ein Punkt. Zwei Nomen!', '**Der Affe hat ein Eis.**', { f: 'Hör genau zu und schreibe den Satz.' })),
  ],
  probe: [
    P(4, { gen: gAbcReihe(6).gen }), P(1, { gen: gAbcNachbar(true).gen }), P(4, { gen: gAbcWoerter(5).gen }), P(3, { gen: gSatzBild().gen }), P(1, { gen: gFehltX(vLuecke).gen }),
    P(5, M('Kreuze alle Vokale an.', ['a', 'e', 'i', 'o', 'u'], ['b', 'n', 'r', 't'], 'Es sind genau fünf.', 'a, e, i, o, u.', lies)),
    P(4, K('Tippe alle Konsonanten an.', '[T] A [L] E [M] U [R] I', 'Alle außer den Vokalen.', 'T, L, M, R.', lies)),
    P(3, W('Lisa sucht das Wort **Pferd** in der Liste. Bei welchem Buchstaben schaut sie nach?', ['P', 'F', 'D', 'V'], 'Wie ist der erste Buchstabe?', 'Pferd steht bei **P**.', lies)),
    P(4, B('Stimmt das?', [['Das ABC beginnt mit A.', true], ['K kommt vor J.', false], ['Das Wort Hut hat einen Vokal.', true], ['S und T stehen nebeneinander.', true]], 'Sprich das ABC leise mit.', '… I, J, K: J kommt vor K.')),
    P(2, E('Wie viele Vokale hat das Wort?', ['3'], 'Zähle die Silben. In jeder steckt ein Vokal.', 'B**a**n**a**n**e**: drei Vokale.', { num: true, vis: DR('Banane') })),
    P(3, L('Der Drache hat Buchstaben gefressen. Welche Vokale fehlen?', 'Der Ig{e}l tr{i}nkt W{a}sser.', ['o', 'u'], 'Lies den Satz und probiere.', 'Der Igel trinkt Wasser.', lies)),
    P(4, S('Kommt das Wort im ABC vor **M** oder nach **M**?', { 'vor M': ['Apfel', 'Dose', 'Hund'], 'nach M': ['Rose', 'Tasse', 'Zelt'] }, 'Sprich das ABC bis zum M. Welche Wörter waren schon dran?', 'A, D, H kommen vor M. R, T, Z kommen danach.', lies)),
    P(3, D('Die Oma malt ein Bild.', 'Zwei Nomen, ein großer Anfang, ein Punkt.', '**Die Oma malt ein Bild.**', { f: 'Hör genau zu und schreibe den Satz.' })),
  ],
};

export default [nomen, geschichten, abc];
