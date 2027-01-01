import bpy, sys, os, math, json, random
import numpy as np
from mathutils import Vector, Matrix


def reset():
    # The processor bakes these in seconds. Set GPU=1 to use the graphics card.
    cpu = not os.environ.get("GPU")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    p = bpy.context.preferences.addons["cycles"].preferences
    for kind in () if cpu else ("OPTIX", "CUDA"):
        try:
            p.compute_device_type = kind
            p.get_devices()
            for d in p.devices:
                d.use = d.type != "CPU"
            s.cycles.device = "GPU"
            break
        except Exception:
            pass


def meshes():
    return [o for o in bpy.data.objects if o.type == "MESH"]


def only(o):
    bpy.ops.object.select_all(action="DESELECT")
    for x in (o if isinstance(o, (list, tuple)) else [o]):
        x.select_set(True)
    bpy.context.view_layer.objects.active = o[0] if isinstance(o, (list, tuple)) else o


def drop(objs):
    for o in objs:
        bpy.data.objects.remove(o, do_unlink=True)


def join(objs):
    for o in objs:
        o.data = o.data.copy() if o.data.users > 1 else o.data
    only(objs)
    bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    if len(objs) > 1:
        bpy.ops.object.join()
    return bpy.context.view_layer.objects.active


def weld(o):
    import bmesh

    a = verts(o)
    big = float(max(a.max(0) - a.min(0)))
    b = bmesh.new()
    b.from_mesh(o.data)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=big * 2e-6)
    b.to_mesh(o.data)
    b.free()
    o.data.update()


def tris(o):
    return sum(len(p.vertices) - 2 for p in o.data.polygons)


def verts(o):
    a = np.empty(len(o.data.vertices) * 3, np.float32)
    o.data.vertices.foreach_get("co", a)
    return a.reshape(-1, 3)


def setverts(o, a):
    o.data.vertices.foreach_set("co", a.astype(np.float32).ravel())
    o.data.update()


def normals(o):
    a = np.empty(len(o.data.vertices) * 3, np.float32)
    o.data.vertex_normals.foreach_get("vector", a)
    return a.reshape(-1, 3)


def unit(o, ground=True):
    # Biggest side 1, standing on the ground or centred.
    a = verts(o)
    lo, hi = a.min(0), a.max(0)
    mid = (lo + hi) / 2
    if ground:
        mid[2] = lo[2]
    s = 1 / max(hi - lo)
    setverts(o, (a - mid) * s)
    return (hi - lo) * s


def smooth(o):
    o.data.polygons.foreach_set("use_smooth", [True] * len(o.data.polygons))
    if o.data.has_custom_normals:
        only(o)
        bpy.ops.mesh.customdata_custom_splitnormals_clear()


def copy(o, name):
    c = o.copy()
    c.data = o.data.copy()
    c.name = name
    bpy.context.scene.collection.objects.link(c)
    return c


def reduce(o, target, sym=False):
    n = tris(o)
    while n > target * 1.03:
        m = o.modifiers.new("d", "DECIMATE")
        m.ratio = max(target / n, 0.02)
        only(o)
        bpy.ops.object.modifier_apply(modifier="d")
        k = tris(o)
        if k >= n * 0.98:
            break
        n = k
    return o


def image(name, size, data=False):
    i = bpy.data.images.new(name, size, size, alpha=False, is_data=data)
    i.file_format = "PNG"
    return i


def bake(high, low, img, kind, extrude, samples=1, margin=10):
    s = bpy.context.scene
    s.cycles.samples = samples
    for m in low.data.materials:
        nt = m.node_tree
        n = nt.nodes.get("BAKE") or nt.nodes.new("ShaderNodeTexImage")
        n.name = "BAKE"
        n.image = img
        for x in nt.nodes:
            x.select = False
        n.select = True
        nt.nodes.active = n
    bpy.ops.object.select_all(action="DESELECT")
    if high:
        high.select_set(True)
    low.select_set(True)
    bpy.context.view_layer.objects.active = low
    b = s.render.bake
    b.margin = margin
    b.use_selected_to_active = bool(high)
    b.cage_extrusion = extrude
    b.max_ray_distance = extrude * 2.5
    kw = {"type": kind}
    if kind == "NORMAL":
        kw["normal_space"] = "TANGENT"
    bpy.ops.object.bake(**kw)


def pixels(img):
    a = np.empty(len(img.pixels), np.float32)
    img.pixels.foreach_get(a)
    return a.reshape(img.size[1], img.size[0], 4)


