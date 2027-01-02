import { SPAN } from './arcade-journey.js'

// A wormhole only ever opens when the pilot spends gems on it. Nothing on the
// track charges one or pulls the rider back in, so a jump can't repeat.
// It skips part of the journey, measured in lands. Later ones in the same run
// skip less, so the far end is always earned by throwing.
const skips = [0, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]
export const driveLevel = (n) => Math.min(skips.length - 1, Math.max(0, Math.trunc(n) || 0))
export const jumpDepth = (level, jumps = 0) => skips[driveLevel(level)] * 0.6 ** jumps
export const boostWindow = (u) => u >= 0.32 && u <= 0.73

// Each extra wormhole in the same run costs twice as much as the last, and the
// rider has to fly a real stretch of track before opening another.
export const gateCost = (jumps) => 2 ** jumps
export const REST = 180
const LEAD = 34

// Every eighth wormhole a player opens is a supernova that skips half as far again.
// It's a promise, not a roll: the game always shows how many are left.
export const SUPERNOVA = 8
export const untilSupernova = (opened) => SUPERNOVA - (opened % SUPERNOVA)

export function gateReady(r) {
  return (
    !!r.powers.warp &&
    !r.gate &&
    !r.warp &&
    !r.grounded &&
    !r.done &&
    r.time > 0.7 &&
    r.vz > 9 &&
    r.z >= r.nextGate
  )
}

export function openGate(r) {
  const cost = gateCost(r.jumps)
  if (!gateReady(r) || r.gems < cost) return false
  r.gems -= cost
  r.gemsSpent += cost
  r.gate = {
    x: Math.max(-7, Math.min(7, r.x + r.vx * 0.3)),
    y: Math.max(6, Math.min(13, r.y + 1)),
    z: r.z + LEAD,
    from: r.z,
    time: r.time,
  }
  r.diving = r.boosting = false
  // Clear the stage around the mouth. Skipped hoops never break a chain.
  for (const o of r.objects) if (Math.abs(o.z - r.gate.z) < 11) o.hit = true
  return cost
}

// The open mouth reels the rider in along a closing curve, so an opened gate
// can't be missed and never wastes the gem.
export function approachGate(r) {
  const g = r.gate
  r.vz = Math.max(r.vz, 41)
  const left = Math.max(1 / 120, (g.z - r.z) / r.vz)
  const pull = Math.min(1, 0.05 + ((r.z - g.from) / (g.z - g.from)) ** 2)
  r.vx += ((g.x - r.x) / left - r.vx) * pull
  r.vy += ((g.y - r.y) / left - r.vy) * pull
}

export function enterGate(r) {
  const tier = r.powers.warp
  const type = untilSupernova(r.wormholes + r.jumps) === 1 ? 'supernova' : 'wormhole'
  r.warp = {
    progress: 0,
    elapsed: 0,
    duration: r.jumps === 0 ? 1.65 : 1.4,
    type,
    tier,
    skip: jumpDepth(tier, r.jumps) * (type === 'supernova' ? 1.5 : 1),
    extra: 0,
    boostAt: null,
  }
  r.gate = null
  r.jumps++
  r.nextGate = r.z + REST
  r.boosting = false
  return type
}

// A cubic curve gives zero entry and exit speed relative to the mouths. A timed
// boost adds a second pulse starting at the tap, so nothing ever jolts.
const ease = (u) => u * u * (3 - 2 * u)
export function travelWarp(r, dt, boost) {
  const w = r.warp
  w.elapsed += dt
  const u = Math.min(1, w.elapsed / w.duration)
  w.progress = u
  if (boost && w.boostAt === null && boostWindow(u)) {
    w.boostAt = u
    w.extra = w.skip * 0.5
    r.slingshots++
  }
  const v = w.boostAt === null ? 0 : (u - w.boostAt) / (1 - w.boostAt)
  const depth = (r.z * r.rate) / SPAN + r.warpDepth + w.skip * ease(u) + w.extra * ease(v)
  if (u < 1) return depth
  r.warpDepth += w.skip + w.extra
  r.warp = null
  r.vz = Math.min(r.speedLimit, r.vz + 2 + w.tier * 0.32 + (w.extra ? 3 : 0))
  r.vx *= 0.3
  // Out of the far end like a fresh throw, skip shot and all.
  r.vy = Math.max(4, 15 - r.y * 0.7)
  r.hot = true
  r.fuel = Math.min(100, r.fuel + (w.extra ? 10 : 4))
  return depth
}
