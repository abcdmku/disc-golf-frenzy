import * as T from 'three'
import { finish, loadParts } from './arcade-look.js'

const SECTION = 30
const WORLD = 300
const SLOTS = 8
// Sections within about 45 m use the detailed rails.
const NEAR = 3
const HALF = 14.1
const base = import.meta.env?.BASE_URL ?? './'

// Deck paint for the beach, candy and neon worlds. base and grade are the two
// ends of the surface tone, line is the lane edge and edge the strip by the rail.
const worlds = [
  {
    name: 'Beach',
    base: '#b98f68',
    grade: '#cda781',
    line: '#e3d6bd',
    edge: '#94694c',
    sky: 0.6,
  },
  {
    name: 'Candy',
    base: '#d56f96',
    grade: '#e287a8',
    line: '#f3dcd2',
    edge: '#c9557f',
    sky: 0.6,
  },
  {
    name: 'Neon',
    base: '#282164',
    grade: '#322a78',
    line: '#4ec9ea',
    edge: '#1a1546',
    sky: 0.2,
  },
]
const worldAt = (section) => (section < 0 ? 0 : Math.floor((section * SECTION) / WORLD) % 3)

// Markings are drawn analytically in metres, filtered to the pixel footprint,
// so they stay crisp under the disc and never shimmer in the distance.
const deckHead = /* glsl */ `
  varying vec2 vDeck;
  varying float vRow;
  uniform sampler2D grain;
  uniform vec3 deckBase, deckGrade, deckLine, deckEdge;
  vec3 deckColor, deckGlow;
  vec2 deckSlope;
  float deckRough;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453);
  }
  // Coverage of a stripe of half width h, at distance d from its middle.
  float stripe(float d, float h, float w) {
    return min(1., 2. * h / w) * clamp((h - abs(d)) / w + .5, 0., 1.);
  }
  float past(float d, float w) {
    return clamp(d / w + .5, 0., 1.);
  }

  #if WORLD == 0
  // Long sun-bleached boards, laid along the lane with staggered ends.
  void surface(vec2 p, vec2 w) {
    float b = p.x / .7 + .5, id = floor(b), u = (fract(b) - .5) * .7;
    float run = (p.y + 5. * floor(6. * hash(vec2(id, 3.)))) / 15.;
    float v = (fract(run) - .5) * 15.;
    float tone = hash(vec2(id, mod(floor(run), 2.)));
    vec2 at = vec2(p.x / 2.8, p.y / 10.) + tone * vec2(3.7, 9.1);
    vec4 g = textureGrad(grain, at, dFdx(p) / vec2(2.8, 10.), dFdy(p) / vec2(2.8, 10.));
    float side = .35 - abs(u), end = 7.5 - abs(v);
    float gap = max(stripe(side, .012, w.x), stripe(end, .012, w.y));
    deckColor = mix(deckBase, deckGrade, tone * .7 + .15) * (.86 + .28 * g.r);
    deckColor *= 1. - .5 * gap;
    deckRough = .6 + .3 * (g.r - .5) + .2 * gap;
    float near = clamp(.05 / w.x, 0., 1.);
    deckSlope = -near * vec2(sign(u) * .3, sign(v) * .2) * (1. - smoothstep(vec2(.01), vec2(.05), vec2(side, end)));
  }
  #elif WORLD == 1
  // One poured sheet of glaze with a slow, shallow swell.
  void surface(vec2 p, vec2 w) {
    const float k = .2094395;
    float warp = sin(p.y * k * 2. + 1.3 * sin(p.x * .31)) * 1.4;
    float swirl = .5 + .5 * sin(p.x * .55 + warp + .8 * sin(p.y * k));
    float cloud = texture2D(grain, p / vec2(14., 15.)).g;
    deckColor = mix(deckBase, deckGrade, smoothstep(.1, .9, swirl * .6 + cloud * .4));
    deckRough = .36 + .2 * (cloud - .5);
    deckSlope = .012 * vec2(cos(p.x * .9 + warp), cos(p.y * k * 3. + p.x * .4));
  }
  #else
  // Polished dark slabs. The thin joints are the only pattern.
  void surface(vec2 p, vec2 w) {
    vec2 size = vec2(7., 7.5);
    vec2 q = p / size + vec2(.5, 0.), id = floor(q);
    vec2 d = (.5 - abs(fract(q) - .5)) * size;
    float seam = max(stripe(d.x, .025, w.x), stripe(d.y, .025, w.y));
    float glint = max(stripe(d.x - .05, .012, w.x), stripe(d.y - .05, .012, w.y));
    float cloud = texture2D(grain, p / vec2(14., 15.)).g;
    deckColor = mix(deckBase, deckGrade, .25 + .5 * hash(vec2(id.x, mod(id.y, 4.))) + .5 * (cloud - .5));
    deckColor = deckColor * (1. - .6 * seam) + deckLine * glint * .05;
    deckRough = .34 + .1 * (cloud - .5) + .3 * seam;
    deckSlope = vec2(0.);
  }
  #endif

  void paintDeck() {
    vec2 p = vDeck, w = max(fwidth(p), vec2(1e-4));
    float a = abs(p.x);
    surface(p, w);
    deckGlow = vec3(0.);

    // Centre line: one long soft stroke per section.
    float stroke = past(12.5 - abs(p.y - 15.), max(w.y, .8));
    float centre = stroke * (stripe(p.x, .1, w.x) * CORE + exp(-p.x * p.x * 1.6) * HALO);
    // Lane edges, with a plain darker strip up to the rail.
    float outside = past(a - 13.05, w.x);
    float rim = stripe(a - 13.02, .09, w.x);
    deckColor = mix(deckColor, deckEdge * (.7 + .6 * dot(deckColor, vec3(.33)) / dot(deckBase, vec3(.33))), outside * .85);
    deckColor = mix(deckColor, deckLine, max(centre, rim * RIM));
    deckRough = mix(deckRough, .42, rim);
    // Contact shade where the deck meets the rail.
    deckColor *= 1. - .4 * smoothstep(13.3, 14.1, a);

    #if WORLD == 0
    // Start line, and the soft shade under the launch pad.
    float row = vRow + 5.04;
    if (abs(row) < 1.) {
      float wy = max(fwidth(vRow), 1e-4);
      float band = stripe(row, .5, wy) * (1. - outside);
      float check = mod(floor(p.x / .5) + floor(row / .5), 2.);
      deckColor = mix(deckColor, mix(deckLine * .8, vec3(.03, .04, .15), check), band);
      deckColor = mix(deckColor, deckLine * .8, stripe(abs(row) - .62, .05, wy) * (1. - outside));
      deckSlope *= 1. - band;
    }
    float foot = length(vec2(p.x, vRow - 2.5));
    deckColor *= .58 + .42 * smoothstep(4.3, 5.1, foot);
    #elif WORLD == 2
    // The lit tubes mirrored in the polish, their spill, and the violet sky
    // picked up at a glancing angle.
    float side = p.x - cameraPosition.x;
    side += side < 0. ? -.001 : .001;
    float tube = ((14.15 * sign(side) - p.x) / side * cameraPosition.y - .45) * 2.6;
    float away = max(0., 14.1 - a);
    vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
    float graze = 1. - abs(dot(normalize(vViewPosition), up));
    deckGlow = deckLine * (.12 * exp(-away * 1.3) + .18 * exp(-tube * tube));
    deckGlow += vec3(.075, .03, .2) * pow(graze, 3.) + deckLine * centre * .3;
    #endif
  }
`

