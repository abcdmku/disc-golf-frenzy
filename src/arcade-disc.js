import * as T from 'three'
import { POWERS } from './arcade-powers.js'
import { createFlair } from './arcade-flair.js'
// Every disc is the same well-made golf disc. Rarity changes what it's made
// of, never its shape, so the collection reads as one family.
export const RADIUS = 0.78
const { PI } = Math

export function body(low) {
  // Half a cross-section, from the middle of the flight plate, over the
  // shoulder and nose, and back under the hollow rim.
  const points = [
    [0, 0.104],
    [0.34, 0.1],
    [0.6, 0.087],
    [0.74, 0.068],
    [0.765, 0.078],
    [0.8, 0.079],
    [0.83, 0.058],
    [0.9, 0.034],
    [0.965, -0.004],
    [0.998, -0.05],
    [0.994, -0.088],
    [0.955, -0.132],
    [0.89, -0.158],
    [0.83, -0.16],
    [0.795, -0.14],
    [0.783, -0.08],
    [0.77, -0.01],
    [0.7, 0.022],
    [0.45, 0.046],
    [0, 0.052],
  ].map(([r, y]) => new T.Vector2(r, y))
  const section = new T.SplineCurve(points).getPoints(low ? 40 : 110)
  section[0].x = section.at(-1).x = 0
  const g = new T.LatheGeometry(section.reverse(), low ? 64 : 160)
  g.scale(RADIUS, RADIUS, RADIUS)
  return g
}

const noise = `
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * value(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
  // Distance to the nearest crack between random plates.
  float cracks(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y);
      vec2 o = vec2(hash(i + g), hash(i + g + 19.7)); float d = length(g + o - f);
      if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
  vec3 rainbow(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
  float ring(float r, float at, float w) { float e = fwidth(r) * .75; return 1. - smoothstep(w - e, w + e, abs(r - at)); }
`

