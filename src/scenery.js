import * as T from 'three'
import { terrain } from './courses.js'
import { addProps } from './props.js'

// Palettes go from foreground to horizon. The sun comes from above the left
// shoulder so the end of each fairway stays bright and easy to read.
const biomes = [
  {
    sky: 0x1388ea,
    haze: 0xc4f2ff,
    hill: 0x53bca5,
    ridge: 0x578acc,
    turf: 0x94d950,
    rough: 0x56b845,
    green: 0xb5e967,
    fringe: 0x41a646,
    leaves: [0x349853, 0x96cc37, 0x56bc36, 0x1c8959, 0xfabb35],
    stone: 0x91a298,
    flowers: [0xfffeec, 0xffcb1a, 0xff888d],
  },
  {
    sky: 0x2594c1,
    haze: 0xffefba,
    hill: 0x257865,
    ridge: 0x598c94,
    turf: 0x94bf55,
    rough: 0x439657,
    green: 0xbddc64,
    fringe: 0x488635,
    leaves: [0x197559, 0x499543, 0x95c455, 0xff9244, 0xd9522b],
    stone: 0x7f968a,
    flowers: [0xffaf46, 0xb586ff, 0xff7194],
  },
  {
    sky: 0x3a95ff,
    haze: 0xffe8ba,
    hill: 0xdb734b,
    ridge: 0xb4535e,
    turf: 0xe4af62,
    rough: 0xdc7640,
    green: 0xbed065,
    fringe: 0xb87844,
    leaves: [0x327a64, 0x568c50, 0x91b658, 0x8fbd75, 0x5bac89],
    stone: 0xb45443,
    flowers: [0xffc535, 0xff3960, 0xfcffe5],
  },
  {
    sky: 0x3f6acf,
    haze: 0xffdfd5,
    hill: 0x5797b8,
    ridge: 0x4057a4,
    turf: 0xbaddf7,
    rough: 0xf6fcff,
    green: 0x78dcd9,
    fringe: 0x8dc3e6,
    leaves: [0x287e89, 0x1a6470, 0x249095, 0x4685ad, 0x355e7c],
    stone: 0x66789f,
    flowers: [0x8fd9fc, 0xffffff, 0xd5f7ff],
  },
  {
    sky: 0x382484,
    haze: 0xffada3,
    hill: 0x44458c,
    ridge: 0x6a418f,
    turf: 0x53be99,
    rough: 0x38747b,
    green: 0x91e8b5,
    fringe: 0x2d9886,
    leaves: [0x33447a, 0x2e8489, 0x396187, 0x7545a2, 0xc04496],
    stone: 0x525089,
    flowers: [0x7cfff5, 0xff83cc, 0xfeb568],
  },
]

const TAU = Math.PI * 2
const { sin, cos, max, min, abs, hypot } = Math
const color = (hex) => new T.Color(hex)
const blend = (a, b, t) => color(a).lerp(color(b), t)
const saturate = (v) => Math.max(0, Math.min(1, v))

