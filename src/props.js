import { Color, InstancedMesh, Matrix4, Vector2 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

// Typical linear-light luminance and default tint of each textured surface.
// Replacing hue while preserving texture contrast lets the same leaves work
// in a warm meadow, an icy mountain pass, or the violet storm world.
const surfaces = {
  Leaves_NormalTree: [0.16, 0x78bb34],
  Leaves_Pine: [0.08, 0x288862],
  Leaves: [0.2, 0x84b734],
  Flowers: [0.36, 0xff9c43],
  Grass: [0.77, 0x93cc40],
  Rocks: [0.09, 0xa6a28e],
}

function shade(material, tree, surface, { wind, reduced, clock, snow }) {
  const sway = !reduced && clock && wind && material.name !== 'Rocks'
  const frosted = snow && (material.name === 'Leaves_Pine' || material.name === 'Rocks')
  material.onBeforeCompile = (shader) => {
    if (sway) {
      shader.uniforms.canopyTime = clock
      shader.uniforms.breeze = {
        value: new Vector2(wind.x, -wind.z).clampLength(0, 9).multiplyScalar(tree ? 0.004 : 0.024),
      }
      // Bend in a shared world direction, with each phase linked to the
      // plant's root. Trunk, branches and foliage stay attached as it moves.
      shader.vertexShader =
        'uniform float canopyTime; uniform vec2 breeze;\n' +
        shader.vertexShader.replace(
          '#include <project_vertex>',
          `
          vec4 plant = instanceMatrix * vec4(transformed, 1.);
          vec3 root = instanceMatrix[3].xyz;
          float bend = smoothstep(-.8, 1., transformed.y);
          float pulse = sin(2.0 * canopyTime + dot(root.xz, vec2(.2,.36)));
          plant.xz += breeze * bend * (.76 + .52 * pulse) * length(instanceMatrix[1].xyz);
          vec4 mvPosition = modelViewMatrix * plant;
          gl_Position = projectionMatrix * mvPosition;
        `,
        )
    }
    if (surface) {
      shader.uniforms.baseLuma = { value: surface[0] }
      shader.fragmentShader =
        'uniform float baseLuma;\n' +
        shader.fragmentShader.replace(
          '#include <map_fragment>',
          `#include <map_fragment>
         float luma = dot(diffuseColor.rgb, vec3(.213, .715, .072));
         diffuseColor.rgb = vec3(.21 + .79 * min(luma / baseLuma, 1.8));`,
        )
    }
    if (frosted) {
      // Accumulate snow on upward-facing ledges and higher branches.
      const varying = 'varying float drift;\n'
      shader.vertexShader =
        varying +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
         drift = normal.y + .23 * position.y - .28 * length(position.xz);`,
        )
      shader.fragmentShader =
        varying +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `#include <color_fragment>
         float powder = smoothstep(.66, .76, drift);
         diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.81,.95,1.), powder);`,
        )
    }
    // Keep depth writes and leaf alpha cutouts. Stipple only the portion
    // between the camera and the disc when passing through a tree crown.
    if (tree) {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <alphatest_fragment>',
        `#include <alphatest_fragment>
         float coverage = smoothstep(1.25, 4., length(vViewPosition));
         float dither = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.00584))));
         if (coverage <= dither) discard;`,
      )
    }
  }
  material.customProgramCacheKey = () => `nature-${tree}-${!!surface}-${!!sway}-${!!frosted}`
}

function batch(mesh, name, instances, options) {
  const { geometry, material } = mesh
  const surface = surfaces[material.name]
  const trees = name.startsWith('tree_')
  const useTint = name.startsWith('flower_') ? material.name === 'Flowers' : material.name !== 'Flowers'
  // The source kit darkens every plant base to nearly black. Lift its
  // baked occlusion because the terrain already carries contact shadows.
  const colors = geometry.getAttribute('color')
  if (colors && material.name !== 'Flowers') {
    const floor = material.name === 'Grass' ? 0.59 : trees ? 0.17 : 0.35
    for (let i = 0; i < colors.count; i++) {
      const value = floor + (1 - floor) * colors.getX(i)
      colors.setXYZ(i, value, value, value)
    }
  }
  shade(material, trees, surface, options)
  const result = new InstancedMesh(geometry, material, instances.length)
  result.name = `${name}/${material.name}`
  const rotation = new Matrix4(),
    matrix = new Matrix4(),
    color = new Color()
  instances.forEach(({ x, y, z, sx = 1, sy = sx, sz = sx, angle = 0, color: tint }, i) => {
    // Quantized GLBs carry their original dimensions in node transforms.
    matrix.makeScale(sx, sy, sz).premultiply(rotation.makeRotationY(angle))
    matrix.setPosition(x, y, z).multiply(mesh.matrixWorld)
    result.setMatrixAt(i, matrix)
    if (surface) result.setColorAt(i, color.set(useTint && tint != null ? tint : surface[1]))
  })
  return result
}

function release(mesh) {
  const { geometry, material } = mesh
  geometry.dispose()
  material.map?.dispose()
  material.map?.image?.close?.()
  material.dispose()
}

// Load only models used on this hole. Every primitive becomes a single draw
// call, independent of how many copies the generator placed.
export function addProps(group, instances, options = {}) {
  const controller = new AbortController()
  const loader = new GLTFLoader()
  const batches = []
  const byModel = new Map()
  for (const item of instances) {
    if (!byModel.has(item.name)) byModel.set(item.name, [])
    byModel.get(item.name).push(item)
  }

  async function load(name, items) {
    const { signal } = controller
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}nature/${name}.glb`, { signal })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const { scene } = await loader.parseAsync(await response.arrayBuffer(), '')
      scene.updateMatrixWorld()
      scene.traverse((obj) => {
        if (!obj.isMesh) return
        // Parsing can finish after switching holes even if fetch was aborted.
        if (signal.aborted) return release(obj)
        const model = batch(obj, name, items, options)
        batches.push(model)
        group.add(model)
      })
    } catch (error) {
      if (!signal.aborted) console.warn(`Could not load scenery model ${name}`, error)
    }
  }
  for (const [name, items] of byModel) load(name, items)
  return () => {
    controller.abort()
    for (const mesh of batches) {
      mesh.removeFromParent()
      mesh.dispose()
      release(mesh)
    }
    batches.length = 0
  }
}
