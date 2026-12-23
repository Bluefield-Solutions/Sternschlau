// Bildwörter und Aufgabenbausteine für Deutsch Klasse 1 und 2.
// Jede Zeile: Bildname Silben (mit -). Das Wort selbst ist die Silbenfolge ohne Striche.
const roh = `
woman Ma-ma|mouse Maus|crescent-moon Mond|man Mann|motorcycle Mo-tor-rad|watermelon Me-lo-ne|mouth Mund|tangerine Man-da-ri-ne|mosquito Mü-cke|microphone Mi-kro-fon|glass-of-milk Milch|cupcake Muf-fin
red-apple Ap-fel|monkey Af-fe|ant A-mei-se|pineapple A-na-nas|automobile Au-to|eye Au-ge|flexed-biceps Arm|axe Axt
ear Ohr|old-woman O-ma|old-man O-pa|olive O-li-ve|orange-circle O-ran-ge
hedgehog I-gel|desert-island In-sel
lion Lö-we|ladder Lei-ter|flashlight Lam-pe|llama La-ma|spoon Löf-fel|lollipop Lol-li|leopard Le-o-pard|delivery-truck Las-ter|red-paper-lantern La-ter-ne|straight-ruler Li-ne-al|cup-with-straw Li-mo|tropical-drink Li-mo-na-de
elephant E-le-fant|donkey E-sel|duck En-te|strawberry Erd-bee-re|egg Ei|ice-cream Eis|bucket Ei-mer|unicorn Ein-horn|owl Eu-le|euro-banknote Eu-ro
sun Son-ne|saxophone Sa-xo-fon|salt Salz|couch-and-lamp So-fa|green-salad Sa-lat|soap Sei-fe|socks So-cken|knot Seil
tomato To-ma-te|tiger Ti-ger|door Tür|telephone Te-le-fon|teddy-bear Ted-dy|hot-beverage Tas-se|pot-of-food Topf|dove Tau-be|goal-net Tor|trumpet Trom-pe-te|handbag Ta-sche|tractor Trak-tor|drum Trom-mel|grapes Trau-ben|tulip Tul-pe|evergreen-tree Tan-ne|taxi Ta-xi|oil-drum Ton-ne|tokyo-tower Turm|t-rex Ty-ran-no-sau-rus
nose Na-se|rhinoceros Nas-horn|sewing-needle Na-del|nest-with-eggs Nest|chestnut Nuss
watch Uhr|flying-saucer U-fo
robot Ro-bo-ter|rocket Ra-ke-te|rose Ro-se|ring Ring|bug Rau-pe|rainbow Re-gen-bo-gen|wheel Rad|umbrella Re-gen-schirm|backpack Ruck-sack|radio Ra-di-o|kick-scooter Rol-ler|cloud-with-rain Re-gen|cooked-rice Reis
cloud Wol-ke|whale Wal|wolf Wolf|worm Wurm|waffle Waf-fel|wind-face Wind|yarn Wol-le|droplet Was-ser
fish Fisch|frog Frosch|fox Fuchs|window Fens-ter|feather Fe-der|baby-bottle Fla-sche|fire Feu-er|foot Fuß|flute Flö-te|fly Flie-ge|airplane Flug-zeug|bicycle Fahr-rad|triangular-flag Fah-ne|bat Fle-der-maus|flamingo Fla-min-go|camera Fo-to
dog Hund|house Haus|raised-hand Hand|rooster Hahn|hammer Ham-mer|red-heart Herz|rabbit Ha-se|jeans Ho-se|top-hat Hut|hamster Hams-ter|helicopter Hub-schrau-ber|honey-pot Ho-nig|t-shirt Hemd
sauropod Di-no|canned-food Do-se|dragon Dra-che|dolphin Del-fin|thumbs-up Dau-men|umbrella-with-rain-drops Schirm
cat Kat-ze|cow Kuh|crown Kro-ne|cheese-wedge Kä-se|crocodile Kro-ko-dil|camel Ka-mel|potato Kar-tof-fel|carrot Ka-rot-te|candle Ker-ze|cactus Kak-tus|birthday-cake Ku-chen|person-with-crown Kö-nig|koala Ko-a-la|luggage Kof-fer|cherries Kir-schen|crab Krebs|octopus Kra-ke|kiwi-fruit Ki-wi|kangaroo Kän-gu-ru|basket Korb
penguin Pin-gu-in|parrot Pa-pa-gei|pizza Piz-za|mushroom Pilz|palm-tree Pal-me|paintbrush Pin-sel|panda Pan-da|popcorn Pop-corn|package Pa-ket|bell-pepper Pa-pri-ka|trophy Po-kal|princess Prin-zes-sin|pirate-flag Pi-rat|racing-car Renn-au-to
soccer-ball Ball|deciduous-tree Baum|banana Ba-na-ne|bear Bär|closed-book Buch|bed Bett|bus Bus|fallen-leaf Blatt|bread Brot|honeybee Bie-ne|pear Bir-ne|pretzel Bre-ze|envelope Brief|glasses Bril-le|hibiscus Blu-me|sailboat Boot|leg Bein|mountain Berg|beans Boh-nen|baby Ba-by
guitar Gi-tar-re|giraffe Gi-raf-fe|goose Gans|cucumber Gur-ke|ghost Ge-spenst|tumbler-glass Glas|bell Glo-cke|gorilla Go-ril-la|herb Gras|house-with-garden Gar-ten
ewe Schaf|snail Schne-cke|snake Schlan-ge|ship Schiff|key Schlüs-sel|pig Schwein|scissors Sche-re|turtle Schild-krö-te|butterfly Schmet-ter-ling|scarf Schal|sled Schlit-ten|snowman Schnee-mann|running-shoe Schuh|chocolate-bar Scho-ko-la-de|school Schu-le|snowflake Schnee
goat Zie-ge|zebra Ze-bra|tooth Zahn|tent Zelt|lemon Zi-tro-ne|onion Zwie-bel|train Zug|circus-tent Zir-kus|tongue Zun-ge|toothbrush Zahn-bürs-te
yo-yo Jo-jo|coat Ja-cke|woman-fairy Fee|brick Mau-er|martial-arts-uniform Ju-do
bird Vo-gel|volcano Vul-kan|woman-vampire Vam-pir|amphora Va-se
star Stern|pencil Stift|chair Stuhl|womans-boot Stie-fel|rock Stein|spider Spin-ne|mirror Spie-gel|spaghetti Spa-ghet-ti
horse Pferd|peach Pfir-sich|shallow-pan-of-food Pfan-ne|right-arrow Pfeil|paw-prints Pfo-ten|peacock Pfau|potted-plant Pflan-ze|adhesive-bandage Pflas-ter
jellyfish Qual-le|blue-square Qua-drat|desktop-computer Com-pu-ter|clown-face Clown|woman-mage He-xe|laptop Lap-top|motorway Stra-ße|railway-track Schie-ne|person-in-lotus-position Yo-ga
bone Kno-chen|books Bü-cher|fork-and-knife-with-plate Ga-bel|teapot Tee|hot-face heiß|cold-face kalt|sleeping-face mü-de|bridge-at-night Brü-cke|castle Burg|cricket Gril-le|lady-beetle Kä-fer|purple-circle li-la|shark Hai|wood Holz|wrapped-gift Ge-schenk|christmas-tree Christ-baum|santa-claus Ni-ko-laus|baby-angel En-gel|ear-of-corn Mais|meat-on-bone Fleisch|night-with-stars Nacht|television Fern-se-her|open-hands Hän-de|water-wave Wel-le|sunflower Son-nen-blu-me|spiral-shell Mu-schel|gem-stone E-del-stein|fountain-pen Fül-ler|magnet Mag-net|gloves Hand-schuh|seal Rob-be|chicken Huhn|hatching-chick Kü-ken|deer Reh|broom Be-sen|toilet Klo
`;
export const BW = {};
for (const e of roh.trim().split(/[|\n]/)) { const [img, sil] = e.trim().split(' '); const w = sil.replace(/-/g, ''); BW[w] = { img, w, sil: sil.split('-') }; }
BW['Jo-Jo'] = { ...BW.Jojo, w: 'Jo-Jo', sil: ['Jo', 'Jo'] }; // Schreibweise laut Duden
const hol = w => { if (!BW[w]) throw new Error('Bildwort fehlt: ' + w); return BW[w]; };
/** Bildname, Bild im Text, Silbenzahl, Silbenfärbung */
export const bi = w => hol(w).img;
export const im = w => `:${hol(w).img}:`;
export const nSil = w => hol(w).sil.length;
export const farb = w => `~${hol(w).sil.join('-')}~`;
/** Anfangsbuchstabe(n), so wie man sie hört */
export const an = w => w.match(/^(Sch|St|Sp|Pf|Qu|Ei|Au|Eu|.)/)[1];
const abc = l => [...l].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase(), 'de'));
/** Namen der Bilder in neutraler (alphabetischer) Reihenfolge, damit das Vorlesen nichts verrät */
export const namen = l => abc(l).join(', ') + '.';

