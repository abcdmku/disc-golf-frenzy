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
  : await preview({
      base: '/disc-golf-frenzy/',
      preview: { port: +(process.env.PORT ?? 4447), host: '127.0.0.1' },
    })
const url = new URL('frenzy.html', process.env.GAME_URL || app.resolvedUrls.local[0])
const touch = !!process.env.TOUCH
// Use the real GPU when there is one, so a full run takes seconds.
const browser = await chromium.launch({
  args: process.env.FLAT
    ? ['--disable-webgl', '--disable-3d-apis']
    : ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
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
  page.setDefaultTimeout(20000)
  const click = (s) => (touch ? page.locator(s).first().tap() : page.locator(s).first().click())
  const btn = (name) => click('[data-fr=' + name + ']')
  const read = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)).arcade, SAVE_KEY)
  const snap = async (name) => {
    if (!process.env.CAPTURE) return
    await mkdir('.tmp', { recursive: true })
    await page.screenshot({ path: '.tmp/jump-' + (touch ? 'phone-' : '') + name + '.png' })
  }
  const save = fresh()
  Object.assign(arcade(save), { bank: 1600000, cores: 230 })
  Object.assign(save.arcade.best, { distance: 43567890, score: 123456, combo: 15, hoops: 122 })
  await page.addInitScript(
    ([k, data]) => {
      if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(data))
    },
    [SAVE_KEY, save],
  )
  await page.goto(url.href)
  await page.waitForSelector('.fr[data-phase=ready]')
  await btn('garage')
  await click('[data-garage-tab=powers]')
  for (let tier = 1; tier <= 8; tier++) {
    await click('[data-power=warp]')
    assert.equal((await read()).powers.warp, tier)
  }
  await snap('drive')
  assert.deepEqual([(await read()).bank, (await read()).cores], [1600000, 7])
  await click('[data-garage-tab=discs]')
  await click('[data-disc=shark]')
  await click('[data-throw]')
  assert.equal((await read()).skin, 'shark')
  await click('[data-close]')
  await page.reload()
  await page.waitForSelector('.fr[data-phase=ready]')
  await page.waitForTimeout(750)
  await snap('ready')
  await btn('launch')
  // Nothing may open a wormhole until the player pays for one.
  await page.waitForTimeout(1300)
  assert.equal(await page.locator('.fr-warping').count(), 0)
  await (touch ? page.locator('[data-fr=use-warp]').tap({ force: true }) : page.keyboard.press('KeyE'))
  await page.waitForTimeout(350)
  await snap('gate')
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
  // The reported bug: one wormhole used to keep pulling the player into more.
  await page.evaluate(() => {
    window.entered = 0
    new MutationObserver(() => {
      if (document.querySelector('.fr-warping')) window.entered++
    }).observe(document.querySelector('.fr'), { attributes: true, attributeFilter: ['class'] })
  })
  await page.waitForSelector('.fr[data-phase=over]', { timeout: 90000 })
  assert.equal(await page.evaluate(() => window.entered), 0)
  await page.waitForTimeout(320)
  await snap('end')
  const a = await read()
  assert.equal(a.runs, 1)
  assert.ok(a.cores >= 6)
  assert.ok(a.bank > 110000, 'A million-foot run pays well: ' + a.bank)
  assert.equal(a.powers.warp, 8)
  assert.deepEqual(errors, [])
  console.log({
    jump,
    ft,
    final: await page.locator('[data-stat=reach]').textContent(),
    earned: a.bank - 100000,
    cores: a.cores,
  })
} finally {
  await browser.close()
  app?.httpServer.close()
}
