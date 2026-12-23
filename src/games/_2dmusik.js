// Klang der großen 2D-Spiele: Musikstück, Leitertöne und Geräusche aus echten Aufnahmen (spec/SPIELE2.md, Abschnitt Ton).
const PENTA = [0, 2, 4, 7, 9], LAUT = { glocken: .34, harfe: .5, marimba: .5, vibraphon: .42, zupf: .45, klavier: .4, querfloete: .34, klarinette: .36, celli: .4, cellozupf: .5, horn: .34, streicher: .3 };
/** Klänge eines Spiels. Alle Töne liegen in der Tonart der laufenden Musik; höchstens sechs Klänge je Sekunde. */
export function klangkiste(api, stueck, staerke = .15) {
  const T = api.toene; let m = null, st = staerke, voll = 0, vor = 0;
  const darf = (dichte = 9) => { const j = performance.now(); voll = Math.max(0, voll - (j - vor) / 1000 * dichte); vor = j; if (voll > 6) return false; voll++; return true; };
  const los = (id, ein = .8) => { m?.stopp(.8); m = api.musikstueck ? api.musikstueck(id, { ein, staerke: st }) : null; m?.staerke(st); };
  if (stueck) los(stueck);
  const K = {
    stueck: los,
    /** Musik wächst mit: 0 leise Begleitung, 1 volles Orchester */
    staerke(x, z = 2) { if (Math.abs(x - st) < .02) return; st = x; m?.staerke(x, z); },
    laut(x, z = .6) { m?.laut(x, z); }, tempo(f) { m?.tempo(f); }, pause(an) { m?.pause(an); }, stopp() { m?.stopp(.4); m = null; },
    ton(art, halb, o = {}) { if (o.frei || darf()) T?.note(art, halb, { ...o, laut: (LAUT[art] || .4) * (o.laut ?? 1) }); },
    /** Stufe n einer Fünftonleiter ab c2 */
    leiter(n, { art = 'marimba', laut = 1, von = 72, ...o } = {}) { K.ton(art, von + PENTA[((n % 5) + 5) % 5] + 12 * Math.floor(n / 5), { dauer: .5, laut, ...o }); },
    /** Mehrere Leitertöne nacheinander */
    lauf(l, { art = 'harfe', schritt = .09, laut = 1, von = 72, ...o } = {}) { if (darf()) l.forEach((n, i) => K.leiter(n, { art, laut, von, in: i * schritt, dauer: 1, frei: true, ...o })); },
    schlag(n, o = {}) { if (o.frei || darf()) T?.schlag(n, { ...o, laut: o.laut ?? .4 }); },
    rausch(d, o = {}) { if (darf()) T?.rausch(d, o); },
    /** Freundliches Brummeln eines Tieres: frage geht nach oben, froh hüpft, sonst nickt es */
    stimme(tief, art = 'froh') { const b = 55 + tief; const l = art === 'frage' ? [0, 2, 7] : art === 'froh' ? [0, 7, 4, 12] : [4, 2]; l.forEach((h, i) => T?.note('klarinette', b + h, { in: i * .11, dauer: .1, laut: .3, hall: .1 })); },
    // Geräusche der Handlung
    blubb(o = {}) { if (darf()) for (let i = 0; i < 3; i++) T?.schlag('tropfen', { in: i * .07, laut: .34 - i * .07, rate: .7 + i * .22 + Math.random() * .1, pan: o.pan || 0 }); },
    platsch(k = 1) { if (darf()) { T?.rausch(.5 * k, { f: 900, bis: 240, typ: 'lowpass', l: .3 * k, a: .02 }); T?.schlag('tropfen', { in: .12, laut: .4, rate: .7 }); } },
    schwapp() { if (darf()) T?.rausch(.35, { f: 380, bis: 900, typ: 'bandpass', l: .22, a: .1 }); },
    plumps(h = 0) { if (darf()) { T?.schlag('grosse-trommel', { laut: .3, rate: 1.5 + h * .12 }); T?.note('cellozupf', 48 + h * 4, { dauer: .4, laut: .4 }); T?.note('marimba', 60 + [0, 4, 7, 12][h % 4], { in: .04, dauer: .4, laut: .4 }); } },
  };
  return K;
}
