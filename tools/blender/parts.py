"""Upgrade hardware and power-ups that hang from a thrown disc.

Units are small and the game repeats them, so a maxed disc costs little to
download. X is right, Z is up and -Y is the rear, toward the player.

Mounted units (Fin, Nozzle, Coil, Mast) start at the end of an outrigger arm,
0.93 m from the disc's centre and 0.25 m below it, with -Y pointing outward.
Ring units (Collar, Bumper, Strip, Gyro) are centred on the disc instead.
Every model also has a lighter twin whose name ends in Low.
"""

import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
import bmesh
import kit as k

LOW = False
STEEL, DARK, NAVY = 0xa3accf, 0x23254a, 0x2c36a0
CHROME, BRASS, PALE, WHITE = 0xe8ecff, 0xffb52e, 0xffe08a, 0xffffff
CYAN, RASPBERRY, ORANGE, COPPER = 0x22d3ff, 0xff2d62, 0xff6a12, 0xff8142
VIOLET, RED, AMBER = 0x7a35ff, 0xff3f24, 0xffb01e
SKY, MINT, PINK, PERI = 0x2fd2ff, 0x35f096, 0xff5fc4, 0x6f8bff


def seg(n, least=6):
    return max(least, round(n * 0.42)) if LOW else n


def soft(obj, width, steps=2, angle=30):
    return obj if LOW else k.bevelled(obj, width, steps, angle)


def rear(obj):
    """Turn a lathed part so its +Z end faces the player."""
    return k.move(obj, rx=90)


def radial(obj):
    """Turn an XZ outline into the plane that holds the radius and the height."""
    return k.move(obj, rz=-90)


def sweep(section, start, stop, steps):
    """Sweep [(radius, height), ...] about Z. Angles run from +X toward the rear."""
    return k.move(k.arc(section, start, stop, steps), rx=90)


def prism(outline, depth, bevel=0.0, steps=2):
    return k.prism(outline, depth, 0 if LOW else bevel, steps)


def box(x, y, z, width=0.012):
    return soft(k.box(x, y, z), width, 1)


def solid(obj, color, finish='lacquer'):
    return k.crisp(k.paint(obj, color, finish))


def rise(a, b, low, high):
    return lambda p, n: k.mix(a, b, (p.z - low) / (high - low))


def arm(reach=0.42, drop=0.0):
    return [solid(k.move(box(0.085, reach, 0.05, 0.014), y=reach / 2 - 0.02, z=drop), STEEL, 'brushed')]


# --- Chassis and upgrades ---------------------------------------------------

def collar():
    n = seg(48, 14) if not LOW else 14
    ring = [(0.44, -0.275), (0.46, -0.195), (0.57, -0.185), (0.61, -0.21), (0.61, -0.27), (0.57, -0.295), (0.47, -0.295)]
    parts = [solid(sweep(ring, 0, 360, n), STEEL, 'brushed')]
    band = [(0.6, -0.262), (0.628, -0.256), (0.628, -0.222), (0.6, -0.216)]
    parts.append(k.paint(sweep(band, 0, 360, n), NAVY, 'lacquer'))
    # Flat, because the Halo disc is open in the middle.
    hub = k.lathe([(0, -0.208), (0.1, -0.208), (0.135, -0.222), (0.135, -0.27), (0.1, -0.29), (0, -0.29)], seg(24, 8))
    parts.append(k.paint(hub, NAVY, 'lacquer'))
    for i in range(3):
        spoke = k.move(box(0.34, 0.07, 0.045), x=0.3, z=-0.24)
        parts.append(solid(k.move(spoke, rz=30 + i * 120), STEEL, 'brushed'))
    if not LOW:
        for i in range(6):
            head = k.lathe([(0.022, 0), (0.022, 0.012), (0.013, 0.02), (0, 0.02)], 6)
            parts.append(k.paint(k.move(k.move(head, ry=90, x=0.627, z=-0.239), rz=i * 60 + 15), PALE, 'metal', 30))
    return parts


def fin():
    """Swept blade with a lit trailing edge."""
    parts = arm()
    foot = prism([(-0.06, -0.035), (0.15, -0.035), (0.17, 0.02), (0.1, 0.07), (-0.06, 0.07)], 0.1, 0.014, 1)
    parts.append(solid(radial(foot), NAVY, 'lacquer'))
    blade = prism([(-0.02, 0.05), (0.13, 0.05), (0.2, 0.24), (0.36, 0.5), (0.34, 0.53), (0.27, 0.53), (0.1, 0.33), (0.02, 0.17)], 0.044, 0.014, 2)
    parts.append(solid(radial(blade), rise(0x2438d8, 0x1aa6ff, 0.08, 0.5), 'lacquer'))
    edge = prism([(0.14, 0.05), (0.21, 0.236), (0.368, 0.492), (0.396, 0.478), (0.236, 0.222), (0.166, 0.04)], 0.026)
    parts.append(k.paint(radial(edge), CYAN, 'glow'))
    flash = prism([(0.06, 0.15), (0.11, 0.15), (0.165, 0.28), (0.135, 0.3)], 0.052, 0.004, 1)
    parts.append(solid(radial(flash), WHITE, 'satin'))
    return parts


