import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { follow } from './arcade-bend.js'

// Everything you hit or collect is a toy: fat, glossy, two or three flat
// colours and a dark ink edge, so it reads at a glance against scanned lands.
const { sin, cos, PI, abs, floor, min, max, sqrt } = Math
const TAU = PI * 2
const V = T.Vector3
const ease = (a, b, x) => T.MathUtils.smoothstep(x, a, b)

// Shapes collect points with a colour each. `paint` is how far the copy's own
// colour replaces white there, so one hoop mesh can wear any land's accent.
function shape() {
  const position = [],
    tone = [],
    index = []
  const c = new T.Color()
  return {
    get count() {
      return position.length / 3
    },
    put(x, y, z, color, shade = 1, paint = 0) {
      c.set(color).multiplyScalar(shade)
      position.push(x, y, z)
      tone.push(c.r, c.g, c.b, paint)
    },
    // Join a grid of points, `across` wide, starting at `from`.
    grid(from, rows, across) {
      for (let i = 0; i < rows; i++)
        for (let k = 0; k < across; k++) {
          const a = from + i * (across + 1) + k,
            b = a + across + 1
          index.push(a, b, a + 1, a + 1, b, b + 1)
        }
    },
    done() {
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute(position, 3))
      g.setAttribute('tone', new T.Float32BufferAttribute(tone, 4))
      g.setIndex(index)
      g.computeVertexNormals()
      return g
    },
  }
}
// Average the normals of points that share a place, which closes the lighting
// seam where a shape wraps round and gives the ink one way to grow.
function soften(g, name = 'normal') {
  const p = g.attributes.position,
    n = g.attributes.normal
  const sums = new Map()
  const key = (i) => [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 2e3)).join()
  const at = new V()
  for (let i = 0; i < p.count; i++) {
    const k = key(i)
    if (!sums.has(k)) sums.set(k, new V())
    sums.get(k).add(at.fromBufferAttribute(n, i))
  }
  const out = new Float32Array(p.count * 3)
  for (let i = 0; i < p.count; i++)
    at.copy(sums.get(key(i)))
      .normalize()
      .toArray(out, i * 3)
  g.setAttribute(name, new T.BufferAttribute(out, 3))
  return g
}
const finish = (g) => soften(soften(g), 'swell')
function colored(g, color, paint = 0) {
  const c = new T.Color(color)
  const tone = new Float32Array(g.attributes.position.count * 4)
  for (let i = 0; i < tone.length; i += 4) tone.set([c.r, c.g, c.b, paint], i)
  g.setAttribute('tone', new T.BufferAttribute(tone, 4))
  g.deleteAttribute('uv')
  return g.index ? g.toNonIndexed() : g
}

// An inflated ring around a hole of radius 1, facing you. Cushions come in
// pairs, and `split` is the first one's share of the pair.
export function cushion({
  pairs = 8,
  split = 0.76,
  fat = 0.16,
  around = 144,
  over = 20,
  colors = null,
} = {}) {
  const s = shape()
  for (let i = 0; i <= around; i++) {
    const a = (i / around) * TAU
    const t = ((i / around) * pairs) % 1
    const odd = t < split ? 0 : 1
    const size = odd ? 1 - split : split
    const along = (t - (odd ? split : 0)) / size
    // 0 at a seam, rising to 1 a short, fixed way into either cushion.
    const near = min(1, (min(along, 1 - along) * size) / 0.1)
    const puff = 0.8 + 0.2 * sqrt(1 - (1 - near) ** 2)
    const shade = 0.5 + 0.5 * ease(0, 0.5, near)
    for (let k = 0; k <= over; k++) {
      const b = (k / over) * TAU
      const r = 1.03 + fat + fat * puff * cos(b)
      s.put(
        cos(a) * r,
        sin(a) * r,
        fat * puff * 1.12 * sin(b),
        colors ? colors[odd] : 0xffffff,
        shade,
        colors || odd ? 0 : 1,
      )
    }
  }
  s.grid(0, around, over)
  return finish(s.done())
}

// A fat ring with a taut, domed middle painted like a target.
export function bouncer({ around = 96, over = 16 } = {}) {
  const ring = cushion({ pairs: 5, split: 0.5, fat: 0.2, around, over, colors: [0xff3357, 0xfff6e4] })
  ring
    .scale(0.72, 0.72, 0.95)
    .rotateX(-PI / 2)
    .translate(0, 0.2, 0)
  const s = shape()
  const rings = 22
  for (let j = 0; j <= rings; j++)
    for (let i = 0; i <= around; i++) {
      const r = (j / rings) * 0.78,
        a = (i / around) * TAU
      const edge = (at) => ease(at - 0.012, at + 0.012, r)
      const color = new T.Color(0xffd22e)
        .lerp(new T.Color(0x1a63ff), edge(0.2))
        .lerp(new T.Color(0xfff6e4), edge(0.4))
        .lerp(new T.Color(0x1a63ff), edge(0.52))
      s.put(cos(a) * r, 0.24 + 0.13 * (1 - (r / 0.78) ** 2), sin(a) * r, color)
    }
  s.grid(0, rings, around)
  return finish(mergeGeometries([ring, s.done()].map(plain)))
}
function plain(g) {
  const out = g.index ? g.toNonIndexed() : g
  for (const name of Object.keys(out.attributes))
    if (!['position', 'normal', 'tone'].includes(name)) out.deleteAttribute(name)
  return out
}

