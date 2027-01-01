// Frenzy bolts, upgrades and personal bests ride in the existing profile.
// They never post to the golf wallet or replace the player's saved round.
const standardPrices = [40, 105, 220, 420, 720]
const drivePrices = [55, 110, 195, 320, 480, 680, 940, 1200]
const prices = (id) => (id === 'drive' ? drivePrices : standardPrices)
export const UPGRADES = [
  { id: 'launch', name: 'Railgun', description: 'Fire faster from the cannon.' },
  { id: 'bounce', name: 'Super Spring', description: 'Bounce higher and keep more speed.' },
  { id: 'boost', name: 'Afterburner', description: 'Get more thrust and burn less fuel.' },
  { id: 'magnet', name: 'Tractor Beam', description: 'Reach more loot and pull toward hoops.' },
  { id: 'drive', name: 'Warp Drive', description: 'Warp farther with every jump.' },
].map((item) => ({ ...item, maxLevel: prices(item.id).length }))
export const SKINS = [
  {
    id: 'stock',
    name: 'Your disc',
    price: 0,
    description: 'Fly your equipped golf disc.',
    color: '#45e8ff',
  },
  {
    id: 'donut',
    name: 'Glaze Craze',
    price: 75,
    description: 'Strawberry icing and rainbow sprinkles.',
    color: '#ff73ab',
  },
  {
    id: 'pizza',
    name: 'Hot Slice',
    price: 180,
    description: 'Double cheese with pepperoni.',
    color: '#ffb73a',
  },
  {
    id: 'ufo',
    name: 'UFO',
    price: 360,
    description: 'A flying saucer with a tiny pilot.',
    color: '#72ffbc',
  },
  {
    id: 'shark',
    name: 'Air Shark',
    price: 640,
    description: 'A shark with a rocket pack.',
    color: '#66aaff',
  },
]
const skinIds = new Set(SKINS.map((skin) => skin.id))
const isCount = (n) => Number.isSafeInteger(n) && n >= 0
const isObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v)
const isDistance = (n) => Number.isFinite(n) && n >= 0 && n <= Number.MAX_SAFE_INTEGER

// Old saves have no arcade field. Repair individual missing or malformed
// values without discarding other progress or replacing live HUD references.
export function arcade(save) {
  if (!isObject(save.arcade)) save.arcade = {}
  const a = save.arcade
  if (!isCount(a.runs)) a.runs = 0
  if (!isCount(a.bank)) a.bank = 0
  if (!isCount(a.spent) || !isCount(a.bank + a.spent)) a.spent = 0
  if (!isObject(a.best)) a.best = {}
  for (const key of ['score', 'hoops', 'combo']) {
    if (!isCount(a.best[key])) a.best[key] = 0
  }
  if (!isDistance(a.best.distance)) a.best.distance = 0
  if (!isObject(a.levels)) a.levels = {}
  for (const { id, maxLevel } of UPGRADES) {
    const level = a.levels[id]
    if (!isCount(level) || level > maxLevel) a.levels[id] = 0
  }
  if (!Array.isArray(a.owned)) a.owned = ['stock']
  if (
    !a.owned.includes('stock') ||
    a.owned.some((id, i) => !skinIds.has(id) || i !== a.owned.indexOf(id))
  ) {
    a.owned = [...new Set(['stock', ...a.owned.filter((id) => skinIds.has(id))])]
  }
  if (!a.owned.includes(a.skin)) a.skin = 'stock'
  return a
}

export function upgradeCost(id, currentLevel) {
  if (!UPGRADES.some((upgrade) => upgrade.id === id) || !isCount(currentLevel)) return null
  return prices(id)[currentLevel] ?? null
}

function spend(a, price) {
  if (price === null || a.bank < price) return false
  a.bank -= price
  a.spent += price
  return true
}

export function buyUpgrade(save, id) {
  const a = arcade(save)
  if (!spend(a, upgradeCost(id, a.levels[id]))) return false
  a.levels[id]++
  return true
}

export function selectSkin(save, id) {
  const skin = SKINS.find((s) => s.id === id)
  if (!skin) return false
  const a = arcade(save)
  if (!a.owned.includes(id)) {
    if (!spend(a, skin.price)) return false
    a.owned.push(id)
  }
  a.skin = id
  return true
}

// A retry can legitimately use the same seed and score. Use the lifetime
// of the actual simulation instead of accumulating a log of every attempt.
const paid = new WeakSet()
export function awardRun(save, run) {
  const none = { earned: 0, records: [] }
  if (run?.done !== true || paid.has(run) || !isDistance(run.z) || run.z === 0) return none
  const { score, hoops, maxCombo: combo, coins, jumps = 0 } = run
  const drive = run.levels?.drive ?? 0
  const distance = run.distance ?? run.z
  if (
    !isDistance(distance) ||
    distance < run.z ||
    ![score, hoops, combo, coins, jumps, drive].every(isCount) ||
    drive > drivePrices.length
  )
    return none
  // Warp metres count in full for personal bests. Bolts reward the actual
  // course flown and a limited number of jumps, even on million-foot runs.
  const warpBonus = Math.min(35, jumps * (1 + Math.floor(drive / 3)))
  const earned = coins + 10 + Math.floor(run.z / 10) + 5 * hoops + 2 * combo + warpBonus
  const a = arcade(save)
  if (!isCount(a.bank + a.spent + earned) || !isCount(a.runs + 1)) return none
  paid.add(run)
  a.runs++
  a.bank += earned
  const records = []
  for (const [key, value] of Object.entries({ score, distance, hoops, combo })) {
    if (value > a.best[key]) {
      a.best[key] = value
      records.push(key)
    }
  }
  return { earned, records }
}
