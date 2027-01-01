// Play the production build like a person would. Under a minute.
//   npm run build first
//   node tools/smoke.mjs            desktop
//   TOUCH=1 node tools/smoke.mjs    phone with touch
//   GAME_URL=https://... node tools/smoke.mjs   the live site
import { strict as assert } from 'node:assert'
import { chromium } from 'playwright'
import { preview } from 'vite'

const touch = !!process.env.TOUCH
const KEY = 'disc-golf-frenzy.progress'
const app = process.env.GAME_URL
  ? null
  : await preview({
      base: '/disc-golf-frenzy/',
      preview: { port: touch ? 4440 : 4439, host: '127.0.0.1' },
    })
const url = process.env.GAME_URL || app.resolvedUrls.local[0]
const browser = await chromium.launch({
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
})
const size = touch ? { width: 390, height: 844 } : { width: 1280, height: 720 }

async function open(seed) {
  const context = await browser.newContext({ viewport: size, hasTouch: touch, isMobile: touch })
  const page = await context.newPage()
  const errors = [],
    absent = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() !== 'error') return
    // Offline, lands the player hasn't reached yet may lack their models.
    const model = m.location().url.match(/world\/scans\/(\w+)\.glb$/)?.[1]
    if (model && m.text().includes('ERR_FAILED')) absent.push(model)
    else errors.push(m.text())
  })
  page.on('response', (r) => r.status() >= 400 && errors.push(r.status() + ' ' + r.url()))
  page.setDefaultTimeout(20000)
  if (seed)
    await page.addInitScript(
      ([key, value]) => localStorage.getItem(key) ?? localStorage.setItem(key, JSON.stringify(value)),
      seed,
    )
  const click = (s) => (touch ? page.locator(s).first().tap() : page.locator(s).first().click())
  return {
    context,
    page,
    errors,
    absent,
    click,
    // Buttons marked unaffordable still answer a press.
    force: (s) => page.locator(s).click({ force: true }),
    press: (name) => click(`[data-fr=${name}]`),
    // Ready means the world is showing too. Throws are held until it is.
    phase: (p, timeout = 60000) =>
      page.waitForSelector(`.fr[data-phase=${p}]:has([data-shown])`, { timeout }),
    progress: () => page.evaluate((k) => JSON.parse(localStorage.getItem(k))?.arcade, KEY),
    async flick() {
      const x = size.width / 2,
        y = size.height * 0.45
      await page.mouse.move(x, y)
      await page.mouse.down()
      for (let i = 1; i <= 12; i++) {
        await page.mouse.move(x, y + i * size.height * 0.018)
        await page.waitForTimeout(10)
      }
      for (let i = 1; i <= 7; i++) {
        await page.mouse.move(x, y + size.height * (0.216 - i * 0.05))
        await page.waitForTimeout(9)
      }
      await page.mouse.up()
    },
  }
}

