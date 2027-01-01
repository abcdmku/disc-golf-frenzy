// Bake an articulated Quaternius right hand into the four poses the game
// interpolates. Usage: node tools/pose-grip.mjs path/to/base_female.glb
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import {
  Vector3,
  Matrix4,
  Quaternion,
  Euler,
  Mesh,
  MeshStandardMaterial,
  BufferGeometry,
  Float32BufferAttribute,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'

const vec = (...xyz) => new Vector3(...xyz)
const v = (p) => vec(...p)
const source = process.argv[2]
if (!source) throw new Error('Pass the local path to the CC0 base_female.glb')
const bytes = await readFile(source)
const end = 20 + bytes.readUInt32LE(12)
const doc = JSON.parse(bytes.toString('utf8', 20, end))
delete doc.images
delete doc.textures
delete doc.materials
for (const mesh of doc.meshes) for (const prim of mesh.primitives) delete prim.material
doc.buffers[0].uri = 'data:application/octet-stream;base64,' + bytes.subarray(end + 8).toString('base64')
// The loaders use these browser interfaces even for local binary data.
globalThis.ProgressEvent ||= class {}
globalThis.FileReader ||= class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend()
  }
}
const { scene } = await new GLTFLoader().parseAsync(JSON.stringify(doc), '')
scene.updateMatrixWorld()
const sourceMesh = scene.getObjectByName('Superhero_Female')
const bones = sourceMesh.skeleton.bones
const joints = Object.fromEntries(bones.map((b) => [b.name, b.getWorldPosition(vec())]))
const forward = joints.middle_01_r.clone().sub(joints.hand_r).normalize()
const across = joints.pinky_01_r.clone().sub(joints.index_01_r)
const dorsal = across.clone().cross(forward).normalize()
const right = forward.clone().cross(dorsal).normalize()
const frame = new Matrix4()
  .makeBasis(right, dorsal, forward.negate())
  .setPosition(joints.hand_r)
  .invert()
  .premultiply(new Matrix4().makeScale(9.5, 9.5, 9.5))
Object.values(joints).forEach((p) => p.applyMatrix4(frame))

