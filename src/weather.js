import * as THREE from 'three'
import { windAt } from './physics.js'
import { randomStream } from './courses.js'

const TAU = Math.PI * 2
const { clamp, lerp } = THREE.MathUtils

// A single, camera-wrapped volume. All the drops (or flakes, or drifting
// petals) share one quad and advance on the GPU, even at maximum density.
function makeParticles(kind, count, random) {
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  )
  const seeds = Float32Array.from({ length: count * 4 }, random)
  geometry.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds, 4))
  geometry.instanceCount = count

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    defines: { [kind]: 1 },
    uniforms: {
      time: { value: 0 },
      opacity: { value: 1 },
      drift: { value: new THREE.Vector2() },
      wind: { value: new THREE.Vector2() },
    },
    vertexShader: `
      attribute vec4 seed;
      uniform float time, opacity;
      uniform vec2 drift, wind;
      varying vec2 local;
      varying vec4 tint;
      void main() {
        const vec3 box = vec3(42.0, 20.0, 42.0);
        float phase = seed.w * 6.2831853;
        vec3 p = seed.xyz * box;
        p.xz += drift;
        vec2 halfSize, axis;
        #ifdef RAIN
          float fall = 14.0 + 5.0 * seed.w;
          p.y -= time * fall;
          vec3 v = mat3(viewMatrix) * vec3(wind.x, -fall, wind.y);
          axis = normalize(v.xy + vec2(0.001, 0.0));
          halfSize = vec2(0.012, 0.16 + length(v.xy) * 0.004);
          tint = vec4(0.75, 0.97, 1.0, 0.46 + 0.18 * seed.z);
          #ifdef BANDS
            // Successive curtains sweep in at an oblique angle.
            float band = sin(dot(p.xz, vec2(0.36, 0.29)) - time * 2.3);
            tint.a *= 0.43 + 0.57 * smoothstep(-0.65, 0.55, band);
          #endif
        #else
          float angle = phase + time * (0.55 + seed.x);
          p.xz += vec2(sin(angle), cos(angle * 1.5)) * 0.53;
          axis = vec2(cos(angle), sin(angle));
          #ifdef SNOW
            p.y -= time * (1.05 + 1.65 * seed.w);
            halfSize = vec2(0.019 + 0.041 * seed.w);
            tint = vec4(0.96, 0.99, 1.0, 0.84);
          #else
            p.y += sin(angle * 0.8) * 0.45 - time * 0.3;
            halfSize = vec2(0.029, 0.075) * (0.5 + seed.w);
            halfSize.x *= 0.35 + 0.65 * abs(cos(angle * 2.0));
            tint = mix(vec4(1.0, 0.73, 0.19, 0.78),
                       vec4(1.0, 0.99, 0.8, 0.86), seed.z);
          #endif
        #endif
        vec3 offset = mod(p - cameraPosition, box) - box * 0.5;
        vec3 view = mat3(viewMatrix) * offset;
        float d = length(view);
        // Avoid large flakes over the disc and soften the volume boundaries.
        tint.a *= opacity * smoothstep(1.5, 4.5, d) * (1.0 - smoothstep(14.0, 21.0, d));
        tint.a *= 1.0 - smoothstep(7.0, 10.0, abs(offset.y));
        local = position.xy;
        vec2 quad = local * halfSize;
        view.xy += axis * quad.y + vec2(axis.y, -axis.x) * quad.x;
        gl_Position = projectionMatrix * vec4(view, 1.0);
      }`,
    fragmentShader: `
      varying vec2 local;
      varying vec4 tint;
      void main() {
        #ifdef RAIN
          float mask = smoothstep(-1.0, 0.7, local.y);
        #else
          float mask = 1.0 - smoothstep(0.56, 1.0, dot(local, local));
        #endif
        gl_FragColor = vec4(tint.rgb, tint.a * mask);
        #include <colorspace_fragment>
      }`,
  })

  const mesh = new THREE.Mesh(geometry, material)
  mesh.name = 'Airborne particles'
  mesh.frustumCulled = false
  mesh.renderOrder = 4
  return mesh
}

