import * as T from 'three'
import { makeDisc } from './discmodel.js'
import shark from './arcade-shark.json' with { type: 'json' }

const { PI, sin, cos } = Math
const TAU = PI * 2
const ink = 0x181339
const snow = 0xfffaff
const mint = 0x4bffd5
const gold = 0xffc522
const ring = (r, w, n = 48, arc = TAU) => new T.TorusGeometry(r, w, 8, n, arc).rotateX(-PI / 2)
const ball = (x, y = x, z = x, n = 12) =>
  new T.SphereGeometry(1, n, Math.max(6, (n * 0.6) | 0)).scale(x, y, z)
const pipe = (r, points, n = 14) =>
  new T.TubeGeometry(new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p))), n, r, 7, false)
function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}

// Consolidate each rigid assembly into one draw call. A vertex palette also
// allows toasted edges, contact shading and gradients without texture loads.
class Batch {
  coords = []
  normals = []
  colors = []
  indices = []
  add(geo, color, x = 0, y = 0, z = 0) {
    const a = geo.attributes
    if (!a.normal) geo.computeVertexNormals()
    const base = this.coords.length / 3
    const tint = new T.Color(typeof color === 'function' ? 0xffffff : color)
    for (let i = 0; i < a.position.count; i++) {
      const u = a.position.getX(i),
        v = a.position.getY(i),
        w = a.position.getZ(i)
      this.coords.push(x + u, y + v, z + w)
      this.normals.push(a.normal.getX(i), a.normal.getY(i), a.normal.getZ(i))
      if (typeof color === 'function') color(tint, u, v, w)
      this.colors.push(tint.r, tint.g, tint.b)
    }
    if (geo.index) for (const i of geo.index.array) this.indices.push(base + i)
    else for (let i = 0; i < a.position.count; i++) this.indices.push(base + i)
    geo.dispose()
  }
  mesh(parent, lit = true) {
    const geo = new T.BufferGeometry()
    for (const [name, a] of [
      ['position', this.coords],
      ['normal', this.normals],
      ['color', this.colors],
    ])
      geo.setAttribute(name, new T.Float32BufferAttribute(a, 3))
    geo.setIndex(this.indices)
    const mat = lit
      ? new T.MeshPhongMaterial({ vertexColors: true, shininess: 42, specular: 0x6a5663 })
      : new T.MeshBasicMaterial({ vertexColors: true })
    if (lit)
      mat.onBeforeCompile = (s) => {
        s.fragmentShader = s.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        float rim=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);
        outgoingLight+=diffuseColor.rgb*.105;
        outgoingLight=mix(outgoingLight,vec3(.014,.006,.047),.71*rim);
        #include <opaque_fragment>`,
        )
      }
    const m = new T.Mesh(geo, mat)
    m.castShadow = lit
    parent.add(m)
    return m
  }
}

function stock(root, disc, settings) {
  const { model, update, style } = makeDisc(disc)
  model.scale.set(0.72, 1.08, 0.72)
  root.add(model)
  const rim = new Batch()
  rim.add(ring(0.706, 0.02, 84), ink)
  rim.add(ring(0.709, 0.012, 84), style.glow, 0, 0.028)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4
    rim.add(ring(0.726, 0.015, 9, 0.36).rotateY(a), i % 2 ? style.accent : snow)
  }
  const band = rim.mesh(root, false)
  const ref = { done: false, spinRate: 0 }
  return (frame, t, spin, speed) => {
    ref.spinRate = speed
    model.rotation.y = spin
    band.rotation.y = -spin * 0.6 + t * 0.34
    update(ref, 'backhand', settings, frame.dt)
  }
}

function randomCandy() {
  let v = 3109
  return () => (v = (Math.imul(1664525, v) + 1013904223) >>> 0) / 4294967296
}

