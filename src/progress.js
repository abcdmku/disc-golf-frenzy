import { CAMPAIGN, PRESETS, WORLDS, challenges, makeRound } from './courses.js'
import { awardXP, CATALOG, skillLevels } from './discs.js'
import { transact } from './save.js'
import { compareScores } from './tournament.js'

// All progress events mutate the same save as the corresponding checkpoint.
// The caller persists both together, including any new ledger entries.
const MODES = ['realistic', 'frenzy']
const M_PER_FOOT = 0.3048
const MAX_ASSIST = 0.1
export const challengeBonus = {
  daily: { objective: 35, cash: 100, gems: 2 },
  weekly: { objective: 75, cash: 300, gems: 5 },
}
const familiarityRanks = [
  { name: 'Unfamiliar', xp: 0 },
  { name: 'Recognizing', xp: 3 },
  { name: 'Comfortable', xp: 9 },
  { name: 'Experienced', xp: 18 },
  { name: 'Expert', xp: 36 },
]
// Each rung is [threshold, Dollars, Gems]. Distance thresholds use whole feet.
const milestoneLadders = {
  holes: [
    [1, 10, 0],
    [10, 30, 0],
    [50, 75, 1],
    [100, 150, 2],
    [500, 500, 5],
  ],
  birdies: [
    [1, 20, 0],
    [5, 40, 1],
    [25, 100, 2],
    [100, 250, 4],
  ],
  aces: [
    [1, 250, 5],
    [5, 350, 6],
    [10, 500, 8],
  ],
  throws: [
    [10, 15, 0],
    [100, 75, 1],
    [1000, 300, 3],
  ],
  discs: [
    [1, 10, 0],
    [10, 75, 2],
    [50, 550, 5],
  ],
  discLevel: [
    [5, 25, 1],
    [10, 50, 1],
    [25, 100, 2],
    [50, 400, 5],
  ],
  distance: [
    [100, 15, 0],
    [200, 30, 1],
    [300, 100, 2],
    [400, 125, 3],
    [500, 150, 3],
    [600, 200, 4],
    [750, 250, 5],
    [1000, 500, 8],
  ],
}

function birdieStreak(deltas) {
  let longest = 0
  let current = 0
  for (const d of deltas) {
    current = d === -1 ? current + 1 : 0
    longest = Math.max(longest, current)
  }
  return longest
}

export function unlocked(save, world) {
  return (
    Number.isInteger(world) &&
    Boolean(WORLDS[world]) &&
    CAMPAIGN.every((c) => c.world >= world || save.completed[c.id])
  )
}

export function familiarity(save, courseId) {
  const campaign = CAMPAIGN.some((c) => c.id === courseId)
  const earned = save.familiarity[courseId]
  const xp = campaign && earned > 0 ? Math.min(earned, familiarityRanks.at(-1).xp) : 0
  const rank = familiarityRanks.findLastIndex((r) => r.xp <= xp)
  return {
    name: familiarityRanks[rank].name,
    xp,
    next: familiarityRanks[rank + 1]?.xp ?? null,
    benefit: save.settings.familiarity ? MAX_ASSIST * (rank / (familiarityRanks.length - 1)) : 0,
  }
}

export function recordKey({ id, mode, preset }) {
  return `${id}:${mode}:${preset}`
}

function emptyTotals() {
  return {
    holes: 0,
    rounds: 0,
    throws: 0,
    aces: 0,
    birdies: 0,
    eagles: 0,
    par: 0,
    strokes: 0,
    penalties: 0,
    accurate: 0,
    parked: 0,
    daily: 0,
    weekly: 0,
    seconds: 0,
    usage: {},
    longest: 0,
    longestMake: 0,
    bestStreak: 0,
  }
}

export function totals(save, mode) {
  const result = emptyTotals()
  for (const m of mode ? [mode] : MODES) {
    const data = save.stats[m]
    if (!data) continue
    for (const key of Object.keys(result)) {
      if (key === 'usage') continue
      if (['longest', 'longestMake', 'bestStreak'].includes(key)) {
        result[key] = Math.max(result[key], data[key] ?? 0)
      } else result[key] += data[key] ?? 0
    }
    for (const [id, count] of Object.entries(data.usage ?? {})) {
      result.usage[id] = (result.usage[id] ?? 0) + count
    }
  }
  return result
}

function isFinished(save, roundId) {
  return roundId && save.ledger.some((tx) => tx.id === 'round:' + roundId)
}

