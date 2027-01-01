// Run from the repository root with "node tools/tree-atlas.mjs". Chromium
// renders the same meshes, materials and lighting as the on-course trees.
import { build } from 'vite'
import { chromium } from 'playwright'
import sharp from 'sharp'

const models = ['tree_common_3', 'tree_common_5', 'tree_pine_4', 'tree_pine_5']
const entry = 'tree-atlas-entry.js'
const [bundle] = await build({
  publicDir: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'tree-atlas',
      resolveId: (id) => (id.endsWith(entry) ? '\0' + entry : null),
      load: (id) =>
        id === '\0' + entry
          ? "export * as T from 'three'; export { addProps } from '/src/props.js'"
          : null,
    },
  ],
  build: { write: false, lib: { entry, formats: ['iife'], name: 'Kit' } },
})

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage()
  // Serve only these local assets to the headless page. No HTTP server.
  await page.route('**/*', (route) => {
    const { pathname } = new URL(route.request().url())
    if (pathname === '/') return route.fulfill({ contentType: 'text/html', body: '<body></body>' })
    if (models.some((name) => pathname === `/nature/${name}.glb`)) {
      return route.fulfill({ path: 'public' + pathname })
    }
    return route.abort()
  })
  await page.goto('http://atlas.invalid/')
  await page.addScriptTag({ content: bundle.output[0].code })
  await page.evaluate((names) => {
    const { T, addProps } = Kit
    window.trees = names.map((name) => {
      const tree = new T.Group()
      addProps(tree, [{ name, x: 0, y: 0, z: 0, color: 0xffffff }])
      return tree
    })
  }, models)
  // Each static tree has two primitives, bark and leaves.
  await page.waitForFunction(() => trees.every((tree) => tree.children.length === 2))
  const png = await page.evaluate(() => {
    const { T } = Kit
    const renderer = new T.WebGLRenderer({ alpha: true, antialias: true })
    renderer.debug.onShaderError = (gl, program, vertex, fragment) => {
      throw new Error(
        [gl.getProgramInfoLog(program), gl.getShaderInfoLog(vertex), gl.getShaderInfoLog(fragment)].join(
          '\n',
        ),
      )
    }
    const tile = 512
    renderer.setSize(tile * 4, tile * 2)
    renderer.setScissorTest(true)
    const scene = new T.Scene()
    const sun = new T.DirectionalLight(0xfff1cf, 2.15)
    sun.position.set(-0.58, 1, 0.4)
    scene.add(new T.HemisphereLight(0xe4f6ff, 0xd1d5c7, 2.02), sun)
    trees.forEach((tree, column) => {
      scene.add(tree)
      const height = new T.Box3().setFromObject(tree).max.y
      const side = height / 0.93
      // Leave 4% below the root and 3% above the highest leaf.
      const camera = new T.OrthographicCamera(-side / 2, side / 2, 0.96 * side, -0.04 * side, 0.1, 40)
      camera.position.z = 20
      for (let row = 0; row < 2; row++) {
        tree.rotation.y = (row * Math.PI) / 2
        const rect = [column * tile, (1 - row) * tile, tile, tile]
        renderer.setViewport(...rect)
        renderer.setScissor(...rect)
        renderer.render(scene, camera)
      }
      scene.remove(tree)
    })
    const result = renderer.domElement.toDataURL().split(',')[1]
    renderer.dispose()
    return result
  })
  const output = await sharp(Buffer.from(png, 'base64'))
    .resize(1024, 512)
    .webp({ lossless: true })
    .toFile('public/nature/trees.webp')
  console.log('Rendered eight distant tree views:', output)
} finally {
  await browser.close()
}
