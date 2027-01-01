// Deterministic in-round browser smoke test. Playwright serves only local source
// files, runs the real planar fallback, and supplies a virtual standard gamepad.
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const browser = await chromium.launch({ args: ['--disable-webgl'] })
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.route('**/*', (route) => {
    const { pathname } = new URL(route.request().url())
    if (pathname === '/') {
      return route.fulfill({
        contentType: 'text/html',
        body: `<script type="importmap">{"imports":{
          "three":"/node_modules/three/build/three.module.js",
          "three/addons/":"/node_modules/three/examples/jsm/"
        }}</script><div id="app"></div>`,
      })
    }
    if (!/^\/(src|node_modules\/three)\/[\w./-]+\.js$/.test(pathname)) return route.abort()
    return route.fulfill({ path: fileURLToPath(new URL('..' + pathname, import.meta.url)) })
  })
  await page.goto('https://game.invalid/')
  const result = await page.evaluate(async () => {
    const { play } = await import('./src/play.js')
    const { fresh, load, persist } = await import('./src/save.js')
    const { CAMPAIGN, makeRound, practiceHole } = await import('./src/courses.js')
    const check = (ok, message) => {
      if (!ok) throw Error(message)
    }
    let frame,
      now,
      stop,
      flight,
      save = fresh()
    // Each 100 ms frame performs exactly twelve 1/120 s physics ticks.
    window.requestAnimationFrame = (callback) => {
      frame = callback
      return 1
    }
    const step = (count = 1) => {
      while (count--) frame((now += 100))
    }
    const pad = {
      index: 0,
      connected: true,
      mapping: 'standard',
      axes: [0, 0, 0, 0],
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
    }
    Object.defineProperty(navigator, 'getGamepads', { value: () => [pad] })
    function start(kind = 'campaign') {
      stop?.()
      const practice = kind === 'practice'
      const resume = kind === 'resume'
      if (resume) save = load()
      save.mode = practice ? 'frenzy' : 'realistic'
      const round = resume ? save.round.round : makeRound(CAMPAIGN[0], 0, save.mode)
      if (practice) {
        round.kind = kind
        round.holes = [practiceHole(4, 95, 'tornado', save.mode)]
      }
      stop = play(
        {
          save,
          root: document.querySelector('#app'),
          icon: () => '',
          money: String,
          commit: () => check(persist(save), 'save failed'),
          inspectFlight: (f) => {
            flight = f
          },
        },
        round,
        resume,
      )
      now = performance.now()
      step()
    }
    function press(index) {
      pad.buttons[index].pressed = true
      step()
      pad.buttons[index].pressed = false
      step()
    }
    function key(code) {
      for (const name of ['keydown', 'keyup']) {
        document.body.dispatchEvent(new KeyboardEvent(name, { code, bubbles: true }))
      }
    }
    const click = (name) => document.querySelector('[data-do="' + name + '"]').click()
    const read = (name) => document.querySelector('[data-param="' + name + '"]').valueAsNumber
    const heading = () => document.querySelector('h1')?.textContent
    const throwDisc = () => {
      press(0)
      step(7)
      press(0)
    }

    save.settings.keys = { Space: 'KeyF', KeyA: 'KeyJ', KeyR: 'KeyV', Digit1: 'KeyG' }
    start()
    key('Space')
    check(document.querySelector('.g-ready'), 'old throw key was not released')
    check(document.querySelector('[data-do=throw] kbd').textContent === 'F', 'throw hint')
    key('KeyJ')
    step()
    const firstAim = document.querySelector('.g-angle').textContent
    step(5)
    check(firstAim !== '0°' && firstAim === document.querySelector('.g-angle').textContent, 'aim keyup')
    key('ArrowRight')
    key('KeyF')
    step(9)
    key('KeyF')
    step(4)
    check(flight.time > 0 && flight.mode === 'realistic', 'keyboard throw')
    key('KeyG')
    step(100)
    check(!flight.events.some((e) => e.type === 'speed'), 'Realistic power leaked')
    const first = structuredClone(flight.pos)
    const checkpoint = JSON.stringify(save.round.lie)
    key('KeyV')
    check(document.querySelector('[data-do=endReplay]'), 'replay did not start')
    step(100)
    check(JSON.stringify(first) === JSON.stringify(flight.pos), 'replay diverged')
    check(save.stats.realistic.throws === 1, 'replay awarded progress')
    start('resume')
    check(JSON.stringify(save.round.lie) === checkpoint && save.round.strokes === 1, 'resume lost shot')
    click('pause')
    click('reset')
    check(save.round.penalties === 1 && save.round.strokes === 2, 'reset penalty')
    click('throw')
    step(9)
    click('throw')
    step(100)
    check(save.stats.realistic.throws === 2, 'button throw')

    const activeRound = JSON.stringify(save.round)
    start('practice')
    press(9)
    check(heading() === 'Paused', 'Start pause')
    press(13)
    press(0)
    check(heading() === 'Controls', 'D-pad navigation')
    press(1)
    press(0)
    check(!heading(), 'resume')
    press(2)
    check(heading().includes('Shape'), 'X shot menu')
    press(1)
    press(1)
    check(heading().includes('disc'), 'B bag')
    press(1)
    const angle = read('angle'),
      power = read('power')
    press(5)
    check(read('angle') === angle + 0.5, 'right bumper')
    press(4)
    check(read('angle') === angle, 'left bumper')
    pad.axes = [0.75, 0.9]
    step()
    check(read('power') < power && document.querySelector('.g-angle').textContent !== '0°', 'left stick')
    pad.axes = [-0.75, -0.9]
    step()
    pad.axes = [0, 0]
    step()
    throwDisc()
    pad.axes[0] = 0.5
    step(3)
    pad.axes[0] = 0
    check(flight.influence > 90 && flight.influence < 100, 'steering')
    press(0)
    press(1)
    press(2)
    check(flight.events.map((e) => e.type).join(' ') === 'speed glide turn', 'A/B/X abilities')
    step(150)
    check(heading() === 'Shot analysis', 'practice results')
    press(0)
    throwDisc()
    press(3)
    check(flight.events[0]?.type === 'wind', 'Y wind')
    press(9)
    const time = flight.time
    step(30)
    check(time === flight.time, 'pause continued physics')
    press(9)
    check(flight.time > time, 'resume did not resume physics')
    step(150)
    check(JSON.stringify(save.round) === activeRound, 'practice replaced campaign checkpoint')

    start()
    throwDisc()
    step(120)
    press(3)
    check(document.querySelector('[data-do=endReplay]'), 'Y replay')
    press(1)
    check(!document.querySelector('[data-do=endReplay]'), 'B stop replay')
    for (let i = 0; save.round && i < 12; i++) {
      throwDisc()
      step(150)
      if (heading() && save.round) press(0)
    }
    check(!save.round && save.cash > 100 && save.gems === 1, 'round payout')
    const receipt = JSON.stringify(save.ledger)
    click('replay')
    step(150)
    check(
      heading() === 'Round complete!' && JSON.stringify(save.ledger) === receipt,
      'final replay paid twice',
    )
    stop()
    return { cash: save.cash, gems: save.gems, holes: save.stats.realistic.holes }
  })
  assert.deepEqual(errors, [])
  assert.equal(result.holes, 3)
  console.log('Play smoke passed', result)
} finally {
  await browser.close()
}
