import test from 'node:test'
import assert from 'node:assert/strict'
import { DISCS } from '../src/arcade-discs.js'
import { SPAN, metresAt } from '../src/arcade-journey.js'
import {
  FEVER,
  MAX_LEVELS,
  STEP,
  createRun,
  rateAt,
  stepRun,
  trajectory,
} from '../src/arcade-physics.js'

// Isolate individual hits without having to find a seed with that exact
// encounter. All flight and collision steps use the production integrator.
function track(options = {}, objects = []) {
  const r = createRun(options)
  r.objects = objects.map((o, i) => ({ id: i + 1, x: 0, y: 3.6, z: 0.15, r: 1, hit: false, ...o }))
  r.nextRow = Infinity
  return r
}
function advance(run, seconds, input = {}) {
  for (let i = 0; i < Math.round(seconds / STEP) && !run.done; i++) {
    stepRun(run, typeof input === 'function' ? input(run) : input)
  }
  return run
}

test('aim preview is read-only and agrees with the opening shot', () => {
  const ready = createRun({ seed: 189, levels: { launch: 2 } })
  const original = structuredClone(ready)
  const settings = { angle: 31, aim: -8, power: 0.83 }
  const path = trajectory(ready, settings)
  assert.deepEqual(ready, original)
  assert(path.length > 10)
  const launched = createRun({ ...settings, seed: 189, levels: ready.levels })
  for (const point of path) {
    if (point.z >= 17) break
    while (launched.z < point.z) stepRun(launched)
    assert.deepEqual(point, { x: launched.x, y: launched.y, z: launched.z })
  }
  assert(path.at(-1).x < 0)
})

test('one fork advances the streak once, a miss breaks it and the best streak survives', () => {
  const r = track({}, [
    { type: 'hoop', row: 0, x: 7 },
    { type: 'hoop', row: 0 },
    { type: 'hoop', row: 1, z: 1.1 },
    { type: 'hoop', row: 2, z: 2, x: 6 },
    { type: 'hoop', row: 2, z: 2, x: -6 },
    { type: 'hoop', row: 3, z: 3, y: 5 },
  ])
  r.fuel = 50
  r.diveCooldown = 2
  advance(r, 0.11)
  assert.deepEqual(
    r.events.map((e) => [e.type, e.points, e.combo]),
    [
      ['hoop', 200, 1],
      ['hoop', 300, 2],
      ['miss', 0, 0],
      ['hoop', 200, 1],
    ],
  )
  assert.equal(r.events[0].objectId, 2)
  assert.equal(r.fuel, 83)
  assert.equal(r.hoops, 3)
  assert.equal(r.maxCombo, 2)
  assert.equal(r.score, Math.floor(r.z) + 700)
  assert(r.diveReady)
  advance(r, 4.2, { boost: true })
  assert.equal(r.combo, 0)
})

test('time spent burning fuel, steering and diving has distinct effects', () => {
  const idle = advance(track(), 0.5)
  const boost = advance(track(), 0.5, { boost: true })
  const bank = advance(track(), 0.5, { steer: -1 })
  assert(boost.y > idle.y && boost.z > idle.z && boost.fuel < 100)
  assert.equal(boost.events.filter((e) => e.type === 'boost').length, 1)
  assert(bank.x < -5)
  advance(bank, 0.45, { steer: 1 })
  assert(bank.vx > 0)
  const slam = track()
  stepRun(slam, { boost: true, dive: true })
  assert(slam.diving && !slam.boosting)
  assert.equal(slam.fuel, 100)
  advance(slam, 0.3, { dive: true })
  assert(slam.vy > 0 && !slam.diveReady)
  assert.equal(slam.events.at(-1).extra, 'slam')
  // Even with an immediate hoop recharge, do not repeat a held action.
  slam.objects.push({ id: 80, type: 'hoop', x: slam.x, y: slam.y, z: slam.z + 0.1, r: 3 })
  advance(slam, 0.2, { dive: true })
  assert.equal(slam.events.filter((e) => e.type === 'dive').length, 1)
  assert(slam.diveReady)
  stepRun(slam, { dive: false })
  stepRun(slam, { dive: true })
  assert.equal(slam.events.filter((e) => e.type === 'dive').length, 2)
})

test('gadget hits are one-shot and each gives its own kick', () => {
  const hit = (type) => {
    const run = track({}, [{ type }])
    run.fuel = 20
    run.vy = -8
    stepRun(run)
    assert.equal(run.events[0].type, type)
    assert(run.objects[0].hit)
    advance(run, 0.1)
    assert.equal(run.events.length, 1)
    return run
  }
  const bomb = hit('bomb')
  const pad = hit('trampoline')
  assert(bomb.vz > pad.vz && pad.vy > bomb.vy && bomb.vy > 12)
  // Your own arm beats the first things you hit.
  const thrown = createRun()
  assert(thrown.vy > pad.vy - 0.2 && thrown.vz > 40)
  assert(hit('rocket').rocket > 0)
  const gem = hit('gem')
  assert.deepEqual([gem.gems, gem.gemsFound, gem.gemsSpent], [1, 1, 0])
})

