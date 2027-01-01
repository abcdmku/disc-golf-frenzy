import { transact } from './save.js'
import { unlocked } from './progress.js'
import { randomStream, shuffle } from './courses.js'

// Flight numbers describe launch demands and shape. Levels never set distance.
export const statGuide = {
  speed: {
    min: 1,
    max: 14,
    text: 'How much launch speed the disc needs. Lower speeds suit newer arms.',
  },
  glide: { min: 1, max: 7, text: 'How readily the disc stays airborne.' },
  turn: {
    min: -5,
    max: 1,
    text: 'More negative numbers drift farther right early on a right-handed backhand.',
  },
  fade: { min: 0, max: 5, text: 'Higher numbers finish harder left on a right-handed backhand.' },
}

// Rarity index, name, speed, glide, turn, fade, mass (grams), face color, cyborg.
// New models must have a unique name, which doubles as their permanent save key.
const designs = [
  [
    // Sunny Meadows • forgiving, floaty flights
    [0, 'Daisy', 3, 4, -1, 1, 168, '#ffba39'],
    [0, 'Pollen', 5, 5, -2, 1, 166, '#d8e935'],
    [1, 'Bumble', 6, 5, -2, 2, 170, '#f88427'],
    [1, 'Clover', 4, 4, 0, 1, 174, '#52de98'],
    [2, 'Kestrel', 7, 6, -2, 1, 168, '#3fb9ff'],
    [3, 'Sunbeam', 8, 6, -1, 2, 171, '#ffdc46'],
    [4, 'Skylark', 9, 6, -2, 2, 172, '#fc7886'],
    [5, 'Solar Byte', 6, 5, -1, 1, 170, '#33f3f0', true],
    [6, 'June Bug', 2, 5, 0, 0, 171, '#cef76f'],
    [7, 'Daybreak', 10, 6, -3, 1, 166, '#ff8371'],
  ],
  [
    // Whispering Woods • low fade for narrow gaps
    [0, 'Moss', 2, 3, -1, 0, 174, '#95cb55'],
    [0, 'Fern', 4, 5, -1, 0, 175, '#13cb91'],
    [1, 'Juniper', 6, 4, -1, 1, 172, '#699fff'],
    [1, 'Thicket', 5, 3, 0, 3, 178, '#ff9933'],
    [2, 'Woodsmoke', 7, 5, -2, 0, 169, '#aa82f9'],
    [3, 'Red Fox', 8, 5, -1, 1, 173, '#ff5a39'],
    [4, 'Heartwood', 5, 6, 0, 1, 177, '#fdcd63'],
    [5, 'Lumen', 7, 6, -1, 1, 172, '#73ff72', true],
    [6, 'Night Owl', 9, 4, -1, 2, 174, '#695cfb'],
    [7, 'Wisp', 3, 5, -2, 0, 166, '#4bf0dc'],
  ],
  [
    // Canyon Reach • long carries and reliable finishes
    [0, 'Sandstone', 5, 4, 0, 2, 176, '#ec9557'],
    [0, 'Gecko', 7, 5, -3, 1, 167, '#bbee5a'],
    [1, 'Rimrock', 8, 4, 0, 3, 174, '#fa6c4e'],
    [1, 'Coyote', 9, 5, -2, 2, 170, '#faa530'],
    [2, 'Mesa', 10, 6, -2, 2, 171, '#fb627b'],
    [3, 'Afterburn', 11, 6, -3, 2, 168, '#ed4745'],
    [4, 'Condor', 12, 6, -1, 3, 175, '#ffcf36'],
    [5, 'Jetstream', 10, 5, 0, 2, 174, '#ff44ba', true],
    [6, 'Gold Rush', 4, 3, 1, 4, 178, '#eede61'],
    [7, 'Mirage', 13, 6, -4, 2, 164, '#63dfed'],
  ],
  [
    // Frostbound Peaks • precise approaches and high-altitude turnover lines
    [0, 'Powder', 3, 2, 0, 1, 175, '#eaf9ff'],
    [0, 'Flurry', 6, 6, -3, 1, 167, '#90c7ff'],
    [1, 'Drift', 8, 6, -3, 1, 166, '#6ce1f1'],
    [1, 'Icefall', 4, 2, 0, 3, 177, '#4965f4'],
    [2, 'Alpine', 9, 5, -3, 2, 169, '#8b91fa'],
    [3, 'Polar Jet', 11, 6, -2, 1, 172, '#7b5bed'],
    [4, 'Avalanche', 12, 5, -1, 4, 175, '#2fbdff'],
    [5, 'Cryo Core', 5, 5, -2, 0, 173, '#59fff5', true],
    [6, 'Snowshoe', 1, 3, 0, 0, 173, '#fe89b8'],
    [7, 'Whiteout', 14, 6, -3, 3, 165, '#b2eaff'],
  ],
  [
    // Tempest Dominion • heavier, wind-resistant molds
    [0, 'Squall', 6, 3, 0, 3, 176, '#598fff'],
    [0, 'Gust', 8, 4, -1, 3, 174, '#9f9cf5'],
    [1, 'Gale', 9, 4, 0, 4, 175, '#ca7cff'],
    [1, 'Monsoon', 10, 5, -1, 3, 174, '#569bee'],
    [2, 'Thunder', 11, 4, 0, 4, 175, '#f6d03e'],
    [3, 'Surge', 12, 5, -2, 3, 173, '#f65495'],
    [4, 'Typhoon', 13, 6, -1, 3, 175, '#9742ed'],
    [5, 'Arc Flash', 11, 5, -1, 2, 174, '#ffe735', true],
    [6, 'Storm Eye', 3, 2, 1, 3, 175, '#fa8c49'],
    [7, 'Supercell', 14, 6, -2, 4, 175, '#cb64ff', true],
  ],
]