// ---------- Kurzformen für Aufgaben ----------
const m = (t, o, x) => { const a = { t, ...o, ...(x || {}) }; for (const k in a) if (a[k] === undefined || a[k] === null) delete a[k]; return a; };
export const W = (f, a, tipp, e, x) => m('wahl', { f, a, tipp, e }, x);
export const M = (f, r, falsch, tipp, e, x) => m('mehrfach', { f, r, x: falsch, tipp, e }, x);
export const B = (f, aussagen, tipp, e, x) => m('wahrfalsch', { f, aussagen, tipp, e }, x);
export const E = (f, r, tipp, e, x) => m('eingabe', { f, r, tipp, e }, x);
export const L = (f, text, w, tipp, e, x) => m('luecke', { f, text, w, tipp, e }, x); // w = null: selbst tippen
export const A = (f, paare, tipp, e, x) => m('paare', { f, paare, tipp, e }, x);
export const O = (f, reihe, tipp, e, x) => m('ordnen', { f, reihe, tipp, e }, x);
export const S = (f, gruppen, tipp, e, x) => m('sortieren', { f, gruppen, tipp, e }, x);
export const K = (f, text, tipp, e, x) => m('markieren', { f, text, tipp, e }, x);
export const D = (w, tipp, e, x) => m('diktat', { f: 'Hör genau zu und schreibe.', w, tipp, e }, x);
export const T = (f, min, hilfen, kriterien, muster, x) => m('schreiben', { f, min, hilfen, kriterien, muster }, x);
export const V = (satz, f, x) => m('sprechen', { f: f || 'Lies laut vor.', satz, lies: true }, x);
export const SP = (zeichen, f, x) => m('spur', { zeichen, f, schrift: 'druck' }, x);
export const Z = (titel, text) => ({ v: 'zitat', titel, text });
export const DR = text => ({ v: 'schrift', text, art: 'druck' });
export const SS = text => ({ v: 'schrift', text, art: 'schreib' });
export const lies = { lies: true };
/** Hörtext (Feld hoer): Der Text steht nirgends, er wird auf Knopfdruck vorgelesen, auch in der Probe. H(text, Aufgabe) */
export const H = (text, a) => ({ ...a, hoer: text, bild: 'bild' in a ? a.bild : 'ear' });
/** Stufe bzw. Punkte setzen: ...s(1, a, b, c)   P(3, a) */
export const s = (n, ...l) => l.map(a => ({ s: n, ...a }));
export const P = (p, a) => ({ ...a, p });
export const G = gen => ({ gen });
export const GP = (liste, fn) => ({ gen: r => fn(r.pick(liste), r) });

