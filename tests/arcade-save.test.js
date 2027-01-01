import test from 'node:test'
import assert from 'node:assert/strict'
import {
  UPGRADES,
  arcade,
  attachPower,
  awardRun,
  buyPower,
  buySlot,
  buyUpgrade,
  distanceBonus,
  loadout,
  powerCost,
  resetArcade,
  selectDisc,
  slotCost,
  upgradeCost,
} from '../src/arcade-save.js'
import { DISCS, RARITY_COLORS } from '../src/arcade-discs.js'
import { POWERS } from '../src/arcade-powers.js'
import { RARITIES } from '../src/discs.js'
import { load, persist, SAVE_KEY, transact, fresh } from '../src/save.js'
import { createRun, stepRun } from '../src/arcade-physics.js'
import { CAMPAIGN, makeRound } from '../src/courses.js'

const sample = { done: true, seed: 177, z: 217.89, score: 1500, hoops: 4, maxCombo: 3, coins: 14 }
const empty = { earned: 0, cores: 0, records: [] }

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
  assert.ok(first.earned >= 60 && first.earned <= 180)
  assert.equal(a.bank, first.earned)
  assert.deepEqual(awardRun(save, run), empty)
  const retry = awardRun(save, { ...run, coins: run.coins + 20 })
  assert.ok(retry.earned > first.earned)
  assert.deepEqual(retry.records, [])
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
    { coresFound: -1 },
    { coresSpent: 4 },
    { powers: { lucky: 9 } },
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

const store = [
  ...UPGRADES.map(({ id, maxLevel }) => ({
    id,
    max: maxLevel,
    wallet: 'bank',
    other: 'cores',
    cost: (n) => upgradeCost(id, n),
    level: (a) => a.levels[id],
    buy: (save) => buyUpgrade(save, id),
  })),
  ...POWERS.map(({ id, prices }) => ({
    id,
    max: prices.length,
    wallet: 'cores',
    other: 'bank',
    cost: (n) => powerCost(id, n),
    level: (a) => a.powers[id],
    buy: (save) => buyPower(save, id),
  })),
]
test('coins buy upgrades, cores buy power-ups, and each charges the displayed price', () => {
  for (const item of store) {
    const save = fresh()
    const a = arcade(save)
    // The wrong currency never pays.
    Object.assign(a, { [item.wallet]: 0, [item.other]: 1e9 })
    assert.equal(item.buy(save), false, item.id)
    Object.assign(a, { [item.wallet]: 1e9, [item.other]: 0 })
    let last = 0
    for (let i = 0; i < item.max; i++) {
      const price = item.cost(i)
      assert.ok(Number.isSafeInteger(price) && price > last * 1.3, item.id + i)
      const before = a[item.wallet]
      assert.equal(item.buy(save), true)
      assert.equal(item.level(a), i + 1)
      assert.equal(a[item.wallet], before - price)
      assert.equal(a[item.other], 0)
      last = price
    }
    const capped = structuredClone(a)
    assert.equal(item.cost(item.max), null)
    assert.equal(item.buy(save), false)
    assert.deepEqual(a, capped)
  }
  for (const level of [-1, '1', 1.3, Infinity, null]) assert.equal(upgradeCost('boost', level), null)
  const save = fresh()
  for (const key of ['__proto__', 'constructor', 'nope', 'toString']) {
    assert.equal(upgradeCost(key, 0), null)
    assert.equal(powerCost(key, 0), null)
    for (const act of [buyUpgrade, buyPower, attachPower, selectDisc])
      assert.equal(act(save, key), false)
  }
})

