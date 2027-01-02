import test from 'node:test'
import assert from 'node:assert/strict'
import {
  END,
  SPAN,
  afterJump,
  depthAt,
  effort,
  landAt,
  project,
  roadDepth,
  stretch,
} from '../src/arcade-journey.js'
import { ROW } from '../src/arcade-layout.js'
import { MAX_LEVELS, rateAt } from '../src/arcade-physics.js'

const near = (a, b) => assert(Math.abs(a - b) < 1e-8, `${a} should be ${b}`)
const rates = [0, MAX_LEVELS.launch / 2, MAX_LEVELS.launch].map(rateAt)

test('successive regions grow in flight time, physical length and spacing between hoops', () => {
  for (const rate of rates) {
    let first,
      duration = 0,
      length = 0,
      gap = 0
    for (let land = 0; land <= END; land++) {
      const start = (effort(land) * SPAN) / rate
      const end = (effort(land + 1) * SPAN) / rate
      const a = project(start, rate, 0)
      const b = project(end, rate, 0)
      const spacing = project(start + ROW, rate, 0) - a
      near(depthAt(start, rate, 0), land)
      assert.equal(landAt(roadDepth(a + 0.001, rate, 0)), land)
      assert.equal(landAt(roadDepth(b - 0.001, rate, 0)), land)
      // Compare travel time at equal input velocity.
      assert((end - start) / 45 > duration && b - a > length && spacing > gap, `land ${land}`)
      duration = (end - start) / 45
      length = b - a
      gap = spacing
      if (!land) first = length
    }
    assert(length > 5 * first)
  }
})

test('scenery, effects and flight stay aligned across jumps and into the endless region', () => {
  for (const rate of rates) {
    let offset = 0
    for (const z of [37, 271, 671, 1395, 4127, 15500]) {
      const before = depthAt(z, rate, offset)
      offset = afterJump(z, rate, offset, 0.66)
      near(depthAt(z, rate, offset), before + 0.66)
      for (const point of [z - 52, z, z + ROW, z + 360]) {
        const road = project(point, rate, offset)
        near(roadDepth(road, rate, offset), depthAt(point, rate, offset))
        const delta = project(point + 0.05, rate, offset) - project(point - 0.05, rate, offset)
        near(delta / 0.1, stretch(point, rate, offset))
      }
    }
  }
})
