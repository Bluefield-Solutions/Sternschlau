// Seifenblasen: Die Figur wünscht sich Tiere. Wer das richtige Tier aus seiner Blase holt, sieht es ins Wasser platschen, und dort bleibt es.
// Gleiche Farben platzen als Kette mit. Wer wartet, bis die Kette am Wunschtier golden leuchtet, bekommt einen Goldring (oben links),
// für eine riesige Wunschkette gibt es die Krone (Meisterstern). Die Wunschblase platzt nur, wenn man sie selbst antippt.
import { T, E as K, buehne, klemme, misch, zufall, wahl, saat, verlauf, schein, kreis, oval, rund, herzpfad, durch, heller } from './_klein.js';
import { FAMILIEN, WEN, blasenwelt, tierImWasser, quietscheente } from './_blasenwelt.js';

/** Je Stufe eine neue Idee; `mit` = was aus früheren Stufen dazukommt. */
const PLAN = [
  { idee: 'tiere', titel: 'Badetag für Tiere', bild: 'whale', sag: 'Such das Tier aus der Wolke!', mit: [] },
  { idee: 'riese', titel: 'Die Riesenblase', bild: 'bubbles', sag: 'Die Riesenblase braucht viele Tipper!', mit: [] },
  { idee: 'regen', titel: 'Die Regenbogenblase', bild: 'rainbow', sag: 'Die Regenbogenblase nimmt alle Farben mit!', mit: ['riese'] },
  { idee: 'wind', titel: 'Wischen macht Wind', bild: 'wind-face', sag: 'Wisch! So pustest du Blasen zusammen.', mit: ['regen'] },
  { idee: 'innen', titel: 'Blase in der Blase', bild: 'nesting-dolls', sag: 'In der Blase steckt noch eine!', mit: ['riese'] },
  { idee: 'doppel', titel: 'Zwei Wünsche', bild: 'thought-balloon', sag: 'Erst das eine Tier, dann das andere!', mit: ['regen', 'innen'] },
  { idee: 'schlange', titel: 'Die Blasenschlange', bild: 'snake', sag: 'Achtung, die Blasenschlange kommt!', mit: ['riese'] },
  { idee: 'eis', titel: 'Es wird kühl', bild: 'snowflake', sag: 'Eisblasen musst du zweimal antippen!', mit: ['schlange', 'regen'] },
  { idee: 'schatten', titel: 'Schattenrätsel', bild: 'red-question-mark', sag: 'Welches Tier hat diesen Schatten?', mit: ['eis', 'innen'] },
  { idee: 'stern', titel: 'Die Sternblase', bild: 'glowing-star', sag: 'Die Sternblase malt alle Blasen gleich an!', mit: ['riese', 'schlange', 'doppel'] }
];
const ORT = ['in der Wanne', 'im Planschbecken', 'im See', 'im Mondsee'];
const RB = ['#ff5a4f', '#ff9f45', '#ffe45e', '#5ccb6e', '#4fb4f2', '#a77cf0'];
const HUETE = ['crown', 'top-hat', 'ribbon'];
const ENTCHEN = [60, 62, 64, 65, 67, 67, 69, 69, 69, 69, 67];

const spiel = {
  id: 'seifenblasen', name: 'Seifenblasen', gross: false, dauer: 95, bild: 'bubbles',
  kurz: 'Hol die Wunschtiere aus ihren Blasen ins Wasser und lass lange Ketten platzen.',
  anleitung: 'So spielst du: In der Wolke siehst du ein Tier. Such es und tippe auf seine Blase. Gleiche Farben daneben platzen mit. Wartest du, bis die Kette golden leuchtet, bekommst du einen Goldring.',
  ziel: 'Hol alle Wunschtiere aus ihren Blasen!',
  buehnen: ['Badezimmer', 'Garten', 'Steg am See', 'Mondnacht'],
  funde: [
    ['duck', 'Ente', 'Fett macht ihre Federn wasserdicht.'],
    ['soap', 'Seife', 'Seife löst Fett, darum werden Hände sauber.'],
    ['sponge', 'Schwamm', 'In seinen vielen Löchern bleibt das Wasser hängen.'],
    ['ring-buoy', 'Rettungsring', 'Er ist sehr leicht und hält dich über Wasser.'],
    ['turtle', 'Schildkröte', 'Ihr Panzer ist fest mit ihrem Körper verwachsen.'],
    ['lotus', 'Seerose', 'Ihre Blätter schwimmen, die Wurzeln sind im Boden.'],
    ['rainbow', 'Regenbogen', 'Er entsteht, wenn Sonne auf Wassertropfen scheint.'],
    ['jellyfish', 'Qualle', 'Eine Qualle besteht fast ganz aus Wasser.']
  ],
  start(el, api) { return buehne(el, api, this, bau); }
};
export default spiel;

