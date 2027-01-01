import test from 'node:test'
import assert from 'node:assert/strict'
import { CAMPAIGN, PRESETS, makeRound, validateHole, fairwayX, terrain } from '../src/courses.js'

const rounds = PRESETS.map((_, p) => CAMPAIGN.map((c) => makeRound(c, p, 'frenzy')))
const all = rounds.flatMap((p) => p.flatMap((c) => c.holes))

test('the mapped route stays dry, gentle and laterally varied through every dogleg', () => {
  const directions = new Set()
  let slopes = 0
  for (const h of all) {
    assert.equal(fairwayX(h, -1), 0)
    assert.equal(fairwayX(h, h.distance + 1), 0)
    assert.equal(h.route[0].x, 0)
    assert.equal(h.route.at(-1).x, 0)
    directions.add(Math.sign(h.route[1].x))
    const objects = [...h.trees, ...h.hazards]
    let tilted = false
    for (let z = 0; z <= h.distance; z += 0.5) {
      const x = fairwayX(h, z)
      assert(Math.abs(x) + 2 < h.width / 2)
      for (const obj of objects) assert(Math.hypot(x - obj.x, z - obj.z) > obj.r + 2)
      const y = terrain(h, x, z)
      const grade = Math.hypot(terrain(h, x + 0.01, z) - y, terrain(h, x, z + 0.01) - y) / 0.01
      assert(grade < 0.22)
      if (Math.abs(terrain(h, x + 2, z) - terrain(h, x - 2, z)) > 0.1) tilted = true
    }
    if (tilted) slopes++
  }
  assert.equal(directions.size, 2)
  assert(slopes > all.length * 0.75)
})

test('shortcuts are optional risks, with clear opening holes and harder later turns', () => {
  const cuts = (h) => [...h.trees, ...h.hazards].some((o) => Math.abs(o.x) <= o.r + 0.11)
  const shares = rounds.map((group) => {
    const holes = group.flatMap((c) => c.holes)
    return holes.filter(cuts).length / holes.length
  })
  assert(rounds[0][0].holes.every((h) => !cuts(h)))
  assert(shares[0] < 0.5 && shares[3] > 0.65)
  assert(shares.every((v, i) => i === 0 || v > shares[i - 1]))
})

test('water and ice are level, sand forms a bowl and ravine lips drop below their rims', () => {
  const types = new Set()
  for (const h of all) {
    for (const obj of h.hazards) {
      const { type, x, z, r, y } = obj
      types.add(type)
      const center = terrain(h, x, z)
      if (type === 'ravine') {
        assert(terrain(h, x, z, true) - center > 2)
      } else if (type === 'sand') {
        assert(y - center > 0.4)
      } else {
        assert.equal(center, y)
        for (const [dx, dz] of [
          [0.99, 0],
          [0, 0.99],
          [-0.99, 0],
          [0, -0.99],
        ]) {
          assert.equal(terrain(h, x + dx * r, z + dz * r), center)
          assert(Math.abs(terrain(h, x + dx * (r + 0.001), z + dz * (r + 0.001)) - center) < 0.001)
        }
      }
      for (const other of h.hazards) {
        if (other !== obj) assert(Math.hypot(x - other.x, z - other.z) >= r + other.r + 3)
      }
    }
  }
  assert.deepEqual(types, new Set(['sand', 'ravine', 'water', 'ice']))
})

test('the whole charge ring clears trunks and follows the fairway', () => {
  for (const hole of all) {
    if (!hole.gate) continue
    const { x, y, z } = hole.gate
    assert.equal(x, fairwayX(hole, z))
    assert(y - terrain(hole, x, z) >= 3)
    for (const tree of hole.trees) assert(Math.hypot(tree.x - x, tree.z - z) > 3 + tree.r)
    const gate = { x, y: terrain(hole, x, z), z }
    assert.equal(validateHole({ ...hole, gate }, 'frenzy'), false)
  }
})

test('v1 checkpoints preserve their original profile, hazard height and central line', () => {
  const legacy = {
    tee: { x: 0, y: 0, z: 0 },
    basket: { x: 0, y: 3, z: 100 },
    distance: 100,
    width: 36,
    swell: 0.3,
    elevation: 3,
    trees: [],
    hazards: [{ x: 6, z: 50, r: 3, type: 'water' }],
    weather: { type: 'clear', wind: { x: 0, z: 0 }, gust: 0 },
    gate: null,
  }
  assert(validateHole(legacy, 'realistic'))
  assert.equal(fairwayX(legacy, 50), 0)
  assert.equal(terrain(legacy, 6, 50), 1.8)
  assert.equal(terrain(legacy, 0, 50), 1.8)
  assert.equal(terrain(legacy, 20, 200), 3)
})
