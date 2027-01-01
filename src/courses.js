// Entries set the course name, signature layout, prevailing sky and slope of the final hole.
// A negative slope means a downhill finish.
const signatures = [
  [
    ['Clover Run', 'orchard', 'clear', 0],
    ['Buttercup Bend', 'bend', 'clear', 1],
    ['Bluebird Banks', 'banks', 'breezy', -1],
    ['Willow Pond', 'island', 'overcast', 1],
    ['Sunset Green', 'avenue', 'breezy', -1],
  ],
  [
    ['Fern Hollow', 'grove', 'overcast', -1],
    ['Foxglove Trail', 'bend', 'clear', 1],
    ['Timberline', 'avenue', 'breezy', 1],
    ['Mossy Narrows', 'throat', 'rain', -1],
    ['The Cathedral', 'arch', 'overcast', 1],
  ],
  [
    ['Redstone Rim', 'banks', 'clear', 1],
    ['Copper Gulch', 'throat', 'breezy', -1],
    ['Coyote Crossing', 'island', 'overcast', 1],
    ['Switchback', 'bend', 'breezy', -1],
    ['Devil’s Bridge', 'bridge', 'clear', 1],
  ],
  [
    ['Crystal Lake', 'island', 'clear', -1],
    ['Aspen Pass', 'avenue', 'snow', 1],
    ['Blue Ice Run', 'banks', 'breezy', -1],
    ['Avalanche Alley', 'throat', 'snow', 1],
    ['Glacier’s Edge', 'bridge', 'snow', -1],
  ],
  [
    ['Storm Harbor', 'banks', 'rain', -1],
    ['Siren Point', 'arch', 'breezy', 1],
    ['Thunderhead', 'grove', 'overcast', 1],
    ['Maelstrom', 'island', 'rain', -1],
    ['Eye of the Storm', 'vortex', 'rain', 1],
  ],
]

const objectives = {
  par: 'Finish at par or better',
  birdie: 'Make a birdie or better',
  clean: 'Avoid penalty strokes',
  under: 'Beat par',
  bogeyFree: 'Play a bogey-free round',
}

const dayMs = 86_400_000
// Publish replacements here and deploy before the affected rotation begins.
const seedReplacements = new Map()

function seedFor(key) {
  let seed = 5381
  for (const letter of key) seed = Math.imul(seed, 33) ^ letter.charCodeAt(0)
  return seedReplacements.get(seed >>> 0) ?? seed >>> 0
}

export function randomStream(seed) {
  function next() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
  // Adjacent hole IDs often end in consecutive digits. Let the low bits mix
  // before sampling the terrain, otherwise neighboring slopes nearly match.
  for (let i = 0; i < 4; i++) next()
  return next
}

export function shuffle(items, random) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function rotation(kind, now = Date.now()) {
  const midnight = Math.floor(Number(now) / dayMs) * dayMs
  const weekly = kind === 'weekly'
  const weekday = (new Date(midnight).getUTCDay() + 6) % 7
  const start = weekly ? midnight - weekday * dayMs : midnight
  return {
    start,
    end: start + dayMs * (weekly ? 7 : 1),
    key: new Date(start).toISOString().slice(0, 10),
  }
}

export const PRESETS = [
  { name: 'Beginner', holes: 3, multiplier: 1, minutes: 4, extra: 0 },
  { name: 'Advanced', holes: 5, multiplier: 2.5, minutes: 8, extra: 13 },
  { name: 'Expert', holes: 7, multiplier: 5, minutes: 13, extra: 29 },
  { name: 'Championship', holes: 9, multiplier: 10, minutes: 20, extra: 44 },
]

