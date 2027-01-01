import test from 'node:test'
import assert from 'node:assert/strict'
import {
  arcade,
  awardRun,
  buyUpgrade,
  selectSkin,
  SKINS,
  UPGRADES,
  upgradeCost,
} from '../src/arcade-save.js'
import { load, persist, SAVE_KEY, transact, fresh } from '../src/save.js'
import { createRun, stepRun } from '../src/arcade-physics.js'
import { CAMPAIGN, makeRound } from '../src/courses.js'

const sample = { done: true, seed: 177, z: 217.89, score: 1500, hoops: 4, maxCombo: 3, coins: 14 }
const empty = { earned: 0, records: [] }

function memory() {
  const slots = new Map()
  return {
    getItem: (key) => slots.get(key) ?? null,
    setItem: (key, value) => slots.set(key, String(value)),
  }
}

test('completed launches pay once, break independent records and allow retrying the same seed', () => {
  const save = fresh()
  const a = arcade(save)
  const run = { ...sample, done: false }
  assert.deepEqual(awardRun(save, run), empty)
  assert.equal(a.runs, 0)
  run.done = true
  Object.freeze(run)
  const first = awardRun(save, run)
  assert.deepEqual(first.records, ['score', 'distance', 'hoops', 'combo'])
  assert.ok(first.earned >= 40 && first.earned <= 80)
  assert.equal(a.bank, first.earned)
  assert.deepEqual(awardRun(save, run), empty)
  const retry = awardRun(save, { ...run, coins: run.coins + 2 })
  assert.deepEqual(retry, { earned: first.earned + 2, records: [] })
  const next = awardRun(save, { ...run, z: 202, score: 2000, hoops: 5, maxCombo: 2 })
  assert.deepEqual(next.records, ['score', 'hoops'])
  assert.deepEqual(a.best, { score: 2000, distance: 217.89, hoops: 5, combo: 3 })
  assert.equal(a.runs, 3)
  assert.equal(a.bank, first.earned + retry.earned + next.earned)
})

test('unusable flight data and numeric overflow cannot corrupt the wallet or personal bests', () => {
  const save = fresh()
  const a = arcade(save)
  const initial = structuredClone(a)
  for (const invalid of [
    { z: NaN },
    { z: 0 },
    { z: -10 },
    { z: Infinity },
    { distance: Infinity },
    { distance: -1 },
    { jumps: 0.25 },
    { levels: { drive: 9 } },
    { score: 1.1 },
    { hoops: -4 },
    { maxCombo: '3' },
    { coins: Number.MAX_SAFE_INTEGER },
    { coins: NaN },
    { done: 'no' },
  ]) {
    assert.deepEqual(awardRun(save, { ...sample, ...invalid }), empty)
    assert.deepEqual(a, initial)
  }
  a.bank = Number.MAX_SAFE_INTEGER
  assert.deepEqual(awardRun(save, { ...sample }), empty)
  assert.equal(a.bank, Number.MAX_SAFE_INTEGER)
  assert.equal(a.runs, 0)
})

test('standard upgrades cap at five and Warp Drive at eight, each charging exactly the displayed price', () => {
  const save = fresh()
  const a = arcade(save)
  assert.equal(buyUpgrade(save, 'launch'), false)
  assert.equal(a.bank, 0)
  assert.equal(a.levels.launch, 0)
  a.bank = 100000
  assert.equal(UPGRADES.length, 5)
  for (const { id, maxLevel } of UPGRADES) {
    const prices = id === 'drive' ? [55, 110, 195, 320, 480, 680, 940, 1200] : [40, 105, 220, 420, 720]
    assert.equal(maxLevel, prices.length)
    let last = 0
    for (let i = 0; i < maxLevel; i++) {
      const price = upgradeCost(id, i)
      assert.equal(price, prices[i])
      assert.ok(Number.isSafeInteger(price) && price > last)
      const before = a.bank
      assert.equal(buyUpgrade(save, id), true)
      assert.equal(a.levels[id], i + 1)
      assert.equal(a.bank, before - price)
      assert.equal(a.bank + a.spent, 100000)
      last = price
    }
    const capped = structuredClone(a)
    assert.equal(upgradeCost(id, maxLevel), null)
    assert.equal(buyUpgrade(save, id), false)
    assert.deepEqual(a, capped)
  }
  for (const level of [-1, '1', 1.3, Infinity, null]) assert.equal(upgradeCost('boost', level), null)
  for (const key of ['__proto__', 'constructor', 'nope', 'toString']) {
    assert.equal(upgradeCost(key, 0), null)
    assert.equal(buyUpgrade(save, key), false)
    assert.equal(selectSkin(save, key), false)
  }
})

test('warp jumps set the true distance record without paying bolts for skipped track', () => {
  const save = fresh()
  const a = arcade(save)
  const { earned: base } = awardRun(save, { ...sample })
  const travel = (drive, jumps, distance) =>
    awardRun(save, { ...sample, levels: { drive }, jumps, distance })
  assert.deepEqual(travel(1, 2, 850), { earned: base + 2, records: ['distance'] })
  assert.deepEqual(travel(3, 2, 5200), { earned: base + 4, records: ['distance'] })
  assert.deepEqual(travel(6, 2, 400000), { earned: base + 6, records: ['distance'] })
  assert.deepEqual(travel(8, 50, 45000000.15), { earned: base + 35, records: ['distance'] })
  assert.deepEqual(travel(8, 50, 20000), { earned: base + 35, records: [] })
  assert.equal(a.best.distance, 45000000.15)
  assert.equal(a.bank, 6 * base + 82)
})