// Keep a bounded recent history for non-monetary in-flight events. Once a
// round finishes, its permanent wallet receipt rejects all its events.
function accept(save, event) {
  if (typeof event.id !== 'string' || !event.id.trim() || isFinished(save, event.roundId)) return false
  const recent = (save.stats.recent ??= [])
  if (recent.includes(event.id)) return false
  recent.push(event.id)
  if (recent.length > 128) recent.shift()
  return true
}

function liveRound(save, id) {
  if (!save.stats.active || save.stats.active.id !== id) {
    save.stats.active = { id, holes: {}, throws: 0, puttersOnly: true }
  }
  return save.stats.active
}

export function onThrow(save, event) {
  const { discId, mode, practice, distance, power, timing } = event
  const disc = CATALOG.find((d) => d.id === discId)
  if (
    !MODES.includes(mode) ||
    !disc ||
    !save.inventory[discId] ||
    !['backhand', 'forehand', 'putt', 'approach'].includes(event.type) ||
    (mode === 'realistic' && disc.cyborg) ||
    !Number.isFinite(distance) ||
    distance < 0 ||
    !Number.isFinite(power) ||
    power < 0 ||
    power > 1 ||
    !Number.isFinite(timing) ||
    Math.abs(timing) > 1 ||
    !accept(save, event)
  )
    return

  const xp = awardXP(save, event)
  if (practice) return xp
  const live = liveRound(save, event.roundId)
  live.throws++
  live.puttersOnly &&= disc.type === 'putter'
  const t = (save.stats[mode] ??= emptyTotals())
  t.throws++
  t.usage[discId] = (t.usage[discId] ?? 0) + 1
  if (Math.abs(timing) <= 0.2) t.accurate++
  // Physics supplies horizontal displacement at first contact in metres.
  if (!event.penalty && !event.teleported) {
    t.longest = Math.max(t.longest, distance)
    if (event.scored) t.longestMake = Math.max(t.longestMake, distance)
    else if (Number.isFinite(event.miss) && event.miss >= 0 && event.miss <= 2) {
      t.parked = (t.parked ?? 0) + 1
    }
  }
  return xp
}

// A throw can cost at most one penalty. The final scoring shot costs none.
const validScore = (s) =>
  Number.isSafeInteger(s?.strokes) &&
  Number.isSafeInteger(s.penalties) &&
  s.penalties >= 0 &&
  s.strokes > 2 * s.penalties

function addHole(save, round, index, score) {
  const t = (save.stats[round.mode] ??= emptyTotals())
  const par = round.holes[index].par
  t.holes++
  t.par += par
  t.strokes += score.strokes
  t.penalties += score.penalties
  if (score.strokes === 1) t.aces++
  if (score.strokes === par - 1) t.birdies++
  if (score.strokes === par - 2) t.eagles++
}

export function onHole(save, event) {
  const { round, roundId, index, strokes, penalties } = event
  if (
    !['campaign', 'daily', 'weekly'].includes(round.kind) ||
    !MODES.includes(round.mode) ||
    !Number.isInteger(index) ||
    !Number.isInteger(round.holes[index]?.par) ||
    !validScore(event) ||
    !accept(save, event)
  )
    return
  const live = liveRound(save, roundId)
  if (live.holes[index]) return
  live.key = recordKey(round)
  live.holes[index] = { strokes, penalties }
  addHole(save, round, index, event)
}

function objectiveMet(objective, record, deltas) {
  switch (objective) {
    case 'par':
      return record.delta <= 0
    case 'birdie':
      return deltas.some((d) => d < 0)
    case 'clean':
      return record.penalties === 0
    case 'under':
      return record.delta < 0
    case 'bogeyFree':
      return deltas.every((d) => d <= 0)
    default:
      return false
  }
}

// Never key a limited bonus by mode, preset or attempt. The course ID already
// includes its UTC rotation. A later attempt may earn the objective separately.
function awardChallenge(save, course, record, deltas, set) {
  const { id, kind, rotation, startsAt, endsAt, bonus, name } = course
  const rules = challengeBonus[kind]
  const met = objectiveMet(course.objectiveId, record, deltas)
  const expired =
    record.time < startsAt || record.time >= endsAt || startsAt < (save.stats[kind + 'Start'] ?? 0)
  if (expired) return { expired, objectiveMet: met }
  save.stats[kind + 'Start'] = startsAt
  if (
    !save.challenges[id] &&
    transact(save, {
      id: 'finish:' + id,
      reason: name + ' completion',
      cash: bonus.cash,
      gems: bonus.gems,
    })
  )
    save.challenges[id] = { time: record.time, objective: false }
  const entry = save.challenges[id]
  if (
    met &&
    entry &&
    !entry.objective &&
    transact(save, {
      id: 'objective:' + id,
      reason: name + ' objective',
      cash: rules.objective,
    })
  )
    entry.objective = true
  if (
    set.every((c) => save.challenges[c.id]) &&
    transact(save, {
      id: `set:${kind}:${rotation}`,
      reason: `Full ${kind} set`,
      cash: rules.cash,
      gems: rules.gems,
    })
  )
    save.stats[kind + 'Set'] = true
  return { expired, objectiveMet: met }
}

