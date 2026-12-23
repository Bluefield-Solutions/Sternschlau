// Aussprachefassung: macht aus einem Satz der App den Text, den das Sprachmodell sprechen soll. Der Schlüssel der Aufnahme bleibt der ursprüngliche Satz.
const E = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], Z = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const ein = n => (n === 1 ? 'ein' : zahl(n));
/** 0 bis 999.999.999 in Worten */
export function zahl(n) {
  if (n < 20) return E[n]; if (n < 100) return (n % 10 ? ein(n % 10) + 'und' : '') + Z[Math.floor(n / 10)]; if (n < 1000) return ein(Math.floor(n / 100)) + 'hundert' + (n % 100 ? zahl(n % 100) : '');
  if (n < 1e6) return ein(Math.floor(n / 1000)).replace(/eins$/, 'ein') + 'tausend' + (n % 1000 ? zahl(n % 1000) : ''); const m = Math.floor(n / 1e6); return (m === 1 ? 'eine Million' : zahl(m) + ' Millionen') + (n % 1e6 ? ' ' + zahl(n % 1e6) : '');
}
const ordnung = n => ({ 1: 'erst', 3: 'dritt', 7: 'siebt', 8: 'acht' })[n] || (n < 20 ? zahl(n) + 't' : (n % 100 && n % 100 < 20 ? zahl(n - n % 100) + (n >= 100 ? ordnung(n % 100) : '') : zahl(n) + 'st')); const jahr = n => zahl(Math.floor(n / 100)) + 'hundert' + (n % 100 ? zahl(n % 100) : '');
const NAME = { a: 'A', b: 'Be', c: 'Ce', d: 'De', e: 'E', f: 'Eff', g: 'Ge', h: 'Ha', i: 'I', j: 'Jott', k: 'Ka', l: 'Ell', m: 'Emm', n: 'Enn', o: 'O', p: 'Pe', q: 'Ku', r: 'Err', s: 'Ess', t: 'Te', u: 'U', v: 'Vau', w: 'We', x: 'Ix', y: 'Ypsilon', z: 'Zett', ä: 'Ä', ö: 'Ö', ü: 'Ü', ß: 'Eszett' };
const KURZ = /^(ABC|LED|GPS|HSU|EU|DNA|PC|CD|DVD|TV|LKW|PKW|USA|UV|WC|ICE|BMX|UKW|GmbH|SOS|TÜV|AVA|MP|ADAC|BRK|DLRG|THW)$/; const buchst = t => [...t.toLowerCase()].map(c => NAME[c] || c).join('-');
const PAAR = { ck: 'Ce-Ka', tz: 'Te-Zett', ie: 'I-E', ng: 'Enn-Ge', nk: 'Enn-Ka', qu: 'Ku-U', pf: 'Pe-Eff', chs: 'Ce-Ha-Ess', ch: 'Ce-Ha', ...Object.fromEntries([...'bdfglmnprst'].map(c => [c + c, 'Doppel-' + NAME[c]])), aa: 'Doppel-A', ee: 'Doppel-E', oo: 'Doppel-O' };
const EINHEIT = { km: 'Kilometer', cm: 'Zentimeter', mm: 'Millimeter', m: 'Meter', kg: 'Kilogramm', g: 'Gramm', ml: 'Milliliter', l: 'Liter', ct: 'Cent', h: 'Stunden', min: 'Minuten' };
const MONAT = 'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember';
export function laut(s, lang = 'de') {
  let t = s.normalize('NFC').replace(/[‚‘”“„«»"]/g, '').replace(/[•←|]/g, ', ').replace(/→/g, ', '); if (lang === 'en') return schluss(t.replace(/_+/g, '…'));
  t = t.replace(/\b([Ee])in halb (km|kg|l|m)(?!\p{L})/gu, (_, e, k) => `${e}in halbes ${EINHEIT[k]}`.replace('halbes Kilometer', 'halber Kilometer').replace('halbes Liter', 'halber Liter').replace('halbes Meter', 'halber Meter')).replace(/\b([Ee])in halb (h|Stunden?)(?!\p{L})/gu, '$1ine halbe Stunde');
  t = t.replace(/(?<=\p{L})_+(?=\p{L})/gu, '…').replace(/^-(?=\p{L})/u, 'Endung ').replace(/…\s*(km|cm|mm|min|m|kg|g|ml|l|ct|h)(?!\p{L})/gu, (_, e) => '… ' + EINHEIT[e]).replace(/(\p{L}{3,}) und (km|cm|mm|m|kg|g|ml|l)(?=\.?$)/u, (_, w, e) => `${w} und ${EINHEIT[e]}`);
  t = t.replace(/_(\s*_)*/g, ' … ').replace(/≈/g, ' ungefähr ').replace(/°\s*C\b/g, ' Grad Celsius').replace(/°/g, ' Grad').replace(/−/g, ' minus ').replace(/·/g, ' mal ').replace(/%/g, ' Prozent').replace(/&/g, ' und ')
    .replace(/(\d+)\s*\/\s*4-Takt/g, (_, a) => zahl(+a) + '-Viertel-Takt').replace(/(\d+)\s*\/\s*8-Takt/g, (_, a) => zahl(+a) + '-Achtel-Takt').replace(/\//g, ', ').replace(/\s[–—-]\s/g, ', ').replace(/[–—]/g, '-').replace(/\(/g, ', ').replace(/\)/g, ', ');
  t = t.replace(/\bcm\b/g, 'Zentimeter').replace(/\bmm\b/g, 'Millimeter').replace(/\bkm\b/g, 'Kilometer').replace(/\bkg\b/g, 'Kilogramm').replace(/\bml\b/g, 'Milliliter').replace(/\bct\b/g, 'Cent').replace(/\bbzw\./g, 'beziehungsweise').replace(/\busw\./g, 'und so weiter.').replace(/\bca\./g, 'circa').replace(/\bSt\.\s/g, 'Sankt ').replace(/\bhl\.\s/gi, 'heilige ').replace(/\bNr\./g, 'Nummer').replace(/\bDr\./g, 'Doktor');
  // Zahlen
  t = t.replace(/(Uhr|Euro) 00(?!\d)/g, '$1').replace(/(Uhr|Euro) 0(\d)\b/g, '$1 $2');
  t = t.replace(/(\d+)\s*-\s+(?=\p{L})/gu, '$1-').replace(/\b(\d+)([a-d])\b/g, (_, n, c) => `${zahl(+n)} ${NAME[c]}`);
  t = t.replace(/(\d)\.(?=\d{3}(\D|$))/g, '$1').replace(/(\d+),(\d+)(?!\d)/g, (m, a, b) => `${zahl(+a)} Komma ${[...b].map(x => E[+x]).join(' ')}`).replace(/(\d+):(\d\d)( Uhr)?/g, (_, a, b) => `${ein(+a)} Uhr${+b ? ' ' + zahl(+b) : ''}`);
  t = t.replace(new RegExp(`(\\p{L}+\\s+)?(\\p{L}+\\s+)?(\\d+)\\.(?=\\s+(${MONAT}|\\p{L}|und\\b))`, 'gu'), (m, a = '', b = '', n, w, i, g) => { const v = (b || a).trim().toLowerCase(), vv = (b ? a : '').trim().toLowerCase(); const en = /^(am|im|zum|vom|beim|dem|den|des|zur|jeden|seinen|ihren|meinen|deinen)$/.test(v) || (v === 'der' && /^(in|aus|mit|von|nach|bei|seit|zu|ab)$/.test(vv)); return a + b + ordnung(+n) + (en ? 'en' : /^(der|die|das|diese|jede|eine|)$/.test(v) || !new RegExp(MONAT).test(m) ? (/^\s+(Jahrhundert|Kapitel)/.test(g.slice(i + m.length)) && !/^(das|die|der)$/.test(v) ? 'es' : 'e') : 'er'); });
  t = t.replace(/\b(\d+)-mal\b/g, (_, n) => ein(+n) + 'mal').replace(/\b(\d+)er\b/g, (_, n) => zahl(+n) + 'er').replace(/\b(\d+)-(?=\p{L})/gu, (_, n) => ein(+n) + '-').replace(/\b(\d+)(?=(stellig|fach|teilig|jährig))/g, (_, n) => ein(+n));
  t = t.replace(/\b(im Jahr|Jahre?|Baujahr|seit|um|von|bis|vor|ab|nach|anno|Chr\.?)\s+(1[1-9]\d\d)\b(?!\s*(Meter|Euro|Kilo|Gramm|Liter|Einwohner|minus|plus|mal|geteilt))/g, (_, v, n) => `${v} ${jahr(+n)}`);
  if (/Jahrhundert/.test(t)) t = t.replace(/(?<!\d)1[1-9]\d\d(?!\d)/g, n => jahr(+n));
  t = t.replace(/(?<![\d\p{L}])1\s+(?=(\p{Lu}\p{L}+))/gu, (m, w) => (/(e|ung|heit|keit|Stunde|Zahl|Null)$/.test(w) && !/^(Ende|Käse|Hase|Junge|Affe|Löwe|Name)$/.test(w) ? 'eine ' : 'ein ')); t = t.replace(/\d+/g, n => (n.length > 9 || (n.length > 1 && n[0] === '0') ? [...n].map(x => E[+x]).join(' ') : zahl(+n)));
  // Buchstaben und Großgeschriebenes
  t = t.replace(/(?<!\p{L})\p{Lu}{2,}(?!\p{L})/gu, w => (KURZ.test(w) ? buchst(w) : PAAR[w.toLowerCase()] || w[0] + w.slice(1).toLowerCase()));
  t = t.replace(/(?<![\p{L}'’…-])(chs|[a-zß]{2})(?![\p{L}'’…])/gu, w => PAAR[w] || w).replace(/(?<![\p{L}'’…])(\p{L})(?![\p{L}'’…]|-\p{L})/gu, (m, c) => (c === 'a' ? m : NAME[c.toLowerCase()] || m));
  return schluss(t);
}
function schluss(t) { t = t.replace(/\s+/g, ' ').replace(/\s+([,.!?:;])/g, '$1').replace(/\.([:,;])/g, '$1').replace(/([,:;])(\s*[,;])+/g, '$1').replace(/,\s*([.!?:…])/g, '$1').replace(/^[\s,;:.-]+/, '').replace(/[\s,;:-]+$/, '').trim(); t = t.replace(/^\p{Ll}/u, c => c.toUpperCase()); return /[.!?…]$/.test(t) ? t : t + '.'; }
/** Englische Sätze stehen in Antworten oft ohne Sprachangabe. Dann spricht das Modell sie trotzdem englisch. */
export const klingtEnglisch = s => (/\b(the|you|your|is|are|my|have|has|got|don’t|she|please|thank|how|what|where|this|there|and|with|yes|let’s|good|who|what’s|where’s|how’s|it’s|he’s|she’s|can’t|haven’t|hasn’t|isn’t|there’s|happy|here)\b/i.test(s) || /\bI\b(?!\.)|\bI’m\b|\b[Cc]an\b/.test(s)) && !/[äöüß]|\b(der|die|das|den|dem|ein|eine|einen|ist|heißt|und|oder|nicht|du|wir|sagt|passt|gehört|zu|im|am|auf|mit|dann|er|sie|es|ich|von|fehlt|steht|wie|was|wo|wird|aus|beim|hat|noch|zum|für|bei|sagen|plus|gleich|wer|an|bis|kommt|hier|nach|vor|alle|nur|so|da|kein|keine)\b/i.test(s) && /\s/.test(s) && (s.match(/(?<![\p{L}’'])\p{L}(?![\p{L}’'])/gu) || []).length < 3 && !/(Vokal|KAI)/.test(s);