// Each finish sets paint, rough, metal and light (emission) at one point.
// p is the position on the disc with the rim at 1, r its distance from the
// middle, a its angle, and look the view direction across the plate.
const finishes = {
  basic: {
    code: `paint = vec3(.9, .91, .9); rough = .42;
      paint = mix(paint, vec3(.03, .19, .62), max(ring(r, .5, .016), ring(r, .545, .005)));`,
  },
  swirl: {
    code: `vec2 w = p * 1.7 + 1.5 * vec2(fbm(p * 1.6 + 3.), fbm(p * 1.6 + 9.));
      float n = smoothstep(.36, .64, fbm(w * 1.5 + .35 * vec2(a, r * 4.)));
      paint = mix(vec3(.93, .9, .82), vec3(.86, .16, .03), n); rough = .36;`,
  },
  dye: {
    code: `float twist = a / 6.28318 * 3. + r * 1.7 + .34 * fbm(p * 3.4);
      vec3 dyed = rainbow(twist);
      paint = mix(vec3(.9), dyed * dyed * .95, .86 - .5 * smoothstep(.55, .8, fbm(p * 6. + 4.))); rough = .44;`,
  },
  glow: {
    physical: { clearcoat: 0.5 },
    code: `float milk = .7 + .5 * fbm(p * 2.5);
      paint = mix(vec3(.16, .62, .3), vec3(.5, .9, .5), smoothstep(.1, .75, r)); rough = .4;
      float stamp = max(ring(r, .36, .05), max(ring(r, .54, .025), ring(r, .66, .012)));
      paint *= 1. - .55 * stamp;
      light = vec3(.07, .9, .3) * (.1 + .8 * smoothstep(.6, 1., r) + .75 * stamp) * milk;`,
  },
  carbon: {
    physical: { clearcoat: 1, clearcoatRoughness: 0.05 },
    code: `vec2 q = p * 15.; vec2 c = floor(q), f = fract(q);
      float over = step(mod(c.x + c.y, 4.), 1.5);
      float fold = over > .5 ? f.x : f.y;
      float sheen = pow(.5 + .5 * cos((fold - .5) * 3.1 + (over > .5 ? look.x : look.y) * 2.6), 2.);
      paint = vec3(.012) + vec3(.1, .105, .115) * sheen; rough = .42; metal = .35;
      float trim = ring(r, .79, .012); paint = mix(paint, vec3(.9, .16, .02), trim);`,
  },
  ice: {
    physical: {
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      transparent: true,
      opacity: 0.66,
      side: T.FrontSide,
    },
    code: `float deep = fbm(p * 2.2 + .5 * look);
      float line = 1. - smoothstep(0., .05, cracks(p * 2.6 + .12 * look + deep * .5));
      paint = mix(vec3(.16, .5, .68), vec3(.78, .94, 1.), smoothstep(.3, .8, deep) * .7 + line * .5);
      rough = .12; light = vec3(.25, .6, .8) * (line * .35 + .1 * smoothstep(.8, 1., r));`,
  },
  chrome: {
    code: `paint = vec3(.93, .95, .97); rough = .045; metal = 1.;
      float cut = max(ring(r, .8, .004), ring(r, .3, .003)); paint *= 1. - .6 * cut;`,
  },
  holo: {
    physical: { clearcoat: 1, clearcoatRoughness: 0.08 },
    code: `float fan = r * 1.5 + dot(look, p) * 2.4 + look.x * .8 + .04 * sin(a * 9.);
      vec3 band = rainbow(fan); paint = mix(vec3(.72), band, .78); rough = .17; metal = 1.;
      light = band * band * .1;`,
  },
  gold: {
    code: `paint = vec3(1., .66, .17); metal = 1.; light = vec3(.17, .075, .0);
      rough = .15 + .12 * value(vec2(r * 230., a * 1.5));
      float cut = max(max(ring(r, .5, .004), ring(r, .545, .009)), max(ring(r, .59, .004), ring(r, .81, .005)));
      paint *= 1. - .62 * cut; rough += .3 * cut;`,
  },
  magma: {
    code: `vec2 q = p * 3.1 + .5 * vec2(fbm(p * 3.), fbm(p * 3. + 7.));
      float gap = cracks(q); float heat = fbm(p * 2.2 - vec2(0., time * .13));
      float gem = 1. - smoothstep(.0, .055 + .09 * heat, gap);
      float halo = 1. - smoothstep(.0, .3, gap);
      paint = vec3(.045, .037, .034) * (.6 + fbm(p * 14.)); rough = .88;
      light = vec3(1., .17, .012) * halo * halo * (.35 + 1.5 * heat) + vec3(3.4, 1.2, .2) * gem * (.35 + 1.5 * heat);`,
  },
  galaxy: {
    physical: { clearcoat: 1, clearcoatRoughness: 0.04 },
    code: `float arms = .5 + .5 * sin(a * 2. - 9. * sqrt(r) + 2.4 * fbm(p * 3.) + time * .12);
      vec2 d = p + look * .12;
      float gas = fbm(d * 2.6 + .4 * arms) ;
      paint = vec3(.004, .005, .02); rough = .3;
      light = mix(vec3(.07, .03, .34), vec3(.62, .08, .55), gas) * (.25 + 1.1 * arms * gas) * smoothstep(1.05, .1, r);
      light += vec3(1.5, 1.15, .9) * exp(-r * r * 34.) ;
      for (float k = 1.; k < 4.; k++) { vec2 s = (p + look * .09 * k) * (11. + 9. * k); vec2 c = floor(s);
        float h = hash(c + k * 7.); float dist = length(fract(s) - .5 - .3 * (vec2(hash(c + 3.), hash(c + 8.)) - .5));
        light += vec3(.9, .95, 1.2) * step(.87, h) * smoothstep(.16, .0, dist) * (.9 + .7 * sin(time * 2. + h * 60.)); }`,
  },
  // Bought with gems.
  neon: {
    physical: { clearcoat: 1, clearcoatRoughness: 0.05 },
    code: `vec2 q = p * 5.5; vec2 e = abs(fract(q) - .5); vec2 w = fwidth(q) * 1.2;
      float wire = max(smoothstep(.44 - w.x, .47, e.x), smoothstep(.44 - w.y, .47, e.y));
      float pulse = smoothstep(.22, .0, abs(fract(r * 1.6 - time * .5) - .5));
      float cell = step(.72, hash(floor(q) + floor(time * 1.5)));
      paint = vec3(.01, .015, .04); rough = .25;
      light = mix(vec3(.05, .9, 1.), vec3(1., .1, .75), smoothstep(-.7, .7, p.x)) * (wire * (.5 + 1.8 * pulse) + cell * .4 * (1. - wire)) + vec3(.1, 1., 1.) * ring(r, .93, .02) * 2.;`,
  },
  lava: {
    physical: { clearcoat: 1, clearcoatRoughness: 0.03 },
    code: `float m = 0.; for (float k = 0.; k < 7.; k++) { vec2 c = .62 * vec2(sin(time * (.25 + .05 * k) + k * 2.1), cos(time * (.19 + .04 * k) + k * 1.7)); m += (.016 + .008 * sin(k * 3.)) / max(.002, dot(p + look * .1 - c, p + look * .1 - c)); }
      float blob = smoothstep(.45, .62, m);
      paint = vec3(.05, .01, .09); rough = .2;
      light = mix(vec3(.3, .02, .28), mix(vec3(1.6, .25, .05), vec3(2., 1.1, .25), smoothstep(.6, 1.7, m)), blob) * (.75 + .25 * smoothstep(1., .3, r));`,
  },
  clock: {
    physical: { clearcoat: 1, clearcoatRoughness: 0.02 },
    code: `paint = vec3(.05, .035, .025); rough = .5; vec2 q = p + look * .06;
      for (float k = 0.; k < 5.; k++) { float an = k * 1.2566; vec2 c = k < 1. ? vec2(0.) : .5 * vec2(cos(an), sin(an)); float R = k < 1. ? .34 : .24 + .04 * sin(k * 7.);
        vec2 g = q - c; float t = atan(g.y, g.x) + time * (mod(k, 2.) < 1. ? 1. : -1.) * .34 / R; float teeth = R + .028 * smoothstep(-.3, .3, sin(t * floor(R * 50.)));
        float l = length(g); float e = fwidth(l) * 1.2; float hit = 1. - smoothstep(teeth - e, teeth + e, l); float hole = smoothstep(R * .36, R * .4, abs(l - R * .52) + R * .28 * step(.55, abs(sin(t * 2.5))));
        float gear = hit * max(hole, smoothstep(R * .22, R * .2, l)); vec3 brass = mix(vec3(1., .66, .25), vec3(.95, .5, .36), mod(k, 2.));
        paint = mix(paint, brass * (.75 + .3 * sin(t * 2. + l * 30.)), gear); metal = mix(metal, 1., gear); rough = mix(rough, .28, gear); }
      float frame = smoothstep(.8, .815, r); paint = mix(paint, vec3(1., .72, .3), frame); metal = mix(metal, 1., frame); rough = mix(rough, .2, frame);`,
  },
  glass: {
    physical: { clearcoat: 1, clearcoatRoughness: 0.04 },
    code: `float n = 12.; float wedge = a / 6.28318 * n; float tier = floor(r * 4.2 + .25 * sin(a * 6.)); vec2 cell = vec2(floor(wedge + tier * .5), tier);
      float side = min(fract(wedge + tier * .5), 1. - fract(wedge + tier * .5)) * r * 6.28318 / n; float up = fract(r * 4.2 + .25 * sin(a * 6.)); up = min(up, 1. - up) / 4.2;
      float lead = smoothstep(.022, .012, min(side, up)); vec3 pane = rainbow(hash(cell) * .9 + .55);
      paint = mix(pane * pane * .5, vec3(.03), lead); rough = mix(.1, .6, lead); metal = lead * .6;
      light = pane * pane * (1. - lead) * (.55 + .35 * sin(time * 1.6 + hash(cell + 4.) * 30.) + .4 * smoothstep(.0, .05, min(side, up)));`,
  },
  glitch: {
    code: `float beat = floor(time * 9.); float slab = floor(p.y * 9.); float jump = step(.72, hash(vec2(slab, beat))) * (hash(vec2(beat, slab + 3.)) - .5) * .7;
      vec2 q = p + vec2(jump, 0.); vec2 block = floor(q * 9.); float h = hash(block + floor(time * 3.) * step(.8, hash(block)));
      vec3 test = h < .2 ? vec3(0., 1., .35) : h < .36 ? vec3(1., 0., .8) : h < .5 ? vec3(0., .85, 1.) : vec3(.02, .03, .03);
      float chk = mod(block.x + block.y, 2.); paint = mix(vec3(.02), vec3(.1), chk); rough = .5;
      light = test * (h < .5 ? .95 : .25) * (.75 + .25 * sin(p.y * 190.)) + vec3(.9, 1., 1.) * step(.985, hash(vec2(slab, beat + 9.))) ;`,
  },
  eye: {
    physical: { clearcoat: 1, clearcoatRoughness: 0.02 },
    code: `vec2 g = p - clamp(look * .55, -.28, .28) - .05 * vec2(sin(time * .9), cos(time * .7)); float l = length(g), t = atan(g.y, g.x);
      float lid = abs(p.y) / max(.02, (.78 - .74 * pow(abs(sin(time * .37 + .6)), 60.)) * sqrt(max(0., 1. - p.x * p.x * 1.06)));
      float iris = smoothstep(.42, .4, l); float fib = fbm(vec2(t * 7., l * 5.)); float slit = smoothstep(.05, .035, abs(g.x) / max(.05, 1. - abs(g.y) * 2.9)) * step(abs(g.y), .34);
      vec3 white = vec3(.86, .82, .88) - vec3(.1, .5, .45) * smoothstep(.62, .75, fbm(vec2(t * 3., r * 9.))) * smoothstep(.4, .9, r);
      vec3 ring2 = mix(vec3(.35, .05, .9), vec3(1., .45, .95), fib) * (.5 + 1.2 * smoothstep(.1, .38, l));
      paint = mix(white, vec3(.05, .0, .1), iris); light = ring2 * iris * (1. - slit) * 1.1; paint *= 1. - slit * iris; rough = .12;
      float shut = smoothstep(.97, 1.03, lid); paint = mix(paint, vec3(.13, .03, .2) * (.7 + .5 * fbm(p * 9.)), shut); light *= 1. - shut; rough = mix(rough, .5, shut);`,
  },
  eclipse: {
    code: `float fire = fbm(vec2(a * 2.2 + time * .25, r * 5.5 - time * .9)) * fbm(vec2(a * 5. - time * .2, r * 9. - time * 1.3)) * 2.;
      float seam = smoothstep(.62, .74, r);
      paint = vec3(.002); rough = .7;
      light = mix(vec3(2.6, .55, .08), vec3(1.1, .16, .85), smoothstep(.75, 1., r)) * seam * (.15 + 2.1 * fire);
      light += vec3(4.2, 2.7, 1.5) * ring(r, .735, .007 + .007 * fire);`,
  },
}

