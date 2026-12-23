"""Schneidet aus den drei gerenderten Bildern alle Symbolgrößen: python tools/icon/symbole.py icon-figur.png figur-allein.png maske-figur.png"""
import os, subprocess, sys, numpy as np; from PIL import Image, ImageFilter
W = os.path.abspath(os.path.dirname(__file__) + '/../..'); fig, solo, maske = sys.argv[1:4]; Z = W + '/assets/marke/icons'; os.makedirs(Z, exist_ok=True)
def hinter(f, ziel, g): subprocess.run([sys.executable, W + '/tools/icon/hintergrund.py', f, ziel, str(g)], check=True)
hinter(fig, Z + '/icon-1024.png', 1024); hinter(maske, Z + '/maskable-512.png', 512); gross = Image.open(Z + '/icon-1024.png')
for g in (512, 192, 180, 167, 152, 32):
    b = gross if g > 40 else gross.crop((150, 40, 1000, 890)) # im Browserreiter zählt nur das Gesicht
    b = b.resize((g, g), Image.LANCZOS); b.filter(ImageFilter.UnsharpMask(.6, 55, 0)).save(f'{Z}/icon-{g}.png', optimize=True)
F = Image.open(solo); a = np.asarray(F); F = Image.fromarray((a / 257).astype('uint8') if a.dtype == np.uint16 else a, 'RGBA') if a.ndim == 3 else F.convert('RGBA')
k = F.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); s = max(k[2] - k[0], k[3] - k[1]); m = ((k[0] + k[2]) // 2, (k[1] + k[3]) // 2); r = s // 2 + 4
q = Image.new('RGBA', (2 * r, 2 * r)); q.paste(F, (r - m[0], r - m[1])); q.resize((768, 768), Image.LANCZOS).save(W + '/assets/marke/figur.png', optimize=True); q.resize((400, 400), Image.LANCZOS).save(W + '/assets/bilder/marke-stern.webp', quality=88, method=6)
for f in sorted(os.listdir(Z)): print(f, os.path.getsize(f'{Z}/{f}') // 1024, 'KB')
print('marke-stern.webp', os.path.getsize(W + '/assets/bilder/marke-stern.webp') // 1024, 'KB')