export const WORLDS = [
  {
    name: 'Sunny Meadows',
    color: '#8eca48',
    description: 'Open greens, soft breezes and quiet ponds.',
    hazard: 'sand',
    weather: ['clear', 'clear', 'breezy', 'overcast'],
    storm: 'tornado',
    width: 46,
    grade: 0.03,
    temp: 24,
  },
  {
    name: 'Whispering Woods',
    color: '#37b484',
    description: 'Thread the trees on rolling, wooded fairways.',
    hazard: 'water',
    weather: ['clear', 'overcast', 'breezy', 'rain'],
    storm: 'hurricane',
    width: 35,
    grade: 0.047,
    temp: 17,
  },
  {
    name: 'Canyon Reach',
    color: '#f48946',
    description: 'Crosswinds sweep the narrow red rock ridges.',
    hazard: 'ravine',
    weather: ['clear', 'breezy', 'breezy', 'overcast'],
    storm: 'tornado',
    width: 39,
    grade: 0.058,
    temp: 29,
  },
  {
    name: 'Frostbound Peaks',
    color: '#78c5ff',
    description: 'Steep mountain lines with icy landings.',
    hazard: 'ice',
    weather: ['clear', 'breezy', 'snow', 'snow'],
    storm: 'blizzard',
    width: 37,
    grade: 0.074,
    temp: -4,
  },
  {
    name: 'Tempest Dominion',
    color: '#a38bf7',
    description: 'Gusty headlands, exposed greens and stormy skies.',
    hazard: 'water',
    weather: ['breezy', 'overcast', 'rain', 'rain'],
    storm: 'hurricane',
    width: 34,
    grade: 0.062,
    temp: 19,
  },
]

function base(world, index) {
  return { world, number: index + 1, reward: 30 + 14 * world + 4 * index }
}

export const CAMPAIGN = signatures.flatMap((list, world) =>
  list.map(([name, layout, sky, slope], index) => {
    const id = `w${world + 1}c${index + 1}`
    return {
      ...base(world, index),
      id,
      name,
      kind: 'campaign',
      seed: seedFor(id),
      layout,
      sky,
      slope,
      finale: world === 4 && index === 4,
      requires: world === 0 ? [] : signatures[world - 1].map((_, i) => `w${world}c${i + 1}`),
    }
  }),
)

function rotationCourses(kind, period) {
  const weekly = kind === 'weekly'
  const rand = randomStream(seedFor(kind + period.key))
  const worlds = WORLDS.map((_, i) => i)
  const lineup = weekly ? worlds : shuffle(worlds, rand).slice(0, 3)
  const goals = shuffle(Object.keys(objectives), rand)
  return lineup.map((world, index) => {
    const id = `${kind}-${period.key}-${index + 1}`
    const objectiveId = goals[index]
    const [name, layout, sky] = signatures[world][Math.floor(rand() * 5)]
    const finale = weekly && index === 4
    return {
      ...base(world, index),
      kind,
      id,
      name: name + (weekly ? ' Masters' : ' Dash'),
      seed: seedFor(id),
      rotation: period.key,
      startsAt: period.start,
      endsAt: period.end,
      objectiveId,
      objective: objectives[objectiveId],
      layout,
      sky,
      slope: rand() < 0.5 ? -1 : 1,
      bonus: weekly ? { cash: finale ? 250 : 150, gems: finale ? 5 : 3 } : { cash: 50, gems: 1 },
      finale,
    }
  })
}

export function challenges(now = Date.now()) {
  const day = rotation('daily', now)
  const week = rotation('weekly', now)
  return {
    daily: rotationCourses('daily', day),
    weekly: rotationCourses('weekly', week),
    dailyReset: day.end,
    weeklyReset: week.end,
  }
}

// The route is a playable sequence of straight layups. Ease just the corners of
// the mowing line so it follows the same doglegs without a seam at each turn.
export function fairwayX(hole, z) {
  const route = hole.route
  if (!route || z <= 0 || z >= hole.distance) return 0
  let x = 0,
    slope = 0
  for (let i = 1; i < route.length; i++) {
    const from = route[i - 1],
      to = route[i]
    const run = to.z - from.z
    const next = (to.x - from.x) / run
    const d = z - from.z
    if (i === 1) x = d * next
    else {
      const radius = Math.min(6, run * 0.22, (from.z - route[i - 2].z) * 0.22)
      if (d < -radius) break
      x += (next - slope) * (d > radius ? d : (d + radius) ** 2 / (4 * radius))
    }
    slope = next
  }
  return x
}

function ease(u) {
  return u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u)
}

