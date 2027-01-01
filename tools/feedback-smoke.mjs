// Exercise the real sample decoder, mixer, physics and feedback loop in Chromium.
// No server or external requests. Runtime is bounded by the decode and short release tails.
import { strict as assert } from 'node:assert'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  const root = 'https://game.invalid/disc-golf-frenzy/'
  let fetches = 0
  await page.route('**/*', (route) => {
    const url = route.request().url()
    if (url === root) return route.fulfill({ contentType: 'text/html', body: '<button>Play</button>' })
    if (!url.startsWith(root)) return route.abort()
    const name = url.slice(root.length)
    if (!/^(src\/[a-z]+\.js|(audio|feedback)\/[a-z]+\.mp3)$/.test(name)) return route.abort()
    if (name === 'feedback/contacts.mp3') fetches++
    const path = (name.startsWith('src/') ? '../' : '../public/') + name
    return route.fulfill({ path: fileURLToPath(new URL(path, import.meta.url)) })
  })
  await page.goto(root)
  await page.evaluate(async () => {
    const { setupAudio, unlockAudio } = await import('./src/audio.js')
    const { createFeedback } = await import('./src/feedback.js')
    const options = (window.options = { sfx: 0.65, muted: false })
    // A disabled or blocked audio context leaves play functional.
    createFeedback(options).update(0.016, null, null)
    setupAudio(options)
    window.sources = []
    const { start } = AudioBufferSourceNode.prototype
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (Math.abs(this.buffer.duration - 15) < 0.05) {
        const voice = { start: args[1], loop: this.loop, ended: false }
        sources.push(voice)
        this.addEventListener('ended', () => (voice.ended = true))
      }
      return start.call(this, ...args)
    }
    document.querySelector('button').onclick = () => {
      unlockAudio()
      window.fx = createFeedback(options)
    }
  })
  await page.click('button')
  await page.waitForFunction(
    () => {
      fx.update(0.016, null, { draw: 0.3, snap: 0 })
      return sources.some((s) => s.loop)
    },
    null,
    { timeout: 5000 },
  )
  const result = await page.evaluate(async () => {
    const { createFlight, stepFlight } = await import('./src/physics.js')
    const { CAMPAIGN, makeRound } = await import('./src/courses.js')
    const { CATALOG } = await import('./src/discs.js')
    const { createFeedback } = await import('./src/feedback.js')
    const hole = makeRound(CAMPAIGN[0], 0, 'realistic').holes[0]
    const disc = CATALOG.find((d) => d.id === 'skip')
    const run = (type, power) => {
      const flight = createFlight({ hole, disc, type, power })
      for (let tick = 0; tick < 3000 && !flight.done; tick++) {
        stepFlight(flight)
        if (tick % 2 === 0 || flight.done) fx.update(1 / 60, flight, null)
      }
      return flight
    }
    const f = run('backhand', 0.8)
    run('putt', 0.3)
    const count = sources.length
    fx.update(0.016, f, null) // Restored from a replay.
    options.muted = true
    run('backhand', 1)
    options.muted = false
    fx.update(0.016, f, null)
    if (sources.length !== count) throw Error('Restored or muted shot emitted audio')
    const event = (type, material) => ({ type, material, time: f.time, strength: 0.6, vel: { x: 1 } })
    f.events.push(event('land', 'grass'), event('skip', 'grass'))
    fx.update(0.016, f, null)
    const doubleCount = sources.length - count
    f.events.push(
      event('tree', 'wood'),
      event('chainOut', 'chain'),
      event('land', 'ice'),
      event('penalty', 'water'),
    )
    fx.update(0.016, f, null)
    fx.pause()
    fx.dispose()
    const restarted = createFeedback(options)
    restarted.update(1 / 60, null, { draw: 0.15, snap: 0 })
    restarted.dispose()
    return { doubleCount, finished: f.done }
  })
  await page.waitForFunction(() => sources.every((s) => s.ended), null, { timeout: 3000 })
  const starts = await page.evaluate(() => sources.map((s) => s.start))
  assert.deepEqual(errors, [])
  assert.equal(fetches, 1)
  assert.equal(result.doubleCount, 1)
  assert.equal(result.finished, true)
  assert.equal(starts.filter((t) => Math.abs(t - 0.75) < 0.03).length, 2)
  assert.equal(starts.filter((t) => Math.abs(t - 1.25) < 0.03).length, 1)
  for (const offset of [4.8, 5.4, 7.85, 8.75, 10])
    assert.ok(starts.some((t) => Math.abs(t - offset) < 0.03))
  console.log('Flight audio smoke passed', { fetches, voices: starts.length })
} finally {
  await browser.close()
}
