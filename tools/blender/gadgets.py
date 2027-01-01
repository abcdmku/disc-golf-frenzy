"""The six stunt gadgets: bomb, trampoline, rocket, magnet, mystery box, balloon.

Every model fits a pickup radius of 1 around the origin and faces -Y. Each is
built twice: a near version and a light "Far" version for distance and low
quality. Moving pieces (fuse spark, jet flame, magnet arc, trampoline bed) are
separate models so src/arcade-gadgets.js can animate them.
"""

import math
import os
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, os.path.dirname(__file__))
import kit as k

TAU = math.tau
# The game's own display face, licensed under the SIL Open Font License.
FONT = os.path.join(k.ROOT, 'node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff')

BRASS = 0xFFB838
STEEL = 0xE9EEF6
INK = 0x1B1440


# ---------------------------------------------------------------- shape tools

def spline(points, n, closed=False):
    """Catmull-Rom samples through points of any dimension."""
    pts = [Vector(p) for p in points]
    spans = len(pts) if closed else len(pts) - 1
    out = []
    for i in range(n if closed else n + 1):
        t = i / n * spans
        j = min(int(t), spans - 1)
        t -= j
        at = (lambda q: pts[q % len(pts)]) if closed else (lambda q: pts[max(0, min(len(pts) - 1, q))])
        a, b, c, d = at(j - 1), at(j), at(j + 1), at(j + 2)
        out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return out


