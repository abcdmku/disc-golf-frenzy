import * as T from 'three'
import { createStage } from './arcade-look.js'
import { createWorld } from './arcade-world.js'
import { createThrow, TEE_HEIGHT } from './arcade-throw.js'
import { createProps } from './arcade-props.js'
import { createRider } from './arcade-disc.js'
import { createEffects } from './arcade-effects.js'
import { createWarpFX } from './arcade-warp-fx.js'
import { roadOffset } from './arcade-bend.js'
import { landAt, project, stretch } from './arcade-journey.js'
import { trajectory } from './arcade-physics.js'

const { clamp, lerp, smoothstep, damp } = T.MathUtils
const { sin, cos, atan2 } = Math
const V = T.Vector3
const impulse = {
  bomb: 1,
  box: 0.55,
  trampoline: 0.6,
  bounce: 0.28,
  hoop: 0.15,
  rocket: 0.65,
  rockets: 0.6,
  charge: 1,
  spring: 0.6,
  gate: 0.5,
  gem: 0.4,
  dive: 0.22,
  fever: 1,
}

// How hard each event hits the picture: colour, glow, blur and a wider view.
const punches = {
  hoop: 0.55,
  coin: 0.06,
  gem: 1,
  bomb: 1,
  charge: 1,
  rocket: 0.8,
  rockets: 0.8,
  gate: 1,
  fever: 1,
  wild: 1,
}

// The chase rig looks over the disc. Decouple vertical travel from pitch
// so a sudden rebound never aims the camera straight up into empty sky.
function createLens(settings) {
  const camera = new T.PerspectiveCamera(60, 1, 0.1, 6000)
  const launch = new V(),
    look = new V(),
    start = new T.Quaternion(),
    shake = new V(),
    dir = new V()
  let previous,
    read = 0,
    jolt = 0,
    lead = 0,
    rise = 0,
    roll = 0,
    drift = 0,
    energy = 0,
    settle = 0,
    kick = 0,
    surge = 0,
    fever = 0
  function update(frame, z, forward) {
    const { run: r, dt, angle, aim, phase, clock } = frame
    const aspect = camera.aspect
    const phone = smoothstep(1 / aspect, 1, 2.1)
    const narrow = smoothstep(1 / aspect, 0.6, 1.5)
    const reduced = settings.reduced
    const size = lerp(1, 1.22, phone)
    const launchFov = lerp(54, 67, phone)
    if (previous !== r) {
      previous = r
      read = 0
      lead = rise = roll = drift = energy = settle = surge = fever = 0
      jolt = phase === 'flight' ? 0.6 : 0
      kick = phase === 'flight' ? 1 : 0
    }
    const ready = phase === 'ready' || phase === 'charging'
    // Keep the whole first hoop above the hand. On a narrow screen move
    // behind the full backswing so the rim stays in view at either aim.
    const charge = reduced ? 0 : (frame.draw || 0) * (1 - (frame.snap || 0))
    const pan = !reduced && ready ? 0.07 * sin(clock * 0.63) : 0
    launch.set(0.45 - narrow * 0.9 + pan, 4.42 + 0.06 * charge, 4.25 + narrow * 1.4 + charge * 0.42)
    look.set(0.12 + aim * (0.1 - narrow * 0.08), 4.37 - 0.15 * phone + (angle - 21) * 0.029, -8)
    camera.position.copy(launch)
    camera.lookAt(look)
    camera.fov = launchFov - charge * 2.5
    if (!ready) {
      start.copy(camera.quaternion)
      const chase = smoothstep(r.time, 0, reduced ? 0.33 : 0.61)
      const heat = r.done ? 0 : r.warp ? 1.25 : r.gate ? 1 : r.boosting || r.rocket ? 0.8 : 0
      const speed = clamp((forward - 20) / 38, 0, 1)
      const zoom = clamp(settings.camera || 1, 0.7, 1.35)
      if (r.done) settle += dt
      const stopped = smoothstep(settle, 0, 1.15)
      const strength = reduced ? 0 : 1
      energy = damp(energy, heat, 6, dt)
      lead = damp(lead, r.vx * (0.036 + 0.018 * phone), 7, dt)
      drift = damp(drift, r.vx * 0.026, 4.5, dt)
      rise = damp(rise, clamp(-r.vy * 0.048 + r.y * 0.085, -0.43, 2.45), 8, dt)
      roll = damp(roll, clamp(-r.vx * 0.0075, -0.15, 0.15), 6, dt)
      const tail = zoom * (7.85 + size * 0.7 + speed * 0.83 + energy * 0.72 - stopped * 1.7)
      const lift = zoom * (2.87 + rise + phone * 0.57)
      // Chase immediately on all axes. Ease the camera offset alone so a
      // fast, steep throw cannot leave the picture in the first half second.
      camera.position.set(
        r.x + lerp(launch.x, -drift, chase),
        r.y + lerp(launch.y - TEE_HEIGHT, lift, chase),
        -z + lerp(launch.z, tail, chase),
      )
      dir.set(r.x + lead * 0.62, r.y + tail * (0.14 - 0.052 * stopped), -z)
      camera.lookAt(dir)
      camera.quaternion.slerp(start, 1 - chase)
      camera.rotateZ(roll * chase * strength)
      camera.fov = lerp(
        launchFov,
        61 + phone * 12 + (speed * 9 + energy * 9 + kick * 6 + fever * 6) * strength - stopped * 6,
        chase,
      )
      while (read < r.events.length) {
        const { type } = r.events[read++]
        jolt = Math.max(jolt, impulse[type] || 0)
        kick = Math.max(kick, punches[type] ?? (impulse[type] || 0))
      }
      kick *= Math.exp(-3.4 * dt)
      // Cruising is lively, boosting and chains are wild, hits go over the top.
      const wild = r.done ? 0 : speed * 0.28 + energy * 0.55 + Math.min(r.combo, 6) * 0.07 + fever * 0.6
      fever = damp(fever, r.fever > 0 && !r.done ? 1 : 0, 6, dt)
      surge = damp(surge, wild, 5, dt)
      if (!reduced && jolt > 0.015) {
        shake.set(0.092 * sin(clock * 98), 0.088 * sin(clock * 131), 0.06 * cos(clock * 105))
        camera.position.addScaledVector(shake, jolt)
        jolt *= Math.exp(-8.5 * dt)
      }
    }
    frame.fever = ready ? 0 : fever
    frame.surge = (ready ? 0 : clamp(surge + kick * 0.5, 0, 1)) * (reduced ? 0.15 : 1)
    // Look-dev and store renders can frame their own shot around the rider.
    if (frame.shot) {
      const { from, at, fov } = frame.shot
      camera.position.set(r.x + from[0], r.y + from[1], -z + from[2])
      camera.fov = fov
      camera.lookAt(r.x + at[0], r.y + at[1], -z + at[2])
    }
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }
  return { camera, update }
}

