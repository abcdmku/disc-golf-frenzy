import test from 'node:test'
import assert from 'node:assert/strict'
import { SPAN, metresAt } from '../src/arcade-journey.js'
import { MAX_LEVELS, STEP, createRun, stepRun } from '../src/arcade-physics.js'
import { boostWindow, gateCost, gateReady, jumpDepth, REST, untilSupernova } from '../src/arcade-warp.js'

const fly = (run, until, input = () => ({})) => {
  while (!until(run) && !run.done && run.time < 120) stepRun(run, input(run))
  return run
}
// Launch, wait until a gate can open, then press Warp once.
function open(drive, { seed = 1, gems = 1, levels } = {}) {
  const run = createRun({ seed, levels, powers: { warp: drive }, gems })
  fly(run, gateReady)
  stepRun(run, { use: 'warp' })
  return run
}
function jump(drive, options) {
  return fly(open(drive, options), (r) => r.warp)
}
// How deep the track alone has carried a run, without any wormholes.
const flown = (r) => (r.z * r.rate) / SPAN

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
    assert.equal(run.distance, metresAt(flown(run)))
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
      if (r.events.at(-1)?.type === 'gate' && spent.at(-1) !== r.gemsSpent) spent.push(r.gemsSpent)
      return { use: r.tick % 2 === 0 ? 'warp' : null, boost: r.y < 6 }
    },
  )
  assert.ok(run.jumps >= 2)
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
    assert.ok(jumpDepth(tier) >= jumpDepth(tier - 1) + 0.0999)
    for (let jumps = 1; jumps < 5; jumps++)
      assert.ok(jumpDepth(tier, jumps) <= jumpDepth(tier, jumps - 1) * 0.7)
  }
  assert.equal(jumpDepth(8), 1)
})

test('the jump is a continuous burst of speed that pauses the track', () => {
  const r = jump(8)
  const { warp, z, hoops, coins, comboTime, depth, distance, speed } = r
  const untouched = structuredClone(r.objects)
  const steps = warp.duration / STEP
  const moves = []
  let area = 0
  while (r.warp) {
    const before = r.depth
    stepRun(r)
    assert.ok(r.depth >= before)
    moves.push(r.depth - before)
    area += r.speed * STEP
  }
  // Slow in, fast through the middle, slow out, and never a leap.
  const top = Math.max(...moves)
  assert.ok(top > 1.4 / steps && top < 1.6 / steps)
  assert.ok(moves[0] < top * 0.05 && moves.at(-1) < top * 0.05)
  assert.ok(Math.abs(area / (r.distance - distance) - 1) < 0.0001)
  assert.ok(r.peakSpeed > speed * 10)
  assert.equal(warp.skip, 1)
  assert.ok(Math.abs(r.depth - depth - 1) < 1e-9)
  assert.equal(r.distance, metresAt(r.depth))
  assert.equal(r.z, z)
  assert.deepEqual([r.hoops, r.coins, r.comboTime], [hoops, coins, comboTime])
  assert.deepEqual(r.objects, untouched)
  stepRun(r, { steer: 1 })
  assert.ok(r.z > z)
  assert.equal(r.depth, flown(r) + 1)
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
  assert.deepEqual([held.slingshots, held.warpDepth], [1, skip * 1.5])
  assert.deepEqual([missed.slingshots, missed.warpDepth], [0, skip])
  assert.ok(held.peakSpeed > missed.peakSpeed)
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

test('one gem nearly always beats the same throw without it, by more as a player grows', () => {
  const never = () => false
  const middle = (list) => list.sort((a, b) => a - b)[list.length >> 1]
  let worse = 0
  for (const [drive, launch, times, feet] of [
    [1, 0, 1.7, 1000],
    [3, 10, 2, 3000],
    [5, 20, 2.5, 7000],
    [7, 30, 4, 25000],
    [8, 40, 4, 60000],
  ]) {
    const gains = []
    for (let seed = 0; seed < 60; seed++) {
      const levels = { launch }
      const plain = fly(createRun({ seed, levels }), never)
      const r = fly(jump(drive, { seed, levels }), never)
      assert.ok(r.done)
      assert.equal(r.jumps, 1)
      assert.ok(r.distance / 0.3048 >= feet)
      assert.equal(r.score, Math.floor(r.z) + r.events.reduce((s, e) => s + e.points, 0))
      gains.push(r.distance / plain.distance)
    }
    worse += gains.filter((k) => k <= 1).length
    assert.ok(middle(gains) >= times, `${drive}: ${middle(gains)}`)
  }
  // A very lucky throw can still go farther than a wormhole.
  assert.ok(worse / 300 <= 0.06, `${worse} of 300`)
})
