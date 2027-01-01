import test from 'node:test'
import assert from 'node:assert/strict'
import { createFlight, stepFlight } from '../src/physics.js'
import { practiceHole, terrain } from '../src/courses.js'

const disc = { speed: 5, glide: 4, turn: -1, fade: 1, weight: 172 }

// Start just before each impact so changes to launch tuning don't invalidate
// the collision setup. Use the production integrator for all subsequent motion.
function strike({
  x = 0,
  y = 1.05,
  z = 9.25,
  dy = 0,
  dz = 8,
  spin = 55,
  bank = 0,
  trees = [],
  surface = 'grass',
  elevation = 0,
  wet = false,
} = {}) {
  const hole = {
    ...practiceHole(0, 10, wet ? 'rain' : 'clear', 'realistic'),
    trees,
    elevation,
    hazards: surface === 'grass' ? [] : [{ x: 0, z: 0, r: 30, type: surface }],
  }
  const f = createFlight({ hole, disc, type: 'putt' })
  f.pos = { x, y: y + terrain(hole, x, z), z }
  f.vel = { x: 0, y: dy, z: dz }
  f.pitch = f.attitude = f.wobble = 0
  f.roll = f.bank = bank
  f.spinRate = spin
  while (!f.done && f.tick < 1200) stepFlight(f)
  assert(f.done, 'impact must settle without the recovery timeout')
  assert.equal(f.lie.y, terrain(hole, f.lie.x, f.lie.z))
  for (const event of f.events) {
    assert([...Object.values(event.pos), ...Object.values(event.vel)].every(Number.isFinite))
    assert(event.strength >= 0 && event.strength <= 1)
    assert.notEqual(event.pos, f.pos)
    assert.notEqual(event.vel, f.vel)
  }
  return f
}

test('center putts catch while the pole, low cage and high band deflect', () => {
  const through = strike()
  assert(through.scored)
  assert.equal(through.events[0].type, 'chains')
  assert(through.events[0].pos.z < through.pos.z)
  for (const [y, part] of [
    [0.25, 'pole'],
    [0.57, 'cage'],
    [1.55, 'band'],
    [1.9, 'pole'],
  ]) {
    const f = strike({ y })
    assert.equal(f.events[0].type, part)
    assert.equal(f.events[0].material, 'steel')
    assert(!f.scored)
    assert(f.pos.z < f.events[0].pos.z)
    assert.equal(f.distance, Math.hypot(f.events[0].pos.x, f.events[0].pos.z))
  }
})

test('glancing catches depend on chain depth and approach speed', () => {
  assert(strike({ x: 0.37, dz: 10 }).scored)
  const spit = strike({ x: 0.37, dz: 22 })
  assert(!spit.scored)
  assert.equal(spit.events[0].type, 'chainOut')
  assert(spit.pos.x > 1)
  assert(strike({ x: 0.25, dz: 22 }).scored)
  assert(!strike({ x: 0.5 }).scored)
})

test('a disc balanced on the crown comes to rest with an ordinary lie below', () => {
  const f = strike({ x: 0.2, y: 2, z: 10, dy: -7, dz: 0 })
  assert(!f.scored && !f.penalty)
  assert(f.pos.y > 1.615 && f.events.length < 6)
  assert.equal(f.lie.y, 0)
  assert.equal(f.lie.x, f.pos.x)
})

test('swept tree collisions distinguish a square rebound from a glancing kick', () => {
  const aim = { z: 0, dz: 25, trees: [{ x: 0, z: 2, r: 0.7, height: 8 }] }
  const direct = strike(aim)
  const rim = strike({ ...aim, x: 0.7 })
  assert.equal(direct.events[0].type, 'tree')
  assert.equal(direct.events[0].material, 'wood')
  assert(Math.abs(direct.events[0].pos.z - (2 - 0.7 - 0.108)) < 0.001)
  assert(direct.pos.z < 0 && rim.pos.z > 2 && rim.pos.x > 3)
  assert.equal(direct.distance, Math.hypot(direct.events[0].pos.x, direct.events[0].pos.z))
  const crown = strike({ x: 0.15, z: 2, y: 8.3, dy: -0.5, dz: 0, trees: aim.trees })
  assert.equal(crown.events[0].type, 'tree')
  assert(Math.hypot(crown.lie.x, crown.lie.z - 2) > 0.7)
})

const turf = { z: 0, y: 0.13, dz: 13, dy: -2.2 }
test('spin drives skips, steep landings bounce and sides of a cut roll turn opposite ways', () => {
  const crisp = strike({ ...turf, dz: 10, spin: 85 })
  const slow = strike({ ...turf, dz: 10, spin: 15 })
  assert(crisp.events.some((e) => e.type === 'skip'))
  assert(!slow.events.some((e) => e.type === 'skip'))
  assert(crisp.pos.z > slow.pos.z)
  const bounce = strike({ ...turf, dz: 4, dy: -8 })
  assert(bounce.events.some((e) => e.type === 'bounce'))
  for (const sign of [-1, 1]) {
    const roll = strike({ ...turf, bank: 0.68 * sign, dz: 18, spin: 75 })
    assert(roll.events.some((e) => e.type === 'roll'))
    assert(roll.pos.x * sign < -2)
    assert(!roll.rolling && roll.spinRate === 0)
  }
})

test('runout follows surface grip and local slope, and water triggers a single splash penalty', () => {
  const grass = strike(turf)
  const wet = strike({ ...turf, wet: true })
  const ice = strike({ ...turf, surface: 'ice' })
  const sand = strike({ ...turf, surface: 'sand' })
  assert(sand.pos.z < wet.pos.z && wet.pos.z < grass.pos.z && grass.pos.z < ice.pos.z)
  assert(strike({ ...turf, elevation: 2 }).pos.z < grass.pos.z)
  assert(strike({ ...turf, elevation: -2 }).pos.z > grass.pos.z)
  const water = strike({ ...turf, surface: 'water' })
  assert.equal(water.events.length, 1)
  assert.equal(water.events[0].type, 'penalty')
  assert.equal(water.events[0].material, 'water')
  assert.equal(water.distance, 0)
})

test('far-out airborne shots take relief only when travelling away', () => {
  const hole = practiceHole(0, 60, 'clear', 'realistic')
  const far = hole.width / 2 + 64
  for (const direction of [-1, 1]) {
    const f = createFlight({ hole, disc })
    f.pos = { x: far, y: 8, z: 30 }
    f.vel = { x: direction * 15, y: 0, z: 2 }
    stepFlight(f)
    assert.equal(f.done, direction === 1)
    if (f.done) {
      assert.equal(f.penalty, 1)
      assert.equal(f.surface, 'out')
      assert.equal(f.lie.x, hole.tee.x)
    }
  }
})
