"""Scenery for Frenzy Arcade: composed set pieces for the three worlds.

    blender -b --factory-startup --python tools/blender/land.py -- beach candy city

Each world is one GLB. A set piece is a whole group (an island with its palms,
rocks and parasol) so its ambient occlusion and sun shadow are baked together.
Every piece has a cheaper `_far` twin for distance and for low quality.
Sizes are metres, and z = 0 is the waterline.
"""

import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(__file__))
import bmesh
import bpy
import kit as k
from mathutils import Matrix, Vector, noise
from mathutils.bvhtree import BVHTree

sin, cos, pi, tau = math.sin, math.cos, math.pi, math.tau
# The stage sun sits at (-20, 40, 16) in game axes.
SUN = Vector((-20, -16, 40)).normalized()


# ---------------------------------------------------------------- helpers
def clamp(v, a=0.0, b=1.0):
    return max(a, min(b, v))


def step(a, b, v):
    t = clamp((v - a) / (b - a))
    return t * t * (3 - 2 * t)


def blend(stops, t):
    """Sample [(position, hex), ...] as linear RGB."""
    if t <= stops[0][0]:
        return k.linear(stops[0][1])
    for (a, ca), (b, cb) in zip(stops, stops[1:]):
        if t <= b:
            return k.mix(ca, cb, (t - a) / (b - a))
    return k.linear(stops[-1][1])


def grid(fn, nu, nv, wrap=False, name='grid'):
    """Surface from fn(u, v) -> (x, y, z), u and v in 0..1. Poles are welded."""
    bm = bmesh.new()
    cols = nu if wrap else nu + 1
    rows = [[bm.verts.new(fn(i / nu, j / nv)) for i in range(cols)] for j in range(nv + 1)]
    for a, b in zip(rows, rows[1:]):
        for i in range(nu):
            n = (i + 1) % cols
            bm.faces.new((a[i], a[n], b[n], b[i]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    return k._from_bm(name, bm)


def outward(obj):
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(obj.data)
    bm.free()
    return obj


def warp(obj, fn):
    for v in obj.data.vertices:
        v.co = fn(v.co.copy())
    obj.data.update()
    return obj


def remeshed(parts, voxel, smooth=4, faces=None):
    """Fuse overlapping solids into one soft sculpted surface."""
    obj = k.join(parts) if len(parts) > 1 else parts[0]
    obj = k.modify(obj, 'REMESH', mode='VOXEL', voxel_size=voxel)
    if smooth:
        obj = k.modify(obj, 'SMOOTH', factor=0.5, iterations=smooth)
    if faces:
        count = sum(len(p.vertices) - 2 for p in obj.data.polygons)
        if count > faces:
            obj = k.decimated(obj, faces / count)
    return obj


def refinish(obj, name):
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    obj.data.materials.clear()
    obj.data.materials.append(mat)
    return obj



def expose(c):
    """Roll bright paint off so sunlit white stays just under the bloom."""
    grey = (c[0] + c[1] + c[2]) / 3
    return [(lambda v: v * 0.9 / (1 + 0.38 * v))(max(0, grey + (v - grey) * 1.1)) for v in c]


def bake(parts, ghosts=(), ao=0.62, reach=3.0, sun=0.5, rays=22, floor=None, throw=40):
    """Bake occlusion and a soft sun shadow. ghosts block light but don't export."""
    solid = [p for p in parts if p.data.materials[0].name not in ('glass', 'glow')]
    verts, faces = [], []
    for p in [*solid, *ghosts]:
        base = len(verts)
        verts += [v.co.copy() for v in p.data.vertices]
        faces += [[base + i for i in f.vertices] for f in p.data.polygons]
    if floor is not None:
        base = len(verts)
        verts += [Vector((x, y, floor)) for x, y in ((-90, -90), (90, -90), (90, 90), (-90, 90))]
        faces.append([base, base + 1, base + 2, base + 3])
    tree = BVHTree.FromPolygons(verts, faces)
    rng = random.Random(5)
    dome = []
    for i in range(rays):
        z = 1 - (i + 0.5) / rays
        a = i * 2.399963
        r = math.sqrt(1 - z * z)
        dome.append(Vector((r * cos(a), r * sin(a), z)))
    lamps = []
    for i in range(7):
        a, r = i * 2.4, 0.075 * math.sqrt(i / 6)
        lamps.append((SUN + Vector((r * cos(a), r * sin(a), 0))).normalized())
    cool, dark = k.linear(0x9d86d8), k.linear(0x3a2468)
    for p in solid:
        layer = p.data.color_attributes['Paint']
        for i, v in enumerate(p.data.vertices):
            n = v.normal
            frame = n.to_track_quat('Z', 'Y').to_matrix() @ Matrix.Rotation(rng.random() * tau, 3, 'Z')
            start = v.co + n * 0.03
            hit = weight = 0.0
            for d in dome:
                weight += d.z
                distance = tree.ray_cast(start, frame @ d, reach)[3]
                if distance is not None:
                    hit += d.z * (1 - distance / reach) ** 0.6
            shade = ao * hit / weight
            c = Vector(layer.data[i].color[:3])
            c = c * (1 - shade) + Vector(c[j] * dark[j] for j in range(3)) * shade
            if sun and n.dot(SUN) > 0.02:
                blocked = sum(tree.ray_cast(start, d, throw)[0] is not None for d in lamps) / len(lamps)
                s = sun * blocked
                c = Vector(c[j] * (1 - s + s * cool[j]) for j in range(3))
            layer.data[i].color = (*expose(c), 1)
    return parts


def place(parts, **where):
    for p in parts:
        k.move(p, **where)
    return parts


def ball(r, at, paint, finish='satin', seg=14, rings=9, s=1):
    return k.paint(k.move(k.sphere(r, seg, rings), *at, s=s), paint, finish)


def rod(a, b, r, paint, finish='satin', sides=8, tip=None, caps=False):
    """Straight capped strut from a to b."""
    a, b = Vector(a), Vector(b)
    d = b - a
    wide = r if tip is None else tip
    ends = [(0, 0), (r, 0), (wide, d.length), (0, d.length)]
    obj = k.lathe(ends if caps else ends[1:3], sides, 'rod')
    obj.data.transform(Matrix.Translation(a) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4())
    # Thin struts read as round, so share their corner vertices.
    return k.paint(obj, paint, finish, 180 if sides < 6 else 38)


def block(x, y, z, at, paint, finish='satin', bevel=0.05, seg=1, **turn):
    obj = k.box(x, y, z)
    if bevel:
        obj = k.bevelled(obj, bevel, seg)
    # Slim bars share corners too. On them a soft edge reads better than a hard one.
    crease = 180 if not bevel and min(x, y, z) < 0.3 else 50 if seg == 1 else 38
    return k.paint(k.move(obj, *at, **turn), paint, finish, crease)


# The water shader draws foam with this same outline (arcade-land.js).
def shore(a):
    return 1 + 0.07 * sin(2 * a + 1) + 0.05 * sin(3 * a + 2.2) + 0.03 * sin(5 * a)


# ------------------------------------------------------------------ beach
def sand(r, height=1.3, rings=20, seg=60, seed=0, dune=0.34):
    """Organic island with a soft beach, wet band and a skirt under water."""
    def form(u, v):
        a = u * tau
        t = v * 1.3
        edge = shore(a) * r
        x, y = cos(a) * t * edge, sin(a) * t * edge
        bump = noise.noise(Vector((x * 0.16 + seed, y * 0.16, seed * 1.7)))
        fine = noise.noise(Vector((x * 0.55, y * 0.55 + seed, 4)))
        if t < 1:
            z = height * (1 - t ** 2.6) + (bump * dune + fine * 0.07) * (1 - t ** 4)
        else:
            z = -(t - 1) * r * 0.42
        return x, y, z

    def color(p, n):
        d = math.hypot(p.x, p.y) / (shore(math.atan2(p.y, p.x)) * r)
        grain = noise.noise(Vector((p.x * 0.9, p.y * 0.9, 7))) * 0.07
        return blend([
            (0.0, 0xffe7ae), (0.6, 0xffdd97), (0.86, 0xffcf80), (0.94, 0xe9ad62), (1.0, 0xcf9656),
            (1.06, 0x9fbf8e), (1.2, 0x3fb7bd),
        ], d + grain)
    return k.paint(outward(grid(form, seg, rings, True)), color, 'matte', 60)


def ground(isle):
    """Return z(x, y) for anything that should sit on an island."""
    tree = BVHTree.FromPolygons([v.co.copy() for v in isle.data.vertices], [list(f.vertices) for f in isle.data.polygons])

    def at(x, y):
        hit = tree.ray_cast(Vector((x, y, 60)), Vector((0, 0, -1)))[0]
        return hit.z if hit else 0
    return at


def blade(path, width, lift, color, finish='satin', steps=3, marks=None):
    """Tapered leaf with a raised rib and a flat underside."""
    marks = marks or [j / steps for j in range(steps + 1)]
    bm = bmesh.new()
    rings = []
    for t in marks:
        p = Vector(path(t))
        d = (Vector(path(min(1, t + 0.04))) - Vector(path(max(0, t - 0.04)))).normalized()
        side = d.cross(Vector((0, 0, 1)))
        side = side.normalized() if side.length > 1e-3 else Vector((1, 0, 0))
        up = side.cross(d)
        w = width(t)
        if w < 1e-3:
            rings.append([bm.verts.new(p)])
        else:
            rings.append([bm.verts.new(p - side * w - up * lift * w * 0.5), bm.verts.new(p + up * lift * w),
                          bm.verts.new(p + side * w - up * lift * w * 0.5)])
    for a, b in zip(rings, rings[1:]):
        for i in range(3):
            j = (i + 1) % 3
            quad = list(dict.fromkeys([a[i % len(a)], a[j % len(a)], b[j % len(b)], b[i % len(b)]]))
            if len(quad) > 2:
                bm.faces.new(quad)
    return k.paint(outward(k._from_bm('blade', bm)), color, finish, 180)


def frond(length, droop, rise, leaves=10, tone=0.0, rng=None, full=True):
    """One palm frond along +x: an arched rib with thick folded leaflets."""
    parts = []

    def spine(t):
        return Vector((length * (t - 0.13 * t * t), 0, rise * sin(t * pi * 0.62) - droop * t ** 2.3))

    def rib_paint(p, n):
        return blend([(0, 0x7f9c28), (0.5, 0x8fcb36), (1, 0xc4ec55)], p.x / length)
    parts.append(blade(spine, lambda t: 0.1 * (1 - t) + 0.02, 0.9, rib_paint, steps=6 if full else 3))
    for i in range(leaves):
        t = 0.09 + 0.9 * i / (leaves - 1)
        size = length * 0.4 * sin(pi * clamp(0.17 + t * 0.72)) ** 0.8
        root = spine(t)
        ahead = (spine(min(1, t + 0.03)) - spine(t - 0.03)).normalized()
        sweep = 0.5 + 1.1 * t * t
        for s in (-1, 1):
            d = (Vector((0, s, 0)) + ahead * sweep).normalized()
            sag = size * (0.3 + 0.22 * rng.random())

            def path(q, root=root, d=d, size=size, sag=sag):
                return root + d * size * q + Vector((0, 0, 0.16 * size * sin(pi * q) - sag * q * q))

            def wide(q):
                return 0.0 if q > 0.99 else length * (0.46 if full else 0.4) / leaves * (0.72 + 1.1 * q * (1 - q) * 1.5 - 0.5 * q ** 3)

            def color(p, n, root=root, size=size, t=t):
                q = clamp((p - root).length / max(size, 0.01))
                c = blend([(0, 0x0b7040), (0.35, 0x1fa04a), (0.75, 0x5bcb40), (1, 0xb4ea50)], q * 0.7 + t * 0.32 + tone)
                return c * (0.55 if n.z < -0.1 else 1)
            parts.append(blade(path, wide, 0.3, color, marks=(0, 0.36, 0.74, 1) if full else (0, 0.6, 1)))
    return k.join(parts, 'frond')


def palm(full=True, height=8.6, lean=2.1, size=4.1, seed=3):
    """Ringed trunk with a flared foot, a full crown and coconuts.

    Every palm in the world is this model, turned, tilted and scaled.
    """
    rng = random.Random(seed)
    sides, rings = (11, 13) if full else (6, 6)
    fronds = 11 if full else 8

    def spine(t):
        return Vector((-lean * t ** 1.8 + 0.3 * sin(t * pi), 0.25 * t * t, height * t))

    def trunk(u, v):
        # Each ring widens upward, then steps in like a stacked collar.
        if full:
            ring, top = divmod(round(v * (rings * 2 - 1)), 2)
            t = (ring + 0.93 * top) / rings
        else:
            t, top = v, 0.5
        r = (0.29 - 0.1 * t + 0.26 * (1 - clamp(t / 0.16)) ** 2) * (1 + 0.18 * top)
        a = u * tau
        return spine(t) + Vector((cos(a) * r, sin(a) * r, 0))

    def bark(p, n):
        t = p.z / height
        return blend([(0, 0x7a4526), (0.5, 0xb5743f), (1, 0xdfae70)], 0.2 + t * 0.5 + (t * rings) % 1 * 0.3)
    parts = [k.paint(outward(grid(trunk, sides, rings * 2 - 1 if full else rings, True)), bark, 'satin', 30)]
    top = spine(1)
    for i in range(fronds):
        young = i >= fronds * 0.7
        a = i * 2.399963 if full else tau * i / fronds
        length = size * ((0.74 if young else 1.0) + 0.1 * rng.random())
        f = frond(length, length * (0.2 if young else 0.6 + 0.18 * rng.random()), length * (0.66 if young else 0.38),
                  10 if full else 6, 0.12 if young else 0.05 * rng.random(), rng, full)
        k.move(f, rx=rng.uniform(-9, 9))
        parts.append(k.move(f, top.x, top.y, top.z - 0.02, rz=math.degrees(a)))
    parts.append(ball(0.34, top, 0x6f8c2e, 'satin', 10 if full else 6, 7 if full else 4))
    for i in range(3 if full else 0):
        a = 0.6 + tau * i / 3
        at = (top.x + 0.42 * cos(a), top.y + 0.42 * sin(a), top.z - 0.38)
        parts.append(ball(0.28, at, lambda p, n: k.mix(0x4d2a17, 0xa5642f, 0.5 + n.z * 0.5), 'satin', 11, 7, (1, 1, 1.14)))
    return parts


# Palms per set piece: x, y, scale, turn, tilt. Ghosts cast their baked shade
# here, and src/arcade-land.js places the real ones from the same numbers.
PALMS = {
    'Cove': [(-2.4, 3.0, 1.12, 10, 0), (1.6, 4.4, 0.9, 165, 4), (-5.8, -0.4, 0.74, 30, 6)],
    'Atoll': [(-0.9, 0.9, 0.95, 172, 3), (1.3, 0.4, 0.76, 8, 8)],
    'Cliffs': [(-2.4, 0.6, 0.85, 15, 0), (2.8, 1.3, 0.66, 160, 5)],
    'Arch': [(-5.6, -0.6, 0.86, 20, 4)],
    'Light': [(6.0, 2.6, 0.8, 190, 4)],
}


def ghosts(name, z):
    out = []
    for x, y, size, turn, tilt in PALMS.get(name, ()):
        out += place(palm(False), x=x, y=y, z=z(x, y) - 0.2, rz=turn, ry=-tilt, s=size)
    print(f"    {name} palms", [(x, round(z(x, y) - 0.2, 2), -y, size, turn, tilt) for x, y, size, turn, tilt in PALMS[name]])
    return out


def boulder(size, at, seed, paint=None, faces=260, finish='matte'):
    """Chunky rounded rock: a noisy ball planed by a few flat cuts."""
    rng = random.Random(seed)
    planes = []
    for i in range(9):
        d = Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(-0.3, 1))).normalized()
        planes.append((d, rng.uniform(0.66, 0.9)))
    rock = k.sphere(1, 28, 18)

    def form(p):
        for d, reach in planes:
            over = p.dot(d) - reach
            if over > 0:
                p = p - d * over * 0.9
        return p
    rock = warp(rock, form)
    rock = k.decimated(rock, faces / 950)
    s = size if isinstance(size, tuple) else (size, size, size)
    rock = k.move(rock, *at, rz=rng.random() * 360, s=s)

    def stone(p, n):
        t = 0.45 + n.z * 0.42 + 0.14 * noise.noise(p * 1.3)
        return blend([(0, 0x6b6f9c), (0.5, 0xa9aac8), (0.85, 0xe2ddde), (1, 0xf7efdf)], t)
    return k.paint(rock, paint or stone, finish, 55)


