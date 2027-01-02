import { approachGate, enterGate, openGate, travelWarp } from './arcade-warp.js'
import { populate } from './arcade-layout.js'
import { discById } from './arcade-discs.js'
import { POWERS } from './arcade-powers.js'
import { depthAt, project, metresAt } from './arcade-journey.js'

// All distances in metres, forward is positive Z. The renderer and wall clock
// never enter the run, so a seed and input tape reproduce the same stunts.
export const STEP = 1 / 120
const RAD = Math.PI / 180
const GROUND = 0.65
const LANE = 13
// Rainbow Fever: seconds it lasts, seconds each hoop adds, and the extra pace.
export const FEVER = { time: 4.5, hoop: 0.08, pace: 8 }
const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi))
const square = (x) => x * x
// Each upgrade covers more track per second and more of the journey per throw.
export const MAX_LEVELS = { launch: 40, bounce: 10, boost: 10, magnet: 10 }
export const rateAt = (launch) => 1 + 0.11 * launch
const level = (n, max) => clamp(Math.trunc(n || 0), 0, max)
const dec = (n) => (n <= STEP + 1e-9 ? 0 : n - STEP)

// Disc ratings are centred on 5. Each point of bounce is worth most of an
// upgrade level, so a rubbery disc and the bumper upgrade add together.
const rebound = (r) => r.levels.bounce + (r.stats.bounce - 5) * 0.8

