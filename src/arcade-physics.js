import { driveLevel, enterWarp, travelWarp } from './arcade-warp.js'
import { populate } from './arcade-layout.js'

// All distances in metres, forward is positive Z. The renderer and wall clock
// never enter the run, so a seed and input tape reproduce the same stunts.
export const STEP = 1 / 120
const RAD = Math.PI / 180
const GROUND = 0.65
const LANE = 13
const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi))
const square = (x) => x * x
const level = (n) => clamp(Math.trunc(n || 0), 0, 5)
const dec = (n) => (n <= STEP + 1e-9 ? 0 : n - STEP)

function launch({ levels, disc }, angle, aim, power) {
  power = clamp(power, 0, 1)
  angle = clamp(angle, 8, 46)
  aim = clamp(aim, -16, 16)
  // Even a glancing hit can reach the first line. The bag influences speed
  // and lift slightly, while every style skin uses the same launch stats.
  const speed =
    (32.7 + levels.launch * 2.1 + levels.drive * 1.85 + clamp((disc.speed ?? 5) - 5, -4, 9) * 0.19) *
    (0.65 + 0.35 * power)
  const flat = speed * Math.cos(angle * RAD)
  return {
    power,
    angle,
    aim,
    x: 0,
    y: 3.6,
    z: 0,
    vx: flat * Math.sin(aim * RAD),
    vy: speed * Math.sin(angle * RAD),
    vz: flat * Math.cos(aim * RAD),
  }
}

export function createRun({ seed = 1, levels = {}, disc = {}, angle = 21, aim = 0, power = 1 } = {}) {
  levels = {
    drive: driveLevel(levels.drive),
    launch: level(levels.launch),
    bounce: level(levels.bounce),
    boost: level(levels.boost),
    magnet: level(levels.magnet),
  }
  const run = {
    seed: seed >>> 0,
    disc,
    levels,
    ...launch({ levels, disc }, angle, aim, power),
    speedLimit: 58 + levels.drive * 2.5,
    warp: null,
    zoneOffset: 0,
    jumps: 0,
    slingshots: 0,
    warpMeters: 0,
    distance: 0,
    peakSpeed: 0,
    warpSpeed: 0,
    warpCharge: levels.drive ? 24 + levels.drive * 2 : 0,
    nextWarp: 60,
    tick: 0,
    time: 0,
    done: false,
    grounded: false,
    score: 0,
    bonus: 0,
    hoops: 0,
    combo: 0,
    maxCombo: 0,
    comboTime: 0,
    coins: 0,
    peak: 3.6,
    bounces: 0,
    fuel: 100,
    boosting: false,
    diving: false,
    diveReady: true,
    diveHeld: false,
    diveCooldown: 0,
    rocket: 0,
    magnet: 0,
    portal: 0,
    boostSound: 0,
    objects: [],
    events: [],
  }
  populate(run)
  return run
}

// Simulate just the clear stretch of a launch, leaving the opening ring's
// actual kick and any pilot input up to the player.
export function trajectory(run, { angle = run.angle, aim = run.aim, power = run.power } = {}) {
  const p = {
    ...run,
    ...launch(run, angle, aim, power),
    time: 0,
    tick: 0,
    events: [],
    objects: [],
    nextRow: Infinity,
    warp: null,
    done: false,
    grounded: false,
    diving: false,
    rocket: 0,
    portal: 0,
  }
  const path = []
  while (p.z < 26 && p.time < 2) {
    if (p.tick % 5 === 0) path.push({ x: p.x, y: p.y, z: p.z })
    stepRun(p)
    if (p.bounces > run.bounces) break
  }
  return path
}

function event(r, type, points = 0, object, extra) {
  r.bonus += points
  r.events.push({
    type,
    x: r.x,
    y: r.y,
    z: r.z,
    time: r.time,
    combo: r.combo,
    points,
    objectId: object?.id,
    extra,
  })
}

// Hash each box independently, so choosing a different lane never advances
// the layout generator or changes the contents of a future box.
function surprise(seed, id) {
  let n = Math.imul(seed ^ id, 0x9e3779b1)
  n = Math.imul(n ^ (n >>> 16), 0x85ebca6b)
  return ['rocket', 'magnet', 'bomb', 'portal', 'jackpot'][((n ^ (n >>> 13)) >>> 0) % 5]
}