def sheet(rows, closed, outward, name='sheet', caps=False):
    """Quads through rows of points, turned so the first face looks outward."""
    bm = bmesh.new()
    grid = [[bm.verts.new(p) for p in row] for row in rows]
    for a, b in zip(grid, grid[1:]):
        for i in range(len(a) if closed else len(a) - 1):
            j = (i + 1) % len(a)
            bm.faces.new((a[i], a[j], b[j], b[i]))
    if caps:
        bm.faces.new(reversed(grid[0]))
        bm.faces.new(grid[-1])
    bm.normal_update()
    bm.faces.ensure_lookup_table()
    across = len(rows[0]) if closed else len(rows[0]) - 1
    middle = bm.faces[(len(grid) // 2 - 1) * across + (0 if closed else across // 2)]
    if middle.normal.dot(outward(middle.calc_center_median())) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
    return k._from_bm(name, bm)


def sweep(points, section, name='sweep', caps=True):
    """Carry a cross section (list of (x, y), or a function of 0..1) along points."""
    pts = [Vector(p) for p in points]
    rows = []
    tangent = (pts[1] - pts[0]).normalized()
    side = tangent.orthogonal().normalized()
    for i, p in enumerate(pts):
        ahead = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        side = tangent.rotation_difference(ahead) @ side
        tangent = ahead
        up = tangent.cross(side)
        shape = section(i / (len(pts) - 1)) if callable(section) else section
        rows.append([p + side * x + up * y for x, y in shape])
    centre = lambda c: c - min(pts, key=lambda p: (p - c).length)
    return sheet(rows, True, centre, name, caps)


def circle(r, sides):
    return [(r * math.cos(TAU * i / sides), r * math.sin(TAU * i / sides)) for i in range(sides)]


def pillow(f, u, v, nu, nv, lip, drop, closed=False, name='panel'):
    """A panel lifted off surface f(u, v, height) whose edges roll down by drop.

    With closed=True the panel wraps all the way round in v, like a cuff.
    """
    def axis(a, b, n, pad):
        flat = [(a + pad + (b - a - 2 * pad) * i / n, 0) for i in range(n + 1)]
        return [(a, 1), (a + pad * 0.3, 0.32), *flat, (b - pad * 0.3, 0.32), (b, 1)]

    us = axis(*u, nu, lip[0])
    vs = [(v[0] + (v[1] - v[0]) * i / nv, 0) for i in range(nv)] if closed else axis(*v, nv, lip[1])
    rows = [[Vector(f(a, b, -drop * max(ha, hb))) for b, hb in vs] for a, ha in us]
    ma, mb = us[len(us) // 2][0], vs[0 if closed else len(vs) // 2][0]
    way = Vector(f(ma, mb, 0.1)) - Vector(f(ma, mb, 0))
    return sheet(rows, closed, lambda c: way, name)


def coil(radius, wire, length, turns, steps, sides):
    """A spring standing on Z = 0 with flattened ends."""
    n = int(turns * steps)
    points = []
    for i in range(n + 1):
        t = i / n
        a = TAU * turns * t
        rise = min(1, max(0, (t - 0.08) / 0.84))
        points.append((radius * math.cos(a), radius * math.sin(a), wire + rise * (length - 2 * wire)))
    return sweep(points, circle(wire, sides), 'coil')


def rivet(r, sides=8, hexagon=False):
    """Domed stud, or a bevelled hexagon bolt, sitting on Z = 0."""
    if hexagon:
        return k.lathe([(r, -r * 0.4), (r, r * 0.45), (r * 0.82, r * 0.68), (0, r * 0.72)], 6, 'bolt')
    return k.lathe([(r, -r * 0.3), (r * 0.92, r * 0.28), (r * 0.55, r * 0.62), (0, r * 0.72)], sides, 'rivet')


def seat(obj, at, normal):
    """Stand an object's Z axis along normal at a point."""
    turn = Vector(normal).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    obj.data.transform(Matrix.Translation(at) @ turn)
    return obj


def glyph(body, height, depth, bevel, detail):
    """A centred letter facing -Y in the game's display face."""
    curve = bpy.data.curves.new('glyph', 'FONT')
    curve.body = body
    curve.font = bpy.data.fonts.load(FONT, check_existing=True)
    curve.extrude = depth / 2
    curve.bevel_depth = bevel
    curve.offset = -bevel
    curve.bevel_resolution = 1 if detail > 2 else 0
    curve.resolution_u = detail
    obj = k._bake(k._add('glyph', curve))
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    # It sits against a panel, so nobody sees the back half.
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.calc_center_median().z < -1e-4], context='FACES')
    bm.to_mesh(obj.data)
    bm.free()
    lo = [min(v.co[i] for v in obj.data.vertices) for i in range(3)]
    hi = [max(v.co[i] for v in obj.data.vertices) for i in range(3)]
    s = height / (hi[1] - lo[1])
    k.move(obj, *(-(a + b) / 2 for a, b in zip(lo, hi)))
    k.move(obj, s=(s, s, 1))
    return k.move(obj, rx=90)


def fade(low, high, z0, z1):
    """Vertical paint gradient."""
    return lambda p, n: k.mix(low, high, (p.z - z0) / (z1 - z0))


def ember(r, g, b):
    """Linear colour for glow parts. The finish doubles it, and peaks past about
    0.55 bleach toward white, so keep saturated flames at or under that."""
    return lambda p, n: Vector((r, g, b))


# ----------------------------------------------------------------------- bomb

COLLAR = dict(ry=-15)


def skull(near):
    ivory = lambda p, n: k.mix(0xE2B98C, 0xFFF9EA, 0.35 + p.z * 1.1 - n.z * -0.35)
    # Near-black metal reflects almost nothing, which is what a hollow needs.
    dark = 0x1A0820
    seg, ring = (28, 18) if near else (12, 8)
    head = [
        k.move(k.sphere(1, seg, ring), 0, -0.64, 0.1, s=(0.325, 0.215, 0.262)),
        k.move(k.sphere(1, 20, 12), 0.19, -0.675, -0.055, s=(0.115, 0.12, 0.085)),
        k.move(k.sphere(1, 20, 12), -0.19, -0.675, -0.055, s=(0.115, 0.12, 0.085)),
        k.move(k.bevelled(k.box(0.31, 0.26, 0.19), 0.05, 2), 0, -0.665, -0.13),
    ]
    head = k.modify(k.join(head, 'skull'), 'REMESH', mode='VOXEL', voxel_size=0.016)
    head = k.modify(head, 'SMOOTH', factor=0.6, iterations=9)
    head = k.decimated(head, (1240 if near else 190) / sum(len(f.vertices) - 2 for f in head.data.polygons))
    for s in (1, -1):
        eye = k.move(k.sphere(1, 20 if near else 10, 12 if near else 6), s=(0.116, 0.13, 0.13))
        head = k.cut(head, k.move(eye, 0.14 * s, -0.84, 0.045, ry=12 * s))
    parts = [k.paint(head, ivory, 'satin', 44)]
    for s in (1, -1):
        eye = k.move(k.sphere(1, 14 if near else 8, 8 if near else 5), s=(0.112, 0.055, 0.126))
        parts.append(k.paint(k.move(eye, 0.14 * s, -0.715, 0.045, ry=12 * s), dark, 'metal'))
    nose = k.prism([(-0.042, -0.035), (-0.02, -0.045), (0, -0.03), (0.02, -0.045), (0.042, -0.035), (0, 0.045)],
                   0.08, 0.008 if near else 0, 1)
    parts.append(k.paint(k.move(nose, 0, -0.845, -0.085), dark, 'metal'))
    for x in (-0.1125, -0.0375, 0.0375, 0.1125):
        tooth = k.box(0.068, 0.13, 0.13)
        if near:
            tooth = k.bevelled(tooth, 0.022, 2)
        parts.append(k.paint(k.move(tooth, x, -0.72 + abs(x) * 0.2, -0.27), ivory, 'satin'))
    return parts


def bomb(near):
    R = 0.84
    seg = 52 if near else 26
    parts = []
    # The shell is spun around the front axis, so the emblem's socket is part
    # of the same clean surface.
    profile = [(0.43, 0.56), (0.445, 0.6), (0.45, 0.66), (0.47, R * math.cos(math.asin(0.47 / R)))]
    angles = [37, 42, 49, 57, 65, 73, 81, 87.6] if near else [44, 62, 78, 90]
    profile += [(R * math.sin(math.radians(a)), R * math.cos(math.radians(a))) for a in angles]
    if near:
        # A pressed seam where the two halves of the casing meet.
        profile += [(R - 0.018, 0.022), (R - 0.018, -0.022)]
        angles = [92.4, 99, 107, 116, 126, 137, 148, 159, 170]
    else:
        angles = [104, 124, 148]
    profile += [(R * math.sin(math.radians(a)), R * math.cos(math.radians(a))) for a in angles] + [(0, -R)]
    shell = k.move(k.lathe(profile, seg, 'shell'), rx=90)
    parts.append(k.paint(shell, lambda p, n: k.mix(0x06031A, 0x1B1446, 0.5 + p.z * 0.55), 'lacquer'))
    floor = k.lathe([(0.45, 0.58), (0.25, 0.602), (0, 0.61)], 28 if near else 16, 'floor')
    parts.append(k.paint(k.move(floor, rx=90), lambda p, n: k.mix(0xFF3D63, 0xA30F4C, Vector((p.x, p.z)).length / 0.45), 'lacquer'))
    if near:
        bezel = k.lathe([(0.425, 0.64), (0.428, 0.7), (0.45, 0.735), (0.49, 0.735), (0.525, 0.7), (0.53, 0.655), (0.5, 0.62)],
                        48, 'bezel', closed=True)
    else:
        bezel = k.lathe([(0.42, 0.66), (0.455, 0.74), (0.53, 0.66)], 26, 'bezel')
    parts.append(k.paint(k.move(bezel, rx=90), BRASS, 'metal', 50))
    if near:
        for i in range(8):
            a = TAU * (i + 0.5) / 8
            parts.append(k.paint(seat(rivet(0.026), (0.472 * math.cos(a), -0.735, 0.472 * math.sin(a)), (0, -1, 0)), 0xFFF0C0, 'metal'))
    parts += skull(near)

    if near:
        collar = [(0.3, 0.74), (0.345, 0.77), (0.35, 0.815), (0.325, 0.845), (0.25, 0.86), (0.232, 0.88), (0.228, 0.965),
                  (0.25, 0.985), (0.262, 1.01), (0.25, 1.04), (0.225, 1.05), (0.15, 1.05), (0.125, 1.035), (0.11, 0.98), (0, 0.97)]
    else:
        collar = [(0.345, 0.76), (0.33, 0.845), (0.235, 0.87), (0.255, 1.04), (0, 1.03)]
    top = [k.paint(k.lathe(collar, 32 if near else 12, 'collar'), BRASS, 'metal', 45)]
    if near:
        for i in range(8):
            a = TAU * i / 8
            top.append(k.paint(k.move(rivet(0.03, hexagon=True), 0.292 * math.cos(a), 0.292 * math.sin(a), 0.855), 0xFFF0C0, 'metal'))

    # Fuse: three cords twisted together, one of them a red tracer.
    path = spline([(0, 0, 0.95), (0, 0, 1.12), (-0.05, 0, 1.28), (-0.17, 0, 1.38), (-0.32, 0, 1.38)], 30)
    if near:
        for j, color in enumerate((0xFFE9BF, 0xE8BE86, 0xFF4A4A)):
            cord = []
            for i, p in enumerate(path):
                ahead = (path[min(i + 1, 30)] - path[max(i - 1, 0)]).normalized()
                side = Vector((0, 1, 0))
                a = TAU * (j / 3 + 3.4 * i / 30)
                cord.append(p + (side * math.cos(a) + ahead.cross(side) * math.sin(a)) * 0.037)
            cord = sweep(cord, circle(0.042, 5), 'cord')
            top.append(k.paint(cord, lambda p, n, c=color: k.mix(c, 0x2A1420, (-p.x - 0.235) * 14), 'matte', 100))
    else:
        cord = sweep(path[::5], circle(0.072, 5), 'cord')
        top.append(k.paint(cord, lambda p, n: k.mix(0xFFDDA8, 0x2A1420, (-p.x - 0.235) * 14), 'matte', 100))
    tip = k.move(k.sphere(0.07, 12 if near else 6, 8 if near else 4), -0.325, 0, 1.38)
    top.append(k.paint(tip, ember(0.55, 0.12, 0.01), 'glow'))
    parts += [k.move(p, **COLLAR) for p in top]
    tilt = Matrix.Rotation(math.radians(COLLAR['ry']), 3, 'Y')
    spot = tilt @ Vector((-0.36, 0, 1.385))
    print(f'fuse tip for the game: {spot.x:.3f}, {spot.z:.3f}')
    return k.occlude(parts, 0.55, 0.45)


def spark():
    """Starburst at the lit end of the fuse."""
    parts = [k.paint(k.sphere(0.1, 12, 8), ember(0.9, 0.66, 0.22), 'glow')]
    for i in range(14):
        z = 1 - 2 * (i + 0.5) / 14
        a = i * 2.39996
        flat = math.sqrt(1 - z * z)
        long = 0.3 if i % 2 else 0.2
        ray = k.lathe([(0.046, 0.05), (0, long)], 5, 'ray')
        ray = k.paint(ray, lambda p, n, l=long: Vector((0.56, 0.36 - 0.28 * p.z / l, 0.02)), 'glow')
        parts.append(seat(ray, (0, 0, 0), (flat * math.cos(a), flat * math.sin(a), z)))
    return parts


# ----------------------------------------------------------------- trampoline

FOOT = -0.38


def trampoline(near):
    parts = []
    if near:
        base = [(0, -0.345), (0.6, -0.345), (0.66, -0.29), (0.72, -0.27), (0.84, -0.27), (0.885, -0.29),
                (0.905, -0.33), (0.905, FOOT)]
    else:
        base = [(0, -0.345), (0.62, -0.34), (0.69, -0.27), (0.86, -0.27), (0.905, FOOT)]
    parts.append(k.paint(k.lathe(base, 48 if near else 20, 'foot'), lambda p, n: k.mix(0x1A1150, 0x3F2A9C, (Vector((p.x, p.y)).length - 0.5) * 3), 'satin'))
    # Chunky legs: eight coil springs between the foot and the frame.
    for i in range(8 if near else 6):
        a = TAU * (i + 0.5) / (8 if near else 6)
        if near:
            leg = coil(0.082, 0.027, 0.27, 2.5, 9, 5)
        else:
            leg = k.lathe([(0.085, 0), (0.06, 0.08), (0.085, 0.14), (0.06, 0.2), (0.085, 0.27)], 5, 'leg')
        parts.append(k.paint(k.move(leg, 0.79 * math.cos(a), 0.79 * math.sin(a), -0.285, rz=math.degrees(a)), STEEL, 'metal', 100))
    frame = [(0.755, -0.05), (0.76, 0.05), (0.775, 0.06), (0.8, 0.055), (0.8, -0.03), (0.96, -0.03), (0.96, -0.062)] if near else [(0.755, 0.05), (0.755, -0.06), (0.96, -0.06)]
    parts.append(k.paint(k.lathe(frame, 48 if near else 20, 'frame', closed=near), BRASS, 'metal', 30))

    def rim(a, v, h):
        # A soft vinyl bolster, fuller on the outside.
        x, y = math.cos(v), math.sin(v)
        x, y = (math.copysign(abs(c) ** 0.72, c) for c in (x, y))
        r = 0.885 + (0.112 + h) * x
        return (r * math.cos(a), r * math.sin(a), 0.045 + (0.088 + h) * y)

    count = 12
    for i in range(count):
        a = TAU * i / count
        half = TAU / count / 2 - 0.004
        pad = pillow(rim, (a - half, a + half), (0, TAU), 3 if near else 1, 11 if near else 6, (0.05, 0), 0.026, closed=True, name='pad')
        tone = (0xFF1670, 0xB80E5C) if i % 2 else (0xF1ECF4, 0xB9A9D6)
        parts.append(k.paint(pad, lambda p, n, t=tone: k.mix(t[1], t[0], 0.45 + n.z * 0.6), 'satin', 75))
    return k.occlude(parts, 0.62, 0.4, floor=FOOT)


def bed(near):
    """Mat, hem, chevrons and the small springs. The game bends this on a hit."""
    parts = []
    z = 0.03
    if near:
        # Basket weave: every cell is one strand arching over its neighbour.
        cells = 13
        size = 1.14 / cells
        bm = bmesh.new()
        tones = []
        for i in range(cells):
            for j in range(cells):
                x, y = ((n + 0.5) * size - 0.57 for n in (i, j))
                if math.hypot(x, y) > 0.575:
                    continue
                over = (i + j) % 2
                tone = k.mix(0x241A80, 0x3E2FB4, over * 0.7 + 0.15 * ((i * 7 + j * 3) % 3))
                rows = []
                for t, h in ((-0.5, -0.002), (-0.22, 0.008), (0.22, 0.008), (0.5, -0.002)):
                    row = []
                    for w in (-0.47, 0.47):
                        dx, dy = (t, w) if over else (-w, t)
                        v = bm.verts.new((x + dx * size, y + dy * size, z + h))
                        tones.append(tone)
                        row.append(v)
                    rows.append(row)
                for a, b in zip(rows, rows[1:]):
                    bm.faces.new((a[0], b[0], b[1], a[1]))
        bm.normal_update()
        bmesh.ops.reverse_faces(bm, faces=[f for f in bm.faces if f.normal.z < 0])
        weave = k._from_bm('weave', bm)
        k.paint(weave, 0, 'satin', 60)
        for c, tone in zip(weave.data.color_attributes['Paint'].data, tones):
            c.color = (*tone, 1)
        parts.append(weave)
        parts.append(k.paint(k.lathe([(0.56, z - 0.006), (0, z - 0.006)], 24, 'backing'), 0x191060, 'satin'))
    else:
        mat = k.lathe([(0.6, z), (0.3, z + 0.004), (0, z + 0.004)], 20, 'mat')
        parts.append(k.paint(mat, 0x36279E, 'satin'))
    hem = [(0.535, z + 0.008), (0.545, z + 0.026), (0.565, z + 0.032), (0.605, z + 0.032), (0.625, z + 0.022), (0.63, z), (0.62, z - 0.02),
           (0.54, z - 0.02)] if near else [(0.54, z + 0.005), (0.57, z + 0.03), (0.63, z)]
    parts.append(k.paint(k.lathe(hem, 36 if near else 20, 'hem', closed=near), 0x2BE0C8, 'satin', 50))
    if near:
        for i in range(12):
            a = TAU * (i + 0.5) / 12
            s = k.move(coil(0.034, 0.014, 0.16, 2.5, 7, 4), ry=90)
            parts.append(k.paint(k.move(s, 0.618, 0, z + 0.004), STEEL, 'metal', 100))
            k.move(parts[-1], rz=math.degrees(a))
    # Two forward chevrons, stretched along the run so they survive the low
    # angle of the chase camera. A lit face sits in an orange frame.
    for shift in (0.03, -0.31):
        def arrow(grow, depth, bevel, lift):
            w, t, rise = 0.37 + grow, 0.2 + grow * 2.3, 0.26
            y = shift - grow * 1.15
            outline = [(-w, y), (0, y + rise), (w, y), (w, y + t), (0, y + rise + t), (-w, y + t)]
            shape = k.prism([(x, q) for x, q in outline], depth, bevel if near else 0, 2)
            # Lay the XZ outline flat with its point toward the horizon.
            return k.move(shape, 0, 0, z + lift, rx=-90, s=(1, 1, 1))
        frame = arrow(0.0, 0.05, 0.012, 0.018)
        parts.append(k.paint(frame, 0xFF8A00, 'satin'))
        face = arrow(-0.035, 0.05, 0.006, 0.026)
        parts.append(k.paint(face, ember(0.56, 0.38, 0.0), 'glow'))
    return k.occlude(parts, 0.45, 0.25)


# --------------------------------------------------------------------- rocket

HULL = [(-0.5, 0.25), (-0.36, 0.335), (-0.16, 0.4), (0.06, 0.418), (0.26, 0.385), (0.44, 0.315)]


def hull(z):
    pts = [Vector(p) for p in HULL]
    for i in range(len(pts) - 1):
        if z <= pts[i + 1].x or i == len(pts) - 2:
            a, b, c, d = pts[max(0, i - 1)], pts[i], pts[i + 1], pts[min(len(pts) - 1, i + 2)]
            t = (z - b.x) / (c.x - b.x)
            return 0.5 * (2 * b.y + (c.y - a.y) * t + (2 * a.y - 5 * b.y + 4 * c.y - d.y) * t * t
                          + (3 * b.y - a.y - 3 * c.y + d.y) * t ** 3)


def rocket(near):
    parts = []
    skin = lambda z, a, h: ((hull(z) + h) * math.cos(a), (hull(z) + h) * math.sin(a), z)
    white = lambda p, n: k.mix(0x9FB4DA, 0xE2DFE0, 0.75 + p.z * 0.9)
    if near:
        core = [(hull(-0.5 + 0.94 * i / 7) - 0.02, -0.5 + 0.94 * i / 7) for i in range(8)]
        parts.append(k.paint(k.lathe(core, 24, 'core'), 0x3D3A78, 'satin'))
        for z0, z1, n in ((-0.5, -0.235, 2), (-0.145, 0.43, 5)):
            for i in range(6):
                a = -math.pi / 2 + TAU * i / 6
                half = TAU / 12 - 0.012
                panel = pillow(skin, (z0 + 0.006, z1 - 0.006), (a - half, a + half), n, 5, (0.022, 0.05), 0.02)
                parts.append(k.paint(panel, white, 'lacquer', 60))
    else:
        body = [(hull(z), z) for z in (-0.5, -0.36, -0.16, 0.06, 0.26, 0.44)]
        parts.append(k.paint(k.lathe(body, 14, 'body'), white, 'lacquer'))
    # Blue waistband.
    band = [(0.37, -0.24), (0.4, -0.24), (0.41, -0.225), (0.424, -0.155), (0.418, -0.14), (0.38, -0.14)]
    parts.append(k.paint(k.lathe(band if near else band[1:5:2] + [(0.43, -0.14)], 42 if near else 14, 'band'), 0x1F7BFF, 'lacquer'))
    # Nose, brass joint and a round tip.
    nose = spline([(0.322, 0.455), (0.3, 0.55), (0.245, 0.68), (0.165, 0.8), (0.07, 0.895)], 12 if near else 4)
    nose = [(0.27, 0.44), (0.312, 0.44)] + [(p.x, p.y) for p in nose] + [(0, 0.915)]
    parts.append(k.paint(k.lathe(nose, 42 if near else 14, 'nose'), fade(0xC8082C, 0xF2203A, 0.44, 0.9), 'lacquer', 50))
    joint = [(0.3, 0.412), (0.338, 0.415), (0.35, 0.428), (0.35, 0.452), (0.338, 0.465), (0.3, 0.468)] if near else [(0.33, 0.41), (0.35, 0.44), (0.32, 0.47)]
    parts.append(k.paint(k.lathe(joint, 42 if near else 14, 'joint'), BRASS, 'metal'))
    parts.append(k.paint(k.move(k.sphere(0.062, 16 if near else 7, 10 if near else 5), 0, 0, 0.945), BRASS, 'metal'))

    # Porthole.
    y = -hull(0.13)
    if near:
        ring = k.lathe([(0.165, -0.05), (0.17, 0.03), (0.185, 0.048), (0.212, 0.048), (0.234, 0.026), (0.24, -0.07)], 36, 'ring')
        parts.append(k.paint(k.move(ring, 0, y, 0.13, rx=90), BRASS, 'metal'))
        for i in range(8):
            a = TAU * (i + 0.5) / 8
            parts.append(k.paint(seat(rivet(0.014, 6), (0.199 * math.cos(a), y - 0.048, 0.13 + 0.199 * math.sin(a)), (0, -1, 0)), 0xFFF3CC, 'metal'))
        dome = k.lathe([(0.172, 0.02), (0.15, 0.056), (0.108, 0.088), (0.054, 0.106), (0, 0.112)], 28, 'dome')
        parts.append(k.paint(k.move(dome, 0, y, 0.13, rx=90), 0xC9F4FF, 'glass'))
    else:
        ring = k.lathe([(0.17, 0.03), (0.2, 0.05), (0.24, -0.06)], 14, 'ring')
        parts.append(k.paint(k.move(ring, 0, y, 0.13, rx=90), BRASS, 'metal'))
    pane = k.lathe([(0.175, 0.006), (0.12, 0.014), (0.06, 0.017), (0, 0.017)], 28 if near else 12, 'pane')
    sky = lambda p, n: k.mix(0x0B5FD6, 0x5BE3FF, 0.5 + (p.z - 0.13) * 3 - p.x * 2)
    parts.append(k.paint(k.move(pane, 0, y, 0.13, rx=90), sky, 'lacquer'))

    # Three fat fins, one of them facing the player.
    outline = [(0.2, 0.02), (0.37, -0.02), (0.52, -0.15), (0.66, -0.37), (0.735, -0.6), (0.72, -0.8), (0.63, -0.815), (0.53, -0.68),
               (0.4, -0.57), (0.22, -0.48)]
    for turn in (-90, 30, 150):
        edge = [(p.x, p.y) for p in spline(outline, 22, True)] if near else outline[1::2] + [outline[-1]]
        fin = k.prism(edge, 0.13, 0.042 if near else 0, 2)
        parts.append(k.paint(k.move(fin, rz=turn), fade(0xB80628, 0xF01F3A, -0.8, 0), 'lacquer', 42))
        if near:
            inner = spline([(0.43, -0.17), (0.55, -0.3), (0.635, -0.5), (0.655, -0.68), (0.57, -0.62), (0.45, -0.49)], 14, True)
            badge = k.prism([(p.x, p.y) for p in inner], 0.15, 0.012, 2)
            parts.append(k.paint(k.move(badge, rz=turn), 0xFFC62B, 'lacquer', 42))
    if near:
        bell = [(0.255, -0.475), (0.262, -0.5), (0.25, -0.525), (0.17, -0.54), (0.155, -0.56), (0.17, -0.6), (0.215, -0.67), (0.25, -0.7), (0.258, -0.725),
                (0.245, -0.74), (0.225, -0.73), (0.15, -0.63), (0, -0.6)]
    else:
        bell = [(0.255, -0.48), (0.16, -0.55), (0.255, -0.72), (0, -0.6)]
    parts.append(k.paint(k.lathe(bell, 28 if near else 12, 'bell'), 0xB9C4DA, 'metal', 45))
    return k.occlude(parts, 0.55, 0.4)


def flame():
    """Jet flame hanging from the origin, one unit long. Spin it to flicker."""
    def tongue(width, length, lobes, color):
        rows = []
        shape = spline([(0.55, 0), (0.95, 0.14), (1, 0.3), (0.72, 0.58), (0.32, 0.84), (0.02, 1)], 12)
        for p in shape:
            rows.append([
                Vector((math.cos(a), math.sin(a), 0)) * width * p.x * (1 + lobes * math.cos(4 * a + p.y * 4)) - Vector((0, 0, p.y * length))
                for a in (TAU * i / 20 for i in range(20))
            ])
        return k.paint(sheet(rows, True, lambda c: Vector((c.x, c.y, 0)), 'flame', caps=True), color, 'glow', 80)
    hot = lambda p, n: Vector((0.62, 0.46, 0.08)).lerp(Vector((0.52, 0.07, 0.004)), min(1, max(0, -p.z * 1.5 - 0.15)))
    return [tongue(0.19, 1, 0.1, hot)]


# --------------------------------------------------------------------- magnet

BEND = 0.56
HEART = -0.13


def magnet(near):
    parts = []
    bend = math.pi * BEND
    arm = 0.92

    def place(s):
        """Point and outward direction along the horseshoe, 0 at its base."""
        if abs(s) <= bend / 2:
            a = -math.pi / 2 + s / BEND
            out = Vector((math.cos(a), 0, math.sin(a)))
            return Vector((0, 0, HEART)) + out * BEND, out
        side = math.copysign(1, s)
        return Vector((side * BEND, 0, HEART + abs(s) - bend / 2)), Vector((side, 0, 0))

    def bar(s, v, h):
        p, out = place(s)
        x, y = (math.copysign(abs(c) ** 0.6, c) for c in (math.cos(v), math.sin(v)))
        return p + out * x * (0.215 + h) + Vector((0, 1, 0)) * y * (0.195 + h)

    sides = 20 if near else 8
    red = lambda p, n: k.mix(0xC40A3C, 0xFF2F4E, 0.55 + p.z * 0.5 + n.z * 0.25)
    top = bend / 2 + 0.43
    if near:
        joints = [-top, -bend / 2 + 0.02, -bend / 6, bend / 6, bend / 2 - 0.02, top]
        n = 16
        rows = [[bar((top + 0.14) * (2 * i / n - 1), TAU * j / 10, -0.024) for j in range(10)] for i in range(n + 1)]
        parts.append(k.paint(sheet(rows, True, lambda c: c - place(0)[0] if abs(c.x) < 0.1 else Vector((0, -1, 0)) * -c.y, 'core'), INK, 'satin', 80))
        for a, b in zip(joints, joints[1:]):
            parts.append(k.paint(pillow(bar, (a + 0.005, b - 0.005), (0, TAU), 7 if abs(a + b) < 1.9 else 3, sides, (0.03, 0), 0.026, closed=True), red, 'lacquer', 60))
    else:
        stops = [-top] + [bend * (i / 8 - 0.5) for i in range(9)] + [top]
        rows = [[bar(s, TAU * (j + 0.5) / sides, 0) for j in range(sides)] for s in stops]
        parts.append(k.paint(sheet(rows, True, lambda c: Vector((0, c.y, 0)), 'bar'), red, 'lacquer', 50))

    for side in (1, -1):
        # Copper windings, then a heavy steel pole cap with a rolled edge.
        if near:
            for i in range(2):
                s = top + 0.035 + i * 0.064
                rows = [[bar(side * (s + 0.033 * math.sin(t)), TAU * j / sides, 0.008 - 0.026 * math.cos(t)) for j in range(sides)]
                        for t in (TAU * q / 6 for q in range(7))]
                parts.append(k.paint(sheet(rows, True, lambda c, d=side: Vector((0, 0, 0)) + (c - Vector((d * BEND, 0, c.z))), 'winding'), 0xFF9A4A, 'metal', 70))
        start, end = top + (0.135 if near else 0.0), arm + bend / 2
        shape = [(0, -0.03), (0, 0.006), (0.014, 0.02), (0.05, 0.022), (0.3, 0.018), (0.345, 0.006), (0.37, -0.02), (0.38, -0.06), (0.38, -0.19)] if near \
            else [(0, 0.0), (0.02, 0.022), (0.46, 0.018), (0.5, -0.03), (0.5, -0.19)]
        scale = (end - start) / shape[-1][0]
        rows = [[bar(side * (start + t * scale), TAU * (j + (0 if near else 0.5)) / sides, h) for j in range(sides)] for t, h in shape]
        cap = sheet(rows, True, lambda c: Vector((0, c.y, 0)), 'pole')
        parts.append(k.paint(cap, lambda p, n: k.mix(0xA9B7D0, 0xFFFFFF, 0.5 + n.z * 0.5), 'metal', 40))
        if near:
            for y in (-1, 1):
                bolt = rivet(0.042, hexagon=True)
                parts.append(k.paint(seat(bolt, (side * BEND, y * 0.21, HEART + start - bend / 2 + 0.12), (0, y, 0)), BRASS, 'metal'))
    # Brass badge with a lightning bolt at the bend.
    zap = [(-0.02, 0.105), (0.065, 0.105), (0.03, 0.025), (0.08, 0.025), (-0.035, -0.115), (-0.005, -0.02), (-0.065, -0.02)]
    for y in (-1, 1) if near else (-1,):
        disc = k.lathe([(0.165, -0.03), (0.165, 0.022), (0.15, 0.04), (0.13, 0.04), (0.12, 0.022), (0, 0.022)] if near else [(0.165, 0), (0.15, 0.04), (0, 0.04)],
                       32 if near else 10, 'badge')
        at = HEART - BEND
        parts.append(k.paint(seat(disc, (0, y * 0.197, at), (0, y, 0)), BRASS, 'metal'))
        bolt = k.prism(zap, 0.06, 0.008 if near else 0, 2)
        parts.append(k.paint(k.move(bolt, 0, y * (0.225 if near else 0.24), at), 0xFFFFFF, 'lacquer'))
    return k.occlude(parts, 0.5, 0.4)


def arc(seed):
    """Two jagged sparks between the poles."""
    parts = []
    rng = k.random.Random(seed)
    for base, rise, width in ((0.56, 0.03, 0.04), (0.76, 0.17, 0.028)):
        n = 7
        points = []
        for i in range(n + 1):
            t = i / n
            kick = 0 if i in (0, n) else (1 if i % 2 else -1) * rng.uniform(0.045, 0.1)
            points.append((-0.35 + 0.7 * t, rng.uniform(-0.04, 0.04) * (0 < i < n), base + rise * math.sin(math.pi * t) + kick))
        parts.append(k.paint(sweep(points, lambda t, w=width: circle(w * (0.75 + 0.5 * math.sin(math.pi * t)), 5), 'arc'), ember(0.62, 0.5, 0.1), 'glow', 30))
    return parts


# ------------------------------------------------------------------------ box

def crate(near):
    parts = []
    S = 0.69
    beam = 0.155
    face = S - 0.07
    # Recessed panels with a soft pool of light in the middle.
    def violet(p, n):
        q = sorted((abs(p.x), abs(p.y), abs(p.z)))
        return k.mix(0xA24BFF, 0x4A12B4, (q[0] ** 2 + q[1] ** 2) ** 0.5 / 0.62)
    for turn in [dict(rz=90 * i) for i in range(4)] + [dict(rx=90), dict(rx=-90)]:
        n = 8 if near else 2
        half = S - beam + 0.03
        rows = [[Vector((-half + 2 * half * i / n, -face, -half + 2 * half * j / n)) for i in range(n + 1)] for j in range(n + 1)]
        panel = sheet(rows, False, lambda c: Vector((0, -1, 0)), 'panel')
        parts.append(k.paint(k.move(panel, **turn), violet, 'lacquer'))
        mark = k.move(glyph('?', 0.86, 0.05 if near else 0.06, 0.028 if near else 0, 3 if near else 2), 0, -face - 0.035, 0)
        parts.append(k.paint(k.move(mark, **turn), lambda p, n: k.mix(0xFFB300, 0xFFE94A, 0.5 + 0.5 * n.z + p.z * 0.4), 'lacquer', 50))
    # Candy frame.
    for axis in range(3):
        for a in (1, -1):
            for b in (1, -1):
                size = [beam, beam, beam]
                size[axis] = 2 * (S - beam) + 0.04
                at = [a * (S - beam / 2), b * (S - beam / 2)]
                at.insert(axis, 0)
                rail = k.box(*size)
                if near:
                    rail = k.bevelled(rail, 0.034, 2)
                parts.append(k.paint(k.move(rail, *at), lambda p, n: k.mix(0xF0107C, 0xFF4FB0, 0.5 + n.z * 0.45), 'lacquer'))
    # Brass corner castings with a bolt on each outer face.
    for x in (1, -1):
        for y in (1, -1):
            for z in (1, -1):
                size = beam + 0.075
                corner = k.box(size, size, size)
                corner = k.bevelled(corner, 0.055 if near else 0.06, 2 if near else 1)
                c = S - beam / 2 + 0.008
                parts.append(k.paint(k.move(corner, x * c, y * c, z * c), BRASS, 'metal'))
                if near:
                    for axis, s in enumerate((x, y, z)):
                        at = Vector((x * c, y * c, z * c))
                        at[axis] = s * (c + size / 2)
                        way = Vector((0, 0, 0))
                        way[axis] = s
                        parts.append(k.paint(seat(rivet(0.042, 8), at, way), 0xFFF2C4, 'metal'))
    return k.occlude(parts, 0.45, 0.3)


# -------------------------------------------------------------------- balloon

def balloon(near):
    parts = []
    shape = spline([(0, 1.0), (0.3, 0.95), (0.55, 0.775), (0.7, 0.5), (0.715, 0.24), (0.62, -0.03), (0.44, -0.27), (0.23, -0.45), (0.085, -0.545), (0.05, -0.57)],
                   26 if near else 11)
    shape[0].x = 0
    skin = [(max(0, p.x), p.y) for p in shape]
    # Sunny yellow stands out in all three zones, the pink one included.
    sunny = lambda p, n: k.mix(0xF07A00, 0xFFD21C, 0.5 + p.z * 0.55 - n.x * 0.12 - n.y * 0.08)
    parts.append(k.paint(k.lathe(skin, 44 if near else 18, 'skin'), sunny, 'lacquer', 60))

    def on(x, z):
        """Point and normal on the front of the skin."""
        for (r0, z0), (r1, z1) in zip(skin, skin[1:]):
            if z1 <= z <= z0:
                t = (z0 - z) / (z0 - z1)
                r = r0 + (r1 - r0) * t
                y = -math.sqrt(max(0, r * r - x * x))
                return Vector((x, y, z)), Vector((x / r * (z0 - z1), y / r * (z0 - z1), r1 - r0)).normalized()

    # Face: glossy eyes with a catchlight, rosy cheeks and a raised smile.
    for s in (1, -1):
        p, n = on(0.215 * s, 0.42)
        eye = k.move(k.sphere(1, 20 if near else 8, 12 if near else 5), s=(0.075, 0.125, 0.045))
        parts.append(k.paint(seat(eye, p, n), 0x260A38, 'lacquer'))
        glint = k.move(k.sphere(1, 12 if near else 6, 8 if near else 4), s=(0.028, 0.036, 0.016))
        parts.append(k.paint(seat(glint, p + n * 0.04 + Vector((-0.02, 0, 0.05)), n), 0xFFFFFF, 'lacquer'))
        p, n = on(0.375 * s, 0.235)
        cheek = k.move(k.sphere(1, 20 if near else 8, 8 if near else 4), s=(0.085, 0.058, 0.018))
        parts.append(k.paint(seat(cheek, p, n), 0xFF5A6E, 'satin'))
    grin = []
    for i in range(17 if near else 6):
        t = i / (16 if near else 5) * 2 - 1
        p, n = on(0.185 * t, 0.17 + 0.105 * t * t)
        grin.append(p + n * 0.004)
    parts.append(k.paint(sweep(grin, lambda t: circle(0.027 * (0.75 + 0.25 * math.sin(math.pi * t)), 8 if near else 4), 'grin'), 0x260A38, 'lacquer', 100))

    # Tied neck and flared lip.
    if near:
        neck = [(0.045, -0.53), (0.088, -0.548), (0.1, -0.572), (0.088, -0.596), (0.05, -0.61), (0.06, -0.64), (0.105, -0.69), (0.13, -0.715), (0.128, -0.735),
                (0.1, -0.73), (0.03, -0.66), (0, -0.65)]
    else:
        neck = [(0.09, -0.56), (0.05, -0.61), (0.13, -0.73), (0, -0.67)]
    parts.append(k.paint(k.lathe(neck, 22 if near else 8, 'neck'), 0xEE7200, 'lacquer', 50))
    parts.append(k.paint(k.move(k.torus(0.072, 0.024, 24 if near else 8, 8 if near else 4), 0, 0, -0.612), 0xFF2F86, 'satin', 60))
    # Gift-wrap ribbon, curling wider as it falls.
    steps = 54 if near else 18
    curl = []
    for i in range(steps + 1):
        t = i / steps
        a = TAU * 2.6 * t + 0.6
        r = 0.02 + 0.13 * min(1, t * 1.7) * (1 - 0.35 * t)
        curl.append(Vector((r * math.cos(a) + 0.05 * math.sin(3 * t), r * math.sin(a), -0.62 - 0.62 * t)))
    rows = []
    for i, p in enumerate(curl):
        out = Vector((p.x - 0.05 * math.sin(3 * i / steps), p.y, 0)).normalized()
        w = 0.042 * (1 if i < steps - 3 else 0.35 + 0.2 * (steps - i))
        up = Vector((0, 0, 1))
        rows.append([p + up * w + out * 0.007, p - up * w + out * 0.007, p - up * w - out * 0.007, p + up * w - out * 0.007])
    ribbon = sheet(rows, True, lambda c: Vector((c.x, c.y, 0)), 'ribbon', caps=True)
    parts.append(k.paint(ribbon, fade(0xD4126A, 0xFF4C9C, -1.25, -0.6), 'satin', 40))
    return k.occlude(parts, 0.45, 0.35)


# --------------------------------------------------------------------- export

k.reset()
models = {
    'Bomb': bomb(True), 'BombFar': bomb(False), 'Spark': spark(),
    'Trampoline': trampoline(True), 'TrampolineFar': trampoline(False), 'Bed': bed(True), 'BedFar': bed(False),
    'Rocket': rocket(True), 'RocketFar': rocket(False), 'Flame': flame(),
    'Magnet': magnet(True), 'MagnetFar': magnet(False), 'Arc': arc(3), 'ArcAlt': arc(11),
    'Box': crate(True), 'BoxFar': crate(False),
    'Balloon': balloon(True), 'BalloonFar': balloon(False),
}
for name, parts in models.items():
    count = sum(len(f.vertices) - 2 for p in parts for f in p.data.polygons)
    spots = [v.co for p in parts for v in p.data.vertices]
    reach = ' '.join(f'{min(s[i] for s in spots):.2f}..{max(s[i] for s in spots):.2f}' for i in (0, 2, 1))
    print(f'{name:14} {count:5} triangles  x/up/depth {reach}')
k.export('public/arcade/gadgets/stunts.glb', models)
