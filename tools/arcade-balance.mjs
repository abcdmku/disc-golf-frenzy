// Deterministic playthroughs of the production throw, shop and save code,
// spread over worker threads. Finishes in a few seconds.
//   node tools/arcade-balance.mjs          print the tables
//   node tools/arcade-balance.mjs --check  also fail if pacing drifts
import assert from 'node:assert/strict'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'
import { DISCS } from '../src/arcade-discs.js'
import { STEP, createRun, stepRun } from '../src/arcade-physics.js'
import { POWERS } from '../src/arcade-powers.js'
import * as shop from '../src/arcade-save.js'
import { boostWindow, gateCost, gateReady } from '../src/arcade-warp.js'
import { stats } from '../src/discs.js'
import { fresh, load, persist } from '../src/save.js'

const { UPGRADES, arcade, awardRun } = shop
const disc = stats(fresh())
const seedFor = (i) => Math.imul(i + 1, 0x9e3779b9) >>> 0
const feet = (metres) => metres / 0.3048
const clamp = (x) => Math.max(-1, Math.min(1, x))

// Look at the next rows and aim for whatever a ballistic arc can reach.
function analog(run) {
  if (run.warp) return { boost: boostWindow(run.warp.progress) }
  let target,
    best = Infinity
  for (const o of run.objects) {
    const dz = o.z - run.z
    if (o.hit || o.type === 'coin' || dz < 1 || dz > 60) continue
    const eta = Math.min(1.4, dz / Math.max(10, run.vz))
    const height = Math.max(1, run.y + run.vy * eta - 6 * eta ** 2)
    const dy = Math.max(0, Math.abs(o.y - height) - o.r)
    const dx = Math.max(0, Math.abs(o.x - run.x - run.vx * 0.2) - o.r)
    const cost = dz * 0.65 + dy * 2 + dx - ({ hoop: 7, core: 26 }[o.type] ?? 0)
    if (cost < best) {
      best = cost
      target = o
    }
  }
  const high = run.y + run.vy * 0.25 - (target?.y ?? 7)
  const dive = run.diveReady && high > 10 && run.y > 10
  return {
    steer: clamp(((target?.x ?? 0) - run.x - run.vx * 0.21) / 3),
    boost: !dive && run.time > 0.65 && high < -0.8 && run.vy < 4 && run.fuel > 0,
    dive,
  }
}
// Full left, full right or neutral, decided twice a second.
function keyboard(run) {
  const input = analog(run)
  input.steer = Math.abs(input.steer ?? 0) < 0.6 ? 0 : Math.sign(input.steer)
  return input
}
const bots = { 'Hands off': () => ({}), Keyboard: keyboard, Analog: analog }

// Use attached power-ups the way a player would: a wormhole as soon as one is
// allowed, the charge and rockets when a run is sinking.
function press(run, gates) {
  if (run.useHeld || run.warp || run.gate) return null
  if (run.jumps < gates && gateReady(run) && run.cores >= gateCost(run.jumps)) return 'warp'
  if (run.time < 4 || run.y > 4 || run.vy > 0 || run.vz > 30) return null
  return run.uses.charge ? 'charge' : run.uses.rockets ? 'rockets' : null
}

function flight(seed, bot, { gates = 0, power = 1, ...gear } = {}) {
  const run = createRun({ seed, disc, power, flick: bot === 'Analog' ? 0.7 : 0.3, ...gear })
  const interval = Math.round((bot === 'Keyboard' ? 0.5 : 0.125) / STEP)
  let input
  for (let tick = 0; !run.done && tick < 300 / STEP; tick++) {
    if (tick % interval === 0) input = bots[bot](run)
    stepRun(run, { ...input, use: bot === 'Hands off' && !gates ? null : press(run, gates) })
  }
  assert(run.done && run.z > 0, `Unsettled run ${seed} ${bot}`)
  assert.equal(run.distance, run.z + run.warpMeters)
  assert(run.jumps <= gates, 'A wormhole opened without being asked for')
  assert.equal(run.coresSpent, 2 ** run.jumps - 1)
  return run
}

