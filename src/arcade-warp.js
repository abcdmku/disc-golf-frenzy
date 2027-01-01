// The next playable section starts at the far mouth of a jump. Use its
// local coordinate for collision precision and world distance for records.
const ranges = [0, 420, 1400, 4400, 14200, 45000, 145000, 465000, 1500000]
export const driveLevel = (n) => Math.min(ranges.length - 1, Math.max(0, Math.trunc(n) || 0))
export const jumpMeters = (level) => ranges[driveLevel(level)]
export const boostWindow = (u) => u >= 0.32 && u <= 0.73

export function enterWarp(r, portal) {
  const tier = r.levels.drive
  if (!tier || r.warpCharge < 100 || r.z < r.nextWarp || r.grounded || r.vz < 10) return
  // Stable on a retry. A gate from a mystery box overrides the usual draw.
  const dice = (Math.imul(r.seed ^ Math.imul(r.jumps + 1, 0x9e3779b9), 0x85ebca6b) >>> 0) % 100
  const type = portal
    ? 'wormhole'
    : dice < 7 + tier
      ? 'supernova'
      : dice < 38 + tier * 2
        ? 'wormhole'
        : 'warp'
  const meters = Math.round(
    jumpMeters(tier) * (type === 'supernova' ? 2 : type === 'wormhole' ? 1.5 : 1),
  )
  r.warp = {
    progress: 0,
    elapsed: 0,
    duration: r.jumps === 0 ? 1.65 : 1.4,
    type,
    tier,
    meters,
    extra: 0,
    boostAt: null,
  }
  r.jumps++
  r.warpCharge = 0
  r.nextWarp = r.z + Math.min(280, 110 + r.jumps * 23)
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
  if (!r.diving) r.vy = Math.max(r.vy, Math.min(4, 6 - r.y * 0.36))
  r.fuel = Math.min(100, r.fuel + (w.extra ? 10 : 4))
}
