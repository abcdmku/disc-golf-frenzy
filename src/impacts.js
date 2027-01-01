import * as T from 'three'
import { randomStream, terrain } from './courses.js'

const { clamp, smoothstep } = T.MathUtils
const { sin, cos, PI } = Math
const TAU = 2 * PI
const V = T.Vector3
const CHIP = 0,
  BLADE = 1,
  LEAF = 2,
  PUFF = 3,
  DROP = 4,
  GLINT = 5,
  SCUFF = 6
const MAX_PARTICLES = 192
const palette = {
  grass: [0x386426, 0x618d20, 0xbcd855, 0xcee65c, 0x507f35],
  soil: [0x533f22, 0x594529, 0x967248],
  leaves: [0x367b33, 0x599438, 0x8eb637, 0xe5b144],
  wood: [0xaf7441, 0xbe8a46, 0x713d1b],
  sand: [0xd5a86e, 0xffe0a2, 0xf6d4a1, 0xac8351],
  snow: [0xe6f4ff, 0xf9ffff, 0xc9e6ff],
  ice: [0x91ddd9, 0xc9f8ff, 0xf3ffff],
  water: [0x7fdce6, 0xd2fcff, 0xfaffff],
}
const air = new T.Color(0xeafaff)
const boost = {
  speed: new T.Color(0xff731b),
  glide: new T.Color(0x85e8ff),
  turn: new T.Color(0xef9eff),
  wind: new T.Color(0x7affdf),
}
const powerNames = Object.keys(boost)

// Billboards and surface-aligned footprints share a draw. Axis vectors are
// explicit so a leaf can tumble, a droplet can stretch along its velocity,
// and the impression left by a rolling rim stays tangent to the slope.
function makeDebris() {
  const geometry = new T.InstancedBufferGeometry()
  geometry.setAttribute(
    'position',
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  )
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  geometry.instanceCount = 0
  const channel = (name) => {
    const buffer = new T.InstancedBufferAttribute(new Float32Array(MAX_PARTICLES * 4), 4)
    geometry.setAttribute(name, buffer.setUsage(T.DynamicDrawUsage))
    return buffer
  }
  const anchor = channel('anchor'),
    wing = channel('wing'),
    rise = channel('rise'),
    tint = channel('tint')
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: `
      attribute vec4 anchor, wing, rise, tint;
      varying vec2 uvLocal;
      varying float kind, seed, age, lift;
      varying vec4 shade;
      void main(){
        uvLocal = position.xy;
        kind = anchor.w;
        seed = wing.w;
        age = rise.w;
        shade = tint;
        vec3 p = anchor.xyz + position.x * wing.xyz + position.y * rise.xyz;
        lift = p.y - anchor.y;
        vec4 view = viewMatrix * vec4(p, 1.);
        shade.a *= smoothstep(.28, .82, -view.z);
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `
      varying vec2 uvLocal;
      varying float kind, seed, age, lift;
      varying vec4 shade;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * vec3(.1031,.11369,.13787));
        q += dot(q, q.yzx + 19.19);
        return fract((q.x + q.y) * q.z);
      }
      float noise(vec2 p) {
        vec2 a = floor(p), f = fract(p);
        f = f * f * (3. - 2. * f);
        return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),
                   mix(hash(a+vec2(0.,1.)),hash(a+vec2(1.,1.)),f.x),f.y);
      }
      void main(){
        vec2 p = uvLocal;
        vec3 rgb = shade.rgb;
        float alpha = shade.a;
        float r = dot(p,p);
        if (kind < .5) {
          // Facets of an irregular chip of soil, ice or bark.
          float edge = max(dot(abs(p),vec2(.7,.5)),abs(p.x-.4*p.y));
          alpha *= 1. - smoothstep(.75,.94,edge);
          rgb *= p.x + .5*p.y > -.1 ? 1.04 : .58;
        } else if(kind < 2.5) {
          float x = p.x + (.28+seed*.21) * p.y*p.y - .2;
          float width = kind < 1.5 ? (.52-.38*p.y) : .86*(1.-p.y*p.y) + .05*sin(p.y*22.);
          alpha *= 1.-smoothstep(width-.13,width+.04,abs(x));
          rgb *= .85 + .27 * sign(x) + .12*p.y + .32*(1.-smoothstep(0.,.09,abs(x)));
        } else if (kind < 3.5) {
          vec2 q = p*2.2 + vec2(seed*93., seed*26.-age*.7);
          float billow = .58*noise(q)+.29*noise(q*2.3)+.13*noise(q*5.);
          alpha *= smoothstep(.16,.8,billow) * (1.-smoothstep(.01,.92,r));
          alpha *= smoothstep(-.14,.01,lift);
          rgb *= 1.+.28*p.y+.42*(billow-.5);
        } else if (kind < 4.5) {
          alpha *= 1.-smoothstep(.45,1.,r);
          rgb *= .68 + .65*r;
          rgb += .94*(1.-smoothstep(.02,.34,length(p-vec2(.31,.3))));
        } else if (kind < 5.5) {
          vec2 a = abs(p);
          float ray = min(a.x, a.y);
          alpha *= (1.-smoothstep(.0,1.,r)) * min(1.,exp(-9.*r)+.87*exp(-30.*ray));
        } else {
          float grain = noise(p * vec2(6.,9.)+seed*11.);
          alpha *= (1.-smoothstep(.05,.97,r)) * (.35+.95*grain);
        }
        gl_FragColor = vec4(rgb,alpha);
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new T.Mesh(geometry, material)
  mesh.name = 'Surface response'
  mesh.frustumCulled = mesh.visible = false
  mesh.renderOrder = 5
  return {
    mesh,
    begin() {
      geometry.instanceCount = 0
    },
    add(p, position, x, y, t, alpha) {
      if (geometry.instanceCount >= MAX_PARTICLES) return
      const i = geometry.instanceCount++
      anchor.setXYZW(i, position.x, position.y, position.z, p.kind)
      wing.setXYZW(i, x.x, x.y, x.z, p.seed)
      rise.setXYZW(i, y.x, y.y, y.z, t)
      tint.setXYZW(i, p.color.r, p.color.g, p.color.b, alpha)
    },
    end() {
      mesh.visible = geometry.instanceCount > 0
      if (mesh.visible)
        anchor.needsUpdate = wing.needsUpdate = rise.needsUpdate = tint.needsUpdate = true
    },
  }
}

