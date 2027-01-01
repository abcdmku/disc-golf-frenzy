// These two pure rules are shared by the local scorecards and the tournament host.
export function compareScores(a, b) {
  return (
    a.delta - b.delta ||
    a.strokes - b.strokes ||
    a.penalties - b.penalties ||
    b.birdies + b.eagles - a.birdies - a.eagles ||
    a.time - b.time
  )
}

const prizes = {
  daily: [
    [1, 500, 15],
    [3, 350, 10],
    [10, 200, 6],
    [25, 100, 3],
    [100, 50, 1],
  ],
  weekly: [
    [1, 2500, 50],
    [3, 1500, 30],
    [10, 900, 20],
    [25, 500, 10],
    [100, 250, 5],
  ],
}

export function prizeBands(kind, players = 400) {
  const cutoff = players < 8 ? 0 : Math.floor(players / 4)
  const bands = []
  let from = 1
  for (const [limit, cash, gems] of prizes[kind]) {
    if (from > cutoff) break
    bands.push({ from, to: Math.min(limit, cutoff), cash, gems })
    from = limit + 1
  }
  return bands
}

// Host-only code below. The static build uses neither a database nor a ranked
// client. The host supplies its own clock, authoritative roster and ruleset.
export const REVIEW_MS = 5 * 60 * 1000
const modes = ['realistic', 'frenzy']
const limits = {
  aim: [-180, 180],
  power: [0.05, 1],
  angle: [-5, 36],
  nose: [-10, 10],
  hyzer: [-45, 45],
  timing: [-1, 1],
  // Optional for a neutral release made with the timing meter.
  spinFactor: [0.65, 1.35, 1],
  launchWobble: [0, 1, 0],
}

function check(ok, message) {
  if (!ok) throw new Error(message)
}

function fields(obj, allowed) {
  check(
    obj &&
      typeof obj === 'object' &&
      !Array.isArray(obj) &&
      Object.keys(obj).every((k) => allowed.includes(k)),
    'Malformed replay',
  )
}

function replayShot(engine, shot, args, roster) {
  fields(shot, [...Object.keys(limits), 'type', 'discId', 'inputs', 'penalty', 'reset', 'end'])
  const release = {}
  for (const [key, [min, max, fallback]] of Object.entries(limits)) {
    const value = Object.hasOwn(shot, key) ? shot[key] : fallback
    check(Number.isFinite(value) && value >= min && value <= max, 'Invalid release')
    release[key] = value
  }
  const { type, inputs, end } = shot
  check(['putt', 'approach', 'forehand', 'backhand'].includes(type), 'Unknown throw')
  const disc = roster.find((d) => d.id === shot.discId)
  check(disc && (args.mode === 'frenzy' || !disc.cyborg), 'Ineligible disc')
  const maxTicks = Math.ceil(60 / engine.DT)
  check(
    Array.isArray(inputs) && inputs.length <= maxTicks && (!inputs.length || args.mode === 'frenzy'),
    'Illegal mid-flight inputs',
  )
  const f = engine.createFlight({ ...args, disc, type, ...release })
  let cursor = 0
  let steer = 0
  let tick = 0
  while (!f.done && tick < maxTicks) {
    let ability
    if (inputs[cursor]?.tick === tick) {
      const change = inputs[cursor++]
      fields(change, ['tick', 'steer', 'ability'])
      if (change.steer !== undefined) {
        check(Number.isFinite(change.steer) && Math.abs(change.steer) <= 1, 'Invalid steering')
        steer = change.steer
      }
      ability = change.ability
      if (ability !== undefined) {
        check(
          ['speed', 'glide', 'turn', 'wind'].includes(ability) && engine.canActivate(f, ability),
          'Ability unavailable',
        )
      }
    }
    engine.stepFlight(f, { steer, ability })
    tick++
  }
  check(f.done && cursor === inputs.length, 'Invalid flight timeline')
  fields(end, ['x', 'y', 'z'])
  check(
    ['x', 'y', 'z'].every((k) => Number.isFinite(end[k]) && Math.abs(end[k] - f.pos[k]) <= 0.001),
    'Flight mismatch',
  )
  check(
    shot.penalty === f.penalty &&
      typeof shot.reset === 'boolean' &&
      !(shot.reset && (f.scored || f.penalty)),
    'Invalid penalty',
  )
  return { flight: f, ticks: tick }
}

