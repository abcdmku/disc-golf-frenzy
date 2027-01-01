import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { terrain, fairwayX } from './courses.js'

const V = T.Vector3
const { sin, cos, PI, max, min } = Math
const tau = PI * 2
const ink = '#142f3a'
const cream = '#fff1c7'
const enamel = ['#067865', '#245847', '#9c361c', '#16569a', '#5d3593']

function station(parent, x, y, z, yaw = 0) {
  const group = new T.Group()
  group.position.set(x, y, -z)
  group.rotation.y = yaw
  parent.add(group)
  return group
}

// Bake all the joinery of each structure into two draws. UVs on posts and
// rails reuse the oak grain strip of the fence texture, along the long axis.
function workshop(group, wood) {
  const parts = [],
    planks = []
  function add(geo, tint, x, y, z, rotation, axis) {
    if (geo.index) geo = geo.toNonIndexed()
    const uv = geo.attributes.uv
    const rgb = new T.Color(tint)
    const colors = []
    for (let i = 0; i < geo.attributes.position.count; i++) {
      colors.push(rgb.r, rgb.g, rgb.b)
      if (axis) {
        const a = uv.getX(i),
          b = uv.getY(i)
        const [u, v] = axis === 'y' ? [b, a] : [a, b]
        uv.setXY(i, u * 0.97 + 0.015, 0.3 - v * 0.29)
      }
    }
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    if (rotation) geo.applyQuaternion(rotation)
    geo.translate(x, y, z)
    ;(axis ? planks : parts).push(geo)
  }
  function box(x, y, z, w, h, d, color, axis, r = 0, rx = 0, ry = 0, rz = 0) {
    const q = new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ'))
    add(r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d), color, x, y, z, q, axis)
  }
  function beam(a, b, w, d, color, grain = true) {
    const v = new V(...b).sub(new V(...a))
    const q = new T.Quaternion().setFromUnitVectors(new V(0, 1, 0), v.clone().normalize())
    const mid = v
      .clone()
      .multiplyScalar(0.5)
      .add(new V(...a))
    add(new T.BoxGeometry(w, v.length(), d), color, mid.x, mid.y, mid.z, q, grain ? 'y' : null)
  }
  function finish() {
    for (const list of [parts, planks]) {
      if (!list.length) continue
      const mat =
        list === planks ? wood : new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.81 })
      const mesh = new T.Mesh(mergeGeometries(list), mat)
      mesh.castShadow = mesh.receiveShadow = true
      group.add(mesh)
      for (const part of list) part.dispose()
    }
  }
  return { box, add, beam, finish }
}