function bau(S) {
  const L = S.leicht, st = S.stufe, P = PLAN[st - 1], hat = x => P.idee === x || P.mit.includes(x), los = saat(st * 101 + S.nr * 37 + (L ? 5 : 0));
  const fam = FAMILIEN[S.etappe].slice(0, L ? 4 : 5).map(([f, zeichen, tiere]) => ({ f, zeichen, tiere })), alle = fam.flatMap(q => q.tiere), famVon = n => fam.find(q => q.tiere.includes(n));
  const ziel = L ? [6, 7, 7, 7, 7, 7, 7, 7, 6, 8][st - 1] : [7, 7, 8, 8, 8, 8, 8, 8, 7, 9][st - 1], kGold = (L ? [4, 5, 6, 5, 4, 6, 5, 6, 3, 6] : [5, 6, 7, 6, 5, 7, 5, 6, 5, 7])[st - 1], kKrone = (L ? [8, 10, 20, 14, 10, 16, 10, 13, 8, 17] : [9, 13, 22, 18, 11, 18, 11, 18, 9, 21])[st - 1], partyZeit = 11;
  // Wunschliste: von Runde zu Runde anders, aber nicht ausgewürfelt; jede Farbe kommt früh einmal dran.
  const wuensche = (() => { const a = alle.slice(); for (let i = a.length - 1; i > 0; i--) { const j = los() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } const l = a.slice(0, ziel); return [...l, ...l.slice(0, 4)]; })(); // hintere Hälfte: Zugabe, die Tierkinder
  const welt = blasenwelt(S), G = welt.G, blasen = [], fluege = [], imWasser = [], perlen = Array(ziel).fill(null), goldFlug = [];
  let R = 40, gr = 100, W = {}, naechste = 0, erstwarte = 1.6, wunsch = null, wunschIn = 2.4, wunschDa = 0, sucht = 0, gefundenN = 0, gold = 0, krone = false, kronePunkte = 0, rekordKette = 0, summe = 0, fehlgriffe = 0, alarm = 0, wirr = 0, trueb = 0, kichern = 0, party = false, zielDa = false, wind = 0, freude = 0, pusten = 0, staunt = 0, lupe = 0, hut = null, hutDa = 0, letzteFam = null, goldAn = null, goldStufe = 0, goldErklaert = S.nr > 6, goldTon = 0, popTon = 0, zeiger = null, gedrueckt = null, zug = { x: 0, y: 0, t: 0 }, windTon = 0, leisteP = null, leisteEl = null;
  let schlange = null, stern = null, wal = null, enten = null, ballon = null, herzen = false, extraDa = false;
  const wann = {}; // Termine der besonderen Blasen
  if (hat('riese')) wann.riese = P.idee === 'riese' ? 6 : 26; if (hat('regen')) wann.regen = P.idee === 'regen' ? 5 : 15; if (hat('schlange')) wann.schlange = P.idee === 'schlange' ? 6 : 36; if (hat('stern')) wann.stern = 5; if (hat('eis')) wann.eis = P.idee === 'eis' ? 4 : 18; if (hat('innen')) wann.innen = P.idee === 'innen' ? 4 : 12;
  const extra = S.ueberraschung ? ['enten', 'wal', 'herzen', 'ballon'][(S.nr / 5 - 1) % 4] : ''; if (extra === 'herzen') herzen = true;

  /** Ansagen: höchstens alle 4 Sekunden, die neueste wartet. */
  let sagT = -9, sagWart = '';
  function sagen(t) { sagWart = t; }
  function sagSchritt() { if (sagWart && S.zeit - sagT > 4) { sagT = S.zeit; S.sag(sagWart); sagWart = ''; } }

  // ---------- Größe ----------
  function groesse() { const { w, h } = S, q = S.quer; R = klemme(Math.min(w, h) * (q ? .074 : .1), 33, 64) * (L ? 1.13 : 1); welt.groesse(); W = G.W; gr = G.gr; leisteP = null; const ruf = S.wurzel.querySelector('.kl-ruf'), eng = w < 760; ruf.classList.toggle('sb-eng', eng); ruf.style.setProperty('--mitte', eng ? '50%' : `${Math.max(w / 2, 500)}px`); if (eng) G.decke = 122; }

  // ---------- Blasen ----------
  const frei = () => alle.filter(n => !wuensche.slice(0, Math.min(ziel, gefundenN)).includes(n) && !blasen.some(b => b.tier === n || b.innen?.tier === n) && !schlange?.seg.some(b => b.tier === n));
  const gesucht = () => wunsch ? wunsch.liste[wunsch.i] : null;
  function neu(o = {}) {
    let q = o.fam; if (!q) { q = gesucht() && !party && Math.random() < klemme((sucht - (L ? 3.4 : 2.5)) / 3, 0, .72) ? famVon(gesucht()) : letzteFam && Math.random() < .28 ? letzteFam : wahl(party ? fam.slice(0, 3) : fam); letzteFam = q; }
    let tier = o.tier || null; if (!tier && !o.leer && !o.art && !party && blasen.reduce((s, b) => s + (b.tier ? 1 : 0), 0) < (L ? 4 : 6) && Math.random() < (L ? .42 : .48)) { const l = frei().filter(n => n !== gesucht()); if (l.length) { tier = wahl(l); q = famVon(tier); } }
    const b = { fam: q, f: q.f, zeichen: q.zeichen, tier, klein: !!o.klein, art: o.art || '', x: o.x ?? G.mund.x, y: o.y ?? G.mund.y, r: 4, zr: (o.r || R) * zufall(.88, 1.14), vx: o.vx ?? zufall(20, 120), vy: o.vy ?? -zufall(50, 110), t: 0, p: zufall(T), leben: zufall(16, 23), eb: 0, tipp: 0, warte: -1, folge: 0, eis: o.eis || 0, innen: o.innen || null, kette: null, von: null }; blasen.push(b); return b;
  }
  const farbeVon = b => b.art === 'regen' ? '#ffffff' : b.art === 'stern' ? '#ffe27a' : b.art === 'riese' ? '#b8a4ff' : b.f;
  function platzen(b) {
    if (b.weg) return; b.weg = true; let i = blasen.indexOf(b); if (i >= 0) blasen.splice(i, 1); if (schlange) { i = schlange.seg.indexOf(b); if (i >= 0) schlange.seg.splice(i, 1); } summe++; const f = farbeVon(b), k = b.kette, folge = k ? k.k++ : 0;
    S.teile.neu(b.x, b.y, S.form('ring', heller(f, .35)), { leben: .32, r: b.r * .9, r2: b.r * 1.55, a: .9, luft: 0 }); const n = S.ruhig ? 4 : folge > 6 ? 6 : 9; for (let j = 0; j < n; j++) { const a = j / n * T + zufall(.5), v = zufall(90, 230); S.teile.neu(b.x + Math.cos(a) * b.r * .7, b.y + Math.sin(a) * b.r * .7, S.form(b.eis || j % 4 === 3 ? 'funke' : 'punkt', j % 3 ? f : '#ffffff'), { vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, g: 420, luft: 1.5, leben: zufall(.35, .7), r: zufall(3, 8) }); }
    if (S.zeit > popTon) { popTon = S.zeit + .175; S.klang.leiter(k ? Math.min(14, k.ton = (k.ton ?? -1) + 1) : folge % 5, { art: folge % 2 ? 'zupf' : 'vibra', laut: .2 }); if (folge < 1) S.klang.schlag('tropfen', { laut: .55, rate: klemme(R / b.r, .6, 1.4) * zufall(.92, 1.08) }); else if (b.eis) S.klang.schlag('glas2', { laut: .45, rate: 1.3 }); }
    for (const q of blasen) if (q.eis === 2 && Math.hypot(q.x - b.x, q.y - b.y) < (q.r + b.r) * 1.3 + 10) { q.eis = 1; q.eb = 1; }
    if (b.innen) { const q = neu({ fam: b.innen.fam, tier: b.innen.tier, klein: b.klein, leer: !b.innen.tier, x: b.x, y: b.y, vx: zufall(-20, 20), vy: -30, r: R * .86 }); q.r = b.r * .52; q.eb = .8; q.leben = 26; }
    if (b.tier) tierRaus(b);
    if (k && k.k >= k.n) ketteFertig(k, b);
  }
  function tierRaus(b) {
    if (b.tier === gesucht() && S.phase === 'spiel') {
      const nr = gefundenN++; if (b.kette) b.kette.wunsch = true; wunsch.i++; sucht = 0; freude = 1.5; S.punkte += 10; fluege.push({ art: 'tier', bild: b.tier, f: b.f, nr, x: b.x, y: b.y, r: b.r, t: 0 }); S.api.ton('gut', { reihe: nr + 1, laut: .8 }); S.funkeln(b.x, b.y, 12, [b.f, '#ffffff', '#ffe27a'], 1.2); if (wunsch.i >= wunsch.liste.length) { wunsch = null; wunschIn = L ? 2 : 1.6; } else { wunschDa = .6; ansage(); }
      if (gefundenN === ziel) { wunsch = null; wunschIn = 4.2; zielDa = true; lupe = .5; } if (gefundenN >= wuensche.length) wunschIn = 1e9;
    } else fluege.push({ art: 'tschuess', bild: b.tier, x: b.x, y: b.y, r: b.r, t: 0 });
  }
  function ketteFertig(k, b) {
    const n = k.k; k.n = 1e9; if (n < 3 && !(k.wunsch && n >= 2)) return; if (k.wunsch && n > rekordKette) rekordKette = n; S.punkte += n; const g = k.wunsch && k.klar && n >= kGold; if (n >= 3) S.schwebe(n + 'er-Kette!', klemme(b.x, 120, S.w - 120), Math.max(130, b.y - R), g ? '#ffe27a' : '#ffffff', 34 + Math.min(20, n * 2)); if (party) return;
    if (n >= 7) { lupe = .4; S.wackel = 4; S.funkeln(b.x, b.y, 20, RB, 1.6); } if (!g) { if (n >= 5 && gesucht()) for (let i = 0; i < 2; i++) neu({ fam: famVon(gesucht()), leer: 1 }); return; }
    freude = 1.6; const i = gold++; S.punkte += 10; goldFlug.push({ x: b.x, y: b.y, t: 0, i: Math.min(i, 2), krone: false }); if (n >= kKrone && !krone) { krone = true; goldFlug.push({ x: b.x, y: b.y, t: -.35, i: 3, krone: true }); S.rufe('Meisterkette!', 'crown', 1.8); sagen('Wow! Eine Meisterkette!'); S.api.ton('fanfare', { laut: .8 }); }
  }

  // ---------- Antippen ----------
  const nah = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < (a.r + b.r) * 1.32 + 12;
  const bereit = b => b.warte < 0 && !b.weg && b.r > 12;
  function gruppe(b) { // zusammenhängende Blasen gleicher Farbe; die Regenbogenblase verbindet alle Farben um sich herum
    const l = [b], tiefe = new Map([[b, 0]]); for (let i = 0; i < l.length; i++) { const a = l[i], joker = a.art === 'regen'; for (const q of blasen) { if (tiefe.has(q) || !bereit(q) || q.eis === 2 || q !== b && q.tier && q.tier === gesucht() || q.art === 'riese' || q.art === 'stern') continue; if (!joker && q.art !== 'regen' && q.f !== a.f) continue; const d = Math.hypot(q.x - a.x, q.y - a.y); if (d < (q.r + a.r) * 1.32 + 12 + (joker ? R * 1.5 : 0)) { tiefe.set(q, tiefe.get(a) + 1); q.von = a; l.push(q); } } } return [l, tiefe];
  }
  function zuende(b) { const l = gruppe(b)[0], k = { n: l.length, k: 0, klar: trueb <= 0 }, takt = Math.min(.11, 1.7 / l.length); b.von = null; l.forEach((q, i) => { q.warte = i * takt; q.kette = k; }); return l; }
  function tippe(px, py) {
    if (enten && entenTipp(px, py)) return; if (ballon && Math.hypot(px - ballon.x, py - ballon.y) < gr * .75) { ballon.vy = -190; ballon.vx += (ballon.x - px) * 2.4; ballon.eb = 1; S.api.ton('sprung'); for (let i = 0; i < 2; i++) neu({ x: ballon.x, y: ballon.y - gr * .5, vx: zufall(-120, 120), leer: 1 }); return; }
    if (schlange && Math.hypot(px - schlange.kx, py - schlange.ky) < R * 1.15) { schlange.lach = 1; S.klang.schlag('rassel', { laut: .5 }); S.klang.schlag('rassel', { in: .12, laut: .4 }); return; }
    let b = null, bd = 1e9; for (const q of blasen) { if (!bereit(q)) continue; const d = Math.hypot(q.x - px, q.y - py) - q.r * (L ? 1.26 : 1.12); if (d < 0 && d < bd) { bd = d; b = q; } }
    if (!b) { if (welt.tipp(px, py)) return; S.teile.neu(px, py, S.form('ring', '#ffffff'), { leben: .3, r: 5, r2: 24, a: .8 }); S.klang.schlag('tropfen2', { laut: .16, rate: 1.5 }); durcheinander(1); return; }
    if (kichern > 0 && !party) { kichern = Math.min(2.6, kichern + .45); b.eb = 1; const a = Math.atan2(b.y - py, b.x - px) || zufall(T); b.vx += Math.cos(a) * 170; b.vy += Math.sin(a) * 170; return; }
    if (b.art === 'riese') { b.tipp++; b.eb = 1; S.klang.leiter(b.tipp, { art: 'floete', laut: .16 }); S.klang.schlag('tropfen', { laut: .4, rate: .55 }); S.funkeln(px, py, 6, ['#ffffff', '#ffe27a', '#ff9fc0'], .7); if (b.tipp >= (L ? 4 : 5)) riesePlatzt(b); return; }
    if (b.eis === 2) { b.eis = 1; b.eb = 1; S.klang.schlag('glas', { laut: .7, rate: .9 }); for (let i = 0; i < 5; i++) S.teile.neu(px, py, S.form('funke', '#e4f6ff'), { vx: zufall(-90, 90), vy: zufall(-120, 10), g: 300, leben: .5, r: zufall(4, 8) }); return; }
    if (b.art === 'stern') { sternLos(b); return; }
    const l = zuende(b), treffer = b.tier && b.tier === gesucht(); if (b.art === 'regen') { S.teile.neu(b.x, b.y, regenring(), { leben: .8, r: b.r, r2: R * 5.5, a: .9, luft: 0 }); S.klang.schlag('windspiel-auf', { laut: .35, rate: 1.2 }); }
    if (!treffer && l.length < 3 && !party) { fehlgriffe++; trueb = 3.8; /* Danebengegriffen: Der Goldglanz ist kurz weg. */ durcheinander(l.some(q => q.tier) ? 1.3 : 1); } else if (treffer) wirr = 0;
  }
  /** Wildes Tippen: Die Blasen kichern und hüpfen kurz weg. Kostet nur einen Augenblick. */
  function durcheinander(x) { if (party || S.phase !== 'spiel') return; wirr += x; if (wirr < 3) return; wirr = 0; alarm++; kichern = L ? 2 : 2.2; const wb = blasen.find(q => q.tier && q.tier === gesucht()); if (wb && !wb.innen && wb.art !== 'seg') { wb.weg = true; blasen.splice(blasen.indexOf(wb), 1); fluege.push({ art: 'tschuess', bild: wb.tier, x: wb.x, y: wb.y, r: wb.r, t: 0 }); sucht = -1.2; } staunt = 1.4; S.rufe('Hihi! Schau genau!', 'eyes', 1.5); if (alarm % 4 === 1) sagen('Schau genau!'); [0, .1, .2, .32].forEach((t, i) => S.klang.note('marimba', 79 + [4, 7, 4, 9][i], { in: t, laut: .4, fest: false })); for (const b of blasen) { b.eb = 1; const a = zufall(T); b.vx += Math.cos(a) * 120; b.vy += Math.sin(a) * 90; } }
  const regenring = () => S.merke('regenring', 200, 200, g => { RB.forEach((f, i) => { g.strokeStyle = f; g.lineWidth = 6; kreis(g, 100, 100, 95 - i * 5.5); g.stroke(); }); });
  function riesePlatzt(b) {
    blasen.splice(blasen.indexOf(b), 1); b.weg = true; S.punkte += 5; S.api.ton('stufe'); S.klang.schlag('becken', { laut: .3 }); S.wackel = 5; lupe = .35; S.funkeln(b.x, b.y, 26, [...RB, '#ffffff'], 1.9); const zwei = [gesucht() ? famVon(gesucht()) : letzteFam || fam[0]]; zwei.push(wahl(fam.filter(q => q !== zwei[0]))); const n = L ? 9 : 11;
    for (let i = 0; i < n; i++) { const a = i / n * T, q = neu({ fam: zwei[i < n / 2 ? 0 : 1], leer: 1, x: b.x + Math.cos(a) * b.r * .55, y: b.y + Math.sin(a) * b.r * .55, vx: Math.cos(a) * 120, vy: Math.sin(a) * 90, r: R * .8 }); q.r = 14; } hut = b.hut; hutDa = 0; fluege.push({ art: 'hut', bild: b.hut, x: b.x, y: b.y, r: b.r * .7, t: 0 }); freude = 2;
  }
  function sternLos(b) { blasen.splice(blasen.indexOf(b), 1); b.weg = true; stern = { t: 0, x: b.x, y: b.y, x0: b.x, y0: b.y, n: 0, fam: gesucht() ? famVon(gesucht()) : letzteFam || fam[0] }; S.klang.schlag('glocken-lauf', { laut: .4 }); goldTon = 2.6; S.funkeln(b.x, b.y, 16, ['#ffe27a', '#ffffff'], 1.4); freude = 1.5; }
  function entenTipp(px, py) { for (const e of enten.l) if (!e.an && Math.hypot(px - e.x, py - e.y + e.s * .2) < e.s * .62) { e.an = 1; e.hop = 1; const m = ENTCHEN[enten.n++ % 11]; S.klang.note('klarinette', m + 12, { dauer: .3, laut: .55 }); S.klang.note('glocken', m + 24, { laut: .22 }); S.teile.neu(e.x, e.y - e.s * .7, S.form('note', '#ffe27a'), { vy: -90, leben: .9, r: 14, r2: 8 }); if (enten.n === 11) { S.api.ton('jubel', { laut: .7 }); S.funkeln(e.x, e.y - 30, 20, RB, 1.4); enten.l.forEach(q => { q.hop = 1; }); freude = 2; } return true; } return false; }

  // ---------- Wünsche ----------
  function ansage() { const n = gesucht(); if (n) sagen(wunsch.klein ? 'Das Kleine will auch baden!' : wunsch.schatten ? 'Wer ist der Schatten?' : 'Such ' + WEN[n] + '!'); }
  function neuerWunsch() { const klein = gefundenN >= ziel, k = hat('doppel') && (klein || gefundenN + 1 < ziel) && (P.idee === 'doppel' || gefundenN % 3 === 1) ? 2 : 1; for (let j = gefundenN; j < gefundenN + k; j++) { let m = 1e9, w = j; for (let i = j; i < Math.min(j + 4, klein ? wuensche.length : ziel); i++) { const f = famVon(wuensche[i]).f, z = blasen.filter(b => b.f === f).length + (i - j) * .5; if (z < m) { m = z; w = i; } } if (!klein) [wuensche[j], wuensche[w]] = [wuensche[w], wuensche[j]]; } if (!klein) for (let i = 0; i < 4; i++) wuensche[ziel + i] = wuensche[i];
    wunsch = { liste: wuensche.slice(gefundenN, gefundenN + k), i: 0, klein, schatten: hat('schatten') && (gefundenN % 2 === 0 || !L) }; wunschDa = 0; sucht = 0; S.klang.leiter(7, { art: 'glocke', laut: .14 }); S.klang.leiter(9, { art: 'glocke', laut: .14, wann: S.klang.jetzt() + .12 }); ansage(); }
  function sorgeFuerWunsch() { const n = gesucht(); if (!n) return; const da = blasen.some(b => b.tier === n || b.innen?.tier === n); if (da) return; const q = famVon(n); if (hat('innen') && Math.random() < (P.idee === 'innen' ? .75 : .3)) neu({ fam: wahl(fam.filter(x => x !== q)), leer: 1, innen: { fam: q, tier: n }, klein: wunsch.klein, r: R * 1.22 }); else neu({ fam: q, tier: n, klein: wunsch.klein, eis: hat('eis') && Math.random() < .5 ? 2 : 0, r: R * 1.05 }); pusten = 1; }

  /** Leuchtet die Kette am Wunschtier golden? (goldStufe 1 = Goldring, 2 = Krone) */
  function goldPruefen(dt) {
    goldTon -= dt; const n = gesucht(), b = n && kichern <= 0 && trueb <= 0 && blasen.find(q => q.tier === n && bereit(q) && q.eis !== 2); if (!b) { goldAn = null; goldStufe = 0; return; } const l = gruppe(b)[0], st2 = l.length >= kKrone ? 2 : l.length >= kGold ? 1 : 0;
    if (st2 > goldStufe && goldTon <= 0) { goldTon = 1.4; for (let i = 0; i < 3; i++) S.klang.leiter((st2 > 1 ? 7 : 4) + i, { art: 'glocke', laut: .13, wann: S.klang.jetzt() + i * .09 }); if (!goldErklaert && st2) { goldErklaert = true; S.rufe('Goldkette! Tipp!', 'glowing-star', 1.6); sagen('Die Kette leuchtet golden. Jetzt tippen!'); } } goldStufe = st2; goldAn = st2 ? new Set(l) : null;
  }

  // ---------- Besondere Gäste ----------
  function besonderes(name) {
    const { w, h } = S; pusten = 1;
    if (name === 'riese' && !blasen.some(b => b.art === 'riese')) { const b = neu({ art: 'riese', x: w * zufall(.42, .6), y: W.y - 20, r: Math.min(w, h) * .18, vx: 0, vy: -60 }); b.leben = 1e9; b.hut = wahl(HUETE.filter(q => q !== hut)); S.api.ton('wusch'); }
    if (name === 'regen' || name === 'stern') { const b = neu({ art: name, r: R * 1.05 }); b.leben = 26; S.api.ton('glitzer', { laut: .6 }); }
    if (name === 'innen') { const l = frei().filter(n => n !== gesucht()), n = l.length ? wahl(l) : null, q = n ? famVon(n) : wahl(fam); neu({ fam: wahl(fam.filter(x => x !== q)), leer: 1, innen: { fam: q, tier: n }, r: R * 1.22 }); }
    if (name === 'eis') neu({ eis: 2 });
    if (name === 'schlange' && !schlange) {
      const n = L ? 9 : 12, d = R * 1.62, dir = S.nr % 2 ? 1 : -1, seg = [], w1 = gesucht(); let q = wahl(fam), rest = 0; for (let i = 0; i < n; i++) { if (rest <= 0) { q = wahl(fam.filter(x => x !== q)); rest = 2 + (Math.random() * 2 | 0); } rest--; const b = neu({ fam: q, leer: 1, r: R * .92, x: -200, y: -200 }); b.art = 'seg'; b.u = -(i + 1) * d; b.r = b.zr = R * .9; b.leben = 1e9; seg.push(b); }
      if (w1 && !blasen.some(b => b.tier === w1)) { const b = seg[n / 2 | 0]; b.fam = famVon(w1); b.f = b.fam.f; b.zeichen = b.fam.zeichen; b.tier = w1; }
      schlange = { seg, u: 0, d, dir, y: h * (S.quer ? .36 : .34), amp: h * (S.quer ? .1 : .07), kx: -99, ky: 0, lach: 0, voll: n }; S.klang.schlag('rassel', { laut: .5 }); S.klang.schlag('rassel', { in: .15, laut: .5 });
    }
  }
  function erklaere(name) { const q = PLAN.find(x => x.idee === name); if (q && P.idee === name && name !== 'tiere') { S.rufe(q.titel + '!', q.bild, 2.1); sagen(q.sag); } }
  function ueberraschung() {
    extraDa = true; const { w, h } = S; if (extra === 'enten') { const s = klemme(h * .1, 46, 84); enten = { n: 0, l: Array.from({ length: 11 }, (_, i) => ({ x: w + s + i * s * 1.12, y: h * [.93, .93, .87, .87][S.etappe], s, an: 0, hop: 0 })) }; S.rufe('Entenparade!', 'duck', 2); sagen('Tippe die Entchen an! Sie singen.'); S.api.ton('auf'); }
    if (extra === 'wal') { wal = { t: 0, n: 0 }; S.rufe('Besuch vom Wal!', 'spouting-whale', 2); sagen('Schau, ein großer Wal!'); S.klang.note('celli', 48, { dauer: 1.4, laut: .6 }); S.klang.note('celli', 55, { in: .5, dauer: 1.4, laut: .5 }); }
    if (extra === 'ballon') { ballon = { x: G.fig.x, y: G.fig.y - gr * .6, vx: 60, vy: -120, t: 0, eb: 1, da: 0 }; S.rufe(S.api.figur.name + ' fliegt!', 'bubbles', 2); sagen('Schubs mich an!'); S.api.ton('auf'); }
  }
  function starteParty() { if (party) return; party = true; wunsch = null; wunschIn = 1e9; goldAn = null; goldStufe = 0; kichern = 0; wunschDa = Math.min(wunschDa, .4); S.rufe('Schaumparty!', 'bubbles', 2); sagen('Schaumparty! Alles darf platzen!'); S.api.ton('stufe'); S.klang.tempo(1.06); freude = 99; for (const b of blasen) b.leben += 14; }

  // ---------- Anzeige oben: drei Goldringe und die Krone ----------
  function leiste() { S.wurzel.insertAdjacentHTML('afterbegin', '<style>.kl-ruf:not(.bleibt){top:8px;left:var(--mitte,50%);padding:9px 20px 6px;font-size:clamp(20px,3.4vmin,28px)}.kl-ruf.sb-eng:not(.bleibt){top:66px}</style>'); const p = S.wurzel.querySelector('[data-p]'); p.style.padding = '0 14px 0 12px'; p.innerHTML = `<svg viewBox="0 0 150 40" style="width:${S.w < 420 ? 118 : 146}px;height:40px">${[0, 1, 2].map(i => `<g data-g="${i}"><circle cx="${19 + i * 28}" cy="20" r="9.5" fill="none" stroke="#2b2140" stroke-opacity=".3" stroke-width="11"/><circle cx="${19 + i * 28}" cy="20" r="9.5" fill="none" stroke="#f3e6cc" stroke-width="6.5"/></g>`).join('')}<g data-g="3" opacity=".3"><path d="M105 30 101 12l9 7 9-11 9 11 9-7-4 18z" fill="#2b2140" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/></g></svg>`; leisteEl = p; }
  function leisteAn(i) { const g = leisteEl?.querySelector(`[data-g="${i}"]`); if (!g) return; if (i < 3) g.innerHTML = `<circle cx="${19 + i * 28}" cy="20" r="9.5" fill="none" stroke="#2b2140" stroke-width="11"/><circle cx="${19 + i * 28}" cy="20" r="9.5" fill="none" stroke="#ffc233" stroke-width="6.5"/><ellipse cx="${12.4 + i * 28}" cy="13.4" rx="3.6" ry="1.6" fill="#fff6e6" transform="rotate(-45 ${12.4 + i * 28} 13.4)"/>`; else { g.setAttribute('opacity', '1'); g.querySelector('path').setAttribute('fill', '#ffc233'); } leisteEl.classList.remove('hops'); void leisteEl.offsetWidth; leisteEl.classList.add('hops'); }
  function leisteOrt(i) { if (!leisteP && leisteEl) { const a = S.wurzel.getBoundingClientRect(), q = leisteEl.querySelector('svg').getBoundingClientRect(); leisteP = { x: q.left - a.left, y: q.top - a.top, b: q.width }; } const p = leisteP || { x: 110, y: 14, b: 146 }; return { x: p.x + p.b * (i < 3 ? 19 + i * 28 : 118) / 150, y: p.y + 20 }; }

  /** Platz im Wasser; Tierkinder sitzen klein neben ihren Eltern. */
  function platz(nr) { const p = G.plaetze[nr % ziel % G.plaetze.length]; if (nr < ziel) return p; const s = nr % 2 ? 1 : -1; return { x: p.x + s * p.s * .56, y: p.y + p.s * .07, s: p.s * .58, vorn: 1 }; }

  // ---------- Schritt ----------
  function blasenSchritt(dt) {
    const { w, h } = S, wf = gesucht() && famVon(gesucht()).f, wk = klemme((sucht - (L ? 3.6 : 2.6)) / 3, 0, 1), wb = wk > 0 && blasen.find(b => b.tier === gesucht() && b.art !== 'seg');
    for (let i = blasen.length - 1; i >= 0; i--) {
      const b = blasen[i]; if (!b) continue; b.t += dt; b.eb = Math.max(0, b.eb - dt * 1.6); if (b.warte >= 0) { b.warte -= dt; if (b.warte < 0) { platzen(b); if (i > blasen.length) i = blasen.length; } continue; } if (b.art === 'seg') continue;
      const riese = b.art === 'riese', dick = riese ? 1 + b.tipp * .05 : 1; b.r = misch(b.r, b.zr * dick, 1 - Math.exp(-3.2 * dt)); const oben = G.decke + b.r, ruhe = riese ? h * .34 : oben + (b.p / T) * h * G.ruhe, zvy = b.y > ruhe ? -(L ? 34 : 46) * (riese ? 1.4 : 1) * (party ? 2 : 1) : 5, zieh = 1 - Math.exp(-1.1 * dt);
      b.vx = misch(b.vx, wind + Math.sin(b.t * .9 + b.p) * 14, zieh); b.vy = misch(b.vy, zvy + Math.cos(b.t * 1.3 + b.p) * 9, zieh);
      for (let j = i - 1; j >= 0; j--) {
        const q = blasen[j]; if (q.warte >= 0) continue; const dx = q.x - b.x, dy = q.y - b.y, d = Math.hypot(dx, dy) || 1, s = b.r + q.r; if (d < s) { const k = (s - d) / d * 5 * dt, gb = riese || b.art === 'seg' ? .1 : 1, gq = q.art === 'riese' || q.art === 'seg' ? .1 : 1; b.x -= dx * k * gb * .6; b.y -= dy * k * gb * .6; if (q.art !== 'seg') { q.x += dx * k * gq * .6; q.y += dy * k * gq * .6; } }
        else if (b.f === q.f && !b.art && !q.art && d < s * 2.2) { const k = (b.f === wf ? 6 : 26) * dt / d; b.vx += dx * k; b.vy += dy * k; q.vx -= dx * k; q.vy -= dy * k; if (d < s * 1.3) { const m = 1 - Math.exp(-1.5 * dt), mx = (b.vx + q.vx) / 2, my = (b.vy + q.vy) / 2; b.vx = misch(b.vx, mx, m); q.vx = misch(q.vx, mx, m); b.vy = misch(b.vy, my, m); q.vy = misch(q.vy, my, m); } }
      }
      if (wb && b !== wb && b.f === wf && !b.art) { const dx = wb.x - b.x, dy = wb.y - b.y, d = Math.hypot(dx, dy) || 1; if (d > (b.r + wb.r) * 1.05) { const k = wk * (L ? 95 : 80) * dt * Math.min(1, d / 160) / d; b.vx += dx * k; b.vy += dy * k; } }
      if (b.t > 1.2 && !ballon) { const dx = b.x - G.fig.x, dy = b.y - (G.fig.y - gr * .74), d = Math.hypot(dx, dy) || 1, m = gr * .5 + b.r * .75; if (d < m) { b.x += dx / d * (m - d) * 2.4 * dt; b.y += dy / d * (m - d) * 2.4 * dt; } }
      if (wunsch && !riese) { const g = wolkeOrt(), dx = b.x - g.x, dy = b.y - g.y, d = Math.hypot(dx, dy) || 1, m = g.s * (wunsch.liste.length > 1 ? 1.1 : .78) + b.r; if (d < m) { b.x += dx / d * (m - d) * 3 * dt; b.y += dy / d * (m - d) * 3 * dt; } }
      b.x += b.vx * dt; b.y += b.vy * dt; if (b.x < b.r + 4) { b.x = b.r + 4; b.vx = Math.abs(b.vx) * .5 + 12; } if (b.x > w - b.r - 4) { b.x = w - b.r - 4; b.vx = -Math.abs(b.vx) * .5 - 12; } if (b.y < oben) { b.y = oben; b.vy = Math.abs(b.vy) * .3; } const unten = h * .8; if (b.y > unten && b.t > 1.5) { b.y = unten; b.vy = -30; }
      if (b.t > b.leben && S.phase === 'spiel' && !riese && b.tier !== gesucht()) { b.weg = true; blasen.splice(i, 1); S.teile.neu(b.x, b.y, S.form('ring', heller(farbeVon(b), .5)), { leben: .4, r: b.r, r2: b.r * 1.3, a: .6 }); }
    }
  }
  function schlangeSchritt(dt) {
    const Q = schlange, { w } = S; Q.lach = Math.max(0, Q.lach - dt); const lang = w + R * 4 + Q.voll * Q.d; Q.u += dt * lang / (L ? 21 : 18); const ort = u => [Q.dir > 0 ? -R * 1.5 + u : w + R * 1.5 - u, Q.y + Math.sin(u * .0088 + 1) * Q.amp]; [Q.kx, Q.ky] = ort(Q.u); let vor = Q.u, vb = null; Q.ort = ort;
    for (const b of Q.seg.slice()) { const soll = vor - Q.d, luecke = soll - b.u; if (luecke > 0) b.u += Math.min(luecke, dt * (luecke > Q.d * .4 ? 330 : 999)); if (b.lueckig && luecke < 6) { b.lueckig = 0; if (vb && vb.f === b.f && bereit(b)) { const [l] = gruppe(b); if (l.length >= 3) { S.schwebe('Nochmal!', b.x, b.y - R, '#9df0d0', 30); zuende(b); } } } if (luecke > Q.d * .5) b.lueckig = 1; [b.x, b.y] = ort(b.u); b.r = b.zr; vor = b.u; vb = b; }
    if (!Q.seg.length && !Q.leer) { Q.leer = 1; Q.lach = 3; S.punkte += 10; S.rufe('Schlange befreit!', 'snake', 1.6); S.api.ton('stern'); goldFlug.push({ x: klemme(Q.kx, 60, w - 60), y: Q.ky, t: 0, i: Math.min(gold++, 2), krone: false }); } if (Q.u > lang + R * 2) { for (const b of Q.seg) { const i = blasen.indexOf(b); if (i >= 0) blasen.splice(i, 1); } schlange = null; }
  }
  function sternSchritt(dt) {
    const Q = stern, { w, h } = S; Q.t += dt; const q = klemme(Q.t / 2.3, 0, 1), a = q * T * 1.5, zx = w * (.5 + .4 * Math.sin(a)), zy = h * (.33 + .2 * Math.sin(a * 2)), ein = K.sanft(klemme(Q.t / .4, 0, 1)); Q.x = misch(Q.x0, zx, ein); Q.y = misch(Q.y0, zy, ein); for (let i = 0; i < 2; i++) S.teile.neu(Q.x + zufall(-9, 9), Q.y + zufall(-9, 9), S.form(i ? 'funke' : 'stern', RB[(Q.t * 20 | 0) % 6]), { vx: zufall(-40, 40), vy: zufall(-30, 60), g: 120, leben: zufall(.4, .8), r: zufall(6, 13) });
    for (const b of blasen) if (bereit(b) && !b.art && !b.innen && b.f !== Q.fam.f && b.tier !== gesucht() && Q.n < (L ? 7 : 9) && Math.hypot(b.x - Q.x, b.y - Q.y) < b.r + R * .8) { b.fam = Q.fam; b.f = Q.fam.f; b.zeichen = Q.fam.zeichen; b.tier = null; b.eis = 0; b.eb = 1; b.leben = b.t + 16; S.teile.neu(b.x, b.y, S.form('ring', Q.fam.f), { leben: .45, r: b.r * .6, r2: b.r * 1.7, a: .9, luft: 0 }); Q.n++; if (S.zeit > popTon) { popTon = S.zeit + .17; S.klang.leiter(Math.min(12, 2 + Q.n), { art: 'glocke', laut: .16 }); } } if (q >= 1) stern = null;
  }
  function fluegeSchritt(dt) {
    for (let i = fluege.length - 1; i >= 0; i--) {
      const f = fluege[i]; f.t += dt / (f.art === 'tier' ? 1.05 : f.art === 'hut' ? 1 : 1.5); if (f.t < 1) continue; fluege.splice(i, 1); if (f.art !== 'tier') continue;
      const p = platz(f.nr); imWasser.push({ name: f.bild, nr: f.nr, sprung: 0 }); if (f.nr < ziel) perlen[f.nr] = { f: f.f, bild: f.bild, da: 0, gold: f.gold }; for (const q of imWasser) if (q.nr !== f.nr) q.sprung = Math.max(q.sprung, .5);
      S.klang.rausch(.45, { f: 1500, bis: 420, typ: 'bandpass', q: .7, l: .2, a: .01 }); S.klang.schlag('tropfen', { laut: .7, rate: .6 }); S.klang.note('glocken', 84 + [0, 4, 7, 12, 7, 12, 16, 12, 19][f.nr % 9], { in: .1, laut: .3 }); const farbe = G.schaum ? '#ffffff' : G.nacht ? '#a9d8ff' : S.etappe === 2 ? '#ffd3b8' : '#dff8ff'; for (let j = 0; j < (S.ruhig ? 6 : 16); j++) { const a = -Math.PI * (.12 + .76 * j / 15), v = zufall(120, 300) * p.s / 80; S.teile.neu(p.x + Math.cos(a) * p.s * .3, p.y, S.form(G.schaum ? 'punkt' : 'tropfen', farbe), { vx: Math.cos(a) * v * .8, vy: Math.sin(a) * v, g: 620, luft: .6, leben: zufall(.45, .8), r: zufall(4, 10), boden: p.y + p.s * .1 }); } S.teile.neu(p.x, p.y, S.form('ring', '#ffffff'), { leben: .6, r: p.s * .3, r2: p.s * .95, a: .7, luft: 0 });
      if (f.nr + 1 === ziel && S.phase === 'spiel') { S.rufe('Alle Tiere sind da!', 'bathtub', 2); sagen('Geschafft! Alle Tiere sind da!'); S.api.ton('jubel'); S.konfetti(60); freude = 2.5; }
    }
    for (let i = goldFlug.length - 1; i >= 0; i--) { const f = goldFlug[i]; f.t += dt / .8; if (f.t >= 1) { goldFlug.splice(i, 1); leisteAn(f.i); S.klang.note('glocken', 88 + f.i * 4, { laut: .4 }); S.klang.note('harfe', 76 + f.i * 4, { laut: .4 }); } }
  }

  const H = {
    bilder: [...new Set([...fam.map(q => q.zeichen), ...alle, ...HUETE, ...welt.bilder, P.bild, 'bubbles', 'bathtub', 'rainbow', 'glowing-star', 'eyes', 'snake', 'snowflake', 'red-question-mark', 'duck', 'spouting-whale'])], zeichen: 'bubbles', stueck: welt.stueck,
    hilfe: P.idee === 'wind' ? { art: 'wischen', satz: 'Wischen macht Wind, tippen lässt platzen', tasten: [], oben: '16%', warte: 3 } : { art: 'tippen', satz: 'Tippe auf das Tier aus der Wolke', tasten: ['links', 'rechts', 'Leer'], oben: '4%' },
    lage: () => ({ blasen, wunsch: gesucht(), summe, gold, krone, rekordKette, gefundenN, ziel, fehlgriffe, alarm, goldStufe, kichern, party, schlange, enten, kGold, kKrone, R, gruppe, zielDa }),
    groesse, bereit() { S.neuBauen(); leiste(); for (let i = 0; i < (L ? 7 : 9); i++) { const b = neu({ x: S.w * zufall(.3, .9), y: S.h * zufall(.22, .5), vx: 0, vy: -20 }); b.r = b.zr * .8; } S.rufe(P.titel, P.bild, 2.2); sagen(st === 1 || P.idee === 'wind' || P.idee === 'doppel' || P.idee === 'schatten' ? P.sag : 'Hol die Wunschtiere ins Wasser!'); },
    runter(x, y, id) { gedrueckt = id; zeiger = null; zug = { x, y, t: S.zeit }; tippe(x, y); },
    zieh(x, y, id, g) {
      if (!g || gedrueckt !== id) return; const dt = Math.max(.008, S.zeit - zug.t), dx = x - zug.x, dy = y - zug.y, weg = Math.hypot(dx, dy); if (weg < 7) return; const v = Math.min(1500, weg / dt), kraft = (st >= 4 ? 1 : .5) * klemme(v / 700, 0, 1.6) * .34; zug = { x, y, t: S.zeit };
      for (const b of blasen) { if (b.art === 'seg' || b.warte >= 0) continue; const d = Math.hypot(b.x - x, b.y - y), nahe = 1 - d / (R * 4.2); if (nahe <= 0) continue; const k = nahe * kraft * (b.art === 'riese' ? .25 : 1); b.vx = klemme(b.vx + dx / dt * k * .16, -420, 420); b.vy = klemme(b.vy + dy / dt * k * .16, -420, 420); b.eb = Math.max(b.eb, .3 * nahe); }
      if (S.zeit > windTon) { windTon = S.zeit + .3; S.klang.rausch(.42, { f: 500, bis: 1500, typ: 'bandpass', q: .7, l: .07 + kraft * .12, a: .12 }); } if (Math.random() < .6) S.teile.neu(x, y, S.form(['punkt', 'bluete', 'blatt', 'funke'][S.etappe], ['#ffffff', '#ffd0e0', '#ff9f6a', '#e8ff8f'][S.etappe]), { vx: dx / dt * .35, vy: dy / dt * .35 + zufall(-30, 30), leben: zufall(.5, .9), r: zufall(5, 10), r2: 2, dreh: zufall(T), vd: zufall(-4, 4), luft: 1.5 });
    },
    hoch() { gedrueckt = null; },
    taste(k, an) { if (an && k === 'los') { zeiger = zeiger || { x: S.w / 2, y: S.h * .4 }; tippe(zeiger.x, zeiger.y); } },
    schluss() { let i = 0; const k = { n: 1e9, k: 0 }; for (const b of blasen.slice().sort((a, b) => a.x - b.x)) { b.warte = .1 + i++ * .07; b.kette = k; b.innen = null; b.tier = null; } schlange = null; stern = null; wunsch = null; freude = 1e9; kichern = 0; },
    wertung() {
      const alleDa = gefundenN >= ziel,  sterne = alleDa ? gold >= 3 ? 3 : 2 : 1, meister = sterne === 3 && krone, ort = ORT[S.etappe]; let text = alleDa ? `Alle ${ziel} Tiere baden ${ort}!` : gefundenN === 0 ? `Schau in die Wolke: Welches Tier möchte ins Wasser?` : gefundenN === 1 ? `Ein Tier badet schon ${ort}. Es warten noch mehr!` : `${gefundenN} von ${ziel} Tieren baden schon ${ort}.`;
      if (meister) text += ` Und du hast eine Meisterkette mit ${rekordKette} Blasen geschafft!`; else if (sterne === 3) text += ` Deine längste Wunschkette hatte ${rekordKette} Blasen. Für den Meisterstern brauchst du ${kKrone}.`; else if (alleDa) text += fehlgriffe > 6 ? ' Für den dritten Stern: Lass falsche Blasen in Ruhe, dann leuchten die Ketten golden!' : ' Für den dritten Stern: Warte dreimal, bis die Kette golden leuchtet!';
      const alt = S.api.merk?.k || {}, best = alt[st] || 0; if (rekordKette > best && best > 0) text += ` ${rekordKette} Blasen: So lang war deine Kette hier noch nie!`;
      return { merk: { k: { ...alt, [st]: Math.max(best, rekordKette) } }, sterne, meister, text, sag: alleDa ? `Alle Tiere baden ${ort}!` : gefundenN ? 'Schön! Es warten noch mehr Tiere.' : 'Schau in die Wolke, da ist ein Tier.' };
    },
    schritt(roh) {
      sagSchritt();      const { w, h } = S; lupe = Math.max(0, lupe - roh); const dt = roh * (lupe > 0 && !S.ruhig ? .42 : 1), t = S.zeit; wind = Math.sin(t * .5) * 13 + Math.sin(t * .23 + 1) * 15; freude = Math.max(0, freude - dt); staunt = Math.max(0, staunt - dt); pusten = Math.max(0, pusten - dt * 2.5); hutDa = Math.min(1, hutDa + dt * .9); wirr = Math.max(0, wirr - dt * .42); kichern = Math.max(0, kichern - dt); trueb = Math.max(0, trueb - dt); welt.schritt(dt);
      const tx = (S.tasten.rechts ? 1 : 0) - (S.tasten.links ? 1 : 0), ty = (S.tasten.runter ? 1 : 0) - (S.tasten.hoch ? 1 : 0); if (tx || ty) { zeiger = zeiger || { x: w / 2, y: h * .4 }; zeiger.x = klemme(zeiger.x + tx * dt * 520, 10, w - 10); zeiger.y = klemme(zeiger.y + ty * dt * 520, 60, h - 10); }
      if (S.phase === 'spiel') {
        erstwarte -= dt; naechste -= dt; const lose = blasen.length - (schlange?.seg.length || 0), max = party ? (L ? 24 : 30) : L ? 14 : 20;
        if (naechste <= 0 && lose < max && erstwarte < 0) { if (party) { const b = neu({ x: w * zufall(.1, .92), y: G.nachtief ? h * zufall(.6, .75) : W.y - gr * .1, vx: zufall(-30, 30), vy: -zufall(120, 220), leer: 1 }); b.p *= .9; naechste = .13; } else { neu({ eis: hat('eis') && Math.random() < .16 ? 2 : 0 }); pusten = 1; naechste = (L ? zufall(.6, .95) : zufall(.42, .72)) * (lose < 7 ? .4 : 1); } }
        for (const k of ['riese', 'regen', 'schlange', 'stern', 'eis', 'innen']) if (wann[k] !== undefined && S.t > wann[k] && S.rest > partyZeit + 2) { if (!wann['_' + k]) { wann['_' + k] = 1; erklaere(k); } besonderes(k); wann[k] = S.t + { riese: 27, regen: P.idee === 'regen' ? 11 : 17, schlange: 33, stern: 15, eis: 7, innen: P.idee === 'innen' ? 7 : 13 }[k]; }
        if (S.rest < partyZeit) starteParty(); else goldPruefen(dt);
        if (extra && !extraDa && S.t > 30) ueberraschung();
        if (!wunsch) { wunschIn -= dt; if (wunschIn <= 0 && gefundenN < wuensche.length && S.rest > partyZeit + 3) neuerWunsch(); } else { wunschDa = Math.min(1, wunschDa + dt * 2.6); sucht += dt; if (sucht > .7) sorgeFuerWunsch(); }
        if (zeiger === null && !S.ruhig && kichern <= 0 && Math.random() < dt * .5 && blasen.length) wahl(blasen).eb = .25;
      } else if (S.phase === 'ende') { naechste -= dt; if (naechste < 0 && blasen.length < 7) { naechste = 1.4; const b = neu({ leer: 1 }); b.leben = 1e9; pusten = 1; } }
      blasenSchritt(dt); if (schlange) schlangeSchritt(dt); if (stern) sternSchritt(dt); fluegeSchritt(dt); for (const p of perlen) if (p) p.da = Math.min(1, p.da + dt * 1.2);
      for (const q of imWasser) { q.sprung = Math.max(0, q.sprung - dt * 1.5); if ((party || S.phase === 'ende') && q.sprung <= 0 && Math.random() < dt * .7) q.sprung = 1; }
      if (wal) { wal.t += dt; if (wal.t > 1.3 && wal.t < 4.6 && wal.t * 5 > wal.n + 6) { wal.n++; const o = walOrt(), b = neu({ x: o.x, y: o.y - gr * 1.5, vx: zufall(-190, 190), vy: -zufall(140, 260), leer: 1, fam: fam[wal.n % 2] }); b.r = 10; if (wal.n % 4 === 1) S.klang.rausch(.5, { f: 900, bis: 2600, typ: 'bandpass', q: .6, l: .12, a: .05 }); } if (wal.t > 7) wal = null; }
      if (enten) { let da = false; for (const e of enten.l) { e.x -= dt * w / 12; e.hop = Math.max(0, e.hop - dt * 1.7); if (e.x > -e.s) da = true; } if (!da) enten = null; }
      if (ballon) { const b = ballon; b.t += dt; b.da = Math.min(1, b.da + dt * 2); b.eb = Math.max(0, b.eb - dt); b.vy = misch(b.vy, b.y > h * .38 ? -42 : 26, 1 - Math.exp(-1.2 * dt)); b.vx = misch(b.vx, Math.sin(b.t * .7) * 90, 1 - Math.exp(-.8 * dt)); b.x = klemme(b.x + b.vx * dt, gr * .8, w - gr * .8); b.y = klemme(b.y + b.vy * dt, G.decke + gr * .8, h * .7); if (b.t > 13 || S.phase === 'ende') { S.funkeln(b.x, b.y, 18, RB, 1.4); S.api.ton('plopp'); fluege.push({ art: 'heim', x: b.x, y: b.y + gr * .5, r: gr, t: 0 }); ballon = null; } }
    },
    male(c) {
      const { w, h } = S, t = S.zeit, z = { wind, freude, perlen }; welt.hinten(c, t, z); if (wal) walMalen(c, t);
      const ord = imWasser.map(q => ({ q, p: platz(q.nr) })).sort((a, b) => a.p.y - b.p.y), tier = o => tierImWasser(S, c, o.q.name, o.p.x, o.p.y, o.p.s, t, o.q.nr, { schaum: G.schaum, sprung: o.q.sprung, nacht: G.nacht });
      for (const o of ord) if (G.nachtief || !o.p.vorn) tier(o); const weg = ballon || fluege.some(f => f.art === 'heim'); if (!weg) held(c, t, G.fig.x, G.fig.y); welt.figVorn?.(c, t); welt.zwischen?.(c, t); for (const o of ord) if (!G.nachtief && o.p.vorn) tier(o); welt.vorn(c, t, z);
      if (enten) for (const e of enten.l) { c.save(); c.translate(e.x, e.y - Math.abs(Math.sin(e.hop * Math.PI)) * e.s * .6 + Math.sin(t * 6 + e.x * .02) * 2); c.rotate(Math.sin(t * 6 + e.x * .02) * .07); c.scale(e.s / 110, e.s / 110); c.fillStyle = 'rgba(30,30,60,.18)'; oval(c, 0, 38, 44, 8); c.fill(); quietscheente(c, e.hop > .4 ? 1 : 0); c.restore(); }
      baender(c, t); goldband(c, t); for (const b of blasen) if (b.art !== 'seg') blaseMalen(c, b, t); if (schlange) { schlangenleib(c); for (let i = schlange.seg.length - 1; i >= 0; i--) blaseMalen(c, schlange.seg[i], t); schlangenkopf(c, t); }
      if (stern) { c.globalCompositeOperation = 'lighter'; c.drawImage(S.fleck('#ffe27a'), stern.x - R * 2.4, stern.y - R * 2.4, R * 4.8, R * 4.8); c.globalCompositeOperation = 'source-over'; S.bildMale('glowing-star', stern.x, stern.y, R * 1.9, t * 7); }
      if (ballon) { const b = ballon, q = K.ueber(b.da), rr = gr * .78 * q, wa = Math.sin(b.eb * 20) * b.eb * .1; held(c, t, b.x, b.y + gr * .55, true); c.save(); c.translate(b.x, b.y); c.scale((1 + wa) * rr / 97, (1 - wa) * rr / 97); huelleMalen(c, '#8fd3ff', t * .3); c.restore(); }
      for (const f of fluege) flugMalen(c, f, t); wolke(c, t); S.phase !== 'ende' && S.teile.male(c);
      for (const f of goldFlug) { if (f.t < 0) continue; const q = K.sanft(Math.min(1, f.t)), o = leisteOrt(f.i), X = misch(f.x, o.x, q), Y = misch(f.y, o.y, q) - Math.sin(q * Math.PI) * 60, s = misch(R * 1.1, 16, q) * (1 + Math.sin(f.t * Math.PI) * .3); c.globalCompositeOperation = 'lighter'; c.drawImage(S.fleck('#ffd24a'), X - s * 2, Y - s * 2, s * 4, s * 4); c.globalCompositeOperation = 'source-over'; if (f.krone) S.bildMale('crown', X, Y, s * 2.4, Math.sin(f.t * 9) * .2); else { c.drawImage(S.merke('goldring', 64, 64, g => { for (const [f, b] of [['#a8620f', 17], ['#ffc233', 13], ['#ffe27a', 5]]) { g.strokeStyle = f; g.lineWidth = b; kreis(g, 32, 32, 22); g.stroke(); } g.strokeStyle = '#ffffff'; g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); g.arc(32, 32, 23, 3.5, 4.5); g.stroke(); }), X - s, Y - s, s * 2, s * 2); } }
      if (zeiger) { c.strokeStyle = '#2b2140'; c.lineWidth = 7; kreis(c, zeiger.x, zeiger.y, 24); c.stroke(); c.strokeStyle = '#ffc233'; c.lineWidth = 4; c.stroke(); c.fillStyle = '#ffc233'; kreis(c, zeiger.x, zeiger.y, 4); c.fill(); }
    }
  };
  return H;

  // ---------- Malen ----------
  function wolkeOrt() { return G.wolke; }
  function walOrt() { return { x: G.nachtief ? S.w * .62 : W.x + W.b * .2, y: G.nachtief ? S.h * .7 : W.y }; }
  function walMalen(c, t) { const o = walOrt(), q = wal.t < 1 ? K.ueber(wal.t) : wal.t > 5.8 ? 1 - K.rein(Math.min(1, (wal.t - 5.8) / 1.2)) : 1, s = gr * 1.75; c.save(); c.beginPath(); c.rect(0, 0, S.w, o.y + s * .05); c.clip(); S.bildMale('spouting-whale', o.x, o.y - s * .36 * q + s * .5 * (1 - q), s, Math.sin(t * 1.4) * .05); c.restore(); if (!G.schaum) { c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; oval(c, o.x, o.y + s * .05, s * .46, s * .06); c.stroke(); } }
  function held(c, t, X, Y0, frei2) {
    const hop = freude > 0 && !frei2 ? Math.abs(Math.sin(t * 8)) * gr * .09 : 0, Y = Y0 - hop, wackelt = kichern > 0 ? Math.sin(t * 22) * .05 : 0; const nass = G.nass && !frei2, wl = G.fig.y - gr * .17; if (nass) { c.save(); c.beginPath(); c.rect(0, 0, S.w, wl); c.clip(); } S.male(X, Y, gr * 1.18, 1 - pusten * .03, 1 + .015 * Math.sin(t * 2.2) + pusten * .03, Math.sin(t * 1.1) * .03 + (freude > 0 ? Math.sin(t * 8) * .06 : 0) + wackelt); if (nass) { c.restore(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(X, wl, gr * .36, gr * .05, 0, .1, Math.PI - .1); c.stroke(); const q = (t * .4) % 1; c.globalAlpha = (1 - q) * .5; oval(c, X, wl, gr * (.36 + q * .16), gr * (.05 + q * .03)); c.stroke(); c.globalAlpha = 1; }
    if (hut && hutDa > .85) S.bildMale(hut, X, Y - gr * 1.16, gr * .42, Math.sin(t * 1.1) * .04 - .08); if (frei2) return; const p = G.mund, rr = gr * .13; c.save(); c.translate(p.x, p.y - hop); c.rotate(-.35 + pusten * .12); c.strokeStyle = '#e4487a'; c.lineCap = 'round'; c.lineWidth = gr * .045; c.beginPath(); c.moveTo(-rr * .7, rr * .9); c.lineTo(-gr * .22, gr * .32); c.stroke(); c.fillStyle = 'rgba(190,230,255,.42)'; oval(c, 0, 0, rr * .72, rr); c.fill(); oval(c, 0, 0, rr * .72, rr); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = gr * .012; oval(c, -1.5, -1.5, rr * .74, rr * 1.02); c.stroke(); c.restore();
  }
  /** Zarte Bänder zeigen, welche Blasen zusammen platzen würden. */
  function baender(c, t) {
    c.lineCap = 'round'; for (let i = 0; i < blasen.length; i++) { const a = blasen[i]; if (a.r < 14 || a.art === 'riese' || a.art === 'stern' || a.eis === 2) continue; for (let j = i + 1; j < blasen.length; j++) { const b = blasen[j]; if (b.r < 14 || b.f !== a.f || b.art === 'riese' || b.art === 'stern' || b.eis === 2 || a.art === 'regen' || b.art === 'regen' || !nah(a, b)) continue; const zuend = a.warte >= 0 && b.warte >= 0; if (goldAn?.has(a) && goldAn.has(b)) continue; c.strokeStyle = zuend ? '#ffffff' : heller(a.f, .45); c.globalAlpha = zuend ? .95 : .5 + .12 * Math.sin(t * 4 + i); c.lineWidth = zuend ? 9 : 6; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); } } c.globalAlpha = 1;
  }
  /** Goldene Kette am Wunschtier: breites Leuchtband mit laufenden Funken, bei der Krone in Regenbogenfarben. */
  function goldband(c, t) {
    if (!goldAn) return; const l = [...goldAn], krone2 = goldStufe > 1; c.lineCap = 'round'; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const a = l[i], b = l[j]; if (!nah(a, b)) continue; c.strokeStyle = krone2 ? RB[(i + (t * 5 | 0)) % 6] : '#ffb81f'; c.globalAlpha = .9; c.lineWidth = 13; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); c.strokeStyle = '#fff3b8'; c.lineWidth = 5; c.stroke(); const q = (t * 1.3 + i * .17) % 1; c.globalAlpha = 1; c.drawImage(S.form('funke', '#ffffff'), misch(a.x, b.x, q) - 9, misch(a.y, b.y, q) - 9, 18, 18); } c.globalAlpha = 1;
  }
  /** Umriss einer Blase: Kreis oder (am Herztag) Herz. */
  function form(g, rr, m = g === S.c ? 0 : 100) { if (herzen) herzpfad(g, m, m - rr * .04, rr * .84); else kreis(g, m, m, rr); }
  function huelle(f) {
    return S.merke((herzen ? 'hh' : 'h') + f, 200, 200, g => {
      if (herzen) { g.save(); herzpfad(g, 100, 96, 82); g.fillStyle = schein(g, 100, 100, 20, 112, durch(f, .16), [.6, durch(f, .34)], [.85, durch(f, .6)], durch(f, .85)); g.fill(); g.clip(); g.fillStyle = schein(g, 64, 56, 0, 70, 'rgba(255,255,255,.55)', 'rgba(255,255,255,0)'); g.fillRect(0, 0, 200, 200); g.restore(); herzpfad(g, 100, 96, 82); g.strokeStyle = durch(heller(f, .35), .95); g.lineWidth = 6; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; g.stroke(); return; }
      g.fillStyle = schein(g, 100, 100, 20, 98, durch(f, G.nacht ? .2 : .1), [.55, durch(f, .22)], [.85, durch(f, .56)], [.97, durch(f, .95)], durch(heller(f, .5), .8)); kreis(g, 100, 100, 97); g.fill(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2.5; kreis(g, 100, 100, 96); g.stroke(); g.fillStyle = schein(g, 68, 60, 0, 70, 'rgba(255,255,255,.5)', 'rgba(255,255,255,0)'); kreis(g, 100, 100, 95); g.fill();
    });
  }
  function schiller() { return S.merke('schiller', 200, 200, g => { if (g.createConicGradient) { const q = g.createConicGradient(0, 100, 100); ['rgba(255,120,190,.55)', 'rgba(255,220,120,.4)', 'rgba(130,240,190,.5)', 'rgba(110,190,255,.55)', 'rgba(190,140,255,.5)', 'rgba(255,120,190,.55)'].forEach((f, i) => q.addColorStop(i / 5, f)); g.strokeStyle = q; } else g.strokeStyle = 'rgba(190,220,255,.5)'; for (const [r, b, a] of [[84, 17, .7], [70, 12, .38], [56, 8, .2]]) { g.globalAlpha = a; g.lineWidth = b; kreis(g, 100, 100, r); g.stroke(); } }); }
  function glanz() { return S.merke('glanz', 200, 200, g => { g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.moveTo(34, 78); g.bezierCurveTo(38, 50, 58, 34, 82, 28); g.bezierCurveTo(88, 34, 84, 42, 76, 46); g.bezierCurveTo(60, 54, 52, 66, 48, 82); g.bezierCurveTo(42, 88, 36, 86, 34, 78); g.fill(); kreis(g, 42, 100, 6); g.fill(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(100, 100, 82, .35, 1.05); g.stroke(); }); }
  function frost() { return S.merke('frost', 200, 200, g => { g.fillStyle = schein(g, 80, 70, 10, 100, 'rgba(255,255,255,.35)', [.6, 'rgba(214,240,255,.5)'], 'rgba(190,228,255,.92)'); form(g, 97, 100); g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = i / 9 * T + .2; g.save(); g.translate(100 + Math.cos(a) * 97, 100 + Math.sin(a) * 97); g.rotate(a + Math.PI); g.lineWidth = 3.4; g.beginPath(); g.moveTo(0, 0); g.lineTo(44, 0); g.stroke(); g.lineWidth = 2.2; for (let k = 1; k < 5; k++) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(k * 9, 0); g.lineTo(k * 9 + 9, s * (15 - k * 2.4)); g.stroke(); } g.restore(); } g.restore(); }); }
  function risse() { return S.merke('risse', 200, 200, g => { g.strokeStyle = 'rgba(70,130,190,.85)'; g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round'; const z = saat(4); for (let i = 0; i < 6; i++) { const a = i / 6 * T + z(.5); let x = 100, y = 100; g.beginPath(); g.moveTo(x, y); for (let k = 1; k < 6; k++) { x += Math.cos(a + z(-.6, .6)) * 17; y += Math.sin(a + z(-.6, .6)) * 17; g.lineTo(x, y); } g.stroke(); } }); }
  function huelleMalen(c, f, dreh) { c.drawImage(huelle(f), -100, -100, 200, 200); if (!herzen) { c.save(); c.rotate(dreh); c.drawImage(schiller(), -100, -100, 200, 200); c.restore(); } c.drawImage(glanz(), -100, -100, 200, 200); }
  function blaseMalen(c, b, t) {
    const w1 = b.eb > 0 ? Math.sin(b.eb * 26) * b.eb * .16 : 0, w2 = Math.sin(b.t * 2.1 + b.p) * .025, r = b.r * (b.warte >= 0 ? 1.08 : 1), rx = r * (1 + w1 + w2), ry = r * (1 - w1 - w2), letzt = b.leben - b.t, f = farbeVon(b), such = b.tier && b.tier === gesucht() && sucht > (L ? 7 : 13) || b.innen?.tier && b.innen.tier === gesucht() && sucht > (L ? 7 : 13);
    c.save(); c.translate(b.x, b.y); if (letzt < 1.6 && b.tier !== gesucht()) c.globalAlpha = .55 + .45 * Math.abs(Math.sin(t * 7));
    const golden = goldAn?.has(b); if (golden) { c.globalCompositeOperation = 'lighter'; const a0 = c.globalAlpha; c.globalAlpha = .75 + .2 * Math.sin(t * 6); c.drawImage(S.fleck('#ffc233'), -r * 1.6, -r * 1.6, r * 3.2, r * 3.2); c.globalAlpha = a0; c.globalCompositeOperation = 'source-over'; } else if (G.nacht || b.art === 'regen' || b.art === 'stern' || such) { c.globalCompositeOperation = 'lighter'; const a0 = c.globalAlpha; c.globalAlpha = such ? .6 + .35 * Math.sin(t * 6) : b.art ? .5 : .34; const k = such ? 2.1 : 1.75; c.drawImage(S.fleck(such ? '#ffe27a' : f), -r * k, -r * k, r * k * 2, r * k * 2); c.globalAlpha = a0; c.globalCompositeOperation = 'source-over'; }
    const wieg = Math.sin(b.t * 1.2 + b.p) * .16; if (b.art === 'regen') { c.save(); c.rotate(herzen ? 0 : t * .8); c.drawImage(S.merke('regenbogenblase', 200, 200, g => { RB.forEach((q, i) => { g.fillStyle = durch(q, .72); form(g, 92 - i * 14); g.fill(); }); g.fillStyle = 'rgba(255,255,255,.75)'; form(g, 9); g.fill(); }), -r, -r, r * 2, r * 2); c.restore(); }
    else if (b.art === 'stern') S.bildMale('glowing-star', 0, 0, r * 1.36, t * 1.2); else if (b.art === 'riese') S.bildMale(b.hut, 0, 0, r * .95, wieg);
    else if (b.innen) { const ri = r * .56, f2 = b.innen.fam.f; c.save(); c.translate(Math.sin(b.t * 1.7) * r * .1, Math.cos(b.t * 1.3) * r * .08); S.bildMale(b.innen.tier || b.innen.fam.zeichen, 0, 0, ri * (b.innen.tier ? 1.5 : .9), wieg); c.scale(ri / 97, ri / 97); huelleMalen(c, f2, -b.t * .5); c.restore(); }
    else if (b.tier) S.bildMale(b.tier, 0, r * .03, r * (herzen ? 1.02 : 1.24) * (b.klein ? .72 : 1), wieg, 1, 1); else { c.save(); c.globalAlpha *= .92; S.bildMale(b.zeichen, 0, r * .02, r * .74, wieg); c.restore(); }
    c.scale(rx / 97, ry / 97); huelleMalen(c, f === '#ffffff' ? '#ffd9f0' : f, b.t * .35 + b.p); if (b.eis === 2) { c.globalAlpha *= .85; c.drawImage(frost(), -100, -100, 200, 200); } else if (b.eis === 1) { c.globalAlpha *= .8; c.drawImage(risse(), -100, -100, 200, 200); } if (golden) { c.globalAlpha = 1; c.strokeStyle = '#ffc233'; c.lineWidth = 9; form(c, 97); c.stroke(); c.strokeStyle = '#fff6c8'; c.lineWidth = 3; form(c, 98); c.stroke(); } c.restore();
    if (b.art && b.art !== 'seg' && b.tipp < 1 && b.t > 1.4 && b.warte < 0) { const q = (t * 1.2) % 1; c.globalAlpha = (1 - q) * .9; c.strokeStyle = '#ffffff'; c.lineWidth = 5; kreis(c, b.x, b.y, r * (.6 + q * .75)); c.stroke(); c.globalAlpha = 1; }
  }
  function schlangenleib(c) {
    const Q = schlange; if (!Q.ort) return; const u1 = Q.u, u0 = (Q.seg.length ? Q.seg[Q.seg.length - 1].u : Q.u - Q.d * .4) - Q.d * 1.1; c.lineCap = 'round'; c.lineJoin = 'round'; const weg = () => { c.beginPath(); for (let u = u0; u <= u1; u += 14) c.lineTo(...Q.ort(u)); c.lineTo(...Q.ort(u1)); };
    for (const [f, b] of [['#2f8a48', 1.02], ['#7fd65f', .84], ['#c9f59a', .34]]) { weg(); c.strokeStyle = f; c.lineWidth = R * b; c.stroke(); } c.fillStyle = '#ffd447'; for (let u = u0 + Q.d * .55; u < u1; u += Q.d) { const [x, y] = Q.ort(u); kreis(c, x, y, R * .17); c.fill(); }
  }
  function schlangenkopf(c, t) {
    const Q = schlange, r = R * 1.12, s = Q.dir, froh = Q.lach > 0; c.save(); c.translate(Q.kx, Q.ky); c.rotate(Math.cos(Q.u * .0088 + 1) * .3 * s); c.scale(-s, 1); if (Math.sin(t * 3) > .3 || froh) { c.strokeStyle = '#ff4f6d'; c.lineWidth = r * .09; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .9, r * .16); c.lineTo(-r * 1.35, r * .2); c.moveTo(-r * 1.35, r * .2); c.lineTo(-r * 1.55, r * .08); c.moveTo(-r * 1.35, r * .2); c.lineTo(-r * 1.54, r * .34); c.stroke(); }
    c.fillStyle = schein(c, -r * .3, -r * .4, r * .1, r * 1.5, '#d6ff9a', [.5, '#7fd65f'], '#3d9a50'); oval(c, 0, 0, r * 1.05, r * .92); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; oval(c, -r * .3, -r * .52, r * .34, r * .15, -.35); c.fill(); for (const x of [-.52, .08]) { c.fillStyle = '#fff'; kreis(c, r * x, -r * .3, r * .25); c.fill(); c.fillStyle = '#2b2140'; if (froh) { c.strokeStyle = '#2b2140'; c.lineWidth = r * .08; c.beginPath(); c.arc(r * x, -r * .26, r * .13, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else { kreis(c, r * (x - .06), -r * .28, r * .14); c.fill(); c.fillStyle = '#fff'; kreis(c, r * (x - .1), -r * .34, r * .05); c.fill(); } } c.strokeStyle = '#2b2140'; c.lineWidth = r * .07; c.lineCap = 'round'; c.beginPath(); c.arc(-r * .28, r * .1, r * .36, .3, Math.PI - .45); c.stroke(); c.fillStyle = 'rgba(255,120,130,.5)'; kreis(c, r * .28, r * .14, r * .13); c.fill(); if (S.bild.crown && S.etappe === 3) S.bildMale('crown', r * .1, -r * .98, r * .8, .15); c.restore();
  }
  function flugMalen(c, f, t) {
    const q = K.sanft(klemme(f.t, 0, 1)); if (f.art === 'tier') { const p = platz(f.nr), X = misch(f.x, p.x, q), Y = misch(f.y, p.y - p.s * .3, q * q) - Math.sin(q * Math.PI) * S.h * .1, s = misch(f.r * 1.4, p.s, q) * (1 + Math.sin(q * Math.PI) * .4); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .6; c.drawImage(S.fleck(f.f), X - s, Y - s, s * 2, s * 2); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; S.bildMale(f.bild, X, Y, s, S.ruhig ? 0 : q * T); }
    else if (f.art === 'hut') { const X = misch(f.x, G.kopf.x, q), Y = misch(f.y, G.kopf.y, q) - Math.sin(q * Math.PI) * 50; S.bildMale(f.bild, X, Y, misch(f.r * 1.3, gr * .42, q), q * T); }
    else if (f.art === 'heim') held(c, t, misch(f.x, G.fig.x, q), misch(f.y, G.fig.y, q) - Math.sin(q * Math.PI) * 40, true);
    else { const X = f.x + Math.sin(f.t * 7) * 16, Y = f.y - K.rein(f.t) * S.h * .5 - f.t * 40, s = f.r * 1.15 * (1 - f.t * .35); c.globalAlpha = f.t > .7 ? (1 - f.t) / .3 : 1; S.bildMale(f.bild, X, Y, s, Math.sin(f.t * 16) * .25); c.globalAlpha = 1; }
  }
  function schattenbild(n) { return S.merke('schatten' + n, 120, 120, g => { const b = S.bild[n]; if (!b) return; g.drawImage(b, 6, 6, 108, 108); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#4a3a72'; g.fillRect(0, 0, 120, 120); }); }
  function wolke(c, t) {
    if (!wunsch || wunschDa <= 0) return; const g = G.wolke, k = K.ueber(wunschDa), zwei = wunsch.liste.length > 1, breit = zwei ? 1.62 : 1, s = g.s * k * (zwei ? .92 : 1), X0 = Math.max(g.x, g.s * .52 * breit + 8), ko = G.kopf, sucheHilfe = sucht > 7 ? 1 + .04 * Math.sin(t * 6) : 1;
    c.fillStyle = '#fff6e6'; for (const [q, r] of [[.42, .1], [.72, .065]]) { kreis(c, misch(X0, ko.x, q), misch(g.y + g.s * .3, ko.y + gr * .12, q), g.s * r * k); c.fill(); }
    c.save(); c.translate(X0, g.y); c.scale(sucheHilfe, sucheHilfe); c.shadowColor = 'rgba(43,33,64,.25)'; c.shadowBlur = 14; c.shadowOffsetY = 4; c.beginPath(); const n = zwei ? 12 : 9; for (let i = 0; i < n; i++) { const a = i / n * T + t * .1, X = Math.cos(a) * s * .5 * breit, Y = Math.sin(a) * s * .42; c.moveTo(X + s * .24, Y); c.arc(X, Y, s * .24, 0, T); } c.ellipse(0, 0, s * .54 * breit, s * .46, 0, 0, T); c.fill(); c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0;
    wunsch.liste.forEach((bild, i) => { const x = zwei ? (i - .5) * s * .94 : 0, dran = i === wunsch.i, gz = s * (zwei ? .72 : .92) * (wunsch.klein ? .72 : 1) * (dran ? 1 + .05 * Math.sin(t * 4) : .82); c.globalAlpha = i < wunsch.i ? .3 : dran ? 1 : .6; S.bildMale(wunsch.schatten ? schattenbild(bild) : bild, x, 0, gz, dran ? Math.sin(t * 2) * .08 : 0); c.globalAlpha = 1; if (i < wunsch.i) { c.strokeStyle = '#3faa5a'; c.lineWidth = s * .1; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - s * .18, 0); c.lineTo(x - s * .04, s * .15); c.lineTo(x + s * .22, -s * .16); c.stroke(); } });
    if (zwei) { c.fillStyle = '#ff8a5c'; c.beginPath(); c.moveTo(-s * .07, -s * .1); c.lineTo(s * .09, 0); c.lineTo(-s * .07, s * .1); c.closePath(); c.fill(); } c.restore();
  }
}