test('all four upgrades change play and the launch has a snapshot of the garage', () => {
  const levels = { ...MAX_LEVELS }
  const stock = track({}, [{ type: 'coin', x: 4 }])
  const pro = track({ levels }, [{ type: 'coin', x: 4 }])
  levels.launch = 0
  assert.equal(pro.levels.launch, MAX_LEVELS.launch)
  assert(pro.vz > stock.vz)
  for (const r of [stock, pro]) advance(r, 0.5, { boost: true })
  assert(pro.fuel > stock.fuel)
  assert.equal(pro.coins, 1)
  assert.equal(stock.coins, 0)
  for (const r of [stock, pro]) {
    Object.assign(r, { y: 0.7, vy: -10, vz: 22, hot: false })
    stepRun(r)
  }
  assert(pro.vz > stock.vz && pro.vy > stock.vy)
})

test('a saved burst can recover a skid but weak fuel cannot repeatedly restart the run', () => {
  const r = track()
  Object.assign(r, { y: 0.65, vy: 0, grounded: true, vz: 0.1, fuel: 12 })
  stepRun(r, { boost: true })
  assert(!r.done && !r.grounded && r.vz > 7)
  advance(r, 5, (run) => ({ boost: run.grounded }))
  assert(r.done && r.fuel < 6)
})

test('seeds and fixed-step control tapes reproduce the whole run, then freeze on finish', () => {
  const play = () =>
    advance(createRun({ seed: 26 }), 120, (r) => ({
      steer: Math.sin(r.tick * 0.02),
      boost: r.y < 5 && !r.diving,
      dive: r.y > 17,
    }))
  const r = play()
  assert.deepEqual(r, play())
  assert(r.hoops > 0 && r.coins > 0)
  assert(r.done && r.grounded)
  assert.equal(r.events.at(-1).type, 'finish')
  assert.equal(r.score, Math.floor(r.z) + r.events.reduce((s, e) => s + e.points, 0))
  const prev = structuredClone(r)
  stepRun(r, { steer: -1, dive: true, boost: true })
  assert.deepEqual(r, prev)
})

test('unattended launches, held thrust and repeated dive all settle at maximum upgrades', () => {
  const levels = MAX_LEVELS
  for (let seed = 0; seed < 12; seed++) {
    for (const input of [{}, { boost: true }, (run) => ({ dive: run.diveReady })]) {
      const r = advance(createRun({ seed, levels }), 120, input)
      assert(r.done)
      assert(r.z >= 100 && r.peak < 35 && Math.abs(r.x) <= 13)
      assert(r.fuel >= 0 && r.fuel <= 100)
      assert(r.events.filter((e) => e.type === 'finish').length === 1)
    }
  }
})

test('a hands-off throw flies at least as far after each Throw Power upgrade', () => {
  const typical = (launch) => {
    const runs = Array.from({ length: 60 }, (_, seed) =>
      advance(createRun({ seed, levels: { launch } }), 120),
    )
    const middle = (key) => runs.map((r) => r[key]).sort((a, b) => a - b)[30]
    return { z: middle('z'), depth: middle('depth') }
  }
  const stock = typical(0)
  let last = stock
  for (const launch of [1, 2, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40]) {
    const next = typical(launch)
    assert(next.z >= stock.z * 0.84, 'level ' + launch)
    assert(next.depth >= last.depth * 0.9, 'level ' + launch)
    last = next
  }
  assert(last.z > stock.z * 1.05)
  assert(last.depth > stock.depth * 5.5)
})

test('every disc is thrown with its own ratings and costlier ones never fly worse', () => {
  const launch = (ride) => createRun({ ride })
  assert(launch('magma').vz > launch('basic').vz)
  assert.equal(createRun({ ride: 'nope' }).ride, 'basic')
  const typical = (ride) => {
    const runs = Array.from({ length: 60 }, (_, seed) => advance(createRun({ seed, ride }), 120).z)
    return runs.sort((a, b) => a - b)[30]
  }
  const stock = typical('basic')
  for (const { id } of DISCS) assert(typical(id) >= stock * 0.97, id)
  assert(typical('eclipse') > stock * 1.1)
})

test('a clean flick beats a plain release by a little', () => {
  const plain = createRun({ flick: 0 })
  const clean = createRun({ flick: 1 })
  assert(clean.vz > plain.vz && clean.vz < plain.vz * 1.08)
})

test('active power-ups fire once per press and run out', () => {
  const r = track({ powers: { rockets: 2, charge: 1 } })
  stepRun(r, { use: 'rockets' })
  advance(r, 0.5, { use: 'rockets' })
  assert.equal(r.uses.rockets, 1)
  assert(r.rocket > 0)
  stepRun(r)
  stepRun(r, { use: 'charge' })
  assert.equal(r.uses.charge, 0)
  assert(r.vy > 17)
  r.rocket = 0
  stepRun(r)
  const { vy } = r
  stepRun(r, { use: 'charge' })
  assert(r.vy < vy)
  assert.deepEqual(
    r.events.filter((e) => ['rockets', 'charge'].includes(e.type)).map((e) => e.type),
    ['rockets', 'charge'],
  )
  // Parts that aren't attached do nothing.
  const bare = track()
  stepRun(bare, { use: 'rockets' })
  assert.equal(bare.rocket, 0)
})

