// Vorlesen und Spracherkennung. Zuerst die Claude-Stimme (falls die Seite sie bekommt), sonst die Stimme des Geräts.
import { stand } from './speicher.js';

let ct = null, ctAus = 0; const hoerer = new Set(); let spricht = false, lauf = 0;
const melde = b => { if (spricht !== b) { spricht = b; hoerer.forEach(h => h(b)); } };
export const beiSprache = h => { hoerer.add(h); return () => hoerer.delete(h); };
let dikt = null; let kid = null;
/** Wessen Bildschirm ist offen? Daran hängt, ob Texte von selbst vorgelesen werden. */
export const setzeKind = id => { kid = id || null; }; export const autoAn = () => !!kid && !!stand().eltern.vorlesen[kid];
export async function verbindeStimme() { globalThis.claude?.use?.('dictation')?.then?.(d => { dikt = d || null; }, () => {}); try { ct = (await globalThis.claude?.use?.('tts')) || null; } catch { ct = null; } return !!ct; }
export const stimmeQuelle = () => (ct && Date.now() > ctAus && stand().eltern.stimme !== 'geraet' ? 'claude' : geraet() ? 'geraet' : 'keine');
const geraet = () => !!globalThis.speechSynthesis && !!globalThis.SpeechSynthesisUtterance;
let stimmen = []; const ladeStimmen = () => { try { stimmen = speechSynthesis.getVoices(); } catch { stimmen = []; } }; if (geraet()) { ladeStimmen(); try { speechSynthesis.addEventListener('voiceschanged', ladeStimmen); } catch { speechSynthesis.onvoiceschanged = ladeStimmen; } }
function stimmeFuer(lang) { const l = stimmen.filter(v => v.lang?.toLowerCase().replace('_', '-').startsWith(lang)); if (lang === 'en') l.sort((a, b) => (/GB/i.test(b.lang) ? 1 : 0) - (/GB/i.test(a.lang) ? 1 : 0)); return l.find(v => /natural|neural|premium|enhanced|google/i.test(v.name)) || l.find(v => /anna|petra|katja|hedda|serena|kate|daniel/i.test(v.name)) || l[0] || null; }
export const hatStimme = lang => stimmeQuelle() === 'claude' || stimmen.length === 0 || !!stimmeFuer(lang);

