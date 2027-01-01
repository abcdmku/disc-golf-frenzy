import * as T from 'three'
import { fairwayX, terrain } from './courses.js'

const { sin, cos, abs, min, max, hypot, sqrt } = Math
const smooth = T.MathUtils.smoothstep

// Half-width of the mown lane, shared with the hole overview. The wider
// approach apron rounds off into a true circle around the pin.
export function fairwayWidth(hole, z) {
  const end = hole.distance - z
  const radius = min(8.5, hole.width * 0.28)
  const crown = 0.44 * sin(z * 0.38) + 0.69 * sin(z * 0.15 + (hole.seed % 13))
  const width = min(hole.width * 0.215, 8.6) + crown
  const lane = (1.75 + (width - 1.75) * smooth(z, 1, 16)) * smooth(z, -6, -2.4) * smooth(end, -3, 3)
  return max(lane, sqrt(max(0, radius * radius - end * end)))
}

// sRGB base colors for short grass, the shaded undergrowth and
// sunlit leaf tips. Keep the putting green lighter in every environment.
const palette = [
  [0x7db456, 0x2e884c, 0xcde766],
  [0x71a658, 0x23674e, 0xa6ca57],
  [0xd8aa60, 0xbc6941, 0xffcf5e],
  [0xb0d6ed, 0x709dbe, 0xe8f9ff],
  [0x42b393, 0x196977, 0x78e2a6],
]