// A ragged cloud deck above the core, with low dust puffs at ground level.
// Bake the overcast lighting into the facets so the clouds also work at dusk.
function makeClouds(random) {
  const geo = new THREE.DodecahedronGeometry(1)
  const normals = geo.getAttribute('normal')
  const colors = []
  for (let i = 0; i < normals.count; i++) {
    const light = 0.63 + 0.37 * normals.getY(i)
    colors.push(light, light, light)
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  const clouds = new THREE.InstancedMesh(
    geo,
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
    }),
    39,
  )
  const shape = new THREE.Object3D()
  for (let i = 0; i < clouds.count; i++) {
    const a = (TAU * i) / 13
    const dust = i < 13
    const radius = (dust ? 2 : i < 26 ? 11 : 4) + random() * (dust ? 1 : 3)
    const height = dust ? 0.22 + random() * 0.26 : 26 + random() * 2.2
    shape.position.set(Math.cos(a) * radius, height, Math.sin(a) * radius)
    shape.rotation.set(0.1 * random(), a * 2.7, 0.14 * random())
    shape.scale.set(4.7 + random() * 2.8, 1.9 + random() * 1.7, 4.5 + random() * 1.5)
    if (dust) shape.scale.multiplyScalar(0.2)
    shape.updateMatrix()
    clouds.setMatrixAt(i, shape.matrix)
    clouds.setColorAt(i, new THREE.Color(dust ? 0xada7bd : 0x8896c8))
  }
  return clouds
}

// Shape the funnel in its own space so its base can follow the *same*
// vortex that applies forces to the disc. Helical bands travel up the wall.
function makeVortex(random, distanceToPin) {
  const group = new THREE.Group()
  const height = clamp(distanceToPin / 152, 0.52, 1)
  group.name = 'Tornado'
  const surface = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      time: { value: 0 },
      opacity: { value: 1 },
    },
    vertexShader: `
      uniform float time;
      varying vec2 coord;
      varying float sun;
      void main() {
        coord = uv;
        float h = uv.y, theta = uv.x * 6.2831853;
        vec2 center = vec2(sin(5.0 * h + 1.1 * time),
                           cos(6.0 * h + 1.3 * time)) * (1.8 * h);
        center.x += 1.8 * h * h;
        float r = 0.88 + 2.8 * h + 9.5 * h * h * h;
        r += 1.8 * exp(-h * 23.0);
        r *= 1.0 + 0.095 * sin(3.0 * theta + 18.0 * h - time * 4.1)
                 + 0.056 * sin(6.0 * theta - 21.0 * h + time * 4.8);
        vec3 p = vec3(0.0, 30.0 * h - 0.46, 0.0);
        p.xz = position.xz * r + center;
        sun = 0.5 + 0.5 * dot(position.xz, vec2(-0.86, 0.5));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      uniform float time, opacity;
      varying vec2 coord;
      varying float sun;
      void main() {
        float height = coord.y;
        float loop = 8.5 * sqrt(height + 0.022) - 2.0 * coord.x - time * 0.84;
        float swirl = sin(coord.x * 18.84956 + height * 25.0 - time * 6.0);
        float band = fract(loop + 0.084 * swirl);
        float trim = smoothstep(0.86, 0.91, band) - smoothstep(0.96, 1.0, band);
        vec3 dusk = vec3(0.036, 0.038, 0.14), sky = vec3(0.28, 0.38, 0.65);
        vec3 color = mix(dusk, sky, 0.52 * sun + 0.48 * band);
        color += vec3(0.12, 0.54, 0.64) * trim * (0.52 + 0.48 * swirl);
        float fade = smoothstep(0.0, 0.033, height) * (1.0 - smoothstep(0.75, 1.0, height));
        gl_FragColor = vec4(color, opacity * fade * (0.7 + 0.3 * band));
        #include <colorspace_fragment>
      }`,
  })
  const funnel = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 32, 44, true), surface)
  funnel.frustumCulled = false
  const clouds = makeClouds(random)
  group.add(funnel, clouds)

  // A single batch for windborne chips and long wisps. Their paths spiral
  // outward as they rise, fading by shrinking at either end of the orbit.
  const chips = new THREE.InstancedMesh(
    new THREE.OctahedronGeometry(1),
    new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }),
    96,
  )
  const orbits = Array.from({ length: chips.count }, (_, index) => {
    const wisp = index % 3 === 0
    chips.setColorAt(index, new THREE.Color(wisp ? 0xabf5ff : index % 2 ? 0x493462 : 0xf0bc72))
    return {
      offset: random(),
      angle: TAU * random(),
      speed: 0.15 + random() * 0.15,
      radius: 1.7 + 2 * random(),
      size: 0.074 + 0.13 * random(),
      wisp,
    }
  })
  chips.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  chips.frustumCulled = false
  chips.renderOrder = 1
  group.add(chips)
  const transform = new THREE.Object3D()

  function update(camera, center, time, strength, density) {
    group.position.set(center.x, center.y, -center.z)
    const distance = camera.position.distanceTo(group.position)
    const alpha = 0.15 + 0.85 * clamp((distance - 3) / 10, 0, 1)
    const scale = 0.65 + 0.35 * strength
    group.scale.set(scale, height, scale)
    surface.uniforms.time.value = time
    surface.uniforms.opacity.value = alpha * (0.62 + 0.3 * strength)
    clouds.material.opacity = alpha * (0.42 + 0.23 * strength)
    clouds.rotation.y = -time * 0.31
    chips.count = Math.round(orbits.length * density)
    chips.material.opacity = alpha * (0.5 + 0.45 * strength)
    for (let i = 0; i < chips.count; i++) {
      const o = orbits[i]
      const phase = (o.offset + time * o.speed) % 1
      const angle = o.angle - time * o.speed * 16
      const size = o.size * Math.sin(phase * Math.PI)
      const radius = o.radius + phase * phase * 4
      transform.position.set(Math.sin(angle) * radius, 0.2 + 16 * phase ** 2, Math.cos(angle) * radius)
      transform.rotation.set(o.wisp ? 0 : angle, angle, o.wisp ? -0.17 : -angle)
      transform.scale.set(o.wisp ? 8 * size : 1.5 * size, o.wisp ? size * 0.46 : size, size * 0.4)
      transform.updateMatrix()
      chips.setMatrixAt(i, transform.matrix)
    }
    chips.instanceMatrix.needsUpdate = true
  }
  return { group, update }
}

