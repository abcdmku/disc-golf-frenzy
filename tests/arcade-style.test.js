import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { DISCS, RARITY_COLORS } from '../src/arcade-discs.js'
import { createRun, stepRun } from '../src/arcade-physics.js'
import {
  addGems,
  arcade,
  awardRun,
  buyPower,
  loadout,
  outfit,
  resetArcade,
  selectDisc,
  wearStyle,
} from '../src/arcade-save.js'
import { KINDS, STYLES } from '../src/arcade-style.js'
import { fresh, load, persist } from '../src/save.js'

const plain = { skin: 'basic', flair: { trail: 'ribbon', aura: 'none', impact: 'spark' } }
const everything = KINDS.flatMap((kind) => STYLES[kind].map((style) => ({ kind, ...style })))

function memory() {
  const slots = new Map()
  return {
    getItem: (key) => slots.get(key) ?? null,
    setItem: (key, value) => slots.set(key, String(value)),
  }
}

test('the catalogue has fixed prices that climb with rarity, and a picture of everything', () => {
  assert.deepEqual(KINDS, ['disc', 'trail', 'aura', 'impact'])
  const tiers = Object.keys(RARITY_COLORS)
  for (const kind of KINDS) {
    const list = STYLES[kind]
    assert.equal(new Set(list.map((s) => s.id)).size, list.length)
    // One free default each, except gem discs, which cover the coin disc.
    assert.equal(list.filter((s) => s.gems === 0).length, kind === 'disc' ? 0 : 1)
    for (const [i, s] of list.entries()) {
      assert.ok(Number.isSafeInteger(s.gems) && tiers.includes(s.rarity), s.id)
      assert.ok(s.name && s.text)
      if (i) assert.ok(s.gems > list[i - 1].gems)
      if (i) assert.ok(tiers.indexOf(s.rarity) >= tiers.indexOf(list[i - 1].rarity))
      const picture = kind === 'disc' ? `discs/${s.id}` : `styles/${kind}-${s.id}`
      assert.ok(existsSync(new URL(`../public/arcade/${picture}.webp`, import.meta.url)), picture)
    }
  }
  // Both sets of discs share finishes and pictures, so ids can't clash.
  for (const { id } of STYLES.disc) assert.ok(!DISCS.some((d) => d.id === id))
})

test('a new player wears the free styles and owns nothing else', () => {
  const save = fresh()
  assert.deepEqual(outfit(save), plain)
  assert.deepEqual(arcade(save).styles, {
    disc: [],
    trail: ['ribbon'],
    aura: ['none'],
    impact: ['spark'],
  })
})

test('gems buy each style once at its price, and coins never do', () => {
  for (const { kind, id, gems } of everything) {
    const save = fresh()
    const a = arcade(save)
    a.bank = 1e9
    if (gems) {
      a.gems = gems - 1
      const before = structuredClone(a)
      assert.equal(wearStyle(save, kind, id), false, id)
      assert.deepEqual(a, before)
    }
    a.gems = gems + 7
    assert.equal(wearStyle(save, kind, id), true)
    assert.deepEqual([a.gems, a.bank, a.spent], [7, 1e9, 0])
    assert.ok(a.styles[kind].includes(id))
    assert.equal(wearStyle(save, kind, id), true)
    assert.equal(a.gems, 7)
    assert.equal(a.styles[kind].filter((s) => s === id).length, 1)
  }
})

test('one style per kind is worn, and the free ones are always there to go back to', () => {
  const save = fresh()
  arcade(save).gems = 1000
  arcade(save).bank = 5000
  assert.ok(selectDisc(save, 'dye'))
  assert.ok(wearStyle(save, 'disc', 'lava'))
  assert.ok(wearStyle(save, 'trail', 'pixel'))
  assert.ok(wearStyle(save, 'trail', 'fire'))
  assert.ok(wearStyle(save, 'impact', 'paint'))
  assert.deepEqual(outfit(save), {
    skin: 'lava',
    flair: { trail: 'fire', aura: 'none', impact: 'paint' },
  })
  // Another coin disc goes underneath. The look stays on until it's taken off.
  assert.ok(selectDisc(save, 'swirl'))
  assert.equal(outfit(save).skin, 'lava')
  assert.ok(wearStyle(save, 'disc', null))
  assert.equal(outfit(save).skin, 'swirl')
  assert.ok(wearStyle(save, 'trail', 'ribbon'))
  assert.equal(outfit(save).flair.trail, 'ribbon')
  const { gems } = arcade(save)
  assert.ok(wearStyle(save, 'disc', 'lava'))
  assert.equal(arcade(save).gems, gems)
})