// Continuous world-space surface shared by the lie, collision and the mesh.
// A saddle or a rise between pads is crossed by a rolling side slope, with
// higher banks at the woodland edge. Keep the tee and putting green level.
function land(hole, x, z) {
  const { distance, elevation, swell, camber, phase, banks } = hole
  const t = Math.min(1, Math.max(0, (z - 2) / (distance - 4)))
  const slope = elevation * ease(t)
  const axial = 16 * t * t * (1 - t) * (1 - t)
  const fold = Math.sin(z * 0.072 + phase)
  const side = x / Math.sqrt(1 + 0.006 * x * x)
  const roll = side * camber * (0.46 * Math.cos(z * 0.095 - phase) + 0.69 * fold)
  const shoulder = ease((Math.abs(x) - hole.bankStart) / (hole.width * 0.55))
  const bank = shoulder * banks * (0.74 + 0.48 * fold + 0.4 * Math.sin(x * 0.22 - z * 0.12 + phase))
  return slope + axial * (swell + roll) + bank
}

export function terrain(hole, x, z, ignoreRavines = false) {
  // Range targets and existing saved rounds use the original longitudinal profile.
  if (!hole.route) {
    const t = Math.min(1, Math.max(0, z / hole.distance))
    return (
      (hole.elevation ?? 0) * t * t * (3 - 2 * t) + (hole.swell ?? 0) * 16 * t * t * (1 - t) * (1 - t)
    )
  }
  const surface = land(hole, x, z)
  let weight = 1,
    sum = surface
  for (const h of hole.hazards) {
    const dz = z - h.z
    const apron = h.apron ?? 1.5
    if (Math.abs(dz) > h.r + apron) continue
    const d2 = (x - h.x) ** 2 + dz * dz
    if (d2 >= (h.r + apron) ** 2) continue
    const depth = h.r - Math.sqrt(d2)
    if (h.type === 'sand') {
      return surface - 0.46 * ease(depth / h.r) + 0.095 * ease(1 - Math.abs(depth) / 0.84)
    }
    if (h.type === 'ravine')
      return ignoreRavines ? surface : surface - 2.15 * ease(depth / Math.min(h.r, 1.5))
    // Water and ice cannot follow a tilted ground plane. Each level shore
    // blends into the hills. On a narrow causeway, mix both shores smoothly
    // instead of making a step where one wins over the other.
    if (depth >= 0) return h.y
    // On the fairway side, keep the playable crown of a narrow bridge intact.
    const room = Math.abs(x - fairwayX(hole, z))
    const w = (1 / ease(-depth / apron) - 1) * ease((room - 0.6) / 1.45)
    weight += w
    sum += w * h.y
  }
  return sum / weight
}

const mild = ['clear', 'breezy', 'overcast', 'rain', 'snow']
const severe = ['tornado', 'hurricane', 'blizzard']
const round1 = (n) => Math.round(n * 10) / 10 + 0 // Canonicalize -0 for JSON round trips.

function forecast(world, type, strength, random) {
  const storm = severe.includes(type)
  const crosswind = (random() < 0.5 ? -1 : 1) * (Math.PI / 2 + random() - 0.5)
  const direction = world === 2 ? crosswind : random() * 2 * Math.PI
  const speed = Math.min(storm ? 8.9 : 5.9, strength * (storm ? 1.5 : type === 'clear' ? 0.6 : 1))
  const temp =
    type === 'snow' || type === 'blizzard'
      ? -5
      : type === 'rain' || type === 'hurricane'
        ? Math.max(8, WORLDS[world].temp - 3)
        : WORLDS[world].temp
  return {
    type,
    temp,
    gust: round1(Math.min(3, speed * 0.46)),
    wind: { x: round1(Math.sin(direction) * speed), z: round1(Math.cos(direction) * speed) },
  }
}

function weatherFor(def, preset, mode, index, random) {
  const { world, number, kind, sky, finale } = def
  const theme = WORLDS[world]
  const last = index === PRESETS[preset].holes - 1
  let type = index === 0 || last ? sky : theme.weather[Math.floor(random() * theme.weather.length)]
  if (mode === 'frenzy') {
    if (finale) type = ['tornado', 'blizzard', 'hurricane'][index % 3]
    else if (last && (preset > 0 || number >= 3 || world >= 2 || kind !== 'campaign')) type = theme.storm
    else if (world === 4 && index % 2 === 0) type = number === 2 ? 'tornado' : 'hurricane'
  }
  const tutorial = def.id === 'w1c1' && !index && !preset
  const pressure = 0.6 + world * 0.53 + preset * 0.8 + number * 0.12 + (kind === 'weekly' ? 0.7 : 0)
  return forecast(world, type, tutorial ? 0 : pressure * (0.8 + random() * 0.35), random)
}