// Returns a mesh wearing one finish. Shared by the game and the shop pictures.
export function makeThrowable(id, { low = false } = {}) {
  const { code, physical } = finishes[id] ?? finishes.basic
  const time = { value: 0 }
  const Kind = physical && !low ? T.MeshPhysicalMaterial : T.MeshStandardMaterial
  const { clearcoat, clearcoatRoughness, ...plain } = physical ?? {}
  const material = new Kind(low ? plain : (physical ?? {}))
  material.onBeforeCompile = (shader) => {
    shader.uniforms.time = time
    shader.vertexShader =
      'varying vec3 mold, across;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        mold = position / ${RADIUS.toFixed(3)};
        across = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz - position;`,
      )
    shader.fragmentShader =
      `varying vec3 mold, across;
      uniform float time;
      ${noise}
      ` +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `vec2 p = mold.xz; float r = length(p), a = atan(p.y, p.x + 1e-5);
          vec2 look = normalize(across).xz;
          vec3 paint = vec3(.8), light = vec3(0.); float rough = .5, metal = 0.;
          ${code}
          // Hollow underside and a fine parting line around the nose.
          float under = smoothstep(.0, -.06, mold.y) * (1. - smoothstep(.76, .83, r));
          paint *= 1. - .55 * under; light *= 1. - .7 * under;
          paint *= 1. - .25 * (1. - smoothstep(.0, .006, abs(mold.y + .05))) * step(.9, r);
          diffuseColor.rgb = paint;`,
        )
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = rough;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metal;')
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += light;')
  }
  material.customProgramCacheKey = () => id + low
  const mesh = new T.Mesh(body(low), material)
  mesh.castShadow = mesh.receiveShadow = true
  return { mesh, time }
}

const colors = Object.fromEntries(POWERS.map((p) => [p.id, new T.Color(p.color)]))

// The disc in play. Nothing is bolted on: each attached power-up is one
// coloured arc of light under the rim, and Wingmen are two small copies.
export function createRider(scene, settings) {
  const flair = createFlair(scene, settings)
  const low = settings.quality === 'low'
  const model = new T.Group()
  scene.add(model)
  const spinning = new T.Group()
  model.add(spinning)
  const lights = Array.from({ length: 3 }, (_, i) => {
    const arc = new T.Mesh(
      new T.TorusGeometry(RADIUS * 0.985, 0.0135, low ? 5 : 8, low ? 16 : 40, (2 * PI) / 3 - 0.34),
      new T.MeshBasicMaterial(),
    )
    arc.rotation.set(PI / 2, 0, (i * 2 * PI) / 3 + 0.17 - PI / 2)
    arc.position.y = -0.118
    model.add(arc)
    return arc
  })
  const pair = [-1, 1].map((side) => {
    const g = new T.Group()
    g.userData.side = side
    scene.add(g)
    return g
  })
  let worn, disc, pairRun
  let spin = 0
  const lag = [new T.Vector3(), new T.Vector3()]
  function wear(id) {
    if (worn === id) return
    worn = id
    if (disc) {
      spinning.clear()
      for (const g of pair) g.clear()
      disc.mesh.geometry.dispose()
      disc.mesh.material.dispose()
    }
    disc = makeThrowable(id, { low })
    spinning.add(disc.mesh)
    for (const g of pair) {
      const mini = new T.Mesh(disc.mesh.geometry, disc.mesh.material)
      mini.scale.setScalar(0.4)
      mini.castShadow = true
      g.add(mini)
    }
  }
  function update(frame) {
    const { run, skin, phase, clock, dt } = frame
    wear(skin)
    const still = settings.reduced
    disc.time.value = still ? 4 : clock
    const flying = phase === 'flight' && !run.done
    // Limit the spin so markings stay legible at interstellar speeds.
    if (flying && !still) spin -= dt * (9 + Math.min(92, run.speed) * 0.16)
    spinning.rotation.y = spin
    const attached = Object.keys(run.powers ?? {})
    lights.forEach((arc, i) => {
      const id = attached[i]
      arc.visible = !!id
      if (!id) return
      const left = run.uses[id]
      const busy = (id === 'rockets' && run.rocket > 0) || (id === 'warp' && (run.gate || run.warp))
      // Spent parts go dark. Working ones flare.
      arc.material.color.copy(colors[id]).multiplyScalar(left === 0 && !busy ? 0.16 : busy ? 4 : 1.7)
    })
    const level = run.powers?.wingmen ?? 0
    pair.forEach((g, i) => {
      g.visible = level > 0 && phase === 'flight'
      if (!g.visible) return
      const { side } = g.userData
      const reach = 1.25 + 0.28 * level
      const goal = lag[i]
      const x = model.position.x + side * reach,
        y = model.position.y + 0.1 + (still ? 0 : 0.08 * Math.sin(clock * 3 + i * 2))
      // In late lands the disc can cross tens of metres in a single frame.
      // Reset only when the Wingmen join a new throw.
      if (pairRun !== run) goal.set(x, y, model.position.z)
      const ease = 1 - Math.exp(-11 * dt)
      goal.x += (x - goal.x) * ease
      goal.y += (y - goal.y) * ease
      goal.z = model.position.z + 0.5
      g.position.copy(goal)
      g.rotation.set(model.rotation.x, -spin * side, model.rotation.z * 1.3)
    })
    pairRun = level && phase === 'flight' ? run : null
  }
  return {
    model,
    update,
    // After the renderer has placed the disc for this frame.
    follow: (frame) => flair.update(frame, model, disc.mesh),
    dispose() {
      flair.dispose()
      disc?.mesh.geometry.dispose()
      disc?.mesh.material.dispose()
      for (const l of lights) {
        l.geometry.dispose()
        l.material.dispose()
      }
      for (const g of pair) g.removeFromParent()
      model.removeFromParent()
    },
  }
}
