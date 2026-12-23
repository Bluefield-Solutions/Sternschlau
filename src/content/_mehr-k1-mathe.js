// Ergänzungen zu k1-mathe.js: Kapitel-ID → { ueben: […], probe: […] }, wird hinten angehängt.
import { M, versch } from './_mathe12.js';

const FARBEN = ['rot', 'blau', 'gelb', 'grün', 'orange', 'violett'];
const und = l => (l.length < 2 ? l[0] : `${l.slice(0, -1).join(', ')} und ${l.at(-1)}`);
/** Rechne und male: ergebnisse(r) → Zahlen, terme(z) → alle Aufgaben mit diesem Ergebnis; je Ergebnis n Felder */
const malErg = (ergebnisse, terme, n, x = {}) => r => {
  const zs = ergebnisse(r), fs = r.sample(FARBEN, zs.length), l = zs.map(z => r.sample(terme(z), n));
  return { t: 'ausmalen', f: `Rechne und male. ${zs.map((z, i) => `Ergebnis **${z}**: ${fs[i]}.`).join(' ')}`, felder: r.shuffle(zs.flatMap((z, i) => l[i].map(t => [t, `Ergebnis ${z}`]))), legende: Object.fromEntries(zs.map((z, i) => [`Ergebnis ${z}`, fs[i]])),
    tipp: 'Rechne ein Feld nach dem anderen. Erst rechnen, dann malen.', e: zs.map((z, i) => `${und(l[i])} ergeben ${z}.`).join(' '), ...x };
};
const bis = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const aus = (von, max, n) => r => r.sample(bis(von, max), n).sort((a, b) => a - b);
const plus = z => bis(1, z - 1).map(a => `${a} + ${z - a}`);
const minus = max => z => bis(1, max - z).map(b => `${z + b} ${M} ${b}`);

// Lage: Bild, Name, Artikel, Name im 4. Fall
const DINGE = [['soccer-ball', 'Ball'], ['teddy-bear', 'Teddy'], ['closed-book', 'Buch'], ['top-hat', 'Hut'], ['red-apple', 'Apfel'], ['pencil', 'Stift'], ['mouse', 'Maus'], ['cat', 'Katze']];
const WOHIN = { 'auf dem Tisch': 'auf den Tisch', 'unter dem Tisch': 'unter den Tisch', 'auf dem Bett': 'auf das Bett', 'unter dem Bett': 'unter das Bett', 'auf dem Stuhl': 'auf den Stuhl', 'im Regal': 'ins Regal', 'am Fenster': 'ans Fenster' };
const TIER = [['dog', 'Hund', 'Der', 'den Hund'], ['cat', 'Katze', 'Die', 'die Katze'], ['cow', 'Kuh', 'Die', 'die Kuh'], ['duck', 'Ente', 'Die', 'die Ente'], ['hedgehog', 'Igel', 'Der', 'den Igel'], ['frog', 'Frosch', 'Der', 'den Frosch'], ['ewe', 'Schaf', 'Das', 'das Schaf'], ['owl', 'Eule', 'Die', 'die Eule']];
const zimmer = r => {
  const paar = r.pick(['Tisch', 'Bett']), dritter = r.pick(Object.keys(WOHIN).filter(p => !p.includes(paar))), orte = r.shuffle([`auf dem ${paar}`, `unter dem ${paar}`, dritter]), d = r.sample(DINGE, 3);
  return { t: 'hinstellen', ort: 'zimmer', f: `${d.map(([b, w], i) => `${w} :${b}: **${WOHIN[orte[i]]}**`).join(', ')}.`, stell: d.map(([b], i) => [b, orte[i]]), tipp: 'Hör genau hin: auf oder unter?', e: `Auf dem ${paar} ist oben, unter dem ${paar} ist unten.` };
};
const regal = r => {
  const [a, b, c] = r.sample(TIER, 3), [hoch, wo] = r.pick([['darüber', 'oben in der Mitte'], ['darunter', 'unten in der Mitte']]), seite = r.pick(['links', 'rechts']);
  return { t: 'hinstellen', ort: 'regal', f: `${a[1]} :${a[0]}: **genau in die Mitte**. ${b[1]} :${b[0]}: **${hoch}**. ${c[1]} :${c[0]}: **${seite} neben** ${a[3]}.`, stell: [[a[0], 'genau in der Mitte'], [b[0], wo], [c[0], `in der Mitte ${seite}`]], tipp: 'Stelle zuerst das Tier in die Mitte. Von dort aus findest du die anderen Plätze.', e: `In der Mitte: ${a[1]}. Direkt ${hoch}: ${b[1]}. ${seite === 'links' ? 'Links' : 'Rechts'} daneben: ${c[1]}.` };
};
const dazwischen = r => {
  const [a, b, c] = r.sample(TIER, 3), li = r.chance(.5), reihe = li ? [a, b, c] : [c, b, a];
  return { t: 'ordnen', f: `${b[2]} ${b[1]} steht zwischen ${a[1]} und ${c[1]}. ${a[2]} ${a[1]} steht ganz ${li ? 'links' : 'rechts'}.`, quer: true, reihe: reihe.map(x => `:${x[0]}:`), tipp: 'Zwischen heißt: Auf jeder Seite steht jemand.', e: `Von links nach rechts: ${reihe.map(x => x[1]).join(', ')}.` };
};
const KOERPER = { Kugel: ['soccer-ball', 'basketball'], Würfel: ['game-die', 'ice'], Zylinder: ['canned-food', 'battery', 'oil-drum'], Quader: ['orange-book', 'luggage'] };
const ART = { Kugel: 'Die', Würfel: 'Der', Zylinder: 'Der', Quader: 'Der' };
const REGAL = { 'oben links': 'oben links', 'oben rechts': 'oben rechts', 'unten links': 'unten links', 'unten rechts': 'unten rechts', 'genau in der Mitte': 'genau in die Mitte' };
const koerper = r => {
  const k = r.sample(Object.keys(KOERPER), 3), p = r.sample(Object.keys(REGAL), 3), d = k.map(x => r.pick(KOERPER[x]));
  return { t: 'hinstellen', ort: 'regal', f: `${k.map((x, i) => `**${x}** ${REGAL[p[i]]}`).join(', ')}.`, stell: d.map((b, i) => [b, p[i]]), tipp: 'Schau auf die Form: Was ist rund? Was hat Ecken?', e: k.map((x, i) => `${ART[x]} ${x} ist hier :${d[i]}:.`).join(' ') };
};

