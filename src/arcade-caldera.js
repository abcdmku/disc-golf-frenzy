import * as T from 'three'
import { bend, bendGLSL } from './arcade-bend.js'

// Same meanders, cuts and vent sites as Fire Mountain in Studio. The web
// renderer travels towards -Z. Distances along a channel are positive.
export function centre(side, d) {
  const p = side < 0 ? 0 : 3.1
  return 32 + 5 * Math.sin(d * 0.036 + p) + 2 * Math.sin(d * 0.081 + 2 * p)
}
function width(side, d) {
  const p = side < 0 ? 0 : 3.1
  const span =
    5.2 +
    4.8 * Math.sin(d * 0.026 + p) +
    1.7 * Math.sin(d * 0.068 + p) +
    1.5 * Math.sin(d * 0.012 + p * 0.6)
  return Math.min(centre(side, d) - 19, span)
}
export function shore(x, d) {
  return Math.abs(Math.abs(x) - centre(x, d)) - width(x, d)
}

export const river = `
  float channel(float x, float d) {
    float p = x < 0. ? 0. : 3.1;
    float c = 32. + 5.*sin(d*.036+p) + 2.*sin(d*.081+2.*p);
    float w = 5.2 + 4.8*sin(d*.026+p) + 1.7*sin(d*.068+p) + 1.5*sin(d*.012+p*.6);
    return abs(abs(x)-c) - min(c-19.,w);
  }
`

// The same cooled plates as the Roblox current. The pale core moves
// faster than the cooler crust. The banks pick up orange reflected light.
export const molten = `
  float bank = channel(p.x,-p.y) + 4.*(n-.5);
  float bed = (1.-smoothstep(-1.4,1.2,bank)) * smoothstep(15.,18.,abs(p.x));
  float crack = cracks(p*.093 + .75*n) + (pit-.75)*.22;
  float fire = 1.-smoothstep(.025,.14,crack);
  float rim = exp(-max(0.,bank)*.18);
  float warmth = 1.-smoothstep(0.,15.,spot.y);
  shine = (vec3(.68,.076,.011)*rim + c3*fire*(.2 + .4*wide)) * warmth;
  tone *= .68 + .54*n;
  if (bed > .001) {
    float t = time * (p.x<0. ? .09 : .14);
    vec2 at = vec2(-p.y/37.-t, p.x/22.+.12*wide);
    vec3 crust = texture(magma, at + .014*n).rgb;
    vec3 hot = texture(magma, at*vec2(.64,.72)-vec2(t*.34,.04*n)).rgb;
    vec3 current = crust*(1.55+.56*hot.g) + hot*hot*.58;
    shine = mix(shine,current,bed);
    tone *= 1.-.88*bed;
    bump *= 1.-.9*bed;
    gloss = mix(gloss,.42,bed);
  }
`

// One draw for all spatter. A jet breaks into individual ballistic drops
// which cool as they fall. No light sprites in the steering corridor.
export function createVents(root, settings, borders, time) {
  const count = settings.quality === 'low' ? 82 : 218
  const origins = [new T.Vector3(), new T.Vector3(), new T.Vector3()]
  const geom = new T.BufferGeometry()
  const points = new Float32Array(count * 3 * 3)
  for (let i = 0; i < count * 3; i++) {
    points[i * 3] = (i / count) | 0
    points[i * 3 + 1] = (i * 0.61803399) % 1
    points[i * 3 + 2] = (i * 0.75487767) % 1
  }
  geom.setAttribute('position', new T.BufferAttribute(points, 3))
  const jets = new T.Points(
    geom,
    new T.ShaderMaterial({
      uniforms: { origins: { value: origins }, time, bendCurve: bend.curve, bendFrom: bend.from },
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader: `
      ${bendGLSL}
      uniform float time;
      uniform vec3 origins[3];
      varying float age, brightness;
      void main() {
        int i = int(position.x);
        float seed = position.z, a = seed * 111.;
        float speed = (.32+.68*seed) * (i==1 ? 43. : (i==0 ? 31. : 36.));
        float life = 2.*speed/36.7;
        float f = fract(position.y + time/life);
        age = f;
        float t = f*life;
        vec3 at = origins[i] + vec3(cos(a)*(.9+t*4.), t*(speed-18.35*t), sin(a)*(.9+t*6.));
        float range = abs(at.z-bendFrom);
        brightness = (1.-smoothstep(140.,285.,range)) * (.52+.48*seed);
        vec4 view = viewMatrix * vec4(bent(at),1.);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp((1080.-760.*f)*projectionMatrix[1][1]/max(1.,-view.z),1.,92.);
      }`,
      fragmentShader: `
      varying float age, brightness;
      void main() {
        vec2 p = gl_PointCoord-.5;
        float r = dot(p,p);
        float k = exp(-r*43.)*.7 + exp(-r*154.) + .13*exp(-r*14.);
        vec3 heat = mix(vec3(1.,.72,.21),vec3(1.,.055,.004),smoothstep(.01,.55,age));
        gl_FragColor = vec4(heat, k*brightness*(1.-smoothstep(.58,1.,age)));
      }`,
    }),
  )
  jets.frustumCulled = false
  root.add(jets)
  let start, end
  return (z) => {
    jets.visible = !settings.reduced && z > borders[4] - 300 && z < borders[5]
    if (!jets.visible || (start === borders[4] && end === borders[5])) return
    start = borders[4]
    end = borders[5]
    for (const [i, site] of [-0.18, 0.49, -0.78].entries()) {
      const aim = start + Math.abs(site) * (end - start)
      // If one side has cooled over, look for an open pool on the other.
      origins[i].set(0, -2000, -aim)
      for (let j = 0; j < 26; j++) {
        const n = j % 13
        const d = aim + (n % 2 ? 1 : -1) * 8 * Math.ceil(n / 2)
        const side = j < 13 ? Math.sign(site) : -Math.sign(site)
        if (width(side, d) >= 3 && d > start + 12 && d < end - 115) {
          origins[i].set(side * centre(side, d), -1.65, -d)
          break
        }
      }
    }
  }
}