def setpixels(img, a):
    img.pixels.foreach_set(a.astype(np.float32).ravel())
    img.update()


def material(name, color, normal=None, arm=None, rough=0.85, metal=0, alpha=False, double=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal

    def tex(img, data):
        t = nt.nodes.new("ShaderNodeTexImage")
        t.image = img
        if data and img.colorspace_settings.name != "Non-Color":
            img.colorspace_settings.name = "Non-Color"
        return t

    t = tex(color, False)
    nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
    if alpha:
        g = nt.nodes.new("ShaderNodeMath")
        g.operation = "GREATER_THAN"
        g.inputs[1].default_value = 0.5
        nt.links.new(t.outputs["Alpha"], g.inputs[0])
        nt.links.new(g.outputs[0], b.inputs["Alpha"])
    if normal:
        n = nt.nodes.new("ShaderNodeNormalMap")
        nt.links.new(tex(normal, True).outputs["Color"], n.inputs["Color"])
        nt.links.new(n.outputs["Normal"], b.inputs["Normal"])
    if arm:
        s = nt.nodes.new("ShaderNodeSeparateColor")
        nt.links.new(tex(arm, True).outputs["Color"], s.inputs["Color"])
        nt.links.new(s.outputs["Green"], b.inputs["Roughness"])
        nt.links.new(s.outputs["Blue"], b.inputs["Metallic"])
        g = bpy.data.node_groups.get("glTF Material Output") or bpy.data.node_groups.new(
            "glTF Material Output", "ShaderNodeTree"
        )
        if not g.interface.items_tree:
            g.interface.new_socket("Occlusion", in_out="INPUT", socket_type="NodeSocketFloat")
        o = nt.nodes.new("ShaderNodeGroup")
        o.node_tree = g
        nt.links.new(s.outputs["Red"], o.inputs["Occlusion"])
    m.use_backface_culling = not double
    return m


def export(objs, path, q=82):
    only(objs)
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        use_selection=True,
        export_image_format="WEBP",
        export_image_quality=q,
        export_yup=True,
        export_apply=False,
        export_animations=False,
        export_tangents=False,
        export_vertex_color="MATERIAL",
    )


def args():
    return (
        json.loads(sys.argv[sys.argv.index("--") + 1])
        if sys.argv[sys.argv.index("--") + 1].startswith("{")
        else json.load(open(sys.argv[sys.argv.index("--") + 1]))
    )


def unwrap(o, angle=1.15, margin=0.002, calm=60):
    # Lay the skin out on a calmed-down copy of the shape, so it comes off in a few big pieces.
    while o.data.uv_layers:
        o.data.uv_layers.remove(o.data.uv_layers[0])
    o.data.uv_layers.new(name="UVMap")
    before = verts(o).copy()
    if calm:
        m = o.modifiers.new("s", "SMOOTH")
        m.iterations = calm
        m.factor = 0.5
        only(o)
        bpy.ops.object.modifier_apply(modifier="s")
    only(o)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=angle, island_margin=margin)
    bpy.ops.object.mode_set(mode="OBJECT")
    setverts(o, before)


def islands(o):
    n = len(o.data.vertices)
    e = np.empty(len(o.data.edges) * 2, np.int32)
    o.data.edges.foreach_get("vertices", e)
    e = e.reshape(-1, 2)
    lab = np.arange(n)
    while True:
        m = np.minimum(lab[e[:, 0]], lab[e[:, 1]])
        new = lab.copy()
        np.minimum.at(new, e[:, 0], m)
        np.minimum.at(new, e[:, 1], m)
        np.minimum.at(new, lab[e[:, 0]], m)
        np.minimum.at(new, lab[e[:, 1]], m)
        new = new[new]
        if (new == lab).all():
            return lab
        lab = new


def prune(o, share):
    # Drop loose bits smaller than this share of the whole.
    import bmesh

    lab = islands(o)
    a = verts(o)
    n = len(a)
    lo = np.full((n, 3), 1e9, np.float32)
    hi = -lo
    np.minimum.at(lo, lab, a)
    np.maximum.at(hi, lab, a)
    size = (hi - lo).max(1)[lab]
    gone = size < share * float((a.max(0) - a.min(0)).max())
    b = bmesh.new()
    b.from_mesh(o.data)
    b.verts.ensure_lookup_table()
    bmesh.ops.delete(b, geom=[b.verts[i] for i in np.nonzero(gone)[0]], context="VERTS")
    b.to_mesh(o.data)
    b.free()
    o.data.update()
