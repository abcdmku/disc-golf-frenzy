import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const { PI, sin, cos } = Math
const tau = PI * 2
const white = 0xfff7dd,
  blue = 0x344196,
  pink = 0xff3b83,
  gold = 0xffbc21,
  mint = 0x32ffc1
const accents = [pink, gold, mint, 0x8562ff, 0xff6046, 0x54dbff]

// Each attraction is one indexed, vertex-coloured prop, batched over the
// currently visible section of the run. Local +Z faces the approaching disc.
function sculpture(make) {
  const positions = [],
    normals = [],
    colors = [],
    indices = []
  const unit = new T.Object3D()
  const p = new T.Vector3(),
    n = new T.Vector3(),
    color = new T.Color()
  const normal = new T.Matrix3()
  const up = new T.Vector3(0, 1, 0)
  const box = new T.BoxGeometry()
  const ball = new T.SphereGeometry(1, 10, 6)
  const bead = new T.SphereGeometry(1, 7, 4)
  function part(g, tint, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    unit.position.set(x, y, z)
    unit.scale.set(sx, sy, sz)
    if (rx?.isQuaternion) unit.quaternion.copy(rx)
    else unit.rotation.set(rx, ry, rz, 'YXZ')
    unit.updateMatrix()
    normal.getNormalMatrix(unit.matrix)
    const start = positions.length / 3
    const a = g.attributes
    color.set(tint)
    for (let i = 0; i < a.position.count; i++) {
      p.fromBufferAttribute(a.position, i).applyMatrix4(unit.matrix)
      n.fromBufferAttribute(a.normal, i).applyNormalMatrix(normal)
      positions.push(p.x, p.y, p.z)
      normals.push(n.x, n.y, n.z)
      colors.push(color.r, color.g, color.b)
    }
    for (let i = 0; i < (g.index?.count ?? a.position.count); i++)
      indices.push(start + (g.index?.getX(i) ?? i))
  }
  const cube = (...v) => part(box, ...v)
  const orb = (c, x, y, z, w, h = w, d = w) => part(w < 1.1 ? bead : ball, c, x, y, z, w, h, d)
  const peg = (c, x, y, z, r, h, top = r, sides = 10, rx = 0, ry = 0, rz = 0) =>
    part(new T.CylinderGeometry(top, r, h, sides), c, x, y, z, 1, 1, 1, rx, ry, rz)
  const ring = (c, x, y, z, r, w, rx = 0, ry = 0, rz = 0, sides = 32) =>
    part(new T.TorusGeometry(r, w, 6, sides), c, x, y, z, 1, 1, 1, rx, ry, rz)
  function beam(c, x, y, z, a, b, d, width) {
    const v = new T.Vector3(a - x, b - y, d - z)
    const length = v.length()
    const q = new T.Quaternion().setFromUnitVectors(up, v.normalize())
    part(box, c, (x + a) / 2, (y + b) / 2, (z + d) / 2, width, length, width, q)
  }
  make({ part, cube, orb, peg, ring, beam })
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setIndex(indices)
  return g
}