// ---------- Aufgaben mit Bildern (die gemeinten Wörter werden mitgesprochen) ----------
export const WB = (f, wo, tipp, e, x) => W(f, wo.map(im), tipp, e, { sag: `${f} ${namen(wo)}`, ...x });
export const MB = (f, r, falsch, tipp, e, x) => M(f, r.map(im), falsch.map(im), tipp, e, { sag: `${f} ${namen([...r, ...falsch])}`, ...x });
export const SB = (f, gruppen, tipp, e, x) => S(f, Object.fromEntries(Object.entries(gruppen).map(([g, l]) => [g, l.map(im)])), tipp, e, { sag: `${f} ${namen(Object.values(gruppen).flat())}`, ...x });
export const AB = (f, paare, tipp, e, x) => A(f, paare.map(p => p.map(im)), tipp, e, { sag: `${f} ${namen(paare.flat())}`, ...x });

// ---------- Generatoren Klasse 1 ----------
export const REIME = [['Haus', 'Maus'], ['Hund', 'Mund'], ['Hose', 'Rose', 'Dose'], ['Hase', 'Nase', 'Vase'], ['Igel', 'Spiegel'], ['Rakete', 'Trompete'], ['Zahn', 'Hahn'], ['Kuh', 'Schuh'],
  ['Ziege', 'Fliege'], ['Stein', 'Bein', 'Schwein'], ['Krone', 'Zitrone', 'Melone'], ['Banane', 'Fahne'], ['Brot', 'Boot'], ['Eis', 'Reis'], ['Wal', 'Schal'], ['Turm', 'Wurm'], ['Tasche', 'Flasche'],
  ['Biene', 'Schiene'], ['Sonne', 'Tonne'], ['Pfanne', 'Tanne'], ['Tor', 'Ohr'], ['Ei', 'Hai', 'Papagei'], ['Reh', 'Schnee', 'Tee'], ['Grille', 'Brille']];
