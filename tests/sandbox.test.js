import { test } from 'node:test'
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { CAMPAIGN } from '../src/courses.js'
import { COSMETICS } from '../src/cosmetics.js'
import { awardXP, buyOffer, CATALOG, stats } from '../src/discs.js'
import { abilityCost } from '../src/physics.js'
import { fresh, transact } from '../src/save.js'
import { createSandbox } from '../src/sandbox.js'

const day = 86_400_000
const start = Date.UTC(2027, 0, 1)
const account = 'test_01'
const empty = { gems: 0, inventory: {}, owned: [] }
const request = (sku, requestId = sku) => ({ sku, requestId, approved: true })
const roundTrip = (value) => JSON.parse(JSON.stringify(value))

test('a UTC rotation fixes listings across regions, accounts and retries', () => {
  let time = start
  const store = createSandbox({ now: () => time })
  const us = store.quote(account)
  assert.equal(us.payload.currency, 'USD')
  assert.equal(us.payload.startsAt, start)
  assert.equal(us.payload.endsAt, start + day)
  const gb = store.quote('test_02', 'GB').payload
  assert.equal(gb.currency, 'GBP')
  assert.notEqual(gb.offers[0].priceMinor, us.payload.offers[0].priceMinor)
  assert.deepEqual(
    gb.offers.map((o) => o.discs),
    us.payload.offers.map((o) => o.discs),
  )
  assert.throws(() => store.quote(account, 'XX'), /Unsupported/)
  time += day - 1
  assert.deepEqual(store.quote(account), us)
  const receipt = store.checkout(account, us, request('pair'))
  time++
  assert.notDeepEqual(store.quote(account).payload.offers, us.payload.offers)
  assert.throws(() => store.checkout(account, us, request('spotlight')), /rotation/)
  // A retry or delayed delivery retains the already approved offer.
  assert.deepEqual(store.checkout(account, us, request('pair')), receipt)
  assert.ok(store.deliver(account, receipt))
  const restored = store.restore(account)
  const pair = us.payload.offers.find((o) => o.sku === 'pair').discs
  assert.deepEqual(
    pair.map((d) => restored.inventory[d.id].level),
    [1, 50],
  )
})

test('every offered model can be bought for earned Dollars and leveled through play', () => {
  let time = start
  const store = createSandbox({ now: () => time })
  const models = new Set()
  const previews = new Set()
  for (let i = 0; i < 365; i++, time += day) {
    const offers = store.quote(account).payload.offers
    const discs = offers.flatMap((o) => o.discs ?? [])
    assert.equal(new Set(discs.map((d) => d.id)).size, 3)
    for (const disc of discs) {
      const path = disc.earnedVia
      assert.ok(path.availableAt >= time && path.availableAt < time + 15 * day)
      const variant = disc.id + '/' + disc.level
      if (previews.has(variant)) continue
      previews.add(variant)
      models.add(disc.id)

      // Fixture an unlocked campaign and the exact earned balance for this listing.
      const save = fresh()
      for (const course of CAMPAIGN) save.completed[course.id] = true
      transact(save, { id: 'earn', reason: 'Round rewards', cash: path.cash })
      assert.equal(buyOffer(save, path.offerId, path.availableAt).disc.id, disc.id)
      assert.equal(save.cash, 100)
      const mode = disc.cyborg ? 'frenzy' : 'realistic'
      for (let n = 0; n < 1500 && save.inventory[disc.id].level < disc.level; n++) {
        awardXP(save, { discId: disc.id, distance: 45, mode, practice: true })
      }
      const earned = stats(save, disc.id)
      for (const key of ['rarity', 'speed', 'glide', 'turn', 'fade', 'cyborg', 'level']) {
        assert.equal(earned[key], disc[key], variant + ' ' + key)
      }
      assert.equal(disc.traits.frenzyOnly, earned.cyborg)
      for (const [key, cost] of Object.entries(disc.traits.influence)) {
        assert.equal(cost, abilityCost({ disc: earned }, key))
      }
      assert.equal(earned.base.glide + disc.upgrades.extraGlide, earned.glide)
    }
  }
  const eligible = CATALOG.filter((d) => !d.starter && !['Secret', 'Limited'].includes(d.rarity))
  assert.deepEqual(models, new Set(eligible.map((d) => d.id)))
  assert.equal(previews.size, eligible.length * 3)
})