// One static triangle batch for all the far hills, peaks and clouds. Baked
// colors keep the layering independent of the near-field visibility fog.
function skyline(group, p, world, rng, overcast) {
  const zenith = blend(p.sky, 0x414a72, overcast)
  const horizon = blend(p.haze, 0xacbed2, overcast)
  const sky = new T.Mesh(
    new T.SphereGeometry(1, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: {
        zenith: { value: zenith },
        horizon: { value: horizon },
        sunlight: { value: (1 - overcast) ** 2 },
      },
      vertexShader: `
      varying vec3 direction;
      void main() {
        direction = position;
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = clip.xyww;
      }`,
      fragmentShader: `
      uniform vec3 horizon, zenith;
      uniform float sunlight;
      varying vec3 direction;
      void main() {
        vec3 dir = normalize(direction);
        float light = max(0., dot(dir, normalize(vec3(-.4, .225, -1.))));
        float glow = pow(light, 17.) * .21 + pow(light, 215.) * .71;
        float disk = smoothstep(.99942, .9996, light);
        vec3 sky = mix(horizon, zenith, smoothstep(-.042, .37, dir.y));
        sky += vec3(1., .79, .42) * (glow + disk * 1.8) * sunlight;
        gl_FragColor = vec4(sky, 1.);
        #include <colorspace_fragment>
      }`,
    }),
  )
  sky.frustumCulled = false
  sky.renderOrder = -5
  group.add(sky)

  const positions = [],
    colors = []
  function tri(a, b, c, tint) {
    positions.push(...a, ...b, ...c)
    for (let i = 0; i < 3; i++) colors.push(tint.r, tint.g, tint.b)
  }
  const phase = rng() * TAU
  const desert = world === 2,
    alpine = world === 3
  for (let layer = 0; layer < 3; layer++) {
    const r = [410, 305, 195][layer]
    const base = blend(layer === 0 ? p.ridge : p.hill, horizon, [0.46, 0.31, 0.19][layer])
    const cap = blend(0xffffff, horizon, 0.32)
    const columns = []
    const steps = desert ? 224 : 300
    for (let i = 0; i < steps; ++i) {
      const a = (i * TAU) / steps
      const wave = sin(7 * a + phase + layer) + sin(13 * a - phase - layer) * 0.5
      const tooth =
        abs(sin(8 * a - phase)) + 0.375 * abs(sin(21 * a + phase)) + 0.17 * abs(sin(55 * a + phase))
      const lift = desert
        ? (wave > 0.15 ? 0.09 : 0) + 0.012 * wave
        : 0.04 * wave + (1.08 - tooth) * (alpine ? 0.092 : 0.072) + (rng() - 0.5) * 0.014
      const h = (alpine ? 0.17 : 0.115) + lift
      const y = r * h * [1, 0.67, 0.33][layer]
      const point = (radius, height, da = 0) => [sin(a + da) * radius, height, -cos(a + da) * radius]
      const slope = 0.008 * sin(a * 19)
      columns.push([
        point(r + rng() * 12, y),
        point(r * 0.95, y * (0.69 + rng() * 0.22), slope),
        point(r * 0.88, y * (0.43 + rng() * 0.18), slope * 1.9),
        point(r * 0.8, y * 0.17, slope * 2.8),
        point(r * 0.74, -36, slope * 3.5),
      ])
    }
    for (let i = 0; i < steps; ++i) {
      const a = columns[i],
        b = columns[(i + 1) % steps]
      const sunward = saturate(0.5 + (b[0][1] - a[0][1]) / (0.047 * r))
      for (let k = 0; k < 4; ++k) {
        const snow = !desert && !layer && a[k][1] > (alpine ? 0.103 : 0.139) * r
        const tone = snow ? cap : base.clone().lerp(horizon, 0.07 * k)
        const contrast = (1 - layer * 0.26) * (1 - k * 0.19)
        const shade = 1 + (sunward - 0.5) * 0.55 * contrast
        tri(a[k], b[k], a[k + 1], tone.clone().multiplyScalar(shade))
        tri(b[k], b[k + 1], a[k + 1], tone.clone().multiplyScalar(shade - contrast * 0.075))
      }
    }
  }

  // Cumulus banks formed by interlocking, flattened polyhedra.
  const shape = new T.IcosahedronGeometry(1, 1)
  const vertices = shape.getAttribute('position')
  const top = blend(0xfffcec, 0x939cbd, overcast)
  const bottom = blend(horizon, zenith, 0.26 + 0.36 * overcast)
  for (let i = 0; i < 14; i++) {
    const angle = ((i + rng() * 0.6) * TAU) / 14
    const y = 57 + rng() * 81
    const radius = 450 + rng() * 60
    const size = 17 + rng() * 19
    for (let j = -2; j <= 2; ++j) {
      const w = size * (1.5 - abs(j) * 0.35 + rng() * 0.25)
      const a = angle + (size / radius) * 1.26 * j
      const h = w * (0.35 + rng() * 0.45)
      const vertex = (n) => [
        sin(a) * radius + 1.12 * w * vertices.getX(n),
        y + max(-4, h * vertices.getY(n)),
        -cos(a) * radius + 1.12 * w * vertices.getZ(n),
      ]
      for (let v = 0; v < vertices.count; v += 3) {
        const tint = saturate(vertices.getY(v) - vertices.getX(v) * 0.3 + 0.34)
        tri(vertex(v), vertex(v + 1), vertex(v + 2), bottom.clone().lerp(top, tint))
      }
    }
  }
  shape.dispose()
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  const layer = new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true, fog: false })
  // Compress the sky layers into the far end of the depth range. Even a
  // 300-metre Frenzy shot must never intersect a decorative hill.
  layer.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace(
      '#include <project_vertex>',
      `
      #include <project_vertex>
      gl_Position.z = mix(gl_Position.z, gl_Position.w, .93);
    `,
    )
  }
  const backdrop = new T.Mesh(geometry, layer)
  group.add(backdrop)
  return horizon
}

