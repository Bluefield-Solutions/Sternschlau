// Deutsch Klasse 1, Teil D: Buchstabengruppen 7 und 8, Sätze
import { H, W, M, B, E, L, A, O, S, K, D, V, SP, Z, DR, lies, s, P, G, GP, WB, MB, SB, bi, im, namen, gAnlaut, gWortBild, gBildWort, gBauen, gFehltX, gDiktat, gAbcReihe, gAbcNachbar } from './_k12-deutsch-hilfen.js';

// ---------------------------------------------------------------- Buchstaben 7: Ä Ö Ü Eu J V
const l7 = ['Bär', 'Käse', 'Löwe', 'Flöte', 'König', 'Tür', 'Eule', 'Euro', 'Feuer', 'Vogel', 'Vase', 'Vulkan', 'Löffel', 'Käfer', 'Küken', 'Flugzeug', 'Bücher', 'Hände', 'Füller', 'Känguru', 'Jo-Jo'];
const f7 = [['B{ä}r', ['a', 'ö']], ['K{ä}se', ['a', 'ü']], ['L{ö}we', ['o', 'ü']], ['Fl{ö}te', ['o', 'ü']], ['T{ü}r', ['u', 'ö']], ['L{ö}ffel', ['o', 'ä']], ['K{ü}ken', ['u', 'ä']], ['F{ü}ller', ['u', 'ö']], ['K{ä}fer', ['a', 'ö']], ['H{ä}nde', ['a', 'ü']], ['B{ü}cher', ['u', 'ä']],
  ['{Eu}le', ['Ei', 'Au']], ['{Eu}ro', ['Ei', 'Au']], ['F{eu}er', ['ei', 'au']], ['Flugz{eu}g', ['ei', 'au']], ['{V}ogel', ['F', 'W'], '**Vogel** klingt wie mit F. Man schreibt aber **V**.'], ['{V}ase', ['F', 'W'], '**Vase** klingt wie mit W. Man schreibt aber **V**.']];