// Thin tapered streamers help the player see changes in wind direction.
// Their paths are world-space and only respawn around the moving camera.
function makeGusts(count, random) {
  const spans = 14
  const geometry = new THREE.BufferGeometry()
  const points = new THREE.BufferAttribute(new Float32Array(count * (spans + 1) * 6), 3)
  points.setUsage(THREE.DynamicDrawUsage)
  const indices = []
  const strands = Array.from({ length: count }, (_, i) => {
    for (let j = 0; j < spans; j++) {
      const a = 2 * (i * (spans + 1) + j)
      indices.push(a, a + 1, a + 2, a + 2, a + 1, a + 3)
    }
    return {
      x: 0,
      y: 0,
      z: 0,
      last: Infinity,
      speed: 0.38 + random() * 0.25,
      phase: random(),
      length: 3 + random() * 6,
    }
  })
  geometry.setAttribute('position', points)
  geometry.setIndex(indices)
  const mesh = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({
      color: 0xd8fcff,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      forceSinglePass: true,
    }),
  )
  mesh.frustumCulled = false
  mesh.renderOrder = 2
  const flow = new THREE.Vector2()
  let lastTime

  function update(camera, time, wind, density, strength) {
    const active = Math.round(count * density)
    // A Wind Change or sharp shift in gust direction should turn the
    // streamers smoothly rather than snapping them across the screen.
    const response = lastTime == null ? 1 : 1 - Math.exp(-7 * (time - lastTime))
    lastTime = time
    flow.set(lerp(flow.x, wind.x, response), lerp(flow.y, -wind.z, response))
    const speed = flow.length()
    mesh.visible = active > 0 && speed > 0.25
    if (!mesh.visible) return
    mesh.material.opacity = (0.21 + 0.21 * strength) * clamp((speed - 0.25) / 2, 0, 1)
    geometry.setDrawRange(0, active * spans * 6)
    const dx = flow.x / speed,
      dz = flow.y / speed
    let index = 0
    for (let i = 0; i < active; i++) {
      const s = strands[i]
      const t = (s.phase + time * s.speed) % 1
      if (t < s.last) {
        s.x = camera.position.x + (random() - 0.5) * 54
        s.z = camera.position.z + (random() - 0.5) * 54
        s.y = camera.position.y + random() * 8 - 1.4
      }
      s.last = t
      const range = Math.hypot(s.x - camera.position.x, s.z - camera.position.z)
      const size = 0.054 * Math.sin(Math.PI * t) * clamp((range - 8) / 7, 0, 1)
      for (let j = 0; j <= spans; j++) {
        const u = j / spans
        const along = (t - 0.5) * (speed + 6) + (u - 0.5) * s.length
        const wave = 0.42 * Math.sin(0.44 * along + t * 2.1)
        const x = s.x + dx * along + dz * wave
        const z = s.z + dz * along - dx * wave
        const y = s.y + wave
        const radius = size * Math.sin(u * Math.PI)
        points.setXYZ(index++, x, y - radius, z)
        points.setXYZ(index++, x, y + radius, z)
      }
    }
    points.needsUpdate = true
  }
  return { mesh, update }
}