// Rebuild from the published seed instead of trusting checkpoint rewards,
// pars or bonus amounts. An expired challenge still earns ordinary round pay.
function checkedRound(save, round, scores) {
  if (!round) return
  const { kind, mode, preset, startsAt, id, holes } = round
  if (
    !MODES.includes(mode) ||
    !Number.isInteger(preset) ||
    !PRESETS[preset] ||
    !Array.isArray(scores) ||
    scores.length !== PRESETS[preset].holes ||
    holes?.length !== scores.length
  )
    return
  let set
  if (kind === 'campaign') set = CAMPAIGN
  else if (
    (kind === 'daily' || kind === 'weekly') &&
    Number.isSafeInteger(startsAt) &&
    Number.isFinite(new Date(startsAt).getTime())
  ) {
    set = challenges(startsAt)[kind]
  } else return
  const def = set.find((c) => c.id === id)
  if (!def || (kind === 'campaign' && !unlocked(save, def.world))) return
  const expected = makeRound(def, preset, mode)
  if (
    expected.seed !== round.seed ||
    round.par !== expected.par ||
    !expected.holes.every(
      (h, i) => validScore(scores[i]) && h.seed === holes[i]?.seed && h.par === holes[i].par,
    )
  )
    return
  return { course: expected, set }
}

export function onRound(save, { id, round, scores, duration }) {
  const denied = { cash: 0, gems: 0, stars: 0, best: false, bonusCash: 0, bonusGems: 0 }
  if (typeof id !== 'string' || !id.trim() || isFinished(save, id)) return denied
  const checked = checkedRound(save, round, scores)
  if (!checked) return denied
  const { course, set } = checked
  const { name, kind, mode, preset, par, holes } = course
  const key = recordKey(course)
  const active = save.stats.active
  const live = active && (active.id === id || (!active.id && active.key === key)) ? active : null
  const deltas = scores.map((s, i) => s.strokes - holes[i].par)
  if (
    live &&
    scores.some(({ strokes, penalties }, i) => {
      const saved = live.holes[i]
      return saved && (saved.strokes !== strokes || saved.penalties !== penalties)
    })
  )
    return denied
  const delta = deltas.reduce((a, b) => a + b, 0)
  const penalties = scores.reduce((sum, s) => sum + s.penalties, 0)
  if (!Number.isSafeInteger(par + delta)) return denied
  const stars = delta <= 0 ? 3 : delta <= scores.length ? 2 : 1
  const record = {
    id: course.id,
    name,
    kind,
    mode,
    preset,
    stars,
    par,
    delta,
    penalties,
    strokes: par + delta,
    birdies: deltas.filter((d) => d === -1).length,
    eagles: deltas.filter((d) => d === -2).length,
    time: Date.now(),
  }
  const best = !save.records[key] || compareScores(record, save.records[key]) < 0
  const campaign = kind === 'campaign'
  const first = !(campaign ? save.completed[course.id] : save.challenges[course.id])
  const cashBefore = save.cash,
    gemsBefore = save.gems
  const base = Math.round(course.reward * PRESETS[preset].multiplier * (1 + 0.1 * (stars - 1)))
  if (!transact(save, { id: 'round:' + id, reason: `${name} · ${PRESETS[preset].name}`, cash: base }))
    return denied

  let challenge
  if (campaign) {
    if (first) transact(save, { id: 'finish:' + course.id, reason: name + ' first clear', gems: 1 })
    save.completed[course.id] = true
    const xp = (save.familiarity[course.id] ?? 0) + holes.length
    save.familiarity[course.id] = Math.min(xp, familiarityRanks.at(-1).xp)
  } else challenge = awardChallenge(save, course, record, deltas, set)

  if (best) save.records[key] = record
  scores.forEach((score, i) => {
    if (!live?.holes[i]) addHole(save, course, i, score)
  })
  const t = save.stats[mode]
  t.rounds++
  if (!campaign) t[kind]++
  if (Number.isFinite(duration) && duration > 0) t.seconds += Math.round(duration)
  t.bestStreak = Math.max(t.bestStreak, birdieStreak(deltas))
  const feats = (save.stats.feats ??= {})
  if (penalties === 0) feats.clean = true
  if (penalties > 0 && delta <= 0) feats.recovery = true
  if (deltas.every((d) => d <= 0)) feats.bogeyFree = true
  if (preset === 3 && delta < 0) feats.champion = true
  if (delta < 0 && holes.some(({ weather: { wind } }) => Math.hypot(wind.x, wind.z) >= 6))
    feats.wind = true
  if (live?.puttersOnly && live.throws === record.strokes - penalties) feats.putter = true
  if (live) delete save.stats.active
  const cash = save.cash - cashBefore,
    gems = save.gems - gemsBefore
  return { cash, gems, stars, best, first, delta, bonusCash: cash - base, bonusGems: gems, ...challenge }
}

