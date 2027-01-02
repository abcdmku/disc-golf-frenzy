import * as T from 'three'
import { bendGLSL, bend } from './arcade-bend.js'
import { landAt, roadDepth } from './arcade-journey.js'

// Cumulus share a colour map. The second atlas holds pairs of thin, backlit
// cloud banks, their density and their lighting in separate channels.
const { floor, sin } = Math
const CHUNK = 30
const NOTHING = []
const SHELF = 0,
  SPRAY = 1,
  ASH = 2,
  GAS = 3
// n: how many per chunk, x: distance to either side, y: height, s: width,
// flat: height as a fraction of width. Cumulus tiles 4 and 5 are tall.
const AIR = {
  1: [
    {
      bank: ASH,
      n: 0.55,
      x: [24, 86],
      y: [1, 7],
      s: [40, 74],
      lit: 0xf3ffd2,
      shade: 0x8fc08a,
      thick: 0.24,
      flat: 0.28,
    },
  ],
  // A thin ledge of dust or spindrift catches the sun between ridges.
  2: [
    {
      bank: ASH,
      n: 0.65,
      x: [35, 70],
      y: [6, 21],
      s: [45, 88],
      lit: 0xffd394,
      shade: 0xa15042,
      thick: 0.34,
      flat: 0.19,
    },
  ],
  3: [
    {
      bank: ASH,
      n: 0.84,
      x: [26, 65],
      y: [4, 16],
      s: [42, 78],
      lit: 0xcceaff,
      shade: 0x6664ab,
      thick: 0.41,
      flat: 0.17,
    },
  ],
  4: [
    {
      bank: ASH,
      n: 0.7,
      x: [64, 128],
      y: [20, 62],
      s: [78, 142],
      lit: 0xd58577,
      shade: 0x21152b,
      thick: 0.9,
      flat: 0.55,
    },
    {
      bank: ASH,
      n: 0.44,
      x: [30, 65],
      y: [22, 55],
      s: [46, 78],
      lit: 0xb7604b,
      shade: 0x1d1325,
      thick: 0.6,
      flat: 0.6,
    },
  ],
  5: [
    {
      bank: SHELF,
      n: 0.56,
      x: [57, 145],
      y: [63, 85],
      s: [168, 242],
      lit: 0xbedcee,
      shade: 0x12263c,
      thick: 0.94,
      flat: 0.32,
    },
    {
      bank: SPRAY,
      n: 1.26,
      x: [30, 84],
      y: [0, 0],
      s: [24, 49],
      lit: 0xf0ffff,
      shade: 0x83b8c8,
      thick: 0.94,
      flat: 0.29,
    },
  ],
  6: [
    // A blue undercast, warm ridges at eye level and rising towers.
    {
      n: 1.56,
      x: [0, 108],
      y: [-67, -56],
      s: [97, 132],
      lit: 0xffecdc,
      shade: 0x6987bb,
      thick: 0.94,
      flat: 0.55,
    },
    {
      n: 0.87,
      x: [54, 101],
      y: [-24, -11],
      s: [60, 98],
      lit: 0xffefe0,
      shade: 0x8498c1,
      thick: 0.95,
      flat: 0.67,
    },
    {
      n: 0.38,
      x: [85, 146],
      y: [8, 36],
      s: [62, 109],
      lit: 0xffebd1,
      shade: 0x788bb7,
      thick: 0.9,
      flat: 1.12,
    },
  ],
  8: [
    {
      bank: ASH,
      n: 0.31,
      x: [78, 148],
      y: [-16, 16],
      s: [72, 158],
      lit: 0xb9723f,
      shade: 0x1c0d14,
      thick: 0.28,
      flat: 0.24,
    },
  ],
  9: [
    {
      bank: GAS,
      n: 0.39,
      x: [117, 163],
      y: [-25, 24],
      s: [137, 209],
      lit: 0xff8dbd,
      shade: 0x41187b,
      thick: 0.81,
      glow: 1.56,
      flat: 0.76,
    },
    {
      bank: GAS,
      n: 0.32,
      x: [66, 137],
      y: [-18, 22],
      s: [93, 147],
      lit: 0x96f8ff,
      shade: 0x20318d,
      thick: 0.76,
      glow: 1.4,
      flat: 0.59,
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
  const reach = low ? 360 : 590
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
  const loader = new T.TextureLoader()
  const base = (import.meta.env?.BASE_URL ?? './') + 'world/sky/'
  const map = loader.load(base + 'clouds.webp')
  const banks = loader.load(base + 'air_banks.webp')
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 2
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      map: { value: map },
      banks: { value: banks },
      time: { value: 0 },
      mist: { value: new T.Color() },
      haze: { value: new T.Vector2() },
      flash: { value: 0 },
      bendCurve: bend.curve,
      bendFrom: bend.from,
    },
    vertexShader: `attribute vec4 at, form; attribute vec3 lit, shade; uniform float time;
      varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away, bank;
      ${bendGLSL}
      void main() {
        vec3 center = at.xyz;
        float pic = abs(at.w) - 1.;
        bank = step(6., pic);
        body = form;
        if (pic >= 8. && pic < 10.) {
          // Foam trails off in the troughs, then lifts and fans downwind
          // as the actual wave below it crests (see groundAt in arcade-world).
          float x = center.x, z = center.z;
          float swell = 3.2 * sin(z * .07 + time * 1.3 + x * .03) + 2.4 * sin(x * .09 - time * 1.1 + z * .04) + 1.2 * sin((x + z) * .19 + time * 2.);
          float crest = smoothstep(-2., 3.8, swell);
          body.y *= .51 + .87 * crest;
          body.z *= .3 + .7 * crest;
          center.y = -7. + swell + body.y * .18;
        } else {
          center.xy += vec2(2. * sin(time * .1 + at.z), .8 * sin(time * .23 + at.x));
        }
        vec3 c = bent(center); vec4 v = viewMatrix * vec4(c, 1.); away = -v.z;
        v.xy += position.xy * body.xy * .5; gl_Position = projectionMatrix * v;
        own = position.xy; vec2 q = vec2(position.x * sign(at.w), -position.y) * .5 + .5;
        vec2 grid = mix(vec2(3., 2.), vec2(2., 4.), bank);
        pic -= bank * 6.;
        uv2 = (vec2(mod(pic, grid.x), floor(pic / grid.x)) + q) / grid; uv2.y = 1. - uv2.y;
        bright = lit; dark = shade;
        if (bank < .5) {
          // Warm upper rim, cool shadow below. Keep the direction of
          // sunlight fixed even on mirrored atlas tiles.
          float sun = .5 + .34 * position.y - .16 * position.x;
          bright *= mix(vec3(.42,.52,.75), vec3(1.1,1.,.91), sun);
          dark *= .63 + .54 * sun;
        }
      }`,
    fragmentShader: `uniform sampler2D map, banks; uniform vec3 mist; uniform vec2 haze; uniform float time, flash; varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away, bank;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        // Torn, drifting edges around the solid heart of the cloud.
        vec2 p = own * vec2(body.x, body.y) * .09; float n = value(p + time * .12) * .6 + value(p * 2.7 - time * .1) * .4;
        vec2 push = (vec2(n, value(p + 31.)) - .5) * .035;
        vec4 c = bank > .5 ? texture2D(banks, uv2 + push * vec2(.19, .1)) : texture2D(map, uv2 + push * vec2(.33, .5));
        float a = mix(smoothstep(.06 + .5 * n, .95, c.a), c.a, bank) * body.z;
        a *= 1. - smoothstep(.93, 1., max(abs(own.x), abs(own.y)));
        a *= smoothstep(6., 34., away) * (1. - smoothstep(${(reach * 0.72).toFixed(1)}, ${reach.toFixed(1)}, away));
        if (a < .01) discard;
        float light = c.r;
        if (bank < .5) {
          // The atlas stores straight colour. Recover the middle greys
          // without blowing out wisps by dividing them by their alpha.
          float cloud = dot(c.rgb, vec3(.3, .55, .15));
          float fleck = n - .5;
          light = (.63 * cloud + .24 * sqrt(cloud)) * (.83 + .17 * own.y)
                + .22 * fleck + .09 * (1. - c.a);
          a *= clamp(.91 + .14 * n + .15 * own.y, .6, 1.);
        }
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
  let last = ''
  return {
    update({ run, clock }, { z: road, rate, warp }, fog, flash) {
      const u = material.uniforms
      u.time.value = settings.reduced ? 0 : clock
      u.mist.value.copy(fog.color)
      u.haze.value.set(fog.near, fog.far)
      u.flash.value = flash
      const first = floor(road / CHUNK)
      const key = [first, rate, warp, run.seed].join()
      if (key === last) return
      last = key
      found.length = 0
      // Far ones first, so near clouds draw over them.
      for (let c = first + Math.ceil(reach / CHUNK); c >= first - 1; c--) {
        const depth = roadDepth((c + 0.5) * CHUNK, rate, warp)
        const land = landAt(depth)
        const progress = depth - land
        for (const [k, r] of (AIR[land] ?? NOTHING).entries()) {
          const count = floor(r.n * (low ? 0.5 : 1) + dice(c, k, 1 + land))
          for (let i = 0; i < count; i++) {
            const q = (n) => dice(c * 3 + run.seed * 0.01, k * 17 + i, n + land * 5)
            const z = (c + q(1)) * CHUNK
            let side = q(2) > 0.5 ? 1 : -1
            let rise = 0
            if (land === 6) {
              // One side rises while the other opens out. Leave a window
              // onto the pod at .37 and the two rays at .78.
              if (k > 0 && progress < 0.41) side = 1
              else if (k > 0 && progress > 0.51 && progress < 0.83) side = -1
              rise = 9 * sin(z * 0.021 + side) + 5 * sin(z * 0.034)
            } else if (land === 8) {
              // The plane of dust tips over with the two debris fields.
              rise = side * 34 * (1 - 2 * T.MathUtils.smoothstep(progress, 0.37, 0.61))
            } else if (land === 9) {
              // Sweeps of gas run between the three fans of crystal.
              side = k ? -1 : 1
              rise = side * 48 * sin(progress * 9.5 - 1.2)
            }
            found.push({ r, q, z, side, rise })
          }
        }
      }
      found.sort((a, b) => b.z - a.z)
      const count = Math.min(MAX, found.length)
      for (let i = 0; i < count; i++) {
        const { r, q, z, side, rise } = found[found.length - count + i]
        const span = (range, n) => range[0] + (range[1] - range[0]) * q(n)
        const wide = span(r.s, 3)
        const bank = r.bank !== undefined
        const pick = bank
          ? 6 + r.bank * 2 + floor(q(4) * 2)
          : r.flat > 1
            ? 4 + floor(q(4) * 2)
            : floor(q(4) * 4)
        const tall = wide * r.flat
        const width = wide * (!bank && pick > 3 ? 0.75 : 1)
        // Billboards are camera-facing. Leave room for half the image if
        // its height could cover the flight path from the chase camera.
        // Preserve the 15 m lane even after the 2 m wind excursion.
        const y = span(r.y, 7) + rise
        const clear = y - tall / 2 > 28 || y + tall / 2 < -4 ? 0 : width / 2 + 17
        at.setXYZW(i, side * Math.max(clear, span(r.x, 5)), y, -z, (pick + 1) * (q(9) > 0.5 ? 1 : -1))
        form.setXYZW(i, width, tall, r.thick, r.glow ?? 1)
        tone.setHex(r.lit).toArray(lit.array, i * 3)
        tone.setHex(r.shade).toArray(shade.array, i * 3)
      }
      geometry.instanceCount = count
      mesh.visible = count > 0
      for (const a of [at, form, lit, shade]) a.needsUpdate = true
    },
    dispose() {
      map.dispose()
      banks.dispose()
    },
  }
}