function deckMaterial(index, grain, environment) {
  const { base, grade, line, edge, sky } = worlds[index]
  const material = new T.MeshStandardMaterial({ envMap: environment, envMapIntensity: sky })
  material.name = 'Deck ' + worlds[index].name
  material.defines = {
    ...material.defines,
    WORLD: index,
    CORE: ['.5', '.45', '.45'][index],
    HALO: ['.08', '.09', '.05'][index],
    RIM: ['.85', '.8', '.35'][index],
  }
  material.customProgramCacheKey = () => 'frenzy-deck-' + index
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      grain,
      deckBase: { value: new T.Color(base) },
      deckGrade: { value: new T.Color(grade) },
      deckLine: { value: new T.Color(line) },
      deckEdge: { value: new T.Color(edge) },
    })
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vDeck;\nvarying float vRow;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vDeck = vec2(position.x, ${SECTION / 2}. - position.z);
        vRow = (instanceMatrix * vec4(position, 1.)).z;`,
      )
    const after = (chunk, code) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        `#include <${chunk}>`,
        `#include <${chunk}>\n${code}`,
      )
    }
    after('common', deckHead)
    after('color_fragment', 'paintDeck();\ndiffuseColor.rgb = deckColor;')
    after('roughnessmap_fragment', 'roughnessFactor = deckRough;')
    after(
      'normal_fragment_maps',
      'normal = normalize((viewMatrix * vec4(-deckSlope.x, 1., deckSlope.y, 0.)).xyz);',
    )
    after('emissivemap_fragment', 'totalEmissiveRadiance += deckGlow;')
    // The stage's rim light would leave a white pool that follows the camera.
    // Keep the soft environment reflections and drop most of that glare.
    after('lights_fragment_end', 'reflectedLight.directSpecular *= .04;')
  }
  return material
}

