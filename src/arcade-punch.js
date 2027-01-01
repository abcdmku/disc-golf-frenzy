import * as T from 'three'
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Candy colours. Bright light is squeezed without turning grey, then pushed
// towards its purest hue. Low quality has no final pass, so there every
// material ends with the same few lines.
const candy = `
  vec3 candy(vec3 c) {
    c *= 1.2; c = max(vec3(0.), mix(vec3(dot(c, vec3(.25, .6, .15))), c, 1.48));
    float peak = max(c.r, max(c.g, c.b)), to = peak < .72 ? peak : .72 + .28 * (1. - exp(-(peak - .72) / .6));
    c *= to / max(peak, 1e-4); return mix(c, c * c * (3. - 2. * c), .26);
  }
`
T.ShaderChunk.tonemapping_pars_fragment = T.ShaderChunk.tonemapping_pars_fragment.replace(
  'vec3 CustomToneMapping( vec3 color ) { return color; }',
  candy + 'vec3 CustomToneMapping( vec3 color ) { return candy( color * toneMappingExposure ); }',
)

// The final picture: speed stretches the edges, colours split a little at the
// rim, and hot light creeps in from both sides, all by how wild things are.
export class PunchPass extends Pass {
  constructor() {
    super()
    this.surge = this.fever = 0
    this.material = new T.ShaderMaterial({
      // It grades for itself, so three must not add the same code again.
      toneMapped: false,
      depthTest: false,
      depthWrite: false,
      uniforms: { map: { value: null }, aspect: { value: 1 }, surge: { value: 0 }, fever: { value: 0 } },
      vertexShader: 'varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `varying vec2 at; uniform sampler2D map; uniform float aspect, surge, fever; ${candy}
        float speck(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        void main() {
          vec2 middle = vec2(.5, .56), d = at - middle; float r = length(d * vec2(aspect, 1.) / max(1., aspect * .62));
          float pull = smoothstep(.3, 1.05, r) * .15 * surge; vec3 c;
          if (pull < .002) c = texture2D(map, at).rgb;
          else {
            c = vec3(0.); float jitter = speck(gl_FragCoord.xy), split = pull * .04;
            for (int i = 0; i < 9; i++) {
              vec2 q = d * (1. - (float(i) + jitter) / 9. * pull);
              c += vec3(texture2D(map, middle + q * (1. + split)).r, texture2D(map, middle + q).g, texture2D(map, middle + q * (1. - split)).b);
            }
            c /= 9.;
          }
          float rim = smoothstep(.55, 1.25, r);
          c += mix(vec3(1., .45, 0.), vec3(1., .05, .32), smoothstep(-.35, .35, d.x)) * rim * rim * .2 * surge;
          // Fever wraps the picture in a rainbow.
          vec3 party = .5 + .5 * cos(6.28318 * (atan(d.y, d.x) / 6.28318 + vec3(0., .33, .67))); c += party * smoothstep(.5, 1.15, r) * .2 * fever;
          gl_FragColor = vec4(candy(c), 1.);
          #include <colorspace_fragment>
        }`,
    })
    this.quad = new FullScreenQuad(this.material)
  }
  setSize(w, h) {
    this.material.uniforms.aspect.value = w / h
  }
  render(gpu, write, read) {
    const u = this.material.uniforms
    u.map.value = read.texture
    u.surge.value = this.surge
    u.fever.value = this.fever
    gpu.setRenderTarget(this.renderToScreen ? null : write)
    this.quad.render(gpu)
  }
  dispose() {
    this.material.dispose()
    this.quad.dispose()
  }
}
