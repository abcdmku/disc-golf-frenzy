// Run with the extracted CC0 Ultimate Platformer Pack directory. See docs/arcade-gadgets.md.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import * as T from 'three'
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const pack = process.argv[2]
if (!pack) throw new Error('Pass the Ultimate Platformer Pack folder as the first argument.')
// GLTFExporter needs FileReader for binary blobs, even for textureless exports.
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buffer) => {
      this.result = buffer
      this.onloadend()
    })
  }
}

const { sin, cos, PI } = Math
const TAU = 2 * PI
const ink = 0x191440,
  rose = 0xff174b,
  mint = 0x27ffdd,
  white = 0xfffbe9,
  brass = 0xff9a16,
  gold = 0xffdc13
const group = new T.Group()
const material = new T.MeshStandardMaterial({ vertexColors: true })
const palette = {
  Bomb: { Black: 0x30265e, DarkMetal: brass, White: white },
  Bouncer: { Metal: 0x454c88, Red: 0xff2e7e },
  Cube_Question: { Blue: 0xffb200, Blue_Dark: 0x9925e3, White: white },
  Star: { Gold: gold },
  Thunder: { Gold: gold },
}
const folder = { Cube_Question: 'Cubes', Star: 'Powerups and Pickups', Thunder: 'Powerups and Pickups' }
const assets = {}
for (const [name, colors] of Object.entries(palette)) {
  const source = join(pack, folder[name] || 'Level and Mechanics', 'OBJ', name + '.obj')
  const obj = new OBJLoader().parse(readFileSync(source, 'utf8')).children[0]
  const geo = obj.geometry
  const color = new T.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3)
  for (const part of geo.groups.length
    ? geo.groups
    : [{ start: 0, count: geo.attributes.position.count }]) {
    const mat = obj.material[part.materialIndex]?.name || obj.material.name
    const c = new T.Color(colors[mat])
    for (let i = part.start; i < part.start + part.count; i++) color.setXYZ(i, c.r, c.g, c.b)
  }
  geo.setAttribute('color', color)
  geo.clearGroups()
  assets[name] = geo
}

// All assemblies use one local unit per pickup radius and +Z as the front.
// Bevels, panels and trims are merged offline so repeats need one draw per type.
const parts = []
function add(geo, color = undefined, x = 0, y = 0, z = 0) {
  geo.deleteAttribute('uv')
  geo = mergeVertices(geo)
  if (color !== undefined) {
    const c = new T.Color(color),
      a = new T.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3)
    for (let i = 0; i < a.count; i++) a.setXYZ(i, c.r, c.g, c.b)
    geo.setAttribute('color', a)
  }
  parts.push(geo.translate(x, y, z))
}
function finish(name) {
  const geo = mergeGeometries(parts)
  // KHR_mesh_quantization uses a two-unit radius for every model.
  // Nodes contain the decode scale, also used by the instanced renderer.
  const { position, normal, color: a } = geo.attributes
  const n = new T.Vector3()
  for (let i = 0; i < normal.count; i++) {
    n.fromBufferAttribute(normal, i)
    if (!n.lengthSq()) n.y = 1
    n.normalize()
    normal.setXYZ(i, n.x, n.y, n.z)
  }
  geo.setAttribute(
    'position',
    new T.Int16BufferAttribute(
      position.array.map((v) => Math.round((32767 * v) / 2)),
      3,
      true,
    ),
  )
  geo.setAttribute(
    'normal',
    new T.Int16BufferAttribute(
      normal.array.map((v) => Math.round(32767 * v)),
      3,
      true,
    ),
  )
  geo.setAttribute(
    'color',
    new T.Uint8BufferAttribute(
      a.array.map((n) => Math.round(255 * n)),
      3,
      true,
    ),
  )
  const mesh = new T.Mesh(geo, material)
  mesh.scale.setScalar(2)
  mesh.name = name
  group.add(mesh)
  parts.length = 0
}
const ring = (r, t, n = 24, arc = TAU) => new T.TorusGeometry(r, t, 6, n, arc)
const rim = (r, t, y, color) => add(ring(r, t).rotateX(-PI / 2), color, 0, y)
const plate = (r, h, y, color, n = 24) => add(new T.CylinderGeometry(r, r, h, n), color, 0, y)
const blob = (x, y, z, w, h, d, color, twist = 0) =>
  add(new T.SphereGeometry(1, 12, 7).scale(w, h, d).rotateZ(twist), color, x, y, z)
function panel(points, thickness = 0.05, bevel = 0.02) {
  const shape = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)))
  const g = new T.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 8,
  })
  return g.translate(0, 0, -thickness / 2)
}
const sweep = (profile, n = 24) =>
  new T.LatheGeometry(
    profile.map(([x, y]) => new T.Vector2(x, y)),
    n,
  )

