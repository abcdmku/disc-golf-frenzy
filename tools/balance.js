// Run with node tools/balance.js. Use real input defaults and scoring, with
// independent profiles so later difficulties never inherit an easier clear.
import assert from 'node:assert/strict'
import { CAMPAIGN, PRESETS, WORLDS, challenges, makeRound } from '../src/courses.js'
import { addDisc, buyEgg, skillLevels, stats, train } from '../src/discs.js'
import { createFlight, DT, stepFlight, suggest, windAt } from '../src/physics.js'
import {
  achievements,
  challengeBonus,
  familiarity,
  onThrow,
  onHole,
  onRound,
  totals,
  unlocked,
} from '../src/progress.js'
import { fresh } from '../src/save.js'

const weather = new Map()
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)

// The release error is repeatable per hole and throw, even when another
// hole needs more throws after a physics change.
function releases(seed, error) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return (seed / 2 ** 32 - 0.5) * 2 * error
  }
}

function playHole(save, round, index, error) {
  const { mode, id: roundId } = round
  const hole = round.holes[index]
  const label = [mode, PRESETS[round.preset].name, roundId, index + 1].join('/')
  const release = releases(hole.seed, error)
  if (round.kind === 'campaign') {
    weather.set(hole.weather.type, (weather.get(hole.weather.type) || 0) + 1)
  }
  const history = []
  let strokes = 0,
    penalties = 0,
    duration = 0
  let lie = hole.tee
  for (let attempt = 0; attempt < 20; ++attempt) {
    const remaining = distance(lie, hole.basket)
    const type = remaining <= 15 ? 'putt' : remaining <= 35 ? 'approach' : 'backhand'
    const disc = stats(save)
    assert(disc.starter && disc.rarity === 'Common')
    const options = {
      hole,
      mode,
      disc,
      skills: skillLevels(save),
      lie,
      type,
      seed: (hole.seed + strokes) >>> 0,
      familiarity: familiarity(save, round.id).benefit,
    }
    const shot = { ...options, ...suggest(options), timing: release() }
    const flight = createFlight(shot)
    for (let tick = 0; !flight.done && tick < 30 / DT; ++tick) stepFlight(flight)
    assert(flight.done, label + ' stalled flight')
    const { scored, penalty, distance: carry, time, outcome } = flight
    assert([carry, time, flight.lie.x, flight.lie.y, flight.lie.z].every(Number.isFinite), label)
    const wind = windAt(hole, lie, 0)
    const xp = onThrow(save, {
      id: label + ':throw:' + attempt,
      roundId,
      index,
      hole,
      discId: disc.id,
      mode,
      type,
      practice: false,
      scored,
      timing: shot.timing,
      power: shot.power,
      distance: carry,
      wind: Math.hypot(wind.x, wind.z),
      penalty,
    })
    assert(xp, label + ' rejected release')
    duration += time
    strokes += 1 + penalty
    penalties += penalty
    if (scored) {
      onHole(save, { id: label + ':hole', roundId, round, index, strokes, penalties })
      return { strokes, penalties, duration }
    }
    history.push([remaining.toFixed(1), type, outcome])
    lie = flight.lie
  }
  assert.fail(label + ' exceeds 20 throws. Metres to basket / shot / result: ' + JSON.stringify(history))
}

function playRound(save, course, preset, error) {
  const round = makeRound(course, preset, save.mode)
  const scores = round.holes.map((_, i) => playHole(save, round, i, error))
  const duration = scores.reduce((sum, score) => sum + score.duration, 0)
  const high = Math.max(...scores.map((s) => s.strokes))
  const award = onRound(save, { id: course.id, round, scores, duration })
  assert(award.cash > 0 && award.first)
  return { high, duration, cash: award.cash }
}

function run(mode, preset, error) {
  const save = fresh()
  save.mode = mode
  save.eggSeed = 100
  assert.equal(save.cash, 100)
  let payout = 0,
    flightTime = 0,
    highest = 0
  for (const course of CAMPAIGN) {
    assert(unlocked(save, course.world))
    if (course.number === 1) {
      assert(buyEgg(save, course.world, 0, 'egg:' + course.world))
      assert(train(save, 0.8) > 0)
    }
    const { high, duration, cash } = playRound(save, course, preset, error)
    highest = Math.max(highest, high)
    assert(save.cash >= 0 && save.completed[course.id])
    payout += cash
    flightTime += duration
  }
  const t = totals(save, mode)
  assert.equal(t.rounds, 25)
  assert.equal(t.holes, 25 * PRESETS[preset].holes)
  assert.equal(t.strokes, t.throws + t.penalties)
  assert.equal(Object.keys(save.completed).length, 25)
  assert.equal(save.gems, CAMPAIGN.length)
  assert(WORLDS.every((_, i) => unlocked(save, i)))
  // A pacing proxy only. Add four seconds for each setup and release,
  // plus six seconds to review each hole and advance to the next.
  const minutes = (flightTime + t.throws * 4 + t.holes * 6) / 60
  return {
    error,
    mode,
    preset: PRESETS[preset].name,
    holes: t.holes,
    shots: t.throws,
    penalties: t.penalties,
    high: highest,
    delta: t.strokes - t.par,
    payout,
    cash: save.cash,
    strength: skillLevels(save).strength,
    disc: stats(save).level,
    perMinute: +(payout / minutes).toFixed(1),
  }
}

