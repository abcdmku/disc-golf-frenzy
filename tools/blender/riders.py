"""Every throwable arcade disc except the stock golf disc.

    blender -b --factory-startup --python tools/blender/riders.py [-- donut shark]

Discs lie flat around Z, about 0.77 across the radius, and spin towards
growing angles. The throwing hand holds the rim at +X and the camera looks
from -Y, above. Each file holds the full models and a light copy of each,
named with Low.
"""

import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(__file__))
import bmesh
import kit as k
from mathutils import Matrix, Vector, noise
from mathutils.bvhtree import BVHTree

TAU = math.tau
sin, cos, pi = math.sin, math.cos, math.pi


def clamp(t, lo=0.0, hi=1.0):
    return max(lo, min(hi, t))


def ease(t, a=0.0, b=1.0):
    t = clamp((t - a) / (b - a))
    return t * t * (3 - 2 * t)


def grain(p, scale, seed=0.0):
    """Soft noise, roughly -1 to 1."""
    return noise.noise(Vector(p) * scale + Vector((seed, seed * 1.7, -seed)))


def spline(points, t):
    """Smooth curve through [(t, a, b, ...)] rows sorted by t."""
    i = 0
    while i < len(points) - 2 and t > points[i + 1][0]:
        i += 1
    a, b = points[i], points[i + 1]
    u = clamp((t - a[0]) / (b[0] - a[0]))
    before = points[i - 1] if i else a
    after = points[i + 2] if i + 2 < len(points) else b
    out = []
    for n in range(1, len(a)):
        m0 = (b[n] - before[n]) / max(1e-6, b[0] - before[0]) * (b[0] - a[0])
        m1 = (after[n] - a[n]) / max(1e-6, after[0] - a[0]) * (b[0] - a[0])
        out.append((2 * u**3 - 3 * u**2 + 1) * a[n] + (u**3 - 2 * u**2 + u) * m0
                   + (3 * u**2 - 2 * u**3) * b[n] + (u**3 - u**2) * m1)
    return out


def ball(x, y=None, z=None, at=(0, 0, 0), segments=20, rings=12):
    return k.move(k.sphere(1, segments, rings), *at, s=(x, y or x, z or x))


def capsule(r, length, sides=6):
    h = length / 2 - r
    return k.lathe([(0, -h - r), (r * 0.72, -h - r * 0.68), (r, -h), (r, h), (r * 0.72, h + r * 0.68), (0, h + r)], sides)


def triangles(parts):
    return sum(len(f.vertices) - 2 for p in parts for f in p.data.polygons)


def fine(parts):
    """Detail that only the full model carries."""
    for p in parts:
        p['fine'] = True
    return parts


def coarse(part):
    """A simple stand-in that only the light model carries."""
    part['coarse'] = True
    return part


def save(name, models, whole=(), low=2600):
    """Export with a light twin of every model, about low triangles in all.
    Models listed in whole are light already and keep their shape."""
    out, light = {}, {}
    for key, parts in models.items():
        out[key] = [p for p in parts if not p.get('coarse')]
        light[key] = [p for p in parts if not p.get('fine')]
    loose = [p for key, parts in light.items() if key not in whole for p in parts if not p.get('coarse')]
    budget = low - sum(triangles(light[key]) for key in whole) - sum(triangles([p]) for parts in light.values() for p in parts if p.get('coarse'))
    # Share triangles so that small parts lose less of their shape than big ones.
    size = [triangles([p]) for p in loose]
    share = 0.01
    while share < 50 and sum(min(t, share * t**0.72) for t in size) < budget:
        share *= 1.03
    ratio = {p.name: min(1, share * t**-0.28) for p, t in zip(loose, size)}
    for key, parts in light.items():
        out[key + 'Low'] = [k.decimated(k.copy(p), ratio[p.name]) if p.name in ratio and ratio[p.name] < 1 else k.copy(p) for p in parts]
    print(name, sum(triangles(out[key]) for key in models), sum(triangles(out[key + 'Low']) for key in models))
    k.export(f'public/arcade/skins/{name}.glb', out)


def slim(obj, target):
    """Decimate to about target triangles."""
    return k.decimated(obj, min(1.0, target / triangles([obj])))


def block(x, y, z, edge):
    """Box with one soft bevel. Pair it with cushion() after painting."""
    return k.bevelled(k.box(x, y, z), edge, 1)


def cushion(obj, color, finish):
    """Paint a bevelled part so the bevels shade round without extra vertices."""
    return k.crisp(k.paint(obj, color, finish, 75))


def polar(r, a, z=0.0):
    return Vector((r * cos(a), r * sin(a), z))


def flat(obj, z=0.0):
    """Lay an XZ prism or text on its back, facing up."""
    return k.move(obj, rx=-90, z=z)


def lettering(word, radius, middle, step, size, z, color, finish='lacquer', depth=0.03):
    """Raised capitals around a ring, tops facing out, read clockwise."""
    out = []
    for i, ch in enumerate(word):
        if ch == ' ':
            continue
        glyph = k.modify(k.text(ch, size, depth, 0), 'DECIMATE', decimate_type='DISSOLVE', angle_limit=math.radians(9))
        k.move(flat(glyph), y=radius, z=z)
        k.move(glyph, rz=middle - 90 - (i - (len(word) - 1) / 2) * step)
        out.append(k.paint(glyph, color, finish, 40))
    return out


def dots(radius, z, count, make, turn=0.0):
    """Repeat a part, modelled around the Z axis, in a ring."""
    return [k.move(k.move(make(i), x=radius, z=z), rz=360 * (i + turn) / count) for i in range(count)]


# ---------------------------------------------------------------- donut


def donut():
    rng = random.Random(23)
    major, minor, squash = 0.49, 0.285, 0.87

    def skin(a, b, lift=0.0):
        d = minor + 0.014 * grain((cos(a) * 1.3, sin(a) * 1.3, sin(b)), 2.2) + lift
        return Vector(((major + d * cos(b)) * cos(a), (major + d * cos(b)) * sin(a), d * squash * sin(b)))

    # Dough. The part under the icing is left open because nobody sees it.
    steps, sides = 64, 16
    dough = k.sheet(
        [[skin(TAU * i / steps, 2.45 + (TAU + 0.62 - 2.45) * j / sides) for j in range(sides + 1)] for i in range(steps)],
        wrap=True)

    def crumb(p, n):
        out = math.hypot(p.x, p.y) - major
        toast = k.mix(0xC9741F, 0xE9A546, 0.5 + 0.5 * grain(p, 5) + n.z * 0.3)
        # The pale proofing line around the waist of a fried ring.
        line = math.exp(-((p.z + 0.05) / 0.045) ** 2) * (1 if out > 0 else 0.5)
        return toast.lerp(k.linear(0xFFE3A6), 0.85 * line)

    k.paint(dough, crumb, 'satin', 80)

    # Icing with real thickness: a rounded lip outside and inside, and fat
    # drips of different lengths.
    drips = []
    a = 0.0
    while a < TAU - 0.25:
        drips.append((a, rng.uniform(0.11, 0.165), rng.uniform(0.16, 0.86)))
        a += rng.uniform(0.38, 0.56)
    inner = [(rng.uniform(0, TAU), rng.uniform(0.2, 0.3), rng.uniform(0.15, 0.4)) for _ in range(6)]

    def reach(a, fingers):
        best = 0.0
        for at, width, length in fingers:
            d = (a - at + pi) % TAU - pi
            best = max(best, length * math.exp(-((d / width) ** 4)))
        return best

    steps, sides = 126, 14
    rows = []
    for i in range(steps):
        a = TAU * i / steps
        start = 0.16 + 0.07 * sin(3 * a + 1) - reach(a, drips)
        stop = pi - 0.12 + 0.05 * sin(5 * a) + reach(a, inner)
        row = []
        for j in range(sides):
            t = j / (sides - 1)
            u = 0.5 - 0.5 * cos(pi * t)
            b = start + (stop - start) * u
            edge = min(u * (stop - start), (1 - u) * (stop - start))
            thick = 0.052 * math.sqrt(clamp(1 - (1 - clamp(edge / 0.17)) ** 2)) + 0.012 * math.exp(-(((edge - 0.16) / 0.09) ** 2))
            row.append(skin(a, b, thick - 0.008 + 0.004 * grain((cos(a), sin(a), b), 4)))
        rows.append(row)
    icing = k.sheet(rows, wrap=True)
    k.paint(icing, lambda p, n: k.mix(0xE3126C, 0xFF5FA8, 0.3 + 0.5 * n.z + 0.16 * grain(p, 3)), 'lacquer', 80)

    # Sprinkles: even spacing, loose angles, half sunk into the icing.
    spots, colors = [], [0xF3EBDD, 0xFFD21F, 0x23D5E8, 0x7A3BFF, 0x55E04A, 0xFF7A1A]
    sprinkles = []
    for _ in range(6000):
        a, b = rng.uniform(0, TAU), rng.uniform(0.42, pi - 0.5)
        p = skin(a, b, 0.054)
        if all((p - q).length > 0.142 for q in spots):
            spots.append(p)
            n = (p - Vector((major * cos(a), major * sin(a), 0))).normalized()
            s = k.move(capsule(0.027, 0.128), rx=90)
            sprinkles.append(k.paint(k.seat(s, p, n, rng.uniform(0, TAU), -0.008), colors[len(spots) % 6], 'lacquer', 80))

    parts = [dough, icing, *sprinkles]
    k.occlude(parts, strength=0.55, reach=0.3, tint=0x6A1030)
    for p in parts:
        k.move(p, s=0.95)
    save('donut', {'Disc': parts})