// The glaze has scalloped edges of different lengths inside and out.
// Its open sides curl back into the pastry.
function donut(root) {
  const pastry = new Batch()
  const roll = 0.493,
    bead = 0.276,
    n = 108
  const toast = new T.Color(0xc45110),
    pale = new T.Color(0xffce62)
  pastry.add(new T.TorusGeometry(roll, bead, 24, n).rotateX(-PI / 2).scale(1, 0.86, 1), (c, x, y, z) =>
    c.copy(pale).lerp(toast, 0.26 + 0.6 * Math.abs(sin(y * 9 + 0.05 * sin(x * 17 + z * 11)))),
  )
  const rand = randomCandy()
  const starts = Array.from({ length: 17 }, () => rand() * 0.73 + 0.31)
  const point = (a, b, r) => [
    (roll + r * cos(b)) * sin(a),
    r * 0.86 * sin(b),
    (roll + r * cos(b)) * cos(a),
  ]
  const glaze = new T.BufferGeometry()
  const coords = [],
    indices = [],
    columns = 19
  for (let i = 0; i <= n; i++) {
    const a = (i * TAU) / n
    const drip = starts[Math.round((i * 17) / n) % 17] * (0.5 + 0.5 * cos(a * 17)) ** 1.45
    for (let j = 0; j < columns; j++) {
      const u = T.MathUtils.clamp((j - 1) / (columns - 3), 0, 1)
      const b = T.MathUtils.lerp(0.08 + 0.09 * sin(a * 7) - drip, PI + 0.18 * cos(9 * a), u)
      const edge = j === 0 || j === columns - 1
      coords.push(...point(a, b, edge ? 0.265 : 0.302 + 0.008 * sin(8 * a + 3 * b)))
      const k = i * columns + j
      if (i && j) indices.push(k - columns - 1, k - 1, k, k - columns - 1, k, k - columns)
    }
  }
  glaze.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
  glaze.setIndex(indices)
  const jam = new T.Color(0xd30960),
    icing = new T.Color(0xff91c9)
  pastry.add(glaze, (c, x, y, z) => c.copy(jam).lerp(icing, T.MathUtils.smoothstep(y, -0.14, 0.27)))
  const sprinkles = [snow, 0xffea3d, 0x5bfff5, 0x7622b4, 0x65f027, 0xfe1658]
  for (let i = 0; i < 57; i++) {
    const a = ((i + rand() * 0.8) * TAU) / 57
    const b = 0.42 + ((i % 3) + rand() * 0.76) * 0.73
    const sprinkle = new T.CapsuleGeometry(0.021, 0.073, 3, 7)
      .rotateZ(rand() * PI)
      .rotateX(-b)
      .rotateY(a)
    pastry.add(sprinkle, sprinkles[i % sprinkles.length], ...point(a, b, 0.318))
  }
  const body = pastry.mesh(root)
  return (frame, t, spin) => {
    body.rotation.y = spin * 0.57
    body.scale.y = 1 + 0.04 * sin(4 * t)
  }
}

