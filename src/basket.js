import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { windAt } from './physics.js'

const { sin, cos, PI } = Math
const TAU = PI * 2
const V = T.Vector3
const up = new V(0, 1, 0)
const amber = 0xffba06,
  lemon = 0xffdb49,
  navy = 0x1a3048,
  steel = 0xd9e5ed
const polar = (a, r, y) => new V(sin(a) * r, y, cos(a) * r)

// On renderers without an environment texture, mirror a soft horizon in
// the galvanized links. Leave the sun highlight to the scene's actual lights.
function galvanized(vertexColors) {
  const material = new T.MeshStandardMaterial({ vertexColors, metalness: 0.83, roughness: 0.31 })
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      #ifndef USE_ENVMAP
        vec3 reflected = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
        float h = reflected.y;
        vec3 sky = mix(vec3(1.04, 1.07, 1.13), vec3(.23, .44, .67), smoothstep(.12, .64, h));
        vec3 ground = mix(vec3(.2, .23, .18), vec3(.023, .041, .051), smoothstep(-.7, -.20, h));
        vec3 reflection = mix(ground, sky, smoothstep(-.04, .18, h));
        float glint = max(0.,1.-abs(dot(reflected,vec3(-.8,0.,.6))-.08)*3.);
        outgoingLight += (reflection + .65*glint*glint) * diffuseColor.rgb * .74;
      #endif
      #include <opaque_fragment>`,
    )
  }
  return material
}

function fixture(parent, geometry, material) {
  const mesh = new T.Mesh(geometry, material)
  mesh.castShadow = mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

// Batch the stationary rails, bolts and turned hardware by surface finish.
function batch(far = false) {
  const parts = []
  function add(geo, tint) {
    const n = geo.attributes.position.count
    const values = new Float32Array(n * 3)
    const color = new T.Color(tint)
    for (let i = 0; i < n; i++) color.toArray(values, i * 3)
    geo.setAttribute('color', new T.BufferAttribute(values, 3))
    parts.push(geo)
  }
  return {
    ring(r, y, wire, color) {
      add(
        new T.TorusGeometry(r, wire, far ? 5 : 8, far ? 20 : 64).rotateX(PI / 2).translate(0, y, 0),
        color,
      )
    },
    band(r, y, height, color) {
      add(new T.CylinderGeometry(r, r, height, far ? 18 : 48).translate(0, y, 0), color)
    },
    rod(start, end, r, color, facets = 8) {
      const v = end.clone().sub(start)
      const middle = start.clone().lerp(end, 0.5)
      const geometry = new T.CylinderGeometry(r, r, v.length(), facets)
      geometry.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, v.normalize()))
      add(geometry.translate(middle.x, middle.y, middle.z), color)
    },
    finish(parent, material) {
      return fixture(parent, mergeGeometries(parts), material)
    },
  }
}

