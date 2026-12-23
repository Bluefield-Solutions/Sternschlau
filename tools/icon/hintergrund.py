"""Setzt die gerenderte Figur auf den Hintergrund: python hintergrund.py figur.png ziel.png [groesse] [schluessel=wert]"""
import sys, math, numpy as np; from PIL import Image, ImageDraw, ImageFilter
figur, ziel = sys.argv[1:3]; Z = int(sys.argv[3]) if len(sys.argv) > 3 else 1024; O = dict(o='#7a3cff', m='#4a1fd1', u='#23107a', glanz='#b58cff', funken='1'); O.update(x.split('=') for x in sys.argv[4:]); G = Z * 2
hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
y, x = np.mgrid[0:G, 0:G] / (G - 1); t = np.clip(y * .82 + (1 - x) * .18, 0, 1)[..., None]; w = lambda t: t * t * (3 - 2 * t)
B = np.where(t < .5, hx(O['o']) + (hx(O['m']) - hx(O['o'])) * w(t * 2), hx(O['m']) + (hx(O['u']) - hx(O['m'])) * w(np.clip(t * 2 - 1, 0, 1)))
d = np.hypot(x - .54, y - .43); B += (hx(O['glanz']) - B) * (.62 * np.exp(-(d / .30) ** 2))[..., None]; B += np.random.default_rng(1).normal(0, .8, B.shape) # feines Rauschen gegen Streifen
im = Image.fromarray(np.clip(B, 0, 255).astype('uint8')).convert('RGBA')
if O['funken'] == '1':
    def funke(cx, cy, r, farbe):
        n = int(r * G * 2.4) // 2 * 2; q = np.linspace(0, 2 * math.pi, 720, endpoint=False); rr = r * G * 4 / (np.abs(np.cos(q)) ** .72 + np.abs(np.sin(q)) ** .72) ** (1 / .72); m = Image.new('L', (n * 4, n * 4)) # vierfach gezeichnet, dann verkleinert: glatte Kanten
        ImageDraw.Draw(m).polygon(list(zip(2 * n + rr * np.cos(q), 2 * n + rr * np.sin(q))), fill=255); m = m.resize((n, n), Image.LANCZOS); ort = (int(cx * G - n / 2), int(cy * G - n / 2))
        ganz = Image.new('L', (G, G)); ganz.paste(m, ort); im.paste(farbe, (0, 0), ganz.filter(ImageFilter.GaussianBlur(G * .014)).point(lambda v: int(v * .55))); im.paste(farbe, (0, 0), ganz)
    creme, flieder = (255, 247, 224, 255), (205, 176, 255, 255)
    for f in ((.170, .185, .068, creme), (.115, .40, .028, flieder), (.870, .765, .056, creme), (.755, .895, .028, flieder), (.880, .150, .030, flieder)): funke(*f)
F = Image.open(figur); a = np.asarray(F); F = Image.fromarray((a / 257).astype('uint8') if a.dtype == np.uint16 else a, 'RGBA').resize((G, G), Image.LANCZOS) if a.ndim == 3 else F.convert('RGBA').resize((G, G), Image.LANCZOS)
al = F.getchannel('A'); sch = Image.new('RGBA', (G, G), (20, 6, 70, 0)); sch.putalpha(al.filter(ImageFilter.GaussianBlur(G * .022)).point(lambda v: int(v * .50))); v = Image.new('RGBA', (G, G)); v.paste(sch, (0, int(G * .022))); im.alpha_composite(v); im.alpha_composite(F)
im.convert('RGB').resize((Z, Z), Image.LANCZOS).save(ziel, optimize=True)
