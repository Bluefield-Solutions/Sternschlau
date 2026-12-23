// Ergänzungen zu k2-deutsch.js: Kapitel-ID → { ueben: […], probe: […] }, wird hinten angehängt.
import { H } from './_k12-deutsch-hilfen.js';

/** Felder nach einer Regel anmalen. gruppen: { Regel: [Farbe, Text, Text, …] } */
const feld = (f, gruppen, tipp, e, x) => ({ t: 'ausmalen', f, felder: Object.entries(gruppen).flatMap(([g, [, ...l]]) => l.map(w => [w, g])), legende: Object.fromEntries(Object.entries(gruppen).map(([g, [c]]) => [g, c])), tipp, e, ...x });
/** Suchgitter mit Hinweisen. paare: [[WORT, Hinweis], …] */
const gitter = (f, paare, tipp, e, x) => ({ t: 'suchgitter', f, woerter: paare.map(p => p[0]), hinweise: paare.map(p => p[1]), tipp, e, ...x });
/** Selbst lesen, dann malen oder hinstellen: Die Sätze werden nicht vorgelesen. */
const malen = (szene, text, auftrag, tipp, e, x) => ({ t: 'ausmalen', szene, f: `Lies und male:\n${text}`, sag: 'Lies den Text selbst. Male das Bild dann genau so an.', lies: true, auftrag, tipp, e, ...x });
const stellen = (ort, text, stell, tipp, e, x) => ({ t: 'hinstellen', ort, f: `Lies und stelle hin:\n${text}`, sag: 'Lies den Text selbst. Stelle dann alles an seinen Platz.', lies: true, stell, tipp, e, ...x });

