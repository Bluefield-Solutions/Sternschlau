// Kurzschreibweise für HSU-Aufgaben. U.* = Üben (erste Zahl: Stufe), P.* = Probe (erste Zahl: Punkte).
const bau = feld => {
  const k = (n, t, f, o, e, tipp, x) => ({ t, f, [feld]: n, ...o, ...(e ? { e } : {}), ...(tipp ? { tipp } : {}), ...(x || {}) });
  return {
    /** Auswahl, erste Antwort richtig */ w: (n, f, a, e, tipp, x) => k(n, 'wahl', f, { a }, e, tipp, x),
    /** mehrere richtig */ m: (n, f, r, falsch, e, tipp, x) => k(n, 'mehrfach', f, { r, x: falsch }, e, tipp, x),
    /** erst wahre, dann unwahre Aussagen */ wf: (n, f, ja, nein, e, tipp, x) => k(n, 'wahrfalsch', f, { aussagen: [...ja.map(s => [s, true]), ...nein.map(s => [s, false])] }, e, tipp, x),
    /** tippen */ e: (n, f, r, e, tipp, x) => k(n, 'eingabe', f, { r }, e, tipp, x),
    /** Zahl tippen */ z: (n, f, r, e, tipp, x) => k(n, 'eingabe', f, { r: [].concat(r).map(String), num: true }, e, tipp, x),
    /** Lücken; w = Ablenker oder null (selbst tippen) */ l: (n, f, text, w, e, tipp, x) => k(n, 'luecke', f, w ? { text, w } : { text }, e, tipp, x),
    p: (n, f, paare, e, tipp, x) => k(n, 'paare', f, { paare }, e, tipp, x),
    o: (n, f, reihe, e, tipp, x) => k(n, 'ordnen', f, { reihe }, e, tipp, x),
    s: (n, f, gruppen, e, tipp, x) => k(n, 'sortieren', f, { gruppen }, e, tipp, x),
    mk: (n, f, text, e, tipp, x) => k(n, 'markieren', f, { text }, e, tipp, x),
    /** Sachbild beschriften */ b: (n, grafik, teile, f, e, tipp, x) => k(n, 'beschriften', f, { grafik, teile }, e, tipp, x),
    sch: (n, f, min, hilfen, kriterien, muster, x) => k(n, 'schreiben', f, { min, hilfen, kriterien, muster }, '', '', x),
  };
};
export const U = bau('s'), P = bau('p');
/** Sachbild mit Pfeil auf ein Teil */
export const G = (id, zeig) => ({ vis: { v: 'grafik', id, ...(zeig ? { zeig } : {}) } });
export const T = { tippen: true };

/* Q.* = kurze Verständnisfrage zwischen den Lernkarten, gleiche Schreibweise wie U.*, aber ohne Stufe: Q.w('Frage', ['richtig', 'falsch'], 'Erklärung') */
export const Q = Object.fromEntries(Object.entries(U).map(([n, fn]) => [n, (...a) => { const { s, ...item } = fn(0, ...a); return { t: 'frage', item }; }]));