function printTexture(width, height, paint) {
  if (typeof document === 'undefined') return null
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  paint(canvas.getContext('2d'))
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

function paintBand(c, number) {
  const gradient = c.createLinearGradient(0, 0, 0, 96)
  for (const [stop, tint] of [
    [0, '#ea9505'],
    [0.05, '#ffe768'],
    [0.24, '#ffd325'],
    [0.9, '#ffb609'],
    [1, '#dd6e00'],
  ]) {
    gradient.addColorStop(stop, tint)
  }
  c.fillStyle = gradient
  c.fillRect(0, 0, 2048, 96)
  c.fillStyle = '#162c45'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (let i = 0; i < 4; i++) {
    c.save()
    c.translate(256 + i * 512, 48)
    c.transform(1, 0, -0.14, 1, 0, 0)
    c.font = '900 78px "Nunito Variable", sans-serif'
    c.fillText(String(number).padStart(2, '0'), 0, 4, 116)
    for (const side of [-1, 1]) {
      c.fillRect(72 * side, -30, 3 * side, 60)
      for (let j = 0; j < 3; j++) c.fillRect((88 + j * 14) * side, -14, 9 * side, 28)
    }
    c.font = '900 20px "Nunito Variable", sans-serif'
    c.fillText('DISC GOLF', 188, -10)
    c.font = '900 28px "Nunito Variable", sans-serif'
    c.fillText('FRENZY', 188, 12)
    c.restore()
  }
}

function buildFrame(basket) {
  const paint = batch()
  const metal = batch()
  const enamel = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.08, roughness: 0.31 })
  // Ground socket, shaft, split end caps and upper flag extension.
  metal.band(0.07, 0.745, 1.74, steel)
  paint.band(0.102, 0.032, 0.135, navy)
  paint.band(0.089, 0.118, 0.056, amber)
  metal.ring(0.081, 0.143, 0.009, steel)
  paint.band(0.12, 0.414, 0.092, navy)
  paint.band(0.098, 0.49, 0.071, amber)
  paint.band(0.087, 1.42, 0.105, navy)
  metal.band(0.031, 2.085, 1.01, steel)
  paint.band(0.086, 1.63, 0.048, navy)
  paint.band(0.057, 1.67, 0.042, amber)
  metal.ring(0.038, 1.695, 0.007, steel)
  for (const y of [2.145, 2.548]) paint.band(0.04, y, 0.022, navy)
  paint.band(0.047, 2.587, 0.036, amber)
  metal.ring(0.037, 2.605, 0.006, steel)

  // Tapered basket, welded wire floor and rolled rim. Disc rests at y=.48.
  for (const r of [0.19, 0.28, 0.37, 0.448]) paint.ring(r, 0.46, 0.011, amber)
  paint.ring(0.438, 0.436, 0.016, navy)
  paint.ring(0.514, 0.565, 0.011, amber)
  paint.ring(0.553, 0.655, 0.015, navy)
  paint.ring(0.554, 0.685, 0.017, amber)
  for (let i = 0; i < 24; i++) {
    const a = ((i + 0.5) * TAU) / 24
    paint.rod(polar(a, 0.11, 0.451), polar(a, 0.451, 0.451), 0.011, amber)
    paint.rod(polar(a, 0.451, 0.451), polar(a, 0.556, 0.682), 0.011, amber)
    if (i % 4 === 0) {
      metal.rod(polar(a, 0.067, 0.34), polar(a, 0.27, 0.445), 0.013, steel)
      metal.rod(polar(a, 0.069, 1.565), polar(a, 0.525, 1.57), 0.012, steel)
      metal.rod(polar(a, 0.067, 1.64), polar(a, 0.12, 1.64), 0.015, steel, 6)
    }
  }
  // The lip spans 1.445–1.615 m above the green. The chain hooks and
  // compact inner rail hang below it, matching the contact model.
  paint.ring(0.511, 1.46, 0.018, navy)
  paint.ring(0.516, 1.604, 0.014, lemon)
  paint.band(0.522, 1.589, 0.016, amber)
  metal.ring(0.481, 1.448, 0.009, steel)
  metal.ring(0.273, 1.448, 0.009, steel)
  metal.ring(0.152, 0.711, 0.014, steel)
  metal.ring(0.109, 0.711, 0.01, steel)
  for (let i = 0; i < 4; i++) {
    const a = ((i + 0.5) * TAU) / 4
    metal.rod(polar(a, 0.526, 1.53), polar(a, 0.537, 1.53), 0.009, steel, 6)
    metal.rod(polar(a, 0.109, 0.711), polar(a, 0.15, 0.711), 0.009, steel)
    metal.rod(polar(a, 0.273, 1.448), polar(a, 0.273, 1.583), 0.009, steel)
    metal.rod(polar(a, 0.481, 1.448), polar(a, 0.481, 1.583), 0.009, steel)
  }
  const rails = paint.finish(basket, enamel)
  const hardware = metal.finish(basket, galvanized(true))
  // At tee distance the thin welds and link gaps are smaller than a pixel.
  // Preserve the dark trim, cage opening and gold rims without shimmer.
  const coarse = batch(true)
  coarse.band(0.069, 0.725, 1.68, 0x888f94)
  coarse.band(0.03, 2.075, 1.02, 0xbac5ce)
  coarse.band(0.106, 0.077, 0.16, navy)
  coarse.band(0.515, 1.456, 0.035, navy)
  coarse.band(0.527, 1.593, 0.035, lemon)
  coarse.ring(0.45, 0.46, 0.025, amber)
  coarse.ring(0.517, 0.57, 0.014, amber)
  coarse.ring(0.553, 0.665, 0.024, navy)
  coarse.ring(0.553, 0.687, 0.021, lemon)
  for (let i = 0; i < 16; i++) {
    const a = (i * TAU) / 16
    coarse.rod(polar(a, 0.445, 0.45), polar(a, 0.55, 0.675), 0.013, amber, 5)
  }
  const silhouette = coarse.finish(basket, new T.MeshLambertMaterial({ vertexColors: true }))
  let number = 1
  const map = printTexture(2048, 96, (c) => paintBand(c, number))
  const band = fixture(
    basket,
    new T.CylinderGeometry(0.53, 0.53, 0.145, 72, 1, true, -PI / 4),
    new T.MeshStandardMaterial({
      map,
      side: T.DoubleSide,
      color: map ? 0xffffff : amber,
      metalness: 0.09,
      roughness: 0.32,
      emissiveMap: map,
      emissive: 0xa3a39d,
    }),
  )
  band.position.y = 1.534
  return (n, detailed) => {
    rails.visible = hardware.visible = detailed
    silhouette.visible = !detailed
    if (!map || n === number) return
    number = n
    paintBand(map.image.getContext('2d'), n)
    map.needsUpdate = true
  }
}

