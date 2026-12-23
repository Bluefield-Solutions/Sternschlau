"""Zweites Gehör: python hoerprobe.py <ordner> <liste.json> [anzahl]  – großes Whisper, dazu Tonhöhe, Länge, Lautheit"""
import sys, os, json, re, random, numpy as np, librosa, warnings; warnings.filterwarnings('ignore')
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../stimme/sprich.py')).read(); from num2words import num2words; import unicodedata
exec(src[src.index('def norm('):src.index('def putze(')])
from faster_whisper import WhisperModel; m = WhisperModel(os.environ.get('WHISPER', 'large-v3-turbo'), device='cpu', compute_type='int8', cpu_threads=4)
D = {x['k']: x for x in json.load(open(sys.argv[2]))}; F = sorted(f for f in os.listdir(sys.argv[1]) if f.endswith('.ogg')); random.seed(1); F = random.sample(F, min(len(F), int(sys.argv[3]) if len(sys.argv) > 3 else 80)); Z = N = 0; H = []; schl = []
for f in F:
    s = D[f[:12]]; x, sr = librosa.load(f'{sys.argv[1]}/{f}', sr=16000); g, _ = m.transcribe(np.pad(x, 3200), language=s['l'], beam_size=1, condition_on_previous_text=False, without_timestamps=True); h = ' '.join(y.text for y in g); a, b = norm(s['t'], s['l']), norm(h, s['l']); d = abstand(a, b); Z += d; N += len(a)
    f0 = librosa.yin(x, fmin=80, fmax=450, sr=sr); r = librosa.feature.rms(y=x)[0]; n = min(len(f0), len(r)); q = np.median(f0[:n][r[:n] > r.max() * .3]); H.append((q, len(x) / sr / len(s['t']), s['t']))
    if d / max(4, len(a)) > .15: schl.append((round(d / max(4, len(a)), 2), s['t'][:70], h.strip()[:70]))
p = np.array([h[0] for h in H]); print(len(F), 'Aufnahmen, Zeichenfehler', round(100 * Z / N, 2), '% · Tonhöhe Median', round(np.median(p)), 'Spanne 5–95 %', np.percentile(p, [5, 95]).round()); print('Tonhöhe Ausreißer', [(round(h[0]), h[2][:40]) for h in H if not 165 < h[0] < 285]); print(*sorted(schl, reverse=True), sep='\n')
