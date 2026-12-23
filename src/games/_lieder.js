// Klangzauber: zehn gemeinfreie Kinderlieder in kurzen Teilen, dazu die Musikanten (je ein Begleitinstrument) und die Rechnung für das ganze Lied.
import { setze } from '../core/orchester.js';

/** Blumen der Tonleiter: Taste → [MIDI, Farbe, Name]. G = tiefes g, C = hohes c. */
export const TON = { G: [67, '#3f7fe0', 'g'], c: [72, '#ff6b5e', 'c'], d: [74, '#ffa03c', 'd'], e: [76, '#ffdb4d', 'e'], f: [77, '#79d86f', 'f'], g: [79, '#4fc0ee', 'g'], a: [81, '#b58af5', 'a'], h: [83, '#ff8fd0', 'h'], C: [84, '#ff8478', 'c'] };

/** Musikanten: Bild des Instruments und seine Spur in der Begleitung (abhängig von der Taktart). */
export const MUSIKANTEN = {
  gitarre: { bild: 'guitar', name: 'Gitarre', probe: ['zupf', [60, 64, 67]], spur: t => [['zupf', 'akk', { p: t === 3 ? '..x.x.' : t === 2 ? '..x.' : '..x...x.', mitte: 64, laut: .3, pan: -.3 }]] },
  bass: { bild: 'kontrabass', name: 'Kontrabass', probe: ['cellozupf', [36, 43, 48]], spur: t => [['cellozupf', 'bass', { p: t === 3 ? 'R.....' : t === 2 ? 'R...' : 'R...5...', von: 36, laut: .62 }]] },
  rassel: { bild: 'maracas', name: 'Rassel', probe: ['*rassel', [0, 0, 0]], spur: t => [['rassel', 'schlag', { p: t === 3 ? 'o.x.x.' : t === 2 ? 'o.x.' : 'o.x.o.xo', laut: .3, pan: .35 }]] },
  floete: { bild: 'flute', name: 'Flöte', probe: ['querfloete', [72, 76, 79]], spur: () => [['querfloete', 'unter', { laut: .26, pan: .3 }]] },
  geige: { bild: 'violin', name: 'Geige', probe: ['streicher', [67, 72, 76]], spur: () => [['streicher', 'flaeche', { mitte: 66, laut: .24, pan: -.2 }]] },
  horn: { bild: 'postal-horn', name: 'Horn', probe: ['horn', [55, 60, 64]], spur: () => [['horn', 'flaeche', { mitte: 57, laut: .2, pan: .2 }]] },
  trommel: { bild: 'long-drum', name: 'Trommel', probe: ['*trommel-leise', [0, 0, 0]], spur: t => [['grosse-trommel', 'schlag', { p: t === 3 ? 'x.....' : t === 2 ? 'x...' : 'x...o...', laut: .34 }], ['trommel-leise', 'schlag', { p: t === 3 ? '..o.o.' : t === 2 ? '..o.' : '..o...oo', laut: .24, pan: .1 }]] },
  glocke: { bild: 'bell', name: 'Glöckchen', probe: ['glocken', [84, 88, 91]], spur: t => [['glocken', 'arp', { p: t === 3 ? '. . 2 . 3 .' : t === 2 ? '. 2 . 3' : '. . 2 . . . 3 .', von: 79, laut: .13, pan: .4 }], ['schellen', 'schlag', { p: t === 3 ? '..o.o.' : t === 2 ? '..o.' : '..o...o.', laut: .16, pan: -.35 }]] },
  klavier: { bild: 'musical-keyboard', name: 'Klavier', probe: ['klavier', [60, 64, 67]], spur: t => [['klavier', 'arp', { p: t === 3 ? '0 2 3 4 3 2' : t === 2 ? '0 2 3 2' : '0 2 3 2 4 2 3 2', von: 48, laut: .26, pan: -.15 }]] }
};

/**
 * Lied: seg = Melodiestücke „ton länge“ in Schlägen, form = Reihenfolge im ganzen Lied, teile = was das Kind nacheinander lernt (Stücke mit Leerzeichen verbunden).
 * „Q>R“ = das Tier spielt Q vor, das Kind antwortet mit R. „*…“ = nur Rhythmus (Schelle). auf = Schläge vor dem ersten Ton (Auftakt).
 */
