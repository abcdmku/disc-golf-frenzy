import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { createScenery } from './scenery.js'
import { createWeather } from './weather.js'
import { terrain } from './courses.js'
import { discCanvas, look } from './cosmetics.js'
import { windAt } from './physics.js'

const V = THREE.Vector3
const TAU = Math.PI * 2
const { clamp, lerp, degToRad } = THREE.MathUtils

// The frame and hanging chains each get a single draw call, even close up.
function makeBasket() {
  const basket = new THREE.Group()
  const yellow = 0xffbd09,
    dark = 0x192951,
    steel = 0xb8c9d3
  const parts = []
  const links = []
  function add(geo, color, group = parts) {
    const n = geo.getAttribute('position').count
    const rgb = new THREE.Color(color)
    const colors = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) rgb.toArray(colors, 3 * i)
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    group.push(geo)
  }
  function band(radius, y, height, color) {
    add(new THREE.CylinderGeometry(radius, radius, height, 32).translate(0, y, 0), color)
  }
  function ring(radius, y, thickness, color) {
    add(new THREE.TorusGeometry(radius, thickness, 6, 40).rotateX(Math.PI / 2).translate(0, y, 0), color)
  }
  function rod(a, b, r, color) {
    const direction = b.clone().sub(a)
    const mid = a.clone().lerp(b, 0.5)
    const geo = new THREE.CylinderGeometry(r, r, direction.length(), 6)
    geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), direction.normalize()))
    add(geo.translate(mid.x, mid.y, mid.z), color)
  }
  band(0.07, 0.78, 1.7, steel)
  band(0.115, 0.095, 0.19, dark)
  band(0.13, 0.2, 0.04, yellow)
  band(0.46, 0.43, 0.055, dark)
  band(0.46, 0.46, 0.04, yellow)
  ring(0.57, 0.655, 0.025, dark)
  ring(0.57, 0.68, 0.025, yellow)
  ring(0.52, 0.565, 0.014, steel)
  ring(0.15, 0.72, 0.018, steel)
  for (let i = 0; i < 20; i++) {
    const angle = (i * TAU) / 20
    const point = (r, y) => new V(r * Math.sin(angle), y, r * Math.cos(angle))
    rod(point(0.44, 0.46), point(0.57, 0.66), 0.013, steel)
    const start = point(0.49, 1.46)
    const end = point(0.15, 0.71)
    const slope = new THREE.Quaternion().setFromUnitVectors(
      new V(0, 1, 0),
      start.clone().sub(end).normalize(),
    )
    for (let j = 0; j < 11; j++) {
      const mid = start.clone().lerp(end, (j + 0.5) / 11)
      const link = new THREE.TorusGeometry(0.025, 0.0085, 4, 8)
        .scale(1, 1.76, 1)
        .rotateY(angle + ((j % 2) * Math.PI) / 2)
        .applyQuaternion(slope)
        .translate(mid.x, mid.y, mid.z)
      add(link, j % 2 ? 0x8398aa : 0xe0e8ef, links)
    }
    const bolt = point(0.532, 1.535)
    add(new THREE.SphereGeometry(0.015, 6, 4).translate(bolt.x, bolt.y, bolt.z), dark)
  }
  band(0.53, 1.53, 0.17, yellow)
  ring(0.528, 1.445, 0.019, dark)
  ring(0.53, 1.612, 0.015, 0xffef6b)
  band(0.031, 2.1, 1, dark)
  band(0.049, 2.59, 0.05, yellow)
  const metal = new THREE.MeshLambertMaterial({ vertexColors: true })
  const chains = new THREE.Mesh(mergeGeometries(links).translate(0, -1.46, 0), metal)
  chains.position.y = 1.46
  basket.add(new THREE.Mesh(mergeGeometries(parts), metal), chains)

  const pennant = new THREE.Shape()
  pennant.moveTo(0, 0)
  pennant.lineTo(0.86, -0.18)
  pennant.lineTo(0, -0.39)
  const flag = new THREE.Mesh(
    new THREE.ShapeGeometry(pennant),
    new THREE.MeshBasicMaterial({ color: 0xff4527, side: THREE.DoubleSide }),
  )
  flag.position.y = 2.55
  basket.add(flag)
  return { basket, flag, chains }
}

// In-world icons use an anchor at the foot of the sprite. Scale them against
// the frustum so long approaches are as legible as short upshots.
function icon(width, height, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = width * 3
  canvas.height = height * 3
  const ctx = canvas.getContext('2d')
  ctx.scale(3, 3)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  paint(ctx)
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.minFilter = THREE.LinearMipmapNearestFilter
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map,
      depthWrite: false,
      depthTest: false,
      fog: false,
      transparent: true,
    }),
  )
  sprite.renderOrder = 20
  return sprite
}

