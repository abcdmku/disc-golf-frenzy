// The journey every throw makes. `feet` is where each land begins. Distances
// between lands grow about fivefold, so a run tracks its place as `depth`:
// 0 at the tee, 1 at the second land, 1.5 halfway through it, and so on.
export const LANDS = [
  { id: 'course', name: 'Home Course', feet: 0 },
  { id: 'forest', name: 'Deep Forest', feet: 2e3 },
  { id: 'canyon', name: 'Red Canyon', feet: 1e4 },
  { id: 'glacier', name: 'The Glacier', feet: 5e4 },
  { id: 'volcano', name: 'Fire Mountain', feet: 2.5e5 },
  { id: 'storm', name: 'Storm Coast', feet: 1e6 },
  { id: 'clouds', name: 'Above the Clouds', feet: 5e6 },
  { id: 'orbit', name: 'Leaving Earth', feet: 2.5e7 },
  { id: 'belt', name: 'Asteroid Run', feet: 1.5e8 },
  { id: 'nebula', name: 'The Nebula', feet: 1e9 },
  { id: 'fourth', name: 'The 4th Dimension', feet: 1e10 },
  { id: 'singularity', name: 'The Singularity', feet: 2e11 },
]
export const END = LANDS.length - 1
// Flight metres per unit of effort before stretching the terrain.
export const SPAN = 850
const FOOT = 0.3048

// Cross each land in a little more flight time and a lot more physical space.
// Keep this curve in sync with shared/Journey.luau. The integrated stretch
// has no seams at regional boundaries, even between the two ends of a warp.
const FIRST = 0.9,
  GROWTH = 0.03125,
  STRETCH = 0.3,
  LIMIT = 14
const baseScale = (rate) => 1 + 0.21 * (rate - 1)
export const effort = (depth) => depth * (FIRST + GROWTH * Math.max(0, depth))
function depthFor(e) {
  return (2 * e) / (FIRST + Math.sqrt(FIRST ** 2 + 4 * GROWTH * Math.max(0, e)))
}
export function depthAt(z, rate = 1, offset = 0) {
  return depthFor((z * rate) / SPAN + offset)
}
export function afterJump(z, rate, offset, skip) {
  return effort(depthAt(z, rate, offset) + skip) - (z * rate) / SPAN
}
function length(e, base) {
  const d = Math.max(0, Math.min(e, LIMIT))
  return base * e + STRETCH * d * (e - 0.5 * d)
}
export function stretch(z, rate = 1, offset = 0) {
  return baseScale(rate) + STRETCH * Math.max(0, Math.min((z * rate) / SPAN + offset, LIMIT))
}
export function project(z, rate = 1, offset = 0) {
  const base = baseScale(rate)
  const unit = SPAN / rate
  return (length(z / unit + offset, base) - length(offset, base)) * unit
}
// Physical road metres back to regional depth. The final reach is endless.
export function roadDepth(road, rate = 1, offset = 0) {
  const base = baseScale(rate)
  const d = (road * rate) / SPAN + length(offset, base)
  const top = length(LIMIT, base)
  const e =
    d > top
      ? LIMIT + (d - top) / (base + STRETCH * LIMIT)
      : (2 * d) / (base + Math.sqrt(base ** 2 + 2 * STRETCH * Math.max(0, d)))
  return depthFor(e)
}

export const landAt = (depth) => Math.min(END, Math.max(0, Math.floor(depth)))

// Feet grow smoothly within a land and keep climbing forever past the last.
export function feetAt(depth) {
  const i = landAt(depth)
  const from = LANDS[i].feet
  const t = depth - i
  if (!i) return LANDS[1].feet * t
  const ratio = i === END ? 8 : LANDS[i + 1].feet / from
  return from * ratio ** t
}
export const metresAt = (depth) => feetAt(depth) * FOOT
export function depthOf(metres) {
  const feet = Math.max(0, metres / FOOT)
  let i = END
  while (i && LANDS[i].feet > feet) i--
  if (!i) return feet / LANDS[1].feet
  const ratio = i === END ? 8 : LANDS[i + 1].feet / LANDS[i].feet
  return i + Math.log(feet / LANDS[i].feet) / Math.log(ratio)
}
