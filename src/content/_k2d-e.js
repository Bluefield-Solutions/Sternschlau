// Deutsch Klasse 2, Teil E: Verlängern, Wortfamilien, tz/ck und V/X/Y, zusammengesetzte Nomen
import { H, T, Z, W, M, B, E, L, A, O, S, K, D, V, s, P, G, GP } from './_k12-deutsch-hilfen.js';
const satzD = { f: 'Hör genau zu und schreibe den Satz.' };
const gDSatz = liste => GP(liste, ([t, e]) => D(t, 'Höre den ganzen Satz. Sprich ihn dann Wort für Wort leise mit.', e, satzD));
const roh = t => t.replace(/[{}]/g, '');

// ---------------------------------------------------------------- Verlängern
// [Wort mit Lücke, verlängerte Form, falscher Buchstabe]
const VL = [['der Hun{d}', 'die Hunde', 't'], ['das Bil{d}', 'die Bilder', 't'], ['das Kin{d}', 'die Kinder', 't'], ['der Freun{d}', 'die Freunde', 't'], ['der Wal{d}', 'die Wälder', 't'], ['die Han{d}', 'die Hände', 't'], ['das Pfer{d}', 'die Pferde', 't'], ['das Ra{d}', 'die Räder', 't'], ['gesun{d}', 'gesunde Kinder', 't'], ['wil{d}', 'wilde Tiere', 't'], ['run{d}', 'runde Bälle', 't'],
  ['das Bro{t}', 'die Brote', 'd'], ['der Hu{t}', 'die Hüte', 'd'], ['das Zel{t}', 'die Zelte', 'd'], ['das Hef{t}', 'die Hefte', 'd'], ['das Boo{t}', 'die Boote', 'd'], ['kal{t}', 'kalte Füße', 'd'], ['al{t}', 'alte Schuhe', 'd'], ['bun{t}', 'bunte Blätter', 'd'], ['lau{t}', 'laute Musik', 'd'],
  ['der Ber{g}', 'die Berge', 'k'], ['der Ta{g}', 'die Tage', 'k'], ['der We{g}', 'die Wege', 'k'], ['der Zu{g}', 'die Züge', 'k'], ['die Bur{g}', 'die Burgen', 'k'], ['klu{g}', 'kluge Eulen', 'k'],
  ['die Ban{k}', 'die Bänke', 'g'], ['der Schran{k}', 'die Schränke', 'g'], ['star{k}', 'starke Bären', 'g'], ['kran{k}', 'kranke Tiere', 'g'],
  ['der Kor{b}', 'die Körbe', 'p'], ['der Die{b}', 'die Diebe', 'p'], ['das Sie{b}', 'die Siebe', 'p'], ['gel{b}', 'gelbe Blumen', 'p'], ['lie{b}', 'liebe Grüße', 'p'], ['hal{b}', 'halbe Äpfel', 'p']];