def strip():
    """A 34 degree run of rim light in a dark housing, centred on the rear."""
    n = seg(10, 4)
    case = [(0.865, -0.3), (0.915, -0.3), (0.925, -0.285), (0.925, -0.25), (0.865, -0.245)]
    parts = [solid(sweep(case, 73, 107, n), DARK, 'satin')]
    parts.append(k.paint(sweep([(0.92, -0.285), (0.94, -0.28), (0.94, -0.258), (0.92, -0.252)], 74.5, 105.5, n), CYAN, 'glow'))
    return parts


# The player's hand holds the rim between these two angles. That stretch of
# every ring is its own model, so the game can tuck it away before a throw.
HAND = (-12, 40)


def split(make, steps):
    """Build a ring in two models: the long way round, and the hand's gap."""
    a, b = HAND
    gap = max(3, round(steps * (b - a) / 360))
    return make(b, 360 + a, steps - gap), make(a, b, gap)


def bumper(start, stop, steps):
    section = k.rounded([(0.775, -0.235), (0.885, -0.225), (0.885, -0.125), (0.775, -0.115)], [0.02, 0.042, 0.042, 0.02], 1 if LOW else 2)
    return [k.paint(sweep(section, start, stop, steps), lambda p, n: k.mix(RASPBERRY, 0xff6a8c, n.z), 'rubber', 50)]


def band(start, stop, steps):
    section = [(0.88, -0.19), (0.893, -0.187), (0.893, -0.163), (0.88, -0.16)]
    return [k.paint(sweep(section, start, stop, steps), WHITE, 'satin')]


def lit(start, stop, steps):
    section = [(0.89, -0.186), (0.902, -0.183), (0.902, -0.167), (0.89, -0.164)]
    return [k.paint(sweep(section, start, stop, steps), 0xff4f9a, 'glow')]


def studs(start, stop, steps):
    """Tread blocks. They alternate between the top and bottom shoulder."""
    parts = []
    count = round((stop - start) / 7.5)
    for i in range(count):
        a = start + (i + 0.5) * (stop - start) / count
        z = -0.226 if i % 2 else -0.124
        block = box(0.07, 0.085, 0.045, 0.014)
        parts.append(solid(k.move(k.move(block, x=0.872, z=z), rz=-a), 0xc4123f, 'rubber'))
    return parts


def nozzle():
    n = seg(18, 7)
    parts = arm(0.4, 0.0)
    shell = k.lathe([(0, -0.19), (0.045, -0.185), (0.085, -0.145), (0.102, -0.06), (0.102, 0.05), (0.09, 0.1)], n)
    parts.append(k.paint(k.move(rear(shell), y=-0.03, z=0.06), lambda p, m: k.mix(0xff8a1e, 0xff4a0a, 0.5 - p.z * 4), 'lacquer'))
    for z in ((0.055,) if LOW else (-0.07, 0.055)):
        hoop = k.lathe([(0.1, z - 0.016), (0.113, z - 0.01), (0.113, z + 0.01), (0.1, z + 0.016)], n)
        parts.append(k.paint(k.move(rear(hoop), y=-0.03, z=0.06), CHROME, 'metal'))
    bell = k.lathe([(0.086, 0.085), (0.1, 0.11), (0.104, 0.18), (0.098, 0.215), (0.086, 0.21), (0.084, 0.15), (0.06, 0.11), (0, 0.11)], n)
    parts.append(k.paint(k.move(rear(bell), y=-0.03, z=0.06), 0x8d93b8, 'metal'))
    ember = k.lathe([(0.078, 0.135), (0.045, 0.15), (0, 0.154)], n)
    parts.append(k.paint(k.move(rear(ember), y=-0.03, z=0.06), lambda p, m: k.mix(0xffe39a, ORANGE, math.hypot(p.x, p.z - 0.06) * 15), 'glow'))
    if not LOW:
        scoop = prism([(-0.1, 0), (0.07, 0), (0.05, 0.035), (-0.04, 0.05), (-0.1, 0.05)], 0.075, 0.012, 1)
        parts.append(solid(k.move(radial(scoop), z=0.145), WHITE, 'lacquer'))
    return parts