// A new player, then the same player offline.
async function newcomer() {
  const { context, page, errors, absent, click, force, press, phase, progress, flick } = await open()
  await page.goto(url)
  assert.equal(await page.title(), 'Disc Golf Frenzy')
  await phase('ready')
  await page.waitForFunction(() => !!navigator.serviceWorker.controller)
  await context.setOffline(true)
  await page.reload()
  await phase('ready')
  await page.waitForTimeout(700)
  await press('help')
  await press('resume')
  await flick()
  await phase('flight')
  await press('pause')
  assert.match(await page.locator('#dialog-heading').innerText(), /run paused/i)
  await press('resume')
  await phase('over')
  const first = await progress()
  assert.equal(first.runs, 1)
  assert.equal(first.skin, 'basic')
  assert.ok(first.bank > 0 && first.best.distance > 30)
  await press('garage')
  await click('[data-disc=gold]')
  await force('[data-throw]')
  await page.getByText('Not enough coins yet').waitFor()
  await click('[data-garage-tab=styles]')
  await click('[data-style=lava]')
  await force('[data-wear]')
  await page.getByText('Not enough gems yet').waitFor()
  await click('[data-garage-tab=gems]')
  await click('[data-pack="450"]')
  await click('[data-garage-tab=powers]')
  await click('[data-power=warp]')
  await click('[data-fever="1"]')
  await click('[data-garage-tab=styles]')
  for (const [kind, id] of [
    ['disc', 'lava'],
    ['trail', 'fire'],
    ['impact', 'paint'],
  ]) {
    await click(`[data-kind=${kind}]`)
    await click(`[data-style=${id}]`)
    await click('[data-wear]')
  }
  // Once more by keyboard, which must not lose its place after buying.
  for (const key of ['[data-kind=aura]', '[data-style=halo]', '[data-wear]'])
    await page.locator(key).press('Enter')
  assert.equal(await page.evaluate(() => document.activeElement.dataset.style), 'halo')
  const worn = { disc: 'lava', trail: 'fire', aura: 'halo', impact: 'paint' }
  const bought = await progress()
  assert.deepEqual([bought.powers.warp, bought.attached, bought.worn], [1, ['warp'], worn])
  assert.equal(bought.gems, first.gems + 450 - 5 - 40 - 60 - 50 - 25 - 25)
  assert.equal(bought.fevers, 1)
  // Everything survives a reload, and a dressed-up disc still flies.
  await page.reload()
  await phase('ready')
  assert.deepEqual(await progress(), bought)
  await press('garage')
  await click('[data-garage-tab=styles]')
  await page.locator('[data-style=lava][aria-label*=equipped]').waitFor()
  await click('[data-close]')
  await flick()
  await phase('flight')
  // One charge of Rainbow Fever, then the button is gone.
  await press('use-fever')
  await page.waitForSelector('.fr-fever .fr-party')
  await page.locator('[data-fr=use-fever]').waitFor({ state: 'hidden', timeout: 40000 })
  await phase('over')
  const second = await progress()
  assert.deepEqual([second.runs, second.worn, second.skin], [2, worn, 'basic'])
  assert.equal(second.fevers, 0)
  assert.ok(second.best.combo >= 8)
  await press('garage')
  await click('[data-garage-reset]')
  await click('[data-approve]')
  const reset = await progress()
  assert.deepEqual([reset.runs, reset.gems, reset.styles.disc, reset.worn.disc], [0, 0, [], null])
  await press('settings')
  await page.selectOption('[data-set=units]', 'm')
  await press('resume')
  assert.deepEqual(errors, [])
  for (const model of ['oak', 'grass', 'giant'])
    assert.ok(!absent.includes(model), `${model} should work offline`)
  console.log('New player, offline, throws, styles, reload, start over and settings passed')
  await context.close()
}

// Someone with progress from the release that shared a save with disc golf.
async function veteran() {
  const shared = {
    version: 1,
    cash: 432,
    settings: { units: 'ft', music: 0.2 },
    arcade: {
      rev: 2,
      bank: 3000,
      cores: 9,
      runs: 40,
      skin: 'void',
      owned: ['stock', 'void'],
      levels: { launch: 10, bounce: 6, boost: 6, magnet: 2 },
      powers: { warp: 8 },
      attached: ['warp'],
      best: { score: 1, hoops: 2, combo: 2, distance: 9e6 },
    },
  }
  const { page, errors, click, press, phase, progress, context } = await open([
    'disc-golf-frenzy.save',
    shared,
  ])
  await page.goto(new URL('frenzy.html', url).href)
  await phase('ready')
  await page.waitForTimeout(1200)
  await press('launch')
  await phase('flight')
  // Nothing may open a wormhole until the player pays for one.
  await page.waitForTimeout(1400)
  assert.equal(await page.locator('.fr-warping').count(), 0)
  if (touch) await page.locator('[data-fr=use-warp]').tap({ force: true })
  else await page.keyboard.press('KeyE')
  await page.waitForSelector('.fr-warping')
  await page.waitForSelector('.fr[data-phase=flight]:not(.fr-warping)')
  await page.evaluate(() => {
    window.again = 0
    new MutationObserver(() => {
      if (document.querySelector('.fr-warping')) window.again++
    }).observe(document.querySelector('.fr'), { attributes: true, attributeFilter: ['class'] })
  })
  await phase('over', 90000)
  assert.equal(await page.evaluate(() => window.again), 0, 'One press must open one wormhole')
  const a = await progress()
  assert.deepEqual([a.skin, a.owned, a.runs, a.powers.warp], ['eclipse', ['basic', 'eclipse'], 41, 8])
  assert.ok(a.gems >= 8 && a.bank > 3500)
  assert.deepEqual([a.levels.launch, a.levels.magnet, a.worn.disc], [20, 2, null])
  await press('garage')
  await click('[data-garage-tab=upgrades]')
  await click('[data-upgrade=magnet]')
  const upgraded = await progress()
  assert.equal(upgraded.levels.magnet, 3)
  assert.equal(upgraded.bank + upgraded.spent, a.bank + a.spent)
  await page.reload()
  await phase('ready')
  assert.deepEqual(await progress(), upgraded)
  const untouched = await page.evaluate(() => localStorage.getItem('disc-golf-frenzy.save'))
  assert.deepEqual(JSON.parse(untouched), shared)
  assert.deepEqual(errors, [])
  console.log('Old save, one wormhole per press, payout and upgrade passed')
  await context.close()
}

try {
  await Promise.all([newcomer(), veteran()])
} finally {
  await browser.close()
  app?.httpServer.close()
}
