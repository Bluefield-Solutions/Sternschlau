// Deutsch Klasse 2, Teil D: Adjektive, doppelte Konsonanten, Verlängern, Wortfamilien
import { H, T, W, M, B, E, L, A, O, S, K, D, V, Z, s, P, G, GP, im } from './_k12-deutsch-hilfen.js';
const satzD = { f: 'Hör genau zu und schreibe den Satz.' };
const gDSatz = liste => GP(liste, ([t, e]) => D(t, 'Höre den ganzen Satz. Sprich ihn dann Wort für Wort leise mit.', e, satzD));
const roh = t => t.replace(/[{}]/g, '');

// ---------------------------------------------------------------- Adjektive
const GEG = [['groß', 'klein'], ['klein', 'groß'], ['heiß', 'kalt'], ['kalt', 'warm', 'heiß'], ['hell', 'dunkel'], ['dunkel', 'hell'], ['laut', 'leise', 'ruhig', 'still'], ['leise', 'laut'], ['schnell', 'langsam'], ['langsam', 'schnell'], ['dick', 'dünn', 'schlank'], ['lang', 'kurz'], ['kurz', 'lang'], ['hart', 'weich'], ['weich', 'hart'], ['voll', 'leer'], ['leer', 'voll'], ['nass', 'trocken'], ['trocken', 'nass', 'feucht'], ['stark', 'schwach'], ['schwach', 'stark'], ['sauber', 'schmutzig', 'dreckig'], ['traurig', 'fröhlich', 'lustig', 'glücklich', 'froh'], ['schwer', 'leicht', 'einfach'], ['faul', 'fleißig'], ['krank', 'gesund'], ['gesund', 'krank', 'ungesund'], ['alt', 'jung', 'neu'], ['eckig', 'rund'], ['teuer', 'billig', 'günstig']];
const gGegenteil = () => GP(GEG, ([a, ...r]) => E(`Schreibe das Gegenteil von **${a}**.`, r, 'Adjektive schreibst du klein.', `${a} – **${r.join('** oder **')}**`));
const VOR = [['Der Schnee ist kalt.', 'der {kalte} Schnee'], ['Die Maus ist klein.', 'die {kleine} Maus'], ['Das Auto ist schnell.', 'das {schnelle} Auto'], ['Der Baum ist alt.', 'der {alte} Baum'], ['Die Suppe ist heiß.', 'die {heiße} Suppe'], ['Das Kissen ist weich.', 'das {weiche} Kissen'], ['Ein Hund ist braun.', 'ein {brauner} Hund'], ['Ein Haus ist groß.', 'ein {großes} Haus'], ['Eine Blume ist rot.', 'eine {rote} Blume'], ['Ein Kleid ist bunt.', 'ein {buntes} Kleid'], ['Ein Stein ist schwer.', 'ein {schwerer} Stein'], ['Eine Nacht ist lang.', 'eine {lange} Nacht'], ['Ein Kind ist mutig.', 'ein {mutiges} Kind']];
const gVor = () => GP(VOR, ([a, b]) => L(`**${a}** Setze das Adjektiv vor das Nomen.`, b, null, 'Vor dem Nomen bekommt das Adjektiv eine Endung. Sprich es laut.', `**${roh(b)}**`));
const RT = [['gelb, krumm und süß', 'Banane', 'Zitrone', 'Tomate'], ['grün, klein und glitschig', 'Frosch', 'Elefant', 'Schnecke'], ['groß, grau und schwer', 'Elefant', 'Maus', 'Feder'], ['gelb, saftig und sehr sauer', 'Zitrone', 'Banane', 'Käse'], ['klein, langsam und schleimig', 'Schnecke', 'Hase', 'Biene'], ['lang, dünn und spitz', 'Nadel', 'Ball', 'Eimer'], ['weich, leicht und zart', 'Feder', 'Hammer', 'Stein'], ['rund, leicht und voller Luft', 'Ball', 'Brot', 'Schere'], ['hart, grau und schwer', 'Stein', 'Feder', 'Banane']];
const gRt = () => GP(RT, ([a, ...l]) => W(`Was ist **${a}**?`, l.map(im), 'Prüfe jedes Adjektiv einzeln.', `${a}: Das passt zu **${l[0]}**.`, { sag: `Was ist ${a}? ${[...l].sort().join(', ')}.` }));
const WIE = [['süß wie', 'Honig'], ['kalt wie', 'Eis'], ['schnell wie', 'der Blitz'], ['leicht wie', 'eine Feder'], ['schlau wie', 'ein Fuchs'], ['stark wie', 'ein Bär'], ['bunt wie', 'ein Regenbogen'], ['langsam wie', 'eine Schnecke'], ['weiß wie', 'Milch'], ['rund wie', 'ein Ball']];
const gWie = () => G(r => A('Was passt zusammen? Verbinde.', r.sample(WIE, 4), 'Wer oder was ist so?', 'Solche Vergleiche machen Texte lebendig.'));
const adj = {
  id: 'k2-deutsch-adjektive-2', kurz: 'Klein, frech und kugelrund: So ist die Welt', bild: 'artist-palette',
  ziele: ['Ich erkenne Adjektive und schreibe sie klein.', 'Ich finde Gegensätze.', 'Ich kann Adjektive vor ein Nomen setzen.'],
  lp: ['D1/2 1.5', 'D1/2 2.4', 'D1/2 3.2', 'D1/2 4.3'], lehrplan: 'Deutsch 1/2: 4.3 Adjektive nutzen, um genau zu beschreiben und wirkungsvoll zu erzählen (Nominalkern erweitern); 3.2 Lieblingstier beschreiben, literarische Kleinform; 2.4 und 1.5 Figur beschreiben',
  lernen: [
    { t: 'text', titel: 'Wie ist der Drache?', bild: 'dragon', text: 'Da ist ein Drache. Hm, und **wie** ist er?\nIst er **groß** oder **winzig**? **Grün**? **Gefährlich**? Oder nur **müde**?\nWörter, die sagen, wie etwas ist, heißen **Adjektive**.', merke: 'Adjektive sagen, wie etwas ist. Man schreibt sie klein.' },
    { t: 'text', titel: 'Der Adjektiv-Test', bild: 'light-bulb', text: 'Frage: **Wie ist …?**\nWie ist der Schnee? **kalt**. Wie ist die Zitrone? **sauer**.\nPasst dein Wort als Antwort, ist es ein Adjektiv.' },
    { t: 'text', titel: 'Gegensätze', bild: ['elephant', 'mouse'], text: 'Viele Adjektive haben ein Gegenteil:\ngroß – klein, laut – leise, nass – trocken.\nDer Elefant ist **schwer**, die Maus ist **leicht**.' },
    { t: 'schritte', titel: 'Vor dem Nomen wächst das Adjektiv', schritte: [{ text: 'Der Hund ist **braun**.', bild: 'dog' }, { text: 'der **braune** Hund: Ein **e** kommt dazu.', bild: 'plus' }, { text: 'ein **brauner** Hund: Hier endet es auf **er**. Sprich laut, dein Ohr hilft dir!', bild: 'ear' }] },
    { t: 'text', titel: 'Klein, auch vor dem Nomen', bild: 'sunflower', text: 'die **gelbe** Blume: Artikel klein, Adjektiv klein, Nomen groß.\nDas Adjektiv steht zwischen Artikel und Nomen. Trotzdem gehört der große Buchstabe dem Nomen.' },
    { t: 'frage', item: W('Welches Wort ist ein Adjektiv?', ['mutig', 'Mut', 'rennen'], 'Wie ist jemand?', 'Wie ist der Ritter? **mutig**. Mut ist ein Nomen, rennen ist ein Verb.') },
    { t: 'schritte', titel: 'Ein Bild wird scharf', schritte: [{ text: '**das Haus**. Welches denn? Es gibt so viele!', bild: 'house' }, { text: 'das **blaue** Haus. Aha, schon besser!' }, { text: 'das **neue blaue** Haus. Jetzt findet es jeder.' }] },
    { t: 'versuch', titel: 'Ich denke mir ein Tier', material: ['jemand zum Mitraten'], schritte: ['Denke dir ein Tier aus. Verrate es nicht!', 'Sage nur drei Adjektive: Es ist klein, stachelig und nachtaktiv.', 'Wer errät es? Dann wird getauscht. Schreibe dein bestes Rätsel auf.'], frage: 'Welche Adjektive haben am meisten geholfen?', antwort: '„Klein“ passt auf viele Tiere. „Stachelig“ passt fast nur auf den Igel. **Genaue** Adjektive verraten am meisten.' },
    { t: 'wusste', bild: 'chart-increasing', text: 'Manche Adjektive sind zusammengebaut: **federleicht** heißt leicht wie eine Feder, **steinhart** heißt hart wie ein Stein. Und **mucksmäuschenstill**? Noch stiller als still!' },
  ],
  ueben: [
    ...s(1,
      gRt(), 
      A('Finde das Gegenteil.', [['heiß', 'kalt'], ['laut', 'leise'], ['dick', 'dünn'], ['voll', 'leer']], 'Stell dir jedes Wort vor.', 'heiß – kalt, laut – leise, dick – dünn, voll – leer.'),
      M('Kreuze alle Adjektive an.', ['bunt', 'lustig', 'weich'], ['Bus', 'laufen'], 'Wie ist etwas? Passt das Wort?', 'Wie ist die Decke? bunt, lustig, weich. Alles Adjektive!'),
      S('Welche Adjektive passen? Sortiere.', { ':snowflake: Schnee': ['kalt', 'weiß', 'nass'], ':fire: Feuer': ['heiß', 'gefährlich', 'rot'] }, 'Wie ist Schnee? Wie ist Feuer?', 'Schnee: kalt, weiß, nass. Feuer: heiß, gefährlich, rot.', { sag: 'Schnee oder Feuer? Welche Adjektive passen? Sortiere.' })),
    ...s(2,
      gGegenteil(), gWie(),
      K('Tippe alle Adjektive an.', 'Der [kleine] Igel sucht einen [warmen] Platz unter dem [dichten] Laub.', 'Frage bei jedem Nomen: Wie ist es?', 'Wie ist der Igel? klein. Der Platz? warm. Das Laub? dicht.'),
      S('Nomen, Verb oder Adjektiv? Sortiere.', { Nomen: ['Käse', 'Freund'], Verb: ['tanzen', 'schreiben'], Adjektiv: ['frech', 'sauer'] }, 'der, die, das? ich, wir? Wie ist es?', 'der Käse, der Freund / tanzen, schreiben / frech, sauer.')),
    ...s(3,
      gVor(),
      W('In welchem Satz ist ein Adjektiv falsch geschrieben?', ['Die Schwarze Katze schleicht.', 'Der rote Ball rollt.', 'Ein kalter Wind weht.'], 'Adjektive schreibt man …', 'die **s**chwarze Katze: Das Adjektiv bleibt klein.'),
      L('Mache den Text lebendig. Welches Adjektiv passt wohin?', 'Der {hungrige} Bär sucht Honig. Er steckt seine Pfote in einen {hohlen} Baum. Da kommen die {wütenden} Bienen!', ['eckige'], 'Wie ist der Bär? Wie ist der Baum? Wie sind die Bienen?', 'der hungrige Bär, ein hohler Baum, die wütenden Bienen.'),
      E('Etwas ist leicht wie eine Feder. Wie heißt das zusammengesetzte Adjektiv?', ['federleicht'], 'Setze zusammen: Feder und …', '**federleicht**: leicht wie eine Feder.'),
      gDSatz([['Die kleine Maus ist mutig.', '**kleine** und **mutig** sind Adjektive. Beide klein!'], ['Der alte Baum hat bunte Blätter.', '**alte** und **bunte** sind Adjektive.'], ['Das Wasser ist kalt und klar.', '**kalt** und **klar** sind Adjektive.'], ['Ein lauter Knall weckt den Hund.', '**lauter** ist ein Adjektiv.']])),
    ...s(1,
      H('Meine Hexe heißt Zottelina. Sie hat einen spitzen grünen Hut, eine lange krumme Nase und nur einen einzigen Schuh. Sie ist sehr vergesslich, aber freundlich.', M('Wie ist die Hexe Zottelina? Kreuze alle an.', ['vergesslich', 'freundlich'], ['böse', 'reich'], 'Hör noch einmal auf den letzten Satz.', 'Die Hexe ist **vergesslich, aber freundlich**. Ob sie reich ist, wird nicht erzählt.', { bild: 'woman-mage' }))
    ),
    ...s(2,
      O('Mache das Bild ganz genau. Baue die Wörter zusammen: erst **neu**, dann die Farbe.', ['das', 'neue', 'blaue', 'Haus'], 'Der Artikel steht vorn, das Nomen ganz hinten.', '**das neue blaue Haus**: Zwei Adjektive stehen zwischen Artikel und Nomen. Nur das Nomen ist groß.', { quer: true, bild: 'house' })
    ),
    ...s(3,
      T('Beschreibe dein Lieblingstier so genau, dass man es malen könnte. Beginne mit dem Aussehen. Schreibe dann, was es frisst und was es kann.', 4, ['Es ist …', 'Es hat …', 'Es frisst …', 'Es kann …'], ['Man erfährt zuerst, wie das Tier aussieht.', 'Ich benutze mindestens drei Adjektive.', 'Man erfährt auch, was es frisst und was es kann.', 'Meine Sätze haben eine Ordnung.'], 'Mein Lieblingstier ist der Igel. Er ist klein und braun. Er hat spitze Stacheln, eine schwarze Nase und kurze Beine. Er frisst Käfer und Würmer. Bei Gefahr rollt er sich zu einer runden Kugel zusammen.', { bild: 'paw-prints' }),
      T('Schreibe ein **Elfchen**: ein Gedicht aus nur elf Wörtern! Zeile 1: eine Farbe. Zeile 2: zwei Wörter, was so aussieht. Zeile 3: drei Wörter, wie es ist. Zeile 4: vier Wörter, das erste heißt Ich. Zeile 5: ein Schlusswort.', 1, ['Gelb', 'die Sonne', 'Ich'], ['Meine Zeilen haben 1, 2, 3, 4 und wieder 1 Wort.', 'Ich beginne mit einer Farbe.', 'Mein Gedicht passt zusammen.'], 'Gelb\ndie Sonne\nrund und warm\nIch liege im Gras\nSommer', { bild: 'sun' })
    ),
    ...s(1,
      GP([['Der [kalte] Wind weht durch die Stadt.', 'kalte', 'kalt'], ['Oma strickt einen [warmen] Schal.', 'warmen', 'warm'], ['Der Turm ist [hoch].', 'hoch', 'hoch'], ['Ein [kleiner] Vogel sitzt im Nest.', 'kleiner', 'klein'], ['Meine Hose ist [nass].', 'nass', 'nass'], ['Wir essen eine [heiße] Suppe.', 'heiße', 'heiß'], ['Die Nacht ist [dunkel].', 'dunkel', 'dunkel'], ['Der [alte] Kater schläft am Ofen.', 'alte', 'alt'], ['Lena trägt ein [rotes] Kleid.', 'rotes', 'rot'], ['Das Kissen ist [weich].', 'weich', 'weich'], ['Im Teich schwimmt ein [großer] Fisch.', 'großer', 'groß'], ['Der Tee schmeckt [süß].', 'süß', 'süß']], ([t, w, g]) => K('Welches Wort ist das **Adjektiv**? Tippe es an.', t, 'Frage: Wie ist es?', `Wie ist es? **${g}**! ${w === g ? 'Das ist das Adjektiv.' : 'Im Satz steht das Adjektiv mit einer Endung: **' + w + '**.'}`))
    ),
    ...s(2,
      GP([['Schnee', 'heiß', 'kalt', 'weiß', 'nass'], ['einer Zitrone', 'salzig', 'gelb', 'sauer', 'saftig'], ['einem Elefanten', 'winzig', 'groß', 'schwer', 'grau'], ['einer Feder', 'schwer', 'leicht', 'weich', 'zart'], ['einem Feuer', 'nass', 'heiß', 'hell', 'gefährlich'], ['einer Schnecke', 'schnell', 'langsam', 'klein', 'schleimig'], ['einem Igel', 'glatt', 'stachelig', 'klein', 'braun'], ['einem Stein', 'weich', 'hart', 'schwer', 'grau'], ['Honig', 'sauer', 'süß', 'klebrig', 'gelb'], ['einem Hochhaus', 'niedrig', 'hoch', 'groß', 'modern'], ['einem Kaktus', 'kuschelig', 'grün', 'spitz', 'stachelig']], ([n, ...a]) => W(`Welches Adjektiv passt **nicht** zu ${n}?`, a, 'Stell es dir genau vor. Prüfe jedes Adjektiv.', `**${a[0]}** passt nicht. Richtig sind: ${a.slice(1).join(', ')}.`))
    ),
    ...s(3,
      S('Du beschreibst dein Lieblingstier. Welche Sätze helfen, damit es jeder erkennt?', { 'hilft beim Erkennen': ['Es hat ein rotes, buschiges Fell.', 'Es klettert schnell auf Bäume.', 'Es frisst gern Nüsse.'], 'hilft nicht': ['Ich finde es toll.', 'Gestern war ich im Kino.'] }, 'Stell dir vor, du kennst das Tier nicht. Was musst du wissen?', 'Wie sieht es aus, was kann es, was frisst es? Das sind **Informationen**. Hast du das Eichhörnchen erkannt?'),
      T('Beschreibe dein **Lieblingstier**. Verrate den Namen erst im letzten Satz. Dann kann deine Familie mitraten!', 4, ['Wie sieht es aus? Es hat …', 'Wie ist es? klein, weich, stachelig …', 'Was kann es gut?', 'Was frisst es?'], ['Ich habe geschrieben, wie das Tier aussieht.', 'Ich habe geschrieben, was es kann oder frisst.', 'Ich habe passende Adjektive benutzt.', 'Jeder Satz fängt groß an und hat einen Punkt.'], 'Mein Tier ist klein und hat ein braunes Kleid aus Stacheln. Es hat eine spitze, feuchte Nase. In der Nacht sucht es Käfer und Würmer. Bei Gefahr macht es sich rund wie ein Ball. Es ist der Igel.', { bild: 'hedgehog' })
    ),
    ...s(3,
      L('Ein Gedicht mit Reimen! Setze ein, was sich reimt.', 'Der kleine Hund\nist kugel{rund}.\nDie alte Katze\nleckt ihre {Tatze}.', ['dick', 'Pfote'], 'Lies laut. Das letzte Wort klingt fast wie das Wort am Ende der Zeile davor.', 'Hund – rund, Katze – Tatze: Am Ende klingen die Wörter gleich. **Pfote** würde vom Sinn her passen, aber es reimt sich nicht.', { bild: ['dog', 'cat'] }),
      T('Schreibe ein kleines **Reimgedicht** aus zwei Zeilen. Benutze mindestens ein Adjektiv.', 2, ['Maus – Haus', 'Hase – Nase', 'Tisch – Fisch', 'Wal – Schal'], ['Die letzten Wörter der beiden Zeilen reimen sich.', 'Ein Adjektiv kommt vor.', 'Beide Zeilen beginnen groß.'], 'Der große Wal\nträgt einen Schal.', { bild: 'whale' })
    ),
  ],
  probe: [
    P(2, { gen: gGegenteil().gen }), P(2, { gen: gVor().gen }), P(4, { gen: gWie().gen }),
    P(5, K('Tippe alle Adjektive an. Es sind fünf.', 'Der [alte] Pirat hat einen [bunten] Papagei. Auf der [einsamen] Insel ist es [heiß] und [still].', 'Frage: Wie ist es?', 'alte, bunten, einsamen, heiß, still.')),
    P(6, S('Sortiere die Wörter nach Wortarten.', { Nomen: ['Hitze', 'Garten'], Verb: ['lachen', 'pflanzen'], Adjektiv: ['heiß', 'fröhlich'] }, 'Mach zu jedem Wort den Test.', 'die Hitze, der Garten / lachen, pflanzen / heiß, fröhlich.')),
    P(4, L('Setze die Adjektive in der richtigen Form ein. Schreibe selbst.', 'Die Tasche ist schwer: die {schwere} Tasche. Der Weg ist weit: der {weite} Weg. Ein Bub ist nett: ein {netter} Bub. Ein Lied ist schön: ein {schönes} Lied.', null, 'Sprich laut. Was klingt richtig?', 'die schwere Tasche, der weite Weg, ein netter Bub, ein schönes Lied.')),
    P(4, B('Stimmt das?', [['Adjektive sagen, wie etwas ist.', true], ['Das Gegenteil von schwach ist stark.', true], ['Vor dem Nomen schreibt man Adjektive groß.', false], ['Schnell ist ein Verb.', false]], 'Denk an „die gelbe Blume“.', 'Wie ist der Hase? schnell. Das ist ein Adjektiv.')),
    P(3, M('Welche Adjektive passen zu einer Zitrone? Kreuze alle an.', ['gelb', 'sauer', 'saftig'], ['eckig', 'laut'], 'Stell dir eine Zitrone vor.', 'gelb, sauer, saftig.')),
    P(3, W('Welcher Satz ist ganz richtig geschrieben?', ['Der freche Affe klaut eine Banane.', 'Der Freche Affe klaut eine Banane.', 'Der freche affe klaut eine Banane.', 'Der freche Affe Klaut eine Banane.'], 'Prüfe Wort für Wort: Nomen groß, alles andere klein.', 'Nur Affe und Banane sind Nomen.')),
    P(4, A('Finde das Gegenteil.', [['mutig', 'ängstlich'], ['fleißig', 'faul'], ['schmal', 'breit'], ['krank', 'gesund']], 'Welche zwei Wörter sind genau umgekehrt?', 'mutig – ängstlich, fleißig – faul, schmal – breit, krank – gesund.')),
    P(4, D('Der nasse Hund schüttelt sein dickes Fell.', 'Zwei Adjektive. Beide klein.', '**nasse** und **dickes** sind Adjektive.', satzD)),
    P(3, L('Der Drache sucht seine Mütze. Setze die Adjektive passend ein.', 'Ich suche die {kleine/rote} {rote/kleine} Mütze.', ['Kleine', 'rot'], 'Lies laut. Welche Schreibweise passt vor dem Nomen?', 'die **kleine rote** Mütze: Adjektive bleiben klein und enden hier auf **-e**.')),
  ],
};