function pizza(root) {
  const food = new Batch()
  // Point forward; rounded concentric crust, tomato and cheese layers.
  const length = 1.48,
    half = 0.532
  function wedge(size, y, h, bevel, color) {
    const outline = new T.Shape()
    outline.moveTo(0, 0)
    outline.lineTo(size * sin(half), size * cos(half))
    outline.absarc(0, 0, size, PI / 2 - half, PI / 2 + half)
    outline.closePath()
    food.add(
      new T.ExtrudeGeometry(outline, {
        depth: h,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelSegments: 3,
        curveSegments: 16,
      })
        .rotateX(-PI / 2)
        .rotateY(PI),
      color,
      0,
      y,
      -0.894,
    )
  }
  wedge(length, -0.073, 0.091, 0.045, 0xe57419)
  wedge(length - 0.035, 0.044, 0.025, 0.022, 0xdf3012)
  wedge(length - 0.08, 0.073, 0.02, 0.024, 0xffc035)
  const cheese = new Batch()
  const rand = randomCandy()
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const r = 0.22 + i * 0.231 + rand() * 0.12
      const x = side * (r * sin(half) + 0.014),
        z = -0.894 + r * cos(half) - 0.015,
        depth = 0.063 + 0.13 * rand()
      cheese.add(ball(0.065, depth, 0.096).rotateY(side * half), 0xffbd18, x, 0.082 - depth * 0.78, z)
      cheese.add(ball(0.041, 0.057, 0.058), 0xffb104, x, 0.09 - depth * 1.7, z)
    }
  }
  const sauce = new T.Color(0xf7340c),
    red = new T.Color(0x9f130b)
  for (const [x, z, size] of [
    [0, -0.578, 0.11],
    [-0.121, -0.275, 0.135],
    [0.13, -0.15, 0.107],
    [-0.313, 0.015, 0.125],
    [0.39, 0.088, 0.13],
    [0.071, 0.203, 0.151],
    [-0.219, 0.261, 0.12],
  ]) {
    food.add(
      ball(size, 0.035, size),
      (c, x, y) => c.copy(red).lerp(sauce, T.MathUtils.smoothstep(y, 0, 0.026)),
      x,
      0.108,
      z,
    )
    for (let i = 0; i < 5; i++) {
      const a = (TAU * i) / 5
      food.add(
        ball(0.015, 0.009, 0.011, 6),
        0xff8651,
        x + cos(a) * size * 0.58,
        0.136,
        z + sin(a) * size * 0.58,
      )
    }
  }
  for (const [x, z] of [
    [0, -0.403],
    [-0.069, -0.069],
    [0.264, 0.28],
    [-0.436, 0.181],
    [0.257, -0.032],
    [-0.049, 0.346],
  ]) {
    food.add(ball(0.045, 0.021, 0.089).rotateY(x * 9 + 1), 0x439c30, x, 0.14, z)
    food.add(ball(0.032, 0.014, 0.066).rotateY(x * 9 - 0.3), 0x94cb32, x + 0.058, 0.145, z)
  }
  const toasted = new T.Color(0xad4612),
    crust = new T.Color(0xffba39)
  food.add(
    ring(1.428, 0.126, 46, 2 * half).rotateY(-PI / 2 - half),
    (c, x, y, z) =>
      c
        .copy(toasted)
        .lerp(crust, 0.14 + 0.69 * T.MathUtils.smoothstep(y, -0.12, 0.12) + 0.16 * sin(23 * x)),
    0,
    0.064,
    -0.894,
  )
  for (const side of [-1, 1])
    food.add(
      ball(0.124, 0.126, 0.126),
      0xeb8a1d,
      side * 1.428 * sin(half),
      0.064,
      -0.894 + 1.428 * cos(half),
    )
  const pan = group(root)
  food.mesh(pan)
  const drip = cheese.mesh(pan)
  return (frame, t, spin) => {
    pan.rotation.y = spin * 0.56
    drip.scale.y = 1 + 0.11 * sin(t * 6)
  }
}
function ufo(root) {
  const hull = new Batch(),
    lamps = new Batch()
  const base = group(root)
  hull.add(ball(0.725, 0.197, 0.725, 40), 0x41278a)
  hull.add(ring(0.64, 0.097), ink, 0, -0.04)
  hull.add(ring(0.573, 0.105), 0x684dff, 0, 0.024)
  hull.add(ring(0.49, 0.056), 0x55f5cf, 0, 0.133)
  hull.add(ring(0.409, 0.068), ink, 0, 0.152)
  hull.add(ball(0.36, 0.18, 0.36, 24), ink, 0, -0.083)
  lamps.add(ring(0.745, 0.028), mint, 0, -0.052)
  lamps.add(ring(0.336, 0.032), 0xff60d3, 0, -0.158)
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12,
      x = sin(a) * 0.647,
      z = cos(a) * 0.647
    hull.add(ball(0.09, 0.055, 0.09), ink, x, 0.09, z)
    lamps.add(ball(0.069, 0.05, 0.069), [0xff4a8a, 0xffe138, mint][i % 3], x, 0.112, z)
  }
  hull.mesh(base)
  lamps.mesh(base, false)
  // The pilot faces the chase camera with a little wave and a bouncy aerial.
  const lime = 0x93ee39
  const head = group(root, 0, 0.402, 0)
  const pilot = new Batch()
  pilot.add(ball(0.257, 0.196, 0.202, 28), lime)
  pilot.add(ball(0.137, 0.119, 0.109), 0x21bb65, 0, -0.183)
  for (const s of [-1, 1]) {
    pilot.add(
      ball(0.059, 0.078, 0.033, 16)
        .rotateZ(-s * 0.39)
        .rotateY(s * 0.4),
      ink,
      s * 0.108,
      0.012,
      0.176,
    )
    pilot.add(ball(0.017), snow, s * 0.117 - 0.009, 0.037, 0.208)
    pilot.add(ball(0.039, 0.016, 0.014).rotateY(s * 0.56), 0xff7a96, s * 0.159, -0.063, 0.141)
    pilot.add(
      pipe(0.012, [
        [s * 0.055, 0.16, 0],
        [s * 0.083, 0.212, 0],
        [s * 0.129, 0.244, 0],
      ]),
      0x47b649,
    )
    pilot.add(ball(0.035), gold, s * 0.129, 0.244, 0)
  }
  pilot.add(
    pipe(0.009, [
      [-0.037, -0.042, 0.198],
      [0, -0.063, 0.194],
      [0.037, -0.042, 0.198],
    ]),
    ink,
  )
  pilot.mesh(head)
  const wave = group(root, 0.18, 0.227, 0.168)
  const paw = new Batch()
  paw.add(ball(0.057, 0.069, 0.035), lime, 0, 0.063)
  for (let i = -1; i < 2; i++)
    paw.add(ball(0.016, 0.047, 0.017).rotateZ(-i * 0.45), lime, i * 0.043, 0.129)
  paw.mesh(wave)
  const dome = new T.Mesh(
    new T.SphereGeometry(0.432, 40, 22, 0, TAU, 0, PI * 0.5).scale(1, 1.26, 1),
    new T.MeshPhongMaterial({
      color: 0x61efff,
      transparent: true,
      opacity: 0.18,
      shininess: 44,
      specular: 0xffffff,
      depthWrite: false,
    }),
  )
  dome.position.y = 0.184
  root.add(dome)
  const shine = new Batch()
  shine.add(
    pipe(0.016, [
      [-0.384, 0.379, 0.133],
      [-0.336, 0.472, 0.144],
      [-0.265, 0.567, 0.137],
    ]),
    snow,
  )
  shine.add(ball(0.021), snow, -0.223, 0.605, 0.136)
  shine.mesh(root, false)
  return (frame, t, spin) => {
    head.rotation.y = 0.23 * sin(2.6 * t)
    base.rotation.y = spin * 0.46 + t * 0.7
    wave.rotation.z = -0.48 - 0.53 * sin(t * 9)
    head.position.y = 0.405 + 0.02 * sin(t * 4)
  }
}

