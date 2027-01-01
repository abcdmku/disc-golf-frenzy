// Deterministic playthroughs of the production launcher and upgrade shop.
// Each benchmark uses the same starter disc and the same ordered set of tracks.
import assert from 'node:assert/strict'
import { STEP, createRun, stepRun } from '../src/arcade-physics.js'
import {
  UPGRADES,
  SKINS,
  arcade,
  awardRun,
  buyUpgrade,
  selectSkin,
  upgradeCost,
} from '../src/arcade-save.js'
import { boostWindow } from '../src/arcade-warp.js'
import { stats } from '../src/discs.js'
import { fresh, load, persist } from '../src/save.js'

const disc = stats(fresh())
const seedFor = (i) => Math.imul(i + 1, 0x9e3779b9) >>> 0
const seeds = Array.from({ length: 100 }, (_, i) => seedFor(i))
const toFeet = (metres) => metres / 0.3048
const clamp = (x) => Math.max(-1, Math.min(1, x))
const gadgets = ['bomb', 'trampoline', 'rocket', 'portal', 'magnet', 'box', 'balloon']
const types = ['hoop', 'coin', ...gadgets]
const idle = () => ({})
const hold = () => ({ boost: true })
const repeatDive = (run) => ({ dive: run.diveReady })
const cycle = (run) => ({ boost: run.y < 5, dive: run.diveReady && run.y > 7 })

// Look at the next few rows, estimating the height of a ballistic arc.
// Use only live object positions and motion, without simulating future ticks.
function active(run) {
  if (run.warp) return { steer: 0, boost: boostWindow(run.warp.progress) }
  let target,
    best = Infinity
  for (const obj of run.objects) {
    const dz = obj.z - run.z
    if (obj.hit || obj.type === 'coin' || dz < 1 || dz > 55) continue
    const eta = Math.min(1.2, dz / Math.max(10, run.vz))
    const predictedY = Math.max(1, run.y + run.vy * eta - 6 * eta ** 2)
    const dy = Math.max(0, Math.abs(obj.y - predictedY) - obj.r)
    const dx = Math.max(0, Math.abs(obj.x - run.x - run.vx * 0.2) - obj.r)
    const cost = dz * 0.65 + dy * 2 + dx + (obj.type === 'hoop' ? -7 : 0)
    if (cost < best) {
      best = cost
      target = obj
    }
  }
  const steer = clamp(((target?.x ?? 0) - run.x - run.vx * 0.21) / 3)
  const high = run.y + run.vy * 0.25 - (target?.y ?? 7)
  const dive = run.diveReady && high > 10 && run.y > 10
  const boost = !dive && run.time > 0.65 && high < -0.8 && run.vy < 4 && run.fuel > 0
  return { steer, boost, dive }
}

// A slower controller uses only full left, full right or neutral.
function keys(run) {
  const input = active(run)
  input.steer = Math.abs(input.steer) < 0.6 ? 0 : Math.sign(input.steer)
  return input
}

const skipWarpBoost = (run) => (run.warp ? {} : active(run))

function flight(seed, levels, controls, launch = {}) {
  const run = createRun({ seed, disc, levels: { ...levels }, angle: 21, aim: 0, power: 1, ...launch })
  let input
  const interval = Math.round((controls === keys ? 0.5 : 0.125) / STEP)
  for (let tick = 0; !run.done && tick < 180 / STEP; tick++) {
    if (tick % interval === 0) input = controls(run)
    stepRun(run, input)
  }
  const label = JSON.stringify({ seed, levels, controls: controls.name, ...launch })
  assert(run.done, 'Run has not settled ' + label)
  assert(
    [
      run.x,
      run.y,
      run.z,
      run.distance,
      run.score,
      run.time,
      run.hoops,
      run.maxCombo,
      run.coins,
      run.jumps,
      run.slingshots,
    ].every(Number.isFinite),
    label,
  )
  assert(run.z > 0 && run.time > 0, label)
  assert.equal(run.distance, run.z + run.warpMeters, label)
  assert(run.slingshots <= run.jumps, label)
  return run
}

const mean = (values) => +(values.reduce((x, y) => x + y, 0) / values.length).toFixed(1)
function percentile(values, p) {
  const sorted = [...values].sort((a, b) => a - b)
  return +sorted[Math.ceil(p * sorted.length) - 1].toFixed(1)
}

