import { terrain } from './courses.js'

// All integration is in metres and seconds. The caller accumulates render time and
// advances integral ticks. Cosmetic data and the wall clock never enter the solver.
export const DT = 1 / 120
export const ABILITIES = {
  speed: { name: 'Speed Boost', cost: 35, duration: 0.65, cooldown: 2.6 },
  glide: { name: 'Glide Boost', cost: 30, duration: 1.8, cooldown: 3.4 },
  turn: { name: 'Turn Boost', cost: 20, duration: 1.3, cooldown: 2 },
  wind: { name: 'Wind Change', cost: 25, duration: 2.2, cooldown: 3.5 },
}
const keys = Object.keys(ABILITIES)
const rad = Math.PI / 180
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const unit = (v) => clamp(v, 0, 1)
const sq = (x) => x * x
const span = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const rank = (level) => unit(((level ?? 1) - 1) / 49)
const counter = () => ({ speed: 0, glide: 0, turn: 0, wind: 0 })
const phases = new Set(['tornado', 'blizzard', 'hurricane'])

export function speedLimit(skills = {}) {
  return clamp(8 + Math.floor(((skills.strength ?? 1) - 1) / 6), 8, 14)
}

// Storm centre and velocity field shared by the renderer and the flight model.
// Before a throw the player sees the t=0 forecast. Every shot has a warning.
export function windAt(hole, pos, time, flight) {
  const { type, wind, gust = 0 } = hole.weather
  const seed = (hole.seed % 997) * 0.017
  const p = seed + 2.9 * time + 0.071 * pos.z - 0.04 * pos.x
  const extreme = phases.has(type)
  const phase = !extreme ? 'calm' : time < 1.5 ? 'warning' : time < 5.5 ? 'active' : 'recovery'
  const intensity = extreme ? 0.2 + 0.8 * unit(Math.min((time - 1.1) / 0.8, 6.5 - time)) : 0
  let x = wind.x + gust * Math.sin(p)
  let z = wind.z + gust * Math.cos(p * 0.61)
  let tornado = null
  if (type === 'tornado') {
    const cx = Math.sin(seed + time * 0.72) * Math.min(hole.width * 0.33, 13)
    const cz = hole.distance * (0.5 + Math.sin(seed - time * 0.4) * 0.13)
    tornado = { x: cx, y: terrain(hole, cx, cz), z: cz }
    const dx = pos.x - cx,
      dz = pos.z - cz
    // Soft core avoids singular velocities at the centre of the vortex.
    const swirl = (200 * intensity) / (64 + sq(dx) + sq(dz))
    x += (dz - 0.22 * dx) * swirl
    z -= (dx + 0.22 * dz) * swirl
  } else if (type === 'hurricane') {
    x += 6 * intensity * Math.cos(seed + time * 1.65)
    z += 6 * intensity * Math.sin(seed + time * 1.65)
  } else if (type === 'blizzard') {
    x += 4 * intensity * Math.sin(p * 1.9)
    z -= 3 * intensity
  }
  if (flight?.active?.wind > 0) {
    const v = Math.max(0.01, Math.hypot(flight.vel.x, flight.vel.z))
    x = (8 * flight.vel.x) / v
    z = (8 * flight.vel.z) / v
  }
  return { x, z, phase, intensity, tornado }
}

export function abilityCost(f, key) {
  if (!Object.hasOwn(ABILITIES, key)) return Infinity
  const discount = f.disc.cyborg && (f.disc.level ?? 1) >= { speed: 1, glide: 5, turn: 10 }[key]
  return ABILITIES[key].cost * (discount ? 0.95 : 1)
}

export function canActivate(f, key) {
  return (
    f.mode === 'frenzy' &&
    !f.done &&
    !f.landed &&
    f.time >= 0.1 &&
    f.time < 9 &&
    f.cooldowns[key] === 0 &&
    f.influence >= abilityCost(f, key)
  )
}

function emit(f, type) {
  f.events.push({ type, time: f.time })
}

function applyInput(f, input) {
  if (f.mode !== 'frenzy' || f.landed) return 0
  const key = input.ability
  if (canActivate(f, key)) {
    f.influence -= abilityCost(f, key)
    f.active[key] = ABILITIES[key].duration
    f.cooldowns[key] = ABILITIES[key].cooldown
    emit(f, key)
  }
  if (f.time < 0.1 || f.time >= 9 || !input.steer) return 0
  const price = DT * 17 * (1 - rank(f.skills.control) * 0.2)
  const steer = clamp(input.steer, -1, 1) * Math.min(f.influence / price, 1)
  f.influence = Math.max(0, f.influence - Math.abs(steer) * price)
  return steer
}

