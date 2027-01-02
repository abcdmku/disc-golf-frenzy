import { feedbackBus } from './audio.js'
import { boostWindow } from './arcade-warp.js'

// Non-overlapping cuts [offset, duration] in seconds. Air and engine are
// seamless loops. The short sounds are mixed from local CC0 effects.
const clips = {
  charge: [0.025, 0.14],
  launch: [0.22, 0.88],
  hoop: [1.16, 0.63],
  coin: [1.85, 0.245],
  bomb: [2.16, 1.09],
  rocket: [3.3, 0.73],
  trampoline: [4.09, 0.52],
  portal: [4.67, 0.87],
  magnet: [5.6, 0.59],
  box: [6.25, 0.51],
  balloon: [6.82, 0.45],
  bounce: [7.33, 0.28],
  dive: [7.67, 0.51],
  finish: [8.23, 0.98],
  miss: [9.27, 0.29],
  air: [9.63, 1.98],
  engine: [11.69, 1.23],
}
const banks = new WeakMap()
const unit = (n) => Math.max(0, Math.min(1, n || 0))

function bank(ctx) {
  if (!banks.has(ctx)) {
    const entry = {}
    banks.set(ctx, entry)
    fetch(new URL('arcade/sound/blast.mp3', document.baseURI))
      .then((response) => (response.ok ? response.arrayBuffer() : Promise.reject()))
      .then((bytes) => ctx.decodeAudioData(bytes))
      .then((buffer) => {
        entry.buffer = buffer
      })
      .catch(() => banks.delete(ctx))
  }
  return banks.get(ctx)
}

