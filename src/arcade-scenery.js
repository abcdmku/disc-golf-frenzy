import * as T from 'three'
import { SPAN, effort, landAt, project, roadDepth } from './arcade-journey.js'
import { build } from './arcade-models.js'
import { dress, scan, scanTime } from './arcade-scans.js'
import { follow } from './arcade-bend.js'
import { groundAt } from './arcade-world.js'

const { sin, cos, PI, floor, abs, max, min, hypot, ceil } = Math
const TAU = PI * 2
const CHUNK = 24
const GROVE_SWING = 0.75
// Repeatable randomness from a place on the track.
const dice = (a, b, c) => {
  let n = Math.imul(a + 7, 374761393) ^ Math.imul(b + 13, 668265263) ^ Math.imul(c + 29, 1103515245)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

// Each forest giant gets a double layer of foliage on its own trunk.
// A fallen log is caught between two of them.
const giant = {
  model: 'giant',
  dress: 'mossy',
  band: [6, 0],
  x: [26, 53],
  s: [1.1, 1.34],
  tall: [1.2, 1.5],
}
const crowns = ['ash', 'oak'].map((model) => ({
  model,
  dress: 'mossy',
  leaf: 'leaf',
  only: true,
  tint: [0x689990, 0xe6da90],
  band: giant.band,
}))
const log = { model: 'log', dress: 'mossy', over: 18, s: [1.04, 1.13], lift: 32.5 }

// What stands where. n: how many per 24 m, x: distance from the middle of the
// road, s: size, y: height above the ground, tint: colour range.
// `dress` picks a recolouring from arcade-scans.js, `face` turns a one-sided
// cliff towards the road, `sink` buries its foot, `tall` stretches it.
// `leaf` dresses the foliage, and `near` says how close the detailed mesh shows.
// `over` pieces span the road, one every few chunks. `site` occurs once in a land.
// `band` reserves a slot every [period, offset] chunks on one side and a
// second slot half a period later on the other. Never bunch up big silhouettes.
// A grove follows an irregular line of trees along one bank. At its thickest
// the trunks stand close to the road and the opposite hillside opens up.
export const PLACES = [
  [
    {
      model: 'oak',
      dress: 'mossy',
      leaf: 'leaf',
      n: 1.1,
      grove: true,
      near: 46,
      sink: 0.028,
      x: [26, 94],
      s: [15, 27],
      tint: [0x7e9887, 0xf8d98e],
    },
    {
      model: 'ash',
      dress: 'mossy',
      leaf: 'leaf',
      n: 1.15,
      grove: true,
      near: 46,
      sink: 0.03,
      x: [24, 76],
      s: [12, 19],
      tint: [0x719da5, 0xe4d2a9],
    },
    {
      model: 'spread',
      dress: 'mossy',
      leaf: 'blossom',
      n: 0.36,
      grove: true,
      sink: 0.025,
      x: [23, 41],
      s: [10, 16],
      tint: [0xa5aec8, 0xfcebdc],
    },
    {
      model: 'fir',
      dress: 'mossy',
      leaf: 'needle',
      n: 0.96,
      x: [48, 128],
      s: [22, 41],
      sink: 0.025,
      tall: [0.77, 1.04],
      tint: [0x719495, 0xc6d4bb],
    },
    {
      model: 'grass',
      dress: 'plain',
      leaf: 'blade',
      near: 20,
      far: 100,
      n: 26,
      x: [14.4, 34],
      s: [1.5, 3],
      tint: [0x99aa8d, 0xffefbc],
    },
    {
      model: 'gazania',
      dress: 'plain',
      leaf: 'flower',
      near: 34,
      far: 140,
      n: 5,
      grove: true,
      x: [15, 25],
      s: [1.5, 2.9],
    },
    {
      model: 'periwinkle',
      dress: 'plain',
      leaf: 'flower',
      near: 34,
      far: 140,
      n: 5,
      grove: true,
      x: [15, 28],
      s: [1.5, 3],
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
    { model: 'basket', site: -0.21, x: [20, 23], s: [1.05, 1.2] },
    { model: 'basket', site: 0.72, x: [21, 24], s: [1.05, 1.2] },
    { model: 'mossrock_1', dress: 'stone', n: 0.45, x: [18.5, 46], s: [2, 5], sink: 0.12 },
    { model: 'mossrock_4', dress: 'stone', n: 0.35, x: [18, 60], s: [2, 4.5], sink: 0.12 },
    { model: 'tree_stump_01', dress: 'mossy', n: 0.15, x: [20, 32], s: [4, 6], sink: 0.08 },
  ],
  [
    giant,
    ...crowns,
    { model: 'periwinkle', dress: 'plain', leaf: 'flower', n: 1, x: [16, 27], s: [1.2, 2.1], far: 78 },
    {
      model: 'oak',
      dress: 'mossy',
      leaf: 'deepleaf',
      n: 1.05,
      grove: true,
      near: 46,
      sink: 0.028,
      x: [23, 71],
      s: [16, 29],
      tint: [0x71968c, 0xe3cd84],
    },
    {
      model: 'spread',
      dress: 'mossy',
      leaf: 'deepleaf',
      n: 0.85,
      grove: true,
      near: 46,
      sink: 0.025,
      x: [21, 46],
      s: [11, 21],
      tint: [0x739d89, 0xeed795],
    },
    {
      model: 'fir',
      dress: 'mossy',
      leaf: 'needle',
      n: 1,
      x: [32, 79],
      s: [30, 48],
      sink: 0.025,
      tall: [0.85, 1.15],
      tint: [0x598e89, 0xabbeaa],
    },
    {
      model: 'fern',
      dress: 'plain',
      leaf: 'deepleaf',
      near: 36,
      far: 120,
      n: 6,
      grove: true,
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
    { model: 'fir', dress: 'mossy', leaf: 'needle', n: 0.9, x: [19, 46], s: [5, 10], far: 150 },
    log,
  ],
  [
    {
      model: 'namaqualand_cliff_02',
      dress: 'red',
      band: [12, 0],
      x: [49, 72],
      s: [58, 78],
      face: true,
      sink: 0.1,
    },
    {
      model: 'mountainside',
      dress: 'red',
      band: [12, 2],
      x: [70, 96],
      s: [67, 87],
      face: true,
      sink: 0.1,
    },
    {
      model: 'namaqualand_cliff_01',
      dress: 'red',
      n: 0.2,
      x: [27, 45],
      s: [16, 28],
      face: true,
      sink: 0.08,
    },
    { model: 'hoodoo', dress: 'red', band: [10, 4], x: [34, 51], s: [1.1, 1.55], sink: 1.3 },
    { model: 'hoodoo', dress: 'red', band: [10, 5], x: [27, 35], s: [0.53, 0.96], sink: 0.8 },
    { model: 'namaqualand_boulder_02', dress: 'red', n: 0.4, x: [18.5, 30], s: [5, 10], sink: 0.12 },
    { model: 'namaqualand_boulder_04', dress: 'red', n: 0.6, x: [17.5, 40], s: [2, 7], sink: 0.2 },
    { model: 'namaqualand_boulder_06', dress: 'red', n: 0.6, x: [17.5, 40], s: [2, 7], sink: 0.2 },
    { model: 'quiver_tree_02', dress: 'plain', n: 0.5, x: [18.5, 36], s: [5, 9], sink: 0.08 },
    { model: 'quiver_tree_01', dress: 'plain', n: 0.35, x: [20, 44], s: [8, 13], sink: 0.08 },
    { model: 'redArch', dress: 'red', over: 21, s: [1.65, 1.75], tall: [1.13, 1.2] },
  ],
  [
    {
      model: 'namaqualand_cliff_02',
      dress: 'ice',
      band: [16, 0],
      x: [53, 78],
      s: [65, 89],
      face: true,
      sink: 0.1,
      tall: [1, 1.6],
    },
    {
      model: 'mountainside',
      dress: 'ice',
      band: [16, 3],
      x: [72, 95],
      s: [78, 96],
      face: true,
      sink: 0.1,
      tall: [1, 1.4],
    },
    {
      model: 'namaqualand_boulder_03',
      dress: 'ice',
      band: [8, 1],
      x: [32, 44],
      s: [12, 16],
      sink: 0.27,
      tall: [1.9, 2.7],
    },
    {
      model: 'namaqualand_boulder_04',
      dress: 'ice',
      n: 0.65,
      grove: true,
      x: [18, 48],
      s: [3, 9],
      sink: 0.23,
      tall: [1, 2],
    },
    { model: 'boulder_01', dress: 'ice', n: 0.5, x: [18, 40], s: [3, 9], sink: 0.1, tall: [1, 1.8] },
    { model: 'iceArch', dress: 'ice', over: 25, s: [1.6, 1.7], tall: [1.1, 1.15] },
  ],
  [
    {
      model: 'namaqualand_cliff_02',
      dress: 'basalt',
      band: [20, 0],
      x: [54, 78],
      s: [72, 94],
      face: true,
      sink: 0.1,
      tall: [1, 1.5],
    },
    {
      model: 'mountainside',
      dress: 'basalt',
      band: [20, 3],
      x: [73, 96],
      s: [82, 101],
      face: true,
      sink: 0.1,
      tall: [1, 1.5],
    },
    { model: 'seaStack', dress: 'basalt', band: [20, 16], x: [42, 82], s: [0.97, 1.52] },
    { model: 'boulder_01', dress: 'basalt', n: 0.8, x: [18, 44], s: [3, 10], sink: 0.12 },
    { model: 'namaqualand_boulder_02', dress: 'basalt', n: 0.4, x: [19, 32], s: [6, 11], sink: 0.06 },
    { model: 'lavaArch', dress: 'basalt', over: 29, s: [1.6, 1.7], tall: [1.26, 1.3], shift: -4.1 },
  ],
  [
    // A needle, then a high cape and a low reef, with open water between.
    stack(-0.15, 0, 69, 1.95),
    skerry(-0.15, -20, 46, 38),
    stack(0.49, -18, 118, 2.75),
    stack(0.49, 19, 76, 1.33),
    skerry(0.49, -33, 61, 61),
    skerry(0.49, 46, 51, 31),
    skerry(-0.85, -23, 70, 66),
    skerry(-0.85, 15, 46, 29),
    stack(-0.85, 42, 132, 1.31),
  ],
  [
    // A whale and the two rays in its wake, followed by a smaller pair.
    { model: 'whale', dress: 'sea', site: -0.37, x: [80, 94], s: [72, 84], y: [13, 25], swim: 1 },
    {
      model: 'ray',
      dress: 'sea',
      site: -0.37,
      along: -32,
      x: [42, 48],
      s: [14, 18],
      y: [3, 7],
      swim: 1.6,
    },
    {
      model: 'ray',
      dress: 'sea',
      site: -0.37,
      along: -53,
      x: [56, 62],
      s: [10, 14],
      y: [-5, 0],
      swim: 1.6,
    },
    { model: 'ray', dress: 'sea', site: 0.78, x: [46, 52], s: [21, 25], y: [9, 16], swim: 1.6 },
    {
      model: 'ray',
      dress: 'sea',
      site: 0.78,
      along: 26,
      x: [66, 75],
      s: [16, 18],
      y: [19, 26],
      swim: 1.6,
    },
  ],
  [
    // Seen in profile against the edge of the Earth.
    { model: 'shuttle', dress: 'plain', glow: 0.4, site: -0.54, x: [94, 107], s: [62, 76], y: [24, 42] },
  ],
  [
    fragment(1, -0.1, 0, 118, -27, 91),
    fragment(6, -0.1, 37, 56, -6, 21),
    fragment(4, -0.1, 54, 39, 2, 9),

    fragment(3, 0.34, 0, 95, 43, 72),
    fragment(4, 0.34, -31, 48, 15, 27),
    fragment(1, 0.34, -43, 32, 4, 8),
    fragment(6, -0.34, -98, 65, -24, 32),

    fragment(6, -0.55, 0, 119, 28, 118),
    fragment(3, -0.55, 72, 59, 8, 28),

    fragment(4, 0.75, 0, 52, -18, 37),
    fragment(6, 0.75, 29, 77, -36, 16),
    fragment(1, 0.75, -22, 34, -5, 11),

    fragment(3, -0.91, 0, 135, 10, 107),
    fragment(1, 0.91, 89, 81, -15, 53),
  ],
  [
    fragment(6, 0.18, 0, 109, 12, 74, 'geode'),
    fragment(1, 0.18, -33, 53, 29, 19, 'geode'),
    fragment(1, -0.46, 0, 118, -26, 97, 'geode'),
    fragment(6, -0.46, 36, 53, -8, 26, 'geode'),
    fragment(1, -0.46, 53, 31, 3, 9, 'geode'),
    fragment(6, 0.81, 0, 69, 21, 42, 'geode'),
  ],
  // The twisting track has the 4th Dimension to itself.
  [],
  [
    fragment(4, -0.12, 0, 69, -10, 37, 'slate'),
    fragment(3, -0.12, 43, 92, 11, 19, 'slate'),
    fragment(1, -0.42, 0, 61, 13, 24, 'slate'),
    fragment(6, -0.42, 27, 43, 5, 10, 'slate'),
  ],
]

// A site is a fraction of a land, negative to the left and positive to the
// right. Metre offsets within the group keep its pieces together at any speed.
function stack(site, along, x, scale) {
  return {
    model: 'seaStack',
    dress: 'wet',
    site,
    along,
    x: [x, x + 5],
    s: [scale * 0.95, scale * 1.05],
    y: -3,
  }
}
function skerry(site, along, x, size) {
  return {
    model: 'coast_rocks_05',
    dress: 'wet',
    site,
    along,
    x: [x, x + 4],
    s: [size * 0.9, size * 1.1],
    y: -3,
  }
}
function fragment(index, site, along, x, y, size, dress = 'moon') {
  return {
    model: 'moon_rock_0' + index,
    dress,
    site,
    along,
    x: [x, x + 6],
    y: [y - 3, y + 3],
    s: [size * 0.9, size * 1.1],
    spin: size > 32 ? 0.08 : 0.21,
  }
}

// Stamp contact shade into a single ground map when the scenery changes.
// One pixel per metre keeps it fixed to the roots even between chunks.
function contactMap() {
  const width = 128,
    height = 192
  const pixels = new Uint8Array(width * height)
  const map = new T.DataTexture(pixels, width, height, T.RedFormat)
  map.magFilter = map.minFilter = T.LinearFilter
  map.needsUpdate = true
  const rect = new T.Vector4(width / 2, 0, 1 / width, 1 / height)
  return {
    uniforms: { shadeMap: { value: map }, shadeRect: { value: rect } },
    begin(edge) {
      rect.y = 32 + edge
      pixels.fill(0)
      map.needsUpdate = true
    },
    add(x, z, radius) {
      const cx = x + rect.x - 0.5,
        cz = z + rect.y - 0.5
      if (cz > height + radius || cx < -radius || cx > width + radius) return
      const inv = 1 / (radius * radius)
      const right = min(width - 1, floor(cx + radius)),
        bottom = min(height - 1, floor(cz + radius))
      for (let j = max(0, ceil(cz - radius)); j <= bottom; j++) {
        const v = 1 - (j - cz) ** 2 * inv
        for (let i = max(0, ceil(cx - radius)); i <= right; i++) {
          const a = v - (i - cx) ** 2 * inv
          const k = j * width + i
          if (a > 0) pixels[k] = max(pixels[k], 255 * a * a)
        }
      }
    },
    dispose: () => map.dispose(),
  }
}

export function createScenery(root, settings, stage) {
  const low = settings.quality === 'low'
  // Broad cliffs and large asteroids remain in the scene until their trailing
  // ends clear the camera. The empty sky allows a much longer view.
  const groundReach = low ? 290 : 430
  const reach = low ? 420 : 760
  const behind = 5
  const ahead = ceil(reach / CHUNK)
  const pools = new Map()
  const contact = contactMap()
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
      const chunks = ceil(min(reach, r.far ?? reach) / CHUNK) + behind + 2
      r.key = [r.model, r.dress, r.leaf, r.only && 'crown'].filter(Boolean).join(':')
      const spacing = r.over || (r.band && r.band[0] / 2)
      const peak = r.grove ? r.n * (1 + GROVE_SWING) : r.n
      const count = r.site ? 1 : spacing ? ceil(chunks / spacing) : ceil(peak) * 2 * chunks
      room[r.key] = (room[r.key] ?? 0) + count
    }
  room[giant.key] += room[log.key] * 2
  for (const r of crowns) room[r.key] += room[log.key] * 2
  // Two meshes per part: copies close enough to throw a visible shadow, and
  // everything else, which scanned models draw with a smaller mesh. Only the
  // first joins the shadow pass.
  function stock(name, near, far = near) {
    if (closed) return
    // Keep both LODs outside the play corridor, including rotating pieces.
    const box = new T.Box3()
    const meshes = [near, far].flatMap((parts, i) =>
      parts.map(({ geometry, material, leaf }) => {
        if (!geometry.boundingBox) geometry.computeBoundingBox()
        box.union(geometry.boundingBox)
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
    const extents = box.min.clone().multiplyScalar(-1).max(box.max)
    const footprint = hypot(extents.x, extents.z)
    const radius = extents.length()
    stage.admit(meshes, () => {
      if (closed) return
      root.add(...meshes)
      pools.set(name, { meshes, extents, footprint, radius })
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
  const moving = []
  // Use the same final 46 m transition as the ground shader. A trunk just
  // before the canyon can stand much higher than it does on flat woodland.
  const borders = []
  function soil(x, z, at) {
    while (at > 0 && z < borders[at - 1]) at--
    while (at < 5 && z >= borders[at]) at++
    const start = groundAt(at, x, -z)
    if (at === 5 || z <= borders[at] - 46) return start
    const t = T.MathUtils.smoothstep(z, borders[at] - 46, borders[at])
    return start + (groundAt(at + 1, x, -z) - start) * t
  }

  function canopy(x, y, z, height, yaw, shade) {
    for (const [i, rule] of crowns.entries()) {
      const stock = pools.get(rule.key)
      if (!stock) continue
      pose.position.set(x, y + height * (i ? 0.66 : 0.56), -z)
      pose.rotation.set(0, yaw + i * 2.4, 0)
      pose.scale.setScalar(height * (i ? 0.56 : 0.62))
      place(stock.meshes, rule, shade)
    }
  }
  function crossing(pool, rule, z, roll) {
    const s = rule.s[0] + (rule.s[1] - rule.s[0]) * roll(1)
    const yaw = rule === log ? 0.48 * (roll(5) - 0.5) : 0
    const tilt = rule === log ? (roll(6) < 0.5 ? 1 : -1) * (0.075 + 0.04 * roll(7)) : 0
    // The scanned log is centred at its axis, 46.8 m tip to tip. Use a
    // pair of living trees at the actual ends on each bank.
    if (rule === log) {
      const trunks = pools.get(giant.key)
      if (!trunks) return
      for (const side of [-1, 1]) {
        const length = side * 20 * s
        const x = length * cos(tilt) * cos(yaw)
        const along = z + length * cos(tilt) * sin(yaw)
        const y = soil(x, along, 1) - 0.6
        const width = (0.49 + 0.08 * roll(side + 9)) * s
        const height = (1.09 + side * 0.095) * 46.8 * s
        contact.add(x, along, 7)
        pose.position.set(x, y, -along)
        pose.rotation.set(0, 0, 0)
        pose.scale.set(width, height / 45.6, width)
        place(trunks.meshes, giant, roll(side + 3))
        canopy(x, y, along, height, side * 0.52, roll(side + 3))
      }
    }
    pose.position.set((rule.shift ?? 0) * s, rule.lift ?? 0, -z)
    pose.rotation.set(0, yaw, tilt, 'XYZ')
    pose.scale.setScalar(s)
    if (rule.tall) pose.scale.y *= rule.tall[0] + (rule.tall[1] - rule.tall[0]) * roll(2)
    place(pool.meshes, rule, roll(3))
  }

  function stand(r, pool, at, side, z, q, bank = 0) {
    const s = r.s[0] + (r.s[1] - r.s[0]) * q(3)
    const yaw = r.face ? -side * (PI / 2 - (r.band ? 0.12 + 0.25 * q(6) : 0.1 + 0.7 * q(6))) : q(6) * TAU
    const size = pool.extents
    const width = r.face
      ? abs(cos(yaw)) * size.x + abs(sin(yaw)) * size.z
      : r.spin || r.swim || r.model === 'shuttle'
        ? pool.radius
        : pool.footprint
    if (-z > edge + 18 + width * s && !r.face && !r.band) return
    const across = q(1) ** 1.35
    const drift = r.grove ? across * (1 - 0.46 * abs(bank)) + 0.46 * max(0, -bank) : across
    const x = side * max(15.5 + width * s, r.x[0] + (r.x[1] - r.x[0]) * drift)
    let y = Array.isArray(r.y) ? r.y[0] + (r.y[1] - r.y[0]) * q(4) : soil(x, z, at) + (r.y ?? 0)
    if (r.face && r.band && at < 5) {
      const toe = x - side * s * 0.12
      y = min(y, soil(toe, z - 0.29 * s, at), soil(toe, z + 0.29 * s, at))
    }
    if (r.sink) y -= r.sink * s
    if (at < 4 && r.leaf !== 'blade' && r.leaf !== 'flower') {
      const radius = min(13, max(1.6, width * s * (r.leaf ? 0.7 : 1.35)))
      contact.add(x, z, radius)
    }
    if (r.spin || r.swim) {
      moving.push({ pool, r, x, y, z, s, a: q(6) * TAU, b: q(8) * TAU, c: q(9) * TAU, shade: q(10) })
      pool.moving = true
      return
    }
    pose.position.set(x, y, -z)
    // The NASA scan has its nose along +X and dorsal fin along +Z.
    if (r.model === 'shuttle') pose.rotation.set(-1.22, 0.53, 0.17, 'YXZ')
    else pose.rotation.set(0, yaw, 0, 'XYZ')
    pose.scale.setScalar(s)
    if (r.tall) pose.scale.y *= r.tall[0] + (r.tall[1] - r.tall[0]) * q(8)
    place(pool.meshes, r, q(10))
    if (r === giant) canopy(x, y, z, pose.scale.y * 45.6, yaw, q(10))
  }

  function arrange(first, rate, warp, seed) {
    moving.length = 0
    if (roadDepth(first * CHUNK, rate, warp) < 4.5) contact.begin(edge)
    const location = (depth) => project(((effort(depth) - warp) * SPAN) / rate, rate, warp)
    for (let i = 0; i < 5; i++) borders[i] = location(i + 1)
    for (let c = max(0, first - behind); c <= first + ahead; c++) {
      const middle = (c + 0.5) * CHUNK
      const at = landAt(roadDepth(middle, rate, warp))
      const distance = (c - first) * CHUNK
      if (at < 6 && distance > groundReach) continue
      // All plants on a patch share the same bank. Don't tie this to the
      // camera or a chunk can jump sideways when the window advances.
      const bank = at < 4 ? 0.74 * sin(c * 0.68 + seed) + 0.26 * sin(c * 1.58 + seed * 0.34) : 0
      PLACES[at].forEach((r, k) => {
        const pool = pools.get(r.key)
        if (!pool || r.only || (r.far && distance > r.far)) return
        const roll = (n) => dice(c, k * 37 + n, at + seed)
        if (r.over) {
          if (c >= 3 && c % r.over === 2) crossing(pool, r, middle, roll)
          return
        }
        if (r.site) {
          const z = location(at + abs(r.site)) + (r.along ?? 0)
          if (floor(z / CHUNK) === c) stand(r, pool, at, Math.sign(r.site), z, roll)
          return
        }
        if (r.band) {
          const [period, offset] = r.band
          const phase = (c + seed + period - offset) % period
          if (phase === 0 || phase === period / 2)
            stand(r, pool, at, phase ? 1 : -1, middle + (roll(2) - 0.5) * 9, roll)
          return
        }
        // Small plants and rocks close to the road use the shorter window.
        if (distance < -48) return
        for (const side of [-1, 1]) {
          const n = r.n * (low ? 0.48 : 1) * (r.grove ? 1 + GROVE_SWING * side * bank : 1)
          const count = floor(n) + (roll(side * 3 + 11) < n % 1 ? 1 : 0)
          for (let i = 0; i < count; i++) {
            const q = (n) => roll(50 + (side > 0 ? 400 : 0) + i * 11 + n)
            stand(r, pool, at, side, (c + q(2)) * CHUNK, q, side * bank)
          }
        }
      })
    }
  }

  function update({ run, clock }, { z, rate, warp, land }) {
    want(land)
    if (waiting < 4) want(land + 1)
    if (waiting < 2) want(land + 2)
    if (queue.length) {
      const name = queue.shift()
      stock(name, build(name))
    }
    const time = (scanTime.value = settings.reduced ? 0 : clock)
    const first = floor(z / CHUNK)
    const seed = floor(run.seed) & 65535
    const key = [first, rate, warp, seed].join()
    const fresh = dirty || key !== window
    if (!fresh && (!moving.length || settings.reduced)) return
    dirty = false
    window = key
    edge = -first * CHUNK
    for (const pool of pools.values()) {
      if (fresh || pool.moving) for (const m of pool.meshes) m.count = 0
      if (fresh) pool.moving = false
    }
    if (fresh) arrange(first, rate, warp, seed)
    // Static instance buffers stay on the GPU until a new chunk is needed.
    for (const { pool, r, x, y, z, s, a, b, c, shade } of moving) {
      pose.position.set(x, y, -z)
      if (r.spin) {
        pose.rotation.set(a + time * r.spin * (b / TAU - 0.3), b + time * r.spin * 0.7, c, 'XYZ')
      } else {
        const t = time * 0.5 * r.swim + a
        pose.position.y += s * 0.12 * sin(t)
        pose.rotation.set(0.16 * sin(t + 1.4), -0.74 + 0.04 * cos(t), 0.14 * sin(1.8 * t + c), 'XYZ')
      }
      pose.scale.setScalar(s)
      place(pool.meshes, r, shade)
    }
    for (const pool of pools.values()) {
      if (!fresh && !pool.moving) continue
      for (const m of pool.meshes) {
        m.visible = m.count > 0
        if (!m.visible) continue
        m.instanceMatrix.needsUpdate = true
        if (m.instanceColor) m.instanceColor.needsUpdate = true
      }
    }
  }
  function place(meshes, r, shade) {
    pose.updateMatrix()
    const limit = r.over ? 75 : low ? 28 : (r.near ?? 62)
    const near = hypot(max(0, abs(pose.position.x) - 16), pose.position.z - edge) < limit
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
    shade: contact.uniforms,
    // Has everything for this land arrived, or failed for good?
    settled: (land) => (PLACES[land] ?? []).every(({ key }) => pools.has(key) || failed.has(key)),
    dispose() {
      closed = true
      contact.dispose()
      abort.abort()
    },
  }
}
