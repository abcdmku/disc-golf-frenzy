import { feedbackBus } from './audio.js'

// Mixed from CC0 recordings and original game effects. The last two regions
// have crossfaded seams. Times are [start, duration] in seconds.
const clips = {
  grip: [0.025, 0.625],
  snap: [0.75, 0.385],
  rush: [1.25, 0.7],
  grass: [2, 0.6],
  turf: [2.7, 0.6],
  sand: [3.4, 0.63],
  snow: [4.1, 0.62],
  ice: [4.8, 0.52],
  tree: [5.4, 0.76],
  cage: [6.25, 0.65],
  pole: [7, 0.8],
  chainOut: [7.85, 0.78],
  water: [8.75, 1.2],
  air: [10, 3.25],
  skid: [13.5, 1.25],
}
const buffers = new WeakMap()
const unit = (n) => Math.max(0, Math.min(1, n || 0))

function bank(ctx) {
  if (!buffers.has(ctx)) {
    const entry = { buffer: null }
    buffers.set(ctx, entry)
    fetch(new URL('feedback/contacts.mp3', document.baseURI))
      .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject()))
      .then((data) => ctx.decodeAudioData(data))
      .then((decoded) => {
        entry.buffer = decoded
      })
      .catch(() => buffers.delete(ctx))
  }
  return buffers.get(ctx)
}