// Twelve directions, evenly spread: one for each panel of the popper.
const g5 = (1 + sqrt(5)) / 2
export const PANELS = [
  [0, 1, g5],
  [0, 1, -g5],
  [0, -1, g5],
  [0, -1, -g5],
  [1, g5, 0],
  [1, -g5, 0],
  [-1, g5, 0],
  [-1, -g5, 0],
  [g5, 0, 1],
  [-g5, 0, 1],
  [g5, 0, -1],
  [-g5, 0, -1],
].map((v) => new V(...v).normalize())

// A ball of twelve pillows with hot light showing through the seams. With
// `only`, just that one pillow, for when it bursts.
export function popper(detail = 24, only = -1) {
  const ball = new T.IcosahedronGeometry(1, detail)
  const p = ball.attributes.position
  const s = shape()
  const at = new V()
  const keep = []
  for (let i = 0; i < p.count; i += 3) {
    const face = [0, 1, 2].map((k) => {
      at.fromBufferAttribute(p, i + k).normalize()
      const near = PANELS.map((d, n) => [d.dot(at), n]).sort((a, b) => b[0] - a[0])
      return { at: at.clone(), panel: near[0][1], edge: near[0][0] - near[1][0] }
    })
    if (only >= 0 && !face.every((f) => f.panel === only)) continue
    for (const f of face) {
      const puff = sin((PI / 2) * min(1, f.edge * 2.4)) ** 0.75
      const r = 0.84 + 0.16 * puff
      const skin = new T.Color(f.panel % 3 ? 0xff2744 : 0xff7a1a)
      s.put(f.at.x * r, f.at.y * r, f.at.z * r, skin)
      keep.push(keep.length)
    }
  }
  const g = s.done()
  g.setIndex(keep)
  g.computeVertexNormals()
  if (only >= 0) {
    g.translate(...PANELS[only].clone().multiplyScalar(-0.85).toArray())
    return finish(plain(g))
  }
  // No ink down in the seams, so the light inside shows through cleanly.
  const out = finish(plain(g))
  const swell = out.attributes.swell
  for (let i = 0; i < swell.count; i++) {
    at.fromBufferAttribute(out.attributes.position, i)
    const k = ease(0.86, 0.95, at.length())
    at.normalize().multiplyScalar(k)
    swell.setXYZ(i, at.x, at.y, at.z)
  }
  return out
}

// A chunky coin with a raised rim and the bolt from the coin counter.
export function token(round = 48) {
  const side = [
    [0, 0.11],
    [0.7, 0.11],
    [0.75, 0.13],
    [0.78, 0.2],
    [0.84, 0.24],
    [0.94, 0.22],
    [1, 0.14],
  ]
  const line = [...side.map(([r, y]) => [r, -y]), ...side.toReversed()].map((v) => new T.Vector2(...v))
  const body = colored(new T.LatheGeometry(line, round).rotateX(PI / 2), 0xffb400)
  const p = body.attributes.position,
    tone = body.attributes.tone
  const face = new T.Color(0xffd83a)
  for (let i = 0; i < p.count; i++)
    if (Math.hypot(p.getX(i), p.getY(i)) < 0.76) tone.setXYZ(i, face.r, face.g, face.b)
  const bolt = new T.Shape(
    [
      [0.14, 0.58],
      [-0.36, -0.08],
      [-0.03, -0.08],
      [-0.14, -0.58],
      [0.36, 0.1],
      [0.03, 0.1],
    ].map((v) => new T.Vector2(...v)),
  )
  const raised = new T.ExtrudeGeometry(bolt, {
    depth: 0.34,
    bevelEnabled: true,
    bevelSize: 0.05,
    bevelThickness: 0.05,
    bevelSegments: 3,
  }).translate(0, 0, -0.17)
  // Keep the coin's edges crisp and let only the ink use softened normals.
  return soften(mergeGeometries([plain(body), plain(colored(raised, 0xfffbe0))]), 'swell')
}

// A big cut stone, each facet its own flat shade.
export function jewel() {
  const N = 8
  const level = (r, y, turn = 0) =>
    Array.from({ length: N }, (_, i) => {
      const a = ((i + turn) / N) * TAU
      return [cos(a) * r, y, sin(a) * r]
    })
  const top = level(0.58, 0.5),
    belt = level(1, 0.12, 0.5),
    tip = [0, -0.95, 0],
    crown = [0, 0.5, 0]
  const s = shape()
  const tri = (a, b, c, color) => [a, b, c].forEach((v) => s.put(...v, color))
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    tri(crown, top[j], top[i], 0xffd6ff)
    tri(top[i], top[j], belt[i], i % 2 ? 0xd98bff : 0xefb2ff)
    tri(belt[i], top[j], belt[j], i % 2 ? 0xb04dff : 0xc46bff)
    tri(belt[i], belt[j], tip, i % 2 ? 0x7a1ff0 : 0x9b3bff)
  }
  const g = s.done()
  g.setIndex([...Array(s.count).keys()])
  const flat = g.toNonIndexed()
  flat.computeVertexNormals()
  return soften(flat, 'swell')
}

