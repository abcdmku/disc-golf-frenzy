// Render the shop picture of every disc from the game's own materials.
//   node tools/disc-cards.mjs [id ...]
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { DISCS } from '../src/arcade-discs.js'
import { STYLES } from '../src/arcade-style.js'

const ids = process.argv.length > 2 ? process.argv.slice(2) : [...DISCS, ...STYLES.disc].map((d) => d.id)
const size = 384
const source = `
import * as T from 'three'
import { makeThrowable } from './src/arcade-disc.js'
const studio = () => {
  const room = new T.Scene()
  const panel = (w, h, x, y, z, color, power) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(power), side: T.DoubleSide }))
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    room.add(m)
  }
  room.add(new T.Mesh(new T.SphereGeometry(40, 32, 16), new T.MeshBasicMaterial({ color: 0x8fb4e8, side: T.BackSide })))
  panel(26, 12, -16, 26, -12, 0xffffff, 7)
  panel(7, 24, 28, 12, 4, 0xffe9d0, 4)
  panel(40, 10, 0, 6, 32, 0x35508f, 0.6)
  return room
}
window.card = (id, size) => {
  const gpu = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
  gpu.setPixelRatio(3)
  gpu.setSize(size, size)
  gpu.toneMapping = T.NeutralToneMapping
  const scene = new T.Scene()
  const pmrem = new T.PMREMGenerator(gpu)
  scene.environment = pmrem.fromScene(studio(), 0.02, 0.1, 100).texture
  scene.environmentIntensity = 0.95
  const sun = new T.DirectionalLight(0xfff4e0, 2.1)
  sun.position.set(-3, 5, 3)
  scene.add(sun)
  const { mesh, time } = makeThrowable(id)
  time.value = 7.3
  mesh.rotation.set(0, -0.5, 0)
  const tilt = new T.Group()
  tilt.rotation.set(0.12, 0, -0.24)
  tilt.add(mesh)
  scene.add(tilt)
  const camera = new T.PerspectiveCamera(19, 1, 0.1, 50)
  camera.position.set(0, 2.15, 4.85)
  camera.lookAt(0, -0.02, 0)
  gpu.render(scene, camera)
  return gpu.domElement.toDataURL('image/png')
}
`
const bundle = await build({
  bundle: true,
  write: false,
  format: 'esm',
  stdin: { contents: source, resolveDir: process.cwd() },
})
await mkdir('public/arcade/discs', { recursive: true })
const browser = await chromium.launch({
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
})
try {
  const page = await browser.newPage()
  page.on('pageerror', (e) => console.error(e.stack))
  page.on('console', (m) => m.type() === 'error' && console.error(m.text()))
  await page.setContent('<!doctype html>')
  await page.addScriptTag({ type: 'module', content: bundle.outputFiles[0].text })
  await page.waitForFunction(() => window.card)
  for (const id of ids) {
    const url = await page.evaluate(([name, s]) => window.card(name, s), [id, size])
    const png = Buffer.from(url.split(',')[1], 'base64')
    const out = await sharp(png)
      .trim({ threshold: 2 })
      .resize(size, 250, { fit: 'contain', background: '#0000' })
      .webp({ quality: 90 })
      .toBuffer()
    await writeFile(`public/arcade/discs/${id}.webp`, out)
  }
} finally {
  await browser.close()
}
console.log(`${ids.length} pictures`)
