// Shrink finished models: shared vertices, small integers, meshopt.
//   npm i --no-save @gltf-transform/core@4 @gltf-transform/extensions@4 @gltf-transform/functions@4 meshoptimizer@0.22
//   node tools/models/pack.mjs .tmp/models/out public/world/scans
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'
import { dedup, prune, weld, reorder, quantize } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer'
import { readdir, stat, mkdir } from 'node:fs/promises'
const [from, to, ...only] = process.argv.slice(2)
await MeshoptDecoder.ready
await MeshoptEncoder.ready
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder })
await mkdir(to, { recursive: true })
let a = 0,
  b = 0
const files = (await readdir(from)).filter(
  (f) => f.endsWith('.glb') && (!only.length || only.includes(f.slice(0, -4))),
)
for (const f of files) {
  const d = await io.read(`${from}/${f}`)
  await d.transform(
    dedup(),
    prune({ keepAttributes: false }),
    weld(),
    reorder({ encoder: MeshoptEncoder }),
    quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }),
  )
  d.createExtension(EXTMeshoptCompression)
    .setRequired(true)
    .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER })
  await io.write(`${to}/${f}`, d)
  a += (await stat(`${from}/${f}`)).size
  b += (await stat(`${to}/${f}`)).size
}
console.log(files.length, 'files', (a / 1e6).toFixed(1), '->', (b / 1e6).toFixed(1), 'MB')
