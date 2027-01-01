// Run with node tools/balance.js. Use real input defaults and scoring, with
// independent profiles so later difficulties never inherit an easier clear.
import assert from 'node:assert/strict'
import { CAMPAIGN, PRESETS, WORLDS, challenges, fairwayX, makeRound, terrain } from '../src/courses.js'
import { addDisc, buyEgg, skillLevels, stats, train } from '../src/discs.js'
import { createFlight, DT, preview, stepFlight, suggest, windAt } from '../src/physics.js'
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
import { meterRelease } from '../src/throw.js'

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

function throwDisc(shot, label, abilities = {}) {
  const flight = createFlight(shot)
  for (let tick = 0; !flight.done && tick < 30 / DT; ++tick) {
    stepFlight(flight, { ability: abilities[tick] })
  }
  assert(flight.done, label + ' stalled flight')
  assert(flight.time < 22, label + ' forced recovery')
  const { lie, distance, time } = flight
  assert([distance, time, lie.x, lie.y, lie.z].every(Number.isFinite), label)
  return flight
}

// Read the fairway before a drive and play a short approach back to it
// after losing a stroke or hitting an obstacle. Every throw still counts.
function planShot(options, recover) {
  const { hole, lie, type } = options
  if (type === 'putt') return suggest(options)
  if (recover && lie.z < hole.distance) {
    // Try a forward layup first. If still blocked, step out to the side
    // or go backwards to escape the tree line.
    const z = Math.min(hole.distance, lie.z + [18, 0, -8][(recover - 1) % 3])
    const x = fairwayX(hole, z)
    const basket = { x, z, y: terrain(hole, x, z) }
    return suggest({ ...options, hole: { ...hole, basket } })
  }
  const shot = suggest(options)
  // Compare only the partial preview visible during setup, without gusts. An
  // unobstructed line close to the centre of the fairway is worth a detour.
  let best = Infinity
  const start = shot.aim
  for (const offset of [0, -6, 6, -12, 12]) {
    const aim = start + offset
    const end = preview({ ...options, ...shot, aim }).at(-1)
    const loss = distance(end, hole.basket) + Math.abs(end.x - fairwayX(hole, end.z))
    if (loss < best) {
      best = loss
      shot.aim = aim
    }
  }
  return shot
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
  let recover = 0
  for (let attempt = 0; attempt < 20; ++attempt) {
    const remaining = distance(lie, hole.basket)
    const type = remaining <= 15 ? 'putt' : remaining <= 35 || recover ? 'approach' : 'backhand'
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
    const shot = { ...options, ...planShot(options, recover), ...meterRelease(release()) }
    const flight = throwDisc(shot, label)
    const { scored, penalty, distance: carry, time, outcome } = flight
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
      miss: distance(flight.pos, hole.basket),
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
    recover = penalty || distance(lie, flight.lie) < 5 ? recover + 1 : 0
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

// Replay the same putt with different release windows. Keep the angle,
// terrain, wind and direction of the timing error fixed across comparisons.
function puttingSample() {
  const save = fresh()
  const disc = stats(save)
  const skills = skillLevels(save)
  const rows = [3, 7, 12].map((metres) => ({ metres, lies: 0, centered: 0, narrow: 0, wide: 0 }))
  for (const mode of ['realistic', 'frenzy']) {
    for (const course of CAMPAIGN) {
      for (const hole of makeRound(course, 3, mode).holes) {
        const draw = releases(hole.seed, 1)
        const bearing = draw() * Math.PI
        const error = draw()
        for (const row of rows) {
          const x = hole.basket.x - Math.sin(bearing) * row.metres
          const z = hole.basket.z - Math.cos(bearing) * row.metres
          const lie = { x, z, y: terrain(hole, x, z) }
          if (Math.abs(x) > hole.width / 2 || hole.hazards.some((h) => distance(lie, h) < h.r)) continue
          if (hole.trees.some((t) => distance(lie, t) < t.r + 0.11)) continue
          const options = { hole, mode, lie, disc, skills, type: 'putt' }
          const shot = { ...options, ...suggest(options) }
          const label = [mode, course.id, hole.index + 1, row.metres + 'm'].join('/')
          row.lies++
          for (const [key, window] of Object.entries({ centered: 0, narrow: 0.25, wide: 0.7 })) {
            const release = meterRelease(error * window)
            if (throwDisc({ ...shot, ...release }, label).scored) row[key]++
          }
        }
      }
    }
  }
  const [short, mid, long] = rows
  assert(
    rows.every((row) => row.lies > 0 && row.centered > row.lies * 0.8),
    'centered putts',
  )
  assert(short.wide > short.lies * 0.95, 'short putts')
  assert(long.wide / long.lies < mid.wide / mid.lies, 'putting range')
  assert(long.narrow > long.wide, 'release accuracy')
  return rows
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
  const arcade = mode === 'frenzy'
  const hole = arcade
    ? makeRound(CAMPAIGN.at(-2), 3, mode).holes.at(-1)
    : makeRound(CAMPAIGN.at(-1), 3, mode).holes[3]
  const shot = {
    mode,
    disc,
    skills: skillLevels(save),
    hole,
    aim: arcade ? -3 : 0,
    angle: arcade ? 10 : 8,
    hyzer: arcade ? 18 : -18,
    nose: arcade ? 0 : -2,
  }
  const abilities = { 30: 'speed', 360: 'speed', 660: 'glide' }
  const f = throwDisc(shot, 'long-drive/' + mode, arcade ? abilities : {})
  assert(!f.penalty)
  if (arcade)
    assert.deepEqual(
      f.events.slice(0, 3).map((e) => e.type),
      Object.values(abilities),
    )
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
      const narrow = rows.find((r) => r.mode === mode && r.preset === result.preset)
      if (narrow) assert(narrow.delta < result.delta, mode + '/' + result.preset + ' release accuracy')
      rows.push(result)
    }
  }
}
console.table(rows)
console.log('Holes by weather:', Object.fromEntries(weather))
for (const storm of ['tornado', 'blizzard', 'hurricane']) assert(weather.has(storm))
console.log('Rotating challenge sample:', challengeSample())
console.log('Championship putts made across both modes:')
console.table(puttingSample())
console.log('Distance examples in feet:', {
  realistic: distanceFeats('realistic'),
  frenzy: distanceFeats('frenzy'),
})
console.log('Gem caps (one-time and 2027 rotations):', gemSupply(2027))
