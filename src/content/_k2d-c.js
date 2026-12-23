// Deutsch Klasse 2, Teil C: Wörter mit ie, Wünsche und Briefe, Satzarten, Schreibschrift
import { H, W, M, B, E, L, A, O, S, K, D, T, V, Z, SS, SP, s, P, G, GP } from './_k12-deutsch-hilfen.js';
const satzD = { f: 'Hör genau zu und schreibe den Satz.' };
const gDSatz = liste => GP(liste, ([t, e]) => D(t, 'Höre den ganzen Satz. Sprich ihn dann Wort für Wort leise mit.', e, satzD));

// ---------------------------------------------------------------- Wörter mit ie
const ieL = ['die B{ie}ne', 'die Z{ie}ge', 'die W{ie}se', 'der Br{ie}f', 'das T{ie}r', 's{ie}ben', 'sp{ie}len', 'fl{ie}gen', 'l{ie}gen', 'l{ie}ben', 'v{ie}l', 'v{ie}r', 'das Sp{ie}l', 'der Sp{ie}gel', 'der St{ie}fel', 'r{ie}chen', 't{ie}f', 'das Pap{ie}r', 'der R{ie}se', 'sch{ie}f', 'der D{ie}b', 'z{ie}hen', 'h{ie}r', 'die Zw{ie}bel', 'das Kn{ie}', 'fr{ie}ren'];
const iK = ['das K{i}nd', 'der F{i}sch', 'der T{i}sch', 'das B{i}ld', 'der W{i}nd', 'der W{i}nter', 'die M{i}lch', 'das Sch{i}ff', 'f{i}nden', 'tr{i}nken', 's{i}ngen', 'der H{i}mmel', 'der P{i}lz', 'der R{i}ng', 'der St{i}ft', 'die B{i}rne', '{i}mmer', 'der Bl{i}tz'];
const roh = t => t.replace(/[{}]/g, '');
const gIe = () => G(r => { const lang = r.chance(.6), t = r.pick(lang ? ieL : iK); return L('**i** oder **ie**?', t, [lang ? 'i' : 'ie'], 'Zieh das i wie einen Kaugummi. Klingt das Wort noch richtig?', lang ? `**${roh(t)}**: Das i ist lang. Darum **ie**.` : `**${roh(t)}**: Das i ist kurz. Darum nur **i**.`, { sag: `${roh(t)}. i oder ie?` }); });
const gLang = () => G(r => { const lang = r.chance(.5), t = roh(r.pick(lang ? ieL : iK)); return W(`Sprich laut: **${t}**. Ist das i lang oder kurz?`, ['lang', 'kurz'], 'Kannst du es ziehen, ohne dass es komisch klingt?', lang ? `Das i in **${t}** ist lang. Darum steht dort ie.` : `Das i in **${t}** ist kurz.`, { fest: true, r: lang ? 0 : 1 }); });
const ieR = [['Sie summt und macht Honig.', 'die Biene'], ['Sie meckert und gibt Milch.', 'die Ziege'], ['Du schreibst ihn und steckst ihn in einen Umschlag.', 'der Brief'], ['Es ist eins mehr als sechs.', 'sieben'], ['In ihm siehst du dich selbst.', 'der Spiegel'], ['Beim Schneiden bringt sie dich zum Weinen.', 'die Zwiebel'], ['Er stiehlt und will nicht erwischt werden.', 'der Dieb'], ['Du ziehst ihn bei Regen an den Fuß.', 'der Stiefel', 'Gummistiefel', 'der Gummistiefel'], ['Darauf kannst du malen und schreiben.', 'das Papier'], ['Es ist das Gegenteil von wenig.', 'viel'], ['Im Märchen ist er größer als ein Haus.', 'der Riese'], ['Dort wachsen Gras und Blumen.', 'die Wiese']];
const gIeRaetsel = () => GP(ieR, ([f, a, ...m]) => E(`Rätsel: **${f}** Das Wort hat ein ie.`, [a.replace(/^(der|die|das) /, ''), a, ...m], 'Alle Lösungswörter haben ein langes i.', `Lösung: **${a}**`));
const ie = {
  id: 'k2-deutsch-ie-2', kurz: 'Das i zieht sich wie Kaugummi', bild: 'honeybee',
  ziele: ['Ich höre, ob ein i lang oder kurz ist.', 'Ich schreibe Wörter mit ie richtig.', 'Ich kenne Merkwörter wie Igel, wir und Tiger.'],
  lp: ['D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.4 Wörter des Grundwortschatzes mit ie regelgerecht schreiben (Lautqualität und Ende der betonten Silbe prüfen), Wörter mit Besonderheiten; ihr/ihm/ihn ist Zusatz',
  lernen: [
    { t: 'text', titel: 'Das Kaugummi-i', bild: 'honeybee', text: 'Sprich: **Biene**. Das i kannst du ganz lang ziehen: Biiiiene!\nSprich: **Birne**. Hier geht das nicht, das i ist kurz.\nEin langes i schreibst du meistens **ie**.', merke: 'Langes i? Dann meistens ie.' },
    { t: 'schritte', titel: 'So prüfst du ein Wort', schritte: [{ text: 'Du willst **Ziege** schreiben. Sprich das Wort laut.', bild: 'goat' }, { text: 'Zieh das i lang: Ziiiiege. Klingt gut!', bild: 'speaking-head' }, { text: 'Also schreibst du **ie**: Z**ie**ge.', bild: 'check-mark' }] },
    { t: 'text', titel: 'Ein Buchstabe, zwei Bedeutungen', bild: 'house', text: 'Die **Miete** bezahlt man für eine Wohnung.\nDie **Mitte** ist da, wo der Mittelpunkt ist.\nHörst du den Unterschied? Miiiete – Mitte.' },
    { t: 'text', titel: 'Die Ausnahmen', bild: ['hedgehog', 'tiger', 'crocodile'], text: 'Ein paar Wörter haben ein langes i, aber kein e:\n**Igel, Tiger, Krokodil, Kino, wir, mir, dir**.\nDas sind **Merkwörter**. Schreib sie dir auf Kärtchen!' },
    { t: 'text', titel: 'Zusatz: ihr, ihm, ihn', bild: 'wrapped-gift', text: 'Für alle, die noch mehr wissen wollen: Bei diesen kleinen Wörtern steht ein **h**.\nIch schenke **ihr** ein Buch. Ich helfe **ihm**. Ich sehe **ihn**.\nIn der 3. Klasse übst du sie genau.' },
    { t: 'frage', item: L('**i** oder **ie**?', 'der Br{ie}f', ['i'], 'Zieh das i lang.', '**Brief**: Das i ist lang.', { sag: 'Brief. i oder ie?' }) },
    { t: 'frage', item: W('Welches Wort ist ein Merkwort mit langem i, aber ohne ie?', ['Igel', 'Wiese', 'Fisch'], 'Zieh das i in allen Wörtern lang.', '**Igel** hat ein langes i und trotzdem kein ie.') },
    { t: 'wusste', bild: 'honey-pot', text: 'Für ein einziges Glas Honig fliegen die Bienen zusammen weiter als einmal um die ganze Erde!' },
  ],
  ueben: [
    ...s(1,
      gLang(),
      A('Was reimt sich? Verbinde.', [['Biene', 'Schiene'], ['Ziege', 'Fliege'], ['Riese', 'Wiese'], ['Tier', 'vier']], 'Lies laut.', 'Biene – Schiene, Ziege – Fliege, Riese – Wiese, Tier – vier.'),
      K('Tippe alle Wörter mit **ie** an.', '[Die] [Fliege] sitzt auf dem [Papier] und hat [viel] Zeit.', 'Auch kleine Wörter zählen. Schau genau hin! Bei Zeit stehen die Buchstaben andersherum.', '**Die**, **Fliege**, **Papier** und **viel** haben ie.'),
      S('Langes oder kurzes i? Sortiere.', { 'langes i': ['Riese', 'Brief', 'sieben'], 'kurzes i': ['Ring', 'Blitz', 'Kind'] }, 'Zieh jedes i wie Kaugummi.', 'Riese, Brief, sieben / Ring, Blitz, Kind.'),
      W('Der kleine Drache spricht: **Ta-pe-te**, **Bie-ne**, **Kis-sen**. In welchem Wort ist das i so lang wie Kaugummi?', ['Biene', 'Kissen', 'Tapete'], 'In welchem Wort hört die Silbe mit dem i auf?', 'In **Bie-ne** endet die erste Silbe auf dem langen i. Darum ie. In **Kis-sen** ist die Silbe durch das s verschlossen: kurzes i.', { bild: 'honeybee' })),
    ...s(2,
      gIe(), gIeRaetsel(),
      A('Verbinde die verwandten Wörter.', [['spielen', 'das Spielzeug'], ['fliegen', 'der Flieger'], ['lieben', 'die Liebe'], ['schließen', 'das Schließfach']], 'Der Wortstamm bleibt gleich. Das ie bleibt auch.', 'spiel, flieg, lieb, schließ: Das ie zieht mit um.'),
      M('Kreuze alle Merkwörter mit langem i **ohne** e an.', ['Tiger', 'Igel', 'wir'], ['Stiefel', 'Winter'], 'Ist das i lang? Und steht trotzdem kein e da?', 'Tiger, Igel, wir. Stiefel hat ie, das i in Winter ist kurz.'),
      L('Setze die ie-Wörter ein.', 'Im Garten {spielen} die Kinder. Über der {Wiese} {fliegen} Bienen.', ['Zwiebel'], 'Was tun Kinder? Was tun Bienen?', 'spielen, Wiese, fliegen.')),
    ...s(3,
      L('Zusatz: **ihr**, **ihm** oder **ihn**? Setze ein.', 'Oma hat Geburtstag. Wir gratulieren {ihr}. Opa sucht seinen Hut. Ich helfe {ihm}. Da liegt der Hut! Ich sehe {ihn}.', [], 'Oma: ihr. Opa: ihm. Der Hut: ihn.', 'Wir gratulieren **ihr**. Ich helfe **ihm**. Ich sehe **ihn**.'),
      E('Der kleine Drache schreibt: „Ich **libe** Pudding.“ Schreibe das Wort richtig.', ['liebe', 'Ich liebe'], 'Zieh das i lang.', '**liebe** hat ein langes i. Darum ie.'),
      W('In welcher Reihe sind alle Wörter richtig geschrieben?', ['Tier, Igel, Winter', 'Tier, Iegel, Winter', 'Tir, Igel, Winter', 'Tier, Igel, Wienter'], 'Prüfe jedes Wort einzeln.', 'Tier hat ie. Igel ist ein Merkwort. Winter hat ein kurzes i.'),
      O('Baue den Satz.', ['Die', 'sieben', 'Riesen', 'liegen', 'auf', 'der', 'Wiese.'], 'Wer liegt wo?', '**Die sieben Riesen liegen auf der Wiese.** Fünf Wörter mit ie!', { quer: true }),
      gDSatz([['Die Ziege liegt auf der Wiese.', '**Ziege**, **liegt**, **Wiese** und **die** haben ie.'], ['Wir spielen mit dem Tiger.', '**spielen** hat ie. **Wir** und **Tiger** sind Merkwörter.'], ['Vier Tiere trinken Milch.', '**vier**, **Tiere** haben ie. trinken und Milch haben ein kurzes i.'], ['Der Igel riecht die Zwiebel.', '**Igel** ist ein Merkwort. **riecht** und **Zwiebel** haben ie.']])),
    ...s(2,
      S('Endet die erste Silbe auf dem **i**? Sprich in Silben und sortiere.', { 'ja, langes i: ie': ['sie-ben', 'lie-gen', 'Zie-ge'], 'nein, kurzes i': ['Kin-der', 'trin-ken', 'Him-mel'] }, 'Klatsche: Bleibt dein Mund nach dem i offen?', 'Offene Silbe, langes i: **ie**. In **Kin**-der schließt ein Konsonant die Silbe. Hier ist das i kurz.')
    ),
    ...s(1,
      G(r => S('Langes i oder kurzes i? Sprich laut und sortiere.', { 'langes i': r.sample(['Biene', 'Ziege', 'Wiese', 'Brief', 'Spiegel', 'Stiefel', 'Riese', 'Dieb', 'Tier', 'Papier', 'Zwiebel'], 3), 'kurzes i': r.sample(['Kind', 'Fisch', 'Tisch', 'Bild', 'Wind', 'Milch', 'Schiff', 'Himmel', 'Pilz', 'Stift', 'Blitz'], 3) }, 'Kannst du das i ziehen wie Kaugummi?', 'Alle Wörter mit langem i schreibst du hier mit **ie**.'))
    ),
    ...s(3,
      gIeRaetsel()
    ),
  ],
  probe: [
    P(1, { gen: gIe().gen }), P(3, { gen: gIeRaetsel().gen }), P(1, { gen: gLang().gen }),
    P(6, S('Sortiere die Wörter.', { 'mit ie': ['Dieb', 'Stiefel', 'wieder'], 'nur mit i': ['Himmel', 'Birne', 'finden'] }, 'Sprich jedes Wort laut.', 'Dieb, Stiefel, wieder / Himmel, Birne, finden.')),
    P(4, L('**i** oder **ie**? Setze ein.', 'Die K{i}nder sp{ie}len v{ie}l im W{i}nter.', [], 'Zieh jedes i lang.', 'Kinder, spielen, viel, Winter.')),
    P(4, B('Stimmt das?', [['Ein langes i schreibt man meistens ie.', true], ['Igel schreibt man mit ie.', false], ['Das i in Fisch ist kurz.', true], ['Wir und Tiger sind Merkwörter ohne ie.', true]], 'Denk an das Kaugummi-i.', '**Igel** ist ein Merkwort ohne ie.')),
    P(3, M('Welche Wörter sind falsch geschrieben? Kreuze alle an.', ['Bine', 'fligen', 'Tieger'], ['Papier', 'Kino'], 'Sprich laut. Denk auch an die Merkwörter.', 'Richtig: B**ie**ne, fl**ie**gen, T**i**ger.')),
    P(4, A('Finde zu jedem Wort das Gegenteil mit **ie**.', [['wenig', 'viel'], ['hoch', 'tief'], ['gerade', 'schief'], ['hassen', 'lieben']], 'Alle rechten Wörter haben ein ie.', 'wenig – viel, hoch – tief, gerade – schief, hassen – lieben.')),
    P(4, K('Tippe alle Wörter mit **langem i** an.', 'Der [Igel] findet [vier] Pilze und [riecht] an einer [Zwiebel].', 'Achtung: Auch ein Merkwort ist dabei.', 'Igel, vier, riecht, Zwiebel. In findet und Pilze ist das i kurz.')),
    P(3, E('Schreibe den Satz richtig: „Der Brif ligt auf dem Tisch.“', ['Der Brief liegt auf dem Tisch.'], 'Zwei Wörter brauchen ein ie.', 'Br**ie**f und l**ie**gt.')),
    P(4, D('Sieben Ziegen spielen im Garten.', 'Drei Wörter haben ein ie.', '**Sieben**, **Ziegen**, **spielen**.', satzD)),
    P(3, W('Warum schreibt man **Spielplatz** mit ie?', ['Weil es von spielen kommt und das i lang ist.', 'Weil es ein Nomen ist.', 'Weil das i kurz ist.'], 'Suche das verwandte Verb.', '**spielen** – **Spiel**platz: Der Wortstamm behält sein ie.')),
  ],
};

// ---------------------------------------------------------------- Wünsche und Briefe
const anr = [['Oma', 'Liebe'], ['Opa', 'Lieber'], ['Christkind', 'Liebes'], ['Frau Huber', 'Liebe'], ['Herr Yilmaz', 'Lieber'], ['Tante Rosa', 'Liebe'], ['Onkel Max', 'Lieber'], ['Paul', 'Lieber'], ['Leonie', 'Liebe'], ['Geburtstagskind', 'Liebes'], ['Mama', 'Liebe'], ['Papa', 'Lieber']];
const gAnrede = () => GP(anr, ([n, a]) => W(`Welche Anrede passt? **… ${n},**`, [a, ...['Liebe', 'Lieber', 'Liebes'].filter(x => x !== a)], 'Sprich laut. Was klingt richtig?', `**${a} ${n},**`));
const einl = [['Liebe Aylin, ich feiere meinen Geburtstag. Komm am Samstag um 15 Uhr! Dein Ben', 'wo die Feier ist', 'wer einlädt', 'wann die Feier ist'], ['Lieber Tim, ich lade dich zum Drachensteigen ein. Wir treffen uns am Spielplatz. Deine Marie', 'wann es losgeht', 'wo sie sich treffen', 'wer einlädt'], ['Liebe Oma, komm am Freitag um 10 Uhr in meine Schule! Dein Emil', 'was dort stattfindet', 'wann Oma kommen soll', 'wo Oma hinkommen soll'], ['Lieber Karim, wir machen am Sonntag um 14 Uhr ein Picknick im Stadtpark!', 'wer einlädt', 'wo das Picknick ist', 'was sie machen']];
const gFehltWas = () => GP(einl, ([t, ...a]) => W('In dieser Einladung fehlt etwas Wichtiges. Was?', a, 'Suche: Wer? Was? Wann? Wo?', `Es fehlt, **${a[0]}**.`, { vis: Z('Einladung', t) }));
const brief1 = Z('Ein Brief', 'Nürnberg, den 3. Dezember\nLieber Opa,\nam Sonntag haben wir Plätzchen gebacken. Ein Stern ist mir verbrannt, den hat der Hund bekommen. Kommst du uns bald besuchen?\nViele Grüße\ndeine Hannah');
const krBrief = ['Ich habe eine Anrede geschrieben.', 'Ich habe in ganzen Sätzen geschrieben.', 'Ich habe einen Gruß und einen Namen darunter gesetzt.', 'Meine Sätze beginnen groß und enden mit einem Satzzeichen.'];
const wunsch = {
  id: 'k2-deutsch-wunschbrief', kurz: 'Post fürs Christkind, für Oma und für Freunde', bild: 'envelope',
  ziele: ['Ich weiß, was in einen Brief gehört.', 'Ich kann einen Wunschzettel, eine Karte und eine Einladung schreiben.', 'Ich schreibe in ganzen Sätzen.'],
  lp: ['D1/2 1.1', 'D1/2 1.2', 'D1/2 1.3', 'D1/2 3.2', 'D1/2 3.3', 'D1/2 4.1'], lehrplan: 'Deutsch 1/2: 3.2 Texte zu Wünschen und Erlebnissen schreiben; 1.3 Standardsituationen (Bitten, Gratulieren, Entschuldigen, Trösten); 4.1 Absichten und wertschätzende Sprache; 1.1 Gehörtes verstehen',
  lernen: [
    { t: 'text', titel: 'Ein Brief geht auf Reisen', bild: ['envelope', 'postbox', 'house'], text: 'Du steckst ihn in den Kasten, und morgen freut sich jemand.\nEin Brief ist wie ein Besuch auf Papier. Darum sagst du erst **Hallo**, dann erzählst du etwas, und am Ende **verabschiedest** du dich.' },
    { t: 'schritte', titel: 'So baust du einen Brief', schritte: [{ text: 'Oben steht, **wo** und **wann** du schreibst: Nürnberg, den 3. Dezember.', bild: 'spiral-calendar' }, { text: 'Dann kommt die **Anrede** mit einem Komma: Lieber Opa,', bild: 'waving-hand' }, { text: 'Jetzt erzählst, fragst oder wünschst du etwas. Nach dem Komma geht es klein weiter.', bild: 'pencil' }, { text: 'Zum Schluss der **Gruß** und dein **Name**: Viele Grüße, deine Hannah.', bild: 'red-heart' }] },
    { t: 'vis', titel: 'Schau dir diesen Brief an', text: 'Findest du Ort und Datum, Anrede, Text, Gruß und Namen?', vis: brief1 },
    { t: 'text', titel: 'Liebe, Lieber oder Liebes?', bild: ['old-woman', 'old-man', 'baby-angel'], text: '**Liebe** Oma, **Lieber** Opa, **Liebes** Christkind.\nSprich die Anrede laut. Dein Ohr merkt sofort, was passt.' },
    { t: 'text', titel: 'Wünschen statt fordern', bild: 'wrapped-gift', text: '„Ich will ein Fahrrad!“ Das klingt wie ein Befehl.\n„**Ich wünsche mir** ein Fahrrad.“ „**Ich würde mich freuen** über ein Buch.“ Das klingt freundlich.\nUnd man darf sich auch etwas wünschen, das nichts kostet: einen Ausflug zum Beispiel.' },
    { t: 'text', titel: 'Einladung: vier Fragen', bild: 'birthday-cake', text: 'Wer eine Einladung liest, muss alles wissen:\n**Wer** lädt ein? **Was** wird gefeiert? **Wann** geht es los? **Wo** ist es?', merke: 'Einladung: Wer? Was? Wann? Wo?' },
    { t: 'text', titel: 'Worte, die guttun', bild: 'people-hugging', text: 'Nicht nur im Brief zählt der Ton:\n**Entschuldigen:** „Es tut mir leid. Das wollte ich nicht.“\n**Gratulieren:** „Herzlichen Glückwunsch!“\n**Trösten:** „Komm, ich helfe dir.“\n**Bitten:** „Darf ich bitte mitspielen?“' },
    { t: 'versuch', titel: 'Der Freu-Zettel', material: ['ein kleiner Zettel', 'ein Stift'], schritte: ['Denke an einen Menschen bei dir zu Hause. Was macht er oder sie richtig gut?', 'Schreibe es auf den Zettel: Ich mag dich, weil …', 'Verstecke den Zettel unter dem Kopfkissen oder in der Jackentasche.'], frage: 'Was macht der Mensch, wenn er deinen Zettel findet?', antwort: 'Viele lächeln und heben den Zettel lange auf. Geschriebene Worte kann man nämlich immer wieder lesen.' },
    { t: 'wusste', bild: 'christmas-tree', text: 'In Bayern gibt es einen Ort, der **Himmelstadt** heißt. Dort ist jedes Jahr ein Weihnachtspostamt geöffnet. Kinder schreiben dem Christkind und bekommen Antwort!' },
  ],
  ueben: [
    ...s(1,
      gAnrede(),
      O('Baue den Brief in der richtigen Reihenfolge.', ['Passau, den 10. Dezember', 'Liebe Tante Rosa,', 'danke für das tolle Buch! Ich lese jeden Abend darin.', 'Viele Grüße', 'dein Leon'], 'Ort und Datum stehen ganz oben.', 'Ort und Datum – Anrede – Text – Gruß – Name.'),
      S('Anfang oder Ende eines Briefes? Sortiere.', { Anfang: ['Liebe Oma,', 'Hallo Tim,', 'Lieber Herr Yilmaz,'], Ende: ['Viele Grüße', 'Bis bald', 'Alles Liebe'] }, 'Was sagst du zur Begrüßung, was zum Abschied?', 'Liebe Oma, Hallo Tim, Lieber Herr Yilmaz / Viele Grüße, Bis bald, Alles Liebe.'),
      W('Welcher Wunsch klingt am freundlichsten?', ['Ich wünsche mir ein Puzzle.', 'Ich will ein Puzzle!', 'Puzzle her!', 'Kauf mir ein Puzzle!'], 'Welchen Satz würdest du selbst gern hören?', '„Ich wünsche mir …“ klingt höflich.')),
    ...s(2,
      gFehltWas(),
      A('Was sagst du in dieser Situation?', [['Du hast Papas Tasse umgeworfen.', 'Das tut mir leid. Ich wische es auf.'], ['Oma hat Geburtstag.', 'Herzlichen Glückwunsch!'], ['Dein Freund ist hingefallen.', 'Tut es sehr weh? Ich helfe dir.'], ['Du möchtest mitspielen.', 'Darf ich bitte mitmachen?']], 'Entschuldigen, gratulieren, trösten oder bitten?', 'Diese Sätze kennt jeder. Darum helfen sie dir auch, wenn du aufgeregt bist.'),
      L('Setze die Wörter in die Karte ein.', '{Liebe} Oma, danke für den {warmen} Schal. Er ist so {weich} wie ein Schaf. Viele {Grüße} von deiner Clara', ['Lieber', 'Tschüss'], 'Lies die Karte einmal ganz durch.', 'Liebe Oma, … warmen Schal … weich … Viele Grüße.'),
      M('Was gehört in eine Einladung? Kreuze alle an.', ['Wo wird gefeiert?', 'Wann geht es los?', 'Wer lädt ein?'], ['Was gibt es morgen zum Frühstück?', 'Wie alt ist der Hund?'], 'Was muss dein Gast wissen, damit er ankommt?', 'Wer, was, wann, wo: Das brauchen deine Gäste.'),
      A('An wen passt welcher Satz? Verbinde.', [['an Oma', 'Danke für die selbst gestrickten Socken!'], ['an den Hausmeister', 'Unser Ball liegt auf dem Dach. Können Sie uns helfen?'], ['an deinen Freund Paul', 'Kommst du morgen zum Spielen?'], ['ans Christkind', 'Ich wünsche mir einen Globus.']], 'Wer strickt? Wer hat eine lange Leiter?', 'Je nachdem, wem du schreibst, klingt dein Brief anders.'),
      H('Hallo, hier ist Mila. Ich feiere am Freitag Geburtstag. Wir treffen uns um drei Uhr am Brunnen. Bring bitte Badesachen mit!', A('Mila spricht auf den Anrufbeantworter. Was gehört zusammen?', [['Wann?', 'am Freitag um drei Uhr'], ['Wo?', 'am Brunnen'], ['Was mitbringen?', 'Badesachen']], 'Hör noch einmal zu und achte auf die Fragewörter.', 'Mila sagt alles, was die Gäste wissen müssen. Wer gut zuhört, steht nicht am falschen Ort.', { bild: 'telephone-receiver' })),
      E('Der kleine Drache schreibt: „**Lieber** Mama,“ Wie heißt die Anrede richtig?', ['Liebe Mama', 'Liebe Mama,', 'Liebe'], 'Sprich es laut.', '**Liebe** Mama,')),
    ...s(3,
      T('Schreibe eine Dankeskarte. Du hast ein Geschenk bekommen. Bedanke dich und erzähle, was dir daran gefällt.', 3, ['danke für', 'ich freue mich', 'besonders schön', 'Viele Grüße'], ['Ich habe eine Anrede geschrieben.', 'Ich habe mich bedankt.', 'Ich habe geschrieben, was mir gefällt.', 'Ich habe einen Gruß und einen Namen darunter gesetzt.'], 'Lieber Onkel Max,\ndanke für das Malbuch. Ich freue mich sehr darüber. Besonders schön ist die Seite mit dem Drachen.\nViele Grüße\ndein Nico', { bild: 'wrapped-gift', tipp: 'Fang mit der Anrede an. Dann: danke für …' }),
      T('Schreibe einen Wunschzettel ans Christkind. Denke dir drei Wünsche aus. Ein Wunsch soll nichts kosten.', 3, ['ich wünsche mir', 'außerdem', 'am meisten freue ich mich', 'Viele Grüße'], ['Ich habe eine Anrede geschrieben.', 'Ich habe drei Wünsche in ganzen Sätzen aufgeschrieben.', 'Ein Wunsch kostet nichts.', 'Ich habe einen Gruß und einen Namen darunter gesetzt.'], 'Liebes Christkind,\nich wünsche mir ein Buch über Dinosaurier. Außerdem hätte ich gern bunte Stifte. Am meisten freue ich mich, wenn Papa mit mir Schlitten fährt.\nViele Grüße\ndein Jonas', { bild: 'christmas-tree', tipp: 'Zeit ist auch ein Geschenk: ein Ausflug, ein Spieleabend, eine Schneeballschlacht.' }),
      B('Stimmt das?', [['Nach der Anrede steht ein Komma.', true], ['Unter den Brief schreibst du deinen Namen.', true], ['In einer Einladung ist die Uhrzeit egal.', false], ['Der Gruß steht am Anfang des Briefes.', false]], 'Schau dir den Brief von Hannah in Gedanken noch einmal an.', 'Ohne Uhrzeit kommen deine Gäste zu früh oder zu spät.'),
      S('Welcher Satz passt in einen Dankesbrief, welcher in eine Einladung?', { Dankesbrief: ['Ich habe mich sehr gefreut.', 'Das Spiel macht großen Spaß!'], Einladung: ['Wir feiern im Garten.', 'Kannst du am Samstag kommen?'] }, 'Ist das Geschenk schon da, oder kommt das Fest erst noch?', 'Beim Danken schaust du zurück auf das Geschenk. Bei der Einladung schaust du nach vorn auf das Fest.'),
      E('Nach der Anrede geht es klein weiter. Schreibe es richtig: „Liebe Oma, Wir kommen am Sonntag.“', ['Liebe Oma, wir kommen am Sonntag.'], 'Das Komma sagt: Hier ist noch nicht Schluss.', 'Liebe Oma, **w**ir kommen am Sonntag.'),
      K('Welche Wörter verraten, **wann** und **wo** gefeiert wird? Tippe sie an.', '<Liebe Zoe,> <ich feiere> [am Freitag] [um 15 Uhr] <Geburtstag.> <Wir treffen uns> [im Garten.] <Deine Ida>', 'Suche Tag, Uhrzeit und Ort.', 'Wann? **am Freitag, um 15 Uhr**. Wo? **im Garten**.'),
      D('Viele liebe Grüße von deiner Lisa', 'Am Ende steht hier ausnahmsweise kein Punkt.', 'Nach dem Gruß und dem Namen steht kein Punkt.', { f: 'Hör genau zu und schreibe den Gruß. Am Ende steht kein Punkt.' })),
    ...s(3,
      T('Du hast aus Versehen den Turm deiner Freundin umgeworfen. Schreibe ihr eine kleine Karte.', 2, ['Es tut mir leid', 'aus Versehen', 'zusammen', 'wieder aufbauen'], ['Ich entschuldige mich.', 'Ich sage, was passiert ist.', 'Ich mache einen Vorschlag, wie es wieder gut wird.'], 'Liebe Marie,\nes tut mir leid, dass ich deinen Turm umgeworfen habe. Es war aus Versehen. Wollen wir ihn morgen zusammen noch höher bauen?\nDein Paul', { bild: 'brick' })
    ),
    ...s(1,
      GP([['am Samstag', 1], ['um 15 Uhr', 1], ['am 3. Mai', 1], ['nach der Schule', 1], ['im Garten', 2], ['bei uns zu Hause', 2], ['am Spielplatz', 2], ['in der Turnhalle', 2], ['Es grüßt dich dein Emil.', 0], ['Deine Freundin Aylin lädt dich ein.', 0], ['Bring bitte eine warme Jacke mit.', 3], ['Pack deine Badehose ein.', 3]], ([t, i]) => W(`In einer Einladung steht: **${t}** Welche Frage beantwortet das?`, ['Wer?', 'Wann?', 'Wo?', 'Was brauche ich?'], 'Geht es um einen Menschen, die Zeit, den Ort oder ein Ding?', ['Das sagt dir, **wer** einlädt.', 'Das sagt dir, **wann** es losgeht.', 'Das sagt dir, **wo** ihr euch trefft.', 'Das sagt dir, **was** du mitbringen sollst.'][i], { fest: true, r: i })),
      K('Tippe alle Wörter an, die **höflich** und freundlich klingen.', 'Kannst du mir [bitte] helfen? [Danke], das ist lieb von dir! [Entschuldigung], ich habe dich nicht gesehen.', 'Welche Wörter sagst du, damit sich der andere gut fühlt?', '**bitte**, **danke** und **Entschuldigung** sind kleine Wörter mit großer Wirkung.')
    ),
    ...s(2,
      G(r => { const [n, a] = r.pick(anr.filter(x => !/^(Frau|Herr) /.test(x[0]))); return L('Schreibe die richtige Anrede: Liebe, Lieber oder Liebes?', `{${a}} ${n}, wie geht es dir? Ich denke oft an dich.`, null, `Wie redest du ${n} an? Sprich laut.`, `**${a} ${n},** Nach der Anrede kommt ein Komma.`); })
    ),
    ...s(3,
      GP([['Liebe Oma,', 'vielen Dank für das Buch.', 'Ich habe es schon ganz ausgelesen.', 'Viele Grüße', 'deine Mia'], ['Lieber Tom,', 'am Freitag habe ich Geburtstag.', 'Dazu lade ich dich herzlich ein.', 'Bis bald', 'dein Emil'], ['Liebes Christkind,', 'ich wünsche mir ein Kaninchen.', 'Es darf gern braune Ohren haben.', 'Liebe Grüße', 'deine Nora'], ['Liebe Frau Huber,', 'heute früh ist mein Zahn herausgefallen.', 'Darum komme ich etwas später.', 'Viele Grüße', 'Paul'], ['Lieber Opa,', 'am Sonntag besuchen wir dich.', 'Dann zeige ich dir mein neues Rad.', 'Bis dann', 'dein Ben']], l => O('Der Brief ist zerrissen! Klebe ihn richtig zusammen.', l, 'Womit fängt jeder Brief an? Und was steht ganz unten?', 'Zuerst die Anrede, dann der Text, dann der Gruß und ganz unten der Name.'))
    ),
  ],
  probe: [
    P(1, { gen: gAnrede().gen }), P(2, { gen: gFehltWas().gen }),
    P(8, T('Schreibe eine Einladung zu deinem Geburtstag. Deine Gäste müssen alles Wichtige erfahren.', 3, ['ich lade dich ein', 'am Samstag', 'um 15 Uhr', 'bei mir zu Hause'], ['Ich habe eine Anrede geschrieben.', 'Ich habe geschrieben, was gefeiert wird.', 'Ich habe geschrieben, wann und wo gefeiert wird.', 'Ich habe einen Gruß und meinen Namen darunter gesetzt.'], 'Lieber Karim,\nich lade dich zu meinem Geburtstag ein. Wir feiern am Samstag um 15 Uhr bei mir zu Hause. Bitte bring Hausschuhe mit.\nViele Grüße\ndeine Mila', { bild: 'birthday-cake', tipp: 'Wer? Was? Wann? Wo?' })),
    P(10, T('Schreibe einen Brief an deine Oma, deinen Opa oder einen anderen lieben Menschen. Erzähle, was du in den letzten Tagen erlebt hast.', 4, ['gestern', 'in der Schule', 'lustig', 'Kommst du'], krBrief, 'Liebe Oma,\nin der Schule haben wir Papiersterne gebastelt. Mein Stern hat acht Zacken. Gestern ist er mir in die Suppe gefallen, das war lustig. Kommst du uns bald besuchen?\nViele Grüße\ndein Milo', { bild: 'envelope', tipp: 'Erzähle ein kleines Erlebnis und stelle am Ende eine Frage.' })),
    P(4, O('Ordne die Teile des Briefes.', ['Ort und Datum', 'Anrede', 'Text', 'Gruß', 'Name'], 'Stell dir ein Briefpapier vor. Was steht ganz oben?', 'Ort und Datum – Anrede – Text – Gruß – Name.')),
    P(3, W('Warum schreibt Hannah dem Opa?', ['Sie erzählt vom Backen und fragt, ob er kommt.', 'Sie wünscht sich einen Hund.', 'Sie lädt ihn zum Geburtstag ein.'], 'Lies den Text zwischen Anrede und Gruß.', 'Hannah erzählt vom Plätzchenbacken und möchte, dass Opa zu Besuch kommt.', { vis: brief1, lies: true })),
    P(2, E('Wer hat den verbrannten Stern gefressen?', ['der Hund', 'Hund', 'Der Hund'], 'Suche den Stern im Brief.', 'Den hat **der Hund** bekommen.', { vis: brief1, lies: true })),
    P(4, A('Verbinde die Frage mit der Antwort aus der Einladung.', [['Wer?', 'dein Freund Emil'], ['Was?', 'ein Faschingsfest'], ['Wann?', 'am Dienstag um 14 Uhr'], ['Wo?', 'in der Turnhalle']], 'Eine Uhrzeit gehört zu …', 'Wer: Emil. Was: Faschingsfest. Wann: Dienstag, 14 Uhr. Wo: Turnhalle.')),
    P(4, L('Setze ein.', '{Liebes} Christkind, ich {wünsche} mir einen Schlitten. Bitte bring auch {Schnee} mit! Viele {Grüße} dein Anton', ['Lieber', 'fordere'], 'Lies den Wunschzettel einmal ganz.', 'Liebes, wünsche, Schnee, Grüße.')),
    P(3, M('Welche Sätze sind freundlich? Kreuze alle an.', ['Ich würde mich über ein Buch freuen.', 'Könntest du mir bitte helfen?', 'Vielen Dank für deine Post.'], ['Gib mir sofort das Buch!', 'Das Geschenk ist blöd.'], 'Welche Sätze würden dich freuen?', 'Mit bitte, danke und „ich würde mich freuen“ klingt es nett.')),
    P(4, B('Stimmt das?', [['Ein Brief beginnt mit einer Anrede.', true], ['Nach „Liebe Oma,“ geht es klein weiter.', true], ['„Tschüss“ schreibt man an den Anfang.', false], ['Im Brief darf man auch Fragen stellen.', true]], 'Prüfe jeden Satz einzeln.', 'Fragen im Brief sind toll. Dann bekommst du Antwort!')),
    P(3, E('Schreibe die Anrede richtig ab: „liebe tante rosa,“', ['Liebe Tante Rosa,', 'Liebe Tante Rosa'], 'Drei Wörter beginnen groß.', '**Liebe Tante Rosa,**')),
    P(4, A('Was sagst du? Verbinde.', [['Tim hat das Rennen gewonnen.', 'Herzlichen Glückwunsch!'], ['Du hast jemanden angerempelt.', 'Entschuldigung, das wollte ich nicht.'], ['Anna weint, weil ihr Hase krank ist.', 'Das wird bestimmt wieder gut.'], ['Du verstehst etwas nicht.', 'Können Sie das bitte wiederholen?']], 'Gratulieren, entschuldigen, trösten oder nachfragen?', 'Jede Situation hat ihre passenden Worte.')),
  ],
};

// ---------------------------------------------------------------- Satzarten
const SZ = { '.': ['Im Winter schneit es oft', 'Der Zug fährt um acht Uhr ab', 'Mein Bruder spielt Fußball', 'Auf der Wiese blühen Blumen', 'Die Katze schläft auf dem Sofa', 'Wir essen heute Nudeln', 'Der Mond scheint hell', 'Oma backt einen Kuchen', 'Das Buch liegt auf dem Tisch', 'Ich gehe in die zweite Klasse'],
  '?': ['Wo ist mein Ranzen', 'Wann beginnt die Schule', 'Hast du Geschwister', 'Wie heißt dein Hund', 'Kommst du mit ins Kino', 'Warum weinst du', 'Wer hat das Fenster geöffnet', 'Magst du Erdbeeren', 'Was gibt es heute zu essen', 'Darf ich mitspielen'],
  '!': ['Achtung, ein Auto', 'So ein Glück', 'Pass auf', 'Komm schnell her', 'Hurra, es schneit', 'Lauf los', 'Hilfe, eine Spinne', 'Seid bitte leise', 'Aua, das tut weh', 'Bleib stehen'] };
const ZN = ['.', '?', '!'], ART3 = { '.': 'Aussagesatz', '?': 'Fragesatz', '!': 'Ausruf' };
const warum = { '.': 'Hier wird etwas erzählt. Das ist ein **Aussagesatz** mit Punkt.', '?': 'Hier will jemand etwas wissen. Das ist ein **Fragesatz** mit Fragezeichen.', '!': 'Hier ruft jemand: Es ist wichtig, laut oder aufregend. Das ist ein **Ausruf** mit Ausrufezeichen.' };
const gZeichen = () => G(r => { const z = r.pick(ZN), t = r.pick(SZ[z]); return W(`Welches Zeichen fehlt? **${t} …**`, ZN, 'Wird erzählt, gefragt oder gerufen?', warum[z], { fest: true, r: ZN.indexOf(z), sag: `Welches Zeichen fehlt am Ende? Punkt, Fragezeichen oder Ausrufezeichen? ${t}` }); });
const gArt = () => G(r => { const z = r.pick(ZN), t = r.pick(SZ[z]); return W(`Was für ein Satz ist das? **${t}${z}**`, ['Aussagesatz', 'Fragesatz', 'Ausruf'], 'Das Satzzeichen verrät es dir.', warum[z], { fest: true, r: ZN.indexOf(z) }); });
const umbau = [['Du spielst Klavier.', 'Spielst du Klavier?'], ['Er wohnt in Passau.', 'Wohnt er in Passau?'], ['Ihr kommt morgen.', 'Kommt ihr morgen?'], ['Du magst Pizza.', 'Magst du Pizza?'], ['Sie hat einen Hund.', 'Hat sie einen Hund?'], ['Es regnet heute.', 'Regnet es heute?'], ['Wir gehen ins Kino.', 'Gehen wir ins Kino?'], ['Du kannst schwimmen.', 'Kannst du schwimmen?'], ['Das Eis schmeckt gut.', 'Schmeckt das Eis gut?']];
const gFrageBauen = () => GP(umbau, ([a, f]) => E(`Mache aus dem Satz eine Frage. Das Verb kommt an den Anfang: **${a}**`, [f], 'Welches Wort ist das Verb? Und welches Zeichen steht nach einer Frage?', `${a} – **${f}** Das Verb wandert nach vorn.`, { streng: true }));
const satzarten = {
  id: 'k2-deutsch-satzarten-2', kurz: 'Erzählen, fragen, rufen und gut miteinander reden', bild: 'speech-balloon',
  ziele: ['Ich kann Aussagesatz, Fragesatz und Ausruf unterscheiden.', 'Ich setze Punkt, Fragezeichen und Ausrufezeichen richtig.', 'Ich beginne jeden Satz groß.', 'Ich weiß, wie man gut miteinander redet.'],
  lp: ['D1/2 1.1', 'D1/2 1.3', 'D1/2 2.2', 'D1/2 4.1', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 Satz als Sinneinheit, Satzgrenzen, Aussagesatz, Fragesatz, Ausruf; 4.4 großer Satzanfang; 4.1 Sprechabsichten; 1.3 Gesprächsregeln; 1.1 höflich nachfragen',
  lernen: [
    { t: 'text', titel: 'Drei Sätze, drei Stimmen', bild: ['speech-balloon', 'red-question-mark', 'red-exclamation-mark'], text: '„Du kommst mit.“ „Du kommst mit?“ „Du kommst mit!“\nDieselben Wörter, und doch klingt es jedes Mal anders. Das **Satzzeichen** sagt dir, wie du den Satz lesen sollst.' },
    { t: 'text', titel: 'Der Aussagesatz', bild: 'open-book', text: 'Er erzählt oder erklärt etwas: **Die Eule schläft am Tag.**\nDeine Stimme geht am Ende nach unten. Es steht ein **Punkt**.' },
    { t: 'text', titel: 'Der Fragesatz', bild: 'red-question-mark', text: 'Er will etwas wissen: **Wo wohnt die Eule? Schläft sie schon?**\nOft beginnt er mit einem Fragewort: wer, was, wo, wann, wie, warum. Am Ende steht ein **Fragezeichen**.' },
    { t: 'text', titel: 'Der Ausruf', bild: 'megaphone', text: 'Etwas ist wichtig, laut oder aufregend: **Achtung, ein Auto! So ein Glück! Komm bitte her!**\nDeine Stimme wird kräftig. Am Ende steht ein **Ausrufezeichen**.' },
    { t: 'schritte', titel: 'Aus Aussage wird Frage', schritte: [{ text: '**Du magst** Pudding.', bild: 'custard' }, { text: 'Lass zwei Wörter die Plätze tauschen: **Magst du** …', bild: 'clockwise-vertical-arrows' }, { text: 'Neues Satzzeichen, großer Anfang: **Magst du Pudding?**', bild: 'red-question-mark' }] },
    { t: 'text', titel: 'Warum sagst du das?', bild: 'thought-balloon', text: 'Wer spricht, will etwas erreichen:\n„Morgen ist Wandertag.“ Du **teilst** etwas **mit**.\n„Wo tut es weh?“ Du willst etwas **wissen**.\n„Was ist gelb und kann nicht schwimmen? Ein Bagger!“ Du willst andere zum **Lachen** bringen.' },
    { t: 'frage', item: W('Welches Zeichen fehlt? **Wann kommst du …**', ['?', '.', '!'], 'Das erste Wort ist ein Fragewort.', '**Wann** ist ein Fragewort. Also Fragezeichen!', { sag: 'Welches Zeichen fehlt? Wann kommst du' }) },
    { t: 'versuch', titel: 'Der Redestein', material: ['ein schöner Stein', 'zwei oder mehr Leute'], schritte: ['Setzt euch in einen Kreis. Nur wer den Stein hält, darf sprechen.', 'Alle anderen schauen die Person an und hören zu.', 'Fertig? Dann gibst du den Stein weiter. Erzählt reihum: Was war heute schön?'], frage: 'Was ist leichter: reden oder warten, bis man dran ist?', antwort: 'Warten ist oft schwerer! Aber nur so kann jeder ausreden. Überlegt am Schluss: Haben alle zugehört? Kam jeder dran?' },
    { t: 'wusste', bild: 'globe-showing-europe-africa', text: 'In Spanien stehen Fragezeichen zweimal: einmal am Ende und einmal auf dem Kopf am Anfang. So weiß man gleich, dass eine Frage kommt!' },
  ],
  ueben: [
    ...s(1,
      gArt(),
      A('Verbinde Satzart und Satzzeichen.', [['Aussagesatz', 'Punkt'], ['Fragesatz', 'Fragezeichen'], ['Ausruf', 'Ausrufezeichen']], 'Der Name hilft dir.', 'Im **Frage**satz steckt das **Frage**zeichen, im **Ausruf** das **Ausruf**ezeichen. Für den Aussagesatz bleibt der Punkt.'),
      A('Welche Antwort passt zu welcher Frage?', [['Wo ist der Hund?', 'Im Garten.'], ['Wann kommst du?', 'Um drei Uhr.'], ['Wer singt da?', 'Meine Schwester.'], ['Warum lachst du?', 'Weil du einen Witz erzählt hast.']], 'Achte auf das Fragewort.', 'Wo: ein Ort. Wann: eine Zeit. Wer: ein Mensch. Warum: ein Grund.'),
      K('Tippe alle Fragewörter an.', '[Wer] Hund [wo] laufen [wann] schön [warum] und [wie]', 'Womit kann eine Frage beginnen?', 'wer, wo, wann, warum, wie.'),
      S('Sortiere die Sätze.', { Fragesatz: ['Bist du müde?', 'Wo wohnst du?'], Aussagesatz: ['Der Bär schläft.', 'Es ist spät.'], Ausruf: ['Achtung, heiß!', 'So ein Glück!'] }, 'Schau auf das Satzzeichen.', 'Fragen haben ein **?**, Aussagesätze einen Punkt, Ausrufe ein **!**')),
    ...s(2,
      gZeichen(),
      L('Setze die Satzzeichen ein.', 'Kannst du schwimmen{?} Ich übe jede Woche{.} Spring ins Wasser{!}', [], 'Wird gefragt, erzählt oder gerufen?', '„Kannst du …“ fragt. „Ich übe …“ erzählt. „Spring …“ ruft jemand laut: **!**'),
      W('Die Lehrerin möchte, dass das Fenster zugemacht wird. Was sagt sie?', ['Mach bitte das Fenster zu!', 'Ist das Fenster zu?', 'Das Fenster ist zu.'], 'Jemand soll etwas tun.', 'Mit „Mach bitte das Fenster zu!“ sagt sie freundlich, was jemand tun soll. Die anderen beiden Sätze sagen das nicht.'),
      K('Hier fehlen die großen Satzanfänge. Tippe alle Wörter an, die groß sein müssen.', '[die] Sonne scheint. [wir] gehen zum See. [kommst] du mit?', 'Nach jedem Satzzeichen beginnt ein neuer Satz.', '**D**ie Sonne … **W**ir gehen … **K**ommst du …'),
      B('Stimmt das?', [['Jeder Satz beginnt mit einem großen Buchstaben.', true], ['Nach einer Frage steht ein Punkt.', false], ['Nach „Achtung“ kann ein Ausrufezeichen stehen.', true], ['Auch wer laut ruft, kann höflich sein.', true]], 'Denk an „bitte“.', 'Nach einer Frage steht immer ein **Fragezeichen**. Und mit **bitte** klingt auch ein Ausruf freundlich: Hilf mir bitte!')),
    ...s(3,
      gFrageBauen(),
      O('Baue eine Frage.', ['Wo', 'hat', 'der', 'Hund', 'den', 'Knochen', 'vergraben?'], 'Das Fragewort steht vorn.', '**Wo hat der Hund den Knochen vergraben?**', { quer: true }),
      E('Dem kleinen Drachen fehlen zwei Dinge. Schreibe den Satz richtig: „wie spät ist es“', ['Wie spät ist es?'], 'Großer Anfang und das richtige Satzzeichen!', '**W**ie spät ist es**?**', { streng: true }),
      W('Welche Frage passt zu der Antwort „Weil es regnet.“?', ['Warum nimmst du den Schirm mit?', 'Wann nimmst du den Schirm mit?', 'Wer nimmt den Schirm mit?', 'Wo ist der Schirm?'], '„Weil“ nennt einen Grund.', 'Auf **Warum** antwortet man mit **Weil**.'),
      gDSatz([['Wo ist mein blauer Stift?', 'Ein Fragesatz: Am Ende steht ein **?**'], ['Komm bitte schnell her!', 'Hier ruft jemand: Am Ende steht ein **!**'], ['Hast du heute Zeit?', 'Ein Fragesatz: Am Ende steht ein **?**'], ['Der Bus kommt um acht.', 'Ein Aussagesatz: Am Ende steht ein **Punkt**.']])),
    ...s(1,
      A('Was will das Kind mit seinem Satz erreichen?', [['Morgen ist Wandertag.', 'etwas mitteilen'], ['Hilfst du mir bitte?', 'um Hilfe bitten'], ['Nicht weinen, ich bin ja da.', 'jemanden trösten'], ['Kennst du den schon? Kommt ein Frosch in den Laden …', 'jemanden zum Lachen bringen']], 'Stell dir vor, jemand sagt das zu dir. Wie fühlst du dich?', 'Menschen reden, um etwas mitzuteilen, zu bitten, zu trösten oder andere zum Lachen zu bringen.'),
      M('Du hast etwas nicht verstanden. Wie fragst du **höflich** nach? Kreuze alle an.', ['Kannst du das bitte noch einmal sagen?', 'Was bedeutet das Wort, bitte?', 'Sprichst du bitte etwas lauter?'], ['Hä?', 'Red gescheit!'], 'Welche Sätze würdest du selbst gern hören?', 'Nachfragen ist klug! Mit **bitte** und einem ganzen Satz hilft dir jeder gern.', { bild: 'ear' })
    ),
    ...s(2,
      W('Welche Gesprächsregel hat Ben vergessen?', ['Andere ausreden lassen', 'Laut genug sprechen', 'Beim Thema bleiben'], 'Was sagt Ida am Ende?', 'Ben redet los, bevor Ida fertig ist. Beim Thema bleibt er, und laut genug ist er auch.', { vis: Z('Im Erzählkreis', 'Ida erzählt: „Am Sonntag war ich im Zoo, und da saß ein Affe …“\nBen ruft: „Ich war auch im Zoo! Ich habe einen Löwen gesehen!“\nIda sagt leise: „Ich war noch gar nicht fertig.“') }),
      S('Was hilft beim Reden, was stört?', { hilft: ['anschauen, wer spricht', 'warten, bis man dran ist', 'nachfragen'], stört: ['dazwischenrufen', 'mit dem Stift klopfen', 'aus dem Fenster schauen'] }, 'Stell dir vor, du erzählst gerade etwas Wichtiges.', 'Wer dich anschaut, wartet und nachfragt, hört wirklich zu.')
    ),
    ...s(3,
      A('Sag es freundlicher! Was passt zusammen?', [['Dein Bild ist doof.', 'Mir würde ein Baum daneben noch gefallen.'], ['Gib her!', 'Darf ich bitte auch einmal?'], ['Das kannst du ja nie!', 'Probier es noch einmal, ich helfe dir.'], ['Lass mich in Ruhe!', 'Ich möchte gerade allein sein.']], 'Worum geht es: ein Bild, ein Ding, etwas Schwieriges oder Ruhe?', 'Du darfst sagen, was du denkst. Aber so, dass es niemandem wehtut.'),
      K('Hier fehlen alle Punkte! Tippe das **letzte Wort** von jedem Satz an.', 'Der Hund liegt in seinem [Korb] Leise schnarcht [er] Auf einmal klingelt [es] Bello bellt [laut]', 'Lies laut. Danach kommt immer ein großer Anfang.', '… Korb. Leise schnarcht er. Auf einmal klingelt es. Bello bellt laut. Der große Anfang zeigt dir den nächsten Satz.'),
      V('Hast du das gehört? Da raschelt etwas. Oh, ein Igel!', 'Lies vor. Mach nach jedem Satzzeichen eine kleine Pause. Frage mit hoher Stimme!')
    ),
    ...s(1,
      G(r => { const g = z => r.sample(SZ[z], 2).map(t => t + z); return S('Lies laut und sortiere die Sätze.', { Aussagesatz: g('.'), Fragesatz: g('?'), Ausruf: g('!') }, 'Schau auf das Zeichen am Ende.', 'Der Punkt gehört zum **Aussagesatz**, das Fragezeichen zum **Fragesatz**, das Ausrufezeichen zum **Ausruf**.'); })
    ),
    ...s(2,
      gFrageBauen()
    ),
  ],
  probe: [
    P(1, { gen: gZeichen().gen }), P(1, { gen: gArt().gen }), P(3, { gen: gFrageBauen().gen }),
    P(6, S('Sortiere die Sätze.', { Aussagesatz: ['Wir gehen baden.', 'Das Wasser ist kalt.'], Fragesatz: ['Wer kommt mit?', 'Ist das Wasser tief?'], Ausruf: ['Vorsicht, glatt!', 'Hurra, endlich Sommer!'] }, 'Erzählen, fragen oder rufen?', 'Punkt, Fragezeichen und Ausrufezeichen verraten es.')),
    P(5, L('Setze die Satzzeichen ein.', 'Wo ist die Katze{?} Sie sitzt auf dem Dach{.} Komm sofort herunter{!} Hast du Angst{?} Papa holt die Leiter{.}', [], 'Lies jeden Satz laut. Wie klingt er?', '„Wo …“ und „Hast du …“ fragen: **?** „Komm sofort herunter“ wird gerufen: **!** Die anderen erzählen: Punkt.')),
    P(4, K('Tippe alle Wörter an, die großgeschrieben werden müssen, weil dort ein Satz beginnt.', '[heute] schneit es. [holst] du den Schlitten? [zieh] deine Jacke an! [wir] fahren los.', 'Suche nach jedem Satzzeichen den neuen Anfang.', '**H**eute, **H**olst, **Z**ieh, **W**ir.')),
    P(4, A('Verbinde Frage und Antwort.', [['Wer hat Geburtstag?', 'Meine Oma.'], ['Wo feiert ihr?', 'Im Garten.'], ['Wann geht es los?', 'Am Nachmittag.'], ['Was schenkst du ihr?', 'Einen Blumenstrauß.']], 'Das Fragewort verrät, was gesucht ist.', 'Wer: Mensch, Wo: Ort, Wann: Zeit, Was: Ding.')),
    P(4, B('Stimmt das?', [['Ein Fragesatz endet mit einem Fragezeichen.', true], ['„Mein Hund heißt Bello.“ ist ein Fragesatz.', false], ['„Hilfe, ein Krokodil!“ ist ein Ausruf.', true], ['Den Satzanfang schreibt man klein.', false]], 'Lies jeden Satz genau.', '„Mein Hund heißt Bello.“ erzählt etwas. Das ist ein Aussagesatz.')),
    P(3, W('Welcher Satz ist ganz richtig geschrieben?', ['Wann fängt der Film an?', 'wann fängt der Film an?', 'Wann fängt der Film an.', 'Wann fängt der film an?'], 'Prüfe Anfang, Nomen und Satzzeichen.', 'Großer Anfang, großes Nomen, Fragezeichen: alles da!')),
    P(3, E('Schreibe den Satz richtig auf: „mach bitte das licht aus“', ['Mach bitte das Licht aus!'], 'Großer Anfang, ein Nomen, und jemand soll etwas tun.', '**M**ach bitte das **L**icht aus**!**', { streng: true })),
    P(3, M('Welche Sätze sind Fragesätze? Die Zeichen fehlen. Kreuze alle an.', ['Wie alt bist du', 'Magst du Käse', 'Wohin gehst du'], ['Ich bin sieben Jahre alt', 'Käse schmeckt mir'], 'Auf welche Sätze kann man antworten?', 'Wie alt bist du? Magst du Käse? Wohin gehst du?')),
    P(4, D('Kommst du heute zu mir?', 'Deine Stimme geht am Ende nach oben.', 'Ein Fragesatz: großer Anfang und **?** am Ende.', satzD)),
    P(3, K('Die Punkte fehlen. Tippe das **letzte Wort** von jedem Satz an.', 'Am Morgen ist es [kalt] Papa sucht seine [Mütze] Die Katze liegt [darauf]', 'Danach beginnt ein neuer Satz groß.', 'Am Morgen ist es kalt. Papa sucht seine Mütze. Die Katze liegt darauf.')),
    P(2, W('Du verstehst eine Aufgabe nicht. Welche Frage ist höflich und hilft dir?', ['Können Sie das bitte noch einmal erklären?', 'Hä, was?', 'Muss ich das machen?'], 'Was sagst du zu deiner Lehrerin?', 'Der ganze Satz mit **bitte** ist höflich, und du bekommst eine neue Erklärung.')),
  ],
};

// ---------------------------------------------------------------- Schreibschrift
const S_ = t => `__${t}__`;
const paarL = [['A', 'M', 'O', 'N'], ['E', 'F', 'T', 'L'], ['S', 'G', 'D', 'P'], ['B', 'R', 'K', 'H'], ['a', 'e', 'l', 'm'], ['r', 's', 'n', 'u'], ['b', 'f', 'h', 'k'], ['g', 'j', 'p', 'z'], ['i', 't', 'd', 'o'], ['Sch', 'St', 'Ei', 'Au']];
const gPaare = () => GP(paarL, l => A('Verbinde Druckschrift und Schreibschrift.', l.map(b => [b, S_(b)]), 'Achte auf Bögen, Schlaufen und Striche.', 'Druckschrift und Schreibschrift: Es sind dieselben Buchstaben, nur anders gekleidet.'));
const wortL = [['Hund', 'Hand', 'rund', 'Mund'], ['Maus', 'Haus', 'Laus', 'Mais'], ['Sonne', 'Tonne', 'Sommer', 'Sahne'], ['Oma', 'Opa', 'Omi', 'Olga'], ['lesen', 'leben', 'lösen', 'Besen'], ['Regen', 'Segen', 'Rasen', 'Regal'], ['Blume', 'Bluse', 'Bäume', 'Bohne'], ['Katze', 'Tatze', 'Kater', 'Kerze'], ['laufen', 'kaufen', 'rufen', 'Haufen'], ['Baum', 'Raum', 'Traum', 'Bauch'], ['Igel', 'Iglu', 'Insel', 'Nagel'], ['Fisch', 'Tisch', 'frisch', 'Frosch']];
const gLesen = () => GP(wortL, l => W('Lies die Schreibschrift. Welches Wort steht da?', l, 'Lies Buchstabe für Buchstabe und achte auf den Anfang.', `Da steht **${l[0]}**.`, { vis: SS(l[0]), lies: true }));
const gFinden = () => GP(wortL, l => W(`Wo steht **${l[0]}** in Schreibschrift?`, l.map(S_), 'Vergleiche den ersten und den letzten Buchstaben.', `**${l[0]}** sieht in Schreibschrift so aus: ${S_(l[0])}`));
const gTippen = () => GP(['Hase', 'Löwe', 'Schule', 'Garten', 'Freund', 'Winter', 'Apfel', 'Tiger', 'malen', 'singen', 'Bruder', 'Kuchen', 'Vogel', 'Zebra'], w => E('Lies die Schreibschrift und tippe das Wort ab.', [w], 'Ist der erste Buchstabe groß oder klein?', `Da steht **${w}**.`, { vis: SS(w), lies: true }));
const saetzeS = [['Der Hase frisst Klee.', 'Was frisst der Hase?', 'Klee', 'Käse', 'Kuchen'], ['Mama liest ein Buch.', 'Was macht Mama?', 'Sie liest.', 'Sie singt.', 'Sie kocht.'], ['Der Mond scheint hell.', 'Was scheint hell?', 'der Mond', 'die Sonne', 'die Lampe'], ['Tim hat einen roten Hut.', 'Welche Farbe hat der Hut?', 'rot', 'blau', 'grün'], ['Im Teich quaken Frösche.', 'Wo sind die Frösche?', 'im Teich', 'im Topf', 'auf dem Dach'], ['Oma malt eine Blume.', 'Wer malt?', 'Oma', 'Opa', 'Olga']];
const gSatzLesen = () => GP(saetzeS, ([t, f, ...a]) => W(f, a, 'Lies den ganzen Satz in Schreibschrift.', `Da steht: **${t}**`, { vis: SS(t), lies: true }));
const sp = (z, f) => SP(z, f, { schrift: 'schreib' });
const schrift = {
  id: 'k2-deutsch-schreibschrift', kurz: 'Buchstaben reichen sich die Hand', bild: 'fountain-pen',
  ziele: ['Ich erkenne die Buchstaben in Schreibschrift.', 'Ich kann Wörter in Schreibschrift lesen.', 'Ich kann Buchstaben und Wörter in einem Zug nachspuren.'],
  lp: ['D1/2 3.1'], lehrplan: 'Deutsch 1/2: 3.1 flüssig und geläufig eine gut lesbare verbundene Schrift schreiben, Körper- und Stifthaltung, Schreibwerkzeuge, übersichtlich gestalten',
  lernen: [
    { t: 'text', titel: 'Aus Hüpfen wird Gleiten', bild: 'ice-skate', text: 'In Druckschrift hüpft dein Stift von Buchstabe zu Buchstabe.\nIn **Schreibschrift** gleitet er wie auf Schlittschuhen: Die Buchstaben sind verbunden. Das geht schneller und sieht schwungvoll aus.' },
    { t: 'vis', titel: 'Dasselbe Wort, neues Kleid', text: 'Hier steht **Mama** in Schreibschrift. Siehst du, wie die Buchstaben sich die Hand geben?', vis: SS('Mama') },
    { t: 'text', titel: 'Kleine Buchstaben mit Schwung', bild: 'pencil', text: 'Vergleiche:\nl – __l__   e – __e__   r – __r__   s – __s__   z – __z__\nDas __l__ und das __e__ sind beide Schlaufen. Beim l ist die Schlaufe hoch, beim e ist sie niedrig.' },
    { t: 'text', titel: 'Große Buchstaben', bild: 'crown', text: 'Schau genau:\nA – __A__   G – __G__   L – __L__   S – __S__   H – __H__\nViele sehen fast aus wie gedruckt. Manche bekommen eine Schleife.' },
    { t: 'schritte', titel: 'So übst du ein Wort', schritte: [{ text: 'Lies das ganze Wort.', vis: SS('lesen') }, { text: 'Fahre es mit dem Finger nach. Halte nicht an!', bild: 'index-pointing-up' }, { text: 'Schreibe es in einem Zug. i-Punkte und t-Striche kommen erst ganz zum Schluss.', bild: 'writing-hand' }] },
    { t: 'schritte', titel: 'So bleibt deine Hand locker', schritte: [{ text: 'Beide Füße stehen auf dem Boden. Dein Rücken ist gerade.', bild: 'chair' }, { text: 'Lege das Blatt ein wenig schräg. Die andere Hand hält es fest.', bild: 'page-facing-up' }, { text: 'Halte den Stift locker mit drei Fingern. Drücke nur leicht.', bild: 'pencil' }, { text: 'Hand müde? Schüttle sie aus wie nasse Wäsche!', bild: 'raising-hands' }] },
    { t: 'frage', item: A('Verbinde.', [['a', '__a__'], ['l', '__l__'], ['M', '__M__']], 'Vergleiche die Form.', 'Es sind dieselben Buchstaben.') },
    { t: 'versuch', titel: 'Der Stifte-Test', material: ['Bleistift', 'Buntstift', 'Filzstift', 'Füller oder Kreide'], schritte: ['Schreibe deinen Namen mit jedem Stift in Schreibschrift.', 'Schreibe ihn noch einmal: erst ganz fest gedrückt, dann federleicht.', 'Fühle die Rückseite vom Blatt.'], frage: 'Mit welchem Stift gleitet es am leichtesten? Wofür passt welcher?', antwort: 'Füller und Filzstift brauchen kaum Druck. Beim festen Drücken spürst du Rillen auf der Rückseite, und die Hand wird schneller müde. Für ein Plakat nimmst du den dicken Filzstift, für die Skizze den Bleistift.' },
    { t: 'wusste', bild: 'feather', text: 'Früher schrieben die Menschen mit Gänsefedern. Die mussten sie immer wieder in Tinte tauchen. Einen Radiergummi gab es dafür nicht!' },
  ],
  ueben: [
    ...s(1,
      gPaare(),
      sp('l', 'Spure das l nach: eine große Schlaufe.'), sp('e', 'Spure das e nach: eine kleine Schlaufe.'), sp('m', 'Spure das m nach.'), sp('a', 'Spure das a nach.'), sp('M', 'Spure das große M nach.'), sp('S', 'Spure das große S nach.'),
      W('Welcher Buchstabe ist das?', ['l', 'e', 'b', 't'], 'Es ist eine große Schlaufe.', 'Das ist ein **l**.', { vis: SS('l'), lies: true })),
    ...s(2,
      gLesen(), gFinden(),
      sp('la', 'Spure die Silbe in einem Zug nach.'), sp('Mama', 'Spure das ganze Wort nach. Nicht anhalten!'), sp('Oma', 'Spure das Wort nach.'),
      K('Tippe alle Tiere an.', '[__Igel__] __Baum__ [__Hund__] __Tasse__ [__Löwe__]', 'Lies jedes Wort langsam.', 'Igel, Hund, Löwe.', { lies: true }),
      A('Verbinde Bild und Wort.', [[':sun:', '__Sonne__'], [':house:', '__Haus__'], [':fish:', '__Fisch__'], [':crescent-moon:', '__Mond__']], 'Achte auf den ersten Buchstaben.', 'Sonne, Haus, Fisch, Mond.', { lies: true })),
    ...s(3,
      gTippen(), gSatzLesen(),
      sp('lesen', 'Spure das Wort in einem Zug nach.'), sp('Hase', 'Spure das Wort nach.'),
      L('Welches Wort passt?', '__Der__ {__Vogel__} __singt im Baum.__', ['__Tisch__'], 'Wer kann singen?', 'Der Vogel singt im Baum.', { lies: true }),
      O('Ordne die Wörter nach dem ABC.', ['__Ast__', '__Dose__', '__Lampe__', '__Rad__'], 'Lies erst alle Wörter. Dann sprich das ABC.', 'A, D, L, R.', { lies: true })),
    ...s(1,
      A('Womit schreibst du? Verbinde.', [['auf ein großes Plakat', 'dicker Filzstift'], ['auf die Straße', 'Kreide'], ['eine Skizze, die du noch änderst', 'Bleistift'], ['einen schönen Brief', 'Füller']], 'Was kann man wegradieren? Was sieht man von weitem?', 'Jeder Stift hat seine Stärke: Bleistift kann man radieren, dicke Stifte liest man von weitem.')
    ),
    ...s(2,
      M('Was hilft deiner Hand beim Schreiben? Kreuze alle an.', ['das Blatt festhalten', 'den Stift locker halten', 'zwischendurch die Hand ausschütteln'], ['ganz fest aufdrücken', 'den Kopf auf den Tisch legen'], 'Was macht die Hand müde, was macht sie locker?', 'Eine lockere Hand schreibt länger und schöner. Wer fest drückt, wird schnell müde.')
    ),
    ...s(3,
      S('Was macht ein Blatt übersichtlich, was macht es unübersichtlich?', { übersichtlich: ['Platz zwischen den Wörtern', 'eine Überschrift', 'gleich hohe Buchstaben'], unübersichtlich: ['Wörter kleben aneinander', 'viele Flecken und Kringel'] }, 'Was kannst du von weitem gut lesen?', 'Abstände und eine Überschrift helfen allen, die deinen Text lesen.')
    ),
  ],
  probe: [
    P(4, { gen: gPaare().gen }), P(2, { gen: gLesen().gen }), P(2, { gen: gFinden().gen }), P(2, { gen: gTippen().gen }), P(2, { gen: gSatzLesen().gen }),
    P(6, S('Lies und sortiere.', { Tiere: ['__Esel__', '__Maus__', '__Pferd__'], Pflanzen: ['__Rose__', '__Tanne__', '__Gras__'] }, 'Lies jedes Wort leise.', 'Esel, Maus, Pferd / Rose, Tanne, Gras.', { lies: true })),
    P(4, B('Lies die Sätze. Stimmt das?', [['__Eine Katze kann miauen.__', true], ['__Der Schnee ist heiß.__', false], ['__Im Buch kann man lesen.__', true], ['__Ein Fisch hat Beine.__', false]], 'Lies jeden Satz bis zum Punkt.', 'Schnee ist kalt und Fische haben Flossen.', { lies: true })),
    P(4, A('Verbinde das gleiche Wort.', [['laufen', '__laufen__'], ['kaufen', '__kaufen__'], ['Laub', '__Laub__'], ['Raub', '__Raub__']], 'Achte auf den Anfang.', 'l, k, L, R: Der Anfang macht den Unterschied.')),
    P(4, O('Baue den Satz.', ['__Der__', '__Bär__', '__sucht__', '__Honig.__'], 'Das große Der steht am Anfang.', 'Der Bär sucht Honig.', { quer: true, lies: true })),
    P(3, K('Tippe alle Wörter an, die man essen kann.', '[__Apfel__] __Lampe__ [__Brot__] __Schuh__ [__Käse__] __Seife__', 'Denk an deine Brotzeit.', 'Apfel, Brot, Käse. Guten Appetit!', { lies: true })),
    P(3, E('Lies den Satz und tippe ihn ab.', ['Ich kann das lesen.'], 'Großer Anfang und Punkt am Ende!', 'Da steht: **Ich kann das lesen.** Stimmt genau!', { vis: SS('Ich kann das lesen.'), streng: true, lies: true })),
    P(3, M('Was hilft dir, gut lesbar zu schreiben? Kreuze alle an.', ['Abstand zwischen den Wörtern lassen', 'das Blatt mit der anderen Hand festhalten', 'den Stift locker halten'], ['immer ganz fest drücken', 'alle Wörter aneinanderkleben'], 'Denk an deine lockere Hand.', 'Abstand, festes Blatt und lockerer Stift: So kann jeder deine Schrift lesen.')),
  ],
};

export default [ie, wunsch, satzarten, schrift];
