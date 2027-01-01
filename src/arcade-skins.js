import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { makeDisc } from './discmodel.js'
import { finish, loadParts } from './arcade-look.js'

const { PI, sin, cos } = Math
const TAU = PI * 2
const clear = { glass: { opacity: 0.1, envMapIntensity: 1.4 } }
// Pure metal seen from above mirrors nothing but blue sky. Let some warm
// sunlight through, so gold stays gold in flight.
const rich = {
  metal: { metalness: 0.68, roughness: 0.24 },
  brushed: { metalness: 0.62, roughness: 0.4 },
}

function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}

// Add one model from a disc file, a mesh for each finish. tune adjusts a
// finish for this disc, and glow sets how far past white its lights go.
function fit(parent, parts, tune = clear, glow) {
  return parts.map(({ finish: name, geometry }) => {
    const mesh = new T.Mesh(geometry, finish(name, tune[name]))
    if (name === 'glow' && glow) mesh.material.color.setScalar(glow)
    mesh.castShadow = mesh.receiveShadow = name !== 'glow' && name !== 'glass'
    parent.add(mesh)
    return mesh
  })
}

// Turn a solid glowing mesh into a veil, with opacity from its radius.
function veil([mesh], alpha, level) {
  const { position, color } = mesh.geometry.attributes
  const rgba = new Float32Array(position.count * 4)
  for (let i = 0; i < position.count; i++) {
    const a = alpha(Math.hypot(position.getX(i), position.getZ(i)))
    rgba.set([color.getX(i), color.getY(i), color.getZ(i), a], i * 4)
  }
  mesh.geometry.setAttribute('color', new T.BufferAttribute(rgba, 4))
  mesh.material.color.setScalar(level)
  Object.assign(mesh.material, { transparent: true, depthWrite: false, side: T.DoubleSide })
  return mesh
}

// A slim bumper ring runs around the stock disc with six lights set in it.
// The ring is brass, while the lights take the colour of the equipped disc.
function stock(root, disc, settings) {
  const low = settings.quality === 'low'
  const { model, update, style } = makeDisc(disc)
  model.scale.set(0.72, 1.08, 0.72)
  root.add(model)
  // three.js shares one shadow material between all meshes, and it would keep
  // the disc art on the GPU after a switch. This one leaves with the disc.
  const shade = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })
  model.traverse((o) => {
    if (o.isMesh) o.customDepthMaterial = shade
  })
  const paint = (geometry, color, level = 1) => {
    const tint = new T.Color(color).multiplyScalar(level)
    const count = geometry.attributes.position.count
    const rgb = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) tint.toArray(rgb, i * 3)
    geometry.setAttribute('color', new T.BufferAttribute(rgb, 3))
    geometry.deleteAttribute('uv')
    return geometry
  }
  const band = group(root)
  const section = [
    [0.705, -0.034],
    [0.727, -0.036],
    [0.744, -0.02],
    [0.75, 0],
    [0.744, 0.02],
    [0.727, 0.036],
    [0.705, 0.034],
  ].map((p) => new T.Vector2(...p))
  const ring = paint(new T.LatheGeometry(section, low ? 48 : 96), 0xffbe45)
  const lights = [],
    clips = []
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6
    const arc = (r, start, length, n) =>
      new T.TorusGeometry(0.742, r, low ? 5 : 8, n, length).rotateX(-PI / 2).rotateY(start)
    lights.push(paint(arc(0.019, a, 0.56, low ? 8 : 16), style.glow))
    for (const end of [a - 0.03, a + 0.53]) clips.push(paint(arc(0.027, end, 0.06, 3), 0xfff0c8))
  }
  fit(band, [
    { finish: 'metal', geometry: mergeGeometries([ring, ...clips]) },
    { finish: 'glow', geometry: mergeGeometries(lights) },
  ])
  for (const g of [ring, ...clips, ...lights]) g.dispose()
  const ref = { done: false, spinRate: 0 }
  return (t, spin, speed, frame) => {
    ref.spinRate = speed
    model.rotation.y = spin
    band.rotation.y = -spin * 0.6
    update(ref, 'backhand', settings, frame.dt)
  }
}

