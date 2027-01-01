// A wormhole only ever opens when the pilot spends Warp Cores on it. Nothing
// on the track charges one or pulls the rider back in, so a jump can't repeat.
// The next playable section starts at the far mouth. Use its local coordinate
// for collision precision and world distance for records.
const ranges = [0, 420, 1400, 4400, 14200, 45000, 145000, 465000, 1500000]
export const driveLevel = (n) => Math.min(ranges.length - 1, Math.max(0, Math.trunc(n) || 0))
export const jumpMeters = (level) => ranges[driveLevel(level)]
export const boostWindow = (u) => u >= 0.32 && u <= 0.73

// Each extra wormhole in the same run costs twice as much as the last, and the
// rider has to fly a real stretch of track before opening another.
export const gateCost = (jumps) => 2 ** jumps
export const REST = 180
const LEAD = 34

// Every eighth wormhole a player opens is a supernova with double the range.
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
  if (!gateReady(r) || r.cores < cost) return false
  r.cores -= cost
  r.coresSpent += cost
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
// can't be missed and never wastes the core.
export function approachGate(r) {
  const g = r.gate
  r.vz = Math.max(r.vz, 34)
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
    meters: jumpMeters(tier) * (type === 'supernova' ? 2 : 1),
    extra: 0,
    boostAt: null,
  }
  r.gate = null
  r.jumps++
  r.nextGate = r.z + REST
  r.boosting = false
  return type
}

// A cubic distance curve gives zero entry and exit velocity relative to
// the mouths. A timed boost adds a second pulse starting at the tap, so
// neither position nor speed jumps when the player hits the accelerator.
const integral = (u) => u * u * (3 - 2 * u)
const rate = (u) => 6 * u * (1 - u)
export function travelWarp(r, dt, boost) {
  const w = r.warp
  w.elapsed += dt
  const u = Math.min(1, w.elapsed / w.duration)
  // Swap the scenery behind the fully opaque section of the tunnel.
  // The local track and the pilot's upcoming line stay continuous.
  if (w.progress < 0.5 && u >= 0.5) r.zoneOffset += w.type === 'supernova' ? 600 : 300
  w.progress = u
  if (boost && w.boostAt === null && boostWindow(u)) {
    w.boostAt = u
    w.extra = Math.round(w.meters * 0.5)
    r.slingshots++
  }
  const span = 1 - (w.boostAt ?? 0)
  const v = w.boostAt === null ? 0 : (u - w.boostAt) / span
  r.distance = r.z + r.warpMeters + w.meters * integral(u) + w.extra * integral(v)
  r.warpSpeed = (w.meters * rate(u) + (w.extra * rate(v)) / span) / w.duration
  r.peakSpeed = Math.max(r.peakSpeed, r.warpSpeed)
  if (u < 1) return
  r.warpMeters += w.meters + w.extra
  r.distance = r.z + r.warpMeters
  r.warp = null
  r.warpSpeed = 0
  r.vz = Math.min(r.speedLimit, r.vz + 2 + w.tier * 0.32 + (w.extra ? 3 : 0))
  r.vx *= 0.3
  r.vy = Math.min(4, 6 - r.y * 0.36)
  r.fuel = Math.min(100, r.fuel + (w.extra ? 10 : 4))
}
