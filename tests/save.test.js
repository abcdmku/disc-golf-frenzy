import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fresh, load, persist, transact, SAVE_KEY } from '../src/save.js'
import { CAMPAIGN, makeRound } from '../src/courses.js'
import { buyEgg, equip } from '../src/discs.js'

function memoryStorage() {
  const items = new Map()
  return {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, String(value)),
  }
}

const egg = { id: 'egg:1', reason: 'Basic egg', cash: -50 }
const bonus = { id: 'unlock:1', reason: 'Course clear', cash: 35, gems: 3 }

test('a new player has an independent profile and $100 for the tutorial', () => {
  const a = fresh()
  const b = fresh()
  assert.equal(a.cash, 100)
  assert.equal(a.gems, 0)
  assert.deepEqual(a.ledger, [])
  assert.equal(transact(a, egg), true)
  assert.equal(a.cash, 50)
  assert.equal(b.cash, 100)
  assert.notEqual(a.inventory, b.inventory)
  assert.notEqual(a.ledger, b.ledger)
  assert.notEqual(a.settings, b.settings)
})

test('the documented example is a playable profile after a real Basic egg purchase', () => {
  const storage = memoryStorage()
  const example = readFileSync(new URL('../docs/example-save.json', import.meta.url), 'utf8')
  storage.setItem(SAVE_KEY, example)
  const save = load(storage)
  assert.deepEqual(save, JSON.parse(example))
  assert.equal(save.cash, 50)
  assert.equal(buyEgg(save, 0, 0, 'example:basic'), null)
  const next = buyEgg(save, 0, 0, 'second:basic')
  assert.equal(equip(save, next.disc.id), true)
  assert.equal(save.cash, 0)
  assert.equal(persist(save, storage), true)
  assert.deepEqual(load(storage), save)
})

test('a ledger entry has immutable ID, amount, reason, balances and UTC time', () => {
  const save = fresh()
  assert.equal(transact(save, bonus), true)
  const [entry] = save.ledger
  assert.deepEqual(entry, { ...bonus, balance: 135, gemBalance: 3, time: entry.time })
  assert.ok(Number.isSafeInteger(entry.time) && entry.time > 0)
  assert.ok(Object.isFrozen(entry))
  assert.equal(transact(save, { id: 'spend', reason: 'Purchase', cash: -135, gems: -3 }), true)
  assert.equal(save.cash, 0)
  assert.equal(save.gems, 0)
})

test('failed transactions are side-effect free, even if one currency would be affordable', () => {
  const save = fresh()
  const before = structuredClone(save)
  for (const patch of [
    { cash: -101, gems: 2 },
    { cash: 500, gems: -1 },
    { id: '' },
    { reason: '  ' },
    { cash: 0.5 },
    { cash: NaN },
    { cash: '5' },
    { cash: null },
    { gems: Infinity },
    { cash: Number.MAX_SAFE_INTEGER },
    { gems: Number.MAX_SAFE_INTEGER + 1 },
  ]) {
    assert.equal(transact(save, { ...bonus, ...patch }), false)
    assert.deepEqual(save, before)
  }
})

test('a purchase, non-currency claim and reward each post once across reloads', () => {
  const storage = memoryStorage()
  const save = load(storage)
  const rewards = [egg, bonus, { id: 'art:1', reason: 'Starter trail' }]
  for (const tx of rewards) assert.equal(transact(save, tx), true)
  save.owned.push('trail')
  assert.equal(persist(save, storage), true)
  const restored = load(storage)
  for (const tx of rewards) assert.equal(transact(restored, { ...tx, cash: 1000 }), false)
  assert.deepEqual(restored, save)
  assert.ok(restored.ledger.every(Object.isFrozen))
})

test('checkpoint, settings, XP, records, familiarity and tutorial persist together', () => {
  const storage = memoryStorage()
  const save = fresh()
  save.seenIntro = true
  save.tutorial = 3
  save.mode = 'frenzy'
  save.skills.accuracy = 50
  save.inventory[save.equipped].xp = 15
  save.settings.units = 'm'
  const round = makeRound(CAMPAIGN[1], 1, 'frenzy')
  save.round = {
    round,
    id: 'round:1',
    index: 1,
    lie: round.holes[1].tee,
    scores: [{ strokes: 3, penalties: 0 }],
  }
  save.completed.w1c1 = true
  save.records['w1c1:realistic:0'] = { strokes: 9, par: 9, stars: 2 }
  save.familiarity.w1c1 = 3
  assert.equal(persist(save, storage), true)
  assert.deepEqual(load(storage), JSON.parse(JSON.stringify(save)))
  save.round.index = 2
  assert.equal(persist(save, storage), false)
  assert.equal(load(storage).round.index, 1)
})

test('a damaged save recovers the intact backup without reissuing awards', () => {
  const storage = memoryStorage()
  const save = fresh()
  transact(save, bonus)
  persist(save, storage)
  const duplicated = { ...save, ledger: [...save.ledger, ...save.ledger] }
  for (const broken of [
    '{',
    'null',
    JSON.stringify({ ...save, inventory: null }),
    JSON.stringify({ ...save, cash: -1 }),
    JSON.stringify(duplicated),
  ]) {
    storage.setItem(SAVE_KEY, broken)
    const recovered = load(storage)
    assert.deepEqual(recovered, save)
    assert.equal(transact(recovered, bonus), false)
    assert.equal(persist(recovered, storage), true)
    assert.deepEqual(JSON.parse(storage.getItem(SAVE_KEY)), save)
  }
})

test('v0 migration fills defaults and reconciles legacy balances exactly once', () => {
  const storage = memoryStorage()
  storage.setItem(SAVE_KEY, JSON.stringify({ version: 0, cash: 60, gems: 3, settings: { muted: true } }))
  const save = load(storage)
  assert.equal(save.version, 1)
  assert.equal(save.settings.muted, true)
  assert.equal(save.settings.units, 'ft')
  assert.equal(save.ledger[0].cash, -40)
  assert.equal(transact(save, egg), true)
  assert.equal(persist(save, storage), true)
  const restored = load(storage)
  assert.equal(restored.cash, 10)
  assert.equal(restored.gems, 3)
  assert.equal(restored.ledger.length, 2)
})

test('unreadable newer save versions survive an older build', () => {
  const storage = memoryStorage()
  const future = JSON.stringify({ version: 99 })
  storage.setItem(SAVE_KEY, future)
  assert.equal(persist(load(storage), storage), false)
  assert.equal(storage.getItem(SAVE_KEY), future)
})

test('a stale tab cannot overwrite the most recently committed snapshot', () => {
  const storage = memoryStorage()
  const first = load(storage)
  const second = load(storage)
  transact(first, bonus)
  assert.equal(persist(first, storage), true)
  transact(second, egg)
  assert.equal(persist(second, storage), false)
  assert.deepEqual(load(storage), first)
})

test('blocked storage or quota exhaustion does not destroy the last committed state', () => {
  const storage = memoryStorage()
  const save = fresh()
  persist(save, storage)
  transact(save, bonus)
  storage.setItem = () => {
    throw new Error('Quota exceeded')
  }
  assert.equal(persist(save, storage), false)
  assert.equal(load(storage).cash, 100)
  storage.getItem = () => {
    throw new Error('Access blocked')
  }
  const session = load(storage)
  assert.equal(transact(session, egg), true)
  assert.equal(persist(session, storage), false)
})