// Every prop shares one batch per finish, so the whole track costs a handful
// of draws. An actor is a slot that can show any of the loaded models.
function createBatches(root, models, actors, low) {
  const sets = new Map()
  for (const [name, parts] of Object.entries(models))
    for (const part of parts) {
      if (!sets.has(part.finish)) sets.set(part.finish, [])
      sets.get(part.finish).push({ name, geometry: part.geometry })
    }
  const batches = [...sets].map(([key, parts]) => {
    let vertices = 0,
      indices = 0
    for (const { geometry } of parts) {
      vertices += geometry.attributes.position.count
      indices += geometry.index.count
    }
    const material = finish(key)
    if (low && material.clearcoat) material.clearcoat = 0
    const mesh = new T.BatchedMesh(actors, vertices, indices, material)
    mesh.name = 'Track ' + key
    const ids = {}
    for (const { name, geometry } of parts) {
      ids[name] = mesh.addGeometry(geometry)
      geometry.dispose()
    }
    const first = Object.values(ids)[0]
    for (let i = 0; i < actors; i++) mesh.setVisibleAt(mesh.addInstance(first), false)
    mesh.castShadow = mesh.receiveShadow = !low && key !== 'glow'
    // Cull per model only. The batch bounds change as sections recycle.
    mesh.frustumCulled = false
    root.add(mesh)
    return { mesh, ids }
  })
  const shown = Array(actors).fill(null)
  return {
    show(actor, name) {
      if (shown[actor] === name) return
      shown[actor] = name
      for (const { mesh, ids } of batches) {
        const id = name ? ids[name] : undefined
        mesh.setVisibleAt(actor, id !== undefined)
        if (id !== undefined) mesh.setGeometryIdAt(actor, id)
      }
    },
    move(actor, matrix) {
      for (const { mesh } of batches) mesh.setMatrixAt(actor, matrix)
    },
    dispose() {
      for (const { mesh } of batches) {
        mesh.material.dispose()
        mesh.dispose()
      }
    },
  }
}

// Printed faces for the three distance signs, in one texture and one draw.
const SIGNS = 3
function createFaces(root, low) {
  const width = low ? 256 : 512,
    height = low ? 90 : 180
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height * SIGNS
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 8
  const geometry = new T.BufferGeometry()
  const position = new T.BufferAttribute(new Float32Array(SIGNS * 12), 3).setUsage(T.DynamicDrawUsage)
  const uv = [],
    index = []
  for (let i = 0; i < SIGNS; i++) {
    const top = 1 - i / SIGNS,
      bottom = 1 - (i + 1) / SIGNS
    uv.push(0, top, 1, top, 0, bottom, 1, bottom)
    index.push(...[0, 2, 1, 1, 2, 3].map((v) => v + i * 4))
  }
  geometry.setAttribute('position', position)
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geometry.setIndex(index)
  const material = new T.MeshBasicMaterial({ map })
  const mesh = new T.Mesh(geometry, material)
  mesh.name = 'Track numbers'
  mesh.frustumCulled = false
  root.add(mesh)
  const corner = new T.Vector3()
  return {
    print(slot, value, unit) {
      const c = canvas.getContext('2d')
      c.setTransform(width / 512, 0, 0, height / 180, 0, slot * height)
      const back = c.createLinearGradient(0, 0, 0, 180)
      back.addColorStop(0, '#2c3680')
      back.addColorStop(1, '#1a1f56')
      c.fillStyle = back
      c.fillRect(0, 0, 512, 180)
      const label = value.toLocaleString('en-US')
      let size = 142
      const font = (scale) => {
        c.font = `${size * scale}px "Lilita One", "Arial Black", sans-serif`
      }
      const measure = () => {
        font(0.66)
        const tail = c.measureText(unit).width
        font(1)
        return [c.measureText(label).width, size * 0.16, tail]
      }
      const total = (parts) => parts.reduce((a, b) => a + b)
      size *= Math.min(1, 452 / total(measure()))
      const parts = measure()
      const left = 256 - total(parts) / 2,
        line = 90 + size * 0.35
      c.fillStyle = '#fff6e2'
      c.fillText(label, left, line)
      font(0.66)
      c.fillStyle = '#ffc94d'
      c.fillText(unit, left + parts[0] + parts[1], line)
      map.needsUpdate = true
    },
    place(slot, matrix) {
      // Model space: a 3.86 x 1.46 m panel, just in front of the board.
      for (let i = 0; i < 4; i++) {
        corner.set(i % 2 ? 1.93 : -1.93, i < 2 ? 4.83 : 3.37, 0.17)
        if (matrix) corner.applyMatrix4(matrix)
        else corner.setScalar(0)
        position.setXYZ(slot * 4 + i, corner.x, corner.y, corner.z)
      }
      position.needsUpdate = true
    },
    dispose() {
      geometry.dispose()
      material.dispose()
      map.dispose()
    },
  }
}

