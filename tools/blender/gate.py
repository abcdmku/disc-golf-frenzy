"""The wormhole gate: a heavy ring that folds together around an open mouth.

Every model is built around +X (radial X, tangent Z, facing -Y) so the game
can instance it at any angle and slide or tilt it into place. Metres, with a
4.8 m clear opening.

    Segment  x8  armoured arc with hoses, louvres and a light channel
    Clamp    x4  yellow yoke with a Warp Core socket, on the diagonals
    Bracket  x4  slim joint cover on the quarters, so a low gate clears the deck
    Rotor    x1  brass inner ring, 4.8 m clear radius
"""

import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
import kit as k

ARMOUR = (0x8038ff, 0x3b0fb8)
STEEL = 0x8d8fc4
DARK = 0x2a2350
BRASS = 0xffb32c
PALE = 0xffdf8c
YELLOW = (0xffd620, 0xffab00)
CYAN = 0x38f2ff
MAGENTA = 0xff3fd2


def turn(obj, angle):
    return k.move(obj, ry=-angle)


def at(obj, r, angle=0, y=0, z=0):
    return turn(k.move(obj, x=r, y=y, z=z), angle)


def front(obj):
    return k.move(obj, rx=90)


def outward(obj):
    """Lathe axis +Z to radial +X."""
    return k.move(obj, ry=90)


def bolt(size=0.075):
    head = k.lathe([(size, 0), (size, size * 0.55), (size * 0.72, size * 0.85), (0, size * 0.85)], 6)
    return k.crisp(k.paint(front(head), PALE, 'metal', 30))


def graded(pair, low, high):
    return lambda p, n: k.mix(pair[0], pair[1], (math.hypot(p.x, p.z) - low) / (high - low))


def segment():
    parts = []
    frame = k.rounded([(5.13, -0.6), (5.27, -0.72), (5.83, -0.72), (5.97, -0.52), (5.97, 0.52), (5.84, 0.68), (5.13, 0.68)], 0.05, 1)
    body = k.bevelled(k.arc(frame, -21.7, 21.7, 9), 0.04, 1, 62)
    parts.append(k.crisp(k.paint(body, STEEL, 'brushed')))

    plate = k.rounded([(5.34, -0.7), (5.34, -0.84), (5.4, -0.9), (5.74, -0.9), (5.88, -0.76), (5.88, -0.62)], 0.03, 1)
    armour = k.bevelled(k.arc(plate, -14.5, 14.5, 7), 0.045, 2, 62)
    parts.append(k.crisp(k.paint(armour, graded(ARMOUR, 5.36, 5.86), 'lacquer')))
    # A second, smaller armour step on the rim.
    rim = k.rounded([(5.94, -0.36), (6.03, -0.3), (6.03, 0.3), (5.94, 0.36)], 0.02, 1)
    parts.append(k.crisp(k.paint(k.bevelled(k.arc(rim, -10, 10, 5), 0.03, 1, 62), ARMOUR[1], 'lacquer')))

    channel = [(5.17, -0.66), (5.185, -0.7), (5.255, -0.735), (5.275, -0.7)]
    parts.append(k.paint(k.arc(channel, -19.6, 19.6, 10), lambda p, n: k.mix(CYAN, 0x6fb0ff, abs(p.z) / 2.4), 'glow'))
    trim = [(5.29, -0.7), (5.295, -0.79), (5.325, -0.79), (5.335, -0.7)]
    parts.append(k.paint(k.arc(trim, -19.6, 19.6, 10), BRASS, 'metal'))

    # Louvres: three dark slots with a steel lip, in the middle of the armour.
    for z in (-0.34, 0, 0.34):
        slot = k.bevelled(k.box(0.27, 0.05, 0.17), 0.02, 1)
        parts.append(k.paint(at(slot, 5.57, y=-0.9, z=z), DARK, 'matte'))
        lip = k.bevelled(k.box(0.27, 0.07, 0.05), 0.014, 1)
        parts.append(k.crisp(k.paint(k.move(k.move(lip, rx=28), x=5.57, y=-0.93, z=z - 0.05), STEEL, 'brushed')))
    for a in (-12.3, 12.3):
        for r in (5.47, 5.7):
            parts.append(at(bolt(0.055), r, a, -0.895))

    # Two slack hoses between couplings on the outside of the ring.
    for y, tone, swell, size in ((-0.5, MAGENTA, 0.2, 0.066), (0.46, DARK, 0.24, 0.085)):
        line = []
        for i in range(7):
            t = i / 6
            a = math.radians(-18.5 + 37 * t)
            r = 5.95 + swell * math.sin(math.pi * t) + 0.035 * math.sin(t * 9)
            line.append((r * math.cos(a), y + 0.07 * math.sin(t * 7 + y), r * math.sin(a)))
        parts.append(k.paint(k.tube(line, size, 6, 18, caps=False), tone, 'rubber'))
        for side in (-1, 1):
            nut = k.lathe([(size * 1.05, -0.13), (size * 1.75, -0.1), (size * 1.75, 0.1), (size * 1.05, 0.13)], 8)
            parts.append(k.crisp(k.paint(at(nut, 5.97, side * 17.6, y), BRASS, 'metal', 30)))
    return parts


def crystal(size):
    """Hexagonal cut stone facing the player."""
    rows = [(0.86, -0.1), (1.0, 0.1), (0.62, 0.42), (0, 0.56)]
    return front(k.lathe([(r * size, z * size) for r, z in rows], 6))


