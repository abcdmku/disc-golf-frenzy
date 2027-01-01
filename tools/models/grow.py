# Grow an organic shape, carve it with real height maps, then bake the detail
# onto a game-sized mesh.
import sys, os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

j = args()
reset()
rng = np.random.default_rng(j.get("seed", 1))
R = random.Random(j.get("seed", 1))
perm = rng.permutation(256)
perm = np.concatenate([perm, perm, perm])
grad = rng.normal(size=(256, 3))
grad /= np.linalg.norm(grad, axis=1)[:, None]


def noise(p):
    i = np.floor(p).astype(np.int64)
    f = p - i
    i &= 255
    u = f * f * f * (f * (f * 6 - 15) + 10)
    out = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                h = (
                    perm[
                        perm[perm[(i[:, 0] + dx) & 255] + ((i[:, 1] + dy) & 255)]
                        + ((i[:, 2] + dz) & 255)
                    ]
                    & 255
                )
                d = ((f - np.array([dx, dy, dz])) * grad[h]).sum(1)
                w = (
                    (u[:, 0] if dx else 1 - u[:, 0])
                    * (u[:, 1] if dy else 1 - u[:, 1])
                    * (u[:, 2] if dz else 1 - u[:, 2])
                )
                out = out + w * d
    return out * 1.5


def fbm(p, n=4):
    s = 0
    a = 1
    for k in range(n):
        s = s + a * noise(p * 2**k + k * 17.3)
        a *= 0.5
    return s


def ridge(p, n=4):
    s = 0
    a = 1
    for k in range(n):
        s = s + a * (1 - 2 * np.abs(noise(p * 2**k + k * 9.1)))
        a *= 0.5
    return s / 2


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def tube(points, radii, sides=14):
    # A limb along a path, closed at both ends.
    P = np.array(points, float)
    n = len(P)
    vs = []
    fs = []
    up = np.array([0.13, 0.27, 0.95])
    for k in range(n):
        t = P[min(n - 1, k + 1)] - P[max(0, k - 1)]
        t /= np.linalg.norm(t) + 1e-9
        a = np.cross(t, up)
        a /= np.linalg.norm(a) + 1e-9
        b = np.cross(t, a)
        for s in range(sides):
            q = s / sides * 2 * math.pi
            vs.append(P[k] + radii[k] * (a * math.cos(q) + b * math.sin(q)))
    for k in range(n - 1):
        for s in range(sides):
            a = k * sides + s
            b = k * sides + (s + 1) % sides
            fs.append((a, b, b + sides, a + sides))
    fs.append(tuple(range(sides))[::-1])
    fs.append(tuple((n - 1) * sides + s for s in range(sides)))
    return vs, fs


def blob(c, r, sub=3):
    import bmesh

    b = bmesh.new()
    bmesh.ops.create_icosphere(b, subdivisions=sub, radius=1)
    vs = [np.array(v.co) * r + np.array(c) for v in b.verts]
    fs = [tuple(v.index for v in f.verts) for f in b.faces]
    b.free()
    return vs, fs


def build(parts):
    vs = []
    fs = []
    for v, f in parts:
        k = len(vs)
        vs += list(v)
        fs += [tuple(i + k for i in q) for q in f]
    m = bpy.data.meshes.new("m")
    m.from_pydata([tuple(v) for v in vs], [], fs)
    m.update()
    o = bpy.data.objects.new("high", m)
    bpy.context.scene.collection.objects.link(o)
    return o


def fuse(o, size):
    m = o.modifiers.new("r", "REMESH")
    m.mode = "VOXEL"
    m.voxel_size = size
    m.use_smooth_shade = True
    only(o)
    bpy.ops.object.modifier_apply(modifier="r")
    return o


def relax(o, n=4, f=0.5):
    m = o.modifiers.new("s", "SMOOTH")
    m.iterations = n
    m.factor = f
    only(o)
    bpy.ops.object.modifier_apply(modifier="s")


RAW = ".tmp/models/raw"


def load(tex, name, data):
    p = f"{RAW}/{tex}/{name}.jpg"
    p = p if os.path.exists(p) else p.replace(".jpg", ".png")
    i = bpy.data.images.load(os.path.abspath(p))
    i.colorspace_settings.name = "Non-Color" if data else "sRGB"
    return i