export function createFlight({
  hole,
  mode = 'realistic',
  disc,
  skills = {},
  lie = hole.tee,
  aim = 0,
  power = 1,
  angle = 10,
  nose = 0,
  hyzer = 0,
  timing = 0,
  spinFactor = 1,
  launchWobble = 0,
  type = 'backhand',
  familiarity = 0,
  seed = hole.seed,
}) {
  if (mode !== 'frenzy' && disc.cyborg) throw new Error('Cyborg discs require Frenzy mode')
  if (mode !== 'frenzy' && phases.has(hole.weather.type)) throw new Error('Storms require Frenzy mode')
  const putt = type === 'putt'
  const approach = type === 'approach'
  const hand = type === 'forehand' ? -1 : 1
  const proficiency = rank(skills[putt ? 'putting' : type])
  const deficit = Math.max(0, disc.speed - speedLimit(skills))
  const strength = rank(skills.strength)
  const speed = Math.min(disc.speed, speedLimit(skills))
  const wet = ['rain', 'hurricane'].includes(hole.weather.type)
  const turnFactor =
    (1 - 0.3 * rank(skills.accuracy)) *
    (1 - 0.2 * rank(skills.timing)) *
    (1 - 0.15 * proficiency) *
    (1 - 0.1 * rank(disc.level)) *
    (1 - clamp(familiarity, 0, 0.1))
  const grip = (wet ? 1.14 : 1) * (1 + deficit * 0.06)
  const error = clamp(timing, -1, 1) * turnFactor * grip
  const variation = Math.sin((seed % 65521) * 2.39) * 0.2
  const azimuth = (aim + error * (putt ? 5.5 : 9) * (1 + variation)) * rad
  const elevation = (clamp(angle, -5, 36) - Math.abs(error) * (1.7 - variation)) * rad
  const weight = clamp(disc.weight ?? 175, 150, 180)
  const maxSpeed = 21.4 + speed * 0.42 + 6.86 * strength - 0.41 * deficit
  const cap = putt ? 15 + 1.5 * strength : approach ? 20 + 3 * strength : maxSpeed
  const v =
    cap *
    clamp(power, 0.05, 1) *
    (1 - Math.min(0.22, Math.abs(error) * 0.074)) *
    (1 + (175 - weight) * 0.0015) *
    (type === 'forehand' ? 0.97 : 1)
  const flat = v * Math.cos(elevation)
  const hz =
    ((putt ? 3.5 : 6.5) + v * (type === 'forehand' ? 0.22 : 0.31)) *
    (1 + 0.05 * proficiency) *
    clamp(spinFactor, 0.65, 1.35) *
    (1 - Math.min(0.26, 0.17 * Math.abs(error)))
  const slope = (clamp(hyzer, -45, 45) - error * (putt ? 0.5 : 2.8)) * rad * hand
  const pitch = (clamp(nose, -10, 10) + 1.6 * Math.abs(error)) * rad
  const wobble = (unit(launchWobble) * 7 + 4.5 * Math.abs(error)) * rad
  // Dynamic pressure times planform area per unit mass. Use the same 21 cm
  // diameter for every disc, independent of the screen-space model size.
  const density = (1.204 * 293) / (273 + clamp(hole.weather.temp ?? 20, -30, 45))
  const load = (0.5 * density * Math.PI * sq(0.105)) / (weight * 0.001)
  return {
    mode,
    hole,
    disc,
    skills,
    type,
    hand,
    deficit,
    start: { ...lie },
    lie: { ...lie },
    safe: { ...lie },
    pos: { x: lie.x, y: lie.y + 1.15, z: lie.z },
    vel: { x: flat * Math.sin(azimuth), y: v * Math.sin(elevation), z: flat * Math.cos(azimuth) },
    spin: 0,
    launchSpeed: v,
    launchRPM: hz * 60,
    launchAngle: elevation / rad,
    launchAzimuth: azimuth / rad,
    spinRate: hz * 2 * Math.PI * hand,
    bank: slope,
    attitude: pitch + elevation,
    wobble,
    aoa: pitch,
    airspeed: v,
    load,
    roll: slope,
    pitch: pitch + elevation,
    slope,
    nose: pitch,
    time: 0,
    tick: 0,
    grounded: false,
    landed: false,
    gate: false,
    done: false,
    contacted: false,
    scored: false,
    penalty: 0,
    distance: 0,
    outcome: '',
    events: [],
    influence: mode === 'frenzy' ? 100 : 0,
    cooldowns: counter(),
    active: counter(),
    drag: 0,
    lift: 0,
  }
}

