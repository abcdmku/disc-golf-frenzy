import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// The bore of the repainted Quaternius launcher points down -Z. Its mechanism
// rotates around the firing point to keep visual and simulated trajectories
// aligned as the barrel extends and the carriage rolls under it.
const { PI, sin, cos, exp, min, max } = Math
const tau = PI * 2
const rad = PI / 180
const ink = 0x15123b,
  navy = 0x2a2463,
  indigo = 0x4832c7,
  sky = 0x4acaff
const pink = 0xff2777,
  red = 0xba1858,
  berry = 0x7e124e,
  gold = 0xffbd17
const orange = 0xf57912,
  honey = 0xffe554,
  ice = 0xfff6df,
  mint = 0x4dffef
const bore = 3.6
const axle = 0.58 + 0.965 // Platform height plus the loaded tire radius

// One vertex-color mesh per moving assembly. Rings, spokes, printed panels
// and little bolt heads stay part of their parent even on low settings.
function batch(root, material) {
  const parts = []
  function add(g, color) {
    const flat = g.index ? g.toNonIndexed() : g
    const p = flat.attributes.position
    flat.deleteAttribute('uv')
    const tint = new T.Color(color)
    const rgb = new Float32Array(p.count * 3)
    for (let i = 0; i < p.count; i++) tint.toArray(rgb, i * 3)
    flat.setAttribute('color', new T.BufferAttribute(rgb, 3))
    parts.push(flat)
  }
  function finish() {
    const geo = mergeGeometries(parts)
    const mesh = new T.Mesh(geo, material)
    mesh.castShadow = mesh.receiveShadow = !material.isMeshBasicMaterial
    root.add(mesh)
    return mesh
  }
  return { add, finish }
}

