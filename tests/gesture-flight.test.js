import test from 'node:test'
import assert from 'node:assert/strict'
import { practiceHole } from '../src/courses.js'
import { stats } from '../src/discs.js'
import { createFlight, stepFlight } from '../src/physics.js'
import { fresh } from '../src/save.js'
import { backswing, release, sample } from '../src/throw.js'

const hole = practiceHole(0, 360, 'clear', 'realistic')
const disc = stats(fresh())

// Replay a pointer stroke all the way to the next lie. Use the same disc,
// target and forward travel for every release so each comparison isolates
// one property of the gesture.
function drive({ draw = 1, ms = 120, drift = 0, wobble = 0 } = {}) {
  const gesture = backswing(320, 330, 0, 750, 0.8)
  const low = 330 + draw * gesture.length
  sample(gesture, 320, low, 180)
  for (let i = 1; i <= 15; i++) {
    const t = i / 15
    const x = 320 + drift * t + wobble * Math.sin(2 * Math.PI * t)
    sample(gesture, x, low - 180 * t, 180 + ms * t)
  }
  const shot = release(gesture)
  assert(shot)
  const flight = createFlight({ hole, disc, ...shot })
  while (!flight.done && flight.time < 22) stepFlight(flight)
  assert(flight.done && !flight.penalty)
  return flight
}

test('a direct flick and a pull to the dialled power fly the same line', () => {
  const flick = drive({ draw: 0 })
  const matched = drive({ draw: 0.8 })
  assert.deepEqual(flick.lie, matched.lie)
  assert(drive().distance > flick.distance)
})

test('a clean forward snap adds spin and carry at the same launch speed', () => {
  const clean = drive()
  for (const other of [drive({ ms: 400 }), drive({ wobble: 15 })]) {
    assert.equal(clean.launchSpeed, other.launchSpeed)
    assert(clean.launchRPM > other.launchRPM)
    assert(clean.distance > other.distance)
  }
})

test('lateral drift in the release changes the landing side', () => {
  const left = drive({ drift: -30 })
  const right = drive({ drift: 30 })
  assert(left.lie.x < 0 && right.lie.x > 0)
  assert(right.lie.x - left.lie.x > 5)
})