function makePin(holeNumber) {
  const pin = icon(60, 60, (ctx) => {
    ctx.translate(30, 25)
    ctx.strokeStyle = '#fff9e7'
    ctx.lineWidth = 8
    const fill = ctx.createLinearGradient(0, -20, 0, 26)
    fill.addColorStop(0, '#fff482')
    fill.addColorStop(0.44, '#ffce22')
    fill.addColorStop(1, '#ff9822')
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.arc(0, 0, 20, Math.PI * 0.76, Math.PI * 2.24)
    ctx.lineTo(0, 31)
    ctx.closePath()
    ctx.stroke()
    ctx.strokeStyle = '#102b49'
    ctx.lineWidth = 5
    ctx.stroke()
    ctx.fill()
    ctx.fillStyle = '#102b49'
    ctx.font = '22px "Lilita One", "Arial Black", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(String(holeNumber).padStart(2, '0'), 0, 8)
  })
  pin.center.set(0.5, 0)
  return pin
}

function makeReticle() {
  return icon(36, 36, (ctx) => {
    ctx.translate(18, 18)
    ctx.beginPath()
    for (let i = 0; i < 4; i++) {
      ctx.moveTo(7, 0)
      ctx.lineTo(13, 0)
      ctx.rotate(TAU / 4)
    }
    ctx.moveTo(0, 0)
    ctx.lineTo(0, 0.1)
    ctx.strokeStyle = '#0b2348bb'
    ctx.lineWidth = 5
    ctx.stroke()
    ctx.strokeStyle = 'white'
    ctx.lineWidth = 2.25
    ctx.stroke()
  })
}

function makeGate(point) {
  const gate = new THREE.Group()
  gate.position.set(point.x, point.y, -point.z)
  const radius = point.r ?? 3
  function loop(r, width, color, opacity = 1, arc = TAU, turn = 0) {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(r, width, 6, 56, arc),
      new THREE.MeshBasicMaterial({
        color,
        transparent: opacity < 1,
        opacity,
        depthWrite: opacity === 1,
      }),
    )
    mesh.rotation.z = turn
    gate.add(mesh)
    return mesh
  }
  loop(radius, 0.089, 0x34fbd5)
  loop(radius * 0.972, 0.032, 0xffffff)
  const aura = loop(radius, 0.23, 0x22ffda, 0.24)
  for (let i = 0; i < 3; i++) loop(radius * 1.082, 0.054, 0xffcc33, 1, TAU / 5, (i * TAU) / 3)
  return { gate, aura }
}

function makeRings(hole, practice) {
  const rings = new THREE.Group()
  // Conform to the same ground profile as the collision simulation.
  const target = hole.basket
  for (const [radius, color] of practice
    ? [
        [3, 0xffcd34],
        [6, 0xffffff],
        [9, 0x38ddfd],
      ]
    : [[1.55, 0xfff3aa]]) {
    const geo = new THREE.RingGeometry(radius - (practice ? 0.16 : 0.085), radius, 64)
    geo.rotateX(-Math.PI / 2).translate(target.x, 0, -target.z)
    const pos = geo.getAttribute('position')
    for (let i = 0; i < pos.count; i++) {
      pos.setY(i, terrain(hole, pos.getX(i), -pos.getZ(i)) + 0.055)
    }
    rings.add(
      new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
      ),
    )
  }
  return rings
}

function groundShadow(size) {
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(size, 28).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      color: 0x102a31,
      opacity: 0.29,
      transparent: true,
      depthWrite: false,
    }),
  )
  return mesh
}