// Stretch only the two straight portions of each oval link. This keeps
// a constant wire diameter even at the two tight bends.
function linkGeometry() {
  const geometry = new T.TorusGeometry(0.016, 0.0056, 6, 14)
  const { position, normal } = geometry.attributes
  for (let i = 0; i < position.count; i++) {
    const j = i % 15
    const v = (TAU * Math.floor(i / 15)) / 6
    const upper = j <= 6 || j === 14
    const u = ((j === 14 ? 0 : upper ? j : j - 1) * PI) / 6
    const r = 0.016 + 0.0059 * cos(v)
    position.setXYZ(i, r * cos(u), r * sin(u) + (upper ? 0.021 : -0.021), 0.0059 * sin(v))
    normal.setXYZ(i, cos(u) * cos(v), sin(u) * cos(v), sin(v))
  }
  return geometry
}

function makeChains(basket) {
  const strands = []
  const distant = batch(true)
  let count = 0
  for (const inner of [false, true]) {
    const n = inner ? 9 : 18
    for (let i = 0; i < n; i++) {
      const a = ((i + (inner ? 0.5 : 0)) * TAU) / n
      const top = polar(a, inner ? 0.273 : 0.481, 1.453)
      const end = polar(a, inner ? 0.109 : 0.152, 0.71)
      const rows = inner ? 12 : 13
      const twist = a + 0.29 * sin(i * 9)
      const turns = [twist, twist + PI / 2].map((t) => new T.Quaternion().setFromAxisAngle(up, t))
      strands.push({ top, end, rows, turns, inner })
      count += rows
      if (!inner) distant.rod(top, end, 0.013, i % 2 ? 0x4a5862 : 0x91a6b2, 5)
    }
  }
  const far = new T.Group()
  basket.add(far)
  distant.finish(far, new T.MeshLambertMaterial({ vertexColors: true }))
  const chains = new T.InstancedMesh(linkGeometry(), galvanized(false), count)
  chains.instanceMatrix.setUsage(T.DynamicDrawUsage)
  chains.castShadow = chains.receiveShadow = true
  chains.boundingSphere = new T.Sphere(new V(0, 1.06, 0), 0.95)
  basket.add(chains)
  const matrix = new T.Matrix4()
  const rotation = new T.Quaternion()
  const direction = new V(),
    start = new V(),
    end = new V(),
    scale = new V(1, 1, 1)
  const tint = new T.Color()
  function pose(hit, age) {
    const dx = hit ? hit.pos.x - basket.position.x : 0
    const dz = hit ? -hit.pos.z - basket.position.z : 0
    const speed = hit ? Math.max(0.01, Math.hypot(hit.vel.x, hit.vel.z)) : 1
    let k = 0
    for (const s of strands) {
      // A pulse propagates from the struck strands to their neighbors.
      // Keep both ends pinned to their respective suspension rings.
      const d = Math.hypot(s.top.x - dx, s.top.z - dz)
      const t = Math.max(0, age - d * 0.085)
      const swing = hit
        ? (0.04 + 0.164 * hit.strength) * Math.exp(-3.25 * t - 2.5 * d) * sin((19 + d * 6) * t)
        : 0
      start.copy(s.top)
      for (let i = 0; i < s.rows; i++, k++) {
        const u = (i + 1) / s.rows
        end.lerpVectors(s.top, s.end, u)
        if (hit) {
          const pulse = swing * (sin(PI * u) + 0.15 * sin(3 * PI * u) * cos(t * 29))
          end.x += (hit.vel.x / speed) * pulse
          end.z -= (hit.vel.z / speed) * pulse
        }
        direction.subVectors(start, end)
        scale.y = direction.length() / 0.062
        rotation.setFromUnitVectors(up, direction.normalize()).multiply(s.turns[i % 2])
        matrix.compose(start.lerp(end, 0.5), rotation, scale)
        chains.setMatrixAt(k, matrix)
        if (!hit) {
          const value = (s.inner ? 0.48 : 0.96) * (0.73 + 0.27 * sin(PI * u))
          chains.setColorAt(k, tint.setRGB(value * 0.94, value * 0.97, value))
        }
        start.copy(end)
      }
    }
    chains.instanceMatrix.needsUpdate = true
  }
  pose(null, 0)
  let impact,
    age = 0,
    lastTime = 0,
    previous,
    changed = false
  function update(dt, flight, settings, detailed) {
    chains.visible = detailed
    far.visible = !chains.visible
    if (flight !== previous || flight?.time < lastTime) impact = null
    previous = flight
    lastTime = flight?.time ?? 0
    if (!settings.reduced && flight?.events?.length) {
      const event = flight.events.findLast(
        (e) => e.pos && e.vel && (e.type === 'chains' || e.type === 'chainOut'),
      )
      if (event && event !== impact) {
        impact = event
        age = 0
      }
    }
    if (impact) age += dt
    if (chains.visible) {
      if (impact && age < 1.65 && !settings.reduced) {
        pose(impact, age)
        changed = true
      } else if (changed) {
        pose(null, 0)
        changed = false
      }
    }
  }
  return { chains, update }
}

