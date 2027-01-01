# A small plant: the scan itself close up, three crossed pictures of it far away.
import sys, os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import re

j = args()
reset()
bpy.ops.import_scene.gltf(filepath=j["src"])
ms = [o for o in meshes() if re.search(j["pick"], o.name)]
drop([o for o in meshes() if o not in ms])
o = join(ms)
o.name = "near"
size = unit(o)
smooth(o)
s = bpy.context.scene
S = 512
s.render.film_transparent = True
s.render.resolution_x = s.render.resolution_y = S
s.cycles.samples = 32
s.view_settings.view_transform = "Standard"
w = bpy.data.worlds.new("w")
s.world = w
w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
w.node_tree.nodes["Background"].inputs[1].default_value = 0.95
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
cam.data.type = "ORTHO"
cam.data.ortho_scale = 1.02
s.collection.objects.link(cam)
s.camera = cam
cam.location = (0, -4, 0.5)
cam.rotation_euler = (math.pi / 2 - 0.0, 0, 0)
f = os.path.abspath(f".tmp/models/tile_{j['as']}.png")
s.render.image_settings.file_format = "PNG"
s.render.image_settings.color_mode = "RGBA"
s.render.filepath = f
bpy.ops.render.render(write_still=True)
t = bpy.data.images.load(f)
p = pixels(t)
al = p[..., 3]
rgb = p[..., :3] * al[..., None]
c0, a0 = rgb, al
for i in range(6):
    k = 2**i
    cc = sum(np.roll(c0, (dy * k, dx * k), (0, 1)) for dy in (-1, 0, 1) for dx in (-1, 0, 1))
    aa = sum(np.roll(a0, (dy * k, dx * k), (0, 1)) for dy in (-1, 0, 1) for dx in (-1, 0, 1))
    rgb = np.where(
        (al < 0.3)[..., None] & (rgb.sum(2, keepdims=True) < 0.02),
        cc / np.maximum(aa, 1e-4)[..., None],
        rgb,
    )
    c0, a0 = cc / 9, aa / 9
img = bpy.data.images.new("card", S, S, alpha=True)
setpixels(
    img, np.dstack([np.where((al > 0.02)[..., None], p[..., :3], rgb), np.clip(al * 1.3, 0, 1)])
)
img.scale(256, 256)
V = []
F = []
U = []
for k in range(3):
    a = k * math.pi / 3
    b = len(V)
    for y in (0, 1):
        for x in (-0.51, 0.51):
            V.append((x * math.cos(a), x * math.sin(a), y * 1.02 - 0.01))
            U.append((x / 1.02 + 0.5, y))
    F.append((b, b + 1, b + 3, b + 2))
m = bpy.data.meshes.new("far")
m.from_pydata(V, [], F)
l = m.uv_layers.new(name="UVMap")
vi = [q.vertex_index for q in m.loops]
l.data.foreach_set("uv", np.array([U[i] for i in vi], np.float32).ravel())
m.polygons.foreach_set("use_smooth", [True] * 3)
m.normals_split_custom_set(
    [tuple(Vector((V[i][0] * 0.8, V[i][1] * 0.8, 0.7)).normalized()) for i in vi]
)
far = bpy.data.objects.new("far", m)
s.collection.objects.link(far)
mat = bpy.data.materials.new("leaves_card")
mat.use_nodes = True
nt = mat.node_tree
b = nt.nodes["Principled BSDF"]
b.inputs["Roughness"].default_value = 0.8
t = nt.nodes.new("ShaderNodeTexImage")
t.image = img
nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
g = nt.nodes.new("ShaderNodeMath")
g.operation = "GREATER_THAN"
g.inputs[1].default_value = 0.45
nt.links.new(t.outputs["Alpha"], g.inputs[0])
nt.links.new(g.outputs[0], b.inputs["Alpha"])
mat.use_backface_culling = False
m.materials.append(mat)
weld(o)
reduce(o, j["near"])
for i in bpy.data.images:
    if i is not img and i.size[0] > 512:
        i.pixels[0]
        i.scale(512, 512)
for q in o.data.materials:
    q.name = "leaves"
export([o, far], j["out"], 80)
print(
    "## %s %d size %.2f %.2f %.2f %dKB"
    % (j["as"], tris(o), *size, os.path.getsize(j["out"]) // 1024)
)