function gadget(r, o) {
  const type = o.type === 'box' ? surprise(r.seed, o.id) : o.type
  if (r.levels.drive) r.warpCharge = type === 'portal' ? 100 : r.warpCharge + 26
  const points = o.type === 'box' ? 250 : 125
  event(r, o.type, points, o, o.type === 'box' ? type : undefined)
  const pop = (up, forward) => {
    r.diving = false
    r.grounded = false
    r.vy = Math.max(r.vy + 2, up)
    r.vz = Math.max(r.vz, 14) + forward
  }
  switch (type) {
    case 'bomb':
      pop(17.5, 9)
      break
    case 'trampoline':
      pop(21 + 0.45 * r.levels.bounce, 6)
      break
    case 'balloon':
      pop(14, 4)
      r.fuel = Math.min(100, r.fuel + 14)
      break
    case 'portal':
      // A warp is a burst of continuous movement: it still collides with
      // everything along the way. A lifted disc keeps its current altitude.
      r.portal = 0.8
      r.vz = Math.max(34, r.vz + 14)
      r.vy = clamp(r.vy, -3, 4)
      if (r.y < 3) r.vy = 6
      r.grounded = r.diving = false
      break
    case 'rocket':
      r.rocket = 1.1
      r.fuel = Math.min(100, r.fuel + 8)
      pop(6, 7)
      break
    case 'magnet':
      r.magnet = 5 + r.levels.magnet * 0.3
      break
    case 'jackpot':
      r.coins += 12
      r.fuel = 100
      break
  }
}

function gate(r, o) {
  if (r.levels.drive) r.warpCharge += 18
  r.hoops++
  r.combo++
  r.maxCombo = Math.max(r.combo, r.maxCombo)
  r.comboTime = 4
  r.diveCooldown = 0
  r.fuel = Math.min(100, r.fuel + 8)
  r.vz += 2.1
  if (!r.diving) r.vy += Math.min(4, Math.max(0, 3 - r.vy * 0.16))
  if (r.grounded) {
    r.grounded = false
    r.vy = 9
  }
  event(r, 'hoop', 200 + 100 * Math.min(9, r.combo - 1), o)
}

// Test hoops at their plane rather than against a sphere. For a fork, both
// gates belong to one decision: flying through either continues the chain.
function contacts(r, x, y, z) {
  const dx = r.x - x,
    dy = r.y - y,
    dz = r.z - z
  const len = square(dx) + square(dy) + square(dz)
  for (const o of r.objects) {
    if (o.hit || o.z < z - 12 || o.z > r.z + 12) continue
    if (o.type === 'hoop') {
      if (o.z <= z || o.z > r.z) continue
      const t = (o.z - z) / dz
      const px = x + t * dx,
        py = y + t * dy
      const inside = (h) => square(h.x - px) + square(h.y - py) <= square(h.r + 0.12)
      let hit = inside(o) ? o : null
      o.hit = true
      if (o.row != null)
        for (const alt of r.objects) {
          if (alt.hit || alt.type !== 'hoop' || alt.row !== o.row) continue
          alt.hit = true
          if (!hit && inside(alt)) hit = alt
        }
      if (hit) gate(r, hit)
      else {
        r.combo = r.comboTime = 0
        event(r, 'miss', 0, o)
      }
      continue
    }
    // Swept contact keeps tiny pickups hittable through a high-speed warp.
    const t = clamp(((o.x - x) * dx + (o.y - y) * dy + (o.z - z) * dz) / (len || 1), 0, 1)
    const coin = o.type === 'coin'
    const reach = coin ? 0.78 + r.levels.magnet * 0.65 + (r.magnet ? 6 : 0) : 0.8
    if (
      square(x + t * dx - o.x) + square(y + t * dy - o.y) + square(z + t * dz - o.z) >
      square(o.r + reach)
    )
      continue
    o.hit = true
    if (coin) {
      if (r.levels.drive) r.warpCharge += 1.5
      r.coins++
      event(r, 'coin', 20, o)
    } else gadget(r, o)
  }
}

function controls(r, steer, boost, dive) {
  const free = r.time < 0.8 && Math.abs(steer) < 0.01
  // Keep the launch heading on the opening stretch. Active steering takes
  // over immediately, then damps quickly enough to hold a chosen line.
  const lateral = (16 + clamp((r.vz - 30) * 0.2, 0, 6)) * clamp(r.vz / 13, 0, 1)
  r.vx += (steer * lateral - r.vx) * (free ? 0.008 : 0.058)
  // The downward snap wins if both controls are pressed on the same tick.
  // A held dive cannot spend its next charge as soon as a hoop refills it.
  if (dive && !r.diveHeld && r.diveReady) {
    r.diving = true
    r.diveReady = false
    r.diveCooldown = 3.2
    r.vy = -28
    event(r, 'dive')
  }
  r.diveHeld = !!dive
  r.boosting = !!boost && r.fuel > (r.grounded ? 6 : 0) && !r.diving
  if (r.boosting) {
    if (!r.boostSound) event(r, 'boost')
    r.boostSound = 0.32
    r.fuel = Math.max(0, r.fuel - (STEP * 42) / (1 + r.levels.boost * 0.08))
    r.vz += STEP * (9 + r.levels.boost * 0.4)
    if (r.grounded) {
      // A last-second rescue should propel the disc down the track, even
      // when it had almost stopped. Pay for that kick from the fuel tank.
      r.grounded = false
      r.fuel -= 5
      r.vz = Math.max(8, r.vz)
      r.vy = 4
    }
    r.vy += STEP * (25 + 1.1 * r.levels.boost) * clamp((16 - r.vy) / 9, 0, 1)
  }
}