add(assets.Bomb.clone().scale(1.61, 1.61, 1.61))
rim(0.258, 0.045, 0.92, ink)
rim(0.23, 0.044, 1.09, gold)
rim(0.749, 0.043, -0.506, rose)
rim(0.694, 0.021, -0.571, brass)
for (let i = 0; i < 10; i++) {
  const a = (i * TAU) / 10
  add(new T.IcosahedronGeometry(0.043), gold, 0.766 * cos(a), -0.501, 0.766 * sin(a))
}
blob(-0.283 * 1.61, 1.88, 0, 0.097, 0.1, 0.097, 0xff500b)
finish('bomb')

// Stretch the coil radially, shorten its travel and seat it on a rubber base.
add(assets.Bouncer.clone().scale(0.85, 0.211, 0.85), undefined, 0, -0.405)
plate(0.91, 0.068, -0.36, ink)
rim(0.88, 0.027, -0.341, 0x544cef)
plate(0.88, 0.12, -0.061, 0x42267a)
plate(0.755, 0.022, 0.005, ink)
rim(0.745, 0.026, 0.028, mint)
rim(0.885, 0.086, -0.014, 0xfe2469)
rim(0.939, 0.031, -0.089, gold)
for (let i = 0; i < 12; i++) {
  const a = (TAU * i) / 12
  add(
    ring(0.891, 0.088, 5, 0.135)
      .rotateZ(a)
      .rotateX(-PI / 2),
    i % 2 ? white : gold,
    0,
    -0.014,
  )
}
add(
  assets.Thunder.clone()
    .scale(0.67, 0.63, 0.12)
    .rotateX(-PI / 2),
  undefined,
  0,
  0.049,
)
finish('trampoline')

add(assets.Cube_Question.clone().scale(0.721, 0.721, 0.721))
for (let side = 0; side < 4; side++) {
  const a = (side * PI) / 2
  for (const x of [-0.578, 0.578])
    for (const y of [-0.578, 0.578]) {
      add(
        new T.CylinderGeometry(0.058, 0.068, 0.028, 8)
          .rotateX(PI / 2)
          .translate(x, y, 0.731)
          .rotateY(a),
        ink,
      )
      add(
        new T.CylinderGeometry(0.033, 0.042, 0.023, 8)
          .rotateX(PI / 2)
          .translate(x, y, 0.751)
          .rotateY(a),
        mint,
      )
    }
}
for (const sign of [-1, 1]) {
  add(
    assets.Star.clone()
      .scale(0.56, 0.56, 0.19)
      .rotateX((-sign * PI) / 2),
    undefined,
    0,
    sign * 0.704,
  )
}
finish('box')

// Retro rocket with fluted exhaust, radial fins and a deep inset porthole.
add(
  sweep([
    [0, -0.63],
    [0.24, -0.63],
    [0.34, -0.37],
    [0.405, 0],
    [0.382, 0.29],
    [0.334, 0.472],
    [0, 0.472],
  ]),
  white,
)
add(
  sweep([
    [0, 0.47],
    [0.351, 0.47],
    [0.327, 0.56],
    [0.281, 0.66],
    [0.198, 0.795],
    [0.126, 0.89],
    [0.063, 0.943],
    [0, 0.965],
  ]),
  rose,
)
rim(0.338, 0.03, 0.465, ink)
rim(0.351, 0.018, 0.418, brass)
add(
  sweep([
    [0, -0.675],
    [0.228, -0.675],
    [0.37, -0.365],
    [0.357, -0.333],
    [0, -0.333],
  ]),
  0x1ab9ee,
)
rim(0.325, 0.04, -0.441, ink)
add(
  sweep([
    [0, -0.763],
    [0.239, -0.763],
    [0.173, -0.595],
    [0, -0.595],
  ]),
  ink,
)
rim(0.245, 0.036, -0.735, brass)
for (let i = 0; i < 3; i++) {
  add(
    panel(
      [
        [0.249, -0.083],
        [0.58, -0.322],
        [0.707, -0.72],
        [0.474, -0.55],
        [0.243, -0.556],
      ],
      0.087,
      0.029,
    ).rotateY(-0.19 + (i * TAU) / 3),
    rose,
  )
}
add(new T.CylinderGeometry(0.228, 0.237, 0.083, 24).rotateX(PI / 2), ink, 0, 0.085, 0.371)
add(ring(0.193, 0.034), gold, 0, 0.085, 0.425)
blob(0, 0.085, 0.435, 0.173, 0.173, 0.078, 0x0440b8)
blob(-0.057, 0.14, 0.508, 0.061, 0.03, 0.014, white, 0.75)
blob(0.065, 0.053, 0.51, 0.021, 0.021, 0.007, mint)
for (let i = 0; i < 8; i++) {
  const a = (i * TAU) / 8
  add(new T.IcosahedronGeometry(0.018), white, 0.195 * cos(a), 0.085 + 0.195 * sin(a), 0.462)
}
finish('rocket')

