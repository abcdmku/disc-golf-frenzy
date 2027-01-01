import sharp from 'sharp'
import { mkdir, stat } from 'node:fs/promises'
await mkdir('public/world/sky', { recursive: true })
const W = 512,
  H = 384
const tiles = await Promise.all(
  [1, 2, 3, 4, 5, 6].map(async (i) => {
    const t = sharp(`.tmp/models/cloud${i}.png`).trim({
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      threshold: 2,
    })
    return t
      .resize(W - 16, H - 16, { fit: 'fill' })
      .extend({ top: 8, bottom: 8, left: 8, right: 8, background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer()
  }),
)
await sharp({
  create: { width: W * 3, height: H * 2, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
  .composite(tiles.map((input, i) => ({ input, left: (i % 3) * W, top: Math.floor(i / 3) * H })))
  .webp({ quality: 82, alphaQuality: 88 })
  .toFile('public/world/sky/clouds.webp')
console.log((await stat('public/world/sky/clouds.webp')).size)
