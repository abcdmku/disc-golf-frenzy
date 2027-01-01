import test from 'node:test'
import assert from 'node:assert/strict'
import { backswing, sample, release } from '../src/throw.js'
function stroke(pull, dx, ms, n = 10) {
  const g = backswing(200, 450, 0, 750, 0.72)
  sample(g, 200, 450 + pull * g.length, 120)
  for (let i = 1; i <= n; i++)
    sample(g, 200 + (dx * i) / n, 450 + pull * g.length - (130 * i) / n, 120 + (ms * i) / n)
  return release(g)
}
test('taps cancel and short direct flicks use dialled power', () => {
  assert.equal(release(backswing(200, 400, 0, 720, 0.8)), null)
  assert.equal(stroke(0, 0, 160).power, 0.72)
})
test('reach controls power, line controls error, forward speed controls spin', () => {
  const hard = stroke(0.83, 0, 75)
  assert.equal(Math.round(hard.power * 100), 83)
  assert.equal(hard.timing, 0)
  assert.ok(hard.spinFactor > stroke(0.83, 0, 310).spinFactor)
  assert.ok(stroke(0.83, 30, 125).timing > 0)
  assert.ok(stroke(0.83, -30, 125).timing < 0)
  assert.ok(Math.abs(stroke(0.83, 0, 140, 7).spinFactor - stroke(0.83, 0, 140, 40).spinFactor) < 0.02)
})