/** Macht aus Aufgabentext gut sprechbaren Text. */
export function sprechtext(t, lang = 'de') {
  let s = String(t ?? '').replace(/:[a-z0-9-]+:/g, ' ').replace(/\*\*/g, '').replace(/~([^~]+)~/g, (_, x) => x.replace(/-/g, '')).replace(/__([^_]+)__/g, '$1');
  if (lang === 'de') {
    s = s.replace(/(^|[^-\p{L}])Can(s?)(?![-\p{L}])/gu, '$1Dschan$2'); // Vorname, sonst liest die Stimme „kann“
    s = s.replace(/(\d[\d\s\u202f]*),(\d\d)\s*€/g, (_, a, b) => `${a.trim()} Euro ${+b ? +b : ''}`).replace(/€/g, ' Euro').replace(/(\d)[\s\u202f](?=\d{3}(\D|$))/g, '$1').replace(/_{2,}/g, ' wie viel ').replace(/(\d|\))\s*[·×*]\s*/g, '$1 mal ').replace(/(\d)\s*:\s*(?=\d)/g, (m, a, i, g) => (/uhr|\d\d:\d\d/i.test(g.slice(Math.max(0, i - 2), i + 14)) && /\d\s*:\s*\d\d(\s*Uhr)/.test(g.slice(i)) ? a + ' Uhr ' : a + ' geteilt durch ')).replace(/Uhr (\d\d) Uhr/g, 'Uhr $1')
      .replace(/(\d|\s)\s*[−–-]\s*(?=\d)/g, '$1 minus ').replace(/\+/g, ' plus ').replace(/=/g, ' gleich ').replace(/(^|[\s,(„])<(?=[\s,)“.?]|$)/g, '$1 kleiner als ').replace(/(^|[\s,(„])>(?=[\s,)“.?]|$)/g, '$1 größer als ').replace(/½/g, 'ein halb').replace(/¼/g, 'ein viertel').replace(/¾/g, 'drei viertel')
      .replace(/(\d)\s*km\b/g, '$1 Kilometer').replace(/(\d)\s*cm\b/g, '$1 Zentimeter').replace(/(\d)\s*mm\b/g, '$1 Millimeter').replace(/(\d)\s*m\b/g, '$1 Meter').replace(/(\d)\s*kg\b/g, '$1 Kilogramm').replace(/(\d)\s*g\b/g, '$1 Gramm').replace(/(\d)\s*ml\b/g, '$1 Milliliter').replace(/(\d)\s*l\b/g, '$1 Liter').replace(/(\d)\s*h\b/g, '$1 Stunden').replace(/(\d)\s*min\b/g, '$1 Minuten').replace(/(\d)\s*ct\b/g, '$1 Cent').replace(/\bz\. ?B\./g, 'zum Beispiel').replace(/→/g, ', dann ');
  }
  return s.replace(/[„“"]/g, '').replace(/[ \t]+/g, ' ').replace(/\n+/g, '. ').replace(/([.!?:,])\s*\./g, '$1').trim();
}
export function schweig() { lauf++; try { ct?.stop?.(); } catch { /* egal */ } try { globalThis.speechSynthesis?.cancel(); } catch { /* egal */ } melde(false); }
function perGeraet(text, lang, nr) {
  return new Promise(ok => {
    if (!geraet()) return ok(); const teile = text.match(/[^.!?]+[.!?]*\s*/g) || [text]; const pakete = []; for (const t of teile) { if (pakete.length && (pakete.at(-1) + t).length < 180) pakete[pakete.length - 1] += t; else pakete.push(t); }
    let i = 0; const weiter = () => { if (nr !== lauf || i >= pakete.length) { ok(); return; } const u = new SpeechSynthesisUtterance(pakete[i++]); u.lang = lang === 'en' ? 'en-GB' : 'de-DE'; const v = stimmeFuer(lang); if (v) u.voice = v; u.rate = stand().eltern.tempo * (lang === 'en' ? .9 : 1); u.pitch = 1.03; let z = setTimeout(() => { u.onend = u.onerror = null; weiter(); }, 1500 + pakete[i - 1].length * 160); u.onend = u.onerror = () => { clearTimeout(z); weiter(); }; try { speechSynthesis.speak(u); } catch { clearTimeout(z); ok(); } }; weiter();
  });
}
/** Liest vor. Ein neuer Aufruf unterbricht den alten. Mehrere Teile: [[text,'de'],[text,'en']] */
export async function sprich(was, lang = 'de') {
  schweig(); const nr = ++lauf; const teile = (Array.isArray(was) ? was : [[was, lang]]).map(([t, l]) => [sprechtext(t, l || 'de'), l || 'de']).filter(x => x[0]); if (!teile.length) return; melde(true);
  for (const [t, l] of teile) {
    if (nr !== lauf) return;
    if (ct && Date.now() > ctAus && stand().eltern.stimme !== 'geraet') {
      try { for (let i = 0; i < t.length; i += 1900) { await ct.speak(t.slice(i, i + 1900), { language: l, rate: Math.min(1.5, Math.max(.7, stand().eltern.tempo)) }); if (nr !== lauf) return; } continue; }
      catch (e) { if (nr !== lauf) return; const c = e?.code || e?.name || ''; if (/abort|cancel|stopp/i.test(c)) return; ctAus = Date.now() + (c === 'busy' ? 3e3 : c === 'rate_limited' ? 6e5 : 12e5); }
    }
    await perGeraet(t, l, nr);
  }
  if (nr === lauf) melde(false);
}
// ---------- Zuhören ----------
const Erk = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
export const kannHoeren = () => !!Erk || !!dikt;
/** Nimmt einen Satz auf. Ergebnis: Liste möglicher Texte; wirft 'keine-erlaubnis' | 'nichts' | 'fehler'. */
export function hoere(lang = 'de', zwischen) {
  if (!dikt) return perBrowser(lang, zwischen); schweig(); let zweiter = null, halt = false; const erster = perDiktat(lang, zwischen);
  const p = erster.catch(e => { if (e.message !== 'fehler' || halt || !Erk) throw e; dikt = null; zweiter = perBrowser(lang, zwischen); return zweiter; }); p.stopp = () => { halt = true; (zweiter || erster).stopp(); }; return p;
}
/** Diktat von Claude (Chromium-Browser und Claude-Desktop-App): endet nach einer Sprechpause von selbst. */
function perDiktat(lang, zwischen) {
  const d = dikt; const ab = []; let text = '', z = 0; const p = new Promise((ok, nein) => {
    const ende = () => { clearTimeout(z); ab.forEach(f => f()); }; const fertig = async () => { clearTimeout(z); try { await d.stop(); } catch { /* egal */ } ende(); if (text.trim()) ok([text.trim()]); else nein(new Error('nichts')); }; const warte = ms => { clearTimeout(z); z = setTimeout(fertig, ms); }; p0.stopp = fertig;
    ab.push(d.onPartial(e => { if (e.text) { zwischen?.((text + ' ' + e.text).trim()); warte(2500); } }), d.onFinal(e => { text += e.text; zwischen?.(text.trim()); warte(1100); }), d.onState(e => { if (e.state === 'listening') warte(9000); else if (e.state === 'idle' && ['viewer_stopped', 'hidden', 'time_limit'].includes(e.reason)) fertig(); }));
    d.start({ language: lang }).catch(e => { ende(); const c = e?.code; nein(new Error(c === 'not_granted' ? 'keine-erlaubnis' : c === 'dismissed' || c === 'stopped' || c === 'rate_limited' ? 'nichts' : 'fehler')); });
  }); p.stopp = () => p0.stopp?.(); return p;
}
const p0 = {};
function perBrowser(lang, zwischen) {
  schweig(); let r; const p = new Promise((ok, nein) => {
    if (!Erk) return nein(new Error('fehler')); r = new Erk(); r.lang = lang === 'en' ? 'en-GB' : 'de-DE'; r.interimResults = true; r.maxAlternatives = 4; let da = false; let wacht = 0; const wache = () => { clearTimeout(wacht); wacht = setTimeout(() => { try { r.abort(); } catch { /* egal */ } nein(new Error('nichts')); }, 12000); }; wache();
    r.onresult = e => { const x = e.results[e.results.length - 1]; if (x.isFinal) { clearTimeout(wacht); da = true; ok([...x].map(a => a.transcript)); } else { wache(); zwischen?.(x[0].transcript); } };
    r.onerror = e => nein(new Error(/not-allowed|service/.test(e.error) ? 'keine-erlaubnis' : e.error === 'no-speech' ? 'nichts' : 'fehler')); r.onend = () => { if (!da) nein(new Error('nichts')); }; try { r.start(); } catch { nein(new Error('fehler')); }
  }); p.stopp = () => { try { r?.stop(); } catch { /* egal */ } }; return p;
}
const wort = t => String(t).toLowerCase().normalize('NFC').replace(/ß/g, 'ss').replace(/[^a-zäöü0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
/** Anteil der erkannten Wörter des Satzes (0–1) */
export function sprachTreffer(soll, gehoert) { const s = wort(soll); return Math.max(0, ...gehoert.map(g => { const h = wort(g); let n = 0; for (const w of s) { const i = h.findIndex(x => x === w || (w.length > 4 && x.length > 3 && (x.startsWith(w.slice(0, -1)) || w.startsWith(x.slice(0, -1))))); if (i >= 0) { n++; h.splice(i, 1); } } return n / s.length; })); }
