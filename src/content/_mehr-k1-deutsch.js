// Ergänzungen zu k1-deutsch.js: Kapitel-ID → { ueben: […], probe: […] }, wird hinten angehängt.
import { bi, im, farb, namen, nSil, AB, SB, BW } from './_k12-deutsch-hilfen.js';

/** Silben klatschen: Das Wort ist als Bild zu sehen und wird gesprochen, aber nicht getrennt gezeigt. */
const KL = (w, x) => ({ t: 'klatschen', f: `Klatsche jede Silbe von diesem Wort: ${im(w)}`, sag: `${w}. Klatsche jede Silbe von ${w}.`, silben: BW[w].sil.join('-'), tipp: 'Sprich das Wort langsam. Bei jedem Stück klatschst du einmal.', e: `${farb(w)}: ${nSil(w) === 1 ? 'eine Silbe' : `${nSil(w)} Silben`}. Gut hingehört!`, ...x });
const gKL = l => r => KL(r.pick(l));
/** Selbst lesen, dann malen oder hinstellen. sag ersetzt das Vorlesen, denn das Lesen ist die Aufgabe. */
const malen = (szene, saetze, auftrag, tipp, e, x) => ({ t: 'ausmalen', szene, f: `Lies und male:\n${saetze}`, sag: 'Lies die Sätze selbst. Male das Bild dann genau so an.', lies: true, auftrag, tipp, e, ...x });
const stellen = (ort, saetze, stell, tipp, e, x) => ({ t: 'hinstellen', ort, f: `Lies und stelle hin:\n${saetze}`, sag: 'Lies die Sätze selbst. Stelle dann alles an seinen Platz.', lies: true, stell: stell.map(([w, p]) => [bi(w), p]), tipp, e, ...x });
const satz = (reihe, tipp, e, x) => ({ t: 'ordnen', f: 'Baue den Satz.', quer: true, lies: true, reihe, tipp, e, ...x });
const suche = (woerter, tipp, e, x) => ({ t: 'suchgitter', f: 'Welche Wörter zeigen die Bilder? Finde sie im Gitter.', sag: `Welche Wörter zeigen die Bilder? ${namen(woerter)} Finde sie im Gitter.`, woerter: woerter.map(w => w.toUpperCase()), hinweise: woerter.map(im), tipp, e, ...x });
/** Bild und Wort verbinden, das Wort muss das Kind selbst lesen */
const bildWort = (woerter, tipp, e) => ({ t: 'paare', f: 'Lies die Wörter und verbinde.', lies: true, paare: woerter.map(w => [im(w), w]), tipp, e });

