import * as THREE from 'three'
import { createShotCamera } from './shot-camera.js'
import { makeDisc } from './discmodel.js'
import { makeBasket } from './basket.js'
import { createGrip } from './grip.js'
import { createImpacts } from './impacts.js'
import { createScenery } from './scenery.js'
import { createWeather } from './weather.js'
import { terrain } from './courses.js'
import { discCanvas } from './cosmetics.js'
import { windAt } from './physics.js'

const V = THREE.Vector3
const TAU = Math.PI * 2
const { clamp, degToRad } = THREE.MathUtils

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
  const fade = document.createElement('canvas')
  fade.width = fade.height = 96
  const brush = fade.getContext('2d')
  const falloff = brush.createRadialGradient(48, 48, 0, 48, 48, 48)
  falloff.addColorStop(0, '#ffffff')
  falloff.addColorStop(0.48, '#ffffffba')
  falloff.addColorStop(1, '#ffffff00')
  brush.fillStyle = falloff
  brush.fillRect(0, 0, 96, 96)
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size * 2, size * 2).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      color: 0x102a31,
      map: new THREE.CanvasTexture(fade),
      opacity: 0.42,
      transparent: true,
      depthWrite: false,
    }),
  )
  return mesh
}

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
      if (p.distanceToSquared(launch) < 0.52) continue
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
      const size = clamp(p.distanceTo(camera.position) * 0.0037, 0.005, 0.15)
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
    if (trail === 'wake' && !power) {
      ribbon.visible = false
      return
    }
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
  // Keep type and overlays at native resolution. If the GPU struggles, adapt
  // the 3D draw buffer during motion, then restore a sharp view at the lie.
  const native = Math.min(window.devicePixelRatio || 1, settings.quality === 'low' ? 1 : 1.75)
  let ratio = native,
    slowFrames = 0,
    fastFrames = 0,
    movingRatio = native
  gpu.setPixelRatio(ratio)
  gpu.shadowMap.enabled = settings.quality !== 'low'
  gpu.shadowMap.type = THREE.PCFSoftShadowMap
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(55, 1, 0.027, 1200)
  const scenery = createScenery(scene, hole, settings)
  const weather = createWeather(scene, hole, settings)
  const models = new THREE.Group()
  scene.add(models)
  const rig = makeBasket(hole)
  const { basket } = rig
  const hand = createGrip()
  scene.add(hand.group)
  const lens = createShotCamera(camera, hole, settings, hand)
  const fx = createImpacts(scene, hole, settings, mode)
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
  let width, height, pin, activeDisc, discKey, previousTime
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
    gesture,
    replay,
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
    if (dt > 0.036) {
      slowFrames++
      fastFrames = 0
      if (slowFrames >= 6) {
        movingRatio = Math.max(Math.min(0.65, native), movingRatio * (dt > 0.08 ? 0.69 : 0.86))
        slowFrames = 0
      }
    } else if (dt < 0.022) {
      slowFrames = Math.max(0, slowFrames - 1)
      if (++fastFrames > 100) {
        movingRatio = Math.min(native, movingRatio * 1.14)
        fastFrames = 0
      }
    }
    const desired = flight?.done ? native : flight || gesture ? movingRatio : native
    if (desired !== ratio) {
      gpu.setPixelRatio(desired)
      ratio = desired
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
    activeDisc.update?.(flight, type, settings, dt)
    const pos = flight?.pos || lie
    const ground = terrain(hole, pos.x, pos.z)
    const reset = !flight || previousTime == null || flight.time < previousTime
    previousTime = flight?.time
    const motion = lens.draw(
      { lie, aim, angle, nose, hyzer, disc, type, flight, dt, gesture, replay },
      model,
      elapsed,
      width,
      height,
    )
    const heldYaw = motion.yaw
    ended = motion.settle
    const altitude = model.position.y
    const gap = Math.hypot(pos.z - target.z, pos.x - target.x)
    edgeMaterial.emissiveIntensity = style.intensity * 0.45 + (flight?.active?.speed ? 0.8 : 0)
    const sinking = flight?.done && ['water', 'ravine'].includes(flight.surface)
    shadow.visible = !!flight && !flight.scored && !sinking
    model.visible = !sinking || ended < 0.23
    if (sinking) model.position.y -= Math.min(0.8, ended * (flight.surface === 'water' ? 1.9 : 3.4))
    shadow.position.set(pos.x, ground + 0.042, -pos.z)
    shadow.rotation.x = Math.atan(terrain(hole, pos.x, pos.z + 0.5) - terrain(hole, pos.x, pos.z - 0.5))
    shadow.rotation.z = Math.atan(terrain(hole, pos.x + 0.5, pos.z) - terrain(hole, pos.x - 0.5, pos.z))
    shadow.scale.setScalar(clamp(0.76 + (altitude - ground) * 0.22, 0.76, 2.1))
    shadow.material.opacity = clamp(0.59 - (altitude - ground) * 0.046, 0.12, 0.53)
    const planeScale = 2 * Math.tan(degToRad(camera.fov / 2))
    const pinDepth = -depth.copy(pin.position).applyMatrix4(camera.matrixWorldInverse).z
    pin.visible = pinDepth > 7 && depth.y / pinDepth < 0.25
    pin.scale.setScalar((pinDepth * planeScale * clamp(height * 0.055, 27, 46)) / height)
    pin.material.opacity = clamp((pinDepth - 7) / 9, 0, 1)
    reticle.visible = !flight && gap > 5 && !preview?.length
    if (!flight) {
      reticle.position.set(0, 0.01, -3.6).applyMatrix4(camera.matrixWorld)
      reticle.scale.setScalar((3.6 * planeScale * clamp(height * 0.046, 22, 36)) / height)
    }
    if (hoop) {
      hoop.gate.visible = !flight?.gate
      if (!settings.reduced) {
        hoop.gate.rotation.z = elapsed * 0.68
        hoop.aura.material.opacity = 0.25 + Math.sin(elapsed * 3) * 0.09
      }
    }
    rig.update(dt, flight, elapsed, settings, camera, index + 1)
    updatePreview(dots, flight ? null : preview, camera, basket)
    dotEdges.count = dots.count
    trail(model, flight, style, heldYaw, reset, ended)
    scenery.update?.(camera, dt, flight, lie)
    weather.update(camera, dt, flight, lie)
    fx.update(camera, dt, flight, model)
    gpu.render(scene, camera)
  }
  return {
    draw,
    hit: lens.hit,
    dispose() {
      hand.dispose()
      fx.dispose()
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