// A reduced-order spinning wing. The direction normal to the flight plate
// precesses as pitching moments overcome the disc's angular momentum.
function fly(f, steer) {
  const { pos, vel, hole, disc, active, hand } = f
  const wind = windAt(hole, pos, f.time, f)
  const horizontal = Math.max(Math.sqrt(sq(vel.x) + sq(vel.z)), 1e-6)
  const hx = vel.x / horizontal,
    hz = vel.z / horizontal
  const ax = vel.x - wind.x,
    ay = vel.y - (active.wind > 0 ? 2.8 : 0),
    az = vel.z - wind.z
  const air2 = sq(ax) + sq(ay) + sq(az)
  const air = Math.sqrt(Math.max(1e-8, air2))
  f.airspeed = air
  const pressure = f.load * air2
  const putting = f.type === 'putt',
    approach = f.type === 'approach'
  const response = active.turn > 0 ? 1.9 : 1
  const spin = clamp(Math.abs(f.spinRate) / 90, 0.4, 1.6)
  f.spinRate *= 1 - DT * (0.035 + 0.00165 * air + 0.3 * f.wobble)
  if (!f.contacted) {
    // Blend turn into fade as the disc falls below its rated cruising speed.
    // Faster spin resists changes in bank, including the early turn.
    const trim = 15.6 + disc.speed * 0.57 + f.deficit * 0.5
    const speedRatio = air / trim
    const turn = unit((speedRatio - 0.91) * 5)
    const fade = unit((1.08 - speedRatio) * 4.6)
    const shape = putting ? 0.036 : approach ? 0.48 : 1
    const moment = 0.24 * disc.turn * turn + 0.34 * (disc.fade + 0.28 * f.deficit) * fade
    const gyro = clamp(pressure / 47, 0.16, 1.12) / spin
    f.bank = clamp(
      f.bank +
        DT *
          (hand * shape * moment * gyro * response - 0.6 * (f.bank - f.slope) - steer * response * 0.32),
      -1.36,
      1.36,
    )
    const path = Math.atan2(vel.y, horizontal)
    f.attitude +=
      DT * clamp((path + f.nose - f.attitude) / spin - 0.092 * unit((pressure - 55) / 35), -0.35, 0.35)
    f.wobble *= 1 - DT * (1.85 + 0.7 * spin)
    f.roll = f.bank + f.wobble * Math.sin(1.42 * f.spin)
    f.pitch = f.attitude + f.wobble * Math.cos(1.42 * f.spin)
  }
  // Lift lies in the plane of the normal and the incoming air, exactly
  // perpendicular to the relative velocity. Drag acts opposite that velocity.
  const side = -Math.sin(f.roll)
  const rise = Math.cos(f.roll)
  const fore = -rise * Math.sin(f.pitch)
  const nx = fore * hx + side * hz,
    ny = rise * Math.cos(f.pitch),
    nz = fore * hz - side * hx
  const sinA = clamp(-(nx * ax + ny * ay + nz * az) / air, -1, 1)
  const angle = Math.asin(sinA)
  f.aoa = angle
  // The lift and drag curves are tuned for the game's disc ratings. At
  // high incidence the plate still catches air while its lift breaks down.
  const stall = unit((Math.abs(angle) - 0.32) / 0.7)
  const cl = clamp(0.149 + 0.015 * (disc.glide - 4) + 1.47 * angle, -0.45, 0.61)
  const cd =
    0.054 -
    0.0024 * disc.speed +
    0.22 * cl * cl +
    0.4 * sinA * sinA +
    0.14 * f.wobble +
    0.002 * f.deficit
  f.lift = pressure * cl * (1 - stall) * (f.landed ? 0.15 : 1)
  f.drag = pressure * cd
  const normal = f.lift / Math.sqrt(Math.max(0.001, 1 - sq(sinA)))
  const along = (normal * sinA - f.drag) / air
  const thrust = active.speed > 0 ? 21 : 0
  const steering = steer * 5.6 * response
  const thermal =
    wind.tornado && !active.wind ? wind.intensity * 3.5 * unit(1 - span(wind.tornado, pos) / 14) : 0
  const boost = active.glide > 0 ? 3.65 : 0
  vel.y += DT * (ny * normal + ay * along - 9.81 + boost + thermal)
  vel.x += DT * (nx * normal + ax * along + hx * thrust + hz * steering)
  vel.z += DT * (nz * normal + az * along + hz * thrust - hx * steering)
}

function surface(hole, pos, margin = 0) {
  if (
    Math.abs(pos.x) + margin > hole.width / 2 ||
    pos.z < -15 + margin ||
    pos.z > hole.distance + 140 - margin
  )
    return 'out'
  for (const h of hole.hazards) {
    if (sq(pos.x - h.x) + sq(pos.z - h.z) < sq(h.r + margin)) return h.type
  }
  return hole.weather.type === 'blizzard' ? 'ice' : 'grass'
}

