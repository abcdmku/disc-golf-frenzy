// Render the garage icons for disc parts as transparent 256 px WebP files.
//
//   node tools/arcade-icons.mjs [id ...]
//
// Reads the posed models that tools/blender/parts.py leaves in .tmp, so run
// that first. Each icon is drawn on black and on white. The difference gives
// true transparency. Bloom is off, because its halo would be cut at the edge.
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

// Camera yaw and pitch in degrees, and optional roll.
const views = {
  warp: [-24, 12],
  rockets: [-38, 24, 38],
  charge: [-20, 14, -10],
  wings: [0, 0],
  spring: [-20, 16, -12],
  wingmen: [-14, 30],
  gyro: [-18, 24],
  lucky: [-20, 8, -8],
  launch: [-14, 30],
  bounce: [-20, 40],
  boost: [-44, 22, 30],
  magnet: [-14, 12],
}
const page = `
import * as T from 'three'
import { createStage, finish, loadParts } from './src/arcade-look.js'
const SIZE = 1024, OUT = 256
const canvas = document.querySelector('canvas')
const gl = canvas.getContext('webgl2', { alpha: false })
const stage = createStage(canvas, gl, { quality: 'low' })
stage.resize(SIZE, SIZE, 1)
stage.scene.fog = null
const models = loadParts('parts-icons.glb')
window.icon = async (id, [yaw, pitch, roll = 0]) => {
  const group = new T.Group()
  for (const part of (await models)[id]) {
    const material = finish(part.finish)
    // Without bloom, lamps look best just below white.
    if (part.finish === 'glow') material.color.setScalar(1.15)
    const mesh = new T.Mesh(part.geometry, material)
    group.add(mesh)
  }
  stage.scene.add(group)
  const camera = new T.PerspectiveCamera(22, 1, 0.1, 60)
  const a = (yaw * Math.PI) / 180, b = (pitch * Math.PI) / 180
  const box = new T.Box3().setFromObject(group)
  const middle = box.getCenter(new T.Vector3())
  const reach = box.getSize(new T.Vector3()).length()
  camera.position.set(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)).multiplyScalar(reach * 2.6).add(middle)
  camera.lookAt(middle)
  camera.rotateZ((roll * Math.PI) / 180)
  camera.updateMatrixWorld()
  // Fit the silhouette to the frame, with a small margin.
  const low = new T.Vector2(9, 9), high = new T.Vector2(-9, -9), p = new T.Vector3()
  for (const { geometry } of group.children) {
    const at = geometry.attributes.position
    for (let i = 0; i < at.count; i++) {
      p.fromBufferAttribute(at, i).project(camera)
      low.min(p); high.max(p)
    }
  }
  const zoom = 1.9 / Math.max(high.x - low.x, high.y - low.y)
  const fit = new T.Matrix4().makeScale(zoom, zoom, 1).setPosition((-zoom * (low.x + high.x)) / 2, (-zoom * (low.y + high.y)) / 2, 0)
  camera.projectionMatrix.premultiply(fit)
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  const shoot = (color) => {
    stage.scene.background = new T.Color(color)
    stage.light(0)
    stage.render(camera)
    const px = new Uint8Array(SIZE * SIZE * 4)
    gl.readPixels(0, 0, SIZE, SIZE, gl.RGBA, gl.UNSIGNED_BYTE, px)
    return px
  }
  shoot(0)
  const dark = shoot(0x000000), light = shoot(0xffffff)
  const empty = light[0] - dark[0]
  const big = new OffscreenCanvas(SIZE, SIZE), c = big.getContext('2d')
  const image = c.createImageData(SIZE, SIZE)
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const i = ((SIZE - 1 - y) * SIZE + x) * 4, o = (y * SIZE + x) * 4
    const gap = Math.max(light[i] - dark[i], light[i + 1] - dark[i + 1], light[i + 2] - dark[i + 2])
    const alpha = Math.min(1, Math.max(0, 1 - gap / empty))
    for (let k = 0; k < 3; k++) image.data[o + k] = alpha ? Math.min(255, dark[i + k] / alpha) : 0
    image.data[o + 3] = alpha * 255
  }
  c.putImageData(image, 0, 0)
  const small = document.createElement('canvas')
  small.width = small.height = OUT
  const s = small.getContext('2d')
  s.imageSmoothingQuality = 'high'
  s.drawImage(big, 0, 0, OUT, OUT)
  stage.scene.remove(group)
  return small.toDataURL('image/webp', 0.9).split(',')[1]
}
`
const bundle = await build({
  bundle: true,
  write: false,
  format: 'esm',
  logLevel: 'error',
  stdin: { contents: page, resolveDir: process.cwd() },
})
const models = await readFile('.tmp/parts-icons.glb')
await mkdir('public/arcade/powers', { recursive: true })
const browser = await chromium.launch({
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
})
try {
  const tab = await browser.newPage()
  tab.on('pageerror', (e) => console.error(e.stack))
  await tab.route('**/*', (r) => {
    const { pathname } = new URL(r.request().url())
    if (pathname === '/')
      return r.fulfill({
        contentType: 'text/html',
        body: '<canvas></canvas><script type="module" src="/page.js"></script>',
      })
    if (pathname === '/page.js')
      return r.fulfill({
        contentType: 'text/javascript',
        body: Buffer.from(bundle.outputFiles[0].contents),
      })
    return pathname === '/parts-icons.glb' ? r.fulfill({ body: models }) : r.fulfill({ status: 404 })
  })
  await tab.goto('https://icons.invalid/', { waitUntil: 'networkidle' })
  const wanted = process.argv.slice(2)
  for (const id of wanted.length ? wanted : Object.keys(views)) {
    const data = Buffer.from(
      await tab.evaluate(([i, v]) => window.icon(i, v), [id, views[id]]),
      'base64',
    )
    await writeFile(`public/arcade/powers/${id}.webp`, data)
    console.log(id, (data.length / 1024).toFixed(1), 'KB')
  }
} finally {
  await browser.close()
}