export default {
  'k1-deutsch-silben': { ueben: [
    { s: 1, gen: gKL(['Hase', 'Löwe', 'Esel', 'Banane', 'Tomate', 'Elefant', 'Giraffe', 'Kamel', 'Maus', 'Fisch']) },
    { s: 1, ...SB('Fängt es wie Maus an oder wie Sonne? Sortiere.', { 'wie Maus': ['Mond', 'Milch', 'Melone'], 'wie Sonne': ['Sofa', 'Seife', 'Salat'] }, 'Sprich das Wort. Sind deine Lippen am Anfang zu?', 'Bei Maus sind die Lippen zuerst geschlossen. Bei Sonne summt es wie eine Biene.') },
    { s: 1, t: 'bewegen', f: 'Geh für jede Silbe einen Schritt!', mal: 3, schritte: [':lion: Löwe', ':tomato: Tomate', ':chocolate-bar: Schokolade'], tipp: 'Sprich das Wort laut und langsam beim Gehen.', e: 'Super! Zwei, drei und vier Schritte: Lange Wörter brauchen mehr Platz.' },
    { s: 1, ...AB('Verbinde, was sich reimt.', [['Tasche', 'Flasche'], ['Turm', 'Wurm'], ['Ziege', 'Fliege']], 'Hör auf das Ende der Wörter.', 'Tasche und Flasche, Turm und Wurm, Ziege und Fliege klingen am Ende gleich.') },
    { s: 3, gen: gKL(['Regenbogen', 'Sonnenblume', 'Limonade', 'Schokolade', 'Mandarine', 'Motorrad', 'Wal', 'Schmetterling', 'Papagei']) },
    { s: 3, ...AB('Zwei Wörter werden ein neues Wort. Verbinde.', [['Baum', 'Haus'], ['Hand', 'Schuh'], ['Eis', 'Bär'], ['Regen', 'Wurm']], 'Sprich beide Wörter schnell hintereinander.', 'Baumhaus, Handschuh, Eisbär und Regenwurm: Aus zwei Wörtern wird eins.') },
    { s: 3, t: 'ausmalen', f: 'Reimt es sich auf Hose: **rot**. Auf Hase: **blau**. Auf Stein: **gelb**.', sag: `Reimt es sich auf Hose, male rot. Reimt es sich auf Hase, male blau. Reimt es sich auf Stein, male gelb. ${namen(['Rose', 'Dose', 'Nase', 'Vase', 'Bein', 'Schwein'])}`, felder: [['Rose', 'Hose'], ['Dose', 'Hose'], ['Nase', 'Hase'], ['Vase', 'Hase'], ['Bein', 'Stein'], ['Schwein', 'Stein']].map(([w, k]) => [im(w), k]), legende: { Hose: 'rot', Hase: 'blau', Stein: 'gelb' }, tipp: 'Sprich jedes Bild laut und hör auf das Ende.', e: 'Rose und Dose, Nase und Vase, Bein und Schwein: Am Ende klingen sie gleich.' },
    { s: 3, t: 'ordnen', f: 'Das Wort mit den **meisten** Silben kommt zuerst. Ordne.', sag: `Das Wort mit den meisten Silben kommt zuerst. Ordne. ${namen(['Regenbogen', 'Banane', 'Esel', 'Hut'])}`, reihe: ['Regenbogen', 'Banane', 'Esel', 'Hut'].map(im), tipp: 'Klatsche jedes Wort und zähle mit den Fingern.', e: 'Regenbogen hat vier Silben, Banane drei, Esel zwei und Hut nur eine.' },
  ] },

  // M A O I L
  'k1-deutsch-buchstaben-1': { ueben: [
    { s: 1, t: 'bewegen', f: 'Schreibe ein riesiges M in die Luft. Fünfmal!', mal: 5, schritte: ['Streck den Arm aus.', 'Hoch, runter, hoch, runter!', 'Sprich dabei: Mmmm.'], tipp: 'Denk an die zwei Berge.', e: 'Toll! Wenn der ganze Arm mitmacht, merkst du dir den Buchstaben besser.' },
    { s: 2, ...KL('Melone') },
    { s: 3, ...SB('Womit fangen die Wörter an? Sortiere.', { L: ['Löwe', 'Leiter', 'Lampe'], O: ['Oma', 'Ohr', 'Orange'], A: ['Ananas', 'Ampel', 'Affe'].filter(w => BW[w]) }, 'Ist dein Mund am Anfang rund wie ein O?', 'Bei L tippt die Zunge oben an. Bei O ist der Mund rund, bei A weit offen.') },
    { s: 3, ...bildWort(['Mama', 'Oma', 'Lama', 'Limo'], 'Lies zuerst den Anfang, dann das ganze Wort.', 'Lama und Limo fangen gleich an. Erst der zweite Buchstabe verrät es dir.') },
  ] },

  // + E S T N
  'k1-deutsch-buchstaben-2': { ueben: [
    { s: 2, ...KL('Tomate') },
    { s: 2, t: 'hinstellen', ort: 'zimmer', f: '**T** am Anfang: **auf den Tisch**. **S**: **auf das Bett**. **N**: **ans Fenster**.', sag: `Was mit T anfängt, kommt auf den Tisch. Was mit S anfängt, kommt auf das Bett. Was mit N anfängt, kommt ans Fenster. ${namen(['Tomate', 'Socken', 'Nest'])}`, stell: [[bi('Tomate'), 'auf dem Tisch'], [bi('Socken'), 'auf dem Bett'], [bi('Nest'), 'am Fenster']], tipp: 'Sprich zuerst jedes Bild laut. Was hörst du am Anfang?', e: 'Tomate beginnt mit T, Socken mit S und Nest mit N.' },
    { s: 3, ...satz(['Emil', 'isst', 'Salat.'], 'Der Satz beginnt mit dem Namen. Am Ende steht der Punkt.', 'Emil isst Salat. Du hast einen ganzen Satz gebaut!') },
    { s: 3, ...bildWort(['Esel', 'Ente', 'Nase', 'Salat'], 'Esel oder Ente? Schau auf den zweiten Buchstaben.', 'Esel und Ente beginnen beide mit E. Lies immer bis zum Ende.') },
    { s: 3, t: 'sortieren', f: 'Lies die Wörter. Ist es ein Tier oder etwas zu essen?', lies: true, gruppen: { Tier: ['Esel', 'Ente', 'Lama'], 'zu essen': ['Salat', 'Tomate', 'Salami'] }, sag: 'Lies die Wörter selbst. Ist es ein Tier oder etwas zu essen?', tipp: 'Lies das Wort Silbe für Silbe.', e: 'Esel, Ente und Lama sind Tiere. Salat, Tomate und Salami kannst du essen.' },
  ] },

  // + U R W F
  'k1-deutsch-buchstaben-3': { ueben: [
    { s: 1, ...SB('F, R oder W? Sortiere nach dem Anfang.', { F: ['Fisch', 'Feder'], R: ['Rose', 'Ring'], W: ['Wolf', 'Wal'] }, 'Bei F pustest du. Bei R knurrst du.', 'Fisch und Feder beginnen mit F, Rose und Ring mit R, Wolf und Wal mit W.') },
    { s: 2, ...KL('Laterne') },
    { s: 3, ...satz(['Im', 'Wasser', 'ist', 'es', 'nass.'], 'Such zuerst das Wort mit dem Punkt. Das kommt ans Ende.', 'Im Wasser ist es nass. Am Anfang steht das große Wort **Im**, am Ende der Punkt.') },
    { s: 3, ...bildWort(['Wolf', 'Ufo', 'Rose', 'Affe'], 'Fahre mit dem Finger unter dem Wort entlang.', 'Jedes Wort hat einen anderen Anfang: W, U, R und A.') },
  ] },

  // + H D Ei Au
  'k1-deutsch-buchstaben-4': { ueben: [
    { s: 1, t: 'bewegen', f: 'Hörst du **Ei**? Steh auf! Hörst du **Au**? Setz dich!', mal: 4, schritte: [':ladder: Leiter', ':house: Haus', ':ice-cream: Eis', ':mouse: Maus'], tipp: 'Sprich das Wort ganz langsam, bevor du dich bewegst.', e: 'Prima! Leiter und Eis haben ein Ei, Haus und Maus ein Au.' },
    { s: 2, t: 'hinstellen', ort: 'wiese', f: 'Winter! Schneemann :snowman: **vor das Haus**, Hund :dog: **unter den Baum**, Mond :crescent-moon: **an den Himmel**.', stell: [['snowman', 'vor dem Haus'], ['dog', 'unter dem Baum'], ['crescent-moon', 'am Himmel']], tipp: 'Achte auf die kleinen Wörter: vor, unter, an.', e: 'Vor, unter und an sagen dir, wo etwas ist.' },
    { s: 3, ...malen('schneemann', 'Der Hut ist rot. Der Himmel ist rosa.', { Hut: 'rot', Himmel: 'rosa' }, 'Lies das letzte Wort im Satz ganz genau.', 'Rot und rosa fangen beide mit **ro** an. Du hast bis zum Ende gelesen!') },
  ] },

  // Buchstaben wie in Kapitel 4
  'k1-deutsch-woerter-lesen': { ueben: [
    { s: 1, ...bildWort(['Haus', 'Hut', 'Hose', 'Hund'], 'Alle fangen mit H an. Schau auf die nächsten Buchstaben.', 'Alle Wörter beginnen mit H. Ein Detektiv liest weiter bis zum Ende.') },
    { s: 1, ...KL('Telefon') },
    { s: 3, t: 'ausmalen', f: 'Lies die Wörter. Tiere **rot**, Dinge **blau**.', lies: true, felder: [['Esel', 'Tier'], ['Hund', 'Tier'], ['Elefant', 'Tier'], ['Sofa', 'Ding'], ['Hose', 'Ding'], ['Laterne', 'Ding']], legende: { Tier: 'rot', Ding: 'blau' }, tipp: 'Kann es laufen und fressen?', e: 'Esel, Hund und Elefant sind Tiere. Sofa, Hose und Laterne sind Dinge.' },
    { s: 3, ...satz(['Der', 'Hund', 'rennt', 'in', 'das', 'Haus.'], 'Wer tut etwas? Fang damit an.', 'Der Hund rennt in das Haus. Vorne groß, hinten ein Punkt.') },
    { s: 3, t: 'sortieren', f: 'Lies die Wörter. Was reimt sich? Sortiere.', sag: 'Lies die Wörter selbst. Was reimt sich auf Hose, was auf Haus und was auf Hund?', lies: true, gruppen: { 'wie Hose': ['Rose', 'Dose'], 'wie Haus': ['Maus', 'raus', 'aus'], 'wie Hund': ['Mund', 'rund'] }, tipp: 'Schau auf das Ende vom Wort.', e: 'Reimwörter sehen am Ende gleich aus: ose, aus, und.' },
  ] },

  // + K P B G
  'k1-deutsch-buchstaben-5': { ueben: [
    { s: 1, ...SB('B oder P? Sortiere nach dem Anfang.', { B: ['Ball', 'Banane', 'Bus'], P: ['Pilz', 'Palme', 'Pizza'] }, 'Halte die Hand vor den Mund. Bei P spürst du einen Luftstoß.', 'B ist weich: Ball, Banane, Bus. P ist hart und pustet: Pilz, Palme, Pizza.') },
    { s: 3, ...malen('tier', 'Der Kopf ist braun. Beide Ohren sind rosa. Alle Beine sind gelb.', { Kopf: 'braun', Ohren: 'rosa', Beine: 'gelb' }, 'Lies erst einen Satz und male. Dann kommt der nächste Satz.', 'Kopf, Ohren und Beine: Du hast drei Sätze ganz allein gelesen!') },
    { s: 3, ...stellen('zimmer', 'Der Hund ist auf dem Bett. Der Ball ist unter dem Bett. Der Kaktus ist am Fenster.', [['Hund', 'auf dem Bett'], ['Ball', 'unter dem Bett'], ['Kaktus', 'am Fenster']], 'Achte auf die kleinen Wörter: auf, unter, am.', 'Auf und unter: Ein kleines Wort ändert den ganzen Platz.') },
  ] },

  // + Sch Ch ie Z
  'k1-deutsch-buchstaben-6': { ueben: [
    { s: 1, t: 'bewegen', f: 'Langes i: Arme weit auseinander! Kurzes i: einmal klatschen!', mal: 4, schritte: [':honeybee: Biene', ':glass-of-milk: Milch', ':goat: Ziege', ':fish: Fisch'], tipp: 'Zieh das i wie einen Kaugummi. Geht das?', e: 'Genau! Biene und Ziege haben ein langes i, Milch und Fisch ein kurzes.' },
    { s: 3, ...malen('haus', 'Das Dach ist schwarz. Die Wand ist gelb. Das Fenster ist blau.', { Dach: 'schwarz', Wand: 'gelb', Fenster: 'blau' }, 'Achte auf die Buchstaben-Teams. Sie bleiben zusammen.', 'In Dach steckt ein ch, in schwarz ein sch und ein z. Alles richtig gelesen!') },
    { s: 3, ...stellen('zimmer', 'Der Fisch ist auf dem Tisch. Das Schaf ist unter dem Tisch. Die Ziege ist auf dem Bett.', [['Fisch', 'auf dem Tisch'], ['Schaf', 'unter dem Tisch'], ['Ziege', 'auf dem Bett']], 'Lies: Wer ist es? Wo ist er?', 'Was für ein lustiges Zimmer! Fisch und Tisch reimen sich sogar.') },
    { s: 3, ...suche(['Zug', 'Zahn', 'Zelt', 'Buch'], 'Drei Wörter fangen mit Z an. Such zuerst alle Z.', 'Zug, Zahn und Zelt beginnen mit Z. Buch endet mit ch.') },
  ] },

  // + Ä Ö Ü Eu J V
  'k1-deutsch-buchstaben-7': { ueben: [
    { s: 1, t: 'bewegen', f: 'Hörst du **ä**, **ö** oder **ü**? Tippe dir mit zwei Fingern auf den Kopf!', mal: 4, schritte: [':bear: Bär', ':soccer-ball: Ball', ':lion: Löwe', ':door: Tür'], tipp: 'Die zwei Finger sind die zwei Punkte.', e: 'Bei Bär, Löwe und Tür hast du getippt. Nur Ball hat keine Punkte.' },
    { s: 3, ...malen('kind', 'Die Mütze ist grün. Der Pullover ist blau. Die Handschuhe sind gelb.', { Mütze: 'grün', Pullover: 'blau', Handschuhe: 'gelb' }, 'Lies jeden Satz zweimal: erst langsam, dann schneller.', 'Mütze und grün haben beide ein ü. Im Pullover steckt ein V.') },
    { s: 3, ...stellen('wiese', 'Die Eule ist auf dem Baum. Der Vogel ist auf dem Dach. Der Löwe ist vor dem Haus.', [['Eule', 'auf dem Baum'], ['Vogel', 'auf dem Dach'], ['Löwe', 'vor dem Haus']], 'Eule und Vogel sitzen beide oben. Aber wo genau?', 'Auf dem Baum, auf dem Dach, vor dem Haus: genau gelesen!') },
    { s: 3, ...suche(['Eule', 'Löwe', 'Käse', 'Tür'], 'Such die Buchstaben mit den zwei Punkten.', 'Löwe, Käse und Tür haben Punkte. Eule beginnt mit Eu.') },
  ] },

  // alle Buchstaben
  'k1-deutsch-buchstaben-8': { ueben: [
    { s: 1, t: 'bewegen', f: 'Halte die Hand vor den Mund. Sprich und spüre das **Pf**!', mal: 3, schritte: [':horse: Pferd', ':shallow-pan-of-food: Pfanne', ':right-arrow: Pfeil'], tipp: 'Erst die Lippen fest zu, dann pusten.', e: 'Spürst du den Luftstoß? So klingt nur das Pf.' },
    { s: 3, ...malen('schneemann', 'Der Himmel ist dunkelblau. Der Besen ist braun. Der Hut ist schwarz.', { Himmel: 'dunkelblau', Besen: 'braun', Hut: 'schwarz' }, 'Es gibt zwei Sorten Blau. Lies das Wort ganz genau.', 'Dunkelblau ist aus zwei Wörtern gebaut: dunkel und blau.', { farben: ['rot', 'braun', 'blau', 'dunkelblau', 'schwarz', 'grau'] }) },
    { s: 3, ...stellen('zimmer', 'Der Clown sitzt auf dem Stuhl. Das Pferd steht unter dem Tisch. Der Stern hängt am Fenster.', [['Clown', 'auf dem Stuhl'], ['Pferd', 'unter dem Tisch'], ['Stern', 'am Fenster']], 'Lies das Ende vom Satz: Wo ist der Platz?', 'Auf, unter und am zeigen dir den Platz. Passt das Pferd da wirklich hin?') },
    { s: 3, ...suche(['Taxi', 'Axt', 'Baby', 'Pfau'], 'In zwei Wörtern steckt ein X.', 'Taxi und Axt haben ein X, Baby hat ein Y und Pfau beginnt mit Pf.') },
  ] },

  'k1-deutsch-saetze': { ueben: [
    { s: 1, t: 'bewegen', f: 'Geh für jedes Wort einen Schritt. Beim Punkt bleibst du stehen!', mal: 3, schritte: ['Der Hund bellt.', 'Die Maus frisst Käse.', 'Der Bär schläft im Wald.'], tipp: 'Zwischen zwei Wörtern machst du eine winzige Pause.', e: 'Drei, vier und fünf Schritte: So viele Wörter haben die Sätze.' },
    { s: 2, ...stellen('zimmer', 'Der Hase sitzt auf dem Stuhl. Das Buch liegt auf dem Bett. Der Ball rollt unter den Tisch.', [['Hase', 'auf dem Stuhl'], ['Buch', 'auf dem Bett'], ['Ball', 'unter dem Tisch']], 'Lies jeden Satz bis zum Punkt.', 'Jeder Satz erzählt etwas Ganzes: Wer ist es und wo ist er?') },
    { s: 3, ...malen('haus', 'Die Tür ist grün. Das Dach ist rot und die Wand ist rosa.', { Tür: 'grün', Dach: 'rot', Wand: 'rosa' }, 'Im letzten Satz stecken zwei Sachen.', 'Mit und wird ein Satz länger. Du hast bis zum Punkt gelesen.') },
  ] },

  'k1-deutsch-nomen-1': { ueben: [
    { s: 1, t: 'bewegen', f: 'Berühre fünf Dinge im Zimmer. Sag jedes mit **der**, **die** oder **das**.', mal: 5, schritte: ['Zum Beispiel: **der** Stuhl, **die** Tür, **das** Bett.'], tipp: 'Was klingt richtig: der, die oder das Buch?', e: 'Super! Jedes Ding hat einen Namen und einen Begleiter.' },
    { s: 2, t: 'ausmalen', f: 'Welcher Artikel passt? **der** blau, **die** rot, **das** grün.', felder: [['Hund', 'der'], ['Baum', 'der'], ['Blume', 'die'], ['Sonne', 'die'], ['Haus', 'das'], ['Buch', 'das']], legende: { der: 'blau', die: 'rot', das: 'grün' }, tipp: 'Sprich leise der, die und das vor dem Wort.', e: 'der Hund, der Baum, die Blume, die Sonne, das Haus, das Buch.' },
    { s: 3, t: 'suchgitter', f: 'Finde vier Nomen: einen Menschen, ein Tier, eine Pflanze und ein Ding.', woerter: ['OMA', 'HUND', 'BAUM', 'BALL'], hinweise: ['ein Mensch', 'ein Tier', 'eine Pflanze', 'ein Ding'], tipp: 'Das Ding ist rund. Das Tier bellt.', e: 'Oma, Hund, Baum und Ball sind Nomen. Im Heft schreibst du nur den Anfang groß.' },
  ] },

  'k1-deutsch-lesen-1': { ueben: [
    { s: 1, ...malen('kind', 'Ida friert. Sie holt die rote Mütze. Ihr Schal ist gelb. Ihre Schuhe sind braun.', { Mütze: 'rot', Schal: 'gelb', Schuhe: 'braun' }, 'Such im Text die drei Farben.', 'Die Antwort steht immer im Text. Du hast genau nachgeschaut.') },
    { s: 1, ...stellen('wiese', 'Die Katze sitzt auf dem Dach. Der Frosch schwimmt im Teich. Der Igel schläft unter dem Baum.', [['Katze', 'auf dem Dach'], ['Frosch', 'im Teich'], ['Igel', 'unter dem Baum']], 'Mach dir beim Lesen ein Bild im Kopf.', 'So sieht deine Geschichte aus. Beim Lesen entsteht ein Bild im Kopf.') },
    { s: 1, ...satz(['Ben', 'findet', 'einen', 'Frosch.'], 'Such das Wort mit dem Punkt. Das kommt ganz zum Schluss.', 'Ben findet einen Frosch. Weißt du noch, wo? In seinem Stiefel!') },
    { s: 2, t: 'zeichnen', f: 'Lies und male:\nEin Pinguin fährt mit dem Rad. Er hat einen roten Hut.', sag: 'Lies die Sätze selbst. Male dann ein Bild dazu.', lies: true, farben: ['schwarz', 'grau', 'rot', 'orange', 'gelb', 'blau', 'grün'], kriterien: ['ein Pinguin', 'ein Rad', 'ein roter Hut'], tipp: 'Fang mit dem Bauch vom Pinguin an.', e: 'Lustig! Wer genau liest, weiß auch genau, was aufs Bild gehört.' },
  ] },

  'k1-deutsch-abc-1': { ueben: [
    { s: 1, t: 'bewegen', f: 'Sing jeden Vokal ganz lange: A, E, I, O, U.', mal: 5, schritte: ['Hol tief Luft.', 'Sing einen Vokal, leise und lang.', 'Schau dabei in den Spiegel: Wie sieht dein Mund aus?'], tipp: 'Bei A ist der Mund weit auf, bei U fast zu.', e: 'Schön gesungen! Vokale kann man lange klingen lassen.' },
    { s: 2, t: 'ausmalen', f: 'Male die Vokale **rot** und die Konsonanten **blau** an.', felder: [['A', 'Vokal'], ['E', 'Vokal'], ['I', 'Vokal'], ['O', 'Vokal'], ['U', 'Vokal'], ['M', 'Konsonant'], ['K', 'Konsonant'], ['T', 'Konsonant'], ['R', 'Konsonant']], legende: { Vokal: 'rot', Konsonant: 'blau' }, tipp: 'Sprich den Buchstaben. Singt er allein? Oder helfen Lippen, Zunge oder Zähne mit?', e: 'A, E, I, O und U sind die Vokale. M, K, T und R sind Konsonanten.' },
    { s: 2, ...suche(['Affe', 'Ball', 'Ente', 'Zug'], 'Welcher Buchstabe kommt zuerst? Such ihn im Gitter.', 'Nach dem ABC geordnet: Affe, Ball, Ente, Zug. Z kommt ganz am Schluss.') },
    { s: 3, t: 'ordnen', f: 'Diese Kinder stehen in der Liste. Ordne die Namen nach dem ABC.', reihe: ['Amira', 'Ben', 'Hanna', 'Mateo', 'Sofia', 'Yusuf'], tipp: 'Schau nur auf den ersten Buchstaben.', e: 'A, B, H, M, S, Y: So findest du jeden Namen schnell.' },
  ] },
};
