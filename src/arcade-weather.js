import * as T from 'three'
import { stretch } from './arcade-journey.js'

// Air for every land: pollen, falling leaves, dust, snow, embers, rain and
// space dust. One draw call. Each fleck lives in a box that wraps around the
// camera, so it never runs out. vel is metres a second, long is the streak.
const AIR = [
  { color: 0xfff6c8, size: 0.05, vel: [0.6, 0.15, 0], long: 0, amount: 0.3 },
  { color: 0xe9d46a, size: 0.11, vel: [0.9, -0.9, 0.3], long: 0, amount: 0.5, flutter: 1 },
  { color: 0xffd9a0, size: 0.06, vel: [5, 0.3, 1], long: 0.05, amount: 0.5 },
  { color: 0xffffff, size: 0.09, vel: [2.2, -4, 1], long: 0, amount: 1, flutter: 0.6 },
  { color: 0xff8a2c, size: 0.1, vel: [1.2, 4.2, 0], long: 0.06, amount: 0.9, flutter: 1, glow: 3 },
  { color: 0xbfe0f2, size: 0.035, vel: [9, -46, 4], long: 0.045, amount: 1 },
  { color: 0xffffff, size: 0.16, vel: [3, 0.4, 0], long: 0.25, amount: 0.35 },
  { color: 0xcfeaff, size: 0.05, vel: [0, 0, 0], long: 0.02, amount: 0.4, glow: 1.5 },
  { color: 0xffc890, size: 0.07, vel: [0.8, 0.4, 0], long: 0.02, amount: 0.8, glow: 1.2 },
  { color: 0xff9cf5, size: 0.08, vel: [0.3, 0.6, 0], long: 0.03, amount: 0.8, flutter: 0.5, glow: 2.4 },
  { color: 0xffffff, size: 0.1, vel: [0, 3, 0], long: 0.03, amount: 0.7, flutter: 2, glow: 2 },
  { color: 0x8ea4d0, size: 0.035, vel: [0, 0.1, 0], long: 0, amount: 0.25 },
]

export function createWeather(root, settings) {
  const count = Math.round((settings.quality === 'low' ? 220 : 700) * (settings.particles ?? 1))
  const quad = new T.InstancedBufferGeometry()
  quad.setAttribute(
    'position',
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  )
  quad.setIndex([0, 1, 2, 0, 2, 3])
  const seeds = new Float32Array(count * 4)
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random()
  quad.setAttribute('seed', new T.InstancedBufferAttribute(seeds, 4))
  const uniforms = {
    time: { value: 0 },
    drift: { value: new T.Vector3() },
    wind: { value: new T.Vector3() },
    tint: { value: new T.Color() },
    shape: { value: new T.Vector4() }, // size, streak, flutter, amount
    rush: { value: 0 },
  }
  const mesh = new T.Mesh(
    quad,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `attribute vec4 seed; uniform float time, rush; uniform vec3 drift, wind; uniform vec4 shape; varying vec2 p; varying float fade;
        void main() {
          p = position.xy; vec3 room = vec3(90., 52., 120.);
          vec3 at = seed.xyz * room + drift;
          at += shape.z * vec3(sin(time * 1.3 + seed.w * 40.), sin(time * .9 + seed.w * 70.) * .6, cos(time * 1.1 + seed.w * 55.));
          vec3 middle = cameraPosition + vec3(0., 4., -46.);
          at = mod(at - middle + room * .5, room) - room * .5 + middle;
          vec3 go = wind * shape.y + vec3(0., 0., rush);
          vec4 a = viewMatrix * vec4(at, 1.), b = viewMatrix * vec4(at - go, 1.);
          vec2 along = a.xy / max(.5, -a.z) - b.xy / max(.5, -b.z); float l = length(along);
          vec2 dir = l > 1e-5 ? along / l : vec2(0., 1.); vec2 side = vec2(-dir.y, dir.x);
          float size = shape.x * (.6 + .8 * seed.w);
          vec4 view = mix(b, a, .5 + .5 * position.y);
          view.xy += (side * position.x + dir * position.y) * size;
          gl_Position = projectionMatrix * view;
          float d = -a.z; fade = smoothstep(1.5, 6., d) * (1. - smoothstep(60., 104., d)) * step(seed.w, shape.w);
          if (d < .5 || -b.z < .5) gl_Position = vec4(2., 2., 2., 1.);
        }`,
      fragmentShader: `uniform vec3 tint; varying vec2 p; varying float fade;
        void main() { float a = (1. - smoothstep(.25, 1., length(p))) * fade; if (a < .01) discard; gl_FragColor = vec4(tint, a * .85);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  )
  mesh.frustumCulled = false
  mesh.renderOrder = 4
  root.add(mesh)
  const from = new T.Color(),
    velocity = new T.Vector3()
  return {
    update({ run, clock, dt }, land, next, t) {
      const a = AIR[land],
        b = AIR[next]
      const mix = (x = 0, y = 0) => x + (y - x) * t
      const still = settings.reduced
      velocity.set(mix(a.vel[0], b.vel[0]), mix(a.vel[1], b.vel[1]), mix(a.vel[2], b.vel[2]))
      if (!still) uniforms.drift.value.addScaledVector(velocity, dt)
      uniforms.time.value = still ? 0 : clock
      uniforms.wind.value.copy(velocity)
      // The cloud flecks have a long exposure. Keep their streaks within
      // the chase view even at the highest speed, leaving wind independent.
      const exposure = mix(a.long, b.long)
      const flying = run.time > 0 && !run.done && !run.warp && !still
      const forward = flying ? run.vz * stretch(run.z, run.rate, run.warpDepth) : 0
      uniforms.rush.value = Math.min(10, forward * exposure)
      uniforms.tint.value
        .set(a.color)
        .multiplyScalar(a.glow ?? 1)
        .lerp(from.set(b.color).multiplyScalar(b.glow ?? 1), t)
      uniforms.shape.value.set(
        mix(a.size, b.size),
        exposure,
        mix(a.flutter, b.flutter),
        mix(a.amount, b.amount) * (still ? 0.3 : 1),
      )
    },
  }
}