export const gReim = () => G(r => { const g = r.sample(REIME, 4), [w, z] = r.sample(g[0], 2);
  const l = [z, ...g.slice(1).map(x => r.pick(x))];
  return W('Was reimt sich darauf?', l.map(im), 'Sprich die Wörter laut. Welche klingen am Ende gleich?', `**${w}** und **${z}** reimen sich.`, { bild: bi(w), sag: `${w}. Was reimt sich auf ${w}? ${namen(l)}` }); });
/** Silben zählen */
export const gSilben = (liste, max) => GP(liste, w => W('Wie viele Silben hat das Wort? Klatsche mit!', ['1', '2', '3', '4', '5'].slice(0, max), 'Sprich langsam und klatsche bei jedem Stück einmal.', `${farb(w)}: ${nSil(w) === 1 ? 'eine Silbe' : nSil(w) + ' Silben'}.`,
  { bild: bi(w), sag: `${w}. Wie viele Silben hat ${w}? Klatsche mit!`, fest: true, r: nSil(w) - 1 }));
/** Womit fängt das Wort an? */
export const gAnlaut = (liste, buchst, x) => GP(liste, (w, r) => { const z = an(w); return W('Womit fängt das Wort an?', [z, ...r.sample(buchst.filter(b => b !== z), 3)], `Sprich ganz langsam: ${w}. Was macht dein Mund zuerst?`, `**${w}** beginnt mit **${z}**.`,
  { bild: bi(w), sag: `${w}. Womit fängt ${w} an?`, lies: true, ...x }); });
/** Welches Bild fängt mit … an? gruppen: {M:[…], A:[…]} */
export const gBildZu = gruppen => G(r => { const b = r.sample(Object.keys(gruppen), Math.min(4, Object.keys(gruppen).length)), l = b.map(k => r.pick(gruppen[k]));
  return W(`Was fängt mit **${b[0]}** an?`, l.map(im), 'Sprich jedes Wort langsam. Achte auf den Anfang.', `**${l[0]}** beginnt mit **${b[0]}**.`, { sag: `Was fängt mit ${b[0]} an? ${namen(l)}` }); });
/** Wo hörst du …? liste: [[Wort, 0|1|2], …] */
export const gWo = (b, liste) => GP(liste, ([w, i]) => W(`Wo hörst du das **${b}**?`, ['am Anfang', 'in der Mitte', 'am Ende'], 'Sprich das Wort wie eine Schnecke: ganz langsam.', `In **${w}** hörst du das ${b} ${['am Anfang', 'in der Mitte', 'am Ende'][i]}.`,
  { bild: bi(w), sag: `${w}. Wo hörst du das ${b} in ${w}? Am Anfang, in der Mitte oder am Ende?`, fest: true, r: i }));
/** Wort lesen, Bild wählen. Leicht verwechselbare Bilder stehen nie neben dem gesuchten. */
const NAH = [['Tee', 'Tasse'], ['Wolke', 'Regen'], ['Blume', 'Tulpe', 'Rose', 'Pflanze'], ['Baum', 'Palme', 'Tanne'], ['Zelt', 'Zirkus'], ['Knochen', 'Fleisch'], ['Vogel', 'Eule', 'Küken', 'Taube']];
export const gWortBild = (liste, x) => G(r => { const z = r.pick(liste), l = [z, ...r.sample(liste.filter(w => w !== z && !NAH.some(n => n.includes(z) && n.includes(w))), 3)]; return W('Lies das Wort. Welches Bild passt?', l.map(im), 'Fahre mit dem Finger unter dem Wort entlang.', `Da steht **${l[0]}**.`, { vis: DR(l[0]), lies: true, ...x }); });
const STELLE = ['erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte'];
/** Erklärt, an welchem Buchstaben man das richtige vom ersten falschen Wort unterscheidet */
export const unterschied = (r, x) => { let i = 0; while (i < r.length && r[i].toLowerCase() === x[i]?.toLowerCase()) i++; if (i >= r.length) return `Da steht **${r}**. Bei **${x}** kommen am Ende noch Buchstaben dazu.`; if (i >= x.length || i > 7) return `Da steht **${r}**. Bei **${x}** fehlt etwas.`; return `Vergleiche **${r}** und **${x}**: Der ${STELLE[i]} Buchstabe ist ein **${r[i]}**, kein **${x[i]}**.`; };
const ORT = (t, z) => (t.startsWith('{') ? 'ganz am Anfang' : t.endsWith('}') ? 'ganz am Ende' : 'mitten im Wort');
/** Bild sehen, Wort wählen. liste: [[richtig, falsch, falsch, falsch?], …] */
export const gBildWort = (liste, x) => GP(liste, l => W('Welches Wort passt zum Bild?', l, 'Lies jedes Wort bis zum Ende.', unterschied(l[0], l[1]), { bild: bi(l[0]), sag: `${l[0]}. Wo steht ${l[0]}?`, lies: true, ...x }));
/** Wort bauen. liste: 'E-s-e-l' (Buchstaben oder Silben mit -) */
export const gBauen = (liste, f, x) => GP(liste, t => { const w = t.replace(/-/g, ''); return O(f || 'Baue das Wort.', t.split('-'), `Sprich langsam: ${w}. Was kommt zuerst?`, `${t.split('-').join(' + ')} = **${w}**`, { bild: bi(w), quer: true, lies: true, sag: `${w}. ${f || 'Baue das Wort.'}`, ...x }); });
/** Buchstabe fehlt. liste: ['{M}aus', …] */
export const gFehlt = (liste, buchst, x) => GP(liste, (t, r) => { const z = t.match(/\{(.+?)\}/)[1], w = t.replace(/[{}]/g, ''); return L('Was fehlt?', t, r.sample(buchst.filter(b => b.toLowerCase() !== z.toLowerCase()), 2).map(b => (z[0] === z[0].toLowerCase() ? b.toLowerCase() : b)), `Sprich langsam: ${w}.`, `**${w}**: **${z}** steht ${ORT(t)}. Sprich das Wort und fahre mit dem Finger mit.`,
  { bild: bi(w), sag: `${w}. Was fehlt in ${w}?`, lies: true, ...x }); });