export const LIEDER = [
  { titel: 'Kuckuck, Kuckuck', bild: 'bird', idee: '', sag: 'Hör zu, dann spielst du es nach!', takt: 3, bpm: 126, akk: 'C | C | G7 | C | G7 | G7 | C | C | C | C | G7 | C',
    seg: { A: 'g1 e2 g1 e2', B: 'd1 c1 d1 c3', C: 'd1 d1 e1 f2 d1', D: 'e1 e1 f1 g2 e1', E: 'f1 e1 d1 c3' }, form: 'A B C D A E', leicht: ['A', 'B', 'C', 'D', 'E'], schwer: ['A', 'B', 'C', 'D', 'A E'], wer: ['gitarre', 'bass', 'floete', 'rassel', 'geige'] },
  { titel: 'Bruder Jakob', bild: 'bell', idee: 'kanon', sag: 'Im Kanon singt ein Tier hinterher!', takt: 4, bpm: 118, akk: 'C | C | C | C | C | C | C G7 C C | C G7 C C',
    seg: { A: 'c1 d1 e1 c1', B: 'e1 f1 g2', C: 'g.5 a.5 g.5 f.5 e1 c1', D: 'c1 G1 c2' }, form: 'A A B B C C D D', leicht: ['A', 'B', 'A B', 'C'], schwer: ['A B', 'C', 'D', 'A B C'], wer: ['bass', 'glocke', 'gitarre', 'horn'] },
  { titel: 'Hänschen klein', bild: 'frog', idee: 'luecke', sag: 'Der Frosch verschluckt den letzten Ton!', takt: 4, bpm: 126, akk: 'C | G7 | C | C | C | G7 | C G7 | C', akkS: 'C | G7 | C | C | C | G7 | C G7 | C | G7 | G7 | C | C | C | G7 | C G7 | C',
    seg: { A: 'g1 e1 e2', B: 'f1 d1 d2', C: 'c1 d1 e1 f1 g1 g1 g2', D: 'c1 e1 g1 g1 c4', M: 'd1 d1 d1 d1 d1 e1 f2', N: 'e1 e1 e1 e1 e1 f1 g2' }, form: 'A B C A B D', formS: 'A B C A B D M N A B D', leicht: ['A', 'B', 'C', 'A B', 'D'], schwer: ['A B', 'C', 'D', 'M', 'N'], wer: ['gitarre', 'bass', 'trommel', 'floete', 'geige'] },
  { titel: 'Summ, summ, summ', bild: 'honeybee', idee: 'halten', sag: 'Lange Töne: Bleib mit dem Finger drauf!', takt: 4, bpm: 104, akk: 'C | G7 C | C G7 | C G7 | C | G7 C',
    seg: { A: 'g1 f1 e2', B: 'd.5 e.5 f.5 d.5 c2', X: 'e.5 f.5 g.5 e.5', Y: 'd.5 e.5 f.5 d.5' }, form: 'A B X Y X Y A B', leicht: ['A', 'B', 'X', 'Y', 'A B'], schwer: ['A', 'B', 'X Y', 'A B'], wer: ['geige', 'gitarre', 'bass', 'floete', 'glocke'] },
  { titel: 'Alle meine Entchen', bild: 'duck', idee: 'wischen', sag: 'Wisch mit dem Finger über die Blumen!', takt: 4, bpm: 126, akk: 'C | C | F | C | F | C | G7 | C | G7 | C',
    seg: { A: 'c1 d1 e1 f1 g2 g2', B: 'a1 a1 a1 a1 g4', C: 'f1 f1 f1 f1 e2 e2', D: 'd1 d1 d1 d1 c4' }, form: 'A B B C D', leicht: ['A', 'B', 'C', 'D'], schwer: ['A', 'B', 'C', 'D', 'A B'], wer: ['bass', 'rassel', 'klavier', 'floete', 'horn'] },
  { titel: 'Freude, schöner Götterfunken', bild: 'violin', idee: 'wahl', sag: 'Du suchst aus, wer mitspielt!', takt: 4, bpm: 126, akk: 'C | C G7 | C | C G | C | C G7 | C | G7 C', akkS: 'C | C G7 | C | C G | C | C G7 | C | G7 C | G | G C | G C | D7 G | C | C G7 | C | G7 C',
    seg: { A: 'e1 e1 f1 g1', B: 'g1 f1 e1 d1', C: 'c1 c1 d1 e1', D: 'e1.5 d.5 d2', E: 'd1.5 c.5 c2', F: 'd1 d1 e1 c1', G: 'd1 e.5 f.5 e1 c1', H: 'd1 e.5 f.5 e1 d1', I: 'c1 d1 G2' }, form: 'A B C D A B C E', formS: 'A B C D A B C E F G H I A B C E', leicht: ['A', 'B', 'C D', 'C E'], schwer: ['A B', 'C D', 'C E', 'F G'], wer: ['bass', 'geige', 'trommel', 'horn'], oder: ['klavier', 'gitarre', 'glocke', 'floete'] },
  { titel: 'Winter ade', bild: 'ear', idee: 'dunkel', sag: 'Jetzt nur mit den Ohren! Hör gut hin!', takt: 3, bpm: 120, akk: 'C C G7 | C | C C G7 | C | C | G7 | G7 | C | C | G | C C G7 | C',
    seg: { A: 'e1 e1 d1 c3', B: 'e1 f1 g1', P: 'g1 f.5 e.5 f1', C: 'd1 e1 f1', R: 'f1 e.5 d.5 e1', D: 'e1 e1 f1 g3' }, form: 'A A B P C R D A', leicht: ['A', 'B', 'C', 'D'], schwer: ['A', 'B P', 'C R', 'D A'], wer: ['geige', 'bass', 'glocke', 'floete'] },
  { titel: 'Morgen kommt der Weihnachtsmann', bild: 'bell', idee: 'takt', sag: 'Hör genau: kurz oder lang?', takt: 4, bpm: 120, akk: 'C | F C | F C | G7 C | C F | C G7 | C F | C G7 | C | F C | F C | G7 C',
    seg: { A: 'c1 c1 g1 g1 a1 a1 g2', C: 'f1 f1 e1 e1 d1 d1 c2', E: 'g1 g1 f1 f1 e1 e1 d2' }, form: 'A C E E A C', leicht: ['A', '*1 1 2 1 1 2', 'C', 'E'], schwer: ['A', '*1 1 2 1 1 2', 'C', '*1 .5 .5 1 .5 .5 2', 'E'], wer: ['bass', 'glocke', 'klavier', 'geige', 'horn'] },
  { titel: 'Ihr Kinderlein, kommet', bild: 'owl', idee: 'frage', sag: 'Die Eule fragt, und du antwortest!', takt: 2, bpm: 104, auf: 1.5, akk: 'C | C | C | G7 | C | C | C | G7 | C | G | G7 | C | F | C | C | G7 | C',
    seg: { Q: 'g.5 g1 e.5 g.5 g1 e.5', R: 'g.5 f1 d.5 f.5 e1.5', S: 'e.5 d1 d.5 d.5 f1', T: 'f.5 f.5 e1 e.5 e.5 a1.5', U: 'a.5 g1 g.5 g.5 C1', V: 'g.5 e.5 g1 f.5 d.5 c1.5' }, form: 'Q R Q R S T U V', leicht: ['Q>R', 'Q', 'S>T', 'U>V'], schwer: ['Q>R', 'Q', 'S>T', 'U>V', 'U'], wer: ['geige', 'bass', 'floete', 'glocke', 'horn'] },
  { titel: 'Der Mond ist aufgegangen', bild: 'full-moon', idee: 'sternbild', sag: 'Deine Töne malen ein Sternbild!', takt: 4, bpm: 100, auf: 3, akk: 'C | G C F C | G G C C | C C F C | G7 G7 C C | C C F C | G G7 C C', akkS: 'C | G C F C | G G C C | C C F C | G7 G7 C C | C C F C | G G G C | G C F C | G G C C | C C F C | G7 G7 C C | C C F C | G G7 C C',
    seg: { A: 'c1 d1 c1', K: 'f1 e1 d2 c1', B: 'e1 e1 e1 a1 g1 f2 e1', C: 'e1 e1 e1 f1 e1 d3', D: 'e1 e1 e1 f1 e1 d1 d1 c2' }, form: 'A K B D', formS: 'A K B C A K B D', leicht: ['A', 'K', 'B', 'D'], schwer: ['A K', 'B', 'C', 'D'], wer: ['geige', 'bass', 'klavier', 'glocke', 'floete'] }
];