// Three vertices across each strip give waves and vortices a bright crest
// with soft edges. The buffers never grow during a flight.
function makeStrips() {
  const geometry = new T.BufferGeometry()
  const positions = new T.BufferAttribute(new Float32Array(480 * 9), 3).setUsage(T.DynamicDrawUsage)
  const colors = new T.BufferAttribute(new Float32Array(480 * 12), 4).setUsage(T.DynamicDrawUsage)
  const indices = new T.BufferAttribute(new Uint16Array(480 * 12), 1).setUsage(T.DynamicDrawUsage)
  geometry.setIndex(indices)
  geometry.setAttribute('position', positions)
  geometry.setAttribute('color', colors)
  const mesh = new T.Mesh(
    geometry,
    new T.MeshBasicMaterial({
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      vertexColors: true,
      forceSinglePass: true,
    }),
  )
  mesh.name = 'Edge vortices and spray'
  mesh.frustumCulled = mesh.visible = false
  mesh.renderOrder = 4
  let n, cursor
  return {
    mesh,
    begin() {
      n = cursor = 0
    },
    point(first, center, span, color, alpha) {
      if (n + 3 > positions.count) return
      if (!first) {
        for (let j = n; j < n + 2; j++) {
          const index = indices.array
          index[cursor++] = j - 3
          index[cursor++] = j
          index[cursor++] = j - 2
          index[cursor++] = j - 2
          index[cursor++] = j
          index[cursor++] = j + 1
        }
      }
      for (let side = -1; side <= 1; side++) {
        positions.setXYZ(n, center.x + span.x * side, center.y + span.y * side, center.z + span.z * side)
        colors.setXYZW(n, color.r, color.g, color.b, side === 0 ? alpha : 0)
        n++
      }
    },
    end() {
      mesh.visible = cursor > 0
      if (!mesh.visible) return
      geometry.setDrawRange(0, cursor)
      positions.needsUpdate = colors.needsUpdate = indices.needsUpdate = true
    },
  }
}

