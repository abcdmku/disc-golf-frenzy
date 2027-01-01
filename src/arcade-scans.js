import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { grain, layer } from './arcade-surfaces.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

// Scanned rocks, trees and objects. One file holds a detailed mesh for close
// up and a small one for far away, sharing the same pictures. A "dress" then
// recolours the same rock for each land, so a boulder can be red sandstone,
// blue ice or cracked lava without another download.

const shared = { time: { value: 0 } }
export const scanTime = shared.time

// low, mid, high: what the photo's dark, middle and light parts become.
// keep: how much of the photo's own colour stays. cap: what settles on top,
// from how level a surface must be. hot: lava in the deep creases. grit: a
// photo layer, and its size in metres, that adds grain when you get close.
const DRESS = {
  plain: { keep: 1, lift: 1.15 },
  mossy: { grit: ['moss', 2.4], keep: 0.9, lift: 1.25, cap: 0x6f8f2c, from: [0.5, 0.95] },
  // Leaves let light through, sway, and take each land's own greens.
  leaf: { low: 0x16420e, mid: 0x5da32c, high: 0xe2f27c, keep: 0.12, lift: 1.55, glow: 0.3, sway: 1 },
  deepleaf: { low: 0x0c3312, mid: 0x3d8a30, high: 0xc3e66a, keep: 0.12, lift: 1.5, glow: 0.28, sway: 1 },
  needle: { low: 0x0a3320, mid: 0x2f8048, high: 0xa8dc7e, keep: 0.1, lift: 1.5, glow: 0.24, sway: 0.5 },
  blossom: { low: 0x7c2450, mid: 0xf07fb0, high: 0xfff0f6, keep: 0.05, lift: 1.7, glow: 0.3, sway: 1 },
  flower: { keep: 1, lift: 1.7, glow: 0.3, sway: 1.4 },
  blade: { low: 0x1f5a12, mid: 0x55992a, high: 0xa6d552, keep: 0.05, lift: 1.5, glow: 0.3, sway: 2 },
  red: { grit: ['cliff', 5], low: 0x4f170c, mid: 0xc4572b, high: 0xffc184, keep: 0.35, lift: 1.1 },
  ice: {
    grit: ['ice', 4.5],
    low: 0x0b4a86,
    mid: 0x4fa9d8,
    high: 0xeafaff,
    keep: 0.02,
    lift: 1.25,
    gloss: 0.2,
    cap: 0xf1f8ff,
    from: [0.42, 0.72],
    rim: 0x2f9be0,
    deep: 0x06304f,
  },
  basalt: {
    grit: ['basalt', 5],
    low: 0x0d090d,
    mid: 0x40323a,
    high: 0x9b7d72,
    keep: 0.2,
    lift: 1,
    hot: 1,
  },
  ember: {
    low: 0x120a0c,
    mid: 0x4a3436,
    high: 0xa87f6c,
    keep: 0.1,
    lift: 1,
    hot: 2.4,
    grit: ['basalt', 1.6],
  },
  wet: {
    grit: ['basalt', 5],
    low: 0x081318,
    mid: 0x3c525a,
    high: 0xa3bdbb,
    keep: 0.25,
    lift: 1,
    gloss: 0.42,
    cap: 0x50702f,
    from: [0.72, 1.02],
  },
  cloud: { low: 0xc23a72, mid: 0xff86a8, high: 0xffe9dc, keep: 0, lift: 1.3, gloss: 1, rim: 0xffc9a0 },
  cable: { keep: 0.5, low: 0x171b28, mid: 0x77839c, high: 0xe4ecff, lift: 1.1 },
  moon: { grit: ['slab', 5], low: 0x24161f, mid: 0x8a6250, high: 0xf0cda2, keep: 0.1, lift: 1.15 },
  slate: { grit: ['basalt', 5], low: 0x10121f, mid: 0x4d5673, high: 0xb9c6e6, keep: 0.1, lift: 1.1 },
  geode: {
    grit: ['ice', 4],
    low: 0x1b0a3d,
    mid: 0x6a35b0,
    high: 0xffb3ee,
    keep: 0.05,
    lift: 1.1,
    gloss: 0.35,
    rim: 0xff5fe0,
  },
  sea: {
    low: 0x07203a,
    mid: 0x2b6f9f,
    high: 0xe9f8ff,
    keep: 0.12,
    lift: 1.5,
    gloss: 0.45,
    rim: 0x5fb8ff,
  },
  chrome: { keep: 0, low: 0x777777, mid: 0xffffff, high: 0xffffff, lift: 1, oil: 1 },
  lost: { keep: 0.6, low: 0x0a0e18, mid: 0x55658c, high: 0xd6e2ff, lift: 1.25, rim: 0x8fb0ff, edge: 1 },
}