test('power-ups clip into limited slots and only attached ones fly', () => {
  const save = fresh()
  const a = arcade(save)
  a.cores = 1000
  assert.ok(buyPower(save, 'wings'))
  assert.ok(buyPower(save, 'gyro'))
  // The first fills the only slot. The second waits on the shelf.
  assert.deepEqual(a.attached, ['wings'])
  assert.deepEqual(loadout(save).powers, { wings: 1 })
  assert.equal(attachPower(save, 'lucky'), false)
  assert.ok(attachPower(save, 'gyro'))
  assert.deepEqual(a.attached, ['gyro'])
  const before = a.cores
  assert.equal(slotCost(1), 8)
  assert.ok(buySlot(save))
  assert.equal(a.cores, before - 8)
  assert.ok(attachPower(save, 'wings'))
  assert.deepEqual(a.attached, ['gyro', 'wings'])
  assert.ok(attachPower(save, 'gyro'))
  assert.deepEqual(a.attached, ['wings'])
  assert.ok(buySlot(save))
  assert.equal(slotCost(a.slots), null)
  assert.equal(buySlot(save), false)
  const run = createRun({ seed: 2, ...loadout(save) })
  assert.deepEqual(run.powers, { wings: 1 })
  // The run keeps its own copy of the garage.
  a.powers.wings = 3
  assert.equal(run.powers.wings, 1)
})

test('rarer discs cost more, pay more and use the shared rarity ladder', () => {
  const tier = (d) => RARITIES.indexOf(d.rarity)
  for (let i = 0; i < DISCS.length; i++) {
    const d = DISCS[i]
    assert.ok(tier(d) >= 0 && RARITY_COLORS[d.rarity], d.id)
    for (const rating of Object.values(d.stats)) assert.ok(rating >= 1 && rating <= 10)
    if (!i) continue
    assert.ok(d.price > DISCS[i - 1].price && tier(d) >= tier(DISCS[i - 1]), d.id)
    assert.ok(d.coins > 1)
  }
  for (const p of POWERS) assert.ok(RARITY_COLORS[p.rarity], p.id)
  const pay = (extra) => awardRun(fresh(), { ...sample, ...extra }).earned
  const base = pay({})
  for (let i = 1; i < DISCS.length; i++) assert.ok(DISCS[i].coins > DISCS[i - 1].coins)
  assert.ok(Math.abs(pay({ ride: 'shark' }) / base - 3) < 0.03)
  assert.ok(Math.abs(pay({ powers: { lucky: 3 } }) / base - 1.5) < 0.03)
})

test('cores settle once per finished run and can never go negative', () => {
  const save = fresh()
  const a = arcade(save)
  a.cores = 3
  const run = { ...sample, coresFound: 2, coresSpent: 3, jumps: 2 }
  assert.equal(awardRun(save, run).cores, 2)
  assert.equal(a.cores, 2)
  assert.equal(a.wormholes, 2)
  assert.deepEqual(awardRun(save, run), empty)
  assert.equal(a.cores, 2)
  assert.deepEqual(awardRun(save, { ...sample, coresSpent: 3 }), empty)
  assert.equal(a.cores, 2)
})

test('distance multiplies pay steadily without letting one jump buy the shop', () => {
  const save = fresh()
  const far = (distance) => awardRun(save, { ...sample, distance })
  const near = far(300).earned
  const runs = [3000, 30000, 300000, 3000000].map((d) => far(d))
  assert.ok(runs.every((r) => r.records.includes('distance')))
  runs.reduce((last, r) => {
    assert.ok(r.earned > last * 2 && r.earned < last * 5)
    return r.earned
  }, near)
  assert.ok(runs.at(-1).earned < upgradeCost('launch', 9))
  assert.equal(distanceBonus(0), 1)
  assert.deepEqual(far(5000).records, [])
  assert.equal(arcade(save).best.distance, 3000000)
})

test('a player can save cores for Warp Drive, reload, and open a wormhole with a spare one', () => {
  const storage = memory()
  const launch = (save) => {
    const run = createRun({ seed: 1, ...loadout(save) })
    while (!run.done && run.time < 120) stepRun(run, { use: run.time > 1.2 ? 'warp' : null })
    assert.ok(awardRun(save, run).earned > 0)
    return run
  }
  const save = load(storage)
  const first = launch(save)
  assert.equal(first.jumps, 0)
  arcade(save).cores = powerCost('warp', 0) + 1
  assert.ok(buyPower(save, 'warp'))
  assert.ok(persist(save, storage))
  const restored = load(storage)
  const next = launch(restored)
  assert.equal(next.jumps, 1)
  assert.ok(next.distance > first.distance)
  assert.equal(arcade(restored).cores, next.coresFound)
  assert.equal(arcade(restored).best.distance, next.distance)
})

