"""The stunt track: rails, distance sign, world gates, launch pad and deck grain.

Rails, signs and gates are modelled for the right side of the lane with the
deck at z = 0. The game turns them half a circle for the left side, so each
one has to look the same from both ends.
"""

import math
import os
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, os.path.dirname(__file__))
import kit as k

TAU = math.tau
# Tops in full sun gain about a quarter, so whites stay below the bloom.
CREAM = 0xe6d9c4
BRASS = 0xffc247
NAVY = 0x232a63
CORAL = 0xf2484f
TEAL = 0x0c9c9a


# Shape helpers -------------------------------------------------------------

def rounded(points, steps=3):
    """Outline from (x, z, radius) corners, each one filleted."""
    out = []
    for i, corner in enumerate(points):
        p = Vector(corner[:2])
        r = corner[2] if len(corner) > 2 else 0
        if not r:
            out.append(tuple(p))
            continue
        a = (Vector(points[i - 1][:2]) - p)
        b = (Vector(points[(i + 1) % len(points)][:2]) - p)
        half = a.angle(b) / 2
        reach = min(r / math.tan(half), a.length * 0.49, b.length * 0.49)
        a, b = p + a.normalized() * reach, p + b.normalized() * reach
        for s in range(steps + 1):
            t = s / steps
            out.append(tuple(a * (1 - t) ** 2 + p * 2 * t * (1 - t) + b * t * t))
    return out


def inset(outline, d):
    """Move every edge of a closed outline inward by d."""
    area = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(outline, outline[1:] + outline[:1]))
    side = 1 if area > 0 else -1
    out = []
    for i, p in enumerate(outline):
        p = Vector(p)
        a = (p - Vector(outline[i - 1])).normalized()
        b = (Vector(outline[(i + 1) % len(outline)]) - p).normalized()
        na, nb = Vector((-a.y, a.x)) * side, Vector((-b.y, b.x)) * side
        n = na + nb
        out.append(tuple(p + n * (d / max(0.3, 1 + na.dot(nb)))))
    return out


