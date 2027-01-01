import {
  Color,
  InstancedMesh,
  Matrix4,
  MeshDepthMaterial,
  MeshLambertMaterial,
  RGBADepthPacking,
  Vector2,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

// Typical linear-light luminance and default tint of each textured surface.
// Replacing hue while preserving texture contrast lets the same leaves work
// in a warm meadow, an icy mountain pass, or the violet storm world.
const surfaces = {
  Leaves_NormalTree: [0.16, 0x78bb34],
  Leaves_TwistedTree: [0.16, 0x81a645],
  Leaves_Pine: [0.08, 0x288862],
  Leaves: [0.2, 0x84b734],
  Flowers: [0.36, 0xff9c43],
  Grass: [0.77, 0x93cc40],
  Rocks: [0.09, 0xa6a28e],
  PathRocks: [0.11, 0x977b5a],
}

// A small break in the crown lets light through the entire stack of leaf
// cards. Project along the sun to keep the patch anchored as the camera moves.
const shafts = `
  varying vec2 vShaft;
  float sunbreak(vec2 p) {
    vec2 twist = sin(p.yx*3.7+p.xy*2.2);
    vec2 wave = sin(p*12.5+twist*2.4);
    return .45*(wave.x+wave.y)+.23*sin(21.*p.x-12.*p.y);
  }
`
function canopyShadow() {
  const depth = new MeshDepthMaterial({ depthPacking: RGBADepthPacking })
  depth.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec2 vShaft;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
       vec3 local = (instanceMatrix * vec4(position,1.)).xyz;
       vShaft = local.xz + vec2(.74,.36)*local.y/.84;`,
      )
    shader.fragmentShader =
      shafts +
      shader.fragmentShader.replace(
        '#include <alphatest_fragment>',
        `#include <alphatest_fragment>
       if(sunbreak(vShaft)>.54) discard;`,
      )
  }
  return depth
}

function shade(material, tree, surface, { wind, reduced, clock, snow, overcast = 0, discView }) {
  const leaves = material.name.startsWith('Leaves')
  const stone = material.name.includes('Rocks')
  const sway = !reduced && clock && wind && !stone
  const frosted = snow && (leaves || stone)
  const bark = material.name.startsWith('Bark')
  if (material.map) material.map.anisotropy = 2
  material.onBeforeCompile = (shader) => {
    if (sway) {
      shader.uniforms.canopyTime = clock
      shader.uniforms.breeze = {
        value: new Vector2(wind.x + 1.1, -0.33 - wind.z)
          .clampLength(0, 9)
          .multiplyScalar(tree ? 0.0038 : 0.029),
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
          float bend = smoothstep(-.86, .82, transformed.y);
          float pulse = sin(1.86 * canopyTime + dot(root.xz, vec2(.25,.36)));
          float flutter = sin(4.96 * canopyTime + dot(plant.xyz,vec3(1.5,1.9,.6)));
          plant.xz += breeze * bend * (.46 + .54 * pulse + .13 * flutter) * length(instanceMatrix[1].xyz);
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
         diffuseColor.rgb = vec3(.09 + .91 * min(luma / baseLuma, 2.1));`,
        )
    }
    // Each clump's top has a warm, waxy edge. Give the undersides a cool
    // bounce and transmit some backlight through the cutout leaf cards.
    if (leaves || bark || stone) {
      const varying = 'varying vec3 vWood;\n'
      const dapple = tree && !snow
      shader.vertexShader =
        varying +
        (dapple ? 'varying vec2 vShaft;\n' : '') +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
        vec3 local = (instanceMatrix * vec4(position,1.)).xyz;
        ${dapple ? 'vShaft = local.xz + vec2(.74,.36)*local.y/.84;' : ''}
        float sunlit = smoothstep(-.42,1.13,position.y - position.x*.42);
        float fleck = dot(sin(local * vec3(2.5,3.7,2.15)), vec3(.31,.24,.45));
        vWood=vec3(sunlit,fleck,position.y);`,
        )
      shader.uniforms.woodLight = { value: 1 - overcast }
      shader.fragmentShader =
        varying +
        (dapple ? shafts : '') +
        'uniform float woodLight;\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
          float lightMask=smoothstep(-.36,.8,vWood.y);
          float shafts=${dapple ? 'smoothstep(.22,.69,sunbreak(vShaft))*woodLight' : '0.'};
          ${
            leaves
              ? `
            float leafHeight = clamp(.18 + .82*vWood.x + .22*vWood.y,0.,1.);
            vec3 back = normalize((viewMatrix*vec4(-.74,.84,-.36,0.)).xyz);
            float transmission=pow(max(0.,dot(back,-normalize(vViewPosition))),3.);
            float glint = pow(max(0.,dot(normal.xy, back.xy)),3.);
            float edge = pow(1. - max(0.,dot(normal,normalize(vViewPosition))),3.);
            vec3 warm=vec3(1.28,1.22,.75);
            outgoingLight *= mix(vec3(.54,.74,.99),warm,leafHeight);
            outgoingLight += diffuseColor.rgb * vec3(.88,.77,.32)*shafts*(.45+.55*lightMask);
            outgoingLight += diffuseColor.rgb * vec3(1.65,1.,.37) * woodLight *
              (.45*transmission + .1*edge + glint*.22) * (.3 + .7*lightMask);
          `
              : bark
                ? `
            outgoingLight *= mix(vec3(.59,.71,.81),vec3(1.18,1.12,.83),lightMask);
            outgoingLight += vec3(.025,.012,.006)*(.54+lightMask+2.8*shafts);
          `
                : `
            outgoingLight *= mix(vec3(.59,.69,.81),vec3(1.12,1.09,.94),smoothstep(-.76,.55,vWood.z));
          `
          }
        #include <opaque_fragment>`,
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
      shader.uniforms.discView = discView ?? { value: [0, 0, 0] }
      shader.fragmentShader =
        'uniform vec3 discView;\n' +
        shader.fragmentShader.replace(
          '#include <alphatest_fragment>',
          `#include <alphatest_fragment>
         float along=clamp(dot(vViewPosition,discView)/max(.01,dot(discView,discView)),0.,1.);
         float clearance=distance(vViewPosition,discView*along);
         float coverage = min(smoothstep(.64, 3.3, length(vViewPosition)),smoothstep(.28,1.36,clearance));
         float dither = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.00584))));
         if (coverage <= dither) discard;`,
        )
    }
  }
  material.customProgramCacheKey = () =>
    `nature-${tree}-${leaves}-${stone}-${bark}-${!!surface}-${!!sway}-${!!frosted}-${!!snow}`
}