# ---------------------------------------------------------------- pizza


def pizza():
    rng = random.Random(8)
    # The missing slice sits at the front left, away from the throwing hand.
    gap, half = math.radians(125), math.radians(24)
    first, last = gap + half, gap - half + TAU

    def sector(r, thick, z, bevel, inset=0.0, hub=0.03):
        mid = polar(-hub, gap)
        outline = [(mid.x, mid.y)]
        for i in range(49):
            p = polar(r, first + inset + (last - first - 2 * inset) * i / 48)
            outline.append((p.x, p.y))
        return k.move(k.prism([(x, -y) for x, y in outline], thick, bevel, 2), rx=90, z=z)

    loaf = [sector(0.66, 0.1, -0.02, 0.03)]
    for i in range(62):
        a = first + 0.07 + (last - first - 0.14) * i / 61
        puff = 0.114 + 0.021 * grain((i * 0.21, 3, 1), 1.0)
        loaf.append(ball(puff, puff, puff * 0.98, polar(0.655 + 0.008 * sin(i * 1.9), a, 0.02), 12, 8))
    for a in (0.5, 1.15, 1.9, 2.6, 3.2, 4.0, 4.75, 5.3):
        loaf.append(ball(0.075, at=polar(0.655 + rng.uniform(-0.03, 0.03), first + a, 0.088), segments=12, rings=8))
    loaf = slim(k.remeshed(loaf, 0.02, 6), 3400)

    def bread(p, n):
        r = math.hypot(p.x, p.y)
        c = k.mix(0xEFB766, 0xFFE2A8, 0.5 + 0.5 * grain(p, 5) + 0.3 * grain(p, 14))
        # Baked brown where the oven reaches it, with a few darker blisters.
        bake = ease(n.z, -0.2, 0.95) * ease(r, 0.5, 0.62)
        c = c.lerp(k.linear(0xCF7520), bake * clamp(0.66 + 0.55 * grain(p, 4, 2)))
        spot = ease(grain(p, 8, 4), 0.2, 0.42) * ease(n.z, 0.3, 0.8) * ease(r, 0.56, 0.63)
        return c.lerp(k.linear(0x8A3F14), 0.78 * spot)

    k.paint(loaf, bread, 'satin', 80)
    sauce = k.paint(sector(0.58, 0.035, 0.042, 0.012, 0.012), 0xD4260A, 'lacquer')

    # Cheese with a wavy edge, and long drips down both cut sides.
    melt = [sector(0.525, 0.045, 0.068, 0.015, 0.03)]
    for i in range(30):
        a = first + 0.07 + (last - first - 0.14) * i / 29
        melt.append(ball(rng.uniform(0.045, 0.07), z=0.032, at=polar(0.515, a, 0.066), segments=10, rings=7))
    for side, edge in ((-1, first), (1, last)):
        out = polar(1, edge + side * pi / 2)
        for i in range(10):
            melt.append(ball(0.038, 0.038, 0.029, polar(0.05 + i * 0.05, edge, 0.064), 10, 7))
        for r, length in ((0.13, 0.13), (0.26, 0.24), (0.37, 0.11), (0.47, 0.2)):
            length *= rng.uniform(0.9, 1.15)
            fat = rng.uniform(0.03, 0.037)
            p = polar(r, edge)
            lift = lambda d, z: p + out * d + Vector((0, 0, z))
            path = [lift(-0.07, 0.07), lift(0.01, 0.07), lift(0.03, 0.02), lift(0.032, 0.03 - length * 0.6), lift(0.028, 0.03 - length)]
            melt.append(k.tube(path, lambda t, fat=fat: fat * (1.15 - 0.45 * sin(pi * clamp(t * 1.1))), 8, 14))
            melt.append(ball(fat * 1.12, fat * 1.12, fat * 1.4, path[-1], 10, 7))
    for _ in range(12):
        a, r = first + rng.uniform(0.2, last - first - 0.2), rng.uniform(0.1, 0.48)
        melt.append(ball(0.055, 0.055, 0.022, polar(r, a, 0.088), 10, 7))
    cheese = slim(k.remeshed(melt, 0.014, 5), 3000)

    def melted(p, n):
        c = k.mix(0xFF9A0A, 0xFFCB38, 0.45 + 0.35 * n.z + 0.4 * grain(p, 5))
        brown = ease(grain(p, 8, 9), 0.2, 0.5) * ease(n.z, 0.5, 0.9) * 0.6
        return c.lerp(k.linear(0xE0711A), brown)

    k.paint(cheese, melted, 'lacquer', 80)

    # Pepperoni first, then basil and olives in the spaces between.
    top, spots = [], []

    def room(size, low, high):
        for _ in range(900):
            r, a = rng.uniform(low, high), first + rng.uniform(0, last - first)
            p = polar(r, a)
            if r * min(a - first, last - a) > size * 0.95 and all((p - q).length > size + s + 0.008 for q, s in spots):
                spots.append((p, size))
                return p, a
        return None, 0

    for size in (0.118, 0.112, 0.12, 0.106, 0.115, 0.11, 0.104, 0.118, 0.1, 0.11):
        p, _ = room(size, 0.14, 0.44)
        if p is None:
            continue
        slab = k.lathe([(0, 0.018), (0.25, 0.0175), (0.5, 0.0165), (0.72, 0.017), (0.88, 0.025), (0.97, 0.03),
                        (1.02, 0.024), (1.03, 0.012), (1.0, -0.004), (0.94, -0.016)], 20)
        slab.data.transform(Matrix.Diagonal((size, size * 0.97, 1, 1)))
        seed = p.x * 9 + p.y * 5

        def meat(q, n, size=size, seed=seed):
            d = math.hypot(q.x, q.y) / size
            c = k.mix(0xE23A1C, 0xC4220F, 0.5 + 0.6 * grain(q, 11, seed))
            c = c.lerp(k.linear(0xFFAA80), 0.75 * ease(grain(q, 26, seed + 3), 0.16, 0.34) * (1 - ease(d, 0.74, 0.88)))
            return c.lerp(k.linear(0x98180E), ease(d, 0.86, 0.98) * 0.8)

        k.paint(slab, meat, 'satin', 80)
        top.append(k.seat(slab, (p.x, p.y, 0.098), (rng.uniform(-0.06, 0.06), rng.uniform(-0.06, 0.06), 1), rng.uniform(0, 6)))
    for i in range(7):
        p, a = room(0.03, 0.1, 0.5)
        if p is None:
            continue
        rows = []
        for j in range(8):
            t = j / 7
            wide = 0.05 * sin(pi * clamp(0.04 + 0.95 * t) ** 0.85) + 0.002
            rows.append([(wide * s, 0.17 * (t - 0.5), 0.016 * abs(s) ** 1.4 + 0.034 * sin(pi * t)) for s in (-1, -0.5, 0, 0.5, 1)])
        leaf = k.modify(k.sheet(rows), 'SOLIDIFY', thickness=0.011, offset=0)
        k.paint(leaf, lambda q, n: k.mix(0x1F8F35, 0x58C93F, 0.35 + 11 * abs(q.x)).lerp(
            k.linear(0xB4E86A), 0.8 * math.exp(-((q.x / 0.007) ** 2))), 'satin', 60)
        top.append(k.seat(leaf, (p.x, p.y, 0.112), (0.1 * sin(i * 3), 0.1 * cos(i * 5), 1), rng.uniform(0, 6)))
    for i in range(8):
        p, a = room(0.03, 0.12, 0.5)
        if p is not None:
            olive = k.paint(k.torus(0.03, 0.0145, 11, 5), 0x2C2433, 'lacquer', 80)
            top.append(k.seat(olive, (p.x, p.y, 0.1), (0.15 * sin(i), 0.15 * cos(i * 2), 1)))

    k.occlude([loaf, sauce, cheese, *top], strength=0.6, reach=0.26, tint=0x5A1408)
    save('pizza', {'Disc': [loaf, sauce, *top], 'Cheese': [cheese]})


