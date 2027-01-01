// Ground and road surfaces: real photo scans pulled towards the game's palette.
// Writes <name>.webp (colour) and <name>-form.webp (normal x, normal y, height).
import sharp from 'sharp'
import { mkdir, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'

// Order matters: it is the layer number in src/arcade-surfaces.js.
// to: average colour, keep: how much of the photo's own hue survives.
const layers = {
  grass: { from: 'leafy_grass', to: [104, 158, 52], keep: 0.35, contrast: 1.15 },
  moss: { from: 'forest_leaves_02', to: [98, 118, 44], keep: 0.75, contrast: 1.1 },
  sand: { from: 'red_sand', to: [226, 128, 70], keep: 0.5, contrast: 1.1 },
  cliff: { from: 'cliff_side', to: [196, 98, 54], keep: 0.8, contrast: 1.05 },
  slab: { from: 'rock_boulder_cracked', to: [226, 158, 98], keep: 0.7, contrast: 1.05 },
  snow: { from: 'snow_02', to: [224, 238, 250], keep: 0.4, contrast: 1.2 },
  ice: { from: 'marble_cliff_02', to: [120, 190, 226], keep: 0.06, contrast: 0.9 },
  basalt: { from: 'dark_rock_02', to: [74, 62, 66], keep: 0.5, contrast: 1.2 },
  tiles: { from: 'volcanic_rock_tiles', to: [92, 76, 74], keep: 0.7, contrast: 1.1 },
  deck: { from: 'wood_planks_dirt', to: [156, 102, 62], keep: 0.8, contrast: 1.05 },
  pier: { from: 'weathered_planks', to: [112, 98, 88], keep: 0.8, contrast: 1.15 },
  plate: { from: 'metal_plate_02', to: [92, 104, 128], keep: 0.35, contrast: 1 },
  bark: { from: 'bark_brown_02', to: [112, 78, 52], keep: 0.8, contrast: 1.1 },
}
const raw = (id, name) => {
  const p = `.tmp/models/raw/${id}/${name}`
  return existsSync(p + '.jpg') ? p + '.jpg' : p + '.png'
}
const dir = 'public/world/ground'
await mkdir(dir, { recursive: true })
let total = 0
await Promise.all(
  Object.entries(layers).map(async ([name, l]) => {
    const S = 1024
    const { data } = await sharp(raw(l.from, 'color'))
      .resize(S, S)
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true })
    const n = S * S
    const mean = [0, 0, 0]
    for (let i = 0; i < n * 3; i++) mean[i % 3] += data[i] / n
    const grey = 0.3 * mean[0] + 0.59 * mean[1] + 0.11 * mean[2]
    const out = Buffer.alloc(n * 3)
    for (let i = 0; i < n; i++) {
      const r = data[i * 3],
        g = data[i * 3 + 1],
        b = data[i * 3 + 2]
      const light = (0.3 * r + 0.59 * g + 0.11 * b) / grey
      const bright = Math.max(0, 1 + (light - 1) * l.contrast)
      ;[r, g, b].forEach((v, k) => {
        const own = v / mean[k] / Math.max(0.15, light)
        out[i * 3 + k] = Math.max(0, Math.min(255, l.to[k] * bright * (1 + (own - 1) * l.keep)))
      })
    }
    await sharp(out, { raw: { width: S, height: S, channels: 3 } })
      .webp({ quality: 76, smartSubsample: true })
      .toFile(`${dir}/${name}.webp`)
    const nor = await sharp(raw(l.from, 'normal')).resize(S, S).removeAlpha().raw().toBuffer()
    const hi = await sharp(raw(l.from, 'height'))
      .resize(S, S)
      .toColourspace('b-w')
      .extractChannel(0)
      .normalise({ lower: 0.5, upper: 99.5 })
      .raw()
      .toBuffer()
    const form = Buffer.alloc(n * 3)
    for (let i = 0; i < n; i++) {
      form[i * 3] = nor[i * 3]
      form[i * 3 + 1] = nor[i * 3 + 1]
      form[i * 3 + 2] = hi[i * (hi.length / n)]
    }
    await sharp(form, { raw: { width: S, height: S, channels: 3 } })
      .webp({ quality: 84, smartSubsample: true })
      .toFile(`${dir}/${name}-form.webp`)
    for (const f of [`${name}.webp`, `${name}-form.webp`]) total += (await stat(`${dir}/${f}`)).size
  }),
)
console.log(Object.keys(layers).length, 'layers', (total / 1e6).toFixed(1), 'MB')
