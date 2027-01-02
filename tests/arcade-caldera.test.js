import test from 'node:test'
import assert from 'node:assert/strict'
import { Group } from 'three'
import { createVents, shore } from '../src/arcade-caldera.js'
import { groundAt } from '../src/arcade-world.js'
import { SPAN, effort, project } from '../src/arcade-journey.js'

test('the fairway clears the banks in all five opening lands', () => {
  for (let i = 0; i < 5; i++)
    for (let z = 0; z <= 12000; z += 11)
      for (let x = -15; x <= 15; x += 2.5) {
        assert(groundAt(i, x, -z) < -0.25)
        if (i === 4) assert(shore(x, z) >= 4)
      }
})

test('molten spatter stays in active channels after a jump and stops in reduced motion', () => {
  const root = new Group()
  const borders = new Float32Array(12)
  const options = { quality: 'low' }
  const update = createVents(root, options, borders, { value: 0 })
  const [vent] = root.children
  for (const rate of [1, 3.2, 5.4]) {
    for (let shift = 0; shift < 4; shift += 0.037) {
      for (let i = 4; i <= 5; i++) borders[i] = project(((effort(i) - shift) * SPAN) / rate, rate, shift)
      update(borders[4] - 400)
      assert.equal(vent.visible, false)
      update(borders[4] + 1)
      assert.equal(vent.visible, true)
      for (const { x, y, z } of vent.material.uniforms.origins.value) {
        assert(-z > borders[4] && -z < borders[5])
        assert(shore(x, -z) < -1, `dry vent at ${x}, ${z}`)
        assert(Math.abs(groundAt(4, x, z) - y) < 0.1)
      }
      update(borders[5])
      assert.equal(vent.visible, false)
    }
  }
  options.reduced = true
  update(borders[4] + 10)
  assert.equal(vent.visible, false)
  vent.geometry.dispose()
  vent.material.dispose()
})