def tuft(at, size=1.0, count=9, seed=0, tone=0.0, steps=3):
    """Spray of thick grass blades."""
    rng = random.Random(seed)
    parts = []
    for i in range(count):
        a = tau * i / count + rng.uniform(-0.3, 0.3)
        reach = size * rng.uniform(0.35, 0.95)
        tall = size * rng.uniform(0.7, 1.25)
        base = Vector(at)

        def path(t, a=a, reach=reach, tall=tall):
            return base + Vector((cos(a) * reach * t * t, sin(a) * reach * t * t, tall * (t - 0.3 * t ** 3) - 0.05))

        def color(p, n, tall=tall):
            return blend([(0, 0x1b8a48), (0.5, 0x45bd4c), (1, 0xc3ef62)], (p.z - base.z) / tall + tone)
        parts.append(blade(path, lambda t: 0.0 if t > 0.999 else size * 0.085 * (1 - t ** 2), 0.4, color, steps=steps))
    return k.join(parts, 'tuft')


def parasol(at, r=2.5, tall=3.3, lean=(-10, 0), hue=0xff3d4c, pale=0xfff3dc, panels=10, rows=6, full=True):
    """Puffed canopy with ribs, a scalloped valance, pole and finial."""
    out = []

    def form(u, v):
        a = u * tau
        q = (u * panels) % 1
        puff = sin(pi * q)
        t = v / 0.86
        if t <= 1:
            rr = r * sin(t * pi * 0.5) ** 0.92
            z = 0.95 * cos(t * pi * 0.47) - 0.02 + 0.09 * puff * t
            rr *= 1 - 0.035 * puff * t
        else:
            d = (v - 0.86) / 0.14
            rr = r * (0.965 + 0.035 * (1 - puff) + 0.01 * d)
            z = 0.95 * cos(pi * 0.47) + 0.09 * puff - d * (0.17 + 0.17 * puff)
        return cos(a) * rr, sin(a) * rr, z
    for odd in (0, 1):
        skins = []
        for i in range(odd, panels, 2):
            def sector(u, v, i=i):
                return form((i + u * 0.99999) / panels, v)
            skins.append(grid(sector, 4 if full else 2, rows + 1, False))
        skin = k.join(skins)
        shell = k.modify(skin, 'SOLIDIFY', thickness=0.05, offset=0, use_rim=full)
        out.append(k.paint(shell, hue if odd else pale, 'satin', 70))
    for i in range(panels):
        u = i / panels
        tips = [Vector(form(u + 1e-7, 0.86 * j / 3)) + Vector((0, 0, 0.03)) for j in range(4)]
        for a, b in zip(tips, tips[1:]) if full else ():
            out.append(rod(a, b, 0.04, pale, 'satin', 3))
    out.append(ball(0.13, (0, 0, 1.06), 0xffc12e, 'lacquer', 12, 8))
    pole = k.lathe([(0, -tall), (0.07, -tall), (0.07, 0.9), (0, 0.9)], 10)
    out.append(k.paint(pole, 0xfffaf0, 'lacquer'))
    place(out, z=tall, rx=lean[0], ry=lean[1])
    return place(out, x=at[0], y=at[1], z=at[2])


def lounger(at, turn, hue):
    """Slatted beach bed with a rolled towel."""
    wood, out = 0xf3d8ab, []
    for s in (-0.42, 0.42):
        out.append(block(0.09, 2.3, 0.1, (s, 0, 0.36), wood, 'satin', 0))
        for y in (-0.95, 0.85):
            out.append(block(0.09, 0.09, 0.36, (s, y, 0.18), wood, 'satin', 0))
    for i in range(6):
        out.append(block(0.9, 0.24, 0.1, (0, -1.0 + 0.27 * i, 0.47), hue if i % 2 else 0xfff6e4, 'satin', 0.04))
    back = block(0.9, 0.95, 0.1, (0, 0.4, 0), hue, 'satin', 0.04)
    out.append(k.move(back, 0, 0.55, 0.48, rx=42))
    roll = k.move(k.lathe([(0, -0.4), (0.13, -0.4), (0.15, -0.34), (0.15, 0.34), (0.13, 0.4), (0, 0.4)], 8), ry=90)
    out.append(k.paint(k.move(roll, 0, 0.98, 1.03), 0xffffff, 'satin'))
    return place(out, x=at[0], y=at[1], z=at[2], rz=turn)


def beach_ball(at, r=0.42):
    hues = (0xff4f5e, 0xfff8ea, 0x2f9dff, 0xfff8ea, 0xffc12e, 0xfff8ea)
    out = []
    for i in range(6):
        def wedge(u, v, i=i):
            a = (i + u) / 6 * tau
            return r * sin(pi * v) * cos(a), r * sin(pi * v) * sin(a), r * cos(pi * v)
        out.append(k.paint(outward(grid(wedge, 3, 7)), hues[i], 'lacquer', 80))
    return place(out, x=at[0], y=at[1], z=at[2] + r * 0.95, rx=24, ry=18)


def starfish(at, r=0.34, turn=0, hue=0xff8060):
    def form(u, v):
        a = u * tau
        rr = r * (0.52 + 0.48 * (0.5 + 0.5 * cos(5 * a)) ** 1.3) * v
        return cos(a) * rr, sin(a) * rr, 0.13 * r * 2 * (1 - v ** 2)
    return k.paint(k.move(outward(grid(form, 20, 2, True)), *at, rz=turn), lambda p, n: k.mix(hue, 0xffd2a6, n.z * 0.5), 'satin', 60)


def cove(full=True):
    """Main palm island: a shaded camp, rocks and grass under three palms."""
    isle = sand(10.5, 1.5, 17 if full else 7, 56 if full else 24, 1)
    z = ground(isle)
    parts = [isle]
    for x, y, s, seed in ((4.9, 4.4, (1.7, 1.4, 1.3), 4), (3.5, 5.7, (1.0, 0.9, 0.8), 11), (-7.7, 2.0, (1.2, 1.5, 0.95), 7),
                          (8.3, -2.0, (0.75, 0.6, 0.5), 15)):
        parts.append(boulder(s, (x, y, z(x, y) + s[2] * 0.2), seed, faces=165 if full else 40))
    for i, (x, y, s) in enumerate(((-1.3, 2.3, 1.5), (-3.9, 3.3, 1.2), (3.0, 3.4, 1.4), (-4.9, 0.5, 1.1), (6.5, 3.2, 1.1))):
        if full or i in (0, 2):
            parts.append(tuft((x, y, z(x, y)), s, 11 if full else 6, i, 0.05 * (i % 3), 2 if full else 1))
    px, py = 3.4, -1.8
    parts += parasol((px, py, z(px, py) - 0.2), panels=10 if full else 8, rows=5 if full else 2, full=full)
    if full:
        parts += lounger((2.4, -3.3, z(2.4, -3.3) - 0.04), 14, 0x12a5b8)
        parts += lounger((4.9, -3.1, z(4.9, -3.1) - 0.04), -8, 0xff5a4c)
        parts += beach_ball((0.2, -4.6, z(0.2, -4.6)), 0.5)
        parts.append(starfish((-2.8, -5.4, z(-2.8, -5.4) + 0.02), 0.5, 20, 0xff5a3c))
        parts.append(starfish((6.6, -4.6, z(6.6, -4.6) + 0.02), 0.4, 70, 0xff8a1c))
    return parts, ghosts('Cove', z)


def atoll(full=True):
    """Small sandbar for two crossing palms."""
    isle = sand(6.2, 1.1, 14 if full else 6, 44 if full else 20, 5, 0.22)
    z = ground(isle)
    parts = [isle]
    for x, y, s, seed in ((2.9, 1.5, (1.25, 1.0, 1.0), 31), (-3.2, -0.6, (0.8, 0.9, 0.6), 33)):
        parts.append(boulder(s, (x, y, z(x, y) + s[2] * 0.2), seed, faces=165 if full else 40))
    for i, (x, y, s) in enumerate(((0.1, 1.5, 1.4), (1.9, 0.8, 1.1), (-2.0, 0.6, 1.0))):
        if full or i == 0:
            parts.append(tuft((x, y, z(x, y)), s, 11 if full else 6, 40 + i, 0.04 * i, 2 if full else 1))
    return parts, ghosts('Atoll', z)


