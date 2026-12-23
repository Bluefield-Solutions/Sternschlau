"""Verkleinert die Startbilder auf 200 Farben: python tools/icon/klein.py"""
import glob, os; from concurrent.futures import ThreadPoolExecutor; from PIL import Image
def k(f): Image.open(f).convert('RGB').quantize(200, dither=Image.Dither.FLOYDSTEINBERG).save(f, optimize=True)
with ThreadPoolExecutor(3) as p: list(p.map(k, glob.glob(os.path.dirname(os.path.abspath(__file__)) + '/../../assets/marke/start/*.png')))
