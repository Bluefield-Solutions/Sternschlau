"""Spricht Sätze mit Qwen3-TTS und einer Stimmvorlage ein, hört jede Aufnahme mit Whisper gegen und wiederholt schlechte.
python sprich.py <liste.json> <teil> <teile> <ausgabeordner> [stunden]   (Liste aus sammle.mjs; schon vorhandene Aufnahmen werden übersprungen)
Umgebung: MODELL, WHISPER, VORLAGE (Pfade oder Namen)"""
import sys, os, json, re, time, subprocess, unicodedata
import numpy as np, torch, soundfile as sf, librosa
from num2words import num2words
HIER = os.path.dirname(os.path.abspath(__file__)); liste, teil, teile, aus = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; ENDE = time.time() + float(sys.argv[5] if len(sys.argv) > 5 else 5) * 3600
os.makedirs(aus, exist_ok=True); torch.set_num_threads(os.cpu_count()); from qwen_tts import Qwen3TTSModel; from faster_whisper import WhisperModel
alle = sorted([{**x, 'l': x.get('g', x['l'])} for x in json.load(open(liste))], key=lambda x: (x['l'], len(x['t']), x['k']))[teil::teile]; offen = [x for x in alle if not os.path.exists(f"{aus}/{x['k']}.ogg")]
V = json.load(open(HIER + '/vorlagen/vorlagen.json')); KANN = open('/proc/cpuinfo').read(); TYP = {'bf16': torch.bfloat16, 'f32': torch.float32}.get(os.environ.get('TYP'), torch.bfloat16 if 'amx_bf16' in KANN or 'avx512_bf16' in KANN else torch.float32); print('Rechenart', TYP, flush=True)
if TYP is torch.float32 and os.environ.get('NURSCHNELL') == '1': print('Langsamer Rechner ohne bf16 (fünfmal so lange). Dieser Teil kommt im nächsten Lauf dran.'); json.dump({'teil': teil, 'fertig': False, 'gesprochen': 0, 'langsam': True}, open(f'{aus}/stand-{teil}.json', 'w')); sys.exit(0)
m = Qwen3TTSModel.from_pretrained(os.environ.get('MODELL', 'Qwen/Qwen3-TTS-12Hz-0.6B-Base'), device_map='cpu', dtype=TYP, attn_implementation='sdpa'); st = m.model.speech_tokenizer
p = m.create_voice_clone_prompt(ref_audio=os.environ.get('VORLAGE', HIER + '/vorlagen/lehrerin.flac'), ref_text=V['text'], x_vector_only_mode=False); R, KON = p[0].ref_code.shape[0], 12; dekodiere = st.decode; zeit = {'sprechen': 0., 'dekodieren': 0., 'hoeren': 0.}
def kurz(l):  # Die Vorlage steht vor jedem Satz. Nur ihre letzten Bilder werden als Anlauf gebraucht, der Rest wäre vergeudete Rechenzeit.
    q = time.time(); W, sr = [None] * len(l), 24000; ordn = sorted(range(len(l)), key=lambda i: len(l[i]['audio_codes']))
    for a in range(0, len(ordn), 8):
        g = ordn[a:a + 8]; w, sr = dekodiere([{'audio_codes': l[i]['audio_codes'][R - KON:]} for i in g])
        for i, x in zip(g, w): n = len(l[i]['audio_codes']); W[i] = np.concatenate([np.zeros(int(round(len(x) * (R - KON) / (n - R + KON))), np.float32), x])
    zeit['dekodieren'] += time.time() - q; return W, sr