test('made-up kinds and ids can never be bought or worn', () => {
  const save = fresh()
  const a = arcade(save)
  a.gems = 1e6
  const before = structuredClone(a)
  for (const [kind, id] of [
    ['disc', 'gold'],
    ['disc', undefined],
    ['trail', null],
    ['trail', 'halo'],
    ['aura', 'toString'],
    ['hat', 'neon'],
    ['__proto__', 'neon'],
    ['constructor', null],
  ])
    assert.equal(wearStyle(save, kind, id), false, `${kind} ${id}`)
  assert.deepEqual(a, before)
})

test('styles survive a reload and a damaged entry only loses itself', () => {
  const storage = memory()
  const save = load(storage)
  assert.ok(addGems(save, 1200))
  for (const [kind, id] of [
    ['disc', 'eye'],
    ['trail', 'ink'],
    ['aura', 'moons'],
    ['impact', 'works'],
  ])
    assert.ok(wearStyle(save, kind, id))
  assert.ok(persist(save, storage))
  const again = load(storage)
  assert.deepEqual(outfit(again), {
    skin: 'eye',
    flair: { trail: 'ink', aura: 'moons', impact: 'works' },
  })
  assert.deepEqual(arcade(again), arcade(save))
  again.arcade.styles.disc = ['eye', 'eye', 'neon', 'gold', 7, null]
  again.arcade.styles.impact = ['removed-later']
  again.arcade.worn.trail = 'echo'
  const a = arcade(again)
  assert.deepEqual(a.styles, {
    disc: ['eye', 'neon'],
    trail: ['ribbon', 'ink'],
    aura: ['none', 'moons'],
    impact: ['spark'],
  })
  assert.deepEqual(a.worn, { disc: 'eye', trail: 'ribbon', aura: 'moons', impact: 'spark' })
  assert.equal(a.gems, arcade(save).gems)
})

test('saves from before styles keep everything and start with the free ones', () => {
  const old = {
    bank: 900,
    gems: 44,
    spent: 300,
    runs: 31,
    wormholes: 9,
    levels: { launch: 12, bounce: 4, boost: 3, magnet: 2 },
    powers: { warp: 3, gyro: 1 },
    attached: ['gyro', 'warp'],
    slots: 2,
    owned: ['basic', 'glow'],
    skin: 'glow',
    club: 4,
    best: { score: 8, hoops: 7, combo: 6, distance: 90000 },
  }
  const save = { ...fresh(), arcade: structuredClone({ rev: 3, ...old }) }
  const a = arcade(save)
  for (const key of ['bank', 'gems', 'spent', 'runs', 'wormholes', 'levels', 'attached', 'slots'])
    assert.deepEqual(a[key], old[key], key)
  for (const key of ['owned', 'skin', 'club', 'best']) assert.deepEqual(a[key], old[key], key)
  assert.deepEqual([a.powers.warp, a.powers.gyro], [3, 1])
  assert.deepEqual(outfit(save), { ...plain, skin: 'glow' })
})

test('styles never change a flight or what it pays', () => {
  const play = (dress) => {
    const save = fresh()
    Object.assign(arcade(save), { gems: 5000, bank: 5000 })
    assert.ok(selectDisc(save, 'dye'))
    assert.ok(buyPower(save, 'warp'))
    dress(save)
    arcade(save).gems = 10
    const gear = loadout(save)
    const run = createRun({ seed: 11, ...gear })
    while (!run.done && run.time < 120)
      stepRun(run, {
        boost: run.y < 5,
        steer: Math.sin(run.tick / 90),
        use: run.time > 1 ? 'warp' : null,
      })
    assert.ok(run.done && run.jumps === 1)
    return { gear, prize: awardRun(save, run), run }
  }
  const bare = play(() => {})
  for (let i = 0; i < 8; i++) {
    const dressed = play((save) => {
      for (const kind of KINDS)
        assert.ok(wearStyle(save, kind, STYLES[kind][Math.min(i, STYLES[kind].length - 1)].id))
    })
    assert.deepEqual(dressed, bare)
  }
})

test('starting over clears styles along with the other things gems bought', () => {
  const save = fresh()
  const a = arcade(save)
  a.gems = 500
  assert.ok(buyPower(save, 'warp'))
  assert.ok(wearStyle(save, 'disc', 'neon'))
  assert.ok(wearStyle(save, 'aura', 'halo'))
  assert.equal(resetArcade(save), a)
  assert.deepEqual([a.gems, a.powers.warp, a.styles.disc, a.styles.aura], [0, 0, [], ['none']])
  assert.deepEqual(outfit(save), plain)
})