// Knots [fraction down the hole, lateral excursion] define each route. The
// direction, size and timing of the turns vary by seed. A dry lane around the
// knots allows a series of short layups, while a straight drive risks cutting
// across the inside of a bend or skipping into the next fairway bunker.
const lines = {
  orchard: [
    [0.35, 0.7],
    [0.7, 0.82],
  ],
  bend: [
    [0.35, 0.72],
    [0.58, 1],
    [0.76, 0.67],
  ],
  banks: [
    [0.29, 0.85],
    [0.67, 0.71],
  ],
  island: [
    [0.4, 1],
    [0.74, 0.18],
  ],
  avenue: [
    [0.35, 0.65],
    [0.7, -0.61],
  ],
  grove: [
    [0.3, 0.82],
    [0.68, -0.9],
  ],
  throat: [
    [0.28, 0.56],
    [0.57, 0.88],
    [0.8, -0.28],
  ],
  bridge: [
    [0.35, 0.46],
    [0.63, 0.33],
  ],
  arch: [
    [0.25, -0.4],
    [0.64, 0.94],
  ],
  vortex: [
    [0.21, -0.41],
    [0.49, 0.84],
    [0.77, -0.68],
  ],
}

function shapeHole(hole, weekly, first, random) {
  const { world, distance, preset, layout, width } = hole
  const side = random() < 0.5 ? -1 : 1
  const easy = world === 0 && preset === 0
  const lane = easy ? 5.8 : [4.25, 3.65, 3, 2.7][preset] - (weekly ? 0.2 : 0)
  const maxOffset = Math.min(width / 2 - lane - 1, distance * 0.119)
  const reach = Math.min(maxOffset, (easy ? 4 : 5.3 + preset + world * 0.42) * (0.85 + 0.26 * random()))
  const route = [{ x: 0, z: 0 }]
  for (const [t, offset] of lines[layout]) {
    const x = first ? offset * 1.9 : offset * reach * side
    route.push({ x: round1(x), z: round1(distance * (t + 0.05 * (random() - 0.5))) })
  }
  route.push({ x: 0, z: distance })
  hole.route = route
  hole.lane = lane
  hole.bankStart = Math.max(4, ...route.map((knot) => Math.abs(knot.x)))
  hole.phase = 2 * Math.PI * random()
  hole.camber = side * (0.038 + world * 0.009 + random() * 0.042)
  hole.banks = (1.35 + random() * 0.85) * [1, 1.15, 1.52, 1.63, 1.22][world]
  const hollow = ['arch', 'bridge', 'grove'].includes(layout) || random() < 0.6
  hole.swell = first ? -0.55 : hollow ? -distance * (0.008 + 0.012 * random()) : 0.22 + 0.64 * random()
  return side
}

function routeClear(route, x, z, radius) {
  for (let i = 1; i < route.length; i++) {
    const a = route[i - 1],
      b = route[i]
    const dx = b.x - a.x,
      dz = b.z - a.z
    const t = Math.min(1, Math.max(0, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz)))
    if ((x - a.x - t * dx) ** 2 + (z - a.z - t * dz) ** 2 < radius ** 2) return false
  }
  return true
}

