import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { Worker } from 'node:worker_threads'
import { once } from 'node:events'
import { randomUUID } from 'node:crypto'
import { unlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { challenges, makeRound } from '../src/courses.js'
import * as physics from '../src/physics.js'
import {
  Tournament,
  compareScores,
  prizeBands,
  prizeInbox,
  tournamentProfile,
  REVIEW_MS,
} from '../src/tournament.js'

const engine = { ...physics, makeRound }
const rotation = challenges(Date.parse('2027-01-01T12:00:00Z'))
const daily = rotation.daily[2]
const disc = { id: 'daisy', speed: 3, glide: 4, turn: -1, fade: 1, weight: 168, level: 1 }
const player = { accountId: 'beck', skills: {}, discs: [disc, { ...disc, id: 'bot', cyborg: true }] }

// A client signs up for one ticket and plays the actual seeded course using
// the in-game recommendations. Send only controls, endpoints and penalties.
function play(header, def, resetFirst = false, gesture = {}) {
  const { mode, preset } = header
  const round = makeRound(def, preset, mode)
  const holes = round.holes.map((hole, i) => {
    const shots = []
    let lie = hole.tee,
      count = 0
    while (count < 50) {
      const distance = Math.hypot(hole.basket.x - lie.x, hole.basket.z - lie.z)
      const type = distance <= 15 ? 'putt' : distance <= 35 ? 'approach' : 'backhand'
      const args = { hole, mode, lie, type, disc, seed: (hole.seed + count) >>> 0 }
      const release = { ...physics.suggest(args), ...gesture }
      release.aim = ((release.aim + 540) % 360) - 180
      const f = physics.createFlight({ ...args, ...release })
      const inputs = mode === 'frenzy' && !count ? [{ tick: 14, ability: 'speed' }] : []
      while (!f.done) physics.stepFlight(f, f.tick === 14 ? inputs[0] : undefined)
      const reset = resetFirst && i === 0 && count === 0
      shots.push({
        ...release,
        type,
        discId: disc.id,
        timing: 0,
        inputs,
        end: f.pos,
        penalty: f.penalty,
        reset,
      })
      count += 1 + f.penalty + Number(reset)
      if (f.scored) return shots
      if (!reset) lie = f.lie
    }
    assert.fail('Could not finish generated hole')
  })
  return { ...header, holes }
}

function setup(t, def = daily, filename = ':memory:') {
  const db = new DatabaseSync(filename)
  t.after(() => db.close())
  const clock = { now: def.startsAt }
  const host = new Tournament(db, def, engine, () => clock.now)
  function attempt(accountId = player.accountId, mode = 'realistic', preset = 0, reset = false) {
    const header = host.issue({ ...player, accountId, mode, preset })
    const log = play(header, def, reset)
    clock.now += 180_000
    return log
  }
  return { clock, db, host, attempt }
}

test('scoring tie breaks use the published rule order', () => {
  const score = { delta: -1, strokes: 9, penalties: 1, birdies: 2, eagles: 1, time: 10 }
  for (const better of [
    { delta: -2, strokes: 15 },
    { strokes: 8, penalties: 4 },
    { penalties: 0, birdies: 0 },
    { birdies: 3, time: 11 },
    { eagles: 2, time: 11 },
    { time: 9 },
  ])
    assert.ok(compareScores({ ...score, ...better }, score) < 0)
  assert.equal(compareScores(score, { ...score, birdies: 1, eagles: 2 }), 0)
})

test('prizes scale by distinct entrants and never exceed 100 places', () => {
  assert.deepEqual(prizeBands('daily', 7), [])
  assert.deepEqual(prizeBands('daily', 8), [
    { from: 1, to: 1, cash: 500, gems: 15 },
    { from: 2, to: 2, cash: 350, gems: 10 },
  ])
  assert.equal(prizeBands('weekly', 43).at(-1).to, 10)
  assert.equal(prizeBands('weekly', 2000).at(-1).to, 100)
  assert.deepEqual(prizeBands('weekly')[0], { from: 1, to: 1, cash: 2500, gems: 50 })
})

test('host rejects altered input, forged identity, clock, disc, trajectory and penalty data', (t) => {
  const { host, clock, attempt } = setup(t)
  const log = attempt()
  assert.throws(() => host.submit('other', log), /Ticket/)
  for (const edit of [
    (l) => l.seed++,
    (l) => l.preset++,
    (l) => (l.rotation = '2027-01-02'),
    (l) => (l.mode = 'frenzy'),
    (l) => (l.time = 0),
    (l) => l.holes.pop(),
    (l) => l.holes[0].pop(),
    (l) => l.holes[0][0].end.x++,
    (l) => l.holes[0][0].inputs.push({ tick: 20, steer: 1 }),
    (l) => (l.holes[0][0].discId = 'bot'),
    (l) => (l.holes[0][0].discId = 'missing'),
    (l) => l.holes[0][0].penalty++,
    (l) => (l.holes[0][0].power = Infinity),
  ]) {
    const altered = structuredClone(log)
    edit(altered)
    assert.throws(() => host.submit(log.accountId, altered))
  }
  clock.now = daily.startsAt + 1
  assert.throws(() => host.submit(log.accountId, log), /time/)
  clock.now = daily.endsAt - 1
  assert.equal(host.submit(log.accountId, log).holes, 3)
  assert.throws(() => host.submit(log.accountId, log), /duplicate/)
  clock.now++
  assert.throws(() => host.submit(log.accountId, log), /closed/)
  assert.throws(() => attempt(), /closed/)
})

test('Frenzy validates ability windows, cooldowns and order against the live simulation', (t) => {
  const { host, attempt } = setup(t)
  const log = attempt('storm', 'frenzy')
  for (const input of [
    { tick: 15, ability: 'speed' },
    { tick: 20, ability: 'fake' },
    { tick: 12, steer: -1 },
    { tick: 15, steer: -2 },
    { tick: 9000, steer: 1 },
  ]) {
    const altered = structuredClone(log)
    altered.holes[0][0].inputs.push(input)
    assert.throws(() => host.submit('storm', altered))
  }
  assert.equal(host.submit('storm', log).mode, 'frenzy')
})

test('recorded wrist speed and off-axis wobble participate in the server replay', (t) => {
  const { host, clock } = setup(t)
  const header = host.issue({ ...player, mode: 'realistic', preset: 0 })
  const log = play(header, daily, false, { spinFactor: 1.16, launchWobble: 0.18 })
  clock.now += 180_000
  for (const invalid of [
    { spinFactor: 1.36 },
    { spinFactor: 0.64 },
    { spinFactor: null },
    { launchWobble: -0.01 },
    { launchWobble: 1.01 },
    { launchWobble: NaN },
  ]) {
    const altered = structuredClone(log)
    Object.assign(altered.holes[0][0], invalid)
    assert.throws(() => host.submit(player.accountId, altered), /Invalid release/)
  }
  for (const key of ['spinFactor', 'launchWobble']) {
    const altered = structuredClone(log)
    delete altered.holes[0][0][key]
    assert.throws(() => host.submit(player.accountId, altered), /Flight mismatch/)
  }
  assert.equal(host.submit(player.accountId, log).holes, 3)
})

test('best complete attempt per bracket, adjudication and reset penalties', (t) => {
  const { host, clock, db, attempt } = setup(t, rotation.weekly[0])
  const a = host.submit('a', attempt('a', 'realistic', 0, true))
  const b = host.submit('a', attempt('a'))
  assert.equal(a.penalties, b.penalties + 1)
  assert.equal(host.standings()[0].attemptId, b.attemptId)
  assert.ok(host.disqualify(b.attemptId, 'referee', 'Appeal pending'))
  assert.equal(host.standings()[0].attemptId, a.attemptId)
  host.submit('a', attempt('a', 'frenzy'))
  host.submit('a', attempt('a', 'realistic', 1))
  assert.deepEqual(
    host.standings().map((s) => [s.mode, s.holes, s.players]),
    [
      ['realistic', 3, 1],
      ['frenzy', 3, 1],
      ['realistic', 5, 1],
    ],
  )
  clock.now = rotation.weekly[0].endsAt + REVIEW_MS
  host.finalize()
  assert.equal(host.claim('a'), undefined)
  assert.equal(tournamentProfile(db, 'a').weeklyFinishes, 1)
  assert.ok(!host.disqualify(a.attemptId, 'referee', 'Too late'))
})

test('finalization is atomic, idempotent and pays only the highest bracket once', (t) => {
  const { host, db, clock, attempt } = setup(t)
  for (const mode of ['realistic', 'frenzy']) {
    const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
    if (mode === 'frenzy') ids.splice(0, 2, 'b', 'a')
    for (const id of ids) host.submit(id, attempt(id, mode))
  }
  assert.equal(host.claim('b'), undefined)
  clock.now = daily.endsAt + REVIEW_MS - 1
  assert.throws(() => host.finalize(), /Review/)
  clock.now++
  db.exec("CREATE TRIGGER failure BEFORE INSERT ON ranked_prizes BEGIN SELECT RAISE(ABORT,'fault'); END")
  assert.throws(() => host.finalize(), /fault/)
  assert.equal(db.prepare('SELECT count(*) AS n FROM ranked_archives').get().n, 0)
  db.exec('DROP TRIGGER failure')
  const results = host.finalize()
  const restarted = new Tournament(db, daily, engine, () => clock.now)
  assert.deepEqual(restarted.finalize(), results)
  assert.equal(prizeInbox(db, 'b').length, 1)
  assert.equal(restarted.claim('b').cash, 500)
  assert.equal(host.claim('b'), undefined)
  assert.equal(host.claim('a').gems, 15)
  assert.equal(host.claim('c'), undefined)
  assert.equal(prizeInbox(db, 'b')[0].claimed, clock.now)
  const profile = tournamentProfile(db, 'b')
  assert.equal(profile.entries, 2)
  assert.equal(profile.podiums, 2)
  assert.equal(profile.wins, 1)
  assert.equal(profile.topTenBothModes, true)
  assert.deepEqual(profile.bestRanks, { 'realistic:0': 2, 'frenzy:0': 1 })
  assert.deepEqual(profile.earned, { cash: 500, gems: 15 })
  assert.equal(profile.results.filter((r) => r.cash > 0).length, 1)
})

test('independent SQLite connections cannot both accept the same replay', async (t) => {
  const filename = join(tmpdir(), randomUUID() + '.sqlite')
  const { clock, db, attempt } = setup(t, daily, filename)
  t.after(() => unlinkSync(filename))
  const log = attempt()
  const modulePath = (name) => fileURLToPath(new URL('../src/' + name + '.js', import.meta.url))
  const workerData = {
    filename,
    daily,
    log,
    time: clock.now,
    host: modulePath('tournament'),
    courses: modulePath('courses'),
    physics: modulePath('physics'),
  }
  async function submit() {
    const worker = new Worker(
      `
      const { workerData: d, parentPort } = require('node:worker_threads')
      const db = new (require('node:sqlite').DatabaseSync)(d.filename)
      db.exec('PRAGMA busy_timeout=5000')
      const engine = { ...require(d.physics), makeRound: require(d.courses).makeRound }
      const host = new (require(d.host).Tournament)(db, d.daily, engine, () => d.time)
      try {
        host.submit(d.log.accountId, d.log)
        parentPort.postMessage('accepted')
      } catch (err) {
        parentPort.postMessage(err.message.toLowerCase())
      } finally {
        db.close()
      }
    `,
      { workerData, eval: true },
    )
    const [[status]] = await Promise.all([once(worker, 'message'), once(worker, 'exit')])
    return status
  }
  const statuses = await Promise.all([submit(), submit()])
  assert.equal(statuses.filter((s) => s === 'accepted').length, 1)
  assert.equal(statuses.filter((s) => s.includes('duplicate')).length, 1)
  assert.equal(db.prepare('SELECT count(*) AS n FROM ranked_scores').get().n, 1)
})