export const RARITIES = [
  'Common',
  'Uncommon',
  'Rare',
  'Epic',
  'Legendary',
  'Mythic',
  'Limited',
  'Secret',
]
export const SKILLS = {
  strength: {
    name: 'Strength',
    text: 'Raise launch speed. Every six levels handle one faster speed class, up to 14.',
  },
  accuracy: { name: 'Accuracy', text: 'Reduce aim errors. Hit your release and stay in bounds.' },
  timing: { name: 'Timing', text: 'Tame early and late releases by practicing the timing meter.' },
  backhand: { name: 'Backhand', text: 'Improve backhand drives by throwing backhand.' },
  forehand: { name: 'Forehand', text: 'Improve forehand drives by throwing forehand.' },
  putting: { name: 'Putting', text: 'Tighten short releases by putting into the chains.' },
  approach: { name: 'Approach', text: 'Improve controlled approach shots by playing approaches.' },
  wind: { name: 'Wind reading', text: 'Play in a breeze to limit crosswind drift.' },
  control: { name: 'Control', text: 'Throw in Power Golf to spend less influence on steering.' },
}

function model(
  world,
  [index, name, speed, glide, turn, fade, weight, color, cyborg = false],
  starter = false,
) {
  const type = speed <= 3 ? 'putter' : speed <= 5 ? 'midrange' : speed <= 9 ? 'fairway' : 'distance'
  const stability = turn + fade < 0 ? 'Understable' : turn + fade >= 2 ? 'Overstable' : 'Stable'
  return Object.freeze({
    id: name.toLowerCase().replaceAll(' ', '-'),
    name,
    type,
    world,
    rarity: RARITIES[index],
    speed,
    glide,
    turn,
    fade,
    weight,
    color,
    stability,
    cyborg,
    starter,
  })
}

export const CATALOG = [
  model(0, [0, 'Skip', 5, 4, -1, 1, 172, '#ff6339'], true),
  model(0, [0, 'Pip', 2, 3, 0, 1, 173, '#38cece'], true),
  ...designs.flatMap((pool, world) => pool.map((row) => model(world, row))),
]
const byId = new Map(CATALOG.map((disc) => [disc.id, disc]))
const newEntry = (disc) => ({ level: 1, xp: 0, throws: 0, starter: disc.starter })

export function initialDiscs(seed = Math.floor(Math.random() * 2 ** 32)) {
  return {
    inventory: Object.fromEntries(CATALOG.filter((d) => d.starter).map((d) => [d.id, newEntry(d)])),
    equipped: 'skip',
    skills: Object.fromEntries(Object.keys(SKILLS).map((key) => [key, 0])),
    shards: 0,
    pity: [0, 0, 0],
    eggSeed: seed >>> 0,
    practiceStreak: 0,
  }
}

