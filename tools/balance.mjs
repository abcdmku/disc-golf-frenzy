// Paired throws. Only the listed power changes, keeping the disc, conditions
// and pilot identical. For career progression use tools/arcade-balance.mjs.
//   node tools/balance.mjs [seeds per pilot, default 24] [--json] [--check]
// Use multiples of eight to sample the full supernova cycle. Columns show
// means except for rejected payments, which count failed throws. "unlock"
// is a one-time gem price and "spend" counts only consumed gems or charges.
import assert from 'node:assert/strict'
import { createRun, stepRun, MAX_LEVELS, STEP } from '../src/arcade-physics.js'
import { POWERS, FEVER_PACKS } from '../src/arcade-powers.js'
import { arcade, awardRun, buyFever, buyPower, loadout } from '../src/arcade-save.js'
import { gateReady, gateCost, SUPERNOVA } from '../src/arcade-warp.js'

const count = Number(process.argv.slice(2).find((s) => !s.startsWith('--')) ?? 24)
const check = process.argv.includes('--check')
assert(Number.isSafeInteger(count) && count > 0, 'Expected a positive seed count')
const normal = { ride: 'glow', levels: { launch: 12, bounce: 4, boost: 4, magnet: 4 } }
const max = { ride: 'eclipse', levels: MAX_LEVELS }
const pilots = [
  { period: 0.375, flick: 0.35, keyboard: true },
  { period: 0.15, flick: 0.85, keyboard: false },
]

// Track the nearest opening. React to falling short with a fuel boost and
// excessive altitude with a dive. The keyboard player uses full taps.
function steer(r, keyboard) {
  const next = r.objects.find((o) => !o.hit && o.type === 'hoop' && o.z > r.z)
  const turn = Math.max(-1, Math.min(1, ((next?.x ?? 0) - r.x - r.vx * 0.19) / 4))
  const high = r.y + 0.34 * r.vy - (next?.y ?? 7)
  const dive = r.diveReady && high > 9 && r.y > 10
  return {
    steer: keyboard ? Math.round(turn) : turn,
    dive,
    boost: !dive && r.time > 0.7 && high < -1 && r.vy < 3 && r.fuel > 0,
  }
}

function press(r, { id, tier, budget }) {
  if (r.warp || r.gate || r.useHeld) return
  // Spend only what this scenario allows, even if a wild charge or a
  // gem turned up on the way. Save the rescue abilities for a low pass.
  if (id === 'warp' && gateReady(r) && budget >= r.gemsSpent + gateCost(r.jumps)) return id
  if (id === 'fever' && r.feversSpent < tier && !r.fever && r.time > 2) return id
  if (r.time < 3 || r.y > 6 || r.vy > 0 || r.vz > 32 || r.rocket) return
  if (r.uses.rockets) return 'rockets'
  if (r.uses.charge) return 'charge'
}

function play(gear, test, pilot, i) {
  const save = {}
  const profile = arcade(save)
  Object.assign(profile, {
    levels: { ...gear.levels },
    gems: 10000,
    owned: ['basic', gear.ride],
    skin: gear.ride,
  })
  // Start at each point in the supernova cycle equally often.
  profile.wormholes = i % SUPERNOVA
  const { id, tier = 0, budget = 0 } = test
  if (id === 'fever') assert(buyFever(save, tier))
  else for (let n = 0; n < tier; n++) assert(buyPower(save, id))
  const price = 10000 - profile.gems
  profile.gems = budget
  const seed = Math.imul(i + 1, 0x9e3779b9) >>> 0
  const r = createRun({ ...loadout(save), seed, flick: pilot.flick })
  const delay = Math.round(pilot.period / STEP)
  let input
  while (!r.done && r.time < 300) {
    if (r.tick % delay === 0) {
      input = r.warp ? { boost: r.warp.progress >= 0.4 } : steer(r, pilot.keyboard)
      input.use = press(r, test)
    }
    stepRun(r, input)
  }
  assert(r.done, `Unsettled seed ${seed} on ${id}`)
  const { earned, gems } = awardRun(save, r)
  if (check) {
    assert(earned > 0, `Rejected payment for ${id} tier ${tier} on seed ${seed} at depth ${r.depth}`)
    assert.equal(profile.bank, earned)
    assert.equal(profile.gems, budget + gems - r.gemsSpent)
    assert.equal(profile.fevers, (id === 'fever' ? tier : 0) + r.feversFound - r.feversSpent)
    assert.equal(profile.wormholes, (i % SUPERNOVA) + r.jumps)
    assert(r.gemsSpent <= budget)
  }
  const event = {
    warp: 'warp',
    rockets: 'rockets',
    charge: 'charge',
    spring: 'spring',
    gyro: 'save',
    fever: 'fever',
  }[id]
  return {
    depth: r.depth,
    seconds: r.time,
    hoops: r.hoops,
    combo: r.maxCombo,
    score: r.score,
    coins: earned,
    uses: event ? r.events.filter((e) => e.type === event).length : null,
    unlock: id === 'fever' ? 0 : price,
    spend: r.gemsSpent + (id === 'fever' ? (price * r.feversSpent) / tier : 0),
  }
}

const tests = [{ id: 'none' }]
for (const { id, prices } of POWERS) {
  for (const tier of [1, prices.length]) {
    tests.push({ id, tier, budget: id === 'warp' ? gateCost(0) : 0 })
    if (id === 'warp') tests.push({ id, tier, budget: 15 })
  }
}
for (const { count: tier } of FEVER_PACKS) tests.push({ id: 'fever', tier })

const results = []
for (const [level, gear] of Object.entries({ normal, max })) {
  let baseline
  for (const test of tests) {
    const rows = pilots.flatMap((p) => Array.from({ length: count }, (_, i) => play(gear, test, p, i)))
    const averages = {}
    for (const key of Object.keys(rows[0])) {
      const avg = rows.reduce((sum, r) => sum + r[key], 0) / rows.length
      averages[key] =
        rows[0][key] === null ? null : +avg.toFixed(['score', 'coins'].includes(key) ? 0 : 2)
    }
    baseline ??= averages
    const coinPct = Math.round((averages.coins / baseline.coins - 1) * 100)
    const depthGain = +(averages.depth - baseline.depth).toFixed(2)
    const rejected = rows.filter((r) => !r.coins).length
    results.push({
      level,
      power: test.id,
      tier: test.tier ?? 0,
      ...averages,
      depthGain,
      coinPct,
      rejected,
    })
  }
}
if (process.argv.includes('--json')) console.log(JSON.stringify(results, null, 2))
else console.table(results)
