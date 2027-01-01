import test from 'node:test'
import assert from 'node:assert/strict'
import { CAMPAIGN, PRESETS, WORLDS, challenges, makeRound } from '../src/courses.js'
import { addDisc, buyEgg, CATALOG } from '../src/discs.js'
import { fresh, load, persist } from '../src/save.js'
import {
  achievements,
  challengeBonus,
  claim,
  familiarity,
  onHole,
  onRound,
  onThrow,
  recordKey,
  syncAchievements,
  totals,
  unlocked,
} from '../src/progress.js'

function card(course = CAMPAIGN[0], preset = 0, mode = 'realistic', perHole = 0) {
  const round = makeRound(course, preset, mode)
  const scores = round.holes.map((h) => ({ strokes: h.par + perHole, penalties: 0 }))
  return { id: recordKey(round), round, scores }
}

function shot(s, id, extra = {}) {
  return {
    id,
    mode: s.mode,
    discId: s.equipped,
    type: 'backhand',
    power: 0.8,
    scored: false,
    distance: 40,
    timing: 0,
    penalty: 0,
    ...extra,
  }
}

function roundTrip(save, storage = new Map()) {
  storage.getItem = (key) => storage.get(key) ?? null
  storage.setItem = storage.set.bind(storage)
  assert.equal(persist(save, storage), true)
  return load(storage)
}

test('every preset and mode clears each campaign world, even with poor scores', () => {
  for (const mode of ['realistic', 'frenzy']) {
    for (const [preset, { multiplier, holes }] of PRESETS.entries()) {
      const save = fresh()
      for (const [i, c] of CAMPAIGN.entries()) {
        assert.ok(unlocked(save, c.world))
        assert.equal(unlocked(save, c.world + 1), false)
        const receipt = onRound(save, card(c, preset, mode, 2))
        assert.equal(receipt.stars, 1)
        assert.equal(receipt.cash, Math.round(c.reward * multiplier))
        assert.equal(receipt.gems, 1)
        assert.equal(totals(save).holes, holes * (i + 1))
        assert.equal(save.completed[c.id], true)
      }
      assert.equal(totals(save, mode).rounds, 25)
      assert.equal(save.gems, 25)
      assert.equal(Object.keys(save.records).length, 25)
      const awards = syncAchievements(save)
      assert.ok(awards.some((a) => a.id === 'campaign'))
      for (const world of WORLDS.keys()) assert.ok(awards.some((a) => a.id === 'clear' + world))
    }
  }
})

test('one campaign clear per identity across presets, separate records, bounded familiarity', () => {
  const s = fresh()
  const r = card()
  assert.equal(familiarity(s, r.round.id).name, 'Unfamiliar')
  const paid = onRound(s, r)
  assert.equal(paid.stars, 3)
  assert.equal(paid.gems, 1)
  assert.equal(paid.cash, 36)
  assert.equal(familiarity(s, r.round.id).xp, 3)
  assert.equal(
    onRound(s, { ...r, id: 'retry', scores: card(CAMPAIGN[0], 0, 'realistic', 1).scores }).stars,
    2,
  )
  assert.equal(s.records[recordKey(r.round)].delta, 0)
  assert.equal(s.gems, 1)
  const replay = card(CAMPAIGN[0], 3, 'frenzy', -1)
  for (let i = 0; i < 10; i++) {
    const receipt = onRound(s, { ...replay, id: 'master' + i })
    assert.equal(receipt.best, !i)
    assert.equal(receipt.gems, 0)
    assert.ok(familiarity(s, r.round.id).benefit <= 0.1)
  }
  assert.equal(Object.keys(s.records).length, 2)
  assert.equal(familiarity(s, r.round.id).benefit, 0.1)
  assert.equal(familiarity(s, r.round.id).name, 'Expert')
  assert.equal(familiarity(s, r.round.id).next, null)
  s.settings.familiarity = false
  assert.equal(familiarity(s, r.round.id).benefit, 0)
})

test('bad or incomplete scorecards, locked courses and replayed payouts cannot earn progress', () => {
  const s = fresh()
  const locked = card(CAMPAIGN[5])
  assert.equal(onRound(s, locked).cash, 0)
  for (const mutate of [
    (r) => r.scores.pop(),
    (r) => {
      r.scores[0].strokes = 0
    },
    (r) => {
      r.scores[0].penalties = -1
    },
    (r) => {
      r.round.seed++
    },
    (r) => {
      r.round.holes[0].seed++
    },
    (r) => {
      r.round.holes[2].par++
    },
    (r) => {
      r.round.preset = 3
    },
    (r) => {
      r.round.kind = 'practice'
    },
  ]) {
    const r = card()
    mutate(r)
    assert.equal(onRound(s, r).cash, 0)
  }
  assert.equal(s.cash, 100)
  assert.equal(s.gems, 0)
  assert.equal(totals(s).holes, 0)
  const r = card()
  r.round.reward = 9999
  assert.equal(onRound(s, r).cash, 36)
  const after = roundTrip(s)
  assert.equal(onRound(after, r).cash, 0)
  assert.equal(after.cash, s.cash)
  assert.equal(totals(after).holes, 3)
  assert.equal(after.familiarity[r.round.id], 3)
})

