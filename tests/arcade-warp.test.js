import test from 'node:test'
import assert from 'node:assert/strict'
import { depthAt, metresAt, project } from '../src/arcade-journey.js'
import { MAX_LEVELS, STEP, createRun, stepRun } from '../src/arcade-physics.js'
import { boostWindow, gateCost, gateReady, jumpDepth, REST, untilSupernova } from '../src/arcade-warp.js'

const fly = (run, until, input = () => ({})) => {
  while (!until(run) && !run.done && run.time < 120) stepRun(run, input(run))
  return run
}
// Launch, wait until a gate can open, then press Warp once.
function open(drive, options = {}) {
  const run = createRun({ gems: 1, ...options, powers: { warp: drive } })
  fly(run, gateReady)
  stepRun(run, { use: 'warp' })
  return run
}
function jump(drive, options) {
  return fly(open(drive, options), (r) => r.warp)
}
const near = (a, b) => assert(Math.abs(a - b) < 1e-8, `${a} should be ${b}`)

test('a wormhole never opens on its own, whatever the run flies through', () => {
  for (let seed = 0; seed < 40; seed++) {
    const run = createRun({ seed, levels: MAX_LEVELS, powers: { warp: 8 }, gems: 99 })
    fly(
      run,
      () => false,
      (r) => ({ boost: r.y < 6, dive: r.y > 16 }),
    )
    assert.equal(run.jumps, 0)
    assert.equal(run.warpDepth, 0)
    assert.equal(run.distance, metresAt(depthAt(run.z, run.rate, 0)))
    assert.equal(run.gemsSpent, 0)
  }
})

test('one press opens one wormhole, even while the button stays down', () => {
  const run = createRun({ seed: 3, powers: { warp: 4 }, gems: 50 })
  fly(run, gateReady)
  fly(
    run,
    () => false,
    () => ({ use: 'warp' }),
  )
  assert.equal(run.jumps, 1)
  assert.equal(run.gemsSpent, 1)
  assert.equal(run.events.filter((e) => e.type === 'gate').length, 1)
  assert.equal(run.events.filter((e) => e.type === 'warp').length, 1)
})

test('mashing the button cannot chain wormholes back to back and the price doubles', () => {
  const run = createRun({
    seed: 9,
    levels: MAX_LEVELS,
    powers: { warp: 3 },
    gems: 60,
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
      if (r.gemsSpent && spent.at(-1) !== r.gemsSpent) spent.push(r.gemsSpent)
      return { use: r.tick % 2 === 0 ? 'warp' : null, boost: r.y < 6 }
    },
  )
  assert.ok(run.jumps >= 2)
  const awards = run.events.filter((e) => e.type === 'warp').map((e) => e.points)
  assert.deepEqual(
    awards,
    Array.from({ length: run.jumps }, (_, i) => Math.floor(300 / (i + 1))),
  )
  for (let i = 1; i < exits.length; i++) assert.ok(exits[i] - exits[i - 1] >= REST)
  // 1, then 2 more, then 4 more.
  assert.deepEqual(spent.slice(0, 3), [1, 3, 7])
  assert.equal(gateCost(3), 8)
})

test('no drive, no gems or no airspeed means no gate and no charge', () => {
  const grounded = createRun({ powers: { warp: 2 }, gems: 5 })
  Object.assign(grounded, { time: 2, tick: 240, grounded: true, y: 0.65, vy: 0 })
  const cases = [createRun({ gems: 5 }), createRun({ powers: { warp: 2 }, gems: 0 }), grounded]
  for (const run of cases) {
    const { gems } = run
    while (run.time < 1) stepRun(run)
    stepRun(run, { use: 'warp' })
    assert.equal(run.gate, null)
    assert.equal(run.gems, gems)
  }
})