function makePennant(basket, hole) {
  const map = printTexture(512, 256, (c) => {
    c.fillStyle = '#ff321a'
    c.fillRect(0, 0, 512, 256)
    c.fillStyle = '#ae1817'
    c.fillRect(0, 0, 19, 256)
    c.strokeStyle = '#ffc298'
    c.setLineDash([5, 4])
    c.lineWidth = 2
    c.strokeRect(12, 7, 491, 242)
    c.setLineDash([])
    c.fillStyle = '#fffbe6'
    c.beginPath()
    c.ellipse(123, 125, 64, 20, -0.24, 0, TAU)
    c.fill()
    c.beginPath()
    c.moveTo(65, 155)
    c.quadraticCurveTo(109, 166, 189, 117)
    c.quadraticCurveTo(137, 191, 65, 155)
    c.fill()
  })
  const cloth = new T.PlaneGeometry(1, 1, 28, 8)
  const flag = fixture(
    basket,
    cloth,
    new T.MeshStandardMaterial({
      map,
      color: map ? 0xffffff : 0xff3619,
      side: T.DoubleSide,
      roughness: 0.84,
      emissiveMap: map,
      emissive: 0x8c7676,
    }),
  )
  flag.position.set(0, 2.546, 0)
  const { position, uv } = cloth.attributes
  position.setUsage(T.DynamicDrawUsage)
  cloth.boundingSphere = new T.Sphere(new V(0.45, -0.2, 0), 0.7)
  let yaw,
    phase = (hole.seed ?? 0) % 29
  function update(dt, flight, elapsed, settings) {
    const wind = windAt(hole, hole.basket, flight?.time || 0, flight)
    const speed = Math.hypot(wind.x, wind.z)
    const force = Math.min(1, speed / 6)
    const target = speed < 0.15 ? 0 : Math.atan2(wind.z, wind.x)
    if (yaw == null || settings.reduced) yaw = target
    else yaw += Math.atan2(sin(target - yaw), cos(target - yaw)) * (1 - Math.exp(-dt * 4.6))
    if (!settings.reduced) phase += dt * (3.3 + force * 6)
    flag.rotation.y = yaw + 0.09 * sin(phase * 0.63)
    const slack = 1 - force
    for (let i = 0; i < position.count; i++) {
      const u = uv.getX(i),
        v = 1 - uv.getY(i)
      const billow = sin(8.4 * u - phase + 0.7 * v) + 0.33 * sin(15 * u - 1.6 * phase - v)
      const x = 0.028 + u * (0.88 - slack * 0.097)
      const y = -0.392 * (v * (1 - u * 0.98) + 0.49 * u) - slack * u * u * 0.122 + u * billow * 0.023
      const z = billow * (0.014 + 0.08 * u) * Math.min(1, 12 * u)
      position.setXYZ(i, x, y, z)
    }
    position.needsUpdate = true
    cloth.computeVertexNormals()
  }
  return { flag, update }
}

export function makeBasket(hole) {
  const basket = new T.Group()
  const label = buildFrame(basket)
  const chains = makeChains(basket)
  const pennant = makePennant(basket, hole)
  return {
    basket,
    flag: pennant.flag,
    chains: chains.chains,
    update(dt, flight, elapsed, settings = {}, camera, number = 1) {
      const distance = camera ? camera.position.distanceTo(basket.position) : 0
      const low = settings.quality === 'low'
      label(number, distance < (low ? 16 : 29))
      chains.update(dt, flight, settings, distance < (low ? 8 : 16))
      pennant.update(dt, flight, elapsed, settings)
    },
  }
}