function makeDisc(disc) {
  const model = new THREE.Group()
  const style = look(disc)
  const texture = new THREE.CanvasTexture(discCanvas(disc, 512))
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  const rim = new THREE.Color(style.rim ?? style.color)
  const glow = new THREE.Color(style.glow)
  const height = { distance: 0.11, fairway: 0.13, midrange: 0.155, putter: 0.184 }[disc.type] || 0.15
  // A visible rounded aerodynamic edge. The mesh scales with camera distance
  // for legibility; collision and scoring always use the physics radius.
  const edge = new THREE.LatheGeometry(
    [
      [0.89, 0],
      [0.976, 0.003],
      [1, 0.03],
      [1, height * 0.55],
      [0.98, height * 0.75],
      [0.93, height],
      [0.89, height],
    ].map(([r, y]) => new THREE.Vector2(r, y - height / 2)),
    disc.cyborg ? 12 : 56,
  )
  const edgeMaterial = new THREE.MeshPhongMaterial({
    color: rim,
    emissive: glow,
    emissiveIntensity: style.intensity * 0.45,
    specular: 0xf1f7ff,
    shininess: style.finish === 'satin' ? 12 : 70,
    side: THREE.DoubleSide,
  })
  model.add(new THREE.Mesh(edge, edgeMaterial))
  // discCanvas also includes a radial rim, so scale its UVs for the inset.
  const faceGeometry = new THREE.CircleGeometry(0.935, 56).rotateX(-Math.PI / 2)
  const uv = faceGeometry.getAttribute('uv')
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.9 + 0.05, uv.getY(i) * 0.9 + 0.05)
  const jewel = style.finish === 'jewel'
  const face = new THREE.Mesh(
    faceGeometry,
    new THREE.MeshBasicMaterial({ map: texture, transparent: jewel }),
  )
  face.position.y = height / 2 + 0.001
  model.add(face)
  const stampMap = style.stamp ? new THREE.CanvasTexture(discCanvas(disc, 256, style, true)) : null
  if (stampMap) stampMap.colorSpace = THREE.SRGBColorSpace
  const underside = new THREE.Mesh(
    faceGeometry.clone().rotateX(Math.PI),
    new THREE.MeshLambertMaterial({
      color: style.stamp ? 0xffffff : style.color,
      map: stampMap,
      side: THREE.DoubleSide,
      transparent: jewel,
      opacity: jewel ? 0.4 : 1,
    }),
  )
  underside.position.y = -height * 0.18
  model.add(underside)
  const edgeLine = new THREE.Mesh(
    new THREE.TorusGeometry(0.992, 0.019, 6, disc.cyborg ? 12 : 56).rotateX(Math.PI / 2),
    new THREE.MeshBasicMaterial({
      color: style.intensity > 0.25 || disc.cyborg ? glow : rim.clone().multiplyScalar(0.36),
    }),
  )
  edgeLine.position.y = -height * 0.24
  model.add(edgeLine)
  if (disc.cyborg) {
    const foil = new THREE.BoxGeometry(0.14, 0.076, 0.52).translate(1, 0, 0)
    const foilMaterial = new THREE.MeshBasicMaterial({ color: glow })
    for (let i = 0; i < 6; i++) {
      const fin = new THREE.Mesh(foil, foilMaterial)
      fin.rotation.y = (i * TAU) / 6
      model.add(fin)
    }
  }
  return { model, style, edgeMaterial }
}

// Fixed-size instance pools avoid reallocating buffers every time aim changes.
function instances(geometry, n, opacity = 1) {
  const mesh = new THREE.InstancedMesh(
    geometry,
    new THREE.MeshBasicMaterial({
      transparent: opacity < 1,
      opacity,
      depthWrite: opacity === 1,
      fog: false,
    }),
    n,
  )
  mesh.frustumCulled = false
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  mesh.count = 0
  return mesh
}

const transform = new THREE.Object3D()
function stamp(pool, position, scale, color, rotation) {
  const i = pool.count++
  transform.position.copy(position)
  if (rotation) transform.quaternion.copy(rotation)
  else transform.quaternion.identity()
  transform.scale.setScalar(scale)
  transform.updateMatrix()
  pool.setMatrixAt(i, transform.matrix)
  pool.setColorAt(i, color)
  pool.instanceMatrix.needsUpdate = true
  pool.instanceColor.needsUpdate = true
}

const previewWhite = new THREE.Color(0xfffef4)
const previewEnd = new THREE.Color(0x2df3ff)
function updatePreview(dots, preview, camera, basket) {
  dots.count = 0
  if (!preview?.length) return
  const p = new V(),
    tint = new THREE.Color(),
    screen = new V()
  const prev = new V()
  const launch = new V(preview[0].x, preview[0].y, -preview[0].z)
  const target = basket.position.clone().project(camera)
  const flag = basket.position
    .clone()
    .add(new V(0, 2.7, 0))
    .project(camera)
  let lastX, lastY
  for (let i = 1; i < preview.length; i++) {
    const start = preview[i - 1]
    const pt = preview[i]
    prev.set(start.x, start.y, -start.z)
    // Interpolate near-field points so the dashes start at the nose, even
    // when the first solver sample already lies several metres downrange.
    const steps = i < 4 ? 16 : 1
    for (let j = 1; j <= steps; j++) {
      p.set(pt.x, pt.y, -pt.z).lerp(prev, 1 - j / steps)
      if (p.distanceToSquared(launch) < 0.094) continue
      screen.copy(p).project(camera)
      // Do not paint over the chains while lining up an approach.
      if (
        target.z < 1 &&
        screen.y > target.y - 0.012 &&
        screen.y < flag.y + 0.012 &&
        Math.abs(screen.x - target.x) * camera.aspect < (flag.y - target.y) * 0.23 + 0.012
      )
        continue
      if (
        lastX !== undefined &&
        Math.hypot((screen.x - lastX) * camera.aspect, screen.y - lastY) < 0.043
      )
        continue
      const size = clamp(p.distanceTo(camera.position) * 0.0058, 0.012, 0.19)
      stamp(dots, p, size, tint.copy(previewWhite).lerp(previewEnd, i / preview.length))
      lastX = screen.x
      lastY = screen.y
      if (dots.count === dots.instanceMatrix.count) return
    }
  }
}

