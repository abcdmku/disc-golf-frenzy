import * as T from 'three'
import { body } from './arcade-disc.js'
import { pill, plastic, plate, ring } from './arcade-shapes.js'
import { SPAN, landAt } from './arcade-journey.js'
import { LOOKS } from './arcade-lands.js'
import { dress, scan } from './arcade-scans.js'

// Everything the disc can hit, and the wormhole. Each object is assembled
// from the same plates and rings as the world around it.
const { sin, cos, PI, max, min } = Math
const TAU = PI * 2
const { smoothstep, lerp } = T.MathUtils
const SEEN = 125

// Twelve puffed-up segments, pinched and wrinkled at the seams.
function inflatable(around, over) {
  const SEAMS = 12
  const position = [],
    color = [],
    index = []
  const coral = new T.Color(0xff3d5e),
    cream = new T.Color(0xfff4df),
    blue = new T.Color(0x1f6df0)
  const put = (x, y, z, c, shade) => {
    position.push(x, y, z)
    color.push(c.r * shade, c.g * shade, c.b * shade)
  }
  for (let i = 0; i <= around; i++) {
    const a = (i / around) * TAU
    const s = (a / TAU) * SEAMS
    const near = Math.abs(s - Math.round(s)) * 2 // 0 at a seam, 1 mid-segment
    const puff = 0.84 + 0.16 * near ** 0.35
    const c = Math.floor(s) % 2 ? cream : coral
    for (let k = 0; k <= over; k++) {
      const b = (k / over) * TAU
      const crease = 0.022 * sin(b * 11 + Math.floor(s) * 2) * Math.exp(-near * 5)
      const r = 0.235 * puff + crease
      const wide = 0.78 + r * 1.06 * cos(b)
      put(
        cos(a) * wide,
        0.235 + r * 0.95 * sin(b),
        sin(a) * wide,
        c,
        0.5 + 0.5 * min(1, near * 3 + 0.12),
      )
    }
  }
  const row = over + 1
  for (let i = 0; i < around; i++)
    for (let k = 0; k < over; k++) {
      const a = i * row + k
      index.push(a, a + 1, a + row, a + 1, a + row + 1, a + row)
    }
  // The middle: pillowy quilting, stretched tight towards the rim.
  const start = position.length / 3,
    rings = Math.round(over * 0.8)
  for (let j = 0; j <= rings; j++)
    for (let i = 0; i <= around; i++) {
      const r = (j / rings) * 0.66,
        a = (i / around) * TAU
      const x = cos(a) * r,
        z = sin(a) * r
      const quilt = Math.abs(sin((x + z) * 9.5) * sin((x - z) * 9.5)) ** 0.5
      put(x, 0.27 + 0.035 * quilt + 0.05 * (1 - (r / 0.66) ** 2), z, blue, 0.55 + 0.5 * quilt)
    }
  for (let j = 0; j < rings; j++)
    for (let i = 0; i < around; i++) {
      const a = start + j * (around + 1) + i,
        b = a + around + 1
      index.push(a, a + 1, b, a + 1, b + 1, b)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(position, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(color, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  // Close the lighting seam where the ring meets itself.
  const n = g.attributes.normal
  for (let k = 0; k <= over; k++) n.setXYZ(around * row + k, n.getX(k), n.getY(k), n.getZ(k))
  return g
}
const rubber = () =>
  new T.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.34,
    clearcoat: 0.6,
    clearcoatRoughness: 0.25,
    side: T.DoubleSide,
  })
function funnel(around) {
  const g = new T.CylinderGeometry(1, 1, 2.5, around, 14, true).rotateX(PI / 2)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const w = 0.72 + 0.3 * (p.getZ(i) / 1.25) ** 2
    p.setXY(i, p.getX(i) * w, p.getY(i) * w)
  }
  return g
}

