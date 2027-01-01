# One scanned model to a game-sized pair of meshes. Detail lost to the smaller
# mesh is baked into its normal map.
import sys, os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import re

j = args()
reset()
bpy.ops.import_scene.gltf(filepath=j["src"])
ms = meshes()
if j.get("pick"):
    keep = [o for o in ms if re.search(j["pick"], o.name)]
    drop([o for o in ms if o not in keep])
    ms = keep
drop([o for o in bpy.data.objects if o.type != "MESH" and not o.children])
for o in ms:
    if o.data.shape_keys:
        o.shape_key_clear()
low = join(ms)
low.name = "near"
smooth(low)
weld(low)
if j.get("prune"):
    prune(low, j["prune"])
if j.get("turn"):
    a = verts(low)
    r = np.array(
        Matrix.Rotation(math.radians(j["turn"][0]), 3, "X")
        @ Matrix.Rotation(math.radians(j["turn"][1]), 3, "Y")
        @ Matrix.Rotation(math.radians(j["turn"][2]), 3, "Z")
    )
    setverts(low, a @ r.T)
if j.get("cut"):  # keep only what is above this height (share of the whole)
    import bmesh

    b = bmesh.new()
    b.from_mesh(low.data)
    zs = [v.co.z for v in b.verts]
    z = min(zs) + (max(zs) - min(zs)) * j["cut"]
    bmesh.ops.bisect_plane(
        b,
        geom=b.verts[:] + b.edges[:] + b.faces[:],
        plane_co=(0, 0, z),
        plane_no=(0, 0, 1),
        clear_inner=True,
    )
    b.to_mesh(low.data)
    b.free()
size = unit(low, j.get("ground", True))
smooth(low)
res = j.get("res", 1024)
start = tris(low)
if j.get("atlas"):
    # Many materials: lay out fresh and bake them all to one picture.
    high = copy(low, "high")
    reduce(low, j["near"])
    low.data.materials.clear()
    while low.data.uv_layers:
        low.data.uv_layers.remove(low.data.uv_layers[0])
    low.data.uv_layers.new(name="UVMap")
    only(low)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.003)
    bpy.ops.object.mode_set(mode="OBJECT")
    tmp = bpy.data.materials.new("tmp")
    tmp.use_nodes = True
    low.data.materials.append(tmp)
    low.data.polygons.foreach_set("material_index", [0] * len(low.data.polygons))
    col, nor, rm = image("color", res), image("normal", res, True), image("arm", res, True)
    bake(high, low, nor, "NORMAL", j.get("cage", 0.01))
    saved = []
    for m in high.data.materials:
        if not m:
            continue
        m.use_nodes = True
        nt = m.node_tree
        out = next(
            (n for n in nt.nodes if n.type == "OUTPUT_MATERIAL" and n.is_active_output), None
        )
        b = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
        e = nt.nodes.new("ShaderNodeEmission")
        if b:
            s = b.inputs["Base Color"]
            if s.links:
                nt.links.new(s.links[0].from_socket, e.inputs["Color"])
            else:
                e.inputs["Color"].default_value = s.default_value
        nt.links.new(e.outputs[0], out.inputs["Surface"])
    bake(high, low, col, "EMIT", j.get("cage", 0.01))
    bake(high, low, rm, "AO", j.get("cage", 0.01), 24)
    if j.get("clean"):  # paint over flags and logos
        a = pixels(col)
        mx = a[..., :3].max(2)
        mn = a[..., :3].min(2)
        m = (mx - mn) / np.maximum(mx, 1e-3) > 0.3
        m &= mx > 0.12
        for _ in range(3):
            m = m | np.roll(m, 1, 0) | np.roll(m, -1, 0) | np.roll(m, 1, 1) | np.roll(m, -1, 1)
        a[m, :3] = 0.82
        setpixels(col, a)
    a = pixels(rm)
    ao = a[..., 0].copy()
    a[..., 1] = j.get("rough", 0.5)
    a[..., 2] = j.get("metal", 0.35)
    setpixels(rm, a)
    low.data.materials.clear()
    low.data.materials.append(material(j["id"], col, nor, rm))
    drop([high])
elif j.get("bake", True) and len([m for m in low.data.materials if m]) == 1:
    high = copy(low, "high")
    reduce(low, j["near"])
    m = low.data.materials[0].copy()
    low.data.materials[0] = m
    nor = image("baked", res, True)
    bake(high, low, nor, "NORMAL", j.get("cage", 0.03))
    drop([high])
    nt = m.node_tree
    nm = next((n for n in nt.nodes if n.type == "NORMAL_MAP"), None)
    b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    if not nm:
        nm = nt.nodes.new("ShaderNodeNormalMap")
        nt.links.new(nm.outputs[0], b.inputs["Normal"])
    nm.inputs["Strength"].default_value = 1
    t = nt.nodes["BAKE"]
    nt.links.new(t.outputs["Color"], nm.inputs["Color"])
    m.use_backface_culling = not j.get("double", False)
else:
    reduce(low, j["near"])
for i in list(bpy.data.images):
    if not i.size[0]:
        continue
    i.pixels[0]
    if j.get("rebuild") and i.name != "baked":
        a = pixels(i) if i.channels == 4 else None
        if a is None:
            b = np.empty(len(i.pixels), np.float32)
            i.pixels.foreach_get(b)
            b = b.reshape(i.size[1], i.size[0], -1)
            a = np.ones((i.size[1], i.size[0], 4), np.float32)
            a[..., :3] = b[..., :3] if b.shape[2] >= 3 else b[..., :1]
        k = bpy.data.images.new(
            i.name + "_new", i.size[0], i.size[1], is_data=i.colorspace_settings.name == "Non-Color"
        )
        setpixels(k, a)
        i.user_remap(k)
        i = k
    lim = res // 2 if ("arm" in i.name.lower() or "rough" in i.name.lower()) else res
    if i.size[0] > lim:
        i.scale(lim, lim)
out = [low]
if j.get("far"):
    far = copy(low, "far")
    if j.get("farprune"):
        prune(far, j["farprune"])
    reduce(far, j["far"])
    out.append(far)
export(out, j["out"], j.get("q", 80))
print(
    "## %s %d -> %s size %.2f %.2f %.2f %dKB"
    % (j["id"], start, [tris(o) for o in out], *size, os.path.getsize(j["out"]) // 1024)
)