function airShark(root) {
  // Rest mesh from Quaternius' CC0 Fish Pack, split along its belly seam.
  // Squash the snout and broaden the head to fit the rocket harness.
  const verts = new Float32Array(shark.vertices)
  for (let i = 0; i < verts.length; i += 3) {
    const w = 1 + 0.44 * T.MathUtils.smoothstep(-verts[i + 2], 0, 0.77)
    verts[i] *= w
    verts[i + 1] = verts[i + 1] * w + 0.08
  }
  const fins = group(root)
  const parts = []
  const blue = new T.Color(0x2675d9),
    back = new T.Color(0x51c3ff)
  for (const indices of [shark.back, shark.belly]) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.BufferAttribute(verts.slice(), 3))
    geo.setIndex(indices)
    const body = new Batch()
    body.add(
      geo,
      indices === shark.back
        ? (c, x, y, z) => c.copy(blue).lerp(back, T.MathUtils.smoothstep(y, -0.17, 0.22))
        : snow,
    )
    const mesh = body.mesh(fins)
    parts.push(mesh.geometry.attributes.position)
    mesh.frustumCulled = false
  }
  const pack = new Batch(),
    exhaust = new Batch()
  // Sample the tapered snout, so each tooth sits on the surface of the
  // coloured mesh instead of floating in front of the face.
  const probe = new T.Ray(),
    point = new T.Vector3(),
    tri = new T.Triangle()
  function face(a) {
    const nx = sin(a),
      nz = -cos(a),
      y = -0.067 - 0.032 * sin(a * 2) ** 2
    probe.origin.set(nx, y, nz - 0.627)
    probe.direction.set(-nx, 0, -nz)
    let nearest = 1
    for (const indices of [shark.back, shark.belly]) {
      for (let i = 0; i < indices.length; i += 3) {
        tri.a.fromArray(verts, indices[i] * 3)
        tri.b.fromArray(verts, indices[i + 1] * 3)
        tri.c.fromArray(verts, indices[i + 2] * 3)
        if (probe.intersectTriangle(tri.a, tri.b, tri.c, false, point))
          nearest = Math.min(nearest, point.distanceTo(probe.origin))
      }
    }
    return probe.at(nearest - 0.007, point)
  }
  const smile = Array.from({ length: 23 }, (_, i) => face((i - 11) * 0.128).toArray())
  pack.add(pipe(0.045, smile, 36), ink)
  for (let j = -6; j <= 6; j++) {
    const a = j * 0.212
    const [x, y, z] = face(a).toArray()
    pack.add(
      new T.ConeGeometry(0.026, 0.058, 6).rotateX(PI),
      snow,
      x + 0.046 * sin(a),
      y + 0.006,
      z - 0.046 * cos(a),
    )
  }
  for (const s of [-1, 1]) {
    // Large curious eyes, gills and a sawtooth grin.
    pack.add(ball(0.077, 0.106, 0.094, 20), snow, 0.226 * s, 0.09, -0.713)
    pack.add(ball(0.067, 0.079, 0.062, 20), ink, 0.25 * s, 0.099, -0.753)
    pack.add(ball(0.023), snow, 0.285 * s, 0.13, -0.79)
    for (let i = 0; i < 3; i++)
      pack.add(
        ball(0.013, 0.052 - i * 0.008, 0.016).rotateX(0.3),
        0x153672,
        s * (0.3 - 0.004 * i),
        0.036,
        -0.467 + 0.048 * i,
      )
    const x = s * 0.443
    pack.add(ball(0.214, 0.08, 0.19), ink, s * 0.3, 0.045, 0.014)
    const brace = [
      [0, 0.264, -0.195],
      [s * 0.118, 0.246, -0.194],
      [s * 0.248, 0.158, -0.194],
      [s * 0.347, 0.115, -0.194],
    ]
    pack.add(pipe(0.049, brace), ink)
    pack.add(
      pipe(
        0.017,
        brace.map(([x, y, z]) => [x, y + 0.043, z]),
      ),
      gold,
    )
    pack.add(new T.CylinderGeometry(0.131, 0.14, 0.69, 22).rotateX(PI / 2), 0xee1955, x, 0.11)
    pack.add(ball(0.144, 0.144, 0.223, 18), 0xfb2847, x, 0.11, -0.336)
    for (const z of [-0.139, -0.031]) {
      pack.add(
        pipe(
          0.021,
          [
            [x - 0.097, 0.205, z + 0.07],
            [x, 0.247, z],
            [x + 0.097, 0.205, z + 0.07],
          ],
          7,
        ),
        snow,
      )
    }
    pack.add(new T.CylinderGeometry(0.137, 0.137, 0.07, 22).rotateX(PI / 2), snow, x, 0.11, 0.224)
    for (const z of [-0.284, 0.146, 0.302]) {
      pack.add(ring(0.136, 0.023, 28).rotateX(PI / 2), ink, x, 0.11, z)
      pack.add(ring(0.139, 0.012, 28).rotateX(PI / 2), gold, x, 0.11, z + 0.012)
    }
    pack.add(new T.CylinderGeometry(0.117, 0.139, 0.148, 20).rotateX(PI / 2), 0x422c78, x, 0.11, 0.38)
    pack.add(ring(0.112, 0.029, 28).rotateX(PI / 2), ink, x, 0.11, 0.459)
    pack.add(ring(0.09, 0.013, 28).rotateX(PI / 2), 0xff6523, x, 0.11, 0.476)
    exhaust.add(new T.ConeGeometry(0.094, 0.41, 16).rotateX(PI / 2), gold, x, 0, 0.204)
    exhaust.add(new T.ConeGeometry(0.062, 0.47, 16).rotateX(PI / 2), snow, x, 0, 0.234)
  }
  pack.mesh(fins)
  const fire = exhaust.mesh(fins, false)
  fire.position.set(0, 0.11, 0.465)
  return (frame, t, spin, speed) => {
    const tail = t * 5 + spin * 0.28
    for (const attr of parts) {
      for (let i = 0; i < attr.count; i++) {
        const z = verts[3 * i + 2]
        if (z < 0.18) continue
        attr.setX(i, verts[3 * i] + 0.34 * (z - 0.18) ** 2 * sin(tail - 2 * z))
      }
      attr.needsUpdate = true
    }
    fire.scale.z = (0.32 + speed * 0.041) * (1 + 0.13 * sin(22 * t))
    fins.rotation.z = 0.03 * sin(tail)
  }
}