// Map art is redrawn from the actual basket, obstacles and fairway. Both axes
// have the same scale, so the printed routes preserve angles even on doglegs.
function plaque(hole, settings) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 640
  const c = canvas.getContext('2d')
  c.lineJoin = 'round'
  c.lineCap = 'round'
  c.textAlign = 'center'
  const circle = (x, y, r, color) => {
    c.fillStyle = color
    c.beginPath()
    c.arc(x, y, r, 0, tau)
    c.fill()
  }
  const lettering = (value, x, y, size, width, fill = cream) => {
    c.font = '400 ' + size + 'px "Lilita One", Arial, sans-serif'
    c.fillStyle = fill
    c.fillText(value, x, y, width)
  }
  const color = enamel[hole.world]
  c.fillStyle = color
  c.fillRect(0, 0, 512, 640)
  c.fillStyle = '#f7ebbd'
  c.fillRect(0, 191, 512, 384)
  c.fillStyle = '#efb546'
  c.fillRect(0, 183, 512, 8)
  lettering(String((hole.index ?? 0) + 1).padStart(2, '0'), 122, 156, 175, 187)
  lettering('PAR ' + hole.par, 353, 84, 79, 215)
  const metric = settings.units === 'm'
  lettering(
    Math.round(hole.distance / (metric ? 1 : 0.3048)) + (metric ? ' M' : ' FT'),
    353,
    154,
    67,
    196,
    '#ffdb64',
  )
  c.fillStyle = ink
  c.fillRect(0, 569, 512, 71)
  lettering((hole.name || 'Disc Golf Frenzy').toUpperCase(), 256, 623, 49, 422)
  // A short practice putt only needs the area around the tee and basket.
  const mapWidth = hole.layout === 'practice' ? min(hole.width, hole.distance) : hole.width
  const scale = min(423 / mapWidth, 297 / hole.distance)
  const X = (x) => 256 + x * scale
  const Y = (z) => 532 - z * scale
  const random = (() => {
    let state = hole.seed
    return () => (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296
  })()
  c.save()
  c.beginPath()
  c.rect(0, 191, 512, 377)
  c.clip()
  const track = new Path2D()
  for (let i = 0; i <= 48; i++) {
    const z = (hole.distance * i) / 48
    track.lineTo(X(fairwayX(hole, z)), Y(z))
  }
  for (const [w, tone] of [
    [289, '#dddca0'],
    [182, '#abcc67'],
    [122, '#8abf58'],
  ]) {
    c.lineWidth = min(w, (scale * mapWidth * w) / 388)
    c.strokeStyle = tone
    c.stroke(track)
  }
  for (let i = 0; i < 36; i++) {
    const x = random() * 512,
      y = random() * 375 + 190
    const z = (532 - y) / scale
    if (Math.abs(x - X(fairwayX(hole, z))) < min(100, scale * mapWidth * 0.22)) continue
    const r = 7 + random() * 20
    circle(x + 2, y + 4, r, '#648340')
    circle(x, y, r, i % 2 ? '#90ae50' : '#6c9e57')
    circle(x - r * 0.23, y - r * 0.27, r * 0.78, i % 2 ? '#a5c456' : '#85bc64')
  }
  for (const h of hole.hazards) {
    const x = X(h.x),
      y = Y(h.z),
      r = h.r * scale
    circle(x, y, r + 3, '#fffae3')
    circle(x, y, r, { water: '#2b9fc7', sand: '#d69b41', ice: '#85d8f5', ravine: '#7b4330' }[h.type])
  }
  for (const t of hole.trees) {
    const x = X(t.x),
      y = Y(t.z),
      r = max(7, scale * t.r * 2)
    circle(x, y + 3, r, '#174f32')
    circle(x, y - 2, r, '#398849')
  }
  c.lineWidth = 8
  c.setLineDash([9, 15])
  c.strokeStyle = '#fffeec'
  c.stroke(track)
  c.fillStyle = ink
  c.fillRect(230, 519, 52, 21)
  const x = X(hole.basket.x),
    y = Y(hole.basket.z)
  circle(x, y + 12, 21, cream)
  circle(x, y + 12, 13, ink)
  c.fillStyle = ink
  c.fillRect(x - 3, y - 35, 6, 50)
  c.beginPath()
  c.moveTo(x + 2, y - 35)
  c.lineTo(x + 56, y - 20)
  c.lineTo(x + 2, y - 4)
  c.fillStyle = '#d72e1f'
  c.fill()
  c.restore()
  c.strokeStyle = '#ffebaa'
  c.lineWidth = 5
  c.strokeRect(10, 10, 492, 620)
  for (const x of [27, 485])
    for (const y of [27, 613]) {
      circle(x, y + 2, 8, '#142127')
      circle(x, y, 8, '#ffc16c')
      circle(x - 2, y - 3, 4, '#fff0ce')
    }
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function trailSign(group, hole, settings, wood, height, atlas) {
  const x = -2.55,
    z = 3.66
  const post = station(group, x, height(hole, x, z), z, 0.48)
  const { box, add, finish } = workshop(post, wood)
  box(0, 0.74, 0, 0.164, 1.77, 0.176, 0xe7c9a9, 'y', 0.012)
  box(0, 0.14, 0, 0.18, 0.28, 0.196, 0x45413b, null, 0.009)
  box(0, 0.317, 0, 0.17, 0.032, 0.185, 0xeeb54b, null, 0.004)
  box(0, 1.25, 0.15, 0.95, 1.156, 0.12, 0xe2b193, 'x', 0.032)
  box(0, 1.25, 0.214, 0.857, 1.061, 0.042, 0x251a14, null, 0.012)
  for (const y of [0.713, 1.791]) {
    box(0, y, 0.18, 0.967, 0.12, 0.153, 0xffedcc, 'x', 0.014)
    for (const side of [-1, 1])
      add(
        new T.CylinderGeometry(0.016, 0.018, 0.014, 6),
        0xb28242,
        0.433 * side,
        y,
        0.26,
        new T.Quaternion().setFromAxisAngle(new V(1, 0, 0), PI / 2),
      )
  }
  for (const side of [-1, 1]) {
    box(side * 0.45, 1.25, 0.177, 0.067, 0.965, 0.146, 0xffdfac, 'y', 0.009)
    box(side * 0.37, 0.61, 0.172, 0.084, 0.09, 0.096, 0xe5bd8e, 'y', 0.012)
  }
  box(0, 1.868, 0.16, 1.044, 0.071, 0.36, 0x49312b, null, 0.012, 0.087)
  box(0, 1.904, 0.163, 1.056, 0.025, 0.371, hole.world === 3 ? 0xfffaff : 0xb36d3a, null, 0.009, 0.087)
  finish()
  const art = plaque(hole, settings)
  const label = new T.Mesh(
    new T.PlaneGeometry(0.79, 0.962),
    new T.MeshStandardMaterial({ map: art, roughness: 0.74, emissiveMap: art, emissive: 0x999999 }),
  )
  label.position.set(0, 1.25, 0.237)
  post.add(label)
  atlas?.stamp(x, z, 0.34, 0.27, 0.88)
  atlas?.stamp(x + 0.55, z - 0.16, 0.75, 0.39, 0.54)
  return post
}

function pad(group, hole, wood, atlas) {
  const tee = station(group, hole.tee.x, hole.tee.y, hole.tee.z)
  const { box, finish } = workshop(tee, wood)
  const canvas = document.createElement('canvas')
  canvas.width = 384
  canvas.height = 512
  const c = canvas.getContext('2d')
  c.fillStyle = ['#294e47', '#283f38', '#4b3732', '#334653', '#302e52'][hole.world]
  c.fillRect(0, 0, 384, 512)
  for (let i = 1; i < 512; i += 4) {
    c.fillStyle = '#e3f2df2a'
    c.fillRect(0, i, 384, 1)
    c.fillStyle = '#11202555'
    c.fillRect(0, i + 1, 384, 1)
  }
  c.strokeStyle = '#fdf7cf88'
  c.lineWidth = 3
  c.strokeRect(11, 9, 362, 494)
  c.lineWidth = 9
  c.strokeStyle = '#ffda72'
  c.beginPath()
  c.moveTo(11, 40)
  c.lineTo(373, 40)
  c.stroke()
  for (const y of [93, 121]) {
    c.lineWidth = 7
    c.beginPath()
    c.moveTo(156, y)
    c.lineTo(192, y - 16)
    c.lineTo(228, y)
    c.stroke()
  }
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  const mat = new T.Mesh(new T.PlaneGeometry(2.34, 3.36), new T.MeshStandardMaterial({ map: tex }))
  mat.rotation.x = -PI / 2
  mat.position.set(0, 0.047, 0.66)
  mat.receiveShadow = true
  tee.add(mat)
  for (const side of [-1, 1]) {
    box(side * 1.244, -0.04, 0.66, 0.15, 0.177, 3.63, 0xffeed4, 'x', 0.013)
    box(0, -0.04, 0.66 + side * 1.748, 2.35, 0.177, 0.143, 0xffeed4, 'x', 0.013)
    for (let n = -1; n <= 1; n++)
      box(side * 1.24, 0.052, 0.66 + n * 1.6, 0.044, 0.01, 0.044, 0xcbb09b, null, 0.005)
  }
  finish()
  atlas?.stamp(0, -0.66, 1.78, 2.1, 0.5)
}

function release(group) {
  const disposable = new Set()
  group.traverse((object) => {
    if (!object.isMesh) return
    if (object.isInstancedMesh) disposable.add(object)
    disposable.add(object.geometry)
    disposable.add(object.material)
    if (object.material.map) disposable.add(object.material.map)
  })
  group.removeFromParent()
  for (const object of disposable) {
    object.image?.close?.()
    object.dispose()
  }
}

export function createLandmarks(parent, hole, settings = {}, biome, overcast, atlas, height = terrain) {
  const group = station(parent, 0, 0, 0)
  const wood = new T.MeshStandardMaterial({ color: 0x8c572f, roughness: 0.9, vertexColors: true })
  const controllers = []
  const controller = new AbortController()
  const parser = new GLTFLoader()
  async function model(name, ready) {
    const { signal } = controller
    try {
      const response = await fetch(import.meta.env.BASE_URL + 'landmarks/' + name + '.glb', { signal })
      if (!response.ok) throw new Error('HTTP ' + response.status)
      const { scene } = await parser.parseAsync(await response.arrayBuffer(), '')
      if (signal.aborted) return release(scene)
      scene.traverse((obj) => {
        if (!obj.isMesh) return
        obj.castShadow = obj.receiveShadow = true
        if (obj.material.map) obj.material.map.anisotropy = 4
      })
      scene.updateMatrixWorld()
      ready(scene)
    } catch (err) {
      if (!signal.aborted) console.warn('Landmark ' + name + ' unavailable', err)
    }
  }
  const site = (x, z) => height(hole, x, z)
  const post = trailSign(group, hole, settings, wood, height, atlas)
  pad(group, hole, wood, atlas)
  const draw = { group, hole, site, wood, model, atlas, controllers }
  railings(draw)
  if (hole.layout !== 'practice') {
    if (hole.world === 0) farm(draw)
    if (hole.world === 1) lookout(draw)
    if (hole.world === 2) sandstone(draw)
    if (hole.world === 3) tram(draw)
    if (hole.world === 4) tempest(draw)
  }
  let time = 0
  return {
    update(camera, dt = 0) {
      if (!settings.reduced) time += dt
      for (const move of controllers) move(time)
      const dx = post.position.x - camera.position.x
      const dz = post.position.z - camera.position.z
      post.visible = dx * dx + dz * dz > 1
    },
    dispose() {
      controller.abort()
      release(group)
      controllers.length = 0
    },
  }
}

function railings({ group, hole, wood, model, site, atlas }) {
  const placements = []
  function run(x, z, yaw, n) {
    for (let i = 0; i < n; i++) {
      const dx = cos(yaw) * 2.07,
        dz = sin(yaw) * 2.07
      const y0 = site(x, z),
        y1 = site(x + dx, z + dz)
      const centerX = x + dx * 0.5,
        centerZ = z + dz * 0.5
      const turn = new T.Euler(0, yaw, Math.atan2(y1 - y0, 2.07), 'YXZ')
      const m = new T.Matrix4()
        .makeRotationFromEuler(turn)
        .setPosition(centerX, (y0 + y1) * 0.5 - 0.036, -centerZ)
      placements.push(m)
      atlas?.stamp(centerX, centerZ, 1.21, 0.38, 0.34)
      x += dx
      z += dz
    }
  }
  run(3.45, 4.2, 0.38, 5)
  run(-12.65, 7.35, -0.28, 4)
  if (hole.layout !== 'practice') {
    const verge = hole.width * 0.5 + 1
    for (const side of [-1, 1]) {
      run(side * verge, hole.distance * 0.48, PI / 2, 5)
      run(side * verge, hole.distance * 0.95, PI / 2, 5)
    }
  }
  model('fence', (root) => {
    root.traverse((o) => {
      if (!o.isMesh) return
      const instance = new T.InstancedMesh(o.geometry, o.material, placements.length)
      wood.map = o.material.map
      wood.color.setHex(0xffffff)
      wood.needsUpdate = true
      instance.castShadow = instance.receiveShadow = true
      placements.forEach((m, i) => instance.setMatrixAt(i, m.clone().multiply(o.matrixWorld)))
      group.add(instance)
    })
  })
  if (hole.world < 2) {
    atlas?.stamp(4.95, 3.78, 1.24, 0.53, 0.72)
    model('bench', (root) => {
      root.rotation.y = -0.67
      root.position.set(4.95, site(4.95, 3.78) - 0.04, -3.78)
      group.add(root)
    })
  }
}

function rotor({ model, group, site, controllers, atlas }, name, x, z, yaw, size) {
  atlas?.stamp(x, z, 4 * size, 3 * size, 0.76)
  model(name, (root) => {
    root.position.set(x, site(x, z) - size * 0.27, -z)
    root.rotation.y = yaw
    root.scale.setScalar(size)
    const rotor = root.getObjectByName('Rotor')
    if (name === 'mill') {
      const { box, finish } = workshop(rotor)
      // Thin canvas panels mounted on the eight original sweep frames.
      for (let i = 0; i < 8; i++) {
        const t = 0.282 + (i * PI) / 4
        box(2.49 * sin(t), 2.49 * cos(t), 0.134, 0.417, 2.88, 0.02, 0xfff6de, null, 0, 0, 0, -t)
        box(3.64 * sin(t), 3.64 * cos(t), 0.157, 0.42, 0.24, 0.02, 0xd53817, null, 0, 0, 0, -t)
      }
      finish()
    }
    controllers.push((t) => {
      rotor.rotation.z = t * (name === 'mill' ? -0.285 : -0.79)
    })
    group.add(root)
  })
}

function farm(draw) {
  const { group, hole, model, site, atlas } = draw
  const index = hole.index || 0
  const s = index % 2 === 0 ? 1 : -1
  const z = min(hole.distance + 20, 91)
  const x = s * (z > hole.distance + 12 ? z * 0.243 : max(hole.width * 0.5 + 5, z * 0.26))
  const size = 1.63 + 0.18 * (index % 3)
  rotor(draw, 'mill', x, z, -s * 0.63, size)
  const bx = x + s * (size * 5.8)
  const bz = z - 3.2
  atlas?.stamp(bx, bz, 7, 7, 0.72)
  model('barn', (barn) => {
    barn.position.set(bx, site(bx, bz) - 0.34, -bz)
    barn.rotation.y = -s * 0.98
    barn.scale.setScalar(1.36)
    group.add(barn)
  })
}

function lookout({ group, hole, wood, site, atlas }) {
  const side = hole.index % 2 ? -1 : 1
  const x = (hole.width / 2 + 5) * side,
    z = 65
  const tower = station(group, x, site(x, z), z, 0.28)
  const { beam, box, add, finish } = workshop(tower, wood)
  const cedar = 0xf2deb4,
    bronze = 0x854928,
    green = 0x1c4742,
    sky = 0x90d0cf
  // Taper the trusses of the fire watchtower from its footings up to the deck.
  const leg = (h) => 3.3 - h * 0.08
  for (let i = 0; i < 4; i++) {
    const theta = (i * PI) / 2
    const point = (x, y, z) => [x * cos(theta) + z * sin(theta), y, z * cos(theta) - x * sin(theta)]
    beam(point(leg(-2), -2, leg(-2)), point(leg(15), 15, leg(15)), 0.43, 0.43, cedar)
    for (let h = 0; h < 15; h += 5) {
      for (const side of [-1, 1]) {
        beam(
          point(leg(h) * side, h, leg(h)),
          point(-leg(h + 5) * side, h + 5, leg(h + 5)),
          0.22,
          0.21,
          cedar,
        )
      }
      beam(point(leg(h), h, leg(h)), point(-leg(h), h, leg(h)), 0.39, 0.37, cedar)
    }
    for (const h of [15.2, 15.8, 16.4])
      beam(point(-3.55, h, 3.55), point(3.55, h, 3.55), 0.12, 0.1, cedar)
    for (let r = -3.5; r <= 3.5; r += 1.75) {
      beam(point(r, 15, 3.5), point(r, 16.45, 3.5), 0.1, 0.11, cedar)
      const rib = point(r * 0.68, 17.8, 2.41)
      box(...rib, 0.14, 2, 0.14, cream)
    }
  }
  box(0, 14.96, 0, 7.32, 0.4, 7.32, cedar, 'x')
  box(0, 15.98, 0, 4.9, 1.87, 4.9, bronze)
  box(0, 17.88, 0, 4.75, 2, 4.75, sky)
  box(0, 18.79, 0, 6.28, 0.28, 6.28, cream)
  const roof = new T.ConeGeometry(4.74, 2.3, 4).rotateY(PI / 4)
  add(roof, green, 0, 20, 0)
  box(0, 22, 0, 0.13, 3.6, 0.13, bronze)
  box(0.7, 23.2, 0, 1.31, 0.72, 0.07, 0xed5025)
  finish()
  atlas?.stamp(x, z, 5, 5, 0.6)
}

function sandstone(draw) {
  const { group, hole, site } = draw
  const s = hole.index % 2 ? 1 : -1
  const z = min(75, hole.distance + 18)
  const x = s * max(hole.width * 0.5 + 18, z * 0.48)
  const mesa = station(group, x, site(x, z) - 3, z, -s * 0.47)
  const vertices = [],
    uv = [],
    faces = [],
    colors = []
  const steps = 62,
    slices = 32
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * PI
    const shoulder = 1 - Math.sin(a)
    const dx = cos(a) * 14,
      dy = sin(a) * 21
    const radius = 2.72 + shoulder ** 1.4 * 6 + sin(a * 8) * 0.54
    for (let j = 0; j <= slices; j++) {
      const t = (tau * j) / slices
      const layers = 0.13 * cos(dy * 2) + 0.25 * cos(dy * 0.86) + 0.25 * sin(t * 6 + a * 7)
      const r = radius * (1 + 0.09 * sin(t * 4) - 0.07 * cos(t * 3) + 0.047 * sin(t * 2 + dy)) + layers
      const y = dy + r * cos(t) * sin(a)
      vertices.push(dx + cos(a) * r * cos(t), y - 1.1, 1.34 * r * sin(t) + cos(7 * a))
      uv.push(i / steps, j / slices)
      const band = cos(y * 0.92) + sin(y * 3.4) * 0.25
      const color = new T.Color(band < -0.4 ? 0xcf6543 : band > 0.86 ? 0xffb461 : 0xf38748)
      color.multiplyScalar((0.83 + 0.17 * cos(t)) * (1 + 0.074 * sin(t * 6 + dy)))
      colors.push(color.r, color.g, color.b)
      if (i && j) {
        const b = i * (slices + 1) + j
        faces.push(b - slices - 2, b - slices - 1, b, b - slices - 2, b, b - 1)
      }
    }
  }
  const geo = new T.BufferGeometry()
  for (const [name, array, size] of [
    ['position', vertices, 3],
    ['color', colors, 3],
    ['uv', uv, 2],
  ])
    geo.setAttribute(name, new T.Float32BufferAttribute(array, size))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  const arc = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 1 }),
  )
  arc.castShadow = arc.receiveShadow = true
  mesa.add(arc)
  rotor(draw, 'windpump', -s * (hole.width * 0.5 + 5), max(50, hole.distance * 0.5), s * 0.51, 1.32)
}