function placeLandmarks(hole, preset, weekly, random, side, first) {
  const { distance, width, world, trees, hazards, layout, route, lane } = hole
  const fits = (x, z, r) =>
    Math.abs(x) + r < width / 2 &&
    z >= 5 &&
    z <= distance - 4 &&
    Math.hypot(x, z) >= r + 5 &&
    Math.hypot(x, z - distance) >= r + 5 &&
    routeClear(route, x, z, lane + r) &&
    hazards.every((h) => Math.hypot(x - h.x, z - h.z) >= h.r + r + 3) &&
    trees.every((tree) => Math.hypot(x - tree.x, z - tree.z) >= Math.max(3.5, tree.r + r + 1.6))
  const addPit = (x, z, r, type) => hazards.push({ x, z, r, type, y: land(hole, x, z) })
  // An off-line release can clip the large tree framing the tee.
  if (world !== 2 && fits(-7.35, 6.9, 0.61)) {
    trees.push({ x: -7.35, z: 6.9, r: 0.61, height: 8.6, teeCanopy: true })
  }
  if (first) {
    addPit(12.8, 20, 4.7, 'water')
    addPit(-10, 33.4, 3, 'sand')
    trees.push(
      { x: 10.2, z: 9.6, r: 0.46, height: 8.7 },
      { x: -9.3, z: 19.4, r: 0.54, height: 9.6 },
      { x: -12.5, z: 22.1, r: 0.35, height: 7.8 },
      { x: 11.9, z: 32.5, r: 0.48, height: 8.3 },
    )
    return
  }
  const tree = (t, sign, extra = 0) => {
    const r = round1(0.3 + random() * 0.32)
    const z = round1(t * distance + random() * 2 - 1)
    const center = fairwayX(hole, z)
    for (let offset = lane + r + extra + random() * 1.1; offset < width; offset += 0.56) {
      const x = round1(center + sign * offset)
      if (Math.abs(x) + r >= width / 2) return
      if (!fits(x, z, r)) continue
      trees.push({ x, z, r, height: round1((world === 1 ? 10 : 6) + random() * 5) })
      return
    }
  }
  const pit = (t, sign, type = WORLDS[world].hazard, extra = 0) => {
    const size = 3.1 + random() * 1.25 + preset * 0.32 + extra
    const clearance = lane + random() * 0.55
    for (const shift of [0, 2.2, -2.2, 4.4, -4.4]) {
      const z = round1(t * distance + shift)
      const center = fairwayX(hole, z)
      const room = width / 2 - center * sign
      for (let r = Math.min(size, (room - clearance - 0.3) * 0.5); r >= 2; r -= 0.45) {
        for (let dx = clearance + r; dx < room - r; dx += 0.32) {
          const x = round1(center + sign * dx)
          if (!fits(x, z, r)) continue
          addPit(x, z, r, type)
          return
        }
      }
    }
  }
  const pair = (t, extra) => {
    tree(t, -1, extra)
    tree(t + 0.033, 1, extra)
  }
  switch (layout) {
    case 'orchard':
      pit(0.76, -side, 'sand', 1)
      for (const t of [0.24, 0.58]) {
        pair(t, 1.8)
        tree(t + 0.061, side, 3.4)
      }
      break
    case 'avenue':
      pit(0.82, side)
      for (const t of [0.2, 0.36, 0.51, 0.68]) pair(t, 0.55)
      break
    case 'island':
      for (const sign of [-1, 1]) pit(0.82, sign, world === 0 ? 'water' : undefined, 1.5)
      pair(0.24, 2)
      tree(0.45, -side)
      break
    case 'grove':
      pit(0.63, side)
      for (let i = 0; i < 9; i++) tree(0.15 + i * 0.083, i % 2 ? side : -side, (i % 3) * 0.6)
      break
    case 'banks':
      for (const t of [0.28, 0.52, 0.76]) pit(t, -side, world === 0 ? 'water' : undefined, 1)
      for (const t of [0.24, 0.45, 0.61, 0.82]) tree(t, side)
      break
    case 'bend':
      pit(0.37, -side, world === 0 ? 'water' : undefined, 1.3)
      pit(0.77, side)
      tree(0.33, side)
      tree(0.59, -side)
      tree(0.69, -side, 2)
      break
    case 'bridge':
      for (const t of [0.32, 0.51, 0.7]) {
        pit(t, -side, undefined, 2)
        pit(t, side, undefined, 2)
      }
      pair(0.82, 0.6)
      break
    case 'throat':
      pit(0.19, side)
      pit(0.77, -side)
      for (const t of [0.36, 0.49, 0.61]) pair(t, 0)
      break
    case 'arch':
      pit(0.63, -side, undefined, 1.4)
      pair(0.26, 0.5)
      pair(0.72, 0.45)
      tree(0.52, side, 1.65)
      break
    case 'vortex':
      for (let i = 0; i < 5; i++)
        pit(0.18 + i * 0.16, [side, -side, -side, side, side][i], i % 2 ? 'ravine' : 'water', 1)
      pair(0.86, 0.8)
      break
  }
  // Secondary staggered groups thicken the woods and narrow upper presets.
  const rows = preset * 2 + (weekly ? 2 : 0) + (world === 1 ? 9 : 2)
  for (let i = 0; i < rows; i++) tree(0.13 + 0.74 * random(), i % 2 ? side : -side, random() * 3.4)
}

