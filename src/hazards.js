import * as T from 'three'
import { randomStream, terrain } from './courses.js'

const TAU = Math.PI * 2
const { sin, cos, abs, max, min } = Math
const tint = (a, b, t) => new T.Color(a).lerp(new T.Color(b), t)

// One mipmapped field for the shore materials. Separate smooth noise channels
// drive the slow eddies and capillary waves. The third encodes distance to
// fractured ice seams, the fourth a granular signal for the sand and mineral.
let pixels
function makeField() {
  const n = 256
  if (!pixels) {
    const rng = randomStream(0x48657a61)
    pixels = new Uint8Array(n * n * 4)
    const lattice = (count) => Float32Array.from({ length: count * count }, rng)
    const mid = lattice(16),
      high = lattice(64),
      cx = lattice(8),
      cy = lattice(8)
    function noise(table, size, x, y) {
      const u = (x * size) / n,
        v = (y * size) / n
      const ix = Math.floor(u),
        iy = Math.floor(v)
      const tx = u - ix,
        ty = v - iy
      const a = ix,
        b = (ix + 1) % size,
        c = iy * size,
        d = ((iy + 1) % size) * size
      const fx = tx * tx * (3 - 2 * tx),
        fy = ty * ty * (3 - 2 * ty)
      return (
        ((1 - fx) * table[c + a] + fx * table[c + b]) * (1 - fy) +
        ((1 - fx) * table[d + a] + fx * table[d + b]) * fy
      )
    }
    for (let i = 0; i < n * n; i++) {
      const x = i % n,
        y = (i / n) | 0
      const u = (x * 8) / n,
        v = (y * 8) / n
      let first = 10,
        second = 10
      for (let a = Math.floor(u) - 1; a <= Math.floor(u) + 1; a++) {
        for (let b = Math.floor(v) - 1; b <= Math.floor(v) + 1; b++) {
          const cell = (a & 7) + 8 * (b & 7)
          const dx = a + 0.09 + cx[cell] * 0.82 - u,
            dy = b + 0.09 + cy[cell] * 0.82 - v
          const d = dx * dx + dy * dy
          if (d < first) {
            second = first
            first = d
          } else if (d < second) second = d
        }
      }
      pixels[4 * i] = 255 * noise(mid, 16, x, y)
      pixels[4 * i + 1] = 255 * noise(high, 64, x, y)
      pixels[4 * i + 2] = 255 * min(1, Math.sqrt(second) - Math.sqrt(first))
      pixels[4 * i + 3] = 255 * rng()
    }
  }
  const texture = new T.DataTexture(pixels, n, n)
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.magFilter = T.LinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

const surfaceCommon = /* glsl */ `
  varying vec3 bankPosition, basin;
  uniform sampler2D shoreField;
  uniform float seconds, clouds, wet;
  uniform vec3 shoreColor;
  uniform vec2 current;
  #ifdef BANK_SHADOW
  uniform sampler2D bankShade;
  uniform vec4 bankBounds;
  #endif
  vec4 field(vec2 p) { return texture2D(shoreField,p); }
  float lip(float x,float width) {
    float aa=min(.18,fwidth(x)*.62);
    return 1.-smoothstep(.0,width+aa,abs(x));
  }
`

const shadeSurface = /* glsl */ `
  vec2 p=bankPosition.xz;
  vec2 delta=p-basin.xy;
  float d=basin.z-length(delta);
  vec3 eye=normalize(cameraPosition-bankPosition);
  vec4 raw=field(.143*p);
  vec4 detail=field(p*.53);
  float grit=detail.g*.45+raw.g*.38+detail.a*.17;
  float rim=d+.26*(raw.r-.5)+.128*(grit-.5);
  vec3 light=outgoingLight;
  #ifdef BANK_SHADOW
    float ao=texture2D(bankShade,(p*vec2(1.,-1.)+bankBounds.xy)*bankBounds.zw).r;
    light*=1.-vec3(.58,.48,.31)*ao;
  #endif

  #ifdef WATER
    // Scrolling in two directions gives an interference pattern. Keep the
    // normals physically small so low grazing reflections stay readable.
    vec2 uv=mat2(current.x,-current.y,current.y,current.x)*p;
    float t=seconds;
    vec4 w=field(uv*vec2(.071,.38)+vec2(.017,-.114)*t);
    vec4 q=field(uv*vec2(.18,.67)-vec2(.036,.119)*t+.021*w.rg);
    vec2 disturbed=(w.rg+q.gr-1.)*vec2(.07,.14);
    float ripples=(w.r+q.r)*.5;
    vec2 normalXZ=mat2(current.x,current.y,-current.y,current.x)*disturbed;
    vec3 up=normalize(vec3(normalXZ.x,1.,normalXZ.y));
    vec3 reflected=reflect(-eye,up);
    vec3 landscape=skyRadiance(normalize(vec3(reflected.x,max(.004,reflected.y),reflected.z)));
    float fresnel=pow(clamp(1.-dot(up,eye),0.,1.),3.4);
    vec3 deep=vec3(.007,.18,.27);
    vec3 pool=mix(vec3(.074,.64,.58),deep,smoothstep(.05,1.8,rim+.38*raw.r));
    float caustic=lip(w.b+q.b,.18);
    pool+=vec3(.16,.3,.21)*caustic*(1.-smoothstep(.15,.94,rim));
    pool=pool*(.84+.26*ripples)*light;
    vec3 wave=mix(pool,landscape*vec3(.72,.93,1.03),.105+.58*fresnel);
    vec3 sun=normalize(vec3(-.74,.84,-.36));
    float shine=pow(max(0.,dot(sun,reflected)),125.);
    float fleck=smoothstep(.73,.955,ripples)*smoothstep(.29,.72,q.g);
    wave+=vec3(1.,.94,.72)*(5.*shine+1.25*fleck)*(1.-clouds);
    float fringe=lip(rim-.076-.048*sin(2.6*t+8.*raw.r),.068);
    wave+=vec3(.51,.76,.8)*fringe*(.045+.64*w.g);
    vec3 bank=mix(vec3(.21,.136,.065),vec3(.53,.42,.188),grit)*light;
    outgoingLight=mix(bank,wave,smoothstep(-.03,.045,rim));
  #endif

  #ifdef ICE
    vec2 shift=eye.xz/max(.35,eye.y)*.01;
    vec2 uv=p*.105+.009*(raw.gr-.5)+.002*detail.rg;
    vec4 shelf=field(uv);
    float edge=smoothstep(.18,.89,d);
    float stress=1.-smoothstep(.007,.034,shelf.b);
    float vein=1.-smoothstep(.0,.031,field(uv*2.37+shift).b);
    float chasm=(1.-smoothstep(.01,.084,field(uv+shift).b))*edge;
    float drift=smoothstep(.39,.79,.36*detail.g+.9*raw.r-.26*edge);
    float frost=clamp(.64*stress+.42*vein+.86*drift+.23*(1.-edge),0.,1.);
    vec3 blue=vec3(.039,.368,.61)*(.92+.22*shelf.r-.34*chasm);
    vec3 solid=mix(blue,vec3(.72,.94,1.),frost);
    vec3 ref=reflect(-eye,normalize(vec3(.03*(raw.r-.5),1.,.028*(detail.g-.5))));
    vec3 reflection=skyRadiance(ref);
    solid=mix(solid*light,reflection,(.12+.29*pow(1.-max(0.,eye.y),4.))*(1.-frost));
    vec3 rimColor=mix(vec3(.37,.66,.79),vec3(.83,.94,.97),smoothstep(-.145,.17,rim+.13*raw.g));
    outgoingLight=mix(light*rimColor,solid,smoothstep(-.01,.25,rim));
  #endif

  #ifdef SAND
    float rake=length(delta+vec2(5.6,1.8))+.059*raw.r;
    float freq=61.*rake;
    float grooves=sin(freq)*(1.-smoothstep(.4,3.,fwidth(freq)))*smoothstep(.035,.6,raw.r);
    float tone=.34+.42*raw.r+.58*(grit-.5)+.29*(detail.a-.5);
    vec3 floorTint=mix(vec3(.62,.373,.15),vec3(1.1,.91,.58),tone);
    floorTint*=.92+.075*grooves-.17*wet;
    floorTint*=.74+.25*smoothstep(-.09,.44,rim);
    vec3 rimColor=mix(vec3(.15,.067,.023),vec3(.53,.31,.118),grit);
    rimColor=mix(vec3(.32,.24,.066),rimColor,smoothstep(-.2,-.064,rim));
    outgoingLight=mix(rimColor,floorTint,smoothstep(-.005,.078,rim))*light;
  #endif

  #ifdef RAVINE
    float depth=smoothstep(-.13,1.52,d);
    float elevation=bankPosition.y+.18*raw.r+.057*raw.g+.011*detail.g;
    float fracture=field(p*.092+vec2(.02*detail.g,.008*elevation)).b;
    float band=.5+.5*sin(25.*elevation+sin(7.*elevation));
    float strata=.5+.45*sin(4.*elevation+raw.r);
    vec3 wall=mix(vec3(.26,.056,.025),vec3(.85,.337,.12),strata*.76+grit*.39);
    wall*=.63+.21*band+.32*grit-.38*(1.-smoothstep(0.,.073,fracture));
    vec3 pit=mix(light*wall,vec3(.022,.01,.026),depth*.94);
    outgoingLight=mix(light*shoreColor*.75,pit,smoothstep(-.15,.01,rim));
  #endif
`

// Patch Lambert's outgoing color, retaining its directional shadows, color
// management and fog. Only wet or frozen basins sample the sky panorama.
function surfaceMaterial(type, uniforms, sky) {
  const water = type === 'water' || type === 'ice'
  const material = new T.MeshLambertMaterial()
  material.defines = { [type.toUpperCase()]: 1 }
  if (uniforms.bankShade) material.defines.BANK_SHADOW = 1
  material.customProgramCacheKey = () => 'basin-' + type + '-' + !!sky?.skyGLSL
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    if (water) Object.assign(shader.uniforms, sky?.uniforms)
    shader.vertexShader =
      'attribute vec3 pool; varying vec3 bankPosition, basin;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nbankPosition=position;basin=pool;',
      )
    const reflectSky =
      sky?.skyGLSL ??
      'vec3 skyRadiance(vec3 dir){return mix(vec3(.65,.83,.98),vec3(.065,.38,.89),smoothstep(.0,.5,dir.y));}'
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + surfaceCommon + (water ? reflectSky : ''))
      .replace('#include <opaque_fragment>', shadeSurface + '\n#include <opaque_fragment>')
  }
  return material
}