const trailPalette = { fire: 0xff662b, ice: 0x93eaff, stars: 0xffc033 }
const boosts = { speed: 0xff691b, glide: 0x66e3ff, turn: 0xe871ff, wind: 0x65ffcd }

function makeTrail(parent, settings) {
  const samples = 48
  const history = Array.from({ length: samples }, () => new V())
  const geo = new THREE.BufferGeometry()
  const points = new THREE.BufferAttribute(new Float32Array(samples * 9), 3)
  const colors = new THREE.BufferAttribute(new Float32Array(samples * 12), 4)
  const faces = []
  for (let i = 3; i < samples * 3; i += 3) {
    faces.push(i - 3, i - 2, i, i, i - 2, i + 1, i - 2, i - 1, i + 1, i + 1, i - 1, i + 2)
  }
  geo.setIndex(faces)
  geo.setAttribute('position', points.setUsage(THREE.DynamicDrawUsage))
  geo.setAttribute('color', colors.setUsage(THREE.DynamicDrawUsage))
  const ribbon = new THREE.Mesh(
    geo,
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      fog: false,
      forceSinglePass: true,
    }),
  )
  ribbon.frustumCulled = false
  const dust = instances(new THREE.OctahedronGeometry(1), samples, 0.76)
  const loops = instances(new THREE.TorusGeometry(1, 0.04, 4, 24), samples, 0.44)
  parent.add(ribbon, dust, loops)

  const p = new V(),
    lateral = new V(),
    hue = new THREE.Color(),
    bright = new THREE.Color()
  const rotation = new THREE.Quaternion(),
    up = new V(0, 1, 0)
  const white = new THREE.Color(0xffffff)
  let count = 0
  return function updateTrail(model, flight, style, yaw, reset, ended) {
    dust.count = loops.count = 0
    if (reset || !flight) count = 0
    ribbon.visible = false
    if (!flight || ended > 0.18) return
    if (!count || history[0].distanceToSquared(model.position) > 0.026) {
      history.unshift(history.pop().copy(model.position))
      count = Math.min(count + 1, samples)
    }
    if (count < 2) return
    ribbon.visible = true
    lateral.set(Math.cos(yaw), 0, Math.sin(yaw))
    rotation.setFromAxisAngle(up, -yaw)
    const reduced = settings.reduced
    const trail = reduced ? 'wake' : style.trail
    const power = Object.keys(boosts).find((k) => flight.active?.[k] > 0)
    const color = boosts[power] || trailPalette[trail] || (trail === 'wake' ? style.rim : style.glow)
    hue.set(color || style.color)
    const length = reduced ? 1.6 : Math.min(2.1 * style.length, (settings.camera || 1) * 3.2)
    let distance = 0,
      last = 0
    for (let i = 0; i < count; i++) {
      if (i > 0) distance += history[i].distanceTo(history[i - 1])
      const t = clamp(distance / length, 0, 1)
      const alpha = (1 - ended / 0.18) * (1 - t) * (power ? 1 : trail === 'wake' ? 0.6 : 0.9)
      const radius = (trail === 'bolt' || trail === 'sparks' ? 0.063 : 0.14) * (1 - t)
      p.copy(history[i])
      if (trail === 'prism') hue.setHSL(t, 0.95, 0.53)
      if (trail === 'bolt' && i > 0) p.addScaledVector(lateral, Math.sin(i * 8) * 0.135)
      bright.copy(hue).lerp(white, trail === 'prism' ? 0.1 : 0.64)
      for (let j = -1; j <= 1; j++) {
        const index = i * 3 + j + 1
        const tint = j ? hue : bright
        points.setXYZ(index, p.x + radius * j * lateral.x, p.y, p.z + radius * j * lateral.z)
        colors.setXYZW(index, tint.r, tint.g, tint.b, alpha * (j ? 0.44 : 1))
      }
      if ((trail === 'rings' || trail === 'echo') && i % 3 === 2) {
        stamp(
          loops,
          p,
          trail === 'rings' ? 0.25 + t * 0.3 : 0.21,
          hue,
          trail === 'echo' ? model.quaternion : rotation,
        )
      }
      if (['fire', 'ice', 'stars', 'sparks', 'comet'].includes(trail)) {
        const s = (flight.time * 25 - i) * 1.74
        p.addScaledVector(lateral, Math.sin(s) * (0.16 + 0.21 * t))
        p.y += Math.sin(s * 1.7) * 0.23 + (trail === 'fire' ? 0.33 * t : 0)
        stamp(dust, p, alpha * (trail === 'ice' ? 0.12 : 0.049), i % 2 ? white : hue)
      }
      last = i
      if (t === 1) break
    }
    geo.setDrawRange(0, last * 12)
    points.needsUpdate = colors.needsUpdate = true
  }
}

