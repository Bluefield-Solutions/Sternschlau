// Bausteine für Zufallsaufgaben aus den Faktentabellen der Kapitel Musik, Kunst, Werken und Gestalten, Sport.
// Jede Funktion bekommt eine Tabelle und liefert ein gen: r => Aufgabe. Wichtig: Zeilen einer Tabelle dürfen nicht aufeinander passen.
const mitTipp = tipp => (tipp ? { tipp } : {});
const ohne = x => x.replace(/\.$/, '');
const setz = (f, x) => (typeof f === 'function' ? f(x) : f.replace('%', x));

/** Fragekarten: [Frage, richtige Antwort, [falsche …], Erklärung, Tipp?, weitere Felder?] */
export const gFrage = T => r => { const [f, a, x, e, tipp, mehr] = r.pick(T); return { t: 'wahl', f, a: [a, ...x], e, ...mitTipp(tipp), ...mehr }; };

/** Begriffstabelle: [Begriff, Beschreibung, Erklärung?]. Beschreibung lesen, Begriff wählen. % steht für die Beschreibung. */
export const gBegriff = (T, f, { n = 3, tipp } = {}) => r => { const l = r.sample(T, n), x = l[0]; return { t: 'wahl', f: setz(f, x[1]), a: l.map(y => y[0]), ...mitTipp(tipp), e: x[2] || `**${x[0]}**: ${x[1]}` }; };

/** Umgekehrt: Begriff lesen, Beschreibung wählen. % steht für den Begriff. */
export const gWasIst = (T, f, { n = 3, tipp } = {}) => r => { const l = r.sample(T, n), x = l[0]; return { t: 'wahl', f: setz(f, x[0]), a: l.map(y => y[1]), ...mitTipp(tipp), e: x[2] || `**${x[0]}**: ${x[1]}` }; };

/** Vier (oder n) Zeilen der Begriffstabelle verbinden */
export const gPaare = (T, f, { n = 4, tipp } = {}) => r => { const l = r.sample(T, n); return { t: 'paare', f, paare: l.map(y => [y[0], y[1]]), ...mitTipp(tipp) }; };

/** Aussagen: [Satz, stimmt?, Richtigstellung für falsche Sätze]. Immer gemischt, mindestens ein richtiger und ein falscher Satz. */
export const gStimmt = (T, { n = 4, f = 'Stimmt das?', tipp } = {}) => r => {
  const ja = T.filter(x => x[1]), nein = T.filter(x => !x[1]), k = Math.min(nein.length, r.int(1, n - 1)), falsch = r.sample(nein, k), l = [...r.sample(ja, n - k), ...falsch];
  return { t: 'wahrfalsch', f, aussagen: l.map(x => [x[0], x[1]]), ...mitTipp(tipp), e: falsch.map(x => x[2]).join(' ') };
};

/** Sortieren mit wechselnden Karten: { Gruppe: [viele Karten] }, je Gruppe n Karten */
export const gSort = (G, f, { n = 3, tipp, e } = {}) => r => ({ t: 'sortieren', f, gruppen: Object.fromEntries(Object.entries(G).map(([g, l]) => [g, r.sample(l, Math.min(n, l.length))])), ...mitTipp(tipp), ...(e ? { e } : {}) });

/** Aus einer langen, eindeutigen Reihenfolge n Schritte ziehen und ordnen lassen */
export const gOrdne = (REIHE, f, { n = 4, tipp, e } = {}) => r => { const idx = r.sample(REIHE.map((_, i) => i), n).sort((a, b) => a - b); return { t: 'ordnen', f, reihe: idx.map(i => REIHE[i]), ...mitTipp(tipp), ...(e ? { e } : {}) }; };

/** Nachbarschritt: Was kommt direkt nach (oder vor) diesem Schritt? */
export const gNachbar = (REIHE, f, { tipp } = {}) => r => {
  const i = r.int(0, REIHE.length - 1), nach = i === 0 || (i < REIHE.length - 1 && r.chance(.6)), j = nach ? i + 1 : i - 1;
  return { t: 'wahl', f: `${f}\nWas kommt direkt **${nach ? 'nach' : 'vor'}** „${ohne(REIHE[i])}“?`, a: [REIHE[j], ...r.sample(REIHE.filter((_, k) => k !== i && k !== j), 2)], ...mitTipp(tipp), e: `Erst „${ohne(REIHE[Math.min(i, j)])}“, dann „${ohne(REIHE[Math.max(i, j)])}“.` };
};

/** Wort schreiben: [[erlaubte Schreibweisen], Rätsel, Erklärung?] */
export const gSchreib = (T, f = 'Rätsel: % Schreibe das Wort.', { tipp } = {}) => r => { const [w, x, e] = r.pick(T); return { t: 'eingabe', f: setz(f, x), r: w, ...mitTipp(tipp), e: e || `Gesucht ist **${w[0]}**.` }; };