const magnet = new T.Shape()
magnet.moveTo(-0.83, 0.51)
magnet.lineTo(-0.83, -0.06)
magnet.absarc(0, -0.06, 0.83, PI, TAU, false)
magnet.lineTo(0.83, 0.51)
magnet.lineTo(0.406, 0.51)
magnet.lineTo(0.406, -0.06)
magnet.absarc(0, -0.06, 0.406, TAU, PI, true)
magnet.lineTo(-0.406, 0.51)
magnet.closePath()
add(
  new T.ExtrudeGeometry(magnet, {
    depth: 0.31,
    bevelSize: 0.046,
    bevelThickness: 0.064,
    bevelSegments: 3,
    curveSegments: 14,
  }).translate(0, 0, -0.155),
  rose,
)
for (const s of [-1, 1]) {
  const x = 0.618 * s
  add(
    panel(
      [
        [-0.225, -0.128],
        [0.225, -0.128],
        [0.225, 0.128],
        [-0.225, 0.128],
      ],
      0.408,
      0.029,
    ),
    0xcdedff,
    x,
    0.698,
  )
  add(new T.BoxGeometry(0.536, 0.082, 0.479), ink, x, 0.538)
  add(new T.BoxGeometry(0.29, 0.076, 0.02), s > 0 ? 0x0440b8 : rose, x, 0.703, 0.233)
  if (s < 0) add(new T.BoxGeometry(0.076, 0.213, 0.02), rose, x, 0.703, 0.234)
}
add(assets.Thunder.clone().scale(0.5, 0.571, 0.54).rotateZ(0.14), undefined, 0, 0.295, 0.185)
add(ring(0.693, 0.021, 19, PI).rotateZ(PI), 0xff8634, 0, -0.06, 0.217)
finish('magnet')

// The pink and cyan port is a twisting funnel rather than another hoop.
add(ring(0.916, 0.134, 32), ink)
add(ring(0.774, 0.031, 36), 0x44ffff, 0, 0, 0.052)
add(ring(1, 0.035, 36), 0xff42ba, 0, 0, 0.096)
for (let i = 0; i < 6; i++) {
  const a = (i * TAU) / 6
  add(ring(0.912, 0.076, 7, 0.834).rotateZ(a), i % 2 ? 0x0cdbee : 0xc028ff, 0, 0, 0.121)
  add(
    panel(
      [
        [0.84, -0.093],
        [0.996, -0.093],
        [0.919, 0.066],
      ],
      0.038,
      0.012,
    ).rotateZ(a + 0.943),
    white,
    0,
    0,
    0.145,
  )
}
finish('portal')

// Weightless inflatable with a happy face, foil knot and curled ribbon.
const balloon = new T.SphereGeometry(1, 24, 17)
const pos = balloon.attributes.position
for (let i = 0; i < pos.count; i++) {
  const r = 0.743 + 0.106 * pos.getY(i)
  pos.setXYZ(i, r * pos.getX(i), 0.831 * pos.getY(i) + 0.04, r * pos.getZ(i))
}
balloon.computeVertexNormals()
add(balloon, 0xffbc09)
for (const s of [-1, 1]) {
  blob(0.248 * s, 0.099, 0.704, 0.062, 0.112, 0.039, ink)
  blob(0.24 * s - 0.015, 0.144, 0.74, 0.023, 0.026, 0.014, white)
  blob(0.37 * s, -0.026, 0.615, 0.09, 0.046, 0.04, 0xff4266)
}
add(ring(0.176, 0.024, 15, PI).rotateZ(PI), ink, 0, 0.002, 0.727)
blob(-0.342, 0.477, 0.565, 0.069, 0.142, 0.024, white, -0.728)
blob(-0.444, 0.309, 0.615, 0.043, 0.043, 0.018, white)
add(new T.CylinderGeometry(0.062, 0.133, 0.16, 10), rose, 0, -0.833)
rim(0.088, 0.027, -0.78, ink)
const ribbon = new T.CatmullRomCurve3(
  [
    [0, -0.876, 0],
    [-0.145, -1.065, 0.05],
    [0.029, -1.202, 0.124],
    [-0.064, -1.364, 0.155],
    [-0.227, -1.478, 0.138],
  ].map((p) => new T.Vector3(...p)),
)
add(new T.TubeGeometry(ribbon, 17, 0.022, 5, false), 0xed2d92)
finish('balloon')

const output = new URL('../public/arcade/gadgets/', import.meta.url)
mkdirSync(output, { recursive: true })
const glb = await new GLTFExporter().parseAsync(group, { binary: true })
writeFileSync(new URL('stunts.glb', output), new Uint8Array(glb))
console.log('Baked', group.children.length, 'gadgets,', glb.byteLength, 'bytes')