const middle = (values, p = 0.5) =>
  [...values].sort((a, b) => a - b)[Math.floor(p * (values.length - 1))]
const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length

function sample({ bot, name, ...options }) {
  const runs = Array.from({ length: 100 }, (_, i) => flight(seedFor(i), bot, options))
  const save = fresh()
  arcade(save).cores = 1000
  return {
    bot,
    gear: name,
    'median ft': Math.round(middle(runs.map((r) => feet(r.distance)))),
    seconds: +mean(runs.map((r) => r.time)).toFixed(1),
    hoops: +mean(runs.map((r) => r.hoops)).toFixed(1),
    chain: +mean(runs.map((r) => r.maxCombo)).toFixed(1),
    cores: +mean(runs.map((r) => r.coresFound)).toFixed(2),
    coins: Math.round(mean(runs.map((r) => awardRun(save, r).earned))),
  }
}

// Play from an empty save. Coins go to the cheapest upgrade or disc, always
// throwing the best disc owned. Cores go to whichever power-up, drive level or
// slot is cheapest. Every other run may spend a spare core in flight.
const ladder = { '10,000 ft': 1e4, '100,000 ft': 1e5, '1,000,000 ft': 1e6, '10,000,000 ft': 1e7 }
function career({ bot, index, limit }) {
  const slots = new Map()
  const storage = { getItem: (k) => slots.get(k) ?? null, setItem: (k, v) => slots.set(k, v) }
  const log = {}
  const mark = (key, n) => (log[key] ??= n)
  let seconds = 0
  for (let n = 1; n <= limit; n++) {
    const save = load(storage)
    const a = arcade(save)
    const goal = shop.powerCost('warp', a.powers.warp)
    const gates = !a.powers.warp ? 0 : goal === null ? 2 : Number(n % 2 === 0 || a.cores > goal - 2)
    const run = flight(seedFor(1000 + index * 1000 + n), bot, { ...shop.loadout(save), gates })
    seconds += run.time
    const { earned } = awardRun(save, run)
    mark('first run coins', earned)
    log['last run coins'] = earned
    for (const [key, ft] of Object.entries(ladder)) if (feet(a.best.distance) >= ft) mark(key, n)
    const cheapest = (offers) => offers.filter(([p]) => p !== null).sort((x, y) => x[0] - y[0])[0]
    for (;;) {
      const next = cheapest([
        ...UPGRADES.map(({ id }) => [
          shop.upgradeCost(id, a.levels[id]),
          () => shop.buyUpgrade(save, id),
        ]),
        ...DISCS.filter(({ id }) => !a.owned.includes(id)).map((d) => [
          d.price,
          () => shop.selectDisc(save, d.id),
        ]),
      ])
      if (!next || !next[1]()) break
      mark('first buy', n)
      mark('disc ' + a.owned.length, n)
    }
    for (;;) {
      const next = cheapest([
        ...POWERS.map(({ id }) => [shop.powerCost(id, a.powers[id]), () => shop.buyPower(save, id)]),
        [shop.slotCost(a.slots), () => shop.buySlot(save)],
      ])
      if (!next || !next[1]()) break
      mark('warp ' + a.powers.warp, n)
      // Keep the drive clipped on, since distance drives income.
      if (a.powers.warp && !a.attached.includes('warp')) shop.attachPower(save, 'warp')
    }
    if (UPGRADES.every(({ id, maxLevel }) => a.levels[id] === maxLevel)) mark('all upgrades', n)
    if (a.owned.length === DISCS.length) mark('all discs', n)
    if (a.slots === shop.MAX_SLOTS && POWERS.every(({ id, prices }) => a.powers[id] === prices.length))
      mark('all power-ups', n)
    assert(a.bank >= 0 && a.cores >= 0 && a.attached.length <= a.slots)
    assert(persist(save, storage))
    if (log['all upgrades'] && log['all discs'] && log['all power-ups']) {
      mark('everything', n)
      break
    }
  }
  return { bot, log, hours: seconds / 3600 }
}

