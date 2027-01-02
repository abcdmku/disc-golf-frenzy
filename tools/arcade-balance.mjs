// Deterministic playthroughs of the production throw, shop and save code,
// spread over worker threads. Finishes in a few seconds.
//   node tools/arcade-balance.mjs          print the tables
//   node tools/arcade-balance.mjs --check  also fail if pacing drifts
import assert from 'node:assert/strict'
import { availableParallelism } from 'node:os'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'
import { DISCS } from '../src/arcade-discs.js'
import { STEP, createRun, stepRun } from '../src/arcade-physics.js'
import { POWERS } from '../src/arcade-powers.js'
import { LANDS, depthOf } from '../src/arcade-journey.js'
import * as shop from '../src/arcade-save.js'
import { boostWindow, gateCost, gateReady } from '../src/arcade-warp.js'
import { fresh, load, persist } from '../src/save.js'

const { UPGRADES, arcade, awardRun } = shop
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
    const cost = dz * 0.65 + dy * 2 + dx - ({ hoop: 7, gem: 30 }[o.type] ?? 0)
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
  if (run.jumps < gates && gateReady(run) && run.gems >= gateCost(run.jumps)) return 'warp'
  if (run.fevers && !run.fever && run.time > 2) return 'fever'
  if (run.time < 4 || run.y > 4 || run.vy > 0 || run.vz > 30) return null
  return run.uses.charge ? 'charge' : run.uses.rockets ? 'rockets' : null
}

function flight(seed, bot, { gates = 0, power = 1, ...gear } = {}) {
  const run = createRun({ seed, finds: true, power, flick: bot === 'Analog' ? 0.7 : 0.3, ...gear })
  const interval = Math.round((bot === 'Keyboard' ? 0.5 : 0.125) / STEP)
  let input
  for (let tick = 0; !run.done && tick < 300 / STEP; tick++) {
    if (tick % interval === 0) input = bots[bot](run)
    stepRun(run, { ...input, use: bot === 'Hands off' && !gates ? null : press(run, gates) })
  }
  assert(run.done && run.z > 0, `Unsettled run ${seed} ${bot}`)
  assert(Math.abs(depthOf(run.distance) - run.depth) < 1e-6)
  assert(run.jumps <= gates, 'A wormhole opened without being asked for')
  assert.equal(run.gemsSpent, 2 ** run.jumps - 1)
  return run
}

const middle = (values, p = 0.5) =>
  [...values].sort((a, b) => a - b)[Math.floor(p * (values.length - 1))]
const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length

function sample({ bot, name, ...options }) {
  const runs = Array.from({ length: 100 }, (_, i) => flight(seedFor(i), bot, options))
  const save = fresh()
  Object.assign(arcade(save), { gems: 1000, fevers: 1000 })
  return {
    bot,
    gear: name,
    depth: +middle(runs.map((r) => r.depth)).toFixed(2),
    track: Math.round(middle(runs.map((r) => r.z))),
    seconds: +mean(runs.map((r) => r.time)).toFixed(1),
    hoops: +mean(runs.map((r) => r.hoops)).toFixed(1),
    chain: +mean(runs.map((r) => r.maxCombo)).toFixed(1),
    gems: +mean(runs.map((r) => r.gemsFound)).toFixed(3),
    coins: Math.round(mean(runs.map((r) => awardRun(save, r).earned))),
  }
}