def burner():
    """Afterburner collar for the last boost level."""
    n = seg(20, 8)
    parts = []
    hoop = k.lathe([(0.118, 0.12), (0.145, 0.13), (0.145, 0.165), (0.118, 0.175)], n, closed=True)
    parts.append(k.paint(k.move(rear(hoop), y=-0.03, z=0.06), BRASS, 'metal'))
    light = k.lathe([(0.12, 0.172), (0.13, 0.186), (0.14, 0.168)], n)
    parts.append(k.paint(k.move(rear(light), y=-0.03, z=0.06), 0xff9a2a, 'glow'))
    return parts


def coil():
    """A small copper tower with a chrome ball that throws the arc."""
    n = seg(14, 6)
    parts = arm(0.42)
    base = k.lathe([(0, -0.035), (0.1, -0.035), (0.118, -0.01), (0.118, 0.02), (0.092, 0.055), (0, 0.055)], n)
    parts.append(k.paint(base, NAVY, 'lacquer'))
    turns = 2 if LOW else 6
    step = 0.3 / turns
    wire = [(0.06, 0.055)]
    for i in range(turns):
        z = 0.06 + i * step
        wire += [(0.07, z + step * 0.04), (0.092, z + step * 0.5), (0.07, z + step * 0.96)]
    parts.append(k.paint(k.lathe(wire + [(0.06, 0.365)], n), lambda p, m: k.mix(0xc4501c, COPPER, (math.hypot(p.x, p.y) - 0.07) * 60), 'metal', 20 if LOW else 70))
    cap = k.lathe([(0.06, 0.36), (0.1, 0.365), (0.105, 0.39), (0.07, 0.42), (0.025, 0.43), (0.022, 0.46)], n)
    parts.append(k.paint(cap, 0xff3838, 'lacquer'))
    parts.append(k.paint(k.move(k.sphere(0.056, seg(14, 6), seg(9, 4)), z=0.5), CHROME, 'metal'))
    if LOW:
        return parts
    lamp = k.lathe([(0.118, -0.004), (0.126, 0.0), (0.126, 0.012), (0.118, 0.016)], n)
    parts.append(k.paint(lamp, 0x58f0ff, 'glow'))
    return parts


# --- Power-ups ---------------------------------------------------------------