export function createArcadeSound(settings) {
  let bus, ctx, asset, run, previousPhase, air, engine, transit, slingshot
  let index = 0,
    combo = 0,
    lastCoin = -1,
    streak = 0,
    ratchet = -1,
    beat = -1,
    disposed = false
  const voices = new Set()
  const smooth = (param, value, time = 0.035) => param.setTargetAtTime(value, ctx.currentTime, time)
  function connect() {
    // A direct game link can reach the launcher before the first user input.
    if (bus || typeof document === 'undefined') return
    bus = feedbackBus()
    if (!bus) return
    ctx = bus.context
    asset = bank(ctx)
  }
  connect()

  function play(name, level, rate = 1, pan = 0, delay = 0, loop = false) {
    const [start, length] = clips[name]
    const node = ctx.createBufferSource()
    node.buffer = asset.buffer
    node.playbackRate.value = rate
    const stereo = ctx.createStereoPanner()
    stereo.pan.value = pan
    const gain = ctx.createGain()
    gain.gain.value = level * (settings.reduced ? 0.58 : 1)
    const voice = { node, gain: gain.gain, pan: stereo.pan }
    voices.add(voice)
    node.onended = () => {
      gain.disconnect()
      voices.delete(voice)
    }
    stereo.connect(gain).connect(bus)
    // Some MP3 decoders include encoder priming in the returned PCM.
    const offset = start + (asset.buffer.duration > 13.02 ? 1105 / 48000 : 0)
    if (loop) {
      const filter = ctx.createBiquadFilter()
      filter.frequency.value = 900
      filter.Q.value = 0.55
      voice.cutoff = filter.frequency
      node.connect(filter).connect(stereo)
      node.loop = true
      node.loopStart = offset
      node.loopEnd = offset + length
      node.start(0, offset)
    } else {
      node.connect(stereo)
      node.start(ctx.currentTime + delay, offset, length)
    }
    return voice
  }

  function stop(voice) {
    if (!voice || !voices.delete(voice)) return
    smooth(voice.gain, 0, 0.005)
    voice.node.stop(ctx.currentTime + 0.035)
  }

  function pause() {
    for (const voice of voices) stop(voice)
    air = engine = transit = null
  }

  // A short suction sound leads into the tunnel. The transient and tunnel
  // are separate so resuming a paused jump never repeats the impact.
  function departure(type) {
    const side = settings.reduced ? 0 : 0.46
    const suction = play('portal', 0.44, type === 'wormhole' ? 0.48 : 0.67, side)
    smooth(suction.node.playbackRate, 1.88, 0.37)
    smooth(suction.pan, -side, 0.23)
    if (type === 'supernova') play('bomb', 0.57, 0.81)
    else if (type === 'wormhole') play('dive', 0.32, 0.7, -side, 0.1)
    else play('launch', 0.38, 1.32, 0, 0.06)
  }

  // Follow the simulation, including slow frames, rather than scheduling an
  // arrival in wall-clock time. Open the filters as the tunnel accelerates,
  // then pull the mix back briefly to leave room for the exit.
  function tunnel(jump, level) {
    const p = unit(jump.progress)
    const size = unit((jump.tier - 1) / 7)
    const spiral = jump.type === 'wormhole'
    const extra = jump.boostAt == null ? 0 : 0.52
    const swell = unit(p * 4) * unit((1 - p) * 6)
    const sweep = Math.sin(p * Math.PI * (spiral ? 4 : 2))
    const pan = settings.reduced ? 0 : sweep * 0.54
    engine ??= play('engine', 0, 0.52, 0, 0, true)
    smooth(air.gain, level * (0.03 + 0.39 * swell))
    smooth(air.cutoff, 420 + 9000 * p * p)
    smooth(air.node.playbackRate, 0.58 + 2.46 * p)
    smooth(air.pan, pan)
    smooth(engine.gain, level * (0.31 + 0.09 * size) * swell)
    smooth(engine.cutoff, 550 + 4900 * swell)
    smooth(engine.node.playbackRate, 0.43 + extra + (2.6 + size) * p * p + (spiral ? 0.19 * sweep : 0))
    smooth(engine.pan, -pan)
  }

  function arrival(type) {
    if (type === 'supernova') {
      play('launch', 0.66, 0.82)
      play('finish', 0.5, 1.27, 0, 0.11)
    } else if (type === 'wormhole') {
      const snap = play('portal', 0.54, 2.26)
      smooth(snap.node.playbackRate, 0.58, 0.25)
      play('magnet', 0.37, 1.35, 0, 0.09)
    } else {
      play('rocket', 0.57, 1.08)
      play('hoop', 0.39, 1.36, 0, 0.08)
    }
  }

  function pickup(e) {
    const pan = Math.tanh(e.x * 0.083) * 0.49
    const variation = 1 + Math.sin(e.time * 32) * 0.05
    if (e.type === 'warp') {
      departure(e.extra)
    } else if (e.type === 'hoop') {
      // A higher, brighter hit for each link, with an accent at every fifth.
      const chain = Math.max(1, e.combo)
      play('hoop', 0.57, 0.86 + 0.064 * Math.min(chain, 10), pan)
      if (chain % 5 === 0) play('finish', 0.32, 1.44, -pan, 0.075)
    } else if (e.type === 'coin') {
      // A magnet can collect several overlapping coins on a single tick.
      if (e.time - lastCoin < 0.052) return
      streak = e.time - lastCoin < 0.32 ? Math.min(streak + 1, 6) : 0
      lastCoin = e.time
      play('coin', 0.44 - 0.025 * streak, 0.96 + 0.063 * streak, pan)
    } else if (e.type === 'miss') {
      if (combo >= 2) play('miss', 0.22, 0.81, pan)
    } else if (e.type === 'boost') {
      play('rocket', 0.34, 1.58, pan)
    } else if (e.type === 'dive') {
      play('dive', 0.45, 1.18, pan)
    } else if (e.type === 'bounce') {
      if (e.extra) {
        play('bomb', 0.39, 1.53, pan)
        play('trampoline', 0.56, 1.29, pan, 0.035)
      } else {
        const hit = unit(run.vy / 13)
        play('bounce', 0.25 + 0.43 * hit, 1.32 - 0.43 * hit, pan)
      }
    } else if (e.type === 'finish') {
      play('finish', 0.65, 1, 0, 0.06)
    } else if (e.type === 'rockets') {
      play('rocket', 0.8, 0.82, pan)
      play('launch', 0.34, 1.3, -pan, 0.04)
    } else if (e.type === 'fever') {
      // A blast, then a run of bells climbing out of it.
      play('bomb', 0.6, 1.2)
      play('portal', 0.5, 1.5, 0, 0.05)
      play('finish', 0.7, 1.15, 0, 0.1)
      ;[1, 1.26, 1.5, 2].forEach((rate, i) => play('hoop', 0.42, rate, i % 2 ? 0.4 : -0.4, 0.07 * i))
    } else if (e.type === 'wild') {
      play('magnet', 0.5, 1.5, pan)
      ;[1, 1.5, 2].forEach((rate, i) => play('hoop', 0.4, rate, -pan, 0.08 * i))
    } else if (e.type === 'cool') play('dive', 0.35, 0.7, pan)
    else if (e.type === 'charge') play('bomb', 0.85, 0.9, pan)
    else if (e.type === 'spring') {
      play('trampoline', 0.8, 0.84, pan)
      play('finish', 0.3, 1.5, 0, 0.1)
    } else if (e.type === 'save') play('magnet', 0.5, 1.3, pan)
    else if (e.type === 'gate') {
      play('portal', 0.52, 0.72, pan)
      play('charge', 0.4, 0.7, -pan, 0.1)
    } else if (e.type === 'gem') {
      play('coin', 0.5, 0.72, pan)
      play('magnet', 0.42, 1.5, -pan, 0.06)
      play('finish', 0.3, 1.7, 0, 0.12)
    } else if (Object.hasOwn(clips, e.type)) {
      play(e.type, 0.68, variation, pan)
    }
  }

  // Fever plays a tune of its own, in step with the run rather than the clock.
  const TUNE = [1, 1.26, 1.5, 1.89, 2, 1.89, 1.5, 1.26]
  function tune() {
    const note = run.fever > 0 && !run.warp ? Math.floor(run.time * 7) : -1
    if (note >= 0 && note !== beat)
      play('coin', note % 4 ? 0.17 : 0.27, TUNE[note % 8], note % 2 ? 0.35 : -0.35)
    beat = note
  }

  function flightLoops() {
    // Preserve room in the wind mix for the last lands at full power.
    const speed = unit((1.08 * run.speed) / (run.speed + 38))
    const turn = Math.tanh(run.vx * 0.055)
    const dive = unit(-run.vy / 28)
    const level = settings.reduced ? 0.58 : 1
    air ??= play('air', 0, 0.84, 0, 0, true)
    if (run.warp) {
      transit = run.warp.type
      return tunnel(run.warp, level)
    }
    if (transit) {
      arrival(transit)
      transit = null
    }
    smooth(air.gain, level * speed * (0.115 + 0.08 * speed + 0.09 * dive))
    smooth(air.node.playbackRate, 0.67 + 1.34 * speed + 0.48 * dive)
    smooth(air.pan, -turn * 0.42, 0.09)
    smooth(air.cutoff, 620 + 3100 * speed + 1750 * dive)
    if (run.boosting || run.rocket > 0 || run.gate) {
      engine ??= play('engine', 0, 1, 0, 0, true)
      const portal = !!run.gate
      const rocket = run.rocket > 0
      smooth(engine.gain, level * (rocket ? 0.34 : portal ? 0.18 : 0.26), 0.016)
      smooth(engine.node.playbackRate, 0.8 + speed * 0.61 + (portal ? 0.87 : rocket ? 0.28 : 0))
      smooth(engine.cutoff, portal ? 1300 : rocket ? 7500 : 4500)
      smooth(engine.pan, turn * 0.32)
    } else if (engine) {
      stop(engine)
      engine = null
    }
  }

  function update({ run: next, phase, power }) {
    if (disposed) return
    connect()
    const ready = asset?.buffer && !document.hidden && !settings.muted && settings.sfx !== 0
    if (run !== next) {
      if (previousPhase === 'over' || previousPhase === 'flight') pause()
      run = next
      combo = index = streak = 0
      lastCoin = -1
      slingshot = null
    }
    const firing = phase === 'flight' && previousPhase !== 'flight'
    previousPhase = phase
    const jump = run.warp
    const timing = jump?.boostAt != null ? 'hit' : jump && boostWindow(jump.progress) ? 'open' : null
    if (ready && slingshot !== timing) {
      if (timing === 'hit') {
        play('trampoline', 0.43, 1.42)
        play('coin', 0.38, 1.18, 0, 0.07)
      } else if (timing === 'open') play('charge', 0.42, 1.24)
    }
    slingshot = timing
    if (!ready) {
      // Consume muted and loading-period events rather than playing a backlog.
      index = run.events.length
      combo = run.combo
      pause()
      return
    }
    if (phase === 'charging') {
      const tooth = Math.floor(unit(power) * 10)
      if (tooth !== ratchet) {
        play('charge', 0.2 + 0.14 * unit(power), 0.71 + 0.81 * unit(power))
        if (tooth === 10) play('coin', 0.27, 1.33)
        ratchet = tooth
      }
    } else ratchet = -1
    if (firing) {
      play('dive', 0.5 + 0.2 * run.power, 1.35 - 0.2 * run.power)
      play('bounce', 0.24, 1.9)
    }
    if (phase === 'flight' && !run.done) {
      flightLoops()
      tune()
    } else if (air || engine) {
      stop(air)
      stop(engine)
      air = engine = null
    }
    for (; index < run.events.length; index++) {
      const e = run.events[index]
      pickup(e)
      combo = e.combo
    }
  }

  function dispose() {
    disposed = true
    pause()
  }
  return { update, pause, dispose }
}