function marker(scene) {
  const dots = new T.InstancedMesh(
    new T.SphereGeometry(1, 10, 6),
    new T.MeshBasicMaterial({ color: 0xfffbd0 }),
    32,
  )
  dots.frustumCulled = false
  const icon = document.createElement('canvas')
  icon.width = icon.height = 128
  const c = icon.getContext('2d')
  const grad = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, '#131735c4')
  grad.addColorStop(0.68, '#1511378c')
  grad.addColorStop(1, '#25104400')
  c.fillStyle = grad
  c.fillRect(0, 0, 128, 128)
  const shadow = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(icon), transparent: true, depthWrite: false }),
  )
  shadow.rotation.x = -Math.PI / 2
  const mat = new T.Matrix4()
  scene.add(shadow, dots)
  let key, previous
  return {
    update({ run, angle, aim, power, phase, disc }) {
      shadow.visible = phase === 'flight' || phase === 'over'
      if (shadow.visible) {
        shadow.position.set(disc.position.x, 0.065, disc.position.z)
        shadow.scale.setScalar(0.95 + Math.min(1.15, run.y * 0.075))
        shadow.material.opacity = clamp(0.95 - run.y * 0.026, 0.25, 0.95)
      }
      dots.visible = !shadow.visible
      if (!dots.visible) return
      const id = [angle, aim, power].join(',')
      if (previous === run && key === id) return
      previous = run
      key = id
      // A maxed throw crosses several dots between simulation samples.
      // Keep their spacing constant in metres on the projected road.
      const path = trajectory(run, { angle, aim, power })
      let count = 0,
        nextZ = 1.2,
        prevZ = 0
      for (let i = 1; i < path.length && nextZ < 19.5; i++) {
        const p = path[i - 1],
          q = path[i]
        const z = project(q.z, run.rate, run.warpDepth)
        while (nextZ <= z && nextZ < 19.5) {
          const t = (nextZ - prevZ) / (z - prevZ)
          const d = 0.081 + nextZ * 0.0028
          mat.makeScale(d, d, d).setPosition(lerp(p.x, q.x, t), lerp(p.y, q.y, t), -nextZ)
          dots.setMatrixAt(count++, mat)
          nextZ += 1.05
        }
        prevZ = z
      }
      dots.count = count
      dots.instanceMatrix.needsUpdate = true
    },
    dispose() {
      shadow.geometry.dispose()
      shadow.material.map.dispose()
      shadow.material.dispose()
      dots.geometry.dispose()
      dots.material.dispose()
      dots.dispose()
    },
  }
}