def crystal(radius, length):
    """A cut stone along Y with painted facets."""
    rows = [(0, -1), (0.62, -0.55), (1, 0.05), (0.66, 0.55), (0, 1)]
    bm = bmesh.new()
    grid = []
    for i, (r, z) in enumerate(rows):
        turn = i % 2 * 0.5
        grid.append([bm.verts.new((r * radius * math.cos(math.tau * (j + turn) / 6), r * radius * math.sin(math.tau * (j + turn) / 6), z * length))
                     for j in (range(6) if r else range(1))])
    for (a, b), i in zip(zip(grid, grid[1:]), range(9)):
        for j in range(6):
            m = (j + 1) % 6
            if len(a) == 1:
                bm.faces.new([a[0], b[j], b[m]])
            elif len(b) == 1:
                bm.faces.new([a[j], b[0], a[m]])
            elif i % 2:
                bm.faces.new([a[j], b[j], a[m]])
                bm.faces.new([a[m], b[j], b[m]])
            else:
                bm.faces.new([a[j], b[j], b[m]])
                bm.faces.new([a[j], b[m], a[m]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.split_edges(bm, edges=bm.edges)
    return rear(k._from_bm('crystal', bm))


def reactor():
    """Warp housing, centred on its crystal and open toward the player."""
    n = seg(32, 12)
    parts = []
    shell = k.lathe([(0, -0.19), (0.07, -0.185), (0.15, -0.13), (0.195, -0.045), (0.205, 0.025), (0.19, 0.05)], n)
    parts.append(k.paint(rear(shell), lambda p, m: k.mix(0x8a45ff, 0x3b12b4, 0.5 - p.z * 2.4), 'lacquer'))
    cup = k.lathe([(0.17, 0.035), (0.15, -0.03), (0.1, -0.075), (0, -0.085)], n)
    parts.append(k.paint(rear(cup), 0x2a1266, 'satin'))
    lip = k.lathe([(0.165, 0.03), (0.172, 0.06), (0.195, 0.072), (0.218, 0.05), (0.218, 0.01), (0.2, 0.0)], n)
    parts.append(k.paint(rear(lip), BRASS, 'metal'))
    stone = k.paint(crystal(0.09, 0.14), lambda p, m: k.mix(0x8a1cff, 0xff9af0, 0.34 - m.x * 0.35 + m.z * 0.4), 'glow', 1)
    parts.append(stone)
    for i in range(3):
        claw = k.move(box(0.032, 0.035, 0.1, 0.008), z=0.135, y=-0.05)
        parts.append(solid(k.move(claw, ry=i * 120), PALE, 'metal'))
    # Feed pipes run down and forward to the collar.
    for x in ((0,) if LOW else (-0.07, 0.07)):
        pipe = k.tube([(x, 0.12, -0.1), (x, 0.24, -0.24), (x, 0.38, -0.25), (x, 0.56, -0.25)], 0.05 if LOW else 0.036, 6, 10, caps=False)
        parts.append(k.paint(pipe, STEEL, 'brushed'))
    return parts


def reactor_ring():
    """Spins about Y around the housing."""
    n = seg(40, 16)
    parts = [solid(k.arc([(0.245, -0.028), (0.285, -0.022), (0.285, 0.022), (0.245, 0.028)], 0, 360, n), BRASS, 'metal')]
    for i in range(4):
        dash = k.arc([(0.256, -0.03), (0.276, -0.036), (0.276, -0.02), (0.256, -0.02)], i * 90 + 12, i * 90 + 62, 2 if LOW else 6)
        parts.append(k.paint(dash, 0xc060ff, 'glow'))
    return parts


def cell():
    """One lit capacitor per Warp Drive level, on +Z from the reactor."""
    n = seg(12, 6)
    socket = k.lathe([(0.03, 0.275), (0.042, 0.285), (0.042, 0.31), (0.03, 0.32)], n)
    rod = k.lathe([(0.026, 0.31), (0.03, 0.33), (0.03, 0.37), (0.018, 0.392), (0, 0.395)], n)
    return [k.paint(socket, PALE, 'metal'), k.paint(rod, lambda p, m: k.mix(0xa63bff, 0xff7ae6, (p.z - 0.31) * 11), 'glow')]


def halo():
    n = seg(48, 20)
    return [solid(k.arc([(0.415, -0.012), (0.437, -0.012), (0.437, 0.012), (0.415, 0.012)], 0, 360, n), BRASS, 'metal'),
            k.paint(k.arc([(0.419, -0.011), (0.426, -0.021), (0.433, -0.011)], 0, 360, n), 0x35e9ff, 'glow')]


def pod():
    """A stubby toy rocket, nose forward."""
    n = seg(15, 6)
    parts = []
    nose = k.lathe([(0, -0.38), (0.035, -0.365), (0.078, -0.3), (0.104, -0.21)], n)
    parts.append(k.paint(rear(nose), WHITE, 'lacquer'))
    body = k.lathe([(0.104, -0.21), (0.116, -0.1), (0.116, 0.08), (0.1, 0.17)], n)
    parts.append(k.paint(rear(body), lambda p, m: k.mix(0xff6a3a, 0xe8230f, 0.5 - p.z * 4), 'lacquer'))
    for z in (() if LOW else (-0.2, 0.1)):
        r = 0.117 if z > 0 else 0.106
        hoop = k.lathe([(r - 0.004, z - 0.016), (r + 0.007, z - 0.01), (r + 0.007, z + 0.01), (r - 0.004, z + 0.016)], n)
        parts.append(k.paint(rear(hoop), BRASS, 'metal'))
    bell = k.lathe([(0.075, 0.16), (0.08, 0.2), (0.104, 0.262), (0.093, 0.266), (0.06, 0.205), (0, 0.2)], n)
    parts.append(k.paint(rear(bell), CHROME, 'metal'))
    ember = k.lathe([(0.066, 0.222), (0.035, 0.232), (0, 0.235)], n)
    parts.append(k.paint(rear(ember), 0xffa02e, 'glow'))
    for i in range(3):
        wing = prism([(0.02, 0.1), (0.2, 0.1), (0.25, 0.19), (0.25, 0.215), (0.1, 0.17), (-0.06, 0.1)], 0.026, 0.008, 1)
        parts.append(solid(k.move(radial(wing), ry=i * 120), WHITE, 'lacquer'))
    return parts


def pod_arm():
    """Runs along +X from its hinge. The same top and bottom, so it mirrors by turning."""
    n = seg(18, 8)
    parts = [solid(k.move(box(0.44, 0.13, 0.05, 0.016), x=0.24), STEEL, 'brushed')]
    pin = k.lathe([(0, -0.05), (0.07, -0.05), (0.085, -0.03), (0.085, 0.03), (0.07, 0.05), (0, 0.05)], n)
    parts.append(k.paint(k.move(pin, rx=90, s=(1, 1, 2)), BRASS, 'metal'))
    return parts


def bomb():
    n = seg(24, 9)
    ball = k.sphere(0.19, n, seg(14, 6))
    parts = [k.paint(ball, lambda p, m: k.mix(0x191a33, 0x3b3f7d, 0.5 + p.z * 2.6), 'lacquer')]
    belt = k.lathe([(0.183, -0.045), (0.198, -0.038), (0.198, 0.038), (0.183, 0.045)], n)
    parts.append(k.paint(belt, AMBER, 'lacquer'))
    cap = k.lathe([(0.085, 0.165), (0.092, 0.2), (0.07, 0.225), (0.035, 0.23), (0.03, 0.26), (0, 0.262)], seg(14, 6))
    parts.append(k.paint(cap, BRASS, 'metal'))
    for i in range(4 if LOW else 6):
        lamp = k.lathe([(0.026, 0), (0.02, 0.012), (0, 0.016)], seg(10, 5))
        parts.append(k.paint(k.move(k.move(lamp, ry=90, x=0.196), rz=i * (90 if LOW else 60) - 90), 0xff3a1c, 'glow'))
    return parts


def sling():
    """Two straps from the collar, one metre long so the game can stretch them."""
    parts = []
    for x in (-0.07, 0.07):
        strap = k.move(k.box(0.03, 0.05, 1), x=x, z=-0.5)
        parts.append(k.paint(strap, 0x3a3f78, 'rubber'))
    return parts


def blade():
    """One wing feather along +X, a metre long, the same top and bottom."""
    spans = 5 if LOW else 11
    section = ((0, 0), (0.1, 0.8), (0.4, 1), (0.8, 0.45), (1, 0), (0.8, -0.45), (0.4, -1), (0.1, -0.8))
    if LOW:
        section = ((0, 0), (0.35, 1), (1, 0), (0.35, -1))
    rows = []
    for i in range(spans):
        t = i / (spans - 1)
        chord = (0.2 + 0.16 * math.sin(math.pi * min(1, t * 1.25 + 0.12)) ** 0.8) * (1 - max(0, t - 0.72) ** 2 * 9.5)
        thick = 0.03 * (1 - 0.72 * t)
        lead = 0.07 - 0.2 * t * t
        row = []
        for u, h in section:
            row.append((t, lead - u * chord, h * thick))
        rows.append(row)
    wing = k.sheet(rows, tube=True, fill=True)

    def tone(p, m):
        return k.mix(0x0a62e0, 0x46d2ff, p.x * 1.2 - 0.1)
    parts = [k.paint(wing, tone, 'lacquer', 60)]
    if LOW:
        return parts
    line = [(t, 0.07 - 0.2 * t * t + 0.004, 0) for t in (i / 5 * 0.97 for i in range(6))]
    spar = k.tube(line, lambda t: 0.024 - 0.011 * t, 6, 10)
    parts.append(k.paint(spar, 0xcfe6f5, 'satin'))
    return parts


def wing_hub():
    n = seg(22, 8)
    drum = k.lathe([(0, 0.075), (0.07, 0.075), (0.105, 0.05), (0.115, 0), (0.105, -0.05), (0.07, -0.075), (0, -0.075)], n)
    hoop = k.lathe([(0.112, -0.014), (0.124, -0.01), (0.124, 0.01), (0.112, 0.014)], n)
    return [k.paint(drum, NAVY, 'lacquer'), k.paint(hoop, BRASS, 'metal')]


def tip_light():
    bead = k.lathe([(0, -0.07), (0.018, -0.05), (0.022, 0), (0.018, 0.05), (0, 0.07)], seg(10, 6))
    return [k.paint(k.move(bead, rx=90), 0x6ff4ff, 'glow')]


def helix():
    """Second Wind coil, hanging from z = 0 to -0.24 at rest."""
    turns, sides = 3.5, 5 if LOW else 8
    steps = round(turns * (9 if LOW else 20))
    rows = []
    for i in range(steps + 1):
        t = i / steps
        a = t * turns * math.tau
        # Flatten the last half turn at each end.
        z = -0.24 * min(1, max(0, (t * turns - 0.35) / (turns - 0.7)))
        rows.append([((0.37 + 0.032 * math.cos(b)) * math.cos(a), (0.37 + 0.032 * math.cos(b)) * math.sin(a), z + 0.032 * math.sin(b))
                     for b in (math.tau * j / sides for j in range(sides))])
    wire = k.sheet(rows, tube=True, fill=True)
    return [k.paint(wire, lambda p, m: k.mix(0x12c86c, 0x7dffbe, 0.5 + m.z * 0.5), 'lacquer', 70)]


def foot():
    n = seg(36, 14)
    plate = [(0.3, -0.05), (0.43, -0.05), (0.455, -0.025), (0.43, 0), (0.3, 0)]
    sole = [(0.305, -0.085), (0.42, -0.085), (0.44, -0.05), (0.3, -0.05)]
    glow = [(0.45, -0.034), (0.462, -0.03), (0.462, -0.02), (0.45, -0.016)]
    return [solid(sweep(plate, 0, 360, n), WHITE, 'lacquer'), k.paint(sweep(sole, 0, 360, n), 0x0f7a49, 'rubber'),
            k.paint(sweep(glow, 0, 360, n), MINT, 'glow')]


def mini():
    """Wingman: a palm-sized disc that flies itself."""
    n = seg(26, 10)
    top = k.lathe([(0, 0.05), (0.07, 0.048), (0.16, 0.036), (0.205, 0.016)], n)
    parts = [k.paint(top, lambda p, m: k.mix(0xff8ad8, 0xff3fae, math.hypot(p.x, p.y) * 5), 'lacquer')]
    rim = k.lathe([(0.2, 0.022), (0.225, 0.02), (0.242, 0.0), (0.235, -0.026), (0.2, -0.034), (0.1, -0.03), (0, -0.03)], n)
    parts.append(k.paint(rim, WHITE, 'satin'))
    dome = k.lathe([(0.085, 0.046), (0.09, 0.058), (0.07, 0.085), (0.035, 0.099), (0, 0.103)], seg(20, 8))
    parts.append(k.paint(dome, 0xffc0ee, 'glow'))
    if LOW:
        return parts
    hoop = k.lathe([(0.084, 0.044), (0.098, 0.06), (0.11, 0.043)], 20)
    parts.append(k.paint(hoop, BRASS, 'metal'))
    for i in range(3):
        dot = k.lathe([(0.02, 0), (0.014, 0.009), (0, 0.011)], seg(12, 6))
        parts.append(k.paint(k.move(k.move(dot, x=0.155, z=0.036, ry=8), rz=i * 120), WHITE, 'lacquer'))
    return parts


def orbit():
    n = seg(32, 12)
    parts = [k.paint(k.torus(0.31, 0.011, n, 3 if LOW else 4), BRASS, 'metal')]
    for i in range(2):
        parts.append(k.paint(k.move(k.sphere(0.03, seg(10, 5), seg(6, 3)), x=0.31 - i * 0.62), 0xff9ae0, 'glow'))
    return parts


def gyro(fat=1):
    """Stabiliser ring. Flat here, tilted by the game."""
    n = seg(64, 24)
    ring = [(1.17, -0.022), (1.19, -0.034), (1.212, -0.022), (1.212, 0.022), (1.19, 0.034), (1.17, 0.022)]
    ring = [(1.19 + (r - 1.19) * fat, z * fat) for r, z in ring]
    out = 1.19 + 0.022 * fat
    parts = [solid(sweep(ring, 0, 360, n), lambda p, m: k.mix(PERI, 0xc3cfff, abs(m.z)), 'metal')]
    parts.append(k.paint(sweep([(out - 0.002, -0.012 * fat), (out + 0.008 * fat, 0), (out - 0.002, 0.012 * fat)], 0, 360, n), 0x6f9bff, 'glow'))
    for i in range(4):
        knob = k.lathe([(0, -0.055), (0.035, -0.055), (0.052, -0.03), (0.052, 0.03), (0.035, 0.055), (0, 0.055)], seg(10, 5))
        parts.append(k.paint(k.move(k.move(knob, x=1.192, s=fat ** 0.75), rz=i * 90), WHITE, 'lacquer'))
    return parts


def spark():
    return [k.paint(k.move(k.sphere(0.034, seg(10, 5), seg(6, 3)), x=1.192), 0xaec4ff, 'glow')]


def star(size=0.15, depth=0.07):
    """A puffy five-point star facing the player, ridged like a sheriff's badge."""
    bm = bmesh.new()
    ring = []
    for i in range(10):
        a = math.pi / 2 + math.tau * i / 10
        r = size * (1 if i % 2 == 0 else 0.52)
        ring.append(bm.verts.new((r * math.cos(a), 0, r * math.sin(a))))
    for y in (-depth, depth):
        tip = bm.verts.new((0, y, 0))
        for i in range(10):
            bm.faces.new([tip, ring[i], ring[(i + 1) % 10]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj = k._from_bm('star', bm)
    if not LOW:
        obj = k.bevelled(obj, size * 0.09, 2, 20)
    return [solid(obj, lambda p, m: k.mix(0xffae0c, 0xffe24a, 0.5 + p.z * 3), 'lacquer')]


def star_ring():
    n = seg(32, 14)
    parts = [k.paint(k.arc([(0.195, -0.008), (0.212, -0.012), (0.212, 0.012), (0.195, 0.008)], 0, 360, n), 0xffd84a, 'glow')]
    for i in range(4 if LOW else 8):
        ray = prism([(0.225, -0.012), (0.27, 0), (0.225, 0.012)], 0.018)
        parts.append(k.paint(k.move(ray, ry=i * (90 if LOW else 45) + 22.5), 0xffe98a, 'glow'))
    return parts


def mast():
    parts = arm(0.42)
    stalk = k.tube([(0, 0.02, -0.005), (0, -0.07, 0.01), (0, -0.09, 0.14), (0, -0.03, 0.3), (0, 0, 0.5)], lambda t: 0.032 - 0.012 * t, 6, 14)
    parts.append(k.paint(stalk, BRASS, 'metal'))
    return parts


UNITS = {
    'Collar': collar, 'Fin': fin, 'Strip': strip, 'Nozzle': nozzle, 'Burner': burner, 'Coil': coil,
    'Reactor': reactor, 'ReactorRing': reactor_ring, 'Cell': cell, 'Halo': halo,
    'Pod': pod, 'PodArm': pod_arm, 'Bomb': bomb, 'Sling': sling,
    'Blade': blade, 'WingHub': wing_hub, 'TipLight': tip_light,
    'Helix': helix, 'Foot': foot, 'Mini': mini, 'Orbit': orbit,
    'Gyro': gyro, 'Spark': spark, 'Star': star, 'StarRing': star_ring, 'Mast': mast,
}
RINGS = {'Bumper': (bumper, 72, 26), 'Band': (band, 72, 26), 'Lit': (lit, 72, 26), 'Studs': (studs, 72, 26)}


def build(low):
    global LOW
    LOW = low
    tail = 'Low' if low else ''
    models = {name + tail: make() for name, make in UNITS.items()}
    for name, (make, fine, coarse) in RINGS.items():
        models[name + tail], models[name + 'Gap' + tail] = split(make, coarse if low else fine)
    for parts in models.values():
        k.occlude(parts, strength=0.5, reach=0.12, rays=16 if low else 32)
    return models


# --- Garage icons ------------------------------------------------------------

def flame(length, radius, **at):
    fire = k.lathe([(radius * 0.7, 0), (radius, length * 0.16), (radius * 0.72, length * 0.5), (radius * 0.24, length * 0.86), (0, length)], 20)
    return [k.paint(k.move(rear(fire), **at), lambda p, m: k.mix(0xfff0a0, 0xff5a14, -p.y * 1.5), 'glow')]


def pose(parts, **at):
    return [k.move(p, **at) for p in parts]


def icons():
    """Posed for a 64 px tile, so thin parts are drawn fatter than in the game."""
    global LOW
    LOW = False
    out = {}
    warp = reactor() + pose(reactor_ring(), s=(1, 1.6, 1))
    for i in range(8):
        warp += pose(cell(), ry=i * 45)
    out['warp'] = warp
    out['rockets'] = [p for x in (-0.17, 0.17) for p in pose(pod() + flame(0.34, 0.085, y=-0.24), x=x, z=x * 0.12)]
    fuse = k.paint(k.tube([(0, 0, 0.25), (0.01, 0, 0.31), (0.06, 0, 0.35), (0.11, 0, 0.35)], 0.016, 6, 10), 0xf3e2c0, 'matte')
    lit_end = []
    for i in range(8):
        ray = prism([(0.0, -0.018), (0.085 if i % 2 else 0.055, 0), (0.0, 0.018)], 0.02)
        lit_end.append(k.paint(k.move(k.move(ray, ry=i * 45), x=0.13, z=0.35), 0xffd23a, 'glow'))
    out['charge'] = bomb() + [fuse] + lit_end
    wings = pose(wing_hub(), s=1.5)
    for sign in (1, -1):
        for turn, size in ((-26, 1.0), (4, 0.9), (34, 0.74)):
            feather = pose(blade(), s=(size, size * 1.22, size * 1.6), x=0.06)
            wings += pose(pose(feather, rz=-turn, z=-turn * 0.0012), s=(sign, 1, 1))
    out['wings'] = pose(wings, rx=90)
    out['spring'] = pose(helix(), s=(1, 1, 2.3)) + pose(foot(), z=-0.56) + pose(foot(), z=0.04, rx=180)
    out['wingmen'] = pose(mini(), x=-0.15, y=0.12, z=0.13, rx=16) + pose(mini(), x=0.15, y=-0.12, z=-0.13, rx=16)
    out['gyro'] = pose(gyro(3.2), rx=30, ry=22) + pose(gyro(3.2), s=0.78, rx=-34, ry=-24) + pose(mini(), s=2.5)
    badge = pose(star(0.215, 0.1), y=-0.03)
    out['lucky'] = badge + pose(star_ring(), s=(1.12, 2.2, 1.12))
    rim = [k.paint(sweep(k.rounded([(0.66, -0.11), (0.95, -0.11), (0.95, 0.11), (0.66, 0.11)], 0.05), 0, 360, 72), lambda p, m: k.mix(0x2030c0, 0x3f74ff, 0.5 + p.z * 4), 'lacquer'),
           k.paint(sweep([(0.94, -0.045), (0.985, -0.03), (0.985, 0.03), (0.94, 0.045)], 0, 360, 72), CYAN, 'glow'),
           k.paint(sweep([(0.74, 0.1), (0.76, 0.125), (0.85, 0.125), (0.87, 0.1)], 0, 360, 72), CYAN, 'glow')]
    out['launch'] = rim + [p for a in (-44, 44) for p in pose(pose(fin()[1:], y=-0.9, z=-0.12, s=(2.2, 1.45, 1.45)), rz=a)]
    tyre = [k.paint(k.torus(0.72, 0.23, 72, 20), lambda p, m: k.mix(0xe0184a, 0xff5c80, 0.5 + m.z * 0.5), 'rubber')]
    for i in range(6):
        cuff = k.arc([(0.72 + 0.245 * math.cos(c), 0.245 * math.sin(c)) for c in (math.tau * j / 18 for j in range(18))], i * 60 - 9, i * 60 + 9, 5)
        tyre.append(solid(soft(k.move(cuff, rx=90), 0.012, 1, 60), WHITE, 'satin'))
    out['bounce'] = tyre
    out['boost'] = nozzle()[1:] + burner() + flame(0.42, 0.09, y=-0.24, z=0.06)
    spark_line = [(-0.13, 0, 0.5), (-0.07, 0, 0.62), (-0.01, 0, 0.5), (0.05, 0, 0.62), (0.13, 0, 0.5)]
    bolt = [k.tube(spark_line[i:i + 2], 0.02, 6, 2) for i in range(4)]
    out['magnet'] = pose(coil()[1:], x=-0.18) + pose(coil()[1:], x=0.18) + [k.paint(b, 0x4fe9ff, 'glow') for b in bolt]
    for parts in out.values():
        k.occlude(parts, strength=0.5, reach=0.14)
    return out


def count(parts):
    return sum(len(p.vertices) - 2 for o in parts for p in o.data.polygons)


# What the game draws for every upgrade at level 10, and each power-up at its best.
MAXED = {'Collar': 1, 'Fin': 4, 'Strip': 4, 'Nozzle': 4, 'Burner': 4, 'Coil': 4,
         **{name + tail: 1 for name in ('Bumper', 'Lit', 'Studs') for tail in ('', 'Gap')}}
POWERS = {
    'warp': {'Reactor': 1, 'ReactorRing': 1, 'Cell': 8, 'Halo': 1},
    'rockets': {'Pod': 6, 'PodArm': 2}, 'charge': {'Bomb': 3, 'Sling': 3},
    'wings': {'Blade': 8, 'WingHub': 2, 'TipLight': 8}, 'spring': {'Helix': 2, 'Foot': 1},
    'wingmen': {'Mini': 2, 'Orbit': 4}, 'gyro': {'Gyro': 2, 'Spark': 6}, 'lucky': {'Star': 3, 'StarRing': 1, 'Mast': 1},
}

# The game leaves these out on low quality.
SPARED = {'Studs': 0, 'StudsGap': 0, 'Halo': 0, 'Gyro': 1}

if __name__ == '__main__':
    k.reset()
    models = {**build(False), **build(True)}
    size = {name: count(parts) for name, parts in models.items()}
    for tail, limit in (('', 30000), ('Low', 8000)):
        cut = SPARED if tail else {}
        cost = lambda use: sum(size[name + tail] * min(n, cut.get(name, n)) for name, n in use.items())
        powers = {name: cost(use) for name, use in POWERS.items()}
        total = cost(MAXED) + sum(sorted(powers.values())[-3:])
        print('tris', tail or 'High', 'upgrades', cost(MAXED), powers, 'loaded', total)
        print('tris each', {n[:len(n) - len(tail)] if tail else n: v for n, v in size.items() if n.endswith('Low') == bool(tail)})
        assert total <= limit, f'{total} triangles, limit {limit}'
    k.export('public/arcade/parts/parts.glb', models)
    k.reset()
    k.export('.tmp/parts-icons.glb', icons())