const penalties = { water: 'Water', ravine: 'Ravine', out: 'Out of bounds' }
const discRadius = 0.108
const rimHeight = 0.012
function rimClearance(bank, pitch) {
  // Project the circular rim onto the contact normal. Directly adding bank
  // and pitch offsets would make a steeply tilted disc taller than its rim.
  return rimHeight + discRadius * Math.sqrt(Math.max(0, 1 - sq(Math.cos(bank) * Math.cos(pitch))))
}

// Impact snapshots are immutable with respect to later integration. Replays,
// debris and sound all see the same contact speed and world coordinates.
function impact(f, type, material, speed) {
  f.events.push({
    type,
    time: f.time,
    pos: { ...f.pos },
    vel: { ...f.vel },
    material,
    strength: unit(speed / 12),
  })
}

function touch(f) {
  if (!f.contacted) {
    f.contacted = true
    f.distance = span(f.start, f.pos)
  }
}

function stop(f, outcome, lie = f.pos) {
  f.done = true
  f.outcome = outcome
  f.lie = { x: lie.x, y: terrain(f.hole, lie.x, lie.z), z: lie.z }
  f.vel.x = f.vel.y = f.vel.z = 0
}

function penalize(f, material) {
  f.distance = 0
  f.penalty = 1
  impact(f, 'penalty', material, Math.hypot(f.vel.y, f.vel.x, f.vel.z))
  stop(f, (penalties[material] || 'Recovery') + ' +1', f.safe)
}

// Segment vs upright cylinder, measured from the start of this tick. Also
// intersect its vertical extent so the rim cannot tunnel through a thin cap
// on a diving shot. Only nearby obstacles pay for the quadratic.
function sweep(f, center, radius, bottom, top) {
  const { pos, vel } = f
  const x = pos.x - center.x - vel.x * DT
  const z = pos.z - center.z - vel.z * DT
  const y = pos.y - vel.y * DT
  const speed2 = sq(vel.x) + sq(vel.z)
  const b = x * vel.x + z * vel.z
  const c = sq(x) + sq(z) - sq(radius)
  const disc = sq(b) - speed2 * c
  if (disc < 0 || (speed2 < 1e-9 && c > 0)) return
  const root = Math.sqrt(disc)
  const entry = speed2 > 1e-9 ? (-b - root) / speed2 : -Infinity
  const leave = speed2 > 1e-9 ? (-b + root) / speed2 : Infinity
  if (Math.abs(vel.y) < 1e-8 && (y < bottom || y > top)) return
  const up = vel.y > 0
  const start = Math.abs(vel.y) < 1e-8 ? -Infinity : ((up ? bottom : top) - y) / vel.y
  const end = Math.abs(vel.y) < 1e-8 ? Infinity : ((up ? top : bottom) - y) / vel.y
  const t = Math.max(0, entry, start)
  if (t > Math.min(DT, leave, end)) return
  const dx = x + vel.x * t
  const dz = z + vel.z * t
  const d = Math.max(1e-6, Math.hypot(dx, dz))
  const cap = start >= 0 && start > entry
  if (!cap && vel.x * dx + vel.z * dz >= 0) return
  return { t, x: cap ? 0 : dx / d, z: cap ? 0 : dz / d, y: cap ? (up ? -1 : 1) : 0 }
}

function rewindTo(f, t) {
  f.pos.x -= f.vel.x * (DT - t)
  f.pos.y -= f.vel.y * (DT - t)
  f.pos.z -= f.vel.z * (DT - t)
}