const gateFits = (hole, x, z) => hole.trees.every((t) => Math.hypot(x - t.x, z - t.z) > t.r + 3.12)

function placeGate(hole) {
  const middle = Math.min(49, hole.distance * 0.52)
  // Move the whole hoop along the intended line if a tree would clip the rim.
  for (const offset of [0, 2, -2, 4, -4, 6, -6, 8, -8, 10, -10, 12, -12]) {
    const z = middle + offset
    const x = fairwayX(hole, z)
    if (gateFits(hole, x, z)) return { x, z, y: terrain(hole, x, z) + 3.16 }
  }
  return null
}

function buildHole(def, preset, mode, index, layout) {
  const { world, number } = def
  const theme = WORLDS[world]
  const weekly = def.kind === 'weekly'
  const first = def.id === 'w1c1' && !index && !preset
  const last = index === PRESETS[preset].holes - 1
  const seed = seedFor(`${def.seed}/${preset}/${index}`)
  const random = randomStream(seed)
  // Interleave shorter technical lines with long drives before the signature finish.
  const baseDistance = 56 + world * 13 + (number - 1) * 5 + PRESETS[preset].extra
  const variation = last ? 12 : [-12, 0, 8, -5, 10, -9, 6, -3][index]
  const distance = first
    ? 44
    : baseDistance + variation + (weekly ? 8 : 0) + Math.floor(random() * 5) - 2
  const slope = last ? def.slope : random() < 0.5 ? -1 : 1
  const elevation = first ? 0 : round1(distance * slope * theme.grade * (0.55 + random() * 0.45))
  const hole = {
    world,
    index,
    name: def.name,
    number,
    seed,
    layout,
    distance,
    elevation,
    preset,
    width: theme.width - preset * 3 - (weekly ? 2 : 0),
    par: distance < 130 ? 3 : distance < 178 ? 4 : 5,
    tee: { x: 0, y: 0, z: 0 },
    basket: { x: 0, y: elevation, z: distance },
    trees: [],
    hazards: [],
    gate: null,
    weather: weatherFor(def, preset, mode, index, randomStream(seedFor('wind' + seed))),
  }
  const side = shapeHole(hole, weekly, first, random)
  placeLandmarks(hole, preset, weekly, random, side, first)
  // Reserve a flat tee and green, and avoid spilling a sloping shoreline into
  // a sand trap or over the lip of a ravine.
  for (const h of hole.hazards) {
    if (h.type !== 'water' && h.type !== 'ice') continue
    // Keep the horizontal shelf near the elevation of the adjacent fairway.
    const line = land(hole, fairwayX(hole, h.z), h.z)
    h.y = Math.max(line - 0.4, Math.min(line + 0.15, h.y))
    h.apron = Math.min(
      5.4,
      Math.hypot(h.x, h.z) - h.r - 2.5,
      Math.hypot(h.x, h.z - distance) - h.r - 2.5,
    )
    for (const b of hole.hazards) {
      if (b.type === 'sand' || b.type === 'ravine')
        h.apron = Math.min(h.apron, Math.hypot(h.x - b.x, h.z - b.z) - h.r - b.r - 1.5)
    }
  }
  if (mode === 'frenzy' && (index % 2 === 0 || def.finale)) hole.gate = placeGate(hole)
  return hole
}