function disposeModels(parent) {
  const resources = new Set()
  parent.traverse((obj) => {
    if (obj.isInstancedMesh) resources.add(obj)
    if (obj.geometry && !obj.isSprite) resources.add(obj.geometry)
    if (obj.material) {
      if (obj.material.map) resources.add(obj.material.map)
      resources.add(obj.material)
    }
  })
  resources.forEach((resource) => resource.dispose())
  parent.removeFromParent()
}

// Gameplay uses a positive-forward z axis. Reflect z at the presentation
// boundary only; the renderer never mutates simulation or replay state.
export function createRenderer(canvas, hole, settings, mode) {
  const context = canvas.getContext('webgl2', {
    alpha: false,
    antialias: settings.quality !== 'low',
    powerPreference: 'high-performance',
  })
  if (!context) return mapRenderer(canvas, hole, settings)
  const gpu = new THREE.WebGLRenderer({ canvas, context })
  gpu.setPixelRatio(Math.min(window.devicePixelRatio || 1, settings.quality === 'low' ? 1 : 1.75))
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(51, 1, 0.12, 1200)
  const scenery = createScenery(scene, hole, settings)
  const weather = createWeather(scene, hole, settings)
  const models = new THREE.Group()
  scene.add(models)
  const { basket, flag, chains } = makeBasket()
  const target = hole.basket
  basket.position.set(target.x, target.y, -target.z)
  const basketShadow = groundShadow(0.82)
  basketShadow.position.copy(basket.position)
  basketShadow.position.y += 0.045
  const shadow = groundShadow(0.24)
  const reticle = makeReticle()
  const dots = instances(new THREE.SphereGeometry(1, 8, 6), 80, 0.92)
  const dotEdges = instances(new THREE.SphereGeometry(1.32, 8, 6), 80, 0.52)
  dotEdges.material.color.setHex(0x102b49)
  dotEdges.instanceMatrix = dots.instanceMatrix
  dots.renderOrder = 1
  const hoop = mode === 'frenzy' && hole.gate ? makeGate(hole.gate) : null
  if (hoop) models.add(hoop.gate)
  models.add(basket, basketShadow, shadow, reticle, dots, dotEdges)
  const trail = makeTrail(models, settings)
  const depth = new V()
  let width, height, pin, activeDisc, discKey, heldYaw, previousTime
  let elapsed = 0,
    ended = 0
  function draw({
    lie,
    aim,
    disc,
    flight,
    preview,
    dt = 1 / 60,
    index = 0,
    practice = false,
    angle = 0,
    nose = 0,
    hyzer = 0,
    type,
  }) {
    if (!pin) {
      pin = makePin(index + 1)
      pin.position.copy(basket.position)
      pin.position.y += 2.75
      models.add(pin, makeRings(hole, practice))
    }
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      width = Math.max(1, canvas.clientWidth)
      height = Math.max(1, canvas.clientHeight)
      gpu.setSize(width, height, false)
      camera.aspect = width / height
      camera.fov = camera.aspect < 1 ? 58 : 51
      camera.updateProjectionMatrix()
    }
    const key = disc.id + JSON.stringify(disc.design)
    if (key !== discKey) {
      discKey = key
      if (activeDisc) disposeModels(activeDisc.model)
      activeDisc = makeDisc(disc)
      models.add(activeDisc.model)
    }
    elapsed += dt
    const { model, style, edgeMaterial } = activeDisc
    const pos = flight?.pos || lie
    const ground = terrain(hole, pos.x, pos.z)
    const reset = !flight || previousTime == null || flight.time < previousTime
    previousTime = flight?.time
    const heading = degToRad(aim)
    if (reset || settings.reduced) heldYaw = heading
    // Keep the camera aligned through glancing impacts and fades without
    // whipping around on a rebound. Reduced motion locks the throw bearing.
    if (flight && !flight.landed && !settings.reduced && flight.vel) {
      const delta = Math.atan2(flight.vel.x, flight.vel.z) - heldYaw
      const arc = Math.atan2(Math.sin(delta), Math.cos(delta))
      heldYaw += clamp(arc * (1 - Math.exp(-4 * dt)), -dt, dt)
    }
    const bob = settings.reduced ? 0 : 0.012 * Math.sin(elapsed * 2.7)
    ended = flight?.done && !reset ? ended + dt : 0
    const settled = flight?.scored
      ? THREE.MathUtils.smoothstep(ended, 0, settings.reduced ? 0.01 : 0.36)
      : 0
    const altitude = flight
      ? Math.max(pos.y, ground + (flight.rolling ? 0.179 : 0.037))
      : pos.y + 1.15 + bob
    model.position.set(pos.x, altitude, -pos.z)
    const pitch = flight?.pitch ?? degToRad(angle + nose)
    const roll = flight?.roll ?? degToRad(type === 'forehand' ? -hyzer : hyzer)
    const spin = (flight?.spin || 0) * (settings.reduced ? 0.06 : 1)
    model.rotation.set(pitch, -heldYaw, roll, 'YXZ')
    if (flight) model.rotateY(-spin)
    const swing = flight ? THREE.MathUtils.smoothstep(flight.time, 0, 0.48) : 0
    const zoom = clamp(Number(settings.camera) || 1, 0.55, 1.8)
    const viewDistance = lerp(1.96, 4.1 * zoom, swing)
    const lift = lerp(0.49, 1.04 * zoom, swing)
    const sinYaw = Math.sin(heldYaw),
      cosYaw = Math.cos(heldYaw)
    // The solver stops when the chains catch a throw. Let the visible disc
    // settle in the tray while the suspended links swing from the impact.
    chains.rotation.x = chains.rotation.z = 0
    if (flight?.scored) {
      const swingAmount = settings.reduced ? 0 : Math.exp(-5 * ended) * Math.sin(21 * ended) * 0.23
      chains.rotation.set(swingAmount * cosYaw, 0, swingAmount * sinYaw)
      model.position.set(pos.x - 0.29 * sinYaw, altitude - settled * 0.31, -pos.z + 0.29 * cosYaw)
      model.rotation.set(pitch * (1 - settled), -heldYaw - spin, roll * (1 - settled), 'YXZ')
    }
    camera.position.set(pos.x - viewDistance * sinYaw, altitude + lift, -pos.z + viewDistance * cosYaw)
    // Offset the setup by a shoulder width so a curved line is visible
    // in perspective. Centre the chase camera smoothly as the disc leaves.
    const gap = Math.hypot(pos.z - target.z, target.x - pos.x)
    const shoulder =
      Math.min(0.46, 0.31 * camera.aspect) * (1 - swing) * THREE.MathUtils.smoothstep(gap, 3, 23)
    camera.position.x -= shoulder * cosYaw
    camera.position.z -= shoulder * sinYaw
    camera.position.y = Math.max(
      camera.position.y,
      terrain(hole, camera.position.x, -camera.position.z) + 1.45,
    )
    // A raised chase camera keeps the disc just below the middle of the frame
    // and preserves space for the target and score HUD.
    const depression = Math.atan2(camera.position.y - altitude, viewDistance)
    const elevation = Math.atan2(target.y - ground, Math.max(0.1, gap))
    const offset = lerp(0.12 + elevation * 0.72, 0.045, swing)
    camera.rotation.set(-depression + offset, -heldYaw, 0, 'YXZ')
    camera.updateMatrixWorld()
    model.scale.setScalar(flight?.scored ? 0.16 : lerp(0.24, 0.185, swing))
    edgeMaterial.emissiveIntensity = style.intensity * 0.45 + (flight?.active?.speed ? 0.8 : 0)
    shadow.position.set(pos.x, ground + 0.042, -pos.z)
    shadow.rotation.x = Math.atan(terrain(hole, pos.x, pos.z + 0.5) - terrain(hole, pos.x, pos.z - 0.5))
    shadow.material.opacity = clamp(0.4 - (altitude - ground) * 0.021, 0.11, 0.36)
    const planeScale = 2 * Math.tan(degToRad(camera.fov / 2))
    const pinDepth = -depth.copy(pin.position).applyMatrix4(camera.matrixWorldInverse).z
    pin.visible = pinDepth > 7 && depth.y / pinDepth < 0.25
    pin.scale.setScalar((pinDepth * planeScale * clamp(height * 0.076, 35, 62)) / height)
    pin.material.opacity = clamp((pinDepth - 7) / 9, 0, 1)
    reticle.visible = !flight && gap > 5
    if (!flight) {
      reticle.position
        .set((shoulder * 3.6) / Math.max(5, gap + viewDistance), -0.015, -3.6)
        .applyMatrix4(camera.matrixWorld)
      reticle.scale.setScalar((3.6 * planeScale * clamp(height * 0.046, 22, 36)) / height)
    }
    if (hoop) {
      hoop.gate.visible = !flight?.gate
      if (!settings.reduced) {
        hoop.gate.rotation.z = elapsed * 0.68
        hoop.aura.material.opacity = 0.25 + Math.sin(elapsed * 3) * 0.09
      }
    }
    flag.rotation.y = hole.weather.wind.x < 0 ? Math.PI : 0
    if (!settings.reduced) flag.rotation.y += 0.21 * Math.sin(elapsed * 5.5)
    updatePreview(dots, flight ? null : preview, camera, basket)
    dotEdges.count = dots.count
    trail(model, flight, style, heldYaw, reset, ended)
    scenery.update?.(camera, dt, flight, lie)
    weather.update(camera, dt, flight, lie)
    gpu.render(scene, camera)
  }
  return {
    draw,
    dispose() {
      weather.dispose()
      scenery.dispose()
      disposeModels(models)
      // The next hole gets a new Renderer but reuses the canvas's GL context.
      // CanvasTexture flips rows; Three's initial 3D textures require GL defaults.
      context.pixelStorei(context.UNPACK_FLIP_Y_WEBGL, false)
      context.pixelStorei(context.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
      gpu.resetState()
      gpu.dispose()
    },
  }
}