function guide(r, steer) {
  // The magnet nudges the line toward nearby openings. Steering and dives
  // take priority; the player can always break free to pick a different lane.
  if (r.grounded || r.diving || Math.abs(steer) > 0.12 || (!r.magnet && !r.levels.magnet)) return
  const strength = 0.08 * r.levels.magnet + (r.magnet ? 0.65 : 0)
  let nearest,
    weight = Infinity
  for (const o of r.objects) {
    const dz = o.z - r.z
    if (o.hit || o.type !== 'hoop' || dz <= 0 || dz > 16) continue
    const d = square(o.x - r.x) + square(o.y - r.y)
    if (d > square(o.r + 1.5 + strength * 4) || d + dz * 4 >= weight) continue
    nearest = o
    weight = d + dz * 4
  }
  if (!nearest) return
  r.vx += clamp(nearest.x - r.x, -5, 5) * strength * STEP * 24
  if (!r.boosting) r.vy += clamp(nearest.y - r.y, -4, 4) * strength * STEP * 4.5
}

function surface(r) {
  r.y = GROUND
  if (r.grounded || r.vy > 0) return
  const slam = r.diving
  const impact = -r.vy
  r.diving = false
  if (slam) {
    r.vy = 14.5 + r.levels.bounce * 0.28
    r.vz *= 0.82 + 0.032 * r.levels.bounce
  } else {
    r.vy = impact * (0.53 + 0.025 * r.levels.bounce)
    r.vz *= 0.76 + 0.025 * r.levels.bounce
  }
  if (r.vy < 2.7 || r.vz < 7) {
    r.grounded = true
    r.vy = 0
  } else {
    r.bounces++
    event(r, 'bounce', slam ? 75 : 0, undefined, slam ? 'slam' : undefined)
  }
}

export function stepRun(r, { steer = 0, boost = false, dive = false } = {}) {
  if (r.done) return r
  const { x, y, z } = r
  r.time = ++r.tick * STEP
  if (r.warp) {
    travelWarp(r, STEP, boost)
    return r
  }
  r.diveCooldown = dec(r.diveCooldown)
  r.boostSound = dec(r.boostSound)
  r.portal = dec(r.portal)
  r.rocket = dec(r.rocket)
  r.magnet = dec(r.magnet)
  r.comboTime = dec(r.comboTime)
  if (!r.comboTime) r.combo = 0
  steer = clamp(steer, -1, 1)
  controls(r, steer, boost, dive)
  guide(r, steer)
  if (r.grounded) {
    r.vz = Math.max(0, r.vz - STEP * 16)
  } else {
    // A little disc lift keeps fast shots aloft. Drag and the soft ceiling
    // make consecutive boosts trade height for range without losing control.
    const pressure = clamp(square(r.vz / 32), 0, 1.5)
    const lift = pressure * (1.35 + clamp((r.disc.glide ?? 4) - 4, -3, 3) * 0.28)
    const g = r.portal && !r.diving ? 0 : 14 - lift
    r.vy -= g * STEP
    if (r.rocket) {
      r.vz += STEP * 16
      if (!r.diving) r.vy += STEP * 17
    }
    if (r.y > 23) r.vy -= STEP * ((r.y - 23) * 4.5 + Math.max(r.vy, 0) * 1.9)
    // Increasing resistance naturally closes long runs. Upgraded launch
    // pressure carries farther into the headwind. At the end, a trickle
    // of forward glide lets even a spent rider descend into a final skip.
    const headwind = Math.max(0, r.z - 80) / (140 + 19 * r.levels.launch)
    const drag = 0.026 * r.vz + 0.0011 * square(r.vz) + headwind
    r.vz -= STEP * drag * clamp((r.vz - 5) / 8, 0, 1)
  }
  r.vz = clamp(r.vz, 0, r.speedLimit)
  r.vy = clamp(r.vy, -35, 24)
  r.x += r.vx * STEP
  if (Math.abs(r.x) > LANE) {
    r.x = Math.sign(r.x) * LANE
    r.vx *= -0.25
  }
  r.y += r.vy * STEP
  r.z += r.vz * STEP
  contacts(r, x, y, z)
  r.vz = Math.min(r.speedLimit, r.vz)
  r.vy = Math.min(24, r.vy)
  if (r.y <= GROUND) surface(r)
  r.distance = r.z + r.warpMeters
  r.peakSpeed = Math.max(r.peakSpeed, r.vz)
  if (r.levels.drive) {
    r.warpCharge = Math.min(100, r.warpCharge + (r.z - z) * (r.jumps ? 0.32 : 0.86))
    const kind = enterWarp(r, r.portal > 0)
    if (kind) event(r, 'warp', 500 * r.levels.drive, undefined, kind)
  }
  r.peak = Math.max(r.peak, r.y)
  r.score = Math.floor(r.z) + r.bonus
  r.diveReady = !r.diveCooldown && !r.diving && !r.grounded && r.y > 1.1 && r.vz > 11
  if (r.grounded && r.vz <= 0) {
    r.done = true
    r.vx = r.vy = r.vz = 0
    r.boosting = r.diveReady = false
    event(r, 'finish')
  } else populate(r)
  return r
}
