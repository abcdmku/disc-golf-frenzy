// Play the built game using its real pointer handlers. No play state injection.
import { strict as assert } from 'node:assert'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdir } from 'node:fs/promises'
const app = process.env.GAME_URL
  ? null
  : await preview({ base: '/disc-golf-frenzy/', preview: { port: 4342, host: '127.0.0.1' } })
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || undefined,
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const mobile = !!process.env.TOUCH
  const { width, height } = mobile ? { width: 390, height: 844 } : { width: 1280, height: 720 }
  const p = await browser.newPage({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile })
  const errors = []
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e)
  })
  p.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  p.setDefaultTimeout(45000)
  const capture = async (name) => {
    if (!process.env.CAPTURE) return
    await mkdir('.tmp', { recursive: true })
    await p.screenshot({ path: '.tmp/' + (mobile ? 'touch-' : 'mouse-') + name + '.png' })
  }
  const click = (s) => p.locator(s).first().click()
  const state = (phase) => p.waitForSelector('.dg-play[data-phase=' + phase + ']')
  await p.goto(process.env.GAME_URL || app.resolvedUrls.local[0])
  await click('[data-nav=start]')
  await click('.story-skip')
  await click('[data-action=first]')
  await state('ready')
  await p.waitForTimeout(1450)
  await capture('tee')
  await click('[data-do=map]')
  const map = p.locator('.g-plan')
  const bounds = await map.boundingBox()
  await map.click({ position: { x: bounds.width * 0.68, y: bounds.height * 0.4 } })
  await capture('map')
  await click('[data-do=close]')
  await p.waitForFunction(() => parseFloat(document.querySelector('.g-angle').innerText) !== 0)
  await p.keyboard.press('m')
  await click('[data-do=center]')
  await click('[data-do=close]')
  await p.waitForFunction(() => parseFloat(document.querySelector('.g-angle').innerText) === 0)
  console.log('Planning map and aim reset passed')
  const x = Math.round(width * 0.64),
    y = Math.round(height * (mobile ? 0.606 : 0.64)),
    pull = Math.round(height * 0.176)
  const device = mobile ? await p.context().newCDPSession(p) : null
  const touch = (type, at) =>
    device.send('Input.dispatchTouchEvent', {
      type: 'touch' + type,
      touchPoints: at === undefined ? [] : [{ x, y: at }],
    })
  const down = async () => {
    if (mobile) return touch('Start', y)
    await p.mouse.move(x, y)
    await p.mouse.down()
  }
  const move = (at) => (mobile ? touch('Move', at) : p.mouse.move(x, at))
  const lift = () => (mobile ? touch('End') : p.mouse.up())
  await down()
  await state('gesture')
  await lift()
  await state('ready')
  await down()
  await state('gesture')
  await move(y + pull)
  await capture('draw')
  await move(y + pull / 2)
  await move(y - 40)
  await lift()
  await state('flight')
  await p.waitForFunction(() => parseFloat(document.querySelector('.g-travel')?.textContent) > 8)
  await capture('flight')
  assert.ok(
    await p
      .locator('.g-rpm')
      .innerText()
      .then((s) => parseInt(s) > 0),
  )
  await p.waitForSelector('[data-do=replay]')
  await capture('approach')
  await click('[data-do=trace]')
  await p.waitForSelector('.g-review')
  await capture('review')
  await click('.g-modal [data-do=close]')
  await state('ready')
  const read = () => p.evaluate(() => JSON.parse(localStorage.getItem('disc-golf-frenzy.save')).round)
  const cp = await read()
  assert.equal(cp.shots, 1)
  console.log(mobile ? 'Touch' : 'Mouse', 'flick passed. New lie', cp.lie)
  await click('[data-do=replay]')
  await state('replay')
  await p.waitForFunction(() => parseFloat(document.querySelector('.g-travel')?.textContent) > 8)
  await capture('replay')
  await p.waitForSelector('[data-do=replay]')
  assert.deepEqual((await read()).lie, cp.lie)
  assert.equal((await read()).shots, 1)
  console.log('Replay passed without changing the checkpoint')
  await click('[data-do=view]')
  assert.match(await p.locator('[data-do=view]').getAttribute('title'), /Watch from tee/)
  await down()
  await state('gesture')
  await move(y - 122)
  await lift()
  await state('flight')
  await state('landed')
  await capture('catch')
  await p.waitForSelector('[data-do=next]')
  await capture('score')
  await click('[data-do=trace]')
  await p.waitForSelector('.g-review')
  await click('.g-modal [data-do=close]')
  await p.waitForSelector('[data-do=next]')
  const scored = await read()
  assert.equal(scored.index, 1)
  assert.equal(scored.scores[0].strokes, 2)
  await click('[data-do=next]')
  await state('ready')
  await p.waitForTimeout(1250)
  await capture('second')
  await click('[data-do=shape]')
  await click('[data-do=forehand]')
  if (await p.locator('.g-modal [data-do=close]').count()) await click('.g-modal [data-do=close]')
  await capture('forehand')
  assert.match(await p.locator('[data-do=shape]').innerText(), /forehand/i)
  assert.deepEqual(errors, [])
  console.log('Tee camera, direct flick putt, birdie, next hole and forehand passed')
} finally {
  await browser.close()
  app?.httpServer.close()
}
