// Browser half of tools/look.mjs. Never part of the game bundle.
import * as T from 'three'
import { createStage } from '../src/arcade-look.js'
import { createRun, stepRun } from '../src/arcade-physics.js'
import { SPAN, depthAt, effort, landAt, metresAt, stretch } from '../src/arcade-journey.js'
import { populate } from '../src/arcade-layout.js'
import { fresh } from '../src/save.js'

const save = fresh()
const canvas = document.querySelector('canvas')
const pause = (ms) => new Promise((done) => setTimeout(done, ms))
function prepare(shot) {
  const levels = { launch: 0, bounce: 0, boost: 0, magnet: 0, ...shot.levels }
  const run = createRun({
    seed: shot.seed ?? 7,
    ride: shot.skin,
    levels,
    powers: shot.powers,
    gems: 9,
  })
  // A depth-only shot should be on the actual stretch of road that leads
  // here. An explicit z can still stage the same scene after a wormhole.
  const z = shot.z ?? (shot.depth == null ? 0 : (effort(shot.depth) * SPAN) / run.rate)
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
    run.depth = shot.depth ?? depthAt(z, run.rate, 0)
    run.warpDepth = shot.depth == null ? 0 : effort(run.depth) - (z * run.rate) / SPAN
    run.speed = speed * stretch(z, run.rate, run.warpDepth)
    run.distance = metresAt(run.depth)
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
  if (shot.event) {
    const since = shot.since ?? 0.1
    const { x, y, z, vz } = run
    run.events.push({ type: shot.event, time: run.time - since, x, y, z: z - vz * since })
  }
  return {
    run,
    objects: run.objects,
    angle: shot.angle ?? 21,
    aim: shot.aim ?? 0,
    power: shot.power ?? 1,
    skin: shot.skin ?? 'basic',
    flair: { trail: shot.trail ?? 'none', aura: shot.aura ?? 'none', impact: shot.impact ?? 'none' },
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
  const settings = {
    ...save.settings,
    quality: shot.low ? 'low' : 'high',
    reduced: !!shot.reduced,
    camera: 1,
    particles: 1,
  }
  const frame = prepare(shot)
  const began = performance.now()
  if (!shot.bench) {
    const renderer = createArcadeRenderer(canvas, settings)
    if (shot.cam) frame.shot = { from: shot.cam, at: shot.at ?? [0, 0, -10], fov: shot.fov ?? 45 }
    // Let damped cameras settle and models stream in, then draw the real frame.
    const land = landAt(frame.run.depth)
    const here = () => [land, land + 1].every(renderer.info().settled)
    for (let i = 0; i < 500 && (i < 40 || !here()); i++) {
      renderer.draw(frame)
      await pause(i % 10 ? 4 : 60)
    }
    // Hoops arrive on their own, just after the scenery.
    for (let i = 0; i < 60; i++) {
      renderer.draw(frame)
      if (i % 4 === 0) await pause(30)
    }
    const start = performance.now()
    for (let i = 0; i < 20; i++) renderer.draw(frame)
    const gl = canvas.getContext('webgl2')
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))
    const { calls, triangles } = renderer.info()
    return { ms: +((performance.now() - start) / 20).toFixed(2), calls, triangles }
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
  if (shot.bench === 'props') {
    frame.run.objects = frame.objects = names.map((type, i) => ({
      id: i * 7 + 1,
      type,
      x: (i - (names.length - 1) / 2) * gap,
      y: type === 'trampoline' ? 1.2 : type === 'bomb' ? 2.1 : 4,
      z: 6,
      r: shot.r ?? { hoop: 4, coin: 1, gem: 2, trampoline: 2.9, bomb: 2.5 }[type] ?? 2.3,
      row: 1,
      hit: false,
    }))
    frame.phase = 'flight'
  }
  {
    const floor = new T.Mesh(
      new T.PlaneGeometry(200, 200).rotateX(-Math.PI / 2),
      new T.MeshStandardMaterial({ color: shot.floor ?? 0x2f8f93, roughness: 0.8 }),
    )
    floor.receiveShadow = true
    floor.visible = shot.floor !== false
    stage.scene.add(floor)
  }
  const layers = []
  const sunlight = new T.Vector3(-0.6, 0.8, 0.5).normalize()
  layers.push(...shot.bench.split('+').map((name) => factories[name](stage.scene, settings)))
  const camera = new T.PerspectiveCamera(shot.fov ?? 35, w / h, 0.1, 800)
  const target = new T.Vector3(
    ...(shot.at ?? [0, shot.bench === 'props' ? 3 : 1.5, shot.bench === 'props' ? -6 : 0]),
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
    stage.light(0, sunlight, new T.Color(0xfff1d8), 3)
    stage.render(camera)
    if (i % 5 === 0) await pause(100)
  }
  const { triangles, calls } = stage.gpu.info.render
  return { loadMs: Math.round(performance.now() - began), triangles, calls }
}