export function equip(save, id) {
  const disc = byId.get(id)
  if (!disc || !save.inventory[id] || (disc.cyborg && save.mode !== 'frenzy')) return false
  save.equipped = id
  return true
}

export function addDisc(save, id) {
  const disc = byId.get(id)
  if (!disc) return null
  const duplicate = !!save.inventory[id]
  const shards = duplicate ? RARITIES.indexOf(disc.rarity) + 1 : 0
  if (duplicate) save.shards = (save.shards ?? 0) + shards
  else save.inventory[id] = newEntry(disc)
  return { disc, duplicate, shards }
}

// Costs in earned dollars. Rarity weights are percentages in RARITIES order.
// A pity draw moves only the lower buckets' weight to the guaranteed tier.
const prices = [
  [50, 200, 600],
  [75, 250, 750],
  [100, 325, 950],
  [125, 425, 1200],
  [150, 500, 1500],
]
const tiers = [
  { name: 'Basic', odds: [56, 30, 10, 3, 1, 0, 0, 0], guarantee: 2 },
  { name: 'Advanced', odds: [10, 38, 31, 14, 6, 1, 0, 0], guarantee: 3 },
  { name: 'Elite', odds: [0, 8, 32, 36, 16, 6, 1.75, 0.25], guarantee: 4 },
]

export function eggs(save, world) {
  if (!Number.isInteger(world) || !prices[world]) return []
  return tiers.map(({ name, odds, guarantee }, tier) => {
    const pity = save.pity[tier]
    const chances = [...odds]
    if (pity >= 9) {
      for (let i = 0; i < guarantee; i++) {
        chances[guarantee] += chances[i]
        chances[i] = 0
      }
    }
    const items = CATALOG.filter(
      (d) => d.world === world && !d.starter && chances[RARITIES.indexOf(d.rarity)] > 0,
    )
    return {
      name,
      tier,
      price: prices[world][tier],
      pity,
      pityRarity: RARITIES[guarantee],
      odds: chances,
      items,
    }
  })
}

export function buyEgg(save, world, tier, id) {
  if (!Number.isInteger(tier)) return null
  const egg = eggs(save, world)[tier]
  if (!egg || !unlocked(save, world)) return null
  if (!transact(save, { id, cash: -egg.price, reason: egg.name + ' egg · World ' + (world + 1) }))
    return null
  // Draw only after payment. Keep the next seed with the transaction.
  const roll = randomStream(save.eggSeed)
  let draw = roll() * 100
  const rank = egg.odds.findIndex((chance) => (draw -= chance) < 0)
  const choices = egg.items.filter((d) => d.rarity === RARITIES[rank])
  const disc = choices[Math.floor(roll() * choices.length)]
  save.eggSeed = Math.floor(roll() * 2 ** 32)
  save.pity[tier] = rank >= tiers[tier].guarantee ? 0 : egg.pity + 1
  return addDisc(save, disc.id)
}

// One disclosed direct offer per world per UTC day. No second roll at checkout.
export function dailyOffer(save, world, now = Date.now()) {
  if (!Number.isInteger(world) || !prices[world] || !Number.isFinite(now) || now < 0) return null
  const day = Math.floor(now / 86400000)
  const pool = CATALOG.filter((d) => d.world === world && !d.starter && RARITIES.indexOf(d.rarity) <= 5)
  // Shuffle each block without replacement so every eligible model rotates in.
  const block = Math.floor(day / pool.length)
  const draw = randomStream(Math.imul(block * prices.length + world, 0x9e3779b1))
  const disc = shuffle(pool, draw)[day % pool.length]
  const price = prices[world][0] * [2, 3, 5, 8, 12, 18][RARITIES.indexOf(disc.rarity)]
  const id = 'offer:' + day + ':' + world
  return { disc, price, id, purchased: save.ledger.some((tx) => tx.id === id) }
}

export function buyOffer(save, offerId, now = Date.now()) {
  if (typeof offerId !== 'string') return null
  const world = Number(offerId.split(':')[2])
  const offer = dailyOffer(save, world, now)
  if (!offer || offer.id !== offerId || !unlocked(save, world)) return null
  if (!transact(save, { id: offer.id, cash: -offer.price, reason: 'Daily disc · ' + offer.disc.name }))
    return null
  return addDisc(save, offer.disc.id)
}

