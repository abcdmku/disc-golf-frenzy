// Optional real-codec smoke test. No server or external requests are needed.
import { strict as assert } from 'node:assert'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  const root = 'https://game.invalid/disc-golf-frenzy/'
  await page.route('**/*', (route) => {
    const url = route.request().url()
    if (url === root) return route.fulfill({ contentType: 'text/html', body: '<button>Start</button>' })
    const path = {
      [root + 'audio.js']: '../src/audio.js',
      [root + 'audio/fairway.mp3']: '../public/audio/fairway.mp3',
      [root + 'audio/green.mp3']: '../public/audio/green.mp3',
    }[url]
    return path ? route.fulfill({ path: fileURLToPath(new URL(path, import.meta.url)) }) : route.abort()
  })
  await page.goto(root)
  await page.evaluate(async () => {
    window.started = []
    const { start } = AudioBufferSourceNode.prototype
    AudioBufferSourceNode.prototype.start = function (...args) {
      started.push({ node: this, args })
      return start.apply(this, args)
    }
    window.audio = await import('./audio.js')
    audio.setupAudio({ music: 0.35, sfx: 0.65, siren: 0.4 })
    document.querySelector('button').onclick = () => {
      audio.unlockAudio()
      audio.setScene('campaign', 'clear', 0)
    }
  })
  await page.click('button')
  await page.waitForFunction(() => started.filter((s) => s.node.loop).length === 2, null, {
    timeout: 5000,
  })
  const result = await page.evaluate(async () => {
    // Measure peak in each decoded game clip, catching invalid sprite offsets or silent exports.
    const [track, bank] = started
      .map((s) => s.node)
      .sort((a, b) => a.buffer.duration - b.buffer.duration)
    const audible = (buffer, start, duration) => {
      const samples = buffer.getChannelData(0)
      const first = Math.floor(start * buffer.sampleRate)
      return samples
        .subarray(first, first + Math.floor(duration * buffer.sampleRate))
        .some((x) => Math.abs(x) > 0.04)
    }
    const missing = []
    for (const key of [
      'click',
      'error',
      'throw',
      'chains',
      'land',
      'egg',
      'coin',
      'xp',
      'speed',
      'turn',
      'glide',
      'wind',
      'gate',
      'win',
      'thunder',
    ]) {
      const count = started.length
      audio.sound(key)
      if (started.length === count) missing.push(key)
      for (const { node, args } of started.slice(count)) {
        if (!audible(node.buffer, args[1], args[2])) missing.push(key)
        node.stop()
      }
    }
    for (const world of [0, 1, 2, 3, 4]) {
      audio.setScene('campaign', 'clear', world)
      const { node } = started.at(-1)
      if (!node.loop || !audible(node.buffer, node.loopStart, node.loopEnd - node.loopStart))
        missing.push('world ' + world)
    }
    const warnings = () => started.filter(({ args }) => args[1] >= 10 && args[1] < 11)
    audio.setScene('practice', 'tornado', 4)
    const siren = warnings()[0]
    const sirenLength = siren.args[2] / siren.node.playbackRate.value
    const stopped = new Promise((resolve) => siren.node.addEventListener('ended', () => resolve(true)))
    audio.setScene('pause')
    const paused = await Promise.race([
      stopped,
      new Promise((resolve) => setTimeout(() => resolve(false), 550)),
    ])
    audio.setScene('practice', 'tornado', 4, true)
    for (const settings of [{ muted: true }, { sfx: 0 }, { siren: 0 }]) {
      audio.updateAudio(settings)
      audio.setScene('practice', 'tornado', 4)
    }
    return {
      songDuration: track.buffer.duration,
      spriteDuration: bank.buffer.duration,
      audibleSong: audible(track.buffer, 0, 32),
      audibleSiren: audible(siren.node.buffer, siren.args[1], siren.args[2]),
      sirenLength,
      paused,
      warnings: warnings().length,
      missing,
    }
  })
  assert.deepEqual(errors, [])
  assert.deepEqual(result.missing, [])
  assert.ok(Math.abs(result.songDuration - 32) < 0.06)
  assert.ok(Math.abs(result.spriteDuration - 63) < 0.06)
  assert.ok(result.audibleSong && result.audibleSiren)
  assert.ok(result.sirenLength > 1 && result.sirenLength < 1.5)
  assert.ok(result.paused)
  assert.equal(result.warnings, 1)
  console.log('Audio smoke passed', result)
} finally {
  await browser.close()
}