test('individual throws and holes survive checkpoints without double-counting at the finish', () => {
  let s = fresh()
  const { round, id, scores } = card()
  const primary = shot(s, 't0', { discId: 'pip', roundId: id, type: 'putt' })
  for (const [index, score] of scores.entries()) {
    for (let i = 0; i < score.strokes; i++) {
      const event = { ...primary, id: 't' + totals(s).throws, index, scored: i === score.strokes - 1 }
      assert.ok(onThrow(s, event).discXP > 0)
      assert.equal(onThrow(s, event), undefined)
    }
    const event = { id: 'h' + index, roundId: id, round, index, ...score }
    onHole(s, event)
    if (index === 0) s = roundTrip(s)
    onHole(s, event)
    assert.equal(totals(s).holes, index + 1)
  }
  const wrong = structuredClone(scores)
  wrong[0].strokes++
  assert.equal(onRound(s, { id, round, scores: wrong }).cash, 0)
  assert.equal(onRound(s, { id, round, scores }).cash, 36)
  onThrow(s, { ...primary, id: 'stale' })
  assert.equal(totals(s).holes, 3)
  assert.equal(totals(s).throws, round.par)
  assert.equal(totals(s).usage.pip, round.par)
  assert.equal(totals(s).accurate, round.par)
  assert.equal(totals(s, 'frenzy').throws, 0)
  assert.ok(syncAchievements(s).some((a) => a.id === 'putter'))
})

test('practice grants XP, no career records. Distances exclude penalties and separate modes at exact thresholds', () => {
  const s = fresh()
  const result = onThrow(s, shot(s, 'test', { practice: true, distance: 400 }))
  assert.ok(result.discXP > 0)
  assert.ok(s.skills.backhand > 0)
  assert.equal(totals(s).throws, 0)
  onThrow(s, shot(s, 'hazard', { distance: 600, penalty: 1 }))
  onThrow(s, shot(s, 'gate', { distance: 500, teleported: true }))
  assert.equal(totals(s).longest, 0)
  onThrow(s, shot(s, 'almost', { distance: 91.4399 }))
  const id = 'realistic-distance-300'
  assert.equal(
    syncAchievements(s).some((a) => a.id === id),
    false,
  )
  s.settings.units = 'm'
  assert.equal(
    syncAchievements(s).some((a) => a.id === id),
    false,
  )
  assert.equal(achievements(s).find((a) => a.id === id).target, 91.44)
  onThrow(s, shot(s, 'exact', { distance: 91.44 }))
  assert.ok(syncAchievements(s).some((a) => a.id === id))
  s.settings.units = 'ft'
  assert.equal(achievements(s).find((a) => a.id === id).progress, 300)
  assert.deepEqual(claim(s, id), { cash: 100, gems: 2, count: 1 })
  assert.equal(s.achievements['frenzy-distance-300'], undefined)
  onThrow(s, shot(s, 'boost', { mode: 'frenzy', distance: 304.8 }))
  assert.ok(syncAchievements(s).some((a) => a.id === 'frenzy-distance-1000'))
  assert.equal(totals(s, 'realistic').longest, 91.44)
  assert.equal(totals(s, 'frenzy').longest, 304.8)
  assert.ok(!achievements(s).some((a) => a.id === 'realistic-distance-1000'))
})

test('only valid, non-scoring landings qualify as parked and Realistic rejects cyborg throws', () => {
  const s = fresh()
  const disc = CATALOG.find((d) => d.cyborg)
  addDisc(s, disc.id)
  onThrow(s, shot(s, 'ineligible', { discId: disc.id, distance: 180 }))
  assert.equal(totals(s).throws, 0)
  onThrow(s, shot(s, 'practice', { practice: true, miss: 0.1 }))
  onThrow(s, shot(s, 'penalty', { penalty: 1, miss: 1.9 }))
  onThrow(s, shot(s, 'made', { scored: true, miss: 0 }))
  onThrow(s, shot(s, 'far', { miss: 2.01 }))
  assert.equal(totals(s).parked, 0)
  onThrow(s, shot(s, 'parked', { miss: 2 }))
  assert.equal(totals(s).parked, 1)
  assert.ok(syncAchievements(s).some((a) => a.id === 'parked'))
})