test('Second Wind relaunches a stopped disc, then lets the run end', () => {
  const r = track({ powers: { spring: 1 } })
  Object.assign(r, { y: 0.65, vy: 0, grounded: true, vz: 2.5 })
  stepRun(r)
  assert(!r.grounded && r.vy > 10 && r.vz > 15)
  advance(r, 30)
  assert(r.done)
  assert.equal(r.events.filter((e) => e.type === 'spring').length, 1)
})

test('the Gyro Ring saves a chain and Wingmen widen a hoop', () => {
  const hoops = [
    { type: 'hoop', row: 0, r: 2 },
    { type: 'hoop', row: 1, z: 1, r: 2 },
    { type: 'hoop', row: 2, z: 2, x: 9, r: 2 },
    { type: 'hoop', row: 3, z: 3, r: 2 },
  ]
  const fly = (powers) => advance(track({ powers }, structuredClone(hoops)), 0.15)
  assert.equal(fly({}).combo, 1)
  const saved = fly({ gyro: 1 })
  assert.deepEqual([saved.combo, saved.uses.gyro], [3, 0])
  const edge = [{ type: 'hoop', x: 2.9, r: 2 }]
  assert.equal(advance(track({}, structuredClone(edge)), 0.1).hoops, 0)
  assert.equal(advance(track({ powers: { wingmen: 3 } }, structuredClone(edge)), 0.1).hoops, 1)
})

test('Glider Wings slow a fall but not a slam', () => {
  const fall = (powers, input) => {
    const r = track({ powers })
    r.vy = -1
    r.y = 20
    return advance(r, 0.4, input).vy
  }
  assert(fall({ wings: 3 }) > fall({}) + 1)
  assert(Math.abs(fall({ wings: 3 }, { dive: true }) - fall({}, { dive: true })) < 0.01)
})

test('only the first touch of the deck is a skip shot', () => {
  const r = track()
  Object.assign(r, { y: 0.7, vy: -8, vz: 40 })
  stepRun(r)
  assert.equal(r.events.at(-1).extra, 'skip')
  assert(r.vy > 13 && r.vz > 38)
  Object.assign(r, { y: 0.7, vy: -8 })
  stepRun(r)
  assert.equal(r.events.at(-1).extra, undefined)
  assert(r.vy < 6)
})

test('Throw Power multiplies the ground covered without changing the track', () => {
  const { launch } = MAX_LEVELS
  const weak = advance(createRun({ seed: 4 }), 120)
  const strong = advance(createRun({ seed: 4, levels: { launch } }), 120)
  assert.equal(weak.depth, weak.z / SPAN)
  assert.equal(strong.depth, (strong.z * rateAt(launch)) / SPAN)
  for (const r of [weak, strong]) assert.equal(r.distance, metresAt(r.depth))
  assert(strong.distance > weak.distance * 15)
  assert(strong.z < weak.z * 3)
})

test('Rainbow Fever uses one charge, flies itself through every hoop and triples coins', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const r = createRun({ seed, fevers: 2, levels: { launch: seed % 41 } })
    advance(r, 0.6)
    const from = r.hoops
    stepRun(r, { use: 'fever' })
    assert.deepEqual([r.fevers, r.feversSpent, r.fever], [1, 1, FEVER.time])
    // Neither steering, slamming nor pressing again gets in the way.
    let ticks = 0
    while (r.fever) {
      stepRun(r, {
        steer: ticks % 240 < 120 ? 1 : -1,
        dive: ticks % 50 === 0,
        use: ticks++ % 9 ? null : 'fever',
      })
      assert(!r.grounded && !r.done && Math.abs(r.x) <= 13 && r.y > 1, `seed ${seed}`)
    }
    assert(r.hoops - from >= 8 && ticks / 120 > FEVER.time + 0.6, `seed ${seed}: ${r.hoops - from}`)
    assert.equal(r.events.filter((e) => e.type === 'miss').length, 0, `seed ${seed}`)
    assert.equal(r.feversSpent, 1)
    assert.equal(r.events.filter((e) => e.type === 'cool').length, 1)
    advance(r, 200)
    assert(r.done)
  }
  const coins = [{ type: 'coin', x: 4, y: 3.6, z: 0.8 }]
  const hot = track({ fevers: 1 }, structuredClone(coins))
  stepRun(hot, { use: 'fever' })
  assert.equal(advance(hot, 0.1).coins, 3)
  assert.equal(advance(track({}, structuredClone(coins)), 0.1).coins, 0)
  // No charge, no fever.
  const none = track({})
  stepRun(none, { use: 'fever' })
  assert(!none.fever && !none.events.length)
})