test('first-release profiles keep their upgrades, Warp Drive, styles and records, once', () => {
  const storage = memory()
  const old = fresh()
  old.arcade = {
    bank: 4000,
    spent: 40,
    levels: { launch: 1, bounce: 0, boost: 5, magnet: 3, drive: 8 },
    owned: ['stock', 'pizza', 'shark'],
    skin: 'shark',
    runs: 27,
    best: { distance: 10125412, score: 9, hoops: 2, combo: 1 },
  }
  assert.ok(persist(old, storage))
  const save = load(storage)
  const check = (a) => {
    assert.deepEqual(a.levels, { launch: 2, bounce: 0, boost: 10, magnet: 6 })
    assert.equal(a.powers.warp, 8)
    assert.deepEqual(
      [a.attached, a.slots, a.skin, a.owned],
      [['warp'], 1, 'shark', ['stock', 'pizza', 'shark']],
    )
    assert.deepEqual([a.bank, a.cores, a.runs, a.best.distance], [20000, 0, 27, 10125412])
  }
  check(arcade(save))
  assert.ok(persist(save, storage))
  check(arcade(load(storage)))
})

test('starting over clears Frenzy only and keeps live references', () => {
  const save = fresh()
  save.cash = 777
  const a = arcade(save)
  Object.assign(a, { bank: 900, cores: 4, runs: 12 })
  a.powers.warp = 6
  a.attached = ['warp']
  const golf = structuredClone({ ...save, arcade: null })
  assert.equal(resetArcade(save), a)
  assert.deepEqual(a, arcade(fresh()))
  assert.deepEqual({ ...save, arcade: null }, golf)
})

test('discs are a one-time purchase and never touch the golf bag', () => {
  const save = fresh()
  const original = structuredClone(save)
  const a = arcade(save)
  assert.equal(selectDisc(save, 'shark'), false)
  assert.equal(a.skin, 'stock')
  a.bank = DISCS.reduce((sum, d) => sum + d.price, 0)
  const start = a.bank
  for (const { id, price } of DISCS) {
    const before = a.bank
    assert.equal(selectDisc(save, id), true)
    assert.equal(loadout(save).ride, id)
    assert.equal(a.bank, before - price)
  }
  for (const { id } of DISCS) assert.equal(selectDisc(save, id), true)
  assert.deepEqual([a.bank, a.spent, a.owned.length], [0, start, DISCS.length])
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
  for (let n = 0; n < 12; n++) awardRun(save, { ...sample })
  assert.ok(buyUpgrade(save, 'boost'))
  arcade(save).bank += 600
  assert.ok(selectDisc(save, 'donut'))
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
    rev: 2,
    levels: { launch: 4, bounce: 16, boost: '3' },
    powers: { warp: 2, wings: 9, lucky: 1 },
    attached: ['wings', 'warp', 'warp', 'lucky', 'ghost'],
    slots: 2,
    best: { score: 300, distance: 52.3, combo: NaN },
  }
  const a = arcade(save)
  const none = Object.fromEntries(POWERS.map(({ id }) => [id, 0]))
  assert.deepEqual(a, {
    rev: 2,
    cores: 0,
    wormholes: 0,
    bank: 73,
    spent: 0,
    runs: 0,
    skin: 'stock',
    owned: ['stock', 'shark'],
    levels: { launch: 4, bounce: 0, boost: 0, magnet: 0 },
    powers: { ...none, warp: 2, lucky: 1 },
    attached: ['warp', 'lucky'],
    slots: 2,
    best: { score: 300, distance: 52.3, combo: 0, hoops: 0 },
  })
  assert.equal(selectDisc(save, 'shark'), true)
  assert.equal(arcade(save), a)
  assert.equal(a.bank, 73)
  for (const broken of [[], 'bad', null, { bank: '9', owned: 'stock', levels: [], best: 0 }]) {
    save.arcade = broken
    assert.deepEqual(arcade(save), arcade(fresh()))
  }
})
