import test from 'node:test'
import assert from 'node:assert/strict'
import { STEP, createRun, stepRun } from '../src/arcade-physics.js'
import { jumpMeters, boostWindow } from '../src/arcade-warp.js'

function jump(drive, seed = 1) {
  const run = createRun({ seed, levels: { drive } })
  while (!run.warp && !run.done && run.time < 5) stepRun(run)
  assert.ok(run.warp)
  return run
}
test('drive upgrades raise launch and top speed, then accelerate through an actual jump', () => {
  let prev = createRun()
  assert.equal(jumpMeters(0), 0)
  for (let tier = 1; tier <= 8; tier++) {
    const r = createRun({ levels: { drive: tier } })
    assert.ok(r.vz > prev.vz && r.speedLimit > prev.speedLimit)
    assert.ok(jumpMeters(tier) > jumpMeters(tier - 1) * 3)
    prev = r
  }
  const r = jump(8)
  const gate = r.warp
  const { z, fuel, comboTime, hoops, coins } = r
  const untouched = structuredClone(r.objects)
  let old = 0,
    area = 0
  while (r.warp) {
    const before = r.distance
    stepRun(r)
    assert.ok(r.distance >= before)
    area += (old + r.warpSpeed) * STEP * 0.5
    old = r.warpSpeed
  }
  assert.ok(Math.abs(area / gate.meters - 1) < 0.0001)
  assert.ok(r.peakSpeed > 1000000)
  assert.equal(r.distance, z + gate.meters)
  assert.equal(r.z, z)
  assert.equal(r.warpSpeed, 0)
  assert.equal(r.hoops, hoops)
  assert.equal(r.coins, coins)
  assert.deepEqual(r.objects, untouched)
  assert.equal(r.comboTime, comboTime)
  assert.ok(r.fuel >= fuel)
  assert.equal(r.zoneOffset, gate.type === 'supernova' ? 600 : 300)
  assert.equal(r.events.filter((e) => e.type === 'warp').length, 1)
  stepRun(r, { steer: 1 })
  assert.ok(r.z > z && r.vx > 0)
  assert.equal(r.distance, r.z + gate.meters)
})
test('holding Boost or tapping inside the window grants exactly one free slingshot', () => {
  const base = jump(5)
  const m = base.warp.meters
  const fly = (boost) => {
    const r = structuredClone(base)
    while (r.warp) stepRun(r, { boost: boost(r.warp.progress) })
    return r
  }
  const held = fly(() => true)
  const missed = fly((u) => u < 0.2 || u > 0.8)
  assert.equal(held.slingshots, 1)
  assert.equal(held.warpMeters, m * 1.5)
  assert.equal(missed.slingshots, 0)
  assert.equal(missed.warpMeters, m)
  assert.ok(held.peakSpeed > missed.peakSpeed)
  assert.ok(held.fuel >= missed.fuel)
  assert.deepEqual(
    fly((u) => u > 0.5 && u < 0.52),
    fly((u) => u > 0.5 && u < 0.52),
  )
  assert.equal(fly((u) => u > 0.5 && u < 0.52).slingshots, 1)
  assert.ok(!boostWindow(0.31) && boostWindow(0.32) && boostWindow(0.73) && !boostWindow(0.74))
})
test('repeatable jump variants and multipliers survive repeated launches', () => {
  const kinds = new Set()
  for (let seed = 1; seed <= 60; seed++) {
    const run = jump(4, seed)
    const { type, meters } = run.warp
    assert.deepEqual(run.warp, jump(4, seed).warp)
    assert.equal(meters, jumpMeters(4) * { warp: 1, wormhole: 1.5, supernova: 2 }[type])
    kinds.add(type)
  }
  assert.equal(kinds.size, 3)
})
test('quick launches grow through thousands, tens and hundreds of thousands, then millions of feet', () => {
  for (const [drive, minimum] of [
    [1, 1000],
    [3, 10000],
    [5, 100000],
    [7, 1000000],
  ]) {
    for (let seed = 0; seed < 25; seed++) {
      const r = createRun({ seed, power: 0.8, levels: { drive } })
      while (!r.done && r.time < 100) stepRun(r)
      assert.ok(r.done && r.hoops > 0 && r.jumps > 0)
      assert.ok(r.distance / 0.3048 >= minimum)
      assert.equal(r.distance, r.z + r.warpMeters)
      assert.equal(r.score, Math.floor(r.z) + r.events.reduce((s, e) => s + e.points, 0))
    }
  }
})
