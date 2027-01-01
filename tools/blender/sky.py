"""Clouds and the whale airship for the Frenzy Arcade sky.

    blender -b --factory-startup --python tools/blender/sky.py

Clouds are about one unit wide and sit on their flat base. The whale is 17 m
long with its nose along +x. Helpers come from land.py.
"""

import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(__file__))
import kit as k
import land as w
from mathutils import Vector, noise

sin, cos, pi, tau = math.sin, math.cos, math.pi, math.tau


def cloud(seed, lumps, full=True):
    """Cumulus: overlapping balls fused, puffed by noise, then flattened below."""
    rng = random.Random(seed)
    balls = []
    for x, z, r in lumps:
        balls.append(k.move(k.sphere(r, 24, 16), x, rng.uniform(-0.05, 0.05), z, s=(1, 0.86, 1)))
        # Smaller puffs budding off each main lump.
        for i in range(8):
            a, e = rng.uniform(0, tau), rng.uniform(-0.1, 1.25)
            d = Vector((cos(a) * cos(e), sin(a) * cos(e) * 0.8, sin(e))) * r * 0.9
            balls.append(k.move(k.sphere(r * rng.uniform(0.34, 0.56), 16, 10), x + d.x, d.y, z + d.z))
    body = w.remeshed(balls, 0.018, 2)
    for v in body.data.vertices:
        if v.co.z < 0.05:
            v.co.z = 0.05 + (v.co.z - 0.05) * 0.16
    body = k.modify(body, 'SMOOTH', factor=0.5, iterations=2)
    count = sum(len(p.vertices) - 2 for p in body.data.polygons)
    body = k.decimated(body, (1350 if full else 400) / count)
    k.paint(body, 0xffffff, 'matte', 180)
    # The shader reads this as soft light trapped between the puffs.
    return k.occlude([body], strength=1.0, reach=0.26, rays=40 if full else 20, tint=0x000000)


CLOUDS = {
    'CloudA': (1, [(-0.24, 0.13, 0.17), (0.0, 0.2, 0.235), (0.26, 0.12, 0.155), (0.43, 0.07, 0.09), (-0.43, 0.07, 0.1)]),
    'CloudB': (7, [(-0.3, 0.1, 0.13), (-0.1, 0.15, 0.17), (0.12, 0.25, 0.235), (0.34, 0.13, 0.15)]),
    'CloudC': (4, [(-0.4, 0.07, 0.09), (-0.19, 0.11, 0.13), (0.05, 0.12, 0.145), (0.27, 0.09, 0.11), (0.44, 0.05, 0.07)]),
}


# ------------------------------------------------------------------ whale
NOSE, TAIL = 7.0, -9.4
SKIN = [(0, 0x1a3fae), (0.5, 0x2a6fe0), (1, 0x55b4ff)]


def spine(t):
    """Centre line and half sizes at t, nose to tail stock."""
    x = NOSE + (TAIL - NOSE) * t
    z = 0.1 - 0.5 * sin(pi * min(1, t * 1.25)) * 0.4 + 2.5 * max(0, t - 0.5) ** 1.9 * 2.2
    # Blunt, rounded head, then a long taper to the tail stock.
    full = (1 - (1 - min(1, t / 0.3)) ** 2.5) ** 0.5 if t < 0.3 else 1 - 0.9 * w.step(0.3, 1.02, t) ** 0.86
    return x, z, 2.85 * full, 2.75 * full


def hide(t, a, puff=0.0):
    """Body surface. a = 0 is the right flank, pi / 2 the back."""
    x, z, wide, tall = spine(t)
    squash = 1.06 if sin(a) < 0 else 0.94
    return Vector((x, cos(a) * (wide + puff), z + sin(a) * (tall * squash + puff)))


def mouth(t):
    """Angle where the blue back meets the pale belly."""
    return -0.12 - 0.34 * w.step(0.0, 0.3, t) - 0.75 * w.step(0.34, 0.86, t) + 0.14 * sin(min(1, t / 0.34) * pi)