// Software-only devices still play the identical simulation. A bearing-up
// range map makes the OB edges, gate, landing and flight arc easy to see.
function mapRenderer(canvas, hole, settings) {
  const ctx = canvas.getContext('2d')
  const [rough, fairway, foliage] = [
    ['#388857', '#9dd85c', '#14674f'],
    ['#195545', '#79ba50', '#044038'],
    ['#b65336', '#f5b963', '#408369'],
    ['#71a8da', '#d1f7ff', '#4068a2'],
    ['#413e78', '#49b89e', '#225489'],
  ][hole.world]
  const hazards = { water: '#18b6e6', ravine: '#412635', sand: '#ffdc80', ice: '#94f9fa' }
  // Cache a low-cost, seamless canopy for the margins of the map.
  const tile = document.createElement('canvas')
  tile.width = tile.height = 224
  const brush = tile.getContext('2d')
  brush.fillStyle = rough
  brush.fillRect(0, 0, tile.width, tile.height)
  let seed = hole.seed
  const random = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296
  for (let i = 0; i < 38; i++) {
    const x = random() * tile.width,
      y = random() * tile.height
    const r = i < 12 ? 8 + random() * 14 : 1 + random() * 2
    for (const dx of [-224, 0, 224])
      for (const dy of [-224, 0, 224]) {
        for (const [offset, color] of [
          [0.23, '#102b4933'],
          [0, foliage],
          [-0.16, '#ffffff1c'],
        ]) {
          brush.fillStyle = color
          brush.beginPath()
          brush.arc(x + dx, y + dy + offset * r, r * (offset < 0 ? 0.8 : 1), 0, TAU)
          brush.fill()
        }
      }
  }
  const trees = ctx.createPattern(tile, 'repeat')
  const rain = ['hurricane', 'tornado', 'rain'].includes(hole.weather.type)
  const snow = ['snow', 'blizzard'].includes(hole.weather.type)
  const drops = Array.from({ length: 180 }, () => ({ x: random(), y: random(), speed: random() + 0.5 }))
  let previous = 0,
    elapsed = 0,
    image,
    key
  const path = []
  function circle(x, y, radius, color, border, size = 2) {
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, TAU)
    if (color) {
      ctx.fillStyle = color
      ctx.fill()
    }
    if (border) {
      ctx.lineWidth = size
      ctx.strokeStyle = border
      ctx.stroke()
    }
  }
  function draw({ lie, flight, disc, aim, preview, practice, index = 0, dt = 1 / 60 }) {
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight)
    const dpi = Math.min(2, window.devicePixelRatio || 1)
    if (canvas.width !== Math.floor(w * dpi) || canvas.height !== Math.floor(h * dpi)) {
      canvas.width = w * dpi
      canvas.height = h * dpi
    }
    ctx.setTransform(dpi, 0, 0, dpi, 0, 0)
    if (!settings.reduced) elapsed += dt
    const pos = flight?.pos || lie
    const angle = degToRad(aim),
      pin = hole.basket
    const zoom = flight ? clamp(settings.camera || 1, 0.55, 1.8) : 1
    const scale = (h * 0.395) / Math.max(12, Math.hypot(pin.z - lie.z, pin.x - lie.x) * zoom)
    const anchor = (x, z) => [
      w / 2 + ((x - pos.x) * Math.cos(angle) - (z - pos.z) * Math.sin(angle)) * scale,
      h * 0.645 - ((x - pos.x) * Math.sin(angle) + (z - pos.z) * Math.cos(angle)) * scale,
    ]
    ctx.save()
    ctx.translate(...anchor(0, 0))
    ctx.rotate(-angle)
    const radius = Math.hypot(w, h)
    const cx = pos.x * scale,
      cy = -pos.z * scale
    ctx.fillStyle = trees
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2)
    ctx.scale(scale, -scale)
    const half = hole.width / 2
    ctx.fillStyle = rough
    ctx.fillRect(-half - 3, -18, hole.width + 6, hole.distance + 161)
    ctx.fillStyle = fairway
    ctx.fillRect(-half, -15, hole.width, hole.distance + 155)
    ctx.fillStyle = '#ffffff14'
    for (let i = -15; i < hole.distance + 135; i += 10) ctx.fillRect(-half, i, hole.width, 5)
    ctx.lineWidth = 2 / scale
    ctx.strokeStyle = '#fff8ac'
    ctx.setLineDash([2, 1])
    ctx.strokeRect(-half, -15, hole.width, hole.distance + 155)
    ctx.setLineDash([])
    circle(pin.x, pin.z, 8, '#fff8ac40', '#fffde6aa', 0.2)
    ctx.fillStyle = '#1c5b53'
    ctx.fillRect(-1.5, -2.5, 3, 3)
    for (const obj of hole.hazards) circle(obj.x, obj.z, obj.r, hazards[obj.type], '#fff7c3', 0.24)
    for (const t of hole.trees) {
      circle(t.x + 0.55, t.z - 0.72, 1.55, '#19334d4a')
      circle(t.x, t.z, 1.55, foliage)
      circle(t.x - 0.45, t.z + 0.45, 0.93, '#c8ffad60')
      circle(t.x, t.z, t.r, '#603d2f')
    }
    if (practice) for (const r of [3, 6, 9]) circle(pin.x, pin.z, r, null, '#fffbee', 2 / scale)
    if (hole.gate && !flight?.gate) {
      circle(hole.gate.x, hole.gate.z, 3, '#11e7ed66', '#ffffff', 0.32)
    }
    ctx.restore()
    const shade = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, radius * 0.54)
    shade.addColorStop(0, '#11244100')
    shade.addColorStop(1, '#11244180')
    ctx.fillStyle = shade
    ctx.fillRect(0, 0, w, h)
    if (rain || snow) {
      ctx.fillStyle = '#ffffff88'
      const particles = Math.round(
        (settings.reduced ? 36 : drops.length) * clamp(settings.particles ?? 1, 0, 1),
      )
      for (let i = 0; i < particles; i++) {
        const drop = drops[i]
        const x = (drop.x * w + elapsed * 31) % w
        const y = (drop.y * h + elapsed * (rain ? 540 : 63) * drop.speed) % h
        ctx.fillRect(x, y, rain ? 1 : 3, rain ? 9 : 3)
      }
    }
    if (hole.weather.type === 'tornado') {
      const storm = windAt(hole, pos, flight?.time || 0).tornado
      const [x, y] = anchor(storm.x, storm.z)
      for (let i = 0; i < 7; i++) circle(x, y - i * 5, 4 + i * 3, '#4e557bed', '#b1cfde')
    }
    const [bx, by] = anchor(pin.x, pin.z)
    circle(bx, by, 17, '#ffce22', '#122948', 3)
    ctx.fillStyle = '#122948'
    ctx.textAlign = 'center'
    ctx.font = '900 18px Arial, sans-serif'
    ctx.fillText(String(index + 1), bx, by + 6)
    if (!flight || previous > flight.time) path.length = 0
    if (
      flight &&
      flight.time !== previous &&
      (!path.length || Math.hypot(pos.x - path.at(-1).x, pos.z - path.at(-1).z) * scale >= 5)
    )
      path.push({ ...pos })
    previous = flight?.time || 0
    for (const p of flight ? path : preview || [])
      circle(...anchor(p.x, p.z), 2.6, '#fffef6', '#102b4999', 1)
    const id = disc.id + JSON.stringify(disc.design)
    if (key !== id) {
      key = id
      image = discCanvas(disc, 160)
    }
    const [x, y] = anchor(pos.x, pos.z)
    const r = flight ? 13 : 21
    const rise = flight ? clamp((pos.y - terrain(hole, pos.x, pos.z)) * 4, 0, 55) : 0
    circle(x, y, r, '#0d285450')
    ctx.save()
    ctx.translate(x, y - rise)
    ctx.rotate((flight?.spin || 0) * (settings.reduced ? 0.06 : 1))
    ctx.drawImage(image, -r, -r, 2 * r, 2 * r)
    ctx.restore()
    if (!flight) {
      ctx.fillStyle = '#102948'
      ctx.beginPath()
      ctx.moveTo(x, y - r - 19)
      ctx.lineTo(x - 8, y - r - 4)
      ctx.lineTo(x + 8, y - r - 4)
      ctx.fill()
    }
  }
  return {
    draw,
    dispose() {
      path.length = 0
    },
  }
}
