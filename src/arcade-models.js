import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// The few pieces that aren't scans: baskets, the breaking wave and stars.
// Each is a list of { geometry, material } parts, built once and instanced.
const { sin, cos, PI, abs, floor } = Math
const TAU = PI * 2
const V = T.Vector3

// Smooth 3D noise for sculpting.
const rand = (x, y, z) => {
  let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 - 1274126177)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295
}
function noise(x, y, z) {
  const i = floor(x),
    j = floor(y),
    k = floor(z)
  const f = (t) => t * t * (3 - 2 * t)
  const u = f(x - i),
    v = f(y - j),
    w = f(z - k)
  const mix = (a, b, t) => a + (b - a) * t
  const row = (q, r) => mix(rand(i, j + q, k + r), rand(i + 1, j + q, k + r), u)
  return mix(mix(row(0, 0), row(1, 0), v), mix(row(0, 1), row(1, 1), v), w) * 2 - 1
}
const tube = (points, radius, sides = 8, steps = 40, closed = false) =>
  new T.TubeGeometry(
    new T.CatmullRomCurve3(
      points.map((p) => new V(...p)),
      closed,
    ),
    steps,
    radius,
    sides,
    closed,
  )

const join = (parts) => mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)))

export const waveTime = { value: 0 }

// Basket paint: yellow steel, with a chevron band round the top.
function painted() {
  const m = new T.MeshPhysicalMaterial({
    color: 0xffbe0b,
    roughness: 0.34,
    clearcoat: 0.6,
    side: T.DoubleSide,
  })
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 onBasket;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n onBasket = position;')
    s.fragmentShader =
      'varying vec3 onBasket;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `float high = (onBasket.y - 6.75) / .42, turn = atan(onBasket.z, onBasket.x) / 6.28318;
          if (abs(high) < .94) {
            float v = abs(fract(turn * 14. + abs(high) * .3) - .5), w = clamp(fwidth(v), .001, .2);
            diffuseColor.rgb = mix(vec3(.9, .05, .1), vec3(1., .96, .86), smoothstep(.25 - w, .25 + w, v));
            float edge = smoothstep(.72, .76, abs(high)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.06, .04, .22), edge);
          }`,
        )
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * .16;')
  }
  m.customProgramCacheKey = () => 'basket'
  return m
}
const made = {
  // A disc golf basket: pole, chains, band and tray.
  basket() {
    const metal = [new T.CylinderGeometry(0.16, 0.18, 7.2, 16).translate(0, 3.6, 0)]
    const gold = []
    const hoop = (r, y, w) => new T.TorusGeometry(r, w, 8, 40).rotateX(PI / 2).translate(0, y, 0)
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TAU,
        outer = i % 2 === 0
      const points = []
      for (let k = 0; k <= 8; k++) {
        const t = k / 8
        const r = (outer ? 1.55 : 1.05) * (1 - t) ** 0.62 + 0.24
        points.push([cos(a) * r, 6.55 - t * 3.1 - 0.2 * sin(t * PI), sin(a) * r])
      }
      metal.push(tube(points, 0.045, 5, 14))
    }
    gold.push(new T.CylinderGeometry(1.95, 1.95, 0.85, 40, 1, true).translate(0, 6.75, 0))
    gold.push(
      hoop(1.95, 7.17, 0.08),
      hoop(1.95, 6.33, 0.08),
      hoop(2.1, 3.3, 0.09),
      hoop(2.05, 2.75, 0.06),
      hoop(1.9, 2.2, 0.07),
      hoop(1, 2.15, 0.05),
    )
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * TAU
      gold.push(
        tube(
          [
            [cos(a) * 2.1, 3.3, sin(a) * 2.1],
            [cos(a) * 1.9, 2.2, sin(a) * 1.9],
            [cos(a) * 0.2, 2.1, sin(a) * 0.2],
          ],
          0.045,
          5,
          10,
        ),
      )
    }
    return [
      {
        geometry: join(metal),
        material: new T.MeshStandardMaterial({ color: 0xcfd8df, metalness: 0.9, roughness: 0.28 }),
      },
      { geometry: join(gold), material: painted() },
    ]
  },
  // A barrel wave curling over the whole road. You fly through the tube.
  breaker() {
    const profile = new T.CatmullRomCurve3(
      [
        [30, -12],
        [35, 4],
        [32, 20],
        [21, 33],
        [4, 39],
        [-12, 36],
        [-21, 27],
        [-22, 21],
      ].map(([x, y]) => new V(x, y, 0)),
    )
    const g = new T.PlaneGeometry(1, 1, 150, 110)
    const p = g.attributes.position,
      uv = g.attributes.uv
    const at = new V(),
      on = new V()
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) * 2,
        v = p.getY(i) + 0.5
      const end = 1 - abs(u) ** 5
      // The lip reaches further in some places than others, and tears.
      const torn = 0.86 + 0.14 * noise(u * 9, 3, 7) + 0.07 * noise(u * 31, 5, 2)
      const t = Math.min(1, v * (0.35 + 0.65 * end) * (v > 0.7 ? 1 + (torn - 1) * (v - 0.7) * 3.3 : 1))
      profile.getPoint(t, at)
      profile.getTangent(t, on)
      const swell = 1.5 * noise(u * 5, v * 4, 1) + 0.7 * noise(u * 13, v * 11, 4)
      const ribs = 0.34 * noise(u * 30 + v * 3, v * 3, 9) + 0.16 * noise(u * 62, v * 9, 5)
      const out = swell + ribs * (0.4 + v)
      p.setXYZ(
        i,
        at.x - on.y * out,
        at.y + on.x * out,
        u * 46 + 9 * v * v + 1.4 * noise(u * 8, v * 6, 13),
      )
      uv.setXY(i, u * 46, v)
    }
    g.computeVertexNormals()
    const m = new T.MeshStandardMaterial({ side: T.DoubleSide })
    m.onBeforeCompile = (s) => {
      s.uniforms.waveTime = waveTime
      s.vertexShader =
        'varying vec2 waveUv;\n' +
        s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n waveUv = uv;')
      s.fragmentShader =
        `uniform float waveTime; varying vec2 waveUv;
        float gh(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float gv(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }
        float gf(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * gv(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
        // Water drawn up the face: long warped filaments that fray into lace.
        float face(vec2 w, float flow) { vec2 q = vec2(w.x * .32 + w.y * 3., w.y * 7. - flow); vec2 warp = vec2(gf(q * .7), gf(q * .7 + 9.)); return gf(q * vec2(1.5, .55) + warp * 2.2); }
        ` +
        s.fragmentShader
          .replace(
            '#include <color_fragment>',
            `float flow = waveTime * 1.25, up = waveUv.y, h = face(waveUv, flow), e = .03;
            float hx = face(waveUv + vec2(e * 6., 0.), flow) - h, hy = face(waveUv + vec2(0., e * .25), flow) - h;
            vec2 lp = vec2(waveUv.x * .9, up * 26. - flow * 3.); float web = 1. - abs(gf(lp + gf(lp * .6) * 2.5) * 2. - 1.);
            float lace = smoothstep(.72, .97, web) * smoothstep(.3, .62, h + up * .18);
            float crown = smoothstep(.74, 1.02, up + (h - .5) * .55); float foam = clamp(lace * .85 + crown, 0., 1.);
            vec3 water = mix(vec3(.004, .07, .12), vec3(.02, .42, .46), smoothstep(.0, .85, up + (h - .5) * .5));
            diffuseColor.rgb = mix(water, vec3(.86, .97, 1.) * (.72 + .4 * h), foam);`,
          )
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.12, .85, foam);')
          .replace(
            '#include <normal_fragment_maps>',
            'normal = normalize(normal + vec3(hx, hy, 0.) * (2.2 + 2. * foam));',
          )
          .replace(
            '#include <emissivemap_fragment>',
            // Daylight glows through the thin top of the wave.
            'totalEmissiveRadiance += (1. - foam) * vec3(.0, .42, .42) * pow(smoothstep(.15, 1., up), 2.) * (.35 + .9 * h);',
          )
    }
    m.customProgramCacheKey = () => 'breaker'
    return [{ geometry: g, material: m }]
  },
  star() {
    const glow = new T.MeshBasicMaterial({ color: new T.Color(0xffe6ff).multiplyScalar(3.2) })
    return [{ geometry: new T.IcosahedronGeometry(1, 4), material: glow }]
  },
}
export const build = (name) => made[name]()