export function createProps(scene, settings, stage) {
  const low = settings.quality === 'low'
  const root = new T.Group()
  root.name = 'Hoops and pickups'
  scene.add(root)
  const pools = []
  const abort = new AbortController()
  const pose = new T.Object3D()
  const tint = new T.Color(),
    other = new T.Color()
  function pool(geometry, material, size, { colored = false, shadow = true } = {}) {
    const mesh = new T.InstancedMesh(geometry, material, size)
    mesh.count = 0
    mesh.frustumCulled = false
    mesh.castShadow = shadow
    mesh.receiveShadow = shadow
    if (colored) mesh.setColorAt(0, tint.set(0xffffff))
    pools.push(mesh)
    root.add(mesh)
    return mesh
  }
  // The same, for models that arrive while the game is running.
  function arrive(list, done) {
    if (abort.signal.aborted) return
    const meshes = list.map((args) => {
      const mesh = pool(...args)
      mesh.removeFromParent()
      return mesh
    })
    const join = () => {
      if (abort.signal.aborted) return
      root.add(...meshes)
      done(meshes)
    }
    stage?.admit ? stage.admit(meshes, join) : join()
  }
  function stamp(mesh, color, glow = 1) {
    if (mesh.count >= mesh.instanceMatrix.count) return
    pose.updateMatrix()
    if (color) mesh.setColorAt(mesh.count, tint.copy(color).multiplyScalar(glow))
    mesh.setMatrixAt(mesh.count++, pose.matrix)
  }

  const shiny = plastic()
  const light = new T.MeshBasicMaterial()
  const around = low ? 40 : 112

  // Hoops are grown from whatever the land is made of: roots, sandstone, ice.
  // The opening is exactly the scoring radius, and the bright band inside it
  // faces the player.
  const files = new Map()
  const rims = new Map()
  const fetchScan = (file) => {
    if (!files.has(file)) files.set(file, scan(file, abort.signal))
    return files.get(file)
  }
  // Two sizes of mesh: one for the next few hoops, one for the rest.
  function rimFor(land) {
    const look = LOOKS[land]?.ring
    if (!look) return
    const key = look.join()
    if (!rims.has(key)) {
      rims.set(key, null)
      fetchScan(look[0])
        .then(({ near, far }) => {
          const material = dress(near[0].source, look[1], 0.5)
          arrive(
            [
              [low ? far[0].geometry : near[0].geometry, material, 4],
              [far[0].geometry, material, 12, { shadow: false }],
            ],
            (meshes) => rims.set(key, meshes),
          )
        })
        .catch((e) => {
          // A plain painted hoop is better than none.
          rims.set(key, false)
          if (!abort.signal.aborted) console.warn('Hoop unavailable', e.message)
        })
    }
    return rims.get(key)
  }
  const spare = pool(ring(1.035, pill(0.17, 0.24, 0.075, low ? 3 : 6), around), shiny, 14, {
    colored: true,
  })
  const band = pool(ring(0.985, pill(0.035, 0.12, 0.016, low ? 2 : 4), around), light, 14, {
    colored: true,
    shadow: false,
  })

  // Coin: a small gold disc.
  const gold = new T.MeshStandardMaterial({ color: 0xffb21a, metalness: 0.85, roughness: 0.24 })
  const coin = pool(body(true), gold, 30)

  // Gem: a cut stone with a disc's outline, wide and shallow.
  const cut = new T.LatheGeometry(
    [
      [0, -0.46],
      [0.62, -0.2],
      [1, 0.02],
      [1, 0.1],
      [0.66, 0.32],
      [0, 0.32],
    ].map((p) => new T.Vector2(...p)),
    10,
  ).toNonIndexed()
  cut.computeVertexNormals()
  const stone = new T.MeshPhysicalMaterial({
    color: 0xc04bff,
    emissive: 0x7a10d8,
    emissiveIntensity: 0.55,
    roughness: 0.06,
    metalness: 0.15,
    clearcoat: 1,
    iridescence: 0.7,
    iridescenceIOR: 1.7,
  })
  const gem = pool(cut, stone, 3)
  const beam = pool(
    new T.CylinderGeometry(0.09, 0.09, 1, 10, 1, true),
    new T.MeshBasicMaterial({ color: 0xd27bff, transparent: true, opacity: 0.4, depthWrite: false }),
    3,
    { shadow: false },
  )

  // Bounce pad: a fat inflatable ring around a taut, quilted middle.
  const pad = pool(inflatable(low ? 64 : 144, low ? 12 : 26), rubber(), 12, { colored: true })

  // Ember: a lump of rock still molten inside. It breathes, then bursts.
  const CHUNKS = low ? 5 : 8
  let ember, chunk
  fetchScan('ember')
    .then(({ near, far }) => {
      const material = dress(near[0].source, 'ember', 0.35)
      arrive(
        [
          [low ? far[0].geometry : near[0].geometry, material, 9],
          [far[0].geometry, material, 9 * CHUNKS, { shadow: false }],
        ],
        (meshes) => ([ember, chunk] = meshes),
      )
    })
    .catch((e) => abort.signal.aborted || console.warn('Ember unavailable', e.message))
  const heart = pool(new T.SphereGeometry(1, low ? 16 : 32, low ? 10 : 20), light, 9, {
    colored: true,
    shadow: false,
  })

  // Slipstream: a whirl of air you can see down the middle of.
  const gale = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    uniforms: { time: { value: 0 } },
    vertexShader: `varying vec2 at; void main() { at = vec2(uv.x, position.z); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,
    fragmentShader: `varying vec2 at; uniform float time;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float value(vec2 p, float wrap) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); vec2 a = vec2(mod(i.x, wrap), i.y), b = vec2(mod(i.x + 1., wrap), i.y);
        return mix(mix(hash(a), hash(b), f.x), mix(hash(a + vec2(0, 1)), hash(b + vec2(0, 1)), f.x), f.y); }
      void main() {
        float turn = at.x + at.y * .42 - time * .55;
        float thin = value(vec2(turn * 34., at.y * 1.6 + time * 2.), 34.), wide = value(vec2(turn * 9., at.y * .9 + time), 9.);
        float streak = pow(thin, 2.2) * 1.3 + pow(wide, 3.) * .9; float ends = smoothstep(1.25, .35, abs(at.y));
        vec3 c = mix(vec3(.02, .5, .95), vec3(.75, 1., 1.), streak); gl_FragColor = vec4(c * streak * ends * 1.25, 1.);
      }`,
  })
  const whirl = pool(funnel(low ? 32 : 72), gale, 12, { shadow: false })

  // Wormhole: rings spin out from nothing and lock around a swirl.
  const gate = new T.Group()
  gate.visible = false
  root.add(gate)
  const violet = new T.MeshBasicMaterial({ color: new T.Color(0xa44dff).multiplyScalar(2.2) })
  const hoops = [
    [4.62, 0.12, 0.34],
    [5.75, 0.16, 0.3],
  ].map(([inner, width, depth]) => {
    const m = new T.Mesh(ring(inner, pill(width, depth, min(width, depth) * 0.42), around), violet)
    gate.add(m)
    return m
  })
  // A ragged ring of crystal holds the hole open.
  fetchScan('ring_ice')
    .then(({ near, far }) => {
      const m = new T.Mesh(low ? far[0].geometry : near[0].geometry, dress(near[0].source, 'geode', 0.6))
      m.castShadow = true
      m.userData.wide = 4.95
      gate.add(m)
      hoops.push(m)
    })
    .catch((e) => abort.signal.aborted || console.warn('Gate unavailable', e.message))
  const swirl = new T.Mesh(
    new T.CircleGeometry(4.75, 72),
    new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      uniforms: { time: { value: 0 }, open: { value: 0 } },
      vertexShader: `varying vec2 p; void main() { p = position.xy / 4.75; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `varying vec2 p; uniform float time, open;
        void main() {
          float r = length(p), a = atan(p.y, p.x);
          float deep = log(r + .05);
          float arm = .5 + .5 * sin(a * 3. + deep * 7. - time * 5.);
          float fine = .5 + .5 * sin(a * 7. - deep * 15. + time * 3.2);
          float rings = .5 + .5 * sin(deep * 22. + time * 9.);
          vec3 c = mix(vec3(.05, .01, .25), vec3(.62, .1, 1.), arm * arm);
          c = mix(c, vec3(1., .3, .75), pow(fine, 4.) * .7);
          c += vec3(.25, .75, 1.) * pow(rings, 10.) * .5;
          c += vec3(1.5, 1.2, 1.9) * smoothstep(.34, .0, r);
          float edge = smoothstep(open, open - .06, r);
          gl_FragColor = vec4(c, edge * .97);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  )
  gate.add(swirl)

  function update({ run, objects = run.objects, clock }) {
    const still = settings.reduced
    const time = still ? 0 : clock
    const [one, two] = LOOKS[landAt(run.depth)].hoops
    const accents = [one, two, 0x1b55f5]
    for (const p of pools) p.count = 0
    rimFor(landAt(run.depth) + 1)
    // How long ago each object was hit, for the short reactions.
    const hits = new Map()
    for (let i = run.events.length - 1; i >= 0; i--) {
      const e = run.events[i]
      if (run.time - e.time > 0.5) break
      if (e.objectId != null) hits.set(e.objectId, run.time - e.time)
    }
    let first = true
    for (const o of objects) {
      const ahead = o.z - run.z
      const since = hits.get(o.id)
      if (ahead > SEEN || ahead < -14) continue
      if (o.hit && (since === undefined || still)) continue
      if (!o.hit && ahead < -1.5) continue
      // Distant objects grow in, so the far end of the track stays clean.
      const size = o.r * smoothstep(SEEN - ahead, 0, 16)
      const wake = since ?? 0
      pose.rotation.set(0, 0, 0)
      pose.position.set(o.x, o.y, -o.z)
      pose.scale.setScalar(size)
      if (o.type === 'hoop') {
        const out = o.hit ? 1 + smoothstep(wake, 0, 0.15) * 0.45 : 1
        if (o.hit && (wake > 0.15 || ahead < -4.5)) continue
        pose.scale.set(size * out, size * out, size * (o.hit ? 1 - wake / 0.15 : 1))
        const aim = !o.hit && first
        if (!o.hit) first = false
        const wear = rimFor(landAt(run.depth + (ahead * run.rate) / SPAN))
        pose.rotation.z = o.id * 1.7
        const wide = wear ? 1.06 : 1
        pose.scale.multiplyScalar(wide)
        if (wear) stamp(wear[ahead < 45 && wear[0].count < 4 ? 0 : 1])
        else if (wear === false) stamp(spare, other.setHex(accents[(o.row ?? 0) % 2 ? 1 : 0]))
        pose.rotation.z = 0
        pose.scale.multiplyScalar(1 / wide)
        // The next hoop is the brightest thing on the track.
        stamp(band, other.setHex(0xfffbe8), aim ? 1.9 + 0.35 * sin(time * 7) : 1)
      } else if (o.type === 'coin') {
        if (o.hit) continue
        pose.scale.setScalar(size * 0.98)
        pose.rotation.set(PI / 2, 0, time * 2.4 + o.id, 'YXZ')
        pose.rotation.y = 0
        pose.rotation.set(PI / 2 - 0.25, time * 2.4 + o.id * 0.6, 0, 'YXZ')
        stamp(coin)
      } else if (o.type === 'gem') {
        if (o.hit) continue
        pose.position.y += 0.18 * sin(time * 2)
        pose.rotation.set(0.42, time * 1.1, 0, 'YXZ')
        pose.scale.setScalar(size * 0.72)
        stamp(gem)
        pose.rotation.set(0, 0, 0)
        pose.position.y = 30
        pose.scale.set(1, 60, 1)
        stamp(beam)
      } else if (o.type === 'trampoline') {
        const squash = o.hit ? Math.exp(-wake * 9) * cos(wake * 34) : 0
        const sigh = still ? 0 : 0.03 * sin(time * 2.6 + o.id)
        pose.position.y = 0.05
        pose.rotation.y = o.id
        pose.scale.set(
          size * (1 + 0.16 * squash),
          size * (1 + sigh - 0.55 * squash),
          size * (1 + 0.16 * squash),
        )
        stamp(pad, other.setHex(0xffffff))
      } else if (o.type === 'bomb') {
        if (o.hit && wake > 0.42) continue
        const apart = o.hit ? smoothstep(wake, 0, 0.42) : 0
        const breathe = 1 + (still ? 0 : 0.045 * sin(time * 5 + o.id))
        const R = size * 1.05 * breathe
        if (!o.hit) {
          pose.scale.setScalar(R * 1.95)
          pose.rotation.set(o.id, time * 0.5 + o.id, 0)
          if (ember) stamp(ember)
          continue
        }
        pose.scale.setScalar(R * (0.72 + apart * 0.5) * (1 - apart))
        stamp(heart, other.setHex(0xff7a1a), 2.4)
        for (let i = 0; chunk && i < CHUNKS; i++) {
          const turn = i * 2.4 + o.id,
            lean = cos(i * 1.7 + o.id),
            fly = R * (0.4 + apart * 4.2)
          pose.position.set(o.x + cos(turn) * fly, o.y + lean * fly * 0.8, -o.z + sin(turn) * fly)
          pose.rotation.set(turn + apart * 5, turn * 2 + apart * 7, 0)
          pose.scale.setScalar(R * (0.55 + 0.25 * sin(i * 3.1)) * (1 - apart * apart))
          stamp(chunk)
        }
      } else if (o.type === 'rocket') {
        if (o.hit) continue
        pose.scale.set(size, size, size * 1.25)
        stamp(whirl)
        pose.scale.set(size * 0.74, size * 0.74, -size * 1.5)
        stamp(whirl)
      }
    }
    gale.uniforms.time.value = time
    for (const p of pools) {
      p.visible = p.count > 0
      if (!p.visible) continue
      p.instanceMatrix.needsUpdate = true
      if (p.instanceColor) p.instanceColor.needsUpdate = true
    }

    const g = run.gate
    gate.visible = !!g
    if (!g) return
    const u = T.MathUtils.clamp((run.z - g.from) / (g.z - g.from), 0, 1)
    gate.position.set(g.x, g.y, -g.z)
    hoops.forEach((m, i) => {
      const grow = smoothstep(u, i * 0.07, 0.34 + i * 0.07)
      const settle = 1 - smoothstep(u, 0.1, 0.62)
      m.scale.setScalar(
        max(0.001, (m.userData.wide ?? 1) * grow * (1 + 0.5 * settle * (i % 2 ? 1 : -0.5))),
      )
      m.rotation.set(
        settle * (i % 2 ? 2.6 : -2.1),
        settle * (i % 2 ? -1.7 : 2.9),
        time * (i % 2 ? 0.8 : -0.6),
      )
    })
    swirl.material.uniforms.time.value = time
    swirl.material.uniforms.open.value = lerp(0, 1.06, smoothstep(u, 0.16, 0.56))
  }
  return {
    update,
    dispose() {
      abort.abort()
      root.removeFromParent()
      const materials = new Set()
      root.traverse((o) => {
        o.geometry?.dispose()
        if (o.material) materials.add(o.material)
        if (o.isInstancedMesh) o.dispose()
      })
      for (const m of materials) m.dispose()
    },
  }
}