// Rounded inlaid metal band, in axial coordinates.
function band(z, radius, length, bevel = 0.028, segments = 44) {
  const b = min(bevel, length * 0.43)
  const pts = [
    [radius - 0.11, z],
    [radius - b, z],
    [radius - 0.27 * b, z + 0.27 * b],
    [radius, z + b],
    [radius, z + length - b],
    [radius - 0.27 * b, z + length - 0.27 * b],
    [radius - b, z + length],
    [radius - 0.11, z + length],
  ]
  return new T.LatheGeometry(
    pts.map(([x, y]) => new T.Vector2(x, y)),
    segments,
  ).rotateX(PI / 2)
}
const disk = (z, r, d, n = 38) => new T.CylinderGeometry(r, r, d, n).rotateX(PI / 2).translate(0, 0, z)
function patch(points, r) {
  // Bend a chevron or a paint stripe over the curved surface of the barrel.
  const pos = [],
    norm = []
  for (const [z, theta] of points) {
    pos.push(r(z) * sin(theta), r(z) * cos(theta), z)
    norm.push(sin(theta), cos(theta), 0)
  }
  const m = new T.BufferGeometry()
  m.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  m.setAttribute('normal', new T.Float32BufferAttribute(norm, 3))
  const faces = []
  for (let i = 2; i < points.length; i += 2) faces.push(i - 2, i - 1, i, i, i - 1, i + 1)
  m.setIndex(faces)
  return m
}
function surfaces() {
  const plastic = new T.MeshPhongMaterial({ vertexColors: true, shininess: 52, specular: 0x343049 })
  // Broad sky lobes and a narrow rim reflection sell the lacquer even where
  // the active zone is in shadow. All accents follow the moving normal.
  plastic.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
   vec3 V = normalize(vViewPosition);
   vec3 R = inverseTransformDirection(reflect(-V,normal),viewMatrix);
   float edge=pow(1.-clamp(dot(V,normal),0.,1.),3.);
   float band=smoothstep(.22,.25,R.y)*(1.-smoothstep(.34,.4,R.y));
   float glint=pow(max(0.,dot(R,normalize(vec3(.28,.77,-.55)))),28.);
   outgoingLight+=vec3(.024,.029,.072)*(band+edge*1.8)+vec3(.33,.26,.19)*glint;
   outgoingLight+=diffuseColor.rgb*.13;
   #include <opaque_fragment>`,
    )
  }
  return { plastic, neon: new T.MeshBasicMaterial({ vertexColors: true }) }
}
// Launch upgrades grow a pair of swept, pinstriped wings, then add star
// badges and a pulse ring. Build each tier once, including both sides.
function wingKit(barrel, star, { plastic, neon }) {
  const tiers = []
  for (let k = 0; k < 3; k++) {
    const pair = batch(barrel, plastic)
    for (const sign of [-1, 1]) {
      const fin = (inset, y, color) => {
        const outline = [
          [0.78, 0.44],
          [1.11, 0.51],
          [2.1, 1.12],
          [2.23, 1.27],
          [1.3, 0.98],
          [0.77, 0.84],
        ]
        const shape = new T.Shape(
          outline.map(
            ([x, z]) =>
              new T.Vector2(
                sign * (0.74 + (x - 0.74) * (1 - k * 0.175) * (1 - inset)),
                -(z + k * 0.32 + inset * (1.55 - z) * 0.5),
              ),
          ),
        )
        const feather = new T.ExtrudeGeometry(shape, {
          depth: 0.048,
          bevelThickness: 0.021,
          bevelSize: 0.021,
          bevelSegments: 2,
          curveSegments: 1,
        })
          .rotateX(-PI / 2)
          .rotateZ(sign * 0.29)
          .translate(0, y - k * 0.08, 0)
        pair.add(feather, color)
      }
      fin(0, 0.015, ink)
      fin(0.052, 0.082, [honey, pink, sky][k])
      fin(0.22, 0.148, [orange, red, indigo][k])
    }
    tiers.push(pair.finish())
  }
  const badges = batch(barrel, plastic)
  for (const side of [-1, 1]) {
    const mount = (geo) =>
      geo
        .rotateX(-1.18)
        .rotateZ(side * 0.37)
        .translate(side * 1.103, 0.45, 0.994)
    badges.add(mount(disk(0, 0.265, 0.08)), navy)
    badges.add(mount(band(0.022, 0.257, 0.065, 0.02, 24)), gold)
    badges.add(mount(star.clone().scale(0.274, 0.274, 0.19).translate(0, 0.007, 0.078)), ice)
  }
  tiers.push(badges.finish())
  const halo = batch(barrel, neon)
  for (let i = 0; i < 10; i++) {
    const angle = (i * tau) / 10
    const arc = new T.TorusGeometry(1.202, 0.028, 6, 12, tau / 10 - 0.116)
    halo.add(arc.rotateZ(angle + 0.058).translate(0, 0, 0.235), i % 2 ? mint : honey)
    halo.add(
      new T.OctahedronGeometry(0.061).scale(0.8, 1.74, 1).translate(0, 1.202, 0.235).rotateZ(angle),
      ice,
    )
  }
  tiers.push(halo.finish())
  return tiers
}