def heights(tex, p, n, scale, sharp=4):
    i = load(tex, "height", True)
    a = pixels(i)[..., 0]
    a = (a - a.min()) / (a.max() - a.min() + 1e-9)
    h, w = a.shape

    def at(u, v):
        x = (u * scale % 1) * w
        y = (v * scale % 1) * h
        x0 = np.floor(x).astype(int)
        y0 = np.floor(y).astype(int)
        fx = x - x0
        fy = y - y0
        g = lambda yy, xx: a[yy % h, xx % w]
        return (g(y0, x0) * (1 - fx) + g(y0, x0 + 1) * fx) * (1 - fy) + (
            g(y0 + 1, x0) * (1 - fx) + g(y0 + 1, x0 + 1) * fx
        ) * fy

    w3 = np.abs(n) ** sharp
    w3 /= w3.sum(1)[:, None]
    return (
        at(p[:, 1], p[:, 2]) * w3[:, 0]
        + at(p[:, 0], p[:, 2]) * w3[:, 1]
        + at(p[:, 0], p[:, 1]) * w3[:, 2]
    )


# --- shapes, in metres, Z up --------------------------------------------------
kind = j["kind"]
tex = j["tex"]
scale = j.get("scale", 0.25)


def arc(w, h, n=40, wob=0.06, seed=0):
    # From foot to foot over the road (the track runs along Y).
    out = []
    for k in range(n):
        t = k / (n - 1)
        a = math.pi * (1.0 - t)
        x = w * math.cos(a) * (1 + 0.1 * math.sin(a * 2))
        z = h * math.sin(a) ** 0.8
        out.append(
            [
                x + wob * w * math.sin(t * 9 + seed),
                wob * w * math.sin(t * 6.3 + seed * 2),
                z - 1.5 * (abs(math.cos(a)) ** 8),
            ]
        )
    return out


if kind == "arch":
    w, h, t = j["span"]
    path = arc(w, h, 46, 0.05, j.get("seed", 1))
    parts = []
    rad = [
        t
        * (
            1.25
            - 0.62 * math.sin(math.pi * k / 45) ** 0.7
            + 0.22 * math.sin(k * 0.55 + j.get("seed", 1))
        )
        for k in range(46)
    ]
    parts.append(tube(path, rad, 18))
    for s in (-1, 1):
        for k in range(7):
            a = R.uniform(0, 6.28)
            parts.append(
                blob(
                    [
                        s * w + math.cos(a) * t * R.uniform(0.4, 1.3),
                        math.sin(a) * t * R.uniform(0.5, 1.5),
                        R.uniform(-1, 3),
                    ],
                    [t * R.uniform(0.5, 1.1) for _ in range(3)],
                )
            )
    for k in range(j.get("lumps", 12)):
        c = path[R.randrange(4, 42)]
        parts.append(
            blob(
                [c[i] + R.uniform(-0.5, 0.5) * t for i in range(3)],
                [t * R.uniform(0.3, 0.75) for _ in range(3)],
            )
        )
elif kind == "spire":
    H, r = j["span"]
    parts = []
    z = 0
    while z < H:
        f = z / H
        rr = r * (1.15 - 0.55 * f + 0.22 * math.sin(z * 1.1 + j["seed"]) + R.uniform(-0.1, 0.1))
        hh = R.uniform(0.9, 2.2) * r * 0.5
        parts.append(
            blob(
                [R.uniform(-0.12, 0.12) * r, R.uniform(-0.12, 0.12) * r, z],
                [rr, rr * R.uniform(0.85, 1.1), hh],
            )
        )
        z += hh * 0.85
    parts.append(
        tube(
            [[0, 0, -1], [0, 0, H * 0.5], [0.1 * r, 0, H * 0.97]], [r * 1.05, r * 0.8, r * 0.5], 16
        )
    )
    if j.get("cap"):
        parts.append(blob([0.1 * r, 0, H], [r * 1.05, r * 0.95, r * 0.42]))
    for k in range(6):
        a = k * 1.05 + R.random()
        parts.append(blob([math.cos(a) * r, math.sin(a) * r, 0.2], [r * R.uniform(0.35, 0.7)] * 3))
