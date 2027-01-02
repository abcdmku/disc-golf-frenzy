import { DISCS, RENAMED, discById } from './arcade-discs.js'
import { FEVER_PACKS, POWERS, SLOT_PRICES, powerById } from './arcade-powers.js'
import { MAX_LEVELS } from './arcade-physics.js'
import { depthOf, landAt } from './arcade-journey.js'
import { KINDS, PLAIN, STYLES, styleOf } from './arcade-style.js'

// Coins, gems, upgrades and personal bests ride in the existing profile.
// Throw Power climbs for weeks. The others max out along the way.
const climb = (first, ratio, count) =>
  Array.from({ length: count }, (_, i) => {
    const price = first * ratio ** i
    const step = 10 ** Math.max(1, Math.floor(Math.log10(price)) - 1)
    return Math.round(price / step) * step
  })
const upgradePrices = {
  launch: climb(150, 1.45, MAX_LEVELS.launch),
  bounce: climb(200, 2.9, MAX_LEVELS.bounce),
  boost: climb(200, 2.9, MAX_LEVELS.boost),
  magnet: climb(150, 2.9, MAX_LEVELS.magnet),
}
export const UPGRADES = [
  {
    id: 'launch',
    icon: 'Gauge',
    name: 'Throw Power',
    description: 'Leave your hand faster and cover more ground.',
  },
  {
    id: 'bounce',
    icon: 'MoveVertical',
    name: 'Bounce',
    description: 'Rebound higher and keep more speed.',
  },
  { id: 'boost', icon: 'Zap', name: 'Boost', description: 'More thrust for less fuel.' },
  { id: 'magnet', icon: 'Magnet', name: 'Magnet', description: 'Pull in loot and drift toward hoops.' },
].map((item) => ({ ...item, maxLevel: upgradePrices[item.id].length }))
export const MAX_SLOTS = SLOT_PRICES.length + 1

const isCount = (n) => Number.isSafeInteger(n) && n >= 0
const isObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v)
// Journey metres grow exponentially past the Singularity. Records are
// floating-point measurements, while wallet balances must stay exact.
const isDistance = (n) => Number.isFinite(n) && n >= 0

// The first release had five levels per upgrade, a Warp Drive bought with
// the same currency and prices about a fifth of today's.
function modernize(a) {
  if (isObject(a.levels)) {
    for (const { id } of UPGRADES) if (isCount(a.levels[id]) && a.levels[id] <= 5) a.levels[id] *= 2
    if (isCount(a.levels.drive) && a.levels.drive > 0) {
      a.powers = { warp: a.levels.drive }
      a.attached = ['warp']
    }
    delete a.levels.drive
  }
  if (isCount(a.bank) && isCount(a.bank * 5)) a.bank *= 5
  if (isCount(a.spent) && isCount(a.spent * 5)) a.spent *= 5
  a.rev = 2
}

// Then discs stopped being donuts and sharks, and Warp Cores became Gems.
function rename(a) {
  const now = (id) => RENAMED[id] ?? id
  if (Array.isArray(a.owned)) a.owned = a.owned.map(now)
  a.skin = now(a.skin)
  if (isCount(a.cores)) a.gems = a.cores
  delete a.cores
  // Lands already reached don't pay again.
  a.club = clubOf(a.best?.distance)
  // Throw Power went from 10 levels to 40.
  if (isObject(a.levels) && isCount(a.levels.launch)) a.levels.launch *= 2
  a.rev = 3
}