// Positions use disc radii. Each ray begins at the transformed MCP joint,
// then gives the PIP joint, DIP joint and the fingertip in disc-local space.
const wrist = vec(1.365, -0.148, 0.651)
const handRotation = new Quaternion().setFromEuler(new Euler(-0.22, 0.23, -1.44, 'YXZ'))
const power = {
  thumb: [
    [1.04, 0.22, 0.41],
    [0.83, 0.193, 0.16],
    [0.61, 0.157, -0.024],
  ],
  index: [
    [1.0, -0.17, -0.48],
    [0.76, -0.186, -0.45],
    [0.67, -0.1, -0.26],
  ],
  middle: [
    [0.992, -0.377, -0.336],
    [0.76, -0.282, -0.27],
    [0.69, -0.086, -0.082],
  ],
  ring: [
    [1.03, -0.535, -0.14],
    [0.777, -0.39, -0.067],
    [0.726, -0.121, 0.112],
  ],
  pinky: [
    [1.011, -0.609, 0.134],
    [0.786, -0.467, 0.207],
    [0.713, -0.256, 0.281],
  ],
}
const flick = {
  thumb: [
    [1.0, 0.22, 0.45],
    [0.77, 0.19, 0.22],
    [0.53, 0.16, 0.04],
  ],
  index: [
    [0.949, -0.17, -0.453],
    [0.746, -0.17, -0.55],
    [0.55, -0.114, -0.615],
  ],
  middle: [
    [0.88, -0.256, -0.25],
    [0.62, -0.17, -0.325],
    [0.34, -0.09, -0.4],
  ],
  ring: [
    [1.06, -0.65, -0.2],
    [0.922, -0.54, -0.02],
    [0.95, -0.32, 0.14],
  ],
  pinky: [
    [1.136, -0.77, 0.003],
    [0.99, -0.635, 0.137],
    [1.05, -0.43, 0.23],
  ],
}
const fan = {
  thumb: [
    [1.062, 0.22, 0.41],
    [0.902, 0.19, 0.13],
    [0.73, 0.16, -0.09],
  ],
  index: [
    [1.025, -0.12, -0.48],
    [0.87, -0.146, -0.693],
    [0.65, -0.12, -0.807],
  ],
  middle: [
    [0.873, -0.246, -0.251],
    [0.61, -0.17, -0.342],
    [0.342, -0.095, -0.365],
  ],
  ring: [
    [0.902, -0.416, -0.044],
    [0.65, -0.259, -0.066],
    [0.4, -0.1, -0.07],
  ],
  pinky: [
    [1.107, -0.566, 0.343],
    [0.93, -0.366, 0.405],
    [0.782, -0.226, 0.453],
  ],
}
const release = {
  thumb: [
    [1.063, 0.33, 0.45],
    [0.81, 0.436, 0.33],
    [0.56, 0.48, 0.26],
  ],
  index: [
    [1.013, -0.13, -0.525],
    [0.9, -0.16, -0.745],
    [0.8, -0.2, -0.94],
  ],
  middle: [
    [1.097, -0.37, -0.466],
    [0.99, -0.41, -0.72],
    [0.87, -0.47, -0.97],
  ],
  ring: [
    [1.185, -0.62, -0.286],
    [1.092, -0.68, -0.513],
    [0.97, -0.75, -0.734],
  ],
  pinky: [
    [1.257, -0.795, -0.047],
    [1.185, -0.906, -0.239],
    [1.11, -1.004, -0.38],
  ],
}
function pose(target) {
  const base = new Matrix4().makeRotationFromQuaternion(handRotation).setPosition(wrist)
  const bonesToDisc = { hand_r: base, lowerarm_r: base }
  for (const [finger, nodes] of Object.entries(target)) {
    const joint = (i) => finger + '_0' + i + (i === 4 ? '_leaf' : '') + '_r'
    let here = joints[joint(1)].clone().applyMatrix4(base)
    for (let i = 1; i <= 3; i++) {
      const a = joints[joint(i)]
      const b = joints[joint(i + 1)]
      const axis = b.clone().sub(a)
      const path = v(nodes[i - 1]).sub(here)
      const ratio = path.length() / axis.length()
      // Aim the rest segment at its target, retaining the glove's cross section.
      axis.normalize()
      const swing = new Quaternion().setFromUnitVectors(
        axis.clone().applyQuaternion(handRotation),
        path.normalize(),
      )
      const m = new Matrix4().makeRotationFromQuaternion(swing.multiply(handRotation))
      const transform = m.clone()
      const e = transform.elements
      const correction = axis
        .clone()
        .applyMatrix4(m)
        .multiplyScalar(ratio - 1)
      for (let k = 0; k < 3; k++)
        for (let j = 0; j < 3; j++) e[k * 4 + j] += correction.getComponent(j) * axis.getComponent(k)
      transform.setPosition(here.clone().sub(a.clone().applyMatrix4(transform)))
      bonesToDisc[joint(i)] = transform
      here = v(nodes[i - 1])
    }
    bonesToDisc[joint(4)] = bonesToDisc[joint(3)]
  }
  return bones.map((b) => bonesToDisc[b.name] || base)
}

const { position, skinIndex, skinWeight } = sourceMesh.geometry.attributes
const points = Array.from({ length: position.count }, (_, i) =>
  vec().fromBufferAttribute(position, i).applyMatrix4(sourceMesh.matrixWorld).applyMatrix4(frame),
)
const geo = new BufferGeometry()
const remap = new Map(),
  indices = [],
  rest = [],
  uv = [],
  uv1 = []