test('a player can earn Warp Drive, reload and set a new distance record on the same track', () => {
  const storage = memory()
  function launch(save) {
    const run = createRun({ seed: 1, levels: arcade(save).levels })
    while (!run.done && run.time < 120) stepRun(run, { boost: !!run.warp })
    assert.ok(run.done)
    assert.ok(awardRun(save, run).earned > 0)
    return run
  }
  const save = load(storage)
  const first = launch(save)
  assert.equal(first.distance, first.z)
  assert.ok(buyUpgrade(save, 'drive'))
  assert.ok(persist(save, storage))
  const restored = load(storage)
  const next = launch(restored)
  assert.ok(next.jumps > 0)
  assert.ok(next.distance > next.z)
  assert.ok(next.distance > first.distance)
  assert.equal(arcade(restored).best.distance, next.distance)
  assert.equal(arcade(restored).runs, 2)
})

test('pre-drive profiles keep all purchases and can save a maxed Warp Drive', () => {
  const storage = memory()
  const old = fresh()
  old.arcade = { bank: 4000, spent: 40, levels: { launch: 1, bounce: 0, boost: 0, magnet: 0 }, runs: 27 }
  assert.ok(persist(old, storage))
  const save = load(storage)
  const a = arcade(save)
  assert.equal(a.levels.drive, 0)
  assert.equal(a.runs, 27)
  assert.equal(a.levels.launch, 1)
  for (let i = 0; i < 8; i++) assert.ok(buyUpgrade(save, 'drive'))
  assert.equal(a.bank, 20)
  assert.equal(a.spent, 4020)
  awardRun(save, { ...sample, distance: 1234567.8, jumps: 2, levels: a.levels })
  assert.ok(persist(save, storage))
  const restored = arcade(load(storage))
  assert.equal(restored.levels.drive, 8)
  assert.equal(restored.best.distance, 1234567.8)
  assert.deepEqual(restored, a)
})

test('styles are a one-time purchase and never alter the golf bag or launcher levels', () => {
  const save = fresh()
  const original = structuredClone(save)
  const a = arcade(save)
  assert.equal(selectSkin(save, 'shark'), false)
  assert.equal(a.skin, 'stock')
  assert.deepEqual(a.owned, ['stock'])
  a.bank = SKINS.reduce((sum, skin) => sum + skin.price, 0)
  const start = a.bank
  for (const { id, price } of SKINS) {
    const before = a.bank
    assert.equal(selectSkin(save, id), true)
    assert.equal(a.skin, id)
    assert.equal(a.bank, before - price)
    assert.ok(a.owned.includes(id))
  }
  for (const { id } of SKINS) assert.equal(selectSkin(save, id), true)
  assert.equal(a.bank, 0)
  assert.equal(a.spent, start)
  assert.equal(a.owned.length, SKINS.length)
  assert.deepEqual(a.levels, { launch: 0, bounce: 0, boost: 0, magnet: 0, drive: 0 })
  assert.deepEqual(save, { ...original, arcade: a })
})

test('an older golf profile retains its checkpoint, currencies and gear across arcade play, stale tabs and backup recovery', () => {
  const storage = memory()
  const old = fresh()
  const round = makeRound(CAMPAIGN[3], 1, 'frenzy')
  old.round = {
    round,
    id: 'old:round',
    index: 1,
    lie: round.holes[1].tee,
    scores: [{ strokes: 3, penalties: 0 }],
  }
  old.settings.units = 'm'
  old.tutorial = 3
  old.owned.push('cosmetic')
  assert.ok(transact(old, { id: 'golf:1', reason: 'Round win', cash: 38, gems: 2 }))
  assert.ok(persist(old, storage))
  const save = load(storage)
  const stale = load(storage)
  const golf = structuredClone(save)
  const a = arcade(save)
  for (let n = 0; n < 6; n++) awardRun(save, { ...sample })
  assert.ok(buyUpgrade(save, 'boost'))
  assert.ok(selectSkin(save, 'donut'))
  assert.ok(persist(save, storage))
  awardRun(stale, { ...sample })
  assert.equal(persist(stale, storage), false)
  assert.deepEqual(load(storage), { ...golf, arcade: a })
  storage.setItem(SAVE_KEY, '{')
  const recovered = load(storage)
  assert.deepEqual(arcade(recovered), a)
  assert.deepEqual(recovered, { ...golf, arcade: a })
})

test('repair only invalid arcade fields and keep valid individual purchases and records', () => {
  const save = fresh()
  save.arcade = {
    bank: 73,
    runs: -2,
    skin: 'pizza',
    owned: ['shark', 'shark', 'invisible'],
    levels: { launch: 4, bounce: 6, boost: '3' },
    best: { score: 300, distance: 52.3, combo: NaN },
  }
  const a = arcade(save)
  assert.deepEqual(a, {
    bank: 73,
    spent: 0,
    runs: 0,
    skin: 'stock',
    owned: ['stock', 'shark'],
    levels: { launch: 4, bounce: 0, boost: 0, magnet: 0, drive: 0 },
    best: { score: 300, distance: 52.3, combo: 0, hoops: 0 },
  })
  assert.equal(selectSkin(save, 'shark'), true)
  assert.equal(arcade(save), a)
  assert.equal(a.bank, 73)
  for (const broken of [[], 'bad', null, { bank: '9', owned: 'stock', levels: [], best: 0 }]) {
    save.arcade = broken
    assert.deepEqual(arcade(save), arcade(fresh()))
  }
})
