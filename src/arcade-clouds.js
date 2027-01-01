import * as T from 'three'
import { bendGLSL, bend } from './arcade-bend.js'
import { landAt } from './arcade-journey.js'

// Six volumetric clouds, rendered ahead of time and recoloured per land:
// forest mist, ash, storm heads, a sea of cumulus and glowing nebula gas.
const { sin, floor, PI } = Math
const CHUNK = 30
const NOTHING = []
// n: how many per chunk, x: distance to either side, y: height, s: width.
const AIR = {
  1: [
    {
      n: 0.7,
      x: [0, 70],
      y: [1, 7],
      s: [34, 60],
      lit: 0xf3ffd2,
      shade: 0x8fc08a,
      thick: 0.2,
      flat: 0.45,
    },
  ],
  4: [
    { n: 0.9, x: [46, 120], y: [16, 62], s: [40, 90], lit: 0xc9684a, shade: 0x1d1016, thick: 0.9 },
    { n: 0.4, x: [20, 60], y: [34, 60], s: [40, 70], lit: 0x8f4438, shade: 0x140c12, thick: 0.7 },
  ],
  5: [
    {
      n: 1.3,
      x: [0, 130],
      y: [44, 78],
      s: [60, 110],
      lit: 0x8fa8b6,
      shade: 0x141f2b,
      thick: 0.95,
      flat: 0.6,
    },
    {
      n: 1.1,
      x: [24, 60],
      y: [-9, 0],
      s: [16, 34],
      lit: 0xf2ffff,
      shade: 0x6fa0ac,
      thick: 0.55,
      flat: 0.5,
    },
  ],
  6: [
    { n: 3.2, x: [0, 170], y: [-58, -26], s: [50, 110], lit: 0xfffaf0, shade: 0x86a9ea, thick: 1 },
    { n: 1.5, x: [30, 120], y: [-14, 24], s: [26, 64], lit: 0xffffff, shade: 0x8fb2f0, thick: 1 },
    { n: 0.5, x: [60, 170], y: [20, 74], s: [50, 110], lit: 0xfff3df, shade: 0xb9a4dc, thick: 0.95 },
  ],
  8: [{ n: 0.5, x: [30, 130], y: [-40, 50], s: [60, 120], lit: 0xb9723f, shade: 0x1c0d14, thick: 0.35 }],
  9: [
    {
      n: 1,
      x: [26, 130],
      y: [-50, 50],
      s: [50, 120],
      lit: 0xff7fe0,
      shade: 0x2c0f6e,
      thick: 0.75,
      glow: 1.25,
    },
    {
      n: 0.8,
      x: [30, 140],
      y: [-40, 60],
      s: [50, 130],
      lit: 0x6ff3ff,
      shade: 0x10246e,
      thick: 0.7,
      glow: 1.2,
    },
    {
      n: 0.3,
      x: [30, 90],
      y: [-30, 40],
      s: [30, 70],
      lit: 0xffd98a,
      shade: 0x8a1f6a,
      thick: 0.75,
      glow: 1.3,
    },
  ],
}
const dice = (a, b, c) => {
  const v = sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453
  return v - floor(v)
}