export default {
  'k1-mathe-zahlen-6': { ueben: [
    { s: 1, gen: r => { const n = r.int(2, 6), [f, e] = r.pick([['Klopfe {n}-mal leise auf den Tisch.', 'geklopft'], ['Klatsche {n}-mal in die Hände.', 'geklatscht'], ['Tippe dir {n}-mal auf die Nase.', 'getippt'], ['Nicke {n}-mal ganz langsam mit dem Kopf.', 'genickt']]); return { t: 'bewegen', f: f.replace('{n}', `**${n}**`), mal: n, tipp: 'Zähle laut mit und höre rechtzeitig auf.', e: `Du hast ${n}-mal ${e}. Die letzte Zahl sagt dir, wie oft.` }; } },
    { s: 2, t: 'zeichnen', f: 'Zeichne eine **6** wie auf dem Würfel.', farben: ['schwarz', 'rot', 'blau', 'grün'], kriterien: ['Es sind genau 6 Punkte.', 'Es sind 2 Reihen mit je 3 Punkten.'], tipp: 'Zeichne zuerst eine Reihe mit 3 Punkten.', e: '3 Punkte und noch 3 Punkte: So siehst du die 6 auf einen Blick.' },
  ] },
  'k1-mathe-zahlen-10': { ueben: [
    { s: 2, gen: r => { const z = r.int(4, 7), [a, b, c] = r.sample(['rot', 'blau', 'gelb', 'grün'], 3); return { t: 'ausmalen', f: `Male an! Kleiner als ${z}: **${a}**. Genau ${z}: **${b}**. Größer als ${z}: **${c}**.`, felder: r.shuffle(bis(1, 9)).map(n => [String(n), n < z ? `kleiner als ${z}` : n > z ? `größer als ${z}` : `genau ${z}`]), legende: { [`kleiner als ${z}`]: a, [`genau ${z}`]: b, [`größer als ${z}`]: c }, tipp: `Suche zuerst die ${z}. Welche Zahlen kommen beim Zählen davor?`, e: `Kleiner als ${z}: ${und(bis(1, z - 1))}. Größer als ${z}: ${und(bis(z + 1, 9))}.` }; } },
  ] },
  'k1-mathe-lage': { ueben: [
    { s: 1, t: 'bewegen', f: 'Links oder rechts? Mach alles der Reihe nach!', mal: 4, schritte: ['Hebe die **rechte** Hand.', 'Lege die **linke** Hand auf den Kopf.', 'Zeige nach **oben**.', 'Zeige nach **unten** auf deine Füße.'], tipp: 'Denk an das L: Die linke Hand zeigt dir ein großes L.', e: 'Gut gemacht! Links und rechts, oben und unten: Dein Körper hilft dir beim Merken.' },
    { s: 1, gen: zimmer },
    { s: 3, gen: regal },
    { s: 3, gen: dazwischen },
    { s: 3, t: 'ausmalen', szene: 'zug', f: 'Der **erste** Wagen ist rot, der **letzte** grün. Der Wagen dazwischen ist gelb.', auftrag: { 'erster Wagen': 'rot', 'zweiter Wagen': 'gelb', 'dritter Wagen': 'grün' }, tipp: 'Die Lok fährt vorne. Der erste Wagen hängt direkt an der Lok.', e: 'Erster, zweiter, dritter Wagen: Der letzte ist hier der dritte, dazwischen ist der zweite.' },
  ] },
  'k1-mathe-zerlegen': { ueben: [
    { s: 2, gen: r => { const zs = aus(7, 10, 2)(r), [a, b] = r.sample(FARBEN, 2), l = zs.map(z => r.sample(bis(1, z - 1), 3).map(n => `${n} und ${z - n}`)); return { t: 'ausmalen', f: `Rechne und male. Zusammen **${zs[0]}**: ${a}. Zusammen **${zs[1]}**: ${b}.`, felder: r.shuffle(zs.flatMap((z, i) => l[i].map(t => [t, `zusammen ${z}`]))), legende: { [`zusammen ${zs[0]}`]: a, [`zusammen ${zs[1]}`]: b }, tipp: 'Nimm deine Finger: erst die eine Zahl, dann die andere dazu.', e: `Zusammen ${zs[0]}: ${l[0].join(', ')}. Zusammen ${zs[1]}: ${l[1].join(', ')}.` }; } },
  ] },
  'k1-mathe-plus-10': { ueben: [{ s: 2, gen: malErg(aus(6, 10, 2), plus, 3) }] },
  'k1-mathe-minus-10': { ueben: [{ s: 2, gen: malErg(aus(2, 6, 2), minus(10), 3) }] },
  'k1-mathe-formen': { ueben: [
    { s: 1, t: 'bewegen', f: 'Male die Formen mit dem Finger groß in die Luft.', mal: 3, schritte: [':blue-circle: ein Kreis', ':red-triangle-pointed-down: ein Dreieck', ':blue-square: ein Quadrat'], tipp: 'An jeder Ecke hältst du kurz an.', e: 'Beim Kreis hast du nie angehalten: Er hat keine Ecken. Das Dreieck hat 3 Ecken, das Quadrat hat 4.' },
    { s: 2, t: 'zeichnen', f: 'Zeichne ein Haus: ein **Quadrat**, darauf ein **Dreieck**, daneben einen **Kreis**.', farben: ['rot', 'braun', 'gelb', 'blau', 'grün'], min: 3, kriterien: ['Das Haus ist ein Quadrat.', 'Das Dach ist ein Dreieck.', 'Daneben ist ein Kreis, zum Beispiel die Sonne.'], tipp: 'Fang mit dem Quadrat an: vier gleich lange Seiten.', e: 'Aus drei einfachen Formen wird ein ganzes Bild.' },
  ] },
  'k1-mathe-zahlen-20': { ueben: [
    { s: 1, t: 'bewegen', f: 'Zehner: Arme hoch! Einer: klatschen! Zeige diese drei Zahlen.', mal: 3, schritte: ['12', '14', '15'], tipp: 'Jede dieser Zahlen hat genau 1 Zehner.', e: 'Immer einmal Arme hoch für den Zehner. Dann 2-mal, 4-mal und 5-mal klatschen für die Einer.' },
    { s: 2, gen: r => { const g = r.sample(bis(1, 10).map(n => 2 * n), 4), u = r.sample(bis(0, 9).map(n => 2 * n + 1), 5), [a, b] = r.sample(FARBEN, 2), so = l => und([...l].sort((x, y) => x - y)); return { t: 'ausmalen', f: `Male an! Gerade Zahlen: **${a}**. Ungerade Zahlen: **${b}**.`, felder: r.shuffle([...g.map(n => [String(n), 'gerade']), ...u.map(n => [String(n), 'ungerade'])]), legende: { gerade: a, ungerade: b }, tipp: 'Denk an Kinder, die Paare bilden. Bleibt ein Kind allein? Dann ist die Zahl ungerade.', e: `Gerade: ${so(g)}. Ungerade: ${so(u)}.` }; } },
  ] },
  'k1-mathe-plusminus-20': { ueben: [{ s: 3, gen: malErg(aus(13, 17, 3), z => [...bis(1, z - 11).map(b => `${z - b} + ${b}`), ...bis(1, 19 - z).map(b => `${z + b} ${M} ${b}`)], 3, { tipp: 'Rechne nur mit den Einern. Der Zehner bleibt.' }) }] },
  'k1-mathe-plus-uebergang': { ueben: [{ s: 2, gen: malErg(aus(11, 15, 3), z => bis(z - 9, 9).map(a => `${a} + ${z - a}`), 3, { tipp: 'Fülle zuerst bis zur 10 auf. Oder denk an eine Verdopplung.' }) }] },
  'k1-mathe-minus-uebergang': { ueben: [{ s: 2, gen: malErg(aus(5, 9, 3), z => bis(11 - z, 9).map(b => `${z + b} ${M} ${b}`), 3, { tipp: 'Gehe zuerst zurück bis zur 10. Oder frage: Wie viel fehlt?' }) }] },
  'k1-mathe-uhr-1': { ueben: [
    { s: 2, t: 'bewegen', f: 'Deine Arme sind Zeiger! Ein Arm bleibt immer oben auf der 12.', mal: 3, schritte: ['Zeige **3 Uhr**.', 'Zeige **6 Uhr**.', 'Zeige **9 Uhr**.'], tipp: 'Schau auf eine Uhr mit Zeigern. Wo stehen die 3, die 6 und die 9?', e: '3 Uhr: Der andere Arm zeigt nach rechts. 6 Uhr: Er zeigt nach unten. 9 Uhr: Er zeigt nach links.' },
  ] },
  'k1-mathe-koerper-1': { ueben: [
    { s: 1, t: 'bewegen', f: 'Suche im Zimmer drei Dinge und bring sie her.', mal: 3, schritte: ['etwas Rundes wie eine **Kugel**', 'eine Schachtel wie ein **Quader**', 'eine Rolle oder Dose wie ein **Zylinder**'], tipp: 'Schau in die Spielkiste und in die Küche. Frag, bevor du etwas nimmst.', e: 'Teste jetzt: Kugel und Zylinder rollen, der Quader rutscht nur.' },
    { s: 2, gen: koerper },
  ] },
  'k1-mathe-daten-1': { ueben: [
    { s: 2, t: 'zeichnen', f: 'Zeichne eine Strichliste für **7** Kinder.', farben: ['schwarz', 'blau', 'rot'], kriterien: ['Es sind genau 7 Striche.', 'Der fünfte Strich geht quer über die vier anderen.'], tipp: 'Vier Striche stehen, der fünfte liegt quer darüber.', e: 'Ein Bündel mit 5 und noch 2 Striche: Das sind 7.' },
    { s: 2, gen: r => { const [t, l] = r.pick([['Lieblingstiere', [['Hund', 'dog'], ['Katze', 'cat'], ['Hase', 'rabbit'], ['Fisch', 'fish']]], ['Lieblingsobst', [['Apfel', 'red-apple'], ['Banane', 'banana'], ['Birne', 'pear'], ['Kirsche', 'cherries']]]]), d = r.sample(l, 3), n = versch(r, 3, q => q.int(1, 9)), s = d.map((x, i) => [...x, n[i]]), o = [...s].sort((a, b) => b[2] - a[2]); return { t: 'ordnen', f: `${t}: Ordne! Beginne mit dem, was die **meisten** Kinder mögen.`, vis: { v: 'saeulen', titel: t, y: 'Kinder', max: 10, daten: s.map(x => [x[0], x[2]]) }, reihe: o.map(x => `:${x[1]}: ${x[0]}`), tipp: 'Vergleiche die Säulen. Welche ist am höchsten?', e: `${o.map(x => `${x[0]}: ${x[2]}`).join(', ')}. Je höher die Säule, desto mehr Kinder.` }; } },
  ] },
  'k1-mathe-sach-1': { ueben: [
    { s: 2, gen: r => { const [a, b] = r.sample([['Breze', 'pretzel', 1, 2], ['Eis', 'soft-ice-cream', 2, 3], ['Ball', 'soccer-ball', 6, 9], ['Heft', 'notebook', 2, 3], ['Puzzle', 'puzzle-piece', 7, 11], ['Teddy', 'teddy-bear', 8, 9]], 2), p = r.int(a[2], a[3]), q = r.int(b[2], b[3]); return { t: 'geld', f: `${a[0]} ${p} €, ${b[0]} ${q} €. Lege das Geld für beides.`, bild: [a[1], b[1]], cent: (p + q) * 100, tipp: 'Du kaufst zwei Dinge. Wird es mehr oder weniger?', e: `${p} + ${q} = ${p + q}. Du bezahlst ${p + q} €.` }; } },
  ] },
};