// Each builder returns a pose(t, spin, speed, frame) function. Only flight
// turns a disc, so the rim stays still while a hand is holding it.
const spinner = (rate, tune) => (root, parts) => {
  const body = group(root)
  fit(body, parts.Disc, tune)
  return (t, spin) => {
    body.rotation.y = spin * rate
  }
}

function donut(root, parts) {
  const body = group(root)
  fit(body, parts.Disc)
  return (t, spin, speed) => {
    body.rotation.y = spin * 0.57
    body.scale.y = speed ? 1 + 0.035 * sin(4 * t) : 1
  }
}

function pizza(root, parts) {
  const pie = group(root)
  fit(pie, parts.Disc)
  // Stretch from the top of the pie, so only the drips seem to move.
  const cheese = group(pie, 0, 0.07)
  for (const mesh of fit(cheese, parts.Cheese)) mesh.position.y = -0.07
  return (t, spin) => {
    pie.rotation.y = spin * 0.56
    cheese.scale.y = 1 + 0.13 * sin(t * 6)
  }
}

// Equaliser bars ring the record label and dance while it plays.
function vinyl(root, parts) {
  const record = group(root)
  fit(record, parts.Disc)
  const count = 28
  const bars = new T.InstancedMesh(parts.Bar[0].geometry, finish('glow'), count)
  const color = new T.Color(),
    matrix = new T.Matrix4(),
    turn = new T.Matrix4()
  for (let i = 0; i < count; i++) {
    const wave = 0.5 + 0.5 * cos((i * TAU * 2) / count)
    bars.setColorAt(i, color.set(0x22d8ff).lerp(new T.Color(0xff2fa8), wave).multiplyScalar(0.72))
  }
  bars.frustumCulled = false
  record.add(bars)
  return (t, spin, speed) => {
    record.rotation.y = spin * 0.62
    for (let i = 0; i < count; i++) {
      const beat = (1 - ((t * 2.1) % 1)) ** 2
      const level = 0.3 + 0.28 * sin(i * 2.4 + t * 9) * sin(i * 1.7 - t * 6) + 0.42 * beat
      turn.makeRotationY((i * TAU) / count)
      matrix.makeScale(T.MathUtils.clamp(level, 0.16, 1), 1, 1).setPosition(0.315, 0.056, 0)
      bars.setMatrixAt(i, matrix.premultiply(turn))
    }
    bars.instanceMatrix.needsUpdate = true
  }
}

function ufo(root, parts) {
  const saucer = group(root),
    pilot = group(root)
  fit(saucer, parts.Disc)
  fit(root, parts.Cabin)
  fit(pilot, parts.Pilot)
  // The pilot looks back at the follow camera and waves.
  const paw = group(root, 0.205, 0.225, 0.2)
  fit(paw, parts.Paw)
  for (const mesh of fit(root, parts.Dome)) mesh.renderOrder = 2
  return (t, spin) => {
    saucer.rotation.y = spin * 0.62
    pilot.rotation.y = 0.23 * sin(2.6 * t)
    pilot.position.y = 0.016 * sin(t * 4)
    paw.rotation.z = -0.12 - 0.36 * sin(t * 9)
  }
}

function meteor(root, parts) {
  const rock = group(root)
  fit(rock, parts.Disc)
  const melt = fit(rock, parts.Melt)
  return (t, spin) => {
    rock.rotation.y = spin * 0.48
    for (const { material } of melt)
      material.color.setScalar(2.3 + 0.35 * sin(t * 3.1) + 0.15 * sin(t * 7.3))
  }
}

function halo(root, parts) {
  const ring = group(root),
    orbit = group(root)
  fit(ring, parts.Disc, rich, 3.6)
  fit(orbit, parts.Orbit, rich, 2.8)
  veil(fit(root, parts.Veil), (r) => 0.2 * T.MathUtils.smoothstep(r, 0.16, 0.64), 1.2)
  return (t, spin) => {
    ring.rotation.y = spin * 0.5
    orbit.rotation.set(0.13 * sin(t * 1.3), -spin * 0.35 - t * 0.5, 0.13 * cos(t * 1.3))
  }
}