// Resolve normal compression separately from the glancing component. Friction
// between the rim and a trunk or steel band can also redirect the rebound.
function deflect(f, hit, type, material, outcome) {
  const { pos, vel } = f
  rewindTo(f, hit.t)
  touch(f)
  const speed = Math.hypot(vel.x, vel.y, vel.z)
  const closing = -(vel.x * hit.x + vel.y * hit.y + vel.z * hit.z)
  impact(f, type, material, closing + 0.18 * speed)
  // A disc can rest on the basket roof without scoring. Resolve tiny
  // cap bounces as a stable lie rather than an endless series of taps.
  if (hit.y > 0 && speed < 1.3) {
    f.landed = true
    f.spinRate = 0
    // A vertical drop onto a tree has no playable lie directly below.
    if (material === 'wood') return stop(f, outcome, f.safe)
    return stop(f, type === 'band' ? 'On top of the basket' : outcome)
  }
  const wood = material === 'wood'
  const chains = material === 'chain'
  const rebound = chains ? 0.08 : wood ? 0.28 : 0.39
  const glancing = unit(1 - closing / Math.max(0.01, speed))
  const tangent = (chains ? 0.27 : wood ? 0.48 : 0.58) + 0.27 * glancing
  const rim = clamp(f.spinRate * discRadius * 0.12, -speed * 0.16, speed * 0.16)
  const impulse = (tangent + rebound) * closing
  vel.x = tangent * vel.x + impulse * hit.x + rim * hit.z
  vel.y = tangent * vel.y + impulse * hit.y
  vel.z = tangent * vel.z + impulse * hit.z - rim * hit.x
  f.spinRate *= 0.48 + 0.35 * glancing
  f.roll += 0.27 * ((vel.x * hit.z - vel.z * hit.x) / Math.max(speed, 1))
  pos.x += hit.x * 0.002
  pos.y += hit.y * 0.002
  pos.z += hit.z * 0.002
  f.outcome = outcome
}

function catchDisc(f, t) {
  rewindTo(f, t)
  touch(f)
  impact(f, 'chains', 'chain', Math.hypot(f.vel.x, f.vel.y, f.vel.z))
  const { basket } = f.hole
  f.scored = true
  Object.assign(f.pos, basket, { y: basket.y + 0.83 })
  stop(f, 'Chains!', basket)
}

function checkBasket(f) {
  const {
    pos,
    vel,
    hole: { basket },
  } = f
  const dx = pos.x - basket.x,
    dz = pos.z - basket.z
  if (Math.abs(dx) > 1.3 || Math.abs(dz) > 1.3) return
  const base = basket.y
  const y = pos.y - base
  const h = rimClearance(f.roll, f.pitch)
  const radius = Math.hypot(dx, dz)
  const prevY = y - vel.y * DT

  // A putt dropped over the tray rim can settle in the cage without first
  // striking a chain. Shots arriving below the lip bounce off exposed steel.
  const lip = 0.705 + h
  if (prevY > lip && y <= lip && radius < 0.57 - discRadius) {
    catchDisc(f, (lip - prevY) / vel.y)
    return
  }
  const cageRadius = 0.46 + 0.11 * unit((y - 0.46) / 0.2) + discRadius
  const cage = sweep(f, basket, cageRadius, base + 0.4 - h, base + lip)
  if (cage) return deflect(f, cage, 'cage', 'steel', 'Hit the cage')
  const band = sweep(f, basket, 0.53 + discRadius, base + 1.445 - h, base + 1.615 + h)
  if (band) return deflect(f, band, 'band', 'steel', 'Top band')

  // The hanging chain curtain widens towards the crown. A deep hit pulls
  // multiple chains across the disc. Fast glancing blows can slip out.
  if (y > lip && y < 1.445 - h) {
    const chainRadius = 0.15 + 0.34 * unit((y - 0.71) / 0.735) + discRadius
    const hit = sweep(f, basket, chainRadius, base + lip, base + 1.445 - h)
    if ((hit || radius <= chainRadius) && !f.chainOut) {
      const speed = Math.hypot(vel.x, vel.z)
      const offset = Math.abs(dx * vel.z - dz * vel.x) / Math.max(0.01, speed)
      const retained = 0.97 - 0.28 * unit((speed - 7) / 16) - 0.06 * Math.abs(Math.sin(f.roll))
      if (offset < chainRadius * retained) {
        catchDisc(f, hit?.t ?? DT)
        return
      }
      if (hit) {
        f.chainOut = true
        return deflect(f, hit, 'chainOut', 'chain', 'Chain out')
      }
    }
  }

  const post = y < 1.445 ? 0.07 : 0.031
  const pole = sweep(f, basket, post + discRadius, base - h, base + 2.6 + h)
  if (pole) deflect(f, pole, 'pole', 'steel', 'Hit the pole')
}

function checkTrees(f) {
  const { pos, hole } = f
  for (const tree of hole.trees) {
    const radius = tree.r + discRadius
    if (Math.abs(pos.x - tree.x) > radius + 0.65 || Math.abs(pos.z - tree.z) > radius + 0.65) continue
    const floor = terrain(hole, tree.x, tree.z)
    const hit = sweep(f, tree, radius, floor - 0.25, floor + tree.height)
    if (hit) return deflect(f, hit, 'tree', 'wood', 'Tree hit')
  }
}