// ---------------------------------------------------------------- Doppelte Konsonanten
const dk = ['die So{nn}e', 'die Mu{tt}er', 'das Wa{ss}er', 'der Hi{mm}el', 'die Kla{ss}e', 'der So{mm}er', 'der Fü{ll}er', 'das Be{tt}', 'der Ba{ll}', 'die Bu{tt}er', 'der Te{ll}er', 'der Lö{ff}el', 'der A{ff}e', 'der Ha{mm}er', 'das Zi{mm}er', 'die Ta{ss}e', 'das Ki{ss}en', 'die Su{pp}e', 'die Pu{pp}e', 'die Tre{pp}e', 'das Schi{ff}', 'der Sta{ll}', 'schne{ll}', 're{nn}en', 'schwi{mm}en', 'bi{tt}e', 'das Bla{tt}', 'die Pfa{nn}e', 'die Bri{ll}e', 'der Flu{ss}', 'die Nu{ss}', 'ko{mm}en', 'wo{ll}en', 'kö{nn}en', 'mü{ss}en', 'a{ll}e'];
const ek = ['die Ho{s}e', 'die Na{s}e', 'die Blu{m}e', 'der Ra{s}en', 'die Schu{l}e', 'der Ha{s}e', 'die Do{s}e', 'der O{f}en', 'die Ta{f}el', 'der Be{s}en', 'die Kro{n}e', 'der Na{m}e', 'die Scha{l}e', 'der Mo{n}at', 'le{s}en', 'ma{l}en', 'ru{f}en'];
const gDoppel = () => G(r => { const d = r.chance(.6), t = r.pick(d ? dk : ek), z = t.match(/\{(.+?)\}/)[1]; return L('Ein Buchstabe oder zwei gleiche?', t, [d ? z[0] : z + z], 'Sprich den Vokal davor: Ist er kurz oder lang?', d ? `**${roh(t)}**: kurzer Vokal, also zwei Konsonanten.` : `**${roh(t)}**: langer Vokal, also nur ein Konsonant.`, { sag: `${roh(t)}. Ein Buchstabe oder zwei gleiche?` }); });
const zwill = [['Die Tür ist {offen}.', 'Ofen'], ['Im {Ofen} brennt ein Feuer.', 'offen'], ['Auf dem Berg steht eine {Hütte}.', 'Hüte'], ['Opa hat zwei {Hüte} aus Stroh.', 'Hütte'], ['Der {Schal} hält den Hals warm.', 'Schall'], ['Du darfst dreimal {raten}.', 'Ratten'], ['Im Keller rascheln {Ratten}.', 'raten'], ['In der {Mitte} vom Kreis steht Mia.', 'Miete'], ['Der Bär schläft in der {Höhle}.', 'Hölle'], ['Im {Beet} wachsen Karotten.', 'Bett'], ['Ich liege im {Bett}.', 'Beet']];
const gZwill = () => GP(zwill, ([t, w]) => L('Welches Wort passt?', t, [w], 'Lies beide Wörter laut. Hör auf den Vokal.', `**${roh(t)}**`));
const gRichtig = () => GP([['Wasser', 'Waser', 'Wassser'], ['Sonne', 'Sone', 'Sonnne'], ['Himmel', 'Himel', 'Hiemel'], ['Löffel', 'Löfel', 'Löfell'], ['Butter', 'Buter', 'Butterr'], ['Teller', 'Teler', 'Telller'], ['Schule', 'Schulle', 'Schulee'], ['Blume', 'Blumme', 'Blumee'], ['Zimmer', 'Zimer', 'Zimmerr'], ['kommen', 'komen', 'kommenn'], ['schnell', 'schnel', 'schnnell'], ['Besen', 'Bessen', 'Beesen']], a => W('Welches Wort ist richtig geschrieben?', a, 'Sprich deutlich. Ist der Vokal kurz oder lang?', `Richtig ist **${a[0]}**.`));
const doppelt = {
  id: 'k2-deutsch-doppelt-2', kurz: 'Sonne, Mutter, Wasser: Zwillinge im Wort', bild: 'sun',
  ziele: ['Ich höre, ob ein Vokal kurz oder lang ist.', 'Ich weiß: Nach einem kurzen Vokal stehen oft zwei gleiche Konsonanten.', 'Ich kann Wörter mit doppelten Konsonanten schreiben und trennen.'],
  lp: ['D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.4 Doppelkonsonanten in der Wortmitte (silbisch mitsprechen, Lautqualität prüfen), Ofen – offen, planvoll abschreiben',
  lernen: [
    { t: 'text', titel: 'Hüte oder Hütte?', bild: ['top-hat', 'hut'], text: '„Opa hat zwei **Hüte**.“ „Opa hat zwei **Hütten**.“\nEin einziger Buchstabe mehr, und Opa besitzt plötzlich Häuser in den Bergen!\nHör genau hin: H**ü**te hat ein langes ü, H**ü**tte ein kurzes.' },
    { t: 'text', titel: 'Kurz oder lang?', bild: ['rose', 'sun'], text: 'Sprich **Rose**: Das o kannst du lang ziehen.\nSprich **Sonne**: Das o ist kurz wie ein Hüpfer.\nNach dem kurzen Vokal steht oft ein **doppelter Konsonant**.', merke: 'Kurzer Vokal? Dann folgen oft zwei gleiche Konsonanten.' },
    { t: 'schritte', titel: 'Die Silbe hat eine Tür', schritte: [{ text: '~Ro-se~: Die erste Silbe endet mit dem o. Die Tür ist **offen**, das o darf lang hinausspazieren.', bild: 'rose' }, { text: '~Son-ne~: Hier steht am Ende der ersten Silbe ein n. Die Tür ist **zu**, das o bleibt kurz.', bild: 'sun' }, { text: 'Und die zweite Silbe beginnt auch mit n. Darum hörst und schreibst du **nn**.', bild: 'light-bulb' }] },
    { t: 'text', titel: 'Ofen und offen', bild: 'ear', text: 'Derselbe Buchstabe klingt nicht immer gleich! Sprich laut:\n**O**fen – **o**ffen, **E**sel – **E**nte, H**ü**te – H**ü**tte.\nBeim Silbensprechen hörst du beide Zwillinge: ~Mut-ter~, ~Was-ser~, ~Löf-fel~.' },
    { t: 'text', titel: 'Und bei kurzen Wörtern?', bild: 'soccer-ball', text: 'Bei **Ball** oder **rennt** gibt es nichts zu klatschen.\nMach das Wort länger: ein Ball – viele ~Bäl-le~, er rennt – wir ~ren-nen~.\nSchon hörst du die Zwillinge.' },
    { t: 'frage', item: L('Ein Buchstabe oder zwei gleiche?', 'die Su{pp}e', ['p'], 'Ist das u kurz oder lang?', '**Suppe**: Das u ist kurz. Also **pp**.', { sag: 'Suppe. Ein p oder zwei?' }) },
    { t: 'schritte', titel: 'Abschreiben wie ein Profi', schritte: [{ text: '**Lies** den Satz und merke dir ein paar Wörter.', bild: 'eyes' }, { text: '**Decke ab** und schreibe aus dem Kopf. Sprich leise in Silben mit.', bild: 'pencil' }, { text: '**Vergleiche** jedes Wort mit der Vorlage. Fahre mit dem Finger mit.', bild: 'magnifying-glass-tilted-left' }, { text: 'Fehler gefunden? Super! Streiche durch und schreibe das Wort neu.', bild: 'check-mark' }] },
    { t: 'wusste', bild: 'ship', text: 'In dem Wort **Schifffahrt** stehen sogar drei f hintereinander: **Schiff** und **Fahrt**. Ein Drilling!' },
  ],
  ueben: [
    ...s(1,
      GP([['Sonne', 1], ['Hose', 0], ['Mutter', 1], ['Blume', 0], ['Affe', 1], ['Hase', 0], ['Suppe', 1], ['Schule', 0], ['Kissen', 1], ['Rose', 0], ['Himmel', 1], ['Regen', 0]], ([w, k]) => W(`Sprich laut: **${w}**. Wie klingt der erste Vokal?`, ['kurz', 'lang'], 'Kannst du ihn ziehen wie Kaugummi?', k ? `Der erste Vokal in **${w}** ist kurz. Darum folgen zwei gleiche Konsonanten.` : `Der erste Vokal in **${w}** ist lang.`, { fest: true, r: k ? 0 : 1 })),
      K('Tippe alle Wörter mit doppelten Konsonanten an.', 'Im [Sommer] [schwimmt] der Bär im [Wasser] und fängt einen Fisch.', 'Suche zwei gleiche Buchstaben nebeneinander.', 'Sommer, schwimmt, Wasser.'),
      A('Verbinde die Reimwörter.', [['Tasse', 'Kasse'], ['Puppe', 'Suppe'], ['Teller', 'Keller'], ['Brille', 'Grille']], 'Die Zwillinge bleiben gleich.', 'Tasse – Kasse, Puppe – Suppe, Teller – Keller, Brille – Grille.'),
      S('Offene oder geschlossene erste Silbe? Sortiere.', { 'Tür offen (lang)': ['~Ha-se~', '~Blu-me~', '~Ro-se~'], 'Tür zu (kurz)': ['~Son-ne~', '~Af-fe~', '~Tel-ler~'] }, 'Womit endet die erste Silbe?', 'Ha, Blu, Ro enden mit einem Vokal. Son, Af, Tel enden mit einem Konsonanten.')),
    ...s(2,
      gDoppel(), gRichtig(),
      A('Setze die Silben zusammen.', [['Kis', 'sen'], ['Zim', 'mer'], ['Fül', 'ler'], ['Kof', 'fer']], 'Welche Silbe beginnt mit dem passenden Zwilling?', 'Kis-sen, Zim-mer, Fül-ler, Kof-fer.')),
    ...s(3,
      gZwill(),
      E('Der kleine Drache schreibt: „Die Kinder **renen** los.“ Schreibe das Wort richtig.', ['rennen'], 'Ist das erste e kurz oder lang?', '~ren-nen~: kurzes e, also **nn**.'),
      A('Mach das Wort länger. Was hilft dir?', [['er schwimmt', 'schwimmen'], ['sie kommt', 'kommen'], ['das Blatt', 'die Blätter'], ['das Schiff', 'die Schiffe']], 'Suche die Form mit zwei Silben.', 'schwim-men, kom-men, Blät-ter, Schif-fe: Jetzt hörst du die Zwillinge.'),
      M('Welche Wörter sind richtig in Silben gesprochen? Kreuze alle an.', ['Mut-ter', 'Klas-se', 'Tref-fer'], ['So-nne', 'Kis-en'], 'Jede Silbe bekommt einen Zwilling.', 'Mut-ter, Klas-se, Tref-fer. Richtig wäre auch: Son-ne, Kis-sen.'),
      gDSatz([['Mutter kocht eine Suppe.', '**Mutter** mit tt, **Suppe** mit pp.'], ['Im Sommer scheint die Sonne.', '**Sommer** mit mm, **Sonne** mit nn.'], ['Der Affe will schwimmen.', '**Affe**, **will**, **schwimmen**.'], ['Alle Kinder rennen zum Wasser.', '**Alle**, **rennen**, **Wasser**.']])),
    ...s(1,
      S('Dasselbe Zeichen, zwei Klänge! Wie klingt der erste Vokal?', { 'lang wie in Ofen': ['Esel', 'Igel', 'Hase'], 'kurz wie in offen': ['Ente', 'Insel', 'Hammer'] }, 'Sprich ganz langsam. Kannst du den Vokal ziehen wie Kaugummi?', '**E**sel, **I**gel, H**a**se: lang. **E**nte, **I**nsel, H**a**mmer: kurz. Geschrieben wird beides mit demselben Buchstaben.')
    ),
    ...s(2,
      K('Der kleine Drache hat abgeschrieben. Vergleiche mit der Vorlage und tippe seine Fehler an.', 'Im [Somer] schwimmt Mia im [Wassser]. Danach isst sie ein Eis in der [Sone].', 'Lies Wort für Wort: einmal oben, einmal unten.', 'So**mm**er, Wa**ss**er, So**nn**e: Nach dem kurzen Vokal genau zwei Zwillinge, nicht mehr und nicht weniger.', { vis: Z('Vorlage', 'Im Sommer schwimmt Mia im Wasser. Danach isst sie ein Eis in der Sonne.') })
    ),
    ...s(3,
      E('Lies den Satz dreimal und merke ihn dir. Schau dann nicht mehr hin und tippe ihn auswendig.', ['Der Affe isst im Zimmer Suppe.'], 'Sprich beim Tippen leise in Silben: Af-fe, Zim-mer, Sup-pe.', '**Der Affe isst im Zimmer Suppe.** Vier Wörter haben Zwillinge: Affe, isst, Zimmer, Suppe.', { vis: Z('Merksatz', 'Der Affe isst im Zimmer Suppe.'), streng: true })
    ),
    ...s(1,
      gZwill()
    ),
    ...s(2,
      GP([['Tanne', 'K', 'Kanne'], ['Sonne', 'T', 'Tonne'], ['Puppe', 'S', 'Suppe'], ['Keller', 'T', 'Teller'], ['Kasse', 'T', 'Tasse'], ['Butter', 'M', 'Mutter'], ['Betten', 'K', 'Ketten'], ['Fall', 'B', 'Ball'], ['Nuss', 'K', 'Kuss'], ['Bett', 'Br', 'Brett'], ['Wanne', 'Pf', 'Pfanne'], ['Matte', 'R', 'Ratte']], ([w, b, z]) => E(`Tausche den Anfang aus! Aus **${w}** wird mit **${b}** vorne …`, [z], `Der Rest bleibt gleich. Es reimt sich auf ${w}.`, `${w} – **${z}**. Beide Wörter reimen sich und haben gleich viele Konsonanten hinter dem kurzen Vokal.`))
    ),
  ],
  probe: [
    P(1, { gen: gDoppel().gen }), P(2, { gen: gRichtig().gen }), P(2, { gen: gZwill().gen }),
    P(6, S('Kurzer oder langer Vokal? Sortiere.', { kurz: ['Himmel', 'Tasse', 'Treppe'], lang: ['Tafel', 'Schere', 'Krone'] }, 'Sprich den ersten Vokal jedes Wortes laut.', 'Himmel, Tasse, Treppe / Tafel, Schere, Krone.')),
    P(5, L('Setze ein: ein Buchstabe oder zwei gleiche?', 'Der A{ff}e sitzt im Wa{ss}er. Seine Ho{s}e ist nass. Die So{nn}e scheint auf die Blu{m}en.', [], 'Prüfe jedes Mal den Vokal davor.', 'Affe, Wasser, Hose, Sonne, Blumen.')),
    P(4, L('Schreibe in Silben mit einem Strich. Beispiel: Son-ne', 'Teller: {Tel-ler}, Butter: {But-ter}, Kissen: {Kis-sen}, Hammer: {Ham-mer}', null, 'Jede Silbe bekommt einen Zwilling.', 'Tel-ler, But-ter, Kis-sen, Ham-mer.')),
    P(4, B('Stimmt das?', [['In Sonne ist das o kurz.', true], ['In Hose ist das o kurz.', false], ['Nach einem kurzen Vokal steht oft ein doppelter Konsonant.', true], ['Die Wörter Hüte und Hütte bedeuten dasselbe.', false]], 'Sprich die Wörter laut.', 'Hüte setzt man auf, in einer Hütte kann man wohnen.')),
    P(3, M('Welche Wörter sind falsch geschrieben? Kreuze alle an.', ['Muter', 'Sommmer', 'Blumme'], ['Füller', 'Nase'], 'Kurzer oder langer Vokal?', 'Richtig: Mu**tt**er, So**mm**er, Blu**m**e.')),
    P(5, K('Tippe alle Wörter mit einem doppelten Konsonanten an.', 'Die [Klasse] geht heute [schwimmen]. Leo hat seine [Brille] in der Tasche und einen [Ball] dabei.', 'Suche zwei gleiche Konsonanten nebeneinander.', 'Klasse, schwimmen, Brille, Ball.')),
    P(3, E('Schreibe den Satz richtig: „Der Hamer ist schwer.“', ['Der Hammer ist schwer.'], 'Prüfe das a.', 'Der Ha**mm**er ist schwer.')),
    P(3, W('Warum schreibt man **er kommt** mit mm?', ['Weil es von kommen kommt und das o kurz ist.', 'Weil das o lang ist.', 'Weil jedes Verb mm hat.'], 'Suche die Grundform.', '~kom-men~: In der Grundform hörst du beide m.')),
    P(4, D('Die Mutter will das Zimmer putzen.', 'Drei Wörter haben doppelte Konsonanten.', '**Mutter**, **will**, **Zimmer**.', satzD)),
  ],
};

export default [adj, doppelt];