/* V.* = Zufallsaufgaben für ueben aus einer geprüften Faktentabelle (erste Zahl: Stufe). e und tipp sind Text oder Funktion der gezogenen Zeile(n). */
const wert = (x, ...a) => (typeof x === 'function' ? x(...a) : x);
const ganz = (s, o, e, tipp, x) => ({ ...o, ...(e ? { e } : {}), ...(tipp ? { tipp } : {}), ...(x || {}) });
/** n Zeilen, in denen sich weder links noch rechts etwas wiederholt */
const ungleich = (r, tab, n) => { const o = []; for (const z of r.shuffle(tab)) if (o.length < n && !o.some(y => y[0] === z[0] || String(y[1]) === String(z[1]))) o.push(z); return o; };
/** n Teile einer Liste, Reihenfolge bleibt */
const auszug = (r, l, n) => { const i = new Set(r.sample(l.map((_, j) => j), Math.min(n, l.length))); return l.filter((_, j) => i.has(j)); };
export const V = {
  /** Zuordnen: n Paare aus der Tabelle [[links, rechts], …] */
  p: (s, f, tab, n, e, tipp, x) => ({ s, gen: r => { const l = ungleich(r, tab, n); return ganz(s, { t: 'paare', f, paare: l.map(z => [z[0], z[1]]) }, wert(e, l), wert(tipp, l), x); } }),
  /** Sortieren: je Gruppe n Begriffe aus { Gruppe: [viele Begriffe] } */
  s: (s, f, gruppen, n, e, tipp, x) => ({ s, gen: r => ganz(s, { t: 'sortieren', f, gruppen: Object.fromEntries(Object.entries(gruppen).map(([g, l]) => [g, r.sample(l, n)])) }, wert(e), wert(tipp), x) }),
  /** Richtig oder falsch: 2 oder 3 wahre Sätze, 2 falsche [[falscher Satz, Richtigstellung], …] */
  wf: (s, f, ja, nein, tipp, x) => ({ s, gen: r => { const w = r.sample(ja, r.int(2, 3)), u = r.sample(nein, 2); return ganz(s, { t: 'wahrfalsch', f, aussagen: r.shuffle([...w.map(a => [a, true]), ...u.map(a => [a[0], false])]) }, u.map(a => a[1]).join(' '), tipp, x); } }),
  /** Auswahl aus einer Tabelle [[Gegenstand, Antwort, …], …]: f(Gegenstand), die falschen Antworten stammen aus den anderen Zeilen */
  q: (s, f, tab, n, e, tipp, x) => ({ s, gen: r => { const z = r.pick(tab); const falsch = r.shuffle([...new Set(tab.map(y => y[1]))].filter(a => a !== z[1])).slice(0, n - 1); return ganz(s, { t: 'wahl', f: wert(f, z[0], z), a: [z[1], ...falsch] }, wert(e, ...z), wert(tipp, ...z), wert(x, ...z)); } }),
  /** Tippen aus einer Tabelle [[Gegenstand, 'Antwort' oder ['Antwort', 'Variante'], …], …] */
  e: (s, f, tab, e, tipp, x) => ({ s, gen: r => { const z = r.pick(tab); return ganz(s, { t: 'eingabe', f: wert(f, z[0], z), r: [].concat(z[1]) }, wert(e, ...z), wert(tipp, ...z), wert(x, ...z)); } }),
  /** eine von vielen Auswahlfragen [[Frage, [richtig, falsch, …], Erklärung, Tipp], …] */
  w: (s, liste, x) => ({ s, gen: r => { const [f, a, e, tipp] = r.pick(liste); return ganz(s, { t: 'wahl', f, a }, e, tipp, x); } }),
  /** einer von vielen Lückentexten [[Text, Ablenker oder null, Erklärung, Tipp], …] */
  l: (s, f, liste, x) => ({ s, gen: r => { const [text, w, e, tipp] = r.pick(liste); return ganz(s, { t: 'luecke', f, text, ...(w ? { w } : {}) }, e, tipp, x); } }),
  /** Ordnen: n Stationen aus einer langen Reihe */
  o: (s, f, reihe, n, e, tipp, x) => ({ s, gen: r => ganz(s, { t: 'ordnen', f, reihe: auszug(r, reihe, n) }, wert(e), wert(tipp), x) }),
  /** eine von vielen Reihen [[Frage, [Reihe], Erklärung, Tipp], …] */
  os: (s, liste, x) => ({ s, gen: r => { const [f, reihe, e, tipp] = r.pick(liste); return ganz(s, { t: 'ordnen', f, reihe }, e, tipp, x); } }),
  /** Ankreuzen: 3 richtige und 2 falsche aus zwei langen Listen */
  m: (s, f, r1, x1, e, tipp, x) => ({ s, gen: r => ganz(s, { t: 'mehrfach', f, r: r.sample(r1, 3), x: r.sample(x1, 2) }, wert(e), wert(tipp), x) }),
  /** Sachbild beschriften, jedes Mal mit anderen n Teilen */
  b: (s, grafik, teile, n, f, e, tipp, x) => ({ s, gen: r => ganz(s, { t: 'beschriften', f, grafik, teile: r.sample(teile, n) }, wert(e), wert(tipp), x) }),
};