// World-anchored glitter, whitecaps and reflected streaks stay stationary
// under a moving camera. The sugar and cosmic zones tint the same sea.
function lagoon() {
  const g = new T.PlaneGeometry(460, 288).rotateX(-PI / 2)
  const uniforms = T.UniformsUtils.clone(T.UniformsLib.fog)
  uniforms.district = { value: 0 }
  uniforms.seconds = { value: 0 }
  const m = new T.ShaderMaterial({
    fog: true,
    uniforms,
    vertexShader: `
      varying vec2 ocean;
      #include <fog_pars_vertex>
      void main(){
        vec4 w=modelMatrix*vec4(position,1.);
        ocean=w.xz;
        vec4 mvPosition=viewMatrix*w;
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      uniform float seconds,district;
      varying vec2 ocean;
      #include <fog_pars_fragment>
      void main(){
        float lane=mod(district-ocean.y,900.);
        vec3 water=vec3(.013,.48,.97);
        vec3 cream=vec3(.98,.29,.51);
        vec3 space=vec3(.064,.029,.31);
        vec3 sea=mix(water,cream,smoothstep(282.,318.,lane));
        sea=mix(sea,space,smoothstep(582.,618.,lane));
        sea=mix(sea,water,smoothstep(870.,900.,lane));
        float x=ocean.x, y=ocean.y;
        float t=seconds;
        float wobble=sin(x*.52+y*.21+t*.81)+sin(x*.32-y*.81+t*.68);
        float swell=sin(y*2.23+t*2.7+wobble)+sin(y*1.54+wobble+t*.85);
        float ripple=sin(x*1.34+y*6.1+wobble+t*2.7);
        float mask=1.-smoothstep(.3,1.5,fwidth(y));
        sea*=.88+.09*wobble+.06*swell;
        sea=mix(sea,vec3(.38,.93,1.),.15*smoothstep(.4,2.,swell));
        sea+=vec3(.66,.79,.81)*smoothstep(2.24,2.65,ripple+swell)*mask;
        float border=abs(x)-17.+wobble*.36;
        sea=mix(sea,vec3(.74,.99,1.),.56*(1.-smoothstep(.18,.6,border)));
        gl_FragColor=vec4(sea,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  })
  const mesh = new T.Mesh(g, m)
  mesh.position.y = -0.85
  return mesh
}

function island({ peg, orb, cube }) {
  peg(0x72fff3, 0, -0.84, 0, 1.18, 0.055, 1.13, 20)
  peg(white, 0, -0.79, 0, 1.075, 0.06, 1.04, 20)
  peg(0xdf8a44, 0, -0.42, 0, 1.025, 0.8, 0.97, 20)
  peg(0xffd27b, 0, 0.01, 0, 0.98, 0.22, 0.93, 20)
  peg(0xffe9a3, 0, 0.14, 0, 0.93, 0.085, 0.89, 20)
  // Sun-bleached sand, shell fragments and the foliage's cast shadow.
  // Scale only in x/z so the deck height is the same on every sandbank.
  for (let i = 0; i < 33; i++) {
    const a = i * 2.39,
      r = 0.43 + 0.375 * cos(i * 11.96)
    cube(
      i % 3 ? 0xffd48a : 0xfff9cf,
      r * cos(a),
      0.184,
      r * sin(a),
      i % 4 ? 0.026 : 0.054,
      0.012,
      0.017,
      0,
      i * 0.68,
    )
  }
  for (let i = 0; i < 12; i++) {
    const a = i * 2.4
    orb(
      i % 3 ? 0xffd17d : white,
      cos(a) * 0.96,
      -0.21 + 0.28 * sin(i * 15),
      sin(a) * 0.96,
      0.04,
      0.1,
      0.048,
    )
  }
}
function parasol({ part, peg, orb, beam, cube }, stripe) {
  peg(0xd8af71, 0.47, 0.092, -0.58, 2.48, 0.01, 2.47, 14)
  cube(white, -0.04, 0.126, 0.34, 1.19, 0.04, 2.72, 0, 0.19)
  for (let i = 0; i < 6; i++)
    cube(stripe, (i - 3) * 0.08 - 0.04, 0.156, (i - 3) * 0.415 + 0.34, 1.2, 0.03, 0.22, 0, 0.19)
  peg(white, 0, 2, 0, 0.09, 4)
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6
    const c = i % 2 ? white : stripe
    part(new T.CylinderGeometry(0.1, 2.65, 1, 3, 1, true, a, PI / 6), c, 0, 3.5, 0)
    part(new T.CylinderGeometry(2.65, 2.63, 0.26, 3, 1, true, a, PI / 6), c, 0, 2.87, 0)
    beam(white, 0, 3.91, 0, 2.66 * sin(a), 3, 2.66 * cos(a), 0.05)
  }
  orb(gold, 0, 4.05, 0, 0.19)
}
function lighthouse({ peg, cube, orb, ring }) {
  for (let i = 0; i < 7; i++) {
    const r = 3.8 - 0.26 * i
    peg(i % 2 ? 0xff414a : white, 0, 1.5 + 3 * i, 0, r, 3, r - 0.26, 14)
    if (i % 2 === 0) {
      for (let k = 0; k < 4; k++) {
        const a = (k * PI) / 2
        cube(blue, (r - 0.15) * sin(a), 1.55 + 3 * i, (r - 0.15) * cos(a), 1.03, 1.65, 0.3, 0, a)
      }
    }
  }
  peg(blue, 0, 21.1, 0, 2.4, 0.9, 3.5, 16)
  ring(blue, 0, 22.7, 0, 3.25, 0.09, PI / 2)
  for (let i = 0; i < 12; i++) {
    const a = (tau * i) / 12
    peg(blue, 3.25 * sin(a), 22.05, 3.25 * cos(a), 0.06, 1.33)
    if (i % 2 === 0) peg(blue, 1.92 * sin(a), 23.4, 1.92 * cos(a), 0.14, 4)
  }
  peg(0xffee70, 0, 23.37, 0, 1.87, 3.7, 1.87, 12)
  peg(pink, 0, 26.5, 0, 2.95, 2.5, 0.2, 12)
  orb(gold, 0, 27.78, 0, 0.45)
}
function sailboat({ cube, part, beam }) {
  for (const [y, w, h, d, c] of [
    [0.05, 2.3, 0.7, 6.3, blue],
    [0.49, 2.56, 0.35, 6.65, pink],
    [0.8, 2.7, 0.3, 6.82, white],
  ])
    cube(c, 0, y, 0, w, h, d)
  beam(white, 0, 0.8, 0, 0, 8, 0, 0.12)
  for (const sign of [-1, 1]) {
    const height = sign === -1 ? 6.4 : 5.4
    for (let i = 0; i < 4; i++) {
      const y = 1.3 + i * 0.63,
        w = 2.4 * (1 - (i * 0.63) / height)
      const next = i === 3 ? 7 : 1.3 + (i + 1) * 0.63
      const top = i === 3 ? 0.01 : 2.4 * (1 - ((i + 1) * 0.63) / height)
      const g = new T.PlaneGeometry(1, 1)
      g.attributes.position.setXYZ(0, 0, next, 0.14 * sign)
      g.attributes.position.setXYZ(1, 0.38, next, (top + 0.14) * sign)
      g.attributes.position.setXYZ(2, 0, y, 0.14 * sign)
      g.attributes.position.setXYZ(3, 0.38, y, (w + 0.14) * sign)
      g.computeVertexNormals()
      part(g, i === 1 ? (sign > 0 ? pink : gold) : white, 0, 0, 0)
    }
  }
}
function wheelStand({ beam, peg, cube }) {
  for (const side of [-1, 1]) {
    for (const arm of [-1, 1]) {
      beam(blue, arm * 9, 0, side * 4.2, 0, 18, side * 2, 0.84)
      beam(0x87e3ff, arm * 9.19, 0, side * 4.62, arm * 0.3, 17.9, side * 2.38, 0.32)
      cube(pink, arm * 9, 0.6, side * 4.2, 2.5, 1.35, 2.5)
    }
    beam(blue, -6.9, 4, side * 3.7, 6.9, 4, side * 3.7, 0.59)
  }
  peg(pink, 0, 18, 0, 1, 5.8, 1, 14, PI / 2)
  peg(gold, 0, 18, 0, 2.9, 1.2, 2.9, 20, PI / 2)
}
function wheel({ ring, beam, orb, peg }) {
  for (const side of [-1, 1]) {
    ring(pink, 0, 0, side * 1.1, 14, 0.41, 0, 0, 0, 48)
    ring(white, 0, 0, side * 1.1, 12.8, 0.18, 0, 0, 0, 48)
    ring(gold, 0, 0, side * 1.1, 7, 0.22)
  }
  for (let i = 0; i < 16; i++) {
    const a = (tau * i) / 16,
      x = cos(a),
      y = sin(a)
    const c = accents[i % 6]
    for (const side of [-1, 1]) {
      beam(white, 0, 0, side * 1.1, x * 14, y * 14, side * 1.1, 0.19)
      beam(c, 7 * x, 7 * y, side * 1.1, cos(a + 0.19) * 13, sin(a + 0.19) * 13, side * 1.1, 0.17)
      orb(c, x * 12.9, y * 12.9, side * 1.2, 0.48)
    }
    peg(gold, x * 14, y * 14, 0, 0.17, 3, 0.17, 6, PI / 2)
    if (i % 2 === 0) beam(gold, 0, 0, 1.26, x * 4.63, y * 4.63, 1.26, 0.81)
  }
}
function gondola({ cube, peg }) {
  peg(0xfffcfc, 0, -1.89, 0, 1.04, 1.28, 1.44, 8)
  peg(0xd4eeff, 0, -1.36, 0, 1.43, 0.24, 1.51, 8)
  peg(0x443d8a, 0, -0.78, 0, 1.15, 1, 1.15, 8)
  peg(0xffffff, 0, -0.25, 0, 1.43, 0.5, 0.81, 8)
  for (const i of [-1, 1]) cube(white, i * 0.44, -0.78, 1.04, 0.125, 0.95, 0.15)
}
function cake({ peg, orb, ring, cube }) {
  peg(0x7e2d56, 0, 0.58, 0, 6.5, 2.75, 6.6, 24)
  peg(0xffdf99, 0, 2.54, 0, 6.6, 1.2, 6.6, 24)
  peg(pink, 0, 3.42, 0, 6.66, 0.66, 6.66, 24)
  peg(0xffd890, 0, 4, 0, 6.59, 0.74, 6.59, 24)
  peg(0xff98cc, 0, 4.85, 0, 6.8, 1, 6.8, 24)
  ring(white, 0, 5.31, 0, 6.48, 0.34, PI / 2)
  for (let i = 0; i < 24; i++) {
    const a = (i * tau) / 24,
      x = sin(a),
      z = cos(a)
    orb(0xff98cc, x * 6.14, 4.41, z * 6.14, 0.94, 0.66 + 0.79 * (0.5 + 0.5 * cos(i * 17)), 0.94)
    cube(accents[i % 6], 4.54 * x, 5.42, 4.54 * z, 0.69, 0.21, 0.21, 0, i * 11.41)
  }
}
function lolly({ peg, ring, part, orb }) {
  peg(white, 0, 4.4, 0, 0.23, 8.8)
  peg(white, 0, 10, 0, 3.3, 1.03, 3.3, 30, PI / 2)
  ring(pink, 0, 10, 0, 3.23, 0.57, 0, 0, 0, 36)
  const points = []
  for (let i = 0; i <= 60; i++) {
    const a = (i * tau) / 20,
      r = 0.02 + 0.049 * i
    points.push(new T.Vector3(cos(a) * r, sin(a) * r, 0))
  }
  const frosting = new T.TubeGeometry(new T.CatmullRomCurve3(points), 68, 0.273, 6, false)
  for (const side of [-1, 1]) part(frosting, pink, 0, 10, side * 0.54)
  orb(white, -1.73, 11.6, 0.81, 0.57, 0.31, 0.15)
  orb(white, -1.17, 12, 0.83, 0.18)
}
function scoop({ peg, orb, cube, beam }) {
  peg(0xfea740, 0, 4, 0, 0.54, 8, 3.41, 16)
  for (let i = 0; i < 12; i++) {
    const a = (tau * i) / 12
    for (const d of [-1, 1])
      beam(
        0xffd768,
        0.89 * sin(a),
        1,
        0.89 * cos(a),
        3.48 * sin(a + d * 0.46),
        8,
        3.48 * cos(a + d * 0.46),
        0.13,
      )
  }
  for (const y of [4, 6.1, 8]) peg(0xffcf74, 0, y, 0, 0.68 + y * 0.365, 0.23, 0.68 + y * 0.365, 16)
  orb(mint, 0, 9, 0, 4.1, 3.7, 4.1)
  orb(0xff6ca8, 0, 13, 0, 3.42)
  for (let i = 0; i < 28; i++) {
    const a = i * 2.3999,
      v = cos(i * 21) * 0.82,
      r = Math.sqrt(1 - v * v)
    cube(
      accents[i % 6],
      3.49 * r * sin(a),
      13 + 3.49 * v,
      3.49 * r * cos(a),
      0.81,
      0.27,
      0.27,
      0,
      a,
      cos(i * 5),
    )
  }
  orb(0xd82c60, 0, 16.31, 0, 1.04)
  beam(0x572335, 0, 16.91, 0, 0.57, 18.31, 0.16, 0.16)
}
function crown({ peg, cube }) {
  peg(0x52d88f, 0, 0, 0, 1.54, 0.36, 1.34, 12)
  peg(0x96f467, 0, 0.24, 0, 1.34, 0.2, 1.26, 12)
  for (let i = 0; i < 10; i++) {
    const a = (tau * i) / 10
    cube(0x38bd90, 1.44 * sin(a), -0.35, 1.44 * cos(a), 0.29, 0.55 + 0.6 * cos(i * 3.8), 0.13, 0, a)
  }
}

function beacon({ peg, ring }) {
  peg(0x2f2779, 0, 0.05, 0, 2.73, 1.92, 2.65, 8)
  peg(mint, 0, 1.08, 0, 2.64, 0.18, 2.8, 8)
  peg(0x493694, 0, 1.27, 0, 2.8, 0.23, 2.25, 8)
  for (let i = 0; i < 3; i++)
    ring(i === 1 ? mint : pink, 0, 1.63 + i * 0.38, 0, 1.87 - 0.38 * i, 0.08, PI / 2, 0, 0, 16)
}

function shade({ peg, cube }) {
  peg(0xe5bb72, 0, 0.07, 0, 3.15, 0.022, 3.1, 14)
  for (let i = 0; i < 10; i++) {
    const a = i * 0.624,
      r = 2.54 + 0.56 * sin(i * 4.99)
    cube(0xe5bb72, sin(a) * r, 0.072, cos(a) * r, 0.76, 0.022, 2.95, 0, a)
  }
}
function skyscraper({ cube, peg, orb }, neon, offset) {
  const base = offset ? 0x313478 : 0x452778
  const facade = offset ? 0x437ba4 : 0x613689
  cube(base, 0, 10, 0, 8, 22, 7.7)
  cube(facade, 0, 21, 0, 6.1, 6, 6.8)
  cube(base, 0, 24.5, 0, 4.1, 2, 4.6)
  for (const sign of [-1, 1]) {
    cube(neon, sign * 3.82, 10.5, 3.9, 0.24, 21, 0.22)
    cube(0x282669, sign * 3.51, 14, 1.95, 0.72, 20, 1.1)
    cube(neon, sign * 3.51, 14, 2.48, 0.22, 20, 0.17)
    for (let i = 0; i < 7; i++) {
      const y = i * 2.49 + 3
      cube(0x292361, sign * 4.04, y, 0, 0.19, 1.61, 7.31)
      cube((i + offset) % 3 ? facade : neon, sign * 4.16, y, 0, 0.16, 0.52, 6.9)
      cube((i + offset) % 3 ? facade : neon, sign * 1.7, y, 3.86, 2.87, 0.79, 0.17)
    }
  }
  for (const y of [20, 22, 23.7, 25.4])
    cube(
      neon,
      0,
      y,
      0,
      y === 20 ? 8.34 : y === 25.4 ? 4.2 : 6.39,
      0.24,
      y === 20 ? 8.18 : y === 25.4 ? 4.8 : 7.12,
    )
  peg(0x493b8c, 0, 26.9, 0, 0.25, 3.35, 0.13)
  orb(neon, 0, 28.64, 0, 0.56)
}
function spaceNeedle({ peg, ring, orb }) {
  peg(0x493694, 0, 17, 0, 4, 36, 1.42, 9)
  for (const y of [6, 13, 21, 28]) ring(mint, 0, y, 0, 4.33 - y * 0.07, 0.29, PI / 2)
  peg(blue, 0, 36, 0, 2.5, 4.3, 8.9, 16)
  peg(0xfe27ab, 0, 38.43, 0, 9.1, 0.6, 9.1, 16)
  peg(0x363476, 0, 39.67, 0, 7, 2.1, 7, 16)
  peg(0x5768e8, 0, 41.84, 0, 8.3, 2.3, 2.8, 16)
  ring(mint, 0, 40.74, 0, 8.26, 0.45, PI / 2)
  peg(mint, 0, 46.9, 0, 0.86, 11.4, 0.12, 10)
  orb(pink, 0, 52.7, 0, 1.33)
  ring(gold, 0, 39, 0, 11.1, 0.19, 1.42, 0, 0.65, 38)
}

const matrix = new T.Matrix4(),
  pos = new T.Vector3(),
  scale = new T.Vector3(),
  rotation = new T.Quaternion(),
  euler = new T.Euler()
function transform(x, y, z, w, h, d, ry, rx, rz) {
  return matrix.compose(
    pos.set(x, y, -z),
    rotation.setFromEuler(euler.set(rx, ry, rz, 'YXZ')),
    scale.set(w, h, d),
  )
}

export function createLand(scene, settings = {}) {
  const low = settings.quality === 'low'
  const root = new T.Group()
  root.name = 'Boardwalk islands'
  scene.add(root)
  const water = lagoon()
  root.add(water)
  const batches = new Map()
  const material = new T.MeshPhongMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    shininess: 27,
    specular: 0x1e1a30,
  })
  const packed = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: T.DoubleSide })
  let dirty = true,
    closed = false
  const abort = new AbortController()
  function batch(name) {
    if (!batches.has(name)) batches.set(name, { instances: [], mesh: null })
    return batches.get(name)
  }
  function upload(name, geometry, mat = material) {
    const b = batch(name)
    if (!b.instances.length) return
    geometry.computeBoundingBox()
    // Margin lets the chase camera coast a few frames between visibility checks.
    for (const item of b.instances)
      item.bounds = geometry.boundingBox.clone().applyMatrix4(item.matrix).expandByScalar(4)
    const mesh = (b.mesh = new T.InstancedMesh(geometry, mat, b.instances.length))
    mesh.name = 'Island ' + name
    mesh.count = 0
    mesh.frustumCulled = false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    root.add(mesh)
    dirty = true
  }
  function put(name, x, y, z, w = 1, h = w, d = w, ry = 0, rx = 0, rz = 0, tint = 0xffffff) {
    batch(name).instances.push({
      z,
      matrix: transform(x, y, z, w, h, d, ry, rx, rz).clone(),
      tint: new T.Color(tint),
    })
  }

  let state = 727
  const rnd = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296
  for (const side of [-1, 1]) {
    for (let i = 0; i < 12; i++) {
      const z = 8 + 24 * i + (side > 0 ? 9 : 0)
      const x = side * (25 + 4 * rnd())
      const r = 6.1 + rnd() * 1.6
      put('beach', x, 0, z, r, 1, 8.4 + rnd() * 3.5)
      const palm = i % 3 === 1 ? 'PalmTree_3' : 'PalmTree_4'
      const size = 2.31 + 1.94 * rnd()
      put('shade', x + 0.5, 0.126, z + 2.13, 1, 1, 0.81, 1.52 * i)
      put(palm, x + side * 1.75, 0.08, z + 2, size, size, size, tau * rnd(), 0, side * 0.11)
      if (i % 2 === 0 && !low)
        put('PalmTree_4', x - side * 1.6, 0.08, z + 3, 1.96, 2.38, 1.96, 1.3 * i, 0, side * 0.28)
      const fernYaw = tau * rnd(),
        fernYaw2 = tau * rnd()
      if (!low) {
        put('Plant_1', x - side * 2, 0.14, z + 1.84, 2.9, 2.8, 2.31, fernYaw)
        put('Plant_1', x, 0.14, z + 3.7, 3.4, 3.2, 3.0, fernYaw2)
      }
      put('Rock_Moss_4', x + side * 0.92, 0.16, z + 4.3, 3.7, 3.4, 2.9, 1.81)
      if (i % 3 !== 1) put(i % 2 ? 'parasol' : 'aqua', x - side * 1.27, 0.1, z - 3.4, 1, 1, 1, i * 4.4)
      if (i % 3 === 0) put('boat', side * (45 + 19 * rnd()), -0.82, z + 22, 1.4, 1.45, 1.4, -side * 0.98)
    }
    for (let i = 0; i < 6; i++) {
      const z = 32 + i * 47
      for (let k = 0; k < 3; k++) {
        const x = side * (62 + 39 * rnd())
        const h = 8 + 22 * rnd()
        put(
          'RockPlatform_Tall',
          x,
          -4,
          z + k * 9,
          7.2,
          h / 4.26,
          7.6,
          5 * rnd(),
          0,
          0,
          k === 0 ? 0x4f91ae : 0x3ac7ad,
        )
        put('crown', x, h - 4.41, z + k * 9, 6.6, 2.7, 6.9)
        if (k === 1 && !low) put('PalmTree_4', x, h - 3.54, z + k * 9, 2.8, 3.1, 2.8, k * 1.5)
      }
    }
    for (let i = 0; i < 11; i++) {
      const z = 315 + 26 * i + (side > 0 ? 10 : 0)
      const x = side * (27 + 4 * rnd())
      const r = 0.92 + rnd() * 0.31
      put('cake', x, 0, z, r, 0.44 + 0.42 * rnd(), r, 2 * rnd())
      if (i % 3 === 0) {
        put('scoop', x, 3, z, 1, 1, 1, side)
      } else {
        put('lolly', x + side * 1.37, 2, z, 1.25, 1.25, 1.25, -side * 0.52, 0, 0.14 * side)
        if (!low)
          put('lolly', x - side * 2.5, 2, z - 1.58, 0.69, 0.72, 0.69, -side * 0.68, 0, -0.13 * side)
      }
      const fruitYaw = 2 * rnd()
      if (!low || i % 2 === 0) put('Bush_Fruit', x - side * 2.91, 2.33, z + 2, 1.44, 1.7, 1.44, fruitYaw)
      const height = 1.67 + 4.35 * rnd()
      const tx = side * (60 + rnd() * 35)
      put('cake', tx, 0, z, 2.7, height, 2.89, 1.4)
      if (i % 2 === 0) put('scoop', tx, height * 5, z, 1.4, 1.23, 1.4)
    }
    for (let i = 0; i < 18; i++) {
      const z = 609 + i * 16.38 + (side > 0 ? 5 : 0)
      const x = side * (27 + 6 * rnd())
      const h = 8 + 24 * rnd()
      put(i % 2 === 0 ? 'violet' : 'cyan', x, 0, z, 1.47, h / 26, 1.52, -side * 0.18)
      if (i % 3 === 1) put('Thunder', x, h + 3.6, z, 3.7, 3.7, 3.7, -side * 0.72)
      for (let k = 0; k < 3; k++) {
        const far = side * (51 + k * 22 + 9 * rnd())
        put(
          k % 2 === 1 ? 'violet' : 'cyan',
          far,
          0,
          z + k * 3,
          1.95,
          0.6 + 1.95 * rnd(),
          1.72,
          -side * 0.38,
        )
      }
      if (i % 2 === 1) {
        const sy = 1.9 + 2.65 * rnd()
        put('beacon', side * 21.25, 0, z + 6)
        put(
          'Gem_Blue',
          side * 21.25,
          2.54 + sy,
          z + 6,
          2.82,
          sy,
          3.2,
          0.63,
          0,
          side * 0.13,
          [mint, pink, 0x769fff][i % 3],
        )
      }
    }
    put('needle', side * 42, 0, side === 1 ? 644 : 803)
  }
  const fx = -38,
    fz = 58
  put('beach', fx, 0.088, fz, 13, 1, 10)
  put('stand', fx, 0, fz, 1, 1, 1, 0.27)
  put('beach', 38, 0.088, 86, 9, 1, 8.8)
  put('lighthouse', 38, 0, 86, 1.21, 1.21, 1.21, 0.42)
  put('beach', -36, 0.088, 212, 10, 1, 9.4)
  put('lighthouse', -36, 0, 212, 0.97, 0.97, 0.97, -0.58)
  for (const [name, model] of Object.entries({
    beach: island,
    shade,
    crown,
    beacon,
    parasol: (g) => parasol(g, pink),
    aqua: (g) => parasol(g, 0x43d6ef),
    boat: sailboat,
    stand: wheelStand,
    lighthouse,
    cake,
    lolly,
    scoop,
    violet: (g) => skyscraper(g, 0xff3ccd, 0),
    cyan: (g) => skyscraper(g, 0x51fff5, 1),
    needle: spaceNeedle,
  }))
    upload(name, sculpture(model))
  const rim = new T.Mesh(sculpture(wheel), material)
  rim.rotation.order = 'YXZ'
  rim.rotation.y = 0.27
  const pods = new T.InstancedMesh(sculpture(gondola), material, 16)
  pods.frustumCulled = false
  for (let i = 0; i < 16; i++) pods.setColorAt(i, new T.Color(accents[i % 6]))
  root.add(rim, pods)
  let dolphin
  const loader = new GLTFLoader()
  const url = import.meta.env.BASE_URL + 'arcade/land/islands.glb'
  fetch(url, { signal: abort.signal })
    .then((r) => {
      if (!r.ok) throw Error(r.status)
      return r.arrayBuffer()
    })
    .then((buffer) => loader.parseAsync(buffer, ''))
    .then((file) => {
      const materials = new Set()
      file.scene.traverse((obj) => {
        if (!obj.isMesh) return
        materials.add(obj.material)
        if (closed) {
          obj.geometry.dispose()
          return
        }
        if (obj.name === 'Dolphin') {
          dolphin = new T.InstancedMesh(obj.geometry, packed, 4)
          dolphin.count = 0
          dolphin.frustumCulled = false
          root.add(dolphin)
        } else if (obj.name === 'Star') {
          const star = new T.Mesh(obj.geometry, packed)
          star.position.z = 3.26
          star.scale.setScalar(3.22)
          rim.add(star)
        } else upload(obj.name, obj.geometry, packed)
      })
      for (const m of materials) m.dispose()
    })
    .catch((e) => {
      if (!closed) console.warn('Island model pack unavailable', e.message)
    })
  const dolphinPositions = [36, 124, 199, 261]
  const ahead = low ? 116 : 167
  const frustum = new T.Frustum()
  const projection = new T.Matrix4()
  const bounds = new T.Box3()
  const eye = new T.Vector3()
  const orientation = new T.Quaternion()
  let aspect, fov
  let previous = -Infinity
  function update({ run, clock, camera }) {
    const z = run.z,
      t = settings.reduced ? 0 : clock
    const shift = run.zoneOffset || 0
    if (water.material.uniforms.district.value !== shift) dirty = true
    water.material.uniforms.district.value = shift
    water.position.z = -z - 79
    water.material.uniforms.seconds.value = t
    if (
      dirty ||
      Math.abs(z - previous) > 2.4 ||
      (camera &&
        (aspect !== camera.aspect ||
          Math.abs(camera.fov - fov) > 0.5 ||
          eye.distanceToSquared(camera.position) > 4 ||
          Math.abs(orientation.dot(camera.quaternion)) < 0.99998))
    ) {
      previous = z
      dirty = false
      if (camera) {
        aspect = camera.aspect
        fov = camera.fov
        eye.copy(camera.position)
        orientation.copy(camera.quaternion)
        frustum.setFromProjectionMatrix(
          projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
        )
      }
      for (const { mesh, instances } of batches.values()) {
        if (!mesh) continue
        mesh.count = 0
        for (const item of instances) {
          const base = 900 * Math.round((z + shift - item.z) / 900) - shift
          const gap = item.z + base - z
          if (gap < -26 || gap > ahead) continue
          if (camera) {
            bounds.copy(item.bounds)
            bounds.min.z -= base
            bounds.max.z -= base
            if (!frustum.intersectsBox(bounds)) continue
          }
          matrix.copy(item.matrix)
          matrix.elements[14] -= base
          mesh.setMatrixAt(mesh.count, matrix)
          mesh.setColorAt(mesh.count++, item.tint)
        }
        mesh.visible = mesh.count > 0
        if (mesh.visible) mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true
      }
    }
    const origin = 900 * Math.round((z + shift - 100) / 900) - shift
    const forward = fz + origin
    rim.visible = pods.visible = forward - z > -24 && forward - z < ahead
    if (rim.visible) {
      rim.position.set(fx, 18, -forward)
      rim.rotation.z = t * 0.19
      for (let i = 0; i < 16; i++) {
        const a = (i * tau) / 16 + t * 0.19
        const dx = 14 * cos(a)
        pods.setMatrixAt(
          i,
          transform(
            fx + dx * cos(0.27),
            18 + 14 * sin(a),
            forward + dx * sin(0.27),
            1,
            1,
            1,
            0.27,
            0,
            0,
          ),
        )
      }
      pods.instanceMatrix.needsUpdate = true
    }
    if (dolphin) {
      dolphin.count = 0
      for (let i = 0; i < 4; i++) {
        const distance = origin + dolphinPositions[i]
        if (distance - z < -18 || distance - z > ahead) continue
        const side = i % 2 === 0 ? 1 : -1
        const a = settings.reduced ? 0.48 : (t * 0.264 + i * 0.33) % 1
        const altitude = 7 * (1 - 4 * (a - 0.5) ** 2) - 2.92
        dolphin.setMatrixAt(
          dolphin.count++,
          transform(
            side * (31 + a * 9),
            altitude,
            distance + 15 * (a - 0.5),
            0.88,
            0.88,
            0.88,
            PI - side * Math.atan(9 / 15),
            -Math.atan((56 * (0.5 - a)) / Math.hypot(9, 15)),
            0.12 * side,
          ),
        )
      }
      dolphin.instanceMatrix.needsUpdate = true
      dolphin.visible = !!dolphin.count
    }
  }
  function dispose() {
    closed = true
    abort.abort()
    root.removeFromParent()
    root.traverse((obj) => {
      obj.geometry?.dispose()
      if (obj.isInstancedMesh) obj.dispose()
    })
    material.dispose()
    packed.dispose()
    water.material.dispose()
  }
  return { update, dispose }
}
