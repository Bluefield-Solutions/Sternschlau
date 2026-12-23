// Deutsch Klasse 2, Teil B: Umlaute ableiten, Verben, Wörter mit ie, Wünsche und Briefe
import { H, W, M, B, E, L, A, O, S, K, D, T, V, Z, s, P, G, GP } from './_k12-deutsch-hilfen.js';
const satzD = { f: 'Hör genau zu und schreibe den Satz.' };
const gDSatz = liste => GP(liste, ([t, e]) => D(t, 'Höre den ganzen Satz. Sprich ihn dann Wort für Wort leise mit.', e, satzD));

// ---------------------------------------------------------------- a → ä, au → äu
const aeN = [['die {Ä}pfel', 'der Apfel'], ['die B{ä}lle', 'der Ball'], ['die H{ä}nde', 'die Hand'], ['die Bl{ä}tter', 'das Blatt'], ['die Gr{ä}ser', 'das Gras'], ['die Z{ä}hne', 'der Zahn'], ['die R{ä}der', 'das Rad'], ['die W{ä}lder', 'der Wald'], ['die B{ä}che', 'der Bach'], ['die Gl{ä}ser', 'das Glas'], ['die S{ä}tze', 'der Satz'], ['die G{ä}ste', 'der Gast'], ['die G{ä}rten', 'der Garten'], ['die K{ä}mme', 'der Kamm'], ['w{ä}rmer', 'warm'], ['k{ä}lter', 'kalt'], ['der B{ä}cker', 'backen'], ['sie f{ä}hrt', 'fahren'], ['er schl{ä}ft', 'schlafen']];
const eN = ['das F{e}ld', 'das B{e}tt', 'das G{e}ld', 'das H{e}ft', 'die K{e}rze', 'die W{e}lt', 'das N{e}st', 'das Z{e}lt', 'der B{e}rg', 'das F{e}nster', 'der T{e}ller', 'das H{e}md'];
const aeuN = [['die B{äu}me', 'der Baum'], ['die H{äu}ser', 'das Haus'], ['die M{äu}se', 'die Maus'], ['die Tr{äu}me', 'der Traum'], ['die Z{äu}ne', 'der Zaun'], ['die Str{äu}ße', 'der Strauß'], ['die R{äu}me', 'der Raum'], ['der Verk{äu}fer', 'kaufen'], ['sie l{äu}ft', 'laufen'], ['der R{äu}ber', 'rauben'], ['die Kr{äu}ter', 'das Kraut'], ['die Schl{äu}che', 'der Schlauch']];
const euN = ['die {Eu}le', 'der Fr{eu}nd', 'das F{eu}er', 'die L{eu}te', 'n{eu}', 'h{eu}te', 'das H{eu}', 'die B{eu}le', 'der B{eu}tel', 'n{eu}n', 'das Kr{eu}z'];
const lueck = (t, w, tipp, e) => L(/\{.\}/.test(t) ? 'Welcher Buchstabe fehlt?' : 'Welche Buchstaben fehlen?', t, w, tipp, e);
const gross = t => /\{[ÄE]/.test(t);
const gAe = () => G(r => { if (r.chance(.6)) { const [t, g] = r.pick(aeN); return lueck(t, [gross(t) ? 'E' : 'e'], 'Suche ein verwandtes Wort mit a.', `**${t.replace(/[{}]/g, '')}** kommt von **${g}**. Darum ä.`); } const t = r.pick(eN); return lueck(t, ['ä'], 'Suche ein verwandtes Wort mit a. Gibt es keins? Dann schreibst du e.', `**${t.replace(/[{}]/g, '')}**: Es gibt kein verwandtes Wort mit a. Darum e.`); });
const gAeu = () => G(r => { if (r.chance(.6)) { const [t, g] = r.pick(aeuN); return lueck(t, ['eu'], 'Suche ein verwandtes Wort mit au.', `**${t.replace(/[{}]/g, '')}** kommt von **${g}**. Darum äu.`); } const t = r.pick(euN); return lueck(t, [t.includes('{Eu}') ? 'Äu' : 'äu'], 'Suche ein verwandtes Wort mit au. Gibt es keins? Dann schreibst du eu.', `**${t.replace(/[{}]/g, '')}**: Es gibt kein verwandtes Wort mit au. Darum eu.`); });
const hilf = [['Zähne', 'der Zahn'], ['Bälle', 'der Ball'], ['Hände', 'die Hand'], ['Blätter', 'das Blatt'], ['Räder', 'das Rad'], ['Wälder', 'der Wald'], ['Gläser', 'das Glas'], ['Äpfel', 'der Apfel'], ['Bäume', 'der Baum'], ['Häuser', 'das Haus'], ['Mäuse', 'die Maus'], ['Träume', 'der Traum'], ['Zäune', 'der Zaun'], ['Gärten', 'der Garten'], ['Bäche', 'der Bach']].map(([m, a]) => [m, a.slice(4), a]);
const gBeweis = () => GP(hilf, ([m, e, a]) => E(`Beweise es! Welches Nomen in der Einzahl steckt hinter **${m}**?`, [e, a], 'Viele … Und eins davon?', `${m} – **${e}**. ${e.includes('au') ? 'Aus au wird äu.' : 'Aus a wird ä.'}`));
const gViele = () => GP(hilf, ([m, e]) => E(`Ein Wort, zwei Punkte: Schreibe die Mehrzahl von **${e}**.`, [m, 'die ' + m, 'viele ' + m], e.includes('au') ? 'Aus au wird …' : 'Aus a wird …', `${e} – **${m}**`));
const umlaute = {
  id: 'k2-deutsch-umlaute-2', kurz: 'Schreibst du ä oder e? Frag die Verwandten!', bild: 'red-apple',
  ziele: ['Ich finde zu Wörtern mit ä ein verwandtes Wort mit a.', 'Ich finde zu Wörtern mit äu ein verwandtes Wort mit au.', 'Ich weiß, wann ich e oder eu schreibe.'],
  lp: ['D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.4 gleiche Wortstämme finden und Umlaute richtig schreiben (Haus – Häuser), Grundwortschatz mit Lernwörterkartei üben',
  lernen: [
    { t: 'text', titel: 'Ein gemeines Problem', bild: 'thinking-face', text: 'Sprich: **Bälle**. Und dann: **Felle**.\nDas klingt fast gleich! Trotzdem schreibst du einmal **ä** und einmal **e**.\nWoher sollst du das wissen?' },
    { t: 'text', titel: 'Frag die Verwandten', bild: 'people-hugging', text: 'Wörter haben Familien. **Bälle** ist verwandt mit **Ball**.\nIm Ball steckt ein **a**. Darum schreibst du Bälle mit **ä**.\nDiesen Trick nennt man **Ableiten**.', merke: 'Aus a wird ä.' },
    { t: 'schritte', titel: 'So leitest du ab', schritte: [{ text: 'Du willst **Zähne** schreiben. ä oder e?', bild: 'tooth' }, { text: 'Bilde die Einzahl: viele Zähne, ein **Zahn**.', bild: 'index-pointing-up' }, { text: 'Zahn hat ein a. Also: Z**ä**hne!', bild: 'check-mark' }] },
    { t: 'text', titel: 'Bei au klappt es genauso', bild: ['house', 'houses'], text: '**Haus** – H**äu**ser. **Maus** – M**äu**se. **Baum** – B**äu**me.\nFindest du kein verwandtes Wort mit au, schreibst du **eu**: Eule, Freund, Feuer.', merke: 'Aus au wird äu.' },
    { t: 'text', titel: 'Nicht nur bei der Mehrzahl', bild: 'croissant', text: 'Auch andere Verwandte helfen:\nDer **Bäcker** kann b**a**cken.\nSie **läuft**, denn sie kann l**au**fen.\n**kälter** kommt von k**a**lt.' },
    { t: 'frage', item: W('Welches Wort beweist, dass man **Räder** mit ä schreibt?', ['Rad', 'reden', 'Rede', 'rot'], 'Viele Räder, ein …', '**Rad** hat ein a. Also Räder mit ä.') },
    { t: 'frage', item: lueck('die B{äu}me', ['eu'], 'Wie heißt die Einzahl?', 'Baum – B**äu**me.') },
    { t: 'versuch', titel: 'Deine Wörterkiste', material: ['ein kleiner Karton', '3 Trennblätter', 'Zettel'], schritte: ['Schreibe jedes Wort, das dir schwerfällt, auf einen Zettel. Male das Knifflige bunt an: M**äu**se.', 'Alle Zettel kommen ins erste Fach. Lies ein Wort, dreh es um, schreibe es auswendig.', 'Richtig? Dann wandert der Zettel ein Fach weiter. Falsch? Dann zurück ins erste Fach.'], frage: 'Warum übst du mit der Kiste schneller?', antwort: 'Du übst nur die Wörter, die **du** brauchst. Was du schon kannst, wandert nach hinten. Fünf Wörter am Tag reichen!' },
    { t: 'wusste', bild: 'bear', text: 'Es gibt ein paar Sturköpfe: **Bär**, **Käse**, **Käfer** und **März** haben ein ä, aber keinen Verwandten mit a. Die merkst du dir einfach!' },
  ],
  ueben: [
    ...s(1,
      gViele(),
      A('Verbinde Einzahl und Mehrzahl.', [['das Blatt', 'die Blätter'], ['der Traum', 'die Träume'], ['der Kamm', 'die Kämme'], ['die Laus', 'die Läuse']], 'Achte auf a und au.', 'Blatt – Blätter, Traum – Träume, Kamm – Kämme, Laus – Läuse.'),
      S('Aus a oder aus au? Sortiere.', { 'a wird ä': ['Hände', 'Gläser', 'Wälder'], 'au wird äu': ['Häuser', 'Mäuse', 'Zäune'] }, 'Bilde die Einzahl.', 'Hand, Glas, Wald / Haus, Maus, Zaun.'),
      W('Wie heißt die Mehrzahl von **Nacht**?', ['Nächte', 'Nechte', 'Nachte', 'Nachts'], 'Aus a wird …', 'die Nacht – die **Nächte**.', { bild: 'night-with-stars' }),
      K('Tippe alle Wörter an, die mit **Ball** oder **Baum** verwandt sind.', 'Die Kinder werfen [Bälle] in die [Bäume]. Ein [Bällchen] rollt weg.', 'Suche ä und äu.', 'Bälle und Bällchen kommen von Ball. Bäume kommt von Baum.')),
    ...s(2,
      gAe(), gAeu(), gBeweis(),
      A('Welche Wörter sind verwandt?', [['der Bäcker', 'backen'], ['der Verkäufer', 'kaufen'], ['die Wärme', 'warm'], ['der Jäger', 'jagen']], 'Was tut ein Bäcker?', 'Bäcker – backen, Verkäufer – kaufen, Wärme – warm, Jäger – jagen.'),
      W('Mia schreibt: „Die **Meuse** fressen Käse.“ Was hilft ihr?', ['Eine Maus, viele Mäuse: aus au wird äu.', 'Mäuse schreibt man mit ei.', 'Mäuse schreibt man klein.'], 'Wie heißt die Einzahl?', 'Maus – M**äu**se.')),
    ...s(3,
      M('Bei welchen Wörtern gibt es **keinen** Verwandten mit a? Kreuze alle an.', ['Bär', 'Käse', 'März'], ['Hände', 'Gärten'], 'Probiere: Hände – Hand. Und die anderen?', 'Bär, Käse und März sind Merkwörter. Hände kommt von Hand, Gärten von Garten.'),
      L('Setze ein: **ä**, **e**, **äu** oder **eu**.', 'Am F{e}nster stehen zwei Str{äu}ße. Die R{ä}der sind n{eu}.', [], 'Suche zu jedem Wort einen Verwandten.', 'Strauß – Sträuße, Rad – Räder. Zu Fenster und neu gibt es keinen Verwandten mit a oder au.'),
      E('Der kleine Drache schreibt: „Er **leuft** schnell.“ Schreibe das Wort richtig.', ['läuft', 'er läuft', 'Er läuft'], 'Wie heißt die Grundform? Sie hat ein au.', '**läuft** kommt von l**au**fen.'),
      A('Finde die Grundform.', [['sie fährt', 'fahren'], ['er schläft', 'schlafen'], ['sie trägt', 'tragen'], ['es fällt', 'fallen']], 'In der Grundform steht ein a.', 'fahren, schlafen, tragen, fallen: überall steckt das a.'),
      gDSatz([['Die Mäuse laufen durch die Gärten.', 'Maus – **Mäuse**, Garten – **Gärten**.'], ['Im Wald stehen viele Bäume.', 'Baum – **Bäume**.'], ['Die Blätter fallen von den Bäumen.', 'Blatt – **Blätter**, Baum – **Bäumen**.'], ['Der Bäcker hat warme Hände.', 'backen – **Bäcker**, Hand – **Hände**.']])),
    ...s(3,
      K('Vergleiche genau! Welche Wörter hat der kleine Drache falsch abgeschrieben? Tippe sie an.', 'Die [Meuse] laufen über die [Blätter]x und [treumen] vom Käse.'.replace('[Blätter]x', 'Blätter'), 'Vergleiche Wort für Wort mit der Vorlage.', 'M**äu**se kommt von Maus, tr**äu**men von Traum. Beim Abschreiben hilft: Wort lesen, merken, schreiben, vergleichen.', { vis: Z('Vorlage', 'Die Mäuse laufen über die Blätter und träumen vom Käse.') })
    ),
    ...s(1,
      GP([['Bäume', 'Baum', 'Bauch', 'Bohne'], ['Häuser', 'Haus', 'Haut', 'Hose'], ['Hände', 'Hand', 'Hund', 'Hemd'], ['Mäuse', 'Maus', 'Mauer', 'Moos'], ['Zähne', 'Zahn', 'Zaun', 'Zehe'], ['Bälle', 'Ball', 'Bett', 'Bild'], ['Räder', 'Rad', 'Rand', 'Rudel'], ['Gläser', 'Glas', 'Glück', 'Gras'], ['Träume', 'Traum', 'Trauben', 'Turm'], ['Äpfel', 'Apfel', 'Ampel', 'Affe'], ['Wärme', 'warm', 'Wurm', 'Wahl'], ['er läuft', 'laufen', 'lachen', 'laut'], ['Bäcker', 'backen', 'Backe', 'packen']], ([w, ...a]) => W(`Welches Wort ist mit **${w}** verwandt?`, a, 'Verwandte Wörter bedeuten etwas Ähnliches. Nur die Punkte kommen dazu.', `**${a[0]}** und **${w}** gehören zusammen: Aus ${w.includes('äu') ? 'au wird äu' : 'a wird ä'}.`))
    ),
    ...s(3,
      GP([['Kälte', 'kalt', 'Adjektiv'], ['Wärme', 'warm', 'Adjektiv'], ['Stärke', 'stark', 'Adjektiv'], ['Länge', 'lang', 'Adjektiv'], ['Bäcker', 'backen', 'Verb'], ['Läufer', 'laufen', 'Verb'], ['Jäger', 'jagen', 'Verb'], ['Wäsche', 'waschen', 'Verb'], ['Gärtner', 'Garten', 'Nomen', 'der'], ['Räuber', 'rauben', 'Verb'], ['lächeln', 'lachen', 'Verb'], ['schärfen', 'scharf', 'Adjektiv'], ['zählen', 'Zahl', 'Nomen']], ([w, b, art, der = 'die']) => E(`Beweise die Punkte in **${w}**! Schreibe das verwandte **${art}** ohne Punkte.`, [b, ...(art === 'Nomen' ? [`${der} ${b}`] : [])], art === 'Verb' ? 'Was tut jemand da? Schreibe die Grundform.' : art === 'Adjektiv' ? 'Wie ist es? Das Adjektiv schreibst du klein.' : 'Nomen schreibst du groß.', `**${b}** beweist es: Aus ${w.toLowerCase().includes('äu') ? 'au wird äu' : 'a wird ä'}, also **${w}**.`))
    ),
  ],
  probe: [
    P(1, { gen: gAe().gen }), P(1, { gen: gAeu().gen }), P(2, { gen: gBeweis().gen }), P(2, { gen: gViele().gen }),
    P(4, A('Verbinde die verwandten Wörter.', [['die Kälte', 'kalt'], ['die Länge', 'lang'], ['der Läufer', 'laufen'], ['der Räuber', 'rauben']], 'Suche a oder au.', 'Kälte – kalt, Länge – lang, Läufer – laufen, Räuber – rauben.')),
    P(6, S('**äu** oder **eu**? Welche Wörter haben einen Verwandten mit au?', { 'Verwandter mit au': ['Träume', 'Häuser', 'Kräuter'], 'kein Verwandter mit au': ['Eule', 'Freund', 'Leute'] }, 'Bilde die Einzahl.', 'Traum, Haus, Kraut haben ein au. Zu Eule, Freund und Leute gibt es keins.')),
    P(5, L('Setze die Wörter in der Mehrzahl ein. Schreibe selbst.', 'Die {Blätter} (Blatt) der {Bäume} (Baum) sind bunt. Zwei {Äpfel} (Apfel) fallen ins Gras.', null, 'Aus a wird ä, aus au wird äu.', 'Blätter, Bäume, Äpfel.')),
    P(4, B('Stimmt das?', [['Gläser kommt von Glas.', true], ['Eule kommt von Aul.', false], ['Käse ist ein Merkwort.', true], ['Zäune schreibt man mit eu.', false]], 'Suche zu jedem Wort einen Verwandten.', 'Zaun – Z**äu**ne.')),
    P(3, W('Welcher Satz ist ganz richtig geschrieben?', ['Die Häuser haben blaue Dächer.', 'Die Heuser haben blaue Dächer.', 'Die Häuser haben blaue Decher.', 'Die Heuser haben blaue Decher.'], 'Haus und Dach helfen dir.', 'Haus – H**äu**ser, Dach – D**ä**cher.')),
    P(3, E('Schreibe ein verwandtes Verb in der Grundform zu **der Bäcker**.', ['backen'], 'Was tut der Bäcker den ganzen Tag?', 'Der Bäcker kommt von **backen**.')),
    P(4, K('In vier Wörtern steckt ein versteckter Verwandter mit a oder au. Tippe sie an.', 'Die [Gäste] sitzen in den [Gärten] und die Leute hören die [Mäuse] hinter den [Zäunen].', 'Bilde die Einzahl.', 'Gast, Garten, Maus, Zaun. **Leute** hat keinen Verwandten mit au.')),
    P(5, D('Der Hase schläft unter den Bäumen.', 'Zwei Wörter musst du ableiten: schlafen und Baum.', 'schlafen – **schläft**, Baum – **Bäumen**.', satzD)),
    P(3, E('Erkläre es wie eine Lehrerin: Wie heißt das Wort mit **a**, das zu **Wärme** gehört?', ['warm'], 'Wie ist es im Sommer?', '**warm** – W**ä**rme.')),
  ],
};

// ---------------------------------------------------------------- Verben
const STAMM = ['mal', 'lach', 'spiel', 'kauf', 'hör', 'sag', 'frag', 'koch', 'hol', 'lern', 'turn', 'schreib', 'sing', 'komm', 'trink', 'ruf', 'bau', 'wohn', 'such', 'spring', 'schwimm', 'wein', 'zeig', 'flieg', 'bleib', 'wink', 'brauch', 'träum'];
const PERS = [['ich', 'e'], ['du', 'st'], ['er', 't'], ['sie', 't'], ['wir', 'en'], ['ihr', 't']];
const gForm = () => G(r => { const v = r.pick(STAMM), [p, e] = r.pick(PERS); return L(`Setze **${v}en** in der richtigen Form ein.`, `${p} {${v + e}}`, null, 'Der Wortstamm bleibt. Nur das Ende ändert sich.', `${p} **${v}${e}**. ${e === 'en' ? 'Bei wir klingt es wie die Grundform.' : `Wortstamm ${v}, Endung -${e}.`}`, p === 'sie' ? { sag: `Eine Person: sie. Setze ${v}en in der richtigen Form ein.`, f: `Setze **${v}en** in der richtigen Form ein. (sie: nur **eine** Person)` } : null); });
const gGrund = () => G(r => { const v = r.pick(STAMM), [p, e] = r.pick(PERS.filter(x => x[0] !== 'wir')); return E(`Wie heißt die Grundform von **${p} ${v + e}**?`, [v + 'en'], 'Die Grundform endet auf -en: Was kann man tun?', `${p} ${v + e} – Grundform: **${v}en**`); });
const gEndung = () => G(r => { const v = r.pick(STAMM), [p, e] = r.pick(PERS); return L('Welche Endung passt?', `${p === 'sie' ? 'Anna' : p} ${v}{${e}}`, ['e', 'st', 't', 'en'].filter(x => x !== e), 'Sprich laut und höre auf das Ende.', `${p === 'sie' ? 'Anna' : p} **${v}${e}**`); });
const verben = {
  id: 'k2-deutsch-verben-2', kurz: 'Hüpfen, lachen, träumen: Wörter fürs Tun', bild: 'person-cartwheeling',
  ziele: ['Ich erkenne Verben und schreibe sie klein.', 'Ich kenne die Grundform und die Personalformen.', 'Ich finde Wortstamm und Endung.'],
  lp: ['D1/2 1.5', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 Verben in der passenden Personalform verwenden, Wortfelder gehen und sagen; 4.4 Strategien zum Erkennen von Verben; 1.5 Bewegungen darstellen',
  lernen: [
    { t: 'text', titel: 'Was tust du gerade?', bild: ['person-running', 'person-swimming', 'person-in-bed'], text: 'Du **sitzt**, du **liest**, du **atmest**. Dein Herz **schlägt**.\nWörter, die sagen, was jemand tut oder was geschieht, heißen **Verben**.', merke: 'Verben schreibt man klein.' },
    { t: 'text', titel: 'Der Verben-Test', bild: 'light-bulb', text: 'Setze **ich** und **wir** davor.\nich male, wir malen: Das geht! **malen** ist ein Verb.\nich tische, wir tischen: Das ist Quatsch! **Tisch** ist kein Verb.' },
    { t: 'text', titel: 'Die Grundform', bild: 'open-book', text: 'Im Wörterbuch stehen Verben in der **Grundform**: lachen, spielen, singen.\nDie Grundform endet meistens auf **-en**.' },
    { t: 'vis', titel: 'Die Personalformen', text: 'Das Ende richtet sich danach, **wer** etwas tut.', vis: { v: 'tabelle', kopf: ['Wer?', 'spielen'], zeilen: [['ich', 'spiele'], ['du', 'spielst'], ['er, sie, es', 'spielt'], ['wir', 'spielen'], ['ihr', 'spielt'], ['sie (viele)', 'spielen']] } },
    { t: 'text', titel: 'Der Stamm bleibt stehen', bild: 'deciduous-tree', text: 'Ein Baum behält seinen Stamm, auch wenn die Blätter wechseln.\nGenauso ist es beim Verb: **spiel**-e, **spiel**-st, **spiel**-t.\n**spiel** ist der **Wortstamm**. Hinten hängt die **Endung**.' },
    { t: 'frage', item: W('Welches Wort ist ein Verb?', ['hüpfen', 'Hase', 'lustig'], 'Mach den Test: ich …, wir …', 'ich hüpfe, wir **hüpfen**. Das klappt!') },
    { t: 'text', titel: 'Gehen kann man auf viele Arten', bild: 'footprints', text: 'Der Dieb **schleicht**. Das Kind **hüpft**. Der Riese **stampft**. Alle gehen, aber jeder anders!\nWörter mit ähnlicher Bedeutung bilden ein **Wortfeld**.\nZum Wortfeld **sagen** gehören: rufen, flüstern, fragen, antworten, schreien.' },
    { t: 'versuch', titel: 'Geh-Theater', material: ['6 kleine Zettel', 'jemand zum Zuschauen'], schritte: ['Schreibe auf jeden Zettel ein Verb: schleichen, stampfen, hüpfen, humpeln, rennen, bummeln.', 'Ziehe einen Zettel und gehe genau so durch das Zimmer. Sprich nicht!', 'Die anderen raten das Verb.'], frage: 'Woran hat man dein Verb erkannt?', antwort: 'An deinem Körper: Beim Schleichen setzt du die Füße leise auf, beim Stampfen laut und schwer. Jedes Verb hat sein eigenes Bild. Darum sind genaue Verben in Geschichten so stark!' },
    { t: 'wusste', bild: 'bat', text: 'Manche Verben gehören Tieren: Hunde **bellen**, Schlangen **zischen** und Störche **klappern**. Störche haben nämlich fast keine Stimme und klopfen mit dem Schnabel!' },
  ],
  ueben: [
    ...s(1,
      gEndung(),
      A('Wer macht was? Verbinde.', [['Der Hahn', 'kräht'], ['Die Biene', 'summt'], ['Das Pferd', 'wiehert'], ['Die Schlange', 'zischt']], 'Mach die Geräusche nach.', 'Der Hahn kräht, die Biene summt, das Pferd wiehert, die Schlange zischt.'),
      S('Nomen oder Verb? Sortiere.', { Nomen: ['Suppe', 'Ball', 'Lied'], Verb: ['kochen', 'werfen', 'singen'] }, 'Mach den Test: ich …, wir … Und der, die, das?', 'die Suppe, der Ball, das Lied / kochen, werfen, singen.'),
      K('Tippe alle Verben an.', 'Oma [lacht]. Opa [schnarcht]. Der Hund [bellt] laut.', 'Was tun Oma, Opa und der Hund?', 'lacht, schnarcht, bellt.'),
      W('Welches Verb passt zum Bild?', ['schwimmen', 'fliegen', 'kochen', 'lesen'], 'Was tut man im Wasser?', 'Hier **schwimmt** jemand.', { bild: 'person-swimming' })),
    ...s(2,
      gForm(), gGrund(),
      M('Kreuze alle Verben an.', ['träumen', 'rufen', 'graben'], ['Traum', 'leise'], 'ich träume, ich rufe …', 'träumen, rufen, graben. Der **Traum** ist ein Nomen.'),
      B('Stimmt das?', [['Verben schreibt man klein.', true], ['Lachen steht im Wörterbuch bei „lachst“.', false], ['Bei „du singst“ ist sing der Wortstamm.', true], ['Tisch ist ein Verb.', false]], 'Denk an den Baum mit dem Stamm.', 'Im Wörterbuch steht die Grundform: **lachen**.'),
      O('Ordne die Formen von **bauen**: ich, du, er, wir.', ['baue', 'baust', 'baut', 'bauen'], 'Sprich: ich …, du …, er …, wir …', 'ich baue, du baust, er baut, wir bauen.')),
    ...s(3,
      L('Setze die Verben richtig ein. Schreibe selbst.', 'Ich {male} (malen) ein Schiff. Du {holst} (holen) die Farben. Wir {lachen} (lachen) viel.', null, 'Ich …, du …, wir … Achte auf die Endung.', 'Ich male, du holst, wir lachen.'),
      E('Der kleine Drache schreibt: „Du **kommt** heute zu mir.“ Welches Wort ist richtig?', ['kommst', 'du kommst', 'Du kommst'], 'Bei du endet das Verb auf …', 'du komm**st**'),
      W('In welchem Satz ist ein Verb falsch geschrieben?', ['Die Kinder Tanzen im Regen.', 'Der Ball rollt ins Tor.', 'Wir singen ein Lied.'], 'Verben schreibt man …', '**tanzen** ist ein Verb. Man schreibt es klein.'),
      S('Welche Endung? Sortiere.', { '-e': ['ich lerne', 'ich winke'], '-st': ['du fragst', 'du springst'], '-t': ['er wohnt', 'ihr sucht'] }, 'Schau auf das Ende des Verbs.', 'ich: -e, du: -st, er und ihr: -t.'),
      gDSatz([['Der Hund bellt und springt.', 'Zwei Verben: **bellt** und **springt**.'], ['Wir spielen und lachen.', 'Zwei Verben: **spielen** und **lachen**.'], ['Du malst eine gelbe Sonne.', 'Bei du endet das Verb auf -st: **malst**.'], ['Meine Schwester lernt schwimmen.', '**lernt** und **schwimmen** sind Verben.']])),
    ...s(1,
      S('Zu welchem Wortfeld gehören die Verben?', { gehen: ['schleichen', 'rennen', 'stampfen'], sagen: ['flüstern', 'rufen', 'antworten'] }, 'Machst du das mit den Füßen oder mit dem Mund?', 'Schleichen, rennen, stampfen: So kann man **gehen**. Flüstern, rufen, antworten: So kann man etwas **sagen**.')
    ),
    ...s(2,
      L('Welches Verb passt genau? Setze ein.', 'Das Baby schläft. Papa {schleicht} durch den Flur. „Pst!“, {flüstert} er. Der Bus fährt gleich ab. Lena {rennt} los. „Warte!“, {ruft} sie laut.', [], 'Leise oder laut? Langsam oder schnell?', 'Wer das Baby nicht wecken will, **schleicht** und **flüstert**. Wer es eilig hat, **rennt** und **ruft**.')
    ),
    ...s(3,
      E('Sage es genauer! „Opa **geht** gemütlich durch die Stadt und schaut in jedes Schaufenster.“ Welches Verb passt: rast, bummelt oder schleicht?', ['bummelt', 'Er bummelt', 'Opa bummelt'], 'Hat Opa es eilig? Will er leise sein?', '**bummelt** heißt: langsam und gemütlich gehen. Rasen ist zu schnell, schleichen macht man heimlich.', { bild: 'old-man' })
    ),
    ...s(1,
      GP([['Der Hund [bellt] laut.', 'bellt'], ['Oma [backt] einen Kuchen.', 'backt'], ['Am Abend [lesen] wir ein Buch.', 'lesen'], ['Die Kinder [rennen] zum Bus.', 'rennen'], ['Morgen [schreibt] Mia einen Brief.', 'schreibt'], ['Im Garten [blühen] viele Blumen.', 'blühen'], ['Ich [trinke] gern kalte Milch.', 'trinke'], ['Der Zug [fährt] nach München.', 'fährt'], ['Du [malst] einen bunten Drachen.', 'malst'], ['Auf dem Dach [singt] ein Vogel.', 'singt'], ['Mein Bruder [sucht] seinen Schuh.', 'sucht'], ['Heute [kochen] wir Suppe.', 'kochen']], ([t, v]) => K('Welches Wort ist das **Verb**? Tippe es an.', t, 'Was tut jemand? Was passiert?', `**${v}** ist das Verb. Es sagt, was jemand tut oder was passiert.`))
    ),
    ...s(3,
      GP([['Der Igel … im Laub.', 'schlafen', 'schläft'], ['Du … ein dickes Buch.', 'lesen', 'liest'], ['Der Bus … um acht Uhr ab.', 'fahren', 'fährt'], ['Lena … einen Apfel.', 'essen', 'isst'], ['Der Hase … über die Wiese.', 'laufen', 'läuft'], ['Du … der Katze Futter.', 'geben', 'gibst'], ['Opa … eine Brille.', 'tragen', 'trägt'], ['Das Blatt … vom Baum.', 'fallen', 'fällt'], ['Du … deiner Schwester beim Aufräumen.', 'helfen', 'hilfst'], ['Der Affe … den Ball.', 'werfen', 'wirft'], ['Mia … gern mit Oma.', 'sprechen', 'spricht'], ['Du … einen Regenbogen.', 'sehen', 'siehst']], ([t, g, f]) => E(`Welche Form von **${g}** passt? ${t}`, [f], 'Sprich den Satz laut. Der Vokal verändert sich.', `${t.replace(' …', ' **' + f + '**')} Aus **${g}** wird **${f}**.`))
    ),
  ],
  probe: [
    P(2, { gen: gForm().gen }), P(2, { gen: gGrund().gen }), P(1, { gen: gEndung().gen }),
    P(5, K('Tippe alle Verben an. Es sind fünf.', 'Tim [rennt] in den Garten. Er [klettert] auf den Baum und [ruft] laut. Mama [kommt] und [lacht].', 'Was tut Tim? Was tut Mama?', 'rennt, klettert, ruft, kommt, lacht.')),
    P(6, S('Sortiere die Wörter.', { Nomen: ['Schule', 'Fenster', 'Freude'], Verben: ['turnen', 'pfeifen', 'zeigen'] }, 'ich …, wir …: Klappt der Test?', 'turnen, pfeifen, zeigen sind Verben. Freude ist ein Nomen.')),
    P(4, A('Verbinde Person und Verb.', [['ich', 'springe'], ['du', 'springst'], ['Lukas', 'springt'], ['wir', 'springen']], 'Achte auf das Ende.', 'ich springe, du springst, Lukas springt, wir springen.')),
    P(4, L('Setze die Verben richtig ein. Schreibe selbst.', 'Du {kochst} (kochen) Nudeln. Papa {ruft} (rufen) alle. Ihr {holt} (holen) die Teller. Ich {trinke} (trinken) Saft.', null, 'Wer tut es? Danach richtet sich die Endung.', 'du kochst, Papa ruft, ihr holt, ich trinke.')),
    P(3, W('Was ist der Wortstamm von **schreiben**, **schreibst**, **schreibt**?', ['schreib', 'schrei', 'schreibe', 'eiben'], 'Welcher Teil ist überall gleich?', '**schreib**-en, **schreib**-st, **schreib**-t.')),
    P(4, B('Stimmt das?', [['Verben sagen, was jemand tut.', true], ['Die Grundform von „er singt“ heißt singen.', true], ['Verben haben Artikel wie der, die, das.', false], ['Bei „ich“ endet das Verb oft auf -e.', true]], 'Prüfe jeden Satz mit einem Beispiel.', 'Artikel gehören zu den Nomen.')),
    P(2, E('Unter welchem Wort findest du **du träumst** im Wörterbuch?', ['träumen'], 'Dort steht immer die Grundform.', 'Die Grundform heißt **träumen**.')),
    P(4, S('Sortiere die Verben nach Wortfeldern.', { gehen: ['hüpfen', 'rennen', 'schleichen'], sagen: ['rufen', 'flüstern', 'fragen'] }, 'Füße oder Mund?', 'So kann man **gehen**: hüpfen, rennen, schleichen. So kann man etwas **sagen**: rufen, flüstern, fragen.')),
    P(4, D('Die Kinder rennen und lachen laut.', 'Zwei Verben. Beide schreibst du klein.', '**rennen** und **lachen** sind Verben.', satzD)),
  ],
};

export default [umlaute, verben];