const summaries = []
function sample(name, controls, levels = {}, launch = {}) {
  const save = fresh()
  const rows = seeds.map((seed) => {
    const run = flight(seed, levels, controls, launch)
    const { earned } = awardRun(save, run)
    assert(earned > 0, 'Completed run must earn bolts')
    const hits = Object.fromEntries(
      types.map((type) => [type, run.events.filter((e) => e.type === type).length]),
    )
    assert.equal(hits.hoop, run.hoops)
    assert.equal(run.events.filter((e) => e.type === 'warp').length, run.jumps)
    return {
      seed,
      feet: toFeet(run.distance),
      jumps: run.jumps,
      slingshots: run.slingshots,
      seconds: run.time,
      score: run.score,
      hoops: run.hoops,
      chain: run.maxCombo,
      earned,
      hits,
    }
  })
  const distances = rows.map((r) => Math.round(r.feet))
  summaries.push({
    name,
    p10Ft: percentile(distances, 0.1),
    medianFt: percentile(distances, 0.5),
    p90Ft: percentile(distances, 0.9),
    jumps: mean(rows.map((r) => r.jumps)),
    slingshots: mean(rows.map((r) => r.slingshots)),
    seconds: mean(rows.map((r) => r.seconds)),
    score: mean(rows.map((r) => r.score)),
    hoops: mean(rows.map((r) => r.hoops)),
    chain: mean(rows.map((r) => r.chain)),
    bolts: mean(rows.map((r) => r.earned)),
    firstBuy: rows.filter((r) => r.earned >= upgradeCost('launch', 0)).length,
    million: rows.filter((r) => r.feet >= 1_000_000).length,
    tenMillion: rows.filter((r) => r.feet >= 10_000_000).length,
  })
  return rows
}

function milestones(rows) {
  const peak = (key) => rows.reduce((a, b) => (a[key] >= b[key] ? a : b))
  return {
    bestFt: Math.round(peak('feet').feet),
    distanceSeed: peak('feet').seed,
    longestCombo: peak('chain').chain,
    comboSeed: peak('chain').seed,
    fivePlus: rows.filter((r) => r.chain >= 5).length,
    noHoops: rows.filter((r) => r.hoops === 0).length,
    noGadgets: rows.filter((r) => gadgets.every((t) => !r.hits[t])).length,
    maxSeconds: Math.ceil(peak('seconds').seconds),
  }
}

// Spend earnings after a finished launch, saving and reloading between runs.
// Test one level per upgrade in shop order, or buy the whole drive first.
const maxLevels = Object.fromEntries(UPGRADES.map(({ id, maxLevel }) => [id, maxLevel]))
function career(index, controls, driveFirst) {
  const data = new Map()
  const storage = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  }
  const purchases = []
  for (let tier = 0; tier < Math.max(...Object.values(maxLevels)); tier++) {
    for (const { id, maxLevel } of UPGRADES) {
      if (tier < maxLevel) purchases.push({ id, cost: upgradeCost(id, tier), buy: buyUpgrade })
    }
  }
  if (driveFirst) purchases.sort((a, b) => Number(b.id === 'drive') - Number(a.id === 'drive'))
  const upgradeCount = purchases.length
  const styles = SKINS.filter((s) => s.price > 0).sort((a, b) => a.price - b.price)
  for (const skin of styles) purchases.push({ id: skin.id, cost: skin.price, buy: selectSkin })
  const bought = []
  let total = 0,
    spent = 0,
    seconds = 0,
    best = 0
  let firstDrive, lastDrive, million, tenMillion, millionMinutes
  for (let n = 1; purchases.length && n <= 200; n++) {
    const save = load(storage)
    const run = flight(seedFor(100 + index * 200 + n), arcade(save).levels, controls)
    seconds += run.time
    best = Math.max(best, run.distance)
    if (!million && toFeet(best) >= 1_000_000) {
      million = n
      millionMinutes = +(seconds / 60).toFixed(1)
    }
    if (!tenMillion && toFeet(best) >= 10_000_000) tenMillion = n
    total += awardRun(save, run).earned
    while (purchases.length && arcade(save).bank >= purchases[0].cost) {
      const { id, cost, buy } = purchases.shift()
      assert(buy(save, id), id)
      if (id === 'drive') {
        firstDrive ??= n
        lastDrive = n
      }
      bought.push(n)
      spent += cost
    }
    assert.equal(arcade(save).best.distance, best)
    assert.equal(arcade(save).bank, total - spent)
    assert.equal(arcade(save).runs, n)
    assert.equal(arcade(save).spent, spent)
    assert(persist(save, storage))
  }
  assert.equal(purchases.length, 0)
  const end = load(storage)
  const profile = arcade(end)
  assert.equal(end.cash, 100)
  assert.equal(end.gems, 0)
  assert.equal(end.round, null)
  assert.equal(profile.best.distance, best)
  assert.deepEqual(profile.levels, maxLevels)
  assert(SKINS.every(({ id }) => profile.owned.includes(id)))
  return {
    firstDrive,
    lastDrive,
    million,
    tenMillion,
    millionMinutes,
    maxed: bought[upgradeCount - 1],
    all: bought.at(-1),
    spent,
    flightMin: +(seconds / 60).toFixed(1),
  }
}

