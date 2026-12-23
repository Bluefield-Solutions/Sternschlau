"""Rendert die Icon-Figur (Stern mit Brille) in 3D. Eigene Arbeit, keine fremden Vorlagen.
Aufruf: python stern.py ziel.png [groesse] [proben] [schluessel=wert ...]   (Python-Umgebung mit bpy, scipy, numpy)"""
import sys, math, numpy as np, bpy
from scipy import sparse; from scipy.sparse.linalg import spsolve; from scipy.ndimage import gaussian_filter1d, map_coordinates
ziel = sys.argv[1]; G = int(sys.argv[2]) if len(sys.argv) > 2 else 400; P = int(sys.argv[3]) if len(sys.argv) > 3 else 32
O = dict(rahmen='#2f1590', innen='.565', dick='.50', dreh='-7', gier='-10', nick='6', brille='1', zoom='1', weich='11', key='.86', schweif='1', x='.10', y='.06', gross='1.03', f1='#ff5470', f2='#22cfd6', f3='#fff1cf'); O.update(x.split('=') for x in sys.argv[4:])
lin = lambda h: tuple(((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)))
# ---------- Form ----------
ri = float(O['innen']); H = float(O['dick']); ecke = [(math.cos(math.pi / 2 + k * math.pi / 5) * (1 if k % 2 == 0 else ri), math.sin(math.pi / 2 + k * math.pi / 5) * (1 if k % 2 == 0 else ri)) for k in range(10)]
def rand(th):
    d = np.array([math.cos(th), math.sin(th)]); b = 9
    for i in range(10):
        a, c = np.array(ecke[i]), np.array(ecke[(i + 1) % 10]); e = c - a; n = d[0] * e[1] - d[1] * e[0]
        if abs(n) < 1e-9: continue
        t = (a[0] * e[1] - a[1] * e[0]) / n; s = (a[0] * d[1] - a[1] * d[0]) / n
        if t > 0 and -1e-9 <= s <= 1 + 1e-9: b = min(b, t)
    return b
N = 720; TH = np.linspace(0, 2 * math.pi, N, endpoint=False); RR = np.array([rand(t) for t in TH]); RR = gaussian_filter1d(RR, float(O['weich']), mode='wrap'); RR /= RR.max()
M = 620; xs = np.linspace(-1.06, 1.06, M); X, Y = np.meshgrid(xs, xs); inn = np.hypot(X, Y) < np.interp(np.arctan2(Y, X) % (2 * math.pi), np.r_[TH, 2 * math.pi], np.r_[RR, RR[0]])
nr = -np.ones((M, M), int); nr[inn] = np.arange(inn.sum()); n = inn.sum(); jj, ii = np.where(inn); z0 = nr[jj, ii]; R, C, V = [z0], [z0], [np.full(n, 4.)]
for dj, di in ((0, 1), (0, -1), (1, 0), (-1, 0)):
    q = nr[jj + dj, ii + di]; g = q >= 0; R.append(z0[g]); C.append(q[g]); V.append(np.full(g.sum(), -1.))
u = spsolve(sparse.csc_matrix((np.concatenate(V), (np.concatenate(R), np.concatenate(C)))), np.ones(n)); U = np.zeros((M, M)); U[inn] = u / u.max()
def hoehe(x, y):
    w = H * np.sqrt(np.clip(map_coordinates(U, [(np.atleast_1d(y) + 1.06) / 2.12 * (M - 1), (np.atleast_1d(x) + 1.06) / 2.12 * (M - 1)], order=1), 0, 1)); return w if np.ndim(x) else w[0]