test('an open gate always reels the rider in without breaking a chain', () => {
  for (let seed = 0; seed < 60; seed++) {
    const run = open(2, { seed })
    assert.ok(run.gate)
    assert.equal(run.gems, 0)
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

test('every drive level skips more of a land, and repeat jumps in a run skip less', () => {
  assert.equal(jumpDepth(0), 0)
  for (let tier = 1; tier <= 8; tier++) {
    near(jumpDepth(tier), 0.16 + 0.04 * (tier - 1))
    for (let jumps = 1; jumps < 5; jumps++) near(jumpDepth(tier, jumps), jumpDepth(tier, jumps - 1) / 2)
  }
})

test('journey advances smoothly during a jump while the track and speedometer pause', () => {
  const r = jump(8)
  const { warp, x, y, z, hoops, coins, comboTime, depth, peakSpeed } = r
  const untouched = structuredClone(r.objects)
  const steps = warp.duration / STEP
  const moves = []
  while (r.warp) {
    const before = r.depth
    stepRun(r)
    assert.ok(r.depth >= before)
    moves.push(r.depth - before)
    assert.equal(r.speed, 0)
    assert.equal(r.peakSpeed, peakSpeed)
  }
  // Slow in, fast through the middle, slow out, and never a leap.
  const top = Math.max(...moves)
  assert.ok(top > (1.4 * warp.skip) / steps && top < (1.6 * warp.skip) / steps)
  assert.ok(moves[0] < top * 0.05 && moves.at(-1) < top * 0.05)
  near(warp.skip, jumpDepth(8))
  near(r.depth - depth, warp.skip)
  assert.equal(r.distance, metresAt(r.depth))
  assert.deepEqual([r.x, r.y, r.z], [x, y, z])
  assert.deepEqual([r.hoops, r.coins, r.comboTime], [hoops, coins, comboTime])
  assert.deepEqual(r.objects, untouched)
  const exit = project(z, r.rate, r.warpDepth)
  stepRun(r, { steer: 1 })
  assert.ok(r.z > z)
  near(r.depth, depthAt(r.z, r.rate, r.warpDepth))
  near(r.speed, Math.hypot(r.x - x, r.y - y, project(r.z, r.rate, r.warpDepth) - exit) / STEP)
})

test('a boost inside the window grants exactly one slingshot', () => {
  const base = jump(5)
  const { skip } = base.warp
  const ride = (boost) => {
    const r = structuredClone(base)
    while (r.warp) stepRun(r, { boost: boost(r.warp.progress) })
    return r
  }
  const held = ride(() => true)
  const missed = ride((u) => u < 0.2 || u > 0.8)
  assert.deepEqual([held.slingshots, missed.slingshots], [1, 0])
  near(held.depth - base.depth, skip * 1.5)
  near(missed.depth - base.depth, skip)
  assert.equal(held.peakSpeed, missed.peakSpeed)
  assert.ok(!boostWindow(0.31) && boostWindow(0.32) && boostWindow(0.73) && !boostWindow(0.74))
})

test('every eighth wormhole is a supernova, never a surprise', () => {
  const kind = (wormholes, seed) => {
    const run = createRun({ seed, powers: { warp: 4 }, gems: 1, wormholes })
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
      assert.equal(warp.skip, jumpDepth(4) * (nova ? 1.5 : 1))
    }
  }
})

test('even a perfect boosted supernova at maximum power skips less than one region', () => {
  const run = jump(8, { levels: MAX_LEVELS, wormholes: 7 })
  const start = run.depth
  assert.equal(run.warp.type, 'supernova')
  fly(
    run,
    (r) => !r.warp,
    () => ({ boost: true }),
  )
  assert.equal(run.slingshots, 1)
  near(run.depth - start, 0.99)
  near(depthAt(run.z, run.rate, run.warpDepth), run.depth)
})

test('a last-second warp preserves spent spin and cannot restore a fresh throw', () => {
  const run = createRun({ levels: MAX_LEVELS, powers: { warp: 8 }, gems: 3 })
  fly(run, gateReady)
  // Isolate the gate from any fuel pickups or launch pads on approach.
  Object.assign(run, { objects: [], nextRow: Infinity, fuel: 0, hot: false, vz: 10 })
  stepRun(run, { use: 'warp' })
  fly(run, (r) => r.warp)
  assert.ok(run.warp)
  const entry = run.vz
  assert(entry > 10 && entry < 30)
  const timed = structuredClone(run)
  fly(run, (r) => !r.warp)
  fly(
    timed,
    (r) => !r.warp,
    () => ({ boost: true }),
  )
  assert.equal(run.fuel, 0)
  assert.equal(timed.fuel, 4)
  assert(!run.hot && !timed.hot)
  assert(entry < run.vz && run.vz < timed.vz && timed.vz < 30)
})

test('a one-gem jump helps across upgrade levels without carrying the whole throw', () => {
  const never = () => false
  const middle = (list) => list.sort((a, b) => a - b)[list.length >> 1]
  const max = { levels: MAX_LEVELS, ride: 'eclipse' }
  let better = 0,
    total = 0
  for (const [drive, gear] of [
    [1, { levels: { launch: 0 } }],
    [3, { levels: { launch: 10 } }],
    [5, { levels: { launch: 20 } }],
    [7, { levels: { launch: 30 } }],
    [8, { levels: { launch: 40 } }],
    [8, max],
    [8, { ...max, flick: 1 }],
  ]) {
    const gains = []
    for (let seed = 0; seed < 60; seed++) {
      const plain = fly(createRun({ seed, ...gear }), never)
      const r = fly(jump(drive, { seed, ...gear }), never)
      assert.ok(r.done && plain.done)
      assert.equal(r.jumps, 1)
      assert.equal(r.gemsSpent, 1)
      assert.equal(r.score, Math.floor(r.z) + r.events.reduce((s, e) => s + e.points, 0))
      gains.push(r.depth - plain.depth)
    }
    better += gains.filter((k) => k > 0).length
    total += gains.length
    // Measure lands, since the same skip can be worth exponentially more feet
    // near the end. Allow some extra carry from a better line through the hoops.
    const gain = middle(gains)
    assert(
      gain >= 0.8 * jumpDepth(drive) && gain < (gear.ride ? 1 : 0.8),
      `tier ${drive} added ${gain} regions`,
    )
  }
  // Missing a good pad while diving into the gate can cost more than the skip.
  assert(better / total >= 0.85, `${better} of ${total} throws benefited`)
})
