// Look-dev screenshots on the real GPU, in about three seconds.
//
//   node tools/look.mjs '{"z":120}' '{"ready":true,"skin":"shark"}'
//   node tools/look.mjs '{"bench":"gadgets","show":"bomb","dist":5}'
//
// Every argument is one shot. All shots share a browser. Keys:
//   out     file name under .tmp/look (default shot-N)
//   size    [width, height] (default [1280, 720])
//   low     true renders the low quality path
// In a run: z, x, y, seed, skin, phase, ready, gate, warp (0-1), speed, clock,
//   levels, powers, draw and snap (0-1, the throw), hoops (combo), cam ([x,y,z], relative to rider) and at ([x,y,z]).
// Disc parts: powers ({ id: level }), run (any sim fields to set) and event (a
//   type that fired `since` seconds ago, default 0.1).
// On a bench: a module name (gadgets, loot, skins, parts, land, sky, track,
//   parts), or a pair such as skins+parts,
//   show (object type, or several joined by commas), skin, dist, yaw, pitch.
// Any model file: bench "glb", glb (path under public), show (model names).
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { mkdir, stat } from 'node:fs/promises'

const shots = process.argv.slice(2).map((a) => JSON.parse(a))
if (!shots.length) throw new Error('Pass at least one JSON shot.')
// Name of the factory each bench module exports.
const factories = {
  gadgets: 'createGadgets',
  loot: 'createLoot',
  gate: 'createGate',
  skins: 'createRider',
  land: 'createLand',
  sky: 'createSky',
  track: 'createTrack',
  parts: 'createParts',
}
const modules = [
  ...new Set(shots.flatMap((s) => (s.bench && s.bench !== 'glb' ? s.bench.split('+') : []))),
]
const inRun = shots.some((s) => !s.bench)
const entry = [
  `import { look } from './tools/look-page.js'`,
  ...modules.map((m) => `import { ${factories[m]} as ${m} } from './src/arcade-${m}.js'`),
  inRun
    ? `import { createArcadeRenderer } from './src/arcade-renderer.js'`
    : 'const createArcadeRenderer = null',
  `window.look = look({ ${modules.join(', ')} }, createArcadeRenderer)`,
].join('\n')
const bundle = await build({
  bundle: true,
  write: false,
  format: 'esm',
  logLevel: 'error',
  stdin: { contents: entry, resolveDir: process.cwd() },
  define: { 'import.meta.env.BASE_URL': '"./"' },
})
await mkdir('.tmp/look', { recursive: true })
const browser = await chromium.launch({
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
})
let failed = false
async function capture(shot, i) {
  const [width, height] = shot.size ?? [1280, 720]
  const page = await browser.newPage({ viewport: { width, height } })
  page.on('pageerror', (e) => {
    failed = true
    console.error(e.stack)
  })
  page.on('console', (m) => {
    if (!['error', 'warning'].includes(m.type()) || /GPU stall|favicon/.test(m.text())) return
    console.error(m.type(), m.text())
  })
  await page.route('**/*', async (r) => {
    const { pathname } = new URL(r.request().url())
    if (pathname === '/')
      return r.fulfill({
        contentType: 'text/html',
        body: '<style>body{margin:0}canvas{width:100vw;height:100vh;display:block}</style><canvas></canvas><script type="module" src="/look.js"></script>',
      })
    if (pathname === '/look.js')
      return r.fulfill({
        contentType: 'text/javascript',
        body: Buffer.from(bundle.outputFiles[0].contents),
      })
    const path = 'public' + decodeURIComponent(pathname)
    return (await stat(path).catch(() => null)) ? r.fulfill({ path }) : r.fulfill({ status: 404 })
  })
  await page.goto('https://look.invalid/', { waitUntil: 'networkidle' })
  const info = await page.evaluate((s) => window.look(s), shot)
  const path = `.tmp/look/${shot.out ?? 'shot-' + (i + 1)}.png`
  await page.screenshot({ path })
  console.log(path, JSON.stringify(info))
  await page.close()
}
try {
  await Promise.all(shots.map(capture))
} finally {
  await browser.close()
}
if (failed) process.exitCode = 1
