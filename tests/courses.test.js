import test from 'node:test'
import assert from 'node:assert/strict'
import {
  CAMPAIGN,
  PRESETS,
  WORLDS,
  challenges,
  makeRound,
  practiceHole,
  terrain,
  validateHole,
} from '../src/courses.js'

const modes = ['realistic', 'frenzy']
const storms = ['tornado', 'hurricane', 'blizzard']
const day = 86_400_000
const monday = Date.UTC(2027, 0, 4)

test('25 campaigns have distinct seeds, signature finishes and previous-world prerequisites', () => {
  assert.equal(WORLDS.length, 5)
  assert.equal(CAMPAIGN.length, 25)
  for (const key of ['seed', 'id', 'name']) assert.equal(new Set(CAMPAIGN.map((c) => c[key])).size, 25)
  assert.deepEqual(
    PRESETS.map((p) => p.holes),
    [3, 5, 7, 9],
  )
  assert.deepEqual(
    PRESETS.map((p) => p.multiplier),
    [1, 2.5, 5, 10],
  )
  for (const world of WORLDS.keys()) {
    const courses = CAMPAIGN.filter((c) => c.world === world)
    const previous = CAMPAIGN.filter((c) => c.world === world - 1).map((c) => c.id)
    assert.deepEqual(
      courses.map((c) => c.number),
      [1, 2, 3, 4, 5],
    )
    assert.equal(new Set(courses.map((c) => c.layout)).size, 5)
    for (const course of courses) assert.deepEqual(course.requires, previous)
  }
  assert.equal(CAMPAIGN.at(-1).finale, true)
})

test('campaign rounds are deterministic, playable and progressively longer at every preset', () => {
  const hazards = new Set()
  for (const mode of modes) {
    for (const preset of PRESETS.keys()) {
      let previous = 0
      for (const def of CAMPAIGN) {
        const round = makeRound(def, preset, mode)
        assert.deepEqual(round, makeRound(def, preset, mode))
        assert.deepEqual(round, JSON.parse(JSON.stringify(round)))
        assert.equal(round.holes.length, PRESETS[preset].holes)
        assert.equal(
          round.par,
          round.holes.reduce((sum, hole) => sum + hole.par, 0),
        )
        assert.equal(round.holes.at(-1).layout, def.layout)
        const length = round.holes.reduce((sum, hole) => sum + hole.distance, 0)
        if (def.number !== 1) assert.ok(length > previous)
        previous = length
        for (const [index, hole] of round.holes.entries()) {
          assert.ok(validateHole(hole, mode))
          assert.notEqual(hole.layout, round.holes[index - 1]?.layout)
          assert.ok(hole.par >= 3 && hole.par <= 5)
          assert.equal(hole.basket.z, hole.distance)
          assert.equal(hole.basket.y, terrain(hole, 0, hole.distance))
          for (const h of hole.hazards) hazards.add(h.type)
          // Shorter arms can split each leg into layups. Crossing the chord
          // of the entire dogleg instead can deliberately put a tree in play.
          for (const reach of [20, 42, 85]) {
            for (let i = 1; i < hole.route.length; i++) {
              const from = hole.route[i - 1],
                to = hole.route[i]
              const span = Math.hypot(to.x - from.x, to.z - from.z)
              const segments = Math.ceil(span / reach)
              let previous = terrain(hole, from.x, from.z)
              for (let j = 1; j <= segments; j++) {
                const x = from.x + ((to.x - from.x) * j) / segments,
                  z = from.z + ((to.z - from.z) * j) / segments
                const y = terrain(hole, x, z)
                assert.ok(Math.abs(y - previous) / (span / segments) <= 0.17)
                previous = y
                for (const h of [...hole.trees, ...hole.hazards])
                  assert.ok(Math.hypot(h.x - x, h.z - z) > h.r + 2)
              }
            }
          }
          if (mode === 'realistic') {
            assert.ok(!storms.includes(hole.weather.type))
            assert.equal(hole.gate, null)
          } else {
            assert.equal(Boolean(hole.gate), index % 2 === 0 || def.finale)
          }
        }
      }
    }
  }
  assert.deepEqual(hazards, new Set(['water', 'sand', 'ice', 'ravine']))
})

