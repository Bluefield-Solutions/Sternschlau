// Kurzschreibweisen und geprüfte Wortlisten für Deutsch Klasse 3 und 4.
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
export const D = (w, tipp, e, x) => m('diktat', { f: 'Hör genau zu und schreibe den Satz auf.', w, tipp, e }, x);
export const T = (f, min, hilfen, kriterien, muster, x) => m('schreiben', { f, min, hilfen, kriterien, muster }, x);
export const V = (satz, f, x) => m('sprechen', { f: f || 'Lies laut und mit guter Betonung vor.', satz }, x);
export const Z = (titel, text) => ({ v: 'zitat', titel, text });
export const TAB = (kopf, ...zeilen) => ({ v: 'tabelle', kopf, zeilen });
/** Hörtext (Feld hoer): Der Text steht nirgends, er wird auf Knopfdruck vorgelesen, auch in der Probe. H(text, Aufgabe) */
export const H = (text, a) => ({ ...a, hoer: text, bild: a.bild || 'ear' });
/** Stufe setzen: ...s(1, a, b, c) */
export const s = (n, ...l) => l.map(a => ({ s: n, ...a }));
/** Punkte setzen */
export const P = (p, a) => ({ ...a, p });
/** Zufallsaufgaben aus geprüften Listen */
export const G = gen => ({ gen });
export const GP = (liste, fn) => ({ gen: r => fn(r.pick(liste), r) });
/** Welches Wort ist richtig geschrieben? liste: [richtig, falsch, falsch …] */
export const GW = (f, liste, tipp, e) => ({ gen: r => { const a = r.pick(liste); return W(f, a, tipp, typeof e === 'function' ? e(a[0]) : e); } });
export const GA = (f, liste, n, tipp, e) => ({ gen: r => A(f, r.sample(liste, n), tipp, e) });
export const GS = (f, gruppen, n, tipp, e) => ({ gen: r => S(f, Object.fromEntries(Object.entries(gruppen).map(([g, l]) => [g, r.sample(l, n)])), tipp, e) });
export const GD = (liste, tipp, e) => ({ gen: r => D(r.pick(liste), tipp, e) });
export const sortABC = l => [...l].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase(), 'de'));

