import * as T from 'three'
import { styleOf } from './arcade-style.js'

// Trails, auras and impacts bought with gems. Particles are one instanced
// draw. Auras are small rigs that follow the disc.
const { sin, cos, PI, random, floor, max, min } = Math
const TAU = PI * 2
const DOT = 0,
  BLOCK = 1,
  BUBBLE = 2,
  FLAME = 3,
  SPLAT = 4,
  STREAK = 5
const wild = (a = 1) => (random() - 0.5) * 2 * a
const hue = (h, s = 0.95, l = 0.6) => new T.Color().setHSL(((h % 1) + 1) % 1, s, l)

export function createFlair(scene, settings) {
  const low = settings.quality === 'low'
  const SIZE = low ? 220 : 620
  const quad = new T.InstancedBufferGeometry()
  quad.setAttribute(
    'position',
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  )
  quad.setIndex([0, 1, 2, 0, 2, 3])
  const buffer = (name, n) => {
    const a = new T.InstancedBufferAttribute(new Float32Array(SIZE * n), n).setUsage(T.DynamicDrawUsage)
    quad.setAttribute(name, a)
    return a
  }
  const spot = buffer('spot', 3),
    form = buffer('form', 4),
    tone = buffer('tone', 3)
  const sprites = new T.Mesh(
    quad,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `attribute vec3 spot, tone; attribute vec4 form; varying vec2 p; varying vec3 c; varying vec2 k;
        void main() { p = position.xy; c = tone; k = form.zw; float a = form.y; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * (position.xy * vec2(form.z > 4.5 ? .16 : 1., 1.));
          vec4 v = viewMatrix * vec4(spot, 1.); v.xy += q * form.x; gl_Position = projectionMatrix * v; }`,
      fragmentShader: `varying vec2 p; varying vec3 c; varying vec2 k;
        void main() { float r = length(p), a = 0.; vec3 col = c;
          if (k.x < .5) { a = smoothstep(1., 0., r); a *= a; col += .5 * smoothstep(.45, 0., r); }
          else if (k.x < 1.5) { vec2 b = abs(p); a = step(max(b.x, b.y), .82); col *= .75 + .5 * step(p.x, .5) * step(-.5, p.y); }
          else if (k.x < 2.5) { a = smoothstep(1., .94, r) * (.12 + .9 * smoothstep(.7, .97, r)); a = max(a, smoothstep(.2, .08, length(p - vec2(-.38, .42)))); }
          else if (k.x < 3.5) { float t = atan(p.y, p.x); a = smoothstep(1., .1, r + .12 * sin(t * 3. + c.g * 40.) + .09 * sin(t * 4. - c.g * 90.)); col = mix(col, vec3(2.2, 1.7, .7), smoothstep(.55, .0, r)); }
          else if (k.x < 4.5) { float t = atan(p.y, p.x), rim = .74 + .07 * sin(t * 2. + c.r * 20.) + .07 * sin(t * 5. + c.g * 30.) + .06 * sin(t * 9. + c.b * 40.); a = smoothstep(rim, rim - .12, r); }
          else { a = smoothstep(1., .2, abs(p.x)) * smoothstep(1., .5, abs(p.y)); col += .6; }
          a *= k.y; if (a < .01) discard; gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment> }`,
    }),
  )
  sprites.frustumCulled = false
  sprites.renderOrder = 5
  scene.add(sprites)

  const bits = Array.from({ length: SIZE }, () => ({ life: 0 }))
  let head = 0
  function emit(at, v, o) {
    const b = bits[head++ % SIZE]
    Object.assign(
      b,
      {
        x: at.x,
        y: at.y,
        z: at.z,
        vx: v[0],
        vy: v[1],
        vz: v[2],
        age: 0,
        life: 0.6,
        size: 0.2,
        grow: 0,
        turn: wild(PI),
        spin: 0,
        shape: DOT,
        drag: 1.5,
        fall: 0,
        alpha: 1,
        pull: null,
      },
      o,
    )
    b.color = o.color
  }

  // --- Auras ----------------------------------------------------------------
  const aura = new T.Group()
  scene.add(aura)
  const lit = (hex, power = 1.8) =>
    new T.MeshBasicMaterial({ color: new T.Color(hex).multiplyScalar(power) })
  const rigs = {
    none: () => () => {},
    halo() {
      const rings = [1.05, 1.22, 1.4].map((r, i) => {
        const m = new T.Mesh(
          new T.TorusGeometry(r, 0.022, 8, 80),
          lit([0xffe27a, 0xffffff, 0xffa63c][i]),
        )
        aura.add(m)
        return m
      })
      return (t) =>
        rings.forEach((m, i) =>
          m.rotation.set(
            PI / 2 + 0.5 * sin(t * (1.1 + i * 0.3) + i),
            0.5 * cos(t * (0.9 + i * 0.4) + i * 2),
            t,
          ),
        )
    },
    moons() {
      const moons = [0xd9dee8, 0xffb37a, 0x8fd0ff].map((hex, i) => {
        const m = new T.Mesh(
          new T.IcosahedronGeometry(0.15 - i * 0.028, 3),
          new T.MeshStandardMaterial({
            color: hex,
            roughness: 0.7,
            emissive: hex,
            emissiveIntensity: 0.25,
          }),
        )
        aura.add(m)
        return m
      })
      return (t) =>
        moons.forEach((m, i) => {
          const a = t * (2.2 - i * 0.45) + i * 2.1
          m.position.set(cos(a) * (1.1 + i * 0.2), sin(a + i) * 0.32, sin(a) * (1.1 + i * 0.2))
        })
    },
    static() {
      const N = 5
      const g = new T.BufferGeometry()
      const points = new Float32Array(N * 9 * 2 * 3)
      g.setAttribute('position', new T.BufferAttribute(points, 3))
      const lines = new T.LineSegments(g, lit(0x8fd0ff, 2.6))
      lines.frustumCulled = false
      aura.add(lines)
      let beat = -1
      return (t) => {
        if (floor(t * 18) === beat) return
        beat = floor(t * 18)
        let k = 0
        for (let i = 0; i < N; i++) {
          const a = random() * TAU,
            sweep = 0.7 + random() * 1.1
          let last
          for (let j = 0; j < 10; j++) {
            const u = j / 9,
              r = 0.84 + 0.42 * sin(u * PI) * random()
            const at = [cos(a + u * sweep) * r, wild(0.2) * sin(u * PI), sin(a + u * sweep) * r]
            if (last) {
              points.set([...last, ...at], k)
              k += 6
            }
            last = at
          }
        }
        g.attributes.position.needsUpdate = true
      }
    },
    petals() {
      const shape = new T.Shape()
      shape.moveTo(0, 0)
      shape.bezierCurveTo(0.24, 0.2, 0.2, 0.65, 0, 0.95)
      shape.bezierCurveTo(-0.08, 0.6, -0.1, 0.25, 0, 0)
      const g = new T.ExtrudeGeometry(shape, {
        depth: 0.02,
        bevelSize: 0.012,
        bevelThickness: 0.012,
        bevelSegments: 2,
        curveSegments: 10,
      }).rotateX(-PI / 2)
      const m = new T.MeshPhysicalMaterial({
        color: 0xff4f86,
        roughness: 0.2,
        clearcoat: 1,
        emissive: 0xff1f5e,
        emissiveIntensity: 0.55,
        side: T.DoubleSide,
      })
      const blades = Array.from({ length: 9 }, () => {
        const b = new T.Mesh(g, m)
        aura.add(b)
        return b
      })
      let open = 0
      return (t, run) => {
        open += ((run.done ? 0 : min(1, run.vz / 55)) - open) * 0.06
        blades.forEach((b, i) => {
          const a = (i / blades.length) * TAU + t * (0.8 + open * 3)
          b.position.set(cos(a) * 0.74, -0.03, sin(a) * 0.74)
          b.rotation.set(0, -a - PI / 2 - 0.9 + open * 0.75, 0.15 + open * 0.2)
          b.scale.setScalar(0.45 + 0.65 * open)
        })
      }
    },
    gravity() {
      const disk = new T.Mesh(
        new T.RingGeometry(0.8, 1.95, 96, 1),
        new T.ShaderMaterial({
          transparent: true,
          side: T.DoubleSide,
          depthWrite: false,
          uniforms: { time: { value: 0 } },
          vertexShader:
            'varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
          fragmentShader: `varying vec2 p; uniform float time;
            void main() { float r = length(p), a = atan(p.y, p.x); float s = .5 + .5 * sin(a * 3. + 9. / r - time * 7.); float f = .5 + .5 * sin(a * 11. - 24. / r + time * 11.);
              vec3 c = mix(vec3(.35, .05, 1.), vec3(1., .55, .25), smoothstep(1.5, .85, r)) * (.5 + 1.6 * s * s + .8 * f * f * f); gl_FragColor = vec4(c, smoothstep(1.95, 1.05, r) * (.35 + .65 * s));
              #include <tonemapping_fragment>
              #include <colorspace_fragment> }`,
        }),
      )
      disk.rotation.x = PI / 2
      aura.add(disk)
      return (t) => {
        disk.material.uniforms.time.value = t
        disk.rotation.z = 0.2 * sin(t)
      }
    },
  }
  let worn,
    animate = rigs.none()
  function wear(id) {
    if (worn === id) return
    worn = id
    aura.traverse((o) => {
      o.geometry?.dispose()
      o.material?.dispose()
    })
    aura.clear()
    animate = (rigs[id] ?? rigs.none)()
  }

  // --- Trails ---------------------------------------------------------------
  const ghosts = []
  let debt = 0
  const flat = new T.Vector3(),
    last = new T.Vector3()
  function trail(id, at, dt, t, run, model) {
    const rate = { pixel: 46, bubble: 20, fire: 90, bolt: 26, ink: 44, prism: 110, echo: 0 }[id]
    if (rate === undefined) return
    debt = min(20, debt + dt * rate * (low ? 0.5 : 1) * min(1, run.vz / 20))
    while (debt >= 1) {
      debt--
      const u = random()
      flat.lerpVectors(last, at, u)
      const side = wild(0.55)
      flat.x += side
      if (id === 'pixel')
        emit(flat, [wild(1.2), wild(1), 0], {
          shape: BLOCK,
          size: 0.1 + random() * 0.13,
          color: hue(0.38 + random() * 0.22),
          life: 0.9,
          turn: 0,
          grow: -0.1,
          drag: 0.5,
        })
      else if (id === 'bubble')
        emit(flat, [wild(0.9), 0.6 + random() * 1.3, 0], {
          shape: BUBBLE,
          size: 0.1 + random() * 0.24,
          color: hue(0.5 + random() * 0.3, 0.8, 0.8),
          life: 1.5,
          grow: 0.12,
          drag: 0.8,
        })
      else if (id === 'fire')
        emit(flat, [wild(0.7), 0.8 + random() * 1.8, 1], {
          shape: FLAME,
          size: 0.34,
          color: new T.Color(1.9, 0.5 + random() * 0.35, 0.06),
          life: 0.5,
          grow: -0.4,
          spin: wild(5),
        })
      else if (id === 'bolt')
        emit(flat, [wild(6), wild(6), 0], {
          shape: STREAK,
          size: 0.5 + random() * 0.6,
          color: new T.Color(0.9, 1.5, 2.6),
          life: 0.16,
          drag: 0,
        })
      else if (id === 'ink')
        emit(flat, [wild(1.3), wild(0.8), 0], {
          shape: SPLAT,
          size: 0.16,
          color: hue(0.62 + 0.18 * sin(t * 1.5) + random() * 0.08, 0.9, 0.5),
          life: 1.2,
          grow: 0.55,
          spin: wild(1),
          alpha: 0.75,
        })
      else if (id === 'prism') {
        const k = (side + 0.55) / 1.1
        emit(flat, [side * 1.6, 0, 0], {
          shape: DOT,
          size: 0.17,
          color: hue(k * 0.85, 1, 0.58).multiplyScalar(1.5),
          life: 0.75,
          grow: 0.05,
          drag: 0,
        })
      }
    }
    if (id === 'echo') {
      // Real copies of the disc, fading behind it.
      debt = 0
      if (!ghosts.length)
        for (let i = 0; i < 6; i++) {
          const g = new T.Mesh(
            model.geometry,
            new T.MeshBasicMaterial({ transparent: true, depthWrite: false }),
          )
          g.userData.trail = []
          scene.add(g)
          ghosts.push(g)
        }
      history.unshift([at.x, at.y, at.z, run.time])
      if (history.length > 60) history.pop()
      ghosts.forEach((g, i) => {
        const h = history.find(([, , , when]) => run.time - when >= (i + 1) * 0.045)
        g.visible = !!h
        if (!h) return
        g.position.set(h[0], h[1], h[2])
        g.material.color.copy(hue(0.55 + i * 0.07, 0.9, 0.65)).multiplyScalar(1.3)
        g.material.opacity = 0.42 * (1 - i / 6)
        g.scale.setScalar(1 - i * 0.07)
      })
    }
  }
  const history = []
  const hideGhosts = () => ghosts.forEach((g) => (g.visible = false))

  // --- Impacts ----------------------------------------------------------------
  const centre = new T.Vector3()
  function burst(id, e, big) {
    if (id === 'none' || id === 'confetti') return // the plain hit, and arcade-effects.js
    centre.set(e.x, e.y, -e.z)
    const n = floor((big ? 56 : 30) * (low ? 0.4 : 1) * (settings.particles ?? 1))
    const first = random()
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU,
        s = 4 + random() * 9
      const v = [cos(a) * s, sin(a) * s, -26 - random() * 12]
      if (id === 'paint')
        emit(centre, v, {
          shape: SPLAT,
          size: 0.25 + random() * 0.65,
          color: hue(first + (i % 3) * 0.3, 1, 0.56),
          life: 0.9,
          drag: 3,
          fall: 9,
          grow: 0.3,
        })
      else if (id === 'blocks')
        emit(centre, v, {
          shape: BLOCK,
          size: 0.14 + random() * 0.3,
          color: hue(first + random() * 0.12, 0.9, 0.6),
          life: 1,
          drag: 1.2,
          fall: 20,
          spin: wild(9),
        })
      else if (id === 'works')
        emit(centre, [v[0] * 1.5, v[1] * 1.5, v[2]], {
          shape: i % 4 ? DOT : STREAK,
          size: i % 4 ? 0.2 : 0.7,
          turn: a - PI / 2,
          color: hue(first + floor(i / (n / 3)) * 0.33, 1, 0.62).multiplyScalar(1.9),
          life: 0.75 + random() * 0.4,
          drag: 2.2,
          fall: 5,
          grow: -0.1,
        })
      else if (id === 'implode') {
        const r = 5 + random() * 3
        flat.set(e.x + cos(a) * r, e.y + sin(a) * r, -e.z - 6)
        emit(flat, [0, 0, -34], {
          shape: STREAK,
          size: 0.9,
          turn: a - PI / 2,
          color: hue(0.72 + random() * 0.14, 1, 0.65).multiplyScalar(1.8),
          life: 0.55,
          drag: 0,
          pull: e,
        })
      }
    }
  }

  let read = 0,
    previous
  function update({ run, phase, clock, dt, flair = {} }, model, mesh) {
    const still = settings.reduced
    wear(still && flair.aura !== 'none' ? 'halo' : (flair.aura ?? 'none'))
    aura.position.copy(model.position)
    aura.rotation.copy(model.rotation)
    // Keep the hand clear until the disc is away.
    aura.scale.setScalar(phase === 'flight' || phase === 'over' ? min(1, 0.55 + run.time * 1.5) : 0.9)
    animate(still ? 1 : clock, run)
    if (previous !== run) {
      previous = run
      read = 0
      history.length = 0
      last.copy(model.position)
      hideGhosts()
    }
    if (phase === 'flight' && !run.done && !run.warp && !still)
      trail(flair.trail, model.position, dt, clock, run, mesh)
    else hideGhosts()
    last.copy(model.position)
    for (; read < run.events.length; read++) {
      const e = run.events[read]
      if (!still && ['hoop', 'bomb', 'trampoline', 'rocket', 'charge', 'gem'].includes(e.type))
        burst(flair.impact, e, e.type !== 'hoop')
    }
    let n = 0
    for (const b of bits) {
      if (b.life <= 0) continue
      b.age += dt
      const u = b.age / b.life
      if (u >= 1) {
        b.life = 0
        continue
      }
      const k = Math.exp(-b.drag * dt)
      b.vx *= k
      b.vy = b.vy * k - b.fall * dt
      b.x += b.vx * dt
      b.y += b.vy * dt
      b.z += b.vz * dt
      if (b.pull) {
        b.x += (b.pull.x - b.x) * min(1, dt * 7)
        b.y += (b.pull.y - b.y) * min(1, dt * 7)
      }
      spot.setXYZ(n, b.x, b.y, b.z)
      form.setXYZW(
        n,
        max(0.01, b.size + b.grow * b.age),
        b.turn + b.spin * b.age,
        b.shape,
        b.alpha * (1 - u * u),
      )
      tone.setXYZ(n, b.color.r, b.color.g, b.color.b)
      n++
    }
    quad.instanceCount = n
    sprites.visible = n > 0
    spot.needsUpdate = form.needsUpdate = tone.needsUpdate = true
  }
  return {
    update,
    dispose() {
      wear('none')
      for (const g of ghosts) {
        g.material.dispose()
        g.removeFromParent()
      }
      aura.removeFromParent()
      sprites.removeFromParent()
      quad.dispose()
      sprites.material.dispose()
    },
  }
}
export const trailColor = (id) => styleOf('trail', id)?.color