// A thin ink keyline helps the rider stand out against bright hoops and glowing
// pickups. Reuse the animated geometry and render the shell before its paint.
function outline(group) {
  const strokes = []
  const mat = new T.MeshBasicMaterial({ color: ink, side: T.BackSide, depthWrite: false })
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace(
      '#include <project_vertex>',
      `
     #include <project_vertex>
     vec2 n = (normalMatrix * normal).xy;
     gl_Position.xy += .025 * n / max(length(n), .05) * vec2(projectionMatrix[0][0],projectionMatrix[1][1]);`,
    )
  }
  group.traverse((m) => {
    if (!m.isMesh || !m.castShadow || m.material.transparent) return
    const shell = new T.Mesh(m.geometry, mat)
    shell.renderOrder = -1
    shell.frustumCulled = false
    strokes.push([m, shell])
  })
  if (!strokes.length) mat.dispose()
  for (const [m, shell] of strokes) m.add(shell)
}

function clear(group) {
  const resources = new Set()
  group.traverse((obj) => {
    if (obj.geometry) resources.add(obj.geometry)
    if (obj.material) {
      resources.add(obj.material)
      if (obj.material.map) resources.add(obj.material.map)
    }
  })
  for (const resource of resources) resource.dispose()
  group.clear()
}

