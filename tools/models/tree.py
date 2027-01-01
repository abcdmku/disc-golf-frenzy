# A scanned tree as a game tree: real trunk, and a crown of cards that carry
# pictures of the scan's own twigs.
import sys, os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import bmesh

j = args()
reset()
R = random.Random(j.get("seed", 3))
rng = np.random.default_rng(3)
bpy.ops.import_scene.gltf(filepath=j["src"])
import re

ms = [o for o in meshes() if re.search(j.get("pick", "."), o.name)]
drop([o for o in meshes() if o not in ms])
o = join(ms)
smooth(o)


def part(o, pattern, name):
    c = copy(o, name)
    keep = [i for i, m in enumerate(c.data.materials) if re.search(pattern, m.name)]
    idx = np.empty(len(c.data.polygons), np.int32)
    c.data.polygons.foreach_get("material_index", idx)
    gone = ~np.isin(idx, keep)
    b = bmesh.new()
    b.from_mesh(c.data)
    b.faces.ensure_lookup_table()
    bmesh.ops.delete(b, geom=[b.faces[i] for i in np.nonzero(gone)[0]], context="FACES")
    b.to_mesh(c.data)
    b.free()
    c.data.update()
    return c


leaf = part(o, j["leaf"], "leaf")
wood = part(o, j["wood"], "near")
twigs = part(o, j["leaf"] + "|" + j.get("twig", "$^"), "twigs")
a = verts(o)
lo, hi = a.min(0), a.max(0)
tall = hi[2] - lo[2]
drop([o])
la = verts(leaf)
span = la.max(0) - la.min(0)
rad = j.get("size", 0.16) * tall
# Where leaves are dense, gather them into clusters: these become cards.
cell = rad * j.get("gap", 0.62)
key = np.floor(la / cell).astype(int)
u, inv, cnt = np.unique(key, axis=0, return_inverse=True, return_counts=True)
inv = inv.ravel()
mid = np.stack([np.bincount(inv, la[:, k]) / cnt for k in range(3)], 1)
dense = cnt > np.percentile(cnt, j.get("sparse", 35))
order = np.argsort(-cnt * dense)
mid = mid[order][: dense.sum()]
centre = la.mean(0)
if j.get("fir"):
    cards = mid[:1]
want = j.get("cards", 220)
pick = rng.permutation(len(mid))
pick = pick[:want]
cards = mid[pick]
# Photograph four clusters, lit softly from everywhere.
S = j.get("tile", 512)
s = bpy.context.scene
s.render.film_transparent = True
s.render.resolution_x = s.render.resolution_y = S
s.cycles.samples = j.get("samples", 24)
s.cycles.use_denoising = False
s.view_settings.view_transform = "Standard"
w = bpy.data.worlds.new("w")
s.world = w
w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
w.node_tree.nodes["Background"].inputs[1].default_value = 0.72
sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
sun.data.energy = 1.5
sun.data.angle = 0.4
sun.rotation_euler = (0.5, 0.35, 0)
s.collection.objects.link(sun)
wood.hide_render = True
leaf.hide_render = True
twigs.hide_render = True
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
cam.data.type = "ORTHO"
cam.data.ortho_scale = rad * 2.1
s.collection.objects.link(cam)
s.camera = cam
ta = verts(twigs)
loops = np.empty(len(twigs.data.loops), np.int32)
twigs.data.loops.foreach_get("vertex_index", loops)
st = np.empty(len(twigs.data.polygons), np.int32)
twigs.data.polygons.foreach_get("loop_start", st)
first = ta[loops[st]]
sheet = np.zeros((S * 2, S * 2, 4), np.float32)


def outer(c):
    d = (c - centre) / np.maximum(span / 2, 1e-6)
    return np.linalg.norm(d)


