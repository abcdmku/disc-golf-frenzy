import test from 'node:test'
import assert from 'node:assert/strict'
import {
  LAND_GEMS,
  UPGRADES,
  addGems,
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
  wearStyle,
  buyFever,
} from '../src/arcade-save.js'
import { DISCS, RARITY_COLORS } from '../src/arcade-discs.js'
import { LANDS, depthOf, landAt } from '../src/arcade-journey.js'
import { POWERS } from '../src/arcade-powers.js'
import { load, persist, SAVE_KEY, fresh } from '../src/save.js'
import { createRun, stepRun } from '../src/arcade-physics.js'

const sample = { done: true, seed: 177, z: 217.89, score: 1500, hoops: 4, maxCombo: 3, coins: 14 }
const empty = { earned: 0, gems: 0, fevers: 0, records: [] }
const metres = (feet) => feet * 0.3048
const landOf = (distance) => landAt(depthOf(distance))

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
    { gemsFound: -1 },
    { gemsSpent: 4 },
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
    other: 'gems',
    cost: (n) => upgradeCost(id, n),
    level: (a) => a.levels[id],
    buy: (save) => buyUpgrade(save, id),
  })),
  ...POWERS.map(({ id, prices }) => ({
    id,
    max: prices.length,
    wallet: 'gems',
    other: 'bank',
    cost: (n) => powerCost(id, n),
    level: (a) => a.powers[id],
    buy: (save) => buyPower(save, id),
  })),
]
test('coins buy upgrades, gems buy power-ups, and each charges the displayed price', () => {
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
  a.gems = 1000
  assert.ok(buyPower(save, 'wings'))
  assert.ok(buyPower(save, 'gyro'))
  // The first fills the only slot. The second waits on the shelf.
  assert.deepEqual(a.attached, ['wings'])
  assert.deepEqual(loadout(save).powers, { wings: 1 })
  assert.equal(attachPower(save, 'lucky'), false)
  assert.ok(attachPower(save, 'gyro'))
  assert.deepEqual(a.attached, ['gyro'])
  const before = a.gems
  assert.equal(slotCost(1), 30)
  assert.ok(buySlot(save))
  assert.equal(a.gems, before - 30)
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
  const RARITIES = Object.keys(RARITY_COLORS)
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
  assert.ok(Math.abs(pay({ ride: 'gold' }) / base - 3) < 0.03)
})

test('Payday pays its advertised coin bonus at each tier without multiplying gems', () => {
  const claim = (lucky) =>
    awardRun(fresh(), { ...sample, ride: 'gold', powers: { lucky }, coins: 1000, gemsFound: 3 })
  const base = claim(0).earned
  let prior = base
  for (const [index, label] of POWERS.find((p) => p.id === 'lucky').levels.entries()) {
    const { earned, gems } = claim(index + 1)
    assert(earned > prior)
    assert(Math.abs(earned / base - (1 + parseInt(label, 10) / 100)) < 0.001)
    assert.equal(gems, 3)
    prior = earned
  }
})

test('gems settle once per finished run and can never go negative', () => {
  const save = fresh()
  const a = arcade(save)
  a.gems = 3
  const run = { ...sample, gemsFound: 2, gemsSpent: 3, jumps: 2 }
  assert.equal(awardRun(save, run).gems, 2)
  assert.equal(a.gems, 2)
  assert.equal(a.wormholes, 2)
  assert.deepEqual(awardRun(save, run), empty)
  assert.equal(a.gems, 2)
  assert.deepEqual(awardRun(save, { ...sample, gemsSpent: 3 }), empty)
  assert.equal(a.gems, 2)
})

test('distance multiplies pay steadily without letting one throw buy the shop', () => {
  const save = fresh()
  const far = (feet) => awardRun(save, { ...sample, distance: metres(feet) })
  const near = far(100).earned
  // The same flight, ending at the gate of each land in turn.
  const runs = LANDS.slice(1).map(({ feet }) => far(feet * 1.001))
  assert.ok(runs.every((r) => r.records.includes('distance')))
  runs.reduce((last, r) => {
    assert.ok(r.earned > last * 1.5 && r.earned < last * 2)
    return r.earned
  }, near)
  assert.ok(runs.at(-1).earned < upgradeCost('launch', 16))
  assert.equal(distanceBonus(0), 1)
})