// Play from an empty save. Coins go to the cheapest upgrade or disc, always
// throwing the best disc owned. Gems go to Warp Drive first, and a spare one
// opens a wormhole now and then. `bought` gems arrive after the fifth throw.
function career({ bot, index, limit, bought = 0 }) {
  const slots = new Map()
  const storage = { getItem: (k) => slots.get(k) ?? null, setItem: (k, v) => slots.set(k, v) }
  const log = {}
  const mark = (key, n) => (log[key] ??= n)
  let seconds = 0,
    found = 0
  for (let n = 1; n <= limit; n++) {
    const save = load(storage)
    const a = arcade(save)
    if (n === 6 && bought) shop.addGems(save, bought)
    const gates = a.powers.warp && (n % 10 === 0 || a.gems > 200) ? 1 : 0
    const run = flight(seedFor(1000 + index * 1000 + n), bot, { ...shop.loadout(save), gates })
    seconds += run.time
    found += run.gemsFound
    const { earned } = awardRun(save, run)
    mark('first run coins', earned)
    LANDS.forEach((land, i) => i && depthOf(a.best.distance) >= i && mark(land.name, n))
    for (;;) {
      const next = [
        ...UPGRADES.map(({ id }) => [
          shop.upgradeCost(id, a.levels[id]),
          () => shop.buyUpgrade(save, id),
        ]),
        ...DISCS.filter(({ id }) => !a.owned.includes(id)).map((d) => [
          d.price,
          () => shop.selectDisc(save, d.id),
        ]),
      ]
        .filter(([price]) => price !== null)
        .sort((x, y) => x[0] - y[0])[0]
      if (!next || !next[1]()) break
      mark('first buy', n)
      mark('disc ' + a.owned.length, n)
    }
    // Keep a couple of gems back for wormholes.
    while (a.gems >= (shop.powerCost('warp', a.powers.warp) ?? Infinity) + (a.powers.warp ? 2 : 0))
      if (shop.buyPower(save, 'warp')) mark('warp ' + a.powers.warp, n)
    if (UPGRADES.every(({ id, maxLevel }) => a.levels[id] === maxLevel)) mark('all upgrades', n)
    if (a.owned.length === DISCS.length) mark('all discs', n)
    assert(a.bank >= 0 && a.gems >= 0 && a.attached.length <= a.slots)
    assert(persist(save, storage))
    log['deepest'] = +depthOf(a.best.distance).toFixed(2)
    if (n === 1 || n === 100 || n === 500) log['coins at ' + n] = earned
    log['hours to here'] = +(seconds / 3600).toFixed(1)
    log['throws per found gem'] = Math.round(n / Math.max(1, found))
    if (log['all upgrades'] && log['all discs'] && log[LANDS.at(-1).name]) break
  }
  return { bot, bought, log }
}

const work = { sample, career }
if (!isMainThread) parentPort.postMessage(workerData.map(([kind, job]) => work[kind](job)))
else {
  const level = (n) => ({ launch: n * 4, bounce: n, boost: n, magnet: n })
  const steps = [0, 2, 4, 6, 8, 10]
  const jobs = []
  for (const bot of Object.keys(bots)) {
    for (const n of steps) jobs.push(['sample', { bot, name: `All ${n}`, levels: level(n) }])
    for (const { id, price } of DISCS)
      if (price) jobs.push(['sample', { bot, name: 'Disc ' + id, ride: id }])
    jobs.push(['sample', { bot, name: 'Rainbow Fever', fevers: 1 }])
    for (const { id, prices } of POWERS) {
      if (id !== 'warp')
        jobs.push(['sample', { bot, name: 'Part ' + id, powers: { [id]: prices.length } }])
      else
        for (let warp = 1; warp <= prices.length; warp++)
          jobs.push([
            'sample',
            { bot, name: 'Warp ' + warp, levels: level(warp), powers: { warp }, gems: 1, gates: 1 },
          ])
    }
  }
  const players = [
    ['Keyboard', 0],
    ['Analog', 0],
    ['Keyboard', 450],
  ]
  for (const [bot, bought] of players)
    for (let index = 0; index < 12; index++) jobs.push(['career', { bot, index, bought, limit: 2200 }])
  const threads = Math.max(2, Math.floor(availableParallelism() * 0.6))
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
  const keys = [
    'first buy',
    ...LANDS.slice(1).map((l) => l.name),
    'warp 1',
    'disc 4',
    'disc 7',
    'disc 10',
    'all discs',
    'all upgrades',
  ]
  keys.push(
    'coins at 1',
    'coins at 100',
    'coins at 500',
    'deepest',
    'hours to here',
    'throws per found gem',
  )
  const name = ([bot, bought]) => bot + (bought ? ` + ${bought} gems bought` : '')
  const result = (player, key) =>
    middle(
      careers
        .filter((c) => c.bot === player[0] && c.bought === player[1])
        .map((c) => c.log[key] ?? Infinity),
    )
  console.table(
    Object.fromEntries(
      keys.map((key) => [key, Object.fromEntries(players.map((p) => [name(p), result(p, key)]))]),
    ),
  )
  const median = (bot, name) => samples.find((s) => s.bot === bot && s.gear === name).depth
  for (const bot of Object.keys(bots)) {
    const flown = steps.map((n) => median(bot, 'All ' + n))
    assert(
      flown.every((ft, i) => !i || ft > flown[i - 1]),
      `${bot} upgrades must always fly farther: ${flown}`,
    )
  }
  if (process.argv.includes('--check')) {
    const steady = (key) => result(players[0], key)
    assert(steady('first buy') <= 3, 'The first purchase should arrive quickly')
    assert(steady('Deep Forest') <= 12, 'The second land should come early')
    assert(steady('The Singularity') >= 900, 'The Singularity should take weeks')
    assert(steady('warp 1') >= 15, 'The first gem purchase should take a while')
    assert(steady('throws per found gem') >= 15, 'Gems should be extremely rare')
    console.log('Pacing holds')
  }
}
