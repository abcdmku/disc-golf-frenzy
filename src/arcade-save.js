import { DISCS, discById } from './arcade-discs.js'
import { POWERS, SLOT_PRICES, powerById } from './arcade-powers.js'

// Coins, cores, upgrades and personal bests ride in the existing profile.
// They never post to the golf wallet or replace the player's saved round.
const upgradePrices = [100, 250, 600, 1500, 3600, 8500, 20000, 50000, 120000, 300000]
export const UPGRADES = [
  { id: 'launch', name: 'Power Rim', description: 'Fly out of your hand faster.' },
  { id: 'bounce', name: 'Rubber Bumper', description: 'Bounce higher and keep more speed.' },
  { id: 'boost', name: 'Jet Nozzles', description: 'Get more thrust and burn less fuel.' },
  { id: 'magnet', name: 'Tractor Coils', description: 'Reach more loot and pull toward hoops.' },
].map((item) => ({ ...item, maxLevel: upgradePrices.length }))
export const MAX_SLOTS = SLOT_PRICES.length + 1

const isCount = (n) => Number.isSafeInteger(n) && n >= 0
const isObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v)
const isDistance = (n) => Number.isFinite(n) && n >= 0 && n <= Number.MAX_SAFE_INTEGER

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

// Old saves have no arcade field. Repair individual missing or malformed
// values without discarding other progress or replacing live references.
export function arcade(save) {
  if (!isObject(save.arcade)) save.arcade = {}
  const a = save.arcade
  if (a.rev !== 2) modernize(a)
  for (const key of ['runs', 'bank', 'cores', 'spent', 'wormholes']) if (!isCount(a[key])) a[key] = 0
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
  const owned = known(['stock', ...(Array.isArray(a.owned) ? a.owned : [])], (id) =>
    DISCS.some((d) => d.id === id),
  )
  if (!Array.isArray(a.owned) || owned.join() !== a.owned.join()) a.owned = owned
  if (!a.owned.includes(a.skin)) a.skin = 'stock'
  return a
}

// Everything a run needs to know about the garage, copied at the throw.
export function loadout(save) {
  const a = arcade(save)
  return {
    ride: a.skin,
    levels: { ...a.levels },
    powers: Object.fromEntries(a.attached.map((id) => [id, a.powers[id]])),
    cores: a.cores,
    wormholes: a.wormholes,
  }
}

const at = (prices, level) => (isCount(level) ? (prices[level] ?? null) : null)
export const upgradeCost = (id, level) =>
  UPGRADES.some((u) => u.id === id) ? at(upgradePrices, level) : null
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
function spendCores(a, price) {
  if (price === null || a.cores < price) return false
  a.cores -= price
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

// Unlock or upgrade a power-up. A new one clips on if a slot is free.
export function buyPower(save, id) {
  const a = arcade(save)
  if (!powerById(id) || !spendCores(a, powerCost(id, a.powers[id]))) return false
  a.powers[id]++
  if (a.powers[id] === 1 && a.attached.length < a.slots) a.attached.push(id)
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
  if (!spendCores(a, slotCost(a.slots))) return false
  a.slots++
  return true
}

// Start Frenzy over without touching golf progress. Keep the same object,
// which a running game already holds.
export function resetArcade(save) {
  const a = arcade(save)
  for (const key of Object.keys(a)) delete a[key]
  a.rev = 2
  return arcade(save)
}

// Going farther makes everything in the run worth more, so income keeps up
// with prices all the way to the million-foot throws.
export const distanceBonus = (metres) => (1 + metres / 304.8) ** 0.6

// A retry can legitimately use the same seed and score. Use the lifetime
// of the actual simulation instead of accumulating a log of every attempt.
const paid = new WeakSet()
export function awardRun(save, run) {
  const none = { earned: 0, cores: 0, records: [] }
  if (run?.done !== true || paid.has(run) || !isDistance(run.z) || run.z === 0) return none
  const { score, hoops, maxCombo: combo, coins, jumps = 0, coresFound = 0, coresSpent = 0 } = run
  const distance = run.distance ?? run.z
  const lucky = run.powers?.lucky ?? 0
  if (
    !isDistance(distance) ||
    distance < run.z ||
    ![score, hoops, combo, coins, jumps, coresFound, coresSpent, lucky].every(isCount) ||
    lucky > 3
  )
    return none
  const flown = 20 + 2 * coins + Math.floor(run.z / 10) + 6 * hoops + 2 * combo
  const extra = (lucky ? 1.05 + 0.15 * lucky : 1) * discById(run.ride).coins
  const earned = Math.round(flown * distanceBonus(distance) * extra)
  const a = arcade(save)
  const cores = a.cores + coresFound - coresSpent
  if (!isCount(a.bank + a.spent + earned) || !isCount(cores) || !isCount(a.runs + 1)) return none
  paid.add(run)
  a.runs++
  a.bank += earned
  a.cores = cores
  a.wormholes += jumps
  const records = []
  for (const [key, value] of Object.entries({ score, distance, hoops, combo })) {
    if (value > a.best[key]) {
      a.best[key] = value
      records.push(key)
    }
  }
  return { earned, cores: coresFound, records }
}
