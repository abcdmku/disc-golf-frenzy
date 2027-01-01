import { Vector3, MathUtils } from 'three'
import { terrain } from './courses.js'

const { sin, cos, atan2, hypot, exp } = Math
const { lerp, smoothstep, clamp, degToRad } = MathUtils
const PI = Math.PI
const ease = (x) => smoothstep(x, 0, 1)
const arc = (x) => atan2(sin(x), cos(x))
const radius = 0.111

// Keep the world and the player's hand in one depth buffer. The setup disc
// projects to the same position on narrow phones as it does on a wide monitor.
export function createShotCamera(camera, hole, settings, hand) {
  let yaw,
    previousFlight,
    settle = 0,
    viewPitch = 0,
    bank = 0,
    flyHeading = 0
  const p = new Vector3(),
    focus = new Vector3(),
    right = new Vector3(),
    forward = new Vector3()
  const projected = new Vector3(),
    handStart = new Vector3()
  const hit = { x: 0, y: 0, rx: 0, ry: 0 }
  let launchPose = null
  const target = hole.basket
  const zoom = () => clamp(Number(settings.camera) || 1, 0.6, 1.6)
  function clearTerrain() {
    camera.position.y = Math.max(
      terrain(hole, camera.position.x, -camera.position.z) + 0.46,
      camera.position.y,
    )
  }
  function draw(
    { lie, aim, angle, nose, hyzer, disc, type, flight, dt, gesture, replay },
    model,
    clock,
    width,
    height,
  ) {
    const base = degToRad(aim)
    const slope = degToRad(type === 'forehand' ? -hyzer : hyzer)
    const up = degToRad(angle + nose)
    const startDist = hypot(lie.z - target.z, target.x - lie.x)
    const putt = type === 'putt'
    const a = width / height
    const short = 1 - smoothstep(startDist, 3.5, 14)
    const viewFov = a < 1 ? 62 : 55
    const reduced = settings.reduced
    const eye = 1.62
    const teePitch = -0.078 + clamp(atan2(target.y - lie.y - 0.73, startDist + 1), -0.49, 0.3) * 0.87
    const forwardOffset = 0.53 + 0.65 * short
    const now = flight?.time ?? 0
    const drawBack = gesture?.draw || 0
    const snap = gesture?.snap || 0
    const pressure = drawBack * (1 - snap) * (reduced ? 0.22 : 1)
    const bias = type === 'forehand' ? 0.38 : putt ? -0.13 : -0.85
    const bob = reduced ? 0 : 0.0035 * sin(clock * 2.8)
    const t = flight ? ease(now / 0.13) : 0
    const fresh = previousFlight !== flight
    previousFlight = flight
    if (!flight || fresh) {
      yaw = flyHeading = base
      settle = bank = 0
      viewPitch = teePitch
    }
    if (!flight) {
      // The wrist moves across the chest on a backhand and outside the
      // shoulder on a forehand. The last beat accelerates through the line.
      const reach = clamp(0.48 / a, 0.46, 0.84)
      const screenX = (0.14 + 0.029 * short + 0.16 * bias * pressure) * (1 - 0.96 * snap)
      const screenY = (a < 0.82 ? 0.606 : 0.64) + 0.032 * pressure + 0.012 * snap
      const d = reach * (1 - 0.1 * pressure + 0.35 * snap)
      const plane = 2 * Math.tan(degToRad(viewFov / 2)) * d
      camera.fov = viewFov
      camera.position.set(
        lie.x - forwardOffset * sin(base),
        lie.y + eye - 0.038 * pressure,
        -lie.z + forwardOffset * cos(base),
      )
      camera.rotation.set(teePitch - 0.012 * pressure, -base, pressure * bias * 0.022, 'YXZ')
      camera.updateMatrixWorld()
      model.position
        .set(plane * a * screenX, plane * (0.5 - screenY) + bob, -d)
        .applyMatrix4(camera.matrixWorld)
      model.rotation.set(
        up + 0.145 * (1 - snap) + bob * 1.6,
        -base - 0.22 * bias * pressure,
        slope - 0.04 + 0.14 * bias * pressure,
        'YXZ',
      )
      model.scale.setScalar(radius)
      hand.group.visible = true
      hand.group.position.copy(model.position)
      hand.group.quaternion.copy(model.quaternion)
      hand.group.scale.setScalar(radius)
      hand.update({ type, discType: disc.type, draw: drawBack, snap, open: 0, time: clock, reduced })
      launchPose ??= new Vector3()
      launchPose.copy(model.position)
      handStart.copy(launchPose).applyMatrix4(camera.matrixWorldInverse)
    } else {
      if (flight.done) settle += dt
      const pos = flight.pos,
        vel = flight.vel
      const speed = hypot(vel.x, vel.z)
      const turf = terrain(hole, pos.x, pos.z)
      const gap = hypot(target.x - pos.x, target.z - pos.z)
      const settled = flight.scored ? ease(settle / 0.33) : 0
      if (speed > 1) {
        flyHeading = atan2(vel.x, vel.z)
        if (!flight.grounded && !reduced) {
          const delta = arc(flyHeading - yaw)
          yaw += clamp(delta * (1 - exp(-3.8 * dt)), -1.25 * dt, 1.25 * dt)
        }
      }
      right.set(cos(yaw), 0, sin(yaw))
      forward.set(sin(yaw), 0, -cos(yaw))
      const roll = flight.roll || 0
      p.set(pos.x, Math.max(pos.y, turf + (flight.rolling ? 0.11 : 0.03)), -pos.z)
      if (flight.scored) {
        const at = flight.events.at(-1)?.pos
        p.addScaledVector(forward, -0.281)
        if (at) {
          p.x = lerp(at.x, p.x, settled)
          p.z = lerp(-at.z, p.z, settled)
        }
        p.y = lerp(at?.y ?? p.y, target.y + 0.51, settled)
      }
      // Start the chase at the player's shoulder. Let the disc open a gap,
      // then match velocity instead of snapping to a rigid chase offset.
      const travel = hypot(pos.z - lie.z, pos.x - lie.x)
      const chase = ease(Math.min(now / 0.42, travel / 4.6))
      const catchUp = 1 - exp(-2.5 * now)
      const orbit = replay && !reduced ? 1 : 0
      const teeView = settings.view === 'tee' && !replay
      const lock = teeView ? 1 : short * (1 - orbit)
      const zoomFactor = zoom()
      const viewDistance = (2.85 + 0.83 * smoothstep(speed, 5, 26) + orbit * 1.6) * zoomFactor
      const tail = Math.min(forwardOffset + travel, viewDistance)
      const rise = clamp(vel.y * 0.028, -0.21, 0.26)
      const lift = (0.78 + orbit * 0.77 + rise) * zoomFactor
      const swing = (orbit ? -1 : 1) * (reduced ? 0 : 1)
      const side =
        chase * swing * (orbit ? 1.05 + 1.32 * sin(Math.min(PI, now * 1.17)) : 0.38 * cos(now * 1.55))
      camera.position.copy(p).addScaledVector(forward, -tail).addScaledVector(right, -side)
      camera.position.y = lerp(lie.y + eye, p.y + lift, chase)
      if (!reduced && settle > 0) camera.position.y += 0.24 * ease(settle / 0.85)
      if (lock > 0) {
        const back = forwardOffset - Math.min(0.5, travel * 0.07) * Number(teeView)
        camera.position.lerp(
          focus.set(lie.x - back * sin(base), lie.y + eye, -lie.z + back * cos(base)),
          lock,
        )
      }
      clearTerrain()
      const dir = focus.subVectors(p, camera.position)
      const depth = hypot(dir.x, dir.z)
      const cameraYaw = base + arc(atan2(dir.x, -dir.z) - base) * chase
      const offset = lerp(0.085, 0.14, orbit) + 0.025 * ease(gap / 10)
      const targetPitch = lerp(teePitch, atan2(dir.y, depth) + offset * (1 - lock), chase)
      viewPitch = lerp(viewPitch, targetPitch, 1 - exp(-14 * dt))
      bank = lerp(
        bank,
        reduced ? 0 : clamp(roll * 0.072, -0.04, 0.04) * chase * (1 - lock),
        1 - exp(-5 * dt),
      )
      camera.rotation.set(viewPitch, -cameraYaw, bank, 'YXZ')
      const speedFov = reduced ? 0 : 7 * smoothstep(speed, 13, 32) * chase * (1 - catchUp * 0.55)
      camera.fov = lerp(
        viewFov + speedFov,
        teeView ? clamp(650 / Math.max(10, depth), 13, viewFov) : viewFov - 5,
        lock * chase,
      )
      if (flight.scored && !reduced) {
        const finish = ease(settle / (replay ? 0.75 : 1.12))
        const finishFov = (2 * Math.atan((a < 1 ? 1.95 : 1.68) / Math.max(depth, 1)) * 180) / PI
        camera.fov = lerp(camera.fov, clamp(finishFov, camera.fov * 0.62, camera.fov), finish)
        const tilt = atan2(target.y + 1.05 - camera.position.y, depth)
        camera.rotation.x = lerp(camera.rotation.x, tilt, finish)
      }
      camera.updateMatrixWorld()
      const spin = flight.spin * (reduced ? 0.1 : 1)
      model.position.copy(p)
      if (launchPose && t < 1 && !replay) {
        model.position.y += (launchPose.y - lie.y - 1.15) * (1 - t)
        model.position.addScaledVector(
          right,
          ((launchPose.x - lie.x) * cos(base) + (launchPose.z + lie.z) * sin(base)) * (1 - t),
        )
        const along = (launchPose.x - lie.x) * sin(base) - (launchPose.z + lie.z) * cos(base)
        model.position.addScaledVector(forward, along * (1 - t))
      }
      model.rotation.set(flight.pitch * (1 - settled), -flyHeading, roll * (1 - settled), 'YXZ')
      model.rotateY(-spin)
      model.scale.setScalar(
        lerp(
          radius,
          0.154,
          smoothstep(depth, 1.5, 3.6) * (1 - smoothstep(settle, 0, 0.35)) * (1 - short),
        ),
      )
      hand.group.visible = now < 0.21 && !replay && !reduced
      if (hand.group.visible) {
        const pass = ease(now / 0.21)
        const sweep = type === 'forehand' ? -0.35 : putt ? 0.17 : 0.5
        hand.group.position.copy(handStart)
        hand.group.position.x += sweep * pass
        hand.group.position.y -= 0.4 * pass
        hand.group.position.z -= 0.12 * sin(PI * pass)
        hand.group.position.applyMatrix4(camera.matrixWorld)
        hand.group.rotation.set(up - 0.26 * pass, -base - sweep * pass, slope - 0.25 * pass, 'YXZ')
        hand.update({
          type,
          discType: disc.type,
          draw: 1,
          snap: 1,
          open: ease(now / 0.065),
          time: clock,
          reduced,
        })
      }
    }
    camera.aspect = a
    camera.updateProjectionMatrix()
    if (!flight) {
      projected.copy(model.position).project(camera)
      const radiusPx =
        (height * radius) /
        (2 * Math.tan(degToRad(camera.fov / 2)) * camera.position.distanceTo(model.position))
      hit.x = (projected.x * 0.5 + 0.5) * width
      hit.y = (0.5 - projected.y * 0.5) * height
      hit.rx = radiusPx * 1.16
      hit.ry = Math.max(44, hit.rx * (0.57 + Math.abs(sin(slope)) * 0.58))
    }
    return { yaw, settle }
  }
  return { draw, hit }
}