export function createArcadeRenderer(canvas, settings) {
  const low = settings.quality === 'low'
  const context = canvas.getContext('webgl2', {
    antialias: low,
    alpha: false,
    powerPreference: 'high-performance',
  })
  if (!context) throw new Error('WebGL 2 is unavailable')
  const stage = createStage(canvas, context, settings)
  const { scene } = stage
  const lens = createLens(settings),
    camera = lens.camera
  const world = createWorld(stage, settings)
  const tee = createThrow(scene, settings),
    rider = createRider(scene, settings)
  const layers = [
    world,
    tee,
    rider,
    marker(scene),
    createProps(scene, settings),
    createEffects(scene, settings),
    createWarpFX(scene, settings),
  ]
  const model = rider.model
  let width,
    height,
    bank = 0,
    pitch = 0,
    previous
  let warmed = 0,
    checks = 0
  // Models stream in one by one. Warm up again whenever more have arrived.
  function prepare() {
    if (checks++ % 20) return
    let size = 0
    scene.traverse(() => size++)
    if (size === warmed) return
    warmed = size
    stage.warm(camera)
  }
  const native = Math.min(window.devicePixelRatio || 1, low ? 1 : 1.65)
  const born = performance.now()
  let shown = false
  let ratio = 0,
    moving = native,
    slow = 0,
    fast = 0
  function draw(frame) {
    const { run: r, dt, phase } = frame
    const ready = phase === 'ready' || phase === 'charging'
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight)
    if (dt > 0.035) {
      slow++
      fast = 0
      if (slow >= 6) {
        moving = Math.max(Math.min(0.64, native), moving * (dt > 0.078 ? 0.68 : 0.87))
        slow = 0
      }
    } else if (dt < 0.021) {
      slow = Math.max(0, slow - 1)
      if (++fast >= 120) {
        moving = Math.min(native, moving * 1.12)
        fast = 0
      }
    }
    const res = phase === 'flight' ? moving : native
    if (ratio !== res || w !== width || h !== height) {
      width = w
      height = h
      ratio = res
      stage.resize(w, h, res)
      camera.aspect = w / h
    }
    // Only the forward axis stretches. Preserve raw flight coordinates
    // for the simulation and the other layers that place their own items.
    const offset = roadOffset(r)
    const z = project(r.z, r.rate, offset)
    const forward = r.vz * stretch(r.z, r.rate, offset)
    lens.update(frame, z, forward)
    frame.camera = camera
    frame.disc = model
    if (previous !== r) {
      previous = r
      bank = 0
      pitch = model.rotation.x
    }
    if (ready) {
      tee.hold(frame, model)
    } else {
      model.position.set(r.x, r.y, -z)
      tee.follow(frame, model)
      bank = damp(bank, clamp(-r.vx * 0.032, -0.62, 0.62), 10, dt)
      pitch = damp(pitch, clamp(atan2(r.vy, Math.max(7, forward)) * 0.56, -0.76, 0.63), 12, dt)
      model.rotation.set(pitch, -atan2(r.vx, Math.max(14, forward)) * 0.42, bank, 'YXZ')
    }
    for (const layer of layers) layer.update(frame)
    rider.follow(frame)
    if (!stage.prepared(camera)) return
    if (ready) prepare()
    stage.render(
      camera,
      settings.reduced || r.warp ? 0 : frame.surge,
      settings.reduced ? 0 : frame.fever,
    )
    // Show the world once it's dressed, or after a few seconds regardless.
    if (!shown && (world.settled(landAt(r.depth)) || performance.now() - born > 6000)) {
      shown = true
      canvas.dataset.shown = ''
    }
  }
  return {
    draw,
    info() {
      const { calls, triangles } = stage.gpu.info.render
      return { calls, triangles, settled: (land) => world.settled(land) }
    },
    dispose() {
      for (const layer of layers.reverse()) layer.dispose()
      stage.dispose()
    },
  }
}
