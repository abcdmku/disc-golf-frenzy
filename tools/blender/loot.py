"""Three hoops and the bolt coin.

Hoops are modelled at a scoring radius of 1 in the XZ plane, facing -Y. Every
inner edge sits on or outside that circle, so the opening is exactly the one
the physics tests. A lit rail hugs the opening in each world.
"""

import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
import kit as k

WORLDS = ('Beach', 'Candy', 'Neon')
DIAGONALS = (45, 135, 225, 315)


def fit(steps):
    """Push polygon corners out so the flats, not the corners, touch radius 1."""
    return 1 / math.cos(math.pi / steps)


def place(obj, angle, radius=0, y=0):
    """Take a part built on +X (radial X, tangent Z) round to an angle."""
    return k.move(k.move(obj, x=radius, y=y), ry=-angle)


def facing(obj):
    """Point a lathed part's +Z at the player."""
    return k.move(obj, rx=90)


def band(section, steps, scale=1, start=0, stop=360, name='band'):
    return k.arc([(r * scale, y) for r, y in section], start, stop, steps, name)


def span(section, steps, start, stop):
    """A band whose own step size decides how far its corners sit out."""
    return band(section, steps, fit(360 * steps / (stop - start)), start, stop)


def capsule(length, radius, sides=7):
    h = length / 2
    return k.lathe([(0, -h - radius), (radius * 0.8, -h - radius * 0.55), (radius, -h),
                    (radius, h), (radius * 0.8, h + radius * 0.55), (0, h + radius)], sides)


def rail(steps, low, color, inner=1.016, outer=1.05, face=-0.1):
    """The lit strip. Slightly domed so it still shows from the side."""
    f = fit(steps)
    mid = (inner + outer) / 2
    section = [(inner, face + 0.03), (inner + 0.004, face), (mid, face - 0.008), (outer - 0.004, face), (outer, face + 0.03)]
    if low:
        section = [(inner, face + 0.03), (inner + 0.005, face - 0.004), (outer - 0.005, face - 0.004), (outer, face + 0.03)]
    return k.paint(band(section, steps, f, name='rail'), color, 'glow')


def beach(low=False):
    """A lifebuoy: coral tube, white wraps, brass buckles and a slack rope."""
    steps = 40 if low else 56
    f = fit(steps)
    parts = []
    liner = k.rounded([(1.0, -0.088), (1.06, -0.088), (1.06, 0.088), (1.0, 0.088)], [0.02, 0, 0, 0.02], 1)
    parts.append(k.crisp(k.paint(band(liner, steps, f), 0xf0cf98, 'satin')))
    tube = k.rounded([(1.04, -0.116), (1.235, -0.116), (1.235, 0.116), (1.04, 0.116)], [0.045, 0.1, 0.1, 0.045], [1, 3][not low])
    tube = tube[:-2] + tube[-1:] if low else tube
    parts.append(k.paint(band(tube, steps, f, name='tube'), lambda p, n: k.mix(0xff6a0a, 0xf52a1c, (math.hypot(p.x, p.z) - 1.06) * 6), 'lacquer'))
    parts.append(rail(steps, low, 0xffe9a0))
    for a in DIAGONALS:
        wrap = k.rounded([(1.056, -0.129), (1.248, -0.129), (1.248, 0.129), (1.056, 0.129)], [0.03, 0.1, 0.1, 0.03], 1 if low else 3)
        cloth = band(wrap, 3 if low else 5, f, a - 12, a + 12)
        if not low:
            cloth = k.bevelled(cloth, 0.008, 1, 60)
        parts.append(k.crisp(k.paint(cloth, 0xffffff, 'satin')))
        lamp = facing(k.lathe([(0.036, -0.01), (0.036, 0.006), (0.026, 0.014), (0, 0.018)], 8 if low else 12))
        parts.append(k.paint(place(lamp, a, 1.146, -0.13), 0xffd24a, 'glow'))
        bezel = facing(k.lathe([(0.036, -0.01), (0.036, 0.01), (0.044, 0.017), (0.054, 0.01), (0.056, -0.01)], 8 if low else 16))
        parts.append(k.paint(place(bezel, a, 1.146, -0.13), 0xffc043, 'metal'))
        if low:
            continue
        for side in (-1, 1):
            eye = k.torus(0.022, 0.009, 8, 4)
            parts.append(k.paint(place(eye, a + side * 14.5, 1.25), 0xffc043, 'metal'))
        line = []
        for i in range(6):
            t = i / 5
            b = math.radians(a + 14.5 + 61 * t)
            r = 1.252 + 0.05 * math.sin(math.pi * t) ** 0.8
            line.append((r * math.cos(b), 0, r * math.sin(b)))
        rope = k.tube(line, 0.0165, 4, 15, caps=False)
        parts.append(k.paint(rope, 0xfff0c9, 'matte'))
    return parts


