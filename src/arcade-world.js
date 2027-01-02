import * as T from 'three'
import { END, SPAN, depthAt, effort, landAt, project } from './arcade-journey.js'
import { LOOKS } from './arcade-lands.js'
import { bend, follow, roadOffset } from './arcade-bend.js'
import { createScenery } from './arcade-scenery.js'
import { createSurfaces, layer } from './arcade-surfaces.js'
import { createClouds } from './arcade-clouds.js'
import { createWeather } from './arcade-weather.js'
import { shore, river, molten, createVents } from './arcade-caldera.js'
const { lerp, smoothstep } = T.MathUtils
const { sin, cos, floor, max, min, abs } = Math
const COUNT = LOOKS.length
const HALF = 14

// Ground height beside the road, shared by the shader and the scenery. Sums of
// sines, so both sides agree to the centimetre.
const roll = (x, z) =>
  0.5 * sin(x * 0.031 + z * 0.021) +
  0.3 * sin(z * 0.047 - x * 0.02 + 1.7) +
  0.2 * sin(x * 0.083 + z * 0.061)
const soft = (a, b, x) => {
  const t = min(1, max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
export function groundAt(land, x, z) {
  const side = abs(x)
  const r = roll(x, z)
  // Close banks, a saddle, then a second ridge for the distant skyline.
  if (land === 0) {
    const ridge = 17 + 11 * sin(0.021 * z - 0.033 * x)
    return soft(17, 59 + 13 * r, side) * (9 + 10 * r) + soft(69, 136, side) * ridge - 0.35
  }
  if (land === 1) return soft(16, 48 + 16 * r, side) * (14 + 14 * r) + soft(58, 112, side) * 14 - 0.35
  if (land === 2) {
    // Wind-blown sand runs up the feet of eroded spurs.
    const cut = sin(x * 0.079 - z * 0.058 + 2 * r)
    const toe = max(18, 30 + 12 * r + 7 * cut)
    const apron = soft(15, 44, side) * (5 + 3 * cut - 2 * r)
    const bluff = soft(toe, toe + 29 + 14 * r, side) * (32 + 23 * r + 5 * cut)
    return apron + bluff + soft(76, 130, side) * (24 - 14 * r) - 0.5
  }
  if (land === 3) {
    const crest = 1 - abs(sin(0.043 * x - 0.026 * z + r))
    const drift = soft(16, 43, side) * (5 + 5 * r)
    return drift + soft(27, 88 + 20 * r, side) * (20 + 28 * abs(r) + 32 * crest * crest) - 0.5
  }
  if (land === 4) {
    const h = soft(18, 90, side) * (16 + 30 * abs(roll(z, x))) - 0.9
    return lerp(h, -1.7, soft(4, -1, shore(x, -z)) * soft(16, 20, side))
  }
  return -12
}
const groundGLSL = `
  ${river}
  float roll(float x, float z) { return .5 * sin(x * .031 + z * .021) + .3 * sin(z * .047 - x * .02 + 1.7) + .2 * sin(x * .083 + z * .061); }
  float groundAt(int land, float x, float z, float time) {
    float side = abs(x), r = roll(x, z);
    if (land == 0) {
      float ridge = 17. + 11. * sin(.021*z - .033*x);
      return smoothstep(17., 59. + 13.*r, side) * (9. + 10.*r) + smoothstep(69., 136., side) * ridge - .35;
    }
    if (land == 1) return smoothstep(16., 48. + 16.*r, side) * (14. + 14.*r) + smoothstep(58., 112., side) * 14. - .35;
    if (land == 2) {
      float cut = sin(x * .079 - z * .058 + 2.*r), toe = max(18.,30. + 12.*r + 7.*cut);
      float apron = smoothstep(15., 44., side) * (5. + 3.*cut - 2.*r);
      float bluff = smoothstep(toe, toe + 29. + 14.*r, side) * (32. + 23.*r + 5.*cut);
      return apron + bluff + smoothstep(76., 130., side) * (24. - 14.*r) - .5;
    }
    if (land == 3) {
      float crest = 1. - abs(sin(.043*x - .026*z + r));
      float drift = smoothstep(16., 43., side) * (5. + 5.*r);
      return drift + smoothstep(27., 88. + 20.*r, side) * (20. + 28.*abs(r) + 32.*crest*crest) - .5;
    }
    if (land == 4) {
      float h = smoothstep(18., 90., side) * (16. + 30. * abs(roll(z, x))) - .9;
      return mix(h, -1.7, (1.-smoothstep(-1.,4.,channel(x,-z)))*smoothstep(16.,20.,side));
    }
    if (land == 5) return -7. + 3.2 * sin(z * .07 + time * 1.3 + x * .03) + 2.4 * sin(x * .09 - time * 1.1 + z * .04) + 1.2 * sin((x + z) * .19 + time * 2.);
    return -60.;
  }
`
const noise = `
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * value(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
  float cracks(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y);
      vec2 o = vec2(hash(i + g), hash(i + g + 19.7)); float d = length(g + o - f);
      if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
`

// Photo surfaces. `relief` slides the picture along the view so raised parts
// cover what's behind them, which gives flat ground real depth up close.
const skin = (deep) => `
  uniform sampler2DArray coat, form;
  vec3 bump = vec3(0.); float pit = 1.;
  vec2 relief(vec2 uv, vec3 eye, int k, float depth) {
    ${
      deep
        ? `float far = length(eye); vec2 dx = dFdx(uv) * 1024., dy = dFdy(uv) * 1024.; float lod = .5 * log2(max(dot(dx, dx), dot(dy, dy)));
    if (far > 60.) return uv;
    vec3 v = eye / far; float fade = smoothstep(60., 30., far); vec2 slide = v.xz / max(.22, v.y) * depth * fade;
    float at = 1., seen = 0., last = 0.; vec2 p = uv, q = uv;
    for (int i = 0; i < 9; i++) { seen = textureLod(form, vec3(p, k), lod).b; if (seen >= at) break; q = p; last = at - seen; at -= 1. / 9.; p -= slide / 9.; }
    float over = seen - at; return mix(p, q, clamp(over / max(.001, over + last), 0., 1.));`
        : 'return uv;'
    }
  }
  // Colour of one layer, tilting bump and darkening pit by how much it counts.
  vec3 lay(vec2 uv, int k, float amount, vec3 across, vec3 along2) {
    vec3 f = texture(form, vec3(uv, k)).rgb; vec2 t = f.rg * 2. - 1.;
    bump += amount * (across * t.x + along2 * t.y); pit = mix(pit, pit * mix(.42, 1.08, smoothstep(.02, .62, f.b)), amount);
    return texture(coat, vec3(uv, k)).rgb;
  }
`
// Skies are painted a shade richer than the tables say.
const rich = (hex) => {
  const c = new T.Color(hex),
    hsl = c.getHSL({})
  return c.setHSL(hsl.h, min(1, hsl.s * 1.35), hsl.l).getHex()
}
// What each hit sends across the ground.
const WAVES = {
  bomb: 0xff5a1c,
  trampoline: 0x35ffc0,
  rocket: 0x2fd6ff,
  charge: 0xffc02e,
  bounce: 0xffd84a,
  spring: 0x5dffa6,
  rockets: 0xff6a2b,
  gem: 0xd46bff,
  fever: 0xff4fd8,
  wild: 0xff4fd8,
}
const SKIES = LOOKS.map((l) => l.sky.map(rich))
const colors = (key, i) => LOOKS.map((l) => new T.Color(i === undefined ? l[key] : l[key][i]))
const level = (key) => LOOKS.map((l) => l[key] ?? 0)

export function createWorld(stage, settings = {}) {
  const { scene, gpu } = stage
  const low = settings.quality === 'low'
  const root = new T.Group()
  root.name = 'World'
  scene.add(root)
  const skyTexture = (name) => {
    const url = new URL(`./world/sky/${name}.webp`, document.baseURI)
    const texture = new T.TextureLoader().load(url.href)
    texture.colorSpace = T.SRGBColorSpace
    return texture
  }
  const horizon = skyTexture('horizon')
  const photon = skyTexture('photon_ring')
  const streams = skyTexture('plasma_stream')
  const magma = skyTexture('magma')
  magma.wrapS = magma.wrapT = T.RepeatWrapping
  // Project the start of each land once per throw or jump. Every fragment
  // can then find its exact land without having to invert the flight curve.
  const borders = new Float32Array(COUNT)
  const track = { z: 0, rate: 0, warp: 0, land: 0 }
  const look = {
    time: { value: 0 },
    along: { value: 0 }, // physical metres down the road
    borders: { value: borders },
    disk: { value: horizon },
    photon: { value: photon },
    streams: { value: streams },
    aperture: { value: 1 },
    aspect: { value: 1 },
    chevrons: { value: 0 },
    depth: { value: 0 },
    top: { value: new T.Color() },
    middle: { value: new T.Color() },
    horizon: { value: new T.Color() },
    sunColor: { value: new T.Color() },
    sunAt: { value: new T.Vector3(-0.72, 0.42, -0.62).normalize() },
    clouds: { value: 0 },
    stars: { value: 0 },
    aurora: { value: 0 },
    storm: { value: 0 },
    nebula: { value: 0 },
    fold: { value: 0 },
    hole: { value: 0 },
    flash: { value: 0 },
    surge: { value: 0 },
    fever: { value: 0 },
    waves: { value: [0, 1, 2].map(() => new T.Vector4(0, 0, 1, 0)) },
    waveColor: { value: [0, 1, 2].map(() => new T.Color()) },
    accent: { value: new T.Color() },
    bendCurve: bend.curve,
    bendFrom: bend.from,
  }
  const tables = {
    magma: { value: magma },
    floorA: { value: colors('floor', 0) },
    floorB: { value: colors('floor', 1) },
    floorC: { value: colors('floor', 2) },
    roadA: { value: colors('road', 0) },
    roadB: { value: colors('road', 1) },
    roadC: { value: colors('road', 2) },
    railA: { value: colors('rail') },
    railGlow: { value: level('railGlow') },
    bare: { value: level('bare') },
    flatSkin: { value: LOOKS.map(({ ground: g }) => new T.Vector2(layer(g[0]), g[1])) },
    steepSkin: { value: LOOKS.map(({ ground: g }) => new T.Vector2(layer(g[2]), g[3])) },
    pathSkin: { value: LOOKS.map(({ path }) => new T.Vector2(layer(path[0]), path[1])) },
    kerbSkin: {
      value: LOOKS.map(
        ({ kerb = ['bark', 3, 0, 1] }) => new T.Vector4(layer(kerb[0]), ...kerb.slice(1)),
      ),
    },
  }
  const surfaces = createSurfaces(gpu, { low })
  tables.coat = surfaces.coat
  tables.form = surfaces.form
  // The road faces -Z. Search the ordered boundaries in four steps.
  const place = `
    uniform float along, time, borders[${COUNT}];
    int region(float z) {
      int i = 0;
      for (int stepSize = ${2 ** Math.floor(Math.log2(END))}; stepSize > 0; stepSize /= 2) {
        int k = min(i + stepSize, ${END});
        if (-z >= borders[k]) i = k;
      }
      return i;
    }
  `

  // Hits send a ring of light racing out across the ground, and fever turns
  // everything underfoot into a rainbow flowing away from the disc.
  const party = `
    uniform vec4 waves[3]; uniform vec3 waveColor[3]; uniform float fever;
    vec3 hue(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
    vec3 shock(vec2 at2) { vec3 sum = vec3(0.); for (int i = 0; i < 3; i++) { vec4 w = waves[i]; float d = length(at2 - w.xy), edge = w.z * 62.;
      sum += waveColor[i] * w.w * (1. - w.z) * (exp(-pow((d - edge) / (1. + w.z * 3.), 2.)) * 2.4 + smoothstep(edge, edge * .4, d) * .16); } return sum; }
    // Measured from the disc, so the bands glide past instead of flickering.
    vec3 flow(vec2 at2) { vec3 c = hue(length(vec2(at2.x, at2.y + along)) * .012 - time * .55); return c * c; }
  `
  // --- Sky ---------------------------------------------------------------
  // Use the daylight colours directly. Saturating these twice clips the
  // greens in the first valley and turns the blue hour into high noon.
  const daylight = {
    course: {
      sky: [0x2267b8, 0x6fb2df, 0xffedd4],
      light: 0xffebce,
      power: 2.44,
      fill: 0.63,
      clouds: 0.62,
      fog: [66, 420],
    },
    forest: {
      sky: [0x215981, 0x7ebeb8, 0xd8e3c3],
      light: 0xffedc8,
      power: 2.25,
      fill: 0.45,
      canopy: 1,
      fog: [22, 217],
    },
    canyon: {
      sky: [0x215995, 0x6fbfdc, 0xfacda6],
      light: 0xffe1c1,
      power: 2.6,
      fill: 0.6,
      clouds: 0.24,
      fog: [40, 352],
    },
    glacier: {
      sky: [0x111432, 0x243862, 0xa498bc],
      sun: 0xebedff,
      light: 0xdedaff,
      power: 1.21,
      fill: 0.82,
      fog: [40, 335],
      stars: 0.64,
    },
    volcano: {
      sky: [0x24162f, 0x57334e, 0xa36162],
      ash: 1,
      light: 0xffc7bf,
      power: 2.1,
      fill: 0.67,
      fog: [48, 352],
    },
  }
  const moods = LOOKS.map((land, i) =>
    daylight[land.id] ? { ...land, ...daylight[land.id], day: 1 } : { ...land, sky: SKIES[i] },
  )
  look.ash = { value: 0 }
  look.day = { value: 0 }
  const sky = new T.Mesh(
    new T.SphereGeometry(1, 48, 32),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthTest: false,
      depthWrite: false,
      uniforms: look,
      vertexShader: `varying vec3 ray, sight; void main() { ray = position; sight = mat3(viewMatrix) * position; gl_Position = projectionMatrix * vec4(sight * 10., 1.); }`,
      fragmentShader: `varying vec3 ray, sight;
        uniform vec3 top, middle, horizon, sunColor, sunAt, accent; uniform float surge, fever;
        uniform float time, clouds, stars, aurora, nebula, fold, hole, storm, flash, depth, aperture, aspect, ash, day;
        uniform sampler2D disk, photon, streams;
        mat2 spin(float angle) {
          float s = sin(angle), c = cos(angle);
          return mat2(c,s,-s,c);
        }
        ${noise}
        float star(vec2 p, float size) { vec2 i = floor(p); float h = hash(i); vec2 o = vec2(hash(i + 3.1), hash(i + 7.7)) * .6 + .2;
          return step(.9, h) * smoothstep(size, 0., length(fract(p) - o)) * (.55 + .45 * sin(time * 3. + h * 90.)); }
        // Soft glass, a narrow edge and a bright core. As a filament gets
        // narrower than a pixel, spread its light to suppress shimmer.
        float filament(float x) {
          float p = abs(x);
          vec3 k = vec3(5., 18., 65.);
          vec3 width = 1. + .42 * fwidth(x) * k;
          return dot(vec3(.3, .45, .56), exp(-p * k / width) / width);
        }
        // Same refracting panes as the six sky faces in Roblox. Opposing
        // arcs turn slowly around a dark opening behind the next gate.
        vec3 prism(vec3 d) {
          float r = acos(clamp(-d.z, -1., 1.));
          float a = atan(d.y, d.x) + time * .027;
          float theta = a + .86 * r + .15 * sin(r * 5. + time * .09);
          float lobe = cos(8. * theta), sweep = cos(8. * (a - .65 * r) - time * .31);
          float pane = 4.6 * r + 1.64 * lobe + .17 * sin(24. * theta + r);
          float ripple = sin(6.7 * r + 1.23 * sweep + .64 * cos(pane));
          float glass = .5 + .5 * cos(pane * 1.35 + .8 * ripple);
          float fire = filament(sin(pane)) * (.4 + .72 * glass);
          float frost = filament(ripple) * (.85 - .62 * glass);
          float facet = max(0., sin(pane)) * max(0., ripple);
          float halo = .36 * glass + .55 * facet;
          float fine = .2 * filament(sin(pane * 4. + ripple * 1.2)) * (frost + glass);
          float violet = (.42 + .3 * sin(r * 3.)) * filament(sin(3.6 * r + lobe - sweep));
          float flare = .8 * frost * fire + .1 * facet;
          float gold = filament(sin(pane * 1.48 + 1.6 * ripple)) * smoothstep(.63, .99, glass);
          vec3 caustic = vec3(.75, .0, .8) * fire + vec3(.15, 1.15, 1.4) * frost
            + vec3(.23, .12, .65) * halo + vec3(.47, .14, 1.) * violet
            + vec3(.0, 1., 1.) * fine + vec3(1.6, 1.1, .42) * flare + vec3(.72, .41, .055) * gold;
          vec3 light = 1. - exp(-caustic * smoothstep(.085, .55, sin(r)));
          return vec3(.005, .002, .024) + light * light * .78;
        }
        // A narrow green lower edge with longer blue and violet rays
        // above it. The two folds move at different rates across the pass.
        vec3 curtain(float a, float h, float drift) {
          float bend = .077 * sin(4.8*a + drift) + .036 * sin(9.2*a + .3*drift);
          float rise = h - .18 - bend - .017 * sin(19.*a - 1.7*drift);
          float phase = a + .24*rise + .04*sin(8.*a + drift) + drift*.22;
          float ray = value(vec2(phase * 132., drift));
          float strength = .17 + .83 * value(vec2(phase * 8., 2. + drift));
          float edge = smoothstep(-.025, .009, rise);
          float tail = exp(-max(0., rise) * (5. + 6.*ray));
          vec3 colour = mix(vec3(.09,.83,.52), vec3(.38,.14,.89), smoothstep(.0,.21,rise));
          return strength * colour * (edge * tail * (.65 + .8*ray) + .13*exp(-abs(rise)*12.));
        }
        void main() {
          vec3 d = normalize(ray);
          float seam = atan(d.x, -d.z);
          vec3 c = mix(horizon, middle, smoothstep(-.02, .26, d.y));
          c = mix(c, top, smoothstep(.18, .8, d.y));
          vec2 flat2 = d.xz / max(.06, abs(d.y) + .12);
          if (stars > 0. || fold > 0.) {
            vec2 g = vec2(seam, asin(d.y)) * 34.;
            float s = star(g, .12) + star(g * 2.3 + 9., .14) * .7 + star(g * .6 + 4., .07) * 1.6;
            if (fold > 0.) c = mix(c, prism(d), fold);
            c += vec3(.85, .92, 1.15) * s * (stars * smoothstep(-.3, .15, d.y + stars * .6 - .3) * 1.6 + .45 * fold);
          }
          if (nebula > 0.) {
            vec2 p = vec2(seam * 1.5, d.y * 2.4) + vec2(time * .006, 0.);
            float w = fbm(p * 1.4 + fbm(p * 2.1 + 3.) * 1.6); float v = fbm(p * 2.6 - w * 1.2 + 8.);
            vec3 gas = mix(vec3(.95, .18, .72), vec3(.1, .75, .95), smoothstep(.32, .68, v));
            gas = mix(gas, vec3(1., .78, .35), smoothstep(.6, .82, w) * .8);
            c += gas * pow(smoothstep(.3, .9, w), 1.6) * 1.5 * nebula;
          }
          if (aurora > 0. && d.y > 0.) {
            c += aurora * (curtain(seam, d.y, time * .052)
                       + .48 * curtain(.79 * seam + 3.1, d.y - .078, -time * .034));
          }
          float away = acos(clamp(dot(d, sunAt), -1., 1.));
          float disc = 1.-smoothstep(.05 - .021*day, .062 - .028*day, away);
          float halo = exp(-away * 7.) * .38 + exp(-away * 2.2) * .12;
          c += sunColor * (disc * 2.6 + halo) * (1. - fold) * (1.-.88*aurora);
          if (clouds > 0. && d.y > -.02) {
            vec2 p = flat2 * .75 + vec2(time * .004, -depth * 1.5);
            float n = fbm(p * 1.25 + fbm(p * 2.5) * .5); float lit = fbm(p * 1.25 + sunAt.xz * .16);
            float cover = smoothstep(.6 - .2 * clouds, .74 - .12 * clouds, n) * smoothstep(0., .14, d.y);
            vec3 puff = mix(mix(middle, vec3(1.), .55) * .86, vec3(1.) * (.75 + .25 * sunColor), smoothstep(.12, -.1, lit - n));
            puff = mix(puff, mix(horizon, top, .55), clamp(clouds - .7, 0., .75));
            if (ash > 0.) {
              float smoke = smoothstep(.26, .77, n + .15*lit);
              vec3 soot = mix(vec3(.49,.16,.09), vec3(.036,.019,.05), smoke);
              soot += vec3(.53,.115,.023) * exp(-6.*d.y) * (1.-smoke);
              puff = mix(puff, soot, ash);
            }
            if (storm > 0.) {
              float heavy = smoothstep(.28, .66, n + .12 * lit);
              vec3 steel = mix(vec3(.24, .32, .41), vec3(.012, .023, .054), heavy);
              steel += vec3(.10, .18, .23) * (1. - smoothstep(.025, .18, d.y));
              puff = mix(puff, steel, storm * .93);
            }
            c = mix(c, puff, cover * .94);
          }
          if (d.z < 0. && hole + fold < .99) {
            // A sunburst turning slowly behind the end of the road.
            vec2 v = d.xy / max(.05, -d.z) - vec2(0., .06); float r = length(v), a = atan(v.y, v.x) / 6.28318;
            float ray = pow(.5 + .5 * cos(6.28318 * (a * 11. + time * .05)), 1.6) * smoothstep(.02, .5, r);
            c += (mix(sunColor, accent, .55) * ray * (.17 + .3 * surge) + mix(vec3(1.), accent, .5) * exp(-r * 7.) * (.04 + .12 * surge)) * (1. - fold) * (1. - hole) * (1. - storm) * (1. - .93*day);
          }
          if (fever > 0.) {
            vec2 v = d.xy / max(.05, abs(d.z)) - vec2(0., .06); float r = length(v), a = atan(v.y, v.x) / 6.28318;
            vec3 glow = .5 + .5 * cos(6.28318 * (a * 2. + r * .35 - time * .3 + vec3(0., .33, .67))); float w = fract(a * 14. - time * .12);
            c = mix(c, glow * glow * (.34 + .42 * smoothstep(.0, .04, w) * smoothstep(.54, .5, w)), fever * .9 * (1. - .92 * (fold + hole)));
          }
          c += vec3(.75, .85, 1.) * flash * (.35 + .5 * fbm(flat2 * 2.));
          if (depth > 10.7 && sight.z < 0.) {
            // The shadow sweeps over the camera. The accretion disk goes
            // edge-on, then fills the periphery with orbiting material.
            float rise = smoothstep(10.7, 10.98, depth);
            float plunge = smoothstep(10.94, 11.48, depth);
            float enter = smoothstep(11.01, 11.40, depth);
            vec2 centre = mix(vec2(.51*aspect, .26), vec2(.045*sin(time*.26), .11+.042*cos(time*.28)), plunge);
            vec2 q = sight.xy / (-sight.z * aperture) - centre;
            float size = mix(.34 + .7*rise, 2.84 + .23*smoothstep(11.4, 13.8, depth), plunge);
            size *= mix(.65, 1., smoothstep(.45, 1.4, aspect));
            if (enter < 1.) {
              vec2 at = .5 + spin(.245 - .36*plunge) * q / (size * 2.);
              vec4 plasma = texture2D(disk, at);
              c = mix(c, plasma.rgb * 1.3, plasma.a * smoothstep(.07, .37, at.x) * rise * (1.-enter));
            }
            if (enter > 0.) {
              float r = length(q) / size;
              float turn = .061*time + .22*plunge;
              vec4 rim = texture2D(photon, .5 + spin(-turn) * q / size);
              vec4 gas = texture2D(streams, .5 + spin(.135*time - .3*plunge + .23*sin(11.*r - time*.8)) * q / (size * (1.02+.04*sin(time*.48))));
              c *= 1. - .88 * enter;
              c = mix(c, rim.rgb, enter * rim.a * rim.a);
              c += gas.rgb * gas.a * enter * .55;
            }
          }
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  )
  sky.frustumCulled = false
  sky.renderOrder = -10
  root.add(sky)

  // --- Ground --------------------------------------------------------------
  // One grid carries every land. Each vertex asks which land it's in.
  const grid = new T.PlaneGeometry(1, 1, low ? 70 : 170, low ? 70 : 170)
  {
    const p = grid.attributes.position
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) * 2,
        v = p.getY(i) + 0.5
      // Denser near the road and near the camera.
      p.setXYZ(i, Math.sign(u) * (9 * abs(u) + 211 * abs(u) ** 2.1), 0, 40 - 500 * v ** 1.35)
    }
    grid.computeVertexNormals()
  }
  const earth = new T.MeshStandardMaterial({ roughness: 0.92, side: T.DoubleSide })
  earth.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, look, tables, scenery.shade)
    shader.vertexShader =
      `varying vec3 spot, hill;
      ${place} ${groundGLSL}
      float shape(float x, float z) {
        int i = region(z), j = min(i + 1, ${END});
        float t = smoothstep(-46., 0., -z - borders[j]);
        float h = groundAt(i, x, z, time);
        return t > 0. ? mix(h, groundAt(j, x, z, time), t) : h; }
      ` +
      shader.vertexShader
        .replace(
          '#include <beginnormal_vertex>',
          `vec3 base = (modelMatrix * vec4(position, 1.)).xyz; float e = 1.6;
          float h0 = shape(base.x, base.z);
          vec3 objectNormal = normalize(vec3(h0 - shape(base.x + e, base.z), e, h0 - shape(base.x, base.z + e)));
          hill = objectNormal;`,
        )
        .replace(
          '#include <begin_vertex>',
          `vec3 transformed = position; transformed.y += h0; spot = vec3(base.x, h0, base.z);`,
        )
    shader.fragmentShader =
      `varying vec3 spot, hill;
      ${place} ${noise} ${skin(!low)} ${party}
      uniform sampler2D magma;
      ${river}
      uniform vec3 floorA[${COUNT}], floorB[${COUNT}], floorC[${COUNT}]; uniform float bare[${COUNT}];
      uniform vec2 flatSkin[${COUNT}], steepSkin[${COUNT}];
      uniform sampler2D shadeMap;
      uniform vec4 shadeRect;
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      ` +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `int id = region(spot.z + (fbm(spot.xz * .09) - .5) * 26.);
          if (bare[id] > .5 || spot.y < -45.) discard;
          vec3 tone, shine = vec3(0.), c3 = floorC[id]; float gloss = .92;
          vec2 p = spot.xz; float n = fbm(p * .07), wide = fbm(p * .021 + 7.);
          vec3 eye = cameraPosition - spot, up = normalize(hill);
          if (id == 5) { // Open sea: deep troughs, lit crests, torn foam.
            vec2 q = p * .26; float t = time * .82, e = .22;
            float r0 = fbm(q + vec2(t * .3, t)) + .6 * fbm(q * 2.3 - t);
            bump = .95 * vec3(r0 - fbm(q + vec2(t * .3 + e, t)) - .6 * fbm(q * 2.3 - t + vec2(e, 0.)), 0., r0 - fbm(q + vec2(t * .3, t + e)) - .6 * fbm(q * 2.3 - t + vec2(0., e))) / e * .5;
            // Smooth out subpixel ripples at speed. Foam gathers on high
            // crests, leaving darker channels of calmer water in the troughs.
            float detail = 1. - smoothstep(18., 78., length(eye));
            bump *= .18 + .58 * detail;
            float crest = smoothstep(-9., -1.6, spot.y);
            float lace = fbm(p * .19 + vec2(time * .25, 0.));
            float web = cracks(p * vec2(.13, .19) + lace * 1.6);
            float froth = smoothstep(.68, 1.12, crest + (lace - .5) * .44);
            float foam = smoothstep(.85, 1.16, crest + (lace - .45) * .62);
            foam = clamp(foam + .72 * froth * (1. - smoothstep(.02, .27, web)) * detail, 0., 1.);
            tone = mix(floorA[5], floorB[5], crest);
            tone += vec3(.018, .105, .112) * crest * (.4 + mix(.7, r0, detail));
            tone = mix(tone, c3, foam); gloss = mix(.19, .75, foam);
          } else {
            vec2 a = flatSkin[id], b = steepSkin[id]; vec2 uv = p / a.y;
            float s = smoothstep(.1, .34, 1. - up.y + (n - .5) * .2);
            tone = lay(relief(uv, eye, int(a.x), .45 / a.y), int(a.x), 1. - s, X, -Z);
            // A larger, turned copy hides the repeat in the distance.
            tone = mix(tone, texture(coat, vec3(mat2(.8, .6, -.6, .8) * uv * .23, a.x)).rgb, .42);
            if (s > .01) tone = mix(tone, mix(lay(vec2(spot.z, -spot.y) / b.y, int(b.x), s, Z, Y), texture(coat, vec3(vec2(spot.z, -spot.y) / b.y * .31, b.x)).rgb, .3), s);
            if (id < 2) {
              // Cool shade in the gullies, sun-dried grass on the shoulders.
              float sun = smoothstep(.28, .85, .52 * wide + .48 * n + .17 * up.x + .12 * smoothstep(2., 15., spot.y));
              tone = mix(tone, vec3(dot(tone, vec3(.3,.6,.1))), .16);
              if (id == 0) tone *= mix(vec3(.36,.63,.71), vec3(1.22,1.,.52), sun);
              else tone *= mix(vec3(.28,.49,.56), vec3(1.01,.97,.68), sun);
            }
            else if (id == 2) {
              // The beds sweep unbroken across the cliff faces.
              float layer = spot.y * .071 + .34 * wide + .1 * n + .002 * p.y;
              float stripe = abs(fract(layer) - .5);
              float chalk = 1. - smoothstep(.035, .085 + fwidth(layer), stripe);
              vec3 red = mix(vec3(.61,.44,.49), vec3(1.19,.98,.78), smoothstep(.1,.47,stripe));
              vec3 sand = mix(vec3(.51,.62,.93),vec3(1.15,1.37,1.36),smoothstep(.2,.78,wide));
              tone = mix(tone, vec3(dot(tone, vec3(.3,.6,.1))), .22);
              tone *= mix(sand, red + vec3(.76,.92,.73)*chalk, max(s,smoothstep(5.,17.,spot.y))) * (.81 + .32*n);
            }
            else if (id == 3) {
              // Deep blue breaks through where the snow thins at the ridge.
              float ice = smoothstep(.09,.38, 1. - up.y + .39 * (wide - .42) + .26 * (n - .5));
              shine = vec3(.01,.105,.16) * ice;
              gloss = mix(.76,.24,ice);
              tone *= mix(vec3(.95,.96,1.), vec3(.19,.54,.89), ice) * (.79 + .31*n);
            }
            else if (id == 4) { ${molten} }
          }
          if (id < 4) {
            vec2 uv = (vec2(spot.x, -spot.z) + shadeRect.xy) * shadeRect.zw;
            vec2 fade = smoothstep(vec2(.37,91.), vec2(.495,132.), vec2(abs(uv.x - .5),-spot.z - along));
            float shade = texture(shadeMap, uv).r * (1. - max(fade.x, fade.y));
            tone *= 1. - vec3(.62,.59,.49) * shade;
          }
          vec3 dance = flow(spot.xz); tone = mix(tone, (dot(tone, vec3(.4)) + .1) * dance * 2., fever * .8); shine += dance * .07 * fever + shock(spot.xz);
          diffuseColor.rgb = tone * mix(1., pit, .85);`,
        )
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gloss;')
        .replace(
          '#include <normal_fragment_maps>',
          'normal = normalize((viewMatrix * vec4(up + bump * 1.15, 0.)).xyz);',
        )
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += shine;')
  }
  const ground = new T.Mesh(grid, follow(earth))
  ground.frustumCulled = false
  ground.receiveShadow = true
  root.add(ground)

  // --- Road and its edges ----------------------------------------------------
  const LENGTH = 560
  const road = new T.PlaneGeometry(HALF * 2, LENGTH, 6, low ? 90 : 180).rotateX(-Math.PI / 2)
  const surface = new T.MeshStandardMaterial({ roughness: 0.7, side: T.DoubleSide })
  surface.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, look, tables)
    shader.vertexShader =
      'varying vec3 spot;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n spot = (modelMatrix * vec4(position, 1.)).xyz;',
      )
    shader.fragmentShader =
      `varying vec3 spot;
      ${place} ${noise} ${skin(!low)} ${party}
      uniform vec3 accent; uniform float surge, chevrons; uniform vec3 roadA[${COUNT}], roadB[${COUNT}], roadC[${COUNT}]; uniform vec2 pathSkin[${COUNT}];
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      float line(float d, float w) { float e = fwidth(d); return 1. - smoothstep(w - e, w + e, abs(d)); }
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      ` +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `int id = region(spot.z);
          vec2 p = vec2(spot.x, -spot.z); vec3 tone, shine = vec3(0.); float gloss = .8, metal = 0., alpha = 1., paint = 0.;
          vec3 a = roadA[id], b = roadB[id], c3 = roadC[id], eye = cameraPosition - spot; float side = abs(p.x), n = fbm(p * .11), f = fbm(p * .9);
          vec2 k = pathSkin[id]; int K = int(k.x);
          if (id == 1 || id == 5) {
            vec2 uv = relief(p.yx / k.y, vec3(-eye.z, eye.y, eye.x), K, .3 / k.y);
            tone = lay(uv, K, 1., -Z, -X) * (.82 + .4 * n);
            if (id == 5) {
              gloss = mix(.16, .6, smoothstep(.35, .6, n));
              tone *= mix(.55, 1., gloss);
            } else {
              // The end joints sit over alternating joists between the logs.
              // Use the six uneven timbers of the scanned deck for the spacing.
              float t = fract(uv.x - .1055);
              float span = t < .34 ? (t < .184 ? t / .184 : 1. + (t - .184) / .156) :
                           t < .598 ? (t < .446 ? 2. + (t - .34) / .106 : 3. + (t - .446) / .152) :
                           (t < .793 ? 4. + (t - .598) / .195 : 5. + (t - .793) / .207);
              float joint = abs(fract(uv.y + .5 * mod(floor(span), 2.) + .5) - .5) * k.y;
              float head = length(vec2(joint - .2, abs(fract(span) - .5) - .24));
              float closeUp = 1. - smoothstep(15., 46., length(eye));
              float shade = smoothstep(8., 14., side + 2. * n - 1.);
              float cut = (1. - smoothstep(.01, .08, joint)) * .55;
              tone *= 1. - closeUp * (cut + .24 * (1. - smoothstep(.01, .06, min(fract(span), 1. - fract(span)))));
              float nail = (1. - smoothstep(.05, .1, head)) * closeUp;
              tone = mix(tone, vec3(.05), nail);
              metal = nail;
              gloss = .74 - nail * .4;
              vec3 moss = texture(coat, vec3(p / 6., ${layer('moss')}.)).rgb;
              tone = mix(tone, moss * .75, smoothstep(.5, 1., shade + f * .42 - .21)) * (1. - .37 * shade);
            }
          }
          else if (id < 10) { vec2 uv = vec2(p.x, -p.y) / k.y; tone = lay(relief(uv, eye, K, (id > 5 ? .12 : .5) / k.y), K, 1., X, -Z); if (id < 7) tone = mix(tone, texture(coat, vec3(mat2(.8, .6, -.6, .8) * uv * .29, K)).rgb, .3); }
          if (id == 0) {
            // Cross-cut fairway. Suppress the pattern before it aliases at distance.
            vec2 rows = sin((p.y + p.x * vec2(-.72, .72)) * .52359878);
            vec2 nap = smoothstep(vec2(-.12), vec2(.12), rows);
            float mow = (nap.x + nap.y - 1.) * (1. - smoothstep(45., 125., length(eye)));
            tone *= vec3(1., 1.07, 1.24) * (1. + .17 * mow) * (.88 + .22 * n);
            tone *= mix(vec3(1.), vec3(.49, .67, .96), smoothstep(9.6, 12.4, side));
            paint = max(line(side - 12.6, .17), line(p.y - 2.2, .24) * step(side, 12.6));
            tone = mix(tone, vec3(.95) * (.7 + .4 * pit), paint * smoothstep(.25, .5, pit));
            gloss = .95;
          }
          else if (id == 2) tone *= .82 + .4 * n;
          else if (id == 3) {
            float drift = smoothstep(.62, .87, n + .33 * smoothstep(7., 13., side));
            vec3 snow2 = texture(coat, vec3(p / 9., ${layer('snow')}.)).rgb;
            float pressure = cracks(p / 6. + .16 * vec2(n, f));
            float frost = exp(-pressure * 49.) * (1. - smoothstep(20., 55., length(eye)));
            gloss = mix(.1, .8, drift);
            shine = (vec3(.015, .08, .18) + vec3(.24, .38, .46) * frost) * (1. - drift) * (.5 + pit * .5);
            tone = mix(tone * vec3(.57, .72, .89), snow2, drift);
            bump *= mix(.55, 1., drift);
          }
          else if (id == 4) {
            float heat = smoothstep(8.4, 13.4, side + 5. * (n - .5));
            float hot = heat * (1. - smoothstep(.55, .88, pit)) * smoothstep(.27, .65, n);
            shine = c3 * (.06 * heat + hot * (1.28 + .36 * sin(time * 1.8 + n * 16.)));
          }
          else if (id == 6) { float puff = fbm(p * .22 + vec2(0., time * .05)); tone = mix(vec3(.45, .6, .95), vec3(.86, .9, 1.), smoothstep(.3, .62, puff)) * (.8 + .2 * pit); shine = vec3(.05, .06, .09) + vec3(.22, .09, .03) * smoothstep(8., 14., side); bump *= .8; gloss = 1.; }
          else if (id >= 7 && id < 10) { tone *= mix(vec3(.5), a * 9., .5) * (.8 + .4 * n); metal = .55; gloss = .38 + .3 * f;
            float pulse = smoothstep(.0, .12, fract(p.y / 54.)) * smoothstep(.3, .12, fract(p.y / 54.));
            shine = c3 * (line(side - 11.6, .12) * 1.3 + line(side - 4.6, .05) * .8 * step(.5, fract(p.y / 9.)) + pulse * line(side - 11.6, .5)); }
          else if (id == 10) { // Faceted glass reflecting the opposite edges of the sky.
            vec2 cell = vec2(p.y + p.x, p.y - p.x) / 26.;
            vec2 width = max(fwidth(cell), vec2(.0001));
            vec2 dist = abs(fract(cell + .5) - .5);
            vec2 seam = 1. - smoothstep(.0017 - width, .0017 + width, dist);
            float visible = 1. - smoothstep(34., 105., length(eye));
            float cut = max(seam.x, seam.y) * visible;
            float shade = .48 + .28 * sin(floor(cell.x + .5) * 4. + floor(cell.y + .5)) * visible + n * .34;
            vec3 tint = mix(vec3(.83, .04, .73), c3, smoothstep(-12., 12., p.x));
            float edge = smoothstep(4., 14., side);
            tone = mix(a, b, shade) + tint * .06 * edge;
            shine = tint * (.055 * shade + edge * .21 + cut * .23) + vec3(1., .62, .17) * line(side - 11.7, .08) * .62;
            gloss = .26; metal = .32; }
          else if (id == 11) { // Just the edges remain in the void.
            float t = fract(p.y / 42.);
            float trail = smoothstep(.0, .05, t) * (1. - smoothstep(.05, .43, t));
            float mark = line(side - 13.1, .12) * trail;
            tone = vec3(0.); shine = accent * mark * (.84 + surge); alpha = mark > .02 ? 1. : 0.; }
          if (id < 11) {
            // Give the eye a fixed measure of speed. Surges brighten the
            // strips and arrows but their positions never move along the road.
            float lap = fract(p.y / 42.), comet = smoothstep(.0, .05, lap) * smoothstep(.55, .05, lap), lane = side - 13.1;
            shine += accent * (line(lane, .13) * (.5 + 2.6 * comet) + exp(-abs(lane) * 1.1) * (.05 + .4 * comet)) * (.55 + .7 * surge);
            float ch = fract((p.y + side * 1.1) / 15.), arrow = smoothstep(.0, .04, ch) * smoothstep(.22, .17, ch) * smoothstep(3.4, 3.2, side);
            shine += mix(accent, vec3(1.), .25) * arrow * chevrons * (.05 + .29 * surge);
          }
          { vec3 dance = hue((p.y - along) * .014 - time * .7); dance *= dance; float lane = smoothstep(4.4, 4.1, side) * .5 + smoothstep(8.9, 8.6, side) * .5;
            tone = mix(tone, dance * (.22 + .5 * lane), fever * .92); shine += dance * (.05 + .2 * lane) * fever; if (fever > .5 || id < 11) { shine += shock(spot.xz); } if (fever > .5) alpha = 1.; }
          if (alpha < .5) discard;
          diffuseColor.rgb = tone * mix(1., pit, id == 10 ? 0. : .8);`,
        )
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gloss;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metal;')
        .replace(
          '#include <normal_fragment_maps>',
          'normal = normalize((viewMatrix * vec4(Y + bump, 0.)).xyz);',
        )
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += shine;')
  }
  surface.customProgramCacheKey = () => 'road'
  const slab = new T.Mesh(road, follow(surface))
  slab.receiveShadow = true
  slab.frustumCulled = false
  root.add(slab)

  // Paint a pair of short strokes at the feet of each opening, including
  // forked rows. A fixed repeating texture can't follow the widening gaps.
  const feet = new T.InstancedMesh(
    new T.PlaneGeometry(0.32, 2.34).rotateX(-Math.PI / 2),
    follow(new T.MeshBasicMaterial({ transparent: true, opacity: 0.73, depthWrite: false })),
    32,
  )
  feet.frustumCulled = false
  feet.count = 0
  root.add(feet)
  const foot = new T.Matrix4()
  const paint = new T.Color(),
    white = new T.Color(0xffffff)
  function markHoops(objects) {
    feet.count = 0
    for (const o of objects) {
      if (o.type !== 'hoop') continue
      const z = project(o.z, track.rate, track.warp)
      if (z > track.z + 175 || feet.count >= feet.instanceMatrix.count) break
      if (z < track.z - 12) continue
      const i = landAt(depthAt(o.z, track.rate, track.warp))
      if (i === END) continue
      paint.setHex(LOOKS[i].hoops[o.row % 2]).lerp(white, 0.4)
      for (let side = -1; side <= 1; side += 2) {
        feet.setMatrixAt(feet.count, foot.makeTranslation(o.x + side * o.r, 0.06, -z))
        feet.setColorAt(feet.count++, paint)
      }
    }
    if (feet.count) {
      feet.instanceMatrix.needsUpdate = true
      feet.instanceColor.needsUpdate = true
    }
  }

  // Kerbs: a soft ridge, pushed in and out per land into logs, boulders,
  // snow banks or cloud. Only the near part needs fine steps.
  const beam = new T.BufferGeometry()
  {
    const around = low ? 8 : 16
    const steps = [0]
    while (steps.at(-1) < LENGTH)
      steps.push(steps.at(-1) + (steps.at(-1) < (low ? 90 : 170) ? (low ? 1.8 : 0.75) : 4.5))
    const position = [],
      rim = [],
      index = []
    for (const z of steps)
      for (let i = 0; i <= around; i++) {
        const a = -0.9 + (i / around) * (Math.PI + 1.8)
        const flat = a < 0 || a > Math.PI
        const x = flat ? Math.sign(Math.PI / 2 - a) : cos(a)
        position.push(x * 0.6, flat ? sin(a) * 2 : sin(a) * 0.8, 50 - z)
        rim.push(flat ? x : cos(a), flat ? 0 : sin(a), i / around)
      }
    const row = around + 1
    for (let s = 0; s < steps.length - 1; s++)
      for (let i = 0; i < around; i++) {
        const a = s * row + i
        index.push(a, a + row, a + 1, a + 1, a + row, a + row + 1)
      }
    beam.setAttribute('position', new T.Float32BufferAttribute(position, 3))
    beam.setAttribute('normal', new T.Float32BufferAttribute(position, 3))
    beam.setAttribute('rim', new T.Float32BufferAttribute(rim, 3))
    beam.setIndex(index)
  }
  const trim = new T.MeshStandardMaterial({ roughness: 0.5, side: T.DoubleSide })
  trim.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, look, tables)
    shader.vertexShader =
      `attribute vec3 rim; varying vec3 spot, hill, wrap; varying float arc; uniform vec4 kerbSkin[${COUNT}];
      ${place}
      float hash3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float soft3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
        return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      vec3 swell(vec2 at, vec2 out2, float z, vec4 k) { vec3 q = vec3(at * k.w, z); vec3 s = q + vec3(modelMatrix[3].x * 3.1, 0., 0.);
        float d = (soft3(s * vec3(.5, .5, .3) / max(.5, k.w * .55)) - .42) * 1.5 + (soft3(s * 1.1 / max(.5, k.w * .5)) - .5) * .55;
        return q + vec3(out2, 0.) * d * k.z; }
      ` +
      shader.vertexShader
        .replace(
          '#include <beginnormal_vertex>',
          `float wz = position.z + modelMatrix[3].z; vec4 k = kerbSkin[region(wz)];
          vec2 turn = vec2(-rim.y, rim.x);
          vec3 here = swell(position.xy, rim.xy, wz, k), next = swell(position.xy + turn * .2, rim.xy, wz, k), on = swell(position.xy, rim.xy, wz + .5, k);
          vec3 objectNormal = normalize(cross(next - here, on - here)); objectNormal *= dot(objectNormal.xy, rim.xy) < 0. ? -1. : 1.;
          float flip = sign(modelMatrix[0].x); hill = objectNormal * vec3(flip, 1., 1.); wrap = vec3(turn * vec2(flip, 1.), 0.); arc = rim.z * 4.4 * k.w;`,
        )
        .replace(
          '#include <begin_vertex>',
          'vec3 transformed = vec3(here.xy, position.z); spot = (modelMatrix * vec4(transformed, 1.)).xyz;',
        )
    shader.fragmentShader =
      `varying vec3 spot, hill, wrap; varying float arc;
      ${place} ${noise} ${skin(false)}
      uniform float fever; uniform vec3 railA[${COUNT}]; uniform float railGlow[${COUNT}]; uniform vec4 kerbSkin[${COUNT}];
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      ` +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `int id = region(spot.z); if (id == 0 || id == 11) discard;
          vec4 k = kerbSkin[id]; vec3 out3 = normalize(hill), shine = vec3(0.); float gloss = .85, metal = 0., n = fbm(vec2(spot.z * .2, arc * .5)); float high = smoothstep(-.3, .6, spot.y);
          // Bark runs along a log, everything else lies as it fell.
          bool wood = id == 1 || id == 5; vec2 uv = (wood ? vec2(arc, spot.z) : vec2(spot.z, -arc)) / k.y;
          vec3 tone = wood ? lay(uv, int(k.x), 1., wrap, vec3(0., 0., -1.)) : lay(uv, int(k.x), 1., vec3(0., 0., 1.), wrap);
          tone *= .8 + .45 * n;
          if (id == 1) tone = mix(tone, texture(coat, vec3(spot.xz / 4., ${layer('moss')}.)).rgb, smoothstep(.55, .8, out3.y * .6 + n * .7));
          if (id == 2) tone *= 1.25; if (id == 3) gloss = .7; if (id == 5) { gloss = .35; tone *= .7; }
          if (id == 4) { float hot = smoothstep(.62, .36, pit) * smoothstep(1.5, -.2, spot.y); shine = railA[4] * hot * 2.4 * (.8 + .3 * sin(time * 1.6 + n * 12.)); }
          if (id == 6) { tone = mix(vec3(.5, .64, .96), vec3(.95, .93, .96), high); shine = vec3(.05, .06, .1) + vec3(.16, .07, .02) * max(0., out3.y); gloss = 1.; bump *= .45; }
          if (fever > 0.) { vec3 dance = wheel((spot.z + along) * .02 + time * .8); tone = mix(tone, dance, fever * .8); shine += dance * fever * .4; }
          if (id >= 7 && id < 10) { float strip = smoothstep(.5, .62, out3.y) * smoothstep(.2, .3, .5 - abs(fract(spot.z / 9.) - .5) + .18); metal = .6; gloss = .35; tone *= .8; shine = railA[id] * railGlow[id] * strip; }
          if (id == 10) { vec3 edge = spot.x > 0. ? railA[id] : vec3(.85, .025, .78); tone = edge * .19; shine = edge * (.15 + .84 * high); gloss = .26; metal = .4; }
          
          diffuseColor.rgb = tone * mix(1., pit, .85);`,
        )
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gloss;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metal;')
        .replace(
          '#include <normal_fragment_maps>',
          'normal = normalize((viewMatrix * vec4(out3 + bump * .9, 0.)).xyz);',
        )
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += shine;')
  }
  trim.customProgramCacheKey = () => 'rail'
  follow(trim)
  const rails = [1, -1].map((s) => {
    const m = new T.Mesh(beam, trim)
    m.scale.x = s
    m.position.x = s * (HALF + 0.45)
    m.frustumCulled = false
    m.receiveShadow = true
    root.add(m)
    return m
  })

  // --- Planets ---------------------------------------------------------------
  // The Earth drops away below as you climb, then the Moon swings past.
  const globe = (code, glow) =>
    new T.Mesh(
      new T.SphereGeometry(1, low ? 48 : 96, low ? 32 : 64),
      new T.ShaderMaterial({
        uniforms: { ...look, shown: { value: 0 } },
        transparent: true,
        vertexShader: `varying vec3 n, v, at; varying mat3 turn; void main() { at = position; turn = mat3(modelMatrix) / length(modelMatrix[0].xyz); n = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); v = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: `varying vec3 n, v, at; varying mat3 turn; uniform vec3 sunAt; uniform float time, shown;
          ${noise}
          float ball(vec3 p) { vec3 w = pow(abs(normalize(p)), vec3(4.)); w /= w.x + w.y + w.z; return fbm(p.yz + 3.) * w.x + fbm(p.zx + 11.) * w.y + fbm(p.xy + 23.) * w.z; }
          void main() { vec3 s = normalize(at);  float day = smoothstep(-.12, .45, dot(normalize(n), sunAt)); vec3 c; float rim = pow(1. - max(0., dot(normalize(n), normalize(v))), 3.);
            ${code}
            c += ${glow} * rim * (.25 + day);
            gl_FragColor = vec4(c, shown);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      }),
    )
  const home = globe(
    `float land = smoothstep(.5, .55, ball(s * 1.9)); float high = ball(s * 7.); vec3 sea = mix(vec3(.01, .07, .25), vec3(.02, .24, .5), ball(s * 5.));
     vec3 soil = mix(vec3(.08, .24, .05), vec3(.45, .34, .16), smoothstep(.4, .62, high)); soil = mix(soil, vec3(.92), smoothstep(.8, .92, abs(s.y)));
     c = mix(sea, soil, land); float cloud = smoothstep(.5, .7, ball(s * 3.4 + vec3(time * .004, 0., 0.) + ball(s * 8.) * .5)); c = mix(c, vec3(.96), cloud * .9);
     vec3 lights = vec3(1., .7, .3) * land * smoothstep(.6, .72, ball(s * 46.)) * 1.3; c = c * (day * 1.5 + .015) + lights * (1. - day) * (1. - cloud);`,
    'vec3(.25, .6, 1.5)',
  )
  const moon = globe(
    `float bowl = 0., bright = 0.; vec3 tip = vec3(0.);
     for (int o = 0; o < 4; o++) {
       float size = 2.2 * pow(2.1, float(o)); vec3 q = s * size + float(o) * 7.3, i = floor(q);
       for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
         vec3 g = i + vec3(x, y, z); vec3 h = vec3(hash(g.xy + g.z * 3.1), hash(g.yz + g.x * 5.7), hash(g.zx + g.y * 2.3)); if (h.x > .62) continue;
         vec3 to = q - g - h.yzx * .7 - .15; float r = .22 + .3 * h.z, d = length(to) / r; if (d > 1.5) continue;
         float wall = smoothstep(.55, .95, d) * smoothstep(1.45, 1., d); tip += to / (r * d + .01) * (smoothstep(.45, .85, d) * smoothstep(1., .85, d) - .7 * smoothstep(.95, 1.1, d) * smoothstep(1.45, 1.1, d)) * (-.75 + .1 * float(o));
         bowl += (1. - smoothstep(.6, 1., d)) * .16; bright += wall * .1; } }
     vec3 m = normalize(normalize(n) + turn * tip); day = smoothstep(-.05, .8, dot(m, sunAt)) * smoothstep(-.2, .2, dot(normalize(n), sunAt));
     float sea = smoothstep(.42, .6, ball(s * 1.3 + 4.)); c = vec3(.62, .6, .58) * (.62 + .55 * ball(s * 6.)) * mix(1., .62, sea) * (1. + bright - bowl) * (day * 1.9 + .015);`,
    'vec3(.02)',
  )
  for (const g of [home, moon]) {
    g.frustumCulled = false
    g.visible = false
    root.add(g)
  }

  const scenery = createScenery(root, settings, stage)
  const weather = createWeather(root, settings)
  const vents = createVents(root, settings, borders, look.time)
  const clouds = createClouds(root, settings)
  // --- Reflections -------------------------------------------------------------
  const pmrem = new T.PMREMGenerator(gpu)
  const rooms = LOOKS.map((land) => {
    const {
      sky: [a, b, c],
      light,
      power,
    } = daylight[land.id] ?? land
    const room = new T.Scene()
    const ball = new T.Mesh(
      new T.SphereGeometry(40, 24, 16),
      new T.ShaderMaterial({
        side: T.BackSide,
        uniforms: {
          a: { value: new T.Color(a) },
          b: { value: new T.Color(b) },
          c: { value: new T.Color(c) },
        },
        vertexShader: `varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: `varying float h; uniform vec3 a, b, c; void main() { gl_FragColor = vec4(mix(c * .8, mix(b, a, smoothstep(.2, 1., h)), smoothstep(-.08, .3, h)), 1.); }`,
      }),
    )
    const lamp = new T.Mesh(
      new T.PlaneGeometry(18, 12),
      new T.MeshBasicMaterial({
        color: new T.Color(light).multiplyScalar(power * 2.4),
        side: T.DoubleSide,
      }),
    )
    lamp.position.set(-16, 22, -14)
    lamp.lookAt(0, 0, 0)
    room.add(ball, lamp)
    const target = pmrem.fromScene(room, 0.03, 0.1, 100)
    for (const m of [ball, lamp]) {
      m.geometry.dispose()
      m.material.dispose()
    }
    return target
  })
  pmrem.dispose()

  const from = new T.Color(),
    to = new T.Color(),
    glow = new T.Color()
  const direction = new T.Vector3()
  function update(frame) {
    const { run, clock, camera } = frame
    const time = (look.time.value = settings.reduced ? 0 : clock)
    const rate = run.rate
    const warp = roadOffset(run)
    if (rate !== track.rate || warp !== track.warp) {
      for (let i = 0; i < COUNT; i++)
        borders[i] = project(((effort(i) - warp) * SPAN) / rate, rate, warp)
      track.rate = rate
      track.warp = warp
    }
    const z = project(run.z, rate, warp)
    const depth = depthAt(run.z, rate, warp)
    const i = landAt(depth),
      next = min(END, i + 1)
    track.z = z
    track.land = i
    // Ease in distant skies and turns over a longer stretch at high speeds.
    const reach = i >= 6 ? 220 : i >= 2 ? 120 : 90
    const t = smoothstep(z, borders[next] - reach, borders[next])
    const a = moods[i],
      b = moods[next]
    const mix = (x, y, out) => out.copy(from.setHex(x)).lerp(to.setHex(y), t)
    const num = (key) => lerp(a[key] ?? 0, b[key] ?? 0, t)
    look.along.value = z
    look.aperture.value = Math.tan(T.MathUtils.degToRad(camera.fov) * 0.5)
    look.aspect.value = camera.aspect
    look.depth.value = depth
    look.surge.value = frame.surge ?? 0
    look.fever.value = frame.fever ?? 0
    // Above two hundred metres a second the small centre marks would
    // strobe. Keep the broad, widely spaced edge strips as the speed cue.
    look.chevrons.value = settings.reduced ? 0 : 1 - smoothstep(run.speed, 130, 220)
    // The last three hits, each a wave that fades in under a second.
    let wave = 0
    if (!settings.reduced)
      for (let n = run.events.length - 1; n >= 0 && wave < 3; n--) {
        const e = run.events[n]
        const age = (run.time - e.time) / 0.85
        if (age > 1) break
        const color = e.type === 'hoop' ? a.hoops[0] : WAVES[e.type]
        if (color === undefined || (e.type === 'bounce' && !e.extra)) continue
        look.waves.value[wave].set(e.x, -project(e.z, rate, warp), age, e.type === 'hoop' ? 0.7 : 1)
        look.waveColor.value[wave++].setHex(color)
      }
    for (; wave < 3; wave++) look.waves.value[wave].w = 0
    mix(a.hoops[0], b.hoops[0], look.accent.value)
    mix(a.sky[0], b.sky[0], look.top.value)
    mix(a.sky[1], b.sky[1], look.middle.value)
    mix(a.sky[2], b.sky[2], look.horizon.value)
    look.ash.value = num('ash')
    look.day.value = num('day')
    mix(a.sun, b.sun, look.sunColor.value)
    for (const key of ['clouds', 'stars', 'aurora', 'nebula', 'fold', 'hole']) look[key].value = num(key)
    // One distant flash behind the cloud bank every five seconds.
    const beat = time % 5
    const storm = (look.storm.value = num('bolts'))
    const strike = storm * 0.52 * smoothstep(beat, 0, 0.12) * (1 - smoothstep(beat, 0.12, 0.64))
    look.flash.value = strike
    scene.fog.color.copy(look.horizon.value)
    scene.fog.near = lerp(a.fog[0], b.fog[0], t)
    scene.fog.far = lerp(a.fog[1], b.fog[1], t)
    scene.background = scene.fog.color
    scene.environment = stage.reflections(rooms[i], rooms[next], t)
    scene.environmentIntensity = num('fill') + strike * 0.8
    mix(a.light, b.light, glow)
    // Raking light throws long shadows from the left bank. Move the key
    // behind the rider as the haze closes in over the storm.
    const day = look.day.value
    direction.set(-0.72, 0.85 - day * 0.26, 0.5 - day * 0.83).normalize()
    look.sunAt.value
      .set(-0.72 + day * 0.24, 0.42 - day * 0.16 - 0.16 * look.ash.value, -0.62 - day * 0.23)
      .normalize()
    if (look.fever.value > 0.01) glow.lerp(to.setHSL((time * 0.4) % 1, 1, 0.62), 0.6 * look.fever.value)
    stage.light(z, direction, glow, num('power') + strike * 3, num('canopy'))

    // Swoop harder the deeper you go, and roll right over in the 4th dimension.
    const calm = settings.reduced ? 0.25 : 1
    const wild = num('wild') * calm * smoothstep(z, 10, 190)
    // Vary the bend with pilot time between hoops. At top speed the road
    // covers many more metres per input and should still be easy to follow.
    const p = run.z
    // The camera stays level with the rider. Use the slope of a single
    // smoothstep turn over the entire fourth land for the road ahead.
    const u = depth - i
    const turn =
      !settings.reduced && a.twist ? (2 * Math.PI * 6 * u * (1 - u)) / (borders[next] - borders[i]) : 0
    bend.curve.value.set(
      0.00072 * wild * (sin(p / 97) + 0.6 * sin(p / 41 + 1)),
      0.00052 * wild * (sin(p / 73 + 2) + 0.55 * sin(p / 33)) - 0.00012,
      turn + 0.0006 * wild * sin(p / 83),
    )
    bend.from.value = -z

    ground.visible = !(a.bare && b.bare)
    ground.position.z = -z
    const step = floor(z / 9) * 9
    slab.position.z = -step - LENGTH / 2 + 50
    for (const r of rails) r.position.z = -step
    markHoops(run.objects)

    // Planet positions depend only on depth, so they line up every run.
    const show = (g, amount) => {
      g.visible = amount > 0.01
      g.material.uniforms.shown.value = amount
    }
    const climb = depth - 6.55
    show(home, smoothstep(climb, 0, 0.5) * (1 - smoothstep(depth, 8.6, 9)))
    if (home.visible) {
      const away = smoothstep(climb, 0, 2.4)
      home.scale.setScalar(lerp(2250, 760, away))
      home.position.set(
        camera.position.x - lerp(500, 1500, away),
        camera.position.y - lerp(1900, 900, away),
        camera.position.z - lerp(2300, 2700, away),
      )
      home.rotation.set(0.5, time * 0.008 + 1.2, 0.2)
    }
    const pass = depth - 7.15
    show(moon, smoothstep(pass, 0, 0.25) * (1 - smoothstep(pass, 1, 1.25)))
    if (moon.visible) {
      moon.scale.setScalar(150)
      moon.position.set(
        camera.position.x + 330 + pass * 130,
        camera.position.y + 120,
        camera.position.z - 900 + pass * 760,
      )
      moon.rotation.y = time * 0.01
    }
    scenery.update(frame, track)
    vents(z)
    weather.update(frame, i, next, t)
    clouds.update(frame, track, scene.fog, look.flash.value)
  }
  return {
    update,
    settled: scenery.settled,
    dispose() {
      root.removeFromParent()
      scenery.dispose()
      surfaces.dispose()
      clouds.dispose()
      horizon.dispose()
      photon.dispose()
      streams.dispose()
      magma.dispose()
      feet.dispose()
      for (const r of rooms) r.dispose()
      root.traverse((o) => {
        o.geometry?.dispose()
        o.material?.dispose?.()
      })
    },
  }
}