st.decode = kurz; ohr = WhisperModel(os.environ.get('WHISPER', 'small'), device='cpu', compute_type='int8', cpu_threads=os.cpu_count())
def norm(t, l):
    t = unicodedata.normalize('NFC', t).lower(); t = re.sub(r'(\d+):(\d\d)', r'\1 uhr \2', t).replace('€', ' euro ').replace('+', ' plus ').replace('=', ' gleich ').replace('−', ' minus ').replace('>', ' größer als ').replace('<', ' kleiner als ').replace('%', ' prozent ').replace('ß', 'ss'); t = re.sub(r'(?<=\d)\s*[-–]\s*(?=\d)', ' minus ', t); t = re.sub(r'(?<=\d)\s*[x×·*]\s*(?=\d)', ' mal ', t); t = re.sub(r'(?<=\d)[.\s](?=\d{3}\b)', '', t)
    if l == 'de':
        t = re.sub(r'(?<!\d)(\d{1,2})[.:](\d\d)\s*uhr', lambda x: x[1] + ' uhr ' + (str(int(x[2])) if int(x[2]) else ''), t)  # 17.50 Uhr
        t = re.sub(r'(?<!\d)1([1-9])(\d\d)(?!\d)(?!\s*(euro|m|cm|km|kg|g|ml|gramm|meter)\b)', lambda x: ' ' + num2words(10 + int(x[1]), lang='de') + 'hundert' + (num2words(int(x[2]), lang='de') if int(x[2]) else '') + ' ', t) if re.search('jahr|baut', t) else t  # Jahreszahlen
        t = re.sub(r'(?<!\d)(\d{1,2})\.(?=\s*(jahrhundert|jahrtausend))', lambda x: num2words(int(x[1]), lang='de', to='ordinal'), t); t = re.sub(r'(?<=[a-zäöü]te)[sn]?\s+(?=jahr(hundert|tausend))', ' ', t)  # 19. Jahrhundert
        t = re.sub(r'\bein halbe?s?\b|\b0,5\b|½', ' halb', t)
    t = re.sub(r'(\d+),(\d\d)\s*(euro|€)', r'\1 euro \2', t); t = re.sub(r'(\d+),(\d+)', lambda x: x[1] + ' komma ' + ' '.join(x[2]), t); t = re.sub(r'(?:(?<=\d)|(?<=halb))\s*(km|cm|mm|kg|ml|ct|m|g|l|h|min)\b', lambda x: ' ' + {'km': 'kilometer', 'cm': 'zentimeter', 'mm': 'millimeter', 'kg': 'kilogramm', 'ml': 'milliliter', 'ct': 'cent', 'm': 'meter', 'g': 'gramm', 'l': 'liter', 'h': 'uhr', 'min': 'minuten'}[x[1]], t).replace('°c', ' grad celsius')
    t = re.sub(r'\d+', lambda x: ' ' + num2words(int(x[0]), lang=l) + ' ', t).replace('ß', 'ss'); return re.sub(r'[^a-zäöü]', '', t.replace('einhundert', 'hundert').replace('eintausend', 'tausend'))
ZIFFER = {}
def ziffern(t, l):
    """Zahlwörter als Ziffern, alles aneinander: Der Erkenner schreibt „acht drei fünf“ als 835."""
    if l not in ZIFFER: ZIFFER[l] = {num2words(n, lang=l).replace('-', ' ').replace('ß', 'ss').replace('einhundert', 'hundert'): str(n) for n in range(1000)}
    t = unicodedata.normalize('NFC', t).lower().replace('ß', 'ss').replace('einhundert', 'hundert').replace('-', ' '); w = [ZIFFER[l].get(x, x) for x in re.findall(r'[a-zäöü]+|\d+', t)]; return ''.join(w)
def abweichung(s, h):
    a, b = norm(s['t'], s['l']), norm(h, s['l']); f = abstand(a, b) / max(4, len(a)); a, b = ziffern(s['t'], s['l']), ziffern(h, s['l'])
    return min(f, abstand(a, b) / max(4, len(a))) if re.search(r'\d\D*\d', a) else f
def abstand(a, b):
    v = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        w = [i]
        for j, y in enumerate(b, 1): w.append(min(w[j - 1] + 1, v[j] + 1, v[j - 1] + (x != y)))
        v = w
    return v[-1]