function tram({ group, site, controllers }) {
  const z = 74
  const width = 42
  const peak = max(site(-width, z) + 23, site(width, z) + 23, site(0, z) + 28)
  const line = station(group, 0, peak, z)
  const { beam, box, finish } = workshop(line)
  for (const side of [-1, 1]) {
    const x = side * width
    const height = peak - site(x, z) + 2
    box(x, -height / 2, 0, 1.4, height, 1.4, 0x496075)
    box(x, -0.45, 0, 1.24, 1.25, 6.1, 0x31435b)
    box(x, 0.32, 0, 1.3, 0.42, 6.2, 0xf3fcff)
  }
  const sag = (t) => 5.1 * (t * t - 1)
  for (const sign of [-1, 1]) {
    const depth = sign * 1.84
    for (let j = -24; j < 24; j++) {
      const a = j / 24,
        b = (j + 1) / 24
      beam([a * width, sag(a), depth], [b * width, sag(b), depth], 0.102, 0.1, 0x263547, false)
    }
    const cabin = station(line, 0, 0, -depth)
    const body = workshop(cabin)
    body.box(0, -1, 0, 0.15, 2, 0.15, 0x263547)
    body.box(0, 0, 0, 1.4, 0.38, 0.56, 0x263547)
    body.box(0, -3.51, 0, 3.42, 3.31, 2.73, 0xbe2e1a, null, 0.6)
    body.box(0, -3.21, 0, 3.565, 1.63, 2.84, 0x183c55, null, 0.23)
    body.box(0, -2.01, 0, 3.6, 0.42, 2.8, 0xedf7ff, null, 0.16)
    for (const n of [-1, 0, 1]) body.box(1.41 * n, -3.19, 0, 0.12, 2, 2.9, 0xee503a)
    body.finish()
    controllers.push((t) => {
      const v = (((t * 0.05 + 1.44 + sign * 0.29) % 2) - 1) * sign
      cabin.position.set(v * width, sag(v), depth)
      cabin.rotation.z = sin(t * 1.35 + sign) * 0.029
      const scale = min(1, (1 - Math.abs(v)) * 9)
      cabin.scale.setScalar(scale)
    })
  }
  finish()
}