# ---------- Szene ----------
bpy.ops.wm.read_factory_settings(use_empty=True); sz = bpy.context.scene; wurzel = bpy.data.objects.new('wurzel', None); sz.collection.objects.link(wurzel)
def stoff(name, farbe, rau=.3, lack=1., sss=0, attr=False, metall=0, leucht=0, rand=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; f = (*lin(farbe), 1); b.inputs['Base Color'].default_value = f; b.inputs['Roughness'].default_value = rau; b.inputs['Coat Weight'].default_value = lack; b.inputs['Coat Roughness'].default_value = .06; b.inputs['Metallic'].default_value = metall
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (1, .45, .1); b.inputs['Subsurface Scale'].default_value = .18
    if attr: a = m.node_tree.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'farbe'; m.node_tree.links.new(a.outputs['Color'], b.inputs['Base Color'])
    if leucht: b.inputs['Emission Color'].default_value = f; b.inputs['Emission Strength'].default_value = leucht
    return m
def netz(name, v, f, mat, farben=None):
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.update(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); o = bpy.data.objects.new(name, me); me.materials.append(mat); sz.collection.objects.link(o); o.parent = wurzel
    if farben is not None: c = me.color_attributes.new('farbe', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.asarray(farben, float).ravel())
    return o
T = 150; tt = np.sin(np.linspace(0, 1, T + 1)[1:] * math.pi / 2) ** .92; v = [(0, 0, float(hoehe(0, 0)))]; f = []
px = (tt[:, None] * RR * np.cos(TH)).ravel(); py = (tt[:, None] * RR * np.sin(TH)).ravel(); pz = hoehe(px, py).reshape(T, N); pz[-1] = 0; pz = gaussian_filter1d(pz, 7, axis=1, mode='wrap'); pz[-8:] = np.sqrt(np.linspace(1, 0, 9)[1:])[:, None] * pz[-9]; pz = pz.ravel(); # Rand glatt auslaufen lassen, sonst zeigt die Kante das Raster
v += list(zip(px, py, pz)); f += [(0, 1 + i, 1 + (i + 1) % N) for i in range(N)]
for t in range(T - 1): a = 1 + t * N; f += [(a + i, a + N + i, a + N + (i + 1) % N, a + (i + 1) % N) for i in range(N)]
k = len(v); v2 = [(x, y, -z * .8) for x, y, z in v[:1 + (T - 1) * N]]; ab = lambda i: i if i > (T - 1) * N else k + i; f += [tuple(ab(i) for i in reversed(q)) for q in f]; v += v2
A = np.array(v); s = np.clip((A[:, 1] + .85) / 1.8, 0, 1)[:, None]; oben, mitte, unten = map(np.array, (lin('#ffdc3a'), lin('#ffc312'), lin('#ff9408'))); far = np.where(s > .5, mitte + (oben - mitte) * (s - .5) * 2, unten + (mitte - unten) * s * 2)
AX, AY = .278, .045
for sx in (-1, 1): d = np.exp(-(((A[:, 0] - sx * .40) / .105) ** 2 + ((A[:, 1] + .235) / .075) ** 2) ** 1.4) * (A[:, 2] > 0); far = far * (1 - .78 * d[:, None]) + np.array(lin('#ff5a4e')) * .78 * d[:, None]
netz('stern', [tuple(p) for p in A], f, stoff('gold', '#ffbe12', .30, 1, .22, attr=True), np.c_[far, np.ones(len(far))])
def kugel(p, r, mat, seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, location=p); o = bpy.context.object; o.scale = r; bpy.ops.object.shade_smooth(); o.data.materials.append(mat); o.parent = wurzel; return o
dunkel = stoff('auge', '#0e0622', .5, 0); dunkel.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = .08; weiss = stoff('glanz', '#ffffff', .2, 1, leucht=1.2)
br = O['brille'] == '1'; ew, eh = (.106, .140) if br else (.105, .15)
for sx in (-1, 1):
    zz = float(hoehe(sx * AX, AY)); kugel((sx * AX, AY, zz - .012), (ew, eh, .055), dunkel); kugel((sx * AX - .030, AY + .052, zz + .036), (.040, .047, .016), weiss); kugel((sx * AX + .034, AY - .056, zz + .030), (.017, .019, .010), weiss)
def flaeche(name, umriss, hub, mat, ringe=14):
    m = np.mean(umriss, 0); v = [(m[0], m[1])]; f = []; n = len(umriss)
    for r in np.linspace(0, 1, ringe + 1)[1:]: v += [tuple(m + (p - m) * r) for p in umriss]
    f = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    for r in range(ringe - 1): a = 1 + r * n; f += [(a + i, a + n + i, a + n + (i + 1) % n, a + (i + 1) % n) for i in range(n)]
    V = np.array(v); return netz(name, [(x, y, z + hub) for x, y, z in zip(V[:, 0], V[:, 1], hoehe(V[:, 0], V[:, 1]))], f, mat)
def mund(w, t, y0, bogen):
    a = np.linspace(-1, 1, 60); ob = [(w * x, y0 + bogen * x * x) for x in a]; un = [(w * math.cos(q), y0 + bogen * math.cos(q) ** 2 - t * math.sin(q) ** .8) for q in np.linspace(0, math.pi, 90)[1:-1]]; p = np.array(ob + un); p = np.c_[gaussian_filter1d(p[:, 0], 2.2, mode='wrap'), gaussian_filter1d(p[:, 1], 2.2, mode='wrap')]; return p
flaeche('mund', mund(.165, .165, -.235, .040), .006, stoff('mund', '#5e0f2b', .6, 0)); zu = mund(.165, .165, -.235, .040); m = np.array([0, -.36]); q = np.array([(.098 * math.cos(a), -.380 + .066 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 80, endpoint=False)]); grenz = lambda x: -.235 + .040 * (x / .165) ** 2 - .165 * max(0, 1 - (x / .165) ** 2) ** .4
q[:, 1] = [max(y, grenz(x) + .012) for x, y in q]; flaeche('zunge', q, .011, stoff('zunge', '#ff6f7d', .3, .8))
def rohr(punkte, r, mat, zu=False):
    c = bpy.data.curves.new('r', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 10; c.resolution_u = 24; c.use_fill_caps = True; sp = c.splines.new('NURBS' if not zu else 'BEZIER')
    if not zu:
        sp.points.add(len(punkte) - 1); [setattr(sp.points[i], 'co', (*p, 1)) for i, p in enumerate(punkte)]; sp.use_endpoint_u = True; sp.order_u = 4
    o = bpy.data.objects.new('r', c); c.materials.append(mat); sz.collection.objects.link(o); o.parent = wurzel; return o
if br:
    rm = stoff('rahmen', O['rahmen'], .22, 1); RG = .222; zg = max(float(hoehe(sx * AX + RG * math.cos(a), AY + RG * math.sin(a))) for sx in (1,) for a in np.linspace(0, 2 * math.pi, 60)) + .012; dn = .038
    for sx in (-1, 1):
        bpy.ops.mesh.primitive_torus_add(major_radius=RG, minor_radius=dn, major_segments=160, minor_segments=32, location=(sx * AX, AY, zg)); o = bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(rm); o.parent = wurzel; o.scale = (1, 1.04, 1); o.rotation_euler = (0, sx * .10, 0)
        x0 = sx * (AX + RG - .005); rohr([(x0, AY + .05, zg - .02), (x0 + sx * .06, AY + .075, zg - .04), (x0 + sx * .13, AY + .10, zg - .16), (x0 + sx * .16, AY + .11, zg - .34)], dn * .8, rm)
        lm = bpy.data.materials.new('glas'); lm.use_nodes = True; nt = lm.node_tree; nt.nodes.clear(); aus = nt.nodes.new('ShaderNodeOutputMaterial'); mix = nt.nodes.new('ShaderNodeMixShader'); mix.inputs[0].default_value = .018; tr = nt.nodes.new('ShaderNodeBsdfTransparent'); em = nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = (*lin('#e9f6ff'), 1); em.inputs[1].default_value = 1.; nt.links.new(tr.outputs[0], mix.inputs[1]); nt.links.new(em.outputs[0], mix.inputs[2]); nt.links.new(mix.outputs[0], aus.inputs[0])
        bpy.ops.mesh.primitive_circle_add(vertices=96, radius=RG, fill_type='NGON', location=(sx * AX, AY, zg + .004)); o = bpy.context.object; o.data.materials.append(lm); o.parent = wurzel; o.rotation_euler = (0, sx * .10, 0); o.scale = (1, 1.04, 1); o.visible_shadow = False
    w = AX - RG; rohr([(-w - .01, AY + .06, zg + .012), (-w * .5, AY + .115, zg + .035), (w * .5, AY + .115, zg + .035), (w + .01, AY + .06, zg + .012)], dn * .85, rm)
wurzel.location = (float(O['x']), float(O['y']), 0); wurzel.scale = (float(O['gross']),) * 3
wurzel.rotation_euler = tuple(math.radians(float(O[k])) for k in ('nick', 'gier', 'dreh'))
# ---------- Schweif: drei Bahnen, der „Pfad“ ----------
if O['schweif'] == '1':
    a, b, c = np.array([-2.30, -1.66]), np.array([-1.02, -1.72]), np.array([float(O['x']) + .02, float(O['y']) - .05]); q = np.linspace(0, 1, 60)[:, None]; mitte_ = (1 - q) ** 2 * a + 2 * q * (1 - q) * b + q ** 2 * c; ta = np.gradient(mitte_, axis=0); ta /= np.linalg.norm(ta, axis=1)[:, None]; no = np.c_[-ta[:, 1], ta[:, 0]]
    for i, fa in enumerate((O['f1'], O['f3'], O['f2'])):
        br_ = .205 * (1 - .22 * q); pk = mitte_ + no * (1 - i) * 2 * br_ * .985; vv, ff = [], []; S_ = 40
        for j, (pp, nn, bb) in enumerate(zip(pk, no, br_[:, 0])):
            for w in np.linspace(0, 2 * math.pi, S_, endpoint=False): c_, s_ = math.cos(w), math.sin(w); vv.append((pp[0] + nn[0] * bb * c_, pp[1] + nn[1] * bb * c_, -.62 + .34 * bb * math.copysign(abs(s_) ** .8, s_)))
        ff = [(j * S_ + k_, j * S_ + (k_ + 1) % S_, (j + 1) * S_ + (k_ + 1) % S_, (j + 1) * S_ + k_) for j in range(len(pk) - 1) for k_ in range(S_)]
        o = netz('bahn', vv, ff, stoff('bahn', fa, .26, 1, .1)); o.parent = None
def licht(p, groesse, staerke, farbe='#ffffff', zu=(0, 0, 0), spiegelt=True):
    l = bpy.data.lights.new('l', 'AREA'); l.size = groesse; l.shape = 'DISK'; l.energy = staerke; l.color = lin(farbe); o = bpy.data.objects.new('l', l); o.location = p; o.visible_glossy = spiegelt; from mathutils import Vector; o.rotation_euler = (Vector(zu) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); sz.collection.objects.link(o)
K = float(O['key']); licht((-2.4, 3.0, 5.0), 2.6, 330 * K, '#fffdf6'); licht((2.6, .6, 5.4), 3.4, 170 * K, '#fff1dc', spiegelt=False); licht((.0, -3.4, 4.4), 3.0, 70 * K, '#ffd2a0', spiegelt=False); licht((3.4, -2.6, -.6), 1.8, 120, '#b06bff'); licht((-3.4, -1.6, -.8), 1.8, 90, '#ff7ab8'); licht((0, 4.2, -.8), 2.4, 150, '#cfe8ff')
wo = bpy.data.worlds.new('w'); sz.world = wo; wo.use_nodes = True; wo.node_tree.nodes['Background'].inputs[0].default_value = (*lin('#fff0d8'), 1); wo.node_tree.nodes['Background'].inputs[1].default_value = .55
cam = bpy.data.cameras.new('c'); cam.lens = 85; co = bpy.data.objects.new('c', cam); co.location = (0, -.03, 6.35 / float(O['zoom'])); sz.collection.objects.link(co); sz.camera = co
r = sz.render; r.engine = 'CYCLES'; sz.cycles.samples = P; sz.cycles.use_denoising = True; sz.cycles.device = 'CPU'; r.resolution_x = r.resolution_y = G; r.film_transparent = True; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.image_settings.color_depth = '16'; sz.view_settings.view_transform = 'Standard'; r.filepath = ziel; r.threads_mode = 'FIXED'; r.threads = 3
bpy.ops.render.render(write_still=True)
