import * as T from 'three'
import { bend, bendGLSL, follow, roadOffset } from './arcade-bend.js'
import { CRAFT } from './arcade-craft.js'
import { LOOKS } from './arcade-lands.js'
import { END, depthAt, landAt, project } from './arcade-journey.js'
import {
  PANELS,
  ballCraft,
  band,
  bouncer,
  cushion,
  ink,
  jewel,
  popper,
  swoosh,
  token,
  toy,
  toyTime,
  twist,
} from './arcade-shapes.js'

// Everything the disc can hit, and the wormhole.
const { sin, cos, max, min } = Math
const { smoothstep, lerp } = T.MathUtils
const SEEN = 125
// A popper bursts into this many pillows.
const PIECES = PANELS.length

export function createProps(scene, settings) {
  const low = settings.quality === 'low'
  const root = new T.Group()
  root.name = 'Hoops and pickups'
  scene.add(root)
  const pools = []
  const pose = new T.Object3D()
  const tint = new T.Color(),
    other = new T.Color(),
    white = new T.Color(0xffffff),
    party = new T.Color()
  function pool(geometry, material, size, { colored = false, shadow = true, edge = null } = {}) {
    const mesh = new T.InstancedMesh(geometry, material, size)
    mesh.count = 0
    mesh.frustumCulled = false
    mesh.castShadow = shadow
    mesh.receiveShadow = shadow
    if (colored) mesh.setColorAt(0, tint.set(0xffffff))
    pools.push(mesh)
    root.add(mesh)
    if (edge) {
      // The outline stands exactly where its toy does.
      const line = new T.InstancedMesh(geometry, edge, size)
      line.instanceMatrix = mesh.instanceMatrix
      line.frustumCulled = false
      mesh.userData.line = line
      root.add(line)
    }
    return mesh
  }
  function stamp(mesh, color, glow = 1) {
    if (mesh.count >= mesh.instanceMatrix.count) return
    pose.updateMatrix()
    if (color) mesh.setColorAt(mesh.count, tint.copy(color).multiplyScalar(glow))
    mesh.setMatrixAt(mesh.count++, pose.matrix)
  }

  const gloss = toy()
  const edge = ink()
  const light = follow(new T.MeshBasicMaterial())
  const around = low ? 64 : 160
  const over = low ? 9 : 16

  // The opening is exactly the scoring radius. The bright band lines it.
  const HOOPS = 14
  const ring = { pairs: 8, split: 0.75, fat: 0.16 }
  const tube = cushion({ ...ring, around, over })
  const prints = new T.InstancedBufferAttribute(new Float32Array(HOOPS), 1)
  tube.setAttribute('land', prints)
  const hoop = pool(tube, toy({}, { lift: 0.24, craft: CRAFT.ring(ring), lands: true }), HOOPS, {
    colored: true,
    edge,
  })
  // A starburst of the hoop's own colour standing behind it.
  const halo = pool(
    new T.PlaneGeometry(5.2, 5.2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { time: toyTime, bendCurve: bend.curve, bendFrom: bend.from },
      vertexShader: `varying vec2 p; varying vec3 tint; ${bendGLSL}
        void main() { p = position.xy; tint = instanceColor; gl_Position = projectionMatrix * viewMatrix * vec4(bent((modelMatrix * instanceMatrix * vec4(position, 1.)).xyz), 1.); }`,
      fragmentShader: `varying vec2 p; varying vec3 tint; uniform float time;
        void main() {
          float r = length(p), a = atan(p.y, p.x) / 6.28318; if (r < 1. || r > 2.6) discard;
          float ray = .35 + .65 * pow(.5 + .5 * cos(6.28318 * (a * 12. + time * .35)), 2.);
          gl_FragColor = vec4(tint * ray * smoothstep(1.02, 1.35, r) * exp(-max(0., r - 1.3) * 2.6) * smoothstep(2.6, 1.9, r) * .5, 1.);
        }`,
    }),
    HOOPS,
    { colored: true, shadow: false },
  )
  const lining = pool(band(0.985, 0.05, 0.16, around), light, HOOPS, { colored: true, shadow: false })
  const coin = pool(token(low ? 24 : 48), toy({}, { lift: 0.62, craft: CRAFT.coin }), 30, { edge })
  const cut = toy({ roughness: 0.12, flatShading: true }, { lift: 0.4, craft: CRAFT.gem })
  const gem = pool(jewel(), cut, 3, { edge })
  const beam = pool(
    new T.CylinderGeometry(0.09, 0.09, 1, 10, 1, true),
    follow(
      new T.MeshBasicMaterial({ color: 0xd27bff, transparent: true, opacity: 0.4, depthWrite: false }),
    ),
    3,
    { shadow: false },
  )
  const bouncy = toy(
    {},
    {
      lift: 0.22,
      craft: CRAFT.ring({ pairs: 5, split: 0.5, fat: 0.2, collars: false, land: 12 }) + CRAFT.mat,
      colors: [0xff3357, 0xfff6e4],
    },
  )
  const pad = pool(bouncer({ around: low ? 50 : 100, over: low ? 8 : 16 }), bouncy, 12, { edge })
  const bomb = pool(popper(low ? 9 : 20), toy({}, { lift: 0.24, craft: ballCraft }), 9, { edge })
  const pillow = pool(popper(low ? 6 : 12, 0), gloss, 4 * PIECES, { shadow: false, edge })
  const heart = pool(new T.SphereGeometry(1, low ? 16 : 32, low ? 10 : 20), light, 9, {
    colored: true,
    shadow: false,
  })
  const wild = pool(twist(low ? 72 : 150, low ? 8 : 14), toy({}, { lift: 0.5, craft: CRAFT.twist }), 2, {
    edge,
  })
  const rush = pool(swoosh(low ? 24 : 52, low ? 8 : 12), toy({}, { craft: CRAFT.swoosh }), 12, { edge })

  // Wormhole: a big violet ring spins out of nothing and locks round a swirl.
  const gate = new T.Group()
  gate.visible = false
  root.add(gate)
  const violet = follow(new T.MeshBasicMaterial({ color: new T.Color(0xa44dff).multiplyScalar(2.2) }))
  const wheel = { pairs: 10, split: 0.75, fat: 0.13 }
  const frame = cushion({ ...wheel, around: low ? 80 : 160, over })
  const portal = toy({}, { craft: CRAFT.ring({ ...wheel, land: 9 }), colors: [0x7b2bff, 0xff7fd8] })
  const hoops = [
    new T.Mesh(band(4.62, 0.12, 0.34, around), violet),
    new T.Mesh(band(6.25, 0.16, 0.3, around), violet),
    new T.Mesh(frame, portal),
    new T.Mesh(frame, edge),
  ]
  for (const m of hoops.slice(2)) m.userData.wide = 4.7
  hoops[2].castShadow = true
  gate.add(...hoops)
  const swirl = new T.Mesh(
    new T.CircleGeometry(4.75, 72),
    new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      uniforms: {
        time: { value: 0 },
        open: { value: 0 },
        bendCurve: bend.curve,
        bendFrom: bend.from,
      },
      vertexShader: `varying vec2 p; ${bendGLSL}
        void main() { p = position.xy / 4.75; gl_Position = projectionMatrix * viewMatrix * vec4(bent((modelMatrix * vec4(position, 1.)).xyz), 1.); }`,
      fragmentShader: `varying vec2 p; uniform float time, open;
        void main() {
          float r = length(p), a = atan(p.y, p.x);
          float deep = log(r + .05);
          float arm = .5 + .5 * sin(a * 3. + deep * 7. - time * 5.);
          float fine = .5 + .5 * sin(a * 7. - deep * 15. + time * 3.2);
          float rings = .5 + .5 * sin(deep * 22. + time * 9.);
          vec3 c = mix(vec3(.05, .01, .25), vec3(.62, .1, 1.), arm * arm);
          c = mix(c, vec3(1., .3, .75), pow(fine, 4.) * .7);
          c += vec3(.25, .75, 1.) * pow(rings, 10.) * .5;
          c += vec3(1.5, 1.2, 1.9) * smoothstep(.34, .0, r);
          float edge = smoothstep(open, open - .06, r);
          gl_FragColor = vec4(c, edge * .97);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  )
  gate.add(swirl)
  // A bend can bring a distant portal into view outside its unbent bounds.
  for (const part of gate.children) part.frustumCulled = false

  const spin = new T.Quaternion(),
    burst = new T.Vector3(),
    up = new T.Vector3()
  function update({ run, objects = run.objects, clock, surge, fever = 0 }) {
    const offset = roadOffset(run)
    const still = settings.reduced
    const time = still ? 0 : clock
    for (const p of pools) p.count = 0
    // How long ago each object was hit, for the short reactions.
    const hits = new Map()
    for (let i = run.events.length - 1; i >= 0; i--) {
      const e = run.events[i]
      if (run.time - e.time > 0.5) break
      if (e.objectId != null) hits.set(e.objectId, run.time - e.time)
    }
    let first = true
    for (const o of objects) {
      // Keep the same time to react to a pickup. Only its position along
      // the road grows, not its size or the distance used for these cues.
      const ahead = o.z - run.z
      const since = hits.get(o.id)
      if (ahead > SEEN || ahead < -14) continue
      if (o.hit && (since === undefined || still)) continue
      if (!o.hit && ahead < -1.5) continue
      // Distant objects grow in, so the far end of the track stays clean.
      const size = o.r * smoothstep(SEEN - ahead, 0, 16)
      const wake = since ?? 0
      const z = -project(o.z, run.rate, offset)
      pose.rotation.set(0, 0, 0)
      pose.position.set(o.x, o.y, z)
      pose.scale.setScalar(size)
      if (o.type === 'hoop') {
        const out = o.hit ? 1 + smoothstep(wake, 0, 0.15) * 0.45 : 1
        if (o.hit && (wake > 0.15 || ahead < -4.5)) continue
        pose.scale.set(size * out, size * out, size * (o.hit ? 1 - wake / 0.15 : 1))
        const aim = !o.hit && first
        if (!o.hit) first = false
        // Every hoop wears its own land's colours, one per row.
        const land = landAt(depthAt(o.z, run.rate, offset))
        const accents = LOOKS[land].hoops
        // The last land is meant to be dark.
        const shine = (land === END ? 0.52 : 1) * (1 - 0.65 * fever)
        const wear = (to) => {
          to.setHex(accents[(o.row ?? 0) % 2])
          return fever ? to.lerp(party.setHSL((time * 0.35 + o.id * 0.137) % 1, 1, 0.42), fever) : to
        }
        pose.rotation.z = time * 0.25 * (o.id % 2 ? 1 : -1)
        prints.setX(hoop.count, land)
        stamp(hoop, wear(other).offsetHSL(0, 0.3, 0))
        pose.position.z -= 0.3
        stamp(halo, wear(other), shine * ((aim ? 1.3 : 0.8) + 0.7 * (surge ?? 0)))
        pose.position.z += 0.3
        // The next hoop is the brightest thing on the track.
        wear(other).lerp(white, 0.45)
        if (fever) other.lerp(white, 0.8 * fever)
        stamp(lining, other, aim ? 2.7 + 0.35 * sin(time * 7) : 1.6)
      } else if (o.type === 'coin') {
        if (o.hit) continue
        pose.scale.setScalar(size * (1.05 + 0.35 * fever))
        pose.rotation.set(0, time * 2.8 + o.id * 0.6, 0)
        stamp(coin)
      } else if (o.type === 'gem') {
        if (o.hit) continue
        pose.position.y += 0.18 * sin(time * 2)
        pose.rotation.set(0.16, time * 1.3, 0)
        pose.scale.setScalar(size * 0.78)
        stamp(gem)
        pose.rotation.set(0, 0, 0)
        pose.position.y = 30
        pose.scale.set(1, 60, 1)
        stamp(beam)
      } else if (o.type === 'wild') {
        if (o.hit) continue
        pose.position.y += 0.25 * sin(time * 2.2)
        pose.rotation.set(0.3 * sin(time * 1.3), time * 1.8, time * 0.7)
        stamp(wild)
      } else if (o.type === 'trampoline') {
        const squash = o.hit ? Math.exp(-wake * 9) * cos(wake * 34) : 0
        const sigh = still ? 0 : 0.03 * sin(time * 2.6 + o.id)
        const wide = size * (1 + 0.16 * squash)
        pose.position.y = 0.05
        pose.rotation.y = o.id
        pose.scale.set(wide, size * (1 + sigh - 0.55 * squash), wide)
        stamp(pad)
      } else if (o.type === 'bomb') {
        if (o.hit && wake > 0.42) continue
        // It breathes, faster as you get close, then bursts into its pillows.
        const eager = 1 - smoothstep(ahead, 4, 40)
        const R =
          size * 1.02 * (1 + (still ? 0 : (0.03 + 0.05 * eager) * sin(time * (5 + 9 * eager) + o.id)))
        pose.rotation.set(o.id, time * 0.7 + o.id, 0)
        if (!o.hit) {
          pose.scale.setScalar(R)
          stamp(bomb)
          continue
        }
        const apart = smoothstep(wake, 0, 0.42)
        spin.setFromEuler(pose.rotation)
        pose.scale.setScalar(R * (0.72 + apart * 0.5) * (1 - apart))
        stamp(heart, other.setHex(0xff7a1a), 2.4)
        for (const way of PANELS) {
          burst.copy(way).applyQuaternion(spin)
          pose.position.set(o.x, o.y, z).addScaledVector(burst, R * (0.85 + apart * 3.6))
          pose.quaternion.setFromUnitVectors(up.copy(PANELS[0]), burst)
          pose.scale.setScalar(R * (1 - apart * apart))
          stamp(pillow)
        }
      } else if (o.type === 'rocket') {
        if (o.hit) continue
        pose.rotation.z = -time * 5
        stamp(rush)
      }
    }
    prints.needsUpdate = true
    toyTime.value = time
    for (const p of pools) {
      p.visible = p.count > 0
      const { line } = p.userData
      if (line) {
        line.visible = p.visible
        line.count = p.count
      }
      if (!p.visible) continue
      p.instanceMatrix.needsUpdate = true
      if (p.instanceColor) p.instanceColor.needsUpdate = true
    }

    const g = run.gate
    gate.visible = !!g
    if (!g) return
    const u = T.MathUtils.clamp((run.z - g.from) / (g.z - g.from), 0, 1)
    gate.position.set(g.x, g.y, -project(g.z, run.rate, offset))
    hoops.forEach((m, n) => {
      const i = min(n, 2)
      const grow = smoothstep(u, i * 0.07, 0.34 + i * 0.07)
      const settle = 1 - smoothstep(u, 0.1, 0.62)
      m.scale.setScalar(
        max(0.001, (m.userData.wide ?? 1) * grow * (1 + 0.5 * settle * (i % 2 ? 1 : -0.5))),
      )
      m.rotation.set(
        settle * (i % 2 ? 2.6 : -2.1),
        settle * (i % 2 ? -1.7 : 2.9),
        time * (i % 2 ? 0.8 : -0.6),
      )
    })
    swirl.material.uniforms.time.value = time
    swirl.material.uniforms.open.value = lerp(0, 1.06, smoothstep(u, 0.16, 0.56))
  }
  return {
    update,
    dispose() {
      root.removeFromParent()
      const materials = new Set()
      root.traverse((o) => {
        o.geometry?.dispose()
        if (o.material) materials.add(o.material)
        if (o.isInstancedMesh) o.dispose()
      })
      for (const m of materials) m.dispose()
    },
  }
}
