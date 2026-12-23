// Lesewörter und Lesesätze für das tägliche Lesetraining (Klasse 1, Anfang Klasse 2).
// Die App wählt daraus nur, was mit den schon gelernten Buchstaben lesbar ist. Fibeln haben verschiedene Reihenfolgen,
// darum gibt es zu jeder frühen Kombination genug Wörter. Die Liste wächst ungefähr von leicht nach schwer.
// Eintrag: [Wort, Bildname oder null]. Ein Bild steht nur da, wo es genau dieses Wort zeigt und mit keinem anderen Bild
// der Liste verwechselt werden kann (darum hat zum Beispiel „Vogel“ kein Bild: Ente und Eule sind auch Vögel).
export default [
  // M A I O L (dazu T und S)
  ['Mama', 'woman-feeding-baby'], ['Oma', 'old-woman'], ['am', null], ['im', null], ['Lama', 'llama'], ['Lamm', null], ['All', null], ['Mila', null], ['Mio', null], ['Lilo', null], ['Lia', null], ['lila', 'purple-circle'], ['Mami', null], ['Omi', null], ['mal', null], ['Limo', 'cup-with-straw'],
  ['Lolli', 'lollipop'], ['Alm', null], ['Mimi', null], ['Mia', null], ['Olli', null], ['Lola', null], ['Lilli', null], ['Ali', null], ['Milo', null], ['mit', null], ['malt', null], ['alt', null], ['Tim', null],
  ['Tom', null], ['Otto', null], ['Timo', null], ['Sofi', null], ['Fiffi', null], ['Toffi', null], ['toll', null], ['satt', null], ['Salat', 'green-salad'], ['Salami', null], ['Sofa', 'couch-and-lamp'], ['so', null], ['ist', null], ['Ast', null],
  ['es', null], ['Los', null], ['Ampel', null], ['als', null], ['Lisa', null], ['also', null], ['Mais', 'ear-of-corn'], ['Mai', null], ['Lotto', null], ['lass', null],
  // mit E
  ['Esel', 'donkey'], ['Eis', 'ice-cream'], ['Ei', 'egg'], ['Emma', null], ['Ella', null], ['Elena', null], ['Nele', null], ['Leni', null], ['Ina', null], ['Anne', null], ['Ulla', null], ['Uli', null], ['Luis', null], ['Luisa', null], ['Samuel', null], ['allein', null], ['eins', null], ['ins', null], ['sie', null], ['sei', null], ['lies', null], ['Sessel', null], ['Saal', null], ['Seele', null], ['Messe', null], ['Assel', null], ['Ulm', null], ['Maul', null], ['Eile', null], ['Meile', null], ['Emil', null], ['Tee', null], ['See', null], ['Tomate', 'tomato'], ['Ameise', 'ant'], ['alle', null], ['alles', null], ['Seil', null],
  ['Leim', null], ['Teil', null], ['leise', null], ['Meise', null], ['Seite', null], ['Tasse', null], ['Leiste', null], ['Masse', null], ['Liste', null], ['Kiste', null], ['Teller', null], ['Leo', null], ['Lotte', null],
  ['Elli', null], ['Mitte', null], ['Matte', null], ['Welt', null], ['Amsel', null], ['Moos', null], ['Tal', null], ['Tor', 'goal-net'], ['Motte', null], ['lose', null], ['lesen', null], ['malen', null],
  // mit N
  ['an', null], ['in', null], ['Insel', 'desert-island'], ['Nase', 'nose'], ['Ente', 'duck'], ['Sonne', 'sun'], ['Nest', 'nest-with-eggs'], ['Leine', null], ['Tonne', null], ['Melone', 'watermelon'], ['Anna', null],
  ['Nina', null], ['Lina', null], ['Nino', null], ['Lena', null], ['Toni', null], ['Anton', null], ['ein', null], ['eine', null], ['mein', null], ['meine', null], ['sein', null], ['nein', null], ['nett', null], ['nass', null],
  ['Tante', null], ['Tinte', null], ['Linse', null], ['Namen', null], ['Nil', null], ['essen', null], ['eilen', null], ['Ton', null], ['Tanne', null], ['Tennis', null], ['Mantel', 'coat'], ['Stein', 'rock'], ['Stelle', null],
  ['Ananas', 'pineapple'], ['Mond', 'crescent-moon'], ['Not', null], ['anmalen', null], ['Lineal', 'straight-ruler'], ['Linie', null], ['Wanne', 'bathtub'], ['Allee', null], ['innen', null], ['Nelle', null],
  // mit R
  ['rot', 'red-circle'], ['Rose', 'rose'], ['rosa', null], ['Rosine', null], ['Reis', 'cooked-rice'], ['Rad', 'bicycle'], ['Radio', 'radio'], ['Rakete', 'rocket'], ['Rasen', null], ['Reise', null], ['Reiter', null], ['Leiter', 'ladder'],
  ['Eimer', 'bucket'], ['Stern', 'star'], ['er', null], ['Tier', null], ['warm', null], ['Arm', null], ['arm', null], ['rennt', null], ['rennen', null], ['reiten', null], ['raten', null], ['Ernte', null], ['Norden', null], ['Marie', null],
  ['Rita', null], ['Maria', null], ['Rosen', null], ['Meer', null], ['leer', null], ['Orte', null], ['Alarm', null], ['Trommel', 'drum'], ['Monster', null], ['Motor', null], ['Motorrad', 'motorcycle'], ['Rast', null], ['Rest', null], ['Roller', 'kick-scooter'],
  ['lernen', null], ['Roboter', 'robot'], ['Lob', null], ['Otter', null], ['Rolle', null], ['rollen', null], ['tot', null], ['Tasten', null],
  // mit U und Au
  ['Uhr', 'three-oclock'], ['um', null], ['uns', null], ['nun', null], ['nur', null], ['und', null], ['unten', null], ['Maus', 'mouse'], ['Auto', 'automobile'], ['Laus', null], ['aus', null], ['laut', null], ['Mauer', null], ['Museum', null],
  ['Mut', null], ['gut', null], ['Mund', 'mouth'], ['Mus', null], ['Nuss', null], ['Turm', null], ['Raum', null], ['Tau', null], ['sauer', null], ['Traum', null], ['Raute', null], ['Raupe', null], ['Saum', null], ['Susi', null], ['Sturm', null], ['turnen', null],
  ['Unsinn', null], ['Ufo', 'flying-saucer'], ['Runde', null], ['rund', null], ['Emu', null], ['Eule', 'owl'], ['Euro', null], ['neu', null], ['neun', null], ['Leute', null], ['Beule', null], ['heute', null], ['teuer', null],
  // mit P
  ['Papa', 'man-feeding-baby'], ['Opa', 'old-man'], ['Opi', null], ['Puppe', null], ['Suppe', null], ['Lupe', 'magnifying-glass-tilted-left'], ['Lampe', null], ['Palme', null], ['Pilz', 'mushroom'], ['Pirat', null], ['Post', null], ['Paul', null], ['Pause', null], ['Pinsel', 'paintbrush'],
  ['Pizza', 'pizza'], ['Pinguin', 'penguin'], ['Panda', null], ['Paket', 'package'], ['Papagei', 'parrot'], ['Pokal', 'trophy'], ['Oper', null], ['prima', null], ['Lippe', null], ['Lappen', null], ['Pappe', null], ['Prinz', 'prince'], ['Perle', null],
  ['Pudel', null], ['Pudding', null], ['Pommes', 'french-fries'], ['Popcorn', 'popcorn'], ['Paprika', 'bell-pepper'], ['Papier', null], ['Trompete', 'trumpet'], ['Pumpe', null], ['Lumpen', null],
  // mit D
  ['da', null], ['du', null], ['das', null], ['der', null], ['die', null], ['den', null], ['dem', null], ['Dino', 't-rex'], ['Dose', 'canned-food'], ['Dame', null], ['Daumen', 'thumbs-up'], ['Diamant', 'gem-stone'], ['Nadel', 'sewing-needle'], ['Nudel', null], ['Nudeln', 'spaghetti'],
  ['Rudel', null], ['Ende', null], ['Erde', 'globe-showing-europe-africa'], ['Domino', null], ['Delfin', 'dolphin'], ['Dorf', null], ['dort', null], ['dann', null], ['denn', null], ['oder', null], ['reden', null], ['baden', null], ['Boden', null], ['Laden', null], ['leider', null], ['dunkel', null], ['Durst', null],
  // mit H
  ['Hase', 'rabbit'], ['Hose', 'jeans'], ['Hut', 'top-hat'], ['Hand', 'raised-hand'], ['Hund', 'dog'], ['Haus', 'house'], ['Hammer', 'hammer'], ['Hamster', null], ['Herz', 'red-heart'], ['Helm', 'rescue-workers-helmet'], ['Haken', 'hook'], ['Hahn', 'rooster'], ['Honig', 'honey-pot'], ['Himmel', null],
  ['Hai', null], ['Haut', null], ['Heft', null], ['Hof', null], ['hat', null], ['hast', null], ['habe', null], ['hell', null], ['heiß', 'hot-face'], ['holen', null], ['holt', null], ['hart', null], ['halt', null], ['Hupe', null], ['hupen', null], ['heulen', null], ['Hilfe', null], ['helfen', null], ['Hafen', null], ['Halle', null], ['hallo', null], ['her', null], ['hin', null], ['Hemd', null], ['Henne', null], ['Haar', null],
  // mit F
  ['Affe', 'monkey'], ['Apfel', 'red-apple'], ['Elefant', 'elephant'], ['Elf', null], ['elf', null], ['Feder', 'feather'], ['Feuer', 'fire'], ['Fenster', 'window'], ['Fisch', 'fish'], ['Fuß', 'foot'], ['Fuchs', 'fox'], ['Frosch', 'frog'], ['Flamingo', 'flamingo'], ['Fabrik', 'factory'], ['Fee', null], ['Foto', null], ['Ofen', null],
  ['offen', null], ['oft', null], ['auf', null], ['fit', null], ['Fest', null], ['fest', null], ['fein', null], ['faul', null], ['Falle', 'mouse-trap'], ['fallen', null], ['fort', null], ['fast', null], ['Saft', null], ['Seife', 'soap'], ['Telefon', 'telephone'], ['Tafel', null], ['Taufe', null], ['Kaffee', null], ['Waffel', 'waffle'], ['Muffin', 'cupcake'], ['Koffer', 'luggage'], ['Löffel', 'spoon'],
  ['Giraffe', 'giraffe'], ['Rufe', null], ['rufen', null], ['laufen', null], ['kaufen', null], ['raufen', null], ['reif', null], ['Stift', 'pencil'], ['Stoff', null], ['Luft', null], ['Kraft', null], ['Frau', null], ['Freund', null], ['Freude', null], ['Fell', null], ['Film', null], ['Finger', null], ['finden', null], ['Familie', null], ['Ferien', null], ['Fleck', null], ['Floh', null],
  // mit B
  ['Ball', 'soccer-ball'], ['Baum', 'deciduous-tree'], ['Banane', 'banana'], ['Baby', null], ['Bär', 'bear'], ['Biber', 'beaver'], ['Biene', 'honeybee'], ['Birne', 'pear'], ['Bus', 'bus'], ['Brot', 'bread'], ['Butter', 'butter'], ['Bett', 'bed'], ['Bein', 'leg'], ['Besen', 'broom'], ['Berg', 'mountain'], ['Brille', 'glasses'], ['Brief', 'envelope'], ['Buch', 'closed-book'], ['Boot', 'sailboat'], ['Bonbon', 'candy'], ['Ballon', 'balloon'], ['Breze', 'pretzel'],
  ['Brokkoli', 'broccoli'], ['Bohnen', 'beans'], ['Burg', 'castle'], ['Brunnen', 'fountain'], ['Blatt', 'maple-leaf'], ['Blitz', 'high-voltage'], ['Blume', null], ['blau', 'blue-circle'], ['braun', 'brown-circle'], ['bunt', null], ['bei', null], ['Bad', null], ['Bruder', null], ['Oboe', null], ['Rabe', null], ['Abend', null], ['oben', null], ['aber', null], ['ab', null], ['bin', null], ['bist', null], ['bis', null], ['lieb', null], ['liebe', null], ['lebt', null], ['leben', null], ['loben', null], ['bauen', null], ['böse', null], ['Nebel', null],
  // mit W
  ['Wal', 'whale'], ['Wolf', 'wolf'], ['Wolke', 'cloud'], ['Wurm', 'worm'], ['Welle', 'water-wave'], ['Wolle', 'yarn'], ['Wald', null], ['Wand', null], ['Wind', null], ['Wiese', null], ['Wurst', null], ['Winter', null], ['Wetter', null], ['Wasser', null], ['Wagen', null], ['Wort', null], ['wo', null], ['was', null], ['wer', null], ['wir', null], ['will', null], ['wild', null], ['weit', null], ['weiß', null], ['war', null], ['wann', null], ['wenn', null],
  ['wollen', null], ['werfen', null], ['warten', null], ['Löwe', 'lion'], ['Möwe', null], ['weinen', null], ['wohnen', null], ['wissen', null], ['weich', null], ['Woche', null],
  // mit K und ck
  ['Kamel', 'camel'], ['Kaktus', 'cactus'], ['Kanne', 'teapot'], ['Karotte', 'carrot'], ['Kartoffel', 'potato'], ['Käse', 'cheese-wedge'], ['Käfer', 'beetle'], ['Katze', 'cat'], ['Kerze', 'candle'], ['Kuh', 'cow'], ['Krone', 'crown'], ['Krokodil', 'crocodile'], ['Krake', 'octopus'], ['Krebs', 'crab'], ['Knochen', 'bone'], ['Knoten', 'knot'], ['Korb', 'basket'], ['Kleid', 'dress'], ['Koala', 'koala'], ['Kiwi', 'kiwi-fruit'], ['Kirschen', 'cherries'], ['Kirche', 'church'], ['Kürbis', 'jack-o-lantern'], ['Kompass', 'compass'],
  ['Klavier', 'musical-keyboard'], ['Keks', 'cookie'], ['Kokosnuss', 'coconut'], ['Kamera', 'camera'], ['Kalender', 'calendar'], ['Koch', 'man-cook'], ['Klo', 'toilet'], ['Lok', 'locomotive'], ['Anker', 'anchor'], ['Onkel', null], ['Kino', null], ['Kind', null], ['Kinder', null], ['Knie', null], ['Kopf', null], ['Knopf', null], ['Kissen', null], ['Kuss', null], ['Kasse', null], ['Kasten', null], ['Keller', null], ['kalt', 'cold-face'], ['klein', null], ['krank', 'face-with-thermometer'], ['krumm', null], ['kein', null], ['komm', null], ['kommt', null], ['kann', null],
  ['kochen', null], ['trinken', null], ['winken', null], ['Kuchen', null], ['Mücke', null], ['dick', null], ['Decke', null], ['Rock', null], ['Sack', null], ['Socken', 'socks'], ['Jacke', null], ['Ecke', null], ['Glocke', 'bell'], ['backen', null], ['packen', null], ['Rücken', null], ['Brücke', 'bridge-at-night'], ['Zucker', null], ['lecker', null], ['Schnecke', 'snail'], ['Wecker', null],
  // mit G
  ['Igel', 'hedgehog'], ['Tiger', 'tiger'], ['Gurke', 'cucumber'], ['Gitarre', 'guitar'], ['Geige', 'violin'], ['Geist', 'ghost'], ['Garten', null], ['Gras', null], ['Glas', null], ['Gabel', null], ['Gold', null], ['Gans', null], ['Geld', 'euro-banknote'], ['gelb', 'yellow-circle'], ['grün', 'green-circle'], ['groß', null], ['grau', null], ['gern', null], ['Regen', null], ['Regenbogen', 'rainbow'], ['Magnet', 'magnet'], ['Nagel', null], ['Vogel', null], ['Kugel', null], ['Tag', null], ['Weg', null], ['Zwerg', null], ['Segel', null],
  ['Auge', 'eye'], ['Angel', null], ['Engel', 'baby-angel'], ['Ring', 'ring'], ['jung', null], ['lang', null], ['langsam', null], ['singen', null], ['springen', null], ['gehen', null], ['geben', null], ['gesund', null], ['Morgen', null], ['morgen', null], ['sagen', null], ['fragen', null], ['fliegen', null], ['Fliege', 'fly'], ['Ziege', 'goat'], ['Flugzeug', 'airplane'],
  // mit Sch und ch
  ['Schaf', 'ewe'], ['Schal', 'scarf'], ['Schere', 'scissors'], ['Schule', 'school'], ['Schuh', 'running-shoe'], ['Schwein', 'pig'], ['Schwan', 'swan'], ['Schlange', 'snake'], ['Schirm', 'umbrella'], ['Schlüssel', 'key'], ['Schlitten', 'sled'], ['Schneemann', 'snowman'], ['Schokolade', 'chocolate-bar'], ['Schmetterling', 'butterfly'], ['Schildkröte', 'turtle'], ['Tasche', 'handbag'], ['Dusche', 'shower'], ['Hirsch', 'deer'], ['Pfirsich', 'peach'], ['Muschel', null],
  ['Schaum', null], ['Schale', null], ['Schein', null], ['scheinen', null], ['Schlamm', null], ['schlimm', null], ['Schleim', null], ['schmal', null], ['Schuppe', null], ['Schiene', null], ['Asche', null], ['Echo', null], ['Eiche', null], ['Nische', null], ['Masche', null], ['mischen', null], ['lauschen', null], ['Schatz', null], ['Schiff', null], ['Schaukel', null], ['Schnee', null], ['Schwamm', null], ['Tisch', null], ['Busch', null], ['Kirsche', null], ['Flasche', null], ['frisch', null], ['falsch', null], ['schnell', null], ['schlau', null], ['schon', null], ['schön', null], ['schwer', null], ['schlafen', 'sleeping-face'], ['schreiben', null], ['naschen', null], ['waschen', null], ['Schnur', null], ['Schulhof', null],
  ['ich', null], ['mich', null], ['dich', null], ['ach', null], ['auch', null], ['nach', null], ['noch', null], ['doch', null], ['acht', null], ['Nacht', 'night-with-stars'], ['Loch', 'hole'], ['Dach', null], ['Bach', null], ['Bauch', null], ['Rauch', null], ['Licht', null], ['Milch', 'glass-of-milk'], ['Drache', 'dragon'], ['Elch', null], ['Mädchen', 'girl'], ['Märchen', null], ['Teich', null], ['reich', null], ['Küche', null], ['Bücher', 'books'], ['lachen', null], ['machen', null], ['suchen', null], ['tauchen', null], ['Sachen', null], ['Rochen', null], ['Knoblauch', null], ['Einhorn', 'unicorn'],
  // mit St und Sp
  ['Stuhl', 'chair'], ['Spinne', 'spider'], ['Spiegel', 'mirror'], ['Stadt', null], ['Spiel', null], ['spielen', null], ['Sport', null], ['Spaten', null], ['Spur', null], ['Specht', null], ['Stall', null], ['stark', null], ['Stirn', null], ['still', null], ['Strand', null], ['Straße', null], ['Strumpf', null], ['Stufe', null], ['spät', null], ['Spatz', null], ['basteln', null],
  // mit Z, V, J, Qu, Pf, X, Y und Umlauten
  ['Zahn', 'tooth'], ['Zelt', 'tent'], ['Zebra', 'zebra'], ['Zitrone', 'lemon'], ['Zwiebel', 'onion'], ['Zirkus', null], ['Zunge', 'tongue'], ['Zauberer', 'man-mage'], ['Zeitung', 'newspaper'], ['Zug', null], ['Zoo', null], ['Zeh', null], ['zehn', null], ['zwei', null], ['zu', null], ['Zopf', null], ['Zaun', null], ['zart', null], ['zaubern', null], ['Ziel', null], ['Zimmer', null], ['tanzen', null], ['Salz', 'salt'], ['Holz', 'wood'], ['Arzt', null], ['Netz', 'spider-web'], ['Mütze', null], ['Pfütze', null],
  ['Vulkan', 'volcano'], ['Vater', null], ['Vase', null], ['viel', null], ['vier', null], ['vom', null], ['von', null], ['vor', null], ['voll', null], ['Vampir', null], ['Junge', 'boy'], ['Judo', null], ['Jo-Jo', 'yo-yo'], ['ja', null], ['Jahr', null], ['jeder', null], ['jubeln', null], ['Juli', null], ['Qualle', 'jellyfish'], ['Quark', null], ['Quatsch', null], ['Quelle', null], ['quaken', null], ['bequem', null],
  ['Pferd', 'horse'], ['Pfau', 'peacock'], ['Pfeil', 'right-arrow'], ['Pfanne', 'shallow-pan-of-food'], ['Pflaster', 'adhesive-bandage'], ['Pfote', null], ['hüpfen', null], ['Topf', null], ['Axt', 'axe'], ['Hexe', null], ['Taxi', null], ['Boxer', null], ['mixen', null], ['Teddy', null], ['Computer', 'desktop-computer'], ['Clown', 'clown-face'],
  ['Tür', 'door'], ['Küken', 'hatching-chick'], ['Känguru', 'kangaroo'], ['Flöte', 'flute'], ['Säge', 'carpentry-saw'], ['Würfel', 'game-die'], ['Trauben', 'grapes'], ['Erdbeere', 'strawberry'], ['Traktor', 'tractor'], ['Tulpe', 'tulip'], ['Taube', 'dove'], ['Laterne', 'red-paper-lantern'], ['Laster', 'articulated-lorry'], ['Adler', 'eagle'], ['Ohr', 'ear'], ['Olive', 'olive'], ['Robbe', 'seal'], ['Nashorn', 'rhinoceros'], ['Nilpferd', 'hippopotamus'], ['Torte', 'birthday-cake'], ['Geschenk', 'wrapped-gift'], ['Hubschrauber', 'helicopter'], ['Fernseher', 'television'],
  ['Prinzessin', 'princess'], ['Sonnenblume', 'sunflower'], ['Karussell', null], ['Fahne', 'triangular-flag'], ['Föhn', null], ['fünf', null], ['für', null], ['müde', null], ['süß', null], ['Nüsse', null], ['Tüte', null], ['hören', null], ['üben', null], ['Übung', null], ['öffnen', null], ['Öl', null], ['König', null], ['lösen', null], ['Bäume', null], ['Mäuse', null], ['Häuser', null], ['träumen', null], ['kämmen', null], ['Bäcker', null], ['Gemüse', null], ['Müll', null], ['Hütte', null], ['Schüssel', null], ['Mutter', null], ['Schwester', null], ['Lehrer', null], ['Lehrerin', null], ['Klasse', null], ['Ranzen', null], ['Montag', null], ['Freitag', null], ['Sommer', null], ['Herbst', null],
];

