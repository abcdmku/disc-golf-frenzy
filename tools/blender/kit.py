"""Shared helpers for building Frenzy Arcade models in headless Blender.

    blender -b --factory-startup --python tools/blender/core.py

Blender is Z-up. The export turns (x, y, z) into the game's (x, z, -y), so
model with Z as height and face the camera along -Y. Every part gets a flat
or graded paint colour (sRGB hex) and a finish from src/arcade-look.js:
lacquer, satin, matte, rubber, metal, brushed, glass or glow.
"""

import math
import os
import random
import subprocess
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FINISHES = ('lacquer', 'satin', 'matte', 'rubber', 'metal', 'brushed', 'glass', 'glow')


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def linear(hex_color):
    if isinstance(hex_color, str):
        hex_color = int(hex_color.lstrip('#'), 16)
    out = []
    for shift in (16, 8, 0):
        c = ((hex_color >> shift) & 255) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return Vector(out)


def mix(a, b, t):
    t = max(0.0, min(1.0, t))
    return linear(a).lerp(linear(b), t)


def _add(name, mesh):
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def _from_bm(name, bm):
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    return _add(name, mesh)


def sphere(r=1, segments=40, rings=24, name='sphere'):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segments, v_segments=rings, radius=r)
    return _from_bm(name, bm)


def box(x=1, y=1, z=1, name='box'):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=(x, y, z), verts=bm.verts)
    return _from_bm(name, bm)


def lathe(profile, segments=48, name='lathe', closed=False):
    """Spin [(radius, z), ...] around Z. Repeat a point to keep a hard edge."""
    bm = bmesh.new()
    rows = []
    for r, z in profile:
        if r < 1e-6:
            rows.append([bm.verts.new((0, 0, z))])
        else:
            rows.append([
                bm.verts.new((r * math.cos(a), r * math.sin(a), z))
                for a in (2 * math.pi * i / segments for i in range(segments))
            ])
    pairs = list(zip(rows, rows[1:])) + ([(rows[-1], rows[0])] if closed else [])
    for a, b in pairs:
        for i in range(segments):
            j = (i + 1) % segments
            quad = [a[i % len(a)], a[j % len(a)], b[j % len(b)], b[i % len(b)]]
            quad = list(dict.fromkeys(quad))
            if len(quad) > 2:
                bm.faces.new(quad)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _from_bm(name, bm)


def rounded(profile, radius, segments=2):
    """Round every corner of a closed 2D section. radius may be a list, one per corner."""
    out = []
    n = len(profile)
    for i, corner in enumerate(profile):
        r = radius[i] if isinstance(radius, (list, tuple)) else radius
        c = Vector(corner)
        a, b = Vector(profile[i - 1]) - c, Vector(profile[(i + 1) % n]) - c
        if r <= 0:
            out.append(tuple(c))
            continue
        half = a.angle(b) / 2
        reach = min(r / math.tan(half), a.length * 0.48, b.length * 0.48)
        p, q = c + a.normalized() * reach, c + b.normalized() * reach
        mid = c + (a.normalized() + b.normalized()).normalized() * (reach / math.cos(half))
        size = (p - mid).length
        u, v = p - mid, q - mid
        sweep = u.angle(v)
        for j in range(segments + 1):
            t = j / segments
            w = (u * math.sin((1 - t) * sweep) + v * math.sin(t * sweep)) / math.sin(sweep)
            out.append(tuple(mid + w.normalized() * size))
    return out


