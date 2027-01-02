import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { PunchPass } from './arcade-punch.js'
import { ShadePass } from './arcade-shade.js'

export function createStage(canvas, context, settings) {
  const low = settings.quality === 'low'
  const gpu = new T.WebGLRenderer({ canvas, context })
  gpu.toneMapping = T.CustomToneMapping // see arcade-punch.js
  gpu.info.autoReset = false
  const scene = new T.Scene()
  scene.background = new T.Color(0x80deff)
  scene.fog = new T.Fog(0xbce9ff, 110, 430)
  const sun = new T.DirectionalLight(0xfff0cc, 2.5)
  sun.castShadow = gpu.shadowMap.enabled = !low
  gpu.shadowMap.type = T.PCFSoftShadowMap
  sun.shadow.mapSize.setScalar(2048)
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 30, bottom: -26, near: 0.4, far: 118 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias = 0.03
  sun.shadow.bias = -0.0002
  sun.shadow.intensity = 0.72
  scene.add(sun, sun.target)

  let composer, render, bloom, shade, punch
  if (!low) {
    composer = new EffectComposer(
      gpu,
      new T.WebGLRenderTarget(1, 1, {
        type: T.HalfFloatType,
        samples: 4,
        depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
      }),
    )
    render = new RenderPass(scene, null)
    bloom = new UnrealBloomPass(new T.Vector2(1, 1), 0.36, 0.55, 0.95)
    shade = new ShadePass()
    composer.addPass(render)
    composer.addPass(shade)
    composer.addPass(bloom)
    punch = new PunchPass()
    composer.addPass(punch)
  }
  // New models wait here while their pictures upload and shaders compile, a
  // little each frame, so nothing stalls when they join a throw.
  const line = []
  function usher(camera) {
    const until = performance.now() + 4
    while (line.length && performance.now() < until) {
      const next = line[0]
      if (next.maps.length) gpu.initTexture(next.maps.pop())
      else if (!next.crew) {
        next.crew = new T.Group().add(...next.meshes)
        const before = gpu.getRenderTarget()
        gpu.setRenderTarget(composer?.readBuffer ?? null)
        gpu.compileAsync(next.crew, camera, scene).then(() => (next.ready = true))
        gpu.setRenderTarget(before)
        return
      } else if (next.ready) {
        line.shift()
        next.done()
      } else return
    }
  }
  // Shaders take seconds to compile on some computers. Do it in the background
  // with the page still responsive, and hold the first picture until they're in.
  let state = 'new'
  function prepared(camera) {
    if (state === 'new') {
      state = 'busy'
      const before = gpu.getRenderTarget()
      gpu.setRenderTarget(composer?.readBuffer ?? null)
      gpu.compileAsync(scene, camera).then(
        () => (state = 'ready'),
        () => (state = 'ready'),
      )
      gpu.setRenderTarget(before)
    }
    return state === 'ready'
  }
  // A hard swap of the two reflection maps changes all the shaded faces
  // in one frame. Blend the baked maps once while crossing the border,
  // so the individual materials still sample just one environment.
  let twilight
  const mixSky = new FullScreenQuad(
    new T.ShaderMaterial({
      uniforms: { before: { value: null }, after: { value: null }, amount: { value: 0 } },
      vertexShader: 'void main() { gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `uniform sampler2D before, after; uniform float amount;
        void main() {
          ivec2 p = ivec2(gl_FragCoord.xy);
          gl_FragColor = mix(texelFetch(before, p, 0), texelFetch(after, p, 0), amount);
        }`,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    }),
  )
  let key
  return {
    prepared,
    admit(meshes, done) {
      const maps = new Set()
      for (const { material: m } of meshes)
        for (const map of [m.map, m.normalMap, m.aoMap, m.roughnessMap, m.metalnessMap])
          if (map) maps.add(map)
      line.push({ meshes, maps: [...maps], done })
    },
    gpu,
    scene,
    reflections(from, to, t) {
      if (twilight && t <= 0) return from.texture
      if (t >= 1) return to.texture
      if (!twilight) {
        // Warm the shader on the tee, then reuse this one target.
        twilight = from.clone()
        twilight.depthBuffer = false
      }
      const u = mixSky.material.uniforms
      u.before.value = from.texture
      u.after.value = to.texture
      u.amount.value = t
      const target = gpu.getRenderTarget()
      gpu.setRenderTarget(twilight)
      mixSky.render(gpu)
      gpu.setRenderTarget(target)
      return twilight.texture
    },
    // Follow the rider in two metre steps so shadow edges stay still.
    light(z, direction, color, power, canopy = 0) {
      const at = Math.round((z + 9) / 2) * 2
      sun.target.position.set(0, 0, -at)
      sun.position.copy(sun.target.position).addScaledVector(direction, 62)
      sun.color.copy(color)
      sun.intensity = power
      shade?.canopy(direction, canopy)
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
    render(camera, surge = 0, fever = 0) {
      gpu.info.reset()
      usher(camera)
      if (!composer) return gpu.render(scene, camera)
      render.camera = shade.camera = camera
      punch.surge = surge
      punch.fever = fever
      composer.render()
    },
    dispose() {
      line.length = 0
      mixSky.material.dispose()
      mixSky.dispose()
      twilight?.dispose()
      sun.shadow.dispose()
      bloom?.dispose()
      shade?.dispose()
      punch?.dispose()
      composer?.dispose()
      gpu.dispose()
    },
  }
}