// Each hazard matches the collision radius exactly. A narrow uneven lip sinks
// back into the turf outside the cut, sealing different mesh resolutions.
function buildSurface(pits, yAt, low) {
  const positions = [],
    basins = [],
    indices = []
  for (const h of pits) {
    const steps = Math.ceil(max(36, h.r * (low ? 8 : 15)))
    const layers = Math.ceil(h.r * (low ? 1.5 : h.type === 'ravine' ? 5 : 2.8))
    const rings = Array.from({ length: layers }, (_, i) => ((i + 1) / layers) * (h.r - 0.36))
    rings.push(h.r - 0.22, h.r - 0.105, h.r - 0.025, h.r + 0.057, h.r + 0.12, h.r + 0.31)
    const center = positions.length / 3
    const add = (x, z, dy) => {
      positions.push(x, yAt(x, z) + dy, -z)
      basins.push(h.x, -h.z, h.r)
    }
    const peak = { water: 0.052, ice: 0.017, ravine: 0.052, sand: 0.007 }[h.type]
    add(h.x, h.z, 0.002)
    for (let j = 0; j < rings.length; j++) {
      const r = rings[j]
      const start = positions.length / 3
      for (let k = 0; k < steps; k++) {
        const a = (TAU * k) / steps
        const rough = 0.48 + 0.34 * sin(6 * a + h.z) + 0.18 * cos(13 * a + h.x)
        const x = h.x + r * cos(a),
          z = h.z + r * sin(a),
          d = r - h.r
        const lip = peak * (0.13 + rough) * max(0, 1 - abs(d - 0.05) / (0.094 + 0.15 * rough))
        const ledge = h.type === 'ravine' ? min(1, max(0, -d * 2)) * max(0, 1 + min(0, d + 1.4)) : 0
        const stratum =
          ledge * (0.12 * sin(a * 18) + 0.11 * cos(a * 13 + d * 4) + 0.057 * sin(d * 16 + a * 5))
        const submerge = d > 0 ? -0.18 * (d / 0.31) ** 1.6 : 0
        add(x, z, lip + submerge + stratum + 0.002)
        const current = start + k,
          next = start + ((k + 1) % steps)
        if (j === 0) indices.push(center, current, next)
        else indices.push(current - steps, current, next, current - steps, next, next - steps)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('pool', new T.Float32BufferAttribute(basins, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

// Reuse the neighboring Quaternius batches. Grouping stones and reeds in
// short runs breaks up the regular shore silhouette without changing play.
function dressBanks(hole, biome, low, atlas, models, yAt) {
  const rng = randomStream(hole.seed ^ 0x7a23dc6)
  const reeds = []
  const add = (name, a, r, h, sx, sy, color, depth = 0.03) => {
    const x = h.x + r * cos(a),
      z = h.z + r * sin(a)
    if (models)
      models.push({
        name,
        x,
        y: yAt(x, z) - depth,
        z: -z,
        sx,
        sy,
        sz: sx,
        angle: a + rng() * TAU,
        color,
      })
    const extent = name.startsWith('pebble') ? sx * 0.3 : name.startsWith('rock') ? sx * 1.95 : sx
    atlas?.stamp(x, z, extent * 1.45, extent, 0.76)
  }
  for (const h of hole.hazards) {
    const wet = h.type === 'water',
      frozen = h.type === 'ice',
      pit = h.type === 'ravine',
      sand = h.type === 'sand'
    const turns = Math.ceil(h.r * (low ? 0.72 : pit ? 2.1 : 1.23))
    const offset = rng() * TAU
    for (let i = 0; i < turns; i++) {
      const a = offset + ((i + rng() * 0.69) / turns) * TAU
      const scale = 0.55 + rng() * 0.65
      if (!sand) {
        for (let j = 0; j < (low ? 1 : pit ? 3 : 2); j++) {
          const angle = a + (j * (0.23 + 0.34 * rng())) / h.r
          const s = (pit ? 0.36 : frozen ? 0.21 : 0.17) * scale * (0.55 + rng() * 0.85)
          const color = tint(biome.stone, pit ? 0xffc385 : frozen ? 0xccf6ff : 0xc9bf91, rng() * 0.47)
          add(
            j % 2 ? 'rock_medium_1' : 'rock_medium_2',
            angle,
            h.r + rng() * 0.13 - 0.02,
            h,
            s,
            s * (pit ? 0.98 : 0.77),
            color,
            s * 0.68,
          )
        }
      }
      if (wet) {
        const angle = a - (0.7 + 0.8 * rng()) / h.r
        add('plant_broad_large', angle, h.r + 0.15, h, scale * 0.67, scale, 0x62a132, 0.04)
        if (!low) add('fern_1', angle, h.r + 0.63, h, scale * 0.42, scale * 0.55, 0x33874a)
        reeds.push({ h, angle, scale })
      } else if (sand && !low) {
        add('grass_common_short', a, h.r + 0.14, h, 0.275, 0.17, biome.rough)
      }
      if (low) continue
      for (let j = 0; j < (pit ? 4 : 3); j++) {
        const size = (0.17 + 0.54 * rng()) * scale
        const color = tint(biome.stone, pit ? 0xc46233 : frozen ? 0xe7ffff : 0xdfc197, rng())
        add(
          'pebble_round_1',
          a + (0.5 + j * 0.15) / h.r,
          h.r + 0.36 * rng(),
          h,
          size,
          size * 1.45,
          color,
          0.003,
        )
      }
    }
  }
  return reeds
}

// Mesh the wetland plants together. Roots stay locked to the ground, each
// blade bends from its base, and flower heads share the stems' displacement.
function wetlandPlants(reeds, hole, yAt, low, seconds) {
  const rng = randomStream(hole.seed ^ 0xab3f)
  const points = [],
    tints = [],
    motion = [],
    indices = []
  function point(x, y, z, color, w = 0) {
    points.push(x, y, -z)
    tints.push(color.r, color.g, color.b)
    motion.push(w)
    return motion.length - 1
  }
  function stalk(x, y, z, s, head) {
    const a = rng() * TAU,
      dx = cos(a),
      dz = sin(a)
    const bend = head ? 0.14 : 0.14 + rng() * 0.52
    const base = tint(0x315127, 0x598325, rng())
    const tip = tint(0x8ca829, 0xcabd59, rng())
    for (let j = 0; j < 4; j++) {
      const t = j / 3
      const w = s * (head ? 0.011 : 0.021 * (1.17 - t * t))
      const c = base.clone().lerp(tip, t)
      const reach = s * bend * t * t
      const yInv = s * t * (1 - bend * 0.32 * t * t)
      const left = point(x + dx * reach - w * dz, y + yInv, z + dz * reach + w * dx, c, t * t * s)
      point(x + dx * reach + w * dz, y + yInv, z + dz * reach - w * dx, c, t * t * s)
      if (j) indices.push(left - 2, left - 1, left, left, left - 1, left + 1)
    }
    if (!head) return
    const color = tint(0x674427, 0x9b592a, rng())
    for (let j = 0; j < 4; j++) {
      const t = [-0.052, -0.026, 0.145, 0.17][j],
        w = j === 0 || j === 3 ? 0.01 : 0.034
      const start = motion.length
      for (let k = 0; k < 5; k++) {
        const a = (TAU * k) / 5
        const sx = s * (dx * bend * (1 + 2 * t) + w * cos(a))
        const sz = s * (dz * bend * (1 + 2 * t) + w * sin(a))
        const v = point(x + sx, y + s * (1 - bend * 0.32 + t), z + sz, color, s)
        const next = start + ((k + 1) % 5)
        if (j) indices.push(v - 5, next - 5, v, next - 5, v, next)
      }
    }
  }
  function pad(x, z, s, bloom) {
    const y = yAt(x, z) + 0.012
    const green = tint(0x416f38, 0x82b63e, rng())
    const center = point(x, y, z, green.clone().multiplyScalar(0.58))
    const heading = rng() * TAU
    for (let i = 0; i <= 12; i++) {
      const a = heading + i * 0.49
      const v = point(x + s * cos(a), y + 0.008 * (1 + sin(a * 3)), z + s * sin(a), green)
      if (i) indices.push(center, v - 1, v)
    }
    if (!bloom) return
    const gold = new T.Color(0xffbd32)
    const pink = tint(0xff80ad, 0xfff4ed, rng())
    const bud = point(x, y + 0.032, z, gold)
    for (let i = 0; i < 9; i++) {
      const a = (i * TAU) / 9,
        dx = cos(a) * s,
        dz = sin(a) * s
      const k = point(x + dx * 0.32 - dz * 0.16, y + 0.049, z + dz * 0.32 + dx * 0.16, pink)
      point(x + dx * 0.63, y + 0.083, z + dz * 0.63, pink.clone().multiplyScalar(1.5))
      point(x + dx * 0.32 + dz * 0.16, y + 0.049, z + dz * 0.32 - dx * 0.16, pink)
      indices.push(bud, k, k + 1, bud, k + 1, k + 2)
    }
  }
  for (const { h, angle, scale } of reeds) {
    const spread = (0.63 + rng() * 0.93) * scale
    const count = low ? 16 : 48
    for (let i = 0; i < count; i++) {
      const offset = (rng() - 0.5) * spread
      const a = angle + offset / h.r
      const r = h.r - 0.3 + rng() * 0.63
      const x = h.x + cos(a) * r,
        z = h.z + sin(a) * r
      const head = i < 4
      const s =
        scale * (head ? 0.81 : 0.45) * (0.63 + rng() * 0.68) * (1 - (0.45 * abs(offset)) / spread)
      stalk(x, yAt(x, z) - 0.036, z, s, head)
    }
    if (!low && rng() > 0.22) {
      const a = angle + (0.4 + rng()) / h.r
      const n = 2 + Math.floor(5 * rng())
      for (let i = 0; i < n; i++) {
        const f = i * 2.4,
          step = Math.sqrt(i) * 0.27
        pad(
          h.x + (h.r - 1.17) * cos(a) + cos(f) * step,
          h.z + (h.r - 1.17) * sin(a) + sin(f) * step,
          i ? 0.066 + rng() * 0.077 : 0.14,
          i === 0,
        )
      }
    }
  }
  const geom = new T.BufferGeometry()
  geom.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geom.setAttribute('color', new T.Float32BufferAttribute(tints, 3))
  geom.setAttribute('flex', new T.Float32BufferAttribute(motion, 1))
  geom.setIndex(indices)
  geom.computeVertexNormals()
  const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  mat.onBeforeCompile = (s) => {
    s.uniforms.seconds = seconds
    s.vertexShader = `uniform float seconds;attribute float flex;
      ${s.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        transformed.xz+=vec2(.042,.016)*flex*sin(1.95*seconds+.88*position.z+1.7*position.x);
      `,
      )}`
  }
  const plants = new T.Mesh(geom, mat)
  plants.receiveShadow = true
  return plants
}

export function createHazards(
  parent,
  hole,
  settings = {},
  biome,
  overcast = 0,
  atlas,
  height = terrain,
  models,
  sky,
) {
  if (!hole.hazards?.length) return { update() {}, dispose() {} }
  const group = new T.Group()
  group.name = 'Hazard banks'
  parent.add(group)
  const low = settings.quality === 'low'
  const yAt = (x, z) => height(hole, x, z)
  const field = makeField()
  const seconds = { value: 0 }
  const windy = hole.weather.wind
  const uniforms = {
    shoreField: { value: field },
    seconds,
    clouds: { value: overcast },
    shoreColor: { value: new T.Color(biome.rough) },
    wet: { value: ['rain', 'hurricane'].includes(hole.weather.type) ? 1 : 0 },
    current: { value: new T.Vector2(1 + windy.x * 0.1, -windy.z * 0.1).normalize() },
  }
  if (atlas?.texture && atlas.bounds) {
    uniforms.bankShade = { value: atlas.texture }
    uniforms.bankBounds = { value: atlas.bounds }
  }
  const reeds = dressBanks(hole, biome, low, atlas, models, yAt)
  if (reeds.length) group.add(wetlandPlants(reeds, hole, yAt, low, seconds))
  for (const type of new Set(hole.hazards.map((h) => h.type))) {
    const pits = hole.hazards.filter((h) => h.type === type)
    const mesh = new T.Mesh(buildSurface(pits, yAt, low), surfaceMaterial(type, uniforms, sky))
    mesh.name = type
    mesh.receiveShadow = true
    group.add(mesh)
  }
  return {
    update(camera, dt = 1 / 60) {
      if (!settings.reduced) seconds.value += dt
    },
    dispose() {
      group.removeFromParent()
      group.traverse((obj) => {
        obj.geometry?.dispose()
        obj.material?.dispose()
      })
      field.dispose()
    },
  }
}
