import { randomStream } from './courses.js'

// Each entry describes a 100 m passage, in four rows of [x, y, optional
// second x, second y]. The main line stays within steering range while
// the alternate openings offer a shortcut high above or across the lane.
// prettier-ignore
const lines = [
  [[0, 8], [4, 11, -7, 9], [7, 12, -6, 7], [3, 8]], // high bank
  [[0, 7], [4, 6, -6, 11], [3, 5.5, -7, 13], [-2, 6]], // skim
  [[0, 7], [4, 8, -5, 15], [1, 10, -6, 17], [-3, 9]], // slalom
  [[0, 8], [2, 12, -6, 6], [3, 16, -5, 7], [1, 12]], // climb
  [[0, 8], [-4, 9, 6, 13], [0, 8, 8, 15], [4, 6]], // sweep across track
  [[0, 8], [2, 7, 4, 18], [5, 7, 6, 21], [4, 8]], // tunnel
]

// Prefer different surprises in the beach, candy and space sections.
const specials = [
  ['rocket', 'magnet', 'balloon', 'box', 'balloon', 'bomb', 'portal'],
  ['box', 'rocket', 'magnet', 'balloon', 'box', 'bomb', 'magnet'],
  ['portal', 'rocket', 'magnet', 'box', 'portal', 'balloon', 'rocket'],
]
const pick = (rng, choices) => choices[Math.floor(rng() * choices.length)]
const side = (rng) => (rng() < 0.5 ? -1 : 1)

function route(seed, row) {
  const section = Math.floor(row / 4)
  const beat = row % 4
  // Seed per section, independent of frame rate or how many pickups a
  // player has consumed. This also supports jumping ahead after a portal.
  const rng = randomStream(seed ^ Math.imul(section, 0x9e3779b1))
  const dir = side(rng)
  if (!section) {
    // The first two hoops follow a normal full-charge flight. A separate
    // high route rewards a steep launch, while the lower one feeds a rebound.
    return [
      { x: 0, y: 8, r: 4.3 },
      { x: dir * (1 + rng()), y: 10, r: 4.2, wing: [-dir * 5, 19] },
      { x: dir * (2.6 + rng()), y: 7, r: 4.1, wing: [-dir * 3, 17.5] },
      { x: dir * 1.6, y: 8.5, r: 4.3 },
    ][beat]
  }
  const zone = Math.floor(section / 3) % 3
  // Avoid repeating a pattern in the same biome, with the sequence and
  // handedness changing between runs and laps.
  const shift = Math.floor(randomStream(seed ^ Math.imul(Math.floor(section / 3) + 1, 0x27d4eb2d))() * 3)
  const pattern = ((section + shift) % 3) + (rng() < 0.5 ? 0 : 3)
  const [x, y, wingX, wingY] = lines[pattern][beat]
  const height = zone === 2 ? 1.4 : 0

  return {
    x: dir * x || 0,
    y: y + height,
    r: y <= 6 ? 3.6 : 3.9 + rng() * 0.5,
    wing: wingX === undefined ? null : [dir * wingX, wingY + height],
  }
}

function spawn(objects, seed, row) {
  const rng = randomStream(seed ^ Math.imul(row + 1, 0x85ebca6b))
  const base = row * 25
  const zone = Math.floor(base / 300) % 3
  const beat = row % 4
  const gate = route(seed, row)
  const previous = row ? route(seed, row - 1) : { x: 0, y: 3.6 }
  const batch = []
  function add(type, x, y, z, r) {
    const item = { type, x, y, z: base + z, r, row, hit: false }
    batch.push(item)
  }
  add('hoop', gate.x, gate.y, 17, gate.r)
  if (gate.wing) add('hoop', ...gate.wing, 17, 3.7)

  // Ground pickups keep low throws alive. Vary the side and height of the
  // next kick so steering and timing a dive beat simply holding boost.
  if (row) {
    const dir = side(rng)
    const pad = row === 1 || (row !== 2 && rng() < 0.48)
    if (row < 4 || beat !== 3) {
      const kickX = row < 4 ? dir * (row === 2 ? 2 : 1.4) : dir * ((beat === 0 ? 1.9 : 4) + rng() * 6.8)
      add(pad ? 'trampoline' : 'bomb', kickX, pad ? 1.2 : 2.1, 5 + rng() * 3, pad ? 2.9 : 2.5)
    }

    // Offer a special off the through-line, or a high-altitude catch for
    // launches that clear the gates. Occasionally line a surprise up with
    // the natural descent from the main path.
    const high = row > 3 && beat === 3
    const surprise = row === 2 || (!high && row > 3 && rng() < 0.21)
    let x, y
    if (row === 3) {
      // A second catch on the upper deck for upgraded launches and lob
      // shots, directly above the last ground rebound of the opening.
      x = dir * (1 + rng())
      y = 12 + rng() * 2
    } else if (row === 2 && rng() < 0.46) {
      // Alternate a descending tap-shot catch with the full-charge one.
      x = Math.sign(gate.x) * 1.2
      y = 7.85
    } else if (surprise) {
      x = (gate.x + previous.x) * 0.5
      y = Math.max(8, (gate.y + previous.y) * 0.5 + 1)
    } else if (high) {
      x = dir * rng() * 5
      y = 18 + rng() * 8
    } else {
      x = -Math.sign(gate.x || dir) * (7 + rng() * 3)
      y = 8 + rng() * 6
    }
    const special = pick(rng, specials[zone])
    add(special, x, y, 4 + rng() * 3, special === 'portal' ? 2.8 : 2.3)
  }

  // Coin ribbons draw the intended arc before a gate. Split the trail off
  // to a bonus route on some sections, then meet the main line again.
  const bonus = row > 3 && gate.wing && rng() < 0.45
  const [tx, ty] = bonus ? gate.wing : [gate.x, gate.y]
  const [sx, sy] = bonus && previous.wing ? previous.wing : [previous.x, previous.y]
  for (const z of row ? [1, 4, 7, 10] : [6, 10]) {
    const t = row ? (z + 8) / 25 : z / 17
    const x = sx + (tx - sx) * t
    const y = sy + (ty - sy) * t + Math.sin(Math.PI * t) * (row ? 1 : 0.5)
    if (!batch.some((o) => Math.hypot(x - o.x, y - o.y, z + base - o.z) < o.r + 1.05))
      add('coin', x, y, z, 1)
  }
  batch.sort((a, b) => a.z - b.z)
  batch.forEach((o, i) => {
    o.id = row * 16 + i + 1
    objects.push(o)
  })
}

export function populate(run) {
  const objects = (run.objects ??= [])
  const back = run.z - 24
  let row = Math.max(run.nextRow ?? 0, Math.floor(back / 25))
  while (row * 25 <= run.z + 195) spawn(objects, run.seed, row++)
  run.nextRow = row
  let expired = 0
  while (expired < objects.length && objects[expired].z < back) expired++
  if (expired) objects.splice(0, expired)
  return objects
}