function tempest({ group, hole, model, site, controllers }) {
  const z = 89
  const s = hole.index % 2 ? -1 : 1
  const x = (hole.width / 2 + 11) * s
  const crown = station(group, x, site(x, z) + 18, z, -s * 0.36)
  const { add, finish } = workshop(crown)
  for (const [r, tint] of [
    [9, 0x895673],
    [9.6, 0x5deaff],
    [10.1, 0x562042],
  ]) {
    add(new T.TorusGeometry(r, r === 9 ? 0.34 : 0.12, 8, 80), tint, 0, 0, 0)
  }
  finish()
  const glow = new T.MeshStandardMaterial({
    color: 0x9970ee,
    emissive: 0xe563ff,
    roughness: 0.14,
    metalness: 0.35,
    flatShading: true,
  })
  const loops = []
  for (const radius of [7.2, 7.84]) {
    const ring = new T.Mesh(new T.TorusGeometry(radius, 0.19, 12, 64), glow)
    loops.push(ring)
    crown.add(ring)
  }
  controllers.push((t) => {
    loops[0].rotation.set(0.51, 0.55 + t * 0.26, 0)
    loops[1].rotation.set(t * 0.23, 1.36, 0)
  })
  model('shard', (root) => {
    root.traverse((o) => {
      if (!o.isMesh) return
      const shard = new T.InstancedMesh(o.geometry, o.material, 13)
      // Carry the sunset through the cut faces of the original blue gem.
      const { position, normal } = o.geometry.attributes
      const colors = []
      const shade = new T.Color(0x5e23c1)
      const sunlit = new T.Color(0x8affec)
      const edge = new T.Color(0xfe9eff)
      for (let i = 0; i < position.count; i++) {
        const t = 0.5 + position.getY(i) * 0.42 - normal.getX(i) * 0.42
        const color = shade.clone().lerp(sunlit, min(1, max(0, t)))
        color.lerp(edge, max(0, -normal.getY(i)) * 0.85)
        colors.push(color.r, color.g, color.b)
      }
      o.geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
      o.material.vertexColors = true
      o.material.color.setHex(0xffffff)
      o.material.emissive.setHex(0x190e51)
      o.material.roughness = 0.28
      o.material.fog = false
      const m = new T.Matrix4()
      for (let i = 0; i < 12; i++) {
        const a = (i * PI) / 6
        const r = i % 3 === 0 ? 1.75 : 1.12
        m.makeScale(r, r, r)
          .premultiply(new T.Matrix4().makeRotationZ(-a))
          .setPosition(sin(a) * 9.6, cos(a) * 9.6, 0)
          .multiply(o.matrixWorld)
        shard.setMatrixAt(i, m)
      }
      shard.setMatrixAt(12, m.makeScale(3.8, 6.1, 3.8).multiply(o.matrixWorld))
      crown.add(shard)
      controllers.push((t) => {
        shard.rotation.z = 0.1 * sin(0.18 * t)
      })
    })
  })
}