// A moving curtain of spindrift or rain across distant terrain. Keeping the
// shell at 22 m leaves near objects clear, including the disc and the chains.
function makeSquall(blizzard, uniforms) {
  const material = new THREE.ShaderMaterial({
    uniforms,
    defines: { BLIZZARD: blizzard ? 1 : 0 },
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    vertexShader: `
      varying vec3 ray;
      void main() {
        ray = position / 22.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      varying vec3 ray;
      uniform vec2 drift;
      uniform float time, opacity;
      void main() {
        vec2 p = ray.xz * 18.0 - drift * 0.65;
        float cover = sin(p.x * 0.23 + p.y * 0.34);
        #if BLIZZARD
          float height = ray.y + 0.03 * sin(p.x - p.y + time);
          float streak = 0.5 + 0.5 * cos(48.0 * height + p.x * 0.4);
          vec3 color = vec3(0.75, 0.94, 1.0);
        #else
          float band = p.x + p.y + ray.y * 8.0;
          float streak = 0.5 + 0.5 * sin(band * 3.0 + sin(band * 1.2));
          vec3 color = vec3(0.026, 0.068, 0.14);
        #endif
        float alpha = (0.23 + 0.12 * cover + 0.065 * streak) * opacity;
        gl_FragColor = vec4(color, alpha * smoothstep(-0.12, 0.08, ray.y));
        #include <colorspace_fragment>
      }`,
  })
  const curtain = new THREE.Mesh(new THREE.SphereGeometry(22, 24, 14), material)
  curtain.renderOrder = -1
  return curtain
}

const densityByWeather = {
  clear: 110,
  overcast: 126,
  breezy: 205,
  snow: 1150,
  rain: 1300,
  tornado: 720,
  hurricane: 3200,
  blizzard: 2700,
}

export function createWeather(scene, hole, settings = {}) {
  const random = randomStream(hole.seed)
  const type = hole.weather.type
  const density = densityByWeather[type]
  const kind = ['snow', 'blizzard'].includes(type)
    ? 'SNOW'
    : ['rain', 'hurricane', 'tornado'].includes(type)
      ? 'RAIN'
      : 'PETAL'
  const particles = makeParticles(kind, density, random)
  if (type === 'hurricane') particles.material.defines.BANDS = 1
  const vortex = type === 'tornado' && makeVortex(random, hole.distance)
  const squall = type === 'blizzard' || type === 'hurricane'
  const curtain = squall && makeSquall(type === 'blizzard', particles.material.uniforms)
  const gusts = (squall || type === 'breezy') && makeGusts(squall ? 56 : 26, random)
  const fog = squall && scene.fog?.isFog ? scene.fog : null
  const fogRange = fog?.far
  const root = new THREE.Group()
  root.name = 'Weather'
  root.add(particles)
  if (curtain) root.add(curtain)
  if (vortex) root.add(vortex.group)
  if (gusts) root.add(gusts.mesh)
  scene.add(root)
  let time = 0
  let strength = 0.2

  function update(camera, dt = 1 / 60, flight, lie) {
    const wind = windAt(hole, flight?.pos ?? lie ?? hole.tee, flight?.time ?? 0, flight)
    const reduced = settings.reduced
    const quality = settings.quality === 'low' ? 0.36 : settings.quality === 'medium' ? 0.65 : 1
    const amount = quality * (reduced ? 0.25 : 1) * clamp(settings.particles ?? 1, 0, 1)
    const step = clamp(dt, 0, 0.1)
    const delta = step * (reduced ? 0.4 : 1)
    time += delta
    strength = lerp(strength, wind.intensity ?? 1, 1 - Math.exp(-4 * step))
    const uniforms = particles.material.uniforms
    uniforms.time.value = time
    uniforms.wind.value.set(wind.x, -wind.z)
    uniforms.drift.value.addScaledVector(uniforms.wind.value, delta)
    uniforms.opacity.value = (reduced ? 0.62 : 1) * (squall ? 0.72 + 0.28 * strength : 1)
    particles.geometry.instanceCount = Math.round(density * amount)
    particles.visible = particles.geometry.instanceCount > 0
    if (vortex && wind.tornado) vortex.update(camera, wind.tornado, time, strength, amount)
    if (gusts) gusts.update(camera, time, wind, amount, strength)
    if (curtain) {
      curtain.position.copy(camera.position)
      curtain.visible = !reduced && settings.quality !== 'low'
    }
    if (fog) {
      // Never engulf the target in the last few metres.
      const limit = Math.max(fog.near + 45, type === 'blizzard' ? 98 : 142)
      fog.far = lerp(fogRange, Math.min(fogRange, limit), strength * (reduced ? 0.28 : 1))
    }
  }

  function dispose() {
    scene.remove(root)
    if (fog) fog.far = fogRange
    root.traverse((node) => {
      node.geometry?.dispose()
      node.material?.dispose()
      if (node.isInstancedMesh) node.dispose()
    })
  }
  return { update, dispose }
}
