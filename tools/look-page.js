// Browser half of tools/look.mjs. Never part of the game bundle.
import * as T from 'three'
import { createStage, finish, loadParts } from '../src/arcade-look.js'
import { createRun, stepRun } from '../src/arcade-physics.js'
import { populate } from '../src/arcade-layout.js'
import { stats } from '../src/discs.js'
import { fresh } from '../src/save.js'

const save = fresh()
const canvas = document.querySelector('canvas')
const pause = (ms) => new Promise((done) => setTimeout(done, ms))
function prepare(shot) {
  const levels = { launch: 0, bounce: 0, boost: 0, magnet: 0, ...shot.levels }
  const run = createRun({
    seed: shot.seed ?? 7,
    disc: stats(save),
    ride: shot.skin,
    levels,
    powers: shot.powers,
    cores: 9,
  })
  const z = shot.z ?? 0
  const ready = shot.ready || shot.phase === 'charging' || (!z && !shot.phase)
  if (!ready) {
    const speed = shot.speed ?? 34
    Object.assign(run, {
      z,
      x: shot.x ?? 0,
      y: shot.y ?? 8,
      vx: 0,
      vy: 0,
      vz: speed,
      time: 1 + z / speed,
    })
    run.distance = z
    run.combo = shot.hoops ?? 0
    populate(run)
    if (shot.gate != null)
      run.gate = {
        x: 0,
        y: 8,
        z: z + 34 * (1 - shot.gate),
        from: z - 34 * shot.gate,
        time: run.time - shot.gate,
      }
    if (shot.warp != null) {
      run.powers.warp ||= 4
      run.gate = { x: run.x, y: run.y, z: run.z + 0.01, from: run.z - 34, time: run.time }
      stepRun(run)
      while (run.warp && run.warp.progress < shot.warp) stepRun(run)
    }
  }
  if (shot.powers) Object.assign(run, { powers: shot.powers, uses: { ...shot.powers } })
  Object.assign(run, shot.run)
  if (shot.event) run.events.push({ type: shot.event, time: run.time - (shot.since ?? 0.1) })
  return {
    run,
    objects: run.objects,
    angle: shot.angle ?? 21,
    aim: shot.aim ?? 0,
    power: shot.power ?? 1,
    skin: shot.skin ?? 'stock',
    phase: shot.phase ?? (ready ? 'ready' : 'flight'),
    clock: shot.clock ?? 2.3,
    draw: shot.draw ?? 0,
    snap: shot.snap ?? 0,
    dt: 1 / 60,
  }
}

// Only the modules a shot needs are bundled, so one broken file never blocks
// work on the others. tools/look.mjs passes them in.
export const look = (factories, createArcadeRenderer) => async (shot) => {
  const settings = { ...save.settings, quality: shot.low ? 'low' : 'high', camera: 1, particles: 1 }
  const frame = prepare(shot)
  const began = performance.now()
  if (!shot.bench) {
    const renderer = createArcadeRenderer(canvas, settings)
    if (shot.cam) frame.shot = { from: shot.cam, at: shot.at ?? [0, 0, -10], fov: shot.fov ?? 45 }
    // Let damped cameras settle and models stream in, then draw the real frame.
    for (let i = 0; i < 40; i++) {
      renderer.draw(frame)
      if (i % 10 === 0) await pause(120)
    }
    const start = performance.now()
    for (let i = 0; i < 20; i++) renderer.draw(frame)
    const gl = canvas.getContext('webgl2')
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))
    return { ms: +((performance.now() - start) / 20).toFixed(2), ...renderer.info() }
  }
  const context = canvas.getContext('webgl2', { alpha: false })
  const stage = createStage(canvas, context, settings)
  const w = innerWidth,
    h = innerHeight
  stage.resize(w, h, 1)
  stage.scene.fog.near = 400
  stage.scene.fog.far = 900
  stage.scene.background.set(shot.background ?? 0x9fd8ee)
  const names = (shot.show ?? '').split(',').filter(Boolean)
  const gap = shot.gap ?? 5
  if (['gadgets', 'loot'].includes(shot.bench)) {
    frame.run.objects = frame.objects = names.map((type, i) => ({
      id: i * 7 + 1,
      type,
      x: (i - (names.length - 1) / 2) * gap,
      y: type === 'trampoline' ? 1.2 : type === 'bomb' ? 2.1 : 4,
      z: 6,
      r: shot.r ?? { hoop: 4, coin: 1, core: 2, trampoline: 2.9, bomb: 2.5 }[type] ?? 2.3,
      row: 1,
      hit: false,
    }))
    frame.phase = 'flight'
  }
  if (!['land', 'sky', 'track'].includes(shot.bench)) {
    const floor = new T.Mesh(
      new T.PlaneGeometry(200, 200).rotateX(-Math.PI / 2),
      new T.MeshStandardMaterial({ color: shot.floor ?? 0x2f8f93, roughness: 0.8 }),
    )
    floor.receiveShadow = true
    floor.visible = shot.floor !== false
    stage.scene.add(floor)
  }
  const layers = []
  if (shot.bench === 'glb') {
    const models = await loadParts(shot.glb)
    const wanted = names.length ? names : Object.keys(models)
    wanted.forEach((name, i) => {
      const group = new T.Group()
      for (const part of models[name]) {
        const mesh = new T.Mesh(part.geometry, finish(part.finish))
        mesh.castShadow = mesh.receiveShadow = !['glow', 'glass'].includes(part.finish)
        group.add(mesh)
      }
      group.scale.setScalar(shot.r ?? 1)
      group.position.set((i - (wanted.length - 1) / 2) * gap, shot.lift ?? 1.3, 0)
      stage.scene.add(group)
    })
  } else layers.push(...shot.bench.split('+').map((name) => factories[name](stage.scene, settings)))
  const camera = new T.PerspectiveCamera(shot.fov ?? 35, w / h, 0.1, 800)
  const target = new T.Vector3(
    ...(shot.at ?? [
      0,
      shot.bench === 'gadgets' || shot.bench === 'loot' ? 3 : 1.5,
      shot.bench === 'gadgets' || shot.bench === 'loot' ? -6 : 0,
    ]),
  )
  const yaw = ((shot.yaw ?? 20) * Math.PI) / 180,
    pitch = ((shot.pitch ?? 14) * Math.PI) / 180,
    d = shot.dist ?? 12
  camera.position
    .set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
    .multiplyScalar(d)
    .add(target)
  camera.lookAt(target)
  camera.updateMatrixWorld()
  frame.camera = camera
  for (const layer of layers) if (layer.model) frame.disc = layer.model
  if (frame.disc) frame.disc.position.set(0, 2, 0)
  for (let i = 0; i < 20; i++) {
    for (const layer of layers) layer.update(frame)
    stage.light(0)
    stage.render(camera)
    if (i % 5 === 0) await pause(100)
  }
  const { triangles, calls } = stage.gpu.info.render
  return { loadMs: Math.round(performance.now() - began), triangles, calls }
}
