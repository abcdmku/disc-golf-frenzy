import assert from 'node:assert/strict'
import test from 'node:test'
import { END, metresAt } from '../src/arcade-journey.js'
import { LAND_GEMS, arcade, awardRun } from '../src/arcade-save.js'
import { fresh, load, persist } from '../src/save.js'

const max = Number.MAX_SAFE_INTEGER
const deep = {
  done: true,
  z: 3952.5,
  distance: metresAt(18),
  score: 97100,
  hoops: 88,
  maxCombo: 39,
  coins: 180,
  ride: 'eclipse',
  powers: { warp: 8, lucky: 3 },
  jumps: 2,
  gemsSpent: 3,
  gemsFound: 1,
  feversSpent: 1,
}

test('an extended Singularity run settles once and its distance record survives a reload', () => {
  const save = fresh()
  const a = arcade(save)
  Object.assign(a, { gems: 8, fevers: 2, club: END - 1 })
  const run = { ...deep }
  assert.ok(run.distance > max)
  const base = 20 + 2 * 180 + 395 + 6 * 88 + 2 * 39
  const earned = Math.round(base * 1.7 ** 18 * 5 * 1.5)
  const prize = awardRun(save, run)
  assert.equal(prize.earned, earned)
  assert.equal(prize.gems, LAND_GEMS[END] + 1)
  assert.ok(prize.records.includes('distance'))
  assert.equal(awardRun(save, run).earned, 0)

  const values = new Map()
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  }
  assert.ok(persist(save, storage))
  const reloaded = load(storage)
  const b = arcade(reloaded)
  assert.equal(b.best.distance, run.distance)
  assert.equal(b.bank, earned)
  assert.equal(b.gems, 8 + 1 - 3 + LAND_GEMS[END])
  assert.equal(b.wormholes, 2)
  assert.equal(b.fevers, 1)
  assert.equal(b.runs, 1)
  assert.equal(b.club, END)
  const retry = awardRun(reloaded, { ...run, distance: metresAt(17) })
  assert.ok(retry.earned > 0 && retry.earned < earned)
  assert.equal(retry.gems, 1)
  assert.deepEqual(retry.records, [])
  assert.equal(b.best.distance, run.distance)
})

test('a deep journey cannot overflow counters or partially settle its resources', () => {
  for (const change of [
    { distance: Infinity },
    { distance: metresAt(80) }, // finite distance, unsafe coin payout
    { z: max + 1 },
    { jumps: max },
    { gemsFound: max },
    { feversFound: max },
  ]) {
    const save = fresh()
    const a = arcade(save)
    Object.assign(a, { gems: 8, fevers: 2, wormholes: 1 })
    const before = structuredClone(a)
    assert.equal(awardRun(save, { ...deep, ...change }).earned, 0)
    assert.deepEqual(a, before)
  }
})

test('near the wallet limit, a net gain of zero preserves every gem and charge', () => {
  const save = fresh()
  const a = arcade(save)
  Object.assign(a, { club: END, gems: max, fevers: max })
  const even = { ...deep, gemsFound: 2, gemsSpent: 2, feversFound: 2, feversSpent: 2 }
  assert.ok(awardRun(save, even).earned > 0)
  assert.equal(a.gems, max)
  assert.equal(a.fevers, max)
})