export default {
  'k2-deutsch-abc-2': { ueben: [
    { s: 1, t: 'klatschen', f: 'Klatsche jede Silbe von **Schokolade**. Zähle dabei leise die Vokale.', silben: 'Scho-ko-la-de', tipp: 'Sprich langsam. In jeder Silbe klingt ein Vokal.', e: '~Scho-ko-la-de~: vier Silben und vier Vokale, nämlich o, o, a und e.' },
    { s: 2, ...feld('Umlaute **rot**, Zwielaute **gelb**, Konsonanten **blau**.', { Umlaut: ['rot', 'ä', 'ö', 'ü'], Zwielaut: ['gelb', 'au', 'ei', 'eu'], Konsonant: ['blau', 'k', 'm', 't'] }, 'Umlaute tragen zwei Punkte. Zwielaute sind zwei Vokale, die zusammenkleben.', 'ä, ö, ü sind Umlaute. au, ei, eu sind Zwielaute. k, m und t sind Konsonanten.', { lies: true }) },
    { s: 3, ...gitter('Fünf Tiere aus dem Lexikon haben sich versteckt. Finde sie!', [['AMEISE', 'bei A: klein und fleißig'], ['ESEL', 'bei E: ruft I-A'], ['HASE', 'bei H: hat lange Ohren'], ['PINGUIN', 'bei P: watschelt über das Eis'], ['WAL', 'bei W: riesig, lebt im Meer']], 'Suche zuerst den Anfangsbuchstaben. Lies dann nach rechts und nach unten.', 'Ameise, Esel, Hase, Pinguin, Wal: Genau so stehen sie auch im Lexikon.') },
  ] },

  'k2-deutsch-nomen-2': { ueben: [
    { s: 1, ...feld('Welcher Artikel passt? **der** blau, **die** rot, **das** grün.', { der: ['blau', 'Tisch', 'Hund', 'Stein'], die: ['rot', 'Katze', 'Lampe', 'Blume'], das: ['grün', 'Haus', 'Buch', 'Kind'] }, 'Sprich das Wort mit der, die und das. Was klingt richtig?', 'der Tisch, der Hund, der Stein; die Katze, die Lampe, die Blume; das Haus, das Buch, das Kind.') },
    { s: 1, t: 'bewegen', f: 'Einzahl: Hebe **einen** Arm. Mehrzahl: Hebe **beide** Arme!', mal: 4, schritte: ['der Stern', 'die Kühe', 'das Ei', 'die Autos'], tipp: 'Ist es eins oder sind es viele?', e: 'Stern und Ei stehen in der Einzahl. Kühe und Autos stehen in der Mehrzahl.' },
    { s: 2, ...gitter('Im Gitter steht überall die Mehrzahl. Finde sie!', [['KÜHE', 'die Kuh'], ['EIER', 'das Ei'], ['BÄUME', 'der Baum'], ['AUTOS', 'das Auto'], ['KINDER', 'das Kind']], 'Sprich zuerst: eine Kuh, viele … Dann weißt du, was du suchst.', 'die Kühe, die Eier, die Bäume, die Autos, die Kinder: Hinten kommt etwas dazu, manchmal auch zwei Punkte.') },
  ] },

  'k2-deutsch-umlaute-2': { ueben: [
    { s: 2, t: 'sprechen', f: 'Ein Zungenbrecher mit äu. Lies erst langsam, dann schnell.', satz: 'Neun Mäuse träumen in den Bäumen von blauen Häusern.', lies: true, tipp: 'Nur ein Wort schreibt den Laut mit eu. Findest du es?', e: 'Neun hat ein eu. Mäuse, träumen, Bäume und Häuser kommen von Maus, Traum, Baum und Haus.' },
    { s: 2, ...gitter('Im Gitter steht die Mehrzahl mit zwei Punkten. Finde sie!', [['HÄNDE', 'die Hand'], ['MÄUSE', 'die Maus'], ['BÄLLE', 'der Ball'], ['ZÄUNE', 'der Zaun'], ['GLÄSER', 'das Glas']], 'Suche zuerst alle Ä im Gitter.', 'Hand – Hände, Ball – Bälle, Glas – Gläser: aus a wird ä. Maus – Mäuse, Zaun – Zäune: aus au wird äu.') },
    { s: 3, ...feld('Verwandte mit a: **gelb**. Verwandte mit au: **blau**. Merkwort ohne Verwandte: **rot**.', { 'Verwandte mit a': ['gelb', 'Äpfel', 'Zähne', 'kälter'], 'Verwandte mit au': ['blau', 'Träume', 'Läufer', 'Zäune'], Merkwort: ['rot', 'Bär', 'Käse', 'März'] }, 'Suche zu jedem Wort einen Verwandten: Äpfel – der …', 'Apfel, Zahn, kalt haben ein a. Traum, laufen, Zaun haben ein au. Bär, Käse und März merkst du dir.') },
  ] },

  'k2-deutsch-verben-2': { ueben: [
    { s: 1, t: 'bewegen', f: 'Spiele jedes Verb vor, ohne ein Wort zu sagen!', dauer: 40, schritte: ['schleichen', 'winken', 'frieren', 'schlafen'], tipp: 'Benutze Hände, Gesicht und Beine.', e: 'Toll gespielt! Wörter, die sagen, was jemand tut, heißen Verben.' },
    { s: 2, t: 'hinstellen', ort: 'wiese', f: 'Wer **schwimmt**, kommt in den Teich. Wer **klettert**, auf den Baum. Wer **summt**, an den Himmel. Wer **bellt**, vor das Haus.', stell: [['fish', 'im Teich'], ['monkey', 'auf dem Baum'], ['honeybee', 'am Himmel'], ['dog', 'vor dem Haus']], tipp: 'Welches Tier tut das am liebsten?', e: 'Der Fisch schwimmt, der Affe klettert, die Biene summt, der Hund bellt. Verben sagen, was jemand tut.' },
    { s: 2, ...feld('Was passt? Zu **ich** rot, zu **du** blau, zu **wir** grün.', { ich: ['rot', 'male', 'rufe', 'hüpfe'], du: ['blau', 'malst', 'singst', 'lachst'], wir: ['grün', 'baden', 'singen', 'lachen'] }, 'Setze ich, du oder wir davor und sprich laut.', 'Bei ich endet das Verb auf -e, bei du auf -st. Bei wir endet es auf -en. Der Wortstamm bleibt gleich.', { lies: true }) },
    { s: 3, ...gitter('Welche Grundform gehört dazu? Finde sie im Gitter.', [['FAHREN', 'sie fährt'], ['LESEN', 'er liest'], ['HELFEN', 'du hilfst'], ['GEBEN', 'es gibt'], ['LAUFEN', 'er läuft']], 'Setze wir davor: Er liest, wir …', 'fahren, lesen, helfen, geben, laufen: Unter der Grundform findest du das Verb im Wörterbuch.') },
  ] },

  'k2-deutsch-ie-2': { ueben: [
    { s: 1, ...stellen('wiese', 'Die Ziege steht vor dem Haus. Die Fliege sitzt auf dem Dach. Die Biene fliegt am Himmel. Der Igel schläft unter dem Baum.', [['goat', 'vor dem Haus'], ['fly', 'auf dem Dach'], ['honeybee', 'am Himmel'], ['hedgehog', 'unter dem Baum']], 'Lies immer: Wer ist es, und wo ist er?', 'Ziege, Fliege, Biene haben ein ie. Der Igel hat ein langes i ohne e.') },
    { s: 2, ...feld('Sprich laut. Langes i: **gelb**. Kurzes i: **blau**.', { 'langes i': ['gelb', 'Wiese', 'Brief', 'Tiger', 'Papier'], 'kurzes i': ['blau', 'Kind', 'Winter', 'Fisch', 'Stift', 'Milch'] }, 'Zieh das i wie Kaugummi. Klingt das Wort noch richtig?', 'Wiese, Brief und Papier haben ein ie. Tiger hat ein langes i, aber kein e: ein Merkwort!', { lies: true }) },
    { s: 3, ...gitter('Alle Wörter haben ein ie. Löse die Rätsel und finde sie!', [['BRIEF', 'steckt im Umschlag'], ['SIEBEN', 'kommt nach sechs'], ['ZIEGE', 'meckert im Stall'], ['TIEF', 'Gegenteil von hoch'], ['SPIEGEL', 'darin siehst du dich']], 'Suche im Gitter zuerst alle I, neben oder unter denen ein E steht.', 'Brief, sieben, Ziege, tief, Spiegel: Das i ist lang, darum steht ie.') },
  ] },

  'k2-deutsch-wunschbrief': { ueben: [
    { s: 1, ...feld('**Liebe** rot, **Lieber** blau, **Liebes** grün: Welche Anrede passt?', { Liebe: ['rot', 'Oma', 'Frau Huber', 'Tante Rosa'], Lieber: ['blau', 'Opa', 'Herr Yilmaz', 'Onkel Max'], Liebes: ['grün', 'Christkind', 'Tagebuch', 'Kätzchen'] }, 'Sprich die Anrede laut: Liebe … Lieber … Liebes …', 'Liebe Oma, Lieber Opa, Liebes Christkind: Dein Ohr hört, was passt.') },
    { s: 1, t: 'zeichnen', f: 'Zeichne einen großen Stern für deine Karte. Dein Strich wird gespiegelt.', spiegel: 8, farben: ['gelb', 'orange', 'rot', 'dunkelblau'], kriterien: ['Der Stern füllt das Blatt.', 'Ich habe zwei Farben benutzt.'], tipp: 'Beginne in der Mitte und ziehe einen Zacken nach außen.', e: 'Schön! Eine selbst gemalte Karte freut den Empfänger doppelt.' },
    { s: 1, t: 'ordnen', f: 'Baue einen freundlichen Wunsch.', quer: true, reihe: ['Ich', 'wünsche', 'mir', 'einen', 'schnellen', 'Schlitten.'], tipp: 'Der Satz beginnt mit Ich und endet mit einem Punkt.', e: 'Ich wünsche mir einen schnellen Schlitten. Das klingt freundlicher als: Ich will!' },
    { s: 3, ...feld('Du liest eine Einladung. **Wann**: gelb. **Wo**: grün. **Wer**: rot.', { Wann: ['gelb', 'am Samstag', 'um drei Uhr', 'am 5. Mai'], Wo: ['grün', 'im Garten', 'bei uns daheim', 'im Schwimmbad'], Wer: ['rot', 'dein Emil', 'deine Tante Rosa', 'die Klasse 2b'] }, 'Frage bei jedem Feld: Ist das eine Zeit, ein Ort oder ein Mensch?', 'Zeiten antworten auf Wann, Orte auf Wo und Namen auf Wer.', { lies: true }) },
  ] },

  'k2-deutsch-satzarten-2': { ueben: [
    { s: 1, t: 'bewegen', f: '**Punkt**: Tippe dir aufs Knie. **Fragezeichen**: Zieh die Schultern hoch. **Ausrufezeichen**: Streck einen Arm hoch!', mal: 4, schritte: ['Die Eule schläft', 'Wo wohnst du', 'Achtung, heiß', 'Magst du Pudding'], tipp: 'Sprich den Satz laut. Geht deine Stimme am Ende hoch?', e: 'Punkt, Fragezeichen, Ausrufezeichen, Fragezeichen: So gehen die vier Sätze aus.' },
    { s: 2, t: 'ordnen', f: 'Baue eine Frage.', quer: true, reihe: ['Warum', 'hat', 'der', 'Schneemann', 'keinen', 'Hut?'], tipp: 'Das Fragewort steht ganz vorn, das Fragezeichen ganz hinten.', e: 'Warum hat der Schneemann keinen Hut? Nach dem Fragewort kommt gleich das Verb.' },
    { s: 2, ...feld('Welches Zeichen fehlt? Punkt **blau**, Fragezeichen **gelb**, Ausrufezeichen **rot**.', { Punkt: ['blau', 'Ich heiße Ali', 'Mia hat Husten'], Fragezeichen: ['gelb', 'Wie alt bist du', 'Wo ist der Ball'], Ausrufezeichen: ['rot', 'Hilfe', 'So ein Glück'] }, 'Wird erzählt, gefragt oder gerufen?', 'Wer erzählt, setzt einen Punkt. Nach Wie und Wo kommt eine Frage. Hilfe wird gerufen.', { lies: true }) },
  ] },

  'k2-deutsch-schreibschrift': { ueben: [
    { s: 1, t: 'bewegen', f: 'Schreibe deinen Namen mit dem Finger riesengroß in die Luft.', mal: 3, schritte: ['Schüttle zuerst die Hände locker aus.', 'Schreibe in Schreibschrift, ohne anzuhalten.', 'Schließe beim letzten Mal die Augen.'], tipp: 'Der ganze Arm darf mitschwingen.', e: 'Prima! Mit großem Schwung merkt sich dein Arm den Weg.' },
    { s: 1, t: 'zeichnen', f: 'Zeichne eine Schlaufen-Achterbahn: ganz viele l aneinander, ohne abzusetzen.', farben: ['blau', 'dunkelblau', 'türkis', 'violett'], kriterien: ['Mindestens fünf Schlaufen hängen aneinander.', 'Die Schlaufen sind ungefähr gleich hoch.'], tipp: 'Hinauf, Schlaufe, hinunter, und gleich wieder hinauf.', e: 'Toller Schwung! Genau so gleitet der Stift später durch ganze Wörter.' },
    { s: 2, ...feld('Lies die Schreibschrift. Tiere **braun**, Essen **grün**.', { Tier: ['braun', '__Igel__', '__Maus__', '__Hund__'], Essen: ['grün', '__Brot__', '__Apfel__', '__Salat__'] }, 'Lies Buchstabe für Buchstabe, bis zum Ende vom Wort.', 'Igel, Maus und Hund sind Tiere. Brot, Apfel und Salat kannst du essen.', { lies: true }) },
    { s: 3, t: 'hinstellen', ort: 'zimmer', f: 'Lies und stelle hin:\n__Der Ball ist im Regal.__\n__Die Maus ist unter dem Bett.__\n__Das Buch liegt auf dem Tisch.__', sag: 'Lies die Schreibschrift. Stelle dann alles an seinen Platz.', lies: true, stell: [['soccer-ball', 'im Regal'], ['mouse', 'unter dem Bett'], ['closed-book', 'auf dem Tisch']], tipp: 'Lies zuerst das zweite Wort: Wer oder was ist es?', e: 'Du kannst jetzt schon ganze Sätze in Schreibschrift lesen!' },
  ] },

  'k2-deutsch-adjektive-2': { ueben: [
    { s: 1, ...malen('haus', 'Das neue Haus hat eine gelbe Wand und ein rotes Dach. Die braune Tür ist zu. Vor dem Haus liegt eine grüne Wiese.', { Wand: 'gelb', Dach: 'rot', Tür: 'braun', Wiese: 'grün' }, 'Suche im Text die Farben. Welches Nomen steht gleich dahinter?', 'Gelbe, rotes, braune und grüne stehen vor dem Nomen. Farben sind Adjektive.') },
    { s: 2, ...gitter('Finde das Gegenteil im Gitter.', [['LEISE', 'laut'], ['KALT', 'heiß'], ['LEER', 'voll'], ['LANGSAM', 'schnell'], ['DÜNN', 'dick']], 'Sage zuerst das Gegenteil laut. Dann suchst du den ersten Buchstaben.', 'laut – leise, heiß – kalt, voll – leer, schnell – langsam, dick – dünn.') },
    { s: 2, t: 'zeichnen', f: 'Lies genau und zeichne das Monster:\nEs hat einen runden Bauch und drei lange Beine. Dazu kommen ein großes Auge und zwei spitze Ohren.', sag: 'Lies die Sätze selbst und zeichne das Monster genau so.', lies: true, kriterien: ['runder Bauch', 'drei lange Beine', 'ein großes Auge', 'zwei spitze Ohren'], tipp: 'Beginne mit dem Bauch. Hake dann jedes Körperteil im Kopf ab.', e: 'Rund, lang, groß, spitz: Erst die Adjektive verraten, wie das Monster aussieht.' },
  ] },

  'k2-deutsch-doppelt-2': { ueben: [
    { s: 1, t: 'klatschen', f: 'Klatsche jede Silbe von **Wasserball**.', silben: 'Was-ser-ball', tipp: 'Sprich langsam. Die zwei s gehen in zwei verschiedene Silben.', e: '~Was-ser-ball~: drei Silben. Ein s gehört zur ersten, eins zur zweiten Silbe.' },
    { s: 2, ...gitter('Löse die Rätsel. In jedem Wort stecken Zwillinge.', [['KISSEN', 'darauf liegt dein Kopf im Bett'], ['SOMMER', 'die wärmste Jahreszeit'], ['TELLER', 'davon isst du'], ['SCHIFF', 'fährt über das Meer'], ['HAMMER', 'damit schlägst du Nägel ein']], 'Suche im Gitter zwei gleiche Buchstaben nebeneinander.', 'ss, mm, ll, ff und mm: Vor den Zwillingen klingt der Vokal kurz.') },
    { s: 3, ...feld('Sprich zu jedem Bild das Wort. Mit Zwillingen: **rot**. Ohne Zwillinge: **blau**.', { 'mit Zwillingen': ['rot', ':sun:', ':glasses:', ':spoon:'], 'ohne Zwillinge': ['blau', ':rose:', ':rabbit:', ':nose:'] }, 'Klingt der erste Vokal kurz oder kannst du ihn lang ziehen?', 'Sonne, Brille, Löffel: kurzer Vokal, doppelter Konsonant. Rose, Hase, Nase: langer Vokal.', { sag: 'Sprich zu jedem Bild das Wort: Hase, Sonne, Rose, Löffel, Nase, Brille. Mit Zwillingen: rot. Ohne Zwillinge: blau.' }) },
  ] },

  'k2-deutsch-verlaengern-2': { ueben: [
    { s: 1, t: 'bewegen', f: 'Sprich das kurze Wort und mach dich klein. Sprich das lange Wort und streck dich!', mal: 4, schritte: ['Hund – Hunde', 'Berg – Berge', 'Korb – Körbe', 'Zelt – Zelte'], tipp: 'Hör beim langen Wort genau auf die Mitte.', e: 'In der langen Form hörst du d, g, b und t ganz deutlich.' },
    { s: 2, ...feld('Verlängere im Kopf. Fehlt ein d: **rot**. Fehlt ein t: **blau**.', { d: ['rot', 'Pfer?', 'Kin?', 'Bil?', 'Freun?', 'Wal?'], t: ['blau', 'Zel?', 'Bro?', 'Boo?', 'Hef?'] }, 'Bilde die Mehrzahl: ein Pfer?, viele Pfer…', 'Pferde, Kinder, Bilder, Freunde, Wälder: d. Zelte, Brote, Boote, Hefte: t.', { lies: true }) },
    { s: 3, ...gitter('Mach die Wörter wieder kurz und finde sie im Gitter.', [['KORB', 'die Körbe'], ['BERG', 'die Berge'], ['DIEB', 'die Diebe'], ['PFERD', 'die Pferde'], ['TAG', 'die Tage']], 'Sprich: viele Körbe, ein … Achte auf den letzten Buchstaben.', 'Korb, Berg, Dieb, Pferd, Tag: Am Ende stehen b, g und d, auch wenn du p, k und t hörst.') },
  ] },

  'k2-deutsch-wortfamilien-2': { ueben: [
    { s: 1, t: 'bewegen', f: 'Mach, was die Wörter sagen!', mal: 1, schritte: ['aufstehen', 'umdrehen', 'stillstehen', 'zurückdrehen', 'hinsetzen'], tipp: 'Achte auf den Baustein ganz vorn.', e: 'aufstehen und stillstehen gehören zur Familie steh. umdrehen und zurückdrehen gehören zur Familie dreh.' },
    { s: 2, ...feld('Drei Familien: **fahr** gelb, **spiel** blau, **back** rot.', { fahr: ['gelb', 'Fahrrad', 'abfahren', 'Fahrer'], spiel: ['blau', 'Spielzeug', 'verspielt', 'Mitspieler'], back: ['rot', 'Backofen', 'Gebäck', 'Bäcker'] }, 'Suche in jedem Wort den Wortstamm. Bei zwei Wörtern ist er verkleidet.', 'Der Stamm verrät die Familie. In Bäcker und Gebäck ist aus back ein bäck geworden.') },
    { s: 3, t: 'ordnen', f: 'Baue aus den drei Bausteinen ein Wort.', quer: true, reihe: ['un', 'freund', 'lich'], tipp: 'Der Wortstamm steht in der Mitte.', e: '**unfreundlich**: vorn der Baustein un, in der Mitte der Stamm freund, hinten lich.' },
  ] },

  'k2-deutsch-tz-ck-2': { ueben: [
    { s: 1, t: 'sprechen', f: 'Ein Zungenbrecher mit ck. Lies erst langsam, dann schnell.', satz: 'Die dicke Schnecke steckt die Socken in den Sack.', lies: true, tipp: 'Vor jedem ck klingt der Vokal kurz.', e: 'Dicke, Schnecke, steckt, Socken, Sack: fünfmal ck in einem Satz!' },
    { s: 2, ...feld('Welche Buchstaben fehlen? **tz** gelb, **ck** grün.', { tz: ['gelb', 'pu?en', 'Pfü?e', 'Spri?e', 'Ka?enpfote'], ck: ['grün', 'De?e', 'So?e', 'Zu?er', 'Schne?e', 'Rü?en'] }, 'Sprich das Wort leise. Hörst du ein z oder ein k?', 'putzen, Pfütze, Spritze, Katzenpfote mit tz. Decke, Socke, Zucker, Schnecke, Rücken mit ck.', { lies: true }) },
    { s: 3, ...gitter('Seltene Gäste: In jedem Wort steckt ein V, ein X oder ein Y.', [['HEXE', 'reitet auf dem Besen'], ['VASE', 'darin stehen Blumen'], ['PONY', 'ein kleines Pferd'], ['VULKAN', 'ein Berg, der Feuer spuckt'], ['TAXI', 'ein Auto mit Fahrer, das man bestellt']], 'Suche im Gitter zuerst alle V, X und Y.', 'Hexe, Vase, Pony, Vulkan, Taxi: Das sind Merkwörter.') },
  ] },

  'k2-deutsch-zusammengesetzt-2': { ueben: [
    { s: 1, t: 'hinstellen', ort: 'zimmer', f: '**Schnee + Mann**: ans Fenster. **Regen + Schirm**: auf den Stuhl. **Fuß + Ball**: unter das Bett.', stell: [['snowman', 'am Fenster'], ['umbrella-with-rain-drops', 'auf dem Stuhl'], ['soccer-ball', 'unter dem Bett']], tipp: 'Stecke zuerst die zwei Wörter zusammen. Was kommt heraus?', e: 'Schneemann, Regenschirm und Fußball: Aus zwei Nomen wird eins.' },
    { s: 1, ...feld('Was ist es? Eine Blume: **gelb**. Ein Schuh: **blau**. Ein Ball: **rot**.', { Blume: ['gelb', 'Sonnenblume', 'Glockenblume', 'Wiesenblume'], Schuh: ['blau', 'Hausschuh', 'Turnschuh', 'Tanzschuh'], Ball: ['rot', 'Schneeball', 'Wasserball', 'Handball'] }, 'Lies das letzte Wort. Es sagt dir, was es ist.', 'Hinten steht, was es ist: Eine Sonnenblume ist eine Blume, ein Schneeball ist ein Ball.') },
    { s: 2, t: 'ordnen', f: 'Baue ein langes Wort: Damit sperrst du die Haustür auf.', quer: true, reihe: ['Haus', 'tür', 'schlüssel'], tipp: 'Was ist es? Das steht ganz hinten.', e: '**Haustürschlüssel**: Es ist ein Schlüssel. Vorn steht, für welche Tür.' },
    { s: 3, t: 'zeichnen', f: 'Erfinde ein neues Wort aus zwei Nomen, zum Beispiel Mondschuh. Zeichne das Ding!', kriterien: ['Mein Wort besteht aus zwei Nomen.', 'Das Bild zeigt beide Teile.', 'Ich habe dem Ding einen Artikel gegeben.'], tipp: 'Nimm zwei Dinge, die nie zusammengehören: Käse und Hut, Wolke und Bett.', e: 'Bestimmt lustig! Und vergiss nicht: Der letzte Teil sagt, was es ist.' },
  ] },

  'k2-deutsch-geschichten-2': { ueben: [
    { s: 1, t: 'zeichnen', f: 'Zeichne die Hauptfigur für deine nächste Geschichte. Wer ist es, und wo ist sie?', kriterien: ['Man erkennt, wer die Figur ist.', 'Man sieht, wo sie ist.', 'Sie hat etwas Besonderes, zum Beispiel einen Hut oder eine Laterne.'], tipp: 'Denk an die Schatzkiste: Hexe, Riese, Detektivin. Oder ein Tier?', e: 'Wer und wo: Damit hast du schon den Anfang deiner Geschichte.' },
    { s: 2, ...stellen('wiese', 'Es war einmal ein Frosch, der wohnte im Teich. Auf dem Dach saß eine alte Eule. Plötzlich landete ein Drache vor dem Haus! Vor Schreck kletterte die Katze auf den Baum.', [['frog', 'im Teich'], ['owl', 'auf dem Dach'], ['dragon', 'vor dem Haus'], ['cat', 'auf dem Baum']], 'Unterstreiche im Kopf: Wer? Wo?', 'Zuerst erfährst du, wer wo ist. Bei Plötzlich wird es spannend.') },
    { s: 2, ...feld('Wohin gehört der Satzanfang? Anfang **grün**, Mitte **rot**, Schluss **blau**.', { Anfang: ['grün', 'Es war einmal …', 'Vor langer Zeit lebte …'], Mitte: ['rot', 'Plötzlich krachte es …', 'Auf einmal sah er …'], Schluss: ['blau', 'Zum Schluss lachten alle …', 'So ging alles gut aus …'] }, 'Wer eine Geschichte beginnt, stellt zuerst jemanden vor.', 'Es war einmal steht am Anfang, Plötzlich macht die Mitte spannend, Zum Schluss geht alles aus.', { lies: true }) },
  ] },

  'k2-deutsch-lesen-2': { ueben: [
    { s: 1, t: 'zeichnen', f: 'Lies die Anleitung und zeichne:\nZeichne einen großen Kreis. Setze oben zwei lange Ohren darauf. In den Kreis kommen zwei Punkte und darunter ein kleines Dreieck. Male rechts und links vom Dreieck je drei Striche.', sag: 'Lies die Anleitung selbst und zeichne Schritt für Schritt.', lies: true, kriterien: ['ein großer Kreis mit zwei langen Ohren', 'zwei Punkte und ein kleines Dreieck', 'auf jeder Seite drei Striche'], tipp: 'Lies immer nur einen Satz. Zeichne. Dann kommt der nächste.', e: 'Erkennst du ihn? Es ist ein Hase mit Schnurrhaaren!' },
    { s: 2, ...malen('landschaft', 'Karim sitzt am Abend auf der grünen Wiese. Der Himmel ist schon orange. Auf dem dunkelblauen See schaukelt ein rotes Boot.', { Wiese: 'grün', Himmel: 'orange', See: 'dunkelblau', Boot: 'rot' }, 'Suche die vier Farben im Text. Wozu gehört jede?', 'Wiese grün, Himmel orange, See dunkelblau, Boot rot: So wird aus dem Text ein Bild.', { farben: ['gelb', 'orange', 'rot', 'grün', 'hellblau', 'dunkelblau'] }) },
    { s: 3, ...stellen('regal', 'Die Eule sitzt genau in der Mitte. Direkt über ihr steht der Kaktus. Das Buch liegt unten rechts. Direkt links neben der Eule wartet der Teddy.', [['owl', 'genau in der Mitte'], ['cactus', 'oben in der Mitte'], ['closed-book', 'unten rechts'], ['teddy-bear', 'in der Mitte links']], 'Stelle zuerst die Eule hin. Dann hilft sie dir bei den anderen.', 'Erst die Eule, dann der Rest: Manchmal braucht man einen Satz, um den nächsten zu verstehen.') },
  ] },

  'k2-deutsch-miteinander-reden': { ueben: [
    { s: 1, t: 'bewegen', f: 'Schließe die Augen und lausche. Wie viele Geräusche hörst du?', dauer: 30, schritte: ['Setz dich bequem hin.', 'Atme leise.', 'Zähle jedes neue Geräusch mit den Fingern.'], tipp: 'Lausche erst auf Geräusche im Zimmer, dann auf Geräusche draußen.', e: 'Gut gelauscht! Erzähle jemandem, was du gehört hast.' },
    { s: 1, ...H('Mila räumt ihr Zimmer auf. Den Teddy setzt sie auf das Bett. Das Buch kommt ins Regal. Und wo ist der Ball? Der rollt schon wieder unter den Tisch.', { t: 'hinstellen', bild: undefined, ort: 'zimmer', f: 'Hör gut zu. Stelle alles dorthin, wo es bei Mila ist.', stell: [['teddy-bear', 'auf dem Bett'], ['closed-book', 'im Regal'], ['soccer-ball', 'unter dem Tisch']], tipp: 'Mach dir beim Zuhören ein Bild im Kopf. Du darfst noch einmal hören.', e: 'Teddy auf dem Bett, Buch im Regal, Ball unter dem Tisch: gut zugehört!' }) },
    { s: 2, ...H('Hier kommt unser Schneemann. Zuerst dachten wir an einen roten Hut. Aber dann haben wir ihm doch einen schwarzen Hut aufgesetzt. Sein Schal ist grün. Der Besen in seiner Hand ist braun.', { t: 'ausmalen', bild: undefined, szene: 'schneemann', f: 'Hör gut zu und male den Schneemann richtig an.', auftrag: { Hut: 'schwarz', Schal: 'grün', Besen: 'braun' }, farben: ['schwarz', 'rot', 'grün', 'blau', 'braun', 'gelb'], tipp: 'Hör bis zum Ende zu. Manchmal überlegt es sich jemand anders.', e: 'Der Hut ist am Ende schwarz, nicht rot. Wer bis zum Schluss zuhört, weiß Bescheid.' }) },
    { s: 3, ...H('Zeichne einen großen Kreis. Setze oben zwei spitze Ohren darauf. Male in den Kreis zwei Augen und eine kleine Nase. Neben die Nase kommen auf jede Seite drei lange Striche.', { t: 'zeichnen', bild: undefined, f: 'Hör zu und zeichne genau das, was du hörst. Was wird es?', kriterien: ['großer Kreis mit zwei spitzen Ohren', 'zwei Augen und eine Nase', 'auf jeder Seite drei lange Striche'], tipp: 'Zeichne nach jedem Satz ein Stück. Höre den Text ruhig mehrmals.', e: 'Es ist eine Katze! Probiere es zu zweit: Einer sagt an, einer zeichnet.' }) },
  ] },
};