# ---------------------------------------------------------------- vinyl


def vinyl():
    # Real ridges, so the highlight fans out the way it does on a record.
    groove = [(0.3, 0.05), (0.335, 0.05)]
    r = 0.345
    for band, ridges in enumerate((4, 5, 3)):
        for _ in range(ridges):
            groove += [(r, 0.043), (r + 0.0085, 0.0505), (r + 0.017, 0.0505)]
            r += 0.0255
        groove += [(r + 0.002, 0.047), (r + 0.018, 0.047)]
        r += 0.022
    groove += [(r, 0.05), (r + 0.008, 0.058), (0.745, 0.058), (0.758, 0.05), (0.764, 0.034), (0.764, 0.022), (0.748, 0.02)]
    under = [(0.748, -0.02), (0.764, -0.022), (0.764, -0.036), (0.752, -0.052), (0.72, -0.055), (0.3, -0.05), (0, -0.05)]
    ink = lambda p, n: k.mix(0x100C1C, 0x2A2142, 0.5 + 0.5 * n.z * ease(math.hypot(p.x, p.y), 0.3, 0.75))
    disc = fine([k.paint(k.lathe(groove, 60), ink, 'lacquer', 75)]) + [k.paint(k.lathe(under, 48), ink, 'lacquer', 40)]
    plain = [(0.3, 0.05)] + [(0.34 + 0.056 * i + d, z) for i in range(7) for d, z in ((0, 0.043), (0.018, 0.05), (0.042, 0.05))]
    simple = coarse(k.paint(k.lathe(plain + [(0.745, 0.058), (0.764, 0.034), (0.748, 0.02)], 36), ink, 'lacquer', 75))

    # Label: hot pink with a cream ring, a sunburst and the name.
    face = lambda steps: k.paint(k.lathe([(0.298, 0.046), (0.298, 0.058), (0.288, 0.066), (0.0, 0.066)], steps),
                                 lambda p, n: k.mix(0xF0187A, 0xFF4B9B, ease(p.y, -0.3, 0.3)), 'lacquer', 40)
    disc += fine([face(52)])
    ring = k.lathe(k.rounded([(0.268, 0.062), (0.282, 0.062), (0.282, 0.074), (0.268, 0.074)], [0, 0.004, 0.004, 0], 1), 52, closed=True)
    disc += fine([k.paint(ring, 0xF2E4CA, 'lacquer')])
    thin = coarse(k.paint(k.lathe([(0.283, 0.065), (0.282, 0.072), (0.266, 0.072), (0.265, 0.065)], 28), 0xF2E4CA, 'lacquer'))
    glow = lambda steps: k.paint(k.lathe([(0.75, 0.024), (0.768, 0.014), (0.772, 0), (0.768, -0.014), (0.75, -0.024)], steps), 0xB03CFF, 'glow', 80)
    sun = [polar(0.128 if i % 2 else 0.158, TAU * i / 32) for i in range(32)]
    disc.append(k.paint(flat(k.prism([(p.x, p.y) for p in sun], 0.022, 0.004, 1), 0.066), 0xFFC928, 'lacquer'))
    disc += lettering('DROP BEAT', 0.212, 90, 20.5, 0.088, 0.066, 0xF2E4CA, depth=0.018)
    disc += [k.paint(s, 0xFFC928, 'lacquer') for s in dots(0.212, 0.064, 3, lambda i: k.lathe([(0.021, 0), (0.018, 0.012), (0, 0.014)], 12), 8.25)]
    hub = k.lathe([(0.078, 0.07), (0.078, 0.084), (0.066, 0.092), (0.04, 0.092), (0.03, 0.084), (0.022, 0.084), (0.022, 0.11), (0.012, 0.122), (0, 0.124)], 28)
    disc.append(k.paint(hub, 0xFFBE45, 'metal', 40))
    k.occlude(disc, strength=0.45, reach=0.12)
    disc += fine([glow(60)]) + [simple, thin, coarse(face(28)), coarse(glow(36))]

    # One equaliser bar. The game rings the label with them.
    bar = k.bevelled(k.box(0.12, 0.034, 0.016), 0.005, 1)
    save('vinyl', {'Disc': disc, 'Bar': [k.paint(k.move(bar, x=0.06), 0xFFFFFF, 'glow')]}, whole=('Bar',))


# ---------------------------------------------------------------- tire


def tire():
    rubber = lambda p, n: k.mix(0x14141E, 0x343546, ease(n.z, -0.4, 1) * 0.8 + 0.2 * ease(math.hypot(p.x, p.y), 0.66, 0.79))
    side = k.rounded([(0.42, -0.14), (0.47, -0.17), (0.6, -0.17), (0.7, -0.115), (0.7, 0.115), (0.6, 0.17), (0.47, 0.17), (0.42, 0.14)],
                     [0, 0.03, 0.05, 0.04, 0.04, 0.05, 0.03, 0], 2)
    parts = [k.paint(k.lathe(side, 56, closed=True), rubber, 'rubber', 50)]
    # Deep chevron tread that wraps over both shoulders.
    for s in (-1, 1):
        for i in range(16):
            a = 360 / 16 * (i + (0.25 if s > 0 else -0.25))
            lug = block(0.125, 0.155, 0.16, 0.022)
            k.move(lug, rx=s * 20)
            k.move(lug, x=0.727, z=s * 0.078)
            heel = block(0.13, 0.115, 0.07, 0.02)
            k.move(heel, ry=s * 38)
            k.move(heel, x=0.664, z=s * 0.147, y=s * 0.03)
            lug, heel = (cushion(k.move(o, rz=a), rubber, 'rubber') for o in (lug, heel))
            parts += [lug] + (fine([heel]) if s < 0 else [heel])
    for s in (-1, 1):
        for r in (0.592,):
            parts.append(k.paint(k.move(k.torus(r, 0.009, 52, 4), z=s * 0.168), rubber, 'rubber', 80))
    parts += lettering('BURNOUT', 0.535, 90, 14, 0.112, 0.17, 0xF2E4CA, 'satin')
    parts += lettering('BURNOUT', 0.535, 270, 14, 0.112, 0.17, 0xF2E4CA, 'satin')

    # Chrome wheel with a red beadlock ring, deep dish and lug nuts.
    chrome = lambda p, n: k.mix(0xA9B4D4, 0xF4F7FF, ease(n.z, -0.5, 0.9))
    barrel = k.lathe([(0.43, 0.14), (0.4, 0.15), (0.385, 0.12), (0.37, 0.0), (0.385, -0.12), (0.4, -0.15), (0.43, -0.14)], 48)
    parts.append(k.paint(barrel, chrome, 'metal', 50))
    parts.append(k.paint(k.lathe([(0.374, -0.03), (0.2, -0.015), (0, -0.015)], 40), 0x1A1B2C, 'satin'))
    parts += fine([k.paint(k.lathe([(0, -0.045), (0.2, -0.045), (0.374, -0.06)], 32), chrome, 'metal')])
    for s in (-1, 1):
        lock = k.rounded([(0.372, s * 0.145), (0.45, s * 0.145), (0.45, s * 0.186), (0.372, s * 0.186)], [0, 0.014, 0.014, 0], 2)
        parts.append(k.paint(k.lathe(lock, 56, closed=True), 0xD8131C, 'lacquer', 50))
        bolts = dots(0.411, 0.184, 12 if s > 0 else 0, lambda i: k.lathe([(0.017, 0), (0.017, 0.01), (0.011, 0.017), (0, 0.018)], 6))
        for b in bolts:
            parts += fine([k.paint(b, 0xFFBE45, 'metal', 30)])
    for i in range(6):
        arm = k.prism([(0.1, -0.05), (0.24, -0.032), (0.378, -0.062), (0.378, 0.062), (0.24, 0.032), (0.1, 0.05)], 0.075, 0.016, 1)
        arm = k.move(flat(arm), ry=-7, z=0.045)
        parts.append(cushion(k.move(arm, rz=60 * i), chrome, 'metal'))
    hub = k.lathe([(0.17, 0.0), (0.17, 0.075), (0.15, 0.092), (0.1, 0.096), (0.095, 0.13), (0.075, 0.148), (0, 0.15)], 32)
    parts.append(k.paint(hub, chrome, 'metal', 40))
    parts.append(k.paint(k.lathe([(0.07, 0.145), (0.06, 0.162), (0, 0.17)], 24), 0xD8131C, 'lacquer'))
    parts += [k.paint(b, 0xFFBE45, 'metal', 30) for b in dots(0.127, 0.09, 6, lambda i: k.lathe([(0.02, 0), (0.02, 0.022), (0.012, 0.03), (0, 0.03)], 6), 0.5)]
    k.occlude(parts, strength=0.6, reach=0.2)
    save('tire', {'Disc': parts})