/** „g1 e.5“ → [{n:'g', m:79, d:1}, …] */
export const lesen = s => s.split(' ').filter(Boolean).map(x => ({ n: x[0], m: TON[x[0]][0], f: TON[x[0]][1], d: +x.slice(1) }));

/** Ein Lied für Stufe und Schwierigkeit: Teile zum Lernen und alle Töne, die darin vorkommen. */
export function liedFuer(stufe, leicht) {
  const l = LIEDER[stufe - 1], seg = Object.fromEntries(Object.entries(l.seg).map(([k, s]) => [k, lesen(s)])), form = (leicht ? l.form : l.formS || l.form).split(' ');
  const teile = (leicht ? l.leicht : l.schwer).map((q, i) => { if (q[0] === '*') return { i, takt: q.slice(1).split(' ').map(Number), noten: [], seg: [] }; const [v, n] = q.includes('>') ? q.split('>') : ['', q], s = n.split(' '); return { i, seg: s, noten: s.flatMap(k => seg[k].map((x, j, a) => ({ ...x, ende: j === a.length - 1 }))), vor: v ? seg[v] : null }; });
  return { ...l, segm: seg, folge: form, teile, akk: leicht ? l.akk : l.akkS || l.akk, toene: [...new Set(teile.flatMap(t => [...t.noten, ...(t.vor || [])]).map(x => x.n))] };
}

