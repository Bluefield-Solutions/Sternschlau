// Kleine Tierstimmen für „Tiermemo“ und „Sternenregen“. Für Tiere gibt es keine Aufnahmen in den Klangpaketen,
// deshalb hier sanfte Rechentöne (Stimme = Schwingung + Formantfilter + Zittern); wo es passt, klingen echte Instrumente.
/** laut(name, {laut, in, hoch}) spielt die Stimme eines Tiers. */
export function tierlaute(S) {
  const A = S.api.audio, Z = S.api.ausgang, K = S.klang; if (!A || !Z) return () => {};
  /** f, a: [[Zeit, Wert], …]; filter [typ, von, q, bis]; zit [Hz, Tiefe] Lautstärke, vib [Hz, Tiefe in Hz] */
  const stimme = (t0, d, f, { typ = 'sawtooth', l = .16, filter = ['lowpass', 1200, .8], zit, vib, a } = {}, m = 1) => {
    const o = A.createOscillator(), g = A.createGain(), q = A.createBiquadFilter(); o.type = typ; o.frequency.setValueAtTime(f[0][1], t0); for (const [t, x] of f.slice(1)) o.frequency.linearRampToValueAtTime(x, t0 + t * d);
    q.type = filter[0]; q.frequency.setValueAtTime(filter[1], t0); q.Q.value = filter[2]; if (filter[3]) { q.frequency.linearRampToValueAtTime(filter[3], t0 + d * .45); q.frequency.linearRampToValueAtTime(filter[1], t0 + d); }
    const L = l * m; g.gain.setValueAtTime(.0001, t0); if (a) for (const [t, x] of a) g.gain.linearRampToValueAtTime(Math.max(.0001, x * L), t0 + t * d); else { g.gain.linearRampToValueAtTime(L, t0 + Math.min(.05, d * .25)); g.gain.setValueAtTime(L, t0 + d * .65); } g.gain.linearRampToValueAtTime(.0001, t0 + d);
    const weg = [o, q, g]; o.connect(q); let e = q; if (zit) { const lo = A.createOscillator(), lg = A.createGain(), tg = A.createGain(); lo.frequency.value = zit[0]; lg.gain.value = zit[1] * .5; tg.gain.value = 1 - zit[1] * .5; lo.connect(lg); lg.connect(tg.gain); q.connect(tg); e = tg; lo.start(t0); lo.stop(t0 + d + .02); weg.push(lo, lg, tg); }
    if (vib) { const lo = A.createOscillator(), lg = A.createGain(); lo.frequency.value = vib[0]; lg.gain.value = vib[1]; lo.connect(lg); lg.connect(o.frequency); lo.start(t0); lo.stop(t0 + d + .02); weg.push(lo, lg); }
    e.connect(g); g.connect(Z); o.start(t0); o.stop(t0 + d + .02); o.onended = () => { for (const x of weg) try { x.disconnect(); } catch { /* egal */ } };
  };
  const sinus = { typ: 'sine', filter: ['lowpass', 6000, .5] }, drei = { typ: 'triangle', filter: ['lowpass', 2600, .7] };
  const N = (i, m, o) => K.note(i, m, o), P = (n, o) => K.schlag(n, o);
  const L = {
    schaf: (t, m) => stimme(t, .8, [[0, 345], [.2, 372], [1, 318]], { l: .12, filter: ['bandpass', 950, 1.1, 1300], zit: [8.5, .75] }, m),
    ziege: (t, m) => stimme(t, .62, [[0, 470], [.2, 500], [1, 430]], { l: .1, filter: ['bandpass', 1250, 1.2, 1500], zit: [12, .85] }, m),
    kuh: (t, m) => stimme(t, 1.15, [[0, 118], [.25, 158], [.7, 150], [1, 112]], { l: .24, filter: ['lowpass', 320, 1.4, 820] }, m),
    hund: (t, m) => { for (const d of [0, .24]) stimme(t + d, .13, [[0, 330], [.25, 460], [1, 210]], { l: .2, filter: ['bandpass', 820, .9] }, m); },
    katze: (t, m) => stimme(t, .62, [[0, 480], [.35, 760], [1, 500]], { l: .11, filter: ['bandpass', 900, 1.6, 1900], vib: [6, 8] }, m),
    schwein: (t, m) => { for (const d of [0, .26]) stimme(t + d, .19, [[0, 135], [.5, 175], [1, 140]], { l: .26, filter: ['bandpass', 620, 1.5], zit: [31, .9] }, m); },
    ente: (t, m) => { for (const d of [0, .2, .4]) stimme(t + d, .14, [[0, 355], [1, 268]], { l: .13, filter: ['bandpass', 1150, 2.6] }, m); },
    huhn: (t, m) => { for (const d of [0, .16, .32]) stimme(t + d, .08, [[0, 560], [1, 480]], { l: .12, filter: ['bandpass', 1200, 1.6] }, m); stimme(t + .5, .3, [[0, 560], [.4, 840], [1, 620]], { l: .12, filter: ['bandpass', 1300, 1.6] }, m); },
    hahn: (t, m) => { [[0, .12, 560, 620], [.15, .14, 700, 760], [.32, .16, 800, 860], [.52, .55, 900, 560]].forEach(([d, l, a, b]) => stimme(t + d, l, [[0, a], [.4, Math.max(a, b)], [1, b]], { l: .1, filter: ['bandpass', 1400, 1.5], vib: [7, 9] }, m)); },
    kueken: (t, m) => { for (const d of [0, .14, .3]) stimme(t + d, .09, [[0, 2300], [.5, 2850], [1, 2400]], { ...sinus, l: .05 }, m); },
    vogel: (t, m) => { [2100, 2500, 2250, 2700, 2350].forEach((f, i) => stimme(t + i * .1, .085, [[0, f], [.5, f * 1.14], [1, f * .96]], { ...sinus, l: .045 }, m)); },
    papagei: (t, m) => { for (const d of [0, .28]) stimme(t + d, .22, [[0, 620], [.3, 880], [1, 540]], { l: .1, filter: ['bandpass', 1500, 1.3], zit: [26, .6] }, m); },
    frosch: (t, m) => { for (const d of [0, .32]) stimme(t + d, .26, [[0, 128], [.6, 160], [1, 150]], { l: .26, filter: ['bandpass', 560, 1.6, 900], zit: [27, 1] }, m); },
    biene: (t, m) => stimme(t, .95, [[0, 205], [.4, 240], [1, 190]], { l: .09, filter: ['lowpass', 1100, .8], vib: [6.5, 12], a: [[.2, 1], [.5, .4], [.75, 1]] }, m),
    maus: (t, m) => { for (const d of [0, .13]) stimme(t + d, .08, [[0, 1900], [.5, 2500], [1, 2100]], { ...sinus, l: .05 }, m); },
    pferd: (t, m) => { stimme(t, .85, [[0, 720], [.15, 860], [1, 360]], { l: .1, filter: ['bandpass', 1200, 1, 1500], zit: [13, .8] }, m); P('klanghoelzer', { in: .8, laut: .25 * m, rate: .7 }); P('klanghoelzer', { in: .95, laut: .2 * m, rate: .75 }); },
    affe: (t, m) => { [[0, 330], [.17, 360], [.34, 420], [.5, 560]].forEach(([d, f], i) => stimme(t + d, .13, [[0, f], [.5, f * 1.25], [1, f]], { ...drei, l: .15 + i * .015 }, m)); },
    elefant: (t, m) => stimme(t, .95, [[0, 300], [.2, 460], [.55, 520], [1, 380]], { l: .13, filter: ['bandpass', 900, .9, 1400], zit: [22, .35] }, m),
    loewe: (t, m) => { stimme(t, 1, [[0, 82], [.3, 112], [1, 66]], { l: .3, filter: ['lowpass', 380, 1.2, 640], zit: [24, .5] }, m); K.rausch(.8, { f: 420, bis: 220, l: .07 * m }); },
    baer: (t, m) => stimme(t, .8, [[0, 92], [.35, 124], [1, 84]], { l: .28, filter: ['lowpass', 420, 1.2], zit: [17, .35] }, m),
    eule: (t, m) => { stimme(t, .24, [[0, 392], [1, 372]], { ...sinus, l: .17 }, m); stimme(t + .36, .6, [[0, 370], [.3, 392], [1, 348]], { ...sinus, l: .17, zit: [9, .4] }, m); },
    robbe: (t, m) => { for (const d of [0, .24, .48]) stimme(t + d, .17, [[0, 290], [.3, 350], [1, 235]], { l: .16, filter: ['bandpass', 760, 1.3] }, m); },
    pinguin: (t, m) => { for (const d of [0, .34]) stimme(t + d, .27, [[0, 235], [.5, 300], [1, 225]], { l: .15, filter: ['bandpass', 900, 1.4], zit: [23, .8] }, m); },
    delfin: (t, m) => { stimme(t, .4, [[0, 1500], [.4, 2600], [1, 1900]], { ...sinus, l: .05 }, m); for (let i = 0; i < 5; i++) stimme(t + .46 + i * .05, .025, [[0, 1700], [1, 1500]], { ...drei, l: .09 }, m); },
    wal: (t, m) => stimme(t, 1.5, [[0, 170], [.3, 330], [.65, 290], [1, 190]], { ...sinus, l: .22, vib: [4, 7] }, m),
    fisch: (t, m) => { [300, 380, 480].forEach((f, i) => stimme(t + i * .13, .1, [[0, f], [1, f * 2]], { ...sinus, l: .13 }, m)); },
    krake: (t, m) => { [520, 440, 360, 280].forEach((f, i) => stimme(t + i * .11, .12, [[0, f], [.6, f * 1.6], [1, f * 1.3]], { ...sinus, l: .13 }, m)); },
    kamel: (t, m) => stimme(t, .85, [[0, 128], [.4, 172], [1, 120]], { l: .22, filter: ['bandpass', 520, 1.2, 760], zit: [15, .6] }, m),
    dino: (t, m) => { stimme(t, 1.3, [[0, 72], [.3, 128], [.7, 104], [1, 58]], { l: .32, filter: ['lowpass', 360, 1.3, 760], zit: [9, .4] }, m); },
    hase: (t, m) => [0, 4, 7].forEach((d, i) => N('marimba', 67 + d, { in: i * .11, laut: .55 * m })), reh: (t, m) => [0, 5, 7].forEach((d, i) => N('zupf', 65 + d, { in: i * .1, laut: .5 * m })),
    schnecke: (t, m) => { N('bass', 48, { laut: .5 * m, dauer: .5 }); N('bass', 50, { in: .35, laut: .4 * m, dauer: .6 }); }, schildkroete: (t, m) => { N('marimba', 48, { laut: .6 * m }); N('marimba', 53, { in: .3, laut: .55 * m }); },
    falter: (t, m) => [0, 2, 4, 7, 9, 12].forEach((d, i) => N('harfe', 72 + d, { in: i * .05, laut: .34 * m })), kaefer: (t, m) => [0, 4, 0, 7].forEach((d, i) => N('glocken', 79 + d, { in: i * .09, laut: .22 * m })), igel: (t, m) => { P('rassel', { laut: .4 * m }); P('rassel', { in: .15, laut: .3 * m, rate: 1.2 }); N('klarinette', 72, { in: .1, dauer: .12, laut: .3 * m }); },
    krabbe: (t, m) => [0, .09, .22, .31].forEach((d, i) => P('klanghoelzer', { in: d, laut: .35 * m, rate: 1.15 + i * .08 })), kaenguru: (t, m) => { for (const d of [0, .3]) stimme(t + d, .24, [[0, 170], [1, 420]], { ...drei, l: .16 }, m); }, spinne: (t, m) => [0, 3, 6, 9].forEach((d, i) => N('zupf', 60 + d, { in: i * .07, laut: .35 * m })), fledermaus: (t, m) => { for (const d of [0, .1, .22]) stimme(t + d, .06, [[0, 2700], [1, 2100]], { ...sinus, l: .045 }, m); }, hoernchen: (t, m) => { for (const d of [0, .1, .2, .3]) stimme(t + d, .05, [[0, 1500], [.5, 1900], [1, 1300]], { ...drei, l: .09 }, m); }, raupe: (t, m) => [0, 2, 4, 2].forEach((d, i) => N('cellozupf', 55 + d, { in: i * .12, laut: .5 * m })), giraffe: (t, m) => { N('horn', 52, { laut: .3 * m, dauer: .4 }); N('horn', 57, { in: .25, laut: .3 * m, dauer: .6 }); },
  };
  return (n, { laut = 1, in: ab = 0 } = {}) => { if (S.stumm || document.hidden) return; try { L[n]?.(A.currentTime + .01 + ab, laut); } catch { /* egal */ } };
}
