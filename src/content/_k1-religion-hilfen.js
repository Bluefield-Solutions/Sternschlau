// Bausteine für Zufallsaufgaben in Religion und Ethik (alle Klassen). Jede Aufgabe entsteht aus einer geprüften Tabelle des Kapitels.
const mit = (o, tipp, e) => ({ ...o, ...(tipp ? { tipp } : {}), ...(e ? { e } : {}) });
const zahl = l => l.every(x => /^\d+$/.test(x));

/** Aussage → Antwort aus der Liste N. L: [[Aussage, Nummer in N, eigene Erklärung?], …]; e: eine Erklärung für alle oder eine je Antwort. */
export const zu = (N, L, { f = '{x}', n = 3, tipp, e } = {}) => r => { const [x, i, ee] = r.pick(L); return mit({ t: 'wahl', f: f.replace('{x}', () => x), a: [N[i], ...r.sample(N.filter((_, j) => j !== i), n - 1)] }, tipp, ee || (Array.isArray(e) ? e[i] : e)); };

/** Einzelfragen: [[Frage, richtig, [falsch, falsch], Tipp, Erklärung], …]. */
export const was = (L, { n = 3 } = {}) => r => { const [f, a, x, tipp, e] = r.pick(L); return mit({ t: 'wahl', f, a: [a, ...r.sample(x, n - 1)] }, tipp, e); };

/** Wahr oder falsch: [[wahrer Satz, falscher Satz, Richtigstellung], …]. Die Erklärung stellt genau die falschen Sätze richtig. */
export const stimmt = (L, { f = 'Was stimmt?', n = 3, tipp } = {}) => r => {
  const Z = r.sample(L, n); const w = Z.map(() => r.chance(.5)); if (w.every(Boolean) || !w.some(Boolean)) { const i = r.int(0, n - 1); w[i] = !w[i]; }
  return mit({ t: 'wahrfalsch', f, aussagen: Z.map((z, i) => [z[w[i] ? 0 : 1], w[i]]) }, tipp, Z.filter((_, i) => !w[i]).map(z => z[2]).join(' '));
};

/** Reihenfolge: n Ereignisse aus der vollständigen, geordneten Liste. */
export const reihe = (L, { f, n = 4, tipp, e }) => r => mit({ t: 'ordnen', f, reihe: r.sample(L.map((_, i) => i), n).sort((a, b) => a - b).map(i => L[i]) }, tipp, e);

/** Paare: n Zeilen, links und rechts nie doppelt. */
export const paar = (L, { f, n = 4, tipp, e }) => r => { const p = []; for (const z of r.shuffle(L)) if (p.length < n && !p.some(y => y[0] === z[0] || y[1] === z[1])) p.push(z); return mit({ t: 'paare', f, paare: p }, tipp, e); };

/** Sortieren: je Gruppe eine zufällige Auswahl. */
export const gruppe = (G, { f, je = 3, tipp, e }) => r => mit({ t: 'sortieren', f, gruppen: Object.fromEntries(Object.entries(G).map(([k, v]) => [k, r.sample(v, je)])) }, tipp, e);

/** Kreuze alle an: 2 bis 3 richtige und nx falsche. */
export const viele = (R, X, { f, nx = 2, tipp, e }) => r => mit({ t: 'mehrfach', f, r: r.sample(R, r.int(2, Math.min(3, R.length))), x: r.sample(X, nx) }, tipp, e);

/** Selbst schreiben: [[Frage, [erlaubte Antworten], Tipp, Erklärung], …]. */
export const schreib = L => r => { const [f, a, tipp, e] = r.pick(L); return mit({ t: 'eingabe', f, r: a, ...(zahl(a) ? { num: true } : {}) }, tipp, e); };
