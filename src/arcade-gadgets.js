import * as T from 'three'
import { finish, loadParts } from './arcade-look.js'
import { gadget } from './arcade-flat.js'

const { sin, cos, exp, floor, max, min, PI } = Math
const { smoothstep, lerp } = T.MathUtils

// Toys sit 36 m apart and stay hidden past 125 m, so this leaves room for
// every visible pickup to be the same type.
const capacity = 12
const FAR = 45
// Seconds each toy stays on screen after the rider hits it.
const reactions = { bomb: 0.1, balloon: 0.1, box: 0.32, rocket: 0.42, magnet: 0.28, trampoline: 1 }
const types = Object.keys(reactions)
const title = (type) => type[0].toUpperCase() + type.slice(1)

// Anchors in model space. tools/blender/gadgets.py prints the fuse tip.
const FUSE = [-0.706, 1.245, 0]
const NOZZLE = [0, -0.68, 0]
const FOOT = 0.38

// The trampoline bed sinks in the middle and stays fixed at the frame.
function bending(material) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float dip;')
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        float reach=min(1.,length(position.xz)/.76);
        objectNormal.xz-=position.xz*dip*6.*(1.-reach)/.58;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        transformed.y-=dip*(1.-smoothstep(0.,.76,length(position.xz)));`,
      )
  }
  return material
}

// Soft contact shadow. Low quality has no sun shadows, so there it also
// shows how high the floating toys are.
function contact() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 p;
      varying float strength;
      void main(){
        p=position.xz;
        vec4 view=modelViewMatrix*instanceMatrix*vec4(position,1.);
        strength=instanceColor.r*(1.-smoothstep(70.,125.,-view.z));
        gl_Position=projectionMatrix*view;
      }`,
    fragmentShader: `
      varying vec2 p;
      varying float strength;
      void main(){
        gl_FragColor=vec4(.03,.02,.12,strength*(1.-smoothstep(.55,1.,length(p))));
      }`,
  })
}