// A black hole held in a ring. Light bends around the core, so its bright
// edge always faces the camera.
function blackHole(root, parts) {
  const cage = group(root),
    tilt = group(root),
    lens = group(root),
    shards = group(root)
  fit(cage, parts.Cage)
  fit(root, parts.Core)
  fit(lens, parts.Photon, {}, 1.4)
  fit(shards, parts.Shards)
  tilt.rotation.set(0.2, 0, -0.12)
  const gas = group(tilt)
  const fade =
    ({ smoothstep: s }) =>
    (r) =>
      s(r, 0.28, 0.33) * (1 - s(r, 0.5, 0.67))
  veil(fit(gas, parts.Gas), fade(T.MathUtils), 1.55)
  const facing = new T.Quaternion()
  return (t, spin, speed, { camera }) => {
    cage.rotation.y = spin * 0.3
    gas.rotation.y = t * 1.6 + spin * 0.55
    shards.rotation.set(0.1, t * 0.5 + spin * 0.3, 0.16)
    if (camera)
      lens.quaternion.copy(root.getWorldQuaternion(facing).invert()).multiply(camera.quaternion)
  }
}

const styles = {
  donut,
  vinyl,
  pizza,
  tire: spinner(0.6),
  saw: spinner(0.85),
  ufo,
  gold: spinner(0.5, rich),
  shark: spinner(0.42),
  meteor,
  halo,
  void: blackHole,
}

function empty(group) {
  const resources = new Set()
  group.traverse((obj) => {
    if (obj.isInstancedMesh) resources.add(obj)
    if (obj.geometry) resources.add(obj.geometry)
    if (obj.customDepthMaterial) resources.add(obj.customDepthMaterial)
    if (obj.material) {
      resources.add(obj.material)
      if (obj.material.map) resources.add(obj.material.map)
    }
  })
  for (const resource of resources) resource.dispose()
  group.clear()
}

export function createRider(scene, settings) {
  const model = group(scene)
  const low = settings.quality === 'low'
  let skin,
    pose,
    source,
    spin = 0,
    current,
    request
  const fallback = {
    id: 'skip',
    name: 'Skip',
    type: 'midrange',
    speed: 5,
    glide: 4,
    turn: -1,
    fade: 1,
    weight: 172,
    color: '#fc693a',
  }
  // Only the disc in play is loaded. The last one stays in view until then.
  async function equip(id) {
    request?.abort()
    const { signal } = (request = new AbortController())
    try {
      const files = await loadParts(`arcade/skins/${id}.glb`, signal)
      const parts = {}
      for (const [name, list] of Object.entries(files)) {
        if (name.endsWith('Low') === low) parts[low ? name.slice(0, -3) : name] = list
        else for (const { geometry } of list) geometry.dispose()
      }
      if (signal.aborted) {
        for (const list of Object.values(parts)) for (const { geometry } of list) geometry.dispose()
        return
      }
      empty(model)
      pose = styles[id](model, parts)
      spin = 0
    } catch (e) {
      if (signal.aborted) return
      console.warn('Disc', e)
      // Throw the golf disc instead of an invisible one.
      empty(model)
      pose = stock(model, source ?? fallback, settings)
    }
  }
  function update(frame) {
    const { run, phase, dt = 1 / 60, clock = 0 } = frame
    const id = Object.hasOwn(styles, frame.skin) ? frame.skin : 'stock'
    const disc = run.disc?.id ? run.disc : fallback
    const changed =
      source !== disc &&
      (source?.id !== disc.id || source?.design !== disc.design || source?.level !== disc.level)
    source = disc
    if (id !== 'stock') {
      if (skin !== id) equip(id)
    } else if (skin !== id || changed) {
      request?.abort()
      empty(model)
      pose = stock(model, disc, settings)
      spin = 0
    }
    skin = id
    if (run !== current) {
      spin = 0
      current = run
    }
    const reduced = settings.reduced
    const speed =
      phase === 'flight' && !reduced ? 6 + Math.abs(run.vz) * 0.22 + (run.boosting ? 4 : 0) : 0
    spin = (spin + dt * speed) % (200 * PI)
    pose?.(reduced ? 0 : clock, spin, speed, frame)
  }
  return {
    model,
    update,
    dispose() {
      request?.abort()
      empty(model)
      model.removeFromParent()
    },
  }
}
