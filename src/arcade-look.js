import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'

// Every Frenzy model shares these finishes. Blender exports name their
// material slots after the keys below. Vertex colour carries the paint and
// baked occlusion, so each model needs one draw per finish and no textures.
const finishes = {
  lacquer: { roughness: 0.34, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.09 },
  satin: { roughness: 0.56, metalness: 0, clearcoat: 0.25, clearcoatRoughness: 0.4 },
  matte: { roughness: 0.88, metalness: 0 },
  rubber: { roughness: 0.74, metalness: 0, clearcoat: 0.12, clearcoatRoughness: 0.55 },
  metal: { roughness: 0.27, metalness: 1 },
  brushed: { roughness: 0.46, metalness: 0.9 },
  glass: {
    roughness: 0.04,
    metalness: 0,
    clearcoat: 1,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  },
  glow: { glow: 2.1 },
}
export const FINISHES = Object.keys(finishes)

export function finish(name, extra = {}) {
  const { glow, ...look } = finishes[name] ?? finishes.satin
  if (glow) {
    // Push past white so lamps, fuses and cores bloom.
    const m = new T.MeshBasicMaterial({ vertexColors: true, ...extra })
    m.color.setScalar(glow)
    m.name = name
    return m
  }
  const Kind = look.clearcoat ? T.MeshPhysicalMaterial : T.MeshStandardMaterial
  const m = new Kind({ vertexColors: true, ...look, ...extra })
  m.name = name
  return m
}

// Packed files store positions and normals as small integers. Widen them
// before applying the node transform that carries the decode scale.
function widen(geometry) {
  for (const key of ['position', 'normal']) {
    const a = geometry.attributes[key]
    const out = new Float32Array(a.count * 3)
    for (let i = 0; i < a.count; i++) {
      out[i * 3] = a.getX(i)
      out[i * 3 + 1] = a.getY(i)
      out[i * 3 + 2] = a.getZ(i)
    }
    geometry.setAttribute(key, new T.BufferAttribute(out, 3))
  }
  return geometry
}

// Load a GLB as { ModelName: [{ finish, geometry }] }. Node transforms are
// baked in, so callers can instance each part straight away.
export async function loadParts(path, signal) {
  const response = await fetch(new URL(path, document.baseURI), { signal })
  if (!response.ok) throw new Error(`${path} ${response.status}`)
  const { scene } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '')
  scene.updateMatrixWorld(true)
  const models = {}
  scene.traverse((node) => {
    if (!node.isMesh) return
    const owner = node.parent && node.parent !== scene && node.parent.name ? node.parent : node
    const geometry = widen(node.geometry).applyMatrix4(node.matrixWorld)
    ;(models[owner.name] ??= []).push({ finish: node.material.name, geometry })
    node.material.dispose()
  })
  return models
}

// A small photo studio: blue sky dome, warm bounce, one key softbox and two
// strips. Reflections of these shapes are what sell lacquer and metal.
function studio() {
  const room = new T.Scene()
  const dome = new T.Mesh(
    new T.SphereGeometry(50, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      vertexShader: `varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 d;
        void main(){
          float h=normalize(d).y;
          vec3 sky=mix(vec3(.80,.93,1.),vec3(.16,.44,.92),smoothstep(0.,.85,h));
          vec3 ground=mix(vec3(.62,.52,.52),vec3(.20,.17,.28),smoothstep(0.,-.7,h));
          gl_FragColor=vec4(mix(ground,sky,smoothstep(-.05,.05,h))*.95,1.);
        }`,
    }),
  )
  room.add(dome)
  const lamp = (w, h, x, y, z, power, tint) => {
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ color: new T.Color(tint).multiplyScalar(power), side: T.DoubleSide }),
    )
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    room.add(m)
  }
  lamp(22, 15, -18, 30, 16, 11, 0xfff4dc)
  lamp(5, 30, 32, 14, 4, 5, 0xbfe6ff)
  lamp(30, 4, 0, 13, -36, 4, 0xffe3f4)
  return room
}

export function createStage(canvas, context, settings) {
  const low = settings.quality === 'low'
  const gpu = new T.WebGLRenderer({ canvas, context })
  gpu.toneMapping = T.NeutralToneMapping
  gpu.toneMappingExposure = 1.02
  gpu.info.autoReset = false
  const scene = new T.Scene()
  scene.background = new T.Color(0x80deff)
  scene.fog = new T.Fog(0xbce9ff, 75, 190)
  const pmrem = new T.PMREMGenerator(gpu)
  const room = studio()
  const environment = pmrem.fromScene(room, 0.02, 0.1, 100)
  room.traverse((o) => {
    o.geometry?.dispose()
    o.material?.dispose()
  })
  pmrem.dispose()
  scene.environment = environment.texture
  scene.environmentIntensity = 0.72

  const hemisphere = new T.HemisphereLight(0xe9f6ff, 0xffd2e6, 0.95)
  const sun = new T.DirectionalLight(0xfff0cc, 2.5)
  const edge = new T.DirectionalLight(0xa0daff, 0.7)
  edge.position.set(4, 5, -10)
  sun.castShadow = gpu.shadowMap.enabled = !low
  gpu.shadowMap.type = T.PCFSoftShadowMap
  sun.shadow.mapSize.setScalar(2048)
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 30, bottom: -26, near: 0.4, far: 118 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias = 0.03
  sun.shadow.bias = -0.0002
  sun.shadow.intensity = 0.72
  scene.add(hemisphere, sun, sun.target, edge)

  let composer, render, bloom
  if (!low) {
    composer = new EffectComposer(
      gpu,
      new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: 4 }),
    )
    render = new RenderPass(scene, null)
    bloom = new UnrealBloomPass(new T.Vector2(1, 1), 0.42, 0.5, 1)
    composer.addPass(render)
    composer.addPass(bloom)
    composer.addPass(new OutputPass())
  }
  let key
  return {
    gpu,
    scene,
    // Follow the rider in two metre steps so shadow edges stay still.
    light(z) {
      const at = Math.round((z + 9) / 2) * 2
      sun.position.set(-20, 40, 16 - at)
      sun.target.position.set(0, 0, -at)
    },
    resize(w, h, ratio) {
      const next = [w, h, ratio].join()
      if (key === next) return
      key = next
      gpu.setPixelRatio(ratio)
      gpu.setSize(w, h, false)
      composer?.setPixelRatio(ratio)
      composer?.setSize(w, h)
    },
    // Draw everything once, hidden parts included, while the player is still
    // aiming. Shaders and meshes are then ready before they appear mid-flight.
    warm(camera) {
      const before = []
      scene.traverse((o) => {
        before.push([o, o.visible, o.count, o.frustumCulled])
        o.visible = true
        if (o.isInstancedMesh && !o.count) o.count = 1
        if (o.isMesh) o.frustumCulled = false
      })
      this.render(camera)
      for (const [o, visible, count, culled] of before) {
        o.visible = visible
        if (o.isInstancedMesh) o.count = count
        o.frustumCulled = culled
      }
    },
    render(camera) {
      gpu.info.reset()
      if (!composer) return gpu.render(scene, camera)
      render.camera = camera
      composer.render()
    },
    dispose() {
      environment.dispose()
      sun.shadow.dispose()
      bloom?.dispose()
      composer?.dispose()
      gpu.dispose()
    },
  }
}
