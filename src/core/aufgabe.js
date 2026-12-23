// Reine Aufgabenlogik ohne Oberfläche: aufbereiten, bewerten, Lösung beschreiben.
import { zufall } from './zufall.js';
import { MACHEN } from './machen.js';

export const TYPEN = ['wahl', 'mehrfach', 'wahrfalsch', 'eingabe', 'luecke', 'rechnen', 'paare', 'ordnen', 'sortieren',
  'markieren', 'beschriften', 'diktat', 'schreiben', 'sprechen', 'spur', 'uhr', 'geld', 'schriftlich', 'strahl', 'gitter', ...Object.keys(MACHEN)];

// Beim Beschriften mit der Tastatur gelten auch diese gebräuchlichen Namen.
const SYNONYME = {
  Iris: ['Regenbogenhaut'], Augenlid: ['Lid', 'Oberlid', 'Lider', 'Augenlider'], Wimpern: ['Wimper', 'Augenwimpern'], Augenbraue: ['Braue', 'Augenbrauen'], Linse: ['Augenlinse'], Sehnerv: ['Augennerv'], Pupille: ['Sehloch'],
  Schnauze: ['Nase', 'Maul'], Stacheln: ['Stachel', 'Igelstacheln'],
  Krone: ['Baumkrone'], Stamm: ['Baumstamm'], Rinde: ['Borke', 'Baumrinde'], Wurzel: ['Wurzeln', 'Baumwurzel'], Eiche: ['Stieleiche', 'Traubeneiche'], Buche: ['Rotbuche'], Birke: ['Hängebirke'], Linde: ['Winterlinde', 'Sommerlinde'], Ahorn: ['Spitzahorn', 'Bergahorn'],
  Moosschicht: ['Bodenschicht'], Wurzelschicht: ['Wurzelstockwerk'], Hut: ['Pilzhut'], Stiel: ['Pilzstiel'], Pilzgeflecht: ['Myzel', 'Geflecht', 'Pilzfäden', 'Myzelium'],
  Hörnerv: ['Gehörnerv'], Gehörknöchelchen: ['Hörknöchelchen'], Schnecke: ['Hörschnecke', 'Gehörschnecke'], Ohrmuschel: ['Ohrmuscheln'],
  Sauerstoff: ['Luft', 'Sauerstoff aus der Luft'], Brennstoff: ['brennbarer Stoff', 'brennbares Material', 'Brennmaterial'], Zündtemperatur: ['Entzündungstemperatur', 'Hitze', 'Wärme'], Wachs: ['festes Wachs'], 'flüssiges Wachs': ['geschmolzenes Wachs', 'Flüssigwachs'], Docht: ['Kerzendocht'],
  Leitung: ['Kabel', 'Draht', 'Leitungen', 'Stromkabel'], Glühlampe: ['Lampe', 'Glühbirne', 'Birne', 'Lämpchen', 'Glühlämpchen'], Fassung: ['Lampenfassung'], Glühdraht: ['Glühfaden', 'Glühwendel'], Glaskolben: ['Kolben', 'Glas'],
  Norden: ['Nord'], Osten: ['Ost'], Süden: ['Süd'], Westen: ['West'], Nordosten: ['Nordost'], Südosten: ['Südost'], Südwesten: ['Südwest'], Nordwesten: ['Nordwest'],
  Violett: ['Lila'], Viertelpause: ['Viertel-Pause'], Viertelnote: ['Viertel'], Achtelnote: ['Achtel'], 'halbe Note': ['Halbe'], 'ganze Note': ['Ganze'],
  Pfote: ['Tatze', 'Pfoten'], Ohr: ['Ohren'], Auge: ['Augen'], Schnurrhaare: ['Tasthaare', 'Schnurrbart'], Saite: ['Saiten'], Altar: ['Altartisch'], Kreuz: ['Kruzifix'], Ambo: ['Lesepult'], Taufbecken: ['Taufstein'], Zange: ['Kneifzange', 'Kombizange', 'Beißzange'], Säge: ['Fuchsschwanz', 'Handsäge'],
  Gipfel: ['Berggipfel', 'Bergspitze', 'Spitze'], 'steiler Hang': ['steil', 'Steilhang'], 'flacher Hang': ['flach'], Höhenlinie: ['Höhenlinien'],
  verdunsten: ['verdampfen'], Wasserdampf: ['Dampf'], schmelzen: ['tauen'], gefrieren: ['erstarren'], Hochbehälter: ['Wasserspeicher', 'Wasserturm'], Rohrnetz: ['Leitungsnetz', 'Rohrleitungen', 'Wasserleitungen'], Haushalt: ['Haus', 'Haushalte'],
  Bach: ['Fluss'], Belebungsbecken: ['Belüftungsbecken'], Vorklärbecken: ['Absetzbecken'], Schilf: ['Schilfrohr'],
};

