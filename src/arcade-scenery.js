import * as T from 'three'
import { landAt } from './arcade-journey.js'
import { build, waveTime } from './arcade-models.js'
import { dress, scan, scanTime } from './arcade-scans.js'
import { follow } from './arcade-bend.js'
import { groundAt } from './arcade-world.js'

const { sin, cos, PI, floor, abs } = Math
const TAU = PI * 2
const CHUNK = 24
// Repeatable randomness from a place on the track.
const dice = (a, b, c) => {
  let n = Math.imul(a + 7, 374761393) ^ Math.imul(b + 13, 668265263) ^ Math.imul(c + 29, 1103515245)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

// What stands where. n: how many per 24 m, x: distance from the middle of the
// road, s: size, y: height above the ground, tint: colour range.
// `dress` picks a recolouring from arcade-scans.js, `face` turns a one-sided
// cliff towards the road, `sink` buries its foot, `tall` stretches it.
// `leaf` dresses the foliage, and `near` says how close the detailed mesh shows.
// `over` pieces span the road, one every few chunks. spin and drift animate.
export const PLACES = [
  [
    {
      model: 'oak',
      dress: 'mossy',
      leaf: 'leaf',
      n: 1.2,
      x: [24, 105],
      s: [13, 23],
      tint: [0xb9cf86, 0xfff6c0],
    },
    {
      model: 'ash',
      dress: 'mossy',
      leaf: 'leaf',
      n: 1.3,
      x: [22, 110],
      s: [12, 20],
      tint: [0x9cc98a, 0xf2ffb0],
    },
    {
      model: 'spread',
      dress: 'mossy',
      leaf: 'blossom',
      n: 0.5,
      x: [22, 60],
      s: [10, 15],
      tint: [0xffd0dc, 0xffffff],
    },
    {
      model: 'fir',
      dress: 'mossy',
      leaf: 'needle',
      n: 0.9,
      x: [44, 130],
      s: [17, 30],
      tint: [0xa9cfae, 0xf0ffd6],
    },
    {
      model: 'grass',
      dress: 'plain',
      leaf: 'blade',
      near: 20,
      far: 100,
      n: 46,
      x: [14.4, 34],
      s: [1.5, 3],
    },
    {
      model: 'gazania',
      dress: 'plain',
      leaf: 'flower',
      near: 34,
      far: 140,
      n: 6,
      x: [15, 28],
      s: [1.3, 2.4],
    },
    {
      model: 'periwinkle',
      dress: 'plain',
      leaf: 'flower',
      near: 34,
      far: 140,
      n: 6,
      x: [15, 28],
      s: [1.4, 2.6],
    },
    {
      model: 'fern',
      dress: 'plain',
      leaf: 'leaf',
      near: 34,
      far: 130,
      n: 1.6,
      x: [17, 34],
      s: [2, 3.4],
    },
    { model: 'basket', n: 0.24, x: [18.5, 23], s: [1.05, 1.2] },
    { model: 'mossrock_1', dress: 'stone', n: 0.45, x: [18.5, 46], s: [2, 5], sink: 0.12 },
    { model: 'mossrock_4', dress: 'stone', n: 0.35, x: [18, 60], s: [2, 4.5], sink: 0.12 },
    { model: 'tree_stump_01', dress: 'mossy', n: 0.15, x: [20, 32], s: [4, 6], sink: 0.08 },
  ],
  [
    { model: 'giant', dress: 'mossy', n: 1.5, x: [25, 78], s: [0.8, 1.35], tall: [1.35, 1.8] },
    // Crowns for the giants, far overhead.
    {
      model: 'ash',
      dress: 'mossy',
      leaf: 'leaf',
      only: true,
      n: 2.6,
      x: [16, 92],
      s: [46, 70],
      y: [34, 66],
      tint: [0xa9d98a, 0xffffc0],
    },
    {
      model: 'oak',
      dress: 'mossy',
      leaf: 'deepleaf',
      n: 0.9,
      x: [21, 60],
      s: [14, 24],
      tint: [0xa9c98a, 0xf4ffc0],
    },
    {
      model: 'spread',
      dress: 'mossy',
      leaf: 'deepleaf',
      n: 0.8,
      x: [20, 50],
      s: [11, 18],
      tint: [0x9fc48a, 0xeaffb8],
    },
    {
      model: 'fir',
      dress: 'mossy',
      leaf: 'needle',
      n: 1.4,
      x: [30, 90],
      s: [22, 38],
      tint: [0x9cc4a2, 0xe6ffd0],
    },
    {
      model: 'fern',
      dress: 'plain',
      leaf: 'deepleaf',
      near: 36,
      far: 120,
      n: 7,
      x: [15.2, 30],
      s: [2, 4],
    },
    {
      model: 'grass',
      dress: 'plain',
      leaf: 'blade',
      near: 18,
      far: 70,
      n: 10,
      x: [15, 26],
      s: [0.7, 1.4],
      tint: [0x8fb080, 0xd8f0b0],
    },
    {
      model: 'root_cluster_01',
      dress: 'mossy',
      n: 0.35,
      x: [22, 32],
      s: [9, 15],
      face: true,
      sink: 0.1,
    },
    { model: 'mossrock_2', dress: 'stone', n: 0.9, x: [18, 40], s: [2.5, 7], sink: 0.12 },
    { model: 'mossrock_4', dress: 'stone', n: 0.5, x: [18, 40], s: [2.5, 6], sink: 0.12 },
    { model: 'tree_stump_01', dress: 'mossy', n: 0.4, x: [19, 30], s: [5, 9], sink: 0.08 },
    { model: 'dead_tree_trunk_02', dress: 'mossy', n: 0.4, x: [20, 32], s: [9, 16], sink: 0.03 },
    { model: 'log', dress: 'mossy', over: 5, s: [1, 1.1], lift: 17 },
  ],
  [
    {
      model: 'namaqualand_cliff_02',
      dress: 'red',
      n: 0.5,
      x: [38, 62],
      s: [36, 54],
      face: true,
      sink: 0.1,
    },
    { model: 'mountainside', dress: 'red', n: 0.3, x: [60, 84], s: [44, 62], face: true, sink: 0.1 },
    {
      model: 'namaqualand_cliff_01',
      dress: 'red',
      n: 0.45,
      x: [25, 40],
      s: [14, 24],
      face: true,
      sink: 0.08,
    },
    { model: 'hoodoo', dress: 'red', n: 0.55, x: [24, 62], s: [0.5, 1.15] },
    { model: 'namaqualand_boulder_02', dress: 'red', n: 0.4, x: [18.5, 30], s: [5, 10], sink: 0.06 },
    { model: 'namaqualand_boulder_04', dress: 'red', n: 0.6, x: [17.5, 44], s: [2, 7], sink: 0.15 },
    { model: 'namaqualand_boulder_06', dress: 'red', n: 0.6, x: [17.5, 44], s: [2, 7], sink: 0.15 },
    { model: 'quiver_tree_02', dress: 'plain', n: 0.5, x: [18.5, 36], s: [5, 9] },
    { model: 'quiver_tree_01', dress: 'plain', n: 0.35, x: [20, 44], s: [8, 13] },
    { model: 'redArch', dress: 'red', over: 5, s: [1, 1.15] },
  ],
  [
    {
      model: 'namaqualand_cliff_02',
      dress: 'ice',
      n: 0.45,
      x: [40, 66],
      s: [36, 54],
      face: true,
      sink: 0.1,
      tall: [1, 1.6],
    },
    {
      model: 'mountainside',
      dress: 'ice',
      n: 0.35,
      x: [58, 88],
      s: [44, 66],
      face: true,
      sink: 0.1,
      tall: [1, 1.4],
    },
    {
      model: 'namaqualand_boulder_03',
      dress: 'ice',
      n: 0.8,
      x: [20, 52],
      s: [4, 13],
      sink: 0.15,
      tall: [1, 2.6],
    },
    {
      model: 'namaqualand_boulder_04',
      dress: 'ice',
      n: 0.8,
      x: [18, 48],
      s: [3, 9],
      sink: 0.15,
      tall: [1, 2],
    },
    { model: 'boulder_01', dress: 'ice', n: 0.5, x: [18, 40], s: [3, 9], sink: 0.1, tall: [1, 1.8] },
    { model: 'iceArch', dress: 'ice', over: 5, s: [1, 1.1] },
  ],
  [
    {
      model: 'namaqualand_cliff_02',
      dress: 'basalt',
      n: 0.45,
      x: [40, 66],
      s: [36, 56],
      face: true,
      sink: 0.1,
      tall: [1, 1.5],
    },
    {
      model: 'mountainside',
      dress: 'basalt',
      n: 0.4,
      x: [56, 84],
      s: [44, 66],
      face: true,
      sink: 0.1,
      tall: [1, 1.5],
    },
    { model: 'seaStack', dress: 'basalt', n: 0.35, x: [34, 72], s: [0.5, 1.1] },
    { model: 'boulder_01', dress: 'basalt', n: 0.8, x: [18, 44], s: [3, 10], sink: 0.12 },
    { model: 'namaqualand_boulder_02', dress: 'basalt', n: 0.4, x: [19, 32], s: [6, 11], sink: 0.06 },
    { model: 'lavaArch', dress: 'basalt', over: 6, s: [1, 1.12] },
  ],
  [
    { model: 'seaStack', dress: 'wet', n: 0.5, x: [36, 95], s: [0.5, 1.25], y: -4 },
    { model: 'coast_rocks_05', dress: 'wet', n: 0.5, x: [26, 50], s: [14, 26], y: -2.5 },
    { model: 'coastal_cliff_02', dress: 'wet', n: 0.16, x: [80, 120], s: [90, 130], face: true, y: -6 },
    { model: 'ship', dress: 'plain', n: 0.1, x: [46, 74], s: [40, 52], y: -2.5, toss: true },
    { model: 'ocean_buoy', dress: 'plain', n: 0.25, x: [21, 34], s: [6, 9], y: -1.5, toss: true },
    { model: 'breaker', over: 4, s: [1, 1.15], flip: true, sway: true },
  ],
  [
    { model: 'whale', dress: 'sea', n: 0.14, x: [30, 62], s: [26, 40], y: [-4, 20], swim: 1 },
    { model: 'ray', dress: 'sea', n: 0.3, x: [20, 46], s: [8, 15], y: [2, 26], swim: 1.6 },
  ],
  [
    {
      model: 'voyager',
      dress: 'plain',
      glow: 0.5,
      n: 0.12,
      x: [24, 48],
      s: [16, 24],
      y: [2, 30],
      spin: 0.12,
      free: true,
    },
    {
      model: 'cassini',
      dress: 'plain',
      glow: 0.5,
      n: 0.12,
      x: [24, 48],
      s: [16, 24],
      y: [2, 30],
      spin: 0.14,
      free: true,
    },
    {
      model: 'lander',
      dress: 'plain',
      glow: 0.5,
      n: 0.1,
      x: [22, 40],
      s: [10, 14],
      y: [0, 24],
      spin: 0.16,
      free: true,
    },
    {
      model: 'shuttle',
      dress: 'plain',
      glow: 0.4,
      n: 0.08,
      x: [30, 50],
      s: [26, 34],
      y: [0, 26],
      spin: 0.06,
      free: true,
    },
  ],
  [
    {
      model: 'moon_rock_01',
      dress: 'moon',
      n: 1.2,
      x: [22, 90],
      s: [5, 30],
      y: [-30, 50],
      spin: 0.4,
      free: true,
    },
    {
      model: 'moon_rock_03',
      dress: 'moon',
      n: 1.2,
      x: [20, 90],
      s: [4, 26],
      y: [-30, 50],
      spin: 0.5,
      free: true,
    },
    {
      model: 'moon_rock_04',
      dress: 'moon',
      n: 1.6,
      x: [18, 70],
      s: [2, 12],
      y: [-16, 40],
      spin: 0.8,
      free: true,
    },
    {
      model: 'moon_rock_06',
      dress: 'moon',
      n: 1.6,
      x: [18, 70],
      s: [2, 12],
      y: [-16, 40],
      spin: 0.8,
      free: true,
    },
  ],
  [
    {
      model: 'moon_rock_01',
      dress: 'geode',
      n: 0.5,
      x: [24, 80],
      s: [5, 22],
      y: [-24, 44],
      spin: 0.3,
      free: true,
    },
    {
      model: 'moon_rock_06',
      dress: 'geode',
      n: 0.7,
      x: [20, 70],
      s: [2, 11],
      y: [-16, 36],
      spin: 0.5,
      free: true,
    },
    { model: 'star', n: 3, x: [20, 110], s: [0.25, 1.2], y: [-40, 70], free: true, pulse: true },
  ],
  [
    ...[
      ['marble_bust_01', 0.3, [10, 24]],
      ['horse_head', 0.25, [10, 22]],
      ['lion_head', 0.25, [10, 24]],
      ['chess_knight', 0.25, [9, 20]],
      ['chess_king', 0.2, [10, 20]],
      ['horse_statue_01', 0.25, [12, 24]],
    ].map(([model, n, s]) => ({
      model,
      dress: 'chrome',
      n,
      x: [20, 60],
      s,
      y: [-10, 38],
      spin: 0.35,
      free: true,
    })),
  ],
  lostThings().map((name) => ({
    model: `lost_${name}`,
    dress: 'lost',
    n: 0.24,
    x: [4, 30],
    s: [1.2, 3],
    y: [-4, 24],
    spin: 0.3,
    free: true,
    drift: true,
  })),
]
// Small things nobody should find out here.
function lostThings() {
  return (
    'rubber_duck_toy alarm_clock schoolchair garden_gnome lightbulb korean_public_payphone pocket_watch ' +
    'carved_wooden_elephant concrete_cat_statue lantern television ladder_sectioned round_spectacles ukulele gamepad'
  ).split(' ')
}

export function createScenery(root, settings, stage) {
  const low = settings.quality === 'low'
  const reach = low ? 250 : 400
  const pools = new Map()
  const abort = new AbortController()
  const pose = new T.Object3D()
  const tint = new T.Color(),
    other = new T.Color()
  let dirty = true,
    closed = false

  // Count the most copies any stretch of road could ask for.
  const room = {}
  for (const rules of PLACES)
    for (const r of rules) {
      const chunks = Math.ceil((reach + 60) / CHUNK) + 1
      r.key = [r.model, r.dress, r.leaf, r.only && 'crown'].filter(Boolean).join(':')
      room[r.key] =
        (room[r.key] ?? 0) + (r.over ? Math.ceil(chunks / r.over) + 2 : Math.ceil(r.n) * 2 * chunks)
    }
  // Two meshes per part: copies close enough to throw a visible shadow, and
  // everything else, which scanned models draw with a smaller mesh. Only the
  // first joins the shadow pass.
  function stock(name, near, far = near) {
    if (closed) return
    const meshes = [near, far].flatMap((parts, i) =>
      parts.map(({ geometry, material, leaf }) => {
        const mesh = new T.InstancedMesh(geometry, follow(material), room[name])
        const lit = !material.isMeshBasicMaterial
        mesh.count = 0
        mesh.frustumCulled = false
        mesh.castShadow = !i && lit && !low
        mesh.receiveShadow = lit
        if (leaf) mesh.setColorAt(0, tint.set(0xffffff))
        Object.assign(mesh.userData, { leaf, near: !i })
        return mesh
      }),
    )
    stage.admit(meshes, () => {
      if (closed) return
      root.add(...meshes)
      pools.set(name, meshes)
      dirty = true
    })
  }
  // Fetch or sculpt lands just before they're needed.
  const scans = new Map()
  const asked = new Set()
  const queue = []
  const failed = new Set()
  let waiting = 0
  function want(land) {
    for (const { model, dress: look, key, glow, leaf, only } of PLACES[land] ?? []) {
      if (asked.has(key)) continue
      asked.add(key)
      const missing = (e) => {
        failed.add(key)
        if (!closed) console.warn('Scenery unavailable', e.message)
      }
      if (look) {
        if (!scans.has(model)) {
          waiting++
          scans.set(
            model,
            scan(model, abort.signal).finally(() => waiting--),
          )
        }
        scans
          .get(model)
          .then(({ near, far }) => {
            const wear = new Map()
            const wrap = ({ geometry, source }) => {
              const leafy = leaf && source.name.startsWith('leaves')
              if (!wear.has(source)) wear.set(source, dress(source, leafy ? leaf : look, glow))
              return { geometry, material: wear.get(source), leaf: !leaf || leafy ? 'all' : 'bark' }
            }
            const shown = (parts) => parts.map(wrap).filter((p) => !only || p.leaf === 'all')
            stock(key, shown(near), shown(far))
          })
          .catch(missing)
      } else queue.push(model)
    }
  }

  let window = '',
    edge = 0
  function update({ run, clock, phase }, { rate, warp, land }) {
    // This land first, then the next, then as far as a wormhole could jump.
    want(land)
    if (waiting < 4) want(land + 1)
    if (waiting < 2) want(land + 2)
    if (queue.length) {
      const name = queue.shift()
      stock(name, build(name))
    }
    waveTime.value = settings.reduced ? 0 : clock
    scanTime.value = settings.reduced ? 0 : clock
    const first = floor(run.z / CHUNK) - 2
    edge = -(first + 2) * CHUNK
    const key = [first, rate, warp.toFixed(4), run.seed].join()
    const fresh = dirty || key !== window
    window = key
    dirty = false
    const time = settings.reduced ? 0 : clock
    for (const meshes of pools.values())
      for (const m of meshes) if (fresh || m.userData.moving) m.count = 0
    const moving = new Set()
    const last = first + Math.ceil((reach + 60) / CHUNK)
    for (let c = first; c <= last; c++) {
      if (c < 0) continue
      const middle = (c + 0.5) * CHUNK
      const at = landAt(middle * rate + warp)
      PLACES[at].forEach((r, k) => {
        const meshes = pools.get(r.key)
        if (!meshes) return
        const moves = !!(r.spin || r.roll || r.drift || r.pulse || r.sway || r.toss || r.swim)
        if (moves) moving.add(r.key)
        else if (!fresh && !meshes[0].userData.moving) return
        const roll = (n) => dice(c, k * 37 + n, at + run.seed)
        if (r.over) {
          // The opening stretch stays clear so you can see where you're going.
          if (c % r.over !== 2 % r.over || c < 3) return
          const s = r.s[0] + (r.s[1] - r.s[0]) * roll(1)
          pose.position.set(0, r.lift ?? 0, -middle)
          pose.rotation.set(
            0,
            r.flip && roll(2) > 0.5 ? PI : 0,
            r.roll ? time * r.roll * (c % 2 ? 1 : -1) + c * 0.3 : 0,
          )
          if (r.sway) pose.position.y = 1.5 * sin(time * 0.9 + c)
          pose.scale.setScalar(s)
          place(meshes, r, roll(3))
          return
        }
        for (const side of [-1, 1]) {
          const count = floor(r.n) + (roll(side * 3 + 11) < r.n % 1 ? 1 : 0)
          for (let i = 0; i < count; i++) {
            const q = (n) => roll(50 + (side > 0 ? 400 : 0) + i * 11 + n)
            const x = side * (r.x[0] + (r.x[1] - r.x[0]) * q(1) ** 1.35)
            const z = (c + q(2)) * CHUNK
            if (r.far && z > run.z + r.far) continue
            const s = r.s[0] + (r.s[1] - r.s[0]) * q(3)
            let y = Array.isArray(r.y)
              ? r.y[0] + (r.y[1] - r.y[0]) * q(4)
              : groundAt(at, x, -z) + (r.y ?? 0)
            if (r.drift) y += 1.6 * sin(time * 0.4 + q(5) * TAU)
            if (r.sink) y -= r.sink * s
            if (r.toss) y += 1.3 * sin(time * 0.9 + q(5) * TAU)
            if (r.swim) y += s * 0.12 * sin(time * 0.5 * r.swim + q(5) * TAU)
            pose.position.set(x, y, -z)
            if (r.free)
              pose.rotation.set(
                q(6) * TAU + time * (r.spin ?? 0) * (q(7) - 0.3),
                q(8) * TAU + time * (r.spin ?? 0) * 0.7,
                q(9) * TAU,
              )
            else if (r.face) pose.rotation.set(0, -side * (PI / 2 - 0.45) + (q(6) - 0.5) * 0.7, 0)
            else if (r.toss)
              pose.rotation.set(
                0.09 * sin(time * 0.8 + q(5) * TAU),
                q(6) * TAU,
                0.13 * sin(time * 0.63 + q(7) * TAU),
              )
            else if (r.swim)
              pose.rotation.set(
                0.16 * sin(time * 0.5 * r.swim + q(5) * TAU + 1.4),
                (side > 0 ? 0.35 : -0.35) + q(6) * 0.5,
                0.14 * sin(time * 0.9 * r.swim + q(7) * TAU),
              )
            else pose.rotation.set(0, q(6) * TAU, 0)
            pose.scale.setScalar(s * (r.pulse ? 1 + 0.25 * sin(time * 2.2 + q(5) * TAU) : 1))
            if (r.tall) pose.scale.y *= r.tall[0] + (r.tall[1] - r.tall[0]) * q(8)
            place(meshes, r, q(10))
          }
        }
      })
    }
    for (const [name, meshes] of pools)
      for (const m of meshes) {
        m.userData.moving = moving.has(name)
        m.visible = m.count > 0
        m.instanceMatrix.needsUpdate = true
        if (m.instanceColor) m.instanceColor.needsUpdate = true
      }
  }
  function place(meshes, r, shade) {
    pose.updateMatrix()
    const near = pose.position.z > edge - (low ? (r.over ? 75 : 18) : (r.near ?? 62))
    for (const m of meshes) {
      if (m.userData.near !== near || m.count >= m.instanceMatrix.count) continue
      if (m.userData.leaf)
        m.setColorAt(
          m.count,
          r.tint && m.userData.leaf !== 'bark'
            ? tint.set(r.tint[0]).lerp(other.set(r.tint[1]), shade)
            : tint.setScalar(r.dress ? 0.82 + 0.34 * shade : 1),
        )
      m.setMatrixAt(m.count++, pose.matrix)
    }
  }
  return {
    update,
    // Has everything for this land arrived, or failed for good?
    settled: (land) => (PLACES[land] ?? []).every(({ key }) => pools.has(key) || failed.has(key)),
    dispose() {
      closed = true
      abort.abort()
    },
  }
}
