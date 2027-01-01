"""Toys that tumble through the wormhole. Each uses a single finish because
the tunnel draws them all in one batch with its own lighting.

    blender -b --factory-startup --python tools/blender/warp.py -- <Dolphin.obj>

The dolphin starts from the CC0 Quaternius Animated Fish Pack."""

import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
import kit as k

source = sys.argv[sys.argv.index('--') + 1]
k.reset()


def puffy(outline, depth, name):
    obj = k.prism(outline, depth, 0.1, 4, name)
    return k.subdivided(obj, 1)


star = puffy([
    ((1.0 if i % 2 == 0 else 0.5) * math.sin(math.pi * i / 5), (1.0 if i % 2 == 0 else 0.5) * math.cos(math.pi * i / 5))
    for i in range(10)
], 0.42, 'star')
k.paint(star, lambda p, n: k.mix(0xff9a1a, 0xfff07a, 0.55 + p.z * 0.35 - n.y * 0.25), 'lacquer', 60)

bolt = puffy([(0.18, 1.1), (-0.62, -0.08), (-0.08, -0.08), (-0.3, -1.1), (0.62, 0.2), (0.06, 0.2), (0.5, 1.1)], 0.36, 'bolt')
k.paint(bolt, lambda p, n: k.mix(0xff8a12, 0xfff37a, 0.5 + p.z * 0.4 - n.y * 0.2), 'lacquer', 60)

gem = k.bevelled(k.lathe([(0, 1.1), (0.52, 0.42), (0.62, 0.05), (0.52, -0.3), (0, -1.1)], 7, 'gem'), 0.03, 2, 12)
k.paint(gem, lambda p, n: k.mix(0x6a1cff, 0xff9dff, 0.5 + p.z * 0.35 + n.x * 0.3), 'lacquer', 10)

dolphin = k.subdivided(k.load(source, 'dolphin'), 2)
size = max(dolphin.dimensions)
center = sum((v.co for v in dolphin.data.vertices), k.Vector()) / len(dolphin.data.vertices)
k.move(dolphin, *(-center))
k.move(dolphin, s=3.4 / size)
k.paint(dolphin, lambda p, n: k.mix(0x1c86ee, 0xe9fbff, 0.5 - n.z * 1.6 - p.z * 0.8), 'lacquer', 70)

parts = []
trunk = k.tube([(0, 0, 0), (0.1, 0, 0.5), (0.05, 0, 1.0), (-0.12, 0, 1.5)], lambda t: 0.13 - 0.05 * t, 12, 24, 'trunk')
parts.append(k.paint(trunk, lambda p, n: k.mix(0x8a4a22, 0xd99a5b, 0.5 + 0.5 * math.sin(p.z * 22)), 'satin'))
for i in range(8):
    a = math.tau * i / 8
    # A frond is a tapered strip folded along its spine, drooping at the tip.
    bm = k.bmesh.new()
    rows = []
    for s in range(9):
        t = s / 8
        reach, drop = 1.15 * t, 0.26 * math.sin(t * math.pi * 0.9) - 0.75 * t * t
        w = 0.24 * math.sin(math.pi * min(1, 0.12 + t * 0.9)) ** 0.7
        rows.append([bm.verts.new((reach, side * w, drop - abs(side) * w * 0.55)) for side in (-1, 0, 1)])
    for r0, r1 in zip(rows, rows[1:]):
        for j in (0, 1):
            bm.faces.new((r0[j], r1[j], r1[j + 1], r0[j + 1]))
    leaf = k.modify(k._from_bm('leaf', bm), 'SOLIDIFY', thickness=0.035)
    k.move(leaf, -0.12, 0, 1.5, rz=math.degrees(a))
    parts.append(k.paint(leaf, lambda p, n: k.mix(0x0e8f56, 0xa4f25a, math.hypot(p.x + 0.12, p.y) * 0.8), 'satin'))
palm = k.occlude(parts, 0.55, 0.6)

k.export('public/arcade/warp/toys.glb', {
    'Star': [star], 'Bolt': [bolt], 'Gem': [gem], 'Dolphin': [dolphin], 'Palm': palm,
})
