// Times are seconds in fairway.mp3. One decoded buffer covers the entire SFX bank.
// Each row is [start, end, rate, level]. Layering short cuts gives the four powers
// distinct cues while keeping their transients lined up with the simulation.
const cues = {
  click: [[0.05, 0.41, 1, 0.24]],
  error: [[0.05, 0.41, 0.53, 0.33]],
  throw: [[0.55, 2.49, 1.13, 0.61]],
  chains: [
    [2.55, 4.39, 0.83, 1],
    [4.55, 5, 1.27, 0.32],
  ],
  land: [[4.55, 5, 0.97, 0.55]],
  penalty: [
    [4.55, 5, 0.68, 0.58],
    [8.05, 9.6, 0.57, 0.29],
  ],
  egg: [[5.05, 7.95, 1, 0.83]],
  xp: [[6.31, 7.95, 1.54, 0.77]],
  coin: [[12.55, 14.95, 1.3, 0.53]],
  win: [
    [12.55, 14.95, 1, 0.71],
    [5.05, 7.95, 1.23, 0.44],
  ],
  gate: [
    [8.05, 9.6, 1.58, 0.49],
    [6.31, 7.95, 1.22, 0.55],
  ],
  speed: [
    [0.96, 2.49, 1.83, 0.85],
    [8.05, 9.6, 1.47, 0.35],
  ],
  glide: [
    [6.31, 7.95, 0.88, 0.72],
    [0.94, 2.49, 0.63, 0.25],
  ],
  turn: [[8.05, 9.6, 1.12, 0.45]],
  wind: [
    [0.94, 2.49, 0.55, 0.81],
    [6.31, 7.95, 0.58, 0.51],
  ],
  weather: [[0.94, 2.49, 0.47, 0.39]],
  thunder: [[57.05, 62.4, 1, 0.64]],
  siren: [[10.05, 12.45, 1.7, 0.91]],
}

let settings = {}
let scene = 'home',
  weather,
  world
let context, master, music, effects, warning, filter
export function feedbackBus() {
  return effects
}
let track, bank, bed, alarm, assets, pendingWarning
const clamp = (n) => Math.max(0, Math.min(1, Number(n) || 0))

// Start HTTP requests early, but the browser's audio device opens on user input.
export function setupAudio(options) {
  updateAudio(options)
  if (assets || typeof document === 'undefined') return
  const load = async (file) => {
    try {
      const response = await fetch(new URL('audio/' + file + '.mp3', document.baseURI))
      if (response.ok) return await response.arrayBuffer()
    } catch {
      /* Offline or blocked audio must never interrupt a round. */
    }
  }
  assets = { bank: load('fairway'), music: load('green') }
  document.addEventListener('visibilitychange', () => {
    if (!context) return
    if (document.hidden) {
      stopAlarm()
      context.suspend().catch(() => {})
    } else context.resume().catch(() => {})
  })
}

function gain(destination, amount = 0) {
  const node = context.createGain()
  node.gain.value = amount
  node.connect(destination)
  return node
}

function fade(param, value, seconds = 0.018) {
  param.setTargetAtTime(value, context.currentTime, seconds)
}

export function updateAudio(options) {
  settings = options || {}
  if (!context) return
  fade(master.gain, settings.muted ? 0 : clamp(settings.master ?? 1))
  fade(effects.gain, clamp(settings.sfx ?? 0.65))
  fade(warning.gain, clamp(settings.siren ?? 0.4) * (settings.reduced ? 0.46 : 1))
  if (settings.muted || settings.siren === 0 || settings.sfx === 0) stopAlarm()
  mixMusic()
}

export function unlockAudio() {
  if (typeof window === 'undefined') return
  if (!context) {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    if (!assets) setupAudio(settings)
    try {
      context = new Audio()
    } catch {
      return
    }
    const limiter = context.createDynamicsCompressor()
    limiter.threshold.value = -6
    limiter.knee.value = 6
    limiter.ratio.value = 12
    limiter.connect(context.destination)
    master = gain(limiter)
    music = gain(master)
    effects = gain(master)
    warning = gain(effects)
    filter = context.createBiquadFilter()
    filter.type = 'lowpass'
    filter.Q.value = 0.5
    filter.connect(music)
    updateAudio(settings)

    // Decode independently so a single bad file cannot silence both channels.
    const decode = async (bytes) => {
      const data = await bytes
      if (data) return context.decodeAudioData(data)
    }
    decode(assets.bank)
      .then((buffer) => {
        if (!buffer) return
        bank = buffer
        ambience()
        if (pendingWarning && performance.now() < pendingWarning) sound('siren')
        pendingWarning = null
      })
      .catch(() => {})
    decode(assets.music)
      .then((buffer) => {
        if (!buffer) return
        track = source(buffer, filter, 0, 32, 1, true)
        mixMusic()
      })
      .catch(() => {})
  }
  if (context.state !== 'running') context.resume().catch(() => {})
}

