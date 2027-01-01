"""The Warp Core: a cut violet crystal inside two brass gimbal rings.

Three models share an origin so the game can turn them separately. `Core` is
the crystal with its pivot caps, `Outer` turns about the vertical axis and
`Inner` swings inside it about X. `CoreFar` is the whole thing in one piece.
"""

import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
import bmesh
import kit as k

VIOLET, MAGENTA = 0x5a10ff, 0xff2fd0
BRASS, PALE = 0xffb22a, 0xffe08a


def crystal(bevel=0.016):
    """Six-sided brilliant cut. Each row turns half a step, so every facet is a triangle."""
    bm = bmesh.new()
    rows = []
    for z, r, turn in ((0.47, 0.29, 0), (0.1, 0.5, 0.5), (-0.2, 0.42, 1)):
        rows.append([
            bm.verts.new((r * math.cos(math.tau * (i + turn) / 6), r * math.sin(math.tau * (i + turn) / 6), z))
            for i in range(6)
        ])
    top, bottom = bm.verts.new((0, 0, 0.74)), bm.verts.new((0, 0, -0.74))
    for i in range(6):
        j = (i + 1) % 6
        bm.faces.new([top, rows[0][i], rows[0][j]])
        bm.faces.new([bottom, rows[2][j], rows[2][i]])
        for a, b in zip(rows, rows[1:]):
            bm.faces.new([a[i], b[i], a[j]])
            bm.faces.new([a[j], b[i], b[j]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    gem = k._from_bm('gem', bm)
    if bevel:
        gem = k.bevelled(gem, bevel, 2, 4)
    gem = k.paint(gem, lambda p, n: k.mix(VIOLET, MAGENTA, 0.42 + p.z * 0.75 + n.x * 0.16), 'glass', 38 if bevel else 1)
    return k.crisp(gem)


def hoop(radius, steps=60, low=False):
    """A brass ring in the XZ plane: stepped edges and a dark inlaid channel."""
    section = [
        (radius - 0.05, -0.05), (radius - 0.02, -0.078), (radius + 0.02, -0.078), (radius + 0.05, -0.05),
        (radius + 0.05, 0.05), (radius + 0.02, 0.078), (radius - 0.02, 0.078), (radius - 0.05, 0.05),
    ]
    if low:
        section = [(radius - 0.05, -0.06), (radius + 0.05, -0.06), (radius + 0.05, 0.06), (radius - 0.05, 0.06)]
    ring = k.arc(section if low else k.rounded(section, 0.012, 1), 0, 360, steps)
    return k.crisp(k.paint(ring, lambda p, n: k.mix(BRASS, PALE, abs(n.y) * 0.5), 'metal'))


def pivot(radius, angle, size=1.0):
    """Collar and bearing where a ring is pinned. Built on +X, then turned."""
    pin = k.lathe([(0.0, 0.13), (0.03, 0.125), (0.045, 0.1), (0.05, 0.06), (0.085, 0.05), (0.095, 0.02), (0.095, -0.03), (0.07, -0.06), (0, -0.07)], 18)
    pin = k.move(k.move(pin, ry=90, s=size), x=radius)
    return k.paint(k.move(pin, ry=-angle), PALE, 'metal')


def finial(up):
    """Indigo cap with a brass collar that carries the outer ring."""
    out = []
    cap = k.lathe(k.rounded([(0, 0.99), (0.15, 0.99), (0.17, 1.07), (0.07, 1.21), (0, 1.21)], [0, 0.02, 0.03, 0.04, 0], 2), 24)
    out.append(k.paint(k.move(cap, rx=0 if up else 180), lambda p, n: k.mix(0x6a2cf0, 0x35128f, abs(p.z) * 4 - 4), 'lacquer'))
    collar = k.lathe([(0.11, 0.97), (0.18, 0.975), (0.198, 1.0), (0.18, 1.025), (0.15, 1.03)], 24)
    out.append(k.paint(k.move(collar, rx=0 if up else 180), BRASS, 'metal'))
    return out


if __name__ == '__main__':
    k.reset()
    inner = [hoop(0.79)] + [pivot(0.83, a, 0.8) for a in (0, 180)]
    # Four marks on the free quarter points, so the spin reads.
    for a in (45, 90, 135, 225, 270, 315):
        stud = k.sphere(0.034, 10, 7)
        inner.append(k.paint(k.move(k.move(stud, x=0.845), ry=-a), PALE, 'metal'))
    outer = [hoop(0.955)]
    for a in (45, 135, 225, 315):
        lug = k.bevelled(k.box(0.15, 0.2, 0.11), 0.022, 2)
        outer.append(k.crisp(k.paint(k.move(k.move(lug, x=0.955), ry=-a), 0x5b22d8, 'lacquer')))
    core = [crystal()] + finial(True) + finial(False)
    far = [crystal(0), hoop(0.955, 28, True), k.move(hoop(0.79, 24, True), rx=62)]
    for up in (1, -1):
        cap = k.move(k.lathe([(0.19, 0.97), (0.17, 1.05), (0, 1.2)], 7), rx=0 if up > 0 else 180)
        far.append(k.paint(cap, 0x5b22d8, 'lacquer'))
    models = {'Core': core, 'Outer': outer, 'Inner': inner, 'CoreFar': far}
    for name, parts in models.items():
        k.occlude(parts, strength=0.4, reach=0.25)
        print('tris', name, sum(len(p.vertices) - 2 for o in parts for p in o.data.polygons))
    k.export('public/arcade/loot/core.glb', models)
