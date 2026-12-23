// Musik des Sternenpfads. Eigene Kompositionen; Volkslieder und „Jingle Bells“ (1857) sind gemeinfrei, Satz und Instrumentierung sind eigene Arbeit.
// Schreibweise: siehe orchester.js. Schichten mit `ab` kommen erst dazu, wenn staerke() steigt.
export const STUECKE = {
  // ---------- Weg und Haus ----------
  pfad: { tempo: 92, takt: 4, laut: .546, form: ['A', 'A.voll', 'B', 'A.voll', 'B.voll', 'A'],
    teile: {
      A: { akk: 'C | G/H | Am | F | C/E | F | Dm G7 | C', mel: "e'4 g'4 c''4. h'8 d''4 h'4 g'2 c''4. h'8 a'4 c''4 a'2. g'8 f'8 e'4 g'4 c''4. d''8 e''4 d''8 c''8 a'2 f'4 a'4 g'4. f'8 e'2 r2", gegen: "r1 r2 d''4 h'4 r1 r4 f''4 e''4 c''4 r1 r2 c''4 f''4 r1 g''4 e''4 c''2" },
      B: { akk: 'F | C/E | Dm | Am | F | C/E | Dm7 | Gsus G', mel: "a'4 c''4 f''4. e''8 e''4 c''4 g'2 f'4 a'4 d''4. c''8 c''4 a'4 e'2 a'4 c''4 f''4. g''8 g''4 e''4 c''2 d''4. e''8 f''4 d''4 d''2 h'4 g'4", gegen: "r2 a''4 f''4 r2 e''4 g''4 r1 r2 c''4 e''4 r1 r2 g''4 e''4 r1 r1" },
    },
    spuren: [
      ['harfe', 'arp', { p: '0 2 3 4 5 4 3 2', von: 48, laut: .5, pan: -.25 }],
      ['querfloete', 'mel', { okt: 0, laut: .62, pan: .12, in: 'A B' }],
      ['glocken', 'mel', { okt: 1, laut: .3, pan: .3, in: 'voll', q: 'gegen' }],
      ['streicher', 'flaeche', { mitte: 64, laut: .3, pan: -.1, in: 'voll B' }],
      ['celli', 'bass', { p: 'R...5...', von: 40, halt: 3.6, laut: .42, pan: .1, in: 'voll B' }],
      ['cellozupf', 'bass', { p: 'R.......', von: 36, laut: .5 }],
      ['klarinette', 'unter', { laut: .3, pan: -.3, in: 'voll' }],
      ['triangel', 'schlag', { p: 'o...............', laut: .25, pan: .4, in: 'voll' }],
    ] },
  nacht: { tempo: 80, takt: 3, laut: .517, form: ['A', 'A.voll', 'B', 'A.voll'],
    teile: {
      A: { akk: 'F | C/E | Dm | B | F/A | Gm | C7 | F', mel: "c''2 a'4 g'2 c''4 a'2 f'4 b'2 d''4 c''2 a'4 b'4 a'4 g'4 e'4 g'4 b'4 a'2." },
      B: { akk: 'Dm | Am | B | F | Gm | F/A | B | C7', mel: "d''2 f''4 e''2 c''4 d''4 c''4 b'4 a'2. b'4 d''4 g''4 f''2 c''4 d''4 c''4 b'4 c''2." },
    },
    spuren: [
      ['harfe', 'arp', { p: '0 2 4 5 4 2', von: 41, laut: .46, pan: -.2 }],
      ['glocken', 'mel', { okt: 1, laut: .34, pan: .2 }],
      ['vibraphon', 'mel', { laut: .34, pan: -.1, in: 'voll B' }],
      ['streicher', 'flaeche', { mitte: 66, laut: .24, in: 'voll B' }],
      ['celli', 'bass', { p: 'R.....', von: 40, halt: 6, laut: .34, in: 'voll B' }],
    ] },
  winter: { tempo: 104, takt: 4, laut: .791, form: ['A', 'B', 'A.voll', 'V', 'B.voll', 'A.voll'], hall: .3,
    teile: { // „Morgen kommt der Weihnachtsmann“ mit Variation
      A: { akk: 'C | F C | F C | G7 C', mel: "c''4 c''4 g''4 g''4 a''4 a''4 g''2 f''4 f''4 e''4 e''4 d''4 d''4 c''2" },
      B: { akk: 'C F | C G | C F | C G', mel: "g''4 g''4 f''4 f''4 e''4 e''4 d''2 g''4 g''4 f''4 f''4 e''4 e''4 d''2" },
      V: { akk: 'C | F C | F C | G7 C', mel: "c''8 h'8 c''8 e''8 g''8 fis''8 g''8 e''8 a''8 gis''8 a''8 c'''8 g''8 e''8 c''8 e''8 f''8 e''8 f''8 a''8 e''8 d''8 e''8 g''8 d''8 cis''8 d''8 f''8 c''4 r4" },
    },
    spuren: [
      ['glocken', 'mel', { okt: 1, laut: .36, pan: .15, in: 'A B' }],
      ['harfe', 'mel', { laut: .4, pan: -.2, in: 'A B V' }],
      ['querfloete', 'mel', { laut: .4, pan: .2, in: 'V' }],
      ['cellozupf', 'bass', { p: 'R...5...', von: 36, laut: .55 }],
      ['zupf', 'akk', { p: '..x...x.', mitte: 66, laut: .3, pan: .1 }],
      ['streicher', 'flaeche', { mitte: 62, laut: .22, in: 'voll V' }],
      ['klarinette', 'unter', { okt: -1, laut: .3, pan: -.3, in: 'voll' }],
      ['schellen', 'schlag', { p: 'x.o.x.o.', laut: .3, pan: -.35, in: 'voll V' }],
      ['triangel', 'schlag', { p: 'o.......', laut: .22, pan: .4 }],
    ] },
  fruehling: { tempo: 112, takt: 4, laut: .713, form: ['A', 'B', 'A.voll', 'B.voll', 'A.voll', 'Z'],
    teile: { // „Alle Vögel sind schon da“
      A: { akk: 'C | F C | G7 C | G C', mel: "c''4. e''8 g''4 c'''4 a''4 c'''8 a''8 g''2 f''4. g''8 e''4 c''4 d''2 c''2" },
      B: { akk: 'C G7 | C G | C G7 | C G', mel: "g''4 g''4 f''4 f''4 e''4 g''8 e''8 d''2 g''4 g''4 f''4 f''4 e''4 g''8 e''8 d''2" },
      Z: { akk: 'Am | F | Dm | G', mel: "e''2 c''4 e''4 f''2 a''2 d''4 f''4 a''4 f''4 g''1" },
    },
    spuren: [
      ['querfloete', 'mel', { laut: .5, pan: .15 }],
      ['klarinette', 'unter', { laut: .34, pan: -.25, in: 'voll' }],
      ['zupf', 'akk', { p: '..x...x.', mitte: 65, laut: .34, pan: .2 }],
      ['cellozupf', 'bass', { p: 'R...5...', von: 36, laut: .6 }],
      ['harfe', 'arp', { p: '0 1 2 3 4 3 2 1', von: 55, laut: .3, pan: -.3, in: 'B Z voll' }],
      ['glocken', 'arp', { p: '. . . . 3 . 5 .', von: 72, laut: .18, pan: .4, in: 'voll' }],
      ['holzblock', 'schlag', { p: '....x...', laut: .14, pan: .3, in: 'voll' }],
    ] },
  sommer: { tempo: 132, takt: 3, laut: .628, tonart: 0, trans: 0, form: ['A', 'A.voll', 'B', 'B.voll', 'A.voll'],
    teile: { // Ländler
      A: { akk: 'G | G | D7 | D7 | D7 | D7 | G | G', mel: "d'4 g'4 h'4 d''2 h'4 c''4 a'4 fis'4 a'2. d'4 fis'4 a'4 c''2 a'4 h'4 a'4 h'4 g'2." },
      B: { akk: 'C | C | G | G | D7 | D7 | G | G', mel: "e''4 c''4 e''4 g''2 e''4 d''4 h'4 d''4 g''2. fis''4 d''4 c''4 a'2 c''4 h'4 d''4 h'4 g'2." },
    },
    spuren: [
      ['klarinette', 'mel', { laut: .5, pan: .2 }], ['klarinette', 'unter', { laut: .36, pan: -.2, in: 'voll B' }],
      ['cellozupf', 'bass', { p: 'R.....', von: 38, laut: .66 }], ['zupf', 'akk', { p: '..x.x.', mitte: 64, laut: .34, pan: -.1 }],
      ['harfe', 'arp', { p: '. . 2 3 4 5', von: 55, laut: .26, pan: .35, in: 'voll' }], ['querfloete', 'mel', { okt: 1, laut: .22, pan: .35, in: 'voll' }],
    ] },
  herbst: { tempo: 92, takt: 4, laut: .573, form: ['A', 'A.voll', 'B', 'A.voll'],
    teile: {
      A: { akk: 'Am | G | F | E | Am | G | F E | Am', mel: "a'4 c''8 h'8 a'4 e'4 g'4 h'8 a'8 g'4 d'4 f'4 a'8 g'8 f'4 c''4 h'2 gis'2 a'4 c''8 h'8 a'4 e''4 d''4 h'8 g'8 h'4 d''4 c''4 a'4 h'4 gis'4 a'2. r4" },
      B: { akk: 'C | G | Dm | Am | F | C | Dm | E', mel: "e''4 g''8 e''8 c''2 d''4 g''8 d''8 h'2 f''4 a''8 f''8 d''2 e''4 c''4 a'2 a'4 c''4 f''4. e''8 e''4 c''4 g'2 f'4 a'4 d''4 f''4 e''2 r2" },
    },
    spuren: [
      ['harfe', 'arp', { p: '0 2 3 4 5 4 3 2', von: 45, laut: .46, pan: -.25 }], ['klarinette', 'mel', { laut: .5, pan: .15 }],
      ['querfloete', 'mel', { laut: .3, okt: 1, pan: .3, in: 'voll' }], ['streicher', 'flaeche', { mitte: 63, laut: .26, in: 'voll B' }],
      ['cellozupf', 'bass', { p: 'R...5...', von: 36, laut: .52 }], ['tamburin', 'schlag', { p: '....o...', laut: .2, pan: .35, in: 'voll B' }],
    ] },
  // ---------- Spiele ----------
  drachen: { tempo: 150, takt: 3, laut: .628, tonart: 2, hall: .3, form: ['I', 'A', 'A.voll', 'B', 'A.voll', 'B.voll'],
    teile: {
      I: { akk: 'D | D | G | A', mel: "r2. r2. r2. r2." },
      A: { akk: 'D | D | G | D | Hm | G | Em | A | D | D | G | A | Hm | G | A7 | D', mel: "d'4. a'4. a'4 g'8 fis'4 e'8 g'4. h'4. a'2. h'4. d''4. d''4 h'8 g'4. g'4 fis'8 e'4 g'8 a'2. d'4. a'4. a'4 g'8 fis'4 e'8 g'4. h'4. cis''4. a'4. d''4. fis''4. e''4 d''8 h'4. cis''4 h'8 a'4 cis''8 d''2." },
      B: { akk: 'G | D/F# | Em | Hm | G | D/F# | Em7 | A', mel: "d'''4. h''4. a''4 fis''8 d''4. g''4. e''4. fis''4 d''8 h'4. h'4 d''8 g''4 h''8 a''4. fis''4. g''4 fis''8 e''4 d''8 cis''4. e''4." },
    },
    spuren: [
      ['horn', 'mel', { laut: .62, pan: -.15, in: 'A' }], ['querfloete', 'mel', { laut: .5, pan: .2, in: 'B' }], ['streicher', 'mel', { okt: 1, laut: .3, pan: .1, in: 'voll', ab: .3 }],
      ['zupf', 'arp', { p: '0 2 1 2 0 2', von: 55, laut: .36, pan: -.3 }], ['celli', 'bass', { p: 'R..5..', von: 38, halt: 2.6, laut: .4 }], ['harfe', 'arp', { p: '0 2 4 5 4 2', von: 50, laut: .3, pan: .35, in: 'B' }],
      ['streicher', 'flaeche', { mitte: 66, laut: .24, in: 'A B I' }], ['pauke', 'schlag', { p: 'x.....o..o..', laut: .45, in: 'voll', ab: .4 }], ['trommel-leise', 'schlag', { p: 'x..xoo', laut: .4, pan: .2, ab: .65 }], ['fingerbecken', 'schlag', { p: 'o.......................', laut: .3, pan: .4 }],
    ] },
  drachen2: { tempo: 144, takt: 3, laut: .42, tonart: 2, hall: .4, form: ['I', 'A', 'A.voll', 'B', 'A.voll', 'B.voll'],
    teile: { // Nordlicht: geheimnisvoll in h-Moll, im zweiten Teil hell
      I: { akk: 'Hm | Hm | G | A', mel: "r2. r2. r2. r2." },
      A: { akk: 'Hm | G | D | A | Hm | G | Em | F#m | Hm | G | D | A | G | A | Hm | Hm', mel: "h'4. fis''4. d''2 h'4 a'4. d''4. cis''2. h'4 cis''4 d''4 g''4. fis''8 e''4 e''4 d''4 h'4 cis''2. h'4. fis''4. g''2 fis''8 e''8 fis''4 d''4 a'4 e''2. d''4. g''4. a''4 g''8 fis''8 e''4 fis''4. d''4. h'2." },
      B: { akk: 'G | A | D | Hm | G | Em | A | A', mel: "h''4. a''8 g''4 a''4. g''8 e''4 fis''4. a''4. d'''2 h''4 h''4 g''4 d''4 e''4. g''4. a''4 e''4 cis''4 e''2." },
    },
    spuren: [
      ['klarinette', 'mel', { laut: .5, pan: -.12, in: 'A' }], ['querfloete', 'mel', { laut: .48, pan: .2, in: 'B' }], ['vibraphon', 'mel', { laut: .3, pan: .25, in: 'A' }], ['glocken', 'mel', { okt: 1, laut: .22, pan: .3, in: 'voll', ab: .25 }],
      ['harfe', 'arp', { p: '0 2 4 5 4 2', von: 47, laut: .4, pan: -.3 }], ['celli', 'bass', { p: 'R.....', von: 38, halt: 5.6, laut: .4 }], ['streicher', 'flaeche', { mitte: 64, laut: .25, in: 'A B I' }],
      ['zupf', 'arp', { p: '. 3 . 4 . 3', von: 59, laut: .3, pan: .35, ab: .35 }], ['pauke', 'schlag', { p: 'x.....o..o..', laut: .4, in: 'voll', ab: .45 }], ['trommel-leise', 'schlag', { p: 'x..xoo', laut: .36, pan: .2, ab: .65 }], ['fingerbecken', 'schlag', { p: 'o.......................', laut: .3, pan: .4 }],
    ] },
  rodel: { tempo: 176, takt: 4, laut: .658, trans: 5, tonart: 5, hall: .22, form: ['I', 'S', 'R.voll', 'S.voll', 'R.voll'],
    teile: { // „Jingle Bells“, James Lord Pierpont, 1857
      I: { akk: 'C | C | F | G', mel: 'r1 r1 r1 r1' },
      S: { akk: 'C | C | C | F | F | G | G | C | C | C | C | F | F | G | G | C', mel: "g4 e'4 d'4 c'4 g2. g8 g8 g4 e'4 d'4 c'4 a1 a4 f'4 e'4 d'4 h1 g'4 g'4 f'4 d'4 e'1 g4 e'4 d'4 c'4 g1 g4 e'4 d'4 c'4 a2. a4 a4 f'4 e'4 d'4 g'4 g'4 g'4 g'4 a'4 g'4 f'4 d'4 c'2 g'2" },
      R: { akk: 'C | C | C | C | F | C | D7 | G | C | C | C | C | F | C | G | C', mel: "e'4 e'4 e'2 e'4 e'4 e'2 e'4 g'4 c'4. d'8 e'1 f'4 f'4 f'4. f'8 f'4 e'4 e'4 e'8 e'8 e'4 d'4 d'4 e'4 d'2 g'2 e'4 e'4 e'2 e'4 e'4 e'2 e'4 g'4 c'4. d'8 e'1 f'4 f'4 f'4. f'8 f'4 e'4 e'4 e'8 e'8 g'4 g'4 f'4 d'4 c'1" },
    },
    spuren: [
      ['klarinette', 'mel', { okt: 0, laut: .5, pan: .15, in: 'S' }], ['querfloete', 'mel', { okt: 1, laut: .46, pan: .2, in: 'R voll' }], ['glocken', 'mel', { okt: 2, laut: .3, pan: -.2, in: 'R' }], ['streicher', 'mel', { okt: 1, laut: .26, in: 'R', ab: .3 }],
      ['cellozupf', 'bass', { p: 'R...5...', von: 36, laut: .62 }], ['zupf', 'akk', { p: '..x...x.', mitte: 64, laut: .36, pan: -.15 }],
      ['schellen', 'schlag', { p: 'x.o.x.o.', laut: .5, pan: -.3 }], ['schellen2', 'schlag', { p: '.o.o.o.o', laut: .24, pan: .3, ab: .5 }], ['trommel-leise', 'schlag', { p: '..x...x.', laut: .3, ab: .6 }], ['holzblock', 'schlag', { p: 'x...o...', laut: .22, pan: .35 }],
    ] },
  rodel2: { tempo: 168, takt: 4, laut: .628, trans: -5, tonart: 7, hall: .24, form: ['I', 'A', 'A.voll', 'B', 'A.voll', 'B.voll'],
    teile: { // Schneegestöber, eigene Melodie
      I: { akk: 'C | C | F | G', mel: 'r1 r1 r1 r1' },
      A: { akk: 'C | C | F | C | Am | F | G | G | C | C | F | C | F | G | C | C', mel: "c''8 e''8 g''4 e''8 g''8 c'''4 h''8 g''8 e''4 g''2 a''8 g''8 f''4 a''8 c'''8 a''4 g''8 e''8 c''4 e''2 a''8 h''8 c'''4 a''4 e''4 f''8 g''8 a''4 f''4 c''4 d''8 e''8 f''8 g''8 a''4 h''4 g''2 r4 g'4 c''8 e''8 g''4 e''8 g''8 c'''4 h''8 g''8 e''4 g''2 a''8 c'''8 a''4 f''8 a''8 f''4 e''8 g''8 e''4 c''2 f''4 a''8 g''8 f''4 d''4 g''4 h''8 a''8 g''4 f''4 e''8 g''8 c'''4 h''8 g''8 e''8 d''8 c''2. r4" },
      B: { akk: 'Am | Em | F | C | Dm | Am | D7 | G', mel: "a''2 e''4 a''4 g''2 e''2 f''4 a''4 c'''4 a''4 g''1 f''2 d''4 f''4 e''2 c''2 fis''4 a''4 c'''4 a''4 h''2 g''2" },
    },
    spuren: [
      ['zupf', 'mel', { laut: .56, pan: .15, in: 'A' }], ['klarinette', 'mel', { laut: .48, pan: .1, in: 'B' }], ['glocken', 'mel', { okt: 1, laut: .26, pan: .3, in: 'voll' }], ['querfloete', 'mel', { okt: 0, laut: .34, pan: -.2, in: 'voll', ab: .3 }],
      ['cellozupf', 'bass', { p: 'R...5...', von: 38, laut: .62 }], ['marimba', 'akk', { p: '..x...x.', mitte: 65, laut: .34, pan: -.25 }], ['harfe', 'arp', { p: '0 2 3 4 5 4 3 2', von: 53, laut: .28, pan: .35, in: 'B voll' }], ['streicher', 'flaeche', { mitte: 66, laut: .22, in: 'B voll', ab: .3 }],
      ['schellen', 'schlag', { p: 'x.o.x.o.', laut: .34, pan: -.3 }], ['holzblock', 'schlag', { p: 'x..o..o.', laut: .18, pan: .35 }], ['trommel-leise', 'schlag', { p: '..x...x.', laut: .3, ab: .6 }], ['rassel', 'schlag', { p: 'oooooooo', laut: .18, pan: .3, ab: .5 }],
    ] },
  meer: { tempo: 66, takt: 4, laut: .43, hall: .5, form: ['A', 'B', 'A.voll', 'C', 'A.voll', 'B.voll'],
    teile: {
      A: { akk: 'Fmaj7 | Em7 | Dm7 | Am7', mel: "r2 e''2 d''2. h'4 a'2 c''2 g'1" }, B: { akk: 'Fmaj7 | G6 | Cmaj7 | C6', mel: "r2 a''4 g''4 e''2 d''2 e''1 r1" },
      C: { akk: 'Am7 | Em7 | Fmaj7 | C | Dm7 | G6 | Am7 | G', mel: "c''4 e''4 a''2 g''4 h''4 e''2 a''4. g''8 e''4 c''4 g''2 e''2 d''4 f''4 a''4 c'''4 h''2 g''2 a''4. g''8 e''4 c''4 d''1" },
    },
    spuren: [
      ['harfe', 'arp', { p: '0 2 4 ? 6 ? 5 ?', von: 41, laut: .42, pan: -.25 }], ['vibraphon', 'mel', { laut: .44, pan: .2, in: 'A B' }], ['querfloete', 'mel', { laut: .36, pan: .12, in: 'C' }], ['streicher', 'flaeche', { mitte: 62, laut: .24 }], ['celli', 'bass', { p: 'R.......', von: 38, halt: 8, laut: .32 }],
      ['harfe', 'arp', { p: '. ? . ? . ? . ?', von: 72, laut: .26, pan: .4, in: 'voll B C', ab: .15 }], ['zupf', 'arp', { p: '0 . 3 . 4 . 3 .', von: 53, laut: .26, pan: -.35, ab: .3 }], ['querfloete', 'mel', { okt: 0, laut: .22, pan: -.3, in: 'voll', ab: .4 }], ['glocken', 'mel', { okt: 1, laut: .16, pan: .35, ab: .55 }], ['cellozupf', 'bass', { p: 'R...5...', von: 38, laut: .34, ab: .5 }],
      ['streicher', 'mel', { okt: 0, laut: .2, pan: .1, in: 'voll C', ab: .7 }], ['pauke', 'schlag', { p: 'x.....o.', laut: .2, ab: .8 }], ['glasharfe', 'schlag', { p: 'o...............................', laut: .22, pan: .3 }],
    ] },
  tiefsee: { tempo: 72, takt: 4, laut: .41, hall: .6, form: ['A', 'B', 'A.voll', 'B.voll'],
    teile: {
      A: { akk: 'Am | Fmaj7 | Dm7 | Em7 | Am | Fmaj7 | G6 | Am', mel: "e''2. d''8 c''8 a'2 c''2 d''2. c''8 d''8 h'1 c''4 e''4 a''2 a''4. g''8 e''2 d''2 g''2 a'1" },
      B: { akk: 'Fmaj7 | C | G6 | Am7 | Fmaj7 | C | Dm7 | Em7', mel: "a''2. g''8 f''8 e''2 g''2 d''2. e''8 d''8 c''1 a'4 c''4 f''2 e''2. d''8 c''8 d''2 f''2 e''1" },
    },
    spuren: [
      ['harfe', 'arp', { p: '0 . 2 ? 4 . 3 ?', von: 45, laut: .42, pan: -.25 }], ['vibraphon', 'mel', { laut: .42, pan: .2, in: 'A' }], ['querfloete', 'mel', { laut: .36, pan: .1, in: 'B' }], ['streicher', 'flaeche', { mitte: 60, laut: .24 }], ['celli', 'bass', { p: 'R.......', von: 36, halt: 8, laut: .36 }],
      ['glocken', 'arp', { p: '. . ? . . ? . .', von: 76, laut: .16, pan: .4, ab: .15 }], ['klarinette', 'mel', { okt: 0, laut: .24, pan: -.25, in: 'voll', ab: .35 }], ['zupf', 'arp', { p: '0 2 3 2 4 2 3 2', von: 57, laut: .22, pan: .3, ab: .45 }], ['cellozupf', 'bass', { p: 'R..R5...', von: 36, laut: .36, ab: .55 }],
      ['streicher', 'mel', { okt: 1, laut: .16, in: 'voll', ab: .7 }], ['pauke', 'schlag', { p: 'x..o..o.', laut: .22, ab: .75 }], ['glasharfe', 'schlag', { p: 'o...............................', laut: .24, pan: .3 }],
    ] },
  torte: { tempo: 118, takt: 4, swing: .64, laut: .4, form: ['A', 'A.voll', 'B', 'A.voll'],
    teile: {
      A: { akk: 'C6 | A7 | Dm7 | G7 | C6 | A7 | Dm7 G7 | C6', mel: "g'8 e''4 d''8 c''4 a'4 cis''8 e''4 cis''8 a'2 a'8 f''4 e''8 d''4 c''4 h'8 d''4 f'8 g'2 g'8 e''4 d''8 c''4 e''4 g''8 e''4 cis''8 a'2 f''8 d''8 a'4 h'8 d''8 f''4 e''4 c''4 r2" },
      B: { akk: 'F6 | Fm6 | C6 | A7 | D7 | D7 | G7 | G7', mel: "a'4 c''8 d''8 f''4 d''4 as'4 c''8 d''8 f''4 d''4 e''4 g''4 e''4 c''4 cis''2 a'2 fis'4 a'8 c''8 d''4 c''4 a'4 fis'4 a'2 g'4 h'8 d''8 f''4 d''4 h'4 a'8 h'8 g'4 r4" },
    },
    spuren: [
      ['klarinette', 'mel', { laut: .5, pan: .15, in: 'A B' }], ['bass', 'bass', { p: 'R.5.R.5.', von: 31, laut: .8 }], ['klavier', 'akk', { p: '..x...x.', mitte: 63, laut: .34, pan: -.2, halt: .5 }], ['vibraphon', 'unter', { laut: .3, pan: -.3, in: 'voll B' }],
      ['rassel', 'schlag', { p: 'o.xo.oxo', laut: .32, pan: .3, ab: .12 }], ['zupf', 'arp', { p: '. 2 3 . 4 . 3 2', von: 55, laut: .22, pan: .35, ab: .25 }], ['trommel-leise', 'schlag', { p: '..x...x.', laut: .26, ab: .35 }], ['glocken', 'mel', { okt: 1, laut: .15, pan: -.35, in: 'voll', ab: .4 }], ['querfloete', 'mel', { okt: 1, laut: .18, pan: .35, in: 'voll B', ab: .5 }],
      ['streicher', 'flaeche', { mitte: 66, laut: .14, ab: .6 }], ['schellen', 'schlag', { p: 'o.o.o.o.', laut: .18, pan: -.3, ab: .75 }], ['klanghoelzer', 'schlag', { p: '......o.........', laut: .16, pan: .4 }],
    ] },
  festtafel: { tempo: 138, takt: 3, laut: .565, trans: 2, tonart: 2, hall: .35, form: ['A', 'A.voll', 'B', 'A.voll'],
    teile: { // Festwalzer für Schloss und Drachenberg
      A: { akk: 'C | C | F | C | Am | Dm | G7 | G7 | C | C | F | C | F | C | G7 | C', mel: "g'4 c''4 e''4 g''2 e''4 a''4. g''8 f''4 e''2. c''4 e''4 a''4 f''2 d''4 h'4 d''4 f''4 d''2. g'4 c''4 e''4 g''2 c'''4 a''4. h''8 c'''4 g''2. f''4 a''4 f''4 e''4 g''4 e''4 d''4 h'4 d''4 c''2." },
      B: { akk: 'Am | Em | F | C | Dm | Am | D7 | G7', mel: "c'''2 h''4 h''2 g''4 a''2 f''4 g''2. f''4 a''4 d'''4 c'''2 a''4 a''4 fis''4 d''4 g''2." },
    },
    spuren: [
      ['klarinette', 'mel', { laut: .46, pan: .12, in: 'A' }], ['querfloete', 'mel', { laut: .44, pan: .2, in: 'B' }], ['harfe', 'arp', { p: '0 2 4 5 4 2', von: 50, laut: .34, pan: -.3 }], ['cellozupf', 'bass', { p: 'R.....', von: 36, laut: .6 }], ['zupf', 'akk', { p: '..x.x.', mitte: 64, laut: .28, pan: .25 }],
      ['streicher', 'flaeche', { mitte: 62, laut: .2, ab: .15 }], ['streicher', 'mel', { okt: 0, laut: .26, in: 'voll B', ab: .3 }], ['glocken', 'mel', { okt: 1, laut: .18, pan: .35, in: 'voll', ab: .42 }], ['trommel-leise', 'schlag', { p: 'x..xoo', laut: .28, pan: -.1, ab: .5 }], ['horn', 'unter', { laut: .26, pan: -.25, in: 'voll', ab: .62 }],
      ['pauke', 'schlag', { p: 'x.....', laut: .32, in: 'voll', ab: .72 }], ['schellen', 'schlag', { p: '..o.o.', laut: .2, pan: -.3, ab: .82 }], ['fingerbecken', 'schlag', { p: 'o...........', laut: .24, pan: .4 }],
    ] },
  blasen: { tempo: 150, takt: 3, laut: .658, trans: 0, tonart: 5, form: ['A', 'A.voll', 'B', 'A.voll'],
    teile: {
      A: { akk: 'F | C7 | C7 | F | Dm | Gm | C7 | F', mel: "c''4 a'4 c''4 b'2 g'4 b'4 g'4 b'4 a'2 f'4 a'4 d''4 f''4 d''2 b'4 g'4 b'4 e''4 f''2." },
      B: { akk: 'B | F | C7 | F | B | F | G7 | C', mel: "d''4 f''4 b''4 a''2 f''4 e''4 g''4 b''4 a''2. d''4 f''4 b''4 a''2 c''4 h'4 d''4 f''4 e''2." },
    },
    spuren: [
      ['vibraphon', 'mel', { laut: .5, pan: .1 }], ['glocken', 'mel', { okt: 1, laut: .26, pan: .3, in: 'voll B' }], ['cellozupf', 'bass', { p: 'R.....', von: 36, laut: .6 }], ['harfe', 'akk', { p: '..x.x.', mitte: 65, laut: .3, pan: -.2 }],
      ['streicher', 'flaeche', { mitte: 65, laut: .2, in: 'voll B' }], ['querfloete', 'unter', { okt: 0, laut: .28, pan: -.3, in: 'voll', ab: .4 }], ['triangel', 'schlag', { p: 'o...........', laut: .2, pan: .4 }], ['rassel', 'schlag', { p: '..o.o.', laut: .2, pan: -.4, ab: .5 }],
    ] },
  blasen2: { tempo: 126, takt: 3, laut: .62, hall: .35, trans: 0, tonart: 5, form: ['A', 'A.voll', 'B', 'A.voll'],
    teile: {
      A: { akk: 'F | Dm | Gm | C7 | Am | Dm | C7 | F', mel: "a'2 c''4 f''2 e''4 d''2 b'4 g'2. c''2 e''4 d''2 a'4 b'4 a'4 g'4 f'2." },
      B: { akk: 'B | C | Am | Dm | Gm | C7 | F | C7', mel: "b'4 d''4 f''4 e''2 c''4 c''4 e''4 a''4 f''2. b''4 a''4 g''4 e''2 g''4 a''2. g''2 c''4" },
    },
    spuren: [
      ['klarinette', 'mel', { laut: .42, pan: .12, in: 'A' }], ['querfloete', 'mel', { laut: .4, pan: .2, in: 'B' }], ['harfe', 'arp', { p: '0 2 3 4 3 2', von: 41, laut: .4, pan: -.25 }], ['cellozupf', 'bass', { p: 'R.....', von: 36, laut: .5 }],
      ['zupf', 'akk', { p: '..x.x.', mitte: 65, laut: .24, pan: -.1, in: 'voll B' }], ['streicher', 'flaeche', { mitte: 65, laut: .22, in: 'voll B' }], ['glocken', 'mel', { okt: 1, laut: .18, pan: .35, in: 'voll' }], ['celli', 'unter', { okt: -1, laut: .26, pan: -.3, in: 'voll', ab: .4 }], ['triangel', 'schlag', { p: '....o.......', laut: .16, pan: .4 }],
    ] },
  sterne: { tempo: 84, takt: 4, laut: .585, hall: .45, form: ['A', 'B', 'A.voll', 'B.voll'],
    teile: {
      A: { akk: 'Am | F | C | G | Am | F | Dm | Esus E', mel: "e''2. d''4 c''2 a'2 g'2. c''4 h'1 c''2. h'4 a'2 c''2 f''2 d''2 e''1" }, B: { akk: 'F | G | Em | Am | F | G | C | C/E', mel: "a''2 f''2 h''2 g''2 g''2. e''4 e''2 c''2 a'4 c''4 f''4 a''4 g''2 d''2 e''1 r1" },
    },
    spuren: [
      ['klavier', 'arp', { p: '0 2 3 4 5 4 3 2', von: 45, laut: .36, pan: -.15 }], ['glocken', 'mel', { okt: 1, laut: .34, pan: .2 }], ['streicher', 'flaeche', { mitte: 64, laut: .26, in: 'B voll' }], ['celli', 'bass', { p: 'R.......', von: 40, halt: 8, laut: .32 }],
      ['harfe', 'arp', { p: '. ? ? . ? . ? ?', von: 69, laut: .24, pan: .4, ab: .3 }], ['vibraphon', 'mel', { laut: .3, pan: -.3, in: 'voll' }], ['rassel', 'schlag', { p: 'o.o.o.o.', laut: .16, pan: .3, ab: .6 }], ['cellozupf', 'bass', { p: 'R.R.5.R.', von: 36, laut: .3, ab: .6 }],
    ] },
  memo: { tempo: 112, takt: 4, swing: .6, laut: .745, tonart: 5, form: ['A', 'A.voll', 'B', 'A.voll'],
    teile: {
      A: { akk: 'Dm | Dm | Gm | Dm | B | Gm | A7 | Dm', mel: "d'8 r8 f'8 r8 a'4 gis'8 a'8 f'4 d'4 r2 g'8 r8 b'8 r8 d''4 cis''8 d''8 a'4 f'4 r2 b'4 a'8 b'8 d''4 b'4 g'4 b'4 d''2 cis''8 r8 a'8 r8 g'4 e'4 d'4 a'8 r8 d''4 r4" },
      B: { akk: 'F | C | Dm | Am | B | F | Gm | A', mel: "c''4 a'8 c''8 f''4 c''4 e''4 c''4 g'2 f''4 d''8 f''8 a''4 f''4 e''2 c''2 d''4 b'8 d''8 f''4 d''4 c''4 a'4 f'2 b'4 d''8 b'8 g'4 b'4 a'4 cis''4 e''4 r4" },
    },
    spuren: [
      ['klarinette', 'mel', { laut: .5, pan: .1, in: 'A' }], ['querfloete', 'mel', { laut: .46, pan: .15, in: 'B' }], ['cellozupf', 'bass', { p: 'R...5...', von: 36, laut: .7 }], ['zupf', 'akk', { p: '..x...x.', mitte: 64, laut: .36, pan: -.2 }],
      ['zupf', 'mel', { laut: .4, pan: .3, in: 'voll' }], ['marimba', 'unter', { laut: .4, pan: -.3, in: 'voll B' }], ['holzblock', 'schlag', { p: 'x..o..o.', laut: .2, pan: .35 }], ['fingerbecken', 'schlag', { p: '............o...', laut: .16, pan: -.4 }],
    ] },
  memo2: { tempo: 104, takt: 3, laut: .76, tonart: 5, hall: .4, form: ['A', 'A.voll', 'B', 'A.voll'],
    teile: {
      A: { akk: 'F | Dm | B | F | Gm | C7 | F | C7', mel: "a'4. b'8 c''4 d''2 a'4 b'4. a'8 g'4 a'2. b'4. a'8 g'4 e'4 g'4 b'4 a'4. g'8 f'4 g'2.", gegen: "r2. r4 f''4 d''4 r2. r4 c''4 f''4 r2. r4 e''4 g''4 r2. r4 e''4 c''4" },
      B: { akk: 'B | F | Gm | Dm | B | F | G7 | C7', mel: "d''4. c''8 b'4 c''2 f''4 d''4 b'4 g'4 a'2. b'4. c''8 d''4 c''4 a'4 f'4 g'4 h'4 d''4 c''2.", gegen: "r2. r4 a''4 f''4 r2. r4 f''4 d''4 r2. r4 a'4 c''4 r2. r4 e''4 g''4" },
    },
    spuren: [
      ['zupf', 'arp', { p: '0 2 4 3 4 2', von: 53, laut: .4, pan: -.2 }], ['klarinette', 'mel', { laut: .42, pan: .12, in: 'A' }], ['querfloete', 'mel', { laut: .4, pan: .18, in: 'B' }], ['cellozupf', 'bass', { p: 'R.....', von: 36, laut: .55 }],
      ['klarinette', 'unter', { laut: .24, pan: -.3, in: 'voll B', ab: .3 }], ['streicher', 'flaeche', { mitte: 65, laut: .2, in: 'voll B' }], ['glocken', 'mel', { okt: 1, laut: .22, pan: .35, in: 'voll', q: 'gegen' }], ['triangel', 'schlag', { p: 'o...........', laut: .16, pan: .4, ab: .5 }],
    ] },
  lauf: { tempo: 138, takt: 4, laut: .523, tonart: 7, form: ['I', 'A', 'A.voll', 'B', 'A.voll', 'B.voll'],
    teile: {
      I: { akk: 'G | G', mel: 'r1 r1' },
      A: { akk: 'G | G | C | G | Em | C | Am | D', mel: "d''4 h'8 d''8 g''4 d''4 e''8 d''8 h'4 d''2 e''4 c''8 e''8 g''4 e''4 d''2. r4 g''4 e''8 g''8 h''4 g''4 a''8 g''8 e''4 g''2 e''4 d''8 c''8 a'4 c''4 d''2 r2" },
      B: { akk: 'Em | D | C | G | Em | D | C | D', mel: "h'4 e''4 g''4. fis''8 fis''4 d''4 a'2 c''4 e''4 g''4. a''8 h''4 g''4 d''2 h''4 a''8 g''8 e''4 g''4 a''4 fis''4 d''2 e''8 fis''8 g''4 e''4 c''4 d''1" },
    },
    spuren: [
      ['marimba', 'arp', { p: '0 2 3 2 4 2 3 2', von: 55, laut: .46, pan: -.25 }], ['querfloete', 'mel', { laut: .56, pan: .15 }], ['cellozupf', 'bass', { p: 'R..RR.5.', von: 36, laut: .62 }], ['zupf', 'akk', { p: '..x...x.', mitte: 67, laut: .26, pan: .3, in: 'voll B' }],
      ['klarinette', 'unter', { laut: .36, pan: -.2, in: 'voll', ab: .2 }], ['streicher', 'flaeche', { mitte: 65, laut: .2, in: 'B voll', ab: .3 }], ['rassel', 'schlag', { p: 'xoxoxoxo', laut: .28, pan: .35 }], ['grosse-trommel', 'schlag', { p: 'x...x...', laut: .3, ab: .5 }], ['klatschen', 'schlag', { p: '..x...x.', laut: .16, pan: -.1, ab: .7 }],
    ] },
  lauf2: { tempo: 116, takt: 4, laut: .54, form: ['A', 'A.voll', 'B', 'A.voll', 'B.voll'],
    teile: {
      A: { akk: 'F | Dm | B | C | F | Am | Gm C | F', mel: "c''4 a'8 c''8 f''4 c''4 d''4. e''8 f''4 d''4 d''8 f''8 d''4 b'4 d''4 c''2 g'4 r4 a'4 c''4 f''4 g''4 e''4. d''8 c''4 a'4 b'4 a'8 b'8 g'4 e'4 f'2. r4" },
      B: { akk: 'Dm | Am | B | F | Gm | Dm | G7 | C', mel: "f''4 e''8 d''8 a'4 d''4 e''4 d''8 c''8 a'2 d''4 c''8 b'8 f'4 b'4 c''4 a'4 f'2 g'4 b'4 d''4 g''4 f''4 e''8 d''8 a'2 h'4 d''4 f''4 d''4 e''4 d''4 c''2" },
    },
    spuren: [
      ['marimba', 'arp', { p: '0 2 3 2 4 2 3 2', von: 53, laut: .4, pan: -.25 }], ['vibraphon', 'mel', { laut: .6, pan: .12 }], ['cellozupf', 'bass', { p: 'R...5.R.', von: 36, laut: .6 }], ['klarinette', 'unter', { laut: .3, pan: -.2, in: 'voll B', ab: .2 }],
      ['glocken', 'mel', { okt: 1, laut: .2, pan: .3, in: 'voll' }], ['streicher', 'flaeche', { mitte: 65, laut: .2, in: 'B voll', ab: .3 }], ['rassel', 'schlag', { p: 'o.x.o.x.', laut: .18, pan: .35 }], ['fingerbecken', 'schlag', { p: 'o...............', laut: .12, pan: -.4 }], ['trommel-leise', 'schlag', { p: 'x...o...', laut: .2, ab: .5 }],
    ] },
  hopser: { tempo: 128, takt: 4, laut: .621, form: ['A', 'A.voll', 'B', 'A.voll'], swing: .58,
    teile: {
      A: { akk: 'C | F | C | G | C | F | G7 | C', mel: "c''8 r8 e''8 r8 g''4 e''4 a''8 g''8 f''4 a''4 r4 g''8 r8 e''8 r8 c''4 e''4 d''8 e''8 d''4 h'4 r4 c''8 r8 e''8 r8 g''4 c'''4 a''8 g''8 f''4 d''4 r4 g'8 a'8 h'8 d''8 f''4 d''4 c''4 g'4 c''4 r4" },
      B: { akk: 'Am | Em | F | C | Dm | Am | D7 | G', mel: "a''4 e''8 c''8 a'4 c''4 g''4 e''8 h'8 g'4 h'4 f''4 c''8 a'8 f'4 a'4 e''4 c''4 g'2 f''8 e''8 d''4 a'4 d''4 e''8 d''8 c''4 a'4 c''4 d''8 e''8 fis''8 a''8 c'''4 a''4 h''4 g''4 d''4 r4" },
    },
    spuren: [
      ['zupf', 'mel', { laut: .56, pan: .15 }], ['glocken', 'mel', { okt: 1, laut: .26, pan: .3, in: 'voll' }], ['querfloete', 'mel', { laut: .36, pan: -.2, in: 'B voll' }], ['cellozupf', 'bass', { p: 'R...5...', von: 36, laut: .66 }],
      ['marimba', 'akk', { p: '..x...x.', mitte: 62, laut: .36, pan: -.25 }], ['streicher', 'flaeche', { mitte: 66, laut: .2, in: 'B voll', ab: .3 }], ['holzblock', 'schlag', { p: 'x...o...', laut: .16, pan: .3 }], ['schellen', 'schlag', { p: '..o...o.', laut: .14, pan: -.35, ab: .5 }], ['tamburin', 'schlag', { p: '..x...x.', laut: .2, pan: .2, ab: .6 }],
    ] },
  zauber: { tempo: 66, takt: 4, laut: .34, hall: .55, tonart: 0, form: ['A'],
    teile: { A: { akk: 'C | C | C | C', mel: "g'1 c''1 g'1 d''1" } },
    spuren: [['streicher', 'mel', { laut: .2, kurz: 1.04 }], ['celli', 'bass', { p: 'R.......', von: 36, halt: 8, laut: .24 }], ['harfe', 'arp', { p: '. . . . 0 . 2 .', von: 72, laut: .13, pan: .3 }]] },
  zauber2: { tempo: 84, takt: 4, laut: .62, hall: .45, tonart: 0, form: ['A', 'B'],
    teile: {
      A: { akk: 'C | Am7 | Fmaj7 | Gsus', mel: "r1 r1 r1 r1" },
      B: { akk: 'C | F | Am7 | G', mel: "g''2 e''2 a''2 f''2 e''2 c''2 d''1" },
    },
    spuren: [['harfe', 'arp', { p: '0 2 3 4 5 4 3 2', von: 48, laut: .4, pan: -.15 }], ['streicher', 'flaeche', { mitte: 62, laut: .24 }], ['cellozupf', 'bass', { p: 'R...5...', von: 36, laut: .6 }], ['querfloete', 'mel', { laut: .16, pan: .3, in: 'B' }], ['rassel', 'schlag', { p: 'o.x.o.x.', laut: .2, pan: .35 }], ['holzblock', 'schlag', { p: '...x..x.', laut: .1, pan: -.3 }]] },
};
/** Kurze Orchesterklänge zu Ereignissen: [Zeit s, Instrument, Tonhöhe|null, Länge s, Stärke] relativ zu C */
const glanz = (t, l) => l.map((m, i) => [t + i * .055, 'glocken', m, 1, .3 - i * .012]);
export const RUFE = {
  fanfare: { laut: 0.69, hall: .3, n: [[0, 'horn', 55, .16, .6], [.15, 'horn', 60, .16, .6], [.3, 'horn', 64, .16, .65], [.45, 'horn', 67, .9, .7], [.45, 'horn', 60, .9, .5], [.45, 'streicher', 72, 1.2, .5], [.45, 'streicher', 76, 1.2, .5], [.45, 'streicher', 79, 1.2, .5], [.45, 'celli', 48, 1.2, .6], [0, 'pauke', null, 0, .35], [.45, 'pauke', null, 0, .7], [.45, 'becken', null, 0, .4], ...glanz(.5, [84, 88, 91, 96, 100, 103])] },
  jubel: { laut: 0.84, hall: .3, n: [[0, 'harfe', 60, 1, .5], [.05, 'harfe', 64, 1, .5], [.1, 'harfe', 67, 1, .5], [.15, 'harfe', 72, 1, .5], [.2, 'harfe', 76, 1, .5], [.25, 'harfe', 79, 1, .55], [.3, 'harfe', 84, 1, .6], [.3, 'streicher', 67, 1.2, .4], [.3, 'streicher', 72, 1.2, .4], [.3, 'streicher', 76, 1.2, .4], ...glanz(.32, [84, 88, 91, 96])] },
  note1: { laut: 0.71, hall: .35, n: [[0, 'wirbel', null, 0, .5], [.9, 'becken', null, 0, .7], [.9, 'pauke', null, 0, .9], ...[[.9, 60], [.9, 64], [.9, 67], [1.25, 65], [1.25, 69], [1.6, 67], [1.6, 71], [1.6, 74], [2.0, 67], [2.0, 72], [2.0, 76]].flatMap(([t, m]) => [[t, 'horn', m - (m > 70 ? 12 : 0), t === 2 ? 1.6 : .34, .5], [t, 'streicher', m + (m < 66 ? 12 : 0), t === 2 ? 1.8 : .34, .45]]), [.9, 'celli', 48, .34, .6], [1.25, 'celli', 53, .34, .6], [1.6, 'celli', 55, .34, .6], [2, 'celli', 48, 1.8, .7], [2, 'pauke', null, 0, 1], [2, 'becken', null, 0, .6], ...glanz(2.05, [84, 88, 91, 96, 100, 103, 108]), [2.1, 'windspiel-auf', null, 0, .5]] },
  gut4: { hall: .25, n: [[0, 'harfe', 60, .5, .5], [.14, 'harfe', 64, .5, .5], [.28, 'harfe', 67, .9, .55], [.28, 'streicher', 64, .9, .3], [.28, 'streicher', 67, .9, .3], [.28, 'streicher', 72, .9, .3]] },
  trost: { hall: .3, n: [[0, 'vibraphon', 69, .6, .4], [.28, 'vibraphon', 67, .6, .4], [.56, 'vibraphon', 64, 1.2, .45], [.56, 'celli', 48, 1.4, .3], [.56, 'streicher', 67, 1.4, .2]] },
  stufe: { hall: .3, n: [[0, 'zupf', 60, .3, .5], [.1, 'zupf', 64, .3, .5], [.2, 'zupf', 67, .3, .5], [.3, 'glocken', 84, 1, .4], [.3, 'glocken', 88, 1, .3], [.3, 'harfe', 72, 1, .4]] },
  auf: { laut: 0.63, hall: .35, n: [[0, 'windspiel-auf', null, 0, .5], [.1, 'harfe', 67, 1, .3], [.2, 'harfe', 72, 1, .3], [.3, 'harfe', 79, 1, .3]] },
};