// One reproducible daily and weekly set. Every round starts with a new
// profile since future worlds must also be accessible through challenges.
function challengeSample() {
  const { daily, weekly } = challenges(Date.UTC(2027, 0, 1))
  const result = { rounds: 0, holes: 0, high: 0 }
  for (const def of [...daily, ...weekly]) {
    for (const mode of ['realistic', 'frenzy']) {
      for (const preset of PRESETS.keys()) {
        const save = fresh()
        save.mode = mode
        const { high } = playRound(save, def, preset, 0.7)
        assert.equal(Object.keys(save.completed).length, 0)
        const t = totals(save, mode)
        result.rounds += t.rounds
        result.holes += t.holes
        result.high = Math.max(result.high, high)
      }
    }
  }
  assert.equal(result.rounds, 64)
  assert.equal(result.holes, 384)
  return result
}

// Separate upper-bound fixture. Verify the furthest listed milestones with
// legal in-bounds plays and earned stat caps on actual Championship terrain.
function distanceFeats(mode) {
  const save = fresh()
  save.mode = mode
  for (const key of Object.keys(save.skills)) save.skills[key] = 100_000
  addDisc(save, 'monsoon')
  save.inventory.monsoon.level = 50
  const disc = stats(save, 'monsoon')
  const hole = makeRound(CAMPAIGN.at(-1), 3, mode).holes.at(-1)
  const arcade = mode === 'frenzy'
  const f = createFlight({
    mode,
    disc,
    skills: skillLevels(save),
    hole,
    aim: -7,
    angle: arcade ? 18 : 12,
    hyzer: arcade ? 4 : -8,
  })
  for (let tick = 0; !f.done && tick < 30 / DT; ++tick) {
    stepFlight(f, arcade && (tick === 15 || tick === 365) ? { ability: 'speed' } : {})
  }
  assert(f.done && !f.penalty)
  onThrow(save, {
    id: 'long-drive',
    mode,
    hole,
    discId: disc.id,
    practice: false,
    type: 'backhand',
    power: 1,
    timing: 0,
    scored: f.scored,
    distance: f.distance,
    penalty: f.penalty,
  })
  const feats = achievements(save).filter((a) => a.id.startsWith(mode + '-distance-'))
  assert(feats.length && feats.every((a) => a.progress >= a.target))
  return Math.floor(f.distance / 0.3048)
}

// Count only rotations whose UTC start falls within the calendar year.
// This is a configured supply ceiling. It does not forecast player earnings.
function gemSupply(year) {
  const awards = achievements(fresh())
  assert.equal(new Set(awards.map((a) => a.id)).size, awards.length)
  const once = awards.reduce((total, a) => total + a.gems, CAMPAIGN.length)
  const annual = { daily: 0, weekly: 0 }
  for (let t = Date.UTC(year, 0); t < Date.UTC(year + 1, 0); t += 86_400_000) {
    const rotation = challenges(t)
    for (const kind of Object.keys(annual)) {
      if (rotation[kind][0].startsAt !== t) continue
      annual[kind] += challengeBonus[kind].gems
      for (const course of rotation[kind]) annual[kind] += course.bonus.gems
    }
  }
  return { once, ...annual }
}

const rows = []
for (const error of [0.25, 0.7]) {
  for (const mode of ['realistic', 'frenzy']) {
    for (const i of PRESETS.keys()) {
      const result = run(mode, i, error)
      if (i) assert(result.perMinute > rows.at(-1).perMinute, mode + ' rewards per minute')
      rows.push(result)
    }
  }
}
console.table(rows)
console.log('Holes by weather:', Object.fromEntries(weather))
for (const storm of ['tornado', 'blizzard', 'hurricane']) assert(weather.has(storm))
console.log('Rotating challenge sample:', challengeSample())
console.log('Distance examples in feet:', {
  realistic: distanceFeats('realistic'),
  frenzy: distanceFeats('frenzy'),
})
console.log('Gem caps (one-time and 2027 rotations):', gemSupply(2027))
