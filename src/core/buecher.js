// Fibel und Mathebuch der Klasse. Nur Titel, die im amtlichen Verzeichnis der zugelassenen Lernmittel stehen.
// Quelle: Bayerisches Kultusministerium, „LehrplanPLUS Grundschule“, Stand 09.07.2026 (https://www.km.bayern.de/download/4-26-07/01_Grundschule.pdf), nachgelesen am 23.12.2026.
// Aus dem Verzeichnis stammen: Titel, Verlag, Buchstaben und Themen je Heft. Welches Kapitel zu welchem Heft gehört, haben wir selbst zugeordnet.
// Bei allen anderen Büchern nennt das Verzeichnis keine Reihenfolge. Dann gibt es hier bewusst keine.
export const VERZEICHNIS = { stand: '09.07.2026', adresse: 'https://www.km.bayern.de/download/4-26-07/01_Grundschule.pdf' };

/** Fibeln der 1. Klasse: {id, t: Titel, v: Verlag, hefte?: [[Buchstaben je Heft]]} */
export const FIBELN = [
  { id: 'abc', t: 'ABC der Tiere 1', v: 'Mildenberger' }, { id: 'bausteine', t: 'Bausteine 1, Fibel', v: 'Westermann' }, { id: 'auer', t: 'Die Auer Fibel', v: 'Klett' },
  { id: 'schwester', t: 'Einsterns Schwester 1', v: 'Cornelsen', hefte: ['L O A M I S T', 'E N D U P K', 'B F Ei R H W', 'G Au Sch ie Z Eu Ch', 'Sp St Ä Ö Ü ng Äu V J', 'nk ß X Y C ck Qu'].map(x => x.split(' ')) },
  { id: 'frohes', t: 'Frohes Lernen 1, Fibel', v: 'Klett' }, { id: 'jojo', t: 'Jo-Jo Fibel', v: 'Cornelsen' }, { id: 'karibu', t: 'Karibu 1, Fibel', v: 'Westermann' }, { id: 'mimi', t: 'Mimi, die Lesemaus', v: 'Cornelsen' }, { id: 'piri', t: 'Piri 1, Fibel', v: 'Klett' },
];

