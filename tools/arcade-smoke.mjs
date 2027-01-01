import { strict as assert } from 'node:assert'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdir } from 'node:fs/promises'
const app = process.env.GAME_URL
  ? null
  : await preview({
      base: '/disc-golf-frenzy/',
      preview: { port: +(process.env.PORT ?? 4439), host: '127.0.0.1' },
    })
const url = process.env.GAME_URL || app.resolvedUrls.local[0]
const touch = !!process.env.TOUCH
// Use the real GPU when there is one, so a full run takes seconds.
const browser = await chromium.launch({
  args: process.env.FLAT
    ? ['--disable-webgl', '--disable-3d-apis']
    : ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
})
try {
  const context = await browser.newContext({
    viewport: touch ? { width: 390, height: 844 } : { width: 1280, height: 720 },
    hasTouch: touch,
    isMobile: touch,
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') {
      console.error(m.text())
      errors.push(m.text())
    }
  })
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
  })
  page.setDefaultTimeout(20000)
  const click = (s) => (touch ? page.locator(s).first().tap() : page.locator(s).first().click())
  const btn = (name) => click('[data-fr=' + name + ']')
  const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('disc-golf-frenzy.save')))
  const state = (phase) => page.waitForSelector('.fr[data-phase=' + phase + ']')
  const snap = async (name) => {
    if (!process.env.CAPTURE) return
    await mkdir('.tmp', { recursive: true })
    await page.screenshot({ path: '.tmp/fr-' + (touch ? 'phone-' : '') + name + '.png' })
  }
  await page.goto(url)
  await page.waitForFunction(() => !!navigator.serviceWorker.controller)
  await snap('home')
  await click('[data-nav=start]')
  await snap('club')
  await click('.club-course [data-action=first]')
  await page.waitForSelector('[data-do=throw]')
  await page.keyboard.press('Escape')
  await click('[data-do=hub]')
  const cp = await read()
  assert.ok(cp.round)
  await context.setOffline(true)
  await click('[data-nav=arcade]')
  await state('ready')
  await page.waitForTimeout(900)
  await snap('ready')
  assert.equal(
    await page.locator('.fr-field').evaluate((el) => !!el.getContext('webgl2')),
    !process.env.FLAT,
  )
  await btn('help')
  await click('[data-fr=resume]')
  await page.waitForTimeout(100)
  if (!touch) {
    await page.keyboard.down('Space')
    await state('charging')
    await page.waitForTimeout(350)
    await snap('charge')
    await page.keyboard.up('Space')
  } else await btn('launch')
  await state('flight')
  await snap('launch')
  await btn('pause')
  assert.equal(
    await page
      .locator('#dialog-heading')
      .innerText()
      .then((s) => s.toLowerCase()),
    'run paused',
  )
  await btn('resume')
  await page.waitForTimeout(160)
  await page.keyboard.down('Space')
  await page.waitForTimeout(160)
  await page.keyboard.up('Space')
  await snap('flight')
  await page.waitForSelector('.fr[data-phase=over]', { timeout: 60000 })
  await snap('end')
  const first = await read()
  assert.equal(first.arcade.runs, 1)
  assert.deepEqual(first.round, cp.round)
  assert.equal(first.cash, cp.cash)
  assert.equal(first.gems, cp.gems)
  assert.ok(first.arcade.best.hoops > 0)
  assert.ok(first.arcade.bank >= 30)
  assert.equal(first.arcade.cores, 0)
  console.log('Offline run and golf checkpoint passed', first.arcade.best)
  // Top the wallet up to one upgrade, as a second run would.
  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem('disc-golf-frenzy.save'))
    save.arcade.bank = 750
    save.arcade.cores = 8
    localStorage.setItem('disc-golf-frenzy.save', JSON.stringify(save))
  })
  await page.reload()
  await click('[data-nav=arcade]')
  await state('ready')
  await btn('garage')
  await snap('garage')
  await click('[data-disc=shark]')
  // Too expensive, so the button only explains itself.
  await page.locator('[data-throw]').click({ force: true })
  await page.getByText('Not enough yet').waitFor()
  assert.equal((await read()).arcade.skin, 'stock', 'An unaffordable disc stays locked')
  await click('[data-disc=donut]')
  await click('[data-throw]')
  await click('[data-garage-tab=upgrades]')
  await click('[data-upgrade=launch]')
  await click('[data-garage-tab=powers]')
  await click('[data-power=rockets]')
  const bought = await read()
  assert.deepEqual([bought.arcade.skin, bought.arcade.bank, bought.arcade.cores], ['donut', 150, 0])
  assert.equal(bought.arcade.levels.launch, 1)
  assert.deepEqual(bought.arcade.attached, ['rockets'])
  await snap('powers')
  await click('[data-close]')
  await btn('launch')
  await state('flight')
  await btn('pause')
  await btn('exit')
  await page.waitForSelector('.home-menu')
  assert.deepEqual((await read()).arcade, bought.arcade)
  await page.goto(new URL('frenzy.html', url).href)
  await state('ready')
  assert.equal((await read()).arcade.levels.launch, 1)
  assert.deepEqual((await read()).round, cp.round)
  await btn('garage')
  await click('[data-garage-reset]')
  await click('[data-approve]')
  const cleared = await read()
  assert.equal(cleared.arcade.levels.launch, 0)
  assert.equal(cleared.arcade.runs, 0)
  assert.deepEqual(cleared.round, cp.round)
  await btn('leave')
  await page.waitForSelector('.home-menu')
  assert.deepEqual(errors, [])
  console.log('Upgrades, shop, exit, standalone offline reload, start over and return passed')
} finally {
  await browser.close()
  app?.httpServer.close()
}
