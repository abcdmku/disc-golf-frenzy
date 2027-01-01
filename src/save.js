import { initialDiscs, CATALOG, SKILLS } from './discs.js'

export const SAVE_KEY = 'disc-golf-frenzy.save'
const BACKUP_KEY = SAVE_KEY + '.backup'
const VERSION = 1
const STARTING_CASH = 100

// Remember the exact snapshot each tab loaded, outside the serialized game state.
const snapshots = new WeakMap()
const READ_ONLY = Symbol('read-only')
const record = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const nonnegativeInt = (value) => Number.isSafeInteger(value) && value >= 0
const text = (value) => typeof value === 'string' && value.trim().length > 0
const mode = (value) => value === 'realistic' || value === 'frenzy'
const point = (p) => record(p) && [p.x, p.y, p.z].every(Number.isFinite)

export function fresh() {
  return {
    version: VERSION,
    ...initialDiscs(),
    cash: STARTING_CASH,
    gems: 0,
    ledger: [],
    mode: 'realistic',
    settings: {
      music: 0.35,
      sfx: 0.65,
      siren: 0.4,
      muted: false,
      reduced: false,
      units: 'ft',
      camera: 1,
      quality: 'high',
      familiarity: true,
      scale: 1,
    },
    round: null,
    seenIntro: false,
    tutorial: 0,
    completed: {},
    records: {},
    familiarity: {},
    achievements: {},
    challenges: {},
    stats: {},
    favorites: [],
    loadout: [],
    cosmetics: {},
    owned: [],
    pins: [],
    training: { sessions: 0, best: 0 },
    trainingGear: false,
    practice: { world: 0, distance: 61, weather: 'clear' },
  }
}

// Both currencies post together. Callers grant the item/mark the claim only on
// success and persist the whole save once, after those changes are complete.
export function transact(save, tx) {
  if (!record(tx)) return false
  const { id, reason, cash = 0, gems = 0 } = tx
  if (!text(id) || !text(reason) || !Number.isSafeInteger(cash) || !Number.isSafeInteger(gems))
    return false
  if (
    !nonnegativeInt(save.cash) ||
    !nonnegativeInt(save.gems) ||
    save.ledger.some((entry) => entry.id === id)
  )
    return false
  const balance = save.cash + cash
  const gemBalance = save.gems + gems
  if (!nonnegativeInt(balance) || !nonnegativeInt(gemBalance)) return false

  save.ledger.push(Object.freeze({ id, reason, cash, gems, balance, gemBalance, time: Date.now() }))
  save.cash = balance
  save.gems = gemBalance
  return true
}

// Detect truncated or inconsistent saves. Local data is never proof of an
// entitlement, tournament score, or real-money purchase.
function validWallet(save) {
  if (!Array.isArray(save.ledger)) return false
  const ids = new Set()
  let balance = STARTING_CASH
  let gems = 0
  for (const row of save.ledger) {
    if (!record(row) || !text(row.id) || !text(row.reason) || ids.has(row.id)) return false
    if (!Number.isSafeInteger(row.cash) || !Number.isSafeInteger(row.gems) || !nonnegativeInt(row.time))
      return false
    ids.add(row.id)
    balance += row.cash
    gems += row.gems
    if (
      !nonnegativeInt(balance) ||
      !nonnegativeInt(gems) ||
      row.balance !== balance ||
      row.gemBalance !== gems
    )
      return false
  }
  return save.cash === balance && save.gems === gems
}

function validCheckpoint(cp) {
  if (cp === null) return true
  if (!record(cp) || !record(cp.round) || !point(cp.lie) || !text(cp.id)) return false
  const { round, index, scores } = cp
  return (
    mode(round.mode) &&
    Number.isInteger(round.preset) &&
    round.preset >= 0 &&
    round.preset <= 3 &&
    Array.isArray(round.holes) &&
    Number.isInteger(index) &&
    index >= 0 &&
    index < round.holes.length &&
    Array.isArray(scores) &&
    scores.length === index &&
    round.holes.every(
      (h) =>
        point(h?.tee) &&
        point(h.basket) &&
        record(h.weather?.wind) &&
        Array.isArray(h.trees) &&
        Array.isArray(h.hazards),
    )
  )
}

function validSave(save) {
  return (
    save.version === VERSION &&
    validWallet(save) &&
    mode(save.mode) &&
    validCheckpoint(save.round) &&
    [
      save.inventory,
      save.skills,
      save.settings,
      save.completed,
      save.records,
      save.familiarity,
      save.stats,
      save.achievements,
      save.challenges,
      save.cosmetics,
    ].every(record) &&
    text(save.equipped) &&
    Object.hasOwn(save.inventory, save.equipped) &&
    Object.entries(save.inventory).every(
      ([id, disc]) =>
        CATALOG.some((d) => d.id === id) &&
        Number.isInteger(disc?.level) &&
        disc.level >= 1 &&
        disc.level <= 50 &&
        Number.isFinite(disc.xp),
    ) &&
    Object.keys(SKILLS).every((key) => Number.isFinite(save.skills[key])) &&
    Array.isArray(save.pity) &&
    save.pity.length === 3 &&
    save.pity.every(nonnegativeInt) &&
    [save.owned, save.favorites, save.pins].every(Array.isArray)
  )
}

// Version 0: flat profile with a balance but no journal. Preserve that balance
// via a single opening adjustment, then use the same journal checks as v1.
function migrate(old) {
  const defaults = fresh()
  const save = {
    ...defaults,
    ...old,
    version: VERSION,
    settings: { ...defaults.settings, ...old.settings },
    skills: { ...defaults.skills, ...old.skills },
  }
  if (!old.ledger && (save.cash !== STARTING_CASH || save.gems !== 0)) {
    if (!nonnegativeInt(save.cash) || !nonnegativeInt(save.gems)) return null
    save.ledger.push({
      id: 'migration:0',
      reason: 'Opening balance',
      cash: save.cash - STARTING_CASH,
      gems: save.gems,
      balance: save.cash,
      gemBalance: save.gems,
      time: 0,
    })
  }
  return save
}

function decode(raw) {
  if (!raw) return null
  let save
  try {
    save = JSON.parse(raw)
  } catch {
    return null
  }
  if (!record(save)) return null
  if (save.version > VERSION) throw new Error('Newer save format')
  if (save.version === 0) save = migrate(save)
  if (!save || !validSave(save)) return null
  save.ledger.forEach(Object.freeze)
  return save
}

export function load(storage) {
  try {
    storage ??= globalThis.localStorage
    const raw = storage.getItem(SAVE_KEY)
    const save = decode(raw) ?? decode(storage.getItem(BACKUP_KEY)) ?? fresh()
    snapshots.set(save, raw)
    return save
  } catch {
    // Private browsing may block even reading localStorage. A future save
    // version must survive even if only its backup is readable.
    const save = fresh()
    snapshots.set(save, READ_ONLY)
    return save
  }
}

export function persist(save, storage) {
  try {
    storage ??= globalThis.localStorage
    if (!validSave(save)) return false
    const previous = storage.getItem(SAVE_KEY)
    if (previous !== (snapshots.get(save) ?? null)) return false
    const raw = JSON.stringify(save)
    // One atomic setItem contains the wallet, claim IDs and the awarded items.
    storage.setItem(SAVE_KEY, raw)
    snapshots.set(save, raw)
    try {
      storage.setItem(BACKUP_KEY, raw)
    } catch {
      // A storage quota can leave room for the primary copy only.
    }
    return true
  } catch {
    return false
  }
}
