// Shrink a GLB in place: int16 positions, int8 normals and uint8 colours
// (KHR_mesh_quantization, which GLTFLoader reads without a decoder).
import { readFileSync, writeFileSync } from 'node:fs'

const path = process.argv[2]
const file = readFileSync(path)
const jsonLength = file.readUInt32LE(12)
const gltf = JSON.parse(file.toString('utf8', 20, 20 + jsonLength))
const bin = file.subarray(20 + jsonLength + 8)
const width = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }
const types = {
  5121: [Uint8Array, 1],
  5123: [Uint16Array, 2],
  5125: [Uint32Array, 4],
  5126: [Float32Array, 4],
}

function read(index) {
  const a = gltf.accessors[index]
  const view = gltf.bufferViews[a.bufferView]
  const [Kind, bytes] = types[a.componentType]
  const n = width[a.type]
  const stride = view.byteStride ?? n * bytes
  const scale = a.normalized ? { 1: 255, 2: 65535 }[bytes] : 1
  const out = new Float64Array(a.count * n)
  const start = (view.byteOffset ?? 0) + (a.byteOffset ?? 0)
  for (let i = 0; i < a.count; i++) {
    const at = start + i * stride
    const row = new Kind(Uint8Array.from(bin.subarray(at, at + n * bytes)).buffer)
    for (let k = 0; k < n; k++) out[i * n + k] = row[k] / scale
  }
  return { data: out, count: a.count, n }
}

const chunks = [],
  views = [],
  accessors = []
let offset = 0
function write(array, accessor, target, stride) {
  const buffer = Buffer.from(array.buffer, array.byteOffset, array.byteLength)
  const pad = Buffer.alloc((4 - (buffer.length % 4)) % 4)
  views.push({
    buffer: 0,
    byteOffset: offset,
    byteLength: buffer.length,
    target,
    ...(stride && { byteStride: stride }),
  })
  chunks.push(buffer, pad)
  offset += buffer.length + pad.length
  accessors.push({ bufferView: views.length - 1, ...accessor })
  return accessors.length - 1
}

for (const node of gltf.nodes) {
  if (node.mesh == null) continue
  const mesh = gltf.meshes[node.mesh]
  const parts = mesh.primitives.map((p) => ({ p, position: read(p.attributes.POSITION) }))
  let reach = 0
  for (const { position } of parts) for (const v of position.data) reach = Math.max(reach, Math.abs(v))
  // One uniform scale per node keeps normals valid.
  node.scale = (node.scale ?? [1, 1, 1]).map((s) => s * reach)
  for (const { p, position } of parts) {
    const { count } = position
    const xyz = new Int16Array(count * 4)
    const min = [1, 1, 1],
      max = [-1, -1, -1]
    for (let i = 0; i < count; i++)
      for (let k = 0; k < 3; k++) {
        const v = Math.round((position.data[i * 3 + k] / reach) * 32767)
        xyz[i * 4 + k] = v
        min[k] = Math.min(min[k], v)
        max[k] = Math.max(max[k], v)
      }
    const normal = read(p.attributes.NORMAL)
    const n8 = new Int8Array(count * 4)
    for (let i = 0; i < count; i++)
      for (let k = 0; k < 3; k++) n8[i * 4 + k] = Math.round(normal.data[i * 3 + k] * 127)
    const attributes = {
      POSITION: write(
        xyz,
        { componentType: 5122, normalized: true, count, type: 'VEC3', min, max },
        34962,
        8,
      ),
      NORMAL: write(n8, { componentType: 5120, normalized: true, count, type: 'VEC3' }, 34962, 4),
    }
    if (p.attributes.COLOR_0 != null) {
      const color = read(p.attributes.COLOR_0)
      const c8 = new Uint8Array(count * 4).fill(255)
      for (let i = 0; i < count; i++)
        for (let k = 0; k < 3; k++)
          c8[i * 4 + k] = Math.round(Math.min(1, Math.max(0, color.data[i * color.n + k])) * 255)
      attributes.COLOR_0 = write(
        c8,
        { componentType: 5121, normalized: true, count, type: 'VEC4' },
        34962,
        4,
      )
    }
    const index = read(p.indices)
    const Kind = count > 65535 ? Uint32Array : Uint16Array
    p.indices = write(
      Kind.from(index.data),
      { componentType: count > 65535 ? 5125 : 5123, count: index.count, type: 'SCALAR' },
      34963,
    )
    p.attributes = attributes
  }
}
Object.assign(gltf, { bufferViews: views, accessors, buffers: [{ byteLength: offset }] })
gltf.extensionsUsed = [...new Set([...(gltf.extensionsUsed ?? []), 'KHR_mesh_quantization'])]
gltf.extensionsRequired = [...new Set([...(gltf.extensionsRequired ?? []), 'KHR_mesh_quantization'])]
let json = Buffer.from(JSON.stringify(gltf))
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 32)])
const head = Buffer.alloc(20)
head.write('glTF')
head.writeUInt32LE(2, 4)
head.writeUInt32LE(20 + json.length + 8 + offset, 8)
head.writeUInt32LE(json.length, 12)
head.write('JSON', 16)
const mid = Buffer.alloc(8)
mid.writeUInt32LE(offset, 0)
mid.write('BIN\0', 4)
writeFileSync(path, Buffer.concat([head, json, mid, ...chunks]))
const triangles = gltf.meshes
  .flatMap((m) => m.primitives)
  .reduce((s, p) => s + accessors[p.indices].count / 3, 0)
console.log(
  `${path} ${(file.length / 1024).toFixed(0)} KB -> ${((28 + json.length + offset) / 1024).toFixed(0)} KB, ${triangles} triangles`,
)