function populate(groups, parts, mats, low) {
  const collar = (z, radius, length, bevel, count) => band(z, radius, length, bevel, low ? 24 : count)
  const { barrel, cradle, wheels, hub, indicator, fuse } = groups
  const { plastic, neon } = mats
  const body = batch(barrel, plastic),
    tube = batch(barrel, neon)
  body.add(parts.barrel, indigo)
  body.add(parts.muzzle, gold)
  body.add(parts.fuse, navy)
  // Layer the rolled lip above the dark bore. The outer bands flare towards
  // the mouth. The middle stripe is the glowing chamber.
  for (const [z, r, d, c] of [
    [-0.035, 1.049, 0.069, orange],
    [-0.001, 1.069, 0.17, gold],
    [0.009, 1.074, 0.035, honey],
    [0.163, 1.037, 0.047, orange],
    [0.23, 1.026, 0.084, ink],
    [0.31, 0.958, 0.073, gold],
    [0.36, 0.925, 0.087, ink],
    [0.422, 0.895, 0.052, red],
    [0.474, 0.874, 0.09, pink],
    [0.552, 0.849, 0.033, ice],
    [0.585, 0.838, 0.05, pink],
    [0.633, 0.827, 0.048, ink],
    [1.28, 0.854, 0.075, ink],
    [1.348, 0.878, 0.072, sky],
    [1.406, 0.905, 0.082, ink],
    [1.494, 0.917, 0.092, navy],
    [1.69, 1.014, 0.056, ink],
    [1.744, 1.045, 0.111, gold],
    [1.853, 1.063, 0.048, orange],
    [1.897, 1.081, 0.06, ink],
    [1.948, 1.085, 0.027, ice],
    [2.756, 1.02, 0.063, ink],
    [2.815, 1.015, 0.074, gold],
    [2.886, 0.995, 0.073, orange],
    [2.953, 0.98, 0.055, ink],
    [3.008, 0.951, 0.078, indigo],
    [3.078, 0.918, 0.055, ink],
    [3.127, 0.891, 0.111, pink],
    [3.226, 0.863, 0.062, gold],
  ]) {
    body.add(collar(z, r, d, 0.024, 42), c)
  }
  tube.add(collar(0.198, 1.038, 0.061), mint)
  tube.add(collar(1.57, 0.985, 0.13), mint)
  // A candy-red belt, broken by navy gaps, wraps the round breech.
  const radius = (z) => Math.sqrt(1.116 ** 2 - (z - 2.26) ** 2)
  for (let j = 0; j < 8; j++) {
    const pts = []
    for (let k = 0; k <= 8; k++) {
      const z = 1.997 + k * 0.094
      const t = (j * PI) / 4 + 0.11 * (z - 2)
      pts.push([z, t + 0.36], [z, t - 0.36])
    }
    body.add(patch(pts, radius), j % 2 ? indigo : pink)
  }
  // Each chevron consists of two curved wings with a bright leading edge.
  const throat = (z) => 0.793 + (0.904 - z) ** 2 * 0.5
  for (let j = 0; j < 5; j++)
    for (let k = 0; k < 2; k++) {
      const pts = [],
        stripe = []
      for (let i = -8; i <= 8; i++) {
        const t = (j * tau) / 5 + (0.54 * i) / 8
        const z = 0.678 + k * 0.267 + 0.176 * Math.abs(i / 8)
        pts.push([z, t], [z + 0.16, t])
        stripe.push([z, t], [z + 0.034, t])
      }
      body.add(patch(pts, throat), k ? sky : ice)
      if (!low)
        body.add(
          patch(stripe, (z) => throat(z) + 0.004),
          k ? mint : honey,
        )
    }
  // Four illuminated arrows on each side pulse from
  // breech to muzzle in the same direction as the player's launch.
  const lights = batch(barrel, neon)
  for (let i = 0; i < 4; i++)
    for (const side of [-1, 1]) {
      const pts = []
      for (let j = -5; j <= 5; j++) {
        const z = 2.523 - i * 0.16 + 0.108 * Math.abs(j / 5)
        const t = (side * PI) / 4 + (0.236 * j) / 5 + 0.11 * (z - 2)
        pts.push([z, t], [z + 0.1, t])
      }
      body.add(
        patch(pts, (z) => radius(z) + 0.021),
        ink,
      )
      lights.add(
        patch(pts, (z) => radius(z) + 0.032),
        i === 3 ? honey : mint,
      )
    }
  groups.lights = lights.finish()
  // Trunnion heads and lacquered badges on either side.
  for (const side of [-1, 1]) {
    const sideplate = (g) => g.rotateY((side * PI) / 2).translate(0, 0, 2.3)
    body.add(sideplate(disk(1.082, 0.374, 0.175)), ink)
    body.add(sideplate(disk(1.173, 0.327, 0.046)), sky)
    body.add(sideplate(disk(1.205, 0.288, 0.053)), indigo)
    body.add(sideplate(parts.star.clone().scale(0.314, 0.314, 0.164).translate(0, 0, 1.244)), honey)
  }
  // Star badge surrounded by a segmented speedometer on the breech.
  body.add(disk(3.294, 0.845, 0.112), ink)
  body.add(disk(3.353, 0.607, 0.04), indigo)
  body.add(collar(3.367, 0.568, 0.043), pink)
  body.add(disk(3.398, 0.511, 0.043), berry)
  body.add(parts.star.clone().scale(0.519, 0.519, 0.373).translate(0, 0.003, 3.417), orange)
  body.add(parts.star.clone().scale(0.493, 0.493, 0.35).translate(0, 0.008, 3.464), honey)
  const lamps = batch(indicator, neon)
  const count = 24
  for (let i = 0; i < count; i++) {
    const a = -PI * 0.5 + 0.031 + (i * tau) / count
    const g = new T.RingGeometry(0.625, 0.792, 3, 1, a, tau / count - 0.061).translate(0, 0, 3.358)
    body.add(g.clone(), navy)
    lamps.add(g.translate(0, 0, 0.005), i < 14 ? mint : i < 20 ? honey : pink)
  }
  groups.dial = lamps.finish()
  if (!low) {
    for (let j = 0; j < 12; j++) {
      const t = (tau * (j + 0.5)) / 12
      body.add(disk(1.874, 0.038, 0.067, 6).translate(0.99 * sin(t), 0.99 * cos(t), 0), ice)
      body.add(disk(3.251, 0.036, 0.081, 6).translate(0.85 * sin(t), 0.85 * cos(t), 0), honey)
    }
  }
  body.finish()
  tube.finish()
  const wick = batch(fuse, neon)
  wick.add(new T.IcosahedronGeometry(0.097, 1), honey)
  for (let j = 0; j < 7; j++) {
    wick.add(
      new T.ConeGeometry(0.063, 0.253, 5)
        .translate(0, 0.143, 0)
        .rotateZ((j * tau) / 7)
        .rotateY(j * 2.4),
      j % 2 ? gold : ice,
    )
  }
  wick.finish()
  fuse.position.set(0, 1.683, 2.644)
  // Pivoting carriage, adapted from the two-part cannon and spoked wheels.
  const bed = batch(cradle, plastic)
  bed.add(parts.base, pink)
  bed.finish()
  const tire = batch(wheels, plastic)
  tire.add(parts.wheel, ink)
  tire.add(parts.spokes, sky)
  const shaft = batch(hub, plastic)
  for (const side of [-1, 1]) {
    const axis = (g) => g.rotateY((side * PI) / 2)
    tire.add(axis(collar(1.235, 0.969, 0.341, 0.073, 48)), navy)
    tire.add(axis(collar(1.52, 0.955, 0.093, 0.028)), ink)
    tire.add(axis(collar(1.56, 0.874, 0.09)), pink)
    tire.add(axis(collar(1.596, 0.775, 0.039)), ice)
    tire.add(axis(disk(1.51, 0.764, 0.077)), indigo)
    for (let j = 0; j < 10; j++) {
      const t = (j * tau) / 10
      tire.add(axis(new T.BoxGeometry(0.11, 0.503, 0.102).translate(0, 0.516, 1.562).rotateZ(t)), sky)
      if (!low) tire.add(axis(disk(1.637, 0.039, 0.038, 6).translate(0, 0.718, 0).rotateZ(t)), ice)
    }
    tire.add(axis(disk(1.6, 0.466, 0.112)), ink)
    tire.add(axis(disk(1.661, 0.409, 0.114)), orange)
    tire.add(axis(collar(1.678, 0.416, 0.16)), gold)
    tire.add(axis(disk(1.772, 0.331, 0.076)), berry)
    tire.add(axis(parts.star.clone().scale(0.372, 0.372, 0.211).translate(0, 0, 1.825)), honey)
    shaft.add(axis(disk(1.166, 0.292, 0.393)), ink)
    shaft.add(axis(disk(1.359, 0.237, 0.087)), gold)
    shaft.add(axis(disk(1.404, 0.143, 0.058, 6)), orange)
  }
  shaft.finish()
  tire.finish()
  groups.tiers = wingKit(barrel, parts.star, mats)
}

