// Deutsch Klasse 1, Teil C: Buchstabengruppen 5 bis 8
import { H, W, M, B, E, L, A, O, S, K, D, V, SP, Z, DR, lies, s, P, G, GP, WB, MB, SB, AB, bi, im, an, namen, gAnlaut, gWo, gWortBild, gBildWort, gBauen, gFehlt, gDiktat, gJagd } from './_k12-deutsch-hilfen.js';

/** „B oder P?“: zwei Buchstaben, die ähnlich klingen */
const gHart = gruppen => GP(gruppen.flatMap(([a, b, la, lb]) => [...la.map(w => [w, a, b]), ...lb.map(w => [w, b, a])]), ([w, z, x]) =>
  W(`**${[z, x].sort().join('** oder **')}**?`, [z, x], 'Halte die Hand vor den Mund. Bei P, T und K spürst du einen kräftigen Luftstoß.', `**${w}** beginnt mit **${z}**.`, { bild: bi(w), sag: `${w}. Womit fängt ${w} an: ${[z, x].sort().join(' oder ')}?`, lies: true }));

// ---------------------------------------------------------------- Buchstaben 5: K P B G
const B5 = ['K', 'P', 'B', 'G', 'D', 'T', 'M', 'L', 'R', 'S', 'W', 'F', 'H'];
const l5 = ['Kamel', 'Kiwi', 'Koala', 'Paket', 'Palme', 'Lampe', 'Banane', 'Brot', 'Bus', 'Boot', 'Ball', 'Baum', 'Bett', 'Blume', 'Birne', 'Gabel', 'Igel', 'Gans', 'Gras', 'Regen', 'Krone', 'Krake', 'Tiger', 'Korb', 'Wolke', 'Gurke', 'Burg', 'Berg', 'Brille', 'Kaktus', 'Krokodil', 'Papagei', 'Rakete', 'Paprika', 'Pokal', 'Gorilla', 'Giraffe', 'Gitarre', 'Auge', 'Karotte', 'Kartoffel', 'Traktor', 'Trompete', 'Tulpe', 'Raupe', 'Taube', 'Opa', 'Glas'];
const hart = [['B', 'P', ['Ball', 'Banane', 'Bus', 'Birne', 'Baum', 'Bett'], ['Pilz', 'Palme', 'Pinguin', 'Paket', 'Papagei', 'Pokal', 'Panda']], ['G', 'K', ['Gabel', 'Gans', 'Gitarre', 'Gorilla', 'Gurke', 'Garten'], ['Kamel', 'Kuh', 'Katze', 'Koala', 'Kerze', 'Koffer']], ['D', 'T', ['Dino', 'Dose', 'Daumen', 'Delfin'], ['Tiger', 'Tomate', 'Tor', 'Tasse', 'Telefon', 'Tulpe']]];
const pirat = Z('Pirat Paul', 'Das ist Pirat Paul.\nPaul hat ein Boot und einen Papagei.\nDer Papagei ruft: Kakao! Kakao!\nPaul gibt dem Papagei Kakao.\nDa ruft der Papagei: Und mein Keks?');
const igel = Z('Im Garten', 'Opa ist im Garten.\nDa ist ein Igel!\nDer Igel hat Durst.\nOpa gibt dem Igel Wasser.');
const b5 = {
  id: 'k1-deutsch-buchstaben-5', kurz: 'K, P, B und G: Komm an Bord, Pirat!', bild: 'parrot',
  ziele: ['Ich erkenne K, P, B und G, groß und klein.', 'Ich höre den Unterschied zwischen B und P, G und K, D und T.', 'Ich kann kurze Geschichten lesen.'],
  lp: ['D1/2 2.2', 'D1/2 2.3', 'D1/2 3.1', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.4 ähnlich klingende Laute unterscheiden; 2.2 Wörter und kurze Geschichten lesen; 2.3 Fragen zum Text beantworten; 3.1 Druckschrift',
  lernen: [
    { t: 'text', titel: 'K wie Kamel', bild: ['camel', 'cow', 'crown'], text: 'Das **K** streckt einen Arm hoch und ein Bein vor.\nKamel, Kuh, Krone fangen mit K an.\nDas kleine **k** sieht fast genauso aus.' },
    { t: 'text', titel: 'P wie Papagei', bild: ['parrot', 'penguin', 'palm-tree'], text: 'Das große **P** hat oben einen Bauch.\nDas kleine **p** taucht unter die Linie.\nPapagei, Pinguin, Palme fangen mit P an.' },
    { t: 'text', titel: 'B wie Banane', bild: ['banana', 'soccer-ball', 'bear'], text: 'Das große **B** hat zwei Bäuche.\nDas kleine **b** hat nur einen, und der schaut nach rechts.\nBanane, Ball, Bär fangen mit B an.' },
    { t: 'text', titel: 'G wie Gabel', bild: ['goose', 'guitar', 'giraffe'], text: 'Das **G** ist rund und hat innen eine kleine Stufe.\nGans, Gitarre, Giraffe fangen mit G an.\nDas kleine **g** taucht auch unter die Linie.' },
    { t: 'versuch', titel: 'Der Papier-Trick', material: ['ein kleines Stück Papier'], schritte: ['Halte das Papier vor deinen Mund.', 'Sprich: Papa.', 'Sprich: Baby.'], frage: 'Wann wackelt das Papier mehr?', antwort: 'Bei Papa! Das P pustet kräftig. Das B ist sanft. So hörst du den Unterschied auch bei T und D, bei K und G.' },
    { t: 'frage', item: W('**B** oder **P**?', ['P', 'B'], 'Denk an den Papier-Trick.', '**Palme** beginnt mit **P**.', { bild: 'palm-tree', sag: 'Palme. Womit fängt Palme an: B oder P?', ...lies }) },
    { t: 'frage', item: W('Lies das Wort. Welches Bild passt?', [':fork-and-knife-with-plate:', ':goose:', ':cucumber:'], 'Lies: Ga … bel.', 'Da steht **Gabel**.', { vis: DR('Gabel'), ...lies }) },
    { t: 'text', titel: 'Ab in den Keller', bild: 'house', text: 'Das Buchstaben-Haus hat auch einen Keller.\n**p** und **g** strecken ein Bein nach unten in den Keller.\n**b** und **k** strecken den Arm nach oben ins Dach.\nSo verwechselst du **b** und **p** nicht mehr!' },
    { t: 'wusste', bild: 'house', text: 'Das B war vor langer Zeit das Bild von einem Haus. Aus Bildern wurden Buchstaben!' },
  ],
  ueben: [
    ...s(1,
      SP('K', 'Spure das große K nach.'), SP('P', 'Spure das große P nach.'), SP('B', 'Spure das große B nach. Zwei Bäuche!'), SP('G', 'Spure das große G nach.'),
      gAnlaut(['Kamel', 'Koala', 'Kerze', 'Kiwi', 'Palme', 'Papagei', 'Paket', 'Panda', 'Banane', 'Ball', 'Bus', 'Birne', 'Gabel', 'Gans', 'Gorilla', 'Gurke'], ['K', 'P', 'B', 'G', 'M', 'L', 'S', 'F']),
      A('Verbinde groß und klein.', [['K', 'k'], ['P', 'p'], ['B', 'b'], ['G', 'g'], ['D', 'd']], 'Beim b schaut der Bauch nach rechts, beim d nach links.', 'K k, P p, B b, G g, D d.', lies),
      K('Tippe alle b an. Vorsicht, d und p sehen ähnlich aus!', '[b] d [b] p d [b] p [b] d', 'Das b hat den Bauch rechts unten.', 'Viermal b. Gut geschaut!', lies),
      MB('Koala Karl packt nur Sachen mit K ein. Kreuze alle an.', ['Koffer', 'Kerze', 'Karotte'], ['Gabel', 'Ball'], 'K pustet kräftig, G ist sanft.', 'Koffer, Kerze, Karotte. Gute Reise, Karl!')),
    ...s(2,
      SP('k', 'Spure das kleine k nach.'), SP('p', 'Spure das kleine p nach.'), SP('b', 'Spure das kleine b nach.'), SP('g', 'Spure das kleine g nach.'),
      gHart(hart),
      gFehlt(['{K}amel', '{P}alme', '{B}aum', '{G}abel', '{G}ans', '{B}us', '{K}rone', 'I{g}el', 'La{m}pe', 'Lam{p}e', 'Ga{b}el', 'Wol{k}e', 'Rau{p}e', 'Ti{g}er'], B5),
      gBauen(['Ba-na-ne', 'Ra-ke-te', 'Pa-pa-gei', 'Kro-ko-dil', 'Pa-pri-ka', 'B-r-o-t', 'I-g-e-l', 'Ko-a-la', 'Go-ril-la', 'L-a-m-p-e', 'B-u-s', 'O-p-a']),
      A('Lies die Farben und verbinde.', [[':blue-circle:', 'blau'], [':yellow-circle:', 'gelb'], [':brown-circle:', 'braun'], [':red-circle:', 'rot']], 'blau und braun fangen gleich an. Lies weiter!', 'blau, gelb, braun, rot.', lies),
      W('Welcher Satz passt zum Bild?', ['Der Papagei badet.', 'Der Papagei bellt.', 'Der Pinguin badet.'], 'Lies jedes Wort genau.', 'Der Papagei badet.', { bild: ['parrot', 'bathtub'], ...lies })),
    ...s(3,
      gWortBild(l5), gBildWort([['Gabel', 'Kabel', 'Nagel', 'Gebell'], ['Bus', 'Bob', 'Kuss', 'Busse'], ['Lampe', 'Rampe', 'Lappen', 'Palme'], ['Birne', 'Bruder', 'Berg', 'Brille'], ['Krone', 'Kran', 'Karotte', 'Krake'], ['Gurke', 'Gurt', 'Burg', 'Wolke'], ['Rakete', 'Paket', 'Karte', 'Raupe'], ['Kamel', 'Karamell', 'Kamin', 'Kamera'], ['Brille', 'Grille', 'Birne', 'Brett'], ['Tiger', 'Tigerin', 'Tag', 'Tinte']]),
      gDiktat(['Opa', 'Bus', 'Brot', 'Baum', 'Banane', 'Lampe', 'Palme', 'Gabel', 'Igel', 'Tiger', 'Rakete', 'Kamel', 'Regen', 'Tulpe']),
      W('Lies die Geschichte. Was will der Papagei zuerst?', ['Kakao', 'Brot', 'Wasser', 'einen Ball'], 'Was ruft er zweimal?', 'Er ruft: Kakao! Kakao!', { vis: pirat, ...lies }),
      W('Lies die Geschichte. Was will der Papagei am Ende?', ['einen Keks', 'ein Boot', 'ein Bett', 'einen Hut'], 'Lies den letzten Satz.', 'Und mein Keks? Der Papagei hat immer Hunger!', { vis: pirat, ...lies }),
      B('Wahr oder Unsinn?', [['Bananen sind blau.', false], ['Ein Kamel hat Beine.', true], ['Im Brot ist ein Boot.', false], ['Ein Papagei hat Federn.', true]], 'Mach dir ein Bild im Kopf.', 'Bananen sind gelb. Und ein Boot passt nicht ins Brot!', lies),
      V('Bruno Biber baut braune Boote.', 'Schaffst du den Zungenbrecher?')),
    ...s(1,
      gJagd([['K', 'k'], ['P', 'p'], ['B', 'b'], ['G', 'g']], ['R', 'H', 'h', 'D', 'd', 'O', 'o', 'E', 'X', 'q', 'T', 'a'])
    ),
  ],
  probe: [
    P(1, { gen: gHart(hart).gen }), P(2, { gen: gWortBild(l5).gen }), P(2, { gen: gDiktat(['Opa', 'Bus', 'Brot', 'Baum', 'Banane', 'Lampe', 'Palme', 'Gabel', 'Igel', 'Tiger', 'Rakete', 'Kamel']).gen }),
    P(2, { gen: gFehlt(['{K}rone', '{P}aket', '{B}rot', '{G}ras', '{B}irne', 'I{g}el', 'Lam{p}e', 'Ga{b}el', 'Wol{k}e', 'Gur{k}e', 'Tau{b}e', 'Re{g}en'], B5).gen }),
    P(4, A('Verbinde Bild und Wort.', [[':crown:', 'Krone'], [':octopus:', 'Krake'], [':basket:', 'Korb'], [':crocodile:', 'Krokodil']], 'Alle fangen mit K an. Lies weiter!', 'Krone, Krake, Korb, Krokodil.', lies)),
    P(6, SB('Womit fangen die Wörter an? Sortiere.', { B: ['Banane', 'Bett', 'Birne'], P: ['Pilz', 'Panda', 'Pokal'] }, 'Papier-Trick: Bei P wackelt es.', 'Banane, Bett, Birne / Pilz, Panda, Pokal.')),
    P(4, O('Baue den Satz.', ['Das', 'Krokodil', 'badet', 'gern.'], 'Groß anfangen, mit Punkt aufhören.', '**Das Krokodil badet gern.**', { quer: true, sag: 'Baue den Satz: Das Krokodil badet gern.', ...lies })),
    P(3, M('Was kann fliegen? Lies und kreuze alle an.', ['Rakete', 'Taube', 'Papagei'], ['Boot', 'Kamel', 'Traktor'], 'Was siehst du manchmal am Himmel?', 'Rakete, Taube und Papagei fliegen.', lies)),
    P(4, L('Welche Wörter passen?', 'Im {Garten} ist ein Igel. Opa gibt dem Igel {Wasser}.', ['Kakao', 'Telefon'], 'Was darf ein Igel trinken?', 'Igel bekommen Wasser. Milch und Kakao machen sie krank.', lies)),
    P(3, W('Lies die Geschichte. Was bekommt der Igel?', [':droplet:', ':glass-of-milk:', ':bread:'], 'Lies den letzten Satz.', 'Opa gibt dem Igel **Wasser**. Das ist genau richtig. Von Milch bekommt ein Igel Bauchweh.', { vis: igel, ...lies })),
    P(4, B('Lies die Geschichte. Stimmt es?', [['Opa ist im Garten.', true], ['Der Igel hat Durst.', true], ['Opa hat Durst.', false], ['Im Garten ist ein Hund.', false]], 'Suche den Satz in der Geschichte.', 'Der Igel hat Durst, nicht Opa.', { vis: igel, ...lies })),
    P(4, K('Tippe alle Tiere an.', '[Kamel] Brot [Gorilla] Korb [Tiger] Paket [Gans] Regen', 'Lies jedes Wort bis zum Ende.', 'Kamel, Gorilla, Tiger, Gans.', lies)),
    P(2, E('Schreibe das Wort.', ['Boot'], 'Das O steht hier zweimal hintereinander: B … t.', '**Boot** schreibt man mit zwei o.', { bild: 'sailboat', vis: DR('B … t'), sag: 'Boot. Schreibe das Wort. In der Mitte stehen zwei o.' })),
    P(3, D('Der Bus ist rot.', 'Vier Wörter und ein Punkt.', '**Der Bus ist rot.**', { f: 'Hör genau zu und schreibe den Satz.' })),
  ],
};



// ---------------------------------------------------------------- Buchstaben 6: Sch Ch ie Z
const B6 = ['Sch', 'Z', 'S', 'K', 'B', 'G', 'T', 'F', 'M', 'L', 'R'];
const l6 = ['Schaf', 'Schal', 'Schere', 'Schiff', 'Schnee', 'Schule', 'Schwein', 'Fisch', 'Frosch', 'Tasche', 'Flasche', 'Schokolade', 'Buch', 'Milch', 'Kuchen', 'Knochen', 'Drache', 'Biene', 'Ziege', 'Fliege', 'Brief', 'Kirschen', 'Muschel', 'Zebra', 'Zelt', 'Zahn', 'Zitrone', 'Zirkus', 'Herz', 'Pilz', 'Salz', 'Holz', 'Kerze', 'Pizza', 'Zug', 'Zunge', 'Fleisch', 'Schirm', 'Zwiebel'];
const ieWoerter = [['B{ie}ne', 1], ['Z{ie}ge', 1], ['Br{ie}f', 1], ['Fl{ie}ge', 1], ['Sch{ie}ne', 1], ['Zw{ie}bel', 1], ['F{i}sch', 0], ['P{i}lz', 0], ['Sch{i}ff', 0], ['M{i}lch', 0], ['K{i}rschen', 0], ['B{i}rne', 0], ['Br{i}lle', 0]];
const gIe = () => GP(ieWoerter, ([t, lang]) => { const w = t.replace(/[{}]/g, ''); return L('**i** oder **ie**? Was fehlt?', t, [lang ? 'i' : 'ie'], 'Kannst du das i ganz lang ziehen? Dann schreibst du ie.', lang ? `**${w}**: Das i ist lang. Darum **ie**.` : `**${w}**: Das i ist kurz.`, { bild: bi(w), sag: `${w}. i oder ie? Was fehlt in ${w}?`, lies: true }); });
const zoo = Z('Im Zoo', 'Opa und Zora sind im Zoo.\nDas Zebra niest: Hatschi!\nOpas Hut fliegt in den Teich.\nEin Fisch setzt den Hut auf.\nToll sieht er aus!');
const zelt = Z('Im Zelt', 'Es ist Nacht. Zacharias ist im Zelt.\nDa! Was raschelt so laut?\nEin Drache?\nNein, es ist nur Tante Lisbeth.\nSie sucht die Schokolade.');
const b6 = {
  id: 'k1-deutsch-buchstaben-6', kurz: 'Sch, Ch, ie und Z: Buchstaben im Team', bild: 'ewe',
  ziele: ['Ich erkenne Sch, Ch, ie und Z.', 'Ich höre, ob ein i lang oder kurz ist.', 'Ich kann „die“, „sie“ und „ich“ lesen.'],
  lp: ['D1/2 2.2', 'D1/2 2.3', 'D1/2 3.1', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 2.2 Buchstabenverbindungen auf einen Blick erfassen; 4.4 langes i als ie, Laute unterscheiden; 2.3 Fragen zum Text beantworten',
  lernen: [
    { t: 'text', titel: 'Sch wie Schaf', bild: ['ewe', 'ship', 'snail'], text: 'Leg den Finger auf den Mund: Sch, leise!\nDrei Buchstaben machen das zusammen: **S**, **c** und **h**.\nSchaf, Schiff, Schnecke fangen damit an.' },
    { t: 'text', titel: 'Ch kann zwei Dinge', bild: ['glass-of-milk', 'closed-book'], text: '**Ch** steht gern in der Mitte oder am Ende.\nIn **Milch** faucht es leise wie eine Katze.\nIn **Buch** kratzt es hinten im Hals.' },
    { t: 'text', titel: 'ie: das lange i', bild: ['honeybee', 'goat', 'envelope'], text: 'Zieh das i wie einen Kaugummi: B**ie**ne!\nIst das i lang, schreibst du meistens **ie**.\nZiege, Brief, Biene. Und auch das kleine Wort **die**.' },
    { t: 'text', titel: 'Z wie Zebra', bild: ['zebra', 'tent', 'lemon'], text: 'Das **Z** ist ein Blitz: Zick, zack!\nZebra, Zelt, Zitrone fangen damit an.\nDas kleine **z** sieht genauso aus.' },
    { t: 'schritte', titel: 'So liest du Buchstaben-Teams', schritte: [{ text: 'Suche zuerst das Team. Hier ist es **sch**.', vis: DR('Tasche') }, { text: 'Lies die erste Silbe.', vis: DR('Ta') }, { text: 'Dann die zweite. Das Team bleibt zusammen.', vis: DR('sche') }, { text: 'Fertig: Tasche!', bild: 'handbag' }] },
    { t: 'versuch', titel: 'Das i im Gummiband', material: ['deine Arme', 'jemand, der Wörter vorliest'], schritte: ['Hörst du ein **langes i**, ziehst du die Arme weit auseinander.', 'Hörst du ein **kurzes i**, klatschst du einmal.', 'Los: Biene, Milch, Ziege, Fisch, Brief, Schiff, Fliege, Kind.'], frage: 'Bei welchen Wörtern waren deine Arme weit offen?', antwort: 'Bei Biene, Ziege, Brief und Fliege. Dort schreibst du **ie**. Bei Milch, Fisch, Schiff und Kind reicht das **i**.' },
    { t: 'frage', item: L('**i** oder **ie**? Was fehlt?', 'B{ie}ne', ['i'], 'Zieh das i wie Kaugummi.', '**Biene**: Das i ist lang. Darum ie.', { bild: 'honeybee', sag: 'Biene. i oder ie?', ...lies }) },
    { t: 'text', titel: 'Neue Blitzwörter', bild: 'high-voltage', text: 'Mit den neuen Buchstaben kannst du diese Wörter lesen:\n**die, sie, wie, ich, dich, nicht, schon**\nSuche sie in einem Buch. Du findest sie auf fast jeder Seite!' },
    { t: 'wusste', bild: 'ship', text: 'Wir brauchen für Sch drei Buchstaben. Auf Englisch reichen zwei: **sh** wie in **ship**. Das heißt Schiff!' },
  ],
  ueben: [
    ...s(1,
      SP('Z', 'Spure das Z nach. Zick, zack!'), SP('Sch', 'Spure das Team Sch nach.'), SP('ie', 'Spure ie nach. Vergiss den Punkt nicht!'), SP('ch', 'Spure ch nach.'),
      gAnlaut(['Schaf', 'Schiff', 'Schal', 'Schere', 'Schule', 'Schnecke', 'Zebra', 'Zelt', 'Zahn', 'Zitrone', 'Zug', 'Sonne', 'Kamel', 'Tasse'], B6),
      K('Tippe alle Wörter mit **sch** an.', '[Fisch] Nase [Tasche] Kino [Schal] Buch [Frosch]', 'Suche drei Buchstaben: s, c, h.', 'Fisch, Tasche, Schal, Frosch.', lies),
      MB('Zauberer Zacharias zaubert nur Dinge mit Z. Kreuze alle an.', ['Zitrone', 'Zelt', 'Zahn'], ['Sonne', 'Tasse'], 'Zick, zack: Wie fängt Zebra an?', 'Zitrone, Zelt, Zahn. Abrakadabra!'),
      A('Verbinde groß und klein.', [['Z', 'z'], ['Sch', 'sch'], ['G', 'g'], ['Ei', 'ei']], 'Zähle die Buchstaben.', 'Z z, Sch sch, G g, Ei ei.', lies)),
    ...s(2,
      gIe(),
      gFehlt(['{Sch}af', '{Sch}al', 'Fi{sch}', 'Ta{sch}e', '{Z}ebra', '{Z}elt', 'Pil{z}', 'Her{z}', 'Fro{sch}', '{Z}itrone', 'Ker{z}e'], ['Sch', 'Z', 'S', 'T', 'K']),
      gBauen(['Sch-a-f', 'F-i-sch', 'B-u-ch', 'M-i-l-ch', 'Z-e-l-t', 'Zi-tro-ne', 'Scho-ko-la-de', 'B-ie-n-e', 'Z-ie-g-e', 'Sch-i-ff', 'P-i-l-z', 'D-r-a-ch-e']),
      SB('Wo hörst du **Sch**? Sortiere.', { 'am Anfang': ['Schaf', 'Schal', 'Schule'], 'am Ende': ['Fisch', 'Frosch', 'Fleisch'] }, 'Sprich jedes Wort und lege den Finger auf den Mund.', 'Schaf, Schal, Schule / Fisch, Frosch, Fleisch.'),
      W('Welcher Satz passt zum Bild?', ['Die Ziege liest ein Buch.', 'Die Ziege isst ein Brot.', 'Die Biene liest ein Buch.'], 'Prüfe: Welches Tier? Welches Ding?', 'Die Ziege liest ein Buch.', { bild: ['goat', 'closed-book'], ...lies })),
    ...s(3,
      gWortBild(l6), gBildWort([['Tasche', 'Tasse', 'Flasche', 'Tische'], ['Fisch', 'Tisch', 'frisch', 'Fische'], ['Biene', 'Birne', 'Bienen', 'Beine'], ['Schere', 'Schule', 'Schiene', 'Scheibe'], ['Kuchen', 'Kirche', 'kochen', 'Knochen'], ['Zelt', 'Zahl', 'Geld', 'Welt'], ['Ziege', 'Fliege', 'Wiege', 'Ziele'], ['Schal', 'Schaf', 'Schale', 'Saal'], ['Buch', 'Bauch', 'Bach', 'Tuch'], ['Herz', 'Harz', 'Holz', 'Kerze']]),
      gDiktat(['Schaf', 'Fisch', 'Buch', 'Zebra', 'Tasche', 'Biene', 'Ziege', 'Zelt', 'Kuchen', 'Milch', 'Zitrone', 'Schal', 'Brief', 'Pilz']),
      W('Lies die Geschichte. Wer niest?', [':zebra:', ':fish:', ':old-man:'], 'Lies den zweiten Satz.', 'Das **Zebra** niest: Hatschi!', { vis: zoo, ...lies }),
      W('Lies die Geschichte. Wer hat am Ende den Hut auf?', [':fish:', ':old-man:', ':zebra:'], 'Lies den vierten Satz.', 'Ein **Fisch** setzt den Hut auf. Schau an, wie fein!', { vis: zoo, ...lies }),
      B('Wahr oder Unsinn?', [['Bienen fliegen.', true], ['Fische lesen Briefe.', false], ['Schnee ist kalt.', true], ['Ein Zebra ist lila.', false]], 'Mach dir ein Bild im Kopf.', 'Ein Zebra ist schwarz und weiß.', lies),
      V('Zwei Ziegen ziehen zehn Zelte.', 'Ein Zungenbrecher! Lies erst langsam, dann schnell.')),
    ...s(1,
      gJagd([['Z', 'z'], ['Sch', 'sch'], ['ie', 'ie'], ['ch', 'Ch']], ['S', 's', 'N', 'ei', 'c', 'H', 'h', 'E', 'i', 'St', 'W', 'L'])
    ),
  ],
  probe: [
    P(1, { gen: gAnlaut(['Schaf', 'Schiff', 'Schal', 'Schere', 'Schwein', 'Zebra', 'Zelt', 'Zahn', 'Zitrone', 'Zirkus', 'Kamel', 'Banane'], B6).gen }), P(2, { gen: gWortBild(l6).gen }), P(2, { gen: gIe().gen }),
    P(2, { gen: gDiktat(['Schaf', 'Fisch', 'Buch', 'Zebra', 'Tasche', 'Biene', 'Ziege', 'Zelt', 'Milch', 'Schal', 'Brief']).gen }),
    P(4, A('Verbinde Bild und Wort.', [[':fish:', 'Fisch'], [':frog:', 'Frosch'], [':baby-bottle:', 'Flasche'], [':cherries:', 'Kirschen']], 'Alle haben sch. Lies den Anfang genau.', 'Fisch, Frosch, Flasche, Kirschen.', lies)),
    P(6, S('Langes oder kurzes i? Lies und sortiere.', { 'langes i (ie)': ['Biene', 'Wiese', 'sieben'], 'kurzes i': ['Kind', 'Tisch', 'Pilz'] }, 'Kannst du das i lang ziehen?', 'Biene, Wiese, sieben / Kind, Tisch, Pilz.', { ...lies, sag: 'Lies die Wörter. Ist das i lang oder kurz? Sortiere.' })),
    P(4, O('Baue den Satz.', ['Die', 'Fliege', 'niest', 'im', 'Zelt.'], 'Das große **Die** steht am Anfang.', '**Die Fliege niest im Zelt.**', { quer: true, sag: 'Baue den Satz: Die Fliege niest im Zelt.', ...lies })),
    P(3, W('Lies die Geschichte. Wer raschelt?', ['Tante Lisbeth', 'ein Drache', 'Zacharias', 'ein Hund'], 'Lies den vierten Satz.', 'Es ist nur **Tante Lisbeth**. Kein Drache weit und breit.', { vis: zelt, ...lies })),
    P(3, W('Lies die Geschichte. Was sucht Tante Lisbeth?', [':chocolate-bar:', ':closed-book:', ':lemon:'], 'Lies den letzten Satz.', 'Sie sucht die **Schokolade**.', { vis: zelt, ...lies })),
    P(4, L('Welche Wörter passen?', 'Das {Schaf} ist auf der Wiese. Ich lese ein {Buch}.', ['Salz', 'Zug'], 'Wer frisst Gras? Was kann man lesen?', 'Das Schaf ist auf der Wiese. Ich lese ein Buch.', lies)),
    P(4, K('Tippe alle Wörter mit **ie** an.', '[Brief] Kind [Tier] Seil [Fliege] Leiter [Wiese] Reis', 'Vorsicht: ei und ie sind vertauscht!', 'Brief, Tier, Fliege, Wiese. In Seil und Leiter steht ei.', lies)),
    P(4, B('Wahr oder Unsinn?', [['Eine Ziege kann gut klettern.', true], ['Zitronen sind sauer.', true], ['Ein Buch kann bellen.', false], ['Schokolade ist ein Tier.', false]], 'Mach dir ein Bild im Kopf.', 'Ziegen klettern sogar auf Felsen.', lies)),
    P(3, D('Das Schaf ist im Zug.', 'Fünf Wörter und ein Punkt.', '**Das Schaf ist im Zug.** Gute Fahrt!', { f: 'Hör genau zu und schreibe den Satz.' })),
  ],
};

export default [b5, b6];