export function validateHole(hole, mode) {
  const { tee, basket, distance, weather, trees, hazards, width, gate, route, lane } = hole
  if (!(distance >= 35 && distance <= 195 && width >= 22)) return false
  if (tee.x !== 0 || tee.z !== 0 || tee.y !== terrain(hole, 0, 0)) return false
  if (basket.x !== 0 || basket.z !== distance || basket.y !== terrain(hole, 0, distance)) return false
  if (!(Math.abs(basket.y) <= distance * 0.08 && Math.abs(hole.swell) <= distance * 0.022)) return false
  if (route) {
    if (!(
      lane >= 2.5 &&
      route[0]?.x === 0 &&
      route[0]?.z === 0 &&
      route.at(-1)?.x === 0 &&
      route.at(-1)?.z === distance
    ))
      return false
    if (
      !route.every(
        ({ x, z }, i) =>
          Math.abs(x) + lane <= width / 2 &&
          (i === 0 || z - route[i - 1].z > Math.abs(x - route[i - 1].x)),
      )
    )
      return false
    if (
      !hazards.every(
        (h, i) =>
          Number.isFinite(h.y) &&
          hazards.slice(i + 1).every((b) => Math.hypot(h.x - b.x, h.z - b.z) >= h.r + b.r + 3),
      )
    )
      return false
    if (
      gate &&
      (!gateFits(hole, gate.x, gate.z) || Math.abs(gate.y - terrain(hole, gate.x, gate.z) - 3.16) > 0.01)
    )
      return false
  }
  if (!(Math.hypot(weather.wind.x, weather.wind.z) <= 9 && weather.gust >= 0 && weather.gust <= 3))
    return false
  if (!mild.includes(weather.type) && !(mode === 'frenzy' && severe.includes(weather.type))) return false
  if (
    gate &&
    !(
      mode === 'frenzy' &&
      Math.abs(gate.x - fairwayX(hole, gate.z)) <= 2 &&
      gate.z > 5 &&
      gate.z < distance - 5
    )
  )
    return false
  return [...trees, ...hazards].every(
    ({ x, z, r }) =>
      r > 0 &&
      z >= 5 &&
      z <= distance - 4 &&
      (route ? routeClear(route, x, z, r + lane) : Math.abs(x) - r >= 2) &&
      Math.abs(x) + r <= width / 2 &&
      Math.hypot(x, z) - r >= 5 &&
      Math.hypot(x, z - distance) - r >= 5,
  )
}

export function makeRound(def, preset, mode) {
  if (!Number.isInteger(preset) || !PRESETS[preset]) throw new RangeError('Invalid preset')
  if (!['realistic', 'frenzy'].includes(mode)) throw new RangeError('Invalid mode')
  const rand = randomStream(seedFor(`${def.seed}-layouts-${preset}`))
  const candidates = signatures[def.world]
    .map(([, layout]) => layout)
    .filter((layout) => layout !== def.layout)
  const layouts = [...shuffle(candidates, rand), ...shuffle(candidates, rand)]
  if (layouts[3] === layouts[4]) layouts.splice(4, 2, layouts[5], layouts[4])
  const count = PRESETS[preset].holes
  const holes = Array.from({ length: count }, (_, index) => {
    const layout = index === count - 1 ? def.layout : layouts[index]
    const hole = buildHole(def, preset, mode, index, layout)
    if (!validateHole(hole, mode)) throw new Error(`Invalid hole for ${def.id} at ${index + 1}`)
    return hole
  })
  return { ...def, preset, mode, holes, par: holes.reduce((sum, hole) => sum + hole.par, 0) }
}

export function practiceHole(world, distance, weatherType, mode) {
  if (!WORLDS[world] || !Number.isFinite(distance) || distance < 3 || distance > 360) {
    throw new RangeError('Invalid practice range')
  }
  const type =
    mild.includes(weatherType) || (mode === 'frenzy' && severe.includes(weatherType))
      ? weatherType
      : 'clear'
  const seed = seedFor(`practice/${world}/${type}`)
  const strength = type === 'clear' ? 0 : severe.includes(type) ? 5 : 3.5
  return {
    world,
    seed,
    name: 'Practice range',
    index: 0,
    number: 1,
    distance,
    width: 96,
    par: 3,
    elevation: 0,
    swell: 0,
    layout: 'practice',
    tee: { x: 0, y: 0, z: 0 },
    basket: { x: 0, y: 0, z: distance },
    trees: [],
    hazards: [],
    gate: null,
    weather: forecast(world, type, strength, randomStream(seed)),
  }
}