/** Das ganze Lied: Melodie mit Schlagzeiten und Begleitung. dabei = Namen der Musikanten. Ereignis: {b, i, m, d, l, pan, wer} */
export function ganzesLied(lied, dabei) {
  const mel = []; let b = lied.auf || 0; for (const k of lied.folge) for (const [j, x] of lied.segm[k].entries()) { mel.push({ ...x, b, seg: k, anfang: j === 0 }); b += x.d; }
  const spuren = [['harfe', 'arp', { p: lied.takt === 3 ? '0 2 3 4 3 2' : lied.takt === 2 ? '0 2 3 2' : '0 2 3 4 5 4 3 2', von: 48, laut: .24, pan: -.1 }]], wem = [''];
  for (const n of dabei) for (const sp of MUSIKANTEN[n].spur(lied.takt)) { spuren.push(sp); wem.push(n); }
  const stueck = { tempo: lied.bpm, takt: lied.takt, form: ['A'], teile: { A: { akk: lied.akk, mel: '' } }, spuren }, text = []; let pos = 0; const NAME = { 67: "g'", 72: "c''", 74: "d''", 76: "e''", 77: "f''", 79: "g''", 81: "a''", 83: "h''", 84: "c'''" }, LAENGE = { .5: '8', 1: '4', 1.5: '4.', 2: '2', 3: '2.', 4: '1' };
  for (const x of [...(lied.auf ? [{ r: lied.auf }] : []), ...mel]) { if (x.r) { for (let r = x.r; r > 0; r -= .5) text.push('r8'); pos += x.r; continue; } text.push(NAME[x.m] + LAENGE[x.d]); pos += x.d; } stueck.teile.A.mel = text.join(' ');
  const ev = setze(stueck).map(([z, i, m, d, l, pan, nr]) => ({ b: z, i, m, d, l, pan, wer: wem[nr] }));
  if (lied.idee === 'kanon') for (const x of mel) if (x.b + 8 < pos) ev.push({ b: x.b + 8, i: 'klarinette', m: x.m - 12, d: x.d * .9, l: .3, pan: -.4, wer: 'kanon' });
  ev.sort((a, c) => a.b - c.b); return { mel, ev, lang: pos };
}