// Old saves have no arcade field. Repair individual missing or malformed
// values without discarding other progress or replacing live references.
export function arcade(save) {
  if (!isObject(save.arcade)) save.arcade = {}
  const a = save.arcade
  if (!a.rev) modernize(a)
  if (a.rev === 2) rename(a)
  for (const key of ['runs', 'bank', 'gems', 'spent', 'wormholes', 'club', 'fevers'])
    if (!isCount(a[key])) a[key] = 0
  if (!isCount(a.bank + a.spent)) a.spent = 0
  if (!isObject(a.best)) a.best = {}
  for (const key of ['score', 'hoops', 'combo']) if (!isCount(a.best[key])) a.best[key] = 0
  if (!isDistance(a.best.distance)) a.best.distance = 0
  if (!isObject(a.levels)) a.levels = {}
  for (const { id, maxLevel } of UPGRADES)
    if (!isCount(a.levels[id]) || a.levels[id] > maxLevel) a.levels[id] = 0
  if (!isObject(a.powers)) a.powers = {}
  for (const { id, prices } of POWERS)
    if (!isCount(a.powers[id]) || a.powers[id] > prices.length) a.powers[id] = 0
  if (!isCount(a.slots) || a.slots < 1 || a.slots > MAX_SLOTS) a.slots = 1
  const known = (list, keep) => [...new Set(Array.isArray(list) ? list.filter(keep) : [])]
  const attached = known(a.attached, (id) => a.powers[id] > 0 && !!powerById(id)).slice(0, a.slots)
  if (!Array.isArray(a.attached) || attached.join() !== a.attached.join()) a.attached = attached
  const owned = known(['basic', ...(Array.isArray(a.owned) ? a.owned : [])], (id) =>
    DISCS.some((d) => d.id === id),
  )
  if (!Array.isArray(a.owned) || owned.join() !== a.owned.join()) a.owned = owned
  if (!a.owned.includes(a.skin)) a.skin = 'basic'
  const { styles, worn } = a
  a.styles = {}
  a.worn = {}
  for (const kind of KINDS) {
    const mine = Array.isArray(styles?.[kind]) ? styles[kind] : []
    const free = STYLES[kind].filter((s) => !s.gems).map((s) => s.id)
    a.styles[kind] = known([...free, ...mine], (id) => !!styleOf(kind, id))
    a.worn[kind] = a.styles[kind].includes(worn?.[kind]) ? worn[kind] : PLAIN[kind]
  }
  return a
}

// Everything a run needs to know about the garage, copied at the throw.
// Styles stay out of it, so a run can't depend on them.
export function loadout(save) {
  const a = arcade(save)
  return {
    ride: a.skin,
    levels: { ...a.levels },
    powers: Object.fromEntries(a.attached.map((id) => [id, a.powers[id]])),
    gems: a.gems,
    fevers: a.fevers,
    wormholes: a.wormholes,
  }
}

const at = (prices, level) => (isCount(level) ? (prices[level] ?? null) : null)
export const upgradeCost = (id, level) =>
  UPGRADES.some((u) => u.id === id) ? at(upgradePrices[id], level) : null
export const powerCost = (id, level) => {
  const power = powerById(id)
  return power ? at(power.prices, level) : null
}
export const slotCost = (slots) => SLOT_PRICES[slots - 1] ?? null

function spendCoins(a, price) {
  if (price === null || a.bank < price) return false
  a.bank -= price
  a.spent += price
  return true
}
function spendGems(a, price) {
  if (price === null || a.gems < price) return false
  a.gems -= price
  return true
}

export function buyUpgrade(save, id) {
  const a = arcade(save)
  if (!spendCoins(a, upgradeCost(id, a.levels[id]))) return false
  a.levels[id]++
  return true
}

// Throw this disc from now on, buying it first when needed.
export function selectDisc(save, id) {
  const disc = DISCS.find((d) => d.id === id)
  if (!disc) return false
  const a = arcade(save)
  if (!a.owned.includes(id)) {
    if (!spendCoins(a, disc.price)) return false
    a.owned.push(id)
  }
  a.skin = id
  return true
}

// Wear a style, buying it with gems first when needed. A null disc takes the
// gem look off and shows the coin disc again.
export function wearStyle(save, kind, id) {
  if (!KINDS.includes(kind)) return false
  const a = arcade(save)
  if (id !== PLAIN[kind] && !a.styles[kind].includes(id)) {
    const style = styleOf(kind, id)
    if (!style || !spendGems(a, style.gems)) return false
    a.styles[kind].push(id)
  }
  a.worn[kind] = id
  return true
}
// What the renderer draws: a gem look over the coin disc, plus the extras.
export function outfit(save) {
  const { skin, worn } = arcade(save)
  const { disc, ...flair } = worn
  return { skin: disc ?? skin, flair }
}

// Unlock or upgrade a power-up. A new one clips on if a slot is free.
export function buyPower(save, id) {
  const a = arcade(save)
  if (!powerById(id) || !spendGems(a, powerCost(id, a.powers[id]))) return false
  a.powers[id]++
  if (a.powers[id] === 1 && a.attached.length < a.slots) a.attached.push(id)
  return true
}

