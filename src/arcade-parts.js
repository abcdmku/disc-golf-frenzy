import * as T from 'three'
import { finish, loadParts } from './arcade-look.js'

const { clamp, smoothstep, lerp, degToRad } = T.MathUtils
const { PI, sin, cos, exp, min, max, round } = Math
const TAU = PI * 2
// Outrigger arms end here. Parts on them are modelled from this point.
const REACH = 0.93
const DROP = -0.25

// How many of each model one disc can carry.
const capacity = {
  Collar: 1,
  Fin: 4,
  Strip: 4,
  Nozzle: 4,
  Burner: 4,
  Coil: 4,
  Bumper: 1,
  BumperGap: 1,
  Band: 1,
  BandGap: 1,
  Lit: 1,
  LitGap: 1,
  Studs: 1,
  StudsGap: 1,
  Reactor: 1,
  ReactorRing: 1,
  Cell: 8,
  Halo: 1,
  Pod: 6,
  PodArm: 2,
  Bomb: 3,
  Sling: 3,
  Blade: 8,
  WingHub: 2,
  TipLight: 8,
  Helix: 2,
  Foot: 1,
  Mini: 2,
  Orbit: 4,
  Gyro: 2,
  Spark: 6,
  Star: 3,
  StarRing: 1,
  Mast: 1,
}
const FLAMES = 10
const LINKS = 3
const KNOTS = 13
const STRANDS = 2

// Upgrades change shape at levels 1, 4, 7 and 10.
const tierOf = (level) => (level >= 10 ? 4 : level >= 7 ? 3 : level >= 4 ? 2 : level > 0 ? 1 : 0)
const overshoot = (u) => 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2

