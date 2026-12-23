// Deutsch Klasse 2, Teil A: ABC, Nomen, Umlaute, Verben
import { H, T, W, M, B, E, L, A, O, S, K, D, V, Z, DR, lies, s, P, G, GP, ABC, gAbcReihe, gAbcNachbar } from './_k12-deutsch-hilfen.js';
const satzD = { f: 'Hör genau zu und schreibe den Satz.' };
const gDSatz = liste => GP(liste, ([t, e]) => D(t, 'Höre den ganzen Satz. Sprich ihn dann Wort für Wort leise mit.', e, satzD));

// ---------------------------------------------------------------- ABC, Vokale, Konsonanten
const zweite = [['Hand', 'Herz', 'Himmel', 'Hose', 'Hund'], ['Baum', 'Berg', 'Birne', 'Boot', 'Buch'], ['Mantel', 'Messer', 'Milch', 'Mond', 'Mund'], ['Tafel', 'Teller', 'Tisch', 'Tor', 'Tulpe'], ['Salat', 'Seife', 'Silber', 'Sofa', 'Suppe'], ['Garten', 'Geld', 'Gitarre', 'Gold', 'Gurke'], ['Kamel', 'Kerze', 'Kind', 'Koffer', 'Kuchen'], ['Wagen', 'Wecker', 'Winter', 'Wolke', 'Wunder'], ['Fahne', 'Feder', 'Fisch', 'Foto', 'Futter'], ['Lampe', 'Leiter', 'Licht', 'Loch', 'Luft'], ['Radio', 'Regen', 'Ring', 'Rose', 'Ruder']];
const erste = ['Ampel', 'Biene', 'Chor', 'Dach', 'Esel', 'Freund', 'Geige', 'Heft', 'Insel', 'Jahr', 'Kissen', 'Lied', 'Mutter', 'Nuss', 'Ohr', 'Pferd', 'Quark', 'Regal', 'Schule', 'Tafel', 'Uhr', 'Vase', 'Wiese', 'Zahn'];
const nachAbc = l => [...l].sort((a, b) => a.localeCompare(b, 'de'));
const gOrdnen1 = n => G(r => { const l = nachAbc(r.sample(erste, n)); return O('Ordne die Wörter nach dem ABC.', l, 'Schau auf den ersten Buchstaben. Sprich dann leise das ABC.', `**${l.map(w => w[0]).join(', ')}**: So stehen die Anfangsbuchstaben im ABC.`); });
const gOrdnen2 = n => G(r => { const l = nachAbc(r.sample(r.pick(zweite), n)); return O('Alle Wörter beginnen gleich. Ordne sie nach dem **zweiten** Buchstaben.', l, 'Decke den ersten Buchstaben zu. Jetzt ordne wie immer.', `Die zweiten Buchstaben sind **${l.map(w => w[1]).join(', ')}**.`); });
const gSeite = () => G(r => { const g = r.pick(zweite), a = zweite.filter(l => l !== g); return W(`Oben auf der Seite im Wörterbuch steht: **${g[0]} – ${g[4]}**. Welches Wort findest du auf dieser Seite?`, [r.pick(g.slice(1, 4)), ...r.sample(a, 3).map(l => r.pick(l))], 'Oben stehen das erste und das letzte Wort der Seite.', `Die Seite geht von ${g[0]} bis ${g[4]}. Alle Wörter dort beginnen mit **${g[0][0]}**.`); });
const gCode = () => GP(['HASE', 'IGEL', 'BALL', 'AFFE', 'EIS', 'DACH', 'FEE', 'KIND', 'HAI', 'GELB', 'ABEND', 'FELD'], w => E(`Geheimschrift! A ist 1, B ist 2, C ist 3 … Welches Wort heißt **${[...w].map(c => ABC.indexOf(c) + 1).join(' – ')}**?`, [w, w[0] + w.slice(1).toLowerCase(), w.toLowerCase()], 'Schreibe dir das ABC auf und nummeriere die Buchstaben.', `Das Wort heißt **${w}**.`, { gross: false }));
const abc2 = {
  id: 'k2-deutsch-abc-2', kurz: 'Mit dem ABC findest du jedes Wort', bild: 'input-latin-letters',
  ziele: ['Ich kann das ABC auswendig.', 'Ich kann Vokale, Konsonanten, Umlaute und Zwielaute unterscheiden.', 'Ich kann Wörter nach dem ABC ordnen und nachschlagen.'],
  lp: ['D1/2 2.1', 'D1/2 2.3', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 Vokale und Konsonanten unterscheiden; 4.4 Vokal als Silbenkern, Alphabet beim Nachschlagen nutzen; 2.1 Ordnung in der Bücherei; 2.3 im Kinderlexikon suchen',
  lernen: [
    { t: 'text', titel: 'Wozu ist das ABC gut?', bild: 'books', text: 'Stell dir ein Lexikon vor, in dem alle Wörter durcheinanderliegen. Du würdest nie etwas finden!\nDarum stehen Wörter immer in derselben Reihe: **A B C D E F G H I J K L M N O P Q R S T U V W X Y Z**.' },
    { t: 'text', titel: 'Wer kann allein klingen?', bild: 'microphone', text: '**Vokale** klingen ganz von allein: **a, e, i, o, u** und auch **ä, ö, ü**.\nAlle anderen Buchstaben heißen **Konsonanten**. Sprich ein B oder K: Es klingt immer ein kleiner Vokal mit!', merke: 'Vokale: a, e, i, o, u und ä, ö, ü. Alle anderen Buchstaben sind Konsonanten.' },
    { t: 'text', titel: 'Umlaute und Zwielaute', bild: ['bear', 'owl', 'house'], text: '**Umlaute** tragen zwei Punkte: **ä, ö, ü**.\n**Zwielaute** sind zwei Vokale, die zusammenkleben: **au, ei, eu, äu**.\nLöwe hat einen Umlaut, Haus hat einen Zwielaut.' },
    { t: 'schritte', titel: 'Wenn der erste Buchstabe gleich ist', schritte: [{ text: 'Hund, Hand, Hose: Alle beginnen mit H. Und jetzt?', bild: 'thinking-face' }, { text: 'Schau auf den **zweiten** Buchstaben: H**u**nd, H**a**nd, H**o**se.', bild: 'magnifying-glass-tilted-left' }, { text: 'a kommt vor o, o kommt vor u. Also: **Hand, Hose, Hund**.', bild: 'check-mark' }] },
    { t: 'schritte', titel: 'So schlägst du ein Wort nach', schritte: [{ text: 'Du suchst **Mütze**. Schlage bei **M** auf.', bild: 'open-book' }, { text: 'Schau auf den zweiten Buchstaben. Das **ü** steht dort, wo auch **u** steht.', bild: 'magnifying-glass-tilted-left' }, { text: 'Fahre mit dem Finger die Spalte hinunter. Gefunden!', bild: 'index-pointing-up' }] },
    { t: 'frage', item: W('Welches Wort steht im Wörterbuch zuerst?', ['Birne', 'Buch', 'Boot'], 'Alle beginnen mit B. Schau auf den zweiten Buchstaben.', 'i kommt vor o und u. Also steht **Birne** zuerst.') },
    { t: 'frage', item: M('Kreuze alle Umlaute an.', ['ä', 'ö', 'ü'], ['a', 'ei', 'z'], 'Sie haben etwas auf dem Kopf.', 'ä, ö und ü sind Umlaute.') },
    { t: 'versuch', titel: 'Deine eigene Bücherei', material: ['5 bis 10 Bücher', 'kleine Klebezettel'], schritte: ['Schau auf jedem Buch: Wer hat es geschrieben? Wichtig ist der **Nachname**.', 'Klebe einen Zettel mit dem ersten Buchstaben auf den Buchrücken.', 'Stelle die Bücher nach dem ABC ins Regal.'], frage: 'Und wo stellst du das Buch über Dinosaurier hin?', antwort: 'In der Bücherei stehen **Geschichten** oft nach dem ABC der Nachnamen. **Sachbücher** stehen nach dem Thema zusammen: Tiere, Weltall, Fußball. Die Aufkleber zeigen dir den Weg.' },
    { t: 'wusste', bild: 'classical-building', text: 'Das Wort Alphabet kommt aus Griechenland. Dort heißen die ersten beiden Buchstaben **Alpha** und **Beta**. Alphabet bedeutet also einfach: ABC!' },
  ],
  ueben: [
    ...s(1,
      gAbcNachbar(true), gOrdnen1(4),
      S('Vokal oder Konsonant? Sortiere.', { Vokale: ['a', 'e', 'i', 'o', 'u'], Konsonanten: ['b', 'g', 'l', 'n', 'z'] }, 'Vokale kannst du laut singen.', 'a, e, i, o, u: Mehr einfache Vokale gibt es nicht.'),
      K('Tippe alle Wörter mit einem Umlaut an.', '[Löwe] Haus [Käse] Hund [Tür] Baum [Flöte]', 'Suche die zwei Punkte.', 'Löwe, Käse, Tür, Flöte.'),
      B('Stimmt das?', [['Das ABC hat 26 Buchstaben.', true], ['O ist ein Konsonant.', false], ['Nach dem M kommt das N.', true], ['Das ABC beginnt mit E.', false]], 'Zähle am ABC mit den Fingern mit.', '26 Buchstaben von A bis Z. Dazu kommen noch ä, ö, ü und ß.'),
      L('Der Bücherwurm hat Vokale gefressen. Setze sie ein.', 'Der W{u}rm fr{i}sst das B{u}ch.', ['o'], 'Lies laut und probiere.', 'Der Wurm frisst das Buch. Kein Wunder bei einem Bücherwurm!')),
    ...s(2,
      gOrdnen2(3), gCode(),
      A('In jedem Wort steckt ein Zwielaut. Verbinde.', [['Leiter', 'ei'], ['Baum', 'au'], ['Eule', 'eu'], ['Häuser', 'äu']], 'Lies langsam. Welche zwei Vokale kleben zusammen?', 'L**ei**ter, B**au**m, **Eu**le, H**äu**ser.'),
      K('In jeder Silbe klingt ein Vokal. Tippe alle Vokale in KROKODIL an.', 'K R [O] K [O] D [I] L', 'Klatsche: Kro-ko-dil. Welcher Buchstabe klingt in jeder Silbe am lautesten?', '~Kro-ko-dil~: drei Vokale, also drei Silben. Der Vokal ist das Herz jeder Silbe.', { bild: 'crocodile' }),
      W('Paul sucht das Wort **Kürbis**. Wo schaut er nach?', ['bei K, dort wo auch Ku steht', 'ganz am Ende nach Z', 'bei Ü'], 'Der erste Buchstabe zählt. Und ü steht dort, wo u steht.', 'Kürbis steht bei **K**, zwischen den Wörtern mit Ku.'),
      S('Sortiere die Laute.', { Umlaute: ['ä', 'ö', 'ü'], Zwielaute: ['au', 'ei', 'eu'], 'einfache Vokale': ['a', 'i', 'o'] }, 'Umlaute haben Punkte. Zwielaute bestehen aus zwei Vokalen.', 'ä, ö, ü / au, ei, eu / a, i, o.')),
    ...s(3,
      gOrdnen2(5), gSeite(),
      O('Die Lehrerin ruft die Kinder nach dem ABC auf. Ordne die Namen.', ['Anna', 'Emre', 'Jakob', 'Mila', 'Samuel', 'Zoe'], 'Schau auf den ersten Buchstaben.', 'A, E, J, M, S, Z.'),
      E('Alle Vokale sind weg! Welches Tier ist das: **K r _ k _ d _ l**?', ['Krokodil', 'das Krokodil', 'ein Krokodil'], 'Es ist grün und hat viele Zähne.', '**Krokodil**: Die Konsonanten verraten das Wort.'),
      M('Welche Wörter stehen im Wörterbuch **zwischen** Hase und Käfer? Kreuze alle an.', ['Igel', 'Jacke', 'Hut'], ['Fisch', 'Maus'], 'Prüfe: Kommt es nach Hase? Kommt es vor Käfer?', 'Hut kommt nach Hase, denn u kommt nach a. Igel und Jacke kommen vor K.'),
      W('Welche Reihe ist richtig geordnet?', ['Nadel, Nest, Nuss', 'Nest, Nadel, Nuss', 'Nuss, Nest, Nadel', 'Nadel, Nuss, Nest'], 'Schau auf den zweiten Buchstaben.', 'a, e, u: **Nadel, Nest, Nuss**.')),
    ...s(1,
      W('Lena sucht ein Buch über Haie. Wo schaut sie in der Bücherei?', ['bei den Sachbüchern über Tiere', 'bei den Märchen', 'bei den Kochbüchern'], 'Will sie eine erfundene Geschichte oder echtes Wissen?', 'Sachbücher stehen nach dem **Thema** zusammen. Haie sind Tiere.', { bild: 'shark' })
    ),
    ...s(2,
      O('In der Bücherei stehen Geschichten nach dem **Nachnamen**. Ordne die Bücher.', ['Pia Bauer', 'Ali Demir', 'Tom Fuchs', 'Eva Winter'], 'Decke den Vornamen zu. Welcher Buchstabe kommt zuerst?', '**B**auer, **D**emir, **F**uchs, **W**inter. Der Vorname zählt hier nicht.', { bild: 'books' })
    ),
    ...s(3,
      E('Du willst im Kinderlexikon wissen: Wie alt wird ein Wal? Bei welchem Buchstaben schlägst du auf?', ['W', 'w', 'bei W', 'Bei W', 'Wal', 'der Wal', 'W wie Wal', 'bei W wie Wal', 'Bei W wie Wal', 'beim W', 'Beim W'], 'Worum geht es? Suche das wichtigste Nomen.', 'Das wichtige Wort ist **Wal**. Also schlägst du bei **W** wie Wal auf, nicht bei A wie alt.', { bild: 'spouting-whale' })
    ),
  ],
  probe: [
    P(5, { gen: gOrdnen1(5).gen }), P(5, { gen: gOrdnen2(4).gen }), P(1, { gen: gAbcNachbar(true).gen }), P(2, { gen: gSeite().gen }),
    P(5, M('Kreuze alle Vokale an.', ['a', 'e', 'i', 'o', 'u'], ['d', 'h', 'r', 's'], 'Es sind fünf.', 'a, e, i, o, u.')),
    P(4, S('Umlaut oder Zwielaut? Sortiere die Wörter.', { 'mit Umlaut': ['Bär', 'grün', 'schön'], 'mit Zwielaut': ['Maus', 'klein', 'Freund'] }, 'Welcher Laut steckt in der Mitte?', 'Bär, grün, schön / Maus, klein, Freund.')),
    P(4, B('Stimmt das?', [['P kommt im ABC vor Q.', true], ['Das Wort Hof hat zwei Vokale.', false], ['Im Wörterbuch steht Fisch vor Fuchs.', true], ['Ei ist ein Zwielaut.', true]], 'Prüfe jeden Satz einzeln.', 'Hof hat nur einen Vokal: das o.')),
    P(3, O('Ordne die Tiere so, wie sie im Wörterbuch stehen.', ['Maus', 'Meise', 'Möwe', 'Mücke'], 'Achte auf den zweiten Buchstaben. ö steht bei o, ü steht bei u.', 'a, e, ö, ü: Maus, Meise, Möwe, Mücke.')),
    P(3, K('Tippe alle Konsonanten im Wort **S A L A M I** an.', '[S] A [L] A [M] I', 'Alles, was kein Vokal ist.', 'S, L, M sind Konsonanten.')),
    P(2, E('Welcher Buchstabe steht im ABC genau zwischen **S** und **U**?', ['T', 't'], 'Sprich leise: … R, S, …', 'S, **T**, U.')),
    P(3, L('Setze die fehlenden Vokale ein.', 'Die K{a}tze sch{e}nkt der M{u}tter eine Blume.', ['i', 'o'], 'Lies den Satz laut.', 'Die Katze schenkt der Mutter eine Blume.')),
    P(3, W('Mia sagt: „Jede Silbe braucht einen Vokal.“ Welches Wort beweist das mit vier Silben?', ['Limonade', 'Schneemann', 'Banane', 'Strumpf'], 'Klatsche jedes Wort.', '~Li-mo-na-de~: i, o, a, e. Vier Silben, vier Vokale.')),
    P(3, A('Wo suchst du im Kinderlexikon? Verbinde Frage und Buchstabe.', [['Was frisst ein Igel?', 'I'], ['Wie heiß ist die Sonne?', 'S'], ['Wer baute die erste Rakete?', 'R']], 'Suche das wichtigste Nomen in der Frage.', '**I**gel, **S**onne, **R**akete: Nach diesem Wort schlägst du nach.')),
  ],
};

// ---------------------------------------------------------------- Nomen: Einzahl und Mehrzahl
const PL = `der Hund Hunde|die Katze Katzen|das Kind Kinder|das Auto Autos|der Tisch Tische|die Blume Blumen|das Ei Eier|der Stern Sterne|die Tür Türen|das Bild Bilder|der Fisch Fische|die Biene Bienen|das Sofa Sofas|die Schwester Schwestern|das Pferd Pferde|der Freund Freunde|die Lampe Lampen|der Stein Steine|das Kleid Kleider|das Licht Lichter|der Brief Briefe|die Uhr Uhren|das Schiff Schiffe|das Jahr Jahre|die Zahl Zahlen|das Tier Tiere|der Stift Stifte|das Heft Hefte|die Straße Straßen|das Baby Babys|das Brot Brote|die Nase Nasen|die Schere Scheren|der Weg Wege|der Tag Tage|die Frau Frauen|das Zebra Zebras|die Wiese Wiesen|das Buch Bücher|der Hut Hüte|der Vogel Vögel|der Topf Töpfe|die Kuh Kühe|der Fuß Füße|der Bub Buben|die Schule Schulen|das Spiel Spiele|das Radio Radios|das Lied Lieder|der Schuh Schuhe`.split('|').map(z => z.split(' '));
const EIN = { der: 'ein', die: 'eine', das: 'ein' };
const gMehr = () => GP(PL, ([a, e, m]) => E(`${EIN[a]} ${e}, viele …? Schreibe die Mehrzahl.`, [m, 'die ' + m, 'viele ' + m], 'Sprich laut: eins, zwei, viele … Nomen schreibst du groß.', `${EIN[a]} ${e}, viele **${m}**.`));
const gEinz = () => GP(PL, ([a, e, m]) => E(`Schreibe die Einzahl mit Artikel: **die ${m}**`, [`${a} ${e}`, `${a[0].toUpperCase()}${a.slice(1)} ${e}`], 'Stell dir nur ein Stück davon vor. Heißt es der, die oder das?', `die ${m} – **${a} ${e}**`));
const gUnbest = () => GP(PL, ([a, e]) => W(`Du kennst das Ding noch nicht. Aus **${a} ${e}** wird …`, [`${EIN[a]} ${e}`, `${a === 'die' ? 'ein' : 'eine'} ${e}`, `einer ${e}`], 'Zu der und das passt ein. Zu die passt eine.', `${a} ${e} – **${EIN[a]} ${e}**. Zu **${a}** gehört **${EIN[a]}**.`));
const MW = [['das Kind', 'die Kinder', 'die Kinds', 'die Kinde'], ['der Hund', 'die Hunde', 'die Hunds', 'die Hünde'], ['die Katze', 'die Katzen', 'die Katzes', 'die Kätze'], ['das Auto', 'die Autos', 'die Autoen', 'die Autoe'], ['die Blume', 'die Blumen', 'die Blumes', 'die Blümer'], ['das Ei', 'die Eier', 'die Eis', 'die Eien'], ['der Stern', 'die Sterne', 'die Sterns', 'die Sterner'], ['das Bild', 'die Bilder', 'die Bilds', 'die Bilde'],
  ['die Biene', 'die Bienen', 'die Bienes', 'die Biener'], ['das Buch', 'die Bücher', 'die Buchs', 'die Büche'], ['der Vogel', 'die Vögel', 'die Vogels', 'die Vogeln'], ['die Kuh', 'die Kühe', 'die Kuhs', 'die Kuhen'], ['der Zahn', 'die Zähne', 'die Zahns', 'die Zahnen'], ['die Uhr', 'die Uhren', 'die Uhrs', 'die Ühre'], ['der Tisch', 'die Tische', 'die Tischs', 'die Tischer']];
const endung = { '-e': ['Hund', 'Tisch', 'Stern', 'Fisch', 'Pferd', 'Brief', 'Heft', 'Tier'], '-n / -en': ['Katze', 'Blume', 'Biene', 'Tür', 'Uhr', 'Zahl', 'Lampe', 'Frau'], '-er': ['Kind', 'Bild', 'Ei', 'Kleid', 'Licht', 'Lied'], '-s': ['Auto', 'Sofa', 'Zebra', 'Radio', 'Baby', 'Oma'] };
const nomen2 = {
  id: 'k2-deutsch-nomen-2', kurz: 'Ein Hund, viele Hunde: Nomen in Einzahl und Mehrzahl', bild: 'dog',
  ziele: ['Ich erkenne Nomen und schreibe sie groß.', 'Ich setze die Artikel der, die, das und ein, eine richtig.', 'Ich kann die Einzahl und die Mehrzahl bilden.'],
  lp: ['D1/2 1.2', 'D1/2 4.2', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 Nomen und Artikel bestimmen (Mehrzahl bilden, Artikel davorstellen); 4.4 Strategien zum Erkennen von Nomen, Großschreibung; 4.2 und 1.2 Dialekt, andere Sprachen und Schriften vergleichen',
  lernen: [
    { t: 'text', titel: 'Nomen: Namen für alles', bild: ['girl', 'cat', 'sunflower', 'backpack'], text: '**Nomen** sind Namen für Menschen, Tiere, Pflanzen und Dinge: das Mädchen, die Katze, die Sonnenblume, der Rucksack.\nManche Nomen kann man nicht anfassen: die Freude, der Traum.', merke: 'Nomen schreibt man immer groß.' },
    { t: 'text', titel: 'ein Hund – der Hund', bild: 'dog', text: '„Da ist **ein** Hund.“ Irgendein Hund, du kennst ihn noch nicht.\n„**Der** Hund bellt.“ Jetzt meinst du genau diesen.\n**der, die, das, ein, eine** sind **Artikel**. Sie begleiten ein Nomen.', merke: 'der und das – ein. die – eine.' },
    { t: 'vis', titel: 'Eins oder viele?', text: 'Ein Stern: Das ist die **Einzahl**.\nViele Sterne: Das ist die **Mehrzahl**.', vis: { v: 'bilder', n: 6, bild: 'star' } },
    { t: 'text', titel: 'Die Mehrzahl verändert das Wort', bild: ['egg', 'automobile', 'cow'], text: 'Mal kommt etwas hinten dazu: Ei – Ei**er**, Auto – Auto**s**, Tisch – Tisch**e**.\nMal bekommt das Wort Punkte: K**u**h – K**ü**he.\nIn der Mehrzahl heißt der Artikel immer **die**.', merke: 'Mehrzahl: Der Artikel ist immer die.' },
    { t: 'text', titel: 'Faule Nomen', bild: 'spoon', text: 'Manche Nomen sind zu faul, um sich zu ändern:\nein Löffel – viele Löffel, ein Igel – viele Igel.\nNur am Artikel merkst du den Unterschied: **der** Igel, **die** Igel.' },
    { t: 'frage', item: W('Was ist die Mehrzahl von **das Kind**?', ['die Kinder', 'die Kinds', 'das Kinder', 'die Kinden'], 'Sprich: ein Kind, viele …', 'das Kind – **die Kinder**.') },
    { t: 'frage', item: S('Einzahl oder Mehrzahl?', { Einzahl: ['der Baum', 'das Buch', 'die Maus'], Mehrzahl: ['die Autos', 'die Tische', 'die Blumen'] }, 'Eins oder viele?', 'Die Maus ist nur eine. Der Artikel die kann auch in der Einzahl stehen.') },
    { t: 'text', titel: 'Ein Ding, viele Namen', bild: 'bread', text: 'Beim Bäcker sagst du **Semmel**, **Brötchen** oder **Weckla**. Das hängt davon ab, wo du wohnst. So eine Sprache heißt **Dialekt**. Auch der Satz ist oft anders: „Kommst mit?“ statt „Kommst du mit?“\nIn anderen Ländern klingt es wieder anders. Manche haben sogar andere Buchstaben: Auf Russisch schreibt man Mama so: **мама**.\nWelche Sprachen kennst du?' },
    { t: 'wusste', bild: 'people-hugging', text: 'Manche Nomen gibt es nur in der Mehrzahl: die **Eltern**, die **Ferien**, die **Leute**. Eine „Ferie“ hat noch niemand gehabt!' },
  ],
  ueben: [
    ...s(1,
      gUnbest(),
      GP(MW, l => W(`Was ist die Mehrzahl von **${l[0]}**?`, l.slice(1), 'Sprich laut: eins, zwei, viele …', `${l[0]} – **${l[1]}**`)),
      K('Tippe alle Nomen an.', 'Die [Oma] kauft [Äpfel] und eine [Melone].', 'Kannst du der, die oder das davorsetzen?', 'die Oma, die Äpfel, die Melone.'),
      B('Stimmt das?', [['Nomen schreibt man groß.', true], ['Zu die Katze passt auch eine Katze.', true], ['Viele Hunde: Das ist die Einzahl.', false], ['In der Mehrzahl heißt der Artikel immer die.', true]], 'Einzahl heißt: nur eins.', 'Viele Hunde: Das ist die Mehrzahl.')),
    ...s(2,
      gMehr(),
      G(r => S('Wie endet die Mehrzahl? Sortiere.', Object.fromEntries(Object.entries(endung).map(([k, l]) => [k, r.sample(l, 2)])), 'Sprich zu jedem Wort die Mehrzahl: ein Hund, viele Hunde …', 'Die Mehrzahl hat viele Endungen: Hunde, Katzen, Kinder, Autos.')),
      L('Setze **ein** oder **eine** ein.', 'In der Schachtel sind {eine} Schere, {ein} Stift und {eine} Lupe.', [], 'die Schere, der Stift, die Lupe', 'die Schere – eine, der Stift – ein, die Lupe – eine.'),
      M('Diese Nomen sehen in Einzahl und Mehrzahl gleich aus. Kreuze alle an.', ['Igel', 'Fenster', 'Teller'], ['Hund', 'Blume'], 'Sprich: ein Igel, viele …', 'ein Igel – viele Igel, ein Fenster – viele Fenster, ein Teller – viele Teller.')),
    ...s(3,
      gEinz(),
      E('Der kleine Drache schreibt: „Ich habe drei **Vogels** gesehen.“ Wie heißt es richtig?', ['Vögel', 'drei Vögel', 'die Vögel', 'Ich habe drei Vögel gesehen.'], 'Hier kommt kein s dazu, sondern zwei Punkte.', 'ein Vogel, drei **Vögel**.'),
      K('Tippe alle Nomen an. Es sind fünf.', 'Im [Traum] fliegt ein [Bub] mit einem [Drachen] über die [Stadt] und lacht vor [Freude].', 'Auch Dinge, die man nicht anfassen kann, sind Nomen.', 'der Traum, der Bub, der Drachen, die Stadt, die Freude.'),
      M('Welche Nomen gibt es nur in der Mehrzahl? Kreuze alle an.', ['Eltern', 'Ferien', 'Leute'], ['Kinder', 'Schuhe'], 'Probiere, die Einzahl zu bilden.', 'Kinder – das Kind, Schuhe – der Schuh. Bei Eltern, Ferien und Leuten geht das nicht.'),
      L('Setze die Nomen in der Mehrzahl ein. Schreibe selbst.', 'Auf dem Bauernhof leben zwei {Pferde} (Pferd), drei {Kühe} (Kuh) und viele {Katzen} (Katze).', null, 'Achte auf Endung und Punkte.', 'Pferde, Kühe, Katzen.'),
      gDSatz([['Der Hund jagt die Katzen.', 'Zwei Nomen: **Hund** und **Katzen**.'], ['Die Kinder malen Bilder.', 'Zwei Nomen: **Kinder** und **Bilder**.'], ['Im Garten blühen Blumen.', 'Zwei Nomen: **Garten** und **Blumen**.'], ['Meine Schwester hat zwei Hefte.', 'Zwei Nomen: **Schwester** und **Hefte**.']])),
    ...s(3,
      K('Der kleine Drache schreibt alle Nomen klein. Prüfe mit dem Artikel und tippe die **Nomen** an.', 'Im [garten] steht ein alter [baum]. Dort baut eine [amsel] ihr [nest].', 'Wo kannst du der, die oder das davorsetzen?', 'der **G**arten, der **B**aum, die **A**msel, das **N**est. Der Artikel beweist: Nomen, also groß!', { bild: 'dragon-face' }),
      L('Artikel-Trick im Satz: Setze **der**, **die** oder **das** ein. Was steht direkt danach oder kurz danach? Ein Nomen!', '{Die} kleine Maus klaut {das} Brot. {Der} Kater sieht zu.', [], 'die Maus, das Brot, der Kater: Lies laut.', 'Auch wenn ein Adjektiv dazwischensteht, gehört der Artikel zum Nomen: **die** kleine **Maus**.')
    ),
    ...s(2,
      A('Dialekt und Standardsprache: Welche Wörter bedeuten dasselbe?', [['die Semmel', 'das Brötchen'], ['der Bub', 'der Junge'], ['die Erdäpfel', 'die Kartoffeln'], ['die Gaudi', 'der Spaß']], 'Frag Oma oder Opa! Oder sprich das Wort laut.', 'Im Dialekt redest du mit Familie und Freunden. In der Zeitung und in Büchern steht die Standardsprache, damit es alle verstehen.', { bild: 'speech-balloon' })
    ),
    ...s(3,
      A('So grüßt man sich in anderen Sprachen. Verbinde.', [['Hello!', 'Englisch'], ['Merhaba!', 'Türkisch'], ['Ciao!', 'Italienisch'], ['Grüß Gott!', 'Deutsch in Bayern']], 'Lies die Grüße laut. Welchen hast du schon gehört?', 'Alle heißen ungefähr dasselbe: Schön, dass du da bist! Frag in deiner Klasse nach noch mehr Grüßen.', { bild: 'waving-hand' })
    ),
    ...s(1,
      G(r => { const l = r.sample(PL.filter(p => p[0] === 'der'), 2), m = r.sample(PL.filter(p => p[0] === 'die'), 2), n = r.sample(PL.filter(p => p[0] === 'das'), 2); return S('Welcher Artikel gehört zum Nomen? Sortiere.', { der: l.map(p => p[1]), die: m.map(p => p[1]), das: n.map(p => p[1]) }, 'Sprich jedes Wort mit der, die und das.', [...l, ...m, ...n].map(p => `${p[0]} **${p[1]}**`).join(', ') + '.'); })
    ),
    ...s(2,
      G(r => { const [a, e, m] = r.pick(PL.filter(p => p[1] !== p[2])); return E(`**${m}**: Das ist die Mehrzahl. Schreibe das Nomen in der Einzahl.`, [e, a + ' ' + e, (a === 'die' ? 'eine ' : 'ein ') + e, a[0].toUpperCase() + a.slice(1) + ' ' + e, (a === 'die' ? 'Eine ' : 'Ein ') + e], 'Sprich: viele … und eins davon?', `viele ${m} – ${a} **${e}**`); })
    ),
    ...s(2,
      A('Dialekt und Standardsprache: Welche **Sätze** bedeuten dasselbe?', [['Kommst mit?', 'Kommst du mit?'], ['Das ist der Oma ihr Hund.', 'Das ist Omas Hund.'], ['Des is fei guad!', 'Das ist wirklich gut!']], 'Sprich die Sätze laut. Was fehlt oder steht anders?', 'Im Dialekt fallen Wörter weg (**du**), oder der Satz ist anders gebaut (**der Oma ihr Hund**). In Büchern und in der Schule schreibst du die Standardsprache.', { bild: 'speech-balloon' }),
      B('Vergleiche: **Mama** (Deutsch), **мама** (Russisch) und **anne** (Türkisch). Alle drei bedeuten dasselbe. Was stimmt?', [['Das a sieht im deutschen und im russischen Wort gleich aus.', true], ['Das russische Wort hat vier Buchstaben, genau wie das deutsche.', true], ['Türkisch schreibt man mit ganz anderen Buchstaben als Deutsch.', false], ['Auch in anderen Sprachen gibt es ein Wort für Mama.', true]], 'Lege den Finger unter jeden Buchstaben und vergleiche.', 'Russisch hat eine eigene Schrift, aber manche Buchstaben sehen aus wie unsere. Türkisch schreibt man fast mit den gleichen Buchstaben, nur das Wort ist ein anderes.', { bild: 'globe-showing-europe-africa' })
    ),
  ],
  probe: [
    P(2, { gen: gMehr().gen }), P(2, { gen: gEinz().gen }), P(1, { gen: gUnbest().gen }),
    P(4, A('Verbinde Einzahl und Mehrzahl.', [['das Ei', 'die Eier'], ['der Brief', 'die Briefe'], ['die Uhr', 'die Uhren'], ['das Sofa', 'die Sofas']], 'Lies jedes Paar laut.', 'Ei – Eier, Brief – Briefe, Uhr – Uhren, Sofa – Sofas.')),
    P(5, K('Tippe alle Nomen an. Es sind fünf.', 'Am [Morgen] findet [Tim] im [Garten] einen [Igel] unter den [Blättern].', 'Auch Namen von Kindern sind Nomen.', 'Morgen, Tim, Garten, Igel, Blättern.')),
    P(4, L('Setze der, die oder das ein.', '{Der} Ball rollt weg. {Das} Kind weint. {Die} Mutter tröstet es.', ['Den'], 'Sprich die Sätze leise mit.', 'Der Ball, das Kind, die Mutter.')),
    P(6, S('Sortiere die Nomen.', { Einzahl: ['das Heft', 'der Zahn', 'die Tasche'], Mehrzahl: ['die Hefte', 'die Zähne', 'die Taschen'] }, 'Eins oder viele?', 'das Heft – die Hefte, der Zahn – die Zähne, die Tasche – die Taschen.')),
    P(3, L('Schreibe die Nomen in der Mehrzahl.', 'ein Schuh – zwei {Schuhe}, ein Bild – zwei {Bilder}, ein Radio – zwei {Radios}', null, 'Sprich laut und achte auf das Ende.', 'Schuhe, Bilder, Radios.')),
    P(4, B('Stimmt das?', [['Ein und eine sind Artikel.', true], ['Das Wort Freude ist ein Nomen.', true], ['Die Mehrzahl von Löffel ist Löffels.', false], ['Leute gibt es nur in der Mehrzahl.', true]], 'Lies jeden Satz genau.', 'ein Löffel – viele Löffel. Da ändert sich nichts.')),
    P(3, M('In welchen Sätzen sind alle Nomen richtig großgeschrieben? Kreuze alle an.', ['Der Ofen ist heiß.', 'Papa wäscht das Auto.'], ['Die blume blüht.', 'Mein Bruder hat einen hamster.'], 'Suche in jedem Satz die Nomen.', 'Blume und Hamster sind Nomen. Sie brauchen einen großen Anfang.')),
    P(2, E('Schreibe die Einzahl mit der, die oder das: **viele Häuser**', ['das Haus', 'Das Haus'], 'Stell dir nur eines vor.', 'viele Häuser – **das Haus**.')),
    P(4, D('Die Kinder spielen mit den Hunden.', 'Zwei Nomen sind im Satz.', '**Kinder** und **Hunden** sind Nomen.', satzD)),
  ],
};

export default [abc2, nomen2];
