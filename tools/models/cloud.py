# One lit, see-through cloud picture.
import sys, os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

j = args()
reset()
R = random.Random(j["seed"])
rng = np.random.default_rng(j["seed"])
s = bpy.context.scene
W, H = 768, 512
kind = j.get("kind", "heap")
import bmesh

b = bmesh.new()


def ball(c, r):
    bmesh.ops.create_icosphere(
        b,
        subdivisions=3,
        radius=r * 1.28,
        matrix=Matrix.Translation(Vector(c)) @ Matrix.Scale(R.uniform(0.8, 1), 4, (0, 0, 1)),
    )


if kind == "heap":
    n = R.randint(4, 6)
    for k in range(n):
        x = (k / (n - 1) - 0.5) * 3.6
        top = (1.25 - abs(x) * 0.42) * R.uniform(0.7, 1.25)
        for q in range(5):
            u = q / 4
            ball(
                (x + R.uniform(-0.25, 0.25), R.uniform(-0.45, 0.45), -0.75 + u * top * 1.5),
                (0.62 - 0.25 * u) * R.uniform(0.85, 1.2),
            )
    for k in range(9):
        ball(
            (R.uniform(-2.1, 2.1), R.uniform(-0.5, 0.5), -0.8 + R.uniform(-0.05, 0.1)),
            R.uniform(0.3, 0.5),
        )
elif kind == "bank":
    for k in range(26):
        x = R.uniform(-2.3, 2.3)
        ball(
            (x, R.uniform(-0.6, 0.6), R.uniform(-0.55, 0.15) * (1 - abs(x) / 3.4)),
            R.uniform(0.28, 0.62) * (1 - abs(x) / 4.4),
        )
elif kind == "tower":
    for k in range(34):
        z = R.uniform(-1.35, 1.25)
        ball(
            (
                R.uniform(-0.5, 0.5) * (1.15 - 0.3 * z) + 0.25 * math.sin(z * 2 + j["seed"]),
                R.uniform(-0.4, 0.4),
                z,
            ),
            R.uniform(0.26, 0.55) * (1.1 - 0.22 * z),
        )
m = bpy.data.meshes.new("c")
b.to_mesh(m)
b.free()
o = bpy.data.objects.new("c", m)
s.collection.objects.link(o)
r = o.modifiers.new("r", "REMESH")
r.mode = "VOXEL"
r.voxel_size = 0.045
for size, amount in ((0.75, 0.34), (0.34, 0.19), (0.15, 0.085)):
    t = bpy.data.textures.new("v", "VORONOI")
    t.noise_scale = size
    t.distance_metric = "DISTANCE"
    t.noise_intensity = 1.2
    d = o.modifiers.new("d", "DISPLACE")
    d.texture = t
    d.strength = amount * 1.15
    d.mid_level = 0.6
    d.texture_coords = "GLOBAL"
q = o.modifiers.new("r2", "REMESH")
q.mode = "VOXEL"
q.voxel_size = 0.028
mat = bpy.data.materials.new("v")
mat.use_nodes = True
nt = mat.node_tree
nt.nodes.clear()
out = nt.nodes.new("ShaderNodeOutputMaterial")
v = nt.nodes.new("ShaderNodeVolumeScatter")
v.inputs["Color"].default_value = (0.985, 0.985, 0.99, 1)
v.inputs["Density"].default_value = j.get("density", 13)
v.inputs["Anisotropy"].default_value = 0.35
nt.links.new(v.outputs[0], out.inputs["Volume"])
o.data.materials.append(mat)
w = bpy.data.worlds.new("w")
s.world = w
w.use_nodes = True
bg = w.node_tree.nodes["Background"]
bg.inputs[0].default_value = (0.52, 0.68, 1, 1)
bg.inputs[1].default_value = 0.34
l = bpy.data.lights.new("sun", "SUN")
l.energy = 6.4
l.color = (1, 0.95, 0.86)
l.angle = 0.12
sun = bpy.data.objects.new("sun", l)
s.collection.objects.link(sun)
sun.rotation_euler = Vector((0.85, 0.3, -0.8)).to_track_quat("-Z", "Y").to_euler()
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
cam.data.type = "ORTHO"
cam.data.ortho_scale = 6
cam.location = (0, -8, 0)
cam.rotation_euler = (math.pi / 2, 0, 0)
s.collection.objects.link(cam)
s.camera = cam
c = s.cycles
c.samples = j.get("samples", 48)
c.volume_bounces = 12
c.max_bounces = 12
c.use_denoising = True
c.denoiser = "OPENIMAGEDENOISE"
s.render.film_transparent = True
s.render.resolution_x = W
s.render.resolution_y = H
s.view_settings.view_transform = "Standard"
s.render.image_settings.file_format = "PNG"
s.render.image_settings.color_mode = "RGBA"
s.render.filepath = os.path.abspath(j["out"])
bpy.ops.render.render(write_still=True)
print("## cloud", j["id"])