const MACHT = [['Der Fisch', 'schwimmt.'], ['Die Uhr', 'tickt.'], ['Das Feuer', 'knistert.'], ['Das Flugzeug', 'landet.'], ['Das Telefon', 'klingelt.'], ['Der Frosch', 'quakt.'], ['Die Kuh', 'muht.'], ['Der Hahn', 'kräht.'], ['Die Sonne', 'scheint.'], ['Der Wind', 'weht.'], ['Der Hund', 'bellt.'], ['Die Biene', 'summt.']];
const gMacht = () => G(r => { const l = r.sample(MACHT, 4); return A('Baue Sätze. Welcher Anfang passt zu welchem Ende?', l, 'Fang mit dem Satz an, bei dem du sicher bist.', `${l.map(x => x.join(' ')).join(' ')}`, lies); });
const ZAHLW = ['Ali malt.', 'Der Hund schläft.', 'Mia hat ein Rad.', 'Wir essen Eis.', 'Der Igel frisst einen Apfel.', 'Im Teich ist ein Frosch.', 'Oma und Opa lachen.', 'Der alte Bus ist rot.', 'Emma liest.', 'Das Auto fährt in die Stadt.', 'Papa kocht heute Suppe.', 'Lina baut mit Tom ein Haus.'];
const gZahlW = () => GP(ZAHLW, t => { const n = t.split(' ').length; return E('Wie viele Wörter hat der Satz? Schreibe die Zahl.', [String(n)], 'Tippe beim Lesen auf jedes Wort. Zwischen zwei Wörtern ist eine Lücke.', `${t.split(' ').join(' | ')} Das sind **${n}** Wörter.`, { vis: DR(t), lies: true, num: true }); });
const eule = Z('Die müde Eule', 'Es ist Tag.\nDie Eule ist müde und will schlafen.\nDa übt der Löwe Flöte: Tüdelü!\nDie Eule ruft: Üb doch in der Nacht!\nJa, sagt der Löwe, aber da schlafe ich.');
const moewe = Z('Die freche Möwe', 'Jana hat ein Brot mit Käse dabei.\nAm Himmel fliegt eine Möwe.\nHui! Nun ist der Käse weg.\nJana lacht: Guten Appetit, du Dieb!');
const b7 = {
  id: 'k1-deutsch-buchstaben-7', kurz: 'Ä, Ö, Ü mit Punkten, dazu Eu, J und V', bild: 'owl',
  ziele: ['Ich erkenne Ä, Ö, Ü, Eu, J und V.', 'Ich weiß, was die zwei Punkte verändern.', 'Ich weiß: V kann wie F oder wie W klingen.'],
  lp: ['D1/2 2.2', 'D1/2 2.3', 'D1/2 3.1', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 Umlaute und Zwielaute, Einzahl und Mehrzahl; 4.4 Umlaute, Merkwörter mit V; 2.2 und 2.3 kurze Geschichten lesen und Fragen beantworten',
  lernen: [
    { t: 'text', titel: 'Drei Buchstaben mit Hut', bild: ['bear', 'lion', 'door'], text: 'A, O und U können zwei Punkte tragen.\nDann heißen sie **Ä**, **Ö** und **Ü**.\nBär, Löwe, Tür: Hörst du sie in der Mitte?', merke: 'Ä, Ö und Ü nennt man **Umlaute**.' },
    { t: 'schritte', titel: 'Zwei Punkte, viele Vögel', schritte: [{ text: 'Hier sitzt ein Vogel.', vis: DR('Vogel') }, { text: 'Jetzt kommen Punkte dazu …', vis: DR('Vögel') }, { text: 'Und schon sind es viele!', vis: { v: 'bilder', n: 5, bild: 'bird' } }] },
    { t: 'text', titel: 'Eu wie Eule', bild: ['owl', 'euro-banknote', 'fire'], text: '**E** und **u** sind ein Team: **Eu**.\nEule und Euro fangen damit an.\nIn Feuer steckt es in der Mitte.' },
    { t: 'text', titel: 'J wie Jo-Jo', bild: ['yo-yo', 'martial-arts-uniform'], text: 'Das **J** hat unten einen Haken.\nJo-Jo, Judo und Januar fangen damit an.\nUnd natürlich das schönste Wort: **Ja**!' },
    { t: 'text', titel: 'V, der Verkleidungskünstler', bild: ['bird', 'amphora'], text: 'In **Vogel** klingt das V wie ein F.\nIn **Vase** klingt es wie ein W.\nWörter mit V musst du dir einfach merken.' },
    { t: 'frage', item: L('Was fehlt?', 'L{ö}we', ['o', 'ü'], 'Dein Mund wird rund und spitz.', '**Löwe**', { bild: 'lion', sag: 'Löwe. Was fehlt in Löwe?', ...lies }) },
    { t: 'versuch', titel: 'Punkte-Jagd', material: ['Zettel und Stift'], schritte: ['Geh durch die Wohnung. Such ein Ding, das es **einmal** gibt: ein Buch.', 'Sag dann: **viele** Bücher. Hörst du das ü?', 'Male das Ding auf und setze zwei Punkte daneben.', 'Tipp: Glas, Topf, Schrank, Stuhl, Zahn, Hut.'], frage: 'Aus welchem Buchstaben wird ein ä?', antwort: 'Aus **a** wird **ä**: Glas – Gläser. Aus **o** wird **ö**: Topf – Töpfe. Aus **u** wird **ü**: Stuhl – Stühle.' },
    { t: 'text', titel: 'V-Wörter zum Merken', bild: 'bird', text: 'Diese Wörter schreibst du mit **V**, auch wenn du F hörst:\n**V**ater, **V**ogel, **v**ier, **v**iel, **v**on, **v**or.\nMein Merksatz: **V**ier **V**ögel fliegen **v**or **V**ater. Erfinde einen eigenen!' },
    { t: 'wusste', bild: 'scroll', text: 'Die zwei Punkte auf dem Ü waren früher ein winziges e. Die Schreiber hatten es eilig. So wurden Punkte daraus!' },
  ],
  ueben: [
    ...s(1,
      SP('Ä', 'Spure das große Ä nach. Erst A, dann die Punkte!'), SP('Ö', 'Spure das große Ö nach.'), SP('Ü', 'Spure das große Ü nach.'), SP('Eu', 'Spure Eu nach.'), SP('J', 'Spure das große J nach.'), SP('V', 'Spure das große V nach.'),
      gAnlaut(['Eule', 'Euro', 'Jo-Jo', 'Judo', 'Jacke', 'Vogel', 'Vase', 'Vulkan', 'Vampir', 'Eis', 'Auto'], ['Eu', 'J', 'V', 'Ei', 'Au', 'M', 'K', 'L']),
      A('Verbinde groß und klein.', [['Ä', 'ä'], ['Ö', 'ö'], ['Ü', 'ü'], ['J', 'j'], ['Eu', 'eu']], 'Achte auf Form und Punkte.', 'Ä ä, Ö ö, Ü ü, J j, Eu eu.', lies),
      K('Tippe alle Wörter mit **ü** an.', '[Tür] Bär [grün] Löwe [fünf] neu [Küken]', 'Suche das u mit den zwei Punkten.', 'Tür, grün, fünf, Küken.', lies)),
    ...s(2,
      SP('ä', 'Spure das kleine ä nach.'), SP('ö', 'Spure das kleine ö nach.'), SP('ü', 'Spure das kleine ü nach.'), SP('j', 'Spure das kleine j nach.'),
      gFehltX(f7), gBauen(['L-ö-w-e', 'K-ä-s-e', 'Eu-l-e', 'F-eu-e-r', 'V-o-g-e-l', 'F-l-ö-t-e', 'T-ü-r', 'K-ä-f-e-r', 'Kän-gu-ru', 'J-u-d-o', 'V-a-s-e']),
      A('Eins und viele. Verbinde.', [['Hut', 'Hüte'], ['Hand', 'Hände'], ['Buch', 'Bücher'], ['Vogel', 'Vögel']], 'Bei vielen kommen Punkte dazu.', 'Hut – Hüte, Hand – Hände, Buch – Bücher, Vogel – Vögel.', lies),
      S('Wie klingt das V? Sortiere.', { 'wie in Vogel': ['Vater', 'vier', 'voll'], 'wie in Vase': ['Vulkan', 'Klavier', 'Vampir'] }, 'Finger an die Lippe: Kitzelt es? Dann klingt es wie in Vase.', 'Vater, vier, voll / Vulkan, Klavier, Vampir.', { sag: 'Wie klingt das V? Wie in Vogel oder wie in Vase? Klavier, Vampir, Vater, vier, voll, Vulkan.' })),
    ...s(3,
      gWortBild(l7), gBildWort([['Löwe', 'Möwe', 'Löwin', 'lose'], ['Käse', 'Käfer', 'Nase', 'Kasse'], ['Tür', 'Tor', 'Tier', 'für'], ['Eule', 'Beule', 'Eile', 'Euro'], ['Bär', 'Bar', 'Beere', 'Tür'], ['Vogel', 'Vögel', 'Kugel', 'Vater'], ['Löffel', 'Löwe', 'Waffel', 'Löcher'], ['Küken', 'Kuchen', 'Küche', 'Kühe'], ['Flöte', 'Flotte', 'Flut', 'Kröte'], ['Feuer', 'Feier', 'neu', 'Eule']]),
      gDiktat(['Löwe', 'Käse', 'Eule', 'Flöte', 'Tür', 'Euro', 'Vogel', 'Vase', 'Feuer', 'Käfer', 'Judo', 'Löffel']),
      W('Lies die Geschichte. Warum kann die Eule nicht schlafen?', ['Der Löwe übt Flöte.', 'Der Löwe ist müde.', 'Es ist Nacht.', 'Die Eule übt Flöte.'], 'Was macht der Löwe?', 'Tüdelü! Der Löwe übt Flöte.', { vis: eule, ...lies }),
      W('Lies die Geschichte. Wann schläft der Löwe?', ['in der Nacht', 'am Tag', 'im Winter'], 'Was sagt der Löwe am Ende?', 'Der Löwe schläft **in der Nacht**. Die Eule ist da gerade wach!', { vis: eule, ...lies }),
      B('Wahr oder Unsinn?', [['Eulen können fliegen.', true], ['Käse ist ein Tier.', false], ['Feuer kann brennen.', true], ['Ein Löwe hat Flügel.', false]], 'Mach dir ein Bild im Kopf.', 'Ein Löwe mit Flügeln? Den gibt es nur im Märchen.', lies),
      V('Fünf junge Vögel üben Flöte.', 'Lies laut und deutlich.')),
  ],
  probe: [
    P(2, { gen: gFehltX(f7).gen }), P(2, { gen: gWortBild(l7).gen }), P(2, { gen: gDiktat(['Löwe', 'Käse', 'Eule', 'Flöte', 'Tür', 'Euro', 'Vogel', 'Vase', 'Käfer']).gen }),
    P(4, A('Verbinde Bild und Wort.', [[':bear:', 'Bär'], [':spoon:', 'Löffel'], [':door:', 'Tür'], [':fire:', 'Feuer']], 'Achte auf ä, ö, ü und eu.', 'Bär, Löffel, Tür, Feuer.', lies)),
    P(5, A('Eins und viele. Verbinde.', [['Kuh', 'Kühe'], ['Zahn', 'Zähne'], ['Ofen', 'Öfen'], ['Bruder', 'Brüder'], ['Mutter', 'Mütter']], 'Welche Wörter sehen fast gleich aus?', 'Kuh – Kühe, Zahn – Zähne, Ofen – Öfen, Bruder – Brüder, Mutter – Mütter.', lies)),
    P(4, S('Eu oder Ei? Lies und sortiere.', { eu: ['Eule', 'Freund', 'heute'], ei: ['Leiter', 'Eimer', 'kleine'] }, 'Lies laut. Was hörst du?', 'Eule, Freund, heute / Leiter, Eimer, kleine.', lies)),
    P(4, O('Baue den Satz.', ['Der', 'Löwe', 'übt', 'heute', 'Flöte.'], 'Wer übt? Der Satz beginnt mit Der.', '**Der Löwe übt heute Flöte.**', { quer: true, sag: 'Baue den Satz: Der Löwe übt heute Flöte.', ...lies })),
    P(3, W('Lies die Geschichte. Wer hat den Käse?', [':bird:', ':mouse:', ':dog:'], 'Wer fliegt am Himmel?', 'Die **Möwe** hat den Käse. Eine Möwe ist ein Vogel.', { vis: moewe, ...lies })),
    P(4, B('Lies die Geschichte. Stimmt es?', [['Jana hat Brot und Käse.', true], ['Die Möwe fliegt am Himmel.', true], ['Jana weint.', false], ['Der Dieb ist eine Möwe.', true]], 'Suche den Satz in der Geschichte.', 'Jana weint nicht. Sie lacht!', { vis: moewe, ...lies })),
    P(4, L('Welche Wörter passen?', 'Im {Januar} ist es oft kalt. Der {Vogel} ruht auf dem Baum.', ['Feuer', 'Euro'], 'Was ist ein Monat? Wer kann auf dem Baum sein?', 'Im Januar ist es oft kalt. Der Vogel ruht auf dem Baum.', lies)),
    P(4, K('Tippe alle Wörter mit **eu** an.', '[neu] fein [Beule] Käse [Freund] laut [Leute] Seil', 'eu klingt wie der Anfang von Eule.', 'neu, Beule, Freund, Leute.', lies)),
    P(3, D('Die Eule ist müde.', 'Denk an die Punkte auf dem ü.', '**Die Eule ist müde.**', { f: 'Hör genau zu und schreibe den Satz.' })),
    P(3, M('Wo hörst du am Anfang das Gleiche wie bei Fisch? Kreuze alle an.', ['Vogel', 'Vater', 'vier'], ['Vase', 'Vulkan'], 'Hier geht es ums Hören, nicht ums Schreiben.', 'Vogel, Vater, vier klingen wie mit F. Vase und Vulkan klingen wie mit W.', { sag: 'Wo hörst du am Anfang das Gleiche wie bei Fisch? Vase, Vater, vier, Vogel, Vulkan.' })),
  ],
};

// ---------------------------------------------------------------- Buchstaben 8: St Sp Pf Qu C X Y ß
const l8 = ['Stern', 'Stift', 'Stuhl', 'Stiefel', 'Stein', 'Spinne', 'Spiegel', 'Pferd', 'Pfanne', 'Pfeil', 'Pflanze', 'Qualle', 'Computer', 'Clown', 'Hexe', 'Taxi', 'Axt', 'Teddy', 'Fuß', 'Apfel', 'Topf', 'Katze', 'Schnecke', 'Rucksack', 'Fuchs'];
const f8 = [['{St}ern', ['Sp', 'Sch'], 'Du hörst Scht, du schreibst **St**: **Stern**.'], ['{St}uhl', ['Sp', 'Sch'], 'Du hörst Scht, du schreibst **St**: **Stuhl**.'], ['{St}ein', ['Sp', 'Sch'], 'Du hörst Scht, du schreibst **St**: **Stein**.'], ['{Sp}inne', ['St', 'Sch'], 'Du hörst Schp, du schreibst **Sp**: **Spinne**.'], ['{Sp}iegel', ['St', 'Sch'], 'Du hörst Schp, du schreibst **Sp**: **Spiegel**.'],
  ['{Pf}erd', ['F', 'P']], ['{Pf}anne', ['F', 'P']], ['A{pf}el', ['p', 'f']], ['To{pf}', ['p', 'f']], ['{Qu}alle', ['K', 'W'], '**Qualle**: Q und u gehören immer zusammen.'], ['{C}omputer', ['K', 'Z'], '**Computer** ist ein Merkwort mit C.'], ['{C}lown', ['K', 'G'], '**Clown** ist ein Merkwort mit C.'], ['He{x}e', ['ch', 's']], ['Ta{x}i', ['ch', 'z']], ['Tedd{y}', ['i', 'ie'], 'Am Ende hörst du ein i. Bei **Teddy** schreibst du **y**.'], ['Fu{ß}', ['s', 'z']], ['Stra{ß}e', ['s', 'z']]];
const xenia = Z('Hexe Xenia', 'Hexe Xenia hext einen Topf Suppe.\nHex, hex! Da hüpft ein Frosch aus dem Topf.\nQuak! Viel zu heiß!\nXenia pustet.\nDann essen beide lieber Quark.');
const stau = Z('Im Stau', 'Das Taxi steht im Stau.\nEin Pferd trabt vorbei.\nEs schaut in das Taxi und wiehert.\nDer Fahrer lacht: Du bist heute schneller als ich!');
const b8 = {
  id: 'k1-deutsch-buchstaben-8', kurz: 'Die letzten Buchstaben: Jetzt kannst du alle!', bild: 'party-popper',
  ziele: ['Ich kann Wörter mit St und Sp richtig lesen.', 'Ich erkenne Pf, Qu, C, X, Y und ß.', 'Ich kenne alle Buchstaben und lerne ihre Reihenfolge.'],
  lp: ['D1/2 1.2', 'D1/2 2.2', 'D1/2 2.3', 'D1/2 3.1', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 2.2 Buchstabenverbindungen erlesen; 4.4 Buchstabenverbindungen St, Sp, Qu und Merkwörter richtig schreiben, Alphabet; 1.2 deutlich sprechen',
  lernen: [
    { t: 'text', titel: 'St und Sp tragen eine Maske', bild: ['star', 'spider'], text: 'Sprich: Stern. Hörst du am Anfang ein Sch?\nTrotzdem schreibst du nur **St**.\nBei Spinne ist es genauso: Du schreibst **Sp**.', merke: 'Am Anfang hörst du Sch, aber du schreibst nur S.' },
    { t: 'text', titel: 'Pf: erst zu, dann pusten', bild: ['horse', 'shallow-pan-of-food', 'red-apple'], text: 'Bei **Pf** gehen die Lippen erst zu, dann pustest du.\n**Pf**erd, **Pf**anne, A**pf**el.\nProbiere es vor dem Spiegel aus!' },
    { t: 'text', titel: 'Q ist nie allein', bild: 'jellyfish', text: 'Das **Q** hat immer seinen Freund **u** dabei: **Qu**.\nQualle, Quark, Quatsch.\nOhne u geht das Q nicht aus dem Haus.' },
    { t: 'text', titel: 'Die Seltenen: C, X und Y', bild: ['desktop-computer', 'taxi', 'teddy-bear'], text: '**C** wie Computer und Clown.\n**X** steckt in Taxi, Hexe und Axt.\n**Y** steht oft am Ende: Teddy, Baby, Pony.' },
    { t: 'text', titel: 'Das ß', bild: ['foot', 'motorway'], text: 'Das **ß** heißt Eszett oder scharfes S.\nDu findest es in Fuß, Straße, groß und heiß.\nEs zischt lange und scharf.' },
    { t: 'text', titel: 'Das ganze ABC', bild: 'input-latin-uppercase', text: 'Jetzt kennst du alle Buchstaben. Sie stehen immer in derselben Reihe:\n**A B C D E F G**\n**H I J K L M N**\n**O P Q R S T U**\n**V W X Y Z**' },
    { t: 'versuch', titel: 'Die ABC-Schlange', material: ['26 kleine Zettel', 'ein Stift', 'eine Uhr'], schritte: ['Schreibe auf jeden Zettel einen Buchstaben.', 'Mische alle Zettel.', 'Lege die Schlange von A bis Z auf den Boden. Stoppe die Zeit.', 'Hüpfe daran entlang und sprich jeden Buchstaben.'], frage: 'Welche Buchstaben hast du am längsten gesucht?', antwort: 'Oft sind es die Seltenen: **Q, X, Y, C** und **V**. Beim zweiten Mal geht es schon viel schneller.' },
    { t: 'text', titel: 'Turnen für den Mund', bild: 'mouth', text: 'Zungenbrecher machen deine Aussprache deutlich.\nSprich erst **langsam**, dann schneller:\n**Spinne Sina spinnt spitze Sterne.**\nTrag ihn jemandem vor. Versteht man jedes Wort?' },
    { t: 'wusste', bild: 'trophy', text: 'Kein einziges deutsches Wort fängt mit ß an. Du kannst lange suchen!' },
  ],
  ueben: [
    ...s(1,
      SP('St', 'Spure St nach.'), SP('Sp', 'Spure Sp nach.'), SP('Qu', 'Spure Qu nach. Q ist nie allein!'), SP('X', 'Spure das X nach.'), SP('C', 'Spure das C nach.'), SP('Y', 'Spure das Y nach.'), SP('ß', 'Spure das ß nach.'),
      gAnlaut(['Stern', 'Stuhl', 'Stiefel', 'Spinne', 'Spiegel', 'Pferd', 'Pfanne', 'Pfeil', 'Qualle', 'Clown', 'Computer'], ['St', 'Sp', 'Pf', 'Qu', 'C', 'M', 'L', 'B']),
      SB('**St** oder **Sp**? Sortiere.', { St: ['Stern', 'Stuhl', 'Stiefel'], Sp: ['Spinne', 'Spiegel', 'Spaghetti'] }, 'Sprich langsam. Was kommt nach dem S?', 'Stern, Stuhl, Stiefel / Spinne, Spiegel, Spaghetti.'),
      K('Tippe alle Wörter mit **x** an.', '[Hexe] Hase [Taxi] Tasse [Axt] Ast [boxen]', 'Suche das Kreuz.', 'Hexe, Taxi, Axt, boxen.', lies)),
    ...s(2,
      gFehltX(f8), gBauen(['St-e-r-n', 'Sp-i-nn-e', 'Pf-e-r-d', 'A-pf-e-l', 'T-o-pf', 'Qu-a-ll-e', 'H-e-x-e', 'T-a-x-i', 'Com-pu-ter', 'F-u-ß', 'St-ie-f-e-l']),
      gAbcReihe(4),
      W('Welcher Satz passt zum Bild?', ['Das Pferd fährt Taxi.', 'Das Pferd frisst Äpfel.', 'Der Clown fährt Taxi.'], 'Prüfe: Wer? Und was?', 'Das Pferd fährt Taxi.', { bild: ['horse', 'taxi'], ...lies }),
      A('Was reimt sich? Lies und verbinde.', [['Topf', 'Kopf'], ['Quelle', 'Welle'], ['Fuß', 'Gruß'], ['Stein', 'klein']], 'Lies laut. Achte auf das Ende.', 'Topf – Kopf, Quelle – Welle, Fuß – Gruß, Stein – klein.', lies)),
    ...s(3,
      gWortBild(l8), gAbcNachbar(false), gBildWort([['Stern', 'Stirn', 'Stein', 'gern'], ['Spinne', 'spinnen', 'Stimme', 'Spitze'], ['Pferd', 'Pfad', 'Herd', 'Pfeil'], ['Pfeil', 'Pfeife', 'Pferd', 'steil'], ['Hexe', 'Hecke', 'Hefe', 'Echse'], ['Topf', 'Kopf', 'Zopf', 'Tropf'], ['Qualle', 'Quelle', 'Qualm', 'Quark'], ['Stuhl', 'Stall', 'Schule', 'still'], ['Stift', 'Stiefel', 'Stich', 'Schiff'], ['Teddy', 'Taxi', 'Tee', 'Baby']]),
      W('Lies die Geschichte. Was hüpft aus dem Topf?', [':frog:', ':spider:', ':jellyfish:'], 'Es ruft: Quak!', 'Ein **Frosch** hüpft aus dem Topf.', { vis: xenia, ...lies }),
      W('Lies die Geschichte. Was essen beide am Ende?', ['Quark', 'Suppe', 'Äpfel', 'Pfirsiche'], 'Lies den letzten Satz.', 'Sie essen **Quark**. Der ist nicht so heiß.', { vis: xenia, ...lies }),
      D('Der Stern ist groß.', 'Merke dir: St am Anfang und ß am Ende.', '**Der Stern ist groß.**', { f: 'Hör genau zu und schreibe den Satz.' }),
      V('Spinne Xaver spinnt spitze Sterne.', 'Kannst du das schnell sprechen?')),
  ],
  probe: [
    P(2, { gen: gFehltX(f8).gen }), P(2, { gen: gWortBild(l8).gen }), P(4, { gen: gAbcReihe(5).gen }), P(1, { gen: gAbcNachbar(false).gen }),
    P(4, A('Verbinde Bild und Wort.', [[':womans-boot:', 'Stiefel'], [':pencil:', 'Stift'], [':rock:', 'Stein'], [':chair:', 'Stuhl']], 'Alle fangen mit St an. Lies weiter!', 'Stiefel, Stift, Stein, Stuhl.', lies)),
    P(6, S('Lies und sortiere: Welche Buchstaben stecken im Wort?', { pf: ['Apfel', 'Pfütze', 'Kopf'], x: ['Taxi', 'Text', 'mixen'] }, 'Lies jedes Wort bis zum Ende.', 'Apfel, Pfütze, Kopf / Taxi, Text, mixen.', lies)),
    P(4, O('Baue den Satz.', ['Die', 'Hexe', 'pflanzt', 'einen', 'Apfelbaum.'], 'Der Satz beginnt mit Die.', '**Die Hexe pflanzt einen Apfelbaum.**', { quer: true, sag: 'Baue den Satz: Die Hexe pflanzt einen Apfelbaum.', ...lies })),
    P(3, W('Lies die Geschichte. Wer ist am schnellsten?', ['das Pferd', 'das Taxi', 'der Fahrer'], 'Was sagt der Fahrer am Ende?', 'Das **Pferd**! Das Taxi steht ja im Stau.', { vis: stau, ...lies })),
    P(4, B('Lies die Geschichte. Stimmt es?', [['Das Taxi steht im Stau.', true], ['Das Pferd sitzt im Taxi.', false], ['Der Fahrer lacht.', true], ['Das Taxi ist schneller als das Pferd.', false]], 'Suche den Satz in der Geschichte.', 'Das Pferd schaut nur ins Taxi hinein.', { vis: stau, ...lies })),
    P(4, L('Welche Wörter passen?', 'Der {Clown} hat eine rote Nase. Die {Spinne} hat acht Beine.', ['Computer', 'Straße'], 'Wer hat acht Beine?', 'Der Clown hat eine rote Nase. Die Spinne hat acht Beine.', lies)),
    P(4, K('Tippe alle Wörter mit **ß** an.', '[Fuß] Bus [heiß] Hase [Straße] Tasse [süß] Haus', 'Das ß sieht fast aus wie ein B mit offenem Bauch.', 'Fuß, heiß, Straße, süß.', lies)),
    P(3, D('Das Pferd steht im Stall.', 'Zweimal hörst du Scht. Du schreibst beide Male St.', '**Das Pferd steht im Stall.**', { f: 'Hör genau zu und schreibe den Satz.' })),
  ],
};

// ---------------------------------------------------------------- Sätze lesen und schreiben
const SAETZE = ['Der Hund bellt laut.', 'Die Katze schläft gern.', 'Die Sonne scheint heute.', 'Mia isst ein Eis.', 'Opa liest ein Buch.', 'Der Frosch quakt im Teich.', 'Das Baby lacht laut.', 'Wir spielen im Garten.', 'Das Auto ist blau.', 'Die Biene fliegt weg.', 'Papa kocht eine Suppe.', 'Der Bus kommt gleich.', 'Ein Vogel sitzt im Nest.', 'Leo malt ein Pferd.'];
const klein = t => t[0].toLowerCase() + t.slice(1), ohneP = t => t.replace(/\.$/, '');
const gRichtigSatz = () => GP(SAETZE.filter(t => /^(Der|Die|Das|Ein|Wir) /.test(t)), t => W('Welcher Satz ist richtig geschrieben?', [t, klein(t), ohneP(t), klein(ohneP(t))], 'Vorne groß, hinten ein Punkt.', 'Ein Satz beginnt **groß** und endet mit einem **Punkt**.', lies));
const gSatzBauen = liste => GP(liste, t => O('Robo hat den Satz durcheinandergebracht. Ordne ihn!', t.split(' '), 'Das große Wort ist der Anfang. Der Punkt ist der Schluss.', `**${t}**`, { quer: true, lies: true }));
const gLuecken = () => GP(SAETZE, t => E('Robo hat die Lücken vergessen. Schreibe den Satz richtig auf.', [t], 'Lies laut. Wo endet ein Wort? Und vergiss den Punkt nicht.', `**${t}**`, { vis: DR(t.replace(/ /g, '')), streng: true, lies: true }));
const gFlicken = () => GP(SAETZE.filter(t => /^(Der|Die|Das|Ein|Wir) /.test(t)), t => E('Zwei Fehler! Schreibe den Satz richtig auf.', [t], 'Schau auf den ersten Buchstaben und auf das Ende.', `Vorne groß, hinten Punkt: **${t}**`, { vis: DR(klein(ohneP(t))), streng: true, lies: true }));
const tunWas = [['Der Hahn {kräht}.', ['bellt', 'schwimmt']], ['Die Biene {summt}.', ['miaut', 'liest']], ['Das Pferd {wiehert}.', ['quakt', 'kocht']], ['Der Fisch {schwimmt}.', ['klettert', 'rennt']], ['Das Baby {weint}.', ['bellt', 'fliegt']], ['Der Affe {klettert} auf den Baum.', ['schwimmt', 'leuchtet']], ['Die Lampe {leuchtet}.', ['frisst', 'singt']], ['Das Flugzeug {fliegt} über die Stadt.', ['schwimmt', 'kichert']]];
const saetze = {
  id: 'k1-deutsch-saetze', kurz: 'Aus Wörtern werden Sätze', bild: 'locomotive',
  ziele: ['Ich weiß: Ein Satz beginnt groß und endet mit einem Punkt.', 'Ich lasse zwischen den Wörtern eine Lücke.', 'Ich kann Wörter zu einem Satz ordnen.'],
  lp: ['D1/2 1.2', 'D1/2 1.3', 'D1/2 2.2', 'D1/2 3.1', 'D1/2 3.2', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 den Satz als Sinneinheit erkennen; 4.4 Satzanfang groß, Satzschlusszeichen; 3.1 Abstände einhalten; 3.2 erste eigene Sätze schreiben; 1.2 und 1.3 von Erlebtem erzählen',
  lernen: [
    { t: 'text', titel: 'Ein Satz ist wie ein Zug', bild: ['locomotive', 'railway-car', 'railway-car'], text: 'Die Wörter sind die Wagen. Sie fahren hintereinander.\nVorne ist die große Lok: Das erste Wort beginnt **groß**.\nHinten leuchtet das Schlusslicht: der **Punkt**.', merke: 'Am Satzanfang groß, am Satzende ein Punkt.' },
    { t: 'schritte', titel: 'Wir bauen einen Satz', schritte: [{ text: 'Robo gibt uns drei Wörter.', vis: DR('bellt Hund der') }, { text: 'Wer tut etwas? Der Hund!', vis: DR('der Hund bellt') }, { text: 'Vorne groß, hinten ein Punkt. Fertig!', vis: DR('Der Hund bellt.') }] },
    { t: 'text', titel: 'Wörter brauchen Platz', bild: 'index-pointing-up', text: 'Lies mal: **DerHundbellt.**\nPuh, das ist schwer!\nLass zwischen zwei Wörtern so viel Platz, dass dein Finger dazwischenpasst.' },
    { t: 'versuch', titel: 'Der Satz-Zug auf dem Boden', material: ['5 Zettel', 'ein Stift'], schritte: ['Schreibe auf jeden Zettel ein Wort: **Der** – **Hund** – **bellt** – **laut**. Auf den letzten Zettel malst du einen Punkt.', 'Mische die Zettel und lege den Zug wieder richtig.', 'Lass zwischen den Wagen eine Fußbreite Platz.', 'Lauf am Zug entlang und lies. Am Punkt bleibst du stehen!'], frage: 'Woran erkennst du die Lok?', antwort: 'Am **großen** Anfangsbuchstaben: **D**er. Und der Punkt ist das Schlusslicht.' },
    { t: 'text', titel: 'Ein Satz erzählt etwas Ganzes', bild: 'bear', text: '**der große Bär** … Und? Was ist mit ihm? Da fehlt noch etwas.\n**Der große Bär brummt.** Ja! Jetzt ist es ein Satz.' },
    { t: 'frage', item: W('Was ist ein ganzer Satz?', ['Der Bus hält an.', 'der gelbe Bus', 'an der Schule'], 'Wo erfährst du, was passiert?', '**Der Bus hält an.** Da passiert etwas.', lies) },
    { t: 'schritte', titel: 'Dein erster eigener Text', schritte: [{ text: 'Was hast du heute erlebt? Erzähl es jemandem.', bild: 'speaking-head' }, { text: 'Male ein Bild dazu.', bild: 'artist-palette' }, { text: 'Schreibe einen Satz unter das Bild. Sprich dabei leise mit.', bild: 'pencil' }, { text: 'Lies ihn vor. Vorne groß? Hinten ein Punkt?', bild: 'thumbs-up' }] },
    { t: 'text', titel: 'Erzähl mal!', bild: 'speech-balloon', text: 'Im Erzählkreis spricht immer nur **einer**. Die anderen hören zu und schauen ihn an.\nDu willst auch etwas sagen? Dann melde dich.\nNachher darfst du fragen: **Und was ist dann passiert?**' },
    { t: 'wusste', bild: 'scroll', text: 'In ganz alten Büchern gab es keine Lücken zwischen den Wörtern. Alles klebte aneinander. Zum Glück ist das heute anders!' },
  ],
  ueben: [
    ...s(1,
      gRichtigSatz(), gSatzBauen(['Der Hund bellt.', 'Die Sonne scheint.', 'Das Baby lacht.', 'Ein Vogel singt.', 'Der Bus kommt.', 'Die Ente schwimmt.']),
      A('Wer macht was? Verbinde.', [['Der Frosch', 'quakt.'], ['Die Biene', 'summt.'], ['Der Hund', 'bellt.'], ['Die Katze', 'miaut.']], 'Mach die Geräusche nach!', 'Der Frosch quakt. Die Biene summt. Der Hund bellt. Die Katze miaut.', lies),
      K('Tippe jedes Wort an, mit dem ein Satz anfängt.', '[Der] Hund bellt. [Die] Katze faucht. [Ein] Vogel fliegt weg.', 'Nach jedem Punkt beginnt ein neuer Satz.', 'Drei Punkte, drei Sätze, drei Anfänge.', lies),
      W('Was steht am Ende dieses Satzes?', ['ein Punkt', 'ein großer Buchstabe', 'nichts'], 'Schau ganz nach hinten.', 'Der Punkt sagt: Hier ist der Satz zu Ende.', { vis: DR('Der Igel schläft.') })),
    ...s(2,
      GP(tunWas, ([t, w]) => L('Welches Wort passt?', t, w, 'Stell es dir vor. Geht das?', `**${t.replace(/[{}]/g, '')}**`, lies)), gLuecken(),
      B('Ist das ein ganzer Satz?', [['Der Mond scheint.', true], ['die rote Rose', false], ['Oma lacht.', true], ['mit dem Roller', false]], 'Erfährst du, wer etwas tut und was?', 'Der Mond scheint. Oma lacht. Das sind ganze Sätze.', lies),
      W('Welcher Satz passt zum Bild?', ['Der Affe isst eine Banane.', 'Der Affe isst einen Apfel.', 'Der Bär isst eine Banane.'], 'Prüfe jedes Wort.', 'Der Affe isst eine Banane.', { bild: ['monkey', 'banana'], ...lies }),
      E('Wie viele Sätze sind das?', ['3'], 'Zähle die Punkte.', 'Drei Punkte, also drei Sätze.', { num: true, vis: Z('Regen', 'Es regnet. Paul hat einen Schirm. Seine Füße bleiben trocken.') })),
    ...s(3,
      gFlicken(), gSatzBauen(SAETZE),
      GP(['Der Hund ist nass.', 'Oma hat einen Hut.', 'Das Auto ist rot.', 'Mia malt ein Haus.', 'Der Esel frisst Salat.', 'Wir lesen ein Buch.'], t => D(t, 'Sprich den Satz leise nach. Vorne groß, hinten Punkt.', `**${t}**`, { f: 'Hör genau zu und schreibe den Satz.' })),
      O('Ordne die Sätze zu einer Geschichte.', ['Am Morgen packt Ida den Ranzen.', 'Dann läuft sie zur Schule.', 'In der Pause isst sie einen Apfel.', 'Am Nachmittag ist sie wieder daheim.'], 'Was passiert zuerst am Tag?', 'Morgen – Schulweg – Pause – Nachmittag.', lies),
      L('Welche Wörter fehlen?', '{Der} Clown ist traurig. Seine rote {Nase} ist weg. Da {bringt} ein Hund sie zurück.', ['Punkt', 'der'], 'Am Satzanfang muss das Wort groß sein.', 'Der Clown ist traurig. Seine rote Nase ist weg. Da bringt ein Hund sie zurück.', lies),
      V('Der dicke Dachs deckt das Dach.', 'Lies den Satz erst langsam, dann schnell.')),
    ...s(1,
      gMacht()
    ),
    ...s(2,
      gZahlW()
    ),
  ],
  probe: [
    P(2, { gen: gRichtigSatz().gen }), P(4, { gen: gSatzBauen(SAETZE).gen }), P(3, { gen: gFlicken().gen }), P(3, { gen: gLuecken().gen }),
    P(4, A('Verbinde die Satzteile.', [['Der Bäcker', 'backt Brot.'], ['Die Ärztin', 'hilft Kranken.'], ['Der Vogel', 'baut ein Nest.'], ['Das Schiff', 'fährt auf dem Meer.']], 'Lies jeden Anfang mit jedem Ende.', 'Der Bäcker backt Brot. Die Ärztin hilft Kranken. Der Vogel baut ein Nest. Das Schiff fährt auf dem Meer.', lies)),
    P(4, B('Ist das ein ganzer Satz?', [['Das Eis schmilzt.', true], ['ein kleiner Igel', false], ['Tim hüpft.', true], ['auf dem Baum', false]], 'Passiert da etwas?', 'Das Eis schmilzt. Tim hüpft.', lies)),
    P(3, K('Tippe jedes Wort an, mit dem ein Satz anfängt.', '[Heute] ist es heiß. [Wir] gehen ins Freibad. [Das] Wasser ist kalt.', 'Schau, was nach dem Punkt kommt.', 'Heute, Wir, Das.', lies)),
    P(2, E('Wie viele Sätze sind das?', ['4'], 'Zähle die Punkte.', 'Vier Punkte, vier Sätze.', { num: true, vis: Z('Der Ball', 'Der Ball rollt weg. Er rollt den Berg hinunter. Lina rennt. Sie fängt ihn.') })),
    P(3, L('Welche Wörter fehlen?', 'Im Zoo {schläft} der Löwe. Die Affen {klettern}. Der Elefant {trinkt} Wasser.', ['leuchtet'], 'Welches Wort passt zu welchem Tier?', 'Der Löwe schläft. Die Affen klettern. Der Elefant trinkt Wasser.', lies)),
    P(3, D('Der Bär sucht Honig.', 'Vier Wörter und ein Punkt.', '**Der Bär sucht Honig.**', { f: 'Hör genau zu und schreibe den Satz.' })),
    P(4, O('Ordne die Sätze zu einer Geschichte.', ['Tom findet einen Kern.', 'Er steckt ihn in die Erde.', 'Jeden Tag gießt er ihn.', 'Nun wächst eine kleine Pflanze.'], 'Was muss zuerst passieren?', 'Kern finden – einpflanzen – gießen – wachsen.', lies)),
    P(2, W('Welcher Satz passt zum Bild?', ['Die Maus fährt Zug.', 'Die Maus fährt Rad.', 'Die Katze fährt Zug.'], 'Prüfe jedes Wort.', 'Die Maus fährt Zug.', { bild: ['mouse', 'train'], ...lies })),
  ],
};

export default [b7, b8, saetze];
