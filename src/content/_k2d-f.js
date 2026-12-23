// Deutsch Klasse 2, Teil F: tz/ck und Merkwörter mit V, X, Y; zusammengesetzte Nomen
import { H, T, Z, W, M, B, E, L, A, O, S, K, D, V, s, P, G, GP } from './_k12-deutsch-hilfen.js';
const satzD = { f: 'Hör genau zu und schreibe den Satz.' };
const gDSatz = liste => GP(liste, ([t, e]) => D(t, 'Höre den ganzen Satz. Sprich ihn dann Wort für Wort leise mit.', e, satzD));
const roh = t => t.replace(/[{}]/g, '');

// ---------------------------------------------------------------- tz, ck, V X Y
const tzL = ['die Ka{tz}e', 'si{tz}en', 'der Sa{tz}', 'der Pla{tz}', 'der Bli{tz}', 'die Mü{tz}e', 'die Pfü{tz}e', 'die Hi{tz}e', 'das Ne{tz}', 'der Scha{tz}', 'pu{tz}en', 'kra{tz}en', 'der Wi{tz}', 'die Ta{tz}e', 'die Spi{tz}e'];
const zL = ['das Her{z}', 'der Pil{z}', 'die Ker{z}e', 'das Hol{z}', 'das Sal{z}', 'tan{z}en', 'die Wur{z}el', 'schwar{z}', 'die Pflan{z}e', 'gan{z}', 'das Kreu{z}', 'hei{z}en'];
const ckL = ['di{ck}', 'ba{ck}en', 'der Ro{ck}', 'die Ja{ck}e', 'der Zu{ck}er', 'die Schne{ck}e', 'die De{ck}e', 'die Brü{ck}e', 'der Sa{ck}', 'der Sto{ck}', 'die Glo{ck}e', 'die E{ck}e', 'die Mü{ck}e', 'das Stü{ck}', 'le{ck}er', 'der We{ck}er', 'das Glü{ck}'];
const kL = ['die Wol{k}e', 'die Gur{k}e', 'der On{k}el', 'die Ban{k}', 'dan{k}en', 'trin{k}en', 'dun{k}el', 'der Schran{k}', 'star{k}', 'der Kra{k}e', 'die Schau{k}el', 'der Ke{k}s'];
const erkl = t => { const d = /\{(tz|ck)\}/.test(t), z = t.match(/\{(.+?)\}/)[1], v = t[t.indexOf('{') - 1]; return d ? `**${roh(t)}**: Davor steht ein kurzer Vokal. Also **${z}**.` : 'lnr'.includes(v) ? `**${roh(t)}**: Davor steht ein **${v}**. Also nur **${z}**.` : `**${roh(t)}**: Der Vokal davor klingt lang. Also nur **${z}**.`; };
const gTz = () => G(r => { const d = r.chance(.55), t = r.pick(d ? tzL : zL); return L('**z** oder **tz**?', t, [d ? 'z' : 'tz'], 'Was steht davor? Ein kurzer Vokal oder l, n, r?', erkl(t), { sag: `${roh(t)}. z oder tz?` }); });
const gCk = () => G(r => { const d = r.chance(.55), t = r.pick(d ? ckL : kL); return L('**k** oder **ck**?', t, [d ? 'k' : 'ck'], 'Was steht davor? Ein kurzer Vokal oder l, n, r?', erkl(t), { sag: `${roh(t)}. k oder ck?` }); });
const TR = [['Katze', 'Kat-ze', 'Ka-tze', 'Katz-e'], ['Mütze', 'Müt-ze', 'Mü-tze', 'Mütz-e'], ['Pfütze', 'Pfüt-ze', 'Pfü-tze', 'Pfütz-e'], ['Jacke', 'Ja-cke', 'Jac-ke', 'Jack-e'], ['Decke', 'De-cke', 'Dec-ke', 'Deck-e'], ['Zucker', 'Zu-cker', 'Zuc-ker', 'Zuck-er'], ['Schnecke', 'Schne-cke', 'Schnec-ke', 'Schneck-e'], ['sitzen', 'sit-zen', 'si-tzen', 'sitz-en'], ['backen', 'ba-cken', 'bac-ken', 'back-en'], ['Glocke', 'Glo-cke', 'Gloc-ke', 'Glock-e']];
const gTrenn = () => GP(TR, ([w, ...a]) => W(`Zusatz: Wie trennst du **${w}** am Zeilenende?`, a, w.includes('ck') ? 'ck ist unzertrennlich!' : 'tz wird auseinandergeschnitten.', w.includes('ck') ? `**${a[0]}**: ck bleibt immer zusammen.` : `**${a[0]}**: Das t bleibt vorn, das z geht nach hinten.`));
const VW = [['Vogel', 0], ['Vater', 0], ['vier', 0], ['viel', 0], ['voll', 0], ['vor', 0], ['Vers', 0], ['Vase', 1], ['Klavier', 1], ['Vulkan', 1], ['Pullover', 1], ['Vampir', 1], ['Ventilator', 1], ['Vanille', 1]];
const gV = () => GP(VW, ([w, x]) => W(`Sprich laut: **${w}**. Wie klingt hier das V?`, ['wie in Fisch', 'wie in Wal'], 'Sprich das Wort und vergleiche es mit Fisch und Wal.', `In **${w}** klingt das V wie das ${x ? 'W in Wal' : 'F in Fisch'}.`, { fest: true, r: x }));
const VXY = [['Er fliegt und legt Eier.', 'der Vogel'], ['Darin stehen Blumen.', 'die Vase'], ['Er spuckt Feuer und heiße Lava.', 'der Vulkan'], ['Es hat schwarze und weiße Tasten.', 'das Klavier'], ['Sie reitet im Märchen auf einem Besen.', 'die Hexe'], ['Es fährt dich gegen Geld ans Ziel.', 'das Taxi'], ['Damit hackt man Holz.', 'die Axt'], ['Es ist ein kleines Pferd.', 'das Pony'], ['Es liegt im Kinderwagen und schläft viel.', 'das Baby'], ['Damit kann man unterwegs telefonieren.', 'das Handy'], ['Im alten Ägypten war sie ein Grab für Könige.', 'die Pyramide']];
const gVXY = () => GP(VXY.map(([f, a]) => [f, a.slice(4), a]), ([f, w, a]) => E(`Rätsel: **${f}** Im Wort steckt ein **${w.match(/[vxy]/i)[0].toUpperCase()}**.`, [w, a], 'Nomen beginnen groß.', `Lösung: **${w}**`));
const tzck = {
  id: 'k2-deutsch-tz-ck-2', kurz: 'Katze, Jacke und andere Merkwörter', bild: 'cat',
  ziele: ['Ich weiß, wann ich tz und ck schreibe.', 'Ich spreche Wörter mit tz und ck in Silben.', 'Ich kenne Merkwörter mit V, X und Y.'],
  lp: ['D1/2 4.4'], lehrplan: 'Deutsch 1/2: 4.4 Wörter des Grundwortschatzes mit Rechtschreibbesonderheiten: tz, ck, V, X, Y, ai; Trennen von ck am Zeilenende ist Zusatz (Jahrgangsstufe 3/4)',
  lernen: [
    { t: 'text', titel: 'Zwei Extrawürste', bild: ['cat', 'coat'], text: 'Du weißt schon: Nach einem kurzen Vokal kommt oft ein doppelter Konsonant.\nAber **kk** und **zz** gibt es bei uns fast nie. Dafür gibt es:\n**ck** wie in Ja**ck**e und **tz** wie in Ka**tz**e.', merke: 'Statt kk schreibst du ck. Statt zz schreibst du tz.' },
    { t: 'text', titel: 'Ein alter Merkspruch', bild: 'scroll', text: '„Nach **l, n, r**, das merke ja,\nsteht nie **tz** und nie **ck**!“\nHo**l**z, ta**n**zen, He**r**z. Wo**l**ke, Ba**n**k, Gu**r**ke. Stimmt genau!' },
    { t: 'schritte', titel: 'So prüfst du', schritte: [{ text: 'Du willst **Blitz** schreiben. z oder tz?', bild: 'high-voltage' }, { text: 'Was steht davor? Ein **i**, und es klingt kurz.', bild: 'ear' }, { text: 'Kurzer Vokal: Also Bli**tz**!', bild: 'check-mark' }] },
    { t: 'text', titel: 'Zusatz: Wer lässt sich trennen?', bild: 'scissors', text: 'Passt ein Wort nicht mehr in die Zeile, darfst du es trennen. Das übst du in der 3. Klasse. Hier schon der Trick:\n**tz** wird zerschnitten: ~Kat-ze~, ~Müt-ze~.\n**ck** hält fest zusammen: ~Ja-cke~, ~Schne-cke~.' },
    { t: 'text', titel: 'Seltene Gäste: V, X und Y', bild: ['bird', 'taxi', 'teddy-bear'], text: '**V** klingt mal wie F (Vogel, Vater, vier), mal wie W (Vase, Klavier).\n**X** kommt selten vor: Hexe, Taxi, Axt.\n**Y** auch: Baby, Teddy, Pony.\nDas sind **Merkwörter**.' },
    { t: 'frage', item: L('**z** oder **tz**?', 'das Her{z}', ['tz'], 'Vor dem z steht ein r.', '**Herz**: Nach r steht nie tz.', { sag: 'Herz. z oder tz?' }) },
    { t: 'text', titel: 'Drei Wörter mit ai', bild: 'shark', text: 'Du hörst **ei**, aber hier steht **ai**: der **Hai**, der **Mai**, der **Kaiser**.\nEs sind nur ganz wenige Wörter. Male dir ein Bild: Im **Mai** schwimmt der **Kaiser** mit dem **Hai**.' },
    { t: 'versuch', titel: 'Das versteckte r', material: ['ein kleiner Spiegel'], schritte: ['Sprich langsam vor dem Spiegel: **packen – parken**. Was ist anders?', 'Sprich: **Pate – Partner**, **Wut – Wurst**.', 'Suche in der Wohnung drei Dinge mit einem r nach dem Vokal: Birne, Gurke, Vorhang …'], frage: 'Hörst du in „parken“ ein kräftiges r?', antwort: 'Nein, es klingt fast wie ein langes a. Sprich extra deutlich und rolle das r. Dann vergisst du es beim Schreiben nicht: pa**r**ken, Ga**r**ten, Wu**r**st.' },
    { t: 'wusste', bild: 'high-voltage', text: 'Ein Blitz ist etwa fünfmal so heiß wie die Oberfläche der Sonne. Zum Glück dauert er nur einen winzigen Augenblick!' },
  ],
  ueben: [
    ...s(1,
      gV(),
      A('Verbinde die Reimwörter.', [['Katze', 'Tatze'], ['Mütze', 'Pfütze'], ['Decke', 'Schnecke'], ['Rock', 'Stock']], 'Lies laut.', 'Katze – Tatze, Mütze – Pfütze, Decke – Schnecke, Rock – Stock.'),
      S('Mit **tz** oder **ck**? Sortiere.', { tz: ['Netz', 'putzen', 'Schatz'], ck: ['Zucker', 'Glocke', 'dick'] }, 'Schau in die Mitte und ans Ende.', 'Netz, putzen, Schatz / Zucker, Glocke, dick.'),
      K('Tippe alle Wörter mit **ck** an.', 'Die [Schnecke] kriecht über die [Brücke] zu einem [Stück] Gurke.', 'Suche c und k nebeneinander.', 'Schnecke, Brücke, Stück. Die Gurke hat nur ein k.')),
    ...s(2,
      gTz(), gCk(), gTrenn(),
      M('Welche Wörter sind richtig geschrieben? Kreuze alle an.', ['Wolke', 'Pilz', 'Wecker'], ['Banck', 'Holtz'], 'Denk an den Spruch mit l, n, r.', 'Richtig wäre: Ba**nk** und Ho**lz**. Nach l, n, r steht nie tz und nie ck.')),
    ...s(3,
      gVXY(),
      L('**z**, **tz**, **k** oder **ck**? Setze ein.', 'Die Ka{tz}e si{tz}t im Dun{k}eln auf der De{ck}e.', ['z'], 'Prüfe jedes Mal den Buchstaben davor.', 'Ka**tz**e, si**tz**t, Dun**k**eln, De**ck**e.'),
      E('Der kleine Drache schreibt: „Ich mag Kuchen **bakken**.“ Schreibe das Verb richtig.', ['backen'], 'kk gibt es bei uns fast nie.', 'ba**ck**en: statt kk schreibst du ck.'),
      W('In welcher Reihe sind alle Wörter richtig?', ['Herz, Witz, Tanz', 'Hertz, Witz, Tanz', 'Herz, Wiz, Tanz', 'Herz, Witz, Tantz'], 'Prüfe jedes Wort einzeln.', 'Her**z** und Tan**z** nach r und n. Wi**tz** nach kurzem i.'),
      gDSatz([['Die Katze sitzt in der Sonne.', 'Ka**tz**e und si**tz**t: kurzer Vokal, also tz.'], ['Der Onkel trinkt an der Ecke.', 'On**k**el und trin**k**t nach n. E**ck**e nach kurzem E.'], ['Der Vogel hat ein warmes Nest.', '**V**ogel ist ein Merkwort mit V.'], ['Meine Jacke ist dick und schwarz.', 'Ja**ck**e, di**ck**: kurzer Vokal. schwar**z** nach r.']])),
    ...s(1,
      L('Setze ein: **Mai**, **Hai** oder **Kaiser**.', 'Im {Mai} blühen die Kirschbäume. Im Meer schwimmt ein {Hai}. Der {Kaiser} trägt eine Krone.', [], 'Ein Monat, ein Fisch, ein Mann mit Krone.', 'Drei Merkwörter mit **ai**. Sonst schreibst du fast immer ei.', { bild: 'shark' })
    ),
    ...s(2,
      L('Mit **r** oder ohne? Setze das passende Wort ein.', 'Wir {packen} den Koffer. Mama will das Auto {parken}. Ich habe große {Wut}. Auf dem Brot liegt {Wurst}.', [], 'Sprich deutlich und rolle das r.', 'pa**ck**en und pa**rk**en, Wu**t** und Wu**r**st: Ein einziges r ändert alles. Nach dem r steht nie ck.')
    ),
    ...s(1,
      G(r => { const l = r.sample([['Katze', 'Tatze'], ['Mütze', 'Pfütze'], ['Jacke', 'Backe'], ['Decke', 'Schnecke'], ['Socke', 'Glocke'], ['Stück', 'Glück'], ['Brücke', 'Lücke'], ['Blitz', 'Witz'], ['Platz', 'Schatz'], ['Rock', 'Stock'], ['petzen', 'hetzen'], ['lecken', 'wecken']], 4); return A('Welche Wörter reimen sich? Verbinde.', l, 'Lies laut. Der Vokal ist immer kurz.', l.map(p => p.join(' – ')).join(', ') + '. Vor **tz** und **ck** klingt der Vokal kurz.'); })
    ),
    ...s(3,
      GP([['Die Kaze schläft im Korb.', 'Katze', 'Kurzer Vokal, darum **tz**.'], ['Im Winter trage ich eine Müze.', 'Mütze', 'Kurzer Vokal, darum **tz**.'], ['Meine Jake ist warm.', 'Jacke', 'Kurzer Vokal, darum **ck**.'], ['Der Zuker ist süß.', 'Zucker', 'Kurzer Vokal, darum **ck**.'], ['Die Schneke ist langsam.', 'Schnecke', 'Kurzer Vokal, darum **ck**.'], ['Mein Hertz klopft.', 'Herz', 'Vor dem z steht schon ein r, darum nur **z**.'], ['Die Wolcke ist grau.', 'Wolke', 'Vor dem k steht schon ein l, darum nur **k**.'], ['Das Holtz brennt gut.', 'Holz', 'Vor dem z steht schon ein l, darum nur **z**.'], ['Wir sitzen auf der Banck.', 'Bank', 'Vor dem k steht schon ein n, darum nur **k**.'], ['Am Himmel zuckt ein Bliz.', 'Blitz', 'Kurzer Vokal, darum **tz**.']], ([t, w, e]) => E(`Der kleine Drache schreibt: „${t}“ Ein Wort ist falsch. Schreibe es richtig.`, [w], 'Ist der Vokal kurz? Steht schon ein anderer Konsonant davor?', `**${w}**: ${e}`))
    ),
  ],
  probe: [
    P(1, { gen: gTz().gen }), P(1, { gen: gCk().gen }), P(2, { gen: gVXY().gen }),
    P(8, S('Sortiere die Wörter.', { tz: ['Blitz', 'Mütze'], z: ['Salz', 'Pflanze'], ck: ['Sack', 'lecker'], k: ['Onkel', 'stark'] }, 'Lies genau: Was steht vor dem z oder k?', 'Blitz, Mütze / Salz, Pflanze / Sack, lecker / Onkel, stark.')),
    P(5, L('Setze ein: **z** oder **tz**, **k** oder **ck**.', 'Im Ru{ck}sack ist ein Ke{k}s. Nach dem Bli{tz} tan{z}en wir in der Pfü{tz}e.', [], 'Prüfe den Vokal davor. Denk an l, n, r.', 'Rucksack, Keks, Blitz, tanzen, Pfütze.')),
    P(4, B('Stimmt das?', [['Nach l, n und r steht nie ck.', true], ['Nach einem kurzen Vokal kann ck stehen.', true], ['Vogel ist ein Merkwort mit V.', true], ['Hexe schreibt man mit ks.', false]], 'Denk an den alten Merkspruch.', 'He**x**e hat ein **x**. Und nach **l, n, r**, das merke ja, stehen nie tz und nie ck da.')),
    P(4, L('Welches Wort ist gemeint? Schreibe es selbst.', 'Sie sitzt auf dem Kopf und wärmt: die {Mütze}. Sie trägt ihr Haus auf dem Rücken: die {Schnecke}. Es zuckt hell am Himmel: der {Blitz}. Er klingelt am Morgen: der {Wecker}.', null, 'Jedes Wort hat tz oder ck.', 'Mütze und Blitz: kurzer Vokal, dann **tz**. Schnecke und Wecker: kurzer Vokal, dann **ck**.')),
    P(4, K('Tippe alle Wörter an, die mit **V** oder **v** beginnen und wie F klingen.', 'Der [Vater] sieht [vier] kleine [Vögel] neben der Vase. Sie singen [viel] zu laut.', 'Sprich jedes V-Wort leise.', 'Vater, vier, Vögel, viel. In Vase klingt das V wie W.')),
    P(3, M('Welche Wörter sind falsch geschrieben? Kreuze alle an.', ['Schnekke', 'Kaze', 'Gurcke'], ['Stück', 'Kerze'], 'Prüfe jedes Wort mit der Regel.', 'Richtig: Schne**ck**e, Ka**tz**e, Gur**k**e.')),
    P(3, W('Warum schreibt man **Wolke** nur mit k?', ['Weil vor dem k ein l steht.', 'Weil das o lang ist.', 'Weil Wolken weich sind.'], 'Denk an den Spruch mit l, n, r.', 'Nach **l**, n, r steht nie ck.')),
    P(3, E('Schreibe den Satz richtig: „Die Schneke ist dik.“', ['Die Schnecke ist dick.'], 'Zwei kurze Vokale!', 'Schne**ck**e und di**ck**.')),
    P(4, D('Der Vater putzt die schmutzige Jacke.', 'Denk an tz, ck und ein Merkwort.', '**V**ater, pu**tz**t, schmu**tz**ige, Ja**ck**e.', satzD)),
    P(2, L('Welche Buchstaben fehlen?', 'der H{ai}, der M{ai}', ['ei', 'ay'], 'Denk an den Kaiser.', 'Hai und Mai sind Merkwörter mit **ai**.')),
    P(2, L('Schreibe das fehlende Wort selbst.', 'Wir sind wieder daheim. Papa stellt das Auto vor dem Haus ab. Er will dort {parken/Parken}.', null, 'Was macht man mit dem Auto, wenn man angekommen ist? Sprich das r deutlich.', 'pa**r**ken: Das r nach dem Vokal hört man kaum. Und nach **r** steht nur k, nicht ck.', { bild: 'automobile' })),
  ],
};