// `fill` lifts the shaded side, for things you have to spot in time.
export function dress(source, name, fill = 0) {
  const look = DRESS[name] ?? DRESS.plain
  const chrome = !!look.oil
  const m = new T.MeshStandardMaterial({
    map: chrome ? null : source.map,
    normalMap: source.normalMap,
    aoMap: source.aoMap,
    roughnessMap: look.gloss || chrome ? null : source.roughnessMap,
    metalnessMap: look.gloss || chrome ? null : source.metalnessMap,
    roughness: chrome ? 0.07 : (look.gloss ?? source.roughness),
    metalness: chrome ? 1 : look.gloss ? 0 : source.metalness,
    color: source.color,
    side: source.side,
    alphaTest: look.sway ? 0.34 : source.alphaTest || (source.transparent ? 0.5 : 0),
  })
  m.normalScale.copy(source.normalScale)
  if (look.sway) {
    m.side = T.DoubleSide
    m.aoMap = m.roughnessMap = m.metalnessMap = m.normalMap = null
    m.roughness = 0.85
    m.metalness = 0
  }
  if (!source.map) m.color.setHex(chrome ? 0xffffff : 0x8d94a6)
  const color = (hex) => ({ value: new T.Color(hex ?? 0) })
  const own = {
    low3: color(look.low),
    mid3: color(look.mid),
    high3: color(look.high),
    cap3: color(look.cap),
    rim3: color(look.rim),
    deep3: color(look.deep),
    capFrom: { value: new T.Vector2(...(look.from ?? [2, 3])) },
    keep: { value: look.keep },
    lift: { value: look.lift },
    time: shared.time,
    ...grain,
  }
  const plain = look.keep === 1 || !DRESS[name]
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, own)
    shader.vertexShader =
      'varying float tall; varying vec3 own, face; uniform float time;\n' +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        `${
          look.sway
            ? `#ifdef USE_INSTANCING
          float gust = instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17;
          transformed.xz += ${(look.sway * 0.011).toFixed(3)} * transformed.y * vec2(sin(time * 1.7 + gust + transformed.y * 5.), cos(time * 1.3 + gust));
        #endif`
            : ''
        }
        #ifdef USE_INSTANCING
          tall = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;
          own = transformed * vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        #else
          tall = (modelMatrix * vec4(transformed, 1.)).y; own = transformed;
        #endif
        face = objectNormal;
        #include <project_vertex>`,
      )
    shader.fragmentShader =
      `varying float tall; varying vec3 own, face; ${look.grit ? 'uniform sampler2DArray coat, form;' : ''} uniform vec3 low3, mid3, high3, cap3, rim3, deep3; uniform vec2 capFrom; uniform float keep, lift, time;
      ` +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `#include <map_fragment>
          ${
            look.grit
              ? `vec3 blend = pow(abs(normalize(face)), vec3(4.)); blend /= blend.x + blend.y + blend.z; vec3 g3 = own / ${look.grit[1].toFixed(2)}; const float gk = ${layer(look.grit[0])}.;
          float closeBy = smoothstep(75., 14., vViewPosition.z);
          vec3 fx = texture(form, vec3(g3.zy * vec2(1., -1.), gk)).rgb, fy = texture(form, vec3(g3.xz, gk)).rgb, fz = texture(form, vec3(g3.xy * vec2(1., -1.), gk)).rgb;
          float speck = dot(vec3(fx.b, fy.b, fz.b), blend);
          diffuseColor.rgb *= mix(1., .5 + speck, closeBy);`
              : ''
          }
          float grain = clamp(pow(max(0., dot(diffuseColor.rgb, vec3(.3, .59, .11))), .5) * lift, 0., 1.);
          ${
            plain
              ? 'diffuseColor.rgb *= lift;'
              : `vec3 graded = grain < .5 ? mix(low3, mid3, grain * 2.) : mix(mid3, high3, grain * 2. - 1.);
          diffuseColor.rgb = mix(graded, diffuseColor.rgb * lift, keep);`
          }`,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          ${
            look.grit
              ? `{ vec2 a = fx.rg * 2. - 1., b = fy.rg * 2. - 1., c = fz.rg * 2. - 1.;
            vec3 push = vec3(0., a.y, a.x) * blend.x + vec3(b.x, 0., -b.y) * blend.y + vec3(c.x, c.y, 0.) * blend.z;
            // Close enough to the model's own axes; the grain is tiny.
            normal = normalize(normal + (viewMatrix * vec4(push, 0.)).xyz * .6 * closeBy); }`
              : ''
          }`,
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          float crease = 1.;
          #ifdef USE_AOMAP
            crease = texture2D(aoMap, vAoMapUv).r;
          #endif
          ${
            look.cap
              ? `float settled = smoothstep(capFrom.x, capFrom.y, inverseTransformDirection(normal, viewMatrix).y + (grain - .5) * .45);
          diffuseColor.rgb = mix(diffuseColor.rgb, cap3 * (.72 + .45 * grain), settled);
          ${look.gloss ? 'roughnessFactor = mix(roughnessFactor, .8, settled);' : ''}`
              : ''
          }
          diffuseColor.rgb *= mix(1., smoothstep(.0, .9, crease), .62);
          float facing = abs(dot(normal, normalize(vViewPosition)));
          ${look.rim ? `totalEmissiveRadiance += rim3 * pow(1. - facing, ${look.edge ? '2.6' : '4.'}) * ${look.edge ? '.55' : '.5'};` : ''}
          ${fill ? `totalEmissiveRadiance += diffuseColor.rgb * ${fill.toFixed(2)};` : ''}
          ${look.glow ? `totalEmissiveRadiance += diffuseColor.rgb * ${look.glow};` : ''}
          ${look.deep ? 'totalEmissiveRadiance += deep3 * (1. - facing * .5);' : ''}
          ${
            look.hot
              ? `float heat = smoothstep(${look.hot > 1 ? '.62, .2' : '.34, .1'}, crease + (grain - .4) * .3)${look.hot > 1 ? '' : ' * smoothstep(30., 1., tall)'};
          totalEmissiveRadiance += mix(vec3(1., .16, .01), vec3(1., .62, .12), heat) * heat * (2.2 + .6 * sin(time * 1.5 + tall * .4));`
              : ''
          }
          ${
            look.oil
              ? `float film = facing * 1.35 + grain * .1 + tall * .012 + time * .05;
          diffuseColor.rgb = mix(vec3(1.), .55 + .55 * cos(6.28318 * (film + vec3(0., .33, .67))), .82);
          totalEmissiveRadiance += diffuseColor.rgb * pow(1. - facing, 3.) * .6;`
              : ''
          }`,
        )
    if (look.edge)
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        'outgoingLight = outgoingLight * 1.6 + totalEmissiveRadiance * .9;\n#include <opaque_fragment>',
      )
  }
  m.customProgramCacheKey = () =>
    ['scan', plain, look.cap, look.gloss, look.rim, look.edge, look.deep, look.hot, look.oil]
      .map(Boolean)
      .join() +
    look.grit +
    fill +
    [look.sway, look.glow]
  return m
}

