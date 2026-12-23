// Ergänzungen zu k2-mathe.js: Kapitel-ID → { ueben: […], probe: […] }, wird hinten angehängt.
import { M } from './_mathe12.js';

const FARBEN = ['rot', 'blau', 'gelb', 'grün', 'orange', 'violett'];
const und = l => (l.length < 2 ? String(l[0]) : `${l.slice(0, -1).join(', ')} und ${l.at(-1)}`);
const bis = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const aus = (von, max, n) => r => r.sample(bis(von, max), n).sort((a, b) => a - b);
/** Felder nach einer Regel anmalen. gruppen: [[Regel, Farbe, [Texte]], …] */
const feld = (r, f, gruppen, tipp, e) => ({ t: 'ausmalen', f, felder: r.shuffle(gruppen.flatMap(([g, , l]) => l.map(t => [String(t), g]))), legende: Object.fromEntries(gruppen.map(([g, c]) => [g, c])), tipp, e });
/** Rechne und male: ergebnisse(r) → Zahlen, terme(z, r) → drei Aufgaben mit diesem Ergebnis */
const malErg = (ergebnisse, terme, tipp) => r => {
  const zs = ergebnisse(r), fs = r.sample(FARBEN, zs.length), l = zs.map(z => terme(z, r));
  return feld(r, `Rechne und male. ${zs.map((z, i) => `Ergebnis **${z}**: ${fs[i]}.`).join(' ')}`, zs.map((z, i) => [`Ergebnis ${z}`, fs[i], l[i]]), tipp, zs.map((z, i) => `${und(l[i])} ergeben ${z}.`).join(' '));
};
const nachGroesse = l => und([...l].sort((a, b) => a - b));

// Körper im Regal: Bild, Rätsel, Lösung
const KOERPER = [['soccer-ball', 'das Ding **ohne Ecken und Kanten**', 'Der Ball ist eine Kugel.'], ['game-die', 'das Ding mit **sechs gleichen Quadraten**', 'Der Spielwürfel ist ein Würfel.'], ['canned-food', 'das Ding mit **zwei Kreisen**', 'Die Dose ist ein Zylinder.'], ['orange-book', 'das Ding mit **8 Ecken, das kein Würfel ist**', 'Das Buch ist ein Quader.']];
const PLATZ = { 'oben links': 'Oben links', 'oben rechts': 'Oben rechts', 'unten links': 'Unten links', 'unten rechts': 'Unten rechts', 'genau in der Mitte': 'Genau in der Mitte' };