// Local grade drives both the landing impulse and the subsequent downhill
// acceleration. Sampling along both axes supports sidehill greens too.
function grade(hole, x, z) {
  const dx = (terrain(hole, x + 0.12, z) - terrain(hole, x - 0.12, z)) / 0.24
  const dz = (terrain(hole, x, z + 0.12) - terrain(hole, x, z - 0.12)) / 0.24
  const scale = 1 / Math.hypot(1, dx, dz)
  return { x: -dx * scale, y: scale, z: -dz * scale }
}

function groundMotion(f, ground, normal, material) {
  const { pos, vel } = f
  const ice = material === 'ice'
  const sand = material === 'sand'
  const wet = f.hole.weather.type === 'rain' || f.hole.weather.type === 'hurricane'
  const grip = sand ? 22 : ice ? 2.55 : material === 'snow' ? 14 : wet ? 11 : 8.8
  const resistance = f.rolling && !sand ? (ice ? 2.1 : 3.35) : grip
  const speed = Math.max(0.001, Math.hypot(vel.x, vel.z))
  const slopePitch = Math.atan2(-(vel.x * normal.x + vel.z * normal.z), speed * normal.y)
  const slopeRoll = Math.atan2(vel.x * normal.z - vel.z * normal.x, speed * normal.y)
  // Static grip stops a slowly settling disc even on a sloped lie.
  if (speed <= DT * resistance + 0.11) {
    f.pitch = slopePitch
    f.roll = slopeRoll
    f.spinRate = 0
    f.rolling = false
    pos.y = ground + rimHeight / normal.y
    return stop(f, f.outcome)
  }
  const speedAfter = Math.max(0, speed - DT * (resistance + speed * speed * 0.016))
  let turn = 0
  if (f.rolling) {
    // An on-edge disc tracks straight at speed, curls as it slows, then
    // flops onto the flight plate and skids to a stop.
    const lean = Math.sign(f.roll)
    turn = -lean * (ice ? 0.18 : 0.3 + 0.64 * unit((7 - speed) / 6))
    f.roll += DT * 8 * (lean * (0.54 + 0.92 * unit((speed - 1.8) / 5)) + slopeRoll - f.roll)
    f.spinRate += DT * 10 * ((lean * speed) / discRadius - f.spinRate)
    if (sand || speed < 2.4) f.rolling = false
  } else {
    turn = -f.spinRate * 0.0015
    f.roll += DT * 14 * (slopeRoll - f.roll)
    f.spinRate *= 1 - DT * (ice ? 1.25 : 4.8)
  }
  f.pitch += DT * 12 * (slopePitch - f.pitch)
  const c = (Math.cos(turn * DT) * speedAfter) / speed
  const s = (Math.sin(turn * DT) * speedAfter) / speed
  const g = 9.81 * normal.y * DT
  const x = c * vel.x + s * vel.z + normal.x * g
  vel.z = c * vel.z - s * vel.x + normal.z * g
  vel.x = x
  vel.y = -(normal.x * vel.x + normal.z * vel.z) / normal.y
  pos.y = ground + rimClearance(f.roll - slopeRoll, f.pitch - slopePitch) / normal.y
}

