// Render the shop picture of every trail, aura and impact by flying a disc
// through the game's own effects.
//   node tools/style-cards.mjs [id ...]
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { mkdir, stat, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { STYLES } from '../src/arcade-style.js'

const wanted = process.argv.slice(2)
const cards = ['trail', 'aura', 'impact'].flatMap((kind) =>
  STYLES[kind].filter(({ id }) => !wanted.length || wanted.includes(id)).map(({ id }) => ({ kind, id })),
)
const width = 480,
  height = 360
const source = `
import * as T from 'three'
import { createStage } from './src/arcade-look.js'
import { createRun } from './src/arcade-physics.js'
import { createRider } from './src/arcade-disc.js'
import { createEffects } from './src/arcade-effects.js'

// The same dice every time, so a card only changes when the effect does.
let seed = 1
Math.random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
const settings = { quality: 'high', particles: 1, reduced: false }
const shots = {
  // Trails crawl so a second's worth of them fits in the picture.
  trail: { from: [-2.5, 1.7, 4.1], at: [0.25, -0.2, 1.1], fov: 42, speed: 20, crawl: 0.32 },
  aura: { from: [0, 2.1, 3.5], at: [0, -0.02, 0], fov: 42, speed: 50, crawl: 1 },
  impact: { from: [0, 1.5, 6.6], at: [0, 0.25, -6], fov: 50, speed: 32, crawl: 1 },
}
window.card = async (kind, id, width, height) => {
  seed = 7
  const canvas = document.createElement('canvas')
  const stage = createStage(canvas, canvas.getContext('webgl2', { preserveDrawingBuffer: true }), settings)
  const { scene, gpu } = stage
  stage.resize(width, height, 2)
  scene.fog = null
  scene.background = new T.Color(0x1d1450)
  const room = new T.Scene()
  room.add(new T.Mesh(new T.SphereGeometry(40, 32, 16), new T.MeshBasicMaterial({ color: 0x8fb4e8, side: T.BackSide })))
  const panel = new T.Mesh(new T.PlaneGeometry(30, 14), new T.MeshBasicMaterial({ color: new T.Color(3, 3, 3), side: T.DoubleSide }))
  panel.position.set(-12, 26, -8)
  panel.lookAt(0, 0, 0)
  room.add(panel)
  scene.environment = new T.PMREMGenerator(gpu).fromScene(room, 0.02, 0.1, 100).texture
  scene.environmentIntensity = 0.6
  const rider = createRider(scene, settings)
  // The rainbow trail and confetti are drawn with the game's own effects.
  const classic = ['rainbow', 'confetti'].includes(id) ? createEffects(scene, settings) : null
  if (classic) await new Promise((done) => setTimeout(done, 400))
  const { from, at, fov, speed, crawl } = { ...shots[kind], ...(id === 'echo' && { crawl: 0.75 }) }
  const camera = new T.PerspectiveCamera(fov, width / height, 0.1, 200)
  const run = createRun({ seed: 3 })
  Object.assign(run, { objects: [], y: 8, vx: 0, vy: 0, vz: speed })
  const dt = 1 / 60
  const hit = 1.2
  const end = kind === 'impact' ? hit + ({ implode: 0.14, confetti: 0.16 }[id] ?? 0.24) : 1.5
  for (let t = 0; t < end; t += dt) {
    run.time += dt
    run.z += speed * crawl * dt
    rider.model.position.set(0, run.y, -run.z)
    rider.model.rotation.set(0.12, 0, kind === 'trail' ? -0.2 : -0.06)
    camera.position.set(from[0], run.y + from[1], -run.z + from[2])
    camera.lookAt(at[0], run.y + at[1], -run.z + at[2])
    camera.updateMatrixWorld()
    if (kind === 'impact' && run.time >= hit && !run.events.length)
      run.events.push({ type: 'hoop', x: 0, y: run.y, z: run.z, time: run.time, combo: 1, points: 200 })
    const flair = { trail: 'none', aura: 'none', impact: 'none', [kind]: id }
    const frame = { run, phase: 'flight', clock: run.time, dt, skin: 'basic', flair, camera, disc: rider.model, objects: [] }
    rider.update(frame)
    classic?.update(frame)
    rider.follow(frame)
  }
  stage.light(run.z, new T.Vector3(-0.4, 0.8, 0.45).normalize(), new T.Color(0xfff4e0), 1.5)
  stage.render(camera)
  const url = canvas.toDataURL('image/png')
  gpu.dispose()
  return url
}
`
const bundle = await build({
  bundle: true,
  write: false,
  format: 'esm',
  logLevel: 'error',
  stdin: { contents: source, resolveDir: process.cwd() },
  define: { 'import.meta.env.BASE_URL': '"./"' },
})
await mkdir('public/arcade/styles', { recursive: true })
const browser = await chromium.launch({
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
})
try {
  const page = await browser.newPage()
  page.on('pageerror', (e) => console.error(e.stack))
  page.on('console', (m) => m.type() === 'error' && console.error(m.text()))
  await page.route('**/*', async (route) => {
    const { pathname } = new URL(route.request().url())
    if (pathname === '/') return route.fulfill({ contentType: 'text/html', body: '<!doctype html>' })
    const path = 'public' + decodeURIComponent(pathname)
    return (await stat(path).catch(() => null))
      ? route.fulfill({ path })
      : route.fulfill({ status: 404 })
  })
  await page.goto('https://cards.invalid/')
  await page.addScriptTag({ type: 'module', content: bundle.outputFiles[0].text })
  await page.waitForFunction(() => window.card)
  for (const { kind, id } of cards) {
    const url = await page.evaluate(([k, i, w, h]) => window.card(k, i, w, h), [kind, id, width, height])
    await sharp(Buffer.from(url.split(',')[1], 'base64'))
      .resize(width, height)
      .webp({ quality: 86 })
      .toFile(`public/arcade/styles/${kind}-${id}.webp`)
  }
} finally {
  await browser.close()
}
console.log(`${cards.length} pictures`)
