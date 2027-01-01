// Render the garage pictures in public/arcade/skins from the real models.
//
//   node tools/disc-cards.mjs            every disc except stock
//   node tools/disc-cards.mjs halo void  only these
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { readFile, stat, writeFile } from 'node:fs/promises'
import { DISCS } from '../src/arcade-discs.js'

const ids =
  process.argv.length > 2 ? process.argv.slice(2) : DISCS.map((d) => d.id).filter((id) => id !== 'stock')
const size = [384, 320]
const page3d = `
import * as T from 'three'
import { createStage } from './src/arcade-look.js'
import { createRider } from './src/arcade-skins.js'

// Turn of the disc, and how far the camera sits above it.
const poses = {
  donut: [0.4, 38], vinyl: [-0.35, 42], pizza: [-0.5, 44], tire: [0.3, 36], saw: [-0.3, 42], ufo: [0, 20],
  gold: [-0.25, 46], shark: [0.15, 36], meteor: [0.5, 32], halo: [0.2, 36], void: [0.3, 34],
}
window.card = async (skin, [w, h]) => {
  const canvas = document.createElement('canvas')
  const scale = 4
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: true })
  // The plain path keeps the background clear. Bloom would fill it in.
  const stage = createStage(canvas, context, { quality: 'low' })
  stage.resize(w, h, scale)
  stage.scene.background = null
  stage.scene.fog = null
  stage.gpu.setClearColor(0, 0)
  stage.gpu.shadowMap.enabled = true
  stage.scene.traverse((o) => {
    if (o.isDirectionalLight && o.intensity > 2) {
      o.castShadow = true
      Object.assign(o.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2 })
      o.shadow.camera.updateProjectionMatrix()
    }
  })
  const rider = createRider(stage.scene, { quality: 'high', particles: 1 })
  const [turn, above] = poses[skin] ?? [0, 36]
  const pitch = (above * Math.PI) / 180
  const camera = new T.PerspectiveCamera(20, w / h, 0.1, 50)
  rider.model.rotation.y = turn
  const frame = { run: {}, phase: 'ready', skin, clock: 1.18, dt: 1 / 60, camera }
  const wait = (ms) => new Promise((done) => setTimeout(done, ms))
  for (let i = 0; i < 100 && !rider.model.children.length; i++) {
    rider.update(frame)
    await wait(30)
  }
  stage.light(-9)
  rider.update(frame)
  // Fit the silhouette to the card with an even margin.
  const box = new T.Box3().setFromObject(rider.model, true)
  const middle = box.getCenter(new T.Vector3())
  const away = new T.Vector3(0, Math.sin(pitch), Math.cos(pitch))
  let distance = 5
  const point = new T.Vector3()
  for (let pass = 0; pass < 12; pass++) {
    camera.position.copy(middle).addScaledVector(away, distance)
    camera.lookAt(middle)
    camera.updateMatrixWorld()
    const low = new T.Vector2(9, 9), high = new T.Vector2(-9, -9)
    rider.model.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh) return
      const p = o.geometry.attributes.position
      for (let i = 0; i < p.count; i += 3) {
        point.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).project(camera)
        low.min(point)
        high.max(point)
      }
    })
    const spread = Math.max(high.x - low.x, high.y - low.y) / 2
    const up = new T.Vector3(0, 1, 0).applyQuaternion(camera.quaternion)
    const reach = distance * Math.tan((camera.fov * Math.PI) / 360)
    middle.addScaledVector(up, ((high.y + low.y) / 2) * reach)
    middle.x += ((high.x + low.x) / 2) * reach * camera.aspect
    distance *= spread / 0.93
  }
  rider.update(frame)
  stage.render(camera)
  const out = document.createElement('canvas')
  out.width = w
  out.height = h
  const c = out.getContext('2d')
  c.imageSmoothingQuality = 'high'
  // Halve twice. One big step would skip pixels.
  const half = document.createElement('canvas')
  half.width = w * 2
  half.height = h * 2
  const d = half.getContext('2d')
  d.imageSmoothingQuality = 'high'
  d.drawImage(canvas, 0, 0, w * 2, h * 2)
  c.drawImage(half, 0, 0, w, h)
  const url = out.toDataURL('image/webp', 0.92)
  rider.dispose()
  stage.dispose()
  return url.split(',')[1]
}`
const bundle = await build({
  bundle: true,
  write: false,
  format: 'esm',
  logLevel: 'error',
  stdin: { contents: page3d, resolveDir: process.cwd() },
  define: { 'import.meta.env.BASE_URL': '"./"' },
})
const browser = await chromium.launch({
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
})
try {
  const page = await browser.newPage()
  let failed
  page.on('pageerror', (e) => (failed = e))
  page.on(
    'console',
    (m) => m.type() === 'warning' && /Disc/.test(m.text()) && (failed = new Error(m.text())),
  )
  await page.route('**/*', async (route) => {
    const { pathname } = new URL(route.request().url())
    if (pathname === '/')
      return route.fulfill({
        contentType: 'text/html',
        body: '<script type="module" src="/cards.js"></script>',
      })
    if (pathname === '/cards.js')
      return route.fulfill({
        contentType: 'text/javascript',
        body: Buffer.from(bundle.outputFiles[0].contents),
      })
    const path = 'public' + pathname
    return (await stat(path).catch(() => null))
      ? route.fulfill({ body: await readFile(path) })
      : route.fulfill({ status: 404 })
  })
  await page.goto('https://cards.invalid/', { waitUntil: 'networkidle' })
  for (const id of ids) {
    const image = Buffer.from(
      await page.evaluate(([id, size]) => window.card(id, size), [id, size]),
      'base64',
    )
    if (failed) throw failed
    await writeFile(`public/arcade/skins/${id}.webp`, image)
    console.log(`${id}.webp ${(image.length / 1000).toFixed(1)} kB`)
  }
} finally {
  await browser.close()
}