def stack(r, tall, seed, slabs=7, voxel=0.42, faces=2400, hole=None, stretch=1.0):
    """Layered sea stack. Uneven slabs are fused, then weathered by noise.

    Hard slabs stand proud in pale limestone. Soft ones sit back in warm clay.
    """
    rng = random.Random(seed)
    parts, layers = [], []
    z = -2.2
    cx = cy = 0.0
    phase = rng.random() * tau
    for i in range(slabs):
        hard = (slabs - 1 - i) % 2 == 0
        h = (tall + 2.2) / slabs * (1.22 if hard else 0.78) * rng.uniform(0.9, 1.1)
        if i == slabs - 1:
            h = tall - z
        t = clamp((z + h / 2) / tall)
        band = (1.05 if hard else 0.91) * (1.2 - 0.34 * t + 0.1 * step(0.8, 1, t)) * r
        sides = rng.choice((7, 8, 9))
        outline = []
        for j in range(sides):
            a = tau * j / sides + phase * (i // 2) + rng.uniform(-0.14, 0.14)
            rr = band * rng.uniform(0.9, 1.1)
            outline.append((cos(a) * rr * stretch + cx, sin(a) * rr + cy))
        bm = bmesh.new()
        low = [bm.verts.new((x, y, z - 0.25)) for x, y in outline]
        high = [bm.verts.new((cx + (x - cx) * 0.94, cy + (y - cy) * 0.94, z + h)) for x, y in outline]
        bm.faces.new(low)
        bm.faces.new(high)
        for j in range(sides):
            n = (j + 1) % sides
            bm.faces.new((low[j], low[n], high[n], high[j]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        parts.append(k._from_bm('slab', bm))
        layers.append((z + h, hard))
        z += h
        cx += rng.uniform(-0.05, 0.05) * r
        cy += rng.uniform(-0.05, 0.05) * r
    rock = k.modify(k.join(parts), 'REMESH', mode='VOXEL', voxel_size=voxel)
    if hole:
        rock = k.modify(k.cut(rock, hole), 'REMESH', mode='VOXEL', voxel_size=voxel)
    rock = k.modify(rock, 'SMOOTH', factor=0.5, iterations=3)
    normals = [v.normal.copy() for v in rock.data.vertices]
    for v, n in zip(rock.data.vertices, normals):
        p = v.co
        side = 1 - abs(n.z)
        flute = noise.noise(Vector((p.x * 0.34 + seed, p.y * 0.34, p.z * 0.05)))
        groove = abs(noise.noise(Vector((p.x * 0.42, p.y * 0.42 + seed, p.z * 0.06))))
        v.co = p + Vector((n.x, n.y, 0)) * side * (0.95 * flute - 0.85 * (1 - step(0.0, 0.15, groove)) + 0.16 * noise.noise(p * 0.8))
    count = sum(len(p.vertices) - 2 for p in rock.data.polygons)
    rock = k.decimated(rock, min(1, faces / count))

    def color(p, n):
        hard = next((h for top, h in layers if p.z < top + 0.12), True)
        t = clamp(p.z / tall)
        v = 0.5 + 0.34 * noise.noise(Vector((p.x * 0.2, p.y * 0.2, p.z * 0.9 + seed))) + 0.25 * n.z
        c = blend([(0, 0xbd7040), (0.5, 0xe6a662), (1, 0xfbd08e)] if hard else [(0, 0x8a3a30), (0.5, 0xb95532), (1, 0xdd8748)], v)
        wet = 1 - step(0.1, 1.5, p.z + 0.3 * noise.noise(p * 0.3))
        return c.lerp(k.linear(0x4a4c84), wet * 0.75) * (0.86 + 0.14 * t)
    return k.paint(rock, color, 'matte', 58)


def turf(rock, r, tall, seed, lobes=11, drop=1.5, per=5):
    """Grass cap that bulges over the rim and hangs down in soft lobes."""
    tree = BVHTree.FromPolygons([v.co.copy() for v in rock.data.vertices], [list(f.vertices) for f in rock.data.polygons])
    seg = lobes * per
    reach = []
    for i in range(seg):
        a = tau * i / seg
        d = Vector((cos(a), sin(a), 0))
        hits = [tree.ray_cast(Vector((0, 0, z)) + d * r * 4, -d)[0] for z in (tall - 0.5, tall - 1.0, tall - 1.6)]
        reach.append(max((math.hypot(h.x, h.y) for h in hits if h), default=r))
    reach = [(reach[i - 1] + 2 * reach[i] + reach[(i + 1) % seg]) / 4 for i in range(seg)]
    rng = random.Random(seed)
    hang = [drop * rng.uniform(0.55, 1.15) for _ in range(lobes)]
    # Rows: crown, rim, outer face, underside.
    marks = [('top', 0), ('top', 0.4), ('top', 0.75), ('top', 0.93), ('side', 0), ('side', 0.45), ('side', 0.85), ('side', 1), ('under', 1)]

    def form(u, v):
        i = round(u * seg) % seg
        a = tau * i / seg
        kind, t = marks[round(v * (len(marks) - 1))]
        q = i % per / per
        fall = drop * 0.3 + hang[i // per] * max(0, sin(pi * q)) ** 0.7
        edge = reach[i] + 0.3
        if kind == 'top':
            rr = edge * t
            z = tall + 0.8 * (1 - t ** 2.4) + 0.3 * noise.noise(Vector((cos(a) * rr * 0.3, sin(a) * rr * 0.3, seed)))
        elif kind == 'side':
            rr = edge + 0.3 * sin(pi * (0.15 + 0.85 * t)) * (0.5 + 0.5 * sin(pi * q))
            z = tall - 0.03 - fall * t
        else:
            rr = edge - 0.7
            z = tall - fall + 0.25
        return cos(a) * rr, sin(a) * rr, z

    def color(p, n):
        low = clamp((tall - p.z) / drop)
        t = 0.66 + 0.3 * noise.noise(Vector((p.x * 0.35, p.y * 0.35, seed))) - 0.6 * low + 0.1 * n.z
        return blend([(0, 0x0f7344), (0.4, 0x2fa648), (0.75, 0x6fce42), (1, 0xb2e858)], t)
    return k.paint(outward(grid(form, seg, len(marks) - 1, True)), color, 'satin', 75)


def bush(at, r, seed, faces=200, tone=0.0):
    rng = random.Random(seed)
    blobs = []
    for i in range(6):
        a = i * 2.4
        d = 0 if i == 0 else r * 0.62
        blobs.append(k.move(k.sphere(r * rng.uniform(0.5, 0.7), 14, 9), cos(a) * d, sin(a) * d, r * (0.55 if i == 0 else 0.3)))
    b = remeshed(blobs, r * 0.14, 3, faces)
    k.move(b, *at)
    return k.paint(b, lambda p, n: blend([(0, 0x157a48), (0.5, 0x2fa850), (1, 0x8fdc54)], 0.45 + 0.45 * n.z + tone), 'satin', 70)


def cliffs(full=True):
    """Three stacks at different heights with turf, bushes and fallen rocks."""
    parts = []
    for x, y, r, tall, seed, count in ((0, 2, 8.6, 25, 3, 1650), (-12.0, -3.0, 6.0, 15.5, 9, 1050), (10.0, -5.0, 5.4, 9.5, 14, 800)):
        rock = stack(r, tall, seed, 7 if tall > 20 else 5, faces=count if full else round(count / 2.9))
        group = [rock, turf(rock, r, tall, seed, 12 if tall > 20 else 10, per=4 if full else 3)]
        group.append(bush((0.5, -3.4, tall + 0.3), 2.0 if tall > 20 else 1.6, seed, 150 if full else 50))
        if full:
            group.append(bush((-2.0, -2.2 if tall > 20 else 0.6, tall + 0.4), 1.2, seed + 1, 160, 0.06))
        parts += place(group, x=x, y=y)
    for x, y, s, seed in ((-4.6, -9.6, (2.6, 2.1, 2.2), 2), (3.6, -10.0, (1.8, 1.5, 1.3), 6), (-18.6, -7.4, (1.7, 1.5, 1.3), 8)):
        parts.append(boulder(s, (x, y, s[2] * 0.15), seed, clay, 220 if full else 50))
    return parts, ghosts('Cliffs', lambda x, y: 25.6)


def clay(p, n):
    return blend([(0, 0x4a4c84), (0.3, 0xb06a66), (0.7, 0xe8b488), (1, 0xffe6c0)], 0.28 + 0.3 * n.z + clamp(p.z / 3) * 0.45)


def arch(full=True):
    """Sea arch with a round opening under a grass deck."""
    hole = k.move(k.lathe([(0, -20), (1, -20), (1, 20), (0, 20)], 28), 0.8, 0, 0.6, rx=90, s=(6.0, 8.6, 1))
    rock = stack(7.6, 15.5, 17, 5, 0.42, 2000 if full else 760, hole, 1.75)
    parts = [rock, turf(rock, 8, 15.5, 17, 14, 1.7, 5 if full else 3)]
    parts.append(bush((3.6, -1.4, 15.8), 2.0, 3, 220 if full else 60))
    parts.append(bush((7.0, 0.2, 15.7), 1.4, 4, 160 if full else 50, 0.08))
    for x, y, s, seed in ((-13.5, -5.4, (2.2, 1.8, 1.6), 62), (12.6, -5.6, (1.6, 1.4, 1.2), 63)):
        parts.append(boulder(s, (x, y, s[2] * 0.15), seed, clay, 220 if full else 50))
    return parts, ghosts('Arch', lambda x, y: 16.0)


def sailboat(full=True):
    """Wooden sailboat with a striped hull, planked deck and two full sails."""
    parts = []
    seg = 16 if full else 7

    def frame(u):
        half = 1.3 * (1 - clamp((u - 0.42) / 0.58) ** 2.3) * (0.82 + 0.18 * step(0, 0.3, u)) + 0.02
        sheer = 0.85 + 0.55 * u ** 2.2
        return -3.4 + 7.2 * u, half, sheer, sheer + 0.55 * (1 - 0.6 * u ** 3)

    def strip(s, d0, d1):
        def form(u, v):
            y, half, sheer, deep = frame(u)
            d = min(deep, d0 + ((d1 or deep) - d0) * v)
            return s * half * cos(math.asin(min(1, (d / deep) ** 1.4))), y, sheer - d
        return grid(form, seg, 1 if d1 else 5 if full else 3)
    for d0, d1, hue in ((0, 0.26, 0xfff3dc), (0.26, 0.56, 0xff4438), (0.56, None, 0x1b55c0)):
        for s in (-1, 1):
            piece = strip(s, d0, d1)
            piece = outward(piece)
            if sum(p.normal.x * p.area for p in piece.data.polygons) * s < 0:
                piece.data.flip_normals()
            parts.append(k.paint(piece, hue, 'lacquer', 50))
    for s in (-1, 1):
        rail = [(s * frame(u)[1], frame(u)[0], frame(u)[2]) for u in (i / 10 for i in range(11))]
        parts.append(k.paint(k.tube(rail, 0.075, 4, 14 if full else 8, caps=False), 0xe2a35c, 'satin'))

    def deck(u, v):
        y, half, sheer, deep = frame(0.01 + 0.97 * u)
        return half * (1 - 2 * v) * 0.98, y, sheer - 0.16 + 0.07 * sin(pi * v)
    boards = outward(grid(deck, seg, 6 if full else 2))
    parts.append(k.paint(boards, lambda p, n: k.mix(0xb97a3e, 0xe8b46c, 0.5 + 0.5 * sin(p.x * 7.3)), 'satin', 60))
    y, half, sheer, deep = frame(0)
    stern = [(half * cos(a), sheer - deep * max(0, sin(a)) ** 0.72) for a in (pi * i / 12 for i in range(13))]
    parts.append(k.paint(k.move(k.prism(stern, 0.12, 0), y=y), 0xfff3dc, 'lacquer'))
    parts.append(block(1.2, 1.8, 0.62, (0, 0.4, 1.2), 0xfff3dc, 'satin', 0.14, 2))
    parts.append(block(1.36, 2.0, 0.1, (0, 0.4, 1.54), 0xff4438, 'satin', 0.04))
    if full:
        for s in (-1, 1):
            for py in (0.0, 0.8):
                parts.append(ball(0.17, (s * 0.6, py, 1.22), 0x16305c, 'lacquer', 8, 4, (0.3, 1, 1)))
            for u in (0.2, 0.42):
                y, half, sheer, deep = frame(u)
                parts.append(k.paint(k.move(k.torus(0.24, 0.085, 10, 5), s * (half + 0.06), y, sheer - 0.42, ry=90), 0xffb41e, 'satin'))
    parts.append(rod((0, 0.9, 0.8), (0, 0.9, 9.0), 0.09, 0xe2a35c, 'satin', 8 if full else 4, 0.05))
    parts.append(rod((0.05, 0.9, 2.15), (0.5, -3.0, 2.1), 0.07, 0xe2a35c, 'satin', 6 if full else 4))

    def main(u, v):
        w = (1 - v) ** 0.86
        belly = 0.75 * sin(pi * min(1, u * 1.1)) * (1 - v) ** 0.6 * sin(pi * (0.25 + 0.7 * v))
        return 0.1 + 0.42 * u * w + belly, 0.82 - 3.7 * w * u, 2.3 + 6.3 * v

    def jib(u, v):
        w = 1 - v
        return 0.08 + 0.55 * sin(pi * u) * w ** 0.7, 1.12 + 2.5 * w * u, 1.85 + 5.6 * v - 0.35 * u * w
    for fn, hue in ((main, 0xff4438), (jib, 0xffb41e)):
        for a, b, tint, rows in ((0, 0.26, None, 2), (0.26, 0.42, hue, 2), (0.42, 1, None, 4)):
            cloth = grid(lambda u, v, a=a, b=b, fn=fn: fn(u, a + (b - a) * v), 6 if full else 3, rows if full else 1 + rows // 3)
            cloth = k.modify(cloth, 'SOLIDIFY', thickness=0.045, offset=0)
            parts.append(k.paint(cloth, tint or (lambda p, n: k.mix(0xffffff, 0xffe9c4, 0.4 - p.y * 0.14)), 'satin', 70))
    flag = k.prism([(0, 0), (0, 0.55), (1.05, 0.28)], 0.04, 0)
    parts.append(k.paint(k.move(flag, 0, 0.9, 8.4, rz=-60), 0x0fbfae, 'satin'))
    return parts


def lighthouse_head(full=True):
    """Rocky headland with the lighthouse, keeper's cottage and steps."""
    parts = []
    base = sand(11.5, 1.2, 12 if full else 5, 44 if full else 20, 9, 0.2)
    z0 = ground(base)
    parts.append(base)
    rock = stack(5.0, 4.6, 27, 3, 0.36, 1050 if full else 220)
    cap = turf(rock, 5.0, 4.6, 27, 11, 1.1, 5 if full else 2)
    parts += place([rock, cap], x=0.6, y=2.0)
    seg = 26 if full else 10
    tower = []
    foot = 5.0

    def add(profile, paint, finish='satin', s=None):
        tower.append(k.paint(k.lathe(profile, s or seg), paint, finish, 34))
    # Stone plinth with a stepped lip.
    add([(0, -0.9), (3.25, -0.9), (3.25, 0.2), (3.12, 0.34), (3.0, 0.42), (2.92, 0.95), (2.8, 1.05), (0, 1.05)],
        lambda p, n: k.mix(0x8f93b8, 0xd9d8e4, clamp(0.5 + p.z * 0.45)), 'matte')
    tall = 17.0

    def radius(t):
        return 2.62 - 1.12 * t ** 0.75 + 0.1 * t ** 6
    bands = 7
    for i in range(bands):
        a, b = i / bands, (i + 1) / bands
        red = i % 2 == 1
        puff = 0.1 if red else 0.0
        rows = [(radius(a) + (0.0 if red else 0.0), 1.0 + tall * a)]
        rows += [(radius(a) + puff, 1.0 + tall * a + (0.1 if red else 0.001))]
        rows += [(radius(a + (b - a) * q) + puff, 1.0 + tall * (a + (b - a) * q)) for q in ((0.35, 0.7) if full else ())]
        rows += [(radius(b) + puff, 1.0 + tall * b - (0.1 if red else 0.001)), (radius(b), 1.0 + tall * b)]
        add(rows, (lambda p, n: k.mix(0xd92a35, 0xff5147, 0.5 - n.x * 0.5)) if red else (lambda p, n: k.mix(0xf2e6d6, 0xffffff, clamp(0.6 - n.x * 0.4))),
            'lacquer' if red else 'satin')
    top = 1.0 + tall
    add([(radius(1), top - 0.9), (1.8, top - 0.55), (1.95, top - 0.2), (2.55, top + 0.05), (2.62, top + 0.12), (2.62, top + 0.34),
         (2.55, top + 0.4), (0, top + 0.4)], 0xfff6e6)
    if full:
        for i in range(12):
            a = tau * i / 12
            c = k.prism([(0, 0), (0.72, 0.62), (0.72, 0.78), (0, 0.78)], 0.2, 0)
            tower.append(k.paint(k.move(c, 1.52 * cos(a), 1.52 * sin(a), top - 0.72, rz=math.degrees(a)), 0xd92a35, 'satin'))
    posts = 12 if full else 6
    for i in range(posts):
        a = tau * i / posts
        tower.append(rod((2.45 * cos(a), 2.45 * sin(a), top + 0.35), (2.45 * cos(a), 2.45 * sin(a), top + 1.35), 0.045, 0x23407f, 'satin', 6 if full else 4))
    for h, r in ((1.36, 0.06), (0.9, 0.035)) if full else ((1.36, 0.06),):
        tower.append(k.paint(k.move(k.torus(2.45, r, 28 if full else 10, 4 if full else 3), z=top + h), 0x23407f, 'satin'))
    # Lantern room: lamp lens behind panes, mullions and a ribbed dome.
    add([(0, top + 0.4), (1.5, top + 0.4), (1.5, top + 1.0), (1.42, top + 1.08), (0, top + 1.08)], 0xd92a35, 'lacquer', 24 if full else 10)
    add([(0, top + 1.1), (0.55, top + 1.1), (0.8, top + 1.55), (0.86, top + 2.0), (0.8, top + 2.45), (0.5, top + 2.9), (0, top + 2.95)],
        lambda p, n: k.mix(0xffb43a, 0xfff2b0, 0.5 + 0.5 * sin(p.z * 9)), 'glow', 20 if full else 10)
    if full:
        add([(1.34, top + 1.05), (1.34, top + 3.1)], 0xbfeaff, 'glass', 24)
    for i in range(8 if full else 6):
        a = tau * (i + 0.5) / (8 if full else 6)
        x, y = 1.38 * cos(a), 1.38 * sin(a)
        tower.append(rod((x, y, top + 1.0), (x, y, top + 3.15), 0.065, 0x23407f, 'satin', 6 if full else 4))
    if full:
        tower.append(k.paint(k.move(k.torus(1.38, 0.05, 24, 4), z=top + 2.1), 0x23407f, 'satin'))
    add([(1.3, top + 3.1), (1.95, top + 3.08), (2.02, top + 3.2), (1.92, top + 3.34), (1.62, top + 3.72), (1.2, top + 4.25), (0.68, top + 4.66),
         (0.3, top + 4.86), (0.3, top + 5.08), (0.42, top + 5.14), (0.42, top + 5.3), (0, top + 5.44)],
        lambda p, n: k.mix(0xc71f2e, 0xff5b4d, 0.5 - n.x * 0.5), 'lacquer', 32 if full else 14)
    if full:
        for i in range(8):
            a = tau * i / 8
            pts = [(r * cos(a), r * sin(a), top + h) for r, h in ((1.97, 3.3), (1.66, 3.74), (1.23, 4.28), (0.7, 4.7), (0.28, 4.9))]
            tower.append(k.paint(k.tube(pts, 0.05, 4, 8, caps=False), 0xffd25a, 'satin'))
    tower.append(ball(0.24, (0, 0, top + 5.55), 0xffc12e, 'lacquer', 12, 8))
    tower.append(rod((0, 0, top + 5.6), (0, 0, top + 7.0), 0.045, 0xffc12e, 'lacquer', 6, 0.015))
    # Arched door and framed windows up the track side.

    def opening(w, h, at, turn, hue, lit=False, sill=True):
        def outline(w, h):
            pts = [(-w, 0), (w, 0), (w, h)]
            pts += [(w * cos(a), h + w * sin(a)) for a in (pi * j / 6 for j in range(1, 6))]
            return pts + [(-w, h)]
        out = [k.paint(k.prism(outline(w + 0.16, h), 0.3, 0), 0xfffaf0, 'satin'),
               k.paint(k.move(k.prism(outline(w, h - 0.02), 0.3, 0), 0, -0.06, 0.08), hue, 'lacquer')]
        if sill:
            out.append(block(w * 2 + 0.6, 0.42, 0.14, (0, -0.06, -0.04), 0xfffaf0, 'satin', 0))
            out.append(block(0.06, 0.06, h + w * 0.9, (0, -0.24, h * 0.5 + w * 0.5), 0xfffaf0, 'satin', 0))
            out.append(block(w * 2, 0.06, 0.06, (0, -0.24, h * 0.6), 0xfffaf0, 'satin', 0))
        place(out, y=at[1])
        return place(out, x=0, y=0, z=at[0], rz=turn)
    if full:
        for turn in (-38, 38):
            for t in (0.3, 0.84) if turn < 0 else (0.58,):
                tower += opening(0.3, 0.72, (1.0 + tall * t, -radius(t) - 0.02), turn, 0x1c4f9c)
        tower += opening(0.55, 1.35, (1.0, -radius(0.04) - 0.1), 0, 0x19a7b8, sill=False)
        tower.append(ball(0.09, (0.3, -radius(0.04) - 0.36, 1.8), 0xffc12e, 'lacquer', 10, 6))
        for i in range(3):
            tower.append(block(2.0 - i * 0.2, 0.5, 0.28, (0, -3.55 + 0.34 * i, 0.16 + 0.27 * i), 0xe7e3ec, 'matte', 0.05))
    else:
        for turn in (-38, 38):
            for t in (0.3, 0.58, 0.84):
                w = block(0.6, 0.3, 1.0, (0, -radius(t), 1.4 + tall * t), 0x1c4f9c, 'satin', 0)
                tower.append(k.move(w, rz=turn))
    parts += place(tower, x=0.6, y=2.0, z=foot)
    # Keeper's cottage on the sand.
    hx, hy = -6.0, -2.6
    hz = z0(hx, hy) - 0.15
    hut = [block(3.9, 3.0, 2.3, (0, 0, 1.15), lambda p, n: k.mix(0xefe2d2, 0xffffff, clamp(p.z / 2)), 'satin', 0.1)]
    gable = k.prism([(-1.95, 0), (1.95, 0), (0, 1.5)], 2.96, 0.02, 1)
    hut.append(k.paint(k.move(gable, z=2.28), 0xfff8ee, 'satin'))
    for s in (-1, 1):
        rows = 4 if full else 1
        for i in range(rows):
            q = (i + 0.5) / rows
            tile = lambda p, n, i=i: k.mix(0xc92633, 0xff6152, 0.35 + 0.4 * (i % 2))
            plank = block(2.62 / rows + 0.14, 3.6, 0.16, (0, 0, 0), tile, 'satin', 0)
            hut.append(k.move(plank, s * (0.08 + 2.16 * (1 - q)), 0, 2.28 + 1.66 * q + 0.08 * (1 - i % 2), ry=s * 37.6))
    hut.append(block(0.6, 0.6, 1.5, (1.0, 0.6, 3.6), 0xd9cfe0, 'matte', 0.07))
    hut.append(block(0.78, 0.78, 0.2, (1.0, 0.6, 4.35), 0xfff8ee, 'satin', 0.05))
    if full:
        door = [block(0.95, 0.16, 1.7, (-0.9, -1.52, 0.85), 0x19a7b8, 'lacquer', 0.05), ball(0.07, (-0.62, -1.64, 0.85), 0xffc12e, 'lacquer', 8, 6)]
        pane = [block(1.1, 0.16, 0.95, (0.85, -1.5, 1.25), 0xfff8ee, 'satin', 0.04), block(0.88, 0.16, 0.74, (0.85, -1.55, 1.25), 0x1c4f9c, 'lacquer', 0.03),
                block(0.07, 0.1, 0.76, (0.85, -1.64, 1.25), 0xfff8ee, 'satin', 0), block(0.9, 0.1, 0.07, (0.85, -1.64, 1.25), 0xfff8ee, 'satin', 0),
                block(1.2, 0.34, 0.26, (0.85, -1.72, 0.68), 0xb97a45, 'satin', 0.05)]
        for i in range(5):
            pane.append(ball(0.17, (0.4 + 0.22 * i, -1.74, 0.88), (0xff6a8b, 0xffc12e)[i % 2], 'satin', 6, 4))
        hut += door + pane
    parts += place(hut, x=hx, y=hy, z=hz, rz=-16)
    for x, y, s, seed in ((6.4, -3.4, (2.0, 1.6, 1.5), 51), (8.4, -1.6, (1.3, 1.1, 1.0), 52), (-8.6, 2.6, (1.9, 1.7, 1.5), 53), (4.0, -5.4, (0.9, 0.8, 0.6), 54)):
        parts.append(boulder(s, (x, y, z0(x, y) + s[2] * 0.15), seed, faces=165 if full else 40))
    for i, (x, y, s) in enumerate(((-3.2, -2.6, 1.1), (5.0, -2.2, 1.2), (-8.4, -0.3, 1.0))):
        parts.append(tuft((x, y, z0(x, y)), s, 11 if full else 6, 60 + i, 0.06, 2 if full else 1))
    return parts, ghosts('Light', z0)


def wheel_base(full=True):
    """Pier under the Ferris wheel, with its A-frames, booth and lamps."""
    parts = [sand(12.0, 1.1, 12 if full else 6, 48 if full else 22, 13, 0.18)]
    wood = lambda p, n: k.mix(0xb77b49, 0xe6b276, 0.5 + 0.5 * noise.noise(Vector((p.x * 1.1, p.y * 0.1, 2))))
    planks = 14 if full else 1
    for i in range(planks):
        w = 17.0 / planks
        parts.append(block(w - (0.06 if full else 0), 9.4, 0.34, (-8.5 + w * (i + 0.5), 0, 1.5), wood, 'satin', 0))
    parts.append(block(17.4, 9.8, 0.3, (0, 0, 1.2), 0x23407f, 'satin', 0.08))
    hub = 18.0
    for s in (-1, 1):
        y = s * 2.7
        for a in (-1, 1):
            foot, head = Vector((a * 7.4, s * 3.7, 1.7)), Vector((a * 0.35, s * 1.9, hub))
            parts.append(rod(foot, head, 0.42, lambda p, n: k.mix(0x1b3f9a, 0x2f7ff0, p.z / 18), 'lacquer', 12 if full else 6, 0.32))
            parts.append(block(1.7, 1.7, 0.7, (foot.x, foot.y, 1.9), 0xff4438, 'lacquer', 0.14, 2) if full else
                         block(1.7, 1.7, 0.7, (foot.x, foot.y, 1.9), 0xff5147, 'satin', 0))
        levels = (0.16, 0.36, 0.56, 0.74) if full else (0.3, 0.6)
        last = None
        for t in levels:
            at = Vector((7.4 + (0.35 - 7.4) * t, s * (3.7 + (1.9 - 3.7) * t), 1.7 + (hub - 1.7) * t))
            parts.append(rod((-at.x, at.y, at.z), at, 0.17, 0xfff6e6, 'satin', 8 if full else 4))
            if last is not None and full:
                parts.append(rod((-last.x, last.y, last.z), at, 0.1, 0x6fd3ff, 'satin', 6))
                parts.append(rod(last, (-at.x, at.y, at.z), 0.1, 0x6fd3ff, 'satin', 6))
            last = at
    axle = k.move(k.lathe([(0, -2.6), (0.5, -2.6), (0.62, -2.45), (0.62, 2.45), (0.5, 2.6), (0, 2.6)], 20 if full else 10), rx=90)
    parts.append(k.paint(k.move(axle, z=hub), 0xffc12e, 'lacquer'))
    # Ticket booth with a striped awning.
    bx, by = -5.6, -3.0
    booth = [block(2.2, 1.7, 2.1, (0, 0, 1.05), 0xfff6e6, 'satin', 0.1), block(2.3, 1.8, 0.5, (0, 0, 0.3), 0xff5147, 'lacquer', 0.08),
             block(1.4, 0.2, 0.9, (0, -0.82, 1.4), 0x17305e, 'satin', 0.05), block(1.8, 0.5, 0.12, (0, -1.0, 0.92), 0xe2ab68, 'satin', 0.04)]
    n = 6 if full else 3
    for i in range(n):
        strip = block(2.9 / n, 2.5, 0.14, (-1.45 + 2.9 / n * (i + 0.5), -0.15, 2.45), 0xff5147 if i % 2 else 0xfff6e6, 'satin', 0.05 if full else 0, 1, rx=10)
        booth.append(strip)
    parts += place(booth, x=bx, y=by + 0.6, z=1.66)
    if full:
        for i in range(9):
            x = -8.2 + 2.05 * i
            if abs(x - bx) > 1.6 and abs(x) > 1.4:
                parts.append(rod((x, -4.45, 1.6), (x, -4.45, 2.75), 0.07, 0xfff6e6, 'satin', 6))
                parts.append(ball(0.13, (x, -4.45, 2.8), 0xffc12e, 'lacquer', 8, 6))
        for a, b in ((-3.4, -1.8), (1.9, 8.2)):
            for h in (2.15, 2.6):
                parts.append(rod((a, -4.45, h), (b, -4.45, h), 0.05, 0x2f7ff0, 'satin', 6))
        for i in range(3):
            parts.append(block(2.6, 0.42, 0.24, (0, -4.85 - 0.4 * i, 1.32 - 0.28 * i), 0xe6b276, 'satin', 0.04))
    for x, y, s, seed in ((9.6, -4.2, (1.5, 1.2, 1.1), 71), (-10.0, 3.2, (1.7, 1.5, 1.3), 72)):
        parts.append(boulder(s, (x, y, 0.35), seed, faces=165 if full else 40))
    for i, (x, y, s) in enumerate(((8.9, -2.6, 1.1), (-9.6, 1.0, 1.1), (-9.4, -3.6, 0.9))):
        parts.append(tuft((x, y, 0.55), s, 11 if full else 6, 80 + i, 0.05, 2 if full else 1))
    return parts, []


def wheel_rim(full=True):
    """Turning half of the wheel: twin truss rims, spokes and a star hub."""
    parts = []
    seg = 44 if full else 26
    R = 14.0
    rim = lambda p, n: k.mix(0xe62b4c, 0xff6a5c, 0.5 + 0.5 * n.z)
    for s in (-1, 1):
        y = s * 1.15
        for r, w, paint, finish in ((R, 0.3, rim, 'lacquer'), (R - 1.5, 0.2, 0xfff6e6, 'satin'), (6.4, 0.18, 0xffc12e, 'satin')):
            parts.append(k.paint(k.move(k.torus(r, w, seg, (6 if r == R else 4) if full else 3), y=y, rx=90), paint, finish))
        teeth = 24 if full else 16
        for i in range(teeth):
            a, b = tau * i / teeth, tau * (i + 0.5) / teeth
            c = tau * (i + 1) / teeth
            for p, q in ((a, b), (b, c)):
                r0, r1 = (R, R - 1.5) if p == a else (R - 1.5, R)
                parts.append(rod((cos(p) * r0, y, sin(p) * r0), (cos(q) * r1, y, sin(q) * r1), 0.08, 0xffc23a, 'satin', 4 if full else 3))
        for i in range(16):
            a = tau * i / 16
            parts.append(rod((cos(a) * 1.4, y, sin(a) * 1.4), (cos(a) * (R - 0.1), y, sin(a) * (R - 0.1)), 0.11, 0xfff3dc, 'satin', 4 if full else 3))
            if full:
                for d in (-1, 1):
                    b = a + d * tau / 32
                    parts.append(rod((cos(a) * 6.4, y, sin(a) * 6.4), (cos(b) * (R - 1.5), y, sin(b) * (R - 1.5)), 0.05, 0x7fd4ff, 'satin', 3))
        bulbs = 24 if full else 16
        for i in range(bulbs):
            a = tau * (i + 0.5) / bulbs
            b = k.move(k.sphere(0.2, 5, 3), cos(a) * (R + 0.02), y + s * 0.3, sin(a) * (R + 0.02)) if full else \
                k.move(k.sphere(0.2, 4, 3), cos(a) * R, y + s * 0.3, sin(a) * R)
            parts.append(k.paint(b, (0xffdf8a, 0xfff4cf)[i % 2], 'glow'))
        drum = k.move(k.lathe([(0, 0), (1.7, 0), (1.9, 0.12), (1.9, 0.34), (1.7, 0.46), (0, 0.5)], 28 if full else 12), 0, s * 1.1, 0, rx=90 if s < 0 else -90)
        parts.append(k.paint(drum, 0xe62b4c, 'lacquer'))
    for i in range(16):
        a = tau * i / 16
        parts.append(rod((cos(a) * R, -1.35, sin(a) * R), (cos(a) * R, 1.35, sin(a) * R), 0.13, 0xffc12e, 'satin', 8 if full else 4))
    star = []
    for i in range(10):
        a = pi / 2 + pi * i / 5
        r = 3.5 if i % 2 == 0 else 1.55
        star.append((cos(a) * r, sin(a) * r))
    parts.append(k.paint(k.move(k.prism(star, 0.5, 0.14 if full else 0, 2), y=-1.85), lambda p, n: k.mix(0xff9f1e, 0xffe26a, 0.5 + p.z / 7), 'lacquer'))
    cap = k.move(k.sphere(0.95, 20 if full else 8, 12 if full else 5), y=-2.1, s=(1, 0.5, 1))
    parts.append(k.paint(cap, 0xfff6e6, 'lacquer'))
    return parts


def cabin(full=True):
    """Open gondola. Lacquer is white so each instance can tint it."""
    seg = 16 if full else 8
    out = []
    tub = k.lathe([(0, -2.55), (0.75, -2.5), (1.08, -2.3), (1.24, -1.95), (1.28, -1.5), (1.2, -1.46), (1.12, -1.5), (1.05, -1.95), (0.8, -2.2), (0, -2.25)], seg)
    out.append(k.paint(tub, 0xffffff, 'lacquer'))
    lip = k.move(k.torus(1.25, 0.09, seg, 6 if full else 3), z=-1.48)
    out.append(k.paint(lip, 0xfff6e6, 'satin'))
    roof = k.lathe([(0, 0.12), (0.5, 0.02), (1.05, -0.2), (1.42, -0.5), (1.44, -0.6), (1.3, -0.56), (0.9, -0.34), (0, -0.14)], seg)
    out.append(k.paint(roof, 0xffffff, 'lacquer'))
    for i in range(4):
        a = tau * (i + 0.5) / 4
        out.append(rod((1.14 * cos(a), 1.14 * sin(a), -1.5), (1.14 * cos(a), 1.14 * sin(a), -0.42), 0.055, 0xfff6e6, 'satin', 6 if full else 3))
    if full:
        out.append(k.paint(k.move(k.torus(1.42, 0.06, seg, 4), z=-0.56), 0xfff6e6, 'satin'))
        out.append(k.paint(k.move(k.torus(1.28, 0.07, seg, 4), z=-2.0, s=(0.985, 0.985, 1)), 0xffd25a, 'satin'))
        out.append(ball(0.16, (0, 0, 0.16), 0xffd25a, 'satin', 10, 6))
        out.append(k.paint(k.move(k.lathe([(0.35, -2.0), (1.02, -2.0), (1.02, -1.8), (0.35, -1.8)], 20, closed=True)), 0xe2ab68, 'satin'))
    return out


def dolphin(full=True):
    """Quaternius dolphin (CC0), subdivided and repainted."""
    source = os.environ.get('FRENZY_SOURCES', os.path.join(k.ROOT, '.tmp', 'land-src'))
    obj = k.load(os.path.join(source, 'Dolphin.obj'), 'dolphin')
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    bm.to_mesh(obj.data)
    bm.free()
    obj = k.subdivided(obj, 2)
    count = sum(len(p.vertices) - 2 for p in obj.data.polygons)
    obj = k.decimated(obj, min(1, (1500 if full else 420) / count))

    def skin(p, n):
        return blend([(0, 0xf6fbff), (0.38, 0xd6f0ff), (0.56, 0x3fa9ea), (1, 0x1668c4)], 0.5 + 0.5 * n.z)
    return [k.paint(obj, skin, 'lacquer' if full else 'satin', 80)]


# ------------------------------------------------------------------ candy
CREAM, STRAWBERRY, COCOA, MINT, VANILLA = 0xfff1da, 0xff3f6e, 0x5b2a1c, 0x5fe0b4, 0xffdc9a


def glaze(radius, top, lobes, falls, seed, hue, per=6, dome=0.16, thick=0.2, hole=0.0, finish='lacquer'):
    """Thick poured icing: a soft cap whose edge runs into rounded drips."""
    rng = random.Random(seed)
    runs = [rng.uniform(*falls) for _ in range(lobes)]
    seg = lobes * per
    rows = [('top', 0.0), ('top', 0.5), ('top', 0.86), ('top', 1.0), ('side', 0.16), ('side', 0.68), ('side', 0.92), ('side', 1.0), ('in', 1)]

    if per < 6:
        rows = [rows[i] for i in (0, 2, 4, 5, 7)]

    def form(u, v):
        i = round(u * seg) % seg
        a = tau * i / seg
        kind, t = rows[round(v * (len(rows) - 1))]
        w = max(0, sin(pi * (i % per) / per))
        w = min(1, w * 1.16) ** 0.75
        fall = falls[0] * 0.45 + runs[i // per] * w
        if kind == 'top':
            rr = hole + (radius - 0.1 + thick * 0.4 - hole) * t
            z = top + dome * (1 - t ** 3) + thick * 0.55
        elif kind == 'side':
            # Drips hang proud of the cake and swell into a bead at the tip.
            bead = math.exp(-((t - 0.8) / 0.2) ** 2) * w
            rr = radius + thick * (0.55 + 0.3 * w + 0.75 * bead) * (1 if t < 0.97 else 0.45)
            z = top + thick * 0.3 - (fall + thick * 0.3) * t
        else:
            rr, z = radius - 0.12, top - fall + 0.1
        return cos(a) * rr, sin(a) * rr, z
    tone = k.linear(hue)

    def color(p, n):
        drop = clamp((top - p.z) / (falls[1] + 0.2))
        return tone * (1.06 - 0.3 * drop) + Vector((0.05, 0.03, 0.03)) * clamp(n.z)
    return k.paint(outward(grid(form, seg, len(rows) - 1, True)), color, finish, 80)


def dollop(at, r, hue=CREAM, full=True, turns=0.34):
    """Star-piped whipped cream with a curled tip."""
    sides = 8 if full else 5
    rows = [(0.0, 0.86), (0.18, 1.0), (0.48, 0.76), (0.8, 0.34), (1.08, 0.0)] if full else [(0, 0.95), (0.45, 0.8), (1.0, 0)]

    def form(u, v):
        h, w = rows[round(v * (len(rows) - 1))]
        i = round(u * sides)
        a = tau * u + h * turns * tau
        rr = r * w * ((1.0 if i % 2 else 0.78) if full else 0.9)
        return cos(a) * rr + 0.12 * r * h * h, sin(a) * rr, r * 1.25 * h
    obj = outward(grid(form, sides, len(rows) - 1, True))
    return k.paint(k.move(obj, *at), lambda p, n: k.linear(hue) * (0.86 + 0.14 * clamp(0.5 + n.z * 0.5)), 'satin', 180)


def rope(radius, z, thick, hue, full=True, twists=28):
    """Piped cream border twisted like rope."""
    seg, sides = (twists * 3, 4) if full else (16, 3)

    def form(u, v):
        a, b = u * tau, v * tau
        rr = thick * (1 + (0.22 * cos(b + u * twists * tau) if full else 0))
        return cos(a) * (radius + rr * cos(b)), sin(a) * (radius + rr * cos(b)), z + rr * sin(b)
    bm = bmesh.new()
    rows = [[bm.verts.new(form(i / seg, j / sides)) for i in range(seg)] for j in range(sides)]
    for j in range(sides):
        a, b = rows[j], rows[(j + 1) % sides]
        for i in range(seg):
            n = (i + 1) % seg
            bm.faces.new((a[i], a[n], b[n], b[i]))
    return k.paint(outward(k._from_bm('rope', bm)), hue, 'satin', 80)


def strawberry(at, r, full=True, seeds=0, **turn):
    """Glossy berry with a leafy cap. The tip points up."""
    sides, rows = (9, 5) if full else (5, 3)

    def outline(t):
        return r * 0.92 * sin(pi * t ** 0.72) ** 0.72, r * (1.75 * t - 0.6)
    fruit = k.lathe([outline(i / rows) if 0 < i < rows else (0, outline(i / rows)[1]) for i in range(rows + 1)], sides)
    out = [k.paint(fruit, lambda p, n: k.mix(0xff5a3c, 0xd80f34, clamp(0.25 + p.z / r)), 'lacquer', 80)]
    for i in range(seeds if full else 0):
        t = 0.2 + 0.6 * (i + 0.5) / seeds
        a = i * 2.4
        rr, h = outline(t)
        seed = k.move(k.sphere(r * 0.055, 4, 2), cos(a) * rr, sin(a) * rr, h, s=(1, 1, 1.7))
        out.append(k.paint(seed, 0xffd873, 'satin', 180))
    for i in range(6 if full else 0):
        a = tau * i / 6
        d = Vector((cos(a), sin(a), 0))
        out.append(blade(lambda t, d=d: d * r * 1.05 * t + Vector((0, 0, r * (-0.66 + 0.42 * t * t - 0.1 * t))),
                         lambda t: 0.0 if t > 0.99 else r * 0.24 * (1 - t * t), 0.3, 0x2fa843, steps=2))
    place(out, **turn)
    return place(out, x=at[0], y=at[1], z=at[2])


def sprinkles(spots, size=0.3, full=True):
    """Little sugar rods. spots holds (position, normal)."""
    hues = (0xff4f7b, 0xffc12e, 0x35c9f2, 0xffffff, 0x6fdc5a, 0x9a6bff)
    out = []
    rng = random.Random(4)
    for i, (p, n) in enumerate(spots):
        rodlet = k.move(k.lathe([(0, -0.5), (0.17, -0.42), (0.17, 0.42), (0, 0.5)], 4 if full else 3), rx=90, s=size)
        rodlet.data.transform(Matrix.Translation(p) @ Vector(n).to_track_quat('Z', 'Y').to_matrix().to_4x4()
                              @ Matrix.Rotation(rng.random() * tau, 4, 'Z'))
        out.append(k.paint(rodlet, hues[i % 6], 'lacquer', 180))
    return out


def sponge(r, z, h, hue, filling, layers=3, full=True, seed=0):
    """Naked cake tier: toasted sponge with cream squeezed between layers."""
    seg = round(20 + r * 3) if full else 14
    step_h = h / layers
    rows = []
    for i in range(layers):
        a, b = z + i * step_h + (0.1 if i else 0), z + (i + 1) * step_h - 0.1
        rows += [(r - 0.12, a), (r, a + 0.1), (r, b - 0.1), (r - 0.12, b)]
    rows = [(0, z), *rows, (0, z + h - 0.1)]

    def crumb(p, n):
        speck = noise.noise(p * 2.6 + Vector((seed, 0, 0)))
        edge = abs(((p.z - z) / step_h) % 1 - 0.5) * 2
        return k.linear(hue) * (1.0 + 0.16 * speck - 0.3 * edge ** 4)
    out = [k.paint(k.lathe(rows, seg), crumb, 'matte', 50)]
    for i in range(1, layers):
        out.append(k.paint(k.move(k.torus(r - 0.05, 0.17, seg, 4 if full else 3), z=z + i * step_h), filling, 'satin'))
    return out


def gateau(full=True):
    """Three-tier celebration cake on a gold-rimmed plate."""
    parts = []
    seg = 44 if full else 18
    plate = k.lathe([(0, -0.6), (7.0, -0.6), (9.2, 0.28), (9.5, 0.42), (9.5, 0.62), (9.2, 0.68), (7.4, 0.5), (0, 0.5)], seg)
    parts.append(k.paint(plate, lambda p, n: k.mix(0xffffff, 0xf4d9ec, clamp(1.1 - p.z)), 'lacquer'))
    parts.append(k.paint(k.move(k.torus(9.48, 0.13, seg, 6 if full else 3), z=0.56), 0xffbe3a, 'lacquer'))
    tiers = [(7.0, 0.5, 4.0, 0x8a4a2a, CREAM, STRAWBERRY, 13, (0.9, 2.5), 13), (5.0, 4.5, 3.5, 0xf2bd6b, STRAWBERRY, CREAM, 10, (0.8, 2.0), 10),
             (3.1, 8.0, 2.9, 0xff8fae, CREAM, COCOA, 8, (0.6, 1.7), 8)]
    for i, (r, z, h, hue, filling, icing, lobes, falls, count) in enumerate(tiers):
        parts += sponge(r, z, h, hue, filling, 3 if i == 0 else 2, full, i)
        parts.append(glaze(r, z + h, lobes, falls, 3 + i, icing, 6 if full else 3))
        parts.append(rope(r + 0.16, z + 0.22, 0.3, CREAM if i != 2 else 0xffc3d6, full, round(r * 2.9)))
        for j in range(count):
            a = tau * (j + 0.5 * i) / count
            rr = r - 0.72
            at = (cos(a) * rr, sin(a) * rr, z + h + 0.14)
            if full or j % 2 == 0:
                parts.append(dollop(at, 0.66 if full else 0.9, CREAM if icing != CREAM else 0xffb2c9, full))
            if i < 2 and j % 2 == 0:
                parts += strawberry((at[0], at[1], at[2] + 1.05), 0.62, full, rx=8)
    parts.append(dollop((0, 0, 11.0), 1.7, CREAM, full))
    cherry = k.sphere(0.95, 18 if full else 8, 11 if full else 5)
    parts.append(k.paint(k.move(cherry, 0, 0, 13.1), lambda p, n: k.mix(0xb0062c, 0xff2c4c, 0.5 + 0.5 * n.z), 'lacquer'))
    parts.append(k.paint(k.tube([(0, 0, 13.9), (0.1, 0, 14.6), (0.6, 0, 15.3)], 0.07, 4, 8), 0x5f8f2a, 'satin'))
    if full:
        rng = random.Random(2)
        spots = []
        for i in range(24):
            a = rng.random() * tau
            tier = tiers[i % 2]
            rr = rng.uniform(tiers[i % 2 + 1][0] + 0.5, tier[0] - 1.4)
            spots.append((Vector((cos(a) * rr, sin(a) * rr, tier[1] + tier[2] + 0.22)), (0, 0, 1)))
        parts += sprinkles(spots, 0.34)
    return parts


def swirl(R, hues, arms=10, twist=1.15, thick=0.62, full=True):
    """Pulled-sugar disc. Every arm is its own rounded strand, so stripes stay crisp."""
    marks = (0.0, 0.16, 0.36, 0.56, 0.74, 0.88, 0.97, 1.0) if full else (0.0, 0.3, 0.62, 0.9, 1.0)
    across = 3 if full else 1
    out = []
    for hue in range(len(hues)):
        strips = []
        for arm in range(hue, arms, len(hues)):
            for side in (1, -1):
                def form(u, v, arm=arm, side=side):
                    q = marks[round(v * (len(marks) - 1))]
                    a = tau * (arm + u) / arms + twist * tau * 0.5 * q ** 0.85
                    swell = sin(pi * u)
                    r = R * q * (1 + 0.025 * swell * q)
                    z = side * thick * math.sqrt(max(0, 1 - q ** 5)) * (0.74 + 0.26 * swell)
                    return cos(a) * r, z, sin(a) * r
                piece = grid(form, across, len(marks) - 1)
                face = sum((p.normal.y * p.area for p in piece.data.polygons))
                if face * side < 0:
                    piece.data.flip_normals()
                strips.append(piece)
        tone = k.linear(hues[hue])

        def sugar(p, n, tone=tone):
            # Thin rim and core glow as if light passed through the sugar.
            q = math.hypot(p.x, p.z) / R
            return tone * (0.92 + 0.2 * q) + Vector((0.10, 0.07, 0.05)) * clamp(1 - abs(q - 0.95) * 5)
        out.append(k.paint(k.join(strips), sugar, 'lacquer', 75))
    return out


def lolly(at, tall, R, hues, turn=0, tilt=0, full=True, bow=0xffffff):
    out = place(swirl(R, hues, full=full, arms=12 if R > 3 else 10), z=tall)
    out.append(rod((0, 0, -0.6), (0, 0, tall - R * 0.86), 0.2, CREAM, 'satin', 10 if full else 5))
    if full:
        z = tall - R - 0.5
        for s in (-1, 1):
            loop = k.move(k.torus(0.5, 0.17, 12, 5), s * 0.62, -0.1, z + 0.1, rx=90, ry=s * 20, s=(1.25, 0.72, 1.9))
            out.append(k.paint(loop, bow, 'lacquer'))
            out.append(blade(lambda t, s=s: Vector((s * 0.75 * t, -0.15, z - 1.3 * t)), lambda t: 0.16 + 0.12 * t, 0.2, bow, 'lacquer', 2))
        out.append(ball(0.25, (0, -0.2, z + 0.05), bow, 'lacquer', 10, 7))
    place(out, rx=tilt, rz=turn)
    return place(out, x=at[0], y=at[1], z=at[2])


def cookie(r, full=True, seed=3, tall=1.0):
    """Thick baked island with a cracked rim and chocolate chunks."""
    def form(u, v):
        a = u * tau
        t = v * 1.16
        crack = noise.noise(Vector((cos(a) * 2.2, sin(a) * 2.2, seed)))
        rr = r * t * (1 + 0.035 * crack)
        bump = noise.noise(Vector((cos(a) * rr * 0.5, sin(a) * rr * 0.5, seed))) * 0.28
        if t < 1:
            return cos(a) * rr, sin(a) * rr, tall * (1 - t ** 7) ** 0.5 + bump * (1 - t ** 5)
        return cos(a) * r * (1 + 0.035 * crack) * (1 - (t - 1) * 0.6), sin(a) * r * (1 + 0.035 * crack) * (1 - (t - 1) * 0.6), -(t - 1) * 8

    def color(p, n):
        q = math.hypot(p.x, p.y) / r
        v = 0.2 + 0.75 * q ** 3 + 0.3 * noise.noise(p * 0.8)
        return blend([(0, 0xf6c77c), (0.45, 0xe7a552), (0.8, 0xc2752e), (1, 0x93501d)], v)
    dough = k.paint(outward(grid(form, 48 if full else 18, 13 if full else 5, True)), color, 'matte', 70)
    out = [dough]
    z = ground(dough)
    rng = random.Random(seed)
    for i in range(13 if full else 4):
        a, d = i * 2.4, r * (0.3 + 0.58 * rng.random())
        x, y = cos(a) * d, sin(a) * d
        chunk = k.move(k.bevelled(k.box(1, 1, 0.8), 0.16, 1) if full else k.box(1, 1, 0.8), x, y, z(x, y) + 0.05,
                       rx=rng.uniform(-20, 20), ry=rng.uniform(-20, 20), rz=rng.random() * 360, s=rng.uniform(0.45, 0.8))
        out.append(k.paint(chunk, COCOA, 'lacquer' if full else 'satin', 50))
    return out, z


def gumdrop(at, r, hue, full=True):
    """Ridged jelly dome, paler where sugar settles on top."""
    sides = 24 if full else 10
    rows = [(1.0, 0.0), (1.06, 0.12), (1.0, 0.4), (0.84, 0.8), (0.6, 1.1), (0.3, 1.26), (0, 1.3)]

    def form(u, v):
        w, h = rows[round(v * (len(rows) - 1))]
        rr = r * w * (1 + (0.035 * cos(round(u * sides) * pi) if full else 0))
        return cos(u * tau) * rr, sin(u * tau) * rr, r * h
    tone = k.linear(hue)

    def jelly(p, n):
        sugar = clamp(0.55 * n.z + 0.5 * noise.noise(p * 3.1 / r * 2))
        return tone.lerp(Vector((1, 0.95, 0.95)), sugar * 0.42) * (0.8 + 0.3 * clamp(p.z / r))
    return k.paint(k.move(outward(grid(form, sides, len(rows) - 1, True)), *at), jelly, 'satin', 60)


def berry_bush(at, r, full=True, seed=1, fruit=7):
    """Dome of broad leaves with strawberries hanging out of it."""
    rng = random.Random(seed)
    out = [k.paint(k.move(k.sphere(r * 0.86, 14 if full else 8, 9 if full else 5), 0, 0, r * 0.62, s=(1, 1, 0.9)), 0x136b3c, 'matte')]
    count = 46 if full else 20
    leaves = []
    for i in range(count):
        h = 1 - 1.15 * (i + 0.5) / count
        a = i * 2.399963
        w = math.sqrt(max(0, 1 - h * h))
        root = Vector((cos(a) * w, sin(a) * w, h * 0.95)) * r * 0.78 + Vector((0, 0, r * 0.62))
        b = a + rng.uniform(-0.5, 0.5)
        d = Vector((cos(b) * (w + 0.3), sin(b) * (w + 0.3), h * 0.9 + 0.2)).normalized()
        size = r * rng.uniform(0.5, 0.72) * (1 if full else 1.5)

        def path(t, root=root, d=d, size=size):
            return root + d * size * t - Vector((0, 0, 0.55 * size * t * t))

        def color(p, n, root=root, size=size):
            return blend([(0, 0x14863f), (0.5, 0x33b24a), (1, 0x9be257)], (p - root).length / size + 0.1 * (i % 3))
        leaves.append(blade(path, lambda t, size=size: 0.0 if t > 0.99 else size * 0.4 * (0.45 + 2.5 * t * (1 - t)), 0.32, color,
                            marks=(0, 0.4, 0.75, 1) if full else (0, 0.55, 1)))
    out.append(k.join(leaves))
    for i in range(fruit if full else 4):
        a = tau * i / (fruit if full else 4) + 0.3
        h = rng.uniform(0.25, 0.85)
        rr = r * math.sqrt(1 - (h - 0.35) ** 2) * 1.02
        out += strawberry((cos(a) * rr, sin(a) * rr, r * (h + 0.28)), r * 0.25, full, 14, rx=180 + rng.uniform(-22, 22), ry=rng.uniform(-22, 22))
    return place(out, x=at[0], y=at[1], z=at[2])


def cane(at, tall, r, hues=(0xff2f55, 0xfff4e6), turn=0, tilt=0, full=True):
    """Hooked stick. Stripes are separate helical strands."""
    hook = tall * 0.17
    length = tall - hook + pi * hook

    def spine(t):
        d = t * length
        if d < tall - hook:
            return Vector((0, 0, d)), Vector((1, 0, 0))
        a = (d - tall + hook) / hook
        return Vector((hook - hook * cos(a), 0, tall - hook + hook * sin(a))), Vector((cos(a), 0, -sin(a)))
    steps, arms = (26, 6) if full else (9, 4)
    out = []
    for c in range(2):
        strips = []
        for arm in range(c, arms, 2):
            def form(u, v, arm=arm):
                p, side = spine(v)
                a = tau * (arm + u) / arms + v * length / r * 0.34
                rr = r * (1 if 0.001 < v < 0.999 else 0.6)
                return p + side * cos(a) * rr + Vector((0, 1, 0)) * sin(a) * rr
            strips.append(grid(form, 2 if full else 1, steps))
        out.append(k.paint(k.join(strips), hues[c], 'lacquer', 80))
    for p in out:
        centre = sum((f.normal.dot(f.center - Vector((0, 0, f.center.z))) for f in p.data.polygons if f.center.z < tall - hook), 0)
        if centre < 0:
            p.data.flip_normals()
    tip, _ = spine(1)
    out.append(ball(r * 0.96, tip, hues[1], 'lacquer', 10 if full else 6, 7 if full else 4))
    place(out, rx=tilt, rz=turn)
    return place(out, x=at[0], y=at[1], z=at[2])


def lollies(full=True):
    """Cookie island with three swirl lollipops and gumdrops."""
    parts, z = cookie(7.0, full, 3)
    parts += lolly((-1.0, 1.4, z(-1, 1.4)), 12.2, 3.7, (STRAWBERRY, CREAM), 6, -3, full, 0x35c9d8)
    parts += lolly((3.2, 0.2, z(3.2, 0.2)), 7.6, 2.5, (0x19bfc4, CREAM), -14, 4, full, 0xffc12e)
    parts += lolly((-4.2, -0.9, z(-4.2, -0.9)), 5.9, 1.9, (0xffa01e, 0xffe9a8), 18, 3, full, STRAWBERRY)
    for x, y, r, hue in ((1.1, -3.2, 1.15, 0xff4f86), (2.9, -2.6, 0.9, 0x7fdc4f), (-1.6, -3.6, 0.85, 0x9a6bff)):
        parts.append(gumdrop((x, y, z(x, y) - 0.1), r, hue, full))
    return parts


def scoop(at, r, hue, seed, full=True, drip=0.9, chips=None):
    """Smooth scoop with a ruffled, melting skirt."""
    sides, rows = (28, 9) if full else (14, 6)
    rng = random.Random(seed)
    runs = [rng.uniform(0.25, 1.0) for _ in range(7)]

    def form(u, v):
        a = u * tau
        i = (u * 7) % 7
        w = sin(pi * (i % 1)) ** 2
        fall = drip * runs[int(i) % 7] * w
        if v < 0.72:
            b = v / 0.72 * pi * 0.64
            rr = r * sin(b)
            z = r * cos(b)
            lump = noise.noise(Vector((cos(a) * rr, sin(a) * rr, z + seed)) * 1.1) * 0.05 * r
            rr += lump * sin(b)
        else:
            t = (v - 0.72) / 0.28
            b = pi * 0.64
            rr = r * (sin(b) + 0.16 * sin(pi * min(1, t * 1.25)) + 0.05 * w)
            z = r * cos(b) - t * (0.16 * r + fall * r * 0.5)
            if t > 0.98:
                rr = r * 0.8
        return cos(a) * rr, sin(a) * rr, z
    tone = k.linear(hue)

    def cream(p, n):
        return tone * (0.9 + 0.12 * noise.noise(p * 1.6) + 0.14 * clamp(n.z)) + Vector((0.06, 0.05, 0.05)) * clamp(n.z)
    out = [k.paint(outward(grid(form, sides, rows, True)), cream, 'satin', 75)]
    if chips and full:
        for i in range(12):
            h = rng.uniform(-0.25, 0.85)
            a = i * 2.4
            w = math.sqrt(1 - h * h)
            out.append(k.paint(k.move(k.box(0.2, 0.2, 0.2), cos(a) * w * r, sin(a) * w * r, h * r, rx=i * 31, ry=i * 47, s=r * 0.45), chips, 'satin', 180))
    return place(out, x=at[0], y=at[1], z=at[2])


def waffle(tall, r, full=True):
    """Cone with raised diamond ribs and a rolled lip."""
    out = [k.paint(k.lathe([(0, 0), (0.22, 0.06), (r, tall), (r - 0.25, tall), (0, tall - 0.4)], 22 if full else 10),
                   lambda p, n: k.mix(0xc0702a, 0xe9a04a, p.z / tall), 'matte')]
    count = 9 if full else 5
    for s in (-1, 1):
        for i in range(count):
            def path(t, i=i, s=s):
                a = tau * i / count + s * t * 2.3
                rr = 0.22 + (r - 0.22) * t
                return Vector((cos(a) * rr, sin(a) * rr, 0.06 + (tall - 0.06) * t))
            steps = 5 if full else 3
            bm = bmesh.new()
            rows = []
            for j in range(steps + 1):
                t = 0.04 + 0.94 * j / steps
                p, q = path(t), path(min(1, t + 0.02))
                d = (q - p).normalized()
                out_dir = Vector((p.x, p.y, -0.34 * math.hypot(p.x, p.y))).normalized()
                side = d.cross(out_dir)
                w = 0.05 + 0.1 * t
                rows.append([bm.verts.new(p - side * w), bm.verts.new(p + out_dir * w * 1.3), bm.verts.new(p + side * w)])
            for a, b in zip(rows, rows[1:]):
                for m in range(2):
                    bm.faces.new((a[m], a[m + 1], b[m + 1], b[m]))
            rib = k._from_bm('rib', bm)
            if sum(f.normal.dot(f.center - Vector((0, 0, f.center.z + 0.5))) for f in rib.data.polygons) < 0:
                rib.data.flip_normals()
            out.append(k.paint(rib, lambda p, n: k.mix(0xdd9440, 0xffcf7e, p.z / tall), 'satin', 50))
    lip = k.move(k.torus(r - 0.05, 0.17, 28 if full else 10, 7 if full else 3), z=tall)
    out.append(k.paint(lip, 0xf2b45e, 'satin'))
    return out


def soft_serve(at, r, tall, hue, full=True):
    """Machine-swirled cone top with a curled peak."""
    sides, rows = (18, 20) if full else (9, 8)

    def form(u, v):
        a = u * tau
        ring = (v * 4.2 - u) % 1
        taper = (1 - v) ** 0.75
        rr = r * taper * (0.84 + 0.2 * sin(pi * ring) ** 0.7)
        return cos(a) * rr + 0.25 * r * v ** 6, sin(a) * rr, tall * v ** 0.92
    return k.paint(k.move(outward(grid(form, sides, rows, True)), *at),
                   lambda p, n: k.linear(hue) * (0.84 + 0.2 * clamp(0.5 + 0.5 * n.z)), 'satin', 80)


def whip(r, tall, full=True, seed=0):
    """Low island of whipped cream with swirled ridges."""
    sides, rows = (36, 8) if full else (14, 5)

    def form(u, v):
        a = u * tau
        t = v * 1.14
        ridge = 0.5 + 0.5 * cos(9 * a - t * 7)
        rr = r * t * (1 + 0.05 * ridge * t)
        if t < 1:
            return cos(a) * rr, sin(a) * rr, tall * (1 - t ** 3.2) ** 0.7 * (0.86 + 0.2 * ridge * (0.3 + t))
        return cos(a) * r * (1.05 - (t - 1)), sin(a) * r * (1.05 - (t - 1)), -(t - 1) * 8
    return k.paint(outward(grid(form, sides, rows, True)),
                   lambda p, n: k.mix(0xffc4d2, CREAM, clamp(0.25 + p.z / tall * 0.5 + n.z * 0.4)), 'satin', 80)


def cones(full=True):
    """Sundae island: a triple scoop, a soft serve and wafer rolls in cream."""
    base = whip(6.8, 1.9, full)
    z = ground(base)
    parts = [base]
    big = waffle(6.4, 2.25, full)
    big += scoop((0, 0, 7.5), 2.55, VANILLA, 2, full, 1.1)
    big += scoop((0.25, 0, 10.5), 2.2, STRAWBERRY, 5, full, 0.8, 0xffb8c8)
    big += scoop((-0.1, 0, 13.1), 1.85, MINT, 7, full, 0.7, COCOA)
    sauce = glaze(1.45, 14.35, 7, (0.25, 1.0), 9, COCOA, 6 if full else 3, 0.55, 0.16)
    big.append(sauce)
    big.append(k.paint(k.move(k.sphere(0.72, 16 if full else 8, 10 if full else 5), 0, 0, 15.55), lambda p, n: k.mix(0xb0062c, 0xff2c4c, 0.5 + 0.5 * n.z), 'lacquer'))
    big.append(k.paint(k.tube([(0, 0, 16.1), (0.1, 0, 16.7), (0.6, 0, 17.3)], 0.06, 4, 8), 0x5f8f2a, 'satin'))
    for s in (0, 1):
        roll = [k.lathe([(0.3, 0), (0.3, 3.9), (0.18, 3.9), (0, 3.5)], 10 if full else 6)]
        k.paint(roll[0], lambda p, n: k.mix(0xc27a34, 0xf3c078, 0.5 + 0.5 * sin(p.z * 5 + math.atan2(p.y, p.x))), 'satin')
        big += place(roll, x=1.0 + 0.7 * s, y=0.5, z=11.4, ry=24 + 9 * s)
    parts += place(big, x=-1.2, y=0.9, z=0.6, ry=-5)
    small = waffle(4.6, 1.6, full)
    small += scoop((0, 0, 4.9), 1.75, 0xffb8cf, 11, full, 0.7)
    small.append(soft_serve((0, 0, 5.3), 1.7, 4.2, CREAM, full))
    if full:
        spots = []
        for i in range(15):
            a, h = i * 2.4, 0.06 + 0.7 * i / 15
            rr = 1.7 * (1 - h) ** 0.75 * 1.02
            spots.append((Vector((cos(a) * rr, sin(a) * rr, 5.3 + 4.2 * h ** 0.92)), (cos(a), sin(a), 0.4)))
        small += sprinkles(spots, 0.3)
    parts += place(small, x=3.1, y=-1.5, z=0.7, ry=15, rx=4)
    for x, y, r in ((-4.3, -2.3, 1.3), (0.6, -4.1, 1.1), (5.0, 1.6, 1.0)):
        parts.append(dollop((x, y, z(x, y) - 0.25), r, CREAM, full))
        if x != 5.0:
            parts += strawberry((x, y, z(x, y) + r * 1.05), r * 0.58, full, 12)
    return parts


def donut(full=True):
    """Frosted doughnut island with a berry bush and two candy canes."""
    R, r = 6.0, 2.5
    seg = 44 if full else 18

    def dough(u, v):
        a, b = u * tau, v * tau
        rr = r * (1 + 0.03 * noise.noise(Vector((cos(a) * 3, sin(a) * 3, b))))
        return cos(a) * (R + rr * cos(b)), sin(a) * (R + rr * cos(b)), rr * 0.82 * sin(b) + 0.25

    def baked(p, n):
        return blend([(0, 0xb8692a), (0.45, 0xe2a050), (0.62, 0xffdf9f), (0.8, 0xe2a050), (1, 0xc67a34)], clamp(0.25 + p.z * 0.3))
    bm = bmesh.new()
    sides = 12 if full else 6
    rows = [[bm.verts.new(dough(i / seg, j / sides)) for i in range(seg)] for j in range(sides)]
    for j in range(sides):
        a, b = rows[j], rows[(j + 1) % sides]
        for i in range(seg):
            n = (i + 1) % seg
            bm.faces.new((a[i], a[n], b[n], b[i]))
    parts = [k.paint(outward(k._from_bm('dough', bm)), baked, 'satin', 80)]
    around = 72 if full else 24
    marks = (0.0, 0.05, 0.2, 0.36, 0.5, 0.64, 0.8, 0.95, 1.0) if full else (0, 0.06, 0.28, 0.5, 0.72, 0.94, 1)

    def icing(u, v):
        a = u * tau
        t = marks[round(v * (len(marks) - 1))]
        outer = -0.22 - 0.3 * sin(7 * a + 1) * (1 if full else 0.5) - 0.14 * sin(12 * a)
        inner = pi + 0.25 + 0.2 * sin(5 * a)
        b = outer + (inner - outer) * t
        rr = r + ((0.28 if full else 0.5) if 0 < t < 1 else 0.02)
        return cos(a) * (R + rr * cos(b)), sin(a) * (R + rr * cos(b)), rr * 0.82 * sin(b) + 0.25
    top = outward(grid(icing, around, len(marks) - 1, True))
    if sum(f.normal.z * f.area for f in top.data.polygons) < 0:
        top.data.flip_normals()
    parts.append(k.paint(top, lambda p, n: k.mix(0xe0306a, 0xff6c9c, clamp(0.3 + 0.5 * n.z)), 'lacquer', 80))
    rng = random.Random(9)
    spots = []
    for i in range(38 if full else 0):
        a, b = rng.random() * tau, rng.uniform(0.25, pi - 0.25)
        n = Vector((cos(a) * cos(b), sin(a) * cos(b), sin(b)))
        spots.append((Vector((cos(a) * R, sin(a) * R, 0.25)) + Vector((n.x, n.y, n.z * 0.82)) * (r + 0.32), n))
    parts += sprinkles(spots, 0.48)
    parts += berry_bush((0, 0.4, 0.2), 3.1, full, 2, 8)
    parts += cane((-1.9, 2.4, 0.2), 10.2, 0.42, turn=180, tilt=-4, full=full)
    parts += cane((1.6, 2.8, 0.2), 7.6, 0.36, (0x19bfc4, 0xfff4e6), 8, -6, full)
    return parts


def gumdrops(full=True):
    """Quiet filler for the middle distance: three sugared hills."""
    return [gumdrop((-3.6, 0.6, -0.3), 5.0, 0xff4f86, full), gumdrop((4.4, 1.6, -0.3), 3.8, 0x27c7b8, full),
            gumdrop((2.0, -3.6, -0.3), 2.5, 0xffb52e, full)]


# ----------------------------------------------------------------- city
CYAN, MAGENTA, AMBER, LILAC = 0x19e6ff, 0xff2fa0, 0xffb02e, 0xa06bff
FONT = os.path.join(k.ROOT, 'node_modules', '@fontsource', 'lilita-one', 'files', 'lilita-one-latin-400-normal.woff')


def lamp(obj, hue, power=0.62):
    """Emissive paint. 0.47 is white on screen, and anything above it blooms."""
    tone = k.linear(hue) * power
    return k.paint(obj, lambda p, n: tone, 'glow', 180)


def facade(hue=0x3a2590, top=0x6a48d8, tall=30.0):
    return lambda p, n: k.mix(hue, top, clamp(p.z / tall) ** 1.2)


class Panes:
    """Collects window quads for one building, then makes a lit and a dark mesh."""

    def __init__(self, seed, lit=0.42, hues=(0xffc768, 0xffc768, 0xffe2a8, 0x63e4ff, 0xff78c4)):
        self.rng, self.lit, self.hues = random.Random(seed), lit, hues
        self.on, self.off = bmesh.new(), bmesh.new()
        self.paint = self.on.verts.layers.float_vector.new('hue')

    def quad(self, corners, hue=None):
        lit = hue is not None or self.rng.random() < self.lit
        bm = self.on if lit else self.off
        made = [bm.verts.new(c) for c in corners]
        bm.faces.new(made)
        if lit:
            tone = k.linear(hue or self.rng.choice(self.hues)) * self.rng.uniform(0.2, 0.42)
            for v, shade in zip(made, (0.62, 0.62, 1, 1)):
                v[self.paint] = tone * shade

    def wall(self, origin, along, width, tall, cols, rows, fill=(0.66, 0.58), skip=None):
        """Grid of panes on a flat wall. origin is the lower left corner."""
        o, u = Vector(origin), Vector(along).normalized()
        n = u.cross(Vector((0, 0, 1)))
        if n.y > 0.5:
            return  # The camera never looks back.
        cw, ch = width / cols, tall / rows
        for i in range(cols):
            for j in range(rows):
                x, z = (i + 0.5) * cw, (j + 0.5) * ch
                if skip and skip(x - width / 2, z):
                    continue
                a, b = cw * fill[0] / 2, ch * fill[1] / 2
                c = o + u * x + Vector((0, 0, z)) + n * 0.05
                self.quad([c - u * a - Vector((0, 0, b)), c + u * a - Vector((0, 0, b)), c + u * a + Vector((0, 0, b)), c - u * a + Vector((0, 0, b))])

    def box(self, x, y, z, w, d, tall, cols, rows, **extra):
        """Windows on the front and both sides of a block centred on x, y."""
        side = max(2, round(cols * d / w))
        self.wall((x - w / 2, y - d / 2, z), (1, 0, 0), w, tall, cols, rows, **extra)
        self.wall((x + w / 2, y - d / 2, z), (0, 1, 0), d, tall, side, rows, **extra)
        self.wall((x - w / 2, y + d / 2, z), (0, -1, 0), d, tall, side, rows, **extra)

    def done(self):
        out = []
        for bm, name in ((self.on, 'on'), (self.off, 'off')):
            if not bm.faces:
                continue
            hues = [v[self.paint].copy() for v in bm.verts] if name == 'on' else None
            obj = k._from_bm('panes', bm)
            if hues:
                k.paint(obj, 0xffffff, 'glow')
                layer = obj.data.color_attributes['Paint']
                for i, c in enumerate(hues):
                    layer.data[i].color = (*c, 1)
            else:
                k.paint(obj, 0x1b1658, 'lacquer')
            out.append(obj)
        return out


def outline_glow(x, y, z, w, d, r=0.1, hue=CYAN, power=0.9):
    """Neon tube around the top edge of a block."""
    out = []
    pts = [(x - w / 2, y - d / 2), (x + w / 2, y - d / 2), (x + w / 2, y + d / 2), (x - w / 2, y + d / 2)]
    for (ax, ay), (bx, by) in zip(pts, pts[1:] + pts[:1]):
        out.append(lamp(rod((ax, ay, z), (bx, by, z), r, hue, sides=4), hue, power))
    return out


def plaza(size, full=True, hue=CYAN):
    """Floating city block: stepped deck, glowing edge and a few lights."""
    half = size
    out = [block(half * 2, half * 2, 1.5, (0, 0, 0.0), 0x2a1f78, 'satin', 0.25 if full else 0, 2),
           block(half * 2 - 1.2, half * 2 - 1.2, 0.5, (0, 0, 0.95), 0x5a46b8, 'satin', 0.12 if full else 0, 1)]
    out += outline_glow(0, 0, 0.42, half * 2 + 0.06, half * 2 + 0.06, 0.1, hue, 0.8)
    return out


def planter(at, r, seed, full=True):
    """Round neon tree for the plazas."""
    x, y, z = at
    out = [k.paint(k.move(k.lathe([(0, 0), (r * 0.7, 0), (r * 0.85, r * 0.5), (r * 0.72, r * 0.5), (0, r * 0.42)], 14 if full else 6), x, y, z), 0x8a74ea, 'satin')]
    out.append(rod((x, y, z), (x, y, z + r * 2.0), r * 0.13, 0x3b2a6e, 'satin', 6 if full else 3))
    crown = bush((x, y, z + r * 1.5), r * 1.15, seed, 150 if full else 40)
    out.append(k.paint(crown, lambda p, n: blend([(0, 0x0c5a78), (0.5, 0x16a39a), (1, 0x6cf0c2)], 0.45 + 0.5 * n.z), 'satin', 70))
    return out


def deco(full=True):
    """Stepped art deco skyscraper with fins, arched crown and spire."""
    parts, panes = [], Panes(3)
    steps = [(0, 9.0, 13.5), (13.5, 7.2, 8.0), (21.5, 5.4, 5.4), (26.9, 3.6, 3.0)]
    skin = facade(0x35228a, 0x7a55ea, 30)
    for i, (z, w, h) in enumerate(steps):
        parts.append(block(w, w, h + 0.4, (0, 0, z + h / 2), skin, 'satin', 0.16 if full else 0))
        parts.append(block(w + 0.3, w + 0.3, 0.42, (0, 0, z + h), 0xa78cff, 'satin', 0))
        parts += outline_glow(0, 0, z + h + 0.24, w + 0.2, w + 0.2, 0.085, MAGENTA if i % 2 else CYAN)
        cols = max(2, round(w / 1.5))
        if i < 3:
            panes.box(0, 0, z + (1.9 if i == 0 else 0.5), w, w, h - (2.5 if i == 0 else 1.1), cols if full else max(2, cols - 2), round(h / (1.25 if full else 2.4)))
        for side in (0, 1, 3):
            fins = cols + 1 if side == 0 else cols // 2 + 1
            for j in range(fins if full else 2):
                x = -w / 2 + 0.16 + (w - 0.32) * j / max(1, (fins if full else 2) - 1)
                fin = block(0.26, 0.5, h + 0.9, (x, -w / 2, z + h / 2 + 0.3), 0x9a7df5, 'satin', 0)
                parts.append(k.move(fin, rz=90 * side))
    for side in (0, 1, 3):
        for rr, hue in ((1.5, AMBER), (1.0, MAGENTA)):
            arc = [(cos(a) * rr, -1.95, 27.3 + sin(a) * rr * 1.5) for a in (pi * i / 8 for i in range(9))]
            parts.append(lamp(k.move(k.tube(arc, 0.1, 4, 12 if full else 6, caps=False), rz=90 * side), hue, 0.9))
    parts.append(k.paint(k.lathe([(0, 29.8), (1.5, 29.9), (1.15, 31.2), (0.62, 32.8), (0.3, 35.0), (0.1, 38.2), (0, 38.3)], 12 if full else 5), 0xb79cff, 'lacquer'))
    parts.append(lamp(k.move(k.sphere(0.42, 10 if full else 5, 7 if full else 3), 0, 0, 38.5), AMBER, 1.0))
    door = [block(3.0, 0.5, 2.0, (0, -4.55, 1.0), 0xa78cff, 'satin', 0.1), block(3.6, 1.5, 0.3, (0, -5.0, 2.2), 0xff2f8e, 'lacquer', 0.08)]
    parts += door
    parts.append(lamp(block(2.3, 0.1, 1.5, (0, -4.84, 0.9), 0, bevel=0), 0xffc768, 0.42))
    return parts + panes.done()


def drum_tower(full=True):
    """Round tower of stacked balconies with a glass dome and halo."""
    parts, panes = [], Panes(8, 0.5)
    r, floors, step_h = 4.1, 10 if full else 6, 2.06 if full else 3.44
    seg = 22 if full else 9
    rows = [(0, 0)]
    for i in range(floors):
        z = 1.2 + i * step_h
        rows += [(r - 0.45, z), (r - 0.45, z + step_h * 0.62), (r, z + step_h * 0.7), (r, z + step_h * 0.94)]
    top = 1.2 + floors * step_h
    rows += [(r - 0.45, top), (r + 0.3, top + 0.15), (r + 0.3, top + 0.6), (r - 0.5, top + 0.75), (0, top + 0.75)]
    parts.append(k.paint(k.lathe(rows, seg), facade(0x1d3a92, 0x3e9be8, 24), 'satin', 30))
    for i in range(floors):
        z = 1.2 + i * step_h
        count = 16 if full else 7
        for j in range(count):
            a, b = tau * (j + 0.14) / count, tau * (j + 0.86) / count
            if sin((a + b) / 2) > 0.5:
                continue
            q = (r - 0.4) * (1.0 if full else 1.02)
            lo, hi = z + step_h * 0.1, z + step_h * 0.56
            panes.quad([(cos(a) * q, sin(a) * q, lo), (cos(b) * q, sin(b) * q, lo), (cos(b) * q, sin(b) * q, hi), (cos(a) * q, sin(a) * q, hi)])
        if i % 3 == 2:
            parts.append(lamp(k.move(k.torus(r + 0.02, 0.09, seg, 4 if full else 3), z=z + step_h * 0.82), CYAN, 0.85))
    parts.append(k.paint(k.move(k.lathe([(3.0, 0), (2.85, 1.1), (2.3, 2.1), (1.3, 2.8), (0, 3.05)], seg), z=top + 0.7),
                         lambda p, n: k.mix(0x2a8fe0, 0x9befff, clamp((p.z - top) / 3.6)), 'lacquer', 60))
    for i in range(6 if full else 0):
        a = tau * i / 6
        pts = [(cos(a) * q, sin(a) * q, top + 0.72 + h) for q, h in ((3.05, 0), (2.9, 1.1), (2.34, 2.14), (1.3, 2.86), (0.1, 3.1))]
        parts.append(k.paint(k.tube(pts, 0.07, 4, 8, caps=False), 0xe6dcff, 'satin'))
    parts.append(rod((0, 0, top + 3.6), (0, 0, top + 6.4), 0.1, 0xe6dcff, 'satin', 5))
    parts.append(lamp(k.move(k.torus(1.7, 0.13, seg, 5 if full else 3), z=top + 5.0, rx=14), MAGENTA, 1.0))
    return parts + panes.done()


def twist_tower(full=True):
    """Square floors that turn as they climb."""
    parts, panes = [], Panes(12, 0.55, (0x63e4ff, 0x63e4ff, 0xffe2a8, 0xff78c4))
    floors, step_h = (17, 1.9) if full else (9, 3.6)
    skin = facade(0x55208a, 0xe45ad8, 33)
    for i in range(floors):
        z = 1.0 + i * step_h
        t = i / (floors - 1)
        w = 7.4 - 1.9 * t
        turn = 112 * t
        slab = [block(w, w, 0.5, (0, 0, z + step_h - 0.25), skin, 'satin', 0.16 if full else 0, 1),
                block(w - 1.0, w - 1.0, step_h, (0, 0, z + step_h / 2), 0x2a1660, 'satin', 0)]
        place(slab, rz=turn)
        parts += slab
        q = (w - 0.9) / 2
        c, s = cos(math.radians(turn)), sin(math.radians(turn))

        def at(x, y, h):
            return x * c - y * s, x * s + y * c, h
        n = 4 if full else 2
        for side in range(4):
            for j in range(n):
                a, b = -q + 2 * q * (j + 0.1) / n, -q + 2 * q * (j + 0.9) / n
                edge = [(a, -q - 0.03), (b, -q - 0.03)]
                for _ in range(side):
                    edge = [(-y, x) for x, y in edge]
                lo, hi = z + 0.2, z + step_h - 0.6
                if edge[0][0] * s + edge[0][1] * c + edge[1][0] * s + edge[1][1] * c > w * 0.7:
                    continue
                panes.quad([at(*edge[0], lo), at(*edge[1], lo), at(*edge[1], hi), at(*edge[0], hi)])
        if i % 4 == 3 or i == floors - 1:
            parts += place(outline_glow(0, 0, z + step_h - 0.25, w + 0.1, w + 0.1, 0.1, MAGENTA), rz=turn)
    top = 1.0 + floors * step_h
    crown = [k.paint(k.lathe([(0, 0), (1.9, 0), (1.5, 0.9), (0.5, 1.6), (0.12, 4.6), (0, 4.6)], 10 if full else 5), 0xffa4ec, 'lacquer')]
    parts += place(crown, z=top)
    parts.append(lamp(k.move(k.sphere(0.34, 8 if full else 5, 6 if full else 3), 0, 0, top + 4.7), MAGENTA, 1.0))
    return parts + panes.done()


def ring_tower(full=True):
    """Slim slab with a round opening and a glowing ring set into it."""
    parts, panes = [], Panes(21, 0.45)
    w, d, tall, hz, hr = 11.0, 4.6, 27.0, 19.6, 3.7
    slab = k.bevelled(k.box(w, d, tall), 0.7, 3 if full else 1)
    k.move(slab, z=tall / 2)
    hole = k.move(k.lathe([(0, -9), (hr, -9), (hr, 9), (0, 9)], 36 if full else 14), 0, 0, hz, rx=90)
    parts.append(k.paint(k.cut(slab, hole), facade(0x1f2f8c, 0x4f7cf0, 27), 'satin', 34))
    for s in (-1, 1):
        parts.append(k.paint(k.move(k.torus(hr + 0.12, 0.34, 40 if full else 14, 8 if full else 4), 0, s * d / 2, hz, rx=90), 0xbfd0ff, 'lacquer'))
        parts.append(lamp(k.move(k.torus(hr - 0.22, 0.13, 40 if full else 14, 5 if full else 3), 0, s * (d / 2 - 0.1), hz, rx=90), AMBER, 0.95))

    def skip(x, z):
        return math.hypot(x, z + 1.6 - hz) < hr + 1.25
    cols, rows = (8, 18) if full else (5, 9)
    panes.wall((-w / 2 + 0.6, -d / 2, 1.6), (1, 0, 0), w - 1.2, tall - 2.6, cols, rows, skip=skip)
    panes.wall((w / 2, -d / 2 + 0.7, 1.6), (0, 1, 0), d - 1.4, tall - 2.6, 2, rows)
    panes.wall((-w / 2, d / 2 - 0.7, 1.6), (0, -1, 0), d - 1.4, tall - 2.6, 2, rows)
    for x in (-3.4, 3.0):
        parts.append(block(2.2, 1.9, 1.1, (x, 0.2, tall + 0.5), 0x8fa6ff, 'satin', 0.12 if full else 0))
        if full:
            parts.append(k.paint(k.move(k.torus(0.55, 0.12, 14, 5), x, 0.2, tall + 1.1), 0x2a1f78, 'satin'))
    parts.append(rod((0, 0, tall), (0, 0, tall + 5), 0.12, 0xbfd0ff, 'satin', 5, 0.05))
    parts.append(lamp(k.move(k.sphere(0.3, 8 if full else 5, 6 if full else 3), 0, 0, tall + 5.1), MAGENTA, 1.0))
    parts += outline_glow(0, 0, 1.3, w + 0.1, d + 0.1, 0.09, CYAN)
    return parts + panes.done()


def uptown(full=True):
    """Deco skyscraper beside the round tower, sharing one plaza."""
    parts = plaza(10.5, full)
    parts += place(deco(full), x=-4.2, y=2.6, z=1.1)
    parts += place(drum_tower(full), x=5.3, y=-2.6, z=1.1, s=0.92)
    parts += planter((-6.8, -6.9, 1.2), 1.0, 5, full) + planter((-3.4, -7.9, 1.2), 0.8, 6, full)
    return parts


def portal(full=True):
    """Ring tower and twisting tower joined by a lit footbridge."""
    parts = plaza(10.5, full, MAGENTA)
    parts += place(ring_tower(full), x=3.6, y=-2.2, z=1.1, rz=6)
    parts += place(twist_tower(full), x=-5.0, y=3.6, z=1.1)
    bridge = [block(4.4, 1.5, 0.35, (0, 0, 0), 0xbfd0ff, 'satin', 0.1 if full else 0), block(4.4, 1.3, 1.2, (0, 0, 0.75), 0x2b4bb5, 'lacquer', 0.1 if full else 0)]
    bridge.append(lamp(block(4.0, 1.36, 0.4, (0, 0, 0.85), 0, bevel=0), 0xffe2a8, 0.42))
    parts += place(bridge, x=-1.5, y=1.2, z=11.8, rz=-28)
    parts += planter((-6.9, -6.6, 1.2), 1.0, 8, full) + planter((-4.1, -7.6, 1.2), 0.8, 9, full)
    return parts


def letters(body, size, hue, at, depth=0.3, power=0.95, full=True):
    """Extruded neon lettering facing the player, with a dark backing."""
    obj = k.text(body, size, depth, 0.0, FONT)
    # Curves come out very dense. Dissolve keeps the outline with few points.
    obj = k.modify(obj, 'DECIMATE', decimate_type='DISSOLVE', angle_limit=math.radians(15 if full else 26))
    return lamp(k.move(obj, *at), hue, power)


def arcade(full=True):
    """Games hall with a tall blade sign, marquee bulbs and a rooftop star."""
    parts, panes = plaza(7.5, full, AMBER), Panes(31, 0.5)
    parts.append(block(11.4, 9.4, 8.4, (0, 0.8, 5.2), facade(0x4a1f8c, 0x8a45d8, 9), 'satin', 0.4 if full else 0, 3))
    parts.append(block(11.9, 9.9, 0.5, (0, 0.8, 9.4), 0xffb02e, 'lacquer', 0.14 if full else 0))
    panes.wall((-5.4, -3.9, 5.2), (1, 0, 0), 10.8, 3.6, 7 if full else 4, 2)
    panes.wall((5.7, -3.3, 2.0), (0, 1, 0), 8.2, 6.8, 5 if full else 3, 4 if full else 2)
    panes.wall((-5.7, 4.9, 2.0), (0, -1, 0), 8.2, 6.8, 5 if full else 3, 4 if full else 2)
    # Marquee.
    parts.append(block(9.6, 2.2, 1.1, (0, -4.6, 4.4), 0xff2f6a, 'lacquer', 0.2 if full else 0, 2))
    for i in range(12 if full else 6):
        x = -4.5 + 9.0 * i / ((12 if full else 6) - 1)
        parts.append(lamp(k.move(k.sphere(0.18, 5, 3) if full else k.sphere(0.22, 4, 2), x, -5.75, 4.4), 0xffe2a8, 0.9))
    parts.append(lamp(block(7.0, 0.1, 2.0, (0, -3.96, 2.4), 0, bevel=0), 0xff9cd2, 0.34))
    for x in (-3.6, -1.2, 1.2, 3.6):
        parts.append(block(0.2, 0.3, 2.1, (x, -4.0, 2.4), 0x2a1f78, 'satin', 0))
    # Blade sign: stacked letters, tube border, rounded plate.
    sign = [block(3.3, 1.0, 15.0, (0, 0, 0), 0x1a1250, 'lacquer', 0.45 if full else 0, 3)]
    sign.append(block(3.9, 0.7, 15.6, (0, 0.05, 0), 0xff2f6a, 'satin', 0.35 if full else 0, 3))
    for i, c in enumerate('ARCADE'):
        sign.append(letters(c, 2.9, CYAN if i % 2 else 0xfff0c8, (0, -0.55, 5.9 - 2.36 * i), 0.24, 0.9, full))
    for s in (-1, 1):
        for i in range(13 if full else 6):
            z = -7.1 + 14.2 * i / ((13 if full else 6) - 1)
            sign.append(lamp(k.move(k.sphere(0.16, 5, 3) if full else k.sphere(0.2, 4, 2), s * 1.72, -0.42, z), AMBER, 1.0))
    star = []
    for i in range(10):
        a, q = pi / 2 + pi * i / 5, 2.3 if i % 2 == 0 else 1.05
        star.append((cos(a) * q, sin(a) * q))
    sign.append(k.paint(k.move(k.prism(star, 0.7, 0.14 if full else 0, 2), z=9.6), 0xffc52e, 'lacquer'))
    sign.append(lamp(k.move(k.prism([(x * 0.62, z * 0.62) for x, z in star], 0.16, 0), 0, -0.4, 9.6), 0xffe2a8, 0.8))
    parts += place(sign, x=-3.0, y=-3.2, z=17.9)
    parts += [rod((-3.0 + s, 1.6, 9.4), (-3.0 + s, -2.6, 11.4), 0.14, 0x8a74ea, 'satin', 5) for s in (-1.1, 1.1)]
    for x, y, w in ((3.0, 2.6, 2.4), (0.4, 3.0, 1.6)):
        parts.append(block(w, 1.7, 1.2, (x, y, 10.2), 0x8a74ea, 'satin', 0.12 if full else 0))
    return parts + panes.done()


def donuts(full=True):
    """Chrome-trimmed diner under a giant doughnut sign."""
    parts, panes = plaza(7.5, full, MAGENTA), Panes(41, 0.95, (0xffd68a, 0xffe7b8))

    def pill(w, d, h, z, hue, finish='satin', bevel=0.3):
        pts = []
        for cx, a0 in ((w / 2 - d / 2, -pi / 2), (-w / 2 + d / 2, pi / 2)):
            n = 8 if full else 3
            pts += [(cx + cos(a0 + pi * i / n) * d / 2, sin(a0 + pi * i / n) * d / 2) for i in range(n + 1)]
        slab = k.prism(pts, h, bevel if full else 0, 2)
        return k.paint(k.move(slab, z=z + h / 2, rx=-90), hue, finish, 50)
    parts.append(pill(12.4, 7.4, 1.5, 1.1, 0xff2f8e, 'lacquer', 0.12))
    parts.append(pill(11.9, 6.9, 2.2, 2.6, 0x2a1660, 'satin', 0))
    parts.append(pill(12.8, 7.8, 1.0, 4.8, 0xbfeaff, 'lacquer', 0.3))
    parts.append(pill(10.4, 5.4, 0.7, 5.8, 0x7a55ea, 'satin', 0.2))
    panes.wall((-2.7, -3.46, 2.75), (1, 0, 0), 5.4, 1.9, 5 if full else 2, 1, fill=(0.86, 0.9))
    for s in (-1, 1):
        n = 5 if full else 2
        for i in range(n):
            a, b = (-pi / 2 + s * pi * (i + q) / n for q in ((0.08, 0.92) if s > 0 else (0.92, 0.08)))
            pts = [(s * 2.5 + cos(v) * 3.5, sin(v) * 3.5) for v in (a, b)]
            panes.quad([(*pts[0], 2.85), (*pts[1], 2.85), (*pts[1], 4.55), (*pts[0], 4.55)])
    for z, hue in ((2.62, CYAN), (4.84, MAGENTA)):
        loop = [(s * 2.5 + cos(a) * 3.98, sin(a) * 3.98, z) for s, a0 in ((1, -pi / 2), (-1, pi / 2)) for a in (a0 + pi * i / 8 for i in range(9))]
        for a, b in zip(loop, loop[1:] + loop[:1]):
            if full or hue == CYAN:
                parts.append(lamp(rod(a, b, 0.08, 0, sides=3), hue, 0.9))
    # The sign itself: iced ring, sprinkles in neon, and the word below it.
    R, q = 3.1, 1.25
    ring = [k.paint(k.move(k.torus(R, q, 32 if full else 14, 10 if full else 6), rx=90), lambda p, n: k.mix(0xc97a34, 0xf3bd70, 0.5 + 0.5 * n.z), 'satin')]

    def icing(u, v):
        a = u * tau
        t = v * 2 - 1
        reach = 1.25 + 0.16 * sin(6 * a) + 0.1 * sin(11 * a + 1)
        b = t * reach
        rr = q + (0.16 if abs(t) < 0.99 else 0.0)
        w = R + rr * sin(b)
        return cos(a) * w, -rr * cos(b), sin(a) * w
    front = outward(grid(icing, 44 if full else 18, 7 if full else 4, True))
    if sum(f.normal.y * f.area for f in front.data.polygons) > 0:
        front.data.flip_normals()
    ring.append(k.paint(front, lambda p, n: k.mix(0xd81f78, 0xff6ab4, 0.5 + 0.5 * n.z), 'lacquer', 80))
    rng = random.Random(6)
    for i in range(30 if full else 10):
        a, b = i * 2.4, rng.uniform(-0.9, 0.9)
        w = R + (q + 0.2) * sin(b)
        bar = k.move(k.box(0.62, 0.2, 0.2), ry=rng.random() * 180)
        ring.append(lamp(k.move(bar, cos(a) * w, -(q + 0.2) * cos(b), sin(a) * w), (CYAN, AMBER, 0xffffff, 0x7dff9a)[i % 4], 0.8))
    ring.append(lamp(k.move(k.torus(R + q + 0.35, 0.11, 48 if full else 18, 4 if full else 3), 0, 0.2, 0, rx=90), CYAN, 1.0))
    parts += place(ring, z=13.9, rz=0)
    for s in (-1, 1):
        parts.append(rod((s * 2.4, 0.3, 6.2), (s * 2.4, 0.3, 11.0), 0.2, 0xbfeaff, 'satin', 6 if full else 4))
    parts.append(block(8.2, 0.5, 2.0, (0, -0.4, 7.9), 0x1a1250, 'lacquer', 0.2 if full else 0, 2))
    parts.append(letters('DONUTS', 1.9, 0xffe2a8, (0, -0.78, 7.9), 0.2, 0.9, full))
    return parts + panes.done()


def needle(full=True):
    """Landmark tower: three flared legs, a saucer deck and a ringed mast."""
    parts, panes = plaza(7.0, full), Panes(51, 0.9, (0xffd68a, 0x63e4ff))
    seg = 32 if full else 12

    def leg(t):
        return 5.0 * (1 - t) ** 2.1 + 1.25 + 1.5 * step(0.8, 1, t)
    for i in range(3):
        a = tau * i / 3 + pi / 6
        pts = [(cos(a) * leg(t), sin(a) * leg(t), 1.0 + 33 * t) for t in (j / 8 for j in range(9))]
        parts.append(k.paint(k.tube(pts, lambda t: 0.72 - 0.3 * t, 8 if full else 4, 14 if full else 7), facade(0x4a35b0, 0xcdbcff, 34), 'satin'))
        glow = [(cos(a) * (leg(t) + 0.66 - 0.28 * t), sin(a) * (leg(t) + 0.66 - 0.28 * t), 1.0 + 33 * t) for t in (j / 8 for j in range(9))]
        parts.append(lamp(k.tube(glow, 0.09, 4, 10 if full else 7, caps=False), CYAN, 0.9))
    parts.append(k.paint(k.lathe([(0, 1), (1.2, 1), (0.85, 12), (0.8, 34), (0, 34)], 14 if full else 6), 0x3a2590, 'satin'))
    for t in (0.2, 0.42, 0.64):
        parts.append(k.paint(k.move(k.torus(leg(t) + 0.1, 0.2, seg // 2, 5 if full else 3), z=1 + 33 * t), 0xcdbcff, 'satin'))
    deck = [(0, 33), (2.0, 33.2), (5.6, 35.2), (7.3, 36.0), (7.5, 36.3), (7.3, 36.6), (6.2, 36.7), (6.0, 36.8), (5.8, 38.6), (6.5, 38.8), (6.6, 39.1), (6.3, 39.4),
            (4.2, 40.6), (2.2, 41.3), (1.3, 42.4), (0.9, 43.2), (0, 43.2)]
    parts.append(k.paint(k.lathe(deck, seg), lambda p, n: k.mix(0x5a3ac8, 0xe4d8ff, clamp((p.z - 33) / 7)), 'lacquer', 40))
    count = 22 if full else 10
    for j in range(count):
        a, b = tau * (j + 0.1) / count, tau * (j + 0.9) / count
        panes.quad([(cos(a) * 6.06, sin(a) * 6.06, 37.0), (cos(b) * 6.06, sin(b) * 6.06, 37.0), (cos(b) * 5.9, sin(b) * 5.9, 38.45), (cos(a) * 5.9, sin(a) * 5.9, 38.45)])
    parts.append(lamp(k.move(k.torus(7.52, 0.16, seg, 5 if full else 3), z=36.3), MAGENTA, 1.0))
    parts.append(k.paint(k.lathe([(0, 43), (0.6, 43), (0.34, 47), (0.16, 53), (0, 53)], 10 if full else 5), 0xe4d8ff, 'satin'))
    for z, q in ((45.0, 1.5), (47.0, 1.1), (49.0, 0.75)):
        parts.append(lamp(k.move(k.torus(q, 0.1, seg // 2, 4 if full else 3), z=z), CYAN, 0.95))
    parts.append(lamp(k.move(k.sphere(0.5, 10 if full else 5, 7 if full else 3), 0, 0, 53.3), AMBER, 1.0))
    parts += planter((-4.9, -4.7, 1.2), 0.9, 14, full) + planter((4.8, -5.0, 1.2), 0.9, 15, full)
    return parts + panes.done()


def crystal(full=True):
    """Beacon: a cluster of cut crystals over a ringed pedestal."""
    seg = 24 if full else 10
    parts = [k.paint(k.lathe([(0, -0.8), (2.9, -0.8), (3.0, 0.3), (2.8, 0.55), (2.2, 0.62), (2.0, 1.2), (1.6, 1.4), (0, 1.4)], seg), facade(0x2a1f78, 0x6f55d8, 1.6), 'satin', 35)]
    parts.append(lamp(k.move(k.torus(2.92, 0.09, seg, 4 if full else 3), z=0.34), CYAN, 0.9))
    parts.append(lamp(k.move(k.torus(1.82, 0.08, seg, 4 if full else 3), z=1.36), MAGENTA, 0.9))
    for i in range(6 if full else 0):
        a = tau * i / 6
        parts.append(k.move(block(0.5, 0.9, 0.7, (0, -2.45, 0.72), 0x9a7df5, 'satin', 0.1), rz=math.degrees(a)))
    for x, y, r, h, lean, hue, edge in ((0, 0.2, 1.15, 8.2, (0, 0), 0x0aa6d8, 0x8dfcff), (-1.0, -0.4, 0.7, 4.9, (4, -14), 0xc4187e, 0xffa4e0),
                                        (1.05, -0.3, 0.62, 4.2, (6, 16), 0x6a35e0, 0xcdb4ff)):
        gem = k.lathe([(0, 0), (r * 0.7, 0), (r, h * 0.24), (r * 0.86, h * 0.72), (0, h)], 6)
        gem = k.bevelled(gem, 0.07, 1, 12) if full else gem
        k.paint(gem, lambda p, n, hue=hue, edge=edge, h=h: k.mix(hue, edge, clamp(0.12 + 0.55 * p.z / h + 0.42 * n.x)) * 0.5, 'glow', 12)
        parts.append(k.move(gem, x, y, 1.3, rx=lean[0], ry=lean[1]))
    return parts


# Piece name -> (builder, bake options). Builders take full=True or False and
# return parts, or (parts, ghosts) when unseen palms should cast shade.
BEACH = {
    'Palm': (palm, dict(reach=1.6, sun=0.25)),
    'Cove': (cove, dict(reach=3.2)),
    'Atoll': (atoll, dict(reach=3.0)),
    'Cliffs': (cliffs, dict(reach=5.0)),
    'Arch': (arch, dict(reach=5.0)),
    'Light': (lighthouse_head, dict(reach=3.5)),
    'Pier': (wheel_base, dict(reach=3.0)),
    'Rim': (wheel_rim, dict(reach=1.2, sun=0, rays=14)),
    'Cabin': (cabin, dict(reach=1.2, sun=0, rays=14)),
    'Boat': (sailboat, dict(reach=1.6, sun=0.3)),
    'Dolphin': (dolphin, dict(reach=1.0, sun=0, ao=0.4)),
}
CANDY = {
    'Gateau': (gateau, dict(reach=1.8)),
    'Lollies': (lollies, dict(reach=2.0)),
    'Cones': (cones, dict(reach=1.8)),
    'Donut': (donut, dict(reach=2.0)),
    'Gumdrops': (gumdrops, dict(reach=3.0)),
}
CITY = {
    'Uptown': (uptown, dict(reach=3.0, sun=0.2, ao=0.7)),
    'Portal': (portal, dict(reach=3.0, sun=0.2, ao=0.7)),
    'Arcade': (arcade, dict(reach=2.4, sun=0.2, ao=0.7)),
    'Donuts': (donuts, dict(reach=2.0, sun=0.2, ao=0.7)),
    'Needle': (needle, dict(reach=3.0, sun=0.2, ao=0.7)),
    'Crystal': (crystal, dict(reach=1.5, sun=0.2, ao=0.7)),
}
WORLDS = {'beach': BEACH, 'candy': CANDY, 'city': CITY}


def build(world, names):
    """Bake each piece and its far twin. Far solids fold into one satin draw."""
    models = {}
    for name in names:
        make, options = WORLDS[world][name]
        for full in (True, False):
            made = make(full)
            parts, unseen = made if isinstance(made, tuple) else (made, [])
            bake(parts, unseen, **{**options, **({} if full else {'rays': 12})})
            for p in parts:
                if not full and p.data.materials[0].name not in ('glow', 'satin'):
                    refinish(p, 'satin')
            tris = sum(len(f.vertices) - 2 for p in parts for f in p.data.polygons)
            title = name if full else name + '_far'
            print(f'  {title:14} {tris:6} tris  {sorted({p.data.materials[0].name for p in parts})}')
            for p in parts:
                # Glow ignores light, so hard edges there only cost vertices.
                if p.data.materials[0].name == 'glow':
                    k.smooth(p, 180)
            models[title] = park(parts)
    for obj in (o for parts in models.values() for o in parts):
        bpy.context.scene.collection.objects.link(obj)
    return models


def park(parts):
    """Join by finish and clear the scene. Blender slows down with every object in it."""
    groups = {}
    for p in parts:
        groups.setdefault(p.data.materials[0].name, []).append(p)
    done = [k.join(group) if len(group) > 1 else group[0] for group in groups.values()]
    for obj in done:
        bpy.context.scene.collection.objects.unlink(obj)
    for obj in list(bpy.context.scene.collection.objects):
        bpy.data.objects.remove(obj)
    return done


def main():
    """`beach` builds a world. `beach:Cove,Palm` writes only those to try-Cove.glb."""
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else list(WORLDS)
    for arg in args:
        world, _, some = arg.partition(':')
        names = some.split(',') if some else list(WORLDS[world])
        k.reset()
        k.export(f'public/arcade/land/{"try-" + names[0] if some else world}.glb', build(world, names))


if __name__ == '__main__':
    main()