export function createGadgets(scene, settings) {
  const low = settings.quality === 'low'
  const root = new T.Group()
  root.name = 'Arcade gadgets'
  scene.add(root)
  const catalog = Object.create(null)
  const materials = Object.create(null)
  const rig = new T.Object3D(),
    part = new T.Object3D(),
    world = new T.Matrix4(),
    shade = new T.Color()
  let disposed = false

  function pool(geometry, material, tinted) {
    const mesh = new T.InstancedMesh(geometry, material, capacity)
    mesh.count = 0
    mesh.visible = false
    mesh.frustumCulled = false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    if (tinted) mesh.setColorAt(0, shade.setScalar(1))
    root.add(mesh)
    return mesh
  }
  const shadows = pool(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), contact(), true)
  shadows.renderOrder = 1

  // Never hide the targets while the detailed models stream in. The painted
  // sprites from the Canvas renderer stay playable even if the fetch fails.
  const flat = Object.create(null)
  for (const type of types) {
    const canvas = document.createElement('canvas')
    canvas.height = canvas.width = 128
    const c = canvas.getContext('2d')
    c.lineJoin = c.lineCap = 'round'
    c.translate(64, 64)
    c.scale(0.5, 0.5)
    c.save()
    gadget(c, type)
    c.restore()
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    flat[type] = pool(new T.PlaneGeometry(2.56, 2.56), new T.MeshBasicMaterial({ map, alphaTest: 0.3 }))
  }
  function releaseFlat() {
    for (const type of Object.keys(flat)) {
      const item = flat[type]
      item.removeFromParent()
      item.material.map.dispose()
      item.material.dispose()
      item.geometry.dispose()
      item.dispose()
      delete flat[type]
    }
  }

  const controller = new AbortController()
  loadParts('./arcade/gadgets/stunts.glb', controller.signal)
    .then((models) => {
      for (const [name, parts] of Object.entries(models)) {
        const bends = name.startsWith('Bed')
        const unused = low && types.some((type) => title(type) === name)
        catalog[name] = []
        for (const { finish: look, geometry } of parts) {
          if (disposed || unused || (low && name === 'Bed')) {
            geometry.dispose()
            continue
          }
          const key = bends ? `bed ${look}` : look
          const material = (materials[key] ??= bends ? bending(finish(look)) : finish(look))
          const mesh = pool(geometry, material, look === 'glow')
          if (bends) {
            const dip = new T.InstancedBufferAttribute(new Float32Array(capacity), 1)
            geometry.setAttribute('dip', dip.setUsage(T.DynamicDrawUsage))
          }
          const solid = look !== 'glow' && look !== 'glass'
          mesh.receiveShadow = !low && solid
          mesh.castShadow = mesh.receiveShadow && !name.endsWith('Far')
          catalog[name].push(mesh)
        }
      }
      releaseFlat()
    })
    .catch((error) => {
      if (!disposed) console.warn('Could not load arcade models', error)
    })

  function place(name, matrix, tint = 1, dip = 0) {
    for (const mesh of catalog[name] ?? []) {
      if (mesh.count >= capacity) continue
      const i = mesh.count++
      mesh.setMatrixAt(i, matrix)
      if (mesh.instanceColor) mesh.setColorAt(i, shade.setScalar(tint))
      mesh.geometry.attributes.dip?.setX(i, dip)
    }
  }
  // Pin a moving piece to the toy placed by the rig.
  function attach(name, [x, y, z], sx, sy, turn, roll, tint) {
    part.position.set(x, y, z)
    part.rotation.set(0, turn, roll)
    part.scale.set(sx, sy, sx)
    part.updateMatrix()
    place(name, world.multiplyMatrices(rig.matrix, part.matrix), tint)
  }
  function shadow(x, z, radius, strength) {
    if (shadows.count >= capacity) return
    part.position.set(x, 0.045, -z)
    part.rotation.set(0, 0, 0)
    part.scale.set(radius, 1, radius)
    part.updateMatrix()
    shadows.setColorAt(shadows.count, shade.setScalar(strength))
    shadows.setMatrixAt(shadows.count++, part.matrix)
  }

  // Remember when each toy was hit, in run time, so a replay of the same run
  // shows the same reactions.
  const hits = new Map()
  let current,
    read = 0
  function listen(run) {
    if (current !== run || read > run.events.length) {
      current = run
      read = 0
      hits.clear()
    }
    for (; read < run.events.length; read++) {
      const e = run.events[read]
      if (e.type in reactions) hits.set(e.objectId, e.time)
    }
  }
  // Seconds since the hit, or -1 once there is nothing left to show.
  function reaction(run, o) {
    const time = hits.get(o.id)
    if (time === undefined || (settings.reduced && o.type !== 'trampoline')) return -1
    const age = max(0, run.time - time)
    return o.type === 'trampoline' || age < reactions[o.type] ? age : -1
  }

  function update({ run, objects = run.objects, clock = 0, camera }) {
    const animate = !settings.reduced
    for (const mesh of root.children) mesh.count = 0
    listen(run)
    for (const o of objects) {
      const { x, y, z, r, type, id } = o
      const dz = z - run.z
      if (!(type in reactions) || dz > 125 || dz < -12) continue
      const grounded = type === 'trampoline' || type === 'bomb'
      // Grow in from the haze. Missed floating toys tuck away before the
      // chase camera reaches them.
      let size = 1 - smoothstep(dz, 108, 125)
      if (!grounded) size *= smoothstep(dz, -5, -1)
      let age = -1
      if (o.hit) {
        age = reaction(run, o)
        if (age < 0) {
          // An opening wormhole sweeps its stretch of track clear.
          const swept = run.gate && animate && !hits.has(id) ? run.time - run.gate.time : 1
          size *= 1 - smoothstep(swept, 0, 0.25)
        }
      }
      if (size < 0.01) continue

      const t = animate ? clock + ((id ?? 0) % 29) * 0.47 : 0
      const since = max(0, age)
      const u = min(1, since / reactions[type])
      const rock = sin(t * 2.7)
      const sway = 0.14 + 0.14 * sin(t * 2)
      rig.position.set(x, y + (grounded ? 0 : 0.073 * r * sin(t * 2.38)), -z)
      if (flat[type]) {
        if (o.hit) continue
        // Stand the card on the deck so its lower half isn't buried.
        rig.position.y = max(rig.position.y, r)
        rig.scale.setScalar(r * size)
        if (camera) rig.quaternion.copy(camera.quaternion)
        else rig.quaternion.identity()
        rig.updateMatrix()
        flat[type].setMatrixAt(flat[type].count++, rig.matrix)
        continue
      }

      let squash = 1,
        dip = 0
      switch (type) {
        case 'bomb':
          rig.rotation.set(0.03, sway, 0.07 * rock)
          // Swell up off the deck, then leave the blast to the effects.
          rig.position.y += 0.84 * r * 0.45 * u
          size *= 1 + 0.45 * u
          break
        case 'balloon':
          rig.rotation.set(0.03, sway, 0.12 * rock)
          size *= 1 + 0.5 * u
          break
        case 'rocket':
          // Blasts off over the rider's head.
          rig.rotation.set(-0.12 - 0.6 * u, sway, (-0.33 + 0.1 * rock) * (1 - u))
          rig.position.y += 62 * since * since
          rig.position.z -= 40 * since
          size *= 1 - smoothstep(u, 0.45, 1)
          break
        case 'magnet':
          // Snaps onto the rider.
          rig.rotation.set(0.09, sway, 0.29 + 0.14 * rock + u * 3)
          rig.position.lerp(part.position.set(run.x, run.y, -run.z), u * u)
          size *= 1 - u * u
          break
        case 'box': {
          // Turn steadily but linger whenever a question mark faces the player.
          const turn = t * 0.65 + 0.19
          rig.rotation.set(0.1, turn - 0.2 * sin(turn * 4) + u * 7, 0.06 * rock)
          rig.position.y += r * sin(u * PI * 0.6)
          size *= (1 + 0.5 * u) * (1 - smoothstep(u, 0.35, 1))
          break
        }
        case 'trampoline':
          rig.rotation.set(0, 0, 0)
          if (age >= 0 && animate) dip = 0.36 * exp(-5.5 * age) * sin(24 * age)
          squash = 1 - 0.4 * max(0, dip)
          rig.position.y = FOOT * r * squash * size + 0.02
      }
      rig.scale.set(r * size, r * size * squash, r * size)
      rig.updateMatrix()
      const suffix = low || dz > FAR ? 'Far' : ''
      place(title(type) + suffix, rig.matrix)

      if (type === 'trampoline') {
        // The arrows light in turn down a row of pads, like runway lamps.
        const wave = animate ? max(0, sin(clock * 5 - z * 0.14)) ** 3 : 0.3
        const flash = age < 0 ? 0 : exp(-6 * age)
        place('Bed' + suffix, rig.matrix, 0.78 + 0.3 * wave + flash, dip)
      } else if (type === 'bomb') {
        const flicker = 1 + 0.16 * sin(t * 31) + 0.1 * sin(t * 47)
        attach('Spark', FUSE, flicker, flicker, t * 3, t * 5, 1 + 0.15 * sin(t * 39))
      } else if (type === 'rocket') {
        const length = 0.62 + 0.07 * sin(t * 23) + 0.05 * sin(t * 37) + u
        attach('Flame', NOZZLE, 1, length, t * 9, 0, 1)
      } else if (type === 'magnet' && !u) {
        // Two sparks, each mirrored, give four shapes to jump between.
        const beat = floor(t * 11)
        attach(
          beat % 2 ? 'Arc' : 'ArcAlt',
          [0, 0, 0],
          1,
          1,
          beat % 4 > 1 ? PI : 0,
          0,
          0.9 + 0.2 * cos(t * 29),
        )
      }

      if (age >= 0 && type !== 'trampoline') continue
      if (grounded) shadow(x, z, r * size * (type === 'bomb' ? 0.72 : 1.12), 0.5)
      else if (low) shadow(x, z, r * size * lerp(0.8, 1.3, min(1, y / 20)), 0.34 / (1 + 0.08 * y))
    }
    for (const mesh of root.children) {
      mesh.visible = mesh.count > 0
      if (!mesh.visible) continue
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      const { dip } = mesh.geometry.attributes
      if (dip) dip.needsUpdate = true
    }
  }
  function dispose() {
    disposed = true
    controller.abort()
    releaseFlat()
    root.removeFromParent()
    for (const mesh of root.children) {
      mesh.geometry.dispose()
      mesh.dispose()
    }
    shadows.material.dispose()
    for (const material of Object.values(materials)) material.dispose()
  }
  return { update, dispose }
}