// Match physics under the tee, playable ground and all banks. A ravine's
// inner slope belongs to the cliff mesh. Don't interpolate it across the lip.
function turfGeometry(hole, height, low) {
  const width = hole.width / 2
  const outer = [3, 6, 10, 16, 24, 36, 55, 80, 120, 175]
  const xs = outer.map((v) => -width - v).reverse()
  const zs = outer.map((v) => -10 - v).reverse()
  const spacing = low ? 1.4 : 0.73
  for (let x = -width; x < width; x += spacing) xs.push(x)
  for (let z = -10; z < hole.distance + 20; z += spacing) zs.push(z)
  xs.push(width, ...outer.map((v) => width + v))
  zs.push(hole.distance + 20, ...outer.map((v) => hole.distance + 20 + v))

  const vertices = []
  const lane = []
  const indices = []
  const stride = xs.length
  for (let j = 0; j < zs.length; ++j) {
    const z = zs[j]
    const tx = fairwayX(hole, z)
    const half = fairwayWidth(hole, z)
    for (let i = 0; i < stride; ++i) {
      const x = xs[i]
      const y = abs(x) <= width ? terrain(hole, x, z, true) : height(hole, x, z)
      const k = j * stride + i
      vertices.push(x, y, -z)
      lane.push(tx, half)
      if (i && j) indices.push(k - stride - 1, k - stride, k, k - 1, k - stride - 1, k)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geo.setAttribute('route', new T.Float32BufferAttribute(lane, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

// A small tiling field, sampled at several world-space frequencies, prevents
// both visible texture repeats and discontinuities between levels of detail.
function variationTexture() {
  const pixels = new Uint8Array(128 * 128 * 4)
  let n = 382948
  for (let i = 0; i < pixels.length; i++) {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    pixels[i] = n >>> 24
  }
  const map = new T.DataTexture(pixels, 128, 128)
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.generateMipmaps = true
  map.needsUpdate = true
  return map
}

// All masks are in meters, with the z sign restored to match the simulator.
// Geometry and the overhead map share the same smoothed route centerline.
const surfaceGLSL = /* glsl */ `
  varying vec4 vTurf;
  uniform sampler2D detailTile, detailNormal, mixNoise, terrainShade;
  uniform vec4 turfBounds;
  uniform vec3 shortGrass, roughGrass, leafTips;
  uniform float pinZ, halfWidth, skyCover, groundReady, turfTime;
  uniform vec4 turfHazards[TURF_COUNT];

  float cutBand(float d) {
    return smoothstep(-.24,.24,sin(d));
  }

  vec3 surfaceColor(out vec2 slope) {
    vec2 p = vTurf.xy;
    float pin = length(p - vec2(0.,pinZ));
    vec3 slow = texture2D(mixNoise, p * .00067).rgb - .5;
    vec3 patches = texture2D(mixNoise, p * .0047).rgb - .5;
    vec3 fleck = texture2D(mixNoise, p * .029).rgb - .5;
    float lane = p.x - vTurf.z;
    float outer = abs(lane) - vTurf.w;
    float border = max(outer, max(-p.y-5.8, p.y-pinZ-2.));
    float edge = min(border, pin - min(8.5,halfWidth*.56));
    edge += fleck.y*.14 + patches.y*.4;
    float semi = smoothstep(-.08,.14,edge);
    float rough = smoothstep(.30,1.38,edge);
    float approach = 1. - smoothstep(4.5,4.92,pin+fleck.y*.05);
    float brow = exp(-abs(edge+.22)*7.);
    float variation = dot(vec3(.67,.50,.32), vec3(slow.y,patches.y,fleck.r));

    // Fairway grain direction follows the mowers through each dogleg. The
    // opposing pass is softer than the prevailing one and fades into rough.
    float cut = p.y + p.x*.64 + .63*sin(.26*p.y + p.x*.18) - vTurf.z*.18;
    float bands = .834 + .224*cutBand(cut*.94) + .143*cutBand((p.y-p.x*.85)*1.04);
    bands = mix(bands,.977 + .094*cutBand(pin*2.72),approach);
    #if TURF_CLIMATE == 2 || TURF_CLIMATE == 3
      // Desert and alpine courses have a swept lane. Wind-combed ripples
      // replace the checkerboard on sand and packed snow.
      float ripple = p.y*13. + p.x*4. + 1.7*sin(p.x*1.9+p.y*.75)+patches.x*3.;
      float rakes = sin(ripple) * (1. - smoothstep(.68,2.5,fwidth(ripple)));
      bands = mix(1.,bands,.28) + .054*rakes;
    #endif
    vec3 grass = mix(shortGrass,leafTips,.20*approach);
    grass = mix(grass*bands,mix(shortGrass,roughGrass,.66),semi);
    grass = mix(grass,roughGrass,rough*.89);
    grass *= 1. + brow*.067;
    grass *= 1.+variation*vec3(.57,.305,.13);
    grass = mix(grass,leafTips,.13*rough*smoothstep(-.1,.48,patches.z));
    #if TURF_CLIMATE == 1
      grass += vec3(.066,.031,.003)*rough*smoothstep(.22,.61,slow.r+patches.g+fleck.b*.16);
    #elif TURF_CLIMATE == 2 || TURF_CLIMATE == 3
      grass *= 1. + rakes*.077*rough;
    #elif TURF_CLIMATE == 4
      grass += vec3(.061,.013,.135)*rough*smoothstep(.04,.49,patches.g+slow.r);
    #endif

    // The original scan contains both stalks and leaf litter. Read levels as
    // raw sRGB values to tint the detail without inheriting its brown soil.
    vec2 st = p * .357 + .03*patches.rg + .095*slow.rb;
    vec2 st2 = mat2(.32,.61,-.61,.32)*st + vec2(.35,.2);
    float flip = smoothstep(-.39,.39,patches.b+slow.r);
    vec3 detail = texture2D(detailTile, st).rgb;
    #ifndef TURF_LITE
      detail = mix(detail,texture2D(detailTile,st2).rgb,flip);
    #endif
    float stems = dot(detail,vec3(.44,.45,.11)) - .485;
    float speckle = stems * (1.52 + rough*.38 - approach*.22);
    float yellow = clamp((detail.r - detail.g) * .94, -.12,.18);
    #if TURF_CLIMATE == 2 || TURF_CLIMATE == 3
      yellow = 0.;
      speckle *= .44;
    #endif
    grass *= 1. + (vec3(speckle) + vec3(1.2,.21,-.7)*yellow)*groundReady;
    slope = vec2(0.);
    #ifndef TURF_LITE
      vec2 b = texture2D(detailNormal,st).rg * 2. - 1.;
      slope = b * (.52+.23*rough-.2*approach) * groundReady;
    #endif

    // Cut into the top surface at the exact simulation boundary to reveal
    // the 3D hazards and soften the exposed edge with a band of soil.
    for (int i=0; i<TURF_COUNT; ++i) {
      vec4 pit=turfHazards[i];
      float shore=length(p-pit.xy)-pit.z;
      if (shore < 0.) discard;
      if (shore < .74) {
        float fade=1.-smoothstep(.0,.53,shore+fleck.b*.23);
        vec3 soil = pit.w<.5 ? vec3(.38,.29,.095) : pit.w<1.5 ? vec3(.5,.82,.96)
          : pit.w<2.5 ? vec3(.47,.31,.101) : vec3(.36,.131,.064);
        grass = mix(grass,soil*(.9 + stems*1.4),fade*.85);
        grass *= .84+.16*smoothstep(.02,.5,shore);
      }
    }
    float ob = max(abs(p.x)-halfWidth,max(-p.y-15.,p.y-pinZ-140.));
    grass *= 1.-.19*smoothstep(-.03,.29,ob);
    float shade = texture2D(terrainShade,(p+turfBounds.xy)*turfBounds.zw).r;
    grass *= 1. - shade*vec3(.68,.52,.25);
    float cloud = texture2D(mixNoise,p*.00039 + vec2(turfTime*.00036,.66)).g;
    grass *= 1.-vec3(.25,.155,.055)*smoothstep(.47,.82,cloud+slow.g*.33)*(1.-skyCover*.9);
    return max(grass,vec3(.006));
  }
`

// Lambert keeps the same sunlight, fog and shadow filtering as the tree
// canopy. The extra normals are sampled in world x,z coordinates.
function fairway(group, hole, settings, overcast, atlas, height, clock, colors) {
  const lite = settings.quality === 'low'
  const hot = { value: 0 }
  const detail = new T.TextureLoader()
  function tile(name) {
    const tex = detail.load(
      (import.meta.env?.BASE_URL || './') + 'turf/leafy_grass_' + name + '_1k.webp',
      () => {
        hot.value += lite ? 1 : 0.5
      },
    )
    tex.anisotropy = lite ? 1 : 4
    tex.wrapS = tex.wrapT = T.RepeatWrapping
    return tex
  }
  const scan = tile('diff')
  const normals = lite ? scan : tile('nor_gl')
  const noise = variationTexture()
  const holes = hole.hazards.map(
    ({ x, z, r, type }) => new T.Vector4(x, z, r, ['water', 'ice', 'sand', 'ravine'].indexOf(type)),
  )
  if (!holes.length) holes.push(new T.Vector4(0, 0, -100, 0))
  const material = new T.MeshLambertMaterial()
  material.defines = { TURF_COUNT: holes.length, TURF_CLIMATE: hole.world }
  if (lite) material.defines.TURF_LITE = 1
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      detailTile: { value: scan },
      detailNormal: { value: normals },
      groundReady: hot,
      mixNoise: { value: noise },
      turfTime: clock,
      terrainShade: { value: atlas.texture },
      turfBounds: { value: atlas.bounds },
      turfHazards: { value: holes },
      shortGrass: { value: colors[0] },
      roughGrass: { value: colors[1] },
      leafTips: { value: colors[2] },
      skyCover: { value: overcast },
      pinZ: { value: hole.distance },
      halfWidth: { value: hole.width / 2 },
    })
    shader.vertexShader =
      'attribute vec2 route; varying vec4 vTurf;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      vTurf=vec4(position.x,-position.z,route);
    `,
      )
    shader.fragmentShader =
      surfaceGLSL +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
      vec2 turfNormal;
      diffuseColor.rgb = surfaceColor(turfNormal);
    `,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
      normal=normalize(normal+mat3(viewMatrix)*vec3(turfNormal.x,0.,-turfNormal.y));
    `,
        )
  }
  const mesh = new T.Mesh(turfGeometry(hole, height, lite), material)
  mesh.name = 'Fairway turf'
  mesh.receiveShadow = true
  group.add(mesh)
  return () => {
    mesh.geometry.dispose()
    material.dispose()
    scan.dispose()
    if (!lite) normals.dispose()
    noise.dispose()
  }
}

// Seven curved blades share one root patch. Blades are cut at different
// heights, flex away from the root and shade from cool bases to warm tips.
function clump(rng) {
  const xyz = [],
    rgb = [],
    normals = [],
    indices = []
  const strokes = [
    [0, 1, 0.48],
    [0.51, 0.72, 0.92],
    [1, 0, 1.43],
  ]
  for (let i = 0; i < 7; i++) {
    const a = i * 2.39996 + rng() * 0.43
    const radius = rng() * 0.31
    const cx = cos(a),
      cz = sin(a)
    const spread = 0.12 + rng() * 0.6
    const w = 0.031 + rng() * 0.039
    const length = 0.56 + rng() * 0.64
    const shade = 0.85 + rng() * 0.27
    const k = xyz.length / 3
    for (const [t, width, light] of strokes) {
      const d = radius + spread * t * t
      for (const s of width ? [-1, 1] : [0]) {
        xyz.push(cx * d - cz * w * width * s, t * length, cz * d + cx * w * width * s)
        rgb.push(light * shade * (0.79 + t * 0.39), light * shade, light * shade * (1.04 - 0.39 * t))
        normals.push(cx * 0.29, 0.94, cz * 0.29)
      }
    }
    indices.push(k, k + 1, k + 2, k + 2, k + 1, k + 3, k + 2, k + 3, k + 4)
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  geometry.setIndex(indices)
  return geometry
}

// A light field of buttercups and daisies. Several heads at different
// heights in one instance retain silhouette when seen low across the tee.
function blooms(rng) {
  const xyz = [],
    rgb = [],
    indices = []
  function flowerVertex(x, y, z, r, g, b) {
    xyz.push(x, y, z)
    rgb.push(r, g, b)
  }
  for (let i = 0; i < 3; ++i) {
    const cx = (rng() - 0.5) * 1.48,
      cz = (rng() - 0.5) * 1.48,
      y = 0.72 + rng() * 0.54
    const scale = 0.69 + rng() * 0.5
    const k = xyz.length / 3
    flowerVertex(cx - 0.016, 0, cz, 0.12, 0.45, 0.16)
    flowerVertex(cx + 0.016, 0, cz, 0.12, 0.45, 0.16)
    flowerVertex(cx + 0.12, y, cz, 0.33, 0.71, 0.26)
    indices.push(k, k + 1, k + 2)
    const facing = rng() * 2 - 1
    const petal = (a, r, h, brightness) => {
      const d = scale * r,
        x = d * cos(a),
        z = d * sin(a)
      flowerVertex(
        cx + 0.12 + x,
        y - h + 0.48 * x * facing - z * 0.88,
        cz + z,
        brightness * 1.11,
        brightness,
        brightness * 0.98,
      )
    }
    for (let j = 0; j < 6; j++) {
      const a = (j * Math.PI) / 3
      const k = xyz.length / 3
      petal(a, 0.01, 0, 0.35)
      petal(a - 0.39, 0.131, -0.009, 1.25)
      petal(a, 0.183, -0.03, 1.46)
      petal(a + 0.39, 0.131, -0.009, 1.25)
      indices.push(k, k + 1, k + 2, k, k + 2, k + 3)
    }
    const c = xyz.length / 3
    flowerVertex(cx + 0.12, y + 0.095, cz, 1.55, 0.75, 0.015)
    for (let j = 0; j < 6; j++) {
      const a = (j * Math.PI) / 3
      flowerVertex(
        cx + 0.12 + 0.054 * cos(a),
        y + 0.025 - 0.035 * sin(a),
        cz + 0.05 * sin(a),
        1.7,
        0.74,
        0.03,
      )
      indices.push(c, c + 1 + j, c + 1 + ((j + 1) % 6))
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
  geo.setAttribute(
    'normal',
    new T.Float32BufferAttribute(
      xyz.map((v, i) => (i % 3 === 1 ? 1 : 0)),
      3,
    ),
  )
  geo.setIndex(indices)
  return geo
}

// Instanced foliage gets a soft wind front and a short pressure wake when
// the disc skims the rough. Neither changes the location of its roots.
function grassMaterial(hole, settings, clock, disc, reach) {
  const mat = new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true })
  const wind = hole.weather.wind
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      grassClock: clock,
      nearDisc: { value: disc },
      grassReach: { value: reach },
      grassBreeze: {
        value: new T.Vector2(0.37 + wind.x * 0.17, -wind.z * 0.17).clampLength(0.15, 1.15),
      },
      grassMotion: { value: settings.reduced ? 0 : 1 },
    })
    shader.vertexShader =
      `
      uniform float grassClock,grassReach,grassMotion;
      uniform vec2 grassBreeze;
      uniform vec3 nearDisc;
    ` +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      vec3 origin=instanceMatrix[3].xyz;
      vec2 p=origin.xz;
      float fade=1.-smoothstep(grassReach*.58,grassReach,distance(cameraPosition,origin));
      float ripple=sin(dot(p,vec2(.68,-.85))+grassClock*1.68);
      float flutter=sin(dot(p,vec2(3.31,.82))+grassClock*3.23);
      vec2 push=p-nearDisc.xz;
      float slip=1.-smoothstep(.09,.81,length(origin-nearDisc));
      vec2 bend=grassBreeze*(.19+.19*ripple+.082*flutter) + slip*push*1.35;
      vec2 localBend=vec2(dot(instanceMatrix[0].xz,bend),dot(instanceMatrix[2].xz,bend));
      transformed.xz+=localBend*(position.y*position.y*grassMotion/max(.01,length(instanceMatrix[0].xyz)));
      transformed.y*=1.-slip*.53*grassMotion;
      transformed*=fade;
    `,
      )
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <normal_fragment_maps>',
      'normal*=faceDirection;',
    )
  }
  return mat
}