const ids = sourceMesh.geometry.index.array
for (let i = 0; i < ids.length; i += 3) {
  const tri = ids.slice(i, i + 3)
  if (tri.some((id) => points[id].z > 0.17)) continue
  for (const id of tri) {
    const p = points[id]
    const key = p
      .toArray()
      .map((x) => x.toFixed(4))
      .join()
    if (!remap.has(key)) {
      remap.set(key, rest.length)
      rest.push(id)
      uv.push(p.x, p.z)
      let thumb = 0
      for (let j = 0; j < 4; j++) {
        if (bones[skinIndex.getComponent(id, j)].name.startsWith('thumb'))
          thumb += skinWeight.getComponent(id, j)
      }
      uv1.push(p.y, thumb)
    }
    indices.push(remap.get(key))
  }
}
function bake(target) {
  const maps = pose(target)
  const data = []
  for (const id of rest) {
    const p = points[id]
    const sum = vec()
    for (let j = 0; j < 4; j++) {
      const weight = skinWeight.getComponent(id, j)
      const index = skinIndex.getComponent(id, j)
      if (weight > 0) sum.addScaledVector(p.clone().applyMatrix4(maps[index]), weight)
    }
    data.push(...sum.toArray())
  }
  return new Float32BufferAttribute(data, 3)
}
// One Loop subdivision. Reuse the same weights for all poses and both
// pattern channels, keeping the printed details glued to the glove.
const neighbors = rest.map(() => new Set())
const edges = new Map()
const tri = []
function midpoint(i, j, k) {
  neighbors[i].add(j)
  neighbors[j].add(i)
  const key = Math.min(i, j) * rest.length + Math.max(i, j)
  if (!edges.has(key)) edges.set(key, { i, j, index: rest.length + edges.size, others: [] })
  const edge = edges.get(key)
  edge.others.push(k)
  return edge.index
}
for (let t = 0; t < indices.length; t += 3) {
  const [a, b, c] = indices.slice(t, t + 3)
  const x = midpoint(a, b, c),
    y = midpoint(b, c, a),
    z = midpoint(c, a, b)
  tri.push(a, x, z, x, b, y, z, y, c, x, y, z)
}
function smooth(values, stride) {
  const out = new Float32Array((rest.length + edges.size) * stride)
  function add(i, j, f) {
    for (let n = 0; n < stride; n++) out[i * stride + n] += f * values[j * stride + n]
  }
  neighbors.forEach((adj, i) => {
    const beta = (5 / 8 - (3 / 8 + Math.cos((2 * Math.PI) / adj.size) / 4) ** 2) / adj.size
    add(i, i, 1 - beta * adj.size)
    for (const j of adj) add(i, j, beta)
  })
  for (const { i, j, index, others } of edges.values()) {
    for (const n of [i, j]) add(index, n, others.length === 2 ? 3 / 8 : 1 / 2)
    if (others.length === 2) for (const n of others) add(index, n, 1 / 8)
  }
  return new Float32BufferAttribute(out, stride)
}
geo.setIndex(tri)
geo.setAttribute('uv', smooth(uv, 2))
geo.setAttribute('uv1', smooth(uv1, 2))
const poses = [power, flick, fan, release].map((target) => {
  const p = smooth(bake(target).array, 3)
  const surface = new BufferGeometry().setIndex(tri).setAttribute('position', p)
  surface.computeVertexNormals()
  // Glove lining, with a reinforced pad under the thumb.
  for (let i = 0; i < p.count; i++) {
    const n = vec().fromBufferAttribute(surface.attributes.normal, i)
    const thumb = geo.attributes.uv1.getY(i)
    const padded = vec()
      .fromBufferAttribute(p, i)
      .addScaledVector(n, 0.007 + 0.018 * thumb)
    // Taper the hidden wrist into the elastic so no open boundary intersects
    // the visible surface at full extension.
    const seam = Math.min(1, Math.max(0, (geo.attributes.uv.getY(i) + 0.084) / 0.218))
    if (seam > 0) padded.lerp(wrist, 0.37 * seam)
    const radial = Math.hypot(padded.x, padded.z)
    if (target !== release && radial < 1.025) {
      if (thumb > 0.45) {
        const min = 0.069 - 0.029 * Math.max(0, (radial - 0.65) / 0.365)
        padded.y = Math.max(min, padded.y)
      } else {
        const max = 0.017 - 0.101 * Math.min(1, Math.max(0, (radial - 0.735) / 0.05))
        if (padded.y > max && radial > 0.942) {
          padded.x *= 1.025 / radial
          padded.z *= 1.025 / radial
        } else padded.y = Math.min(padded.y, max)
      }
    }
    p.setXYZ(i, padded.x, padded.y, padded.z)
  }
  return p
})
geo.setAttribute('position', poses[0])
geo.computeVertexNormals()
geo.morphAttributes.position = poses.slice(1)
const mesh = new Mesh(geo, new MeshStandardMaterial())
mesh.name = 'Glove'
mesh.morphTargetDictionary = { flick: 0, fan: 1, release: 2 }
const glb = await new GLTFExporter().parseAsync(mesh, { binary: true })
await mkdir('public/grip', { recursive: true })
await writeFile('public/grip/glove.glb', new Uint8Array(glb))
console.log(
  'Grip asset',
  geo.attributes.position.count,
  'vertices',
  tri.length / 3,
  'triangles',
  glb.byteLength,
  'bytes',
)