// Trees and props project into a single low-resolution contact shadow map.
// The map is baked once at hole load, with no extra render target per frame.
function shadowAtlas(hole, low) {
  const density = low ? 3 : 7
  const side = Math.ceil(hole.width / 2) + 20
  const w = side * 2 * density,
    h = (Math.ceil(hole.distance) + 76) * density
  const data = new Uint8Array(w * h)
  const texture = new T.DataTexture(data, w, h, T.RedFormat)
  texture.minFilter = texture.magFilter = T.LinearFilter
  texture.needsUpdate = true
  function stamp(x, z, rx, rz, strength) {
    const dx = (x + side) * density,
      dz = (z + 28) * density
    rx *= density
    rz *= density
    for (let j = max(1, Math.floor(dz - rz)); j < min(h - 1, dz + rz); ++j) {
      const b = ((j - dz) / rz) ** 2
      for (let i = max(1, Math.floor(dx - rx)); i < min(w - 1, dx + rx); ++i) {
        const t = 1 - b - ((i - dx) / rx) ** 2
        if (t > 0) data[j * w + i] = max(data[j * w + i], min(1, t * 3) * strength * 255)
      }
    }
  }
  return { texture, stamp, bounds: new T.Vector4(side, 28, density / w, density / h) }
}

function height(hole, x, z) {
  const rise = min(max(abs(x) - hole.width / 2 - 2, 0), 26)
  return terrain(hole, x, z) + rise * (0.08 + 0.04 * cos(z * 0.19) + 0.025 * sin(x * 0.1))
}