function batch(mesh, name, instances, options) {
  const { geometry, material: source } = mesh
  // The matte plant surfaces can share a diffuse-only lighting pass, while
  // keeping the cutout textures and the original vertex occlusion.
  const material = new MeshLambertMaterial({
    name: source.name,
    color: source.color,
    map: source.map,
    alphaTest: source.alphaTest,
    side: source.side,
    vertexColors: source.vertexColors,
  })
  const surface = surfaces[material.name]
  const trees = name.startsWith('tree_')
  const useTint = name.startsWith('flower_') ? material.name === 'Flowers' : material.name !== 'Flowers'
  // The source kit darkens every plant base to nearly black. Lift its
  // baked occlusion because the terrain already carries contact shadows.
  const colors = geometry.getAttribute('color')
  if (colors && material.name !== 'Flowers') {
    const floor = material.name === 'Grass' ? 0.59 : trees ? 0.22 : 0.43
    for (let i = 0; i < colors.count; i++) {
      const value = floor + (1 - floor) * colors.getX(i)
      colors.setXYZ(i, value, value, value)
    }
  }
  shade(material, trees, surface, options)
  const result = new InstancedMesh(geometry, material, instances.length)
  if (!options.low && !options.snow && trees && material.name.startsWith('Leaves'))
    result.customDepthMaterial = canopyShadow()
  result.castShadow =
    !options.low &&
    (trees || name === 'bush_common' || name.startsWith('rock_') || name === 'bush_flowering')
  result.receiveShadow = !options.low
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
  if (options.cull) {
    // Keep the high-detail blossoms local without splitting every species
    // into per-cell meshes. Repack visible instances only after camera travel.
    const radius = name.startsWith('bush_') || name.startsWith('rock_') ? 49 : 22
    const distance = trees ? options.treeRadius : radius * (options.low ? 0.65 : 1)
    const matrices = result.instanceMatrix.array.slice()
    const colors = result.instanceColor?.array.slice()
    result.computeBoundingSphere()
    options.cull.push(({ x, z }, front, cosine) => {
      let count = 0
      for (let i = 0; i < instances.length; i++) {
        const item = instances[i]
        const dx = item.x - x,
          dz = item.z - z
        const d2 = dx * dx + dz * dz
        if (!item.interactive && d2 > distance * distance) continue
        // Keep nearby casters even when they are just outside the camera.
        const pad = trees ? 17 : result.castShadow ? 6 : 3
        if (dx * front.x + dz * front.z + pad < Math.sqrt(d2) * cosine) continue
        result.instanceMatrix.array.set(matrices.subarray(16 * i, 16 * i + 16), 16 * count)
        if (colors) result.instanceColor.array.set(colors.subarray(3 * i, 3 * i + 3), 3 * count)
        ++count
      }
      result.count = count
      result.instanceMatrix.needsUpdate = true
      if (colors) result.instanceColor.needsUpdate = true
    })
  }
  return result
}

function release(mesh) {
  const { geometry, material } = mesh
  mesh.customDepthMaterial?.dispose()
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
      const response = await fetch(`${import.meta.env?.BASE_URL ?? './'}nature/${name}.glb`, { signal })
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
