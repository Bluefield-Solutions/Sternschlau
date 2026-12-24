// Zufallshelfer mit festem Startwert, damit Proben und Fehlerkiste reproduzierbar sind.
export function zufall(seed = (Math.random() * 2 ** 31) | 0) {
  let s = seed | 0 || 1;
  const n = () => {
    s |= 0; s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = {
    n,
    int: (a, b) => a + Math.floor(n() * (b - a + 1)),
    pick: l => l[Math.floor(n() * l.length)],
    chance: p => n() < p,
    shuffle: l => {
      const k = [...l];
      for (let i = k.length - 1; i > 0; i--) { const j = Math.floor(n() * (i + 1)); [k[i], k[j]] = [k[j], k[i]]; }
      return k;
    },
    sample: (l, m) => r.shuffle(l).slice(0, m),
  };
  return r;
}
/** Würfelaufgaben ziehen aus einer festen Zahl von Fassungen, damit es zu jeder eine eingesprochene Aufnahme gibt (tools/stimme). Alte Startwerte aus gespeicherten Proben gelten weiter. */
export const FASSUNGEN = 12;
export const saatFuer = i => 1000 + (Math.abs(i | 0) % FASSUNGEN) * 77;
/** Eine andere Fassung derselben Aufgabe, z. B. für die Wiederholung nach einem Fehler */
export const andereSaat = s => { const i = (s - 1000) / 77; return saatFuer(Number.isInteger(i) && i >= 0 && i < FASSUNGEN ? i + 5 : s); };
export function hash(text) {
  let h = 2166136261;
  for (const c of String(text)) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return h >>> 0;
}