export function createClouds(root, settings) {
  const low = settings.quality === 'low'
  const MAX = low ? 60 : 190
  const reach = low ? 300 : 470
  const geometry = new T.InstancedBufferGeometry()
  geometry.setAttribute(
    'position',
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  )
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  const slot = (n) => {
    const a = new T.InstancedBufferAttribute(new Float32Array(MAX * n), n)
    a.setUsage(T.DynamicDrawUsage)
    return a
  }
  const at = slot(4), // place, and which picture (negative is mirrored)
    form = slot(4), // width, height, thickness, glow
    lit = slot(3),
    shade = slot(3)
  for (const [name, a] of Object.entries({ at, form, lit, shade })) geometry.setAttribute(name, a)
  const map = new T.TextureLoader().load((import.meta.env?.BASE_URL ?? './') + 'world/sky/clouds.webp')
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 2
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      map: { value: map },
      time: { value: 0 },
      mist: { value: new T.Color() },
      haze: { value: new T.Vector2() },
      flash: { value: 0 },
      bendCurve: bend.curve,
      bendFrom: bend.from,
    },
    vertexShader: `attribute vec4 at, form; attribute vec3 lit, shade; varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away;
      ${bendGLSL}
      void main() {
        vec3 c = bent(at.xyz); vec4 v = viewMatrix * vec4(c, 1.); away = -v.z;
        v.xy += position.xy * form.xy * .5; gl_Position = projectionMatrix * v;
        float pic = abs(at.w) - 1.; own = position.xy; vec2 q = vec2(position.x * sign(at.w), -position.y) * .5 + .5;
        uv2 = (vec2(mod(pic, 3.), floor(pic / 3.)) + q) / vec2(3., 2.); uv2.y = 1. - uv2.y;
        bright = lit; dark = shade; body = form;
      }`,
    fragmentShader: `uniform sampler2D map; uniform vec3 mist; uniform vec2 haze; uniform float time, flash; varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        // Torn, drifting edges around the solid heart of the cloud.
        vec2 p = own * vec2(body.x, body.y) * .09; float n = value(p + time * .12) * .6 + value(p * 2.7 - time * .1) * .4;
        vec2 push = (vec2(n, value(p + 31.)) - .5) * .035; vec4 c = texture2D(map, uv2 + push * vec2(.33, .5));
        float a = smoothstep(.06 + .5 * n, .95, c.a) * body.z;
        a *= smoothstep(6., 34., away) * smoothstep(${reach.toFixed(1)}, ${(reach * 0.72).toFixed(1)}, away);
        if (a < .01) discard;
        float light = smoothstep(.12, .98, dot(c.rgb, vec3(.3, .55, .15)) / max(c.a, .05));
        vec3 tone = mix(dark, bright, light) * body.w + flash * vec3(.5, .6, .8) * light;
        tone = mix(tone, mist, smoothstep(haze.x, haze.y * 1.35, away) * .8);
        gl_FragColor = vec4(tone, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new T.Mesh(geometry, material)
  mesh.frustumCulled = false
  mesh.renderOrder = 1
  root.add(mesh)
  const tone = new T.Color()
  const found = []
  return {
    update({ run, clock }, { rate, warp }, fog, flash) {
      const time = settings.reduced ? 0 : clock
      const first = floor(run.z / CHUNK)
      found.length = 0
      // Far ones first, so near clouds draw over them.
      for (let c = first + Math.ceil(reach / CHUNK); c >= first - 1; c--) {
        const land = landAt((c + 0.5) * CHUNK * rate + warp)
        for (const [k, r] of (AIR[land] ?? NOTHING).entries()) {
          const count = floor(r.n * (low ? 0.5 : 1) + dice(c, k, 1 + land))
          for (let i = 0; i < count; i++) {
            const q = (n) => dice(c * 3 + run.seed * 0.01, k * 17 + i, n + land * 5)
            found.push({ r, q, z: (c + q(1)) * CHUNK, side: q(2) > 0.5 ? 1 : -1 })
          }
        }
      }
      found.sort((a, b) => b.z - a.z)
      const count = Math.min(MAX, found.length)
      for (let i = 0; i < count; i++) {
        const { r, q, z, side } = found[found.length - count + i]
        const span = (range, n) => range[0] + (range[1] - range[0]) * q(n)
        const wide = span(r.s, 3)
        const pick = r.flat ? 2 + floor(q(4) * 2) : floor(q(4) * 6)
        const tall = wide * (r.flat ?? (pick > 3 ? 1.15 : pick > 1 ? 0.42 : 0.62))
        at.setXYZW(
          i,
          side * span(r.x, 5) + 2 * sin(time * 0.1 + q(6) * PI * 2),
          span(r.y, 7) + 0.8 * sin(time * 0.23 + q(8) * PI * 2),
          -z,
          (pick + 1) * (q(9) > 0.5 ? 1 : -1),
        )
        form.setXYZW(i, wide * (pick > 3 ? 0.75 : 1), tall, r.thick, r.glow ?? 1)
        tone.setHex(r.lit).toArray(lit.array, i * 3)
        tone.setHex(r.shade).toArray(shade.array, i * 3)
      }
      geometry.instanceCount = count
      mesh.visible = count > 0
      for (const a of [at, form, lit, shade]) a.needsUpdate = true
      const u = material.uniforms
      u.time.value = time
      u.mist.value.copy(fog.color)
      u.haze.value.set(fog.near, fog.far)
      u.flash.value = flash
    },
    dispose: () => map.dispose(),
  }
}