export function createFeedback(settings) {
  const bus = feedbackBus()
  if (!bus || typeof document === 'undefined') return { update() {}, pause() {}, dispose() {} }
  const ctx = bus.context
  const asset = bank(ctx)
  const voices = new Set()
  const processed = new WeakMap()
  let draw = 0,
    gripped = false
  let wind,
    skid,
    disposed = false
  const smooth = (param, value, span = 0.038) => param.setTargetAtTime(value, ctx.currentTime, span)

  function play(name, level, rate, pan, cutoff = 14500, loop = false) {
    const [start, length] = clips[name]
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    const stereo = ctx.createStereoPanner()
    source.buffer = asset.buffer
    source.playbackRate.value = rate
    gain.gain.value = level
    filter.type = 'lowpass'
    filter.frequency.value = cutoff
    filter.Q.value = 0.75
    stereo.pan.value = pan
    source.connect(filter).connect(stereo).connect(gain).connect(bus)
    const voice = {
      source,
      gain: gain.gain,
      pitch: source.playbackRate,
      pan: stereo.pan,
      cutoff: filter.frequency,
    }
    voices.add(voice)
    source.onended = () => {
      gain.disconnect()
      voices.delete(voice)
    }
    // Some decoders keep encoder delay samples.
    const offset = start + (asset.buffer.duration > 15.02 ? 1105 / 48000 : 0)
    if (loop) {
      source.loop = true
      source.loopStart = offset
      source.loopEnd = offset + length
      source.start(0, offset)
    } else source.start(0, offset, length)
    return voice
  }

  function stop(node) {
    if (!node || !voices.delete(node)) return
    smooth(node.gain, 0, 0.006)
    node.source.stop(ctx.currentTime + 0.04)
  }

  function release(f, level) {
    const power = unit(f.launchSpeed / 29)
    const spin = unit(f.launchRPM / 1000)
    const side = f.hand * 0.14
    const snap = play(
      'snap',
      (0.11 + 0.53 * power) * level,
      0.77 + spin * 0.52,
      side,
      3700 + 9900 * power,
    )
    smooth(snap.pan, 0, 0.055)
    if (power < 0.23) return
    const whoosh = play('rush', level * 0.48 * power, 1.13 + power * 0.47, -side, 2600 + 6100 * power)
    smooth(whoosh.pan, side, 0.08)
    smooth(whoosh.pitch, 0.68 + power * 0.38, 0.16)
  }

  function contact(e, level) {
    const force = Math.sqrt(unit(e.strength))
    const loudness = (0.15 + 0.66 * force) * level
    const pan = Math.tanh((e.vel?.x || 0) * 0.06) * 0.34
    const rate = 1.13 - 0.23 * force + Math.sin(e.time * 91) * 0.065
    const { type, material } = e
    if (
      type === 'tree' ||
      type === 'band' ||
      type === 'pole' ||
      type === 'cage' ||
      type === 'chainOut'
    ) {
      play(type === 'band' ? 'cage' : type, loudness, type === 'band' ? rate * 1.23 : rate, pan)
    } else if (type === 'penalty' && material === 'water') {
      play('water', loudness, rate, pan)
    } else if (['land', 'roll', 'skip', 'bounce'].includes(type)) {
      const grass = e.time % 0.2 < 0.1 ? 'grass' : 'turf'
      const floor = ['ice', 'sand', 'snow'].includes(material) ? material : grass
      const wear = type === 'roll' ? 0.56 : type === 'bounce' ? 0.68 : 1
      play(floor, loudness * wear, rate * (type === 'skip' ? 1.26 : 1), pan, 4300 + 9400 * force)
    }
  }

  function update(dt, flight, gesture) {
    if (disposed) return
    const ready = !!asset.buffer && !settings.muted && settings.sfx !== 0 && !document.hidden
    const level = settings.reduced ? 0.58 : 1
    const pull = unit(gesture?.draw)
    const snap = unit(gesture?.snap)
    const speed = pull > draw ? unit(((pull - draw) / Math.max(0.01, dt)) * 0.38) : 0
    if (!gesture || flight) gripped = false
    // A low-power putt can oscillate across the threshold while timing.
    if (!flight && !gripped && pull >= 0.12) {
      gripped = true
      if (ready) play('grip', level * 0.28, 0.79 + 0.26 * speed, 0.22, 4900)
    }
    draw = pull

    // A replay gets a new flight object. Restoring the original object after
    // replay must not repeat its release or contacts, even if muted earlier.
    if (flight) {
      const old = processed.get(flight)
      const events = flight.events
      if (ready) {
        if (old === undefined && flight.time <= 0.25) release(flight, level)
        for (let i = old || 0; i < events.length; i++) {
          const e = events[i]
          // The solver reports first contact and its secondary behavior together.
          if (
            e.type === 'land' &&
            events[i + 1]?.time === e.time &&
            ['roll', 'skip', 'bounce'].includes(events[i + 1].type)
          )
            continue
          contact(e, level)
        }
      }
      processed.set(flight, events.length)
    }
    if (!ready) {
      pause()
      return
    }

    const flying = flight && !flight.done && !flight.grounded
    const sliding = flight && !flight.done && flight.grounded
    if (flying || (!flight && (pull || snap))) {
      wind ??= play('air', 0, 1, 0, 500, true)
      const flow = flying ? unit(flight.airspeed / 33) : 0
      const rim = flying ? unit(Math.abs(flight.spinRate) / 105) : 0
      const lean = flying ? Math.sin(flight.roll) : -0.27 * pull
      const yaw = flying
        ? Math.atan2(flight.vel.x, flight.vel.z) - (flight.launchAzimuth * Math.PI) / 180
        : 0
      const wobble = flying ? unit(flight.wobble * 5) : 0
      const strength = flying
        ? flow * (0.1 + 0.36 * flow + 0.09 * Math.abs(lean) + wobble * 0.1)
        : speed * 0.085 + pull * pull * 0.037 + snap * 0.27
      smooth(wind.gain, strength * level)
      smooth(wind.cutoff, 380 + 2600 * flow + 2100 * rim + 1700 * snap + 710 * pull)
      smooth(wind.pitch, 0.62 + flow * 1.58 + rim * 0.38 + pull * 0.69 + snap * 1.07)
      smooth(wind.pan, lean * -0.46 + 0.35 * Math.sin(yaw), 0.08)
    } else if (wind) {
      stop(wind)
      wind = null
    }

    if (sliding) {
      const velocity = unit(Math.hypot(flight.vel.x, flight.vel.z) / 11)
      const icy = flight.surface === 'ice'
      const flutter = flight.rolling ? 0.8 + 0.2 * Math.sin(flight.spin) : 1
      skid ??= play('skid', 0, 1, 0, 3400, true)
      smooth(skid.pitch, (0.71 + 0.95 * velocity) * (icy ? 1.7 : 1))
      smooth(skid.gain, level * (icy ? 0.21 : 0.39) * Math.sqrt(velocity) * flutter)
      smooth(skid.cutoff, (icy ? 3500 : 1300) + 5500 * velocity)
    } else if (skid) {
      stop(skid)
      skid = null
    }
  }

  function pause() {
    for (const voice of voices) stop(voice)
    wind = skid = null
  }

  function dispose() {
    disposed = true
    pause()
  }
  return { update, pause, dispose }
}