# ---------------------------------------------------------------- saw


def saw():
    teeth = 16
    # Each tooth climbs along its back and bites on its leading edge.
    shape = [(0.0, 0.632), (0.14, 0.645), (0.34, 0.69), (0.56, 0.738), (0.76, 0.776), (0.84, 0.786), (0.875, 0.776),
             (0.86, 0.72), (0.852, 0.668), (0.88, 0.64), (0.94, 0.63)]
    edge = [(r, TAU * (i + t) / teeth) for i in range(teeth) for t, r in shape]
    rim = lambda cut, z: [polar(max(0.6, r - cut), a, z) for r, a in edge]
    ring = lambda r, z: [polar(r, a, z) for _, a in edge]
    # Bright ground teeth over a darker plate.
    steel = lambda p, n: k.mix(0x77736F, 0xFFFBF2, 0.2 + 0.85 * ease(math.hypot(p.x, p.y), 0.5, 0.72))
    blade = k.sheet([ring(0.2, 0.034), ring(0.42, 0.034), ring(0.55, 0.034), rim(0.045, 0.034), rim(0.0, 0.01), rim(0.0, -0.01),
                     rim(0.045, -0.034), ring(0.55, -0.034), ring(0.2, -0.034)], tube=True)
    parts = [k.paint(blade, steel, 'metal', 14)]
    for i in range(teeth):
        # Brass-coloured carbide on every cutting face.
        a = TAU * (i + 0.865) / teeth
        tip = k.move(block(0.082, 0.03, 0.1, 0.009), x=0.738)
        parts.append(cushion(k.move(tip, rz=math.degrees(a)), 0xFFC043, 'metal'))
    for i in range(8):
        # Curved expansion slots, each ending in a round eye.
        a = TAU * i / 8
        path = [polar(0.47 + 0.019 * j, a + 0.05 * j - 0.12, 0.03) for j in range(6)]
        parts.append(k.paint(k.tube(path, 0.014, 5, 5), 0x11131F, 'satin', 80))
        eye = k.lathe([(0.03, 0.03), (0.026, 0.039), (0, 0.04)], 10)
        parts.append(k.paint(k.move(eye, path[0].x, path[0].y), 0x11131F, 'satin', 80))

    # Painted centre, the same on both faces.
    for s in (1, -1):
        face = [k.paint(k.lathe([(0.43, 0.03), (0.43, 0.044), (0.418, 0.056), (0.0, 0.056)], 56),
                        lambda p, n: k.mix(0x0A7FD0, 0x1FB9F5, ease(p.y, -0.4, 0.4)), 'lacquer', 40)]
        band = k.rounded([(0.372, 0.05), (0.396, 0.05), (0.396, 0.063), (0.372, 0.063)], [0, 0.005, 0.005, 0], 1)
        face.append(k.paint(k.lathe(band, 56, closed=True), 0xF2E4CA, 'lacquer'))
        face.append(k.paint(k.lathe([(0.19, 0.052), (0.19, 0.064), (0.18, 0.07), (0, 0.07)], 40), 0x1B2350, 'satin', 40))
        arbor = k.lathe([(0.14, 0.066), (0.14, 0.082), (0.128, 0.09), (0.09, 0.09), (0.086, 0.09)], 32)
        face.append(k.paint(arbor, 0xFFBE45, 'metal', 40))
        face.append(k.paint(k.lathe([(0.088, 0.085), (0.088, 0.125), (0.074, 0.135), (0.044, 0.135), (0.04, 0.12), (0, 0.118)], 6), 0xFFC95E, 'metal', 30))
        if s > 0:
            face += lettering('BUZZ KILL', 0.282, 90, 20, 0.125, 0.056, 0xF2E4CA, depth=0.02)
            bolt = [(0.03, 0.06), (-0.035, -0.008), (-0.004, -0.008), (-0.018, -0.06), (0.035, 0.012), (0.005, 0.012)]
            mark = k.move(flat(k.prism(bolt, 0.02, 0.003, 1), 0.056), y=-0.282)
            face.append(k.paint(mark, 0xFFC928, 'lacquer'))
        else:
            for p in fine(face[1:]) + face[:1]:
                k.move(p, rx=180)
        parts += face
    k.occlude(parts, strength=0.5, reach=0.14)
    save('saw', {'Disc': parts})


# ---------------------------------------------------------------- ufo