/** Wort-Diktat mit Bild */
export const gDiktat = (liste, x) => GP(liste, w => D(w, 'Sprich das Wort langsam in Silben. Dinge und Tiere schreibst du vorne groß.', `${BW[w] ? farb(w) : `**${w}**`}: Sprich beim Schreiben jeden Laut mit. Dann geht kein Buchstabe verloren.`, { bild: bi(w), f: 'Hör genau zu und schreibe das Wort.', ...x }));
/** Buchstabe(n) fehlen, mit eigenen Ablenkern. liste: [['B{ä}r', ['a', 'e']], …] */
export const gFehltX = (liste, x) => GP(liste, ([t, falsch, warum]) => { const w = t.replace(/[{}]/g, ''); return L('Was fehlt?', t, falsch, `Sprich langsam: ${w}. Denk auch an die Merkwörter.`, warum || `**${w}**`, { bild: BW[w] ? bi(w) : null, sag: `${w}. Was fehlt in ${w}?`, lies: true, ...x }); });
/** Buchstabenjagd: paare [['U','u'],…], fremd: andere Zeichen */
export const gJagd = (paare, fremd) => G(r => { const z = r.pick(paare), n = r.int(4, 6), ziel = [z[0], z[1], ...Array.from({ length: n - 2 }, () => r.pick(z))], andere = [...fremd, ...paare.filter(p => p !== z).flat()].filter(b => !b.toLowerCase().includes(z[1].toLowerCase()));
  return K(`Buchstabenjagd! Tippe alle **${z[0]}**${z[0] === z[1] ? '' : ` und **${z[1]}**`} an.`, r.shuffle([...ziel.map(b => `[${b}]`), ...r.sample(andere, 8)]).join(' '), 'Geh mit dem Finger jede Reihe entlang.', `${n}-mal hat sich **${z[0]}**${z[0] === z[1] ? '' : ` oder **${z[1]}**`} versteckt.`, lies); });
export const ABC = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
/** Buchstaben nach dem ABC ordnen, n aufeinanderfolgende */
export const gAbcReihe = n => G(r => { const i = r.int(0, 26 - n); return O('Ordne nach dem ABC.', ABC.slice(i, i + n), 'Sprich das ABC leise von vorn.', `Im ABC: **${ABC.slice(i, i + n).join(' ')}**.`, { quer: true, lies: true }); });
/** Welcher Buchstabe kommt danach / davor? */
export const gAbcNachbar = davor => G(r => { const v = davor && r.chance(.5), i = r.int(v ? 1 : 0, v ? 25 : 24), z = ABC[v ? i - 1 : i + 1]; const nah = [i - 2, i - 1, i + 1, i + 2, i + 3].filter(j => j >= 0 && j < 26 && ABC[j] !== z).map(j => ABC[j]);
  return W(`Welcher Buchstabe kommt im ABC direkt **${v ? 'vor' : 'nach'}** ${ABC[i]}?`, [z, ...r.sample(nah, 3)], 'Sprich das ABC leise mit.', v ? `Im ABC steht **${z}** direkt vor ${ABC[i]}.` : `Nach ${ABC[i]} kommt **${z}**.`, { lies: true }); });
