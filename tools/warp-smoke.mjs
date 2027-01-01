// Start with banked bolts in a clean Chromium profile, then use real
// garage purchases, input, rendering, results and local save code.
import { strict as assert } from 'node:assert'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdir } from 'node:fs/promises'
import { fresh, SAVE_KEY } from '../src/save.js'
import { arcade } from '../src/arcade-save.js'

const app = process.env.GAME_URL
  ? null
  : await preview({ base: '/disc-golf-frenzy/', preview: { port: 4447, host: '127.0.0.1' } })
const url = new URL('frenzy.html', process.env.GAME_URL || app.resolvedUrls.local[0])
const touch = !!process.env.TOUCH
const browser = await chromium.launch({
  args: [process.env.FLAT ? '--disable-webgl' : '--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({
    viewport: touch ? { width: 390, height: 844 } : { width: 1366, height: 768 },
    hasTouch: touch,
    isMobile: touch,
  })
  const errors = []
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e)
  })
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
  })
  page.setDefaultTimeout(60000)
  const click = (s) => (touch ? page.locator(s).first().tap() : page.locator(s).first().click())
  const btn = (name) => click('[data-fr=' + name + ']')
  const read = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)).arcade, SAVE_KEY)
  const snap = async (name) => {
    if (!process.env.CAPTURE) return
    await mkdir('.tmp', { recursive: true })
    await page.screenshot({ path: '.tmp/jump-' + (touch ? 'phone-' : '') + name + '.png' })
  }
  const save = fresh()
  arcade(save).bank = 5000
  Object.assign(save.arcade.best, { distance: 43567890, score: 123456, combo: 15, hoops: 122 })
  await page.addInitScript(
    ([k, data]) => {
      if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(data))
    },
    [SAVE_KEY, save],
  )
  await page.goto(url.href)
  await page.waitForSelector('.fr[data-phase=ready]')
  await btn('drive')
  for (let tier = 1; tier <= 8; tier++) {
    await click('[data-garage-buy]')
    assert.equal((await read()).levels.drive, tier)
    if (tier === 7) {
      await page.waitForTimeout(490)
      await snap('drive')
    }
  }
  assert.equal((await read()).bank, 1020)
  await click('[data-garage-tab=styles]')
  await click('[data-skin=shark]')
  await click('[data-garage-buy]')
  assert.equal((await read()).skin, 'shark')
  await click('[data-close]')
  await page.reload()
  await page.waitForSelector('.fr[data-phase=ready]')
  assert.match(await page.locator('.fr-guide').innerText(), /4,921,260/)
  await page.waitForTimeout(750)
  await snap('ready')
  await btn('launch')
  await page.waitForSelector('.fr-warping')
  if (touch) {
    await page.getByText('Boost now!', { exact: false }).waitFor()
    await page.locator('[data-fr=boost]').tap({ force: true })
  } else await page.keyboard.down('Space')
  await page.waitForSelector('.fr-warp.hit')
  const jump = await page.locator('[data-stat=jump]').textContent()
  await snap('warp')
  if (!touch) await page.keyboard.up('Space')
  await page.waitForSelector('.fr[data-phase=flight]:not(.fr-warping)')
  const ft = await page.locator('[data-stat=distance]').textContent()
  assert.ok(parseInt(ft.replaceAll(',', '')) >= 7381890, ft)
  await snap('return')
  await page.waitForSelector('.fr[data-phase=over]', { timeout: 150000 })
  await page.waitForTimeout(320)
  await snap('end')
  const a = await read()
  assert.equal(a.runs, 1)
  assert.ok(a.bank > 380 && a.bank < 1380)
  assert.equal(a.levels.drive, 8)
  assert.deepEqual(errors, [])
  console.log({
    jump,
    ft,
    final: await page.locator('[data-stat=reach]').textContent(),
    earned: a.bank - 380,
  })
} finally {
  await browser.close()
  app?.httpServer.close()
}