def ufo():
    # Saucer. Violet lacquer over a brushed dish with a chrome bumper.
    shell = k.lathe([(0.725, 0.005), (0.715, 0.04), (0.67, 0.078), (0.6, 0.108), (0.52, 0.135), (0.455, 0.152), (0.4, 0.155)], 56)
    k.paint(shell, lambda p, n: k.mix(0x3D0FB8, 0x7636FF, ease(math.hypot(p.x, p.y), 0.76, 0.44) + 0.1), 'lacquer')
    dish = k.lathe([(0.725, -0.03), (0.69, -0.075), (0.6, -0.125), (0.48, -0.165), (0.36, -0.185), (0.33, -0.2), (0.3, -0.2),
                    (0.285, -0.17), (0.0, -0.165)], 48)
    saucer = [shell, k.paint(dish, lambda p, n: k.mix(0x7C86B8, 0xC9D3F2, ease(p.z, -0.2, -0.03)), 'brushed')]
    bumper = k.lathe([(0.715, -0.05), (0.752, -0.045), (0.775, -0.012), (0.768, 0.02), (0.74, 0.036), (0.708, 0.03)], 56, closed=True)
    saucer.append(k.paint(bumper, 0xE8EEFF, 'metal', 60))
    saucer.append(k.paint(k.move(k.torus(0.768, 0.014, 56, 5), z=-0.052), 0x25FFC8, 'glow'))
    saucer.append(k.paint(k.move(k.torus(0.31, 0.024, 32, 6), z=-0.196), 0x25FFC8, 'glow'))
    saucer.append(k.paint(k.lathe([(0.0, -0.172), (0.2, -0.176), (0.25, -0.17)], 32), 0x0FBFA0, 'glow'))
    # Bulbs in brass sockets with raised ribs between them.
    for i in range(10):
        a = TAU * i / 10
        n = Vector((0.36 * cos(a), 0.36 * sin(a), 1))
        p = Vector((0.622 * cos(a), 0.622 * sin(a), 0.1))
        bulb = k.lathe([(0.046, -0.01), (0.048, 0.012), (0.037, 0.034), (0.019, 0.046), (0, 0.05)], 10)
        saucer.append(k.paint(k.seat(bulb, p, n), lambda q, m: k.mix(0xF08A10, 0xFFE58A, ease(m.z, 0.25, 0.95)), 'glow', 80))
        socket = k.lathe([(0.046, 0.0), (0.05, 0.022), (0.062, 0.02), (0.07, 0.004), (0.072, -0.02)], 12)
        saucer.append(k.paint(k.seat(socket, p, n), 0xFFC04A, 'metal', 60))
        b = a + TAU / 20
        rib = [(0.71, 0.046), (0.66, 0.088), (0.59, 0.118), (0.51, 0.144), (0.47, 0.155)]
        strip = k.tube([(r * cos(b), r * sin(b), z) for r, z in rib], 0.0125, 6, 8)
        saucer.append(k.paint(strip, 0xBDA4FF, 'lacquer', 80))

    # Cockpit: brass collar, dark floor and the clear dome.
    collar = k.lathe([(0.395, 0.14), (0.395, 0.19), (0.412, 0.205), (0.445, 0.206), (0.468, 0.19), (0.478, 0.16), (0.49, 0.136)], 40)
    cabin = [k.paint(collar, 0xFFBE45, 'metal', 50)]
    cabin.append(k.paint(k.lathe([(0.4, 0.17), (0.2, 0.18), (0, 0.18)], 40), 0x2A1670, 'satin'))
    for i in range(12):
        a = TAU * (i + 0.5) / 12
        cabin += fine([k.paint(ball(0.014, at=(0.464 * cos(a), 0.464 * sin(a), 0.196), segments=7, rings=4), 0xFFE7A6, 'metal', 80)])
    dome = [(0.42 * cos(t) ** 0.94, 0.196 + 0.535 * sin(t)) for t in (pi / 2 * i / 9 for i in range(10))]
    dome[-1] = (0, dome[-1][1])
    glass = k.paint(k.lathe(dome, 36), lambda p, n: k.mix(0x7FE3FF, 0xE6FBFF, ease(p.z, 0.2, 0.7)), 'glass', 80)

    # Pilot: a round lime alien that looks back at the chase camera.
    face = k.sphere(1, 28, 18)
    for v in face.data.vertices:
        c = v.co
        wide = 1 + 0.13 * c.z - 0.06 * c.z * c.z
        c.x, c.y, c.z = c.x * 0.262 * wide, c.y * 0.222 * wide, c.z * 0.198
    k.move(face, z=0.425)
    lime = lambda p, n: k.mix(0x3FA512, 0x9BEA22, ease(n.z, -0.9, 0.8))
    pilot = [k.paint(face, lime, 'lacquer', 80)]
    body = k.lathe([(0, 0.17), (0.15, 0.17), (0.165, 0.2), (0.14, 0.25), (0.09, 0.285), (0, 0.29)], 28)
    pilot.append(k.paint(body, lambda p, n: k.mix(0xD94C9A, 0xFF7CC0, ease(n.z, -0.2, 0.8)), 'satin', 50))
    pilot.append(k.paint(k.move(k.torus(0.1, 0.022, 20, 6), z=0.268), 0xFFF2DA, 'satin'))
    tree = BVHTree.FromPolygons([v.co.copy() for v in face.data.vertices], [list(f.vertices) for f in face.data.polygons])

    def on_face(x, z, out=0.0):
        hit, n, *_ = tree.ray_cast(Vector((x, -1, z)), Vector((0, 1, 0)))
        return hit + n * out, n

    for s in (-1, 1):
        p, n = on_face(s * 0.108, 0.437)
        eye = k.move(k.sphere(1, 20, 12), rz=s * 24, s=(0.066, 0.082, 0.032))
        pilot.append(k.paint(k.seat(eye, p, n, pi), 0x0B0A1E, 'lacquer', 80))
        for x, z, r in ((-0.022, 0.032, 0.0185), (0.02, -0.03, 0.0095)):
            q, m = on_face(s * 0.108 + x, 0.437 + z, 0.029)
            pilot.append(k.paint(ball(r, r, r, q, 10, 7), 0xFFFFFF, 'lacquer', 80))
        p, n = on_face(s * 0.178, 0.36)
        pilot.append(k.paint(k.seat(k.move(k.sphere(1, 10, 6), s=(0.034, 0.02, 0.01)), p, n), 0xFF8FA3, 'satin', 80))
        stalk = [(s * 0.075, 0.0, 0.59), (s * 0.1, 0.0, 0.645), (s * 0.145, -0.005, 0.672)]
        pilot.append(k.paint(k.tube(stalk, 0.0125, 8, 10), 0x6FCB25, 'lacquer', 80))
        pilot.append(k.paint(ball(0.03, at=(s * 0.15, -0.005, 0.674), segments=14, rings=9), 0xFFC21F, 'glow', 80))
    smile = [on_face(x, 0.352 + 9.5 * x * x, 0.002)[0] for x in (-0.052, -0.035, -0.0175, 0, 0.0175, 0.035, 0.052)]
    pilot.append(k.paint(k.tube(smile, 0.0085, 5, 12), 0x17401A, 'satin', 80))

    # Waving paw, modelled around its wrist.
    paw = [ball(0.052, 0.034, 0.055, (0, 0, 0.062), 18, 12), ball(0.03, 0.026, 0.05, (0, 0, 0.012), 14, 9)]
    paw += [k.move(ball(0.02, 0.019, 0.04, (0, 0, 0.1), 12, 8), ry=turn, z=0.02) for turn in (-36, 0, 36)]
    paw = k.paint(k.remeshed(paw, 0.008, 4, 0.16), lime, 'lacquer', 80)

    k.occlude(saucer + cabin + pilot, strength=0.55, reach=0.3)
    save('ufo', {'Disc': saucer, 'Cabin': cabin, 'Dome': [glass], 'Pilot': pilot, 'Paw': [paw]})


# ---------------------------------------------------------------- gold


def gold():
    warm = lambda p, n: k.mix(0xFFA51E, 0xFFCF58, 0.2 + 0.8 * ease(n.z, -0.6, 1))
    columns = 128
    # Reeded edge, like a coin.
    edge = lambda r, z, cut: [polar(r - (cut if i % 2 else 0), TAU * i / columns, z) for i in range(columns)]
    reeds = k.sheet([edge(0.752, 0.098, 0), edge(0.768, 0.08, 0.011), edge(0.768, -0.08, 0.011), edge(0.752, -0.098, 0)], tube=True)
    parts = [k.paint(reeds, warm, 'metal', 20)]
    for s in (1, -1):
        face = []
        rim = k.lathe([(0.753, 0.097), (0.742, 0.11), (0.72, 0.114), (0.694, 0.108), (0.676, 0.088), (0.664, 0.066)], 72)
        face.append(k.paint(rim, warm, 'metal', 60))
        field = k.lathe([(0.668, 0.068), (0.55, 0.064), (0.42, 0.062), (0.2, 0.062), (0, 0.062)], 64)
        face.append(k.paint(field, lambda p, n: k.mix(0xF08C14, 0xFFB22E, 0.5 + 0.5 * ease(p.y, -0.5, 0.5)), 'brushed', 60))
        inner = k.lathe(k.rounded([(0.398, 0.055), (0.436, 0.055), (0.436, 0.092), (0.398, 0.092)], [0, 0.015, 0.015, 0], 2), 64, closed=True)
        face.append(k.paint(inner, warm, 'metal', 60))
        bolt = [(-0.06, 0.34), (-0.19, -0.055), (-0.035, -0.055), (-0.1, -0.345), (0.205, 0.07), (0.055, 0.07), (0.155, 0.34)]
        mark = k.prism(bolt, 0.13, 0.034, 2)
        face.append(k.paint(flat(mark, 0.062), 0xFFC648, 'metal', 24))
        beads = 40 if s > 0 else 0
        face += fine([k.paint(b, warm, 'metal', 80) for b in dots(0.637, 0.066, beads, lambda i: k.lathe([(0.02, 0), (0.0165, 0.012), (0, 0.019)], 8))])
        if s > 0:
            # Rubies in gold cups, with stars between them.
            for i in range(12):
                a = 30 * i
                if i % 2:
                    star = [polar(0.05 if j % 2 == 0 else 0.022, TAU * j / 10) for j in range(10)]
                    o = k.paint(flat(k.prism([(p.x, p.y) for p in star], 0.045, 0.008, 1), 0.066), warm, 'metal', 20)
                    face.append(k.move(k.move(o, x=0.535), rz=a))
                    continue
                cup = k.lathe([(0.058, 0.06), (0.056, 0.084), (0.047, 0.09), (0.043, 0.08)], 18)
                gem = k.lathe([(0.046, 0.078), (0.044, 0.088), (0.026, 0.108), (0, 0.108)], 8)
                face.append(k.move(k.move(k.paint(cup, warm, 'metal', 50), x=0.535), rz=a))
                face.append(k.move(k.move(k.paint(gem, lambda p, n: k.mix(0x7D0020, 0xD8062C, ease(n.z, 0.2, 1)), 'lacquer', 12), x=0.535), rz=a))
        else:
            for p in face[:2] + fine(face[2:]):
                k.move(p, rx=180)
        parts += face
    k.occlude(parts, strength=0.42, reach=0.12, tint=0xA84A00)
    save('gold', {'Disc': parts})