// Compressed files store small integers. Instancing wants plain numbers, with
// the node's own scale already applied.
function unpack(mesh) {
  const g = new T.BufferGeometry()
  for (const key of ['position', 'normal', 'uv']) {
    const a = mesh.geometry.attributes[key]
    if (!a) continue
    const n = a.itemSize,
      out = new Float32Array(a.count * n)
    for (let i = 0; i < a.count; i++) for (let k = 0; k < n; k++) out[i * n + k] = a.getComponent(i, k)
    g.setAttribute(key, new T.BufferAttribute(out, n))
  }
  g.setIndex(mesh.geometry.index)
  return g.applyMatrix4(mesh.matrixWorld)
}

// Resolves to { near: [{ geometry, source }], far: [...] }.
export async function scan(file, signal) {
  const response = await fetch(new URL(`./world/scans/${file}.glb`, document.baseURI), { signal })
  if (!response.ok) throw new Error(`${file} ${response.status}`)
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const { scene } = await loader.parseAsync(await response.arrayBuffer(), '')
  scene.updateMatrixWorld(true)
  const parts = { near: [], far: [] }
  scene.traverse((o) => {
    if (!o.isMesh) return
    for (const map of [o.material.map, o.material.normalMap, o.material.aoMap])
      if (map) map.anisotropy = 4
    const far = o.name.startsWith('far') || o.parent?.name.startsWith('far')
    parts[far ? 'far' : 'near'].push({ geometry: unpack(o), source: o.material })
  })
  if (!parts.far.length) parts.far = parts.near
  return parts
}