const featDefinitions = [
  ['clean', 'Safe hands', 'Finish a round without a penalty.', 25, 0, 'flag'],
  ['bogeyFree', 'Smooth sailing', 'Finish every hole at par or better in a round.', 40, 1, 'star'],
  ['recovery', 'Back in play', 'Finish at par or better despite a penalty.', 50, 1, 'target'],
  ['putter', 'One tool', 'Complete a round using only putters.', 75, 1, 'disc'],
  [
    'wind',
    'Against the wind',
    'Beat par with at least one hole in winds of 6 m/s or more.',
    100,
    2,
    'wind',
  ],
  ['champion', 'Below the line', 'Finish a Championship round under par.', 150, 3, 'trophy'],
]

// Pure selector: opening an awards page can never trigger a reward. Achievement
// IDs are independent of the displayed units and of changing record values.
export function achievements(save) {
  const list = []
  const t = totals(save)
  const earned = CATALOG.filter((d) => !d.starter && save.inventory[d.id])
  const highDisc = Math.max(0, ...Object.values(save.inventory).map((d) => d.level))
  const highSkill = Math.max(...Object.values(skillLevels(save)))
  const metric = save.settings.units === 'm'
  function add(category, id, name, description, value, target, cash, gems, icon, mode = 'both') {
    const { completedAt = null, claimedAt = null } = save.achievements[id] ?? {}
    const progress = completedAt !== null ? target : Math.min(target, Number(value) || 0)
    list.push({
      id,
      name,
      category,
      description,
      icon,
      mode,
      target,
      progress,
      cash,
      gems,
      completedAt,
      claimedAt,
    })
  }
  for (const [id, name, description, cash, gems, icon] of featDefinitions) {
    add('Achievements', id, name, description, save.stats.feats?.[id], 1, cash, gems, icon)
  }
  add(
    'Achievements',
    'throwIn',
    'Long shot',
    `Score from at least ${metric ? '15.24 m' : '50 ft'} away.`,
    t.longestMake >= 15.24,
    1,
    60,
    1,
    'target',
  )
  add(
    'Achievements',
    'parked',
    'Parked',
    `Land within ${metric ? '2 m' : '6.56 ft'} of the basket without scoring.`,
    t.parked,
    1,
    25,
    0,
    'target',
  )
  add(
    'Achievements',
    'streak',
    'Hat trick',
    'Make three consecutive birdies in a round.',
    t.bestStreak,
    3,
    75,
    1,
    'star',
  )
  add(
    'Achievements',
    'drill',
    'Warm-up',
    'Finish a strength drill.',
    save.training?.sessions,
    1,
    10,
    0,
    'medal',
  )
  add(
    'Achievements',
    'perfectDrill',
    'Perfect form',
    'Score 100% on a strength drill.',
    save.training?.best,
    100,
    75,
    1,
    'star',
  )

  for (const [key, verb, singular, plural] of [
    ['holes', 'Complete', 'hole', 'holes'],
    ['birdies', 'Score', 'birdie', 'birdies'],
    ['aces', 'Score', 'ace', 'aces'],
    ['throws', 'Make', 'throw', 'throws'],
  ]) {
    for (const [n, cash, gems] of milestoneLadders[key]) {
      const noun = n === 1 ? singular : plural
      add(
        key === 'aces' && n === 1 ? 'Achievements' : 'Milestones',
        key + n,
        n === 1 ? `First ${singular}` : `${n} ${plural}`,
        `${verb} ${n} ${noun} outside practice.`,
        t[key],
        n,
        cash,
        gems,
        'medal',
      )
    }
  }
  for (const [preset, p] of PRESETS.entries()) {
    const count = Object.values(save.records).filter((r) => r.preset === preset).length
    add(
      'Milestones',
      'preset' + preset,
      p.name + ' finish',
      `Complete a ${p.holes}-hole round.`,
      count,
      1,
      15 * (preset + 1),
      preset,
      'flag',
    )
  }
  for (const [world, w] of WORLDS.entries()) {
    const count = CAMPAIGN.filter((c) => c.world === world && save.completed[c.id]).length
    add(
      'Milestones',
      'arrive' + world,
      'Hello, ' + w.name,
      'Complete your first campaign course here.',
      count,
      1,
      20 + 10 * world,
      1,
      'flag',
    )
    add(
      'Milestones',
      'clear' + world,
      w.name + ' champion',
      'Complete all five campaign courses here.',
      count,
      5,
      500 + world * 100,
      10,
      'crown',
    )
    add(
      'Collections',
      'set' + world,
      w.name + ' set',
      'Collect all ten non-starter discs from this world.',
      earned.filter((d) => d.world === world).length,
      10,
      250,
      3,
      'disc',
    )
  }
  add(
    'Milestones',
    'campaign',
    'World tour',
    'Complete all 25 campaign courses.',
    CAMPAIGN.filter((c) => save.completed[c.id]).length,
    CAMPAIGN.length,
    2500,
    25,
    'trophy',
  )
  for (const [n, cash, gems] of milestoneLadders.discs) {
    add(
      'Collections',
      'discs' + n,
      n === 1 ? 'New plastic' : `${n} models`,
      `Collect ${n} distinct non-starter disc${n === 1 ? '' : 's'}.`,
      earned.length,
      n,
      cash,
      gems,
      'disc',
    )
  }
  add(
    'Collections',
    'rarities',
    'All colors',
    'Own one disc of each rarity.',
    new Set(CATALOG.filter((d) => save.inventory[d.id]).map((d) => d.rarity)).size,
    8,
    300,
    5,
    'gem',
  )
  for (const [n, cash, gems] of milestoneLadders.discLevel) {
    add(
      'Milestones',
      'discLevel' + n,
      `Disc level ${n}`,
      `Raise a disc to level ${n}.`,
      highDisc,
      n,
      cash,
      gems,
      'disc',
    )
  }
  add(
    'Milestones',
    'skill',
    'Specialist',
    'Reach level 50 in any skill.',
    highSkill,
    50,
    250,
    5,
    'medal',
  )
  for (const mode of MODES) {
    const longest = save.stats[mode]?.longest ?? 0
    const label = mode === 'realistic' ? 'Realistic' : 'Power Golf'
    for (const [ft, cash, gems] of milestoneLadders.distance) {
      if (mode === 'realistic' && ft > 500) break
      const target = metric ? Number((ft * M_PER_FOOT).toFixed(2)) : ft
      const units = metric ? 'm' : 'ft'
      const progress = metric
        ? Math.floor(longest * 100 + 1e-9) / 100
        : Math.floor(longest / M_PER_FOOT + 1e-9)
      add(
        'Milestones',
        `${mode}-distance-${ft}`,
        `${label} · ${target} ${units}`,
        'Reach this distance before first contact, without a penalty.',
        progress,
        target,
        cash,
        gems,
        'wind',
        mode,
      )
    }
  }
  add(
    'Challenges',
    'dailySet',
    'Triple play',
    'Finish all three courses in a single daily set.',
    save.stats.dailySet,
    1,
    75,
    1,
    'flag',
  )
  add(
    'Challenges',
    'weeklySet',
    'All five',
    'Finish all five courses in a single weekly set.',
    save.stats.weeklySet,
    1,
    150,
    2,
    'crown',
  )
  add(
    'Challenges',
    'fiveWeekly',
    'Weekender',
    'Complete five weekly rounds.',
    t.weekly,
    5,
    100,
    1,
    'trophy',
  )
  return list
}

// Called by the app's commit hook so inventory, training and course actions
// all award their badges at the action time, even if the profile stays closed.
export function syncAchievements(save) {
  const now = Date.now()
  const unlocked = []
  for (const award of achievements(save)) {
    if (award.completedAt !== null || award.progress < award.target) continue
    save.achievements[award.id] = { completedAt: now, claimedAt: null }
    unlocked.push({ ...award, completedAt: now })
  }
  return unlocked
}

export function claim(save, id = 'all') {
  const result = { cash: 0, gems: 0, count: 0 }
  for (const award of achievements(save)) {
    if ((id !== 'all' && id !== award.id) || award.completedAt === null || award.claimedAt !== null)
      continue
    const { cash, gems } = award
    if (transact(save, { id: 'award:' + award.id, reason: award.name, cash, gems })) {
      save.achievements[award.id].claimedAt = save.ledger.at(-1).time
      result.cash += cash
      result.gems += gems
      result.count++
    }
  }
  return result
}