test('each land pays its gems once, even when a throw skips several', () => {
  const save = fresh()
  const a = arcade(save)
  const far = (feet, extra) => awardRun(save, { ...sample, distance: metres(feet), ...extra }).gems
  assert.equal(far(1900), 0)
  assert.equal(far(2100), 1)
  assert.equal(far(2200), 0)
  // Red Canyon, the Glacier and Fire Mountain in one throw.
  assert.equal(far(300000), 3 + 4 + 5)
  assert.equal(far(1500), 0)
  // Gems found on the way still count, in an old land or a new one.
  assert.equal(far(1500, { gemsFound: 1 }), 1)
  assert.equal(far(1.2e6, { gemsFound: 2 }), 2 + 6)
  assert.equal(far(1e13), 8 + 10 + 12 + 15 + 20 + 50)
  assert.equal(far(9e13), 0)
  assert.equal(a.club, LANDS.length - 1)
  assert.equal(a.gems, 3 + 134)
  assert.equal(LAND_GEMS.length, LANDS.length)
  // Paid lands stay paid after a reload.
  const storage = memory()
  assert.ok(persist(save, storage))
  assert.equal(awardRun(load(storage), { ...sample, distance: metres(9e13) }).gems, 0)
})

test('test gem packs add exactly what they say', () => {
  const save = fresh()
  assert.ok(addGems(save, 160))
  for (const bad of [-5, 1.5, NaN, '50', Infinity]) assert.equal(addGems(save, bad), false)
  assert.equal(arcade(save).gems, 160)
})

test('a player can save gems for Warp Drive, reload, and open a wormhole with a spare one', () => {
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
  arcade(save).gems = powerCost('warp', 0) + 1
  assert.ok(buyPower(save, 'warp'))
  assert.ok(persist(save, storage))
  const restored = load(storage)
  const next = launch(restored)
  assert.equal(next.jumps, 1)
  assert.ok(next.distance > first.distance)
  const discovered = LAND_GEMS.slice(landOf(first.distance) + 1, landOf(next.distance) + 1)
  assert.equal(
    arcade(restored).gems,
    discovered.reduce((sum, n) => sum + n, next.gemsFound),
  )
  assert.equal(arcade(restored).best.distance, next.distance)
})

test('first-release profiles keep their upgrades, Warp Drive, styles and records, once', () => {
  const storage = memory()
  const old = { version: 1, settings: { units: 'm', quality: 'medium' }, cash: 432 }
  old.arcade = {
    bank: 4000,
    spent: 40,
    levels: { launch: 1, bounce: 0, boost: 5, magnet: 3, drive: 8 },
    owned: ['basic', 'pizza', 'shark'],
    skin: 'shark',
    runs: 27,
    best: { distance: 10125412, score: 9, hoops: 2, combo: 1 },
  }
  const shared = JSON.stringify(old)
  storage.setItem('disc-golf-frenzy.save', shared)
  const save = load(storage)
  const check = (a) => {
    // Levels doubled when upgrades went to ten, then Throw Power doubled again.
    assert.deepEqual(a.levels, { launch: 4, bounce: 0, boost: 10, magnet: 6 })
    assert.equal(a.powers.warp, 8)
    assert.deepEqual(
      [a.attached, a.slots, a.skin, a.owned],
      [['warp'], 1, 'gold', ['basic', 'glow', 'gold']],
    )
    assert.deepEqual([a.bank, a.gems, a.runs, a.best.distance], [20000, 0, 27, 10125412])
  }
  check(arcade(save))
  assert.equal(save.settings.units, 'm')
  assert.ok(persist(save, storage))
  check(arcade(load(storage)))
  // The other game still owns the shared profile.
  assert.equal(storage.getItem('disc-golf-frenzy.save'), shared)
})

test('the second release becomes gems and real discs without paying for old lands', () => {
  const save = fresh()
  save.arcade = {
    rev: 2,
    cores: 7,
    bank: 50,
    skin: 'halo',
    owned: ['stock', 'gold', 'halo'],
    levels: { launch: 10, bounce: 3 },
    best: { distance: 400000 },
  }
  const a = arcade(save)
  assert.deepEqual([a.gems, a.skin, a.owned, a.club], [7, 'galaxy', ['basic', 'holo', 'galaxy'], 5])
  assert.deepEqual([a.levels.launch, a.levels.bounce], [20, 3])
  assert.ok(!('cores' in a))
  assert.equal(awardRun(save, { ...sample, distance: 400001 }).gems, 0)
})

test('starting over clears progress and keeps settings and live references', () => {
  const save = fresh()
  save.settings.units = 'm'
  const a = arcade(save)
  Object.assign(a, { bank: 900, gems: 4, runs: 12, skin: 'gold', owned: ['basic', 'gold'] })
  a.powers.warp = 6
  a.attached = ['warp']
  a.styles.trail.push('fire')
  a.worn.trail = 'fire'
  a.club = 5
  assert.equal(resetArcade(save), a)
  assert.deepEqual(a, arcade(fresh()))
  assert.equal(a.skin, 'basic')
  assert.equal(save.settings.units, 'm')
})

test('discs are a one-time purchase', () => {
  const save = fresh()
  const a = arcade(save)
  assert.equal(loadout(save).ride, 'basic')
  assert.equal(selectDisc(save, 'gold'), false)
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
})

