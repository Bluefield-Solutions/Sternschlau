// Gemeinfreie Melodien und Hörhelfer für die Musikkapitel. Schreibweise siehe spec/INHALT.md Abschnitt 6,
// zusätzlich Punktierung wie in „c'4.“ (= Viertel plus Achtel) sowie Pausen r1 r2 r4 r8.
export const T = (noten, instr = 'klavier', tempo = 100) => ({ noten, instr, tempo });
/** Mehrere Stimmen zugleich: S([[noten, instr, laut?], …], tempo). Einsätze über Pausen am Anfang. */
export const S = (stimmen, tempo = 100) => ({ stimmen: stimmen.map(([noten, instr = 'klavier', laut]) => ({ noten, instr, ...(laut ? { laut } : {}) })), tempo });
/** Gleiches Stück mit anderer Lautstärke: Zahl 0.15–1 oder [von, bis]. */
export const L = (ton, laut) => ({ ...ton, laut });
export const LEITER = ["c'", "d'", "e'", "f'", "g'", "a'", "h'", "c''"];

export const M = {
  entchen: "c'4 d'4 e'4 f'4 g'2 g'2 a'4 a'4 a'4 a'4 g'1 a'4 a'4 a'4 a'4 g'1 f'4 f'4 f'4 f'4 e'2 e'2 d'4 d'4 d'4 d'4 c'1",
  entchenKurz: "c'4 d'4 e'4 f'4 g'2 g'2 a'4 a'4 a'4 a'4 g'1",
  haenschen: "g'4 e'4 e'2 f'4 d'4 d'2 c'4 d'4 e'4 f'4 g'4 g'4 g'2",
  haenschenGanz: "g'4 e'4 e'2 f'4 d'4 d'2 c'4 d'4 e'4 f'4 g'4 g'4 g'2 g'4 e'4 e'2 f'4 d'4 d'2 c'4 e'4 g'4 g'4 c'1",
  kuckuck: "g'4 e'4 r4 g'4 e'4 r4 d'4 c'4 d'4 c'2",
  jakob: "c'4 d'4 e'4 c'4 c'4 d'4 e'4 c'4 e'4 f'4 g'2 e'4 f'4 g'2 g'8 a'8 g'8 f'8 e'4 c'4 g'8 a'8 g'8 f'8 e'4 c'4 c'4 g4 c'2 c'4 g4 c'2",
  jakob1: "c'4 d'4 e'4 c'4 c'4 d'4 e'4 c'4",
  jakob2: "e'4 f'4 g'2 e'4 f'4 g'2",
  jakob3: "g'8 a'8 g'8 f'8 e'4 c'4 g'8 a'8 g'8 f'8 e'4 c'4",
  jakob4: "c'4 g4 c'2 c'4 g4 c'2",
  summ: "g'4 f'4 e'2 d'8 e'8 f'8 d'8 c'2",
  fuchs: "c'4 d'4 e'4 f'4 g'4 g'4 g'4 g'4 a'4 f'4 c''4 a'4 g'1",
  voegel: "c'4. e'8 g'4 c''4 a'4 c''8 a'8 g'2 f'4. g'8 e'4 c'4 d'2 c'2",
  weihnachtsmann: "c'4 c'4 g'4 g'4 a'4 a'4 g'2 f'4 f'4 e'4 e'4 d'4 d'4 c'2",
  kinderlein: "g'8 g'4 e'8 g'8 g'4 e'8 g'8 f'4 d'8 f'8 e'4 r8 g'8 g'4 e'8 g'8 g'4 e'8 g'8 f'4 d'8 f'8 e'4 r8 e'8 d'4 d'8 d'8 f'4 f'8 f'8 e'4 e'8 e'8 a'4 r8 a'8 g'4 g'8 g'8 c''4 g'8 e'8 g'4 f'8 d'8 c'4",
  geburtstag: "g'8 g'8 a'4 g'4 c''4 h'2 g'8 g'8 a'4 g'4 d''4 c''2",
  mond: "c'4 d'4 c'4 f'4 e'4 d'2 c'4 e'4 e'4 e'4 a'4 g'4 f'2 e'4",
  cancan: "c'2 d'8 f'8 e'8 d'8 g'4 g'4 g'8 a'8 e'8 f'8 d'4 d'4 d'8 f'8 e'8 d'8 c'8 c''8 h'8 a'8 g'8 f'8 e'8 d'8 c'4",
  freude: "e'4 e'4 f'4 g'4 g'4 f'4 e'4 d'4 c'4 c'4 d'4 e'4 e'4. d'8 d'2",
  freude2: "e'4 e'4 f'4 g'4 g'4 f'4 e'4 d'4 c'4 c'4 d'4 e'4 d'4. c'8 c'2",
  haydn: "c'4. d'8 e'4 d'4 f'4 e'4 d'8 h8 c'4 a'4 g'4 f'4 e'4 d'4 e'8 c'8 g'2",
  paukenschlag: "c'4 c'4 e'4 e'4 g'4 g'4 e'2 f'4 f'4 d'4 d'4 h4 h4 g2",
  nachtmusik: "g'4 r8 d'8 g'4 r8 d'8 g'8 d'8 g'8 h'8 d''4 r4 c''4 r8 a'8 c''4 r8 a'8 c''8 a'8 fis'8 a'8 d'4 r4",
  schicksal: "r8 e'8 e'8 e'8 c'2 r8 d'8 d'8 d'8 h2",
  elise: "e''8 dis''8 e''8 dis''8 e''8 h'8 d''8 c''8 a'4 r8 c'8 e'8 a'8 h'4 r8 e'8 gis'8 h'8 c''4",
  fruehling: "c'4 e'4 e'4 e'4 d'8 c'8 g'2. g'8 f'8 e'4 e'4 e'4 d'8 c'8 g'2. g'8 f'8 e'4 f'8 g'8 f'4 e'4 d'2",
  bergkoenig: "a8 h8 c'8 d'8 e'8 c'8 e'4 dis'8 h8 dis'4 d'8 b8 d'4 a8 h8 c'8 d'8 e'8 c'8 e'8 a'8 g'8 e'8 c'8 e'8 g'2",
  morgen: "g'8 e'8 d'8 c'8 d'8 e'8 g'8 e'8 d'8 c'8 d'8 e'8 g'8 e'8 g'8 a'8 e'8 a'8 g'8 e'8 d'8 c'4.",
  moldau: "h8 e'4 fis'8 g'4 a'8 h'4. h'4. c''4. c''4. h'2.",
  promenade: "g'4 f'4 b'4 c''8 f''8 d''4 c''8 f''8 d''4 b'4 c''4 g'4 f'4",
};