export function createCannon(scene, settings) {
  const root = new T.Group()
  root.name = 'Star-powered launcher'
  scene.add(root)
  const child = (parent = root) => {
    const g = new T.Group()
    parent.add(g)
    return g
  }
  const barrel = child(),
    wheels = child(),
    cradle = child(),
    hub = child()
  const groups = { barrel, cradle, wheels, hub, indicator: child(barrel), fuse: child(barrel) }
  const mats = surfaces()
  const abort = new AbortController()
  const { signal } = abort
  const low = settings.quality === 'low'
  const load = async () => {
    const res = await fetch(import.meta.env.BASE_URL + 'arcade/cannon/launcher.glb', { signal })
    if (!res.ok) throw new Error('Launcher ' + res.status)
    const { scene: model } = await new GLTFLoader().parseAsync(await res.arrayBuffer(), '')
    const parts = {}
    model.traverse((o) => {
      if (!o.isMesh) return
      o.material.dispose()
      parts[o.name] = o.geometry
    })
    try {
      if (!signal.aborted) populate(groups, parts, mats, low)
    } finally {
      for (const g of Object.values(parts)) g.dispose()
    }
  }
  load().catch((e) => {
    if (!signal.aborted) console.warn('Launcher', e)
  })
  const position = new T.Vector3(),
    rotation = new T.Euler(0, 0, 0, 'YXZ')
  function socket({ angle, aim, clock, phase, power }) {
    const bob = settings.reduced ? 0 : 0.051 * sin(clock * 3.5)
    const charge = phase === 'charging' && !settings.reduced ? power : 0
    rotation.set(angle * rad, -aim * rad, 0, 'YXZ')
    position.set(0, 1.6 + bob - 0.083 * charge, 0.12).applyEuler(rotation)
    position.y += bore
    return position
  }
  function update({ phase, angle, aim, run, clock, power }) {
    const firing = phase === 'flight' || phase === 'over'
    root.visible = !firing || run.z < 20
    if (!root.visible) return
    const age = firing ? run.time : 0
    const charge = phase === 'charging' ? power : 0
    const motion = settings.reduced ? 0 : 1
    const kick = motion * (firing ? sin(age * 24) * exp(-age * 9) * 0.54 : 0.081 * charge)
    const a = angle * rad,
      yaw = -aim * rad
    // Retract the telescoping barrel at higher angles so that the breech
    // clears the platform even at full recoil.
    const length = min(1.25, 2.06 / (3.3 * sin(a))) * (1 - 0.034 * charge * motion)
    const reach = length * 2.3 + kick * 0.54
    const height = bore - reach * sin(a)
    const z = reach * cos(a)
    root.rotation.y = yaw
    barrel.rotation.x = a
    barrel.position.set(0, bore - kick * sin(a), kick * cos(a))
    barrel.scale.z = length
    wheels.position.set(0, axle, z)
    wheels.rotation.x = (z - 2.45) / 0.97
    cradle.position.set(0, axle, z)
    cradle.scale.y = max(0.38, height - axle)
    hub.position.set(0, height, z)
    groups.fuse.visible = !settings.reduced && (settings.particles ?? 1) > 0
    groups.fuse.rotation.set(0, clock * 6, clock * 7.5)
    groups.fuse.scale.setScalar(0.71 + 0.13 * sin(clock * 18) + charge * 0.59)
    if (groups.tiers) {
      const level = run.levels?.launch ?? 0
      for (let i = 0; i < groups.tiers.length; i++) groups.tiers[i].visible = i < level
      groups.tiers[4].rotation.z = motion * clock * (0.94 + charge * 1.33)
      const fill = firing
        ? max(0, 1 - age * 4)
        : phase === 'charging'
          ? charge
          : 0.18 + 0.055 * motion * sin(clock * 3)
      const geometry = groups.dial.geometry
      geometry.setDrawRange(0, (Math.round(fill * 24) * geometry.attributes.position.count) / 24)
      const lights = groups.lights.geometry
      const progress =
        phase === 'ready' ? (motion ? 1 + Math.floor((clock * 4) % 4) : 2) : Math.ceil(fill * 4)
      lights.setDrawRange(0, (progress * lights.attributes.position.count) / 4)
    }
  }
  function dispose() {
    abort.abort()
    scene.remove(root)
    root.traverse((o) => o.geometry?.dispose())
    mats.plastic.dispose()
    mats.neon.dispose()
  }
  return { update, dispose, socket }
}
