import test from 'node:test'
import assert from 'node:assert/strict'
import { Matrix4, PerspectiveCamera, Scene } from 'three'
import { createEffects } from '../src/arcade-effects.js'
import { afterJump, depthAt, effort, END, landAt, project, SPAN } from '../src/arcade-journey.js'
import { MAX_LEVELS, createRun } from '../src/arcade-physics.js'
import { createProps } from '../src/arcade-props.js'
import { createWarpFX } from '../src/arcade-warp-fx.js'

// Read the actual draw buffers without a WebGL context. Instance translations
// are single precision, so allow a few millimetres on a multi-kilometre road.
const near = (a, b) => assert(Math.abs(a - b) < 0.003, `${a} should be ${b}`)

test('pickups, gate, hoop colour and tunnel focus agree with the road through a jump', () => {
  for (const quality of ['low', 'high']) {
    const scene = new Scene()
    const props = createProps(scene, { quality })
    const tunnel = createWarpFX(scene, { quality })
    const camera = new PerspectiveCamera(60, 16 / 9, 0.1, 6000)
    const root = scene.getObjectByName('Hoops and pickups')
    const gate = root.children.find((o) => o.isGroup)
    const sky = scene.children.find((o) => o.name.includes('Hyperspace'))
    const matrix = new Matrix4()
    const types = ['hoop', 'coin', 'gem', 'bomb', 'trampoline', 'wild', 'rocket']
    const run = createRun({ levels: MAX_LEVELS })
    for (let land = 0; land <= END; land++) {
      run.z = (effort(land + 0.45) * SPAN) / run.rate
      run.objects = types.map((type, id) => ({
        type,
        id,
        x: id,
        y: 8,
        z: run.z + 11 + id * 6,
        r: type === 'hoop' ? 4 : 1,
      }))
      for (const progress of [0, 0.2, 0.45, 0.75]) {
        const extra = progress > 0.5 ? 0.2 : 0
        run.warp = progress ? { progress, skip: 0.4, extra, boostAt: extra ? 0.5 : null } : null
        run.gate = progress ? null : { x: 3, y: 5, z: run.z + 17, from: run.z - 17 }
        const offset = progress < 0.35 ? 0 : afterJump(run.z, run.rate, 0, 0.4 + extra)
        const world = (z) => -project(z, run.rate, offset)
        camera.position.set(run.x, run.y + 3, world(run.z) + 11)
        camera.lookAt(run.x, run.y, world(run.z))
        camera.updateMatrixWorld()
        props.update({ run, clock: 3 })
        const meshes = root.children.filter((m) => m.isInstancedMesh && m.count && m.visible)
        const positions = meshes.map((m) => {
          m.getMatrixAt(0, matrix)
          return matrix.elements[14]
        })
        for (const o of run.objects)
          assert(
            positions.some((z) => Math.abs(z - world(o.z)) < 0.003),
            o.type,
          )
        const hoop = meshes.find((m) => m.geometry.attributes.land)
        const theme = landAt(depthAt(run.objects[0].z, run.rate, offset))
        assert.equal(hoop.geometry.attributes.land.getX(0), theme)
        assert.equal(gate.visible, !!run.gate)
        if (run.gate) near(gate.position.z, world(run.gate.z))
        tunnel.update({ run, camera })
        assert.equal(sky.visible, !!run.warp)
        if (sky.visible) {
          const focus = sky.children[0].material.uniforms.rider.value
          near(focus.x, 0)
          near(focus.y, 0)
        }
      }
    }
    props.dispose()
    tunnel.dispose()
    assert.equal(scene.children.length, 0)
  }
})

test('impacts stay on the struck ring and trails never bridge a warp', () => {
  const scene = new Scene()
  const settings = { quality: 'high' }
  const effects = createEffects(scene, settings)
  const run = createRun({ levels: MAX_LEVELS })
  const hoop = { id: 3, type: 'hoop', x: 5, y: 8, z: 875, hit: true }
  Object.assign(run, { z: 875.2, time: 4, objects: [hoop] })
  run.events.push({ type: 'hoop', objectId: hoop.id, x: 2, y: 7, z: run.z, time: 3.95 })
  const frame = {
    run,
    phase: 'flight',
    dt: 1 / 60,
    camera: new PerspectiveCamera(),
    flair: { impact: 'confetti', trail: 'rainbow' },
  }
  const sparks = scene.children.find((m) => m.name.includes('Fireworks')).geometry
  const trail = scene.children.find((m) => m.name.includes('Contrails'))
  const { anchor, scaleSpin } = sparks.attributes
  function streaks() {
    effects.update(frame)
    const points = []
    for (let i = 0; i < sparks.instanceCount; i++)
      if (scaleSpin.getW(i) === 2) points.push(anchor.getX(i), anchor.getY(i))
    return points
  }
  const original = streaks()
  assert(original.length > 0)
  run.objects.length = 0
  run.time += 0.07
  assert.deepEqual(streaks(), original, 'streaks moved while the disc stood still')
  near(anchor.getX(0), hoop.x)
  near(anchor.getY(0), hoop.y)
  near(anchor.getZ(0), -project(hoop.z, run.rate, 0))
  run.z += 2
  assert.notDeepEqual(streaks(), original)
  assert(trail.visible)
  run.warpDepth = afterJump(run.z, run.rate, 0, 0.6)
  run.time += 1.65
  effects.update(frame)
  assert(!trail.visible)
  // Even after the disc has overtaken a coin at full speed, the pickup
  // should finish its arc into the rider in front of the chase camera.
  run.objects.push({ id: 4, type: 'coin', x: 3, y: 7, z: run.z - 10, hit: true })
  run.events.push({ type: 'coin', objectId: 4, x: 1, y: 6, z: run.z - 15, time: run.time - 0.18 })
  effects.update(frame)
  assert(trail.visible)
  const discZ = -project(run.z, run.rate, run.warpDepth)
  const { position } = trail.geometry.attributes
  for (let i = 0; i < trail.geometry.drawRange.count; i++) {
    assert(position.getZ(trail.geometry.index.getX(i)) <= discZ + 2.01)
  }
  settings.reduced = true
  assert.equal(streaks().length, 0)
  effects.dispose()
  assert.equal(scene.children.length, 0)
})