test('a stale tab cannot overwrite newer progress and a damaged save falls back', () => {
  const storage = memory()
  const save = load(storage)
  for (let n = 0; n < 3; n++) awardRun(save, { ...sample })
  assert.ok(persist(save, storage))
  const stale = load(storage)
  awardRun(save, { ...sample })
  assert.ok(persist(save, storage))
  awardRun(stale, { ...sample })
  assert.ok(persist(stale, storage) === false)
  storage.setItem(SAVE_KEY, '{')
  const recovered = load(storage)
  assert.deepEqual(arcade(recovered), arcade(save))
  for (const junk of ['null', '[]', '7', '{"version":9}']) {
    const other = memory()
    other.setItem(SAVE_KEY, junk)
    assert.deepEqual(arcade(load(other)), arcade(fresh()))
  }
})

test('repair only invalid arcade fields and keep valid individual purchases and records', () => {
  const save = fresh()
  save.arcade = {
    bank: 73,
    runs: -2,
    skin: 'glow',
    owned: ['gold', 'gold', 'invisible'],
    rev: 3,
    levels: { launch: 4, bounce: 16, boost: '3' },
    powers: { warp: 2, wings: 9, lucky: 1 },
    attached: ['wings', 'warp', 'warp', 'lucky', 'ghost'],
    slots: 2,
    styles: { disc: ['lava', 'lava', 'ghost'], trail: 'fire', aura: ['halo'], hats: ['top'] },
    worn: { disc: 'neon', trail: 'fire', aura: 'halo' },
    best: { score: 300, distance: 52.3, combo: NaN },
  }
  const a = arcade(save)
  const none = Object.fromEntries(POWERS.map(({ id }) => [id, 0]))
  assert.deepEqual(a, {
    rev: 3,
    club: 0,
    gems: 0,
    fevers: 0,
    wormholes: 0,
    bank: 73,
    spent: 0,
    runs: 0,
    skin: 'basic',
    owned: ['basic', 'gold'],
    levels: { launch: 4, bounce: 0, boost: 0, magnet: 0 },
    powers: { ...none, warp: 2, lucky: 1 },
    attached: ['warp', 'lucky'],
    slots: 2,
    styles: { disc: ['lava'], trail: ['none'], aura: ['none', 'halo'], impact: ['none'] },
    worn: { disc: null, trail: 'none', aura: 'halo', impact: 'none' },
    best: { score: 300, distance: 52.3, combo: 0, hoops: 0 },
  })
  assert.equal(selectDisc(save, 'gold'), true)
  assert.equal(arcade(save), a)
  assert.equal(a.bank, 73)
  for (const broken of [
    [],
    'bad',
    null,
    { bank: '9', owned: 'basic', levels: [], best: 0, styles: 4, worn: [] },
  ]) {
    save.arcade = broken
    assert.deepEqual(arcade(save), arcade(fresh()))
  }
})

test('the old free trail and sparks are gone, and both now cost gems', () => {
  const save = fresh()
  save.arcade = {
    rev: 3,
    gems: 54,
    styles: { disc: [], trail: ['ribbon', 'fire'], aura: ['none'], impact: ['spark'] },
    worn: { disc: null, trail: 'ribbon', aura: 'none', impact: 'spark' },
  }
  const a = arcade(save)
  assert.deepEqual(a.styles, { disc: [], trail: ['none', 'fire'], aura: ['none'], impact: ['none'] })
  assert.deepEqual([a.worn.trail, a.worn.impact], ['none', 'none'])
  assert.ok(wearStyle(save, 'trail', 'rainbow'))
  assert.equal(a.gems, 14)
  assert.equal(wearStyle(save, 'impact', 'confetti'), false)
  assert.equal(a.worn.impact, 'none')
})

test('Rainbow Fever charges are bought with gems, used up by runs and found on the track', () => {
  const save = fresh()
  const a = arcade(save)
  assert.equal(a.fevers, 0)
  a.gems = 139
  a.bank = 1e6
  assert.ok(buyFever(save, 3))
  assert.equal(buyFever(save, 1), false)
  assert.equal(buyFever(save, 2), false)
  assert.deepEqual([a.fevers, a.gems, a.bank], [3, 39, 1e6])
  assert.equal(loadout(save).fevers, 3)
  const run = {
    done: true,
    z: 50,
    score: 1,
    hoops: 0,
    maxCombo: 0,
    coins: 0,
    feversSpent: 2,
    feversFound: 1,
  }
  assert.equal(awardRun(save, run).fevers, 1)
  assert.equal(a.fevers, 2)
  // A run can't spend more than it had.
  assert.equal(awardRun(save, { ...run, feversSpent: 9 }).earned, 0)
  assert.equal(a.fevers, 2)
})