// Build in short strips. GPU frustum culling skips off-axis strips and the
// CPU drops whole strips outside the blade fade distance.
function plantVerge(group, hole, settings, biome, colors, height, clock, disc, atlas) {
  const lite = settings.quality === 'low'
  const density = lite ? 0.22 : settings.quality === 'medium' ? 0.54 : 1
  const reach = lite ? 12 : 22
  const snow = hole.world === 3,
    dry = hole.world === 2
  let seed = hole.seed >>> 0
  const rng = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const tuft = clump(rng)
  const flower = snow || dry ? null : blooms(rng)
  const shades = biome.flowers.map((h) => new T.Color(h))
  const mat = grassMaterial(hole, settings, clock, disc, reach)
  const patches = []
  const step = 10
  const dummy = new T.Object3D()
  const shade = new T.Color()
  const width = hole.width / 2
  const n = hole.distance
  const variety = flower ? 1 : snow ? 0.11 : 0.36
  function plot(z0, sign) {
    const grass = [],
      blooms = []
    const start = z0 < 10
    const attempts = Math.floor(step * density * variety * (start ? 109 : 48))
    for (let k = 0; k < attempts; k++) {
      const z = z0 + rng() * step
      const center = fairwayX(hole, z),
        half = fairwayWidth(hole, z)
      const nearTee = z < 6 && z > -0.8
      const off = rng() < 0.14 ? -0.09 - rng() * 0.32 : 0.02 + 12 * rng() ** 2.3
      const x = center + sign * (half + off)
      if (abs(x) > width + 1 || (z < 1 && z > -3 && abs(x) < 1.72)) continue
      if (hole.hazards.some((p) => hypot(x - p.x, z - p.z) < p.r + 0.025)) continue
      const broad = sin(0.73 * x + z * 0.65) * cos(z * 0.47 + 0.09 * x) + 0.42 * sin(2.74 * x + 0.56 * z)
      if (off > 0.36 && !nearTee && rng() * 0.8 > broad + 0.55) continue
      const tall = smooth(off, -0.31, 1.04)
      const scale = (0.072 + (nearTee ? 0.22 : 0.23) * tall) * (0.6 + rng() * 0.62) * (1 + broad * 0.23)
      const y = height(hole, x, z)
      shade
        .copy(colors[1])
        .lerp(colors[2], (0.09 + 0.64 * rng() ** 2 + tall * 0.13) * (0.92 + broad * 0.1))
      if (off < 0.43) shade.lerp(colors[0], smooth(0.43 - off, 0, 0.63))
      grass.push([
        x,
        y - min(0.022, scale * 0.13),
        -z,
        scale * (1.09 + 0.4 * rng()),
        scale,
        rng() * 6.28,
        shade.clone(),
      ])
      if (scale > 0.1)
        atlas.stamp(
          x + scale * 0.17,
          z - scale * 0.1,
          scale * 1.25 + 0.13,
          scale * 0.93 + 0.09,
          min(0.57, scale * 1.85),
        )
      if (flower && tall > 0.38 && rng() < (nearTee ? 0.098 : 0.063) && broad > -0.25) {
        const s = min(0.32, scale * 0.96 + 0.073)
        const color = shades[sin(z * 2.5 + x) > 0 ? (rng() > 0.29 ? 0 : 2) : 1]
        blooms.push([x, y - 0.014, -z, s, s, rng() * 0.75 - 0.37, color])
      }
    }
    function add(geometry, data) {
      if (!data.length) return
      const mesh = new T.InstancedMesh(geometry, mat, data.length)
      mesh.receiveShadow = !lite
      for (let i = 0; i < data.length; i++) {
        const [x, y, z, w, h, angle, c] = data[i]
        dummy.position.set(x, y, z)
        dummy.rotation.y = angle
        dummy.scale.set(w, h, w)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
        mesh.setColorAt(i, c)
      }
      mesh.computeBoundingSphere()
      group.add(mesh)
      patches.push({ mesh, z: z0 + step / 2 })
    }
    add(tuft, grass)
    add(flower, blooms)
  }
  for (let z = -5; z <= n + 10; z += step) {
    plot(z, -1)
    plot(z, 1)
  }
  return {
    update(camera) {
      for (const patch of patches)
        patch.mesh.visible = abs(camera.position.z + patch.z) < reach + step * 0.6
    },
    dispose() {
      patches.forEach(({ mesh }) => mesh.dispose())
      tuft.dispose()
      flower?.dispose()
      mat.dispose()
    },
  }
}

export function createTurf(group, hole, settings, biome, overcast, atlas, height) {
  const root = new T.Group()
  group.add(root)
  const clock = { value: 0 }
  const disc = new T.Vector3(0, 500, 0)
  const colors = palette[hole.world].map((h) => new T.Color(h))
  const disposeGround = fairway(root, hole, settings, overcast, atlas, height, clock, colors)
  const fringe = plantVerge(root, hole, settings, biome, colors, height, clock, disc, atlas)
  return {
    clock,
    update(camera, dt, flight) {
      if (!settings.reduced) clock.value += dt
      if (flight?.pos) disc.set(flight.pos.x, flight.pos.y, -flight.pos.z)
      else disc.y = 500
      fringe.update(camera)
    },
    dispose() {
      root.removeFromParent()
      fringe.dispose()
      disposeGround()
    },
  }
}