cand = sorted(range(min(len(mid), 400)), key=lambda i: -min(1, outer(mid[i])) * 1)
cand = cand[: max(8, len(cand) // 3)]
if j.get("fir"):
    ax = la.mean(0)
    r0 = np.hypot(first[:, 0] - ax[0], first[:, 1] - ax[1])
    az = np.arctan2(first[:, 1] - ax[1], first[:, 0] - ax[0])
    for k in range(4):
        best = None
        for t in range(40):
            ph = R.uniform(-3.14, 3.14)
            z0 = lo[2] + tall * R.uniform(0.15, 0.6)
            m = (np.abs(np.angle(np.exp(1j * (az - ph)))) < 0.62) & (
                np.abs(first[:, 2] - z0) < tall * 0.06
            )
            if best is None or m.sum() > best[0]:
                best = (m.sum(), ph, z0, m)
        _, ph, z0, m = best
        L = np.percentile(r0[m], 99)
        out = np.array([math.cos(ph), math.sin(ph), 0])
        c = ax * np.array([1, 1, 0]) + np.array([0, 0, z0]) + out * L * 0.5
        cl = copy(twigs, "cluster")
        cl.hide_render = False
        b = bmesh.new()
        b.from_mesh(cl.data)
        b.faces.ensure_lookup_table()
        bmesh.ops.delete(b, geom=[b.faces[i] for i in np.nonzero(~m)[0]], context="FACES")
        b.to_mesh(cl.data)
        b.free()
        cam.data.ortho_scale = L * 1.05
        side = np.cross(out, [0, 0, 1.0])
        cam.matrix_world = Matrix(
            (
                (side[0], out[0], 0, c[0]),
                (side[1], out[1], 0, c[1]),
                (side[2], out[2], 1, c[2] + tall),
                (0, 0, 0, 1),
            )
        )
        cam.data.clip_end = tall * 3
        s.render.image_settings.file_format = "PNG"
        s.render.image_settings.color_mode = "RGBA"
        s.render.filepath = os.path.abspath(f".tmp/models/tile_{j['id']}_{k}.png")
        bpy.ops.render.render(write_still=True)
        t = bpy.data.images.load(s.render.filepath)
        sheet[(k // 2) * S : (k // 2) * S + S, (k % 2) * S : (k % 2) * S + S] = pixels(t)
        drop([cl])
else:
    for k in range(4):
        c = mid[cand[(k * len(cand)) // 4]]
        n = (c - centre) * np.array([1, 1, 0.25])
        n /= np.linalg.norm(n) + 1e-9
        side = np.cross([0, 0, 1.0], n)
        side /= np.linalg.norm(side) + 1e-9
        rel = first - c
        deep = rel @ n
        flatd = np.linalg.norm(rel - deep[:, None] * n, axis=1)
        vv = rel - deep[:, None] * n
        an = np.arctan2(vv[:, 2], vv @ side)
        edge = 0.66 + 0.16 * np.sin(an * 3 + k * 2) + 0.15 * np.sin(an * 7 + k * 5 + 1)
        gone = (flatd > rad * edge) | (np.abs(deep) > rad * 0.85)
        cl = copy(twigs, "cluster")
        cl.hide_render = False
        b = bmesh.new()
        b.from_mesh(cl.data)
        b.faces.ensure_lookup_table()
        bmesh.ops.delete(b, geom=[b.faces[i] for i in np.nonzero(gone)[0]], context="FACES")
        b.to_mesh(cl.data)
        b.free()
        eye = Vector(c + n * rad * 4)
        cam.location = eye
        cam.rotation_euler = (Vector(c) - eye).to_track_quat("-Z", "Y").to_euler()
        cam.data.clip_end = rad * 9
        s.render.image_settings.file_format = "PNG"
        s.render.image_settings.color_mode = "RGBA"
        s.render.filepath = os.path.abspath(f".tmp/models/tile_{j['id']}_{k}.png")
        bpy.ops.render.render(write_still=True)
        t = bpy.data.images.load(s.render.filepath)
        p = pixels(t)
        ys, xs = np.nonzero(p[..., 3] > 0.3)
        q0 = min(xs.min(), ys.min(), S - 1 - xs.max(), S - 1 - ys.max())
        q0 = max(0, q0 - 4)
        g = (q0 + np.arange(S) * (S - 2 * q0) / S).astype(int)
        p = p[g][:, g]
        sheet[(k // 2) * S : (k // 2) * S + S, (k % 2) * S : (k % 2) * S + S] = p
        drop([cl])
# Bleed leaf colour under the cut-outs so edges never go dark.
rgb = sheet[..., :3] * sheet[..., 3:]
al = sheet[..., 3].copy()
c0, a0 = rgb, al
for i in range(7):
    k = 2**i
    cc = sum(np.roll(c0, (dy * k, dx * k), (0, 1)) for dy in (-1, 0, 1) for dx in (-1, 0, 1))
    aa = sum(np.roll(a0, (dy * k, dx * k), (0, 1)) for dy in (-1, 0, 1) for dx in (-1, 0, 1))
    m = (al < 0.5)[..., None]
    fill = cc / np.maximum(aa, 1e-4)[..., None]
    rgb = np.where(m & (rgb.sum(2, keepdims=True) < 0.02), fill, rgb)
    c0, a0 = cc / 9, aa / 9
flat = np.where(al[..., None] > 0.02, sheet[..., :3], rgb)
flat = np.where((al[..., None] < 0.35), rgb, flat)
img = bpy.data.images.new("crown", S * 2, S * 2, alpha=True)
setpixels(img, np.dstack([np.clip(flat, 0, 1), np.clip(al * 1.25, 0, 1)]))
vs = []
fs = []
uv = []
ns = []
if j.get("fir"):
    # Whorls of boughs down a straight trunk, longest at the bottom.
    lo = np.array([-0.5, -0.5, 0.0])
    hi = -lo + np.array([0, 0, 1.0])
    tall = 1.0
    n = 0
    rows = j.get("rows", 17)
    for w0 in range(rows):
        h = 0.1 + 0.88 * (w0 / (rows - 1)) ** 0.92
        L = j.get("wide", 0.25) * (1 - h * 0.97) ** 0.82 + 0.018
        num = max(5, int(round(11 - 5 * h)))
        for q in range(num):
            ph = q / num * 6.283 + w0 * 1.1 + R.uniform(-0.2, 0.2)
            l = L * R.uniform(0.82, 1.15)
            out = np.array([math.cos(ph), math.sin(ph), 0])
            side = np.array([-out[1], out[0], 0])
            roll = R.uniform(-0.35, 0.35)
            sd = side * math.cos(roll) + np.array([0, 0, math.sin(roll)])
            b = len(vs)
            t = n % 4
            for y in range(3):
                u = y / 2
                z = h + l * (0.28 * (1 - h) * 0 + 0.12 * u - (0.62 - 0.45 * h) * u * u * 0.9)
                for x in (-1, 0, 1):
                    vs.append(
                        out * l * u
                        + sd * x * l * 0.62 * (1 - 0.05 * u)
                        + np.array([0, 0, z - abs(x) * l * 0.1])
                    )
                    uv.append(((t % 2 + (x + 1) / 2) / 2, (t // 2 + u) / 2))
                    nn = out * (0.35 + 0.5 * u) + np.array([0, 0, 0.75]) + sd * x * 0.25
                    ns.append(nn / np.linalg.norm(nn))
            for y in range(2):
                for x in range(2):
                    i = b + y * 3 + x
                    fs.append((i, i + 1, i + 4, i + 3))
            n += 1
    k = 14
    V = []
    F = []
    for y in range(9):
        for q in range(k):
            r = 0.021 * (1 - y / 8.2) ** 0.8 * (1 + 0.5 * (y == 0))
            V.append((r * math.cos(q / k * 6.283), r * math.sin(q / k * 6.283), y / 8 * 0.97))
    for y in range(8):
        for q in range(k):
            F.append((y * k + q, y * k + (q + 1) % k, (y + 1) * k + (q + 1) % k, (y + 1) * k + q))
    me = bpy.data.meshes.new("trunk")
    me.from_pydata(V, [], F)
    ul = me.uv_layers.new(name="UVMap")
    li = 0
    for p0 in me.polygons:
        for c0, l0 in enumerate(p0.loop_indices):
            q = p0.index % k
            y = p0.index // k
            ul.data[l0].uv = ((q + (c0 in (1, 2))) / k * 2, (y + (c0 > 1)) * 1.4)
    drop([wood])
    wood = bpy.data.objects.new("near", me)
    s.collection.objects.link(wood)
    smooth(wood)
    tree_bark = material(
        "bark",
        bpy.data.images.load(os.path.abspath(".tmp/models/raw/pine_bark/color.jpg")),
        bpy.data.images.load(os.path.abspath(".tmp/models/raw/pine_bark/normal.jpg")),
    )
    me.materials.append(tree_bark)
    j["near"] = j["far"] = 900
else:
    for n, c in enumerate(cards):
        out = (c - centre) / np.maximum(span / 2, 1e-6)
        out /= np.linalg.norm(out) + 1e-9
        yaw = R.uniform(0, 6.283)
        f = np.array([math.cos(yaw), math.sin(yaw), R.uniform(-0.25, 0.45)])
        f = f * 0.75 + out * 0.65 * np.array([1, 1, 0.6])
        f /= np.linalg.norm(f)
        right = np.cross([0, 0, 1.0], f)
        right /= np.linalg.norm(right) + 1e-9
        up = np.cross(f, right)
        tilt = R.uniform(-0.5, 0.5)
        rr = right * math.cos(tilt) + up * math.sin(tilt)
        up = up * math.cos(tilt) - right * math.sin(tilt)
        q = rad * R.uniform(0.95, 1.35)
        t = n % 4
        b = len(vs)
        flip = R.random() < 0.5
        for y in (-1, 0, 1):
            for x in (-1, 0, 1):  # a slightly cupped card
                vs.append(c + (rr * x + up * y) * q - f * q * 0.22 * (x * x + y * y))
                uu = (x * (-1 if flip else 1) + 1) / 2
                uv.append(((t % 2 + uu) / 2, (t // 2 + (y + 1) / 2) / 2))
                nn = out * 0.8 + np.array([0, 0, 0.35]) + (rr * x + up * y) * 0.35 + f * 0.15
                ns.append(nn / np.linalg.norm(nn))
        for y in range(2):
            for x in range(2):
                i = b + y * 3 + x
                fs.append((i, i + 1, i + 4, i + 3))


def crown(name, keep):
    N = len(fs) // 4
    use = range(0, N) if keep >= 1 else range(0, int(N * keep)) if not j.get("fir") else range(0, N)
    grow = 1 if keep >= 1 or j.get("fir") else (1 / keep) ** 0.38
    m = bpy.data.meshes.new(name)
    V = []
    F = []
    U = []
    M = []
    for i in use:
        c = sum(vs[i * 9 : i * 9 + 9]) / 9
        b = len(V)
        idx = range(9)
        for q in idx:
            V.append(tuple(c + (vs[i * 9 + q] - c) * grow))
            M.append(ns[i * 9 + q])
        if keep >= 1:
            for f in fs[i * 4 : i * 4 + 4]:
                F.append(tuple(v - i * 9 + b for v in f))
        else:
            F.append((b, b + 2, b + 8, b + 6))
    m.from_pydata(V, [], F)
    m.update()
    l = m.uv_layers.new(name="UVMap")
    vi = np.empty(len(m.loops), np.int32)
    m.loops.foreach_get("vertex_index", vi)
    allu = np.array([uv[i * 9 + q] for i in use for q in range(9)], np.float32)
    l.data.foreach_set("uv", allu[vi].ravel())
    m.polygons.foreach_set("use_smooth", [True] * len(m.polygons))
    m.normals_split_custom_set([tuple(M[i]) for i in vi])
    x = bpy.data.objects.new(name, m)
    s.collection.objects.link(x)
    m.materials.append(mat)
    return x


mat = bpy.data.materials.new("leaves")
mat.use_nodes = True
nt = mat.node_tree
b = nt.nodes["Principled BSDF"]
b.inputs["Roughness"].default_value = 0.8
t = nt.nodes.new("ShaderNodeTexImage")
t.image = img
nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
g = nt.nodes.new("ShaderNodeMath")
g.operation = "GREATER_THAN"
g.inputs[1].default_value = 0.45
nt.links.new(t.outputs["Alpha"], g.inputs[0])
nt.links.new(g.outputs[0], b.inputs["Alpha"])
mat.use_backface_culling = False
if j.get("fir"):
    far = copy(wood, "far")
else:
    # The trunk matters most, so it gets its own share of triangles.
    weld(wood)
    stem = part(wood, j["stem"], "stem")
    limbs = part(wood, j["limbs"], "limbs")
    drop([wood])
    if j.get("prune"):
        prune(limbs, j["prune"])
    far = copy(stem, "far")
    reduce(far, j["far"])
    reduce(stem, j["near"] * 0.55)
    reduce(limbs, j["near"] * 0.45)
    only([stem, limbs])
    bpy.ops.object.join()
    wood = bpy.context.view_layer.objects.active
    wood.name = "near"
near = crown("near_crown", 1)
less = crown("far_crown", j.get("farcards", 0.4))
everything = [wood, far, near, less]
base = np.array([(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]])
if j.get("fir"):
    base = np.zeros(3)
tr = verts(wood)
foot = tr[tr[:, 2] < lo[2] + tall * 0.06].mean(0) if len(tr) else base
base[:2] = foot[:2] if not j.get("fir") else 0
for x in everything:
    setverts(x, (verts(x) - base) / tall)
for x in (near, less):  # moving points clears nothing, but keep the soft normals
    pass
drop([leaf, twigs, cam, sun])
for i in bpy.data.images:
    lim = 1024 if i is img else 512
    if i.size[0] > lim:
        i.pixels[0]
        i.scale(lim, lim)
export(everything, j["out"], 80)
print(
    "## %s wood %s cards %s %dKB"
    % (
        j["id"],
        [tris(wood), tris(far)],
        [len(near.data.polygons), len(less.data.polygons)],
        os.path.getsize(j["out"]) // 1024,
    )
)
