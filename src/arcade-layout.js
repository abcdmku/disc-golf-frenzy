// A small repeatable random source. Nearby seeds are mixed apart first.
function randomStream(seed) {
  const next = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  for (let i = 0; i < 4; i++) next()
  return next
}

// Each entry describes a 144 m passage, in four rows of [x, y, optional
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

const side = (rng) => (rng() < 0.5 ? -1 : 1)

function route(seed, row) {
  const section = Math.floor(row / 4)
  const beat = row % 4
  // Seed per section, independent of frame rate or how many pickups a
  // player has consumed. Tests can also jump ahead.
  const rng = randomStream(seed ^ Math.imul(section, 0x9e3779b1))
  const dir = side(rng)
  if (!section) {
    // The first hoop follows a normal full-charge flight and the next
    // ones teach steering, one at a time.
    return [
      { x: 0, y: 9, r: 4.3 },
      { x: dir * (1 + rng()), y: 13, r: 4.3 },
      { x: dir * (2.2 + rng()), y: 11, r: 4.2 },
      { x: dir * 1.6, y: 10, r: 4.3 },
    ][beat]
  }
  const zone = Math.floor((row * ROW) / 300) % 3
  // Avoid repeating a pattern in the same biome, with the sequence and
  // handedness changing between runs and laps.
  const shift = Math.floor(randomStream(seed ^ Math.imul(Math.floor(section / 3) + 1, 0x27d4eb2d))() * 3)
  const pattern = ((section + shift) % 3) + (rng() < 0.5 ? 0 : 3)
  const [x, y, wingX, wingY] = lines[pattern][beat]
  const height = zone === 2 ? 1.4 : 0
  // Roughly one row in five offers a second, higher opening to choose.
  const fork = (rng() + beat / 2) % 1 < 0.42

  return {
    x: dir * x || 0,
    y: y + height,
    r: y <= 6 ? 3.6 : 3.9 + rng() * 0.5,
    wing: wingX === undefined || !fork ? null : [dir * wingX, wingY + height],
  }
}

// One decision per row: a hoop, and a single toy halfway to the next one.
// Keep open air between them so the following hoop is always readable.
export const ROW = 36
const HOOP = 17
// A Gem is a real find: about one row in two thousand, never in the opening, and
// off to the side so you have to go and get it.
const GEM_ODDS = 0.0005
// A Rainbow Fever charge is rare too, though not as rare as a Gem.
const WILD_ODDS = 0.0008
// A power to borrow for the rest of the throw. Only the Roblox game asks for
// these (`finds`), since this version can't draw them.
const POWER_ODDS = 0.06
export const FOUND = ['rockets', 'charge', 'wings', 'wingmen']

const RUNWAY = { 2: [13.5], 3: [-8, 6.5], 4: [-15, -3.5, 8] }

function spawn(objects, seed, row, finds) {
  const rng = randomStream(seed ^ Math.imul(row + 1, 0x85ebca6b))
  const base = row * ROW
  const hoop = route(seed, row)
  const previous = row ? route(seed, row - 1) : { x: 0, y: 3.6 }
  const batch = []
  const add = (type, x, y, z, r) => batch.push({ type, x, y, z: base + z, r, row, hit: false })
  add('hoop', hoop.x, hoop.y, HOOP, hoop.r)
  if (hoop.wing) add('hoop', ...hoop.wing, HOOP, 3.7)

  if (RUNWAY[row]) {
    // A runway of trampolines where the opening throw comes down. Every launch
    // upgrade lands farther out, so it's long enough to catch all of them.
    for (const z of RUNWAY[row]) add('trampoline', side(rng) * 0.6, 1.2, z, 3.2)
  } else if (row) {
    const dir = side(rng)
    const z = -2 + rng() * 4
    if (row > 5 && rng() < GEM_ODDS) {
      const away = -Math.sign(hoop.x + previous.x || dir)
      add('gem', away * (4.5 + rng() * 3.5), 6.5 + rng() * 4.5, z, 2)
    } else if (row === 1 || rng() < 0.56) {
      // Ground kicks keep low throws alive, off to one side of the line.
      const pad = row === 1 || rng() < 0.5
      const x = dir * (row === 1 ? 1.5 : 1.8 + rng() * 6.5)
      add(pad ? 'trampoline' : 'bomb', x, pad ? 1.2 : 2.1, z, pad ? 2.9 : 2.5)
    } else {
      // Or a swoosh in the air, between the two hoops or off to one side.
      const near = rng() < 0.6
      const x = near ? (hoop.x + previous.x) * 0.5 : dir * (5 + rng() * 4)
      const y = near ? Math.max(8, (hoop.y + previous.y) * 0.5 + 1) : 8 + rng() * 7
      add('rocket', x, y, z, 2.3)
    }
  }

  // A short coin trail draws the arc into some of the hoops. The first gap
  // stays empty so the view from the tee is clear.
  if (row && rng() < 0.5) {
    const [tx, ty] = hoop.wing && rng() < 0.5 ? hoop.wing : [hoop.x, hoop.y]
    for (const z of [4.5, 7.5, 10.5]) {
      const t = (z + ROW - HOOP) / ROW
      const x = previous.x + (tx - previous.x) * t
      const y = previous.y + (ty - previous.y) * t + Math.sin(Math.PI * t)
      if (!batch.some((o) => Math.hypot(x - o.x, y - o.y, z + base - o.z) < o.r + 1.05))
        add('coin', x, y, z, 1)
    }
  }
  const luck = randomStream(seed ^ Math.imul(row + 1, 0x1b873593))
  if (row > 5 && luck() < WILD_ODDS) add('wild', side(luck) * (3 + luck() * 4), 7 + luck() * 4, -9, 2.2)
  else if (finds && row > 3 && luck() < POWER_ODDS) {
    add('power', side(luck) * (3 + luck() * 4), 7 + luck() * 4, -9, 2.2)
    batch.at(-1).gives = FOUND[Math.floor(luck() * FOUND.length)]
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
  let row = Math.max(run.nextRow ?? 0, Math.floor(back / ROW))
  while (row * ROW <= run.z + 195) spawn(objects, run.seed, row++, run.finds)
  run.nextRow = row
  let expired = 0
  while (expired < objects.length && objects[expired].z < back) expired++
  if (expired) objects.splice(0, expired)
  return objects
}