# ---------------------------------------------------------------- shark

# A shark that circles a round pool board. It is modelled straight, nose to
# +Y, then curled around the board. Columns are y, half width, height above
# and below the middle, and the middle itself.
HULL = [(-1.1, 0.03, 0.036, 0.036, 0.03), (-0.95, 0.052, 0.062, 0.056, 0.028), (-0.7, 0.092, 0.1, 0.09, 0.018),
        (-0.4, 0.15, 0.142, 0.132, 0.008), (-0.05, 0.208, 0.172, 0.16, 0), (0.3, 0.238, 0.188, 0.17, 0),
        (0.65, 0.25, 0.192, 0.175, 0), (0.9, 0.236, 0.176, 0.165, 0), (1.08, 0.192, 0.142, 0.138, 0.005),
        (1.19, 0.128, 0.097, 0.095, 0.01), (1.25, 0.062, 0.052, 0.052, 0.012)]
BEND, NOSE, RISE = 0.515, math.radians(184), 0.065


def hull(y, a, grow=0.0):
    w, up, down, mid = spline(HULL, y)
    c, s = cos(a), sin(a)
    h = up if s > 0 else down
    return Vector(((w + grow) * math.copysign(abs(c) ** 0.9, c), y, mid + (h + grow) * math.copysign(abs(s) ** 0.9, s)))


def blade(sections, n=8, name='blade'):
    """Tapered fin from (front y, back y, height, half thickness) sections."""
    rows = []
    for front, back, z, thick in sections:
        row = []
        for side in (1, -1):
            for i in range(n):
                t = i / n if side > 0 else 1 - i / n
                t = 0.5 - 0.5 * cos(pi * t)
                half = thick * (2.3 * math.sqrt(t) * (1 - t) ** 0.8) + 0.008
                row.append((side * half * (1 if 0 < t < 1 else 0), front + (back - front) * t, z))
        rows.append(row)
    return k.sheet(rows, tube=True, fill=True, name=name)


def curl(obj, anchor=None):
    """Bend around the board. With an anchor the part keeps its shape."""
    def place(p):
        a = NOSE + (p.y - 1.25) / BEND
        return a, polar(BEND + p.x, a, p.z + RISE)
    if anchor is not None:
        a, at = place(Vector(anchor))
        obj.data.transform(Matrix.Translation(at) @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Translation(-Vector(anchor)))
        return obj
    for v in obj.data.vertices:
        v.co = place(v.co)[1]
    obj.data.update()
    return obj


def shark():
    steps = [-1.1 + 2.35 * i / 60 for i in range(61)]
    pieces = [k.sheet([[hull(y, TAU * j / 36) for j in range(36)] for y in steps], tube=True, fill=True)]
    pieces += [ball(0.03, 0.04, 0.036, (0, -1.1, 0.03)), ball(0.062, 0.03, 0.052, (0, 1.248, 0.012))]
    # The crescent tail leans over, so the camera above sees its full shape.
    for lobe in ([(-0.9, -1.13, 0.0, 0.055), (-0.99, -1.15, 0.1, 0.045), (-1.075, -1.19, 0.19, 0.036), (-1.15, -1.225, 0.265, 0.026), (-1.2, -1.24, 0.305, 0.016)],
                 [(-0.9, -1.13, 0.0, 0.055), (-0.99, -1.14, -0.09, 0.043), (-1.07, -1.165, -0.17, 0.032), (-1.13, -1.18, -0.225, 0.018)]):
        pieces.append(k.move(blade(lobe), ry=52, z=0.03))
    pieces.append(blade([(0.5, -0.02, 0.1, 0.06), (0.41, 0.0, 0.215, 0.05), (0.3, 0.018, 0.295, 0.038), (0.2, 0.01, 0.35, 0.027), (0.12, 0.012, 0.378, 0.017)]))
    pieces.append(blade([(-0.48, -0.68, 0.08, 0.032), (-0.56, -0.69, 0.15, 0.023), (-0.62, -0.695, 0.185, 0.014)]))
    for s in (-1, 1):
        fin = blade([(0.72, 0.38, 0.13, 0.05), (0.64, 0.34, 0.235, 0.042), (0.52, 0.29, 0.3, 0.03), (0.42, 0.27, 0.33, 0.018)])
        # The outer fin is shorter, to stay inside the grip radius.
        pieces.append(k.move(k.move(fin, s=(1, 1, 0.84 if s > 0 else 1)), ry=s * 98, z=0.01))
    skin = slim(k.remeshed(pieces, 0.0125, 5), 4300)

    # Countershading. White below a line that runs from lip to tail.
    def belly(p):
        line = 0.0 - 0.012 * sin(p.y * 7) - 0.6 * ease(-p.y, 0.55, 0.9)
        wide = spline(HULL, clamp(p.y, -1.1, 1.25))[0]
        return max(p.z - line, abs(p.x) - wide - 0.012)

    REACH, MIDDLE = 1.12, 0.9
    upper = lambda u: 0.012 + 0.062 * u * u
    lower = lambda u: -0.098 + 0.145 * u * u

    def mouth(p):
        if p.y < MIDDLE:
            return -1.0
        u = math.atan2(p.x, p.y - MIDDLE) / REACH
        return min(upper(u) - p.z, p.z - lower(u), (1 - abs(u)) * 0.5)

    smooth = BVHTree.FromPolygons([v.co.copy() for v in skin.data.vertices], [list(f.vertices) for f in skin.data.polygons])

    def lip(u, z, out=0.0):
        d = Vector((sin(u * REACH), cos(u * REACH), 0))
        hit, n, *_ = smooth.ray_cast(Vector((0, MIDDLE, z)) + d * 2, -d)
        return hit + n * out

    k.score(skin, belly, (-0.005, 0.005))
    k.score(skin, mouth, (-0.003, 0.003, 0.024))
    skin.data.update()
    # Paint from the field as it was before the mouth is pushed in.
    depth = [mouth(v.co) for v in skin.data.vertices]
    normals = [v.normal.copy() for v in skin.data.vertices]
    for v, n, m in zip(skin.data.vertices, normals, depth):
        if m > 0.0031:
            v.co -= n * 0.05 * ease(m, 0.003, 0.028)
    order = iter(depth)

    def hide(p, n):
        m = next(order)
        if m > 0.0005:
            return k.mix(0x8C1136, 0x3A0418, ease(m, 0.0, 0.026))
        white = k.mix(0xB9CBEF, 0xEEF2FA, ease(n.z, -1, 0.1))
        blue = k.mix(0x0B50C4, 0x2E9BFF, ease(n.z, -0.2, 0.95) * 0.9 + 0.1 * grain(p, 4))
        return white if belly(p) < 0 else blue

    parts = [curl(k.paint(skin, hide, 'lacquer', 70))]
    add = lambda obj, color, finish='lacquer', anchor=None, crease=80: parts.append(curl(k.paint(obj, color, finish, crease), anchor))

    add(ball(0.085, 0.075, 0.024, (0, 1.13, -0.058)), 0xFF6E8E)
    for up, count, size in ((False, 9, 0.052), (True, 8, 0.04)):
        for i in range(count):
            u = (2 * i / (count - 1) - 1) * (0.8 if up else 0.84)
            z = lower(u) - 0.002 if up else upper(u) + 0.006
            s = size * (1 - 0.35 * abs(u))
            p = lip(u, z, -0.01)
            tooth = k.lathe([(0, s * 1.25), (s * 0.16, s * 1.16), (s * 0.34, s * 0.7), (s * 0.5, 0), (s * 0.42, -s * 0.35)], 7)
            tooth.data.transform(Matrix.Diagonal((1, 0.62, 1 if up else -1, 1)))
            if not up:
                tooth.data.flip_normals()
            k.move(k.move(tooth, rz=-math.degrees(u * REACH)), *p)
            add(tooth, 0xFFFDF2, anchor=p)
    for s in (-1, 1):
        # Eyes bulge above the head, so they read from behind and above.
        c = Vector((s * 0.15, 0.95, 0.128))
        look = Vector((s * 0.55, 0.62, 0.45)).normalized()
        add(ball(0.073, at=c, segments=18, rings=11), 0xF1F3F8, anchor=c)
        add(k.seat(k.move(k.sphere(1, 18, 10), s=(0.046, 0.046, 0.02)), c + look * 0.06, look), 0x0A0B20, anchor=c)
        add(ball(0.0135, at=c + look * 0.075 + Vector((-0.012, 0.004, 0.022)), segments=8, rings=6), 0xFFFFFF, anchor=c)
        lid = [(0.079 * sin(t), 0.079 * cos(t)) for t in (1.12 * i / 7 for i in range(8))]
        lid += [(0.069 * sin(1.12), 0.069 * cos(1.12)), (0, 0.064)]
        add(k.seat(k.lathe(lid, 18), c, (-s * 0.4, -0.75, 0.8)), lambda p, n: k.mix(0x0B50C4, 0x2E9BFF, ease(n.z, -0.2, 0.95)), anchor=c, crease=50)
        for i in range(3):
            y = 0.66 - 0.05 * i
            gill = [hull(y - 0.012 * sin(pi * j / 6), (0.72 - 0.13 * j) if s > 0 else pi - (0.72 - 0.13 * j), -0.001) for j in range(7)]
            add(k.tube(gill, lambda t: 0.003 + 0.0075 * sin(pi * t), 5, 9), 0x0A3C93, 'satin')

    # Pool board: orange bumper, deep aqua water and foam ripples.
    rim = [(0.0, -0.125), (0.58, -0.125), (0.68, -0.112), (0.735, -0.078), (0.752, -0.035), (0.74, 0.008), (0.708, 0.026), (0.678, 0.014), (0.664, -0.03)]
    parts.append(k.paint(k.lathe(rim, 64), lambda p, n: k.mix(0xDB5208, 0xFF9A24, ease(n.z, -0.6, 0.9)), 'lacquer', 50))
    rows = []
    for i in range(15):
        r = 0.67 * i / 14
        rows.append([polar(max(r, 0.001), TAU * j / 44, -0.022 + 0.0065 * sin(r * 44 + 1.1 * sin(3 * TAU * j / 44))) for j in range(44)])
    water = lambda p, n: k.mix(0x4FF0DC, 0x0B86D8, ease(math.hypot(p.x, p.y), 0.05, 0.55) + 0.25 * grain(p, 6))
    parts.append(k.paint(k.sheet(rows, tube=True), water, 'lacquer', 80))
    for r, fat in ((0.11, 0.007), (0.215, 0.009)):
        foam = [polar(r + 0.004 * sin(a * 3 + r * 30), a, -0.014) for a in (TAU * j / 40 for j in range(40))]
        loop = k.sheet([[p + polar(fat * cos(b), TAU * j / 40, fat * 0.8 * sin(b)) for b in (TAU * m / 5 for m in range(5))] for j, p in enumerate(foam)], wrap=True, tube=True)
        parts.append(k.paint(loop, 0xE9FBFF, 'satin', 80))
    k.occlude(parts, strength=0.5, reach=0.22, tint=0x101A5A)
    save('shark', {'Disc': parts}, low=3300)