elif kind == "trunk":
    H, r = j["span"]
    parts = []
    lean = [
        [
            0.5 * math.sin(k * 0.35 + j["seed"]) * k / 14,
            0.5 * math.cos(k * 0.3) * k / 14,
            H * k / 14 - 0.5,
        ]
        for k in range(15)
    ]
    parts.append(
        tube(lean, [r * (1.0 - 0.25 * k / 14 + 0.35 * math.exp(-k * 0.9)) for k in range(15)], 24)
    )
    n = j.get("roots", 9)
    for k in range(n):
        a = k / n * 6.283 + R.uniform(-0.25, 0.25)
        L = r * R.uniform(1.6, 3.1)
        top = r * R.uniform(1.6, 3.2)
        pts = []
        rs = []
        for q in range(16):
            u = q / 15
            d = r * 0.55 + L * u**1.25
            zz = top * (1 - u) ** 2.6 * 1.2 - 0.25 - 0.25 * u
            wig = 0.35 * math.sin(u * 7 + k * 2) * u
            pts.append([math.cos(a + wig * 0.5) * d, math.sin(a + wig * 0.5) * d, zz])
            rs.append(r * (0.42 * (1 - u) ** 1.1 + 0.07))
        parts.append(tube(pts, rs, 12))
    for k in range(j.get("vines", 4)):
        a = R.uniform(0, 6.28)
        pts = []
        rs = []
        for q in range(40):
            u = q / 39
            b = a + u * R.uniform(2.5, 4) / 1
            pts.append(
                [
                    math.cos(a + u * 3.2) * r * (1.02 - 0.2 * u),
                    math.sin(a + u * 3.2) * r * (1.02 - 0.2 * u),
                    H * u * 0.95,
                ]
            )
            rs.append(r * 0.085)
        parts.append(tube(pts, rs, 8))
elif kind == "ring":
    # A hoop: the hole is 1 across the radius, the matter sits outside it.
    parts = []
    t = j.get("thick", 0.13)
    st = j.get("strands", 5)
    for s in range(st):
        pts = []
        rs = []
        tw = j.get("twist", 3)
        ph = s / st * 6.283
        n = 130
        for q in range(n + 1):
            a = q / n * 6.283
            off = ph + a * tw
            wob = 0.25 * math.sin(a * 5 + s * 2.1)
            rr = 1 + t * 0.95 + t * 0.62 * math.cos(off) * (1 + wob)
            y = t * 0.62 * math.sin(off) * (1 + wob)
            pts.append([rr * math.cos(a), y, rr * math.sin(a)])
            rs.append(t * j.get("strand", 0.42) * (1 + 0.28 * math.sin(a * 3 + s * 1.7)))
        v, f = tube(pts, rs, 10)
        parts.append((v, f))
    for k in range(j.get("lumps", 0)):
        a = k / j["lumps"] * 6.283 + R.uniform(-0.1, 0.1)
        q = t * R.uniform(0.55, 1.05)
        parts.append(
            blob(
                [
                    (1 + t * 1.15) * math.cos(a),
                    R.uniform(-0.25, 0.25) * t,
                    (1 + t * 1.15) * math.sin(a),
                ],
                [q * R.uniform(0.8, 1.3), q, q * R.uniform(0.8, 1.3)],
                2,
            )
        )
elif kind == "log":
    L, r = j["span"]
    pts = [
        [L * (k / 24 - 0.5), 0.5 * math.sin(k * 0.4), 0.4 * math.sin(k * 0.3 + 1)]
        for k in range(25)
    ]
    parts = [tube(pts, [r * (1.1 - 0.3 * k / 24) for k in range(25)], 20)]
    for k in range(5):
        c = pts[R.randrange(3, 22)]
        a = R.uniform(0.3, 2.8)
        parts.append(
            tube(
                [
                    c,
                    [c[0] + 0.6, c[1] + math.cos(a) * r * 1.3, c[2] + math.sin(a) * r * 1.3],
                    [c[0] + 1.3, c[1] + math.cos(a) * r * 2, c[2] + math.sin(a) * r * 2.1],
                ],
                [r * 0.3, r * 0.2, r * 0.12],
                8,
            )
        )
elif kind == "blob":
    parts = [
        blob(
            [
                R.uniform(-0.5, 0.5) * j["span"],
                R.uniform(-0.5, 0.5) * j["span"],
                R.uniform(-0.4, 0.5) * j["span"],
            ],
            [j["span"] * R.uniform(0.4, 0.8) for _ in range(3)],
        )
        for _ in range(7)
    ]
o = build(parts)
a = verts(o)
big = float(max(a.max(0) - a.min(0)))
fuse(o, big / j.get("coarse", 110))
relax(o, j.get("relax", 5))
fine = big / j.get("fine", 430)
# Large, soft unevenness first, then carving, then the scanned surface.
p = verts(o)
n = normals(o)
b = j.get("bulge", 0.05) * big
f = j.get("freq", 5) / big
p = p + n * (fbm(p * f, 3) * b)[:, None]
setverts(o, p)
fuse(o, fine)
p = verts(o)
n = normals(o)
d = np.zeros(len(p))
if j.get("strata"):
    # Hard and soft bands in the rock.
    z = p[:, 2] + fbm(p * 2.2 / big, 3) * big * 0.05
    q = z / j["strata"]
    band = q - np.floor(q)
    lay = np.floor(q).astype(int)
    hard = np.array([R.random() for _ in range(400)])[lay % 400]
    d += (
        (smoothstep(0, 0.18, band) * (1 - smoothstep(0.72, 1, band)) * 0.7 + hard * 0.9 - 0.9)
        * j["strata"]
        * j.get("bite", 0.45)
    )