// A clean flick adds a little speed on top of the pull.
function launch({ levels, stats, flick }, angle, aim, power) {
  power = clamp(power, 0, 1)
  angle = clamp(angle, 8, 46)
  aim = clamp(aim, -16, 16)
  // Your own arm is the strongest push of the early game. Pads and poppers
  // start below it, and bounce upgrades raise them past it.
  const speed =
    (44 + levels.launch * 0.14 + (stats.speed - 5) * 1.1) *
    (0.65 + 0.35 * power) *
    (1 + 0.06 * clamp(flick, 0, 1))
  // Extra drive goes into the release, without slamming into the ceiling.
  const flat = speed * Math.cos(angle * RAD) * (1 + levels.launch / 160)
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

export function createRun({
  seed = 1,
  levels = {},
  powers = {},
  ride = 'basic',
  angle = 21,
  aim = 0,
  power = 1,
  flick = 0,
  gems = 0,
  fevers = 0,
  wormholes = 0,
  finds = false,
} = {}) {
  levels = Object.fromEntries(
    Object.entries(MAX_LEVELS).map(([id, max]) => [id, level(levels[id], max)]),
  )
  const { id, stats } = discById(ride)
  powers = Object.fromEntries(
    POWERS.filter((p) => powers[p.id] > 0).map((p) => [
      p.id,
      clamp(Math.trunc(powers[p.id]), 1, p.prices.length),
    ]),
  )
  const run = {
    seed: seed >>> 0,
    ride: id,
    stats,
    levels,
    finds,
    powers,
    uses: {
      rockets: powers.rockets ?? 0,
      charge: powers.charge ?? 0,
      spring: powers.spring ? Math.max(1, powers.spring - 1) : 0,
      gyro: powers.gyro ?? 0,
    },
    // Charges carried, and seconds left of the one in use.
    fevers,
    feversFound: 0,
    feversSpent: 0,
    fever: 0,
    useHeld: null,
    flick,
    ...launch({ levels, stats, flick }, angle, aim, power),
    rate: rateAt(levels.launch),
    depth: 0,
    warpDepth: 0,
    speed: 0,
    speedLimit: 60 + levels.launch * 0.4 + (stats.speed - 5),
    warp: null,
    jumps: 0,
    slingshots: 0,
    distance: 0,
    peakSpeed: 0,
    warpSpeed: 0,
    // Gems carried from the garage. Spent ones open wormhole gates.
    gems,
    wormholes,
    gemsFound: 0,
    gemsSpent: 0,
    gate: null,
    nextGate: 0,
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
    recovering: false,
    coins: 0,
    peak: 3.6,
    bounces: 0,
    // Spin left from the throw. It turns the first touch into a skip shot.
    hot: true,
    fuel: 100,
    boosting: false,
    diving: false,
    diveReady: true,
    diveHeld: false,
    diveCooldown: 0,
    rocket: 0,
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
    gate: null,
    done: false,
    grounded: false,
    diving: false,
    rocket: 0,
    fever: 0,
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

function gadget(r, o) {
  const { type } = o
  event(r, type, 125, o, o.gives)
  const pop = (up, forward) => {
    r.hot = false
    r.diving = false
    r.grounded = false
    r.vy = Math.max(r.vy + 2, up)
    r.vz = Math.max(r.vz, 14) + forward
  }
  switch (type) {
    case 'bomb':
      pop(14 + 0.6 * rebound(r), 6)
      break
    case 'trampoline':
      pop(15 + 0.7 * rebound(r), 4)
      break
    case 'rocket':
      r.rocket = Math.max(r.rocket, 0.9)
      r.fuel = Math.min(100, r.fuel + 8)
      pop(6, 5)
      break
    case 'gem':
      r.gems++
      r.gemsFound++
      r.fuel = Math.min(100, r.fuel + 20)
      break
    case 'wild':
      r.fevers++
      r.feversFound++
      break
    case 'power':
      // Borrowed for this throw: one level more, and one more use.
      r.powers[o.gives] = Math.min(3, (r.powers[o.gives] ?? 0) + 1)
      if (o.gives in r.uses) r.uses[o.gives]++
      r.fuel = Math.min(100, r.fuel + 20)
      break
  }
}

function thread(r, o) {
  r.hoops++
  r.combo++
  r.maxCombo = Math.max(r.combo, r.maxCombo)
  r.comboTime = 4
  if (r.fever) r.fever += FEVER.hoop
  r.diveCooldown = 0
  r.fuel = Math.min(100, r.fuel + 11)
  r.vz += 2.3
  if (!r.diving && !r.fever) r.vy += Math.min(4, Math.max(0, 3 - r.vy * 0.16))
  if (r.grounded) {
    r.grounded = false
    r.vy = 9
  }
  event(r, 'hoop', 200 + 100 * Math.min(9, r.combo - 1) + (r.recovering ? 200 : 0), o)
  r.recovering = false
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
      const inside = (h) =>
        square(h.x - px) + square(h.y - py) <= square(h.r + 0.12 + 0.34 * (r.powers.wingmen ?? 0))
      let hit = inside(o) ? o : null
      o.hit = true
      if (o.row != null)
        for (const alt of r.objects) {
          if (alt.hit || alt.type !== 'hoop' || alt.row !== o.row) continue
          alt.hit = true
          if (!hit && inside(alt)) hit = alt
        }
      if (hit) thread(r, hit)
      else if (r.gate || r.fever) continue
      else if (r.combo > 1 && r.uses.gyro > 0) {
        r.uses.gyro--
        r.comboTime = 6
        r.recovering = true
        event(r, 'save', 0, o)
      } else {
        r.combo = r.comboTime = 0
        r.recovering = false
        event(r, 'miss', 0, o)
      }
      continue
    }
    // Swept contact keeps tiny pickups hittable through a high-speed warp.
    const t = clamp(((o.x - x) * dx + (o.y - y) * dy + (o.z - z) * dz) / (len || 1), 0, 1)
    const coin = o.type === 'coin'
    const loose = coin || o.type === 'gem'
    const pull =
      r.levels.magnet * (coin ? 0.325 : loose ? 0.2 : 0) + (r.powers.wingmen ?? 0) * (loose ? 0.35 : 0.1)
    const reach = 0.8 + pull + (r.fever && coin ? 5 : 0)
    if (
      square(x + t * dx - o.x) + square(y + t * dy - o.y) + square(z + t * dz - o.z) >
      square(o.r + reach)
    )
      continue
    o.hit = true
    if (coin) {
      r.coins += r.fever ? 3 : 1
      event(r, 'coin', 20, o)
    } else gadget(r, o)
  }
}

function controls(r, steer, boost, dive) {
  const free = r.time < 0.8 && Math.abs(steer) < 0.01
  // Keep the launch heading on the opening stretch. Active steering takes
  // over immediately, then damps quickly enough to hold a chosen line.
  const lateral =
    (16 + (r.stats.steer - 5) * 0.7 + clamp((r.vz - 30) * 0.2, 0, 6)) * clamp(r.vz / 13, 0, 1)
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
    r.fuel = Math.max(0, r.fuel - (STEP * 42) / (1 + r.levels.boost * 0.04))
    r.vz += STEP * (9 + r.levels.boost * 0.2)
    if (r.grounded) {
      // A last-second rescue should propel the disc down the track, even
      // when it had almost stopped. Pay for that kick from the fuel tank.
      r.grounded = false
      r.fuel -= 5
      r.vz = Math.max(8, r.vz)
      r.vy = 4
    }
    r.vy += STEP * (25 + 0.55 * r.levels.boost) * clamp((16 - r.vy) / 9, 0, 1)
  }
}