export function createImpacts(scene, hole, settings, mode) {
  const debris = makeDebris(),
    strips = makeStrips()
  scene.add(debris.mesh, strips.mesh)
  const particles = Array.from({ length: MAX_PARTICLES }, () => ({
    born: -100,
    life: 0,
    origin: new V(),
    velocity: new V(),
    color: new T.Color(),
  }))
  const up = new V(),
    forward = new V(),
    side = new V(),
    x = new V(),
    y = new V(),
    p = new V()
  const screenX = new V(),
    screenY = new V(),
    lastSkid = new V()
  const wind = new V(hole.weather.wind.x, 0, -hole.weather.wind.z)
  const wet = ['rain', 'hurricane'].includes(hole.weather.type)
  const pools = hole.hazards.filter((h) => h.type === 'water')
  let active, density, now, settle, cursor, eventIndex, lastSurface, splash, lastContact, previous

  // Launch in simulation coordinates, reflecting z only at the visual boundary.
  function particle(kind, origin, random, born, color, width, length, opacity, life) {
    const d = particles[cursor++ % MAX_PARTICLES]
    d.kind = kind
    d.origin.set(origin.x, origin.y, -origin.z)
    d.velocity.set(0, 0, 0)
    d.born = born
    d.color.setHex(color)
    d.width = width
    d.length = length
    d.seed = random()
    d.alpha = opacity
    d.life = life
    d.gravity = 9.81
    d.drag = 1
    return d
  }

  function contact(e) {
    if (!e.pos || !e.vel || !e.material) return
    const { material: m, time, pos, vel } = e
    if (m === 'ravine' || m === 'out' || m === 'recovery') return
    // The solver also emits skip / bounce / roll on the same contact tick.
    if (time === lastContact?.time && m === lastContact.material) return
    lastContact = e
    const energy = clamp(e.strength ?? 0.6, 0.08, 1)
    const random = randomStream((hole.seed ^ Math.round(time * 10000)) >>> 0)
    const pick = (colors) => colors[Math.floor(random() * colors.length)]
    const count = (n) => Math.round(n * density * (0.54 + 0.46 * energy))
    if (m === 'chain' || m === 'steel') {
      if (settings.reduced) return
      if (e.type === 'chains') {
        // Fan out from the contact point, leaving the centre clear as the
        // chain curtain swings back and the disc drops into the tray.
        const n = count(34)
        for (let i = 0; i < n; i++) {
          const theta = (TAU * (i + random() * 0.44)) / n
          const speed = 1.6 + random() * 2.3
          const shine = i % 3 === 0
          const size = shine ? 0.048 + random() * 0.042 : 0.019 + random() * 0.013
          const d = particle(
            shine ? GLINT : CHIP,
            pos,
            random,
            time + random() * 0.12,
            pick([0xffdc39, 0xfff5c9, 0xffad28, 0x71ffd7]),
            size,
            shine ? size : size * 1.6,
            1,
            0.55 + random() * 0.5,
          )
          d.velocity.set(cos(theta) * speed, 1.5 + random() * 2.5, sin(theta) * speed * 0.62)
          d.drag = 2
          d.gravity = shine ? 2.9 : 4.7
        }
      }
      for (let i = 0; i < count(m === 'chain' ? 6 : 3); i++) {
        const size = (i === 0 ? 0.12 : 0.032 + 0.042 * random()) * (0.73 + 0.37 * energy)
        const d = particle(GLINT, pos, random, time + i * 0.032, 0xfff8d9, size, size, 0.95, 0.19)
        if (i > 0) {
          const theta = random() * TAU
          d.origin.x += cos(theta) * 0.17
          d.origin.z += sin(theta) * 0.17
          d.origin.y += (random() - 0.5) * 0.32
        }
        d.gravity = 0
      }
      return
    }

    const water = m === 'water',
      wood = m === 'wood',
      grass = m === 'grass'
    const powder = m === 'snow' || m === 'sand'
    if (!water && !wood) {
      lastSurface = m
      lastSkid.set(pos.x, 0, pos.z)
    }
    if (water) splash = e
    const colors = palette[m] || palette.soil
    const n = count(water ? 135 : wood ? 27 : powder ? 35 : 23)
    for (let i = 0; i < n; i++) {
      const theta = random() * TAU
      const impulse = (0.5 + energy) * (0.2 + 0.8 * random())
      const spray = water || (wet && grass && i % 3 === 0)
      const leaf = wood && i % 3 === 0
      const blade = grass && !spray && i % 3 !== 0
      const type = leaf ? LEAF : blade ? BLADE : spray ? DROP : CHIP
      const tint = pick(
        leaf ? palette.leaves : spray ? palette.water : grass && !blade ? palette.soil : colors,
      )
      const size = (leaf ? 0.042 : blade ? 0.011 : spray ? 0.009 : 0.013) * (0.43 + random())
      const strength = impulse * (water ? 2.4 : wood ? 2.2 : 1.7)
      const d = particle(
        type,
        pos,
        random,
        time,
        tint,
        size,
        size * (blade ? 3.8 : leaf ? 1.8 : 1.15),
        0.95,
        0.45 + 0.45 * random(),
      )
      const carry = water ? 0.095 : wood ? 0.025 : 0.145
      d.velocity.set(
        vel.x * carry + cos(theta) * strength,
        (water ? 3.9 : 2.4) * impulse * (0.45 + 0.6 * random()) + 0.35,
        -vel.z * carry + sin(theta) * strength,
      )
      d.origin.y += 0.03
      if (leaf) {
        d.life = 1.65
        d.gravity = 2.3
        d.origin.y += 0.35 + random() * 0.43
        d.velocity.y *= 0.3
        d.velocity.addScaledVector(wind, 0.2)
      }
      if (spray) d.drag = 0.65
    }

    const dust = water
      ? 0xcbf5ff
      : wood
        ? 0xe8d191
        : m === 'sand'
          ? 0xffdda9
          : powder || m === 'ice'
            ? 0xf5fdff
            : 0xd4c087
    const intensity = powder ? 0.27 : water ? 0.21 : wet ? 0.08 : wood ? 0.19 : 0.17
    for (let i = 0; i < count(powder || water ? 14 : 6); i++) {
      const r = (powder ? 0.47 : 0.35) * (0.47 + energy * 0.5) * (0.75 + random() * 0.65)
      const d = particle(PUFF, pos, random, time, dust, r, r * 0.82, intensity, 0.35 + random() * 0.56)
      d.gravity = 0
      d.drag = 3
      d.velocity.set(
        vel.x * 0.1 + random() * 2 - 1,
        0.25 + random() * 1.3,
        -vel.z * 0.1 + random() * 2 - 1,
      )
      d.velocity.addScaledVector(wind, 0.22)
    }
    if (water) {
      // A collar of aerated foam spreads out from the point of impact as
      // the larger drops fall back. It is tied to the water, not the disc.
      for (let i = 0; i < count(36); i++) {
        const a = i * 2.39996 + random() * 0.24
        const size = 0.105 + random() * 0.09
        const d = particle(
          PUFF,
          pos,
          random,
          time,
          0xf4ffff,
          size,
          size * 0.68,
          0.61,
          0.42 + random() * 0.31,
        )
        const velocity = (1.35 + random() * 1.25) * (0.6 + 0.45 * energy)
        d.gravity = 1.9
        d.drag = 2.6
        d.velocity.set(sin(a) * velocity, 0.4 + 0.48 * random(), cos(a) * velocity)
      }
    }
  }

  // Deposit marks by distance instead of by frame. Shorter, thinner trails
  // on cut rolls give a visual cue to which side of the rim hit first.
  function scuff(f) {
    if (!lastSurface || settings.reduced) return
    const { x: x1, z: z1 } = f.pos
    // Never draw a line connecting the lifted and grounded parts of a skip.
    if (!f.grounded || f.surface === 'water' || f.penalty) {
      lastSkid.set(x1, 0, z1)
      return
    }
    const dx = x1 - lastSkid.x,
      dz = z1 - lastSkid.z
    const length = Math.hypot(dx, dz)
    if (length < 0.095) return
    const count = Math.min(10, Math.ceil(length / 0.13))
    const random = randomStream(hole.seed ^ f.tick)
    const m = f.surface || lastSurface
    const color = m === 'ice' ? 0xeaffff : m === 'snow' ? 0x749ac5 : m === 'grass' ? 0x39591e : 0x845332
    for (let i = 1; i <= count; i++) {
      const sx = lastSkid.x + (dx * i) / count,
        sz = lastSkid.z + (dz * i) / count
      const at = { x: sx, y: terrain(hole, sx, sz) + 0.014, z: sz }
      const d = particle(
        SCUFF,
        at,
        random,
        now,
        color,
        (f.rolling ? 0.034 : 0.098) * (0.9 + 0.3 * random()),
        0.17,
        0.22,
        0.95,
      )
      d.velocity.set(dx / length, 0, -dz / length)
      if (random() < density * 0.73 && m !== 'ice') {
        const chip = particle(
          m === 'grass' ? BLADE : CHIP,
          at,
          random,
          now,
          palette[m]?.[0] ?? 0x604322,
          0.007,
          0.019,
          0.79,
          0.25,
        )
        chip.velocity.set(random() - 0.5, random() * 0.95 + 0.23, random() - 0.5)
      }
    }
    lastSkid.set(x1, 0, z1)
  }

  function animateParticles(camera) {
    screenX.setFromMatrixColumn(camera.matrixWorld, 0)
    screenY.setFromMatrixColumn(camera.matrixWorld, 1)
    for (const d of particles) {
      const t = now - d.born
      if (t < 0 || t >= d.life) continue
      const u = t / d.life,
        spin = d.seed * TAU + t * (d.seed - 0.5) * 26
      let alpha = d.alpha * (1 - smoothstep(u, 0.45, 1))
      p.copy(d.origin)
      if (d.kind === SCUFF) {
        y.copy(d.velocity)
        x.set(-y.z, 0, y.x)
        for (const tangent of [x, y]) {
          tangent.y =
            (terrain(hole, p.x + 0.1 * tangent.x, -p.z - 0.1 * tangent.z) -
              terrain(hole, p.x - 0.1 * tangent.x, -p.z + 0.1 * tangent.z)) *
            5
        }
        x.multiplyScalar(d.width)
        y.multiplyScalar(d.length)
      } else {
        const drag = Math.exp(-d.drag * t)
        p.addScaledVector(d.velocity, (1 - drag) / d.drag)
        p.y -= d.gravity * 0.5 * t * t
        if (d.kind !== PUFF && d.kind !== GLINT && p.y < terrain(hole, p.x, -p.z)) continue
        let r = d.width,
          h = d.length,
          theta = spin
        if (d.kind === DROP) {
          forward.copy(d.velocity).multiplyScalar(drag)
          forward.y -= d.gravity * t
          theta = Math.atan2(-forward.dot(screenX), forward.dot(screenY))
          h += 0.003 * forward.length()
        } else if (d.kind === PUFF) {
          theta = d.seed * TAU + u * 0.45
          r *= 0.46 + u
          h *= 0.46 + u
          alpha *= 1 - u
        } else if (d.kind === GLINT) {
          theta = 0.28
          alpha *= sin(PI * u)
          r *= 0.55 + 0.5 * sin(PI * u)
        } else {
          r *= 0.23 + 0.77 * Math.abs(sin(spin * 1.39))
          if (d.kind === LEAF) p.x += 0.18 * t * sin(spin)
        }
        x.copy(screenX)
          .multiplyScalar(cos(theta) * r)
          .addScaledVector(screenY, sin(theta) * r)
        y.copy(screenY)
          .multiplyScalar(cos(theta) * h)
          .addScaledVector(screenX, -sin(theta) * h)
      }
      debris.add(d, p, x, y, u, alpha)
    }
  }

  function ripples() {
    const t = now - splash.time
    if (t > 1.53) return
    const pos = splash.pos
    const size = 0.59 + 0.41 * clamp(splash.strength ?? 1, 0, 1)
    for (let i = 0; i < 3; i++) {
      const age = t - 0.115 * i
      if (age < 0 || age >= 1.3) continue
      const r = 0.14 + size * age * (1.93 - age * 0.48)
      for (let k = 0; k <= 72; k++) {
        const a = (TAU * k) / 72,
          c = cos(a),
          s = sin(a)
        const radius = r * (1 + 0.022 * sin(7 * a + age * 11) + 0.012 * sin(17 * a - age * 9))
        p.set(pos.x + c * radius, 0, -pos.z + s * radius)
        p.y = terrain(hole, p.x, -p.z) + 0.026
        let opacity = pools.length ? 0 : 1
        for (const pool of pools) {
          const distance = (p.x - pool.x) ** 2 + (p.z + pool.z) ** 2
          opacity = Math.max(opacity, 1 - smoothstep(distance, (pool.r * 0.86) ** 2, pool.r ** 2))
        }
        x.set(c, 0, s).multiplyScalar(0.021 + 0.032 * age)
        strips.point(
          k === 0,
          p,
          x,
          air,
          opacity * (0.7 - i * 0.15 + 0.1 * sin(14 * a + age * 8)) * (1 - smoothstep(age, 0.08, 1.3)),
        )
      }
    }
    if (t > 0.34 || settings.reduced) return
    // Break the upper lip of the ejected sheet into thin fingers.
    for (let k = 0; k <= 176; k++) {
      const a = (TAU * k) / 176,
        c = cos(a),
        s = sin(a)
      const r = 0.09 + t * size * (1.5 + 0.18 * sin(a * 7) + 0.24 * cos(a * 17)) + 0.022 * cos(a * 32)
      const h =
        0.19 *
        size *
        sin((PI * t) / 0.34) *
        (0.61 + 0.19 * sin(a * 11) + 0.24 * sin(29 * a + 0.3) + 0.13 * sin(a * 47))
      p.set(pos.x + c * r, 0, -pos.z + s * r)
      p.y = terrain(hole, p.x, -p.z) + 0.023 + h
      x.set(0.088 * c, h, 0.088 * s)
      strips.point(k === 0, p, x, air, 0.45 * (1 - t / 0.34))
    }
  }

  // Opposite rim vortices trail the disc in its actual bank plane. Fade them
  // at low airspeed and clip the wake before it can intersect the chase lens.
  function wake(f, model, camera) {
    if (f.landed || f.done || settings.reduced || !model?.visible) return
    const speed = f.airspeed ?? Math.hypot(f.vel.x, f.vel.y, f.vel.z)
    const power = mode === 'frenzy' && powerNames.find((k) => f.active[k] > 0)
    const color = boost[power] || air
    const launch = 1 - smoothstep(f.time, 0.05, 0.49)
    const intensity = smoothstep(speed, 7, 22) * (0.64 + 0.24 * launch + (power ? 0.35 : 0)) * density
    if (intensity < 0.03 || f.time <= 0) return
    const radius = model.scale.x
    const origin = model.position
    const length = Math.min(speed * f.time, camera.position.distanceTo(origin) * 0.67, speed * 0.108)
    const spin = Math.abs(f.spinRate)
    forward.set(f.vel.x, f.vel.y, -f.vel.z).normalize()
    up.set(0, 1, 0).applyQuaternion(model.quaternion)
    side.crossVectors(forward, up).normalize()
    up.crossVectors(side, forward).normalize()
    for (const sign of [-1, 1]) {
      const strands = settings.quality === 'low' ? 1 : 2
      for (let strand = 0; strand < strands; strand++) {
        const phase = -f.time * 8 + sign * 0.7 + strand * PI
        const tint = strand ? air : color
        const size = strand ? 0.004 : power ? 0.019 : 0.011
        for (let i = 0; i <= 24; i++) {
          const t = i / 24
          const a = phase + t * spin * 0.115
          const curl = t * (0.034 + 0.058 * intensity)
          const width = radius * (1 + 0.36 * t) + cos(a) * curl
          p.copy(origin)
            .addScaledVector(forward, -t * length)
            .addScaledVector(side, width * sign)
            .addScaledVector(up, curl * sin(a) - 0.09 * t * t)
          // The eye and disc are nearly in line. Keep the optical width
          // perpendicular to the wake even during high-bank turnover shots.
          y.subVectors(p, camera.position)
          x.crossVectors(y, forward)
            .normalize()
            .multiplyScalar(size * (1 + 0.4 * t))
          strips.point(i === 0, p, x, tint, intensity * (strand ? 0.57 : 1) * (1 - t) ** 1.12)
        }
      }
      // A pair of short, asymmetric highlights trace the spinning lip.
      for (let i = 0; i <= 20; i++) {
        const t = i / 20
        const a = f.spin * 0.125 + (sign === 1 ? PI : 0) + t * 1.52
        x.copy(side).multiplyScalar(cos(a)).addScaledVector(forward, sin(a))
        p.copy(origin)
          .addScaledVector(x, radius * 1.055)
          .addScaledVector(up, radius * 0.038)
        x.multiplyScalar(radius * 0.076).addScaledVector(up, radius * 0.042)
        strips.point(i === 0, p, x, color, sin(PI * t) * intensity * clamp(spin / 65, 0, 1))
      }
    }
  }

  function update(camera, dt, f, model) {
    debris.begin()
    strips.begin()
    if (f !== active || (f && f.time < previous)) {
      active = f
      settle = cursor = eventIndex = 0
      lastContact = lastSurface = splash = null
      particles.forEach((d) => (d.life = 0))
    }
    previous = f?.time
    const quality = settings.quality === 'low' ? 0.53 : settings.quality === 'medium' ? 0.78 : 1
    density = quality * clamp(settings.particles ?? 1, 0, 1) * (settings.reduced ? 0.28 : 1)
    if (f && density > 0) {
      now = f.time + settle
      if (f.done) settle += clamp(dt, 0, 0.125)
      while (eventIndex < f.events.length) contact(f.events[eventIndex++])
      scuff(f)
      animateParticles(camera)
      if (splash) ripples()
      wake(f, model, camera)
    }
    debris.end()
    strips.end()
  }
  function dispose() {
    for (const mesh of [debris.mesh, strips.mesh]) {
      scene.remove(mesh)
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
  }
  return { update, dispose }
}
