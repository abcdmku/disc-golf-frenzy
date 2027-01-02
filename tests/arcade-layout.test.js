import test from 'node:test'
import assert from 'node:assert/strict'
import { FOUND, populate, ROW } from '../src/arcade-layout.js'

test('streamed rows are identical across tiny steps, large jumps and biome seams', () => {
  const run = { seed: 0xabc01234, z: 0, objects: [] }
  const list = run.objects
  for (const z of [0, 0.1, 4.99, 5, 6.89, 27, 300, 302, 595, 600, 899.9, 900, 1100, 12001]) {
    run.z = z
    populate(run)
    assert.equal(run.objects, list)
    assert.deepEqual(list, populate({ seed: run.seed, z }))
    assert(list[0].z >= z - 24)
    assert(list.at(-1).z > z + 165)
    // Few enough to read: about five rows in view, never a wall of rings.
    assert(list.length <= 42)
    assert(list.filter((o) => o.type === 'hoop').length <= 10)
    assert.equal(list.length, new Set(list.map((o) => o.id)).size)
  }
  assert.notDeepEqual(list, populate({ seed: run.seed + 1, z: run.z }))
})

test('consumed items keep their state until discarded and never return', () => {
  const run = { seed: 0, z: 0 }
  const item = populate(run).find((o) => o.type === 'coin')
  item.hit = true
  run.z = item.z + 24
  assert.equal(populate(run)[0], item)
  assert(item.hit)
  for (run.z += 0.1; run.z < 2000; run.z += 39) assert(populate(run).every((o) => o.id > item.id))
})

test('gates remain steerable, split routes stay clear and pickups do not overlap', () => {
  const seen = new Set()
  const radius = (o) => (o.type === 'hoop' ? o.r * 1.22 : o.r)
  for (let seed = 0; seed < 64; seed++) {
    const run = { seed, z: 0 }
    let last
    // Two full circuits per seed, including the return to the beach.
    for (run.z = 0; run.z < 1800; run.z += ROW * 4) {
      const objects = populate(run)
      const hoops = objects.filter((o) => o.type === 'hoop')
      for (let z = run.z; z < run.z + ROW * 4; z += ROW) {
        const row = hoops.filter((o) => o.z >= z && o.z < z + ROW)
        assert(row.length === 1 || row.length === 2)
        const [main, fork] = row
        if (fork) {
          assert.equal(main.row, fork.row)
          assert.equal(main.z, fork.z)
        }
        if (last) {
          assert.equal(main.z - last.z, ROW)
          assert(Math.abs(main.x - last.x) <= 6)
        } else {
          assert.equal(main.x, 0)
          assert.equal(main.y, 8)
          assert(main.r >= 4)
        }
        last = main
      }
      for (let i = 0; i < objects.length; i++) {
        const a = objects[i]
        if (a.type !== 'gem') seen.add(a.type)
        assert(Math.abs(a.x) <= 13 && a.y > 0 && a.y < 35)
        if (a.type === 'hoop') {
          assert(a.y > radius(a))
          assert(Math.abs(a.x) + radius(a) <= 13)
        }
        for (let j = i + 1; j < objects.length; j++) {
          const b = objects[j]
          assert(a.z <= b.z)
          if (b.z - a.z > 12) break
          assert(Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) > radius(a) + radius(b))
        }
      }
    }
  }
  // A gem or a fever charge may turn up too. Their own test covers how often.
  for (const rare of ['gem', 'wild']) seen.delete(rare)
  assert.deepEqual(seen, new Set(['hoop', 'coin', 'trampoline', 'bomb', 'rocket']))
})

test('each gap holds one toy, apart from the opening runway that catches every launch', () => {
  for (let seed = 0; seed < 64; seed++) {
    const run = { seed, z: 0 }
    const seen = new Map()
    for (run.z = 0; run.z < 1500; run.z += 100)
      for (const o of populate(run)) if (!['hoop', 'coin', 'wild'].includes(o.type)) seen.set(o.id, o)
    const rows = Map.groupBy(seen.values(), (o) => o.row)
    for (const [row, toys] of rows) {
      if (row === 2 || row === 3) assert(toys.every((o) => o.type === 'trampoline' && Math.abs(o.x) < 1))
      else assert.equal(toys.length, 1)
    }
  }
})

test('borrowed powers only turn up when asked for, and change nothing else', () => {
  const given = new Map()
  for (let seed = 0; seed < 300; seed++) {
    const plain = populate({ seed, z: 2000 }),
      more = populate({ seed, z: 2000, finds: true })
    assert(!plain.some((o) => o.type === 'power'))
    const where = (list) => list.filter((o) => o.type !== 'power').map((o) => [o.type, o.x, o.y, o.z].join())
    assert.deepEqual(where(more), where(plain))
    for (const o of more) if (o.type === 'power') given.set(o.gives, (given.get(o.gives) ?? 0) + 1)
  }
  assert.deepEqual([...given.keys()].sort(), [...FOUND].sort())
})

test('fever charges are rare, gems rarer still, and neither is out of reach', () => {
  let gems = 0,
    charges = 0,
    rows = 0
  for (let seed = 0; seed < 400; seed++) {
    const seen = new Map()
    const run = { seed, z: 0 }
    for (run.z = 0; run.z < 3600; run.z += 100) for (const o of populate(run)) seen.set(o.id, o)
    rows += new Set([...seen.values()].map((o) => o.row)).size
    for (const o of seen.values()) {
      if (o.type !== 'gem' && o.type !== 'wild') continue
      if (o.type === 'gem') gems++
      else charges++
      assert(o.row > 5 && Math.abs(o.x) <= 9 && o.y < 12)
    }
  }
  assert(charges > 0 && charges / rows < 0.0015, `${charges} charges in ${rows} rows`)
  assert(gems > 0 && gems < charges * 0.7, `${gems} gems, ${charges} charges`)
})