// Grundform | ich | du | er | ihr | 1. Verg. ich/er | 1. Verg. wir/sie | Partizip | hat/ist (– = beides möglich, nicht abfragen)
export const VERBEN = `gehen|gehe|gehst|geht|geht|ging|gingen|gegangen|ist
kommen|komme|kommst|kommt|kommt|kam|kamen|gekommen|ist
laufen|laufe|läufst|läuft|lauft|lief|liefen|gelaufen|ist
fahren|fahre|fährst|fährt|fahrt|fuhr|fuhren|gefahren|ist
fallen|falle|fällst|fällt|fallt|fiel|fielen|gefallen|ist
schlafen|schlafe|schläfst|schläft|schlaft|schlief|schliefen|geschlafen|hat
lesen|lese|liest|liest|lest|las|lasen|gelesen|hat
sehen|sehe|siehst|sieht|seht|sah|sahen|gesehen|hat
geben|gebe|gibst|gibt|gebt|gab|gaben|gegeben|hat
essen|esse|isst|isst|esst|aß|aßen|gegessen|hat
nehmen|nehme|nimmst|nimmt|nehmt|nahm|nahmen|genommen|hat
sprechen|spreche|sprichst|spricht|sprecht|sprach|sprachen|gesprochen|hat
helfen|helfe|hilfst|hilft|helft|half|halfen|geholfen|hat
werfen|werfe|wirfst|wirft|werft|warf|warfen|geworfen|hat
treffen|treffe|triffst|trifft|trefft|traf|trafen|getroffen|hat
vergessen|vergesse|vergisst|vergisst|vergesst|vergaß|vergaßen|vergessen|hat
tragen|trage|trägst|trägt|tragt|trug|trugen|getragen|hat
waschen|wasche|wäschst|wäscht|wascht|wusch|wuschen|gewaschen|hat
fangen|fange|fängst|fängt|fangt|fing|fingen|gefangen|hat
halten|halte|hältst|hält|haltet|hielt|hielten|gehalten|hat
singen|singe|singst|singt|singt|sang|sangen|gesungen|hat
springen|springe|springst|springt|springt|sprang|sprangen|gesprungen|ist
trinken|trinke|trinkst|trinkt|trinkt|trank|tranken|getrunken|hat
finden|finde|findest|findet|findet|fand|fanden|gefunden|hat
schwimmen|schwimme|schwimmst|schwimmt|schwimmt|schwamm|schwammen|geschwommen|ist
schreiben|schreibe|schreibst|schreibt|schreibt|schrieb|schrieben|geschrieben|hat
bleiben|bleibe|bleibst|bleibt|bleibt|blieb|blieben|geblieben|ist
steigen|steige|steigst|steigt|steigt|stieg|stiegen|gestiegen|ist
fliegen|fliege|fliegst|fliegt|fliegt|flog|flogen|geflogen|ist
ziehen|ziehe|ziehst|zieht|zieht|zog|zogen|gezogen|–
riechen|rieche|riechst|riecht|riecht|roch|rochen|gerochen|hat
rufen|rufe|rufst|ruft|ruft|rief|riefen|gerufen|hat
sitzen|sitze|sitzt|sitzt|sitzt|saß|saßen|gesessen|–
stehen|stehe|stehst|steht|steht|stand|standen|gestanden|–
liegen|liege|liegst|liegt|liegt|lag|lagen|gelegen|–
denken|denke|denkst|denkt|denkt|dachte|dachten|gedacht|hat
bringen|bringe|bringst|bringt|bringt|brachte|brachten|gebracht|hat
spielen|spiele|spielst|spielt|spielt|spielte|spielten|gespielt|hat
lachen|lache|lachst|lacht|lacht|lachte|lachten|gelacht|hat
malen|male|malst|malt|malt|malte|malten|gemalt|hat
kochen|koche|kochst|kocht|kocht|kochte|kochten|gekocht|hat
suchen|suche|suchst|sucht|sucht|suchte|suchten|gesucht|hat
kaufen|kaufe|kaufst|kauft|kauft|kaufte|kauften|gekauft|hat
hören|höre|hörst|hört|hört|hörte|hörten|gehört|hat
üben|übe|übst|übt|übt|übte|übten|geübt|hat
bauen|baue|baust|baut|baut|baute|bauten|gebaut|hat
fragen|frage|fragst|fragt|fragt|fragte|fragten|gefragt|hat
träumen|träume|träumst|träumt|träumt|träumte|träumten|geträumt|hat
lernen|lerne|lernst|lernt|lernt|lernte|lernten|gelernt|hat
zeigen|zeige|zeigst|zeigt|zeigt|zeigte|zeigten|gezeigt|hat
warten|warte|wartest|wartet|wartet|wartete|warteten|gewartet|hat
arbeiten|arbeite|arbeitest|arbeitet|arbeitet|arbeitete|arbeiteten|gearbeitet|hat
putzen|putze|putzt|putzt|putzt|putzte|putzten|geputzt|hat
flüstern|flüstere|flüsterst|flüstert|flüstert|flüsterte|flüsterten|geflüstert|hat`
  .split('\n').map(z => { const [inf, ich, du, er, ihr, pS, pP, part, aux] = z.split('|'); return { inf, ich, du, er, wir: inf, ihr, sie: inf, pS, pP, part, aux, stark: !pS.endsWith('te') || ['dachte', 'brachte'].includes(pS) }; });
export const STARK = VERBEN.filter(v => v.stark);
export const SCHWACH = VERBEN.filter(v => !v.stark);
export const PERFEKT = VERBEN.filter(v => v.aux !== '–');
/** Verben mit Stammvokalwechsel in der Gegenwart */
export const WECHSEL = VERBEN.filter(v => ['laufen', 'fahren', 'fallen', 'schlafen', 'lesen', 'sehen', 'geben', 'essen', 'nehmen', 'sprechen', 'helfen', 'werfen', 'treffen', 'vergessen', 'tragen', 'waschen', 'fangen', 'halten'].includes(v.inf));

