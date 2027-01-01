import test from 'node:test'
import assert from 'node:assert/strict'
import {
  DT,
  ABILITIES,
  abilityCost,
  canActivate,
  createFlight,
  preview,
  speedLimit,
  stepFlight,
  suggest,
  windAt,
} from '../src/physics.js'
import { CAMPAIGN, makeRound, practiceHole, terrain } from '../src/courses.js'

const mid = { speed: 5, glide: 4, turn: -1, fade: 1, weight: 172 }
const field = { ...practiceHole(0, 360, 'clear', 'realistic'), width: 1000 }
const frenzy = { mode: 'frenzy' }
const launch = (options) => createFlight({ hole: field, disc: mid, ...options })
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const event = (f, type) => f.events.find((e) => e.type === type)

function simulate(options, input = () => ({}), fps = 60) {
  const f = launch(options)
  let remainder = 0
  for (let i = 0; !f.done && i < fps * 24; i++) {
    remainder += 1 / fps
    while (!f.done && remainder >= DT) {
      stepFlight(f, input(f))
      remainder -= DT
    }
  }
  assert(f.done)
  assert(f.influence >= 0 && f.influence <= 100)
  assert.equal(f.lie.y, terrain(f.hole, f.lie.x, f.lie.z))
  assert([f.distance, f.time, ...Object.values(f.lie)].every(Number.isFinite))
  return f
}

test('a replay is identical across different presentation rates and repeated final ticks', () => {
  const hole = practiceHole(2, 330, 'hurricane', 'frenzy')
  const shot = { ...frenzy, hole, seed: 42, timing: 0.13 }
  const input = (f) => ({ steer: Math.sin(f.time), ability: f.tick === 16 ? 'glide' : undefined })
  const baseline = simulate(shot, input, 30)
  assert.deepEqual(simulate(shot, input, 144), baseline)
  assert.deepEqual(stepFlight(baseline, { ability: 'speed' }), simulate(shot, input, 55))
})

test('Realistic ignores all in-flight input, excludes extreme conditions and cyborg models', () => {
  const baseline = simulate({})
  const forced = simulate({}, (f) => ({ steer: 1, ability: Object.keys(ABILITIES)[f.tick % 4] }))
  assert.deepEqual(forced, baseline)
  assert.equal(forced.influence, 0)
  assert.throws(() => launch({ disc: { ...mid, cyborg: true } }), /Power Golf/)
  assert.throws(() => launch({ hole: practiceHole(2, 100, 'tornado', 'frenzy') }), /Power Golf/)
})

test('disc ratings, strength, spin, wind and release orientation shape flight', () => {
  const normal = simulate({})
  const changed = (attr) => simulate({ disc: { ...mid, ...attr } })
  assert(changed({ speed: 8 }).distance > normal.distance + 5)
  assert(changed({ glide: 6 }).time > normal.time + 0.3)
  assert(changed({ turn: -4 }).pos.x > normal.pos.x + 8)
  assert(changed({ fade: 4 }).pos.x < normal.pos.x - 4)
  assert(simulate({ hyzer: 23 }).pos.x < 0)
  assert(simulate({ type: 'forehand' }).pos.x < 0)
  assert.notEqual(simulate({ nose: 6 }).distance, normal.distance)
  const windy = (z, angle = 10) =>
    simulate({ angle, hole: { ...field, weather: { ...field.weather, wind: { x: 0, z } } } })
  // A low line loses lift with a tailwind. Put the same disc on a higher
  // line and the lower drag can carry it past the still-air landing point.
  assert(windy(-5).distance < normal.distance && windy(5).distance < normal.distance)
  assert(windy(-5, 30).distance < windy(0, 30).distance)
  assert(windy(5, 30).distance > windy(0, 30).distance)
  const driver = { speed: 14, glide: 5, turn: -1, fade: 2 }
  const beginner = simulate({ disc: driver })
  const trained = simulate({ disc: driver, skills: { strength: 50 } })
  assert.equal(speedLimit({ strength: 1 }), 8)
  assert.equal(speedLimit({ strength: 50 }), 14)
  assert(beginner.distance > 15 && trained.distance > beginner.distance + 35)
  assert.notEqual(normal.spin, simulate({ skills: { backhand: 50 } }).spin)
})

test('familiarity only shrinks execution errors by a bounded amount', () => {
  const a = launch({ timing: 0.8 })
  const b = launch({ timing: 0.8, familiarity: 0.1 })
  const c = launch({ timing: 0.8, familiarity: 1 })
  const heading = (f) => Math.atan2(f.vel.x, f.vel.z)
  assert(Math.abs(heading(b) / heading(a) - 0.9) < 1e-9)
  assert.deepEqual(b.vel, c.vel)
  assert.deepEqual(simulate({ familiarity: 0 }), simulate({ familiarity: 0.1 }))
})