test('ace, birdie streak, penalty recovery and tied scores with cleaner cards', () => {
  const s = fresh()
  const r = card(CAMPAIGN[0], 0, 'realistic', -1)
  assert.equal(onRound(s, r).best, true)
  assert.equal(totals(s).bestStreak, 3)
  assert.ok(syncAchievements(s).some((a) => a.id === 'streak'))
  const replay = card()
  replay.scores[0].strokes = 1
  replay.scores[1] = { strokes: 3, penalties: 1 }
  replay.scores[2].strokes = 1
  assert.ok(onRound(s, { ...replay, id: 'penalty' }).best)
  const wins = syncAchievements(s).map((a) => a.id)
  assert.ok(wins.includes('recovery'))
  assert.equal(totals(s).aces, 2)
  assert.deepEqual(claim(s, 'aces1'), { count: 1, cash: 250, gems: 5 })
  replay.scores[1].penalties = 0
  assert.ok(onRound(s, { ...replay, id: 'tie' }).best)
  assert.equal(s.records[recordKey(replay.round)].penalties, 0)
  assert.equal(claim(s, 'aces1').count, 0)
})

test('achievement claims are one-time across reloads, including collection and training rewards', () => {
  const s = fresh()
  assert.equal(syncAchievements(s).length, 0)
  assert.equal(claim(s).count, 0)
  const ids = achievements(s).map((a) => a.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(buyEgg(s, 0, 0, 'starter'))
  s.training = { sessions: 1, best: 100 }
  assert.equal(syncAchievements(s).length, 3)
  assert.equal(syncAchievements(s).length, 0)
  assert.deepEqual(claim(s, 'drill'), { count: 1, cash: 10, gems: 0 })
  assert.deepEqual(claim(s), { count: 2, cash: 85, gems: 1 })
  const restored = roundTrip(s)
  assert.equal(claim(restored).count, 0)
  assert.equal(restored.cash, 145)
  assert.equal(restored.gems, 1)
  assert.ok(restored.achievements.discs1.claimedAt >= restored.achievements.discs1.completedAt)
  restored.achievements.discs1.claimedAt = null
  assert.equal(claim(restored).count, 0, 'ledger guards against replay of stale claim state')
})

test('daily and weekly bonuses, optional objectives and set payouts pay once across all brackets', (t) => {
  t.mock.method(Date, 'now', () => Date.UTC(2027, 2, 13))
  const storage = new Map()
  let s = fresh()
  for (const kind of ['daily', 'weekly']) {
    const set = challenges()[kind]
    for (const [i, course] of set.entries()) {
      const r = card(course, 0, 'realistic', 1)
      r.scores[0].penalties = 1
      const initial = onRound(s, r)
      const last = i === set.length - 1
      assert.equal(initial.objectiveMet, false)
      assert.equal(initial.bonusCash, course.bonus.cash + (last ? challengeBonus[kind].cash : 0))
      assert.equal(initial.gems, course.bonus.gems + (last ? challengeBonus[kind].gems : 0))
      s = roundTrip(s, storage)
      const better = onRound(s, card(course, 2, 'frenzy', -1))
      assert.equal(better.objectiveMet, true)
      assert.equal(better.bonusCash, challengeBonus[kind].objective)
      assert.equal(better.gems, 0)
      const repeat = onRound(s, card(course, 3, 'realistic', -1))
      assert.equal(repeat.bonusCash, 0)
      assert.equal(repeat.gems, 0)
      assert.ok(repeat.cash > 0)
      assert.equal(familiarity(s, course.id).xp, 0)
    }
  }
  assert.equal(Object.keys(s.completed).length, 0)
  assert.equal(unlocked(s, 1), false)
  const newIds = syncAchievements(s).map((a) => a.id)
  assert.ok(newIds.includes('dailySet') && newIds.includes('weeklySet'))
})

test('expired and clock-rolled-back challenges only earn round pay', (t) => {
  let now = Date.UTC(2027, 0, 4)
  t.mock.method(Date, 'now', () => now)
  const old = challenges().daily
  const s = fresh()
  now += 86400000
  const expired = onRound(s, card(old[0]))
  assert.ok(expired.cash > 0 && expired.expired)
  assert.equal(expired.gems, 0)
  assert.equal(onRound(s, card(challenges().daily[0])).gems, 1)
  now -= 86400000
  const backward = onRound(s, card(old[1]))
  assert.ok(backward.expired)
  assert.equal(backward.gems, 0)
})