const work = { sample, career }
if (!isMainThread) parentPort.postMessage(workerData.map(([kind, job]) => work[kind](job)))
else {
  const level = (n) => ({ launch: n, bounce: n, boost: n, magnet: n })
  const steps = [0, 2, 4, 6, 8, 10]
  const jobs = []
  for (const bot of Object.keys(bots)) {
    for (const n of steps) jobs.push(['sample', { bot, name: `All ${n}`, levels: level(n) }])
    for (const { id, price } of DISCS)
      if (price) jobs.push(['sample', { bot, name: 'Disc ' + id, ride: id }])
    for (const { id, prices } of POWERS) {
      if (id !== 'warp')
        jobs.push(['sample', { bot, name: 'Part ' + id, powers: { [id]: prices.length } }])
      else
        for (let warp = 1; warp <= prices.length; warp++)
          jobs.push([
            'sample',
            { bot, name: 'Warp ' + warp, levels: level(warp), powers: { warp }, cores: 1, gates: 1 },
          ])
    }
  }
  for (const bot of ['Keyboard', 'Analog'])
    for (let index = 0; index < 15; index++) jobs.push(['career', { bot, index, limit: 700 }])
  const threads = 8
  const piles = Array.from({ length: threads }, (_, t) => jobs.filter((_, i) => i % threads === t))
  const results = await Promise.all(
    piles.map(
      (pile) =>
        new Promise((done, fail) => {
          const worker = new Worker(new URL(import.meta.url), { workerData: pile })
          worker.on('message', done)
          worker.on('error', fail)
        }),
    ),
  )
  const ordered = jobs.map((_, i) => results[i % threads][Math.floor(i / threads)])
  const samples = ordered.filter((_, i) => jobs[i][0] === 'sample')
  const careers = ordered.filter((_, i) => jobs[i][0] === 'career')
  console.table(samples)
  const columns = [
    'first run coins',
    'first buy',
    'warp 1',
    'disc 3',
    'disc 6',
    'disc 9',
    ...Object.keys(ladder),
  ]
  columns.push('all upgrades', 'all power-ups', 'all discs', 'everything', 'last run coins')
  const summary = Object.fromEntries(
    ['Keyboard', 'Analog'].map((bot) => {
      const mine = careers.filter((c) => c.bot === bot)
      const row = Object.fromEntries(
        columns.map((key) => [key, middle(mine.map((c) => c.log[key] ?? Infinity))]),
      )
      return [bot, { ...row, hours: +middle(mine.map((c) => c.hours)).toFixed(1) }]
    }),
  )
  console.table(
    Object.fromEntries(
      [...columns, 'hours'].map((key) => [
        key,
        { Keyboard: summary.Keyboard[key], Analog: summary.Analog[key] },
      ]),
    ),
  )
  const median = (bot, name) => samples.find((s) => s.bot === bot && s.gear === name)['median ft']
  for (const bot of Object.keys(bots)) {
    const flown = steps.map((n) => median(bot, 'All ' + n))
    assert(
      flown.every((ft, i) => !i || ft > flown[i - 1]),
      `${bot} upgrades must always fly farther: ${flown}`,
    )
  }
  if (process.argv.includes('--check')) {
    const { Keyboard: steady } = summary
    assert(steady['first buy'] <= 3, 'The first purchase should arrive quickly')
    assert(steady['1,000,000 ft'] >= 110 && steady['1,000,000 ft'] <= 220, 'Million-foot pacing drifted')
    assert(steady.everything >= 220 && steady.everything <= 420, 'Full unlock pacing drifted')
    console.log('Pacing holds')
  }
}