function ground(group, hole, p, atlas, overcast) {
  const width = hole.width / 2
  const meshX = [-170, -110, -75, -55, -40, -width - 1, 0, width + 1, 40, 55, 75, 110, 170].sort(
    (a, b) => a - b,
  )
  const meshZ = [-158, -85, -45, -26]
  for (let z = -16; z <= hole.distance + 36; z += 1.5) meshZ.push(z)
  meshZ.push(hole.distance + 64, hole.distance + 102, hole.distance + 144, hole.distance + 250)
  const vertices = [],
    indices = []
  const stride = meshX.length
  for (let j = 0; j < meshZ.length; ++j) {
    for (let i = 0; i < stride; ++i) {
      const x = meshX[i],
        z = meshZ[j]
      const k = j * stride + i
      vertices.push(x, height(hole, x, z), -z)
      if (i && j) indices.push(k - stride - 1, k - stride, k, k - 1, k - stride - 1, k)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geo.setIndex(indices)

  const patches = hole.hazards.map(
    ({ x, z, r, type }) => new T.Vector4(x, z, r, ['water', 'ice', 'sand', 'ravine'].indexOf(type)),
  )
  if (!patches.length) patches.push(new T.Vector4(0, 0, -100, 0))
  const uniforms = {
    ...T.UniformsUtils.clone(T.UniformsLib.fog),
    terrainShade: { value: atlas.texture },
    bounds: { value: atlas.bounds },
    turf: { value: color(p.turf) },
    rough: { value: color(p.rough) },
    green: { value: color(p.green) },
    fringe: { value: color(p.fringe) },
    distanceToPin: { value: hole.distance },
    halfWidth: { value: width },
    patches: { value: patches },
    overcast: { value: overcast },
    clock: { value: 0 },
  }
  const mat = new T.ShaderMaterial({
    fog: true,
    uniforms,
    defines: { PATCH_COUNT: patches.length },
    vertexShader: `
      #include <fog_pars_vertex>
      varying vec2 location;
      void main() {
        location = vec2(position.x, -position.z);
        vec4 mvPosition = modelViewMatrix * vec4(position,1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      #include <fog_pars_fragment>
      varying vec2 location;
      uniform float clock, distanceToPin, halfWidth, overcast;
      uniform sampler2D terrainShade;
      uniform vec4 bounds, patches[PATCH_COUNT];
      uniform vec3 turf, green, rough, fringe;
      float hash(vec2 p) {
        vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y)*q.z);
      }
      float stripe(float d) {
        float edge = max(.02, fwidth(d));
        return smoothstep(-edge, edge, sin(d));
      }
      void main() {
        vec2 pos = location;
        float pin = length(pos - vec2(0.,distanceToPin));
        float lane = abs(pos.x - 1.3 * sin(pos.y * .18) * smoothstep(0.,9.,pos.y));
        float laneWidth = mix(1.96,min(9.,halfWidth*.54),smoothstep(1.,17.,pos.y));
        float course = max(lane - laneWidth - .72*sin(pos.y*.29), max(-pos.y-3., pos.y-distanceToPin-2.));
        float edge = min(course, pin - min(10.,halfWidth*.8));
        float crosscut = .904 + .102 * stripe(1.25 * pos.y + pos.x * .58) + .085 * stripe(1.25 * pos.y - pos.x * .58);
        float streaks = sin(pos.x * 1.8 + pos.y * .42) * sin(pos.y * 1.3 - pos.x * .6);
        vec3 grass = mix(turf * crosscut, fringe, smoothstep(-.06,.06,edge));
        grass = mix(grass, rough * (1. + .079 * streaks), smoothstep(.29,.43,edge));
        grass = mix(green, grass, smoothstep(4.9,5.1,pin));
        grass *= 1. + .065 * sin(pos.x * .64 + .21 * pos.y) * cos(.26 * pos.y);
        grass *= 1. + .072 * (hash(floor(pos * 41.)) - .5) * (1. - smoothstep(0., .095, fwidth(pos.y)));
        float boundary = max(abs(pos.x) - halfWidth, max(-pos.y-15.,pos.y-distanceToPin-140.));
        grass *= 1. - .21 * smoothstep(.0,.12,boundary);
        for (int i = 0; i < PATCH_COUNT; ++i) {
          vec4 h = patches[i];
          float delta = h.z - length(pos - h.xy);
          if (delta < -.18) continue;
          vec3 bank, floorColor;
          if (h.w < 1.5) {
            bool ice = h.w > .5;
            float ripple = sin(23.*pos.y + 2.*sin(1.2*pos.x + clock) + 1.8*clock);
            float sparkle = smoothstep(.77,.95,ripple) * smoothstep(.4,.85,sin(pos.x*4. + pos.y*3.));
            bank = ice ? vec3(.93,1.,1.) : vec3(.67,.61,.28);
            vec3 deep = ice ? vec3(.17,.59,.97) : vec3(.016,.31,.70);
            vec3 shallow = ice ? vec3(.58,.90,1.) : vec3(.05,.72,.74);
            floorColor = mix(shallow,deep,smoothstep(.0,h.z*.82,delta));
            floorColor = mix(floorColor,vec3(.9,1.,1.),sparkle * .55 + .42 * (1. - smoothstep(.0,.14,delta)));
          } else if (h.w < 2.5) {
            bank = vec3(.55,.35,.13);
            floorColor = mix(bank,vec3(.98,.79,.4),smoothstep(.0,.33,delta));
            floorColor *= .96 + .05*sin(9.*delta);
          } else {
            bank = vec3(.84,.43,.16);
            floorColor = mix(vec3(.38,.11,.06),vec3(.041,.018,.058),smoothstep(0.,1.3,delta));
            floorColor *= .85 + .15*stripe(delta*23.);
          }
          grass = mix(grass,bank,smoothstep(-.18,-.03,delta));
          grass = mix(grass,floorColor,smoothstep(-.03,.03,delta));
        }
        float shadow = texture2D(terrainShade,(pos+bounds.xy) * bounds.zw).r;
        grass *= 1. - vec3(.79,.58,.2) * shadow * (1. - .5 * overcast);
        grass *= 1. - vec3(.4,.31,.15) * overcast;
        gl_FragColor = vec4(grass,1.);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  })
  group.add(new T.Mesh(geo, mat))
  return uniforms.clock
}

// Repeated objects share geometry, material and draw calls. Distant trees use
// silhouettes while the trees inside the course use the full glTF meshes.
function sceneryBatch(group) {
  const shapes = {
    box: new T.BoxGeometry(),
    cylinder: new T.CylinderGeometry(0.85, 1, 1, 7),
    stone: new T.IcosahedronGeometry(1),
  }
  const transform = new T.Object3D()
  const queue = {}
  function place(kind, x, y, z, w, h, d, tint, yaw = 0, lean = 0) {
    transform.position.set(x, y, -z)
    transform.rotation.set(0, yaw, lean)
    transform.scale.set(w, h, d)
    transform.updateMatrix()
    ;(queue[kind] ??= []).push([transform.matrix.clone(), color(tint)])
  }
  function finish() {
    const mat = new T.MeshLambertMaterial({ flatShading: true })
    for (const [kind, rows] of Object.entries(queue)) {
      const mesh = new T.InstancedMesh(shapes[kind], mat, rows.length)
      rows.forEach(([m, c], i) => {
        mesh.setMatrixAt(i, m)
        mesh.setColorAt(i, c)
      })
      group.add(mesh)
    }
  }
  return { place, finish }
}

// Far canopy uses orthographic renders of exactly the same tree models as
// the interactive obstacles. Rotate in the horizontal plane only so roots
// stay planted when the camera pitches down to follow a landing.
function woodline(group, horizon, hole, p, rng, low, mist) {
  if (hole.world === 2) return
  const layers = []
  const map = new T.TextureLoader().load(`${import.meta.env.BASE_URL}nature/trees.webp`, () => {
    for (const layer of layers) layer.visible = true
  })
  map.colorSpace = T.SRGBColorSpace
  const snow = hole.world === 3
  function plant(parent, distant, trees) {
    const material = new T.MeshBasicMaterial({
      map,
      alphaTest: 0.25,
      fog: !distant,
    })
    material.customProgramCacheKey = () => 'woodline-' + distant
    material.onBeforeCompile = (shader) => {
      shader.uniforms.haze = { value: mist }
      shader.uniforms.snow = { value: snow ? 1 : 0 }
      shader.vertexShader =
        'attribute vec2 tile;\n' +
        shader.vertexShader
          .replace(
            '#include <uv_vertex>',
            `
          #include <uv_vertex>
          vMapUv=(tile+uv)*vec2(.25,.5);
        `,
          )
          .replace(
            '#include <project_vertex>',
            `
          vec4 mvPosition = modelViewMatrix * instanceMatrix[3];
          mvPosition.xyz += vec3(transformed.x, mat3(modelViewMatrix)[1].yz*transformed.y) * instanceMatrix[0].x;
          gl_Position = projectionMatrix * mvPosition;
          ${distant ? 'gl_Position.z = mix(gl_Position.z,gl_Position.w,.895);' : ''}
        `,
          )
      shader.fragmentShader =
        'uniform vec3 haze; uniform float snow;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
          if (diffuseColor.b >= diffuseColor.r * .55) {
            vec3 leaf = diffuseColor.rgb;
            diffuseColor.rgb *= vColor;
            diffuseColor.rgb = mix(diffuseColor.rgb,leaf,snow*smoothstep(.4,1.,leaf.g));
          }
          ${distant ? 'diffuseColor.rgb=mix(diffuseColor.rgb,haze,.8);' : ''}
        `,
        )
    }
    const geo = new T.PlaneGeometry(1, 1).translate(0, 0.46, 0)
    const tiles = new T.InstancedBufferAttribute(new Float32Array(trees.length * 2), 2)
    geo.setAttribute('tile', tiles)
    const instance = new T.InstancedMesh(geo, material, trees.length)
    instance.visible = false
    layers.push(instance)
    const transform = new T.Matrix4()
    trees.forEach(({ x, y, z, h }, i) => {
      const s = h / 0.93
      instance.setMatrixAt(i, transform.makeScale(s, s, s).setPosition(x, y, -z))
      const pine = snow || distant || rng() < (hole.world === 0 ? 0.3 : 0.68)
      tiles.setXY(i, (pine ? 2 : 0) + Math.floor(rng() * 2), Math.floor(rng() * 2))
      instance.setColorAt(i, color(p.leaves[Math.floor(rng() * p.leaves.length)]))
    })
    parent.add(instance)
  }
  const nearer = []
  const wide = hole.width / 2
  for (const sign of [-1, 1]) {
    for (let z = -30; z < hole.distance + 156; z += rng() * 1.8 + (low ? 2.3 : 0.81)) {
      const x = sign * (wide + 8 + rng() * 59)
      const y = height(hole, x, z) - 0.93
      const h = (hole.world === 1 ? 11 : 6) + rng() * 10
      nearer.push({ x, y, z, h })
    }
  }
  plant(group, false, nearer)
  const far = []
  const count = low ? 225 : 424
  for (let i = 0; i < count; i++) {
    const theta = (TAU * i) / count,
      r = 95 + rng() * 17
    far.push({ x: r * sin(theta), y: -3, z: r * cos(theta), h: 5 + rng() * 3 + sin(theta * 10) * 0.88 })
  }
  plant(horizon, true, far)
  return map
}

function shrubs(group, hole, p, rng, atlas, batch, low) {
  const { world, trees, width, distance, hazards } = hole
  const desert = world === 2,
    snow = world === 3,
    tempest = world === 4
  const forest = world === 1,
    verge = width / 2
  const models = []
  const item = (a) => a[Math.floor(rng() * a.length)]
  const side = () => (rng() < 0.5 ? -1 : 1)
  const add = (name, x, z, sx, sy = sx, shade, depth = 0.035) => {
    if (name.startsWith('flower')) {
      shade = item(p.flowers)
      atlas.stamp(x + sx * 0.28, z - sx * 0.18, sx * 1.2, sx, 0.7)
    } else if (name.startsWith('grass')) shade = desert ? 0xf5bc56 : mixLeaf()
    models.push({
      name,
      x,
      y: height(hole, x, z) - depth,
      z: -z,
      sx,
      sy,
      sz: sx,
      angle: rng() * TAU,
      color: shade,
    })
  }
  const species = [
    ['tree_common_3', 9.4],
    ['tree_common_5', 7],
    ['tree_pine_4', 10.2],
    ['tree_pine_5', 8.7],
    ['tree_dead_1', 9.5],
  ]
  const mixLeaf = () => blend(p.rough, p.green, rng())
  // Keep the collision cylinders visible on a slow or interrupted download.
  // Swap each species to its detailed geometry as soon as it has arrived.
  const trunks = new Map()
  group.addEventListener('childadded', ({ child }) => {
    const id = child.name.split('/')[0]
    const stand = trunks.get(id)
    if (stand) stand.visible = false
  })
  function featureTree(x, z, h, r) {
    const index = desert
      ? 4
      : snow
        ? item([2, 3])
        : forest
          ? item([0, 2, 3])
          : tempest
            ? item([2, 3, 4])
            : item([0, 1])
    const [name, size] = species[index]
    const scale = h / size
    const lateral = min(scale * 1.1, r * 2.45)
    const shade = item(p.leaves)
    add(name, x, z, lateral, scale, shade, 0.1)
    if (abs(x) < verge) {
      if (!trunks.has(name)) {
        const stand = new T.Group()
        group.add(stand)
        trunks.set(name, stand)
      }
      const stand = trunks.get(name)
      const trunkHeight = desert ? h : h * 0.78
      const trunk = new T.Mesh(
        new T.CylinderGeometry(r * 0.63, r, trunkHeight, 8),
        new T.MeshLambertMaterial({ color: 0x734632 }),
      )
      trunk.position.set(x, terrain(hole, x, z) + trunkHeight / 2, -z)
      stand.add(trunk)
      if (!desert) {
        const crown = new T.Mesh(
          new T.IcosahedronGeometry(1, 1),
          new T.MeshLambertMaterial({ color: shade }),
        )
        crown.position.set(x, terrain(hole, x, z) + h * 0.74, -z)
        crown.scale.set(h * 0.2, h * 0.26, h * 0.2)
        stand.add(crown)
        for (const side of [-1, 1]) {
          const branch = crown.clone()
          branch.scale.multiplyScalar(0.72)
          branch.position.x += side * h * 0.13
          branch.position.y -= h * (0.12 + side * 0.04)
          stand.add(branch)
        }
      }
    }
    const spread = lateral * (index < 2 ? 4 : 2.5)
    atlas.stamp(x, z, r * 2, r * 2, 0.85)
    atlas.stamp(x + 0.25 * h, z - 0.13 * h, spread, spread * 0.8, 0.82)
    atlas.stamp(x, z, spread, spread, 0.48)
    if (!low && !desert && !snow) {
      add('fern_1', x + r, z - 0.15, 0.55)
      add('fern_1', x - r, z - r, 0.35)
    }
  }
  for (const tree of trees) featureTree(tree.x, tree.z, tree.height, tree.r)

  // Plant a mostly open meadow, deep pines, mesa columns, snow firs or
  // windswept violet spires behind the red-and-white boundary markers.
  const end = distance + 62
  for (const sign of [-1, 1]) {
    if (desert || tempest)
      for (let z = -16; z < end; z += 2 + rng() * 2.6) {
        const x = sign * (verge + (desert ? 5 : 28) + rng() * 55)
        const y = height(hole, x, z) - 0.9
        const h = 6 + rng() * 9
        const w = h * (0.13 + 0.06 * rng())
        const broad = desert ? w * 2.7 : w
        const stone = blend(p.stone, p.hill, rng())
        batch('cylinder', x, y + h * 0.28, z, broad, h * 0.69, broad, stone)
        batch(
          'cylinder',
          x,
          y + h * 0.66,
          z,
          broad * 0.83,
          h * 0.1,
          broad * 0.84,
          blend(stone, 0xffc397, 0.45),
        )
        batch('cylinder', x, y + h * 0.82, z, broad * 0.73, h * 0.29, broad * 0.73, stone)
      }
    const extraTrees = low ? 2 : desert ? 5 : 11
    for (let i = 0; i < extraTrees; ++i) {
      const x = sign * (verge + 1.5 + rng() * 17)
      const z = 3 + ((distance + 28) * (i + rng() * 0.55)) / extraTrees
      const h = 8 + rng() * 6
      if (!desert && i % 2) {
        const s = h / 8.7
        add('tree_pine_5', x, z, s, s, item(p.leaves), 0.48)
        atlas.stamp(x, z, s * 3, s * 2, 0.54)
      } else {
        featureTree(x, z, h, 0.59)
      }
    }
    // A little cluster beside each tee, outside the flight line.
    for (let i = 0; i < (low ? 4 : 11); ++i) {
      const x = sign * (2.32 + rng() * 1.76),
        z = 0.2 + rng() * 4.6
      if (snow || desert || i < 2) {
        const s = 0.09 + rng() * 0.18
        add(item(['rock_medium_1', 'rock_medium_2']), x, z, s, s, p.stone, s * 0.6)
        atlas.stamp(x, z, s * 2, s * 2, 0.68)
      } else {
        add(i % 2 ? 'flower_a_group' : 'flower_b_group', x, z, 0.15 + rng() * 0.13)
      }
    }
    for (let z = -3; z < distance + 16; z += (low ? 7 : 1) + rng() * 5) {
      const x = sign * (verge + rng() * 6 + 1)
      const s = 0.23 + rng() * 0.83
      if (snow || desert || rng() < 0.51) {
        add('rock_medium_1', x, z, s, s, p.stone, s * 0.4)
      } else {
        add('bush_flowering', x, z, s * 1.5, s * 1.4, mixLeaf())
      }
      atlas.stamp(x + 0.5 * s, z, s * 2, s * 1.5, 0.78)
    }
  }

  for (let i = 0; i < (low ? 55 : 180); ++i) {
    const z = i < 24 ? -1 + rng() * 5 : -1 + rng() * (distance + 14)
    const x = side() * (i < 24 ? 2.5 + rng() * 3 : verge * (0.54 + 0.66 * rng()))
    if (hazards.some((h) => hypot(x - h.x, z - h.z) < h.r)) continue
    const s = 0.093 + rng() * 0.16
    if (snow) {
      batch('stone', x, height(hole, x, z), z, s * 1.7, s, s, p.stone)
    } else if (i % 7 === 0 && !desert && !low) {
      add('flower_a_group', x, z, s * 0.72)
    } else {
      add('grass_common_short', x, z, s * 1.35, s, undefined, 0.014)
    }
    atlas.stamp(x, z, s * 1.4, s, 0.4)
  }
  for (const pit of hazards) {
    if (pit.type === 'sand') continue
    for (let i = 0; i < 14; ++i) {
      const angle = rng() * TAU
      const x = pit.x + sin(angle) * (pit.r + 0.1),
        z = pit.z + cos(angle) * (pit.r + 0.1)
      const s = 0.16 + rng() * 0.34
      batch('stone', x, height(hole, x, z), z, s, s * 0.57, s * 0.75, p.stone, angle)
      atlas.stamp(x, z, s * 1.5, s, 0.74)
    }
  }
  return models
}

function teeAndBounds(hole, batch, atlas) {
  const edge = hole.width / 2
  for (const sign of [-1, 1]) {
    for (let z = -15; z <= hole.distance + 140; z += 8) {
      const x = edge * sign,
        y = terrain(hole, x, z)
      batch('box', x, y + 0.3, z, 0.11, 0.6, 0.11, 0xffffff)
      batch('box', x, y + 0.52, z, 0.12, 0.13, 0.12, 0xf93224)
      atlas.stamp(x + 0.12, z, 0.34, 0.12, 0.72)
    }
  }
  batch('box', 0, 0.01, -0.9, 3.1, 0.09, 3.55, 0x475463)
  batch('box', 0, 0.057, -0.9, 3, 0.01, 3.45, 0xd5d7b8)
  batch('box', 0, 0.063, -0.9, 2.92, 0.01, 3.35, 0x408b78)
  for (const sign of [-1, 1]) {
    batch('box', sign * 1.31, 0.07, -0.9, 0.035, 0.008, 3.2, 0xd0ffbc)
    batch('box', sign * 1.81, 0.095, 0.53, 0.28, 0.19, 0.36, 0x263d50)
    batch('box', sign * 1.81, 0.205, 0.53, 0.28, 0.06, 0.36, 0xffd524)
    atlas.stamp(sign * 1.81, 0.53, 0.43, 0.31, 0.72)
    for (let i = 0; i < 3; ++i) {
      batch('box', sign * 0.135, 0.07, -0.34 - i * 0.32, 0.33, 0.01, 0.085, 0xc6ffc6, -0.53 * sign)
    }
  }
  batch('box', 0, 0.071, 0.57, 2.64, 0.01, 0.084, 0xffffff)
  atlas.stamp(0.23, -0.95, 2.04, 2.4, 0.41)
}

export function createScenery(scene, hole, settings = {}) {
  let seed = hole.seed >>> 0
  const rng = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const p = biomes[hole.world]
  const low = settings.quality === 'low'
  const overcast =
    {
      clear: 0,
      breezy: 0.06,
      rain: 0.64,
      overcast: 0.38,
      snow: 0.33,
      tornado: 0.69,
      hurricane: 0.86,
      blizzard: 0.56,
    }[hole.weather.type] ?? 0
  const group = new T.Group()
  const horizon = new T.Group()
  group.add(horizon)
  scene.add(group)
  const sky = skyline(horizon, p, hole.world, rng, overcast)
  const far = max(178, hole.distance + 62)
  scene.fog = new T.Fog(blend(p.hill, sky, 0.26 + overcast * 0.34), 12, far - 55 * overcast)
  scene.background = sky
  const sun = new T.DirectionalLight(0xfff1cf, 2.15 - 1.4 * overcast)
  sun.position.set(-0.58, 1, 0.4)
  group.add(new T.HemisphereLight(0xe4f6ff, 0xd1d5c7, 2.02), sun)
  const atlas = shadowAtlas(hole, low)
  const batch = sceneryBatch(group)
  const models = shrubs(group, hole, p, rng, atlas, batch.place, low)
  const treeMap = woodline(group, horizon, hole, p, rng, low, scene.fog.color)
  teeAndBounds(hole, batch.place, atlas)
  batch.finish()
  const clock = ground(group, hole, p, atlas, overcast)
  const cleanup = addProps(group, models, {
    reduced: settings.reduced,
    wind: hole.weather.wind,
    clock,
    snow: hole.world === 3,
  })
  return {
    update(camera, dt = 1 / 60) {
      horizon.position.set(camera.position.x, 0, camera.position.z)
      if (!settings.reduced) clock.value += dt
    },
    dispose() {
      cleanup()
      scene.remove(group)
      atlas.texture.dispose()
      treeMap?.dispose()
      const materials = new Set()
      group.traverse((obj) => {
        if (obj.isInstancedMesh) obj.dispose()
        if (obj.isMesh) {
          obj.geometry.dispose()
          materials.add(obj.material)
        }
      })
      for (const mat of materials) mat.dispose()
    },
  }
}