def icing(steps, low, grow=0.0):
    """A glossy coat over the front of the ring with a soft dripping edge."""
    import bmesh
    bm = bmesh.new()
    rows = []
    span = 5 if low else 8
    for i in range(steps):
        a = math.tau * i / steps
        drip = 0.5 + 0.5 * math.sin(a * 9 + 1.3 * math.sin(a * 4))
        drip = drip ** 1.6 * (0.72 + 0.28 * math.sin(a * 5 + 1))
        outer = math.radians(74 + 46 * drip)
        inner = math.radians(-24 - 5 * math.sin(a * 11 + 2))
        row = []
        for j in range(span + 1):
            t = j / span
            phi = inner + (outer - inner) * t
            lip = min(1, 3.2 * min(t, 1 - t)) ** 0.5
            r = 0.1 + 0.026 * lip + 0.005 * drip * t
            row.append(bm.verts.new(((1.118 + r * math.sin(phi)) * math.cos(a), -r * math.cos(phi) * 1.04, (1.118 + r * math.sin(phi)) * math.sin(a))))
        rows.append(row)
    for a, b in zip(rows, rows[1:] + rows[:1]):
        for j in range(span):
            bm.faces.new([a[j], a[j + 1], b[j + 1], b[j]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return k._from_bm('icing', bm)


def candy(low=False):
    """A doughnut: chocolate ring, mint icing and a few big sprinkles."""
    steps = 40 if low else 64
    f = fit(steps)
    parts = []
    sides = 8 if low else 12
    dough = [(1.118 - 0.118 * math.cos(math.tau * i / sides), 0.118 * math.sin(math.tau * i / sides)) for i in range(sides)]
    parts.append(k.paint(band(dough, steps, f, name='dough'), lambda p, n: k.mix(0x8a3b1c, 0x5a1f1c, 0.5 + p.y * 6), 'satin'))
    coat = icing(48 if low else 108, low)
    parts.append(k.paint(coat, lambda p, n: k.mix(0x7dffdc, 0x18d3b4, (math.hypot(p.x, p.z) - 1.06) * 6.5), 'lacquer', 70))
    parts.append(rail(steps, low, 0xfff3c4, 1.014, 1.054, -0.096))
    tones = (0xff3f8e, 0xffffff, 0xffd02e, 0xff3f8e, 0xffffff, 0x8a4bff)
    count = 10 if low else 18
    for i in range(count):
        a = 360 * i / count + 7 * math.sin(i * 5.1)
        if min(abs(a % 360 - d) for d in DIAGONALS) < 9:
            continue
        phi = math.radians(14 + 21 * math.sin(i * 2.4))
        # Lay each sprinkle on the coat, turned about the surface normal.
        bit = k.move(capsule(0.038, 0.0135, 5 if low else 7), ry=i * 67 % 180)
        bit = k.move(bit, y=-0.134)
        bit = k.move(bit, rz=math.degrees(phi))
        parts.append(k.paint(place(bit, a, 1.118), tones[i % len(tones)], 'lacquer'))
    for a in DIAGONALS:
        drop = facing(k.lathe([(0.05, -0.02), (0.052, 0.004), (0.046, 0.03), (0.03, 0.05), (0.012, 0.057), (0, 0.058)], 8 if low else 16))
        parts.append(k.paint(place(drop, a, 1.136, -0.118), lambda p, n: k.mix(0xff2f86, 0xffa6cf, -n.y * 1.1 - 0.1), 'glow'))
        cup = facing(k.lathe([(0.046, -0.02), (0.05, 0.012), (0.062, 0.016), (0.07, 0.004), (0.068, -0.03)], 8 if low else 18))
        parts.append(k.paint(place(cup, a, 1.136, -0.118), 0xffffff, 'lacquer'))
    return parts


def neon(low=False):
    """A flight ring: indigo armour over steel, with four yellow thrusters."""
    steps = 40 if low else 64
    f = fit(steps)
    parts = []
    frame = k.rounded([(1.0, -0.08), (1.066, -0.08), (1.066, -0.06), (1.17, -0.06), (1.17, 0.07), (1.0, 0.07)],
                      [0.016, 0, 0, 0.02, 0.02, 0.016], 1)
    parts.append(k.crisp(k.paint(band(frame, steps, f, name='frame'), 0xaab4e8, 'brushed')))
    parts.append(rail(steps, low, 0x35f4ff, 1.014, 1.056, -0.088))
    for a in DIAGONALS:
        plate = k.rounded([(1.068, -0.11), (1.17, -0.11), (1.218, -0.06), (1.218, 0.06), (1.17, 0.1), (1.068, 0.1)], 0.012, 1)
        armour = band(plate, 7 if low else 11, f, a + 10, a + 80)
        if not low:
            armour = k.bevelled(armour, 0.01, 2, 60)
        parts.append(k.crisp(k.paint(armour, lambda p, n: k.mix(0x7a55ff, 0x3a1fd0, (math.hypot(p.x, p.z) - 1.07) * 6.5), 'lacquer')))
        # One short magenta inlay per plate.
        inlay = k.arc([(1.108, -0.115), (1.134, -0.115), (1.134, -0.1), (1.108, -0.1)], a + 32, a + 58, 3 if low else 5)
        parts.append(k.paint(inlay, 0xff38c0, 'glow'))
        saddle = k.box(0.15, 0.2, 0.15)
        if not low:
            saddle = k.bevelled(saddle, 0.018, 2)
        parts.append(k.crisp(k.paint(place(saddle, a, 1.15, -0.005), 0x7f8ad0, 'brushed')))
        sides = 9 if low else 18
        pod = facing(k.lathe([(0, -0.2), (0.036, -0.185), (0.066, -0.12), (0.078, -0.03), (0.08, 0.09), (0.076, 0.115), (0.066, 0.122)], sides))
        parts.append(k.paint(place(pod, a, 1.222), lambda p, n: k.mix(0xffc414, 0xff8a00, p.y * 5), 'lacquer'))
        nozzle = facing(k.lathe([(0.07, 0.112), (0.07, 0.136), (0.063, 0.142), (0.055, 0.134), (0.05, 0.1)], sides))
        parts.append(k.paint(place(nozzle, a, 1.222), 0xe9ecff, 'metal'))
        flame = facing(k.lathe([(0.052, 0.106), (0.03, 0.118), (0, 0.122)], sides))
        parts.append(k.paint(place(flame, a, 1.222), 0xff4fc8, 'glow'))
    return parts


def far(world):
    """One bold ring and its lit rail. Used from 45 m out."""
    steps = 36
    body, accent, light = {
        'Beach': (0xff4a16, 0xffffff, 0xffe9a0),
        'Candy': (0x2fe3c2, 0xff5fa4, 0xfff3c4),
        'Neon': (0x5c3cf5, 0xffb010, 0x35f4ff),
    }[world]
    finish = 'lacquer'
    section = [(1.0, -0.085), (1.05, -0.105), (1.18, -0.105), (1.24, -0.02), (1.02, 0.09)]
    parts = []
    for a in DIAGONALS:
        wide = {'Beach': 15, 'Candy': 5, 'Neon': 5}[world]
        parts.append(k.paint(span(section, 7, a + wide, a + 90 - wide), body, finish, 50))
        bump = [(r + (0.035 if world != 'Beach' and r > 1.1 else 0.008 if r > 1.1 else 0), y * 1.06) for r, y in section]
        parts.append(k.paint(span(bump, 3 if world == 'Beach' else 1, a - wide, a + wide), accent, finish, 50))
    glow = [(1.008, -0.06), (1.012, -0.114), (1.06, -0.116)]
    strip = span(glow, steps, 0, 360)
    parts.append(k.paint(strip, light, 'glow'))
    return parts


BOLT = [(0.13, 0.62), (-0.36, -0.06), (-0.05, -0.06), (-0.17, -0.62), (0.36, 0.12), (0.05, 0.12), (0.3, 0.62)]


def coin(low=False):
    """Milled gold with a polished bolt standing proud of both faces."""
    steps = 24 if low else 72
    parts = []
    # A closed ring: recess wall, rounded rim and the reeded edge.
    half = [(0.76, 0.1), (0.8, 0.175), (0.87, 0.195), (0.95, 0.17), (1.0, 0.125)]
    if low:
        half = [(0.76, 0.1), (0.82, 0.18), (0.94, 0.18), (1.0, 0.1)]
    section = [(r, -y) for r, y in half] + [(r, y) for r, y in reversed(half)]
    rim = k.arc(section, 0, 360, steps, 'rim')
    if not low:
        # Reeds: pull every second column of the outer wall inwards.
        rows = len(section)
        for i, v in enumerate(rim.data.vertices):
            if (i // rows) % 2 and i % rows in (4, 5):
                v.co.x *= 0.972
                v.co.z *= 0.972
    parts.append(k.paint(rim, lambda p, n: k.mix(0xffb824, 0xffd65a, abs(p.y) * 5), 'metal', 42))
    for side in (1, -1):
        plate = k.move(k.lathe([(0.775, 0.1), (0, 0.108)], steps), rx=90 * side)
        parts.append(k.paint(plate, lambda p, n: k.mix(0xffc02c, 0xff9a10, math.hypot(p.x, p.z) * 1.25), 'brushed'))
        bolt = k.prism(BOLT, 0.14, 0 if low else 0.03, 2)
        bolt = k.move(k.move(bolt, y=-0.155), rz=0 if side > 0 else 180)
        parts.append(k.crisp(k.paint(bolt, 0xfff0a0, 'lacquer')))
    return parts


if __name__ == '__main__':
    k.reset()
    models = {}
    for world, make in zip(WORLDS, (beach, candy, neon)):
        models[world] = k.occlude(make(), strength=0.5, reach=0.16)
        models[world + 'Low'] = k.occlude(make(True), strength=0.45, reach=0.16, rays=24)
        models[world + 'Far'] = far(world)
    for parts in models.values():
        k.clear_bore(parts, 1)
    for name, parts in models.items():
        print('tris', name, sum(len(p.vertices) - 2 for o in parts for p in o.data.polygons))
    k.export('public/arcade/loot/hoops.glb', models)
    coins = {'Coin': k.occlude(coin(), strength=0.55, reach=0.3), 'CoinFar': k.occlude(coin(True), strength=0.5, reach=0.3)}
    for name, parts in coins.items():
        print('tris', name, sum(len(p.vertices) - 2 for o in parts for p in o.data.polygons))
    k.export('public/arcade/loot/coin.glb', coins)