def skin_out(obj):
    """Turn an open body panel so it faces away from the spine."""
    total = 0
    for f in obj.data.polygons:
        _, z, _, _ = spine((f.center.x - NOSE) / (TAIL - NOSE))
        total += f.normal.dot(f.center - Vector((f.center.x, 0, z))) * f.area
    if total < 0:
        obj.data.flip_normals()
    return obj


def band(t, width, puff, full, arc=(0, tau)):
    """Strap that hugs the body at t."""
    seg = 20 if full else 10

    def form(u, v):
        a = arc[0] + (arc[1] - arc[0]) * u
        rim = (0, 1, 1, 0)[round(v * 3)]
        d = (-1, -1, 1, 1)[round(v * 3)]
        return hide(t + d * width / 2, a, puff if rim else -0.05)
    strap = w.grid(form, seg, 3, arc[1] - arc[0] > 6.2)
    return skin_out(w.outward(strap))


def whale(full=True):
    parts = []
    long, round_ = (22, 11) if full else (11, 5)

    def back(u, v):
        t = u ** 1.7
        a = mouth(t) + (pi - 2 * mouth(t)) * v
        return hide(t, a)

    def belly(u, v):
        t = u ** 1.7
        a0 = mouth(t)
        a = pi - a0 + (pi + 2 * a0) * v
        # Throat pleats fade out behind the flippers.
        pleat = 0.1 * abs(sin(v * pi * 4.5)) * (1 - w.step(0.42, 0.62, t)) * w.step(0.02, 0.12, t) if full else 0
        return hide(t, a, -0.07 - pleat * 0.9 + 0.03)

    def blue(p, n):
        fleck = noise.noise(p * 0.5) * 0.12
        return w.blend(SKIN, 0.42 + 0.4 * n.z + fleck)
    parts.append(k.paint(skin_out(w.grid(back, long, round_)), blue, 'lacquer', 180))
    parts.append(k.paint(skin_out(w.grid(belly, long, 18 if full else 6)),
                         lambda p, n: k.mix(0xbfd6ef, 0xfffaf0, w.clamp(0.75 + 0.5 * n.z + 0.05 * p.x)), 'satin', 180))
    # Lip that hides the seam and reads as a smile.
    for side in (0, 1):
        pts = []
        for i in range(11):
            t = 0.006 + 0.72 * (i / 10) ** 1.3
            a = mouth(t)
            pts.append(hide(t, a if side == 0 else pi - a, 0.015))
        parts.append(k.paint(k.tube(pts, lambda q: 0.1 - 0.07 * q, 4, 16 if full else 8), 0x15308a, 'satin'))

    def paddle(root, tip, chord, thick, sweep, hue=blue, under=0xeaf4ff):
        """Flipper or fluke: a lens-shaped blade that bends along its length."""
        root, tip = Vector(root), Vector(tip)

        def form(u, v):
            a = u * tau
            s = v
            c = chord * (0.62 + 1.0 * s * (1 - s) * 1.7) * (1 - s ** 5) ** 0.5 + 0.02
            p = root.lerp(tip, s) + Vector((-sweep * s * s, 0, 0.0))
            span = (tip - root).normalized()
            up = Vector((1, 0, 0)).cross(span).normalized()
            p += up * 0.5 * sin(pi * s) * (1 if up.z > 0 else -1)
            return p + Vector((cos(a) * c, 0, 0)) + up * sin(a) * thick * (1 - 0.72 * s)
        obj = w.outward(w.grid(form, 10 if full else 6, 7 if full else 4, True))
        return k.paint(obj, lambda p, n: k.linear(under).lerp(hue(p, n), w.step(-0.35, 0.05, n.z)), 'lacquer', 180)
    for s in (-1, 1):
        parts.append(paddle((2.3, s * 2.3, -1.3), (-0.6, s * 6.0, -3.0), 1.15, 0.34, 1.3))
        tx, tz = spine(1.0)[0], spine(1.0)[1]
        parts.append(paddle((tx + 0.35, s * 0.05, tz), (tx - 1.3, s * 3.5, tz + 0.75), 1.05, 0.26, 1.0))
    dx, dz, _, dt = spine(0.62)
    fin = [(0.9, -0.3), (0.5, 0.45), (-0.35, 1.15), (-0.75, 1.2), (-0.62, 0.55), (-0.85, -0.3)]
    parts.append(k.paint(k.move(k.prism(fin, 0.34, 0.13 if full else 0, 2), dx, 0, dz + dt * 0.9), blue, 'lacquer', 180))

    for s in (-1, 1):
        # Brass flying goggles with a raised lid, a wet eye and a catchlight.
        t, a = 0.2, 0.2 if s > 0 else pi - 0.2
        at = hide(t, a, 0.0)
        out = (hide(t, a, 1.0) - at).normalized()
        aim = (out + Vector((0.34, 0, 0.06))).normalized()
        turn = aim.to_track_quat('Z', 'Y').to_matrix().to_4x4()

        def fit(obj, lift=0.0):
            obj.data.transform(turn)
            return k.move(obj, *(at + aim * lift))
        ring = k.lathe([(0.66, -0.35), (0.98, -0.3), (1.05, 0.05), (1.0, 0.26), (0.86, 0.32), (0.74, 0.24), (0.7, 0.02)], 22 if full else 9)
        parts.append(k.paint(fit(ring), 0xffb52e, 'lacquer'))
        parts.append(k.paint(fit(k.move(k.sphere(0.74, 16 if full else 8, 8 if full else 4), s=(1, 1, 0.5))), 0xffffff, 'lacquer'))
        ahead = Vector((0.16, 0, 0))
        for r, lift, hue, name in ((0.47, 0.25, 0x19b6d8, 'lacquer'), (0.3, 0.33, 0x0c1436, 'lacquer')):
            disc = fit(k.move(k.sphere(r, 14 if full else 7, 6 if full else 4), s=(1, 1, 0.42)), lift)
            parts.append(k.paint(k.move(disc, *ahead), hue, name))
        shine = fit(k.move(k.sphere(0.12, 8, 5), 0, 0, 0), 0.47)
        parts.append(w.lamp(k.move(shine, 0.26, 0, 0.16), 0xffffff, 0.5))
        if full:
            for i in range(6):
                b = tau * i / 6
                stud = k.move(k.sphere(0.075, 5, 3), 0.95 * cos(b), 0.95 * sin(b), 0.27)
                parts.append(k.paint(fit(stud), 0xfff0b8, 'lacquer'))
    parts.append(k.paint(band(0.2, 0.03, 0.09, full, (0.2, pi - 0.2)), 0x7a3b22, 'satin', 40))
    # Two saddle straps carry the gondola.
    for t in (0.4, 0.55):
        parts.append(k.paint(band(t, 0.034, 0.1, full), 0xff4438, 'satin', 40))
        for e in (-1, 1) if full else ():
            parts.append(k.paint(band(t + e * 0.019, 0.006, 0.13, full), 0xffc23a, 'satin', 40))
    if full:
        for i, (t, a, r) in enumerate(((0.3, 0.7, 0.2), (0.33, 0.45, 0.14), (0.31, 1.0, 0.13), (0.47, 0.75, 0.2), (0.48, 0.45, 0.13), (0.66, 0.6, 0.17), (0.7, 0.9, 0.12))):
            for s in (-1, 1):
                b = a if s > 0 else pi - a
                spot = k.move(k.sphere(r, 8, 4), s=(1, 1, 0.3))
                n = hide(t, b, 1) - hide(t, b)
                spot.data.transform(n.to_track_quat('Z', 'Y').to_matrix().to_4x4())
                parts.append(k.paint(k.move(spot, *hide(t, b, 0.0)), 0x9fe0ff, 'satin'))

    # Gondola: clinker-built basket with cabin windows, rail and lanterns.
    gx, gz = spine(0.475)[0], -5.0
    seg = 18 if full else 9

    def basket(u, v):
        a = u * tau
        q = (0.5, 0.78, 0.92, 1.0, 1.0)[round(v * 4)]
        h = (-0.95, -0.8, -0.45, 0.1, 0.55)[round(v * 4)]
        px = cos(a) * 2.35 * q
        return gx + px + 0.0, sin(a) * 1.12 * q * (1 - 0.12 * cos(a) ** 2), gz + h + 0.16 * (px / 2.35) ** 2
    parts.append(k.paint(w.outward(w.grid(basket, seg, 4, True)), lambda p, n: k.mix(0x9c5a2a, 0xe6a65c, 0.5 + 0.45 * sin(p.z * 9)), 'satin', 50))
    floor = k.lathe([(0, 0), (1, 0)], seg)
    parts.append(k.paint(k.move(floor, gx, 0, gz + 0.3, s=(2.2, 1.02, 1)), 0xd9a260, 'satin'))
    for h, r, hue in ((0.6, 0.1, 0xffc23a), (-0.5, 0.07, 0xff4438)):
        hoop = k.move(k.torus(1, 0.05, seg, 5 if full else 3), s=(2.38, 1.1, r * 20))
        parts.append(k.paint(k.move(hoop, gx, 0, gz + h), hue, 'satin'))
    for s in (-1, 1):
        for x in (-1.4, 0, 1.4):
            if full:
                hole = k.move(k.sphere(0.24, 10, 6), gx + x, s * 1.06, gz + 0.02, s=(1, 0.3, 1))
                parts.append(w.lamp(hole, 0xffd68a, 0.5))
        for x in (-1.9, -0.9, 0.9, 1.9):
            t = 0.55 if x < 0 else 0.4
            top = hide(t, -0.5 if s > 0 else pi + 0.5, 0.05)
            parts.append(w.rod((gx + x, s * 0.95, gz + 0.55), tuple(top), 0.055, 0xf1dcae, 'satin', 4 if full else 3))
        lantern = (gx + 2.5, s * 0.5, gz + 0.15)
        parts.append(w.lamp(k.move(k.sphere(0.2, 8 if full else 5, 6 if full else 3), *lantern), 0xffc768, 0.9))
    # Stern propeller on a bracket.
    hub = Vector((gx - 2.75, 0, gz + 0.1))
    parts.append(w.rod((gx - 2.0, 0, gz), tuple(hub), 0.14, 0xffc23a, 'satin', 6))
    for i in range(3):
        a = tau * i / 3 + 0.4
        tip = hub + Vector((-0.1, cos(a) * 1.05, sin(a) * 1.05))
        parts.append(w.blade(lambda t, tip=tip: hub.lerp(tip, t), lambda t: 0.1 + 0.2 * sin(pi * min(1, t * 1.05)) if t < 0.99 else 0.0, 0.3, 0xff4438, 'satin', 3))
    # Mast and pennant. The runtime waves everything above the back.
    mx, mz, _, mt = spine(0.47)
    foot = mz + mt * 0.94
    parts.append(w.rod((mx, 0, foot - 0.2), (mx, 0, foot + 2.5), 0.08, 0xffc23a, 'satin', 5))

    def cloth(u, v):
        return mx - 0.05 - 2.5 * u, 0.0, foot + 2.45 - (0.1 + 1.0 * v) * (1 - 0.78 * u) - 0.3 * u
    flag = k.modify(w.grid(cloth, 8 if full else 4, 2 if full else 1), 'SOLIDIFY', thickness=0.05, offset=0)
    parts.append(k.paint(flag, lambda p, n: k.linear(0xffc23a) if abs(p.x - mx + 0.5) < 0.2 else k.linear(0xff3d4c), 'satin', 180))
    return parts


def main():
    k.reset()
    models = {}
    for full in (True, False):
        tail = '' if full else '_far'
        for name, (seed, lumps) in CLOUDS.items():
            models[name + tail] = w.park(cloud(seed, lumps, full))
        made = whale(full)
        w.bake(made, reach=1.6, sun=0, rays=22 if full else 12, ao=0.5)
        if not full:
            for p in made:
                if p.data.materials[0].name not in ('satin', 'glow'):
                    w.refinish(p, 'satin')
        models['Whale' + tail] = w.park(made)
    for parts in models.values():
        for obj in parts:
            k.bpy.context.scene.collection.objects.link(obj)
    for name, parts in models.items():
        print(f'  {name:12}', sum(len(f.vertices) - 2 for p in parts for f in p.data.polygons), 'tris', [p.data.materials[0].name for p in parts])
    k.export('public/arcade/sky/sky.glb', models)


if __name__ == '__main__':
    main()