function guide(r, steer) {
  // The magnet nudges the line toward nearby openings. Steering and dives
  // take priority; the player can always break free to pick a different lane.
  if (r.grounded || r.diving || Math.abs(steer) > 0.12 || !r.levels.magnet) return
  const strength = 0.04 * r.levels.magnet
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

// In fever the disc flies itself. Follow one smooth curve through the middle
// of the next hoop, already leaning towards the one after it.
function pilot(r) {
  let next, after
  for (const o of r.objects) {
    if (o.hit || o.type !== 'hoop' || o.z <= r.z) continue
    if (!next || (o.row === next.row && Math.abs(o.x - r.x) < Math.abs(next.x - r.x))) next = o
    else if (o.row !== next.row) {
      after = o
      break
    }
  }
  if (!next) return
  const t = Math.max(0.05, (next.z - r.z) / Math.max(r.vz, 15))
  const turn = (at, v, to, then) => {
    const leave = after ? (0.5 * (then - to) * r.vz) / (after.z - next.z) : 0
    return (
      v +
      clamp((6 * (to - at)) / (t * t) - (4 * v + 2 * (leave + (to - at) / (2 * t))) / t, -420, 420) *
        STEP
    )
  }
  r.vx = turn(r.x, r.vx, next.x, after?.x)
  r.vy = turn(r.y, r.vy, next.y, after?.y)
}

// Attached power-ups. One press fires one charge.
function activate(r, id) {
  if (id === 'warp') {
    const cost = openGate(r)
    if (cost) event(r, 'gate', 0, undefined, cost)
    return
  }
  if (r.gate || r.fever) return
  if (id === 'fever') {
    if (!r.fevers || r.feversSpent) return
    r.fevers--
    r.feversSpent++
    r.fever = FEVER.time
    r.fuel = 100
    r.diving = r.grounded = r.boosting = false
    r.vy = Math.max(r.vy, 8)
    r.vz = Math.max(r.vz, 20) + 10
    event(r, 'fever', 1000)
    return
  }
  if (!r.uses[id] || (id !== 'rockets' && id !== 'charge')) return
  if (id === 'rockets' && r.rocket) return
  r.uses[id]--
  r.diving = r.grounded = false
  if (id === 'rockets') {
    r.rocket = 2
    r.vy = Math.max(r.vy, 4)
  } else {
    r.vy = Math.max(r.vy + 2, r.y < 10 ? 19 : 14)
    r.vz = Math.max(r.vz, 20) + 12
  }
  event(r, id, 100)
}

function rescue(r) {
  r.uses.spring--
  r.grounded = false
  r.vy = 11 + 1.5 * r.powers.spring
  r.vz = Math.max(r.vz, 15 + r.powers.spring)
  r.fuel = Math.min(100, r.fuel + 8)
  event(r, 'spring', 100)
}

function surface(r) {
  const spring = rebound(r)
  r.y = GROUND
  if (r.grounded || r.vy > 0) return
  if (r.fever) {
    // The floor is just another way up.
    r.diving = false
    r.vy = 15
    r.bounces++
    return event(r, 'bounce', 0, undefined, 'fever')
  }
  const slam = r.diving
  const impact = -r.vy
  const skip = r.hot && r.vz > 15
  r.hot = r.diving = false
  if (slam) {
    r.vy = 14.5 + spring * 0.14
    r.vz *= Math.min(1, 0.82 + 0.016 * spring)
  } else if (skip) {
    r.vy = Math.max(impact * 0.7, 14 + spring * 0.7)
    r.vz += 2
  } else {
    r.vy = impact * (0.53 + 0.0125 * spring)
    r.vz *= Math.min(0.96, 0.76 + 0.0125 * spring)
  }
  if (r.vy < 2.7 || r.vz < 7) {
    r.grounded = true
    r.vy = 0
  } else {
    r.bounces++
    event(r, 'bounce', slam ? 75 : skip ? 50 : 0, undefined, slam ? 'slam' : skip ? 'skip' : undefined)
  }
}

// Journey distance includes warp skips and region multipliers.
export function travelTo(r, depth) {
  r.depth = depth
  r.distance = metresAt(depth)
}

export function stepRun(r, { steer = 0, boost = false, dive = false, use = null } = {}) {
  if (r.done) return r
  const { x, y, z } = r
  r.time = ++r.tick * STEP
  if (r.warp) {
    r.speed = 0
    travelTo(r, travelWarp(r, STEP, boost))
    return r
  }
  r.diveCooldown = dec(r.diveCooldown)
  r.boostSound = dec(r.boostSound)
  r.rocket = dec(r.rocket)
  if (r.fever) {
    r.fever = dec(r.fever)
    if (!r.fever) event(r, 'cool')
  } else r.comboTime = dec(r.comboTime)
  if (!r.comboTime) {
    r.combo = 0
    r.recovering = false
  }
  steer = clamp(steer, -1, 1)
  // Holding a button never fires it twice.
  if (use && use !== r.useHeld) activate(r, use)
  r.useHeld = use
  if (r.gate) approachGate(r)
  else if (r.fever) {
    r.diveHeld = !!dive
    pilot(r)
  } else {
    controls(r, steer, boost, dive)
    guide(r, steer)
  }
  if (r.fever && !r.gate) r.vz += STEP * 40
  else if (r.gate) {
    // The gate applies air resistance as it pulls the disc in.
  } else if (r.grounded) {
    r.vz = Math.max(0, r.vz - STEP * 16)
  } else {
    // A little disc lift keeps fast shots aloft. Drag and the soft ceiling
    // make consecutive boosts trade height for range without losing control.
    const pressure = clamp(square(r.vz / 32), 0, 1.5)
    const lift = pressure * (1.35 + (r.stats.glide - 5) * 0.3)
    const glide = r.vy < 0 && !r.diving ? (r.powers.wings ?? 0) : 0
    const sink = 1 - 0.12 * glide
    r.vy -= (14 - lift) * sink * STEP
    if (r.rocket) {
      r.vz += STEP * 14
      if (!r.diving) r.vy += STEP * 13
    }
    if (r.y > 23) r.vy -= STEP * ((r.y - 23) * 4.5 + Math.max(r.vy, 0) * 1.9)
    // Increasing resistance naturally closes long runs. Upgraded launch
    // pressure carries farther into the headwind. At the end, a trickle
    // of forward glide lets even a spent rider descend into a final skip.
    const headwind = Math.max(0, r.z - 80) / (170 + 3.4 * r.levels.launch)
    // Very long flights meet a wall of air, so skill alone can't skip weeks.
    const wall = Math.max(0, r.z - 1300) / 150
    const drag = 0.026 * r.vz + 0.0011 * square(r.vz) + headwind + wall
    r.vz -= STEP * drag * (1 - 0.04 * glide) * clamp((r.vz - 5) / 8, 0, 1)
  }
  // Fever's extra pace eases off over its last second.
  const limit = r.speedLimit + FEVER.pace * Math.min(1, r.fever)
  r.vz = clamp(r.vz, 0, limit)
  r.vy = clamp(r.vy, -35, 24)
  r.x += r.vx * STEP
  if (Math.abs(r.x) > LANE) {
    r.x = Math.sign(r.x) * LANE
    r.vx *= -0.25
  }
  r.y += r.vy * STEP
  r.z += r.vz * STEP
  contacts(r, x, y, z)
  r.vz = Math.min(limit, r.vz)
  r.vy = Math.min(24, r.vy)
  if (r.y <= GROUND) surface(r)
  const dz = project(r.z, r.rate, r.warpDepth) - project(z, r.rate, r.warpDepth)
  r.speed = Math.sqrt(square(r.x - x) + square(r.y - y) + square(dz)) / STEP
  r.peakSpeed = Math.max(r.peakSpeed, r.speed)
  travelTo(r, depthAt(r.z, r.rate, r.warpDepth))
  if (r.gate && r.z >= r.gate.z) {
    const kind = enterGate(r)
    event(r, 'warp', Math.floor((100 * r.powers.warp) / r.jumps), undefined, kind)
  }
  r.peak = Math.max(r.peak, r.y)
  r.score = Math.floor(r.z) + r.bonus
  r.diveReady = !r.diveCooldown && !r.diving && !r.grounded && r.y > 1.1 && r.vz > 11
  if (r.grounded && r.vz < 3 && r.uses.spring > 0) rescue(r)
  if (r.grounded && r.vz <= 0) {
    r.done = true
    r.vx = r.vy = r.vz = 0
    r.speed = 0
    r.boosting = r.diveReady = false
    event(r, 'finish')
  } else populate(r)
  return r
}