const end = t => t.match(/\{(.)\}/)[1];
const gVerl = () => GP(VL, ([t, l, x]) => L(`Welcher Buchstabe steht am Ende? **${[end(t), x].sort().join('** oder **')}**?`, t, [x], 'Mach das Wort länger. Dann hörst du es.', `**${l}**: Jetzt hörst du das **${end(t)}**. Also **${roh(t)}**.`));
const VN = [['Hund', 'Hunde'], ['Bild', 'Bilder'], ['Kind', 'Kinder'], ['Freund', 'Freunde'], ['Pferd', 'Pferde'], ['Berg', 'Berge'], ['Tag', 'Tage'], ['Weg', 'Wege'], ['Zug', 'Züge'], ['Korb', 'Körbe'], ['Dieb', 'Diebe'], ['Brot', 'Brote'], ['Zelt', 'Zelte'], ['Boot', 'Boote'], ['Wald', 'Wälder'], ['Hand', 'Hände']];
const gLaenger = () => GP(VN, ([a, b]) => E(`Mach das Wort länger! Schreibe die Mehrzahl von **${a}**.`, [b, 'die ' + b, 'viele ' + b], 'Eins …, viele …', `${a} – **${b}**: Jetzt hörst du den Buchstaben deutlich.`));
// Verben: [Form mit Lücke, Grundform, falsch]
const VV = [['sie blei{b}t', 'bleiben', 'p'], ['er schrei{b}t', 'schreiben', 'p'], ['sie le{b}t', 'leben', 'p'], ['er gi{b}t', 'geben', 'p'], ['sie lie{b}t', 'lieben', 'p'], ['er glau{b}t', 'glauben', 'p'], ['er fra{g}t', 'fragen', 'k'], ['sie sa{g}t', 'sagen', 'k'], ['er lie{g}t', 'liegen', 'k'], ['sie zei{g}t', 'zeigen', 'k'], ['er flie{g}t', 'fliegen', 'k'], ['das Auto hu{p}t', 'hupen', 'b'], ['sie pum{p}t', 'pumpen', 'b'], ['er den{k}t', 'denken', 'g'], ['sie win{k}t', 'winken', 'g'], ['er trin{k}t', 'trinken', 'g']];
const gVerb = () => GP(VV, ([t, g, x]) => L('Welcher Buchstabe fehlt?', t, [x], 'Wie heißt die Grundform? Dort hörst du es.', `Grundform **${g}**: Jetzt hörst du das **${end(t)}**.`));
const verl = {
  id: 'k2-deutsch-verlaengern-2', kurz: 'Hund mit d? Mach das Wort länger!', bild: 'dog',
  ziele: ['Ich mache Wörter länger, um den letzten Buchstaben zu hören.', 'Ich schreibe Wörter mit b, d, g am Ende richtig.', 'Ich finde zu Verbformen die Grundform.'],
  lp: ['D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.4 Verhärtungen richtig schreiben, indem ein- und zweisilbige Wortformen verbunden werden (rot – rote, legen – legt); eigene Schreibungen überprüfen',
  lernen: [
    { t: 'text', titel: 'Das Ohr wird ausgetrickst', bild: 'ear', text: 'Sprich: **Hund**. Und jetzt: **bunt**.\nAm Ende klingt beides nach t! Aber Hund schreibst du mit **d**.\nDein Ohr allein schafft das nicht. Es braucht einen Trick.' },
    { t: 'text', titel: 'Der Trick: länger machen', bild: ['dog', 'guide-dog'], text: 'Ein Hun**?** – viele Hun**d**e.\nIn der Mitte des Wortes klingt das **d** wieder wie ein d.\nDiesen Trick nennt man **Verlängern**.', merke: 'Mach das Wort länger, dann hörst du den Buchstaben.' },
    { t: 'schritte', titel: 'So geht es bei Nomen', schritte: [{ text: 'Du willst **Berg** schreiben. g oder k?', bild: 'mountain' }, { text: 'Bilde die Mehrzahl: die **Berge**.', bild: 'speaking-head' }, { text: 'Du hörst ein g. Also: Ber**g**!', bild: 'check-mark' }] },
    { t: 'text', titel: 'So geht es bei Adjektiven', bild: 'sunflower', text: 'Setze das Adjektiv vor ein Nomen:\ngel**?** – die gel**b**e Blume. Also gel**b**.\nkal**?** – das kal**t**e Eis. Also kal**t**.' },
    { t: 'text', titel: 'So geht es bei Verben', bild: 'speech-balloon', text: 'Suche die **Grundform**:\ner fra**?**t – fra**g**en. Also er fra**g**t.\nsie blei**?**t – blei**b**en. Also sie blei**b**t.' },
    { t: 'frage', item: L('**d** oder **t**?', 'das Pfer{d}', ['t'], 'Viele …', 'die Pfer**d**e. Also Pfer**d**.') },
    { t: 'versuch', titel: 'Das Lauschen im Wort', material: ['deine Hand', 'deine Ohren'], schritte: ['Halte dir die Hand vor den Mund und sage: **Hund**. Spürst du den kleinen Luftstoß am Ende?', 'Sage jetzt: **Hunde**. Was spürst du beim d?', 'Probiere es auch mit Berg – Berge und Korb – Körbe.'], frage: 'Warum hilft das Verlängern?', antwort: 'Am Wortende stößt der Mund die Luft hart aus: Aus d wird für das Ohr ein t. Im langen Wort bleibt das **d** weich, und du hörst es.' },
    { t: 'wusste', bild: 'dog-face', text: 'Ein Hund kann viel besser riechen als du. In seiner Nase sitzen rund 200 Millionen Riechzellen, bei dir sind es nur ein paar Millionen!' },
  ],
  ueben: [
    ...s(1,
      gLaenger(),
      A('Welche lange Form gehört dazu?', [['der Zug', 'die Züge'], ['das Rad', 'die Räder'], ['der Dieb', 'die Diebe'], ['das Brot', 'die Brote']], 'Eins und viele.', 'Zug – Züge, Rad – Räder, Dieb – Diebe, Brot – Brote.'),
      W('Welches Wort beweist das **d** in **Wald**?', ['Wälder', 'Walnuss', 'warm', 'Wand'], 'Ein Wald, viele …', 'die Wäl**d**er: Du hörst das d.'),
      S('Mach die Wörter länger und sortiere.', { 'mit d': ['Kind', 'Freund', 'Hand'], 'mit t': ['Zelt', 'Hut', 'Boot'] }, 'Kinder, Zelte …', 'Kinder, Freunde, Hände / Zelte, Hüte, Boote.')),
    ...s(2,
      gVerl(), gVerb(),
      L('Setze die passende lange Form ein.', 'Der Stein ist rund. Es ist ein {runder} Stein. Der Bär ist wild. Es ist ein {wilder} Bär.', ['runter', 'wilter'], 'Du hörst das d in der Mitte.', 'ein run**d**er Stein, ein wil**d**er Bär.'),
      A('Finde die Grundform.', [['er gibt', 'geben'], ['sie hupt', 'hupen'], ['es liegt', 'liegen'], ['er winkt', 'winken']], 'Was kann man tun?', 'geben, hupen, liegen, winken: In der Grundform hörst du b, p, g und k.')),
    ...s(3,
      E('Der kleine Drache schreibt: „Mein **Freunt** kommt.“ Schreibe das Wort richtig.', ['Freund'], 'Viele …', 'viele Freun**d**e. Also Freun**d**.'),
      M('Welche Wörter sind richtig geschrieben? Kreuze alle an.', ['Korb', 'gelb', 'Weg'], ['Pfert', 'er frakt'], 'Mach jedes Wort länger.', 'Körbe, gelbe, Wege. Falsch waren: Pfer**d** (Pferde) und er fra**g**t (fragen).'),
      L('Setze die Buchstaben ein.', 'Der Hun{d} blei{b}t am We{g} stehen und trin{k}t.', ['t', 'p'], 'Hunde, bleiben, Wege, trinken.', 'Hun**d**e, blei**b**en, We**g**e, trin**k**en.'),
      K('Bei diesen Wörtern hilft dir **Verlängern**, weil am Ende **b**, **d** oder **g** steht. Tippe sie an.', 'Am [Tag] reitet das [Kind] auf dem [Pferd] zur [Burg].', 'Suche Wörter, die auf b, d oder g enden.', 'Tage, Kinder, Pferde, Burgen.'),
      gDSatz([['Das Pferd steht im Wald.', 'Pfer**d**e, Wäl**d**er: Darum Pferd und Wald mit d.'], ['Der Zug fährt in den Berg.', 'Zü**g**e, Ber**g**e: Darum Zug und Berg mit g.'], ['Mein Freund ist krank.', 'Freun**d**e, kran**k**e Kinder.'], ['Das Kind bleibt im Bett.', 'Kin**d**er, blei**b**en.']])),
    ...s(3,
      K('Der kleine Drache hat einen Zettel geschrieben. Verlängere im Kopf und tippe alle Fehler an.', 'Mein [Freunt] wohnt am [Walt]. Er [lekt] sein Brot auf den [Korp].', 'Freunde, Wälder, legen, Körbe: Was hörst du?', 'Freun**d** – Freunde, Wal**d** – Wälder, le**g**t – legen, Kor**b** – Körbe. Brot stimmt: viele Brote.', { bild: 'dragon-face' })
    ),
    ...s(1,
      GP([['Berg', 'Berge', 'Burgen', 'Zwerge'], ['Korb', 'Körbe', 'Kerben', 'Kolben'], ['Tag', 'Tage', 'Teige', 'Tafeln'], ['Zug', 'Züge', 'Ziege', 'Zeuge'], ['Hand', 'Hände', 'Hunde', 'Wände'], ['Weg', 'Wege', 'Waage', 'Wiege'], ['Rad', 'Räder', 'Ratten', 'Reden'], ['Kind', 'Kinder', 'Kanten', 'Rinder'], ['Bild', 'Bilder', 'Bälle', 'Felder'], ['Dieb', 'Diebe', 'Liebe', 'Siebe'], ['Wald', 'Wälder', 'Welten', 'Wände'], ['gelb', 'gelbe', 'halbe', 'Gabel'], ['Hund', 'Hunde', 'Hände', 'Runde']], ([w, ...a]) => W(`Mach **${w}** länger. Welches Wort gehört dazu?`, a, 'Das lange Wort muss zur selben Sache gehören.', `${w} – **${a[0]}**. Jetzt hörst du das **${w.slice(-1)}** am Ende von ${w} ganz deutlich.`)),
      E('Viele Pferde stehen auf der Weide. Und **ein** …? Schreibe das Nomen.', ['Pferd', 'ein Pferd', 'Ein Pferd', 'das Pferd'], 'Hör auf die lange Form: Pferde.', 'viele Pfer**d**e – ein Pfer**d**. In der langen Form hörst du das d.', { bild: 'horse' })
    ),
    ...s(2,
      GP([['sie lebt', 'leben'], ['er fragt', 'fragen'], ['sie sagt', 'sagen'], ['er legt', 'legen'], ['es bleibt', 'bleiben'], ['sie schreibt', 'schreiben'], ['er fliegt', 'fliegen'], ['sie zeigt', 'zeigen'], ['er lobt', 'loben'], ['es klebt', 'kleben'], ['sie hebt', 'heben'], ['es liegt', 'liegen'], ['er glaubt', 'glauben'], ['sie übt', 'üben']], ([p, g]) => E(`Verlängere das Verb. Schreibe die Grundform: **${p}** – wir …`, [g, 'wir ' + g, 'Wir ' + g], 'Sprich: Wir … Die Grundform endet auf en.', `${p} – **${g}**. In der Grundform hörst du das **${g.slice(-3, -2)}**.`))
    ),
    ...s(3,
      GP([['Im Walt ist es still.', 'Wald', 'die Wälder'], ['Der Berk ist hoch.', 'Berg', 'die Berge'], ['Der Zuk kommt später.', 'Zug', 'die Züge'], ['Mein Hemt ist nass.', 'Hemd', 'die Hemden'], ['Oma schreipt einen Brief.', 'schreibt', 'schreiben'], ['Der Korp ist leer.', 'Korb', 'die Körbe'], ['Der Apfel ist gesunt.', 'gesund', 'gesunde Äpfel'], ['Die Ampel ist gelp.', 'gelb', 'gelbe Ampeln'], ['Der Vogel fliekt weg.', 'fliegt', 'fliegen'], ['Das Kint lacht.', 'Kind', 'die Kinder'], ['Das Schiff ist im Sant stecken geblieben.', 'Sand', 'sandig'], ['Das Pfert frisst Heu.', 'Pferd', 'die Pferde']], ([t, w, l]) => E(`Der kleine Drache schreibt: „${t}“ Ein Wort ist falsch. Schreibe es richtig.`, [w], 'Mach die Wörter im Kopf länger. Wo hörst du b, d oder g?', `**${l}** beweist es: Man schreibt **${w}**.`))
    ),
  ],
  probe: [
    P(1, { gen: gVerl().gen }), P(2, { gen: gLaenger().gen }), P(1, { gen: gVerb().gen }),
    P(6, S('Welcher Buchstabe steht am Ende? Verlängere im Kopf.', { 'g': ['der Zug', 'der Tag', 'klug'], 'k': ['die Bank', 'der Schrank', 'stark'] }, 'Züge, Bänke …', 'Züge, Tage, kluge / Bänke, Schränke, starke.')),
    P(6, L('Setze die Buchstaben ein.', 'Das Kin{d} hat ein gel{b}es Ra{d}. Am Aben{d} fährt es über den Ber{g} in den Wal{d}.', ['t', 'p', 'k'], 'Kinder, Räder, Abende, Berge, Wälder.', 'Kind, gelbes, Rad, Abend, Berg, Wald.')),
    P(4, A('Welches Wort hilft beim Schreiben?', [['halb', 'der halbe Apfel'], ['gesund', 'das gesunde Obst'], ['alt', 'der alte Turm'], ['krank', 'die kranke Katze']], 'Setze das Adjektiv vor ein Nomen.', 'halbe, gesunde, alte, kranke: Jetzt hörst du den letzten Buchstaben.')),
    P(4, L('Schreibe die Grundform.', 'er schreibt: {schreiben}, sie sagt: {sagen}, er lebt: {leben}, sie denkt: {denken}', null, 'Was kann man tun? Endung -en.', 'schreiben, sagen, leben, denken.')),
    P(4, B('Stimmt das?', [['Hund klingt am Ende wie Hunt.', true], ['Bei „er liegt“ hilft das Wort liegen.', true], ['Brot schreibt man mit d.', false], ['Verlängern heißt: laut schreien.', false]], 'Denk an den Trick.', 'viele Bro**t**e: Du hörst ein t.')),
    P(3, M('Welche Wörter sind falsch geschrieben? Kreuze alle an.', ['Walt', 'Berk', 'gelp'], ['Zelt', 'krank'], 'Mach jedes Wort länger.', 'Richtig: Wal**d**, Ber**g**, gel**b**.')),
    P(3, E('Schreibe den Satz richtig: „Der Dieb steikt in den Zuk.“', ['Der Dieb steigt in den Zug.'], 'Züge und steigen helfen dir.', 'stei**g**en – stei**g**t, Zü**g**e – Zu**g**.')),
    P(3, W('Paul fragt: „**Sieb** oder **Siep**?“ Welche Antwort hilft ihm am besten?', ['Viele Siebe. Also schreibst du b.', 'Es klingt nach p. Also p.', 'Schreib, was dir besser gefällt.'], 'Womit kann man es beweisen?', 'viele Sie**b**e: Das ist der Beweis.')),
    P(4, D('Das Kind gibt dem Hund ein Brot.', 'Mach die Wörter in Gedanken länger.', 'Kin**d**er, ge**b**en, Hun**d**e, Bro**t**e.', satzD)),
  ],
};

// ---------------------------------------------------------------- Wortfamilien
const FAM = { fahr: ['fahren', 'Fahrrad', 'Fahrer', 'abfahren'], spiel: ['spielen', 'Spielplatz', 'Spieler', 'verspielt'], back: ['backen', 'Backofen', 'Backblech', 'Gebäck'], schreib: ['schreiben', 'Schreibtisch', 'Schreiber', 'aufschreiben'], kauf: ['kaufen', 'Kaufhaus', 'Käufer', 'einkaufen'], wohn: ['wohnen', 'Wohnung', 'Bewohner', 'Wohnwagen'], freund: ['Freund', 'freundlich', 'Freundin', 'Freundschaft'], mal: ['malen', 'Maler', 'Malkasten', 'anmalen'], koch: ['kochen', 'Köchin', 'Kochtopf', 'Kochbuch'], flieg: ['fliegen', 'Flieger', 'Fliege', 'wegfliegen'] };
const FREMD = { fahr: 'Fahne', spiel: 'Spiegel', back: 'Bagger', schreib: 'schreien', kauf: 'Haufen', wohn: 'Wolke', freund: 'fremd', mal: 'Mais', koch: 'Knochen', flieg: 'fließen' };
const kF = Object.keys(FAM);
const gFremd = () => GP(kF, k => W('Welches Wort gehört **nicht** zur Familie?', [FREMD[k], ...FAM[k].slice(0, 3)], 'Suche den Wortstamm, der in den anderen Wörtern steckt.', `Die Familie hat den Wortstamm **${k}**. **${FREMD[k]}** gehört nicht dazu.`));
const gFamilie = () => G(r => { const [a, b] = r.sample(kF, 2); return S('Zu welcher Familie gehören die Wörter?', { [`Familie ${a}`]: r.sample(FAM[a], 3), [`Familie ${b}`]: r.sample(FAM[b], 3) }, 'Der Wortstamm verrät die Familie. Aus a kann auch ä werden, aus o auch ö.', `Achte auf die Wortstämme **${a}** und **${b}**.`); });
const VB = [['ver', 'stecken', 'Der Hund will den Knochen gut {ver}stecken.'], ['ver', 'laufen', 'Ohne Karte kann man sich im Wald {ver}laufen.'], ['ver', 'kaufen', 'Auf dem Flohmarkt möchte ich mein altes Spielzeug {ver}kaufen.'], ['ver', 'schenken', 'Zu Weihnachten kann man Selbstgemachtes {ver}schenken.'], ['vor', 'lesen', 'Abends soll Papa mir eine Geschichte {vor}lesen.'], ['ein', 'steigen', 'Wenn der Zug hält, können alle {ein}steigen.'], ['ab', 'schließen', 'Wenn du gehst, musst du die Tür {ab}schließen.'], ['auf', 'essen', 'Darf ich den letzten Keks {auf}essen?'], ['aus', 'trinken', 'Ich will das ganze Glas {aus}trinken.'], ['weg', 'fliegen', 'Halte den Luftballon fest, sonst kann er {weg}fliegen!']];
const ABV = { ver: ['auf', 'zer'], vor: ['zer', 'weg'], ein: ['zer', 'ver'], ab: ['vor', 'zer'], auf: ['vor', 'zer'], aus: ['vor', 'zer'], weg: ['vor', 'zer'] };
const gVorsilbe = () => GP(VB, ([v, w, t]) => L('Welcher Wortbaustein passt?', t, ABV[v], 'Lies den ganzen Satz. Setze jeden Baustein einmal ein.', `**${v}${w}** passt in den Satz.`));
const UN = ['glücklich', 'gesund', 'klar', 'freundlich', 'wichtig', 'sichtbar', 'bequem', 'ruhig', 'höflich', 'möglich', 'ehrlich', 'gerecht', 'geduldig', 'vorsichtig'];
const gUn = () => GP(UN, w => E(`Drehe das Wort mit einem kleinen Baustein ins Gegenteil: **${w}**`, ['un' + w], 'Der Baustein hat zwei Buchstaben: u und n.', `${w} – **un${w}**`));
const fam = {
  id: 'k2-deutsch-wortfamilien-2', kurz: 'Wörter haben Geschwister', bild: 'people-hugging',
  ziele: ['Ich finde den Wortstamm in verwandten Wörtern.', 'Ich setze Wörter aus Bausteinen zusammen.', 'Ich nutze ver-, vor- und un-.'],
  lp: ['D1/2 2.2', 'D1/2 4.3', 'D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.3 Wortstamm und Wortbausteine (un-, ver-, vor-, -en, -er, -el); 4.4 gleiche Wortstämme, häufige Silben und unbetonte Endsilben richtig schreiben; 2.2 Wortteile auf einen Blick erfassen',
  lernen: [
    { t: 'text', titel: 'Ein Familientreffen', bild: 'people-hugging', text: 'Zum Familientreffen kommen: **fahren**, **Fahrrad**, **Fahrer** und **abfahren**.\nWoran erkennst du, dass sie verwandt sind? Alle haben dasselbe Stück in der Mitte: **fahr**.' },
    { t: 'text', titel: 'Der Wortstamm', bild: 'deciduous-tree', text: 'Das gemeinsame Stück heißt **Wortstamm**.\nAlle Wörter mit demselben Stamm sind eine **Wortfamilie**.\nDas ist praktisch: Kannst du ein Wort schreiben, kannst du fast die ganze Familie!', merke: 'Gleicher Wortstamm, gleiche Schreibweise.' },
    { t: 'text', titel: 'Kleine Verwandlung', bild: 'baguette-bread', text: 'Manchmal verkleidet sich der Stamm:\nb**a**cken – Geb**ä**ck, k**o**chen – K**ö**chin, l**au**fen – L**äu**fer.\nTrotzdem gehören sie zusammen.' },
    { t: 'vis', titel: 'Bausteine davor', text: 'Mit einem Baustein vor dem Wort bekommt es eine neue Bedeutung.', vis: { v: 'tabelle', kopf: ['Baustein', 'Wort', 'neues Wort'], zeilen: [['ver', 'kaufen', 'verkaufen'], ['vor', 'lesen', 'vorlesen'], ['ein', 'steigen', 'einsteigen'], ['un', 'klar', 'unklar']] } },
    { t: 'text', titel: 'Merk dir: ver und vor', bild: 'magnifying-glass-tilted-left', text: '**ver** und **vor** hörst du mit f. Du schreibst sie aber immer mit **v**:\n**ver**stecken, **ver**laufen, **vor**lesen, **Vor**hang.', merke: 'ver und vor: immer mit v!' },
    { t: 'frage', item: W('Welches Wort gehört zur Familie von **spielen**?', ['Spielzeug', 'Spiegel', 'Spinne'], 'Suche den Wortstamm spiel.', '**Spiel**zeug: Da steckt der Wortstamm drin.') },
    { t: 'text', titel: 'Das versteckte e am Ende', bild: 'ghost', text: 'Sprich schnell: Vogel, Vater, laufen. Das **e** am Ende hörst du kaum!\nTrotzdem schreibst du es immer: Vog**el**, Vat**er**, lauf**en**.\n**-el, -er, -en** sind Bausteine. Merke dir ihr Bild.', merke: 'Am Wortende: -el, -er, -en. Das e nicht vergessen!' },
    { t: 'versuch', titel: 'Blitzlesen', material: ['10 Zettel', 'ein Stift', 'jemand, der dir hilft'], schritte: ['Schreibe auf die Zettel häufige Wörter und Bausteine: und, nicht, ver-, vor-, -en, fahr, spiel …', 'Dein Helfer zeigt dir jeden Zettel nur ganz kurz, so lang wie ein Blitz.', 'Wie viele erkennst du? Probiert es morgen noch einmal!'], frage: 'Warum wirst du dadurch schneller beim Lesen?', antwort: 'Du musst nicht mehr jeden Buchstaben einzeln lesen. Dein Auge erkennt das ganze Stück auf einen Blick: ver-kauf-en!' },
    { t: 'wusste', bild: 'bus', text: 'Die Familie **fahr** hat viele Hundert Mitglieder: Fahrkarte, Fahrstuhl, Feuerwehrfahrzeug, Karussellfahrt … Wie viele fallen dir ein?' },
  ],
  ueben: [
    ...s(1,
      gFamilie(),
      A('Finde das Geschwisterwort.', [['malen', 'Maler'], ['backen', 'Bäcker'], ['turnen', 'Turnhalle'], ['schlafen', 'Schlafsack']], 'Welcher Wortstamm steckt in beiden?', 'malen – Maler, backen – Bäcker, turnen – Turnhalle, schlafen – Schlafsack.'),
      K('Tippe alle Wörter der Familie **spiel** an.', 'Der [Spieler] holt sein [Spielzeug] vom [Spielplatz] und schaut in den Spiegel.', 'Schau genau hin. Ein Wort tut nur so!', 'Spieler, Spielzeug, Spielplatz. Der **Spiegel** gehört nicht dazu.'),
      W('Wie heißt der Wortstamm von **lesen**, **Leser** und **Lesebuch**?', ['les', 'sen', 'buch', 'er'], 'Welches Stück ist überall drin?', '**les**-en, **Les**-er, **Les**-e-buch.')),
    ...s(2,
      gFremd(), gUn(),
      A('Aus zwei mach eins: Welche Wörter entstehen?', [['ver + kaufen', 'verkaufen'], ['vor + lesen', 'vorlesen'], ['un + klar', 'unklar'], ['ein + steigen', 'einsteigen']], 'Setze den Baustein direkt davor.', 'verkaufen, vorlesen, unklar, einsteigen: alles in einem Wort.')),
    ...s(3,
      gVorsilbe(),
      E('Der kleine Drache schreibt: „Ich will mich **ferstecken**.“ Schreibe das Wort richtig.', ['verstecken'], 'Der Baustein ver- hat immer ein …', '**ver**stecken: ver- schreibt man immer mit v.'),
      M('Welche Wörter gehören zur Familie **freund**? Kreuze alle an.', ['freundlich', 'Freundschaft', 'unfreundlich'], ['fremd', 'Feuer'], 'Suche den ganzen Wortstamm.', '**freund**lich, **Freund**schaft, un**freund**lich.'),
      L('Setze Wörter aus der Familie **back** ein.', 'Der {Bäcker} steht früh auf. Er will Brot {backen} und schiebt es in den {Backofen}.', ['Bagger'], 'Einmal ein Mensch, einmal ein Verb, einmal ein Ding.', 'Bäcker, backen, Backofen. Ein **Bagger** wäre für die Backstube etwas zu groß.'),
      gDSatz([['Der Fahrer steigt in das Fahrzeug.', '**Fahr**er und **Fahr**zeug haben denselben Wortstamm.'], ['Papa will mir eine Geschichte vorlesen.', '**vor**lesen schreibt man mit v.'], ['Der Hund kann sich gut verstecken.', '**ver**stecken schreibt man mit v.'], ['Mein Freund ist sehr freundlich.', '**Freund** und **freund**lich haben denselben Stamm. Beide mit d.']])),
    ...s(1,
      L('Was fehlt am Ende: **el**, **er** oder **en**?', 'der Vog{el}, das Fenst{er}, wir lauf{en}, die Gab{el}', [], 'Sprich ganz deutlich wie ein Roboter: Vo-gel.', 'Vog**el**, Fenst**er**, lauf**en**, Gab**el**: Das e hört man kaum, aber es ist immer da.', { bild: 'bird' })
    ),
    ...s(2,
      V('Verkäufer, vorsichtig, unfreundlich, einkaufen, Spielplatz', 'Blitzlesen! Sieh zuerst die Bausteine an und lies dann jedes Wort in einem Zug.')
    ),
    ...s(3,
      K('Tippe alle Wörter an, bei denen ein **Baustein vor** dem Wort steht.', '[vorlesen] Vogel [verkaufen] lesen [unklar] Sonne [verstecken]', 'Nimm den Baustein weg. Bleibt ein richtiges Wort übrig?', 'vor-lesen, ver-kaufen, un-klar, ver-stecken. **Vogel** fängt zwar mit Vo an, aber der Baustein vor- steckt nicht darin.')
    ),
    ...s(1,
      GP([['fahren, Fahrer, Fahrbahn', 'fahr', 'bahn', 'fah'], ['spielen, Spieler, Spielplatz', 'spiel', 'platz', 'spie'], ['kochen, Koch, Kochtopf', 'koch', 'topf', 'och'], ['malen, Maler, Malbuch', 'mal', 'buch', 'ma'], ['turnen, Turner, Turnhalle', 'turn', 'halle', 'tur'], ['schreiben, Schreiber, Schreibtisch', 'schreib', 'tisch', 'schrei'], ['wohnen, Wohnung, Wohnzimmer', 'wohn', 'zimmer', 'ung'], ['baden, Bad, Badehose', 'bad', 'hose', 'ade'], ['kleben, Kleber, Klebstoff', 'kleb', 'stoff', 'leb'], ['laufen, Laufrad, verlaufen', 'lauf', 'rad', 'ver'], ['tanzen, Tanz, Tanzschuhe', 'tanz', 'schuhe', 'anz']], ([w, ...a]) => W(`Wie heißt der Wortstamm von **${w}**?`, a, 'Welcher Teil steckt in allen drei Wörtern? Nimm den längsten.', `**${a[0]}** steckt in jedem der drei Wörter. Das ist der **Wortstamm**.`))
    ),
    ...s(2,
      GP([['malt', 'Maler'], ['liest', 'Leser'], ['spielt', 'Spieler'], ['schwimmt', 'Schwimmer'], ['fährt', 'Fahrer'], ['turnt', 'Turner'], ['reitet', 'Reiter'], ['forscht', 'Forscher'], ['hilft', 'Helfer'], ['taucht', 'Taucher'], ['lehrt', 'Lehrer'], ['besucht', 'Besucher'], ['wandert', 'Wanderer'], ['zaubert', 'Zauberer']], ([v, n]) => E(`Baue ein Nomen mit dem Baustein **-er**. Einer, der ${v}, ist ein …`, [n, 'ein ' + n, 'Ein ' + n], 'Denk an die Grundform. Das Nomen schreibst du groß.', `Einer, der ${v}, ist ein **${n}**. Der Baustein **-er** macht aus dem Verb ein Nomen.`))
    ),
  ],
  probe: [
    P(6, { gen: gFamilie().gen }), P(2, { gen: gFremd().gen }), P(2, { gen: gUn().gen }), P(1, { gen: gVorsilbe().gen }),
    P(4, A('Welche Wörter sind verwandt?', [['kaufen', 'der Verkäufer'], ['wohnen', 'die Wohnung'], ['jagen', 'der Jäger'], ['schreiben', 'der Schreibtisch']], 'Der Wortstamm kann sich ein wenig verkleiden.', 'kaufen – Verkäufer, wohnen – Wohnung, jagen – Jäger, schreiben – Schreibtisch.')),
    P(4, K('Tippe alle Wörter der Familie **fahr** an.', 'Der [Fahrer] hält mit seinem [Fahrrad] neben der Fahne. Er sucht die [Fahrkarte], denn der Zug soll gleich [abfahren].', 'Suche f-a-h-r. Ein Wort sieht nur ähnlich aus.', 'Fahrer, Fahrrad, Fahrkarte, abfahren. Die **Fahne** gehört nicht dazu.')),
    P(3, L('Setze **ver** oder **vor** ein.', 'Kannst du mir etwas {vor}singen? Wir wollen den alten Ball {ver}schenken. Am {Vor}mittag haben wir Schule.', ['Ver'], 'Lies jedes Wort mit beiden Bausteinen laut.', 'vorsingen, verschenken, Vormittag.')),
    P(4, B('Stimmt das?', [['Wörter einer Familie haben denselben Wortstamm.', true], ['Haus und Maus sind eine Wortfamilie.', false], ['Den Baustein ver schreibt man mit v.', true], ['Unklar ist das Gegenteil von klar.', true]], 'Reimen ist nicht dasselbe wie verwandt sein!', 'Haus und Maus reimen sich nur.')),
    P(3, M('Welche Wörter gehören zur Familie **koch**? Kreuze alle an.', ['Köchin', 'Kochlöffel', 'kochen'], ['Knochen', 'Kuchen'], 'Aus o kann ö werden.', 'Köchin, Kochlöffel, kochen. Knochen und Kuchen sehen nur ähnlich aus.')),
    P(3, E('Schreibe den Satz richtig: „Wir ferkaufen Kuchen.“', ['Wir verkaufen Kuchen.'], 'Schau auf den Baustein vor kaufen.', 'Wir **ver**kaufen Kuchen.')),
    P(2, W('Wie hilft dir **Freund**, das Wort **freundlich** zu schreiben?', ['Im Wortstamm steht beide Male ein d.', 'Beide schreibt man groß.', 'Gar nicht.'], 'Vergleiche die Mitte.', '**freund**lich behält das **d** aus Freun**d**.')),
    P(3, L('Setze die Wörter richtig zusammen. Schreibe selbst.', 'un + sichtbar = {unsichtbar}, ver + laufen = {verlaufen}, vor + zeigen = {vorzeigen}', null, 'Schreibe beide Teile zusammen, ohne Lücke.', 'unsichtbar, verlaufen, vorzeigen.')),
    P(4, D('Der Bäcker will Brot backen und verkaufen.', 'Denk an die Verwandten und an ver-.', '**Bäcker** kommt von b**a**cken. **ver**kaufen hat ein v.', satzD)),
    P(3, L('Ergänze die leisen Endungen. Schreibe selbst.', 'der Eim{er}, die Gab{el}, wir turn{en}, der Brud{er}', null, 'Sprich deutlich wie ein Roboter.', 'Eim**er**, Gab**el**, turn**en**, Brud**er**. Das e gehört immer dazu.')),
  ],
};

export default [verl, fam];