const tap = sample('Tap', idle, {}, { power: 0.8 })
const straight = sample('Full', idle)
sample('Boost held', hold)
sample('Repeated dive', repeatDive)
sample('Low boost, high dive', cycle)
const slower = sample('Keys, 2 Hz', keys)
const steered = sample('Active', active)
for (const { id, maxLevel } of UPGRADES) {
  if (id !== 'drive') sample(id + ' ' + maxLevel, active, { [id]: maxLevel })
}
for (let drive = 1; drive <= maxLevels.drive; drive++) {
  sample('Keys + drive ' + drive, keys, { drive })
  sample('Active + drive ' + drive, active, { drive })
}
sample('Idle, max', idle, maxLevels)
sample('Boost held, max', hold, maxLevels)
sample('Repeated dive, max', repeatDive, maxLevels)
sample('Keys, 2 Hz, max', keys, maxLevels)
const skipped = sample('No warp boost, max', skipWarpBoost, maxLevels)
const maxed = sample('Active, max', active, maxLevels)
console.table(summaries)
console.table({
  tap: milestones(tap),
  straight: milestones(straight),
  keys: milestones(slower),
  active: milestones(steered),
  maxed: milestones(maxed),
})
console.table(
  types.map((type) => {
    const count = (rows) => rows.reduce((sum, r) => sum + r.hits[type], 0)
    const runs = (rows) => rows.filter((r) => r.hits[type] > 0).length
    return {
      type,
      tap: count(tap),
      full: count(straight),
      active: count(steered),
      activeRuns: runs(steered),
      maxed: count(maxed),
      maxedRuns: runs(maxed),
    }
  }),
)
const careers = [false, true].flatMap((driveFirst) =>
  [idle, keys, active].map((controls) => {
    const runs = Array.from({ length: 15 }, (_, i) => career(i, controls, driveFirst))
    const range = (key) => {
      const values = runs.map((r) => r[key]).filter(Number.isFinite)
      if (values.length !== runs.length) return values.length + '/' + runs.length + ' reached'
      const low = Math.min(...values),
        high = Math.max(...values)
      return low === high ? low : low + '–' + high
    }
    return {
      strategy: controls.name,
      shopping: driveFirst ? 'Drive first' : 'By tier',
      drive1: range('firstDrive'),
      median1M: runs.every((r) => r.million)
        ? percentile(
            runs.map((r) => r.million),
            0.5,
          )
        : null,
      first1M: range('million'),
      minutes1M: range('millionMinutes'),
      first10M: range('tenMillion'),
      driveMax: range('lastDrive'),
      maxed: range('maxed'),
      all: range('all'),
      flightMin: range('flightMin'),
      spent: runs[0].spent,
      launches: runs.reduce((sum, r) => sum + r.all, 0),
    }
  }),
)
console.table(careers)
console.log(
  'Total launches',
  seeds.length * summaries.length + careers.reduce((sum, c) => sum + c.launches, 0),
)
assert(
  tap.every((r) => r.hoops > 0 && r.earned >= upgradeCost('launch', 0)),
  'Opening tap should fund the first upgrade',
)
assert(
  types.every((t) => steered.some((r) => r.hits[t])),
  'Missing pickup',
)
assert(
  steered.some((r) => r.chain >= 5),
  'Combo unavailable',
)
assert(mean(steered.map((r) => r.score)) > mean(straight.map((r) => r.score)), 'Steering advantage')
assert(mean(maxed.map((r) => r.feet)) > mean(steered.map((r) => r.feet)), 'Upgrade advantage')
assert(
  skipped.every((r) => r.slingshots === 0),
  'Unboosted warp should skip slingshot',
)
assert(
  maxed.every((r) => r.slingshots === r.jumps && r.jumps > 0),
  'Missed timed boost',
)
assert(mean(maxed.map((r) => r.feet)) > mean(skipped.map((r) => r.feet)), 'Slingshot advantage')
assert(
  maxed.every((r) => r.feet >= 1_000_000),
  'Warp Drive should reach a million feet on aimed runs',
)
