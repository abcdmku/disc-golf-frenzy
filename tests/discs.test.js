import test from 'node:test'
import assert from 'node:assert/strict'
import { fresh, transact } from '../src/save.js'
import { CAMPAIGN, WORLDS } from '../src/courses.js'
import {
  CATALOG,
  RARITIES,
  SKILLS,
  addDisc,
  awardXP,
  buyEgg,
  buyOffer,
  dailyOffer,
  eggs,
  equip,
  skillLevels,
  skillProgress,
  statGuide,
  stats,
  train,
  upgrade,
} from '../src/discs.js'

function funded() {
  const save = fresh()
  transact(save, { id: 'grant', cash: 100000, reason: 'Test credit' })
  for (const course of CAMPAIGN) save.completed[course.id] = true
  return save
}

test('a new player can always hatch and equip a new Realistic-compatible disc', () => {
  const save = fresh()
  assert.equal(save.cash, 100)
  assert.deepEqual(
    eggs(save, 0).map((egg) => egg.price),
    [50, 200, 600],
  )
  for (const disc of eggs(save, 0)[0].items) {
    assert.ok(!save.inventory[disc.id] && !disc.cyborg)
  }
  const { disc, duplicate } = buyEgg(save, 0, 0, 'onboarding')
  assert.ok(!duplicate && equip(save, disc.id))
  assert.equal(stats(save).id, disc.id)
  assert.equal(save.cash, 50)
  const snapshot = structuredClone(save)
  assert.equal(buyEgg(save, 0, 0, 'onboarding'), null)
  assert.equal(buyEgg(save, 0, 1, 'too-expensive'), null)
  assert.equal(buyEgg(save, 0, -1, 'invalid'), null)
  assert.deepEqual(save, snapshot)
})

test('every catalog model has a legal flight profile and an earned unlock path', () => {
  const save = fresh()
  const all = new Set(CATALOG.filter((d) => d.starter))
  assert.equal(new Set(CATALOG.map((d) => d.id)).size, CATALOG.length)
  assert.equal(RARITIES.length, 8)
  assert.ok(CATALOG.length - all.size >= 50)
  for (const disc of CATALOG) {
    for (const [name, { min, max }] of Object.entries(statGuide)) {
      assert.ok(disc[name] >= min && disc[name] <= max, disc.name + ' ' + name)
    }
    assert.ok(disc.weight >= 150 && disc.weight <= 180)
  }
  for (const world of WORLDS.keys()) {
    const tiers = eggs(save, world)
    assert.deepEqual(
      tiers.map((e) => e.name),
      ['Basic', 'Advanced', 'Elite'],
    )
    assert.ok(tiers[0].price < tiers[1].price && tiers[1].price < tiers[2].price)
    for (const egg of tiers) {
      if (world) assert.ok(egg.price > eggs(save, world - 1)[egg.tier].price)
      assert.equal(egg.odds.length, RARITIES.length)
      assert.equal(
        egg.odds.reduce((a, b) => a + b),
        100,
      )
      for (const disc of egg.items) {
        assert.equal(disc.world, world)
        assert.ok(!disc.starter)
        all.add(disc)
      }
      for (const [rank, rarity] of RARITIES.entries()) {
        assert.equal(
          egg.items.some((d) => d.rarity === rarity),
          egg.odds[rank] > 0,
        )
        if (['Secret', 'Limited'].includes(rarity)) assert.equal(egg.odds[rank] > 0, egg.tier === 2)
      }
    }
  }
  assert.equal(all.size, CATALOG.length)
})

test('locked worlds cannot be purchased through either shop, even with sufficient cash', () => {
  const save = funded()
  save.completed = {}
  const snapshot = structuredClone(save)
  for (let world = 1; world < WORLDS.length; world++) {
    assert.equal(buyEgg(save, world, 0, 'locked'), null)
    assert.equal(buyOffer(save, dailyOffer(save, world).id), null)
  }
  assert.deepEqual(save, snapshot)
})

test('actual first rolls match the published per-model chances, including Secret', () => {
  // Evenly spaced uint32 seeds stratify the first roll of the seeded generator.
  const sampleSize = 4096
  for (const egg of eggs(fresh(), 0)) {
    const counts = new Map()
    for (let i = 0; i < sampleSize; i++) {
      const save = fresh()
      save.eggSeed = i * (2 ** 32 / sampleSize)
      transact(save, { id: 'grant', cash: 600, reason: 'Test credit' })
      const { disc } = buyEgg(save, 0, egg.tier, 'first')
      counts.set(disc.id, (counts.get(disc.id) ?? 0) + 1)
    }
    assert.equal(counts.size, egg.items.length)
    for (const disc of egg.items) {
      const sameRarity = egg.items.filter((d) => d.rarity === disc.rarity).length
      const expected = egg.odds[RARITIES.indexOf(disc.rarity)] / sameRarity
      const actual = (100 * counts.get(disc.id)) / sampleSize
      assert.ok(Math.abs(actual - expected) < 0.1, disc.name + ' ' + actual + '%')
    }
  }
})