// Grundform | 1. Vergleichsstufe | 2. Vergleichsstufe
export const STEIGERN = `groß|größer|am größten
klein|kleiner|am kleinsten
alt|älter|am ältesten
jung|jünger|am jüngsten
kalt|kälter|am kältesten
warm|wärmer|am wärmsten
lang|länger|am längsten
kurz|kürzer|am kürzesten
stark|stärker|am stärksten
schwach|schwächer|am schwächsten
klug|klüger|am klügsten
hart|härter|am härtesten
schnell|schneller|am schnellsten
langsam|langsamer|am langsamsten
laut|lauter|am lautesten
hell|heller|am hellsten
schwer|schwerer|am schwersten
leicht|leichter|am leichtesten
dick|dicker|am dicksten
dünn|dünner|am dünnsten
mutig|mutiger|am mutigsten
frech|frecher|am frechsten
lustig|lustiger|am lustigsten
spannend|spannender|am spannendsten
tief|tiefer|am tiefsten
breit|breiter|am breitesten
süß|süßer|am süßesten
heiß|heißer|am heißesten`.split('\n').map(z => z.split('|'));
export const STEIGERN_BESONDERS = [['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['gern', 'lieber', 'am liebsten'], ['hoch', 'höher', 'am höchsten'], ['nah', 'näher', 'am nächsten']];

// Sätze in Satzgliedern: S Subjekt, P Prädikat (Satzkern), E3/E4 Satzergänzung im 3./4. Fall, O Ortsangabe, Z Zeitangabe
export const SAETZE = `S:Der alte Kater|P:fängt|Z:jeden Morgen|E4:eine Maus
Z:Am Abend|P:bringt|S:Papa|E3:der Oma|E4:einen Kuchen
S:Emre|P:hat|Z:gestern|E4:seinen Schlüssel|P:verloren
O:Im Garten|P:gräbt|S:der Hund|E4:ein tiefes Loch
S:Die Lehrerin|P:liest|E3:den Kindern|E4:eine Geschichte|P:vor
Z:Nach dem Regen|P:hüpfen|S:die Frösche|O:über die Straße
S:Meine Tante|P:schenkt|E3:mir|E4:ein Fernglas
O:Auf dem Dach|P:sitzt|Z:seit gestern|S:ein Storch
S:Der Zauberer|P:zeigt|E3:dem König|E4:einen Trick
Z:Im Winter|P:füttert|S:Ida|E4:die Vögel
S:Die Feuerwehr|P:hat|E4:den Brand|Z:in der Nacht|P:gelöscht
S:Das Kamel|P:trägt|E4:die Säcke|O:zur Oase
S:Der Bäcker|P:verkauft|Z:am Sonntag|E4:frische Brezen
Z:Heute|P:hilft|S:Karim|E3:seinem Bruder
S:Die Kinder|P:danken|E3:der Busfahrerin
O:Unter dem Bett|P:findet|S:Mila|E4:ihren Hausschuh
S:Das Baby|P:wirft|E4:den Löffel|O:auf den Boden
S:Das Fahrrad|P:gehört|E3:meiner Schwester
Z:Um Mitternacht|P:schlich|S:der Dieb|O:durch den Keller
S:Unser Nachbar|P:mäht|Z:jeden Samstag|E4:den Rasen
Z:In den Ferien|P:besuchen|S:wir|E4:unsere Großeltern
O:Hinter dem Schrank|P:raschelte|S:eine Maus
S:Der Pirat|P:hat|E4:die Schatzkarte|O:im Stiefel|P:versteckt
Z:Morgen|P:kauft|S:Zeynep|E3:ihrem Hamster|E4:ein neues Laufrad`
  .split('\n').map(z => z.split('|').map(t => { const i = t.indexOf(':'); return { art: t.slice(0, i), text: t.slice(i + 1) }; }));
export const satzText = g => g.map(t => t.text).join(' ') + '.';
export const satzMark = (g, art) => g.map(t => (t.art === art ? `[${t.text}]` : `<${t.text}>`)).join(' ') + '.';
export const satzMit = art => SAETZE.filter(g => g.some(t => t.art === art));
export const glied = (g, art) => g.filter(t => t.art === art).map(t => t.text);
export const klein = t => (/^(Der|Die|Das|Ein|Eine|Mein|Meine|Unser|Unsere|Am|Im|In|Auf|Nach|Um|Unter|Hinter|Heute|Morgen)\b/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
export const varianten = x => [...new Set([x, klein(x), x[0].toUpperCase() + x.slice(1)])];

// Satzglied-Namen und fertige Generatoren für Klasse 4 (Fachbegriffe wie in Bayern)
export const GLIED_FRAGE = { S: 'Wer oder was?', P: 'Was tut …?', E3: 'Wem?', E4: 'Wen oder was?', O: 'Wo? Wohin? Woher?', Z: 'Wann? Wie lange? Wie oft?' };
export const GLIED_NAME = { S: 'Subjekt', P: 'Prädikat', E3: 'Satzergänzung im 3. Fall', E4: 'Satzergänzung im 4. Fall', O: 'Ortsangabe', Z: 'Zeitangabe' };
export const gliedAntippen = art => G(r => { const g = r.pick(satzMit(art)), zwei = glied(g, art).length > 1; return K(`Tippe ${art === 'S' || art === 'P' ? 'das' : 'die'} **${GLIED_NAME[art]}** an.${zwei ? ' Es hat zwei Teile.' : ''}`, satzMark(g, art), `Frage: ${GLIED_FRAGE[art]}`, `${GLIED_NAME[art]}: ${glied(g, art).join(' … ')}.`); });
export const gliedBestimmen = () => GP(SAETZE.filter(g => g.length >= 4), (g, r) => { const z = r.pick(g.filter(t => t.art !== 'P')); return W(`Welches Satzglied ist **${z.text}**?\n${satzText(g)}`, [GLIED_NAME[z.art], ...r.sample(['S', 'E3', 'E4', 'O', 'Z'].filter(x => x !== z.art), 3).map(x => GLIED_NAME[x])], 'Stelle die Fragen: Wer? Wem? Wen oder was? Wo? Wann?', `Frage: ${GLIED_FRAGE[z.art]} – „${z.text}“ ist: ${GLIED_NAME[z.art]}.`); });