# ---------------------------------------------------------------- meteor


def meteor():
    rng = random.Random(40)
    count = 58
    seeds = []
    for i in range(count):
        z = 1 - (i + 0.5) * 2 / count
        a = i * 2.39996 + rng.uniform(-0.22, 0.22)
        z = clamp(z + rng.uniform(-0.04, 0.04), -0.98, 0.98)
        seeds.append(polar(math.sqrt(1 - z * z), a, z))

    def shape(d, lift=0.0):
        """Direction to a point on a lumpy, flattened boulder."""
        rough = 1 + 0.022 * grain(d, 1.9) + 0.014 * grain(d, 5)
        side = math.hypot(d.x, d.y)
        r = (0.755 * side ** 0.78 * rough) + lift * side
        z = math.copysign(0.195 * abs(d.z) ** 0.72 * rough + lift * abs(d.z), d.z)
        return Vector((d.x / max(side, 1e-6) * r, d.y / max(side, 1e-6) * r, z))

    # Crust: one plate per cell, with a gap that shows the melt below.
    plates = []
    for i, seed in enumerate(seeds):
        if i in (6, 13, 20, 45):
            continue  # A plate has burnt away, leaving a pool of lava.
        ico = bmesh.new()
        bmesh.ops.create_icosphere(ico, subdivisions=4, radius=1)
        near = sorted((s for j, s in enumerate(seeds) if j != i), key=lambda s: (s - seed).length)[:9]
        for other in near:
            n = (other - seed).normalized()
            slit = 0.02 + 0.012 * rng.random()
            bmesh.ops.bisect_plane(ico, geom=ico.verts[:] + ico.edges[:] + ico.faces[:], dist=1e-5, plane_co=-n * slit, plane_no=n, clear_outer=True)
        if len(ico.faces) < 3:
            ico.free()
            continue
        tilt, high = polar(rng.uniform(0, 0.05), rng.uniform(0, TAU)), rng.uniform(-0.01, 0.016)
        for v in ico.verts:
            d = v.co.normalized()
            v.co = shape(d, high + tilt.dot(d - seed) + 0.012 * grain(d, 9, i))
        plate = k._from_bm('plate', ico)
        plate = k.modify(plate, 'SOLIDIFY', thickness=0.075, offset=-1)
        plate = k.bevelled(plate, 0.011, 1, 50)
        plates.append(plate)
    total = triangles(plates)
    plates = [k.decimated(p, min(1, 8200 / total)) for p in plates]

    def rock(p, n):
        d = Vector((p.x / 0.745, p.y / 0.745, p.z / 0.195))
        inside = ease(1.0 - d.length, 0.03, 0.2)
        c = k.mix(0x1B161B, 0x54443F, 0.3 + 0.35 * n.z + 0.6 * grain(p, 7))
        # Heat soaks into the walls of every crack.
        return c.lerp(k.linear(0xE8420A), 0.9 * inside)

    parts = [cushion(p, rock, 'matte') for p in plates]
    k.occlude(parts, strength=0.3, reach=0.08, tint=0x5A0A00)
    core = k.sphere(1, 48, 24)
    for v in core.data.vertices:
        v.co = shape(v.co.normalized(), -0.03)
    melt = lambda p, n: k.mix(0xD83402, 0xFFB52E, 0.5 + 0.9 * grain(p, 6)).lerp(k.linear(0xFFE9A0), ease(grain(p, 9, 5), 0.2, 0.6))
    save('meteor', {'Disc': parts, 'Melt': [k.paint(core, melt, 'glow', 80)]})


# ---------------------------------------------------------------- halo