test('nine misses carry across worlds and promote the next roll to the disclosed rarity or higher', () => {
  for (let tier = 0; tier < 3; tier++) {
    const save = funded()
    for (let i = 0; i < 9; i++) {
      save.eggSeed = 0 // A first roll near 23.6% misses all three guarantees.
      buyEgg(save, i % 5, tier, 'miss-' + i)
    }
    const egg = eggs(save, 4)[tier]
    assert.equal(egg.pity, 9)
    assert.equal(
      egg.odds.reduce((a, b) => a + b),
      100,
    )
    assert.ok(egg.odds.slice(0, tier + 2).every((odds) => odds === 0))
    save.eggSeed = 0
    const restored = JSON.parse(JSON.stringify(save))
    const reward = buyEgg(save, 4, tier, 'pity')
    assert.equal(reward.disc.rarity, egg.pityRarity)
    assert.deepEqual(buyEgg(restored, 4, tier, 'pity'), reward)
    assert.deepEqual(save.pity, [0, 0, 0])
  }
})

test('daily discs are stable through checkout, rotate in full sets and expire at UTC midnight', () => {
  const save = funded()
  const day = 86400000
  const midnight = day * 20800
  for (const world of WORLDS.keys()) {
    const offers = Array.from({ length: 8 }, (_, i) => dailyOffer(save, world, midnight + day * i))
    assert.equal(new Set(offers.map((o) => o.disc.id)).size, 8)
    const offer = offers[0]
    assert.deepEqual(dailyOffer(save, world, midnight + day - 1), offer)
    assert.equal(buyOffer(save, offer.id, midnight + day), null)
    const cash = save.cash
    assert.equal(buyOffer(save, offer.id, midnight).disc.id, offer.disc.id)
    assert.equal(buyOffer(save, offer.id, midnight), null)
    assert.equal(save.cash, cash - offer.price)
  }
})

test('duplicates keep earned XP, allow shard upgrades and enforce Frenzy eligibility', () => {
  const save = fresh()
  const id = CATALOG.find((d) => d.cyborg).id
  assert.equal(equip(save, id), false)
  addDisc(save, id)
  assert.equal(equip(save, id), false)
  save.mode = 'frenzy'
  assert.equal(equip(save, id), true)
  const { discXP } = awardXP(save, { distance: 40 })
  assert.equal(upgrade(save, id), false)
  const { shards, duplicate } = addDisc(save, id)
  assert.ok(duplicate && shards >= 3 && upgrade(save, id))
  assert.equal(save.shards, shards - 3)
  assert.equal(stats(save).level, 2)
  assert.equal(stats(save).xp, discXP)
  assert.equal(awardXP(save, { distance: 40, mode: 'realistic' }).discXP, 0)
})

test('practice improves the used skills and disc, repetitive low effort tapers to zero', () => {
  const save = fresh()
  const drive = { type: 'forehand', practice: true, power: 0.8, wind: 4, distance: 54 }
  const miss = awardXP(save, { ...drive, timing: 1, penalty: 1 })
  const clean = awardXP(save, drive)
  assert.ok(miss.discXP > 0 && miss.discXP < clean.discXP)
  assert.ok(clean.discXP < awardXP(save, { ...drive, scored: true }).discXP)
  for (let i = 0; i < 30; i++) awardXP(save, drive)
  const levels = skillLevels(save)
  for (const key of ['accuracy', 'strength', 'timing', 'wind', 'forehand']) assert.ok(levels[key] > 1)
  for (const key of ['control', 'putting', 'approach', 'backhand']) assert.equal(save.skills[key], 0)
  assert.ok(stats(save).level > 1)
  assert.equal(stats(save, 'pip').xp, 0)
  const efforts = Array.from({ length: 10 }, () => awardXP(save, { ...drive, distance: 0, power: 0.1 }))
  assert.ok(efforts[0].discXP > 0)
  assert.equal(efforts.at(-1).discXP, 0)
  assert.ok(Object.values(efforts.at(-1).skillXP).every((xp) => xp === 0))
  assert.ok(awardXP(save, drive).discXP > 0)
  awardXP(save, { type: 'putt', scored: true, mode: 'frenzy' })
  assert.ok(save.skills.control && save.skills.putting)
})

test('training rewards effort, long play respects caps, cosmetics leave flight numbers unchanged', () => {
  const save = fresh()
  assert.equal(train(save, 0), 0)
  assert.ok(train(save, 0.4) < train(save, 1))
  save.trainingGear = true
  assert.equal(train(save, 1), 33)
  const types = ['backhand', 'approach', 'forehand', 'putt']
  for (let i = 0; i < 3200; i++) {
    awardXP(save, { type: types[i % 4], distance: 35, scored: true, wind: 5, mode: 'frenzy' })
    train(save, 1)
  }
  for (const key of Object.keys(SKILLS)) {
    assert.deepEqual(skillProgress(save, key), { level: 50, xp: 0, next: 0 })
  }
  assert.equal(train(save, 1), 0)
  assert.equal(awardXP(save, { distance: 50 }).discXP, 0)
  save.shards = 3
  assert.equal(upgrade(save, save.equipped), false)
  assert.equal(save.shards, 3)
  const before = stats(save)
  assert.equal(before.level, 50)
  assert.equal(before.glide, before.base.glide + 0.5)
  save.cosmetics[before.id] = { pattern: 'wave', color: '#009966', speed: 99 }
  assert.deepEqual(stats(save), { ...before, design: save.cosmetics[before.id] })
})