test('altered quotes, wrong accounts, unapproved or conflicting checkouts and bad receipts fail closed', () => {
  const store = createSandbox({ now: () => start })
  const quote = store.quote(account)
  const changed = structuredClone(quote)
  changed.payload.offers[0].priceMinor = 0
  assert.throws(() => store.checkout(account, changed, request('pocket')), /signature/)
  assert.throws(() => store.checkout('test_02', quote, request('pocket')), /Approval/)
  assert.throws(
    () => store.checkout(account, quote, { ...request('pocket'), approved: false }),
    /Approval/,
  )
  assert.throws(() => store.checkout(account, quote, request('mystery')), /Unknown offer/)
  const receipt = store.checkout(account, quote, request('pocket'))
  assert.throws(() => store.checkout(account, quote, request('vault', 'pocket')), /already used/)
  assert.throws(() => store.deliver('test_02', receipt), /Unknown receipt/)
  assert.throws(() => store.refund(account, quote), /Unexpected/)
  assert.throws(() => store.deliver(account, createSandbox().quote(account)), /signature/)
  receipt.payload.offer.gems = 500
  assert.throws(() => store.deliver(account, receipt), /signature/)
  assert.deepEqual(store.restore(account), empty)
  assert.equal(store.checkout(account, quote, request('pocket')).payload.offer.gems, 25)
})

test('duplicate delivery and refunds stay idempotent after a checkpoint restart', () => {
  const key = randomBytes(32)
  const store = createSandbox({ now: () => start, key })
  const quote = store.quote(account)
  const a = store.checkout(account, quote, request('pocket'))
  const b = store.checkout(account, quote, request('vault'))
  assert.deepEqual(store.restore(account), empty)
  assert.ok(store.deliver(account, a))
  assert.ok(store.deliver(account, b))
  assert.equal(store.deliver(account, roundTrip(a)), false)
  assert.equal(store.restore(account).gems, 125)
  assert.deepEqual(store.restore('test_02'), empty)
  assert.ok(store.refund(account, a))
  const checkpoint = roundTrip(store.checkpoint())
  const restored = createSandbox({ key, checkpoint })
  assert.equal(restored.restore(account).gems, 100)
  assert.equal(restored.refund(account, a), false)
  assert.equal(restored.deliver(account, a), false)
  assert.equal(restored.deliver(account, b), false)
  assert.ok(restored.refund(account, b))
  assert.deepEqual(restored.restore(account), empty)
  checkpoint.payload.entries.length = 0
  assert.throws(() => createSandbox({ key, checkpoint }), /signature/)
})

test('an invalid clock cannot deliver or refund a pending order', () => {
  let time = start
  const store = createSandbox({ now: () => time })
  const quote = store.quote(account)
  const receipt = store.checkout(account, quote, request('vault'))
  time = NaN
  assert.throws(() => store.checkout(account, quote, request('pair')), /clock/)
  assert.throws(() => store.deliver(account, receipt), /clock/)
  assert.throws(() => store.refund(account, receipt), /clock/)
  assert.deepEqual(store.restore(account), empty)
  time = start + day
  assert.ok(store.deliver(account, receipt))
  assert.equal(store.restore(account).gems, 100)
})

test('refunds cover pending orders and preserve overlapping cosmetic entitlements', () => {
  const store = createSandbox({ now: () => start })
  const quote = store.quote(account)
  const pending = store.checkout(account, quote, request('spotlight'))
  assert.ok(store.refund(account, pending))
  assert.equal(store.deliver(account, pending), false)
  const a = store.checkout(account, quote, request('studio'))
  const b = store.checkout(account, quote, request('studio', 'second'))
  const items = a.payload.offer.cosmetics
  for (const { id, cash, gems } of items) {
    const item = COSMETICS.find((c) => c.id === id)
    assert.deepEqual([cash, gems], [item.cash, item.gems])
  }
  assert.ok(store.deliver(account, a))
  assert.ok(store.deliver(account, b))
  assert.deepEqual(
    store.restore(account).owned,
    items.map((i) => i.id),
  )
  assert.ok(store.refund(account, a))
  assert.deepEqual(
    store.restore(account).owned,
    items.map((i) => i.id),
  )
  assert.ok(store.refund(account, b))
  assert.deepEqual(store.restore(account), empty)
})