function source(buffer, destination, start, end, rate, loop = false) {
  const node = context.createBufferSource()
  // Some decoders retain the MP3 encoder's leading padding.
  const pad = buffer.duration > (buffer === bank ? 63 : 32) + 0.02 ? 1105 / 48000 : 0
  node.buffer = buffer
  node.playbackRate.value = rate
  node.connect(destination)
  if (loop) {
    node.loop = true
    node.loopStart = start + pad
    node.loopEnd = Math.min(buffer.duration, end + pad)
    node.start(0, node.loopStart)
  } else node.start(0, start + pad, end - start)
  return node
}

function stopAlarm() {
  pendingWarning = null
  if (!alarm) return
  fade(alarm.volume.gain, 0, 0.006)
  alarm.node.stop(context.currentTime + 0.03)
  alarm = null
}

export function sound(name) {
  if (settings.muted || settings.sfx === 0 || typeof document === 'undefined' || document.hidden) return
  const siren = name === 'siren'
  if (siren) {
    stopAlarm()
    if (settings.siren === 0) return
    if (!bank) pendingWarning = performance.now() + 1100
  }
  if (!bank) return
  const rows = name === 'ability' ? cues.speed : cues[name]
  if (!Array.isArray(rows)) return
  for (const [start, end, rate, level] of rows) {
    const volume = gain(siren ? warning : effects, level)
    const node = source(bank, volume, start, end, rate)
    if (siren) alarm = { volume, node }
    node.onended = () => {
      if (alarm?.node === node) alarm = null
      volume.disconnect()
    }
  }
}

function storm() {
  return ['hurricane', 'blizzard', 'tornado'].includes(weather)
}

function mixMusic() {
  const challenge = scene === 'daily' || scene === 'weekly' || scene === 'challenges'
  const paused = scene === 'pause'
  const volume = paused ? 0.14 : scene === 'story' ? 0.39 : weather ? 0.51 : 0.74
  fade(music.gain, volume * clamp(settings.music ?? 0.35), 0.12)
  fade(filter.frequency, paused ? 720 : weather && !storm() && !challenge ? 3700 : 17000, 0.24)
  if (track) fade(track.playbackRate, storm() ? 1.14 : challenge ? 1.06 : 1, 0.55)
}

// [loop start, loop end, playback rate, effects send, low-pass cutoff]
const biomes = [
  [15, 23, 1, 0.16, 8500], // Meadow
  [30, 39, 1, 0.22, 14500], // Woodland birds
  [39, 48, 0.8, 0.14, 1800], // Low gusts
  [48, 57, 0.93, 0.24, 2900], // Alpine forest
  [39, 48, 1.2, 0.2, 5100], // Headlands
]
const conditions = {
  rain: [23, 30, 0.94, 0.26, 15000],
  snow: [48, 57, 0.74, 0.23, 2100],
  blizzard: [48, 57, 1.23, 0.41, 5300],
  hurricane: [23, 30, 1.11, 0.41, 9900],
  tornado: [39, 48, 1.41, 0.35, 6200],
}

function ambience() {
  if (bed) {
    fade(bed.volume.gain, 0, 0.12)
    bed.node.stop(context.currentTime + 0.6)
    bed = null
  }
  if (!weather || !bank) return
  const [start, end, rate, level, cutoff] = conditions[weather] || biomes[world] || biomes[0]
  const volume = gain(effects)
  const air = context.createBiquadFilter()
  air.type = 'lowpass'
  air.frequency.value = cutoff
  air.connect(volume)
  const node = source(bank, air, start, end, rate, true)
  fade(volume.gain, level, 0.25)
  bed = { node, volume }
}

export function setScene(route, weatherType, worldIndex, resume = false) {
  stopAlarm()
  scene = route
  weather = weatherType
  world = worldIndex
  if (context) {
    mixMusic()
    ambience()
  }
  if (!resume && weather === 'tornado') sound('siren')
  else if (!resume && weather === 'hurricane') sound('thunder')
  else if (!resume && storm()) sound('weather')
}
