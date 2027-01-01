import test from 'node:test'
import assert from 'node:assert/strict'
import { STEP, createRun, stepRun } from '../src/arcade-physics.js'
import {
  boostWindow,
  gateCost,
  gateReady,
  jumpMeters,
  REST,
  untilSupernova,
} from '../src/arcade-warp.js'

const fly = (run, until, input = () => ({})) => {
  while (!until(run) && !run.done && run.time < 120) stepRun(run, input(run))
  return run
}
// Launch, wait until a gate can open, then press Warp once.
function open(drive, { seed = 1, cores = 1 } = {}) {
  const run = createRun({ seed, powers: { warp: drive }, cores })
  fly(run, gateReady)
  stepRun(run, { use: 'warp' })
  return run
}
function jump(drive, options) {
  return fly(open(drive, options), (r) => r.warp)
}

test('a wormhole never opens on its own, whatever the run flies through', () => {
  const levels = { launch: 10, bounce: 10, boost: 10, magnet: 10 }
  for (let seed = 0; seed < 40; seed++) {
    const run = createRun({ seed, levels, powers: { warp: 8 }, cores: 99 })
    fly(
      run,
      () => false,
      (r) => ({ boost: r.y < 6, dive: r.y > 16 }),
    )
    assert.equal(run.jumps, 0)
    assert.equal(run.distance, run.z)
    assert.equal(run.coresSpent, 0)
  }
})

test('one press opens one wormhole, even while the button stays down', () => {
  const run = createRun({ seed: 3, powers: { warp: 4 }, cores: 50 })
  fly(run, gateReady)
  fly(
    run,
    () => false,
    () => ({ use: 'warp' }),
  )
  assert.equal(run.jumps, 1)
  assert.equal(run.coresSpent, 1)
  assert.equal(run.events.filter((e) => e.type === 'gate').length, 1)
  assert.equal(run.events.filter((e) => e.type === 'warp').length, 1)
})

test('mashing the button cannot chain wormholes back to back and the price doubles', () => {
  const run = createRun({
    seed: 9,
    levels: { launch: 10, bounce: 10, boost: 10, magnet: 10 },
    powers: { warp: 3 },
    cores: 60,
  })
  const exits = []
  const spent = []
  let inside = false
  fly(
    run,
    () => false,
    (r) => {
      if (inside && !r.warp) exits.push(r.z)
      inside = !!r.warp
      if (r.events.at(-1)?.type === 'gate' && spent.at(-1) !== r.coresSpent) spent.push(r.coresSpent)
      return { use: r.tick % 2 === 0 ? 'warp' : null, boost: r.y < 6 }
    },
  )
  assert.ok(run.jumps >= 2)
  for (let i = 1; i < exits.length; i++) assert.ok(exits[i] - exits[i - 1] >= REST)
  // 1, then 2 more, then 4 more.
  assert.deepEqual(spent.slice(0, 3), [1, 3, 7])
  assert.equal(gateCost(3), 8)
})

test('no drive, no cores or no airspeed means no gate and no charge', () => {
  const grounded = createRun({ powers: { warp: 2 }, cores: 5 })
  Object.assign(grounded, { time: 2, tick: 240, grounded: true, y: 0.65, vy: 0 })
  const cases = [createRun({ cores: 5 }), createRun({ powers: { warp: 2 }, cores: 0 }), grounded]
  for (const run of cases) {
    const { cores } = run
    while (run.time < 1) stepRun(run)
    stepRun(run, { use: 'warp' })
    assert.equal(run.gate, null)
    assert.equal(run.cores, cores)
  }
})

test('an open gate always reels the rider in without breaking a chain', () => {
  for (let seed = 0; seed < 60; seed++) {
    const run = open(2, { seed })
    assert.ok(run.gate)
    assert.equal(run.cores, 0)
    const { x, y, z } = run.gate
    run.combo = 4
    run.comboTime = 4
    while (run.gate) stepRun(run, { steer: 1, dive: true })
    assert.ok(run.warp, 'seed ' + seed)
    assert.ok(run.z >= z && run.z < z + 1)
    assert.ok(Math.hypot(run.x - x, run.y - y) < 0.8)
    assert.ok(run.combo >= 4)
  }
})

test('every drive level reaches at least three times farther', () => {
  assert.equal(jumpMeters(0), 0)
  for (let tier = 1; tier <= 8; tier++) assert.ok(jumpMeters(tier) > jumpMeters(tier - 1) * 3)
})

test('the jump is a continuous burst of speed that pauses the track', () => {
  const r = jump(8)
  const { warp, z, hoops, coins, comboTime } = r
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
  assert.ok(Math.abs(area / warp.meters - 1) < 0.0001)
  assert.ok(r.peakSpeed > 1000000)
  assert.equal(r.distance, z + warp.meters)
  assert.equal(r.z, z)
  assert.equal(r.warpSpeed, 0)
  assert.deepEqual([r.hoops, r.coins, r.comboTime], [hoops, coins, comboTime])
  assert.deepEqual(r.objects, untouched)
  assert.equal(r.zoneOffset, warp.type === 'supernova' ? 600 : 300)
  stepRun(r, { steer: 1 })
  assert.ok(r.z > z)
  assert.equal(r.distance, r.z + warp.meters)
})

test('a boost inside the window grants exactly one slingshot', () => {
  const base = jump(5)
  const m = base.warp.meters
  const ride = (boost) => {
    const r = structuredClone(base)
    while (r.warp) stepRun(r, { boost: boost(r.warp.progress) })
    return r
  }
  const held = ride(() => true)
  const missed = ride((u) => u < 0.2 || u > 0.8)
  assert.deepEqual([held.slingshots, held.warpMeters], [1, m * 1.5])
  assert.deepEqual([missed.slingshots, missed.warpMeters], [0, m])
  assert.ok(held.peakSpeed > missed.peakSpeed)
  assert.ok(!boostWindow(0.31) && boostWindow(0.32) && boostWindow(0.73) && !boostWindow(0.74))
})

test('every eighth wormhole is a supernova, never a surprise', () => {
  const kind = (wormholes, seed) => {
    const run = createRun({ seed, powers: { warp: 4 }, cores: 1, wormholes })
    fly(run, gateReady)
    stepRun(run, { use: 'warp' })
    return fly(run, (r) => r.warp).warp
  }
  for (let opened = 0; opened < 17; opened++) {
    const nova = opened === 7 || opened === 15
    assert.equal(untilSupernova(opened) === 1, nova)
    // The track seed plays no part in it.
    for (const seed of [1, 2, 99]) {
      const warp = kind(opened, seed)
      assert.equal(warp.type, nova ? 'supernova' : 'wormhole')
      assert.equal(warp.meters, jumpMeters(4) * (nova ? 2 : 1))
    }
  }
})

test('one core grows from thousands of feet to millions as the drive improves', () => {
  for (const [drive, feet] of [
    [1, 1000],
    [3, 10000],
    [5, 100000],
    [7, 1000000],
  ]) {
    for (let seed = 0; seed < 25; seed++) {
      const r = fly(jump(drive, { seed }), () => false)
      assert.ok(r.done)
      assert.equal(r.jumps, 1)
      assert.ok(r.distance / 0.3048 >= feet)
      assert.equal(r.score, Math.floor(r.z) + r.events.reduce((s, e) => s + e.points, 0))
    }
  }
})