def arc(profile, start=0, stop=360, steps=48, name='arc'):
    """Sweep a closed [(radius, y), ...] section around the Y axis, angles in
    degrees from +X toward +Z. A full turn closes on itself, others are capped."""
    bm = bmesh.new()
    full = abs(stop - start) >= 360
    rows = []
    for i in range(steps if full else steps + 1):
        a = math.radians(start + (stop - start) * i / steps)
        rows.append([bm.verts.new((r * math.cos(a), y, r * math.sin(a))) for r, y in profile])
    n = len(profile)
    for a, b in list(zip(rows, rows[1:])) + ([(rows[-1], rows[0])] if full else []):
        for i in range(n):
            bm.faces.new([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]])
    if not full:
        bm.faces.new(rows[0])
        bm.faces.new(rows[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _from_bm(name, bm)


def crisp(obj):
    """Weight normals by face area after paint(), so flats stay flat beside a bevel."""
    return modify(obj, 'WEIGHTED_NORMAL', weight=50, keep_sharp=True)


def clear_bore(parts, radius, slack=1e-3):
    """Fail the build if any edge enters the open circle around the Y axis."""
    worst = math.inf
    for p in parts:
        v = p.data.vertices
        for e in p.data.edges:
            a, b = (Vector((v[i].co.x, v[i].co.z)) for i in e.vertices)
            d = b - a
            t = max(0, min(1, -a.dot(d) / d.length_squared)) if d.length_squared else 0
            worst = min(worst, (a + d * t).length)
    assert worst >= radius - slack, f'opening is {worst:.4f}, wanted {radius}'
    return worst


def torus(major=1, minor=0.2, segments=64, sides=16, name='torus'):
    points = [
        (major + minor * math.cos(2 * math.pi * i / sides), minor * math.sin(2 * math.pi * i / sides))
        for i in range(sides)
    ]
    return lathe(points, segments, name, closed=True)


def tube(points, radius=0.1, sides=12, steps=40, name='tube', caps=True):
    """Round pipe through points. radius may be a function of 0..1."""
    curve = bpy.data.curves.new(name, 'CURVE')
    curve.dimensions = '3D'
    curve.bevel_depth = 1
    curve.bevel_resolution = max(1, sides // 4)
    curve.use_fill_caps = caps
    curve.resolution_u = max(2, steps // max(1, len(points) - 1))
    spline = curve.splines.new('NURBS')
    spline.points.add(len(points) - 1)
    for i, (p, co) in enumerate(zip(spline.points, points)):
        p.co = (*co, 1)
        t = i / max(1, len(points) - 1)
        p.radius = radius(t) if callable(radius) else radius
    spline.use_endpoint_u = True
    spline.order_u = min(4, len(points))
    return _bake(_add(name, curve))


def prism(outline, depth=0.2, bevel=0.03, segments=3, name='prism'):
    """Extrude an XZ outline along Y, centred, with a rounded edge."""
    bm = bmesh.new()
    face = bm.faces.new([bm.verts.new((x, -depth / 2, z)) for x, z in outline])
    got = bmesh.ops.extrude_face_region(bm, geom=[face])
    bmesh.ops.translate(bm, vec=(0, depth, 0), verts=[v for v in got['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj = _from_bm(name, bm)
    return bevelled(obj, bevel, segments) if bevel else obj


def text(body, size=1, depth=0.1, bevel=0.02, font=None, name='text'):
    curve = bpy.data.curves.new(name, 'FONT')
    curve.body = body
    curve.size = size
    curve.extrude = depth / 2
    curve.bevel_depth = bevel
    curve.align_x = 'CENTER'
    curve.align_y = 'CENTER'
    if font:
        curve.font = bpy.data.fonts.load(font)
    obj = _add(name, curve)
    obj.rotation_euler = (math.pi / 2, 0, 0)
    return _bake(obj)


def _bake(obj):
    """Apply modifiers, curves and the object transform."""
    graph = bpy.context.evaluated_depsgraph_get()
    graph.update()
    mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(graph), depsgraph=graph)
    mesh.transform(obj.matrix_world)
    done = _add(obj.name, mesh)
    bpy.data.objects.remove(obj)
    return done


def modify(obj, kind, **settings):
    m = obj.modifiers.new(kind, kind)
    for key, value in settings.items():
        setattr(m, key, value)
    bpy.context.view_layer.update()
    return _bake(obj)


def bevelled(obj, width=0.04, segments=3, angle=30):
    return modify(obj, 'BEVEL', width=width, segments=segments, limit_method='ANGLE',
                  angle_limit=math.radians(angle), harden_normals=False)


def subdivided(obj, levels=1):
    return modify(obj, 'SUBSURF', levels=levels, render_levels=levels)


def cut(obj, other):
    """Boolean difference. Removes the cutter."""
    done = modify(obj, 'BOOLEAN', operation='DIFFERENCE', object=other, solver='EXACT')
    bpy.data.objects.remove(other)
    return done


def decimated(obj, ratio):
    return modify(obj, 'DECIMATE', ratio=ratio)


def remeshed(parts, voxel=0.03, relax=6, ratio=None, name=None):
    """Fuse overlapping closed parts into one soft skin, like clay or melted cheese."""
    obj = join(parts, name) if isinstance(parts, (list, tuple)) else parts
    obj = modify(obj, 'REMESH', mode='VOXEL', voxel_size=voxel)
    if relax:
        obj = modify(obj, 'SMOOTH', factor=0.5, iterations=relax)
    return decimated(obj, ratio) if ratio else obj


def score(obj, field, levels=(0,)):
    """Cut the surface where field(position) crosses each level.

    Paint lives on vertices, so a colour change is only as sharp as the mesh.
    Score at two close levels, such as (-0.006, 0.006), then paint by field.
    """
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    for level in levels:
        bmesh.ops.triangulate(bm, faces=bm.faces)
        value = {v: field(v.co) - level for v in bm.verts}
        for e in list(bm.edges):
            # Pull nearby vertices onto the line instead of leaving slivers.
            for a, b in (e.verts, reversed(e.verts)):
                if value[a] * value[b] < 0 and value[a] / (value[a] - value[b]) < 0.18:
                    a.co = a.co.lerp(b.co, value[a] / (value[a] - value[b]))
                    value[a] = 0
        for e in list(bm.edges):
            a, b = e.verts
            if value[a] * value[b] < 0:
                value[bmesh.utils.edge_split(e, a, value[a] / (value[a] - value[b]))[1]] = 0
        for f in list(bm.faces):
            on = [v for v in f.verts if value[v] == 0]
            if len(f.verts) > 3 and len(on) == 2 and not bm.edges.get(on):
                bmesh.utils.face_split(f, on[0], on[1])
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.to_mesh(obj.data)
    bm.free()
    return obj


def sheet(rows, wrap=False, tube=False, fill=False, name='sheet'):
    """Skin a grid of points. wrap joins the last row to the first, tube joins
    the ends of every row, and fill closes the open holes. Normals face out."""
    bm = bmesh.new()
    grid = [[bm.verts.new(p) for p in row] for row in rows]
    n = len(grid[0])
    for a, b in list(zip(grid, grid[1:])) + ([(grid[-1], grid[0])] if wrap else []):
        for i in range(n if tube else n - 1):
            bm.faces.new([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]])
    if fill:
        bmesh.ops.holes_fill(bm, edges=bm.edges)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _from_bm(name, bm)


def seat(obj, at, normal, spin=0.0, sink=0.0):
    """Stand a part, modelled around the Z axis, on a surface. spin is in radians."""
    normal = Vector(normal).normalized()
    turn = normal.to_track_quat('Z', 'Y').to_matrix() @ Matrix.Rotation(spin, 3, 'Z')
    obj.data.transform(Matrix.Translation(Vector(at) - normal * sink) @ turn.to_4x4())
    return obj


def move(obj, x=0, y=0, z=0, rx=0, ry=0, rz=0, s=1):
    """Scale, rotate in degrees (X then Y then Z), then translate."""
    scale = s if isinstance(s, (tuple, list)) else (s, s, s)
    turn = Matrix.Rotation(math.radians(rz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') \
        @ Matrix.Rotation(math.radians(rx), 4, 'X')
    m = Matrix.Translation((x, y, z)) @ turn @ Matrix.Diagonal((*scale, 1))
    obj.data.transform(m)
    if m.determinant() < 0:
        obj.data.flip_normals()
    return obj


def copy(obj):
    return _add(obj.name, obj.data.copy())


def load(path, name=None):
    """Import one OBJ, glTF or GLB as a single joined object, materials kept."""
    before = set(bpy.data.objects)
    if path.lower().endswith('.obj'):
        bpy.ops.wm.obj_import(filepath=path)
    else:
        bpy.ops.import_scene.gltf(filepath=path)
    bpy.context.view_layer.update()
    meshes = [o for o in bpy.data.objects if o not in before and o.type == 'MESH']
    parts = [_bake(o) for o in meshes]
    for o in [o for o in bpy.data.objects if o not in before and o not in parts]:
        bpy.data.objects.remove(o)
    obj = join(parts) if len(parts) > 1 else parts[0]
    obj.name = name or os.path.basename(path)
    return obj


def join(parts, name=None):
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    if name:
        obj.name = name
    return obj


def smooth(obj, angle=38):
    """Smooth shading that keeps creases sharper than angle."""
    mesh = obj.data
    mesh.shade_smooth()
    bm = bmesh.new()
    bm.from_mesh(mesh)
    limit = math.radians(angle)
    for e in bm.edges:
        e.smooth = len(e.link_faces) == 2 and e.calc_face_angle(0) < limit
    bm.to_mesh(mesh)
    bm.free()
    return obj


def paint(obj, color, finish='lacquer', crease=38):
    """color is a hex value, or a function (position, normal) -> linear RGB."""
    assert finish in FINISHES, finish
    smooth(obj, crease)
    mesh = obj.data
    layer = mesh.color_attributes.get('Paint') or mesh.color_attributes.new('Paint', 'FLOAT_COLOR', 'POINT')
    flat = None if callable(color) else linear(color)
    for i, v in enumerate(mesh.vertices):
        c = flat if flat is not None else color(v.co, v.normal)
        layer.data[i].color = (c[0], c[1], c[2], 1)
    mat = bpy.data.materials.get(finish) or bpy.data.materials.new(finish)
    mesh.materials.clear()
    mesh.materials.append(mat)
    for p in mesh.polygons:
        p.material_index = 0
    return obj


def paint_slots(obj, slots, crease=38):
    """Repaint an imported model. slots maps source material name -> (color, finish)."""
    done = []
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    names = [m.name.split('.')[0] if m else '' for m in obj.data.materials]
    for index, name in enumerate(names):
        part = bm.copy()
        bmesh.ops.delete(part, geom=[f for f in part.faces if f.material_index != index], context='FACES')
        if not part.faces:
            part.free()
            continue
        color, finish = slots[name]
        done.append(paint(_from_bm(f'{obj.name}-{name}', part), color, finish, crease))
    bm.free()
    bpy.data.objects.remove(obj)
    return done


def occlude(parts, strength=0.62, reach=1.2, rays=40, floor=None, tint=0x2a1650):
    """Bake soft ambient occlusion into the paint. Pass floor=z for ground contact."""
    solid = [p for p in parts if p.data.materials[0].name not in ('glass', 'glow')]
    verts, faces = [], []
    for p in solid:
        base = len(verts)
        verts += [v.co.copy() for v in p.data.vertices]
        faces += [[base + i for i in f.vertices] for f in p.data.polygons]
    if floor is not None:
        base = len(verts)
        verts += [Vector((x, y, floor)) for x, y in ((-50, -50), (50, -50), (50, 50), (-50, 50))]
        faces.append([base, base + 1, base + 2, base + 3])
    tree = BVHTree.FromPolygons(verts, faces)
    rng = random.Random(5)
    directions = []
    for i in range(rays):
        z = 1 - (i + 0.5) / rays
        a = i * 2.399963
        r = math.sqrt(1 - z * z)
        directions.append(Vector((r * math.cos(a), r * math.sin(a), z)))
    shade = linear(tint)
    for p in solid:
        layer = p.data.color_attributes['Paint']
        for i, v in enumerate(p.data.vertices):
            n = v.normal
            frame = n.to_track_quat('Z', 'Y').to_matrix() @ Matrix.Rotation(rng.random() * 6.283, 3, 'Z')
            hit = 0.0
            weight = 0.0
            start = v.co + n * 0.012
            for d in directions:
                weight += d.z
                distance = tree.ray_cast(start, frame @ d, reach)[3]
                if distance is not None:
                    hit += d.z * (1 - distance / reach) ** 0.6
            k = strength * hit / weight
            c = Vector(layer.data[i].color[:3])
            c = c * (1 - k) + Vector(c[j] * shade[j] for j in range(3)) * k
            layer.data[i].color = (*c, 1)
    return parts


def export(path, models):
    """Write {ModelName: [parts]} to a compact GLB, one primitive per finish."""
    bpy.ops.object.select_all(action='DESELECT')
    keep = []
    for name, parts in models.items():
        groups = {}
        for p in parts:
            groups.setdefault(p.data.materials[0].name, []).append(p)
        root = bpy.data.objects.new(name, None)
        bpy.context.scene.collection.objects.link(root)
        keep.append(root)
        for finish, group in groups.items():
            obj = join(group, f'{name}_{finish}') if len(group) > 1 else group[0]
            obj.name = f'{name}_{finish}'
            obj.parent = root
            obj.data.color_attributes.active_color = obj.data.color_attributes['Paint']
            keep.append(obj)
    bpy.ops.object.select_all(action='DESELECT')
    for o in keep:
        o.select_set(True)
    path = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=path, export_format='GLB', use_selection=True, export_yup=True,
        export_apply=True, export_texcoords=False, export_normals=True, export_animations=False,
        export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True,
        export_materials='EXPORT', export_skins=False, export_morph=False,
    )
    subprocess.run(['node', os.path.join(ROOT, 'tools', 'pack-glb.mjs'), path], check=True)