if j.get("facet"):
    # Flat breaks, like cracked ice: snap to the nearest of many planes.
    d += (ridge(p * j["facet"] / big, 2) - 0.3) * big * j.get("chip", 0.03)
if j.get("crack"):
    d -= np.clip(0.09 - np.abs(noise(p * j["crack"] / big)), 0, 1) * big * 0.16
p = p + n * d[:, None]
setverts(o, p)
relax(o, 1, 0.3)
if j.get("remesh", True):
    fuse(o, fine)
p = verts(o)
n = normals(o)
h = heights(tex, p, n, scale)
setverts(o, p + n * ((h - 0.5) * j.get("depth", 0.3))[:, None])
smooth(o)
if j.get("flat") is not None:  # keep the foot out of sight
    pass
high = o
high.name = "high"
size = verts(high)
size = size.max(0) - size.min(0)
# Paint: box-mapped photo, tinted by height map and by a second surface on top.
m = bpy.data.materials.new("paint")
m.use_nodes = True
nt = m.node_tree
N = nt.nodes
L = nt.links


def box(t, name, data, s):
    c = N.new("ShaderNodeTexCoord")
    mp = N.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (s, s, s)
    q = N.new("ShaderNodeTexImage")
    q.image = load(t, name, data)
    q.projection = "BOX"
    q.projection_blend = 0.35
    L.new(c.outputs["Object"], mp.inputs[0])
    L.new(mp.outputs[0], q.inputs[0])
    return q


out = box(tex, "color", False, scale).outputs["Color"]
if j.get("top"):  # moss or snow where the surface faces up
    g = N.new("ShaderNodeNewGeometry")
    x = N.new("ShaderNodeSeparateXYZ")
    L.new(g.outputs["Normal"], x.inputs[0])
    nn = N.new("ShaderNodeTexNoise")
    nn.inputs["Scale"].default_value = j.get("patch", 0.6)
    ad = N.new("ShaderNodeMath")
    L.new(x.outputs["Z"], ad.inputs[0])
    L.new(nn.outputs["Fac"], ad.inputs[1])
    mr = N.new("ShaderNodeMapRange")
    lo, hi = j.get("cover", [0.75, 1.05])
    mr.inputs["From Min"].default_value = lo
    mr.inputs["From Max"].default_value = hi
    L.new(ad.outputs[0], mr.inputs[0])
    mx = N.new("ShaderNodeMix")
    mx.data_type = "RGBA"
    L.new(mr.outputs[0], mx.inputs["Factor"])
    L.new(out, mx.inputs["A"])
    L.new(box(j["top"], "color", False, j.get("topscale", scale)).outputs["Color"], mx.inputs["B"])
    out = mx.outputs["Result"]
e = N.new("ShaderNodeEmission")
L.new(out, e.inputs[0])
L.new(e.outputs[0], next(x for x in N if x.type == "OUTPUT_MATERIAL").inputs[0])
high.data.materials.clear()
high.data.materials.append(m)
low = copy(high, "near")
reduce(low, j["near"])
smooth(low)
unwrap(low, calm=j.get("calm", 50))
res = j.get("res", 1024)
t = bpy.data.materials.new("tmp")
t.use_nodes = True
low.data.materials.clear()
low.data.materials.append(t)
col, nor, arm = image("color", res), image("normal", res, True), image("arm", res // 2, True)
cage = big * j.get("cage", 0.02)
bake(high, low, col, "EMIT", cage)
bake(high, low, nor, "NORMAL", cage)
bake(high, low, arm, "AO", cage, 32, 5)
x = pixels(arm)
x[..., 1] = j.get("rough", 0.88)
x[..., 2] = j.get("metal", 0)
setpixels(arm, x)
low.data.materials.clear()
low.data.materials.append(material(j["id"], col, nor, arm))
drop([high])
far = copy(low, "far")
reduce(far, j["far"])
if j.get("normalise"):
    for q in (low, far):
        setverts(q, verts(q) / big)
export([low, far], j["out"], j.get("q", 80))
print(
    "## %s %s size %.1f %.1f %.1f %dKB"
    % (j["id"], [tris(q) for q in (low, far)], *size, os.path.getsize(j["out"]) // 1024)
)