// ---------------------------------------------------------------- Zusammengesetzte Nomen
// [Artikel, Wort, erster Teil mit Artikel, zweiter Teil mit Artikel, falsche Artikel ergeben sich]
const ZN = `die|Haustür|das Haus|die Tür;der|Schneeball|der Schnee|der Ball;der|Fußball|der Fuß|der Ball;der|Schneemann|der Schnee|der Mann;der|Handschuh|die Hand|der Schuh;der|Apfelbaum|der Apfel|der Baum;das|Gartenhaus|der Garten|das Haus;der|Schulhof|die Schule|der Hof;die|Bettdecke|das Bett|die Decke;der|Obstsalat|das Obst|der Salat;der|Milchzahn|die Milch|der Zahn;das|Handtuch|die Hand|das Tuch;der|Briefkasten|der Brief|der Kasten;der|Eisbär|das Eis|der Bär;der|Luftballon|die Luft|der Ballon;das|Tischbein|der Tisch|das Bein;das|Baumhaus|der Baum|das Haus;der|Apfelsaft|der Apfel|der Saft;die|Zahnbürste|der Zahn|die Bürste;das|Käsebrot|der Käse|das Brot;die|Handtasche|die Hand|die Tasche;der|Goldfisch|das Gold|der Fisch;das|Wörterbuch|die Wörter|das Buch`.split(';').map(z => z.split('|'));
const ohneA = n => n.split(' ')[1];
const glatt = ZN.filter(z => z[1].toLowerCase() === (ohneA(z[2]) + ohneA(z[3])).toLowerCase());
const gArtikel = () => GP(ZN, ([a, w, x, y]) => W(`Zusatz: Welcher Artikel passt? **… ${w}**`, ['der', 'die', 'das'], 'Schau auf den letzten Teil des Wortes.', `**${y}**, also **${a} ${w}**.`, { fest: true, r: ['der', 'die', 'das'].indexOf(a) }));
const gPlus = () => GP(glatt, ([a, w, x, y]) => E(`Setze zusammen und schreibe mit Artikel: **${x}** + **${y}** = ?`, [`${a} ${w}`, `${a[0].toUpperCase()}${a.slice(1)} ${w}`], 'Der Artikel kommt vom letzten Wort. Beim neuen Nomen ist nur der erste Buchstabe groß.', `${x} + ${y} = **${a} ${w}**`));
const RA = [['Eine Lampe für die Tasche', 'die Taschenlampe', 'Taschenlampe', 'Lampentasche', 'Tischlampe'], ['Eine Brille gegen die Sonne', 'die Sonnenbrille', 'Sonnenbrille', 'Brillensonne', 'Taucherbrille'], ['Ein Schirm gegen den Regen', 'der Regenschirm', 'Regenschirm', 'Schirmregen', 'Bildschirm'], ['Ein Nest, in dem Vögel wohnen', 'das Vogelnest', 'Vogelnest', 'Nestvogel', 'Vogelfutter'], ['Ein Zimmer für Kinder', 'das Kinderzimmer', 'Kinderzimmer', 'Zimmerkinder', 'Kindergarten'], ['Ein Schuh, den man im Haus trägt', 'der Hausschuh', 'Hausschuh', 'Schuhhaus', 'Handschuh'], ['Ein Kuchen mit Äpfeln', 'der Apfelkuchen', 'Apfelkuchen', 'Kuchenapfel', 'Apfelbaum'], ['Eine Uhr, die am Arm sitzt', 'die Armbanduhr', 'Armbanduhr', 'Uhrarmband', 'Wanduhr'], ['Ein Hund, der Schafe hütet', 'der Hirtenhund', 'Hirtenhund', 'Hundehirte', 'Seehund'], ['Eine Suppe mit Nudeln', 'die Nudelsuppe', 'Nudelsuppe', 'Suppennudel', 'Nudelholz']];
const gRaetsel = () => GP(RA, ([f, a, ...w]) => W(`Wie heißt das Ding? **${f}**`, w, 'Das wichtigste Wort steht hinten.', `Es ist **${a}**. Hinten steht, was es ist.`));
const SETS = ['Haus+die Tür, Schnee+der Ball, Apfel+der Baum, Brief+der Kasten', 'Fuß+der Ball, Zahn+die Bürste, Obst+der Salat, Luft+der Ballon', 'Eis+der Bär, Hand+der Schuh, Käse+das Brot, Baum+das Haus', 'Bett+die Decke, Milch+der Zahn, Garten+das Haus, Fuß+der Ball', 'Gold+der Fisch, Apfel+der Saft, Hand+die Tasche, Tisch+das Bein', 'Schnee+der Mann, Zahn+die Bürste, Vogel+das Nest, Luft+der Ballon', 'Regen+der Schirm, Eis+der Bär, Apfel+der Baum, Hand+die Tasche', 'Feuer+die Wehr, Käse+das Brot, Haus+die Tür, Brief+der Kasten'].map(z => z.split(', ').map(p => p.split(/[+ ]/)));
const gBau = () => GP(SETS, l => A('Welche Wörter ergeben zusammen ein neues Nomen?', l.map(([a, , b]) => [a + ' +', b]), 'Lies beide Wörter schnell hintereinander.', l.map(([a, art, b]) => `${art} **${a}${b.toLowerCase()}**`).join(', ') + '.'));
const zusam = {
  id: 'k2-deutsch-zusammengesetzt-2', kurz: 'Haus und Tür werden zur Haustür', bild: 'puzzle-piece',
  ziele: ['Ich setze zwei Nomen zu einem neuen zusammen.', 'Ich weiß: Das letzte Wort sagt, was es ist.', 'Ich kann zusammengesetzte Nomen zerlegen.'],
  lp: ['D1/2 4.3'], lehrplan: 'Deutsch 1/2: 4.3 Zusammensetzungen (Nomen + Nomen) nutzen, um genau und kreativ zu sprechen und zu schreiben; Artikelregel und Fugenelement sind Zusatz (Jahrgangsstufe 3/4)',
  lernen: [
    { t: 'text', titel: 'Wörter zum Zusammenstecken', bild: ['snowflake', 'soccer-ball'], text: 'Nimm **Schnee**. Nimm **Ball**. Klick!\nJetzt hast du einen **Schneeball**.\nSolche Wörter heißen **zusammengesetzte Nomen**. Damit kannst du sogar neue Wörter erfinden.' },
    { t: 'text', titel: 'Hinten steht, was es ist', bild: 'magnifying-glass-tilted-left', text: 'Ein **Hausschuh** ist ein **Schuh**, den man im Haus trägt.\nEin **Schuhhaus** ist ein **Haus**, in dem man Schuhe kauft.\nVertausche die Teile, und du hast etwas ganz anderes!', merke: 'Das letzte Wort sagt, was es ist. Das erste erklärt es genauer.' },
    { t: 'text', titel: 'Zusatz: Wer bestimmt den Artikel?', bild: 'door', text: '**das** Haus + **die** Tür = **die** Haustür.\nDer Artikel kommt immer vom **letzten** Wort.', merke: 'Der letzte Teil ist der Chef.' },
    { t: 'schritte', titel: 'So schreibst du sie', schritte: [{ text: 'der Apfel + der Baum', bild: 'red-apple' }, { text: 'Schreibe beide Teile zusammen, ohne Lücke: Apfelbaum.', bild: 'pencil' }, { text: 'Nur **ganz vorn** steht ein großer Buchstabe: Apfel**b**aum.', bild: 'deciduous-tree' }] },
    { t: 'text', titel: 'Zusatz: Manchmal hilft Kleber', bild: 'sunglasses', text: 'Sonne + Brille = Sonne**n**brille.\nZwischen die Teile rutscht manchmal ein **n**, ein **s** oder **er**: Tasche**n**lampe, Geburtstag**s**kuchen, Kind**er**zimmer.\nDu hörst es, wenn du das Wort laut sprichst.' },
    { t: 'frage', item: W('Was ist ein **Vogelhaus**?', ['ein Haus für Vögel', 'ein Vogel, der im Haus wohnt', 'ein fliegendes Haus'], 'Das letzte Wort sagt, was es ist.', 'Hinten steht **Haus**. Es ist ein Haus für Vögel.') },
    { t: 'versuch', titel: 'Die Wörter-Maschine', material: ['10 kleine Zettel', 'ein Stift'], schritte: ['Schreibe auf jeden Zettel ein Nomen: Apfel, Haus, Schuh, Mond, Katze …', 'Lege die Zettel verdeckt hin und ziehe zwei.', 'Stecke sie zusammen: Mondschuh! Katzenhaus! Vertausche sie auch.'], frage: 'Was ist ein Mondschuh? Und was ein Schuhmond?', antwort: 'Ein Mondschuh ist ein **Schuh**, vielleicht für den Mond. Ein Schuhmond ist ein **Mond**, der wie ein Schuh aussieht. Das letzte Wort sagt, was es ist!' },
    { t: 'wusste', bild: 'ship', text: 'Man kann immer weiter anbauen: Donau, Donauschiff, Donauschifffahrt, Donauschifffahrtskapitän, Donauschifffahrtskapitänsmütze! Und welcher Artikel? Natürlich **die**, wegen der Mütze.' },
  ],
  ueben: [
    ...s(1,
      gRaetsel(),
      A('Rechne mit Bildern. Was kommt heraus?', [[':red-apple: + :deciduous-tree:', 'Apfelbaum'], [':snowflake: + :man-standing:', 'Schneemann'], [':bird: + :house:', 'Vogelhaus'], [':house: + :door:', 'Haustür']], 'Sprich beide Bilder schnell hintereinander.', 'Apfel + Baum, Schnee + Mann, Vogel + Haus, Haus + Tür.'),
      W('Aus welchen Wörtern besteht **Zahnbürste**?', ['Zahn und Bürste', 'Zahl und Bürste', 'Zahn und Borste'], 'Mach nach dem ersten Wort eine Pause.', '**Zahn** + **Bürste** = Zahnbürste', { bild: 'toothbrush' }),
      K('Tippe alle zusammengesetzten Nomen an.', 'Auf dem [Schulhof] liegt ein [Fußball] neben einem Baum und einem [Handschuh].', 'Stecken zwei Nomen in einem Wort?', 'Schul-hof, Fuß-ball, Hand-schuh.')),
    ...s(2,
      gArtikel(), gPlus(), gBau()),
    ...s(3,
      A('Verdreht! Was ist was?', [['Hausschuh', 'Schuh fürs Haus'], ['Schuhhaus', 'Haus voller Schuhe'], ['Spielkarten', 'Karten zum Spielen'], ['Kartenspiel', 'ein Spiel mit Karten']], 'Das letzte Wort sagt, was es ist.', 'Der Schuh ist ein Schuh, das Haus ist ein Haus. Hinten steht immer die Hauptsache.'),
      S('Zusatz: Welcher Artikel? Sortiere.', { der: ['Milchzahn', 'Eisbär'], die: ['Bettdecke', 'Taschenlampe'], das: ['Käsebrot', 'Handtuch'] }, 'der Zahn, die Decke, das Brot …', 'der Zahn, der Bär / die Decke, die Lampe / das Brot, das Tuch.'),
      E('Der kleine Drache schreibt: „Ich klettere auf den **ApfelBaum**.“ Schreibe das Wort richtig.', ['Apfelbaum', 'der Apfelbaum'], 'Wie viele große Buchstaben hat ein Wort?', '**Apfelbaum**: Nur ganz vorn steht ein großer Buchstabe.'),
      L('Zusatz: Welcher Kleber passt? Setze **n**, **s** oder **er** ein.', 'Die Sonne{n}blume steht im Kind{er}garten neben dem Geburtstag{s}kuchen.', [], 'Sprich die Wörter laut.', 'Sonne**n**blume, Kind**er**garten, Geburtstag**s**kuchen.'),
      M('Welche Wörter sind zusammengesetzte **Nomen**? Kreuze alle an.', ['Regenbogen', 'Wasserhahn', 'Feuerwehr'], ['Schmetterling', 'Banane'], 'Findest du zwei Wörter darin?', 'Regen + Bogen, Wasser + Hahn, Feuer + Wehr. Ein **Schmetterling** besteht nicht aus zwei Nomen.'),
      gDSatz([['Der Schneemann hat einen Hut.', '**Schnee** + **Mann** = Schneemann.'], ['Das Vogelhaus steht im Garten.', '**Vogel** + **Haus** = Vogelhaus.'], ['Im Briefkasten liegt ein Brief.', '**Brief** + **Kasten** = Briefkasten.'], ['Der Eisbär frisst einen Fisch.', '**Eis** + **Bär** = Eisbär.']])),
    ...s(2,
      E('Sag es genauer! Ein **Buch**, in dem Bilder sind, ist ein …', ['Bilderbuch', 'ein Bilderbuch', 'das Bilderbuch'], 'Bilder nach vorn, Buch nach hinten.', '**Bilderbuch**: Das vordere Wort erklärt das Buch genauer.', { bild: 'open-book' }),
      W('Welches Wort sagt am genauesten, was Tim sucht? „Ich brauche etwas für den Regen, für die Füße.“', ['Regenstiefel', 'Schuhe', 'Fußregen'], 'Hinten muss stehen, was es ist.', 'Regen**stiefel** sind Stiefel für den Regen. „Schuhe“ stimmt auch, ist aber ungenau.', { bild: 'umbrella-with-rain-drops' })
    ),
    ...s(1,
      GP([['Haustür', 'Haus + Tür', 'Haus + Tier', 'Hase + Tür'], ['Schneemann', 'Schnee + Mann', 'Schnee + Mond', 'See + Mann'], ['Apfelsaft', 'Apfel + Saft', 'Ampel + Saft', 'Apfel + Schaf'], ['Fußball', 'Fuß + Ball', 'Fuß + Fall', 'Fluss + Ball'], ['Handschuh', 'Hand + Schuh', 'Hund + Schuh', 'Hand + Schule'], ['Eisbär', 'Eis + Bär', 'Ei + Bär', 'Eis + Beere'], ['Baumhaus', 'Baum + Haus', 'Raum + Haus', 'Baum + Maus'], ['Goldfisch', 'Gold + Fisch', 'Geld + Fisch', 'Gold + Tisch'], ['Käsebrot', 'Käse + Brot', 'Käse + Boot', 'Käfer + Brot'], ['Regenschirm', 'Regen + Schirm', 'Regal + Schirm', 'Regen + Schiff'], ['Bilderbuch', 'Bilder + Buch', 'Bilder + Bauch', 'Blätter + Buch'], ['Feuerwehrauto', 'Feuerwehr + Auto', 'Feuer + Wort', 'Fahrrad + Auto']], ([w, ...a]) => W(`Zerlege **${w}**. Welche Wörter stecken darin?`, a, 'Lies das Wort langsam. Wo fängt das zweite Wort an?', `**${w}** = ${a[0]}`)),
      E('Schnee + Ball = ? Schreibe das neue Nomen.', ['Schneeball', 'der Schneeball', 'Der Schneeball', 'ein Schneeball'], 'Ein Wort, ein großer Buchstabe, keine Lücke.', '**Schneeball**: Aus zwei Nomen wird eins. Nur der erste Buchstabe ist groß.', { bild: 'snowflake' })
    ),
    ...s(3,
      GP([['Ein Tisch zum Schreiben', 'Schreibtisch', 'der'], ['Ein Zimmer zum Schlafen', 'Schlafzimmer', 'das'], ['Eine Suppe mit Nudeln', 'Nudelsuppe'], ['Ein Saft aus Äpfeln', 'Apfelsaft', 'der'], ['Ein Baum, an dem Kirschen wachsen', 'Kirschbaum', 'der'], ['Eine Maschine zum Waschen', 'Waschmaschine'], ['Ein Buch zum Malen', 'Malbuch', 'das'], ['Eine Hose zum Baden', 'Badehose'], ['Ein Haus, das auf einem Baum steht', 'Baumhaus', 'das'], ['Ein Brett, auf dem man springen kann', 'Sprungbrett', 'Springbrett', 'das'], ['Eine Jacke gegen Regen', 'Regenjacke'], ['Eine Halle zum Turnen', 'Turnhalle'], ['Eine Decke aus Wolle', 'Wolldecke']], ([t, ...l]) => { const der = ['der', 'das'].includes(l.at(-1)) ? l.at(-1) : 'die', w = l.filter(z => z !== der), g = der === 'die' ? ['die', 'eine', 'Eine'] : [der, 'ein', 'Ein']; return E(`Mach es kurz! Schreibe **ein** Wort: ${t}`, w.flatMap(z => [z, ...g.map(a => a + ' ' + z)]), 'Was es ist, steht hinten.', `**${w[0]}**: Hinten steht, was es ist. Vorn steht, was für eins.`); })
    ),
  ],
  probe: [
    P(2, { gen: gPlus().gen }), P(2, { gen: gRaetsel().gen }), P(4, { gen: gBau().gen }),
    P(6, S('Was ist es? Sortiere.', { 'ein Tier': ['Goldfisch', 'Haushund'], 'ein Essen': ['Fischbrötchen', 'Hundefutter'], 'ein Haus': ['Vogelhaus', 'Schneckenhaus'] }, 'Das letzte Wort sagt, was es ist.', 'Gold**fisch** und Haus**hund** sind Tiere. Fisch**brötchen** isst du, Hunde**futter** frisst der Hund. Vogel**haus** und Schnecken**haus** sind Häuser.')),
    P(4, L('Zerlege die Nomen. Schreibe beide Teile auf.', 'Handtuch = {Hand} + {Tuch}, Obstsalat = {Obst} + {Salat}', null, 'Beide Teile sind Nomen. Beide schreibst du groß.', 'Hand + Tuch, Obst + Salat.')),
    P(5, K('Tippe alle zusammengesetzten Nomen an. Es sind fünf.', 'Auf dem [Schulhof] parkt ein [Feuerwehrauto]. Ein Mann mit [Handschuhen] rettet eine Katze vom [Apfelbaum]. Sie bekommt [Katzenfutter].', 'Suche in jedem Nomen nach zwei Wörtern.', 'Schulhof, Feuerwehrauto, Handschuhen, Apfelbaum, Katzenfutter.')),
    P(4, B('Stimmt das?', [['Ein Goldfisch ist ein Fisch.', true], ['Ein Fußball ist ein Fuß.', false], ['Ein Schuhhaus zieht man an die Füße.', false], ['Mitten in **Schuhhaus** steht kein großer Buchstabe.', true]], 'Hinten steht, was es ist.', 'Ein Fuß**ball** ist ein Ball. In einem Schuh**haus** kauft man Schuhe.')),
    P(3, W('Was ist ein **Käsekuchen**?', ['ein Kuchen', 'ein Käse', 'ein Kuchenteller'], 'Welches Wort steht hinten?', 'Hinten steht **Kuchen**. Es ist ein Kuchen.')),
    P(4, L('Bilde zusammengesetzte Nomen. Schreibe selbst.', 'Eine Tür am Haus ist eine {Haustür}. Ein Saft aus Äpfeln ist ein {Apfelsaft}.', null, 'Hinten steht, was es ist: Tür, Saft.', 'Haustür, Apfelsaft.')),
    P(3, M('Welche Wörter sind falsch geschrieben? Kreuze alle an.', ['Schnee Mann', 'HandTuch', 'fußball'], ['Tischbein', 'Milchzahn'], 'Ein Wort, vorn groß, ohne Lücke.', 'Richtig: Schneemann, Handtuch, Fußball.')),
    P(4, D('Die Taschenlampe liegt im Gartenhaus.', 'Zwei zusammengesetzte Nomen. Jedes ist ein Wort.', '**Taschenlampe** und **Gartenhaus** schreibst du zusammen.', satzD)),
  ],
};

export default [tzck, zusam];