// ---------- Textwerkzeuge ----------
export const glatt = t => String(t ?? '').normalize('NFC').replace(/[\u00a0\u202f]/g, ' ').replace(/[„“”»«"]/g, '"')
  .replace(/[‚‘’`´']/g, "'").replace(/[–—−]/g, '-').replace(/\s+/g, ' ').trim();
const ohnePunkt = t => glatt(t).replace(/[.!?]$/, '').trim();
const ZAHLWORT = Object.fromEntries('null ein zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig'.split(' ').map((w, i) => [w, String(i)]).concat([['eins', '1'], ['eine', '1'], ['hundert', '100'], ['tausend', '1000']]));
const zahlform = t => {
  let z = glatt(t); z = (ZAHLWORT[z.toLowerCase()] ?? z).replace(/\s/g, '').replace(/·/g, '*').replace(/€|eur(o)?$/i, '');
  z = z.replace(/(\d)[.!]$/, '$1'); // „am 15.“ zählt wie „15“
  if (/^-?\d{1,3}(\.\d{3})+$/.test(z)) z = z.replace(/\./g, '');
  if (/^-?\d+[.,]\d+$/.test(z)) z = String(parseFloat(z.replace(',', '.')));
  if (/^\d+$/.test(z)) z = z.replace(/^0+(?=\d)/, '');
  return z.toLowerCase();
};
export function abstand(a, b) {
  const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 9;
  let v = Array.from({ length: n + 1 }, (_, i) => i), u = null;
  for (let i = 1; i <= m; i++) {
    const w = [i];
    for (let j = 1; j <= n; j++) {
      let c = Math.min(w[j - 1] + 1, v[j] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (u && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c = Math.min(c, u[j - 2] + 1);
      w[j] = c;
    }
    u = v; v = w;
  }
  return v[n];
}
const EINHEITEN = { cm: 'zentimeter', mm: 'millimeter', dm: 'dezimeter', km: 'kilometer', m: 'meter', kg: 'kilogramm|kilo', g: 'gramm', ml: 'milliliter', l: 'liter', t: 'tonnen?', min: 'minuten?', h: 'stunden?', s: 'sekunden?|sek', ct: 'cent', '°c': 'grad( celsius)?|°', '€': 'euro?', uhr: 'uhr', '%': 'prozent' };
const ENDE = Object.entries(EINHEITEN).map(([k, w]) => [k, new RegExp(`([\\d\\s])(${k}|${w})$`, 'i')]);
/** Trennt „1200 Meter“ in Zahl und Einheit. */
const ohneEinheit = t => { const g = glatt(t).replace(/(\d+)\s*(euro|€)\s*(\d\d)(\s*(cent|ct))?$/i, '$1,$3 €'); for (const [k, re] of ENDE) if (re.test(g)) return [g.replace(re, '$1').trim(), k]; return [g, '']; };
/** „8 Uhr 30“, „08.30 Uhr“ und „8:30“ sind dieselbe Zeit. */
const zeitform = t => { const m = glatt(t).toLowerCase().match(/^(\d{1,2})(?:\s*[:.]\s*(\d\d)(?:\s*uhr)?|\s*uhr(?:\s*(\d{1,2}))?)$/); return m ? `${+m[1]}:${String(+(m[2] ?? m[3] ?? 0)).padStart(2, '0')}` : ''; };
/** „3 R 2“, „3r2“ und „3 Rest 2“ */
const restform = t => { const m = glatt(t).toLowerCase().match(/^(\d+)\s*(?:r|rest)\.?\s*(\d+)$/); return m ? `${+m[1]}r${+m[2]}` : ''; };
/** Vergleicht eine getippte Antwort. Ergebnis: 'ja' | 'fast' (nur Schreibweise) | 'klein' (Wort stimmt, nur groß/klein falsch) | 'nein' */
export function vergleiche(eingabe, erlaubt, { gross = false, num = false, streng = false, tabu = '', einheit = '', englisch = false } = {}) {
  const liste = (Array.isArray(erlaubt) ? erlaubt : [erlaubt]).map(String);
  if (!glatt(eingabe)) return 'nein';
  const zt = zeitform(eingabe), rf = restform(eingabe); if ((zt && liste.some(l => /[:.]\d\d|uhr/i.test(l) && zeitform(l) === zt)) || (rf && liste.some(l => restform(l) === rf))) return 'ja';
  if (num || liste.every(l => /^-?[\d.,\s]+$/.test(l))) {
    if (ZAHLWORT[glatt(eingabe).toLowerCase()] && glatt(tabu).toLowerCase().split(/[^\p{L}]+/u).includes(glatt(eingabe).toLowerCase())) return 'nein'; // „Schreibe zwölf als Zahl“
    if (liste.some(l => zahlform(l) === zahlform(eingabe))) return 'ja'; const roh = einheit && glatt(eingabe).toLowerCase().endsWith(' ' + einheit.toLowerCase()) ? glatt(eingabe).slice(0, -einheit.length - 1) : eingabe; if (roh !== eingabe && liste.some(l => zahlform(l) === zahlform(roh))) return 'ja'; const [z, m] = ohneEinheit(eingabe), soll = ohneEinheit('1 ' + (einheit || ''))[1]; if (m && soll && m !== soll) return 'nein'; // falsche Einheit dazugeschrieben
    if (m && liste.some(l => zahlform(ohneEinheit(l)[0]) === zahlform(z))) return 'ja';
    return 'nein';
  }
  if (streng) return liste.some(l => glatt(l) === glatt(eingabe) || (!/[.!?…][“”"«»']?$/.test(glatt(l)) && glatt(l) === ohnePunkt(eingabe))) ? 'ja' : 'nein';
  const e = ohnePunkt(eingabe);
  if (liste.some(l => ohnePunkt(l) === e)) return 'ja';
  const el = e.toLowerCase();
  if (liste.some(l => ohnePunkt(l).toLowerCase() === el)) return gross ? 'klein' : 'ja';
  if (gross) return 'nein';
  const weich = t => t.toLowerCase().replace(englisch ? /^(a|an|the|to)\s+/ : /^(der|die|das|ein|eine|den|dem|einen)\s+/, '').replace(/ß/g, 'ss').replace(/-/g, '');
  const ew = weich(e);
  if (liste.some(l => weich(ohnePunkt(l)) === ew)) return 'ja';
  // Ein ähnliches Wort aus der Aufgabe selbst (z. B. money statt monkey) ist kein Tippfehler, sondern eine andere Antwort.
  if (tabu && weich(glatt(tabu)).split(/[^\p{L}']+/u).includes(ew)) return 'nein';
  if (liste.some(l => { const w = weich(ohnePunkt(l)); return w.length >= 6 && !/\d/.test(w) && abstand(w, ew) <= (w.length >= 10 ? 2 : 1); })) return 'fast';
  return 'nein';
}

export const lueckenTeile = text => {
  const t = []; const re = /\{([^}]*)\}/g; let i = 0, m;
  while ((m = re.exec(text))) { if (m.index > i) t.push(text.slice(i, m.index)); t.push({ r: m[1].split('/').map(x => x.trim()) }); i = re.lastIndex; }
  if (i < text.length) t.push(text.slice(i));
  return t;
};
export const markTeile = text => {
  const t = []; const re = /\[([^\]]+)\]|<([^>]+)>|([^\s[\]<>]+)/g; let m;
  while ((m = re.exec(text))) {
    const roh = m[1] ?? m[2] ?? m[3];
    if (m[3] !== undefined && /^[^\p{L}\p{N}]+$/u.test(roh)) { if (t.length) t[t.length - 1].nach = (t[t.length - 1].nach || '') + (/^[–—-]/.test(roh) ? ' ' + roh : roh); continue; }
    const z = m[3] !== undefined ? roh.match(/^([„"(‚]*)(.*?)([.,;:!?"“”)‘]*)$/su) : [0, '', roh, ''];
    t.push({ w: z[2], vor: z[1], nach: z[3], r: m[1] !== undefined });
  }
  return t;
};
const zahl = v => (typeof v === 'number' ? String(v) : v);

// ---------- Aufbereiten ----------
/** Macht aus einer Autorenaufgabe eine spielbare, JSON-fähige Aufgabe. */
const DOPPELLOB = /^(Genau|Prima|Super|Toll|Richtig|Stimmt|Perfekt|Klasse|Spitze|Sehr gut|Gut gemacht|Bravo|Stark|Geschafft)!\s+(?=\S)/;
export function bereite(roh, seed, fach) {
  const r = zufall(seed);
  const a = roh.gen ? { ...roh.gen(r), s: roh.s, p: roh.p } : { ...roh };
  delete a.gen; if (a.e) a.e = String(a.e).replace(DOPPELLOB, ''); // Das Lob spricht schon die App.
  a.seed = seed;
  if (a.gross === undefined) a.gross = fach === 'deutsch'; if (fach === 'englisch') a.englisch = true;
  switch (a.t) {
    case 'wahl': {
      if (a.fest) { a.liste = a.a.map(zahl); a.ri = a.r ?? 0; }
      else { const idx = r.shuffle(a.a.map((_, i) => i)); a.liste = idx.map(i => zahl(a.a[i])); a.ri = idx.indexOf(0); }
      break;
    }
    case 'mehrfach': {
      const l = r.shuffle([...a.r.map(w => [zahl(w), 1]), ...a.x.map(w => [zahl(w), 0])]);
      a.liste = l.map(x => x[0]); a.soll = l.map(x => !!x[1]); break;
    }
    case 'wahrfalsch': a.aussagen = r.shuffle(a.aussagen); break;
    case 'luecke': {
      a.teile = lueckenTeile(a.text); a.n = a.teile.filter(x => x.r).length;
      if (a.w) a.bank = r.shuffle([...a.teile.filter(x => x.r).map(x => x.r[0]), ...a.w]);
      break;
    }
    case 'paare': {
      a.links = a.paare.map(p => zahl(p[0])); const idx = r.shuffle(a.paare.map((_, i) => i));
      a.rechts = idx.map(i => zahl(a.paare[i][1])); a.soll = a.paare.map((_, i) => idx.indexOf(i)); break;
    }
    case 'ordnen': {
      let idx = a.reihe.map((_, i) => i), k = 0;
      do idx = r.shuffle(idx); while (idx.every((x, i) => a.reihe[x] === a.reihe[i]) && ++k < 20);
      a.liste = idx.map(i => zahl(a.reihe[i])); a.richtig = a.reihe.map(zahl); break;
    }
    case 'sortieren': {
      a.namen = Object.keys(a.gruppen);
      const l = r.shuffle(a.namen.flatMap((g, i) => a.gruppen[g].map(w => [zahl(w), i])));
      a.liste = l.map(x => x[0]); a.soll = l.map(x => x[1]); break;
    }
    case 'markieren': a.teile = markTeile(a.text); break;
    case 'beschriften': a.bank = r.shuffle(a.teile); break;
    case 'rechnen': a.aufg = a.aufg.map(([x, y]) => [x, zahl(y)]); break;
    case 'schriftlich': a.soll = schriftlichLoesung(a); break;
    default: MACHEN[a.t]?.bereite(a, r);
  }
  return a;
}

export function schriftlichLoesung({ op, a, b, z }) {
  if (op === '+') return String((z || [a, b]).reduce((x, y) => x + y, 0));
  if (op === '-') return String(a - b);
  if (op === '*') return String(a * b);
  const q = Math.floor(a / b), rest = a % b;
  return rest ? `${q} R ${rest}` : String(q);
}

/** Zahl der Teilleistungen, zugleich Standardpunkte. */
export function teile(a) {
  switch (a.t) {
    case 'mehrfach': return a.r.length;
    case 'wahrfalsch': return a.aussagen.length;
    case 'luecke': return lueckenTeile(a.text).filter(x => x.r).length;
    case 'rechnen': return a.aufg.length;
    case 'paare': return a.paare.length;
    case 'sortieren': return Object.values(a.gruppen).flat().length;
    case 'beschriften': return a.teile.length;
    case 'markieren': return markTeile(a.text).filter(x => x.r).length;
    case 'ordnen': return a.reihe.length;
    case 'diktat': return Math.max(1, Math.ceil(glatt(a.w).split(' ').length / 2));
    case 'schreiben': return 8;
    case 'schriftlich': return 2;
    case 'gitter': return 3;
    default: return MACHEN[a.t]?.teile(a) ?? 1;
  }
}
export const punkte = a => a.p ?? (['sortieren', 'paare', 'ordnen'].includes(a.t) ? Math.max(2, Math.round(teile(a) / 2)) : Math.max(1, teile(a)));

const nur = b => (b ? 1 : 0);
const KLEIN = 'Das Wort stimmt. Achte auf große und kleine Anfangsbuchstaben.';
/** Geht es in der Aufgabe gerade um Groß- und Kleinschreibung, gibt es für ein falsch geschriebenes Wort keinen halben Punkt. */
const umGross = a => /groß|klein|nomen|richtig ab|schreibe? .*richtig|verbesser|fehler/i.test(a.f || '');
// ---------- Bewerten ----------
/** Liefert {anteil:0..1, ok:boolean, teile:[…boolean], fast?:boolean} */
export function bewerte(a, w) {
  const leer = w === undefined || w === null;
  if (MACHEN[a.t]) return MACHEN[a.t].bewerte(a, w);
  const gib = (t, extra) => { const n = t.length || 1, g = t.filter(Boolean).length; return { anteil: g / n, ok: g === n, teile: t, ...extra }; };
  switch (a.t) {
    case 'wahl': return gib([!leer && w === a.ri]);
    case 'mehrfach': {
      const an = w || []; let g = 0, f = 0;
      a.soll.forEach((s, i) => { if (an.includes(i)) s ? g++ : f++; });
      const n = a.soll.filter(Boolean).length;
      return { anteil: Math.max(0, g - f) / n, ok: g === n && !f, teile: a.soll.map((s, i) => an.includes(i) === s) };
    }
    case 'wahrfalsch': return gib(a.aussagen.map((x, i) => !leer && w[i] === x[1]));
    case 'eingabe': { const v = vergleiche(w, a.r, { ...a, tabu: `${a.f || ''} ${a.text || ''}` }); return v === 'klein' ? { anteil: umGross(a) ? 0 : .5, ok: false, teile: [false], klein: true, sag: umGross(a) ? undefined : KLEIN } : gib([v !== 'nein'], { fast: v === 'fast' }); }
    case 'luecke': {
      let fast = false, klein = 0; const l = a.teile.filter(x => x.r);
      const t = l.map((x, i) => { const v = a.w ? (x.r.includes(w?.[i]) ? 'ja' : 'nein') : vergleiche(w?.[i], x.r, { ...a, tabu: `${a.f || ''} ${a.text || ''}`.replace(/\{[^}]*\}/g, ' ') }); if (v === 'fast') fast = true; if (v === 'klein') klein++; return v !== 'nein' && v !== 'klein'; });
      const e = gib(t, { fast }); if (klein && !umGross(a)) { e.anteil += klein * .5 / t.length; if (t.length - t.filter(Boolean).length === klein) e.sag = klein > 1 ? 'Die Wörter stimmen. Achte auf große und kleine Anfangsbuchstaben.' : KLEIN; } return e;
    }
    case 'rechnen': return gib(a.aufg.map((x, i) => vergleiche(w?.[i], [x[1]], { num: true }) === 'ja'));
    case 'paare': return gib(a.soll.map((s, i) => !leer && w[i] !== undefined && w[i] !== null && a.rechts[w[i]] === a.rechts[s]));
    case 'ordnen': {
      const l = (w || []).map(i => a.liste[i]); const n = a.richtig.length;
      const t = a.richtig.map((x, i) => l[i] === x); const ok = l.length === n && t.every(Boolean);
      if (ok) return gib(t);
      let g = 0; for (let i = 0; i < n - 1; i++) { const p = l.indexOf(a.richtig[i]); if (p >= 0 && l[p + 1] === a.richtig[i + 1]) g++; }
      return { anteil: l.length === n ? Math.min(.75, (g / (n - 1)) * .8) : 0, ok: false, teile: t };
    }
    case 'sortieren': return gib(a.soll.map((s, i) => !leer && w[i] === s));
    case 'markieren': {
      const an = w || []; let g = 0, f = 0; const n = a.teile.filter(x => x.r).length;
      a.teile.forEach((x, i) => { if (an.includes(i)) x.r ? g++ : f++; });
      return { anteil: Math.max(0, g - f) / n, ok: g === n && !f, teile: a.teile.map((x, i) => an.includes(i) === !!x.r) };
    }
    case 'beschriften': {
      let fast = false;
      const t = a.teile.map(x => { if (!a.tippen) return w?.[x] === x; const v = vergleiche(w?.[x], [x, ...(SYNONYME[x] || [])], { ...a, tabu: a.teile.filter(y => y !== x).join(' ') }); if (v === 'fast' || v === 'klein') fast = true; return v !== 'nein'; });
      return gib(t, { fast });
    }
    case 'diktat': {
      if (glatt(w) === glatt(a.w)) return gib([true]);
      const s = glatt(a.w).split(' '), i = glatt(w).split(' ');
      const f = wortfehler(s, i); // ein einzelnes Wort: halbe Punkte nur, wenn es fast stimmt
      const nah = s.length === 1 && i.length === 1 && s[0].length > 2 && abstand(s[0], i[0]) <= (s[0].length > 7 ? 2 : 1);
      return { anteil: s.length === 1 ? (nah ? .5 : 0) : Math.max(0, 1 - f / s.length), ok: false, teile: [false], fehler: f };
    }
    case 'schreiben': return { anteil: w?.anteil ?? 0, ok: (w?.anteil ?? 0) >= .7, teile: [], offen: w?.anteil === undefined };
    case 'sprechen': case 'spur': return gib([!!w?.ok]);
    case 'uhr': { const [h, m] = a.zeit.split(':').map(Number); return gib([!leer && w.m === m && w.h % 12 === h % 12]); }
    case 'geld': return gib([!leer && w.reduce((x, y) => x + y, 0) === a.cent]);
    case 'schriftlich': { // Ein einzelner Rechenfehler kostet die Hälfte, nicht alles.
      const s = a.soll.replace(/ /g, '').toLowerCase(), e = leer ? '' : String(w.erg || '').replace(/ /g, '').toLowerCase(); if (zahlform(e) === zahlform(s)) return gib([true]);
      const [sq, sr = ''] = s.split('r'), [eq, er = ''] = e.split('r'); const knapp = sr || er ? eq === sq : e.length === s.length && s.length > 2 && [...s].filter((c, i) => c !== e[i]).length === 1; return { ...gib([false]), anteil: knapp ? .5 : 0 };
    }
    case 'strahl': return gib([!leer && Math.abs(w - a.ziel) < 1e-6]);
    case 'gitter': {
      const soll = new Set(gitterZiel(a).map(String)), ist = new Set((w || []).map(String));
      let g = 0, f = 0; ist.forEach(x => (soll.has(x) ? g++ : f++));
      return { anteil: Math.max(0, g - f) / soll.size, ok: g === soll.size && !f, teile: [] };
    }
  }
  return gib([false]);
}
export const gitterZiel = a => (a.modus === 'spiegeln' ? a.zellen.map(([x, y]) => [a.breite - 1 - x, y]) : a.zellen);
function wortfehler(s, i) {
  const v = Array.from({ length: i.length + 1 }, (_, k) => k);
  for (let a = 1; a <= s.length; a++) { let p = v[0]; v[0] = a; for (let b = 1; b <= i.length; b++) { const q = v[b]; v[b] = Math.min(v[b] + 1, v[b - 1] + 1, p + nur(s[a - 1] !== i[b - 1])); p = q; } }
  return v[i.length];
}
/** Lösung als kurzer Text für Auswertung und Eltern. */
export function loesung(a) {
  switch (a.t) {
    case 'wahl': return a.liste[a.ri];
    case 'mehrfach': return a.r.join(', ');
    case 'wahrfalsch': return a.aussagen.map(x => `${x[0]} → ${x[1] ? 'stimmt' : 'stimmt nicht'}`).join('\n');
    case 'eingabe': return a.r[0] + (a.einheit ? ' ' + a.einheit : '');
    case 'luecke': return a.teile.map(x => (x.r ? `**${x.r[0]}**` : x)).join('');
    case 'rechnen': return a.aufg.map(([x, y]) => (x.includes('__') ? x.replace('__', `**${y}**`) : `${x} **${y}**`)).join('\n');
    case 'paare': return a.paare.map(p => (/[\d=]/.test(p[0] + p[1]) ? `${p[0]} gehört zu ${p[1]}` : `${p[0]} und ${p[1]}`)).join('\n');
    case 'ordnen': return a.richtig.join(a.quer ? ' ' : ' → ');
    case 'sortieren': return a.namen.map(g => `**${g}:** ${a.gruppen[g].join(', ')}`).join('\n');
    case 'markieren': return a.teile.filter(x => x.r).map(x => x.w).join(', ');
    case 'beschriften': return a.teile.join(', ');
    case 'diktat': return a.w;
    case 'schreiben': return a.muster || '';
    case 'uhr': return a.zeit + ' Uhr';
    case 'geld': { const e = Math.floor(a.cent / 100), c = a.cent % 100; return [e && `${e} €`, c && `${c} ct`].filter(Boolean).join(' '); }
    case 'schriftlich': return a.soll;
    case 'strahl': return String(a.ziel);
    default: return MACHEN[a.t]?.loesung(a) ?? '';
  }
}

/** Eine richtige Eingabe zur Aufgabe (für automatische Tests). falsch=true: eine sicher falsche. */
export function musterW(a, falsch) {
  const dreh = l => [...l.slice(1), l[0]];
  switch (a.t) {
    case 'wahl': return falsch ? (a.ri + 1) % a.liste.length : a.ri;
    case 'mehrfach': { const i = a.soll.map((s, q) => (!!s !== !!falsch ? q : -1)).filter(q => q >= 0); return i; }
    case 'wahrfalsch': return a.aussagen.map(x => (falsch ? !x[1] : x[1]));
    case 'eingabe': return falsch ? (a.num ? '99999' : 'Quatsch') : String(a.r[0]);
    case 'luecke': { const l = a.teile.filter(x => x.r).map(x => x.r[0]); return falsch ? (a.w && l.length > 1 ? dreh(l) : l.map(() => (a.w ? a.w[0] ?? l[0] : 'Quatsch'))) : l; }
    case 'rechnen': return a.aufg.map(x => (falsch ? '99999' : String(x[1])));
    case 'paare': return falsch ? dreh(a.soll) : [...a.soll];
    case 'ordnen': { const l = a.richtig.map(x => a.liste.indexOf(x)); const v = new Set(); const o = a.richtig.map((x, q) => { let i = a.liste.findIndex((y, z) => y === x && !v.has(z)); v.add(i); return i; }); return falsch ? dreh(o) : (l.length === new Set(l).size ? l : o); }
    case 'sortieren': return a.soll.map(s => (falsch ? (typeof s === 'number' ? (s + 1) % a.namen.length : a.namen[(a.namen.indexOf(s) + 1) % a.namen.length]) : s));
    case 'markieren': return a.teile.map((x, i) => ((falsch ? !x.r && !/^\W*$/.test(x.w ?? x) : x.r) ? i : -1)).filter(i => i >= 0);
    case 'beschriften': { const t = a.teile; const u = falsch ? dreh(t) : t; return Object.fromEntries(t.map((x, i) => [x, u[i]])); }
    case 'diktat': return falsch ? 'Quatsch' : a.w;
    case 'schreiben': return { text: falsch ? 'Hund' : (a.muster || 'Ich spiele. Ich lese. Ich male.') };
    case 'sprechen': case 'spur': return { ok: true };
    case 'uhr': { const [h, m] = a.zeit.split(':').map(Number); return { h: falsch ? (h + 3) % 12 : h, m }; }
    case 'geld': { let c = falsch ? a.cent + 1 : a.cent; const l = []; for (const s of [10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1]) while (c >= s) { l.push(s); c -= s; } return l; }
    case 'schriftlich': return { erg: falsch ? '99999' : a.soll };
    case 'strahl': return falsch ? (a.ziel === a.von ? a.bis : a.von) : a.ziel;
    case 'gitter': return falsch ? [] : gitterZiel(a);
    default: return MACHEN[a.t]?.muster(a, falsch);
  }
}