export default {
  'k2-mathe-wdh-20': { ueben: [
    { s: 2, gen: malErg(aus(6, 13, 3), (z, r) => { const p = bis(2, 9).filter(a => z - a >= 2 && z - a <= 9).map(a => `${a} + ${z - a}`), m = bis(2, 9).filter(b => z + b > 10 && z + b <= 20).map(b => `${z + b} ${M} ${b}`), n = r.int(1, 2); return [...r.sample(p, n), ...r.sample(m, 3 - n)]; }, 'Achte bei jedem Feld zuerst auf das Rechenzeichen.') },
  ] },
  'k2-mathe-zahlen-100': { ueben: [
    { s: 2, gen: r => { const d = r.int(2, 9), [a, b, c] = r.sample(FARBEN, 3), z = r.sample(bis(0, 9).filter(e => e !== d), 3).map(e => 10 * d + e), e = r.sample(bis(1, 9).filter(x => x !== d), 3).map(x => 10 * x + d), n = r.sample(bis(11, 99).filter(x => !String(x).includes(d)), 3); return feld(r, `**${d} Zehner**: ${a}. **${d} Einer**: ${b}. Gar keine ${d}: ${c}.`, [[`${d} Zehner`, a, z], [`${d} Einer`, b, e], [`keine ${d}`, c, n]], 'Vorne stehen die Zehner, hinten die Einer.', `${d} Zehner haben ${nachGroesse(z)}. ${d} Einer haben ${nachGroesse(e)}.`); } },
  ] },
  'k2-mathe-plusminus-100': { ueben: [
    { s: 2, gen: malErg(r => { const z = 10 * r.int(3, 6) + r.int(2, 6); return r.shuffle([[z, z + 1, z + 10], [z, z + 2, z + 10], [z, z + 1, z + 20]])[0]; }, (z, r) => { const k = r.int((z % 10) + 1, 9), m = r.int(11 - (z % 10), 9), n = 10 * r.int(1, 2); return [`${z - k} + ${k}`, `${z + m} ${M} ${m}`, r.chance(.5) || z + n > 100 ? `${z - n} + ${n}` : `${z + n} ${M} ${n}`]; }, 'Rechne in zwei Schritten: erst bis zum vollen Zehner, dann weiter.') },
  ] },
  'k2-mathe-plusminus-100b': { ueben: [
    { s: 3, gen: r => { const [a, b] = r.sample(FARBEN, 2), l = r.sample(bis(12, 88).filter(n => n % 10), 9), ja = l.slice(0, 4).map(n => `${n} + ${100 - n}`), nein = l.slice(4).map(n => `${n} + ${90 - n}`); return feld(r, `Genau 100: **${a}**. Weniger als 100: **${b}**.`, [['genau 100', a, ja], ['weniger als 100', b, nein]], 'Rechne zuerst die Einer zusammen. Ergeben sie 10? Dann hast du einen Zehner mehr.', 'Die Einer ergeben immer 10. Mit 9 Zehnern dazu sind es 100. Mit 8 Zehnern dazu sind es nur 90.'); } },
  ] },
  'k2-mathe-laengen-2': { ueben: [
    { s: 1, gen: r => { const z = r.int(3, 12); return { t: 'einstellen', geraet: 'lineal', f: `Mach den Streifen genau **${z} cm** lang.`, ziel: z, schritt: 1, tipp: 'Der Streifen beginnt bei der 0. Bei welcher Zahl muss er enden?', e: `Das Ende liegt bei der ${z}. Also ist der Streifen ${z} cm lang.` }; } },
    { s: 2, t: 'bewegen', f: 'Zeige die Längen mit deinen Händen oder Armen. Schätze gut!', mal: 3, schritte: ['**10 cm**: zwischen Daumen und Zeigefinger', '**50 cm**: zwischen deinen Händen', '**1 m**: mit weit offenen Armen'], tipp: '1 cm ist so breit wie dein kleiner Finger. 1 m sind 100 cm.', e: 'Miss mit dem Meterstab nach: Wie nah warst du dran?' },
    { s: 3, gen: r => { const a = r.int(2, 6), b = r.int(2, 6), [f, z, e] = r.pick([[`Raupe Rosa ist ${a} cm lang. Ihr Bruder ist **doppelt so lang**. Stelle seine Länge ein.`, 2 * a, `${a} cm + ${a} cm = ${2 * a} cm`], [`Ein Stift war ${2 * a} cm lang. Jetzt ist er nur noch **halb so lang**. Stelle die Länge ein.`, a, `Die Hälfte von ${2 * a} cm ist ${a} cm.`], [`Eine Bohne ist ${a} cm hoch. In einer Woche wächst sie **${b} cm**. Stelle die neue Höhe ein.`, a + b, `${a} cm + ${b} cm = ${a + b} cm`], [`Ein Band ist 12 cm lang. Du schneidest **${a + b - 1} cm** ab. Wie lang ist der Rest? Stelle ein.`, 13 - a - b, `12 cm ${M} ${a + b - 1} cm = ${13 - a - b} cm`]]); return { t: 'einstellen', geraet: 'lineal', f, ziel: z, schritt: 1, tipp: 'Rechne zuerst im Kopf. Dann stellst du das Ende vom Streifen ein.', e: `${e}${e.endsWith('.') ? '' : '.'}` }; } },
  ] },
  'k2-mathe-flaechen-2': { ueben: [
    { s: 1, t: 'bewegen', f: 'Such dir einen Tisch. Zeige zuerst den **Umfang**, dann die **Fläche**!', mal: 2, schritte: ['Umfang: Fahre mit dem Finger einmal ganz außen am Rand entlang.', 'Fläche: Streiche mit der flachen Hand über die ganze Platte.'], tipp: 'Der Zaun geht außen herum. Der Rasen liegt innen.', e: 'Der Umfang ist der Weg außen herum. Die Fläche ist alles, was innen liegt.' },
  ] },
  'k2-mathe-mal-2': { ueben: [
    { s: 1, t: 'bewegen', f: 'Zähle in **Fünferschritten** bis 50. Klatsche bei jeder Zahl einmal!', mal: 10, tipp: '5, 10, 15 … Hinten steht immer 5 oder 0.', e: 'Du hast 10-mal geklatscht: 10 · 5 = 50.' },
    { s: 3, gen: r => { const z = r.sample([4, 6, 8, 12, 14, 16, 18], 4), f = r.sample([5, 15, 25, 35, 45], 3); return feld(r, 'Nur in der **Zweierreihe**: blau. Nur in der **Fünferreihe**: gelb. In **beiden** Reihen: grün.', [['nur Zweierreihe', 'blau', z], ['nur Fünferreihe', 'gelb', f], ['beide Reihen', 'grün', [10, 20]]], 'Gerade Zahl? Dann passt die Zweierreihe. 5 oder 0 am Ende? Dann passt die Fünferreihe.', '10 und 20 stehen in beiden Reihen. Auch Blau und Gelb ergeben zusammen Grün!'); } },
  ] },
  'k2-mathe-kernaufgaben-2': { ueben: [
    { s: 3, gen: r => { const [a, b] = r.sample(FARBEN, 2), q = r.sample([3, 4, 5, 6, 7, 8, 9], 4).sort((x, y) => x - y), n = r.sample([12, 15, 18, 20, 21, 24, 27, 28, 30, 32, 35, 40, 42, 45, 48, 54, 56, 63, 72], 5); return feld(r, `Ergebnisse von **Quadrataufgaben**: ${a}. Alle anderen Zahlen: ${b}.`, [['Quadrataufgabe', a, q.map(x => x * x)], ['andere Zahl', b, n]], 'Sag die Quadrataufgaben der Reihe nach auf: 3 · 3, 4 · 4, 5 · 5 …', `${q.map(x => `${x} · ${x} = ${x * x}`).join(', ')}.`); } },
  ] },
  'k2-mathe-teilen-2': { ueben: [
    { s: 3, gen: r => { const t = r.int(3, 5), fs = r.sample(FARBEN, 3), l = [0, 1, 2].map(k => r.sample(bis(2, 9), 3).map(q => q * t + k)); return feld(r, `Teile durch **${t}**. Kein Rest: ${fs[0]}. Rest 1: ${fs[1]}. Rest 2: ${fs[2]}.`, [['kein Rest', fs[0], l[0]], ['Rest 1', fs[1], l[1]], ['Rest 2', fs[2], l[2]]], `Ist es eine Zahl aus der ${{ 3: 'Dreier', 4: 'Vierer', 5: 'Fünfer' }[t]}reihe? Wenn nicht: Welche kommt kurz davor? Was bleibt übrig?`, `Ohne Rest: ${nachGroesse(l[0])}. Rest 1: ${nachGroesse(l[1])}. Rest 2: ${nachGroesse(l[2])}.`); } },
  ] },
  'k2-mathe-symmetrie-2': { ueben: [
    { s: 1, t: 'zeichnen', f: 'Zeichne einen halben Schmetterling. Die andere Hälfte malt der Spiegel!', spiegel: 2, kriterien: ['Der Schmetterling hat Flügel mit einem Muster.', 'Der Körper liegt genau auf der Symmetrieachse.'], tipp: 'Beginne in der Mitte und male den Flügel nach außen.', e: 'Beide Hälften passen genau aufeinander: Dein Schmetterling ist achsensymmetrisch.' },
    { s: 2, t: 'bewegen', f: 'Mach dich symmetrisch! Links und rechts müssen gleich sein.', mal: 3, schritte: ['Strecke beide Arme zur Seite.', 'Lege beide Hände auf die Schultern.', 'Erfinde selbst eine symmetrische Haltung.'], tipp: 'Denk dir eine Linie von der Stirn bis zum Bauch.', e: 'Die Linie in deiner Mitte ist die Symmetrieachse. Hebst du nur einen Arm, passt es nicht mehr.' },
    { s: 3, t: 'zeichnen', f: 'Zeichne eine Blüte. Jeder Strich wird rundherum gespiegelt. Welche Teile sehen gleich aus?', spiegel: 4, min: 2, kriterien: ['Die Blüte beginnt in der Mitte.', 'Ich habe mindestens zwei Farben benutzt.', 'Ich kann auf zwei gleiche Teile zeigen.'], tipp: 'Ein einziges Blütenblatt genügt. Den Rest erledigt der Spiegel.', e: 'Schneeflocken, Blüten und Kirchenfenster sind oft so gebaut.' },
  ] },
  'k2-mathe-uhr-2': { ueben: [
    { s: 1, t: 'bewegen', f: 'Sitz eine **halbe Minute** ganz still. Kommt sie dir lang vor?', dauer: 30, tipp: 'Zähle in Gedanken langsam mit. Bei 30 ist die halbe Minute etwa um.', e: 'Eine halbe Minute hat 30 Sekunden. Beim Warten wirkt sie lang, beim Spielen kurz.' },
  ] },
  'k2-mathe-geld-2': { ueben: [
    { s: 3, gen: r => { const [w, b, von, max, z] = r.pick([['Der Ball', 'soccer-ball', 11, 19, 20], ['Das Spiel', 'game-die', 21, 48, 50], ['Der Rucksack', 'backpack', 31, 48, 50], ['Das Buch', 'closed-book', 11, 18, 20]]), p = r.int(von, max), ct = r.chance(.5) ? r.pick([50, 20, 80]) : 0, d = z * 100 - p * 100 - ct; const rest = [Math.floor(d / 100) && `${Math.floor(d / 100)} €`, d % 100 && `${d % 100} ct`].filter(Boolean).join(' '); return { t: 'geld', f: `${w} kostet ${p} €${ct ? ` ${ct} ct` : ''}. Du zahlst mit ${z} €. Lege das **Rückgeld**.`, bild: b, cent: d, tipp: ct ? `Ergänze zuerst bis zum nächsten vollen Euro, dann bis ${z} €.` : `Ergänze von ${p} bis ${z}.`, e: ct ? `Von ${p} € ${ct} ct bis ${p + 1} € fehlen ${100 - ct} ct${p + 1 < z ? `, dann noch ${z - p - 1} €` : ''}. Du bekommst ${rest} zurück.` : `${z} ${M} ${p} = ${z - p}. Du bekommst ${rest} zurück.` }; } },
  ] },
  'k2-mathe-koerper-2': { ueben: [
    { s: 3, gen: r => { const k = r.sample(KOERPER, 3), p = r.sample(Object.keys(PLATZ), 3); return { t: 'hinstellen', ort: 'regal', f: k.map((x, i) => `${PLATZ[p[i]]}: ${x[1]}.`).join(' '), stell: k.map((x, i) => [x[0], p[i]]), tipp: 'Nimm jedes Ding in Gedanken in die Hand. Spürst du Ecken und Kanten?', e: k.map(x => x[2]).join(' ') }; } },
  ] },
  'k2-mathe-daten-2': { ueben: [
    { s: 2, t: 'zeichnen', f: 'Zeichne ein Schaubild mit drei Säulen: **5** Kinder mögen Äpfel, **3** Birnen, **6** Kirschen.', farben: ['rot', 'gelb', 'grün', 'schwarz', 'blau'], min: 4, kriterien: ['Es sind drei Säulen nebeneinander.', 'Die Säule für Kirschen ist die höchste.', 'Die Säule für Äpfel ist nur wenig niedriger.', 'Alle Säulen beginnen auf derselben Linie.'], tipp: 'Zeichne zuerst unten eine gerade Linie. Darauf stehen alle Säulen.', e: 'Kirschen 6, Äpfel 5, Birnen 3: Dein Schaubild zeigt das auf einen Blick.' },
    { s: 3, gen: r => { const [a, b] = r.sample(FARBEN, 2), ja = r.sample(bis(3, 11), 3), nein = r.sample([13, 14, 15, 16, 18, 20], 3); return feld(r, `Du wirfst zwei Würfel und zählst die Augen zusammen. Möglich: **${a}**. Unmöglich: **${b}**.`, [['möglich', a, [2, 12, ...ja]], ['unmöglich', b, [1, ...nein]]], 'Was ist die kleinste Zahl mit zwei Würfeln? Und was die größte?', 'Am wenigsten sind 1 + 1 = 2, am meisten 6 + 6 = 12. Alles dazwischen ist möglich.'); } },
  ] },
  'k2-mathe-sach-2': { ueben: [
    { s: 2, t: 'zeichnen', f: 'Ein Band ist **60 cm** lang. **20 cm** werden abgeschnitten. Zeichne eine Skizze dazu.', farben: ['schwarz', 'rot', 'blau'], min: 2, kriterien: ['Das ganze Band ist ein langer Balken.', 'Der abgeschnittene Teil ist das kleinere Stück.', 'Man sieht, was gesucht ist: der Rest.'], tipp: 'Zeichne zuerst das ganze Band. Teile dann ein Stück davon ab.', e: `60 ${M} 20 = 40. Der Rest ist 40 cm lang. Das ist doppelt so lang wie das abgeschnittene Stück.` },
    { s: 3, gen: r => { const n = r.int(2, 5), k = r.pick([2, 5]), e = r.int(k + 1, k + 4), [w, b] = r.pick([['Schwimmbad', 'person-swimming'], ['Zirkus', 'circus-tent'], ['Kino', 'clapper-board']]); return { t: 'geld', f: `${w}: Kinder zahlen ${k} €, Erwachsene ${e} €. Oma geht mit **${n} Kindern** hin. Lege genau das Geld für alle.`, bild: b, cent: (n * k + e) * 100, tipp: 'Rechne zuerst die Kinder aus. Vergiss Oma nicht!', e: `${n} · ${k} € = ${n * k} €. Mit Oma: ${n * k} € + ${e} € = ${n * k + e} €.` }; } },
  ] },
};
