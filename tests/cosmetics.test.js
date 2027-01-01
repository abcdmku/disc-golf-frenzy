import test from 'node:test'
import assert from 'node:assert/strict'
import { applyDesign, COSMETICS, look, quote } from '../src/cosmetics.js'
import { CATALOG, stats } from '../src/discs.js'
import { fresh, transact } from '../src/save.js'

test('every finish, trail and face can be earned, with no change to flight numbers or catalog', () => {
  const save = fresh()
  const before = stats(save)
  const catalog = structuredClone(CATALOG)
  assert.ok(transact(save, { id: 'award', reason: 'Event', cash: 2000, gems: 100 }))
  for (const item of COSMETICS) {
    const design = { [item.key]: item.value, stamp: true, length: 1.8 }
    const approve = item.cash || item.gems ? [item.id] : []
    assert.ok(applyDesign(save, save.equipped, design, approve))
    const after = stats(save)
    assert.equal(after.design[item.key], item.value)
    assert.deepEqual({ ...after, design: undefined }, before)
  }
  assert.deepEqual(CATALOG, catalog)
  assert.equal(new Set(COSMETICS.map((i) => i.id)).size, COSMETICS.length)
})

test('the whole bag shares a one-time unlock. Designs and costs stay separate', () => {
  const save = fresh()
  const design = { face: 'marble', finish: 'iris' }
  const approve = ['face:marble', 'finish:iris']
  const before = structuredClone(save)
  assert.equal(applyDesign(save, 'skip', design, approve), false)
  assert.deepEqual(save, before)
  assert.ok(transact(save, { id: 'gems', reason: 'Achievement', gems: 2 }))
  assert.equal(applyDesign(save, 'skip', design, ['face:marble']), false)
  assert.ok(applyDesign(save, 'skip', design, approve))
  assert.equal(save.cash, 55)
  assert.equal(save.gems, 0)
  assert.equal(save.cosmetics.pip, undefined)
  assert.equal(applyDesign(save, 'skip', design, approve), false)
  assert.deepEqual(quote(save, design), { cash: 0, gems: 0, unlocks: [] })
  assert.ok(applyDesign(save, 'pip', design))
  assert.equal(save.ledger.length, 2)
  assert.deepEqual(save.owned, approve)
})

test('saved art is bounded and unrecognized metadata cannot override stats', () => {
  const save = fresh()
  const design = {
    color: 'not a color',
    face: 'bogus',
    level: 99,
    scale: Infinity,
    length: 42,
    speed: 900,
  }
  assert.equal(applyDesign(save, 'unknown', design), false)
  assert.ok(applyDesign(save, 'skip', design))
  const disc = stats(save)
  assert.deepEqual(look(disc), { ...look(disc, {}), length: 2 })
  assert.equal(disc.level, 1)
  assert.equal(disc.speed, 5)
  assert.ok(!('speed' in disc.design))
})