// Three fat swooshes racing round a tunnel.
export function swoosh(steps = 48, sides = 10) {
  const s = shape()
  for (let k = 0; k < 3; k++) {
    const from = s.count
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const a = (k / 3) * TAU + t * 2.5
      const wide = 0.02 + 0.44 * sin(PI * t ** 0.62) ** 0.8
      const color = new T.Color(0x0a86ff).lerp(new T.Color(0x3ff4ff), ease(0, 0.5, t))
      color.lerp(new T.Color(0xffffff), ease(0.5, 0.95, t))
      for (let q = 0; q <= sides; q++) {
        const b = (q / sides) * TAU
        const r = 0.98 + wide * 0.4 * cos(b)
        s.put(cos(a) * r, sin(a) * r, 1.15 - t * 2.3 + wide * sin(b), color)
      }
    }
    s.grid(from, steps, sides)
  }
  return finish(s.done())
}

// Glossy toy plastic. Shaded sides stay bright and the silhouette catches a
// rim of light. `lift` adds brightness of its own, and `seams` lights the gaps
// between a popper's pillows.
export function toy(extra = {}, { lift = 0.14, seams = false } = {}) {
  const m = new T.MeshPhysicalMaterial({
    roughness: 0.3,
    clearcoat: 0.7,
    clearcoatRoughness: 0.1,
    envMapIntensity: 0.7,
    side: T.DoubleSide,
    ...extra,
  })
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      'attribute vec4 tone; varying vec3 toyColor, toyAt;\n' +
      s.vertexShader.replace(
        '#include <color_vertex>',
        `#include <color_vertex>
        toyColor = tone.rgb; toyAt = position;
        #ifdef USE_INSTANCING_COLOR
          toyColor *= mix(vec3(1.), instanceColor, tone.a);
        #endif`,
      )
    s.fragmentShader =
      'varying vec3 toyColor, toyAt;\n' +
      s.fragmentShader
        .replace('#include <color_fragment>', 'diffuseColor.rgb *= toyColor * .86;')
        .replace(
          '#include <emissivemap_fragment>',
          `float toward = abs(dot(normal, normalize(vViewPosition)));
          totalEmissiveRadiance += diffuseColor.rgb * (${lift.toFixed(2)} + .6 * pow(1. - toward, 2.5));
          ${
            seams
              ? `vec3 d = normalize(toyAt); float one = 0., two = 0.;
          ${PANELS.map((v) => `{ float k = dot(d, vec3(${v.toArray().map((n) => n.toFixed(5))})); if (k > one) { two = one; one = k; } else two = max(two, k); }`).join('\n')}
          float gap = smoothstep(.1, .045, one - two); diffuseColor.rgb *= 1. - gap;
          totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(2.6, 1.35, .16), gap);`
              : ''
          }`,
        )
  }
  m.customProgramCacheKey = () => 'toy' + lift + seams
  return follow(m)
}

// The dark edge: the same shape again, slightly swollen and inside out. It
// thickens with distance so far items keep their outline.
export function ink() {
  const m = new T.MeshBasicMaterial({ color: 0x1b0f45, side: T.BackSide })
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      'attribute vec3 swell;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `#ifdef USE_INSTANCING
          mat4 stand = modelMatrix * instanceMatrix;
        #else
          mat4 stand = modelMatrix;
        #endif
        float far = distance(stand[3].xyz, cameraPosition);
        vec3 transformed = position + swell * (.035 + .0032 * far) / vec3(length(stand[0].xyz), length(stand[1].xyz), length(stand[2].xyz));`,
      )
  }
  m.customProgramCacheKey = () => 'ink'
  return follow(m)
}

// A plain ring whose cross-section is a rounded box, for bands of light.
export function band(inner, width, depth, segments = 96, smooth = 4) {
  const roll = min(width, depth) * 0.45
  const points = []
  const corners = [
    [roll, -depth / 2 + roll, PI],
    [width - roll, -depth / 2 + roll, PI * 1.5],
    [width - roll, depth / 2 - roll, 0],
    [roll, depth / 2 - roll, PI / 2],
  ]
  for (const [x, y, from] of corners)
    for (let i = 0; i <= smooth; i++) {
      const a = from + (i / smooth) * (PI / 2)
      points.push(new T.Vector2(inner + x + roll * cos(a), y + roll * sin(a)))
    }
  points.push(points[0].clone())
  return new T.LatheGeometry(points, max(12, segments)).rotateX(PI / 2)
}