function hitGround(f, ground) {
  const { pos, vel, hole } = f
  const n = grade(hole, pos.x, pos.z)
  const horizontal = Math.max(0.01, Math.hypot(vel.x, vel.z))
  const slopePitch = Math.atan2(-(vel.x * n.x + vel.z * n.z), horizontal * n.y)
  const slopeRoll = Math.atan2(vel.x * n.z - vel.z * n.x, horizontal * n.y)
  const bank = f.roll - slopeRoll
  const pitch = f.pitch - slopePitch
  const height = rimClearance(bank, pitch) / n.y
  if (!f.grounded && pos.y > ground + height) return

  // Resolve first contact at the rim, even if this tick ended underground.
  const down = Math.max(0, -(vel.x * n.x + vel.y * n.y + vel.z * n.z))
  if (!f.grounded && down > 0.01) {
    rewindTo(f, Math.max(0, DT - ((ground + height - pos.y) * n.y) / down))
    ground = terrain(hole, pos.x, pos.z)
  }
  pos.y = ground + height
  let material = surface(hole, pos)
  if (material === 'grass' && hole.weather.type === 'snow') material = 'snow'
  f.surface = material
  if (penalties[material]) return penalize(f, material)
  if (f.grounded) return groundMotion(f, ground, n, material)

  const first = !f.landed
  f.landed = true
  touch(f)
  if (first) impact(f, 'land', material, down + horizontal * 0.3)
  const ice = material === 'ice'
  const soft = material === 'sand' || material === 'snow'
  const wet = hole.weather.type === 'rain' || hole.weather.type === 'hurricane'
  const grip = soft ? 1.45 : wet ? 1.14 : ice ? 0.38 : 1
  // Remove the closing velocity along the terrain normal before applying
  // restitution. Spin and bank determine the lateral kick at the lower edge.
  const tx = vel.x + n.x * down,
    tz = vel.z + n.z * down
  const speed = Math.hypot(tx, tz)
  const glide = speed / Math.max(0.01, speed + down)
  const spin = unit((Math.abs(f.spinRate) * discRadius) / 8)
  const edge = Math.sin(bank)
  const canRoll = !soft && speed > 4 && Math.abs(bank) > (ice ? 0.83 : 0.52) && glide > 0.55
  const skips = f.skips ?? 0
  const canSkip =
    !soft &&
    !canRoll &&
    speed > (ice ? 6 : 11.5 + (wet ? 3.2 : 0) - 2.9 * spin) &&
    down < speed * (0.41 + 0.11 * spin + (ice ? 0.25 : 0) - (wet ? 0.11 : 0)) &&
    skips < 2 &&
    (first || ice || speed > 14)
  const bounce = first && !soft && !canRoll && !canSkip && down > 5.8
  let lift = 0
  let transfer = clamp(1 - (1 - glide) * 1.4 * grip, 0.22, 0.89)
  if (canRoll) {
    impact(f, 'roll', material, speed)
    f.rolling = true
    transfer *= 0.74 + 0.12 * Math.sign(f.spinRate * bank)
    f.outcome ||= 'Rolled'
  } else if (canSkip || bounce) {
    impact(f, canSkip ? 'skip' : 'bounce', material, down + speed * 0.4)
    f.skips = skips + 1
    const restitution = (ice ? 0.53 : wet ? 0.22 : 0.31) * (1 - 0.27 * skips)
    lift = canSkip
      ? clamp(down * restitution + speed * spin * 0.03, 0.32, 2.85)
      : Math.min(down * restitution * 0.7, 1.9)
    transfer *= canSkip ? 0.89 : 0.71
    f.roll = slopeRoll + bank * 0.63
    f.pitch = slopePitch + Math.min(0.22, 0.5 * Math.atan2(lift, Math.max(1, speed * transfer)))
    pos.y = ground + rimClearance(f.roll - slopeRoll, f.pitch - slopePitch) / n.y
    f.outcome ||= canSkip ? 'Skipped' : 'Bounced'
  } else {
    transfer *= soft ? 0.28 : ice ? 0.87 : wet ? 0.39 : 0.54
    f.outcome ||= ice ? 'Ice slide' : soft ? (material === 'snow' ? 'Snow' : 'Sand') : 'Landed'
  }
  const kick = -grip * (edge * (canRoll ? 0.19 : 0.32) + Math.sign(f.spinRate) * spin * 0.045)
  const c = transfer * Math.cos(kick),
    s = transfer * Math.sin(kick)
  vel.x = c * tx + s * tz + n.x * lift
  vel.z = c * tz - s * tx + n.z * lift
  vel.y = (lift - n.x * vel.x - n.z * vel.z) / n.y
  f.spinRate *= soft ? 0.3 : ice ? 0.91 : 0.68
  f.grounded = lift === 0
}

function move(f) {
  f.pos.x += DT * f.vel.x
  f.pos.y += DT * f.vel.y
  f.pos.z += DT * f.vel.z
  f.time = ++f.tick * DT
  f.spin += DT * f.spinRate
}

export function stepFlight(f, input = {}) {
  if (f.done) return f
  const { pos, hole } = f
  if (!f.grounded) fly(f, applyInput(f, input))
  move(f)
  if (f.mode === 'frenzy') {
    for (const key of keys) {
      f.active[key] = f.active[key] <= DT + 1e-9 ? 0 : f.active[key] - DT
      f.cooldowns[key] = f.cooldowns[key] <= DT + 1e-9 ? 0 : f.cooldowns[key] - DT
    }
    const gate = hole.gate
    if (
      !f.landed &&
      !f.gate &&
      gate &&
      sq(pos.x - gate.x) + sq(pos.z - gate.z) + sq(pos.y - gate.y) < 9
    ) {
      f.gate = true
      f.influence = Math.min(100, f.influence + 30)
      emit(f, 'gate')
    }
  }
  checkBasket(f)
  if (f.done) return f
  checkTrees(f)
  if (f.done) return f
  const ground = terrain(hole, pos.x, pos.z)
  // Keep a legal relief point a little inland. Never respawn inside a trunk.
  if (
    !penalties[surface(hole, pos, 0.8)] &&
    !hole.trees.some((t) => sq(t.x - pos.x) + sq(t.z - pos.z) < sq(t.r + 0.65))
  ) {
    f.safe.x = pos.x
    f.safe.z = pos.z
  }
  if (!f.contacted) f.distance = span(f.start, pos)
  if (f.grounded || pos.y <= ground + 0.2) hitGround(f, ground)
  // Keep wide anhyzers and gust-driven returns playable. Stop a runaway
  // only when it's far outside the course and still travelling away.
  if (
    !f.done &&
    ((Math.abs(pos.x) > hole.width / 2 + 62 && pos.x * f.vel.x > 0) ||
      (pos.z < -77 && f.vel.z < 0) ||
      (pos.z > hole.distance + 202 && f.vel.z > 0))
  ) {
    f.surface = 'out'
    penalize(f, 'out')
  }
  if (!f.done && f.time >= 22) penalize(f, 'recovery')
  return f
}