const styles = { donut, pizza, ufo, shark: airShark }
export function createRider(scene, settings) {
  const model = group(scene)
  let skin,
    anim,
    source,
    spin = 0,
    current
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
  function update(frame) {
    const { run, phase, dt = 1 / 60, clock = 0 } = frame
    const id = Object.hasOwn(styles, frame.skin) ? frame.skin : 'stock'
    const disc = run.disc?.id ? run.disc : fallback
    if (
      skin !== id ||
      (id === 'stock' &&
        source !== disc &&
        (source.id !== disc.id || source.design !== disc.design || source.level !== disc.level))
    ) {
      clear(model)
      anim = id === 'stock' ? stock(model, disc, settings) : styles[id](model)
      if (settings.quality !== 'low') outline(model)
      skin = id
      source = disc
      spin = 0
    }
    if (run !== current) {
      spin = 0
      current = run
    }
    const active = phase === 'flight',
      charging = phase === 'charging'
    const reduced = settings.reduced
    const speed = reduced
      ? 0
      : active
        ? 6 + Math.abs(run.vz) * 0.22 + (run.boosting ? 4 : 0)
        : charging
          ? 2 * frame.power
          : 0
    spin = (spin + dt * speed) % (200 * PI)
    anim(frame, reduced ? 0 : clock, spin, speed)
  }
  return {
    model,
    update,
    dispose() {
      clear(model)
      model.removeFromParent()
    },
  }
}
