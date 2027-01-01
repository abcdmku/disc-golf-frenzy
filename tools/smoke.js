// Production bundle test. Exercise a project-page subpath, including a cold
// offline reload before the lazy 3D module has ever been opened.
import { strict as assert } from 'node:assert'
import { chromium } from 'playwright'
import { preview } from 'vite'

const app = process.env.GAME_URL
  ? null
  : await preview({ base: '/disc-golf-frenzy/', preview: { port: 4317, host: '127.0.0.1' } })
const url = process.env.GAME_URL || app.resolvedUrls.local[0]
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || undefined,
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e)
  })
  page.on('response', (r) => {
    if (!r.ok() && r.status() >= 400) errors.push(r.status() + ' ' + r.url())
  })
  page.setDefaultTimeout(20000)
  const click = (s) => page.locator(s).first().click()
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('disc-golf-frenzy.save')))
  const waitFor = (selector) => page.locator(selector).first().waitFor()
  await page.goto(url)
  await waitFor('.home-choice')
  assert.match(await page.locator('.wallet').innerText(), /\$100/)
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null)
  await context.setOffline(true)
  await page.reload()
  await click('[data-nav=start]')
  await click('.story-skip')
  assert.equal((await state()).cash, 100)
  await click('[data-action=shop]')
  await click('[data-tier="0"]')
  await click('[data-buy]')
  assert.equal((await state()).cash, 50)
  await click('[data-equip]')
  assert.equal((await state()).tutorial, 2)
  console.log('Offline launch, intro, $100 wallet, Basic egg and equip passed')
  await click('[data-nav=settings]')
  await click('[data-keys]')
  await page.selectOption('[data-bind=Space]', 'KeyF')
  await click('[data-close]')
  await click('[data-nav=back]')
  await click('[data-nav=worlds]')
  assert.equal(await page.locator('[data-world]').count(), 5)
  await click('[data-preset="3"]')
  assert.match(await page.locator('.tour-setup').innerText(), /9 holes/i)
  await click('[data-preset="0"]')
  await click('[data-tee]')
  await waitFor('[data-do=throw]')
  const metrics = await page
    .locator('.g-scene canvas')
    .evaluate((el) => [el.clientWidth, el.clientHeight, !!el.getContext('webgl2')])
  assert.deepEqual(metrics, [1280, 720, true])
  const launch = async () => {
    await page.keyboard.press('f')
    await page.waitForFunction(
      () => Math.abs(parseInt(document.querySelector('.g-target i')?.style.left) - 50) < 6,
    )
    await page.keyboard.press('f')
  }
  await launch()
  await page.waitForFunction(
    () => JSON.parse(localStorage.getItem('disc-golf-frenzy.save')).round.shots === 1,
  )
  const checkpoint = (await state()).round
  console.log('Campaign throw and remapped release saved in WebGL2')
  await page.reload()
  await click('[data-nav=start]')
  await click('.club-course [data-action=first]')
  await waitFor('[data-do=throw]')
  assert.deepEqual((await state()).round.lie, checkpoint.lie)
  await page.keyboard.press('Escape')
  await click('[data-do=hub]')
  await click('[data-mode=frenzy]')
  await click('#dialog .btn.gold')
  await click('[data-nav=practice]')
  await page.selectOption('#tr-weather', 'tornado')
  await click('#tr-play')
  await waitFor('[data-do=throw]')
  await launch()
  await waitFor('[data-do=speed]:enabled')
  await page.keyboard.press('1')
  await page.waitForFunction(() => Number(document.querySelector('.g-energy')?.textContent) < 100)
  await page.keyboard.press('Escape')
  await click('[data-do=hub]')
  assert.deepEqual((await state()).round.lie, checkpoint.lie)
  console.log('Checkpoint, Power Golf practice, tornado and influence passed')
  const before = await state()
  await page.goto(url + '?debug=1')
  await click('.dd-toggle')
  await click('[data-grant]')
  assert.deepEqual(await state(), before)
  await page.goto(url)
  await page.setViewportSize({ width: 375, height: 812 })
  await click('[data-nav=challenges]')
  await waitFor('.dg-challenges')
  assert.ok(await page.locator('.app-scroll').evaluate((el) => el.scrollWidth <= el.clientWidth + 2))
  assert.deepEqual(errors, [])
  console.log('Debug isolation and mobile challenges passed')
} finally {
  await browser.close()
  app?.httpServer.close()
}