// A partial line, assuming a neutral release, calm gusts and no player powers.
export function preview(options) {
  const h = options.hole
  const hole = { ...h, weather: { ...h.weather, gust: 0 } }
  const f = createFlight({ ...options, hole, timing: 0 })
  const path = [{ ...f.pos }]
  const goal = span(f.start, hole.basket)
  while (!f.done && !f.contacted && f.time < 4.25 && f.distance < goal * 0.84) {
    stepFlight(f)
    // Sample every step near the hand, then spread samples farther apart.
    // Show the first collision, leaving any ricochets and ground play open.
    if (f.done || f.distance >= goal * 0.84) break
    const stride = f.tick <= 12 ? 1 : f.tick <= 48 ? 3 : goal < 15 ? 5 : 9
    if (f.contacted || f.tick % stride === 0) path.push({ ...f.pos })
  }
  return path
}

// Solve for a comfortable release power on a clear, straight line. On drives
// leave a short approach. For putts estimate the crosswind correction as well.
// The actual shot always uses player timing, obstacles and live wind.
export function suggest(options) {
  const { hole, lie = hole.tee, type = 'backhand' } = options
  const target = hole.basket
  const distance = span(lie, target)
  const putt = type === 'putt'
  const approach = type === 'approach'
  const bearing = Math.atan2(target.x - lie.x, target.z - lie.z)
  const grade = Math.atan2(target.y - lie.y, Math.max(distance, 1)) / rad
  const loft = putt ? clamp(5 + 0.95 * distance, 6, 18) : approach ? 13 : 10
  const angle = Math.round(clamp(loft + grade, 1, 28))
  const aim = bearing / rad,
    hx = Math.sin(bearing),
    hz = Math.cos(bearing)
  const targetRange = putt ? distance : Math.max(1, distance - (approach ? 3 : 7))
  const targetY = lie.y + ((target.y - lie.y) * targetRange) / Math.max(0.01, distance) + (putt ? 1 : 0)
  // For long shots the suggested power is a still-air estimate. Players must
  // compensate for the forecast or lay up short of hazards.
  const calm = { ...hole, weather: { ...hole.weather, type: 'clear', gust: 0, wind: { x: 0, z: 0 } } }
  const launch = { ...options, hole: putt ? hole : calm, aim, angle, nose: 0, hyzer: 0, timing: 0 }
  let lo = 0.05,
    hi = 1,
    lateral = 0
  for (let i = 0; i < 9; i++) {
    const power = (lo + hi) / 2
    const f = createFlight({ ...launch, power })
    let range = 0
    while (range < targetRange && f.time < 12 && (f.pos.y > targetY || f.vel.y > 0)) {
      fly(f, 0)
      move(f)
      range = (f.pos.x - lie.x) * hx + (f.pos.z - lie.z) * hz
    }
    lateral = (f.pos.x - lie.x) * hz - (f.pos.z - lie.z) * hx
    if (range < targetRange) lo = power
    else hi = power
  }
  // Wind reading adds a small adjustment on the tee. Once the player has
  // released the disc, all skill levels see exactly the same air mass.
  const reading = rank(options.skills?.wind)
  const wind = hole.weather.wind
  const crosswind = wind.x * hz - wind.z * hx
  const correction = putt
    ? (0.6 + 0.12 * reading) * clamp(Math.atan2(lateral, Math.max(distance, 1)) / rad, -7, 7)
    : reading * clamp(crosswind * 0.27, -2, 2)
  // Hard rounds only provide broad power bands, so players refine the shot.
  const steps = putt ? 100 : [approach ? 100 : 20, 20, 10, 10][hole.preset ?? 0]
  const rounding = !putt && hole.preset === 3 ? Math.floor : Math.round
  const power = Math.max(0.05, rounding(hi * steps) / steps)
  return { aim: aim - correction, angle, power, nose: 0, hyzer: 0 }
}
