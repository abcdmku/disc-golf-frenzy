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
  const hz = (putt ? 3.5 : 6.5) + v * (type === 'forehand' ? 0.22 : 0.31)
  const slope = clamp(hyzer, -45, 45) * rad * hand
  const pitch = clamp(nose, -10, 10) * rad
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
    spinRate: hz * 2 * Math.PI * hand * (1 + 0.05 * proficiency),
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
    drag: (0.0062 - speed * 0.00018 + 0.00007 * deficit + 0.011 * Math.abs(pitch)) * (175 / weight),
    lift:
      (0.99 + 0.03 * (disc.glide - 4) + pitch * 0.5) *
      (175 / weight) *
      (1 + clamp(20 - (hole.weather.temp ?? 20), -20, 30) * 0.0008),
  }
}

// Semi-implicit Euler. Dynamic pressure is capped at high speeds, approximating
// pitch settling. Relative wind changes both drag and usable lift. Spin damps bank.
function fly(f, steer) {
  const { pos, vel, hole, disc, active, hand } = f
  const wind = windAt(hole, pos, f.time, f)
  const v = Math.max(Math.hypot(vel.x, vel.z), 0.01)
  const hx = vel.x / v,
    hz = vel.z / v
  const putting = f.type === 'putt'
  const tail = clamp(wind.x * hx + wind.z * hz, -15, 15)
  const cross = clamp(wind.x * hz - wind.z * hx, -15, 15)
  const air = Math.max(0, v - tail * 0.23)
  const pressure = Math.min(1.04, (air / 22) ** 1.75)
  const turn = unit((air - 12 - 0.5 * disc.speed) / 8)
  const spin = Math.max(0.6, Math.abs(f.spinRate) / 90)
  const bank = -disc.turn * turn - (disc.fade + 0.36 * f.deficit) * (1 - turn)
  const shape = putting ? 0.025 : f.type === 'approach' ? 0.42 : 1
  const response = active.turn > 0 ? 1.85 : 1
  const curve = (shape * hand * bank * 0.86 * response) / Math.sqrt(spin)
  const lateral =
    (curve - 6.4 * Math.sin(f.slope)) * unit(v / 19) +
    cross * (putting ? 0.074 : 0.17) * (1 - 0.12 * rank(f.skills.wind)) +
    steer * 5.6 * response
  const drag = f.drag * (v - 0.72 * tail) * Math.abs(v - 0.72 * tail)
  const forward = (active.speed > 0 ? 14.5 : 0) - drag + tail * 0.055
  const decay = 1 - 0.18 * unit((f.time - 5) / 7)
  const lift = pressure * f.lift * Math.cos(f.roll) * (f.landed ? 0.1 : decay)
  const thermal =
    wind.tornado && !active.wind ? wind.intensity * 3.5 * unit(1 - span(wind.tornado, pos) / 14) : 0
  const boost = active.glide > 0 ? 3.65 : 0
  vel.y += DT * (9.81 * (lift - 1) - 0.43 * vel.y + boost + thermal)
  vel.x += DT * (hx * forward + hz * lateral)
  vel.z += DT * (hz * forward - hx * lateral)
  f.roll += DT * 3 * (f.slope - 0.055 * lateral - f.roll)
  f.pitch = f.nose + 0.65 * Math.atan2(vel.y, v)
  f.spinRate *= 1 - DT * 0.068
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

function penalize(f, name) {
  f.distance = 0
  f.penalty = 1
  emit(f, 'penalty')
  stop(f, name + ' +1', f.safe)
}

function checkBasket(f) {
  const {
    pos,
    hole: { basket },
  } = f
  const height = pos.y - basket.y
  const d2 = sq(pos.x - basket.x) + sq(pos.z - basket.z)
  if (height > 1.52 || d2 > sq(0.65)) return false
  if (height < 0.5) {
    if (d2 < sq(0.17)) {
      touch(f)
      emit(f, 'pole')
      stop(f, 'Hit the pole')
      return true
    }
    return false
  }
  touch(f)
  emit(f, 'chains')
  f.scored = true
  Object.assign(pos, basket, { y: basket.y + 0.83 })
  stop(f, 'Chains!', basket)
  return true
}

function checkTrees(f, ground) {
  const { vel, pos, hole } = f
  for (const tree of hole.trees) {
    const dx = pos.x - tree.x,
      dz = pos.z - tree.z
    const r = tree.r + 0.11
    if (pos.y > ground + tree.height || sq(dx) + sq(dz) > sq(r)) continue
    const d = Math.max(0.0001, Math.hypot(dx, dz))
    const nx = dx / d,
      nz = dz / d
    const normal = nx * vel.x + nz * vel.z
    if (normal >= 0) continue
    touch(f)
    emit(f, 'tree')
    pos.x = tree.x + nx * (r + 0.02)
    pos.z = tree.z + nz * (r + 0.02)
    vel.x = 0.35 * (vel.x - 1.68 * normal * nx)
    vel.z = 0.35 * (vel.z - 1.68 * normal * nz)
    vel.y *= 0.42
    f.spinRate *= 0.42
    f.outcome = 'Tree hit'
    break
  }
}

function hitGround(f, ground, material) {
  const { pos, vel, hole } = f
  if (penalties[material]) return penalize(f, penalties[material])
  pos.y = ground + 0.025
  const v = Math.hypot(vel.x, vel.z)
  const ice = material === 'ice'
  const sand = material === 'sand'
  const wet = ['rain', 'hurricane', 'snow'].includes(hole.weather.type)
  if (!f.grounded) {
    const first = !f.landed
    f.landed = true
    touch(f)
    if (first) emit(f, 'land')
    const roll = Math.abs(f.roll) > 0.49 && !sand
    const skip = first && !sand && !roll && v > (wet ? 16 : 11) && -vel.y < v * 0.43
    if (skip) {
      vel.y = clamp(-vel.y * (ice ? 0.45 : 0.27), 0.55, 2.6)
      vel.x *= 0.57
      vel.z *= 0.57
      emit(f, 'skip')
      f.outcome ||= 'Skipped'
      return
    }
    f.grounded = true
    f.rolling = roll
    const transfer = sand ? 0.13 : roll || ice ? 0.62 : wet ? 0.25 : 0.32
    vel.x *= transfer
    vel.z *= transfer
    vel.y = 0
    f.pitch = 0
    f.roll = roll ? Math.sign(f.roll) * 1.26 : 0
    if (roll) emit(f, 'roll')
    f.outcome ||= sand ? 'Sand' : roll ? 'Rolled' : ice ? 'Ice slide' : 'Landed'
    return
  }
  const friction = (sand ? 22 : ice ? 3.6 : f.rolling ? 4 : wet ? 12 : 9.5) * DT
  const factor = Math.max(0, 1 - friction / Math.max(0.01, v))
  vel.x *= factor
  vel.z *= factor
  f.spinRate *= 0.96
  if (v <= friction + 0.1) stop(f, f.outcome)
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
  if (checkBasket(f)) return f
  const ground = terrain(hole, pos.x, pos.z)
  checkTrees(f, ground)
  // Keep a legal relief point a little inland. Never respawn inside a trunk.
  if (
    !penalties[surface(hole, pos, 0.8)] &&
    !hole.trees.some((t) => sq(t.x - pos.x) + sq(t.z - pos.z) < sq(t.r + 0.65))
  ) {
    f.safe.x = pos.x
    f.safe.z = pos.z
  }
  if (!f.contacted) f.distance = span(f.start, pos)
  if (f.grounded || pos.y <= ground + 0.025) hitGround(f, ground, surface(hole, pos))
  if (!f.done && f.time >= 22) penalize(f, 'Recovery')
  return f
}

// A partial line, assuming a neutral release, calm gusts and no player powers.
export function preview(options) {
  const h = options.hole
  const hole = { ...h, weather: { ...h.weather, gust: 0 } }
  const f = createFlight({ ...options, hole, timing: 0 })
  const path = [{ ...f.pos }]
  const goal = span(f.start, hole.basket)
  const stride = goal < 15 ? 4 : 9
  while (!f.done && !f.landed && f.time < 3.25 && f.distance < goal * 0.84) {
    stepFlight(f)
    if (f.tick % stride === 0) path.push({ ...f.pos })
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
  const correction = putt ? 0.6 * clamp(Math.atan2(lateral, Math.max(distance, 1)) / rad, -7, 7) : 0
  // Hard rounds only provide broad power bands, so players refine the shot.
  const steps = putt ? 100 : [approach ? 100 : 20, 20, 10, 10][hole.preset ?? 0]
  const rounding = !putt && hole.preset === 3 ? Math.floor : Math.round
  const power = Math.max(0.05, rounding(hi * steps) / steps)
  return { aim: aim - correction, angle, power, nose: 0, hyzer: 0 }
}