function rescore(engine, round, ticket, holes, time) {
  check(Array.isArray(holes) && holes.length === round.holes.length, 'Incomplete course')
  let strokes = 0,
    penalties = 0,
    birdies = 0,
    eagles = 0,
    ticks = 0
  for (const [i, hole] of round.holes.entries()) {
    const shots = holes[i]
    check(Array.isArray(shots) && shots.length > 0 && shots.length <= 100, 'Invalid stroke count')
    let count = 0
    let lie = hole.tee
    for (const [j, shot] of shots.entries()) {
      const result = replayShot(
        engine,
        shot,
        {
          hole,
          lie,
          mode: round.mode,
          skills: ticket.skills,
          seed: (hole.seed + count) >>> 0,
          familiarity: 0,
        },
        ticket.discs,
      )
      const f = result.flight
      check(f.scored === (j === shots.length - 1), 'Hole completion mismatch')
      ticks += result.ticks
      const penalty = f.penalty + Number(shot.reset)
      penalties += penalty
      count += 1 + penalty
      if (!shot.reset) lie = f.lie
    }
    strokes += count
    if (count === hole.par - 1) birdies++
    if (count === hole.par - 2) eagles++
  }
  check(Math.floor(ticks * engine.DT * 1000) <= time - ticket.issuedAt, 'Impossible finish time')
  return {
    ...ticket.header,
    kind: round.kind,
    strokes,
    par: round.par,
    delta: strokes - round.par,
    penalties,
    birdies,
    eagles,
    time,
    holes: holes.length,
  }
}

function rank(scores, kind) {
  // SQLite returns tied millisecond timestamps in acceptance order.
  const best = new Map()
  for (const score of scores.sort(compareScores)) {
    if (!best.has(score.accountId)) best.set(score.accountId, score)
  }
  const bands = prizeBands(kind, best.size)
  return [...best.values()].map((score, index) => {
    const rank = index + 1
    const { cash = 0, gems = 0 } = bands.find((b) => rank <= b.to) ?? {}
    return { ...score, rank, players: best.size, cash, gems }
  })
}

// Pass a SQLite DatabaseSync connection. One database may host many challenges.
// Only submit() needs the game engine. Archived results are immutable.
export class Tournament {
  constructor(db, definition, engine, now = Date.now) {
    check(['daily', 'weekly'].includes(definition.kind) && definition.rotation, 'Invalid challenge')
    this.db = db
    this.def = definition
    this.engine = engine
    this.now = now
    this.key = JSON.stringify([definition.kind, definition.id, definition.rotation])
    db.exec(`
      CREATE TABLE IF NOT EXISTS ranked_attempts(
        id TEXT PRIMARY KEY, event TEXT NOT NULL, ticket TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS ranked_scores(
        attempt TEXT UNIQUE NOT NULL, event TEXT NOT NULL, score TEXT NOT NULL,
        replay TEXT NOT NULL, removal TEXT
      );
      CREATE INDEX IF NOT EXISTS ranked_event ON ranked_scores(event);
      CREATE TABLE IF NOT EXISTS ranked_archives(
        event TEXT PRIMARY KEY, finalized INTEGER NOT NULL, results TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS ranked_prizes(
        event TEXT NOT NULL, account TEXT NOT NULL, attempt TEXT NOT NULL,
        cash INTEGER NOT NULL, gems INTEGER NOT NULL, claimed INTEGER,
        PRIMARY KEY(account, event)
      );
    `)
  }

  active(time) {
    check(time >= this.def.startsAt && time < this.def.endsAt, 'Rotation closed')
  }

  // Server call after authentication. All fields come from trusted account state.
  issue({ accountId, mode, preset, skills, discs }) {
    const issuedAt = this.now()
    this.active(issuedAt)
    check(typeof accountId === 'string' && accountId.length > 0, 'Missing account')
    check(
      modes.includes(mode) && Number.isInteger(preset) && preset >= 0 && preset < 4,
      'Invalid bracket',
    )
    const { id: challengeId, rotation, seed } = this.def
    const header = {
      accountId,
      attemptId: crypto.randomUUID(),
      challengeId,
      rotation,
      seed,
      mode,
      preset,
    }
    this.db
      .prepare('INSERT INTO ranked_attempts VALUES (?, ?, ?)')
      .run(header.attemptId, this.key, JSON.stringify({ header, issuedAt, skills, discs }))
    return header
  }

  // The host resolves accountId from the session. Only the log comes from a client.
  submit(accountId, log) {
    const time = this.now()
    this.active(time)
    check(typeof log?.attemptId === 'string', 'Missing attempt')
    const row = this.db
      .prepare(
        `
      SELECT ticket, score FROM ranked_attempts a LEFT JOIN ranked_scores s ON s.attempt=a.id
      WHERE a.id=? AND a.event=?`,
      )
      .get(log.attemptId, this.key)
    check(row && !row.score, 'Unknown or duplicate attempt')
    const ticket = JSON.parse(row.ticket)
    fields(log, [...Object.keys(ticket.header), 'holes'])
    check(
      accountId === ticket.header.accountId &&
        ticket.header.seed === this.def.seed &&
        Object.entries(ticket.header).every(([k, v]) => v === log[k]),
      'Ticket mismatch',
    )
    const round = this.engine.makeRound(this.def, log.preset, log.mode)
    const score = rescore(this.engine, round, ticket, log.holes, time)
    // Unique constraint and the archive guard apply even across processes.
    const inserted = this.db
      .prepare(
        `
      INSERT OR IGNORE INTO ranked_scores(attempt, event, score, replay)
      SELECT ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM ranked_archives WHERE event=?)`,
      )
      .run(log.attemptId, this.key, JSON.stringify(score), JSON.stringify(log.holes), this.key)
    check(inserted.changes === 1, 'Duplicate or finalized attempt')
    return score
  }