def clamp():
    parts = []
    outline = [(5.16, -0.3), (5.55, -0.5), (6.2, -0.54), (6.56, -0.32), (6.56, 0.32), (6.2, 0.54), (5.55, 0.5), (5.16, 0.3)]
    yoke = k.prism(outline, 1.98, 0.1, 3)
    parts.append(k.crisp(k.paint(yoke, graded(YELLOW, 5.3, 6.6), 'lacquer')))
    # Steel jaws that bite the segments on both sides.
    for side in (-1, 1):
        jaw = k.bevelled(k.box(0.72, 1.74, 0.16), 0.045, 2)
        parts.append(k.crisp(k.paint(k.move(jaw, x=5.8, z=side * 0.58), STEEL, 'brushed')))
        for y in (-0.55, 0.0):
            pin = k.lathe([(0.1, 0), (0.1, 0.05), (0.06, 0.085), (0, 0.085)], 12)
            parts.append(k.paint(k.move(pin, x=5.95, y=y, z=side * 0.65, rx=0 if side > 0 else 180), PALE, 'metal'))

    # Core socket: brass bezel, dark cup, four claws and the stone.
    x = 5.84
    bezel = k.lathe([(0.3, -0.02), (0.31, 0.1), (0.36, 0.15), (0.43, 0.12), (0.47, 0.02), (0.47, -0.06)], 28)
    parts.append(k.paint(at(front(bezel), x, y=-0.98), BRASS, 'metal'))
    cup = k.lathe([(0.32, 0.05), (0.26, 0.0), (0, -0.0)], 20)
    parts.append(k.paint(at(front(cup), x, y=-0.98), DARK, 'matte'))
    stone = crystal(0.25)
    stone = k.paint(stone, lambda p, n: k.mix(0xa018ff, 0xff8ae8, 0.25 - n.y * 0.4 + n.z * 0.35), 'glow', 1)
    parts.append(at(stone, x, y=-1.0))
    for i in range(4):
        claw = k.bevelled(k.box(0.16, 0.1, 0.075), 0.022, 1)
        claw = k.move(k.move(claw, x=0.33, y=-1.13), ry=45 + i * 90)
        parts.append(k.crisp(k.paint(k.move(claw, x=x), PALE, 'metal')))

    # Ram: sleeve, chrome rod and cap along the radius.
    sleeve = k.lathe(k.rounded([(0, 6.5), (0.3, 6.5), (0.3, 6.72), (0.2, 6.8), (0, 6.8)], [0, 0, 0.03, 0.03, 0], 1), 18)
    parts.append(k.crisp(k.paint(outward(sleeve), STEEL, 'brushed')))
    rod = k.lathe([(0.12, 6.76), (0.12, 6.95)], 14)
    parts.append(k.paint(outward(rod), 0xf2f4ff, 'metal'))
    cap = k.lathe([(0.1, 6.92), (0.21, 6.94), (0.235, 7.0), (0.2, 7.07), (0, 7.1)], 18)
    parts.append(k.paint(outward(cap), BRASS, 'metal'))
    return parts


def bracket():
    parts = []
    outline = [(5.16, -0.2), (5.3, -0.3), (5.9, -0.3), (6.05, -0.18), (6.05, 0.18), (5.9, 0.3), (5.3, 0.3), (5.16, 0.2)]
    parts.append(k.crisp(k.paint(k.prism(outline, 1.84, 0.055, 2), graded(ARMOUR, 5.2, 6.0), 'lacquer')))
    bezel = k.lathe([(0.11, 0), (0.115, 0.06), (0.145, 0.08), (0.185, 0.05), (0.19, -0.02)], 18)
    parts.append(k.paint(at(front(bezel), 5.58, y=-0.92), BRASS, 'metal'))
    lamp = k.lathe([(0.12, 0.0), (0.09, 0.06), (0, 0.085)], 14)
    parts.append(k.paint(at(front(lamp), 5.58, y=-0.92), CYAN, 'glow'))
    for r in (5.3, 5.87):
        parts.append(at(bolt(0.05), r, 0, -0.915))
    return parts


def rotor():
    steps = 72
    f = 1 / math.cos(math.pi / steps)
    section = [(4.8, -0.34), (4.88, -0.5), (5.02, -0.5), (5.1, -0.4), (5.1, 0.42), (4.8, 0.42)]
    ring = k.arc([(r * f, y) for r, y in k.rounded(section, [0.03, 0.03, 0.02, 0, 0, 0.03], 1)], 0, 360, steps)
    parts = [k.crisp(k.paint(ring, lambda p, n: k.mix(0xff9d1a, 0xffc247, abs(n.y)), 'metal'))]
    for i in range(24):
        a = i * 15
        if i % 3 == 0:
            dash = k.arc([(4.895, -0.49), (4.905, -0.53), (4.995, -0.53), (5.005, -0.49)], a - 4.6, a + 4.6, 4)
            parts.append(k.paint(dash, MAGENTA, 'glow'))
        else:
            tooth = k.bevelled(k.box(0.13, 0.16, 0.24), 0.026, 1)
            parts.append(k.crisp(k.paint(at(tooth, 4.955, a, -0.5), DARK, 'brushed')))
    return parts


if __name__ == '__main__':
    k.reset()
    models = {'Segment': segment(), 'Clamp': clamp(), 'Bracket': bracket(), 'Rotor': rotor()}
    count = {'Segment': 8, 'Clamp': 4, 'Bracket': 4, 'Rotor': 1}
    total = 0
    k.clear_bore(models['Rotor'], 4.8)
    for name, parts in models.items():
        k.occlude(parts, strength=0.6, reach=0.5)
        n = sum(len(p.vertices) - 2 for o in parts for p in o.data.polygons)
        total += n * count[name]
        print('tris', name, n)
    print('tris all', total)
    k.export('public/arcade/gate/gate.glb', models)