test('starter drive leaves a putt, guides are partial, and putts can catch the chains', () => {
  const hole = makeRound(CAMPAIGN[0], 0, 'realistic').holes[0]
  const options = { hole, disc: mid, type: 'backhand' }
  const shot = { ...options, ...suggest(options) }
  const guide = preview(shot)
  const drive = simulate({ ...shot, timing: -0.18 })
  assert(guide.length >= 5 && guide.at(-1).z < hole.basket.z)
  assert(dist(drive.lie, hole.basket) < 15)
  const putt = { ...options, type: 'putt', lie: drive.lie }
  const finish = simulate({ ...putt, ...suggest(putt), timing: 0.15 })
  assert(finish.scored && event(finish, 'chains'))
  assert.equal(finish.penalty, 0)
  assert.deepEqual(finish.lie, hole.basket)
  for (const distance of [0.1, 1, 3, 6.2, 9, 12, 15]) {
    const options = { ...putt, lie: { ...hole.basket, z: hole.basket.z - distance } }
    assert(simulate({ ...options, ...suggest(options) }).scored)
  }
})

test('one penalty for a water, ravine or OB landing, with an inland relief lie', () => {
  const dry = simulate({})
  for (const type of ['water', 'ravine', 'out']) {
    const trap = { x: dry.pos.x, z: dry.distance, r: 6, type }
    const hole = type === 'out' ? { ...field, width: 3 } : { ...field, hazards: [trap] }
    const f = simulate({ hole })
    assert.equal(f.penalty, 1)
    assert.equal(f.distance, 0)
    assert.equal(f.events.filter((e) => e.type === 'penalty').length, 1)
    assert(Math.abs(f.lie.x) <= hole.width / 2 && f.lie.z < dry.distance)
    if (type !== 'out') assert(dist(f.lie, trap) > trap.r)
  }
})

test('carry excludes skips, rolls and rebounds, and ice slides farther than sand', () => {
  const grass = simulate({})
  assert(event(grass, 'skip'))
  assert(grass.distance < dist(grass.start, grass.lie))
  const roller = simulate({ hyzer: 36 })
  assert(event(roller, 'roll'))
  assert(roller.distance < dist(roller.start, roller.lie))
  const tree = simulate({ hole: { ...field, trees: [{ x: 0, z: 15, r: 0.7, height: 10 }] } })
  assert(event(tree, 'tree') && tree.distance < 15 && tree.lie.z < tree.distance)
  const trap = (type) =>
    simulate({
      hole: { ...field, hazards: [{ x: 0, z: grass.distance, r: 15, type }] },
    })
  assert(trap('ice').lie.z > trap('sand').lie.z + 2)
})

test('Power Golf powers have launch windows, durations, cooldowns, costs and distinct effects', () => {
  const normal = simulate(frenzy)
  for (const [key, info] of Object.entries(ABILITIES)) {
    const f = launch(frenzy)
    assert(!canActivate(f, key))
    while (f.time < 0.1) stepFlight(f, { ability: key })
    assert.equal(f.influence, 100)
    assert(canActivate(f, key))
    stepFlight(f, { ability: key })
    assert.equal(f.influence, 100 - info.cost)
    assert(f.active[key] > 0 && f.cooldowns[key] > f.active[key])
    while (f.active[key] > 0) stepFlight(f, { ability: key })
    assert(!canActivate(f, key))
    assert.equal(f.events.filter((e) => e.type === key).length, 1)
    while (f.cooldowns[key] > 0 && !f.done) stepFlight(f)
    assert(canActivate(f, key))
    while (!f.done) stepFlight(f)
    assert(!canActivate(f, key))
    if (key === 'glide') assert(f.time > normal.time)
    if (key === 'speed' || key === 'wind') assert(f.distance > normal.distance)
    if (key === 'turn') assert(f.pos.x > normal.pos.x)
  }
})

test('Power Golf steering is bounded and cyborg upgrades and refills are capped', () => {
  const held = simulate(frenzy, () => ({ ability: 'speed', steer: 1 }))
  assert(held.influence < 0.001)
  assert(held.pos.x > simulate(frenzy).pos.x)
  const cyborg = (level) => launch({ ...frenzy, disc: { ...mid, cyborg: true, level } })
  assert(abilityCost(cyborg(1), 'speed') < ABILITIES.speed.cost)
  assert(abilityCost(cyborg(5), 'glide') < abilityCost(cyborg(1), 'glide'))
  assert(abilityCost(cyborg(10), 'turn') < abilityCost(cyborg(5), 'turn'))
  const gate = { x: 0, y: 3, z: 10 }
  const hole = { ...field, gate }
  const f = simulate({ ...frenzy, hole }, (f) => ({ ability: f.tick === 13 ? 'turn' : undefined }))
  assert(f.gate && f.influence === 100)
  assert.equal(f.events.filter((e) => e.type === 'gate').length, 1)
  assert(!simulate({ hole }).gate)
})

test('storm fields change actual flight, follow the forecast and always recover', () => {
  const baseline = simulate(frenzy)
  for (const type of ['hurricane', 'blizzard', 'tornado']) {
    const hole = { ...field, weather: { ...field.weather, type } }
    const forecast = (t) => windAt(hole, hole.tee, t)
    assert.equal(forecast(0).phase, 'warning')
    assert.equal(forecast(2).phase, 'active')
    assert.equal(forecast(6).phase, 'recovery')
    assert(forecast(3).intensity > forecast(7).intensity)
    if (type === 'tornado') assert.notDeepEqual(forecast(1).tornado, forecast(2).tornado)
    const f = simulate({ ...frenzy, hole })
    assert.notDeepEqual(f.pos, baseline.pos)
    assert.equal(f.penalty, 0)
  }
})
