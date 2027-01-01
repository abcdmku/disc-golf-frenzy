import * as T from 'three'
import { fairwayX, terrain } from './courses.js'
import { addProps } from './props.js'

import { createTurf, fairwayWidth } from './turf.js'
import { createSky } from './sky.js'
import { createHazards } from './hazards.js'
import { createLandmarks } from './landmarks.js'
const biomes = [
  {
    sky: 0x1388ea,
    haze: 0xc4f2ff,
    hill: 0x53bca5,
    ridge: 0x578acc,
    turf: 0x94d950,
    rough: 0x56b845,
    green: 0xb5e967,
    fringe: 0x41a646,
    leaves: [0x71ae2f, 0x92bd38, 0x61a536, 0x428849, 0xb3c937],
    stone: 0x91a298,
    flowers: [0xfffeec, 0xffcb1a, 0xff888d],
  },
  {
    sky: 0x2594c1,
    haze: 0xffefba,
    hill: 0x257865,
    ridge: 0x598c94,
    turf: 0x94bf55,
    rough: 0x439657,
    green: 0xbddc64,
    fringe: 0x488635,
    leaves: [0x177554, 0x408335, 0x8eb642, 0xe98326, 0xbb4425],
    stone: 0x7f968a,
    flowers: [0xffaf46, 0xb586ff, 0xff7194],
  },
  {
    sky: 0x3a95ff,
    haze: 0xffe8ba,
    hill: 0xdb734b,
    ridge: 0xb4535e,
    turf: 0xe4af62,
    rough: 0xdc7640,
    green: 0xbed065,
    fringe: 0xb87844,
    leaves: [0xa49f3c, 0xb79538, 0xc48636, 0x797b49, 0x4e7b63],
    stone: 0xb45443,
    flowers: [0xffc535, 0xff3960, 0xfcffe5],
  },
  {
    sky: 0x3f6acf,
    haze: 0xffdfd5,
    hill: 0x5797b8,
    ridge: 0x4057a4,
    turf: 0xbaddf7,
    rough: 0xf6fcff,
    green: 0x78dcd9,
    fringe: 0x8dc3e6,
    leaves: [0x287e89, 0x1a6470, 0x249095, 0x4685ad, 0x355e7c],
    stone: 0x66789f,
    flowers: [0x8fd9fc, 0xffffff, 0xd5f7ff],
  },
  {
    sky: 0x382484,
    haze: 0xffada3,
    hill: 0x44458c,
    ridge: 0x6a418f,
    turf: 0x53be99,
    rough: 0x38747b,
    green: 0x91e8b5,
    fringe: 0x2d9886,
    leaves: [0x33447a, 0x2e8489, 0x396187, 0x7545a2, 0xc04496],
    stone: 0x525089,
    flowers: [0x7cfff5, 0xff83cc, 0xfeb568],
  },
]

const TAU = Math.PI * 2
const { sin, cos, max, min, abs, hypot } = Math
const color = (hex) => new T.Color(hex)
const blend = (a, b, t) => color(a).lerp(color(b), t)
// Trees and props project into a single low-resolution contact shadow map.
// The map is baked once at hole load, with no extra render target per frame.
function shadowAtlas(hole, low) {
  const density = low ? 4 : 7
  const side = Math.ceil(hole.width / 2) + 20
  const w = side * 2 * density,
    h = (Math.ceil(hole.distance) + 76) * density
  const data = new Uint8Array(w * h)
  const texture = new T.DataTexture(data, w, h, T.RedFormat)
  texture.minFilter = texture.magFilter = T.LinearFilter
  texture.needsUpdate = true
  function stamp(x, z, rx, rz, strength, canopy = false) {
    const dx = (x + side) * density,
      dz = (z + 28) * density
    rx *= density
    rz *= density
    for (let j = max(1, Math.floor(dz - rz)); j < min(h - 1, dz + rz); ++j) {
      const b = ((j - dz) / rz) ** 2
      for (let i = max(1, Math.floor(dx - rx)); i < min(w - 1, dx + rx); ++i) {
        const t = 1 - b - ((i - dx) / rx) ** 2
        if (t <= 0) continue
        let opacity = t * t
        if (canopy) {
          // Project a soft broken canopy into the terrain texture on devices
          // where we avoid allocating a separate directional shadow map.
          const detail = sin(i * 0.54 + j * 0.73) + sin(j * 1.1 - i * 0.36) + cos(i * 2.14 - j * 1.61)
          opacity = min(1, t * 4) * (0.18 + 0.82 * T.MathUtils.smoothstep(detail, -1.3, 0.83))
        }
        data[j * w + i] = max(data[j * w + i], opacity * strength * 255)
      }
    }
  }
  return { texture, stamp, bounds: new T.Vector4(side, 28, density / w, density / h) }
}