def loft(outline, rings, closed=False, warp=None, name='loft'):
    """Stack an XZ outline along Y. rings is [(y, inset), ...]."""
    bm = bmesh.new()
    rows = []
    for y, d in rings:
        row = inset(outline, d) if d else outline
        rows.append([bm.verts.new((*(warp(x, y, z) if warp else (x, y, z)),)) for x, z in row])
    n = len(outline)
    for a, b in list(zip(rows, rows[1:])) + ([(rows[-1], rows[0])] if closed else []):
        for i in range(n):
            bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    if not closed:
        bm.faces.new(rows[0])
        bm.faces.new(rows[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return k._from_bm(name, bm)


def beam(outline, start, end, edge=0.03, steps=1, rings=(), warp=None):
    """Solid bar along Y with softened ends."""
    nose = [(edge * (1 - math.cos(t)), edge * (1 - math.sin(t)))
            for t in (math.pi / 2 * i / steps for i in range(steps + 1))] if edge else [(0, 0)]
    stack = [(start + y, d) for y, d in nose] + [(y, 0) for y in rings] + [(end - y, d) for y, d in reversed(nose)]
    return loft(outline, stack, warp=warp)


def upright(outline, bottom, top, edge=0.03, steps=2):
    """Solid plate: an XY outline raised along Z."""
    return k.move(beam([(x, y) for x, y in outline], -top, -bottom, edge, steps), rx=-90)


def sector(inner, outer, start, end, segments):
    arc = [start + (end - start) * i / segments for i in range(segments + 1)]
    return [(outer * math.cos(a), outer * math.sin(a)) for a in arc] \
        + [(inner * math.cos(a), inner * math.sin(a)) for a in reversed(arc)]


def spiral(centres, radii, sides, twist, bands, finish='lacquer'):
    """Round candy bar along a path in the XZ plane. The grid itself spirals,
    so painted stripes have clean edges. bands is one colour per side."""
    bm_for = {c: (bmesh.new(), []) for c in bands}
    rows, normals, run = [], [], 0
    for i, c in enumerate(centres):
        c = Vector(c)
        ahead = Vector(centres[min(i + 1, len(centres) - 1)]) - Vector(centres[max(i - 1, 0)])
        t = ahead.normalized()
        side = Vector((0, 1, 0)).cross(t).normalized()
        if i:
            run += (c - Vector(centres[i - 1])).length
        slope = (radii[min(i + 1, len(radii) - 1)] - radii[max(i - 1, 0)]) / max(1e-4, ahead.length)
        row, out = [], []
        for j in range(sides):
            a = TAU * j / sides + run * twist
            n = side * math.cos(a) + Vector((0, 1, 0)) * math.sin(a)
            row.append(c + n * radii[i])
            out.append((n - t * slope).normalized())
        rows.append(row)
        normals.append(out)
    for r in range(len(rows) - 1):
        for j in range(sides):
            bm, owned = bm_for[bands[j]]
            quad = [(r, j), (r, (j + 1) % sides), (r + 1, (j + 1) % sides), (r + 1, j)]
            bm.faces.new([bm.verts.new(rows[a][b]) for a, b in quad])
            owned += [normals[a][b] for a, b in quad]
    done = []
    for color, (bm, owned) in bm_for.items():
        for v, n in zip(bm.verts, owned):
            v.normal = n
        bm.verts.index_update()
        mesh = bpy.data.meshes.new('spiral')
        bm.to_mesh(mesh)
        bm.free()
        # The caps close the ends, so only direct the outside faces.
        if mesh.polygons[0].normal.dot(owned[0]) < 0:
            mesh.flip_normals()
        obj = k.paint(k._add('spiral', mesh), color, finish)
        obj['normals'] = True
        obj.data.normals_split_custom_set_from_vertices(owned)
        done.append(obj)
    return done


def settle(parts):
    """Keep broad faces flat right up to their rounded edges."""
    return [p if p.get('normals') else k.modify(p, 'WEIGHTED_NORMAL', keep_sharp=True) for p in parts]


def grade(low, high, bottom, top):
    return lambda p, n: k.mix(low, high, (p.z - bottom) / (top - bottom))


# Rails ---------------------------------------------------------------------
# Each side is three 10 m lengths per 30 m section, with a clamp over every
# joint and one post in the middle. The distant version is a single length.

LENGTHS = [(-14.98, -5.02), (-4.98, 4.98), (5.02, 14.98)]


def lengths(near, outline, color, finish, edge=0.03, warp=None, rings=lambda a, b: (a + 0.5, b - 0.5)):
    if not near:
        return [k.paint(beam(outline, -15, 15, 0), color, finish)]
    return [k.paint(beam(outline, a, b, edge, 1, rings(a, b), warp), color, finish) for a, b in LENGTHS]


def clamps(near, outline, color, finish='metal', width=0.3):
    if not near:
        return []
    shape = inset(outline, -0.035)
    return [k.paint(beam(shape, y - width / 2, y + width / 2, 0.03, 1), color, finish) for y in (-5, 5, 14.82)]


def shelf(near, top, lip, skirt):
    """Narrow walkway outside the rail, with a lip and a skirt to the water."""
    s = 2 if near else 1
    return [
        k.paint(beam(rounded([(14.9, -0.25), (14.9, 0.03), (16.36, 0.03), (16.36, -0.25)], s), -15, 15, 0), top, 'satin'),
        k.paint(beam(rounded([(16.3, -0.3), (16.3, 0.1, 0.05), (16.62, 0.1, 0.07), (16.62, -0.3, 0.05)], s), -15, 15, 0), lip, 'satin'),
        k.paint(beam([(16.2, -1.9), (16.2, -0.25), (16.42, -0.25), (16.42, -1.9)], -15, 15, 0), skirt, 'satin'),
    ]


def beach_rail(near):
    s = 3 if near else 1
    kerb = rounded([(14.05, -0.1), (14.1, 0.5, 0.05), (14.98, 0.5, 0.05), (15.03, -0.1)], s)
    cap = rounded([(13.97, 0.45, 0.05), (13.97, 0.62, 0.08), (14.2, 0.76, 0.16), (14.88, 0.76, 0.16),
                   (15.11, 0.62, 0.08), (15.11, 0.45, 0.05)], s)
    parts = lengths(near, kerb, CREAM, 'satin')
    parts += lengths(near, cap, TEAL, 'lacquer')
    parts += clamps(near, cap, BRASS)
    parts += shelf(near, 0xc99a66, CREAM, 0x6f4b3c)
    # Mooring bollard.
    n = 28 if near else 10
    post = k.lathe([(0.26, 0.7), (0.26, 0.78), (0.2, 0.84), (0.17, 1.0), (0.17, 1.38), (0.2, 1.44), (0, 1.44)], n)
    ring = k.lathe([(0.15, 1.04), (0.2, 1.05), (0.215, 1.09), (0.215, 1.25), (0.2, 1.29), (0.15, 1.3)], n)
    head = k.lathe([(0.15, 1.42), (0.27, 1.44), (0.31, 1.5), (0.3, 1.57), (0.22, 1.65), (0.1, 1.69), (0, 1.7)], n)
    for obj, color, finish in ((post, CREAM, 'satin'), (ring, CORAL, 'lacquer'), (head, BRASS, 'metal')):
        parts.append(k.paint(k.move(obj, 14.54), color, finish))
    return parts


def candy_rail(near):
    s = 3 if near else 1
    cake = rounded([(14.02, -0.1), (14.12, 0.46, 0.06), (14.98, 0.46, 0.06), (15.08, -0.1)], s)
    icing = rounded([(13.94, 0.4, 0.07), (13.93, 0.62, 0.12), (14.18, 0.84, 0.2), (14.92, 0.84, 0.2),
                     (15.17, 0.62, 0.12), (15.16, 0.4, 0.07)], 2 if near else 1)

    def drip(x, y, z):
        # The lower lip sags in slow, even drips.
        fall = max(0, min(1, (0.62 - z) / 0.2))
        return x, y, z - fall * 0.11 * (0.5 + 0.5 * math.cos(y * TAU * 0.3)) ** 1.4

    parts = lengths(near, cake, grade(0x8e2c5e, 0xc9487f, 0, 0.45), 'satin')
    parts += lengths(near, icing, 0xdacabf, 'lacquer', 0.05, drip,
                     lambda a, b: [a + 0.1 + (b - a - 0.2) * i / 18 for i in range(19)])
    parts += shelf(near, 0xd79f60, 0xe884ac, 0x8a3a5c)
    # Peppermint in a gold cup.
    n = 28 if near else 10
    cup = k.lathe([(0.15, 0.78), (0.2, 0.84), (0.17, 0.9), (0.24, 0.98), (0.33, 1.06), (0.34, 1.1), (0.28, 1.12), (0, 1.0)], n)
    parts.append(k.paint(k.move(cup, 14.55), BRASS, 'metal'))
    rings = 14 if near else 6
    arc = [math.pi * (0.01 + 0.98 * i / rings) for i in range(rings + 1)]
    ball = spiral([(14.55, 0, 1.33 - 0.38 * math.cos(a)) for a in arc], [0.38 * math.sin(a) for a in arc],
                  24 if near else 12, 1.5, ([0xebdfd6] * 2 + [0xff3f78] * 2) * (6 if near else 3))
    return parts + ball


def neon_rail(near):
    s = 3 if near else 1
    body = rounded([(14.04, -0.1), (14.04, 0.2, 0.03), (14.34, 0.66, 0.05), (14.96, 0.66, 0.05), (15.08, 0.5, 0.05), (15.08, -0.1)], s)
    cap = rounded([(14.32, 0.6), (14.32, 0.79, 0.05), (15.06, 0.79, 0.05), (15.06, 0.6)], s)
    tube = rounded([(14.1, 0.31, 0.02), (14.05, 0.345, 0.02), (14.19, 0.56, 0.02), (14.24, 0.525, 0.02)], 1)
    parts = lengths(near, body, 0x2a1f66, 'lacquer')
    parts += lengths(near, cap, 0x9a8be8, 'brushed')
    parts += lengths(near, tube, 0x19d8f2, 'glow', 0.02)
    parts += shelf(near, 0x2c2266, 0x6e54d8, 0x1a1444)
    # Short beacon with one lit band.
    n = 28 if near else 10
    foot = k.lathe([(0.27, 0.76), (0.27, 0.84), (0.21, 0.9), (0.15, 0.92), (0.15, 1.1), (0, 1.1)], n)
    lamp = k.lathe([(0.0, 1.09), (0.135, 1.1), (0.135, 1.42), (0, 1.43)], n)
    hat = k.lathe([(0.15, 1.4), (0.21, 1.42), (0.22, 1.48), (0.16, 1.56), (0.06, 1.6), (0, 1.6)], n)
    for obj, color, finish in ((foot, 0x9a8be8, 'brushed'), (lamp, 0xff3fb4, 'glow'), (hat, 0x9a8be8, 'brushed')):
        parts.append(k.paint(k.move(obj, 14.68), color, finish))
    return parts


# Distance sign -------------------------------------------------------------
# The number sits on a 3.7 x 1.3 m panel, 0.09 m in front of the post.

def sign(near):
    s = 5 if near else 2
    n = 28 if near else 10

    def plate(w, h, r):
        w, h = w / 2, h / 2
        return rounded([(-w, 4.1 - h, r), (w, 4.1 - h, r), (w, 4.1 + h, r), (-w, 4.1 + h, r)], s)

    edge = [(0.16, 0.05), (0.11, 0), (-0.11, 0), (-0.16, 0.05)] if near else [(0.16, 0), (-0.16, 0)]
    parts = [k.paint(loft(plate(4.24, 1.84, 0.34), edge), NAVY, 'satin')]
    rim = [(-0.1, 0), (-0.2, 0.0), (-0.245, 0.045), (-0.245, 0.17), (-0.2, 0.215), (-0.1, 0.215)] if near \
        else [(-0.1, 0), (-0.245, 0), (-0.245, 0.215), (-0.1, 0.215)]
    parts.append(k.paint(loft(plate(4.3, 1.9, 0.37), rim, closed=True), CREAM, 'lacquer'))
    pole = k.lathe([(0.15, 0.1), (0.13, 1.4), (0.13, 4.6), (0, 4.6)], n)
    parts.append(k.paint(k.move(pole, y=0.2), CREAM, 'satin'))
    foot = k.lathe([(0.46, 0), (0.46, 0.1), (0.41, 0.16), (0.22, 0.2), (0.19, 0.34), (0, 0.34)], n)
    parts.append(k.paint(k.move(foot, y=0.2), NAVY, 'satin'))
    for z, h in ((1.0, 0.5), (2.86, 0.16)):
        band = k.lathe([(0.12, z), (0.165, z + 0.01), (0.18, z + 0.04), (0.18, z + h - 0.04), (0.165, z + h - 0.01), (0.12, z + h)], n)
        parts.append(k.paint(k.move(band, y=0.2), CORAL if h > 0.3 else BRASS, 'lacquer' if h > 0.3 else 'metal'))
    if near:
        for x in (-1.92, 1.92):
            for z in (-0.72, 0.72):
                bolt = k.lathe([(0.055, 0), (0.05, 0.02), (0.03, 0.035), (0, 0.04)], 10)
                parts.append(k.paint(k.move(bolt, x, -0.24, 4.1 + z, rx=90), BRASS, 'metal'))
        for a in range(6):
            bolt = k.lathe([(0.045, 0), (0.04, 0.03), (0, 0.035)], 8)
            t = TAU * a / 6
            parts.append(k.paint(k.move(bolt, 0.34 * math.cos(t), 0.2 + 0.34 * math.sin(t), 0.165), BRASS, 'metal'))
        for x in (-0.62, 0.62):
            strut = k.tube([(0, 0.2, 2.96), (x * 0.5, 0.2, 3.05), (x, 0.14, 3.3)], 0.055, 8, 8)
            parts.append(k.paint(strut, CREAM, 'satin'))
    return parts


# World gates ---------------------------------------------------------------
# One tall landmark on each side of the change, clear of the flight path.

def drum(top, trim, near):
    n = 40 if near else 14
    base = k.lathe([(0.78, 0), (0.78, 0.34), (0.72, 0.46), (0.62, 0.52), (0, 0.52)], n)
    ring = k.lathe([(0.6, 0.48), (0.68, 0.5), (0.7, 0.56), (0.68, 0.63), (0.58, 0.66), (0, 0.66)], n)
    return [k.paint(base, top, 'lacquer'), k.paint(ring, trim, 'metal')]


def candy_gate(near):
    """Peppermint canes hooking away from the lane."""
    hook, tall, r = 1.75, 9.4, 0.44
    line = [(0, 0, 0.55 + (tall - 0.55) * i / (18 if near else 5)) for i in range(19 if near else 6)]
    bends = 18 if near else 7
    line += [(hook - hook * math.cos(a), 0, tall + hook * math.sin(a))
             for a in (math.pi * 1.12 * i / bends for i in range(1, bends + 1))]
    sides = 24 if near else 12
    bands = [0xebdfd6] * 4 + [0xff3f78] * 5 + [0xebdfd6] + [0x2fd3b0] * 2
    if not near:
        bands = [0xebdfd6] * 3 + [0xff3f78] * 3
    cane = spiral(line, [r] * len(line), sides, 0.95, bands * 2)
    end = Vector(line[-1])
    way = (end - Vector(line[-2])).normalized()
    tip = k.lathe([(r, 0), (r * 0.93, 0.13), (r * 0.7, 0.23), (r * 0.35, 0.28), (0, 0.29)], sides)
    turn = math.degrees(math.atan2(way.x, way.z))
    tip = k.paint(k.move(tip, end.x, end.y, end.z, ry=turn), 0xff3f78, 'lacquer')
    return cane + [tip] + drum(0xf08db6, BRASS, near)


def beach_gate(near):
    """A pair of giant longboards leaning out over the water."""
    n = 26 if near else 9
    tall, wide = 10.2, 1.18

    def half(t):
        return wide * math.sin(math.pi * t ** 0.86) ** 0.62 if 0 < t < 1 else 0

    def outline(d, a=0.0, b=1.0):
        ts = [a + (b - a) * i / n for i in range(n + 1)]
        right = [(max(0, half(t) - d), t * tall) for t in ts]
        points = right + [(-x, z) for x, z in reversed(right)]
        keep = []
        for p in points:
            if not keep or (Vector(p) - Vector(keep[-1])).length > 1e-3:
                keep.append(p)
        if (Vector(keep[0]) - Vector(keep[-1])).length < 1e-3:
            keep.pop()
        return keep

    steps = [(-0.17, 0.16), (-0.14, 0.05), (-0.05, 0), (0.05, 0), (0.14, 0.05), (0.17, 0.16)] if near \
        else [(-0.17, 0.1), (0, 0), (0.17, 0.1)]
    parts = [k.paint(loft(outline(0), steps), CREAM, 'lacquer')]
    for a, b, color in ((0.3, 0.38, TEAL), (0.395, 0.475, 0xffc53d), (0.49, 0.72, CORAL)):
        parts.append(k.paint(loft(outline(0.17, a, b), [(-0.186, 0.012), (-0.176, 0), (0.176, 0), (0.186, 0.012)]), color, 'lacquer'))
    stringer = rounded([(-0.035, 0.7), (0.035, 0.7), (0.035, 9.5), (-0.035, 9.5)], 1)
    parts.append(k.paint(loft(stringer, [(-0.194, 0), (0.194, 0)]), 0xa8693c, 'satin'))
    parts = [k.move(p, 0, 0, 0.2, ry=5) for p in parts]
    return parts + drum(TEAL, BRASS, near)


def neon_gate(near):
    """Swept fins with one lit edge facing the lane."""
    n = 18 if near else 6
    tall = 11.5

    def edge(t, side):
        return 1.9 * t ** 2.4 + side * (0.62 - 0.44 * t), 0.5 + tall * t

    ts = [i / n for i in range(n + 1)]
    outline = [edge(t, 1) for t in ts] + [edge(t, -1) for t in reversed(ts)]
    wrap = [(-0.3, 0.07), (-0.24, 0), (0.24, 0), (0.3, 0.07)] if near else [(-0.3, 0), (0.3, 0)]
    parts = [k.paint(loft(outline, wrap), grade(0x2a1f66, 0x5b3fd0, 0, 12), 'lacquer')]

    def strip(a, b, from_t, to_t, reach, color, finish):
        ts = [from_t + (to_t - from_t) * i / n for i in range(n + 1)]
        ring = [edge(t, a) for t in ts] + [edge(t, b) for t in reversed(ts)]
        return k.paint(loft(ring, [(-reach, 0.0), (reach, 0.0)]), color, finish)

    parts.append(strip(-0.62, -0.2, 0.04, 0.96, 0.315, 0x19d8f2, 'glow'))
    parts.append(strip(0.1, 0.16, 0.05, 0.9, 0.31, 0x9a8be8, 'brushed'))
    return parts + drum(0x3a2c86, 0x9a8be8, near)


def sill():
    """Enamel threshold with brass edges, set just proud of the deck."""
    parts = []
    bars = ((-0.7, -0.52, 0.05, BRASS, 'brushed'), (-0.5, 0.5, 0.036, 0xd6c8b2, 'satin'), (0.52, 0.7, 0.05, BRASS, 'brushed'))
    for a, b, top, color, finish in bars:
        shape = rounded([(a, -0.05), (a, top, 0.02), (b, top, 0.02), (b, -0.05)], 2)
        parts.append(k.paint(k.move(beam(shape, -14.04, 14.04, 0), rz=90), color, finish))
    return parts


# Launch pad ----------------------------------------------------------------
# The cannon stands on z = 0.58, centred on the origin.

def pad(near):
    n = 96 if near else 36
    parts = [
        k.paint(k.lathe([(4.42, 0), (4.42, 0.1), (4.37, 0.16), (4.2, 0.18), (4.0, 0.18)], n), NAVY, 'satin'),
        k.paint(k.lathe([(4.1, 0.15), (4.19, 0.17), (4.22, 0.22), (4.22, 0.38), (4.17, 0.47), (4.08, 0.52),
                         (3.97, 0.53), (3.95, 0.49), (3.79, 0.49), (3.77, 0.53), (3.72, 0.5)], n), 0xd6c8b2, 'lacquer'),
        k.paint(k.lathe([(3.74, 0.45), (3.74, 0.56), (3.71, 0.585), (3.63, 0.585), (3.6, 0.56), (3.6, 0.45)], n), BRASS, 'metal'),
        k.paint(k.lathe([(3.62, 0.5), (0, 0.5)], n), 0x1b2050, 'matte'),
        k.paint(k.lathe([(2.2, 0.45), (2.2, 0.57), (2.17, 0.588), (1.97, 0.588), (1.94, 0.57), (1.94, 0.45)], n), 0xc9d2ea, 'brushed'),
        k.paint(k.lathe([(1.88, 0.45), (1.88, 0.56), (1.86, 0.58), (0, 0.58)], n), 0x2a3270, 'satin'),
    ]
    for i in range(8):
        a = TAU * (i + 0.5) / 8
        gap = 0.012
        shape = sector(2.26, 3.55, a - TAU / 16 + gap, a + TAU / 16 - gap, 10 if near else 4)
        parts.append(k.paint(upright(shape, 0.45, 0.58, 0.025, 2 if near else 1), 0x38438c, 'satin'))
        if near:
            for r, t in ((3.4, -0.3), (3.4, 0.3), (2.42, -0.26), (2.42, 0.26)):
                bolt = k.lathe([(0.05, 0), (0.045, 0.012), (0.03, 0.018), (0, 0.02)], 10)
                parts.append(k.paint(k.move(bolt, r * math.cos(a + t), r * math.sin(a + t), 0.575), BRASS, 'metal'))
    return parts


def pad_light(near):
    ring = k.lathe([(3.945, 0.48), (3.94, 0.515), (3.91, 0.53), (3.83, 0.53), (3.8, 0.515), (3.795, 0.48)], 96 if near else 36)
    return [k.paint(ring, 0xffffff, 'glow')]


# Deck grain ----------------------------------------------------------------
# One tiling texture: wood grain in red, soft cloud in green.

def deck_texture(path, size=512):
    rng = np.random.default_rng(11)
    f = np.fft.fftfreq(size) * size
    fx, fy = np.meshgrid(f, f)

    def noise(x, y):
        """Periodic noise with about x by y features per tile."""
        keep = np.exp(-((fx / x) ** 2 + (fy / y) ** 2))
        out = np.fft.ifft2(np.fft.fft2(rng.standard_normal((size, size))) * keep).real
        out -= out.mean()
        return out / out.std()

    x = np.linspace(0, 1, size, endpoint=False)[None, :]
    rings = np.sin(TAU * (9 * x + 0.75 * noise(3, 1.6)))
    wood = 0.5 + 0.1 * rings + 0.07 * noise(60, 5) + 0.05 * noise(150, 9) + 0.05 * noise(8, 2)
    pores = np.clip(noise(120, 12) - 1.5, 0, 1)
    cloud = 0.5 + 0.15 * (noise(3, 3) + 0.5 * noise(7, 7) + 0.25 * noise(16, 16))
    rgba = np.ones((size, size, 4), np.float32)
    for i, layer in enumerate((wood - 0.22 * pores, cloud)):
        rgba[..., i] = np.clip(layer, 0, 1)
    image = bpy.data.images.new('deck', size, size)
    image.colorspace_settings.name = 'Non-Color'
    image.pixels.foreach_set(rgba.ravel())
    image.file_format = 'WEBP'
    image.filepath_raw = os.path.join(k.ROOT, path)
    image.save(quality=82)


if __name__ == '__main__':
    k.reset()
    models = {}
    for near in (True, False):
        end = '' if near else 'Far'
        for name, make, reach in (
            ('BeachRail', beach_rail, 0.5), ('CandyRail', candy_rail, 0.5), ('NeonRail', neon_rail, 0.5),
            ('Sign', sign, 0.5), ('BeachGate', beach_gate, 1), ('CandyGate', candy_gate, 1), ('NeonGate', neon_gate, 1),
            ('Pad', pad, 0.5),
        ):
            parts = settle(make(near))
            floor = None if name == 'Pad' else 0.0
            models[name + end] = k.occlude(parts, strength=0.6, reach=reach, rays=24, floor=floor)
        models['PadLight' + end] = pad_light(near)
    models['Sill'] = settle(sill())
    for name, parts in models.items():
        print('TRIS', name, sum(len(p.data.loop_triangles) or sum(len(f.vertices) - 2 for f in p.data.polygons) for p in parts))
    k.export('public/arcade/track/track.glb', models)
    deck_texture('public/arcade/track/deck.webp')