const M = (k, l) => l.map(x => `k${k}-mathe-${x}`); const H = (k, l) => l.map(([n, t, ...x]) => ({ n, t, kap: M(k, x) }));
/** Mathebücher, zugelassen für alle vier Klassen. hefte je Klasse: [{n: Heftnummer, t: Thema laut Verzeichnis, kap: unsere Kapitel dazu}]. nebeneinander: Hefte nach Themen geteilt, nicht nacheinander. */
export const MATHEBUECHER = [
  { id: 'mathebuch', t: 'Das Mathebuch', v: 'Mildenberger' }, { id: 'zahlenbuch', t: 'Das Zahlenbuch', v: 'Klett' }, { id: 'denken', t: 'Denken und Rechnen', v: 'Westermann' },
  { id: 'einstern', t: 'Einstern', v: 'Cornelsen', hefte: {
    1: H(1, [[1, 'Grunderfahrungen', 'zahlen-6', 'lage'], [2, 'Rechnen bis 10, Linien und Muster zeichnen', 'zahlen-10', 'zerlegen', 'plus-10', 'minus-10', 'formen'], [3, 'Die Zahlen bis 20, Verdoppeln und Halbieren, Verwandte Aufgaben', 'zahlen-20'], [4, 'Rechnen bis 20, Zehnerzahlen bis 100', 'plusminus-20', 'plus-uebergang', 'minus-uebergang'], [5, 'Geld und Zeit, Daten und Zufall, Raum und Form', 'geld-1', 'uhr-1', 'koerper-1', 'daten-1']]),
    2: H(2, [[2, 'Plus- und Minusaufgaben mit Einern, Sachsituationen, Kalender', 'plusminus-100'], [3, 'Plus- und Minusaufgaben, Sachsituationen, Flächenformen', 'plusminus-100b', 'flaechen-2'], [4, 'Mal- und Geteiltaufgaben, Sachsituationen, Körperformen', 'mal-2', 'kernaufgaben-2', 'teilen-2', 'koerper-2'], [5, 'Geld, Zeit, Längen, Sachsituationen, Daten und Zufall', 'geld-2', 'uhr-2', 'laengen-2', 'sach-2', 'daten-2']]),
    3: H(3, [[1, 'Die Zahlen bis 1 000, Achsensymmetrie', 'zahlen-1000', 'symmetrie-3'], [2, 'Addition und Subtraktion bis 1 000, Flächenformen', 'halbschriftlich-3'], [3, 'Schriftliche Addition, Zeit', 'plus-schriftlich-3', 'zeit-3'], [4, 'Schriftliche Subtraktion, Geld', 'minus-schriftlich-3', 'geld-3'], [5, 'Multiplikation und Division, Gewicht', 'malgeteilt-3', 'gewichte-3'], [6, 'Längen, Körperformen, Daten und Zufall', 'laengen-3', 'koerper-3', 'daten-3']]),
    4: H(4, [[1, 'Die Zahlen bis 1 000 000', 'million', 'runden-4'], [2, 'Addition und Subtraktion bis 1 000 000, Hohlmaße', 'plusminus-4', 'groessen-4'], [3, 'Multiplikation und Division bis 1 000 000, Geodreieck, Symmetrie', 'zirkel-4'], [4, 'Schriftliche Multiplikation, Daten und Zufall, Zirkel', 'mal-einstellig-4', 'mal-zweistellig-4', 'zufall-4'], [5, 'Schriftliche Division, Maßstab, Körper', 'division-4', 'rest-4', 'massstab-4', 'rauminhalt-4'], [6, 'Projekte, Rätsel und Knobelaufgaben', 'sach-4']]) } },
  { id: 'flex', t: 'Flex und Flo', v: 'Westermann', nebeneinander: true, hefte: {
    1: H(1, [['', 'Plus und Minus bis 10', 'zahlen-6', 'zahlen-10', 'zerlegen', 'plus-10', 'minus-10'], ['', 'Plus und Minus bis 20', 'zahlen-20', 'plusminus-20', 'plus-uebergang', 'minus-uebergang'], ['', 'Raum und Form', 'lage', 'formen', 'koerper-1'], ['', 'Größen und Messen, Daten und Zufall', 'geld-1', 'uhr-1', 'daten-1']]),
    2: H(2, [['', 'Plus und Minus bis 100', 'zahlen-100', 'plusminus-100', 'plusminus-100b'], ['', 'Mal und Geteilt', 'mal-2', 'kernaufgaben-2', 'teilen-2'], ['', 'Raum und Form', 'flaechen-2', 'symmetrie-2', 'koerper-2'], ['', 'Größen und Messen, Daten und Zufall', 'laengen-2', 'uhr-2', 'geld-2', 'daten-2']]),
    3: H(3, [['', 'Addieren und Subtrahieren', 'zahlen-1000', 'halbschriftlich-3', 'plus-schriftlich-3', 'minus-schriftlich-3'], ['', 'Multiplizieren und Dividieren', 'einmaleins-3', 'teilen-3', 'malgeteilt-3'], ['', 'Raum und Form', 'symmetrie-3', 'koerper-3'], ['', 'Größen und Messen, Daten und Zufall', 'laengen-3', 'geld-3', 'gewichte-3', 'zeit-3', 'daten-3']]),
    4: H(4, [['', 'Addieren und Subtrahieren', 'million', 'runden-4', 'plusminus-4'], ['', 'Multiplizieren und Dividieren', 'mal-einstellig-4', 'mal-zweistellig-4', 'division-4', 'rest-4'], ['', 'Raum und Form', 'massstab-4', 'zirkel-4', 'rauminhalt-4'], ['', 'Größen und Messen, Daten und Zufall', 'groessen-4', 'zufall-4']]) } },
  { id: 'fredo', t: 'Fredo', v: 'Cornelsen' }, { id: 'meinmathebuch', t: 'Mein Mathebuch', v: 'Cornelsen' }, { id: 'nussknacker', t: 'Nussknacker', v: 'Klett' }, { id: 'welt', t: 'Welt der Zahl', v: 'Westermann' }, { id: 'zahlenzauber', t: 'Zahlenzauber', v: 'Cornelsen' },
];
export const buchVon = (kind, art) => (art === 'fibel' ? FIBELN : MATHEBUECHER).find(b => b.id === kind.buch?.[art]) || null;
/** Hefte des eingetragenen Mathebuchs für diese Klasse oder null */
export const mathehefte = (kind, k) => buchVon(kind, 'mathe')?.hefte?.[k] || null;

/** Was gilt nach dem Buch der Klasse, wenn dieses Kapitel dran ist? {schon: hatten wir schon, bereich: Kapitel, über die das Buch etwas sagt} oder null, wenn das Buch dazu nichts hergibt. */
export function nachBuch(kind, kapId) {
  const k = +kapId[1], b = buchVon(kind, 'mathe'), h = mathehefte(kind, k); const i = h ? h.findIndex(x => x.kap.includes(kapId)) : -1; if (i < 0) return null;
  const vorher = h[i].kap.slice(0, h[i].kap.indexOf(kapId));
  return b.nebeneinander ? { schon: vorher, bereich: h[i].kap } : { schon: [...h.slice(0, i).flatMap(x => x.kap), ...vorher], bereich: h.flatMap(x => x.kap) };
}
