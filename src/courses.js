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
    grade: 0.013,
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
    grade: 0.033,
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
    grade: 0.04,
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
    grade: 0.044,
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
    grade: 0.04,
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

// All cross-sections at a given z share a height. Both end zones flatten smoothly.
// Maximum slope is 1.5 * grade + 3.08 * swell / distance.
export function terrain(hole, x, z) {
  const t = Math.min(1, Math.max(0, z / hole.distance))
  return (hole.elevation ?? 0) * t * t * (3 - 2 * t) + (hole.swell ?? 0) * 16 * t * t * (1 - t) * (1 - t)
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

// Each pattern lays out landmarks relative to the tee-to-basket axis. The safe
// corridor through the middle is a construction invariant, even on storm holes.
function placeLandmarks(hole, preset, weekly, random) {
  const { distance, width, world, trees, hazards, layout } = hole
  const lane = [6.6, 4.4, 3.1, 2.4][preset] - (weekly ? 0.3 : 0)
  const side = random() < 0.5 ? -1 : 1
  const tree = (t, sign, extra = 0) => {
    const r = round1(0.33 + random() * 0.32)
    const x = sign * Math.min(width / 2 - 1, lane + 1 + extra + random() * 1.4)
    const z = t * distance + random() - 0.5
    if (hazards.some((h) => Math.hypot(x - h.x, z - h.z) < r + h.r + 1)) return
    if (trees.some((h) => Math.hypot(x - h.x, z - h.z) < 3.2)) return
    trees.push({ x, z, r, height: round1((world === 1 ? 10 : 6) + random() * 5) })
  }
  const pit = (t, sign, type = WORLDS[world].hazard, extra = 0) => {
    const r = Math.min((width / 2 - lane - 1) / 2, 3.2 + random() * 1.4 + preset * 0.6 + extra)
    hazards.push({ x: sign * (lane + r + random() * 0.7), z: t * distance, r, type })
  }
  const pair = (t, extra) => {
    tree(t, -1, extra)
    tree(t, 1, extra)
  }
  switch (layout) {
    case 'orchard':
      pit(0.74, side, 'sand')
      pair(0.26, 6)
      pair(0.54, 4)
      break
    case 'avenue':
      pit(0.86, side)
      for (const t of [0.18, 0.34, 0.5, 0.66]) pair(t, 1)
      break
    case 'island':
      for (const sign of [-1, 1]) pit(0.83, sign, world === 0 ? 'water' : undefined, 2)
      pair(0.24, 3)
      break
    case 'grove':
      pit(0.56, side)
      for (let i = 0; i < 8; i++) tree(0.16 + i * 0.1, i % 2 ? side : -side, i % 3)
      break
    case 'banks':
      for (const t of [0.28, 0.52, 0.76]) pit(t, side, world === 0 ? 'water' : undefined)
      for (const t of [0.32, 0.62, 0.82]) tree(t, -side)
      break
    case 'bend':
      pit(0.35, -side)
      pit(0.72, side)
      tree(0.33, side)
      tree(0.68, -side)
      break
    case 'bridge':
      for (const t of [0.35, 0.5, 0.65]) {
        pit(t, -1, undefined, 3)
        pit(t, 1, undefined, 3)
      }
      pair(0.8)
      break
    case 'throat':
      pit(0.21, side)
      pit(0.8, -side)
      pair(0.37, 3)
      pair(0.52)
      pair(0.67, 3)
      break
    case 'arch':
      pit(0.6, -side)
      pair(0.26)
      pair(0.74)
      break
    case 'vortex':
      for (let i = 0; i < 5; i++)
        pit(0.18 + i * 0.16, i % 2 ? side : -side, i % 2 ? 'ravine' : 'water', 2)
      pair(0.91)
      break
    default:
      throw new Error('Unknown layout ' + layout)
  }
  // Frame the same landmarks more tightly in higher presets and forest biomes.
  const rows = preset + (weekly ? 1 : 0) + (world === 1 ? 4 : 0)
  for (let i = 0; i < rows; i++) pair(0.14 + 0.72 * random(), random() * 5)
}

function buildHole(def, preset, mode, index, layout) {
  const { world, number } = def
  const theme = WORLDS[world]
  const weekly = def.kind === 'weekly'
  const first = def.id === 'w1c1' && !index && !preset
  const last = index === PRESETS[preset].holes - 1
  const seed = seedFor(`${def.seed}/${preset}/${index}`)
  const random = randomStream(seed)
  // Interleave shorter technical lines with long drives; the signature closes the round.
  const baseDistance = 56 + world * 13 + (number - 1) * 5 + PRESETS[preset].extra
  const variation = last ? 12 : [-12, 0, 8, -5, 10, -9, 6, -3][index]
  const distance = first
    ? 44
    : baseDistance + variation + (weekly ? 8 : 0) + Math.floor(random() * 5) - 2
  const slope = last ? def.slope : random() < 0.5 ? -1 : 1
  const elevation = first ? 0 : round1(distance * slope * theme.grade * (0.55 + random() * 0.45))
  const hole = {
    world,
    seed,
    layout,
    distance,
    elevation,
    preset,
    swell: first ? 0 : (random() - 0.5) * 0.008 * distance,
    width: theme.width - preset * 3 - (weekly ? 2 : 0),
    par: distance < 130 ? 3 : distance < 178 ? 4 : 5,
    tee: { x: 0, y: 0, z: 0 },
    basket: { x: 0, y: elevation, z: distance },
    trees: [],
    hazards: [],
    gate: null,
    weather: weatherFor(def, preset, mode, index, randomStream(seedFor('wind' + seed))),
  }
  placeLandmarks(hole, preset, weekly, random)
  if (mode === 'frenzy' && (index % 2 === 0 || def.finale)) {
    const z = Math.min(49, distance * 0.52)
    hole.gate = { x: (random() - 0.5) * 3, z, y: terrain(hole, 0, z) + 3 }
  }
  return hole
}

export function validateHole(hole, mode) {
  const { tee, basket, distance, weather, trees, hazards, width, gate } = hole
  if (!(distance >= 35 && distance <= 195 && width >= 22)) return false
  if (tee.x !== 0 || tee.z !== 0 || tee.y !== terrain(hole, 0, 0)) return false
  if (basket.x !== 0 || basket.z !== distance || basket.y !== terrain(hole, 0, distance)) return false
  if (!(Math.abs(basket.y) <= distance * 0.05 && Math.abs(hole.swell) <= distance * 0.004)) return false
  if (!(Math.hypot(weather.wind.x, weather.wind.z) <= 9 && weather.gust >= 0 && weather.gust <= 3))
    return false
  if (!mild.includes(weather.type) && !(mode === 'frenzy' && severe.includes(weather.type))) return false
  if (gate && !(mode === 'frenzy' && Math.abs(gate.x) <= 2 && gate.z > 5 && gate.z < distance - 5))
    return false
  return [...trees, ...hazards].every(
    ({ x, z, r }) =>
      r > 0 &&
      z >= 5 &&
      z <= distance - 4 &&
      Math.abs(x) - r >= 2 &&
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