// Actor slots: two rails per section, then the gates, threshold, pad and signs.
const GATES = SLOTS * 2
const SILL = GATES + 2
const PAD = SILL + 1
const SIGN = PAD + 1
const ACTORS = SIGN + SIGNS
const UP = new T.Vector3(0, 1, 0)

export function createTrack(scene, settings) {
  const low = settings.quality === 'low'
  const group = new T.Group()
  group.name = 'Frenzy · Track'
  scene.add(group)
  const abort = new AbortController()

  // Flat grey until the grain arrives, so the deck is right from frame one.
  const blank = new T.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1)
  blank.needsUpdate = true
  const grain = { value: blank }
  let texture = new T.TextureLoader().load(base + 'arcade/track/deck.webp', (map) => {
    if (!texture) return map.dispose()
    map.wrapS = map.wrapT = T.RepeatWrapping
    map.anisotropy = low ? 2 : 8
    map.needsUpdate = true
    grain.value = map
  })
  const plane = new T.PlaneGeometry(HALF * 2, SECTION).rotateX(-Math.PI / 2)
  const decks = worlds.map((_, i) => {
    const deck = new T.InstancedMesh(plane, deckMaterial(i, grain, scene.environment), SLOTS)
    deck.name = 'Deck ' + worlds[i].name
    deck.receiveShadow = true
    deck.frustumCulled = false
    deck.count = 0
    group.add(deck)
    return deck
  })

  const matrix = new T.Matrix4(),
    turn = new T.Quaternion(),
    point = new T.Vector3(),
    one = new T.Vector3(1, 1, 1)
  const pose = (x, y, z, angle = 0) =>
    matrix.compose(point.set(x, y, z), turn.setFromAxisAngle(UP, angle), one)

  let props, faces, lamp
  let segment, shift, border
  let signs = []
  function build(models) {
    const { PadLight, PadLightFar, ...rest } = models
    const light = low ? PadLightFar : PadLight
    // Low quality only ever shows the light variants.
    for (const name of Object.keys(rest)) if (low && rest[name + 'Far']) delete rest[name]
    props = createBatches(group, rest, ACTORS, low)
    faces = createFaces(group, low)
    lamp = new T.Mesh(light[0].geometry, finish('glow'))
    lamp.position.z = 2.5
    group.add(lamp)
    props.move(PAD, pose(0, 0, 2.5))
    segment = border = undefined
    signs = Array.from({ length: SIGNS }, () => ({ index: null }))
    for (let i = 0; i < SIGNS; i++) faces.place(i, null)
    // Reprint once the display font is in, whichever finishes first.
    const reprint = () => signs.forEach((s) => (s.index = null))
    document.fonts?.load('64px "Lilita One"').then(reprint, reprint)
  }
  loadParts(base + 'arcade/track/track.glb', abort.signal)
    .then((models) => {
      if (!abort.signal.aborted) return build(models)
      for (const part of Object.values(models).flat()) part.geometry.dispose()
    })
    .catch((e) => {
      if (!abort.signal.aborted) console.warn('Track models unavailable', e.message)
    })
  const model = (name, far) => (low || far ? name + 'Far' : name)

  function sections(z, offset) {
    const next = Math.floor((z - 20) / SECTION)
    if (next === segment && offset === shift) return
    segment = next
    shift = offset
    border = undefined
    for (const deck of decks) deck.count = 0
    for (let i = 0; i < SLOTS; i++) {
      const at = -(next + i + 0.5) * SECTION
      const world = worldAt(next + i + offset / SECTION)
      const deck = decks[world]
      deck.setMatrixAt(deck.count++, pose(0, 0, at))
      if (!props) continue
      for (const side of [0, 1]) {
        const actor = i * 2 + side
        props.show(actor, model(worlds[world].name + 'Rail', i >= NEAR))
        props.move(actor, pose(0, 0, at, side * Math.PI))
      }
    }
    for (const deck of decks) {
      deck.visible = deck.count > 0
      deck.instanceMatrix.needsUpdate = true
    }
  }

  // The next change of world, marked by a flush threshold and a landmark on
  // each side. Everything stands outside the rails.
  function gates(z, offset) {
    const next = Math.floor((z - 18) / WORLD) + 1
    const ahead = next * WORLD - z
    const key = next > 0 && ahead < 190 ? next * 2 + (ahead > 70) : 0
    if (key === border) return
    border = key
    if (!key) {
      for (let i = 0; i < 2; i++) props.show(GATES + i, null)
      return props.show(SILL, null)
    }
    const world = worlds[worldAt((next * WORLD + offset) / SECTION)]
    for (const side of [0, 1]) {
      props.show(GATES + side, model(world.name + 'Gate', ahead > 70))
      props.move(GATES + side, pose(side ? -15.75 : 15.75, 0.03, -next * WORLD, side * Math.PI))
    }
    props.show(SILL, 'Sill')
    props.move(SILL, pose(0, 0, -next * WORLD))
  }

  // Signs stay put on the local track. Their numbers follow the running
  // distance, so a wormhole jump moves the odometer and not the posts.
  const metric = settings.units === 'm'
  const interval = metric ? 100 : 300 * 0.3048
  function milestones({ z, distance, warpMeters = 0, warp }) {
    // The tunnel hides the track, so print once at the far mouth.
    if (warp) return
    const first = Math.floor((z - 12) / interval) + 1
    for (let i = 0; i < SIGNS; i++) {
      const index = first + i
      const slot = ((index % SIGNS) + SIGNS) % SIGNS
      const sign = signs[slot]
      let at = index * interval
      // Stand just before a world gate rather than inside it.
      const gate = Math.round(at / WORLD) * WORLD
      if (Math.abs(at - gate) < 5) at = gate - 5
      const visible = index > 0 && at - z < 195
      props.show(SIGN + slot, visible ? model('Sign', at - z > 45) : null)
      if (sign.index === index && sign.warped === warpMeters && sign.visible === visible) continue
      Object.assign(sign, { index, warped: warpMeters, visible })
      if (!visible) {
        faces.place(slot, null)
        continue
      }
      pose(16, 0.03, -at, -0.24)
      props.move(SIGN + slot, matrix)
      faces.place(slot, matrix)
      const metres = (distance ?? z + warpMeters) + index * interval - z
      faces.print(slot, Math.round(metric ? metres : metres / 0.3048), metric ? 'm' : 'ft')
    }
  }

  const calm = new T.Color('#3fe0cf'),
    hot = new T.Color('#ff9a2e')
  function launch(run, clock, phase, power) {
    const near = run.z < 25
    lamp.visible = near
    props.show(PAD, near ? model('Pad') : null)
    if (!near) return
    const charge = phase === 'charging' ? power : 0
    const pulse = settings.reduced ? 1 : 0.94 + 0.06 * Math.sin(clock * (2.4 + charge * 6))
    lamp.material.color.lerpColors(calm, hot, charge).multiplyScalar(pulse * (1.15 + charge * 1.6))
  }

  return {
    update({ run, clock, phase, power = 0 }) {
      const offset = run.zoneOffset || 0
      sections(run.z, offset)
      if (!props) return
      gates(run.z, offset)
      milestones(run)
      launch(run, clock, phase, power)
    },
    dispose() {
      abort.abort()
      group.removeFromParent()
      plane.dispose()
      for (const deck of decks) {
        deck.material.dispose()
        deck.dispose()
      }
      props?.dispose()
      faces?.dispose()
      lamp?.geometry.dispose()
      lamp?.material.dispose()
      blank.dispose()
      texture.dispose()
      texture = null
    },
  }
}