// The collision surface is the generator's terrain. Beyond the sidelines,
// rise in wooded ridges and dip between them to leave views across the valley.
function height(hole, x, z) {
  const outside = max(abs(x) - hole.width * 0.5 - 0.5, 0)
  const t = T.MathUtils.smoothstep(outside, 0, 60)
  const hint = (hole.seed % 31) * 0.25
  const ledge = sin(x * 0.123 + z * 0.055 + hint) + 0.68 * cos(z * 0.16 + x * 0.04)
  return terrain(hole, x, z) + t * (6.4 + ledge * 4.34) + max(0, z - hole.distance - 105) * 0.015
}

// Far canopy uses orthographic renders of exactly the same tree models as
// the interactive obstacles. Rotate in the horizontal plane only so roots
// stay planted when the camera pitches down to follow a landing.
function woodline(group, horizon, hole, p, rng, low, mist, models, treeRadius) {
  if (hole.world === 2) return
  const layers = []
  const map = new T.TextureLoader().load(`${import.meta.env?.BASE_URL ?? './'}nature/trees.webp`, () => {
    for (const layer of layers) layer.visible = true
  })
  map.colorSpace = T.SRGBColorSpace
  const snow = hole.world === 3
  function plant(parent, distant, trees) {
    const material = new T.MeshBasicMaterial({
      map,
      alphaTest: 0.25,
      fog: !distant,
    })
    material.customProgramCacheKey = () => 'woodline-' + distant
    material.onBeforeCompile = (shader) => {
      shader.uniforms.haze = { value: mist }
      shader.uniforms.snow = { value: snow ? 1 : 0 }
      shader.vertexShader =
        'attribute vec3 tile;\n' +
        shader.vertexShader
          .replace(
            '#include <uv_vertex>',
            `
          #include <uv_vertex>
          vMapUv=(tile.xy+uv)*vec2(.25,.5);
        `,
          )
          .replace(
            '#include <project_vertex>',
            `
          vec4 mvPosition = modelViewMatrix * instanceMatrix[3];
          mvPosition.xyz += vec3(transformed.x, mat3(modelViewMatrix)[1].yz*transformed.y) * instanceMatrix[0].x;
          gl_Position = projectionMatrix * mvPosition;
          if(tile.z>0. && distance(cameraPosition.xz,instanceMatrix[3].xz)<tile.z) gl_Position=vec4(2.,2.,2.,1.);
          ${distant ? 'gl_Position.z = mix(gl_Position.z,gl_Position.w,.895);' : ''}
        `,
          )
      shader.fragmentShader =
        'uniform vec3 haze; uniform float snow;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
          if (diffuseColor.b >= diffuseColor.r * .55) {
            vec3 leaf = diffuseColor.rgb;
            diffuseColor.rgb *= vColor;
            diffuseColor.rgb = mix(diffuseColor.rgb,leaf,snow*smoothstep(.4,1.,leaf.g));
          }
          ${distant ? 'diffuseColor.rgb=mix(diffuseColor.rgb,haze,.8);' : ''}
        `,
        )
    }
    const geo = new T.PlaneGeometry(1, 1).translate(0, 0.46, 0)
    const tiles = new T.InstancedBufferAttribute(new Float32Array(trees.length * 3), 3)
    geo.setAttribute('tile', tiles)
    const instance = new T.InstancedMesh(geo, material, trees.length)
    instance.renderOrder = distant ? 40 : 30
    instance.visible = false
    layers.push(instance)
    const transform = new T.Matrix4()
    trees.forEach(({ x, y, z, h, lod, tint }, i) => {
      const s = h / 0.93
      instance.setMatrixAt(i, transform.makeScale(s, s, s).setPosition(x, y, -z))
      const pine = lod
        ? lod.includes('pine')
        : snow || distant || rng() < (hole.world === 0 ? 0.3 : 0.68)
      const cols = pine && hole.world < 2 ? [0x256946, 0x176445, 0x296554] : p.leaves
      tiles.setXYZ(
        i,
        (pine ? 2 : 0) + Math.floor(rng() * 2),
        Math.floor(rng() * 2),
        lod ? treeRadius - 2.5 : 0,
      )
      instance.setColorAt(i, color(tint ?? cols[Math.floor(rng() * cols.length)]))
    })
    parent.add(instance)
  }
  const nearer = []
  const wide = hole.width / 2
  for (const sign of [-1, 1]) {
    for (let z = -30; z < hole.distance + 156; z += rng() * 1.1 + (low ? 1.42 : 0.31)) {
      const x = sign * (wide + 8 + rng() * 48)
      const y = height(hole, x, z) - 0.93
      const h = (hole.world === 1 ? 11 : 6) + rng() * 10
      nearer.push({ x, y, z, h })
    }
  }

  // Leave the immediate green open behind the basket.
  const back = hole.distance + 38
  const gap = hole.world === 1 ? 1 : 4
  for (const sign of [-1, 1]) {
    for (let k = 0; k < (low ? 28 : 68); k++) {
      const x = sign * (gap + rng() * 39)
      const z = back + rng() * 34
      nearer.push({ x, y: height(hole, x, z) - 0.56, z, h: 4 + 8 * rng() + 2 * sin(k * 0.42) })
    }
    for (let k = 0; k < (low ? 26 : 70); k++) {
      const x = sign * rng() * 50,
        z = -21 - rng() * 45
      nearer.push({ x, y: height(hole, x, z) - 0.56, z, h: 6 + 9 * rng() })
    }
  }
  for (const t of models) {
    if (!t.interactive && t.name.startsWith('tree_') && !t.name.includes('dead'))
      nearer.push({ x: t.x, y: t.y, z: -t.z, h: t.height, lod: t.name, tint: t.color })
  }
  plant(group, false, nearer)
  const far = []
  const count = low ? 225 : 424
  for (let i = 0; i < count; i++) {
    const theta = (TAU * i) / count,
      r = 147 + rng() * 17
    far.push({ x: r * sin(theta), y: -3, z: r * cos(theta), h: 5 + rng() * 3 + sin(theta * 10) * 0.88 })
  }
  plant(horizon, true, far)
  return map
}

// Keep a clear sight line around the pin and preserve views of the distant
// landmarks through the gaps in the tree line.
function plantings(group, hole, p, rng, atlas, low) {
  const { world, trees, width, distance, hazards } = hole
  const forest = world === 1,
    desert = world === 2,
    snow = world === 3,
    storm = world === 4
  const meadow = world === 0
  const item = (a) => a[Math.floor(rng() * a.length)]
  const edge = width * 0.5
  const models = []
  const grass = () => blend(p.rough, p.turf, 0.72 * rng())
  function plant(name, x, z, sx, sy = sx, shade, depth = 0.035, angle = rng() * TAU, sz = sx) {
    const y = height(hole, x, z) - depth
    models.push({ name, x, y, z: -z, sx, sy, sz, angle, color: shade })
    return y
  }
  const treeSpecs = [
    ['tree_common_1', 7.0],
    ['tree_common_3', 9.2],
    ['tree_common_5', 6.8],
    ['tree_pine_4', 10.0],
    ['tree_pine_5', 8.6],
    ['tree_dead_1', 9.3],
    ['tree_twisted_1', 16.5],
  ]
  const species = () =>
    desert
      ? 5
      : snow
        ? item([3, 4])
        : storm
          ? item([3, 4, 5])
          : forest
            ? item([1, 3, 3, 4])
            : item([0, 1, 2])
  const stands = new Map()
  group.addEventListener('childadded', ({ child }) => {
    const id = child.name.split('/')[0]
    if (stands.has(id)) stands.get(id).visible = false
  })
  // Interactive trees keep their collision trunks visible during downloads.
  function standIn(name, x, z, h, r) {
    if (!stands.has(name)) {
      const stand = new T.Group()
      group.add(stand)
      stands.set(name, stand)
    }
    const height = h * (desert ? 0.98 : 0.63)
    const trunk = new T.Mesh(
      new T.CylinderGeometry(r * 0.46, r, height, 9),
      new T.MeshLambertMaterial({ color: 0x784632 }),
    )
    trunk.position.set(x, terrain(hole, x, z) + height / 2, -z)
    stands.get(name).add(trunk)
  }
  function tree(x, z, h, r, index, canopy = false, interactive = false) {
    const [name, native] = treeSpecs[index]
    const sy = h / native
    const broad = index < 3 || canopy
    const sx = canopy ? 0.72 : min(sy * (broad ? 1.36 : 1.04), r * 2.9)
    const tint = canopy
      ? [0x88c638, 0xd87c1c, 0xc0a133, 0x37886a, 0xce5dce][world]
      : (meadow || forest) && !broad
        ? item([0x166546, 0x247b42, 0x3d8f4c])
        : item(p.leaves)
    plant(
      name,
      x,
      z,
      sx,
      sy,
      tint,
      interactive ? 0.03 : 0.24,
      canopy ? -0.16 + 0.19 * sin(hole.seed) : rng() * TAU,
    )
    Object.assign(models.at(-1), { interactive, height: h })
    if (interactive) standIn(name, x, z, h, r)
    const spread = sx * (canopy ? 5 : broad ? 3.6 : 2.62)
    atlas.stamp(x, z, r * 2.1, r * 2.05, 0.87)
    atlas.stamp(x, z, spread, spread, 0.46)
    if (low)
      atlas.stamp(
        x + (canopy ? 0.87 : 0.58) * h,
        z - 0.32 * h,
        spread * (canopy ? 1.4 : 1),
        spread * 0.85,
        0.82,
        true,
      )
    if (!low && interactive && !desert && !snow) {
      for (let i = 0; i < 6; i++) {
        const a = i * 2.39,
          radius = r * (1.35 + 1.75 * rng())
        plant(
          i % 2 ? 'fern_1' : 'plant_broad_large',
          x + sin(a) * radius,
          z + cos(a) * radius,
          0.38 + rng() * 0.6,
          0.58 + rng() * 0.45,
          grass(),
          0.055,
        )
      }
    }
  }
  for (const t of trees) {
    const canopy = t.teeCanopy && !snow
    const index = canopy ? 6 : species()
    tree(t.x, t.z, t.height, t.r, index, canopy, true)
  }
  function shrub(x, z, s) {
    const type = rng() < 0.25 && !snow ? 'bush_flowering' : 'bush_common'
    plant(type, x, z, s, s * (0.64 + rng() * 0.37), grass(), 0.06)
    atlas.stamp(x, z, s * 1.72, s * 1.28, 0.59)
  }
  function rock(x, z, s) {
    const shade = desert ? blend(p.stone, 0xc0522e, rng()) : blend(p.stone, 0x676150, rng() * 0.38)
    plant(item(['rock_medium_1', 'rock_medium_2']), x, z, s, s * (0.5 + rng() * 0.55), shade, s * 0.26)
    atlas.stamp(x, z, s * 1.7, s * 1.44, 0.76)
  }
  // Group the trees by distance with airy meadows between the copses.
  // Distant trees switch to impostors that share the same model silhouettes.
  for (const sign of [-1, 1]) {
    let z = 2 + rng() * 4
    const end = distance + 37
    while (z < end) {
      const x = sign * (edge + 3 + rng() * 8)
      const count = low ? 1 : 2
      for (let i = 0; i < count; i++) {
        const cx = x + sign * rng() * 5.5
        const cz = z + 2.6 * i
        const h = desert ? 5 + rng() * 4 : (forest ? 12 : 7) + rng() * 8
        if (!desert || (i === 0 && rng() > 0.48))
          tree(cx, cz, h, 0.84, meadow && rng() < 0.42 ? item([3, 4]) : species())
        if (!desert && i === 0) shrub(cx - sign * 2, cz, 1.35 + rng() * 1.15)
      }
      for (let j = 0; j < (low ? 2 : 7); j++) {
        const bx = x - sign * 2 + 3.7 * sin(j * 2.41)
        const bz = z + j * 1.4
        const s = 0.42 + rng() * (desert ? 2.8 : 1.9)
        if (desert || rng() < 0.38) rock(bx, bz, s)
        else shrub(bx, bz, s)
      }
      z += (forest ? 8 : 13) + rng() * 8
    }
    for (let i = 0; i < (low ? 6 : 17); i++) {
      const z = 5 + (distance + 31) * rng()
      const x = sign * (edge + 3 * rng())
      if (snow || desert || rng() < 0.46) rock(x, z, 0.26 + rng() * 0.78)
      else shrub(x, z, 0.58 + rng() * 0.98)
    }
  }
  // Natural groups of flowers and small round stones sit in the taller rough.
  function clump(x, z, count, scale = 1) {
    const primary = item(p.flowers)
    for (let i = 0; i < count; i++) {
      const a = 2.4 * i
      const r = Math.sqrt(i) * 0.24 * scale
      const px = x + cos(a) * r,
        pz = z + sin(a) * r
      const s = (0.13 + rng() * 0.16) * scale
      if ((snow || desert) && i % 4 === 2) {
        plant('plant_broad_large', px, pz, s * 1.6, s * (snow ? 0.84 : 1.3), item(p.leaves), 0.036)
      } else if (snow || desert || rng() < 0.14) {
        if (i % 3) plant('pebble_round_1', px, pz, s * 3, s * 3, p.stone, 0.013)
        else rock(px, pz, s)
      } else if (i % 5 === 0) {
        const type = i % 10 === 0 ? 'plant_leafy_large' : 'fern_1'
        plant(type, px, pz, s * 1.1, s * 0.85, grass(), 0.024)
      } else if (i % 2) {
        const tint = rng() < 0.69 ? primary : item(p.flowers)
        plant(i % 3 ? 'flower_a_group' : 'flower_b_group', px, pz, s, s * 0.8, tint, 0.018)
      } else if (i % 4 === 0) plant('plant_broad_large', px, pz, s * 1.15, s * 0.82, grass(), 0.035)
      atlas.stamp(px, pz, s * 1.52, s * 1.24, 0.38)
    }
  }
  for (const sign of [-1, 1]) {
    clump(sign * 2.45, 2.5, low ? 4 : 10, 0.78)
    clump(sign * 3.25, 4.9, low ? 6 : 14, 1.04)
    clump(sign * 3.95, 5.7, low ? 3 : 7)
    if (sign === 1) {
      clump(5.8, 6.6, low ? 3 : 8, 1.37)
      rock(4.62, 5.66, 0.49)
    }
    for (let z = 8; z < distance + 5; z += (low ? 9 : 4) + rng() * 7) {
      const x = fairwayX(hole, z) + sign * (fairwayWidth(hole, z) + 1.3 + rng() * 2.8)
      if (hazards.some((h) => hypot(h.x - x, h.z - z) < h.r + 2)) continue
      clump(x, z, low ? 3 : 7, 0.78 + rng() * 0.52)
    }
  }
  // A missed putt or a sideways lie can turn the camera back past the tee.
  for (let i = 0; i < (low ? 6 : 16); i++) {
    const x = sin(i * 2.41) * (5 + rng() * 17)
    const z = -17 - rng() * 7
    const size = 0.8 + rng() * (desert ? 4.1 : 1.46)
    if (desert || i % 3 === 0) rock(x, z, size)
    else shrub(x, z, size)
  }
  return models
}

// The boundary stakes share one instanced draw.
function boundary(group, hole, atlas) {
  const rows = []
  for (const sign of [-1, 1]) {
    for (let z = -15; z <= hole.distance + 140; z += 9) {
      const x = hole.width * 0.5 * sign
      const y = terrain(hole, x, z)
      for (const [cy, sy, r, shade] of [
        [0.29, 0.6, 0.055, 0xfff5df],
        [0.48, 0.1, 0.058, 0xe63823],
      ]) {
        rows.push([new T.Matrix4().makeScale(r, sy, r).setPosition(x, y + cy, -z), color(shade)])
      }
      atlas.stamp(x, z, 0.22, 0.21, 0.52)
    }
  }
  const mesh = new T.InstancedMesh(
    new T.CylinderGeometry(1, 1, 1, 8),
    new T.MeshLambertMaterial(),
    rows.length,
  )
  rows.forEach(([m, c], i) => {
    mesh.setMatrixAt(i, m)
    mesh.setColorAt(i, c)
  })
  mesh.receiveShadow = true
  group.add(mesh)
}

export function createScenery(scene, hole, settings = {}) {
  let seed = hole.seed >>> 0
  const rng = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const p = biomes[hole.world]
  const low = settings.quality === 'low'
  const overcast =
    {
      clear: 0,
      breezy: 0.06,
      rain: 0.64,
      overcast: 0.38,
      snow: 0.33,
      tornado: 0.69,
      hurricane: 0.86,
      blizzard: 0.56,
    }[hole.weather.type] ?? 0
  const group = new T.Group()
  group.name = 'Course landscape'
  const horizon = new T.Group()
  group.add(horizon)
  scene.add(group)
  const sky = createSky(group, hole, settings, p, overcast)
  const fog = sky.uniforms.skyFog.value
  scene.fog = new T.Fog(fog, 6, max(hole.world < 2 ? 183 : 152, hole.distance + 47) - 44 * overcast)
  scene.background = fog
  const sun = new T.DirectionalLight(0xffebbd, 3.35 - 2.83 * overcast)
  const fill = new T.HemisphereLight(0xe5f4ff, 0xaaa395, 1.47 + 0.64 * overcast)
  const lightOffset = new T.Vector3(-0.74, 0.84, -0.36).normalize().multiplyScalar(64)
  sun.position.copy(lightOffset)
  group.add(fill, sun, sun.target)
  if (!low) {
    sun.castShadow = true
    const shadow = sun.shadow
    const res = settings.quality === 'medium' ? 1024 : 2048
    shadow.mapSize.set(res, res)
    Object.assign(shadow.camera, { left: -26, right: 26, bottom: -23, top: 23, near: 0.1, far: 136 })
    shadow.camera.updateProjectionMatrix()
    shadow.bias = -0.00016
    shadow.normalBias = 0.035
    shadow.intensity = 0.93
    shadow.autoUpdate = false
    shadow.needsUpdate = true
  }
  const atlas = shadowAtlas(hole, low)
  const cull = []
  const models = plantings(group, hole, p, rng, atlas, low)
  const treeRadius = low ? 37 : settings.quality === 'medium' ? 43 : 53
  const treeMap = woodline(group, horizon, hole, p, rng, low, fog, models, treeRadius)
  boundary(group, hole, atlas)
  const turf = createTurf(group, hole, settings, p, overcast, atlas, height)
  const clock = turf.clock
  const hazards = createHazards(group, hole, settings, p, overcast, atlas, height, models, sky)
  const landmarks = createLandmarks(group, hole, settings, p, overcast, atlas, height)
  // Shadow caster additions require a fresh map even if the player is stationary.
  let dirty = true
  group.addEventListener('childadded', () => {
    dirty = true
  })
  const discView = { value: new T.Vector3() }
  const cleanup = addProps(group, models, {
    reduced: settings.reduced,
    wind: hole.weather.wind,
    clock,
    snow: hole.world === 3,
    low,
    overcast,
    cull,
    treeRadius,
    discView,
  })
  const previous = new T.Vector3(Infinity, 0, 0)
  const previousHeading = new T.Vector3()
  const heading = new T.Vector3()
  let previousAspect = 0
  return {
    update(camera, dt = 1 / 60, flight, lie) {
      horizon.position.set(camera.position.x, 0, camera.position.z)
      if (flight?.pos) {
        const { x, y, z } = flight.pos
        discView.value.set(x, y, -z).applyMatrix4(camera.matrixWorldInverse).negate()
      } else discView.value.set(0, 0, 0)
      sky.update?.(camera, dt, flight, lie)
      turf.update?.(camera, dt, flight, lie)
      hazards.update?.(camera, dt, flight, lie)
      landmarks.update?.(camera, dt, flight, lie)
      camera.getWorldDirection(heading)
      if (
        dirty ||
        previous.distanceToSquared(camera.position) > 6.25 ||
        previousHeading.dot(heading) < 0.995 ||
        previousAspect !== camera.aspect
      ) {
        previous.copy(camera.position)
        previousHeading.copy(heading)
        previousAspect = camera.aspect
        const cosine = Math.cos(Math.atan(0.68 * camera.aspect) + 0.19 + Math.abs(heading.y) * 0.72)
        for (const rebuild of cull) rebuild(previous, heading, cosine)
        if (dirty) sun.shadow.needsUpdate = true
        dirty = false
      }
      if (!low) {
        const x = Math.round((camera.position.x + 10 * heading.x) / 5) * 5
        const z = Math.round((camera.position.z + 10 * heading.z) / 5) * 5
        if (x !== sun.target.position.x || z !== sun.target.position.z) {
          sun.target.position.set(x, terrain(hole, x, -z), z)
          sun.position.copy(sun.target.position).add(lightOffset)
          sun.shadow.needsUpdate = true
        }
      }
    },
    dispose() {
      cleanup()
      for (const child of [turf, hazards, landmarks, sky]) child.dispose?.()
      scene.remove(group)
      atlas.texture.dispose()
      treeMap?.dispose()
      sun.shadow.dispose()
      const materials = new Set()
      group.traverse((obj) => {
        if (obj.isInstancedMesh) obj.dispose()
        if (obj.isMesh) {
          obj.geometry.dispose()
          materials.add(obj.material)
        }
      })
      for (const mat of materials) mat.dispose()
      cull.length = 0
    },
  }
}