// Yellow at the nozzle and along the middle, clear at the tip and the edges.
// Peaks stay modest, because tone mapping bleaches anything much brighter.
function fire() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying float along, facing;
      varying vec3 tint;
      void main(){
        along=position.z;
        tint=instanceColor;
        mat4 m=modelViewMatrix*instanceMatrix;
        vec4 view=m*vec4(position,1.);
        vec3 n=normalize(mat3(m)*(normal/vec3(
          dot(instanceMatrix[0],instanceMatrix[0]),
          dot(instanceMatrix[1],instanceMatrix[1]),
          dot(instanceMatrix[2],instanceMatrix[2]))));
        facing=abs(dot(n,normalize(-view.xyz)));
        gl_Position=projectionMatrix*view;
      }`,
    fragmentShader: `
      varying float along, facing;
      varying vec3 tint;
      void main(){
        float heat=(1.-smoothstep(0.,.62,along))*(.35+.65*facing);
        vec3 color=mix(tint,vec3(1.5,.82,.1),smoothstep(.12,.55,heat));
        color=mix(color,vec3(1.9,1.65,.85),smoothstep(.55,.95,heat));
        float alpha=(1.-smoothstep(.4,1.,along))*smoothstep(0.,.62,facing);
        gl_FragColor=vec4(color,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

// Upgrade hardware and power-ups that hang from the disc in play. Everything
// follows the disc's position and tilt, and nothing here spins with it.
export function createParts(scene, settings = {}) {
  const group = new T.Group()
  group.name = 'Disc parts'
  scene.add(group)
  const low = settings.quality === 'low'

  const request = new AbortController()
  let closed = false
  const batches = {}
  const units = {}
  // One batched draw per finish holds every model that uses it.
  function install(models) {
    const byFinish = {}
    for (const [name, count] of Object.entries(capacity)) {
      units[name] = { used: 0, slots: [] }
      for (const part of models[low ? name + 'Low' : name])
        (byFinish[part.finish] ??= []).push({ name, count, geometry: part.geometry })
    }
    for (const [name, list] of Object.entries(byFinish)) {
      const sum = (pick) => list.reduce((n, item) => n + pick(item), 0)
      const mesh = new T.BatchedMesh(
        sum((i) => i.count),
        sum((i) => i.geometry.attributes.position.count),
        sum((i) => i.geometry.index.count),
        finish(name, name === 'metal' ? { envMapIntensity: 1.25 } : {}),
      )
      mesh.frustumCulled = mesh.perObjectFrustumCulled = mesh.sortObjects = false
      mesh.castShadow = mesh.receiveShadow = !low && name !== 'glow'
      for (const item of list) {
        const shape = mesh.addGeometry(item.geometry)
        for (let i = 0; i < item.count; i++) {
          const id = mesh.addInstance(shape)
          mesh.setVisibleAt(id, false)
          ;(units[item.name].slots[i] ??= []).push({ mesh, id, glow: name === 'glow' })
        }
      }
      batches[name] = mesh
      group.add(mesh)
    }
    for (const part of Object.values(models).flat()) part.geometry.dispose()
  }
  loadParts('./arcade/parts/parts.glb', request.signal)
    .then((models) => {
      if (!closed) install(models)
      else for (const part of Object.values(models).flat()) part.geometry.dispose()
    })
    .catch((error) => {
      if (!closed) console.warn('Flying without parts.', error.message)
    })

  const jet = [0.7, 0.96, 1, 0.94, 0.83, 0.7, 0.55, 0.4, 0.26, 0.12, 0].map(
    (r, i) => new T.Vector2(r, i / 10),
  )
  const flames = new T.InstancedMesh(
    new T.LatheGeometry(jet, low ? 8 : 18).rotateX(PI / 2),
    fire(),
    FLAMES,
  )
  flames.instanceMatrix.setUsage(T.DynamicDrawUsage)
  flames.instanceColor = new T.InstancedBufferAttribute(new Float32Array(FLAMES * 3), 3)
  flames.frustumCulled = false
  flames.count = 0
  flames.renderOrder = 2
  group.add(flames)

  // The magnet's arc is a few camera-facing ribbons between the coil tips.
  const arcs = new T.Mesh(
    new T.BufferGeometry(),
    new T.MeshBasicMaterial({ color: new T.Color(0.7, 2.6, 3.2), side: T.DoubleSide }),
  )
  const ribbon = new T.BufferAttribute(new Float32Array(LINKS * STRANDS * KNOTS * 6), 3)
  ribbon.setUsage(T.DynamicDrawUsage)
  arcs.geometry.setAttribute('position', ribbon)
  const faces = []
  for (let s = 0; s < LINKS * STRANDS; s++)
    for (let i = 0; i < KNOTS - 1; i++) {
      const a = (s * KNOTS + i) * 2
      faces.push(a, a + 1, a + 2, a + 2, a + 1, a + 3)
    }
  arcs.geometry.setIndex(faces)
  arcs.geometry.setDrawRange(0, 0)
  arcs.frustumCulled = false
  group.add(arcs)

  // A pen that walks out from the disc. start(-1) mirrors everything after it.
  const base = new T.Matrix4()
  const step = new T.Matrix4()
  const mirrorX = new T.Matrix4().makeScale(-1, 1, 1)
  const mirrorY = new T.Matrix4().makeScale(1, -1, 1)
  const pen = {
    at: new T.Matrix4(),
    side: 1,
    start(side = 1) {
      pen.side = side
      pen.at.copy(base)
      if (side < 0) pen.at.multiply(mirrorX)
      return pen
    },
    move(x, y, z) {
      pen.at.multiply(step.makeTranslation(x, y, z))
      return pen
    },
    pitch(a) {
      pen.at.multiply(step.makeRotationX(a))
      return pen
    },
    yaw(a) {
      pen.at.multiply(step.makeRotationY(a))
      return pen
    },
    roll(a) {
      pen.at.multiply(step.makeRotationZ(a))
      return pen
    },
    size(x, y = x, z = x) {
      pen.at.multiply(step.makeScale(x, y, z))
      return pen
    },
    // An outrigger mount, in degrees from the rear toward the right.
    mount(degrees, out = 0, up = 0) {
      return pen.yaw(degToRad(degrees)).move(0, DROP + up, REACH + out)
    },
  }
  const placed = new T.Matrix4()
  const shade = new T.Color()
  // Mirrored placements need a mirrored model. Every unit is symmetric left
  // to right, or top to bottom ('y'), so flipping it again restores it.
  function settled(flip) {
    placed.copy(pen.at)
    return pen.side < 0 ? placed.multiply(flip === 'y' ? mirrorY : mirrorX) : placed
  }
  function put(name, light = 1, flip = 'x') {
    const unit = units[name]
    const slots = unit?.slots[unit.used]
    if (!slots) return
    unit.used++
    const matrix = settled(flip)
    for (const { mesh, id, glow } of slots) {
      mesh.setVisibleAt(id, true)
      mesh.setMatrixAt(id, matrix)
      if (glow) mesh.setColorAt(id, shade.setScalar(light))
    }
  }
  function burn(width, length, r, g, b) {
    if (flames.count >= FLAMES) return
    pen.size(width, width, length)
    flames.setMatrixAt(flames.count, settled('x'))
    flames.setColorAt(flames.count++, shade.setRGB(r, g, b))
  }
  const sides = (draw) => {
    draw(1)
    draw(-1)
  }

  let t = 0,
    still = false,
    flick = 1,
    out = 0,
    spread = 0,
    held = false

  // ---- Upgrades

  function launch(level) {
    const tier = tierOf(level)
    if (!tier) return
    const light = 0.34 + level * 0.06
    const scale = [0, 0.74, 0.88, 0.94, 0.98][tier] + level * 0.006
    sides((side) => {
      // The throwing wrist passes the right fin, so that one waits for release.
      const slide = side < 0 ? 1 : out
      if (slide > 0) {
        pen
          .start(side)
          .mount(40, (slide - 1) * 0.3)
          .size(scale * slide)
        put('Fin', light)
      }
      // The second pair slides out past the throwing hand.
      if (tier > 3 && out > 0) {
        pen
          .start(side)
          .mount(54, (out - 1) * 0.3)
          .size(scale * 0.82 * out)
        put('Fin', light)
      }
      if (tier > 2) {
        pen.start(side).yaw(degToRad(122))
        put('Strip', light)
      }
      if (tier > 3 && (side < 0 || out > 0)) {
        pen
          .start(side)
          .yaw(degToRad(80))
          .size(side < 0 ? 1 : lerp(0.8, 1, out), 1, side < 0 ? 1 : lerp(0.8, 1, out))
        put('Strip', light)
      }
    })
  }

  function bounce(level, squash) {
    const tier = tierOf(level)
    if (!tier) return
    const wide = [0, 0.97, 1, 1.02, 1.035][tier]
    const tall = ([0, 0.72, 1, 1.12, 1.25][tier] + level * 0.01) * squash
    const ring = (name, light) => {
      pen.start().move(0, -0.175, 0).size(wide, tall, wide).move(0, 0.175, 0)
      put(name, light)
      // The hand's stretch of the ring closes up once the disc is away.
      if (out <= 0) return
      const k = wide * lerp(0.78, 1, out)
      pen.start().move(0, -0.175, 0).size(k, tall, k).move(0, 0.175, 0)
      put(name + 'Gap', light)
    }
    ring('Bumper')
    if (tier === 2 || tier === 3) ring('Band')
    if (tier > 2 && !low) ring('Studs')
    if (tier > 3) ring('Lit', 0.8)
  }

  function boost(level, run) {
    const tier = tierOf(level)
    if (!tier) return
    const scale = [0, 0.84, 1.06, 0.84, 0.95][tier] + level * 0.006
    const hot = run.boosting ? 1 : 0
    const angles = tier > 2 ? (run.powers?.warp ? [17, 30] : [12.5, 27.5]) : [22]
    sides((side) => {
      for (const angle of angles) {
        // Nozzles sit around the rim but all point straight back.
        const aim = () =>
          pen
            .start(side)
            .mount(angle)
            .yaw(degToRad(-angle * 0.8))
            .size(scale)
        aim()
        put('Nozzle', 0.32 + 0.9 * hot)
        if (tier > 3) put('Burner', 0.4 + 1.1 * hot)
        if (!hot) continue
        aim().move(0, 0.06, 0.18)
        burn(0.088, (0.5 + 0.045 * level) * flick, 1.3, 0.3, 0.01)
      }
    })
  }

  const tips = Array.from({ length: 4 }, () => new T.Vector3())
  function magnet(level, run, camera) {
    const tier = tierOf(level)
    if (!tier) return
    const on = run.magnet > 0
    const big = [0, 0.8, 1.02, 1.04, 1.16][tier] + level * 0.006
    const light = on ? 1.5 : 0.3
    const spots = tier > 2 ? [30, 57] : [30]
    sides((side) => {
      spots.forEach((angle, i) => {
        const scale = i ? big * 0.8 : big
        pen
          .start(side)
          .mount(180 - angle)
          .size(scale)
        put('Coil', light)
        pen.move(0, 0.5, 0)
        tips[side < 0 ? 1 - i : 2 + i].setFromMatrixPosition(pen.at)
      })
    })
    if (on && camera) spark(tier > 2 ? 3 : 1, camera)
  }

  const from = new T.Vector3(),
    dir = new T.Vector3(),
    across = new T.Vector3(),
    lift = new T.Vector3(),
    point = new T.Vector3()
  const hash = (n) => {
    const x = sin(n * 127.1) * 43758.5453
    return (x - Math.floor(x)) * 2 - 1
  }
  function spark(links, camera) {
    const beat = Math.floor(t * 24)
    lift.setFromMatrixColumn(base, 1).normalize()
    let at = 0
    for (let l = 0; l < links; l++) {
      // With one pair of coils there is only the middle link.
      const a = tips[links === 1 ? 1 : l],
        b = tips[links === 1 ? 2 : l + 1]
      dir.subVectors(b, a)
      const length = dir.length()
      for (let s = 0; s < STRANDS; s++) {
        for (let i = 0; i < KNOTS; i++) {
          const u = i / (KNOTS - 1)
          const slack = sin(u * PI)
          const seed = beat * 31 + l * 101 + s * 57 + i
          point
            .copy(a)
            .addScaledVector(dir, u)
            .addScaledVector(lift, slack * (0.1 * length + 0.085 * hash(seed)))
          across.subVectors(camera.position, point).cross(dir).normalize()
          point.addScaledVector(across, slack * 0.05 * hash(seed + 9))
          const width = (s ? 0.006 : 0.012) * (0.4 + slack)
          from.copy(point).addScaledVector(across, width)
          ribbon.setXYZ(at++, from.x, from.y, from.z)
          from.copy(point).addScaledVector(across, -width)
          ribbon.setXYZ(at++, from.x, from.y, from.z)
        }
      }
    }
    ribbon.needsUpdate = true
    arcs.geometry.setDrawRange(0, links * STRANDS * (KNOTS - 1) * 6)
  }

  // ---- Power-ups

  let spool = 0,
    wheel = 0
  function warp(level, run, dt) {
    const live = run.gate || run.warp ? 1 : 0
    spool = still ? live : T.MathUtils.damp(spool, live, live ? 7 : 2.5, dt)
    if (!still) wheel += dt * (1.1 + spool * 17)
    const scale = 0.76 + level * 0.03
    const seat = () =>
      pen
        .start()
        .move(0, lerp(-0.12, -0.03, out), 1.1)
        .pitch(-0.2)
        .size(scale)
    seat()
    put('Reactor', 0.62 + level * 0.03 + spool * 1.1)
    seat()
      .roll(wheel)
      .size(1 + spool * 0.06)
    put('ReactorRing', 0.5 + spool * 1.4)
    // One lit cell per level, fanned over the top and clear of the jets.
    for (let i = 0; i < min(level, 8); i++) {
      seat().roll((i - (level - 1) / 2) * 0.59)
      const chase = spool * max(0, sin(wheel * 0.7 - i * 0.8))
      put('Cell', 0.6 + chase * 1.6)
    }
    if (level > 5 && !low) {
      seat().size(1 + 0.05 * spool)
      put('Halo', 0.45 + spool * 1.3)
    }
  }

  const clusters = [
    [[0, -0.12]],
    [
      [-0.125, -0.12],
      [0.125, -0.12],
    ],
    [
      [-0.125, -0.12],
      [0.125, -0.12],
      [0, -0.335],
    ],
  ]
  function rockets(level, run) {
    const hot = run.rocket > 0
    const left = run.uses?.rockets ?? level
    // Each arm hangs straight down in the hand and swings up after launch.
    const swing = -lerp(1.5, 0.3, spread)
    sides((side) => {
      pen.start(side).move(0.5, -0.27, 0.02).roll(swing)
      put('PodArm', 1, 'y')
      const x = 0.5 + cos(swing) * 0.5,
        y = -0.27 + sin(swing) * 0.5
      clusters[clamp(level, 1, 3) - 1].forEach(([dx, dy], i) => {
        pen.start(side).move(x + dx, y + dy, 0.02)
        put('Pod', hot ? 1.5 : i < left ? 0.5 : 0.06)
        if (!hot) return
        pen.move(0, 0, 0.235)
        burn(0.1, (1.05 + 0.1 * i) * flick * min(1, run.rocket * 4), 1.35, 0.13, 0.01)
      })
    })
  }

  const slung = [
    [[0, 0]],
    [
      [0, -0.2],
      [0, 0.2],
    ],
    [
      [-0.2, -0.13],
      [0.2, -0.13],
      [0, 0.21],
    ],
  ]
  function charge(level, run, below) {
    const left = held ? level : (run.uses?.charge ?? level)
    if (left < 1) return
    const y = below ? -0.9 : -0.66
    const blink = still ? 0.6 : 0.25 + 1.1 * max(0, sin(t * 5)) ** 6
    const scale = 1 + level * 0.04
    for (const [x, z] of slung[clamp(left, 1, 3) - 1]) {
      const sway = still ? 0 : 0.05 * sin(t * 2.6 + z * 4)
      pen
        .start()
        .move(x, -0.25, z)
        .pitch(sway)
        .size(1, -0.25 - y - 0.19 * scale, 1)
      put('Sling')
      pen
        .start()
        .move(x, -0.25, z)
        .pitch(sway)
        .move(0, y + 0.25, 0)
        .size(scale)
      put('Bomb', blink)
    }
  }

  const feathers = [
    [5, 1.24],
    [25, 1.08],
    [45, 0.88],
    [64, 0.66],
  ]
  function wings(level, run) {
    const size = [0, 0.86, 0.96, 1.06][clamp(level, 1, 3)]
    const flap = still ? 0 : 0.022 * sin(t * 3.1) + clamp(-(run.vy || 0) * 0.005, -0.08, 0.1)
    sides((side) => {
      const root = () => pen.start(side).move(0.48, -0.3, 0.04)
      root()
      put('WingHub', 1, 'y')
      for (let i = 0; i <= min(level, 3); i++) {
        const [sweep, length] = feathers[i]
        // The feathers stack under the disc, then open like a fan.
        const turn = lerp(112 + i * 4, sweep, spread)
        const long = lerp(0.42, length * size, spread)
        root()
          .roll(0.2 * spread + flap * spread)
          .move(0, 0.03 - i * 0.02, 0)
          .yaw(-degToRad(turn))
          .move(0.07, 0, 0)
          .size(long, lerp(0.6, 1.1, spread), lerp(0.55, 1.15 * size, spread))
        put('Blade', 1, 'y')
        if (level < 3 || spread < 0.5) continue
        pen.move(0.96, 0, 0.13).size(1 / long, 1, 1)
        put('TipLight', still ? 0.8 : 0.5 + 0.7 * max(0, sin(t * 4 - i * 0.7)), 'y')
      }
    })
  }

  function spring(level, run, since) {
    const ready = held || (run.uses?.spring ?? 1) > 0
    const scale = [0, 0.9, 1, 1.1][clamp(level, 1, 3)]
    // Kicks out to four times its length, then rings down.
    const kick =
      since < 1.2 && !still
        ? smoothstep(since, 0, 0.05) * exp(-4.5 * since) * (0.35 + 0.65 * cos(since * 17))
        : 0
    const long = max(0.6, 1 + 3.6 * kick)
    pen.start().move(0, -0.285, 0).size(scale, long, scale)
    put('Helix')
    if (level > 1) {
      pen.yaw(PI).size(0.68, 1, 0.68)
      put('Helix')
    }
    pen
      .start()
      .move(0, -0.285 - 0.225 * long, 0)
      .size(scale, 1, scale)
    put('Foot', ready ? 0.45 + level * 0.15 + 2 * max(0, kick) : 0.05)
  }

  // Wingmen chase a spot beside the disc. Only the offset lags, so speed down
  // the track never leaves them behind.
  const trail = [new T.Vector3(), new T.Vector3()]
  const spot = new T.Vector3(),
    centre = new T.Vector3(),
    size3 = new T.Vector3(),
    turn = new T.Quaternion(),
    upright = new T.Quaternion()
  let whirl = 0,
    fresh = true
  function wingmen(level, run, dt, wide) {
    if (!still) whirl += dt * 7
    const scale = [0, 0.95, 1.12, 1.3][clamp(level, 1, 3)]
    const flight = base.decompose(centre, turn, size3) && turn
    trail.forEach((offset, i) => {
      const side = i ? -1 : 1
      const dock = degToRad(i ? -76 : -102)
      const hover = still ? 0 : 0.06 * sin(t * 2.7 + i * 2)
      const x = lerp(sin(dock) * 1.06, side * ((wide ? 2.05 : 1.5) + level * 0.1), spread)
      const y = lerp(-0.03, 0.2 + hover, spread)
      const z = lerp(cos(dock) * 1.06, 0.12, spread)
      spot.set(x, y, z).applyQuaternion(flight)
      spot.x -= (run.vx || 0) * 0.018 * spread
      spot.y -= (run.vy || 0) * 0.012 * spread
      if (fresh || held || still) offset.copy(spot)
      else offset.lerp(spot, 1 - exp(-11 * dt))
      const k = lerp(0.84, scale, spread)
      upright.copy(flight)
      const write = (spinning, tilt, grow) => {
        pen.side = 1
        pen.at.compose(from.copy(centre).add(offset), upright, size3)
        pen
          .roll(tilt)
          .yaw(spinning)
          .size(k * grow)
      }
      write(whirl * side, -side * 0.12 * spread, 1)
      put('Mini', 0.8)
      for (let ring = 1; ring < level && ring < 3 && spread > 0.3; ring++) {
        write(-whirl * 0.5 * side + ring, side * (ring > 1 ? 0.55 : -0.3), spread)
        put('Orbit', 0.9)
      }
    })
    fresh = false
  }

  let lean = 0
  function gyro(level, run, dt, since) {
    const left = held ? level : (run.uses?.gyro ?? level)
    const flash = since < 1.5 ? exp(-3.2 * since) : 0
    if (!still) lean += dt * (left > 0 ? 1.5 : 0.35) * (1 + 5 * flash)
    const light = (left > 0 ? 0.42 + left * 0.1 : 0.05) + 2.4 * flash
    for (let i = 0; i < (level > 1 && !low ? 2 : 1); i++) {
      // Packed flat around the collar until the disc is away.
      const r = lerp(0.47 - i * 0.05, (i ? 0.915 : 1) * (1 + 0.16 * flash), spread)
      const tilt = (i ? -0.42 : 0.26) * spread
      const a = lean * (i ? -0.8 : 1)
      pen.start().move(0, lerp(-0.34 - i * 0.035, -0.06, spread), 0)
      pen
        .yaw(a)
        .pitch(tilt)
        .yaw(-a * 0.4)
        .size(r, lerp(0.7, 1 + level * 0.12, spread), r)
      put('Gyro', light)
      if (i || level < 3 || spread < 0.3) continue
      const ring = pen.at.clone()
      for (let j = 0; j < 6; j++) {
        pen.at.copy(ring)
        pen.yaw(-lean * 2.2 + (j * TAU) / 6)
        put('Spark', light * 1.3)
      }
    }
  }

  function lucky(level) {
    const scale = [0, 0.95, 1.1, 1.24][clamp(level, 1, 3)]
    const beat = still ? 0 : sin(t * 2.2)
    pen.start().mount(180)
    put('Mast')
    const seat = () =>
      pen
        .start()
        .mount(180)
        .move(0, 0.5 + 0.13 * scale, 0)
    seat()
      .yaw(0.4 * beat)
      .roll(0.08 * beat)
      .size(scale)
    put('Star')
    if (level > 1) {
      seat()
        .roll(still ? 0 : t * 0.7)
        .size(scale)
      put('StarRing', 0.75 + 0.25 * beat)
    }
    if (level < 3) return
    sides((side) => {
      const a = (still ? 0 : t * 1.4) + (side < 0 ? PI : 0)
      pen
        .start()
        .mount(180)
        .move(0, 0.5 + 0.13 * scale, 0)
      pen
        .move(0.34 * cos(a), 0.09 * sin(a * 1.5), 0.34 * sin(a))
        .yaw(-a)
        .size(0.42)
      put('Star')
    })
  }

  // Discs differ in thickness. Lift the chassis until it meets the underside.
  const bounds = new T.Box3(),
    inverse = new T.Matrix4()
  function clearance(disc) {
    let bottom = 0
    disc.updateWorldMatrix(true, true)
    inverse.copy(disc.matrixWorld).invert()
    disc.traverse((o) => {
      if (!o.isMesh || !o.geometry) return
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox()
      bounds.copy(o.geometry.boundingBox).applyMatrix4(step.multiplyMatrices(inverse, o.matrixWorld))
      bottom = min(bottom, bounds.min.y)
    })
    return clamp(bottom + 0.17, 0, 0.1)
  }

  let previous,
    body,
    snug = 0
  function update(frame) {
    flames.count = 0
    arcs.geometry.setDrawRange(0, 0)
    for (const unit of Object.values(units)) {
      for (let i = 0; i < unit.used; i++)
        for (const { mesh, id } of unit.slots[i]) mesh.setVisibleAt(id, false)
      unit.used = 0
    }
    const { run, phase, disc, camera, clock = 0, dt = 1 / 60 } = frame
    if (!run || !disc || !disc.visible) return
    const levels = run.levels ?? {}
    const powers = run.powers ?? {}
    const any = (list) => Object.values(list).some((n) => n > 0)
    if (!any(powers) && !['launch', 'bounce', 'boost', 'magnet'].some((id) => levels[id] > 0)) return

    still = !!settings.reduced
    t = still ? 0 : clock
    flick = still ? 1 : 0.9 + 0.1 * sin(clock * 71) + 0.06 * sin(clock * 47)
    held = phase === 'ready' || phase === 'charging'
    if (previous !== run || held) fresh = true
    if (previous !== run) spool = 0
    previous = run
    const u = held ? 0 : clamp(((run.time ?? 1) - 0.07) / 0.42, 0, 1)
    out = u <= 0 ? 0 : still ? smoothstep(u, 0, 1) : overshoot(u)
    // Wide parts tuck in so the disc fits down a wormhole.
    const jump = run.warp?.progress
    spread = jump == null ? out : out * max(1 - smoothstep(jump, 0, 0.07), smoothstep(jump, 0.88, 1))

    disc.updateWorldMatrix(true, false)
    base.copy(disc.matrixWorld)
    if (disc.children[0] !== body) {
      body = disc.children[0]
      snug = clearance(disc)
    }
    base.multiply(step.makeTranslation(0, snug, 0))
    // Seconds since the newest event of each kind, for the ones we react to.
    let sprung = Infinity,
      saved = Infinity,
      landed = Infinity
    for (let i = (held ? 0 : (run.events?.length ?? 0)) - 1; i >= 0; i--) {
      const { type, time } = run.events[i]
      const ago = run.time - time
      if (ago > 1.5) break
      if (type === 'spring') sprung = min(sprung, ago)
      else if (type === 'save') saved = min(saved, ago)
      else if (type === 'bounce' || type === 'trampoline') landed = min(landed, ago)
    }
    const squash = still || landed > 0.5 ? 1 : 1 + 0.45 * exp(-9 * landed) * cos(landed * 30)

    pen.start()
    put('Collar')
    launch(round(levels.launch || 0))
    bounce(round(levels.bounce || 0), squash)
    boost(round(levels.boost || 0), run)
    magnet(round(levels.magnet || 0), run, camera)
    if (powers.warp > 0) warp(powers.warp, run, dt)
    if (powers.rockets > 0) rockets(powers.rockets, run)
    if (powers.charge > 0) charge(powers.charge, run, powers.spring > 0)
    if (powers.wings > 0) wings(powers.wings, run)
    if (powers.spring > 0) spring(powers.spring, run, sprung)
    if (powers.wingmen > 0) wingmen(powers.wingmen, run, dt, powers.wings > 0)
    if (powers.gyro > 0) gyro(powers.gyro, run, dt, saved)
    if (powers.lucky > 0) lucky(powers.lucky)
    if (flames.count) flames.instanceMatrix.needsUpdate = flames.instanceColor.needsUpdate = true
  }

  function dispose() {
    closed = true
    request.abort()
    group.removeFromParent()
    for (const mesh of Object.values(batches)) {
      mesh.material.dispose()
      mesh.dispose()
    }
    flames.geometry.dispose()
    flames.material.dispose()
    flames.dispose()
    arcs.geometry.dispose()
    arcs.material.dispose()
  }
  return { update, dispose }
}