// Rainbow Fever charges stack up until they're used.
export function buyFever(save, count) {
  const a = arcade(save)
  const pack = FEVER_PACKS.find((p) => p.count === count)
  if (!pack || !isCount(a.fevers + count) || !spendGems(a, pack.gems)) return false
  a.fevers += count
  return true
}

// Clip a power-up on or off. With every slot full, the oldest one makes room.
export function attachPower(save, id) {
  const a = arcade(save)
  if (!powerById(id) || !a.powers[id]) return false
  const index = a.attached.indexOf(id)
  if (index >= 0) a.attached.splice(index, 1)
  else {
    if (a.attached.length >= a.slots) a.attached.shift()
    a.attached.push(id)
  }
  return true
}

export function buySlot(save) {
  const a = arcade(save)
  if (!spendGems(a, slotCost(a.slots))) return false
  a.slots++
  return true
}

// Start Frenzy over without touching golf progress. Keep the same object,
// which a running game already holds.
export function resetArcade(save) {
  const a = arcade(save)
  for (const key of Object.keys(a)) delete a[key]
  a.rev = 3
  return arcade(save)
}

// Reaching a land for the first time is the one dependable source of gems.
export const LAND_GEMS = [0, 1, 3, 4, 5, 6, 8, 10, 12, 15, 20, 50]
const clubOf = (metres) => landAt(depthOf(metres || 0))
// Test-build stand-in for buying a pack with Robux.
export function addGems(save, count) {
  const a = arcade(save)
  if (!isCount(count) || !isCount(a.gems + count)) return false
  a.gems += count
  return true
}

// Every land makes the whole run worth more, so income keeps up with prices.
export const distanceBonus = (metres) => 1.7 ** depthOf(metres)

// A retry can legitimately use the same seed and score. Use the lifetime
// of the actual simulation instead of accumulating a log of every attempt.
const paid = new WeakSet()
export function awardRun(save, run) {
  const none = { earned: 0, gems: 0, fevers: 0, records: [] }
  if (run?.done !== true || paid.has(run)) return none
  if (!isDistance(run.z) || run.z === 0 || run.z > Number.MAX_SAFE_INTEGER) return none
  const { score, hoops, maxCombo: combo, coins, jumps = 0, gemsFound = 0, gemsSpent = 0 } = run
  const { feversFound = 0, feversSpent = 0 } = run
  const distance = run.distance ?? run.z
  const lucky = run.powers?.lucky ?? 0
  if (
    !isDistance(distance) ||
    ![score, hoops, combo, coins, jumps, gemsFound, gemsSpent, lucky, feversFound, feversSpent].every(
      isCount,
    ) ||
    lucky > 3
  )
    return none
  const flown = 20 + 2 * coins + Math.floor(run.z / 10) + 6 * hoops + 2 * combo
  const extra = (lucky ? 1.05 + 0.15 * lucky : 1) * discById(run.ride).coins
  const earned = Math.round(flown * distanceBonus(distance) * extra)
  const a = arcade(save)
  const reached = Math.max(a.club, clubOf(distance))
  const bonus = LAND_GEMS.slice(a.club + 1, reached + 1).reduce((sum, gems) => sum + gems, 0)
  // Apply each net change once. Adding pickups to a full wallet before
  // subtracting the spend could round away individual gems or charges.
  const gems = a.gems + (gemsFound - gemsSpent) + bonus
  const fevers = a.fevers + (feversFound - feversSpent)
  if (
    !isCount(fevers) ||
    !isCount(a.bank + a.spent + earned) ||
    !isCount(gems) ||
    !isCount(gemsFound + bonus) ||
    !isCount(a.wormholes + jumps) ||
    !isCount(a.runs + 1)
  )
    return none
  paid.add(run)
  a.runs++
  a.bank += earned
  a.gems = gems
  a.fevers = fevers
  a.club = reached
  a.wormholes += jumps
  const records = []
  for (const [key, value] of Object.entries({ score, distance, hoops, combo })) {
    if (value > a.best[key]) {
      a.best[key] = value
      records.push(key)
    }
  }
  return { earned, gems: gemsFound + bonus, fevers: feversFound, records }
}