test('windless tutorial opening and storm finale are available without long presets', () => {
  const first = makeRound(CAMPAIGN[0], 0, 'realistic').holes[0]
  assert.equal(first.distance, 44)
  assert.equal(first.elevation, 0)
  assert.deepEqual(first.weather.wind, { x: 0, z: 0 })
  assert.equal(first.weather.gust, 0)
  const finale = makeRound(CAMPAIGN.at(-1), 0, 'frenzy')
  assert.deepEqual(new Set(finale.holes.map((h) => h.weather.type)), new Set(storms))
  assert.ok(finale.holes.every((h) => h.gate))
})

test('rotations change at midnight UTC, with a Monday weekly reset', () => {
  const before = challenges(monday - 1)
  const current = challenges(monday)
  assert.equal(before.dailyReset, monday)
  assert.equal(before.weeklyReset, monday)
  assert.notDeepEqual(before.weekly, current.weekly)
  assert.notDeepEqual(before.daily, current.daily)
  assert.equal(current.dailyReset, monday + day)
  assert.equal(current.weeklyReset, monday + 7 * day)
  assert.deepEqual(current, challenges(new Date(monday + day - 1)))
  assert.deepEqual(current.weekly, challenges(monday + 7 * day - 1).weekly)
  assert.equal(current.weekly.at(-1).finale, true)
  assert.ok(current.weekly.at(-1).bonus.cash > current.weekly[0].bonus.cash)
})

test('one full year of rotations has distinct seeds and clear routes in all eight brackets', () => {
  const worlds = new Set()
  const seeds = new Set(CAMPAIGN.map((c) => c.seed))
  for (let d = 0; d < 365; d++) {
    const now = monday + d * day
    const { daily, weekly } = challenges(now)
    assert.equal(daily.length, 3)
    assert.equal(weekly.length, 5)
    for (const def of daily) worlds.add(def.world)
    for (const list of d % 7 === 0 ? [daily, weekly] : [daily]) {
      assert.equal(new Set(list.map((c) => c.world)).size, list.length)
      assert.equal(new Set(list.map((c) => c.objectiveId)).size, list.length)
      for (const def of list) {
        assert.ok(def.startsAt <= now && def.endsAt > now)
        assert.ok(def.id.includes(def.rotation))
        assert.ok(!seeds.has(def.seed))
        seeds.add(def.seed)
        for (const preset of PRESETS.keys()) {
          for (const mode of modes) {
            const round = makeRound(def, preset, mode)
            assert.equal(round.holes.length, PRESETS[preset].holes)
            assert.ok(round.holes.every((hole) => validateHole(hole, mode)))
            if (mode === 'frenzy')
              assert.ok(round.holes.every((h, i) => Boolean(h.gate) === (i % 2 === 0 || def.finale)))
          }
        }
      }
    }
  }
  assert.equal(worlds.size, 5)
})

test('validator rejects blocked lanes, misplaced baskets, storms in Realistic and invalid brackets', () => {
  const hole = makeRound(CAMPAIGN[0], 0, 'realistic').holes[0]
  assert.equal(validateHole({ ...hole, trees: [{ x: 0, z: 10, r: 1 }] }, 'realistic'), false)
  assert.equal(validateHole({ ...hole, basket: { ...hole.basket, y: 12 } }, 'realistic'), false)
  assert.equal(
    validateHole({ ...hole, weather: { ...hole.weather, type: 'tornado' } }, 'realistic'),
    false,
  )
  assert.throws(() => makeRound(CAMPAIGN[0], 4, 'frenzy'), RangeError)
  assert.throws(() => makeRound(CAMPAIGN[0], 0, 'cheat'), RangeError)
})

test('practice accepts the entire distance range, with severe weather restricted to Frenzy', () => {
  for (const world of WORLDS.keys()) {
    for (const distance of [3, 70, 360]) {
      for (const type of storms) {
        const hole = practiceHole(world, distance, type, 'frenzy')
        assert.equal(hole.basket.z, distance)
        assert.equal(hole.weather.type, type)
        assert.equal(practiceHole(world, distance, type, 'realistic').weather.type, 'clear')
      }
    }
  }
  assert.throws(() => practiceHole(0, -1, 'clear', 'realistic'), RangeError)
})