// Disc entries store progress within the level. Skills store lifetime XP.
const CAP = 50
const glideRanks = [5, 10, 25, 40, 50]
const levelCost = (level) => (level < CAP ? 32 + (level - 1) * 4 : 0)
const maxXP = Array.from({ length: CAP }, (_, i) => levelCost(i + 1)).reduce((a, b) => a + b)
const unit = (n) => (Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0)

export function stats(save, id = save.equipped) {
  const base = byId.get(id) ?? byId.get('skip')
  const { level, xp, throws = 0 } = save.inventory[base.id] ?? newEntry(base)
  const glide = base.glide + glideRanks.filter((rank) => level >= rank).length / 10
  return {
    ...base,
    base,
    level,
    xp,
    throws,
    glide,
    next: levelCost(level),
    design: save.cosmetics?.[base.id],
  }
}

// A duplicate never displaces earned disc XP or cosmetics.
export function upgrade(save, id) {
  const entry = save.inventory[id]
  if (!entry || !byId.has(id) || entry.level >= CAP || !(save.shards >= 3)) return false
  save.shards -= 3
  entry.level++
  if (entry.level === CAP) entry.xp = 0
  return true
}

export function skillProgress(save, key) {
  let xp = Math.min(maxXP, save.skills[key] ?? 0)
  let level = 1
  while (level < CAP && xp >= levelCost(level)) {
    xp -= levelCost(level)
    level++
  }
  return { level, xp, next: levelCost(level) }
}

export function skillLevels(save) {
  return Object.fromEntries(Object.keys(SKILLS).map((key) => [key, skillProgress(save, key).level]))
}

function improve(save, key, amount) {
  const gained = Math.min(amount, Math.max(0, maxXP - save.skills[key]))
  save.skills[key] += gained
  return gained
}

export function train(save, score) {
  if (!unit(score)) return 0
  const effort = 6 + 24 * unit(score)
  return improve(save, 'strength', Math.round(effort * (save.trainingGear ? 1.1 : 1)))
}

// Called once by progression for a settled throw. Replays never call this.
export function awardXP(
  save,
  {
    discId = save.equipped,
    type = 'backhand',
    mode = save.mode,
    practice = false,
    timing = 0,
    power = 1,
    scored = false,
    distance = 0,
    wind = 0,
    penalty = 0,
  },
) {
  const entry = save.inventory[discId]
  const model = byId.get(discId)
  const result = { discXP: 0, skillXP: {}, level: entry?.level ?? 0 }
  if (!entry || !model || (model.cyborg && mode !== 'frenzy')) return result
  if (!['putt', 'backhand', 'forehand', 'approach'].includes(type)) return result
  entry.throws = (entry.throws ?? 0) + 1

  const drive = type === 'backhand' || type === 'forehand'
  const lowEffort = !scored && (distance < 1 || (drive && unit(power) < 0.2))
  save.practiceStreak = practice && lowEffort ? Math.min(4, (save.practiceStreak ?? 0) + 1) : 0
  // Give learning credit for mistakes, then taper empty attempts to zero.
  const reward = lowEffort ? Math.max(0, 4 - save.practiceStreak) / 8 : penalty ? 0.5 : 1
  const precision = 1 - unit(Math.abs(timing))
  const bonus = scored ? 3 : 0
  const gain = (points) => Math.round(points * reward)
  const learn = (key, points) => {
    result.skillXP[key] = improve(save, key, gain(points))
  }

  learn(type === 'putt' ? 'putting' : type, 3 + 3 * precision + bonus)
  learn('accuracy', 1 + 2 * precision + bonus)
  learn('timing', 1 + 3 * precision)
  if (drive && unit(power) >= 0.6) learn('strength', 3 * unit(power))
  if (wind >= 1) learn('wind', 2 + Math.min(3, wind / 3) + bonus)
  if (mode === 'frenzy') learn('control', 2 + precision + bonus)

  // A single throw earns at most 13 XP, less than one full level.
  if (entry.level === CAP) return result
  result.discXP = gain(3 + 4 * precision + 2 * bonus)
  if (entry.level === CAP - 1) result.discXP = Math.min(result.discXP, levelCost(entry.level) - entry.xp)
  entry.xp += result.discXP
  if (entry.xp >= levelCost(entry.level)) {
    entry.xp -= levelCost(entry.level)
    entry.level++
  }
  result.level = entry.level
  return result
}