// Lesesätze, ungefähr in der Reihenfolge der Buchstaben. Die ersten kommen mit ganz wenigen Buchstaben aus.
export const saetze = [
  // M A I O L, dazu T
  'Mama, Oma!', 'Mia im All!', 'Olli am Lama.', 'Lila Limo?', 'Lila Lolli!', 'Oma im Mai.', 'Lama Lola im All.', 'Mama, Limo!', 'Oma am Lama.', 'Lola mit Oma.', 'Mama malt.', 'Oma malt.',
  'Mimi malt Oma.', 'Tim malt Mama.', 'Mia malt mit Oma.', 'Tom malt lila.', 'Oma malt lila.', 'Lama Lilli malt.', 'Timo mit Lolli.', 'Mama mit Limo.', 'Olli malt Tim.', 'Oma, malt Tom?',
  // mit N, E, L, I, A oder S, O, F, I, T
  'Alle eilen.', 'Nein, Nina!', 'Eile, Anna!', 'Nina allein.', 'Otto ist fit.', 'Sofi ist fit.', 'Ist Otto fit?', 'Fiffi ist oft so.', 'Sofi ist so fit.',
  // mit E, S, N
  'Emil malt mit Tom.', 'Emma malt alle.', 'Oma ist toll.', 'Tim ist satt.', 'Es ist Salat.', 'Es ist lila.', 'Mama isst Eis.', 'Oma isst Salat.', 'Emil isst alles.', 'Isst Mama Eis?',
  'Ist es ein Ei?', 'Es ist mein Eis!', 'Tom ist leise.', 'Mia ist so leise.', 'Lola isst Salami.', 'Alle essen Eis.', 'Alle malen.', 'Nina malt eine Insel.', 'Anton malt ein Nest.',
  'Mama nimmt Tee.', 'Nina isst eine Melone.', 'Oma nimmt eine Tasse Tee.', 'Mein Eis ist toll.', 'Meine Nase ist nass.', 'Ist Oma nett?', 'Nein, Lama, nein!', 'Alle lesen mit Mama.',
  'Ein Esel isst Salat.', 'Eine Ameise ist im Salat.', 'Emma nimmt ein Ei.', 'Seine Tante ist nett.', 'Ist eine Ameise am Eis?', 'Nimm eine Tomate, Lena!', 'Alle essen Tomaten.',
  'Ein Ei ist im Nest.',
  // viele davon ohne T (für Fibeln, in denen das T spät kommt)
  'Male mal, Lola!', 'Emil, male Oma!', 'Eile, Emil!', 'Lies mal, Emma!', 'Lola las leise.', 'Iss alles, Emil!', 'Was will Emil?', 'Emil will alles.', 'Will Lola Eis?', 'Wer will Eis?',
  'Wer war leise?', 'Wer war am Meer?', 'Rufe Oma!', 'Lauf, Emil, lauf!', 'Affe Willi will Eis.', 'Oma am See.', 'Mama im Saal.', 'Emil, wo ist Oma?', 'Wo ist Mama?', 'Wo war Oma?',
  'Wo war Emil?', 'Mama war leise.', 'Wo ist ein Esel?', 'Wir lesen.', 'Wir malen Oma.', 'Wir rufen Mama.', 'Ich male.', 'Ich male Oma.', 'Ich lese leise.', 'Ich male eine Maus.',
  'Ich lache.', 'Lach mal, Lola!', 'Ich nasche Eis.', 'Alle naschen.', 'Alle suchen Lisa.', 'Ich mische alles.', 'Schau mal, Schaum!', 'Such mich, Opa!', 'Ich mache es nass.',
  'Mach mal Pause, Papa!', 'Ich esse Suppe.', 'Ich suche Mama.', 'Eine Maus im Haus!', 'Wir suchen Mia.',
  // mit R, U, Au
  'Oma rennt.', 'Tim rennt mit Emma.', 'Eine Tomate ist rot.', 'Rosen sind rot.', 'Er ist sauer.', 'Mein Auto ist rot.', 'Eine Maus rennt.', 'Nur Mut, Tom!', 'Mama ist im Auto.',
  'Eine Maus ist im Salat!', 'Mia lernt lesen.', 'Tim und Tom turnen.', 'Oma und Mia lernen Noten.', 'Sonne, Mond und Stern.', 'Unser Auto ist laut.', 'Nun ist es Mai.',
  'Unten rennt eine Maus.', 'Er malt einen Turm.', 'Um neun ist es laut.', 'Ein Roboter malt rosa Rosen.',
  // mit P und D
  'Opa malt mit Papa.', 'Papa ist im Auto.', 'Opa isst Suppe.', 'Papa sieht einen Pilz.', 'Paul isst Pizza.', 'Das ist Opa.', 'Das ist mein Papa.', 'Da ist ein Pirat!',
  'Da rennt der Esel.', 'Die Sonne ist rund.', 'Der Pinguin rennt.', 'Das ist der Mond.', 'Der Dino ist satt.', 'Du bist dran!', 'Die Oma und der Opa lesen.', 'Wo ist denn die Nudel?',
  'Der Salat ist nun leer.', 'Das ist die Lampe von Papa.',
  // mit H und F
  'Der Hund heult.', 'Ein Hase rennt ins Haus.', 'Papa holt Salat.', 'Mia hat einen Hut.', 'Hat der Hase Durst?', 'Hallo Hund, hallo Hase!', 'Der Affe ist faul.', 'Oft hilft Papa mir.',
  'Fini ruft Oma an.', 'Der Ofen ist heiß.', 'Der Elefant hat Durst.', 'Im Heft ist ein Fisch.', 'Das Fenster ist offen.', 'Hilf mir, Papa!', 'Der Frosch hüpft.', 'Das Feuer ist heiß.',
  // mit B, W, K, G
  'Der Ball ist blau.', 'Der Bus ist voll.', 'Der Bär badet im See.', 'Wo ist mein Ball?', 'Was isst der Wal?', 'Wer hat den Ball?', 'Das Baby lacht.', 'Lena baut einen Turm.',
  'Der Wolf hat ein weiches Fell.', 'Die Wolke ist weiß.', 'Der Wurm wohnt in der Erde.', 'Im Winter ist es kalt.', 'Das Kamel hat Durst.', 'Der Käfer ist klein.',
  'Die Katze trinkt Milch.', 'Kim mag Kakao.', 'Der Koch kocht Nudeln.', 'Das Krokodil gähnt.', 'Komm, wir backen Kekse!', 'Der Igel ist satt.', 'Der Tiger hat Hunger.',
  'Das Geld ist weg.', 'Die Gurke ist grün.', 'Gib mir bitte die Gabel.', 'Der Geist mag Regen.',
  // mit Sch, ch, St, Sp
  'Ich mag dich.', 'Ich lache laut.', 'Der Fisch schwimmt.', 'Die Schule ist aus.', 'Das Schaf schläft schon.', 'Die Schnecke hat ein Haus.', 'Mach das Licht aus!',
  'Nachts scheint der Mond.', 'Der Drache spuckt Feuer.', 'Das Buch ist lustig.', 'Wir spielen im Garten.', 'Die Spinne baut ein Netz.', 'Der Stuhl steht am Tisch.',
  'Im Stall steht ein Esel.', 'Der Specht klopft an den Baum.', 'Schau, ein Stern!', 'Die Schere schneidet Papier.', 'Im Bach schwimmen Fische.', 'Der Strumpf hat ein Loch.',
  // mit Z, V, J, Qu, Pf und Umlauten
  'Die Zitrone ist sauer.', 'Zwei Ziegen meckern.', 'Das Zebra hat Streifen.', 'Der Zug kommt um zehn.', 'Mein Zahn wackelt.', 'Der Zauberer hat einen Hut.', 'Der Vogel singt am Morgen.',
  'Vier Hasen hüpfen im Gras.', 'Meine Jacke ist grün.', 'Ja, ich komme!', 'Der Frosch quakt im Teich.', 'Die Qualle lebt im Meer.', 'Das Pferd frisst einen Apfel.',
  'Der Apfel fällt vom Baum.', 'Das Küken piept.', 'Die Tür ist zu.', 'Hörst du den Vogel?', 'Der Löwe brüllt laut.', 'Meine Mütze ist nass.', 'Wir hüpfen in die Pfütze.',
  'Die Hexe übt das Zaubern.', 'Heute gibt es Pfannkuchen.', 'Wir gehen heute in den Zoo.', 'Am Abend liest Papa mir etwas vor.', 'Der Clown hat große Schuhe.',
  'Im Zelt ist es dunkel und warm.',
];