  disqualify(attemptId, reviewer, reason) {
    check(reviewer && reason, 'Review details required')
    return (
      this.db
        .prepare(
          `
      UPDATE ranked_scores SET removal=? WHERE attempt=? AND event=? AND removal IS NULL
      AND NOT EXISTS (SELECT 1 FROM ranked_archives WHERE event=?)`,
        )
        .run(JSON.stringify({ reviewer, reason, time: this.now() }), attemptId, this.key, this.key)
        .changes === 1
    )
  }

  standings() {
    const archive = this.db.prepare('SELECT results FROM ranked_archives WHERE event=?').get(this.key)
    if (archive) return JSON.parse(archive.results)
    const scores = this.db
      .prepare(
        `
      SELECT score FROM ranked_scores WHERE event=? AND removal IS NULL ORDER BY rowid`,
      )
      .all(this.key)
      .map((row) => JSON.parse(row.score))
    const brackets = Map.groupBy(scores, (s) => s.mode + s.preset)
    return [...brackets.values()].flatMap((group) => rank(group, this.def.kind))
  }

  // Finalize every bracket together. Re-running after a crash returns the archive.
  finalize() {
    const time = this.now()
    check(time >= this.def.endsAt + REVIEW_MS, 'Review period still open')
    this.db.exec('BEGIN IMMEDIATE')
    try {
      const results = this.standings()
      const saved = this.db
        .prepare('INSERT OR IGNORE INTO ranked_archives VALUES (?, ?, ?)')
        .run(this.key, time, JSON.stringify(results))
      if (saved.changes) {
        const insert = this.db.prepare(
          'INSERT OR IGNORE INTO ranked_prizes VALUES (?, ?, ?, ?, ?, NULL)',
        )
        for (const s of [...results].sort((a, b) => b.gems - a.gems || b.cash - a.cash)) {
          if (s.cash || s.gems) insert.run(this.key, s.accountId, s.attemptId, s.cash, s.gems)
        }
      }
      this.db.exec('COMMIT')
      return results
    } catch (err) {
      this.db.exec('ROLLBACK')
      throw err
    }
  }

  // Claimed prize rows are the host's permanent placement ledger. They have no
  // effect on local saves. A second device gets no second credit.
  claim(accountId) {
    return this.db
      .prepare(
        `
      UPDATE ranked_prizes SET claimed=? WHERE event=? AND account=? AND claimed IS NULL
      RETURNING event, account, attempt, cash, gems, claimed`,
      )
      .get(this.now(), this.key, accountId)
  }
}

export function prizeInbox(db, accountId) {
  return db.prepare('SELECT * FROM ranked_prizes WHERE account=? ORDER BY rowid DESC').all(accountId)
}

// A profile contains one result per finalized bracket. The inbox is the source
// of truth for the cross-bracket cap, so one podium never grants two credits.
export function tournamentProfile(db, accountId) {
  const history = db
    .prepare(
      `
    SELECT a.finalized, entry.value AS score
    FROM ranked_archives a, json_each(a.results) entry
    WHERE json_extract(entry.value, '$.accountId')=?
    ORDER BY a.finalized DESC`,
    )
    .all(accountId)
  const inbox = new Map(prizeInbox(db, accountId).map((row) => [row.attempt, row]))
  const bestRanks = {}
  const earned = { cash: 0, gems: 0 }
  const results = history.map((row) => {
    const score = JSON.parse(row.score)
    const key = score.mode + ':' + score.preset
    bestRanks[key] = Math.min(bestRanks[key] ?? Infinity, score.rank)
    const { cash = 0, gems = 0, claimed = null } = inbox.get(score.attemptId) ?? {}
    if (claimed !== null) {
      earned.cash += cash
      earned.gems += gems
    }
    return { ...score, finalized: row.finalized, cash, gems, claimed }
  })
  return {
    results,
    earned,
    bestRanks,
    entries: results.length,
    wins: results.filter((r) => r.rank === 1).length,
    podiums: results.filter((r) => r.rank <= 3).length,
    weeklyFinishes: new Set(results.filter((r) => r.kind === 'weekly').map((r) => r.challengeId)).size,
    topTenBothModes: modes.every((m) => results.some((r) => r.mode === m && r.rank <= 10)),
  }
}