def putze(x, sr):
    x = x - x.mean(); r = librosa.feature.rms(y=x, frame_length=480, hop_length=120)[0]; an = np.where(r > max(.004, r.max() * .03))[0]
    if not len(an): return x[:1]
    a, e = max(0, an[0] * 120 - int(.03 * sr)), min(len(x), an[-1] * 120 + int(.09 * sr)); x = x[a:e]; laut = np.sqrt((r[r > r.max() * .2] ** 2).mean()); x = x * (10 ** (-19 / 20) / max(laut, 1e-4)); s = np.abs(x).max()
    if s > .89: x = np.tanh(x / .89) * .89 if s < 1.6 else x * .89 / s
    n = int(.012 * sr); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
def pruefe(x, sr, s):
    """0 = einwandfrei. Länge außerhalb des Üblichen zählt als Fehler, dazu der Anteil falsch verstandener Zeichen."""
    d = len(x) / sr; z = len(s['t']); f = 0.
    if d < .18 + z * .026 or d > 1.6 + z * .13: f += 1
    q = time.time(); g, _ = ohr.transcribe(librosa.resample(np.pad(x, 4800), orig_sr=sr, target_sr=16000), language=s['l'], beam_size=1, condition_on_previous_text=False, without_timestamps=True); h = ' '.join(y.text for y in g); zeit['hoeren'] += time.time() - q
    return f + abweichung(s, h), h
def grenze(s): n = len(norm(s['t'], s['l'])); return .5 if n < 5 else .34 if n < 12 else .2 if n < 30 else .12
beste, bericht, ton, t0 = {}, open(f'{aus}/bericht-{teil}.jsonl', 'a'), 0., time.time()
def runde(l, nr):
    global ton; schlecht = []; N = int(os.environ.get('STAPEL', 12))
    for a in range(0, len(l), N):
        if time.time() > ENDE: print('Zeit ist um', flush=True); return None
        g = l[a:a + N]; torch.manual_seed(1000 * nr + a); q = time.time(); d0 = zeit['dekodieren']
        W, sr = m.generate_voice_clone(text=[x['t'] for x in g], language=[{'de': 'German', 'en': 'English'}[x['l']] for x in g], voice_clone_prompt=p * len(g), non_streaming_mode=True, max_new_tokens=int(12.5 * (max(len(x['t']) for x in g) / 9 + 1.6))); zeit['sprechen'] += time.time() - q - (zeit['dekodieren'] - d0)
        for s, w in zip(g, W):
            x = putze(np.asarray(w, np.float32), sr); f, h = pruefe(x, sr, s); ton += len(x) / sr
            if s['k'] not in beste or f < beste[s['k']]:
                beste[s['k']] = f; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-ar', '48000', '-c:a', 'libopus', '-b:a', '20k', '-vbr', 'on', '-application', 'voip', '-frame_duration', '60', f"{aus}/{s['k']}.ogg"], input=x.astype(np.float32).tobytes(), check=True)
            if f > grenze(s): schlecht.append(s); bericht.write(json.dumps({'k': s['k'], 'nr': nr, 'f': round(f, 2), 't': s['t'], 'h': h}, ensure_ascii=False) + '\n')
        bericht.flush()
        if (a // N) % 10 == 0: t = time.time() - t0; print(f"Durchgang {nr}: {a + len(g)}/{len(l)} · Ton {ton:.0f}s · Zeit {t:.0f}s · Faktor {t / max(1, ton):.2f} · {({k: round(v) for k, v in zeit.items()})} · auffällig {len(schlecht)}", flush=True)
    return schlecht
rest = offen; print(f'Teil {teil}/{teile}: {len(offen)} von {len(alle)} offen', flush=True)
for nr in (1, 2, 3):
    rest = runde(rest, nr)
    if not rest: break
# Was nach drei Versuchen klar falsch bleibt, kommt nicht in die App. Dort spricht dann das Gerät.
raus = [k for k, f in beste.items() if f > .75]
for k in raus: os.remove(f'{aus}/{k}.ogg')
json.dump({'teil': teil, 'fertig': rest is not None, 'gesprochen': len(beste), 'auffaellig': len(rest or []), 'verworfen': raus, 'ton': round(ton), 'zeit': round(time.time() - t0), 'zeiten': zeit}, open(f'{aus}/stand-{teil}.json', 'w')); print(open(f'{aus}/stand-{teil}.json').read()[:600])
