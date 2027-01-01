import * as T from 'three'
import { finish, loadParts } from './arcade-look.js'

const { sin, cos, PI, max, min, atan2, floor } = Math
const { smoothstep } = T.MathUtils
const TAU = PI * 2
const worlds = ['Beach', 'Candy', 'Neon']
const HIDDEN = 125
const SHOWN = 108

// The heart of a Warp Core is drawn inside the stone. Each facet bends the
// view ray, so the bright centre breaks up and shifts as the crystal turns.
function gem(time) {
  const material = finish('lacquer', { roughness: 0.07, clearcoatRoughness: 0.03, envMapIntensity: 1.5 })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.time = time
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vStone, vEye, vFacet;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        mat4 stone=modelMatrix;
        #ifdef USE_INSTANCING
          stone=stone*instanceMatrix;
        #endif
        vStone=position;
        vFacet=normal;
        vEye=transpose(mat3(stone))*(cameraPosition-stone[3].xyz)/dot(stone[0].xyz,stone[0].xyz);`,
      )
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vStone, vEye, vFacet;\nuniform float time;',
      )
      .replace(
        '#include <emissivemap_fragment>',
        `vec3 bent=refract(normalize(vStone-vEye),normalize(vFacet),.6);
        float reach=max(0.,-dot(vStone,bent));
        vec3 closest=(vStone+bent*reach)*vec3(1.,.6,1.);
        float gap=dot(closest,closest);
        vec3 back=vStone+bent*reach*2.;
        float turn=atan(back.z,back.x)*.9549+step(0.,back.y)*.5;
        float cut=abs(fract(turn)-.5)*2.;
        float beat=1.+.14*sin(time*3.2);
        totalEmissiveRadiance+=diffuseColor.rgb*(.1+.62*cut*cut+.7*exp(-gap*12.)*beat);
        totalEmissiveRadiance+=vec3(1.,.62,.96)*exp(-gap*85.)*2.3*beat;
        diffuseColor.rgb*=.55;`,
      )
  }
  return material
}

// A slim shaft of violet light marks a core from the far end of the lane. It
// thins out as the rider closes in, so the stone itself takes over.
function shaft() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 at;
      varying float strength;
      void main(){
        at=uv;
        strength=instanceColor.r;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 at;
      varying float strength;
      void main(){
        // Edge samples can land just outside the quad. Clamp before pow().
        float x=min(1.,abs(at.x-.5)*2.);
        float line=1.-smoothstep(.1,.24,x);
        float haze=pow(1.-x,2.4)*.42;
        float fade=(1.-smoothstep(.34,1.,at.y));
        gl_FragColor=vec4(mix(vec3(.52,.06,1.3),vec3(1.6,.62,1.9),line),(line*.8+haze)*fade*strength);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

function marker(time) {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { time },
    vertexShader: `
      varying vec2 at;
      varying float strength;
      void main(){
        at=position.xz;
        strength=instanceColor.r;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 at;
      varying float strength;
      uniform float time;
      void main(){
        float r=length(at);
        float soft=fwidth(r)*1.2;
        float ring=smoothstep(.74-soft,.74,r)*(1.-smoothstep(.84,.84+soft,r));
        float gaps=smoothstep(-.72,-.6,cos(atan(at.y,at.x)*4.+time*1.4));
        float pool=pow(max(0.,1.-r),1.6)*.62;
        gl_FragColor=vec4(mix(vec3(.5,.05,1.1),vec3(1.5,.5,1.8),ring),max(ring*gaps*.9,pool)*strength);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

function glint() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 at;
      void main(){
        at=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 at;
      void main(){
        vec2 q=sqrt(abs(at));
        float star=1.-smoothstep(.84,1.,q.x+q.y);
        gl_FragColor=vec4(vec3(2.,1.4,2.2),star);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

// Low quality has no shadow map. A soft blob keeps the height cue.
function blob() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 at;
      void main(){
        at=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 at;
      void main(){
        float d=length(at*vec2(1.,3.2));
        gl_FragColor=vec4(.05,.06,.2,.24*(1.-smoothstep(.4,1.,d)));
      }`,
  })
}

// Plain shapes that keep the line playable until the models arrive, or if a
// request fails.
function stand(geometry, hex, name = 'lacquer') {
  const color = new T.Color(hex)
  const paint = new Float32Array(geometry.attributes.position.count * 3)
  for (let i = 0; i < paint.length; i += 3) color.toArray(paint, i)
  geometry.setAttribute('color', new T.BufferAttribute(paint, 3))
  return [{ finish: name, geometry }]
}

export function createLoot(scene, settings) {
  const group = new T.Group()
  group.name = 'Hoops, bolts and cores'
  scene.add(group)
  const low = settings.quality === 'low'
  const detail = low ? 24 : 45
  const time = { value: 0 }
  const request = new AbortController()
  // Warm reflected light keeps gold from turning green under a blue sky.
  const warm = { emissive: 0xff8c08, emissiveIntensity: 0.13, envMapIntensity: 1.3 }
  const gold = {
    metal: finish('metal', { ...warm, roughness: 0.2 }),
    brushed: finish('brushed', { ...warm, metalness: 0.62 }),
  }
  const stone = gem(time)
  const shared = {}
  const pick = (name) => (shared[name] ??= finish(name))
  const batches = []
  const sets = {}
  function batch(geometry, material, capacity, tinted) {
    const mesh = new T.InstancedMesh(geometry, material, capacity)
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled = false
    mesh.count = 0
    if (tinted) {
      mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(capacity * 3).fill(1), 3)
      mesh.instanceColor.setUsage(T.DynamicDrawUsage)
    }
    batches.push(mesh)
    group.add(mesh)
    return mesh
  }
  function drop(name) {
    for (const mesh of sets[name] ?? []) {
      batches.splice(batches.indexOf(mesh), 1)
      mesh.removeFromParent()
      mesh.geometry.dispose()
      mesh.dispose()
    }
  }
  // One instanced draw per finish. Replaces the stand-in of the same name.
  function install(name, parts, capacity, swap = {}) {
    drop(name)
    sets[name] = parts.map((part) => {
      const glow = part.finish === 'glow'
      const mesh = batch(part.geometry, swap[part.finish] ?? pick(part.finish), capacity, glow)
      mesh.castShadow = !low && !glow && !name.endsWith('Far')
      mesh.receiveShadow = mesh.castShadow
      return mesh
    })
  }
  const tints = [0xff5a24, 0x2fe3c2, 0x35d4ff]
  worlds.forEach((world, i) => {
    for (const name of [world, world + 'Far'])
      install(name, stand(new T.TorusGeometry(1.1, 0.1, 8, 40), tints[i]), 16)
  })
  for (const name of ['Coin', 'CoinFar'])
    install(name, stand(new T.CylinderGeometry(1, 1, 0.3, 20).rotateX(PI / 2), 0xffb52e), 32)
  for (const name of ['Core', 'CoreFar'])
    install(name, stand(new T.OctahedronGeometry(0.72).scale(0.7, 1, 0.7), 0xa436ff), 4)

  const beams = batch(new T.PlaneGeometry(1, 1).translate(0, 0.5, 0), shaft(), 4, true)
  const marks = batch(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), marker(time), 4, true)
  const glints = batch(new T.PlaneGeometry(2, 2), glint(), 24)
  const blobs = low && batch(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), blob(), 24)

  let closed = false
  function load(path, use) {
    loadParts(path, request.signal)
      .then((models) => {
        if (!closed) return use(models)
        for (const part of Object.values(models).flat()) part.geometry.dispose()
      })
      .catch((error) => {
        if (!closed) console.warn('Using plain pickups.', error.message)
      })
  }
  load('./arcade/loot/hoops.glb', (models) => {
    for (const world of worlds) {
      const [near, spare] = low ? [world + 'Low', world] : [world, world + 'Low']
      install(world, models[near], 16)
      install(world + 'Far', models[world + 'Far'], 16)
      for (const part of models[spare]) part.geometry.dispose()
    }
  })
  load('./arcade/loot/coin.glb', (models) => {
    for (const name of ['Coin', 'CoinFar']) install(name, models[name], 32, gold)
  })
  load('./arcade/loot/core.glb', (models) => {
    for (const name of ['Core', 'Outer', 'Inner', 'CoreFar'])
      install(name, models[name], 4, { ...gold, glass: stone })
  })

  const stamp = new T.Object3D()
  const swing = new T.Matrix4()
  const shade = new T.Color()
  function place(x, y, z, size, ry = 0, rz = 0) {
    stamp.rotation.set(0, ry, rz)
    stamp.position.set(x, y, -z)
    stamp.scale.setScalar(size)
    stamp.updateMatrix()
    return stamp.matrix
  }
  function put(mesh, matrix, light) {
    if (mesh.count >= mesh.instanceMatrix.count) return
    if (mesh.instanceColor) mesh.setColorAt(mesh.count, shade.setScalar(light))
    mesh.setMatrixAt(mesh.count++, matrix)
  }
  function add(name, matrix, light = 1) {
    for (const mesh of sets[name] ?? []) put(mesh, matrix, light)
  }

  function update({ run, objects = run.objects, clock, camera }) {
    const t = (time.value = settings.reduced ? 0 : clock)
    const effects = settings.reduced ? 0 : (settings.particles ?? 1)
    for (const mesh of batches) mesh.count = 0
    // Let the camera follow the rider through a collected hoop. Use the
    // timestamp of the successful route so a missed sister hoop vanishes.
    let cleared
    if (!settings.reduced && !run.done && run.events) {
      for (let i = run.events.length - 1; i >= 0; i--) {
        const e = run.events[i]
        if (run.time - e.time > 0.18) break
        if (e.type === 'hoop') {
          cleared = e
          break
        }
      }
    }
    for (const o of objects) {
      const dz = o.z - run.z
      const world = worlds[floor((o.z + (run.zoneOffset || 0)) / 300) % 3]
      const roll = (world === 'Candy' ? -0.2 : 0.16) * t + sin(o.id * 4) * 0.18
      if (cleared && o.hit && o.type === 'hoop' && o.id === cleared.objectId && dz > -6) {
        const u = max((run.time - cleared.time) / 0.18, -dz / 6)
        const toward = smoothstep(u, 0, 0.72)
        const x = o.x + (run.x - o.x) * toward
        const y = o.y + (run.y + 1.6 - o.y) * toward
        add(world, place(x, y, o.z, o.r * (1 + u * u * 1.8), 0, roll), 1.2 - u * 0.8)
        continue
      }
      if (o.hit || dz < -0.7 || dz > HIDDEN) continue
      const grow = 1 - smoothstep(dz, SHOWN, HIDDEN)
      const far = dz > detail
      if (o.type === 'hoop') {
        // Rows are 36 m apart, so only the next one sits inside this ramp.
        const next = 1 - smoothstep(dz, 31, 42)
        // Ease off up close, where bloom would haze the view through it.
        const light = 0.4 + 0.5 * next * (0.25 + 0.75 * smoothstep(dz, 3, 22))
        add(far ? world + 'Far' : world, place(o.x, o.y, o.z, o.r * grow, 0, roll), light)
        if (blobs && dz < 60) put(blobs, place(o.x, 0.04, o.z, 1.25 * o.r))
      } else if (o.type === 'coin') {
        const phase = sin(o.id * 1.65)
        // Dwell on each face, then roll through the edge quickly.
        const spin = t * 0.52 + phase * 0.11
        const turn = TAU * (spin - sin(spin * TAU * 2) * 0.069) + phase * 0.15
        const y = o.y + (settings.reduced ? 0 : 0.075 * sin(o.z * 0.4 + t * 4))
        const face = camera ? atan2(camera.position.x - o.x, camera.position.z + o.z) : 0
        add(far ? 'CoinFar' : 'Coin', place(o.x, y, o.z, o.r * 0.78 * grow, turn + face, phase * 0.14))
      } else if (o.type === 'core') {
        const size = o.r * 0.9 * grow
        const y = o.y + (settings.reduced ? 0 : 0.16 * sin(t * 1.9 + o.id))
        const facing = camera ? atan2(camera.position.x - o.x, camera.position.z + o.z) : 0
        if (far) add('CoreFar', place(o.x, y, o.z, size, t * 0.7))
        else {
          add('Core', place(o.x, y, o.z, size, t * 0.6))
          const frame = place(o.x, y, o.z, size, 0.6 - t * 0.9)
          add('Outer', frame)
          add('Inner', swing.makeRotationX(1.05 + t * 1.5).premultiply(frame))
        }
        const strength = grow * (0.16 + 0.84 * smoothstep(dz, 12, 44))
        stamp.rotation.set(0, facing, 0)
        stamp.position.set(o.x, 0, -o.z)
        stamp.scale.set(0.9 + min(1.5, dz * 0.014), 34, 1)
        stamp.updateMatrix()
        put(beams, stamp.matrix, strength)
        put(marks, place(o.x, 0.07, o.z, 2.5 * grow, 0), grow)
        for (let i = 0; i < 4 && effects && dz < 70; i++) {
          const beat = t * 0.9 + i * 0.25 + o.id
          const life = beat % 1
          const a = floor(beat) * 2.4 + i * 1.7
          const r = o.r * (0.55 + 0.45 * life)
          const star = sin(life * PI) * 0.34 * effects
          put(glints, place(o.x + cos(a) * r, y + sin(a) * r, o.z - 1, star, facing, a))
        }
      }
    }
    for (const mesh of batches) {
      if (!mesh.count) continue
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
  }
  function dispose() {
    closed = true
    request.abort()
    group.removeFromParent()
    const materials = new Set([...Object.values(shared), ...Object.values(gold), stone])
    for (const mesh of batches) {
      materials.add(mesh.material)
      mesh.geometry.dispose()
      mesh.dispose()
    }
    for (const material of materials) material.dispose()
  }
  return { update, dispose }
}
