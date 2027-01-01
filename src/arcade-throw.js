import * as T from 'three'
import { createGrip } from './grip.js'

const { lerp, smoothstep, degToRad } = T.MathUtils
const { sin, PI } = Math
// The glove was modelled around a disc with a radius of one.
const RADIUS = 0.76
const TEE = new T.Vector3(0, 3.6, 0)

// Holds the disc on the tee, draws it back across the chest and follows
// through after the release. The simulation always starts from TEE.
export function createThrow(scene, settings) {
  const grip = createGrip()
  const hand = grip.group
  scene.add(hand)
  hand.scale.setScalar(RADIUS)
  const held = TEE.clone()
  const offset = new T.Vector3()
  let back = 0,
    previous
  return {
    held,
    // Pose the disc in the hand and return where it sits.
    hold(frame, model) {
      const { aim, angle, clock, dt, draw = 0, snap = 0 } = frame
      const reduced = settings.reduced
      const wanted = draw * (1 - snap)
      back = reduced ? wanted * 0.3 : lerp(back, wanted, 1 - Math.exp(-16 * dt))
      const bob = reduced ? 0 : 0.018 * sin(clock * 2.1)
      held.set(-0.62 * back, TEE.y + bob - 0.12 * back, 0.72 * back - (reduced ? 0 : 0.5 * snap * draw))
      model.position.copy(held)
      model.rotation.set(
        degToRad(6 + angle * 0.32) - 0.1 * back,
        -degToRad(aim) + 0.42 * back,
        -0.05 - 0.2 * back,
        'YXZ',
      )
      hand.visible = true
      hand.position.copy(held)
      hand.quaternion.copy(model.quaternion)
      grip.update({ type: 'backhand', draw, snap, open: 0, time: clock, reduced })
      previous = null
      return held
    },
    follow({ run, clock }) {
      if (previous !== run) {
        previous = run
        offset.copy(held)
      }
      const t = run.time / 0.34
      hand.visible = t < 1 && !settings.reduced
      if (!hand.visible) return
      const pass = smoothstep(t, 0, 1)
      hand.position.copy(offset)
      hand.position.x += 1.5 * pass
      hand.position.y -= 0.9 * pass * pass
      hand.position.z -= 1.15 * sin(PI * 0.62 * pass)
      hand.rotation.set(0.1 - 0.3 * pass, -0.95 * pass, -0.1 - 0.35 * pass, 'YXZ')
      grip.update({
        type: 'backhand',
        draw: 1,
        snap: 1,
        open: smoothstep(run.time, 0, 0.07),
        time: clock,
        reduced: false,
      })
    },
    update() {},
    dispose() {
      grip.dispose()
    },
  }
}
