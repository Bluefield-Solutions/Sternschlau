// Klang der beiden 3D-Spiele: echte Instrumente über api.toene und api.musikstueck, Wind und Schnee als weiches Rauschen.
// Alles läuft über einen Zähler: nie mehr als sechs Klänge je Sekunde, Unwichtiges fällt zuerst weg.
const LEITER = [0, 2, 4, 7, 9]; // Fünftonleiter, wird in die Tonart der Musik verschoben
const nichts = { note() {}, schlag() {}, rausch() {}, bereit: () => false };

export function klangwelt(api, stueck, { ein = .8, staerke = .15 } = {}) {
  const T = api.toene || nichts, ton0 = api.ton || (() => {}); let tot = false, still = false, m = null, st = staerke, tp = 1;
  const los = (name, o = {}) => { m = api.musikstueck?.(name, { ein, staerke: st, ...o }) || null; if (tp !== 1) m?.tempo(tp); if (still) m?.pause(true); };
  if (stueck) los(stueck);
  /* Zähler: füllt sich mit 6 Klängen je Sekunde; wichtig = darf bis ins Minus */
  let vorrat = 5; const darf = (wichtig = 0) => { if (tot || still || vorrat < (wichtig ? -1 : 1)) return false; vorrat--; return true; };
  const w = { wind: 0, schnee: 0, eis: 0, tw: 0, ts: 0, te: 0, i: 0 };
  const k = {
    /** einmal je Bild */
    takt(dt) {
      if (tot || still) return; vorrat = Math.min(5, vorrat + dt * 6); if ((w.tw -= dt) < 0) { w.tw = .5; if (w.wind > .03) { const f = 260 + w.wind * 620 + Math.sin(w.i++ * 1.7) * 90; T.rausch(1.7, { f, bis: f * (w.i % 2 ? 1.35 : .8), typ: 'bandpass', q: .8, l: .05 + w.wind * .13, a: .55 }); } }
      if ((w.ts -= dt) < 0) { w.ts = .16; if (w.schnee > .05) T.rausch(.32, { f: 1500 + Math.random() * 500 + w.schnee * 700, typ: 'bandpass', q: 1.1, l: .02 + w.schnee * .055, a: .06 }); }
      if ((w.te -= dt) < 0) { w.te = .3; if (w.eis > .05) T.rausch(.6, { f: 3600, bis: 5200, typ: 'bandpass', q: 5, l: .035 * w.eis, a: .18 }); }
    },
    wind(s) { w.wind = s; }, schnee(s) { w.schnee = s; }, eis(s) { w.eis = s; },
    staerke(x) { x = Math.round(Math.max(0, Math.min(1, x)) * 20) / 20; if (x !== st) { st = x; m?.staerke(x); } },
    tempo(f) { f = Math.round(f * 50) / 50; if (f !== tp) { tp = f; m?.tempo(f); } },
    /** anderes Stück, z. B. in der Höhle */
    wechsel(name) { m?.stopp(1.2); st = Math.max(st, .3); los(name, { ein: 1.4 }); },
    ton(name, o, wichtig = 0) { if (darf(wichtig)) ton0(name, o); },
    /** Stufe n einer aufsteigenden Fünftonleiter: Sammeln, Ringe in Folge */
    leiter(n, { laut = .5, art = 'glocken', hoch = 0, wichtig = 0 } = {}) { if (!darf(wichtig)) return; n = Math.max(0, n); if (n > 12) n = 8 + (n - 8) % 5; T.note(art, 72 + hoch + LEITER[n % 5] + 12 * Math.floor(n / 5), { laut, dauer: .7, hall: .28 }); },
    akkord(art = 'harfe', laut = .42, grund = 60) { if (darf(1)) [0, 4, 7, 12, 16].forEach((x, i) => T.note(art, grund + x, { laut, in: i * .055, dauer: 1.2, hall: .3 })); },
    note(art, n, o) { if (darf(1)) T.note(art, n, o); },
    schlag(name, o, wichtig = 0) { if (darf(wichtig)) T.schlag(name, o); },
    schellen(laut = .45) { if (darf()) T.schlag('schellen', { laut }); },
    glocke(tief = 0, laut = .5) { if (darf(1)) { T.note('glocken', 72 - tief, { laut, dauer: 2, hall: .5 }); T.note('vibraphon', 60 - tief, { laut: laut * .6, dauer: 2, hall: .5 }); } },
    knall(fern = .4) { if (!darf()) return; T.schlag('grosse-trommel', { laut: fern * .8, rate: .75 + Math.random() * .2, hall: .5 }); T.rausch(.9, { f: 420, bis: 90, l: fern * .3, a: .01 }); for (let i = 0; i < 4; i++) T.rausch(.07, { in: .28 + Math.random() * .7, f: 4200 + Math.random() * 2000, typ: 'bandpass', q: 3, l: fern * .07 }); },
    /** weicher Aufprall im Pulverschnee */
    schneewurf(laut = .3) { if (darf(1)) { T.rausch(.42, { f: 1400, bis: 380, l: laut, a: .012 }); T.schlag('grosse-trommel', { laut: laut * .5, rate: 1.3, dauer: .3 }); } },
    pause(an) { still = !!an; m?.pause(still); },
    leise(v = .55) { m?.laut?.(v, 1.2); },
    stopp() { if (tot) return; tot = true; m?.stopp(.7); },
  };
  return k;
}
