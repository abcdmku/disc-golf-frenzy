import test from 'node:test'
import assert from 'node:assert/strict'
import { CATALOG } from '../src/discs.js'
import { practiceHole } from '../src/courses.js'
import { DT, createFlight, preview, stepFlight, suggest } from '../src/physics.js'

const field = { ...practiceHole(0, 360, 'clear', 'realistic'), width: 1000 }
const starter = { hole: field, disc: CATALOG.find((d) => d.id === 'skip') }
const weather = (values) => ({ ...field, weather: { ...field.weather, ...values } })

// Measure free flight. Contact impulses can reverse the velocity or flatten
// the disc within the same tick as its first collision.
function airborne(options = {}) {
  const f = createFlight({ ...starter, ...options })
  const samples = []
  while (!f.done && !f.contacted && f.time < 22) {
    samples.push({ ...f.pos, vx: f.vel.x, roll: f.roll, aoa: f.aoa, rpm: (f.spinRate * 30) / Math.PI })
    stepFlight(f)
  }
  assert(f.contacted)
  const values = (attr) => samples.map((s) => s[attr])
  return {
    flight: f,
    end: samples.at(-1),
    max: (attr) => Math.max(...values(attr)),
    min: (attr) => Math.min(...values(attr)),
  }
}

test('the starter turns at high speed and fades as it slows, reversing with spin direction', () => {
  const back = airborne()
  const fore = airborne({ type: 'forehand' })
  assert(back.min('roll') < -0.14 && back.end.roll > 0.22)
  assert(fore.max('roll') > 0.14 && fore.end.roll < -0.22)
  assert(back.max('x') > 2 && back.max('x') - back.end.x > 1 && back.end.vx < -1)
  assert(fore.min('x') < -2 && fore.end.x - fore.min('x') > 1 && fore.end.vx > 1)
  assert(back.end.rpm > 0 && back.end.rpm < back.flight.launchRPM)
  assert(fore.end.rpm < 0 && -fore.end.rpm < fore.flight.launchRPM)
})

test('hyzer and anhyzer change the line for either release without changing launch speed', () => {
  for (const type of ['backhand', 'forehand']) {
    const hyzer = airborne({ type, hyzer: 12 })
    const anhyzer = airborne({ type, hyzer: -12 })
    const hand = type === 'backhand' ? 1 : -1
    assert.equal(hyzer.flight.launchSpeed, anhyzer.flight.launchSpeed)
    assert(hand * hyzer.end.x < -8 && hand * anhyzer.end.x > 8)
  }
})

test('wind-relative lift is perpendicular to the airflow and only drag removes energy in that frame', () => {
  const wind = { x: 3, z: -4 }
  const f = createFlight({ ...starter, hole: weather({ wind }), hyzer: 20, aim: 22 })
  for (let i = 0; i < 60; i++) {
    const { x, y, z } = f.vel
    const air = Math.hypot(x - wind.x, y, z - wind.z)
    stepFlight(f)
    const ax = (f.vel.x - x) / DT
    const ay = (f.vel.y - y) / DT + 9.81
    const az = (f.vel.z - z) / DT
    const along = (ax * (x - wind.x) + ay * y + az * (z - wind.z)) / air
    assert(f.drag > 0 && f.lift > 0)
    assert(Math.abs(air - f.airspeed) < 1e-9)
    assert(Math.abs(along + f.drag) < 1e-9)
    assert(Math.abs(Math.hypot(ax, ay, az) - Math.hypot(f.drag, f.lift)) < 1e-9)
  }
})

test('a heavy disc accelerates less in the same airstream, and cold dense air increases both forces', () => {
  const firstTick = (weight, temp) => {
    const disc = { ...starter.disc, weight }
    const f = createFlight({ ...starter, disc, hole: weather({ temp }), type: 'putt' })
    // Hold velocity and spin fixed to isolate aerodynamics from launch effort.
    f.vel = { x: 0, y: 0, z: 12 }
    f.spinRate = 50
    return stepFlight(f)
  }
  const heavy = firstTick(180, 25)
  const light = firstTick(160, 25)
  const cold = firstTick(180, -10)
  assert(light.lift > heavy.lift && light.drag > heavy.drag)
  assert(cold.lift > heavy.lift && cold.drag > heavy.drag)
})

test('a faster snap resists bank changes while off-axis wobble damps out and costs carry', () => {
  const weak = airborne({ spinFactor: 0.65 })
  const strong = airborne({ spinFactor: 1.35 })
  assert.equal(weak.flight.launchSpeed, strong.flight.launchSpeed)
  assert(strong.flight.launchRPM > weak.flight.launchRPM * 2)
  assert(strong.min('roll') > weak.min('roll') && strong.max('roll') < weak.max('roll'))
  assert(strong.flight.distance > weak.flight.distance + 5)

  const clean = createFlight(starter)
  const wobbly = createFlight({ ...starter, launchWobble: 1 })
  const amplitude = wobbly.wobble
  stepFlight(clean)
  stepFlight(wobbly)
  assert(wobbly.drag > clean.drag && wobbly.spinRate < clean.spinRate)
  assert(Math.abs(wobbly.pitch - wobbly.attitude) > 0.1)
  for (let i = 0; i < 120; i++) stepFlight(wobbly)
  assert(wobbly.wobble < amplitude * 0.1)
  assert(airborne({ launchWobble: 1 }).flight.distance < airborne().flight.distance - 2)
})

test('nose changes the angle of attack independently of launch angle and excessive nose-up stalls', () => {
  const dive = airborne({ nose: -10 })
  const glide = airborne({ nose: 4 })
  const stall = airborne({ nose: 10 })
  assert.equal(dive.flight.launchAngle, stall.flight.launchAngle)
  assert(dive.max('y') < 3 && dive.flight.distance < glide.flight.distance / 2)
  assert(stall.max('aoa') > 0.5 && stall.max('y') > glide.max('y') + 2)
  assert(stall.flight.distance < glide.flight.distance - 10)
})

test('wind reading trims the suggested bearing while preserving identical flight for identical releases', () => {
  const novice = { ...starter, hole: weather({ wind: { x: 3, z: 0 } }) }
  const expert = { ...novice, skills: { wind: 50 } }
  const guide = suggest(expert)
  assert(guide.aim < 0 && guide.aim > -2)
  assert.equal(suggest(novice).aim, 0)
  assert(airborne({ ...expert, ...guide }).end.x < airborne(novice).end.x)
  assert.deepEqual(airborne(expert).end, airborne(novice).end)
})

test('the guide samples near the hand, stops at the first obstacle and leaves the finish open', () => {
  const guide = preview(starter)
  const f = createFlight(starter)
  for (let i = 1; i <= 12; i++) {
    stepFlight(f)
    assert.deepEqual(guide[i], f.pos)
  }
  const blocked = { ...starter, hole: { ...field, trees: [{ x: 0, z: 15, r: 0.7, height: 10 }] } }
  assert(guide.at(-1).z > 65 && guide.at(-1).z < airborne().end.z)
  assert.deepEqual(preview(blocked).at(-1), airborne(blocked).flight.pos)
  const putt = { ...starter, type: 'putt', lie: { ...field.basket, z: field.distance - 9 } }
  const end = preview({ ...putt, ...suggest(putt) }).at(-1)
  assert(end.z > putt.lie.z + 6 && end.z < putt.lie.z + 9 * 0.84)
})