def halo():
    gold_trim = lambda p, n: k.mix(0xD98214, 0xFFC652, ease(n.z, -0.7, 0.8))
    pearl = lambda p, n: k.mix(0xB9B4DC, 0xF6F3FF, ease(n.z, -0.8, 0.5))
    outer = k.rounded([(0.752, -0.052), (0.79, -0.036), (0.79, 0.036), (0.752, 0.052)], [0.006, 0.012, 0.012, 0.006], 1)
    inner = k.rounded([(0.628, -0.034), (0.646, -0.04), (0.646, 0.04), (0.628, 0.034)], 0.005, 1)
    frame = [k.paint(k.lathe(outer, 80, closed=True), pearl, 'lacquer', 60), k.paint(k.lathe(inner, 64, closed=True), gold_trim, 'metal', 60)]
    for i in range(10):
        # Slim bridges over and under the light, each with a cut crystal.
        a = 36 * i
        for s in (1, -1):
            bridge = k.prism([(0.622, -0.024), (0.66, -0.012), (0.72, -0.012), (0.768, -0.026), (0.768, 0.026), (0.72, 0.012), (0.66, 0.012), (0.622, 0.024)], 0.016, 0.005, 1)
            bridge = flat(bridge, 0.052)
            if s < 0:
                k.move(bridge, rx=180)
            bridge = cushion(k.move(bridge, rz=a), gold_trim, 'metal')
            frame += [bridge] if s > 0 else fine([bridge])
        gem = k.lathe([(0.021, 0.056), (0.025, 0.066), (0.012, 0.085), (0, 0.086)], 6)
        frame.append(k.paint(k.move(k.move(gem, x=0.69), rz=a), lambda p, n: k.mix(0x1AA8F0, 0x9BE8FF, ease(n.z, 0, 1)), 'lacquer', 10))
        # Fine points around the outside, like a crown seen from above.
        ray = k.lathe([(0.03, -0.004), (0.026, 0.006), (0.012, 0.014), (0, 0.04)], 10)
        frame.append(k.paint(k.move(k.move(ray, ry=90, x=0.759), rz=a + 18), 0xFFC043, 'metal', 60))
    k.occlude(frame, strength=0.3, reach=0.08, tint=0x8A3A00)
    light = k.paint(k.torus(0.698, 0.036, 80, 10), lambda p, n: k.mix(0xFF9A10, 0xFFE27A, ease(n.z, -0.2, 0.95)), 'glow', 80)
    # A second ring floats free inside with four sparkles.
    spark = [polar(0.062 if j % 2 == 0 else 0.016, TAU * j / 8) for j in range(8)]
    orbit = [k.paint(k.torus(0.5, 0.0095, 72, 6), 0xFFC24A, 'glow', 80)]
    for i in range(4):
        s = flat(k.prism([(p.x, p.y) for p in spark], 0.022, 0.006, 1))
        orbit.append(k.paint(k.move(k.move(s, x=0.5), rz=90 * i), 0xFFEFB8, 'glow', 20))
    # Veil of light. The game fades it towards the middle.
    veil = k.sheet([[polar(0.16 + (0.63 - 0.16) * i / 6, TAU * j / 56) for j in range(56)] for i in range(7)], tube=True)
    save('halo', {'Disc': frame + [light], 'Orbit': orbit, 'Veil': [k.paint(veil, 0xFFCB5C, 'glow', 80)]}, whole=('Veil',))


# ---------------------------------------------------------------- void


def void():
    rng = random.Random(77)
    # Containment ring: dark plum metal, a violet seam, brass claws and studs.
    plum = lambda p, n: k.mix(0x2B1F55, 0x8A78C8, ease(n.z, -0.5, 1))
    ring = k.rounded([(0.722, -0.035), (0.738, -0.064), (0.786, -0.05), (0.786, -0.014), (0.772, -0.01), (0.772, 0.01), (0.786, 0.014),
                      (0.786, 0.05), (0.738, 0.064), (0.722, 0.035)], [0.008, 0.012, 0.014, 0.003, 0.002, 0.002, 0.003, 0.014, 0.012, 0.008], 1)
    cage = [k.paint(k.lathe(ring, 84, closed=True), plum, 'metal', 50)]
    cage.append(k.paint(k.lathe([(0.773, 0.011), (0.781, 0.0), (0.773, -0.011)], 84), 0x8F2BFF, 'glow', 80))
    for i in range(4):
        a = 90 * i + 45
        for s in (1, -1):
            claw = [(0.745, 0, s * 0.055), (0.715, 0, s * 0.105), (0.635, 0, s * 0.145), (0.55, 0, s * 0.15)]
            prong = [k.paint(k.move(k.tube(claw, lambda t: 0.027 - 0.016 * t, 8, 12), rz=a), 0xFFBE45, 'metal', 80),
                     k.paint(k.move(ball(0.019, at=(0.545, 0, s * 0.15), segments=8, rings=6), rz=a), 0xC46BFF, 'glow', 80)]
            cage += prong if s > 0 else fine(prong)
        plate = k.move(block(0.075, 0.13, 0.15, 0.018), x=0.755)
        cage.append(cushion(k.move(plate, rz=a), 0xFFBE45, 'metal'))
    studs = lambda i: k.lathe([(0.013, 0), (0.01, 0.008), (0, 0.011)], 8)
    cage += fine([k.paint(b, 0xFFD78A, 'metal', 80) for b in dots(0.762, 0.056, 24, studs) if min((math.degrees(math.atan2(b.data.vertices[0].co.y, b.data.vertices[0].co.x)) - 45) % 90, 90) > 8])
    k.occlude(cage, strength=0.4, reach=0.1)

    core = k.paint(k.sphere(0.255, 26, 14), 0x000000, 'glow', 80)
    photon = k.paint(k.move(k.torus(0.268, 0.0125, 40, 5), rx=90), 0xFFD9A8, 'glow', 80)

    # Accretion disc. Streaks wind inwards and cool from white to violet.
    def gas(p, n):
        r, a = math.hypot(p.x, p.y), math.atan2(p.y, p.x)
        t = clamp((r - 0.29) / 0.37)
        w = a + 3.4 * t
        streak = 0.62 + 0.75 * noise.noise(Vector((cos(w) * 2.2, sin(w) * 2.2, t * 9))) + 0.35 * noise.noise(Vector((cos(w) * 5, sin(w) * 5, t * 22)))
        c = k.mix(0xFFF0C8, 0xFF8A2A, ease(t, 0.0, 0.3)).lerp(k.linear(0xE02BD0), ease(t, 0.2, 0.55)).lerp(k.linear(0x5A18E8), ease(t, 0.5, 0.95))
        c *= clamp(streak, 0.16, 1.25)
        return [min(1, x) for x in c]

    rows = []
    for i in range(13):
        t = i / 12
        rows.append([polar(0.285 + 0.385 * t, TAU * j / 72, 0.004 * sin(6 * TAU * j / 72 + 7 * t)) for j in range(72)])
    disc = k.paint(k.sheet(rows, tube=True), gas, 'glow', 80)

    # Broken rock and sparks on their way in.
    shards = []
    for i in range(13):
        a, r = TAU * i / 13 + rng.uniform(-0.15, 0.15), rng.uniform(0.36, 0.64)
        size = rng.uniform(0.022, 0.05)
        ico = bmesh.new()
        bmesh.ops.create_icosphere(ico, subdivisions=1, radius=1)
        for v in ico.verts:
            v.co *= rng.uniform(0.75, 1.2)
        rock = k._from_bm('shard', ico)
        k.move(rock, s=(size, size * 0.72, size * 0.6), rx=rng.uniform(0, 360), ry=rng.uniform(0, 360))
        k.move(rock, *polar(r, a, rng.uniform(0.07, 0.15) * rng.choice((1, 1, -1))))
        if i % 3 == 2:
            shards.append(k.paint(rock, 0xB45CFF, 'glow', 20))
        else:
            shards.append(k.paint(rock, lambda p, n: k.mix(0x2A2050, 0x9C8AE0, ease(n.z, -0.6, 1)), 'lacquer', 20))
    save('void', {'Cage': cage, 'Core': [core], 'Photon': [photon], 'Gas': [disc], 'Shards': shards}, whole=('Gas', 'Core', 'Photon'), low=4300)


makers = {'donut': donut, 'vinyl': vinyl, 'pizza': pizza, 'tire': tire, 'saw': saw, 'ufo': ufo, 'gold': gold,
          'shark': shark, 'meteor': meteor, 'halo': halo, 'void': void}
wanted = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else list(makers)
for disc in wanted:
    k.reset()
    makers[disc]()
