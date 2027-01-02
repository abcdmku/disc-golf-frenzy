import * as T from 'three'
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Soft shade where surfaces meet: under rocks, between roots, inside cracks.
// Works from the depth picture alone, so it follows the bending road and
// cut-out leaves without drawing anything twice.
const vertexShader = 'varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }'
const shared = `
  varying vec2 at; uniform highp sampler2D depth; uniform vec2 range, lens;
  float away(vec2 p) { float z = textureLod(depth, p, 0.).r; return range.x * range.y / (range.y - z * (range.y - range.x)); }
  vec3 spot(vec2 p, float z) { return vec3((p * 2. - 1.) * lens * z, z); }
`
export class ShadePass extends Pass {
  constructor() {
    super()
    this.needsSwap = true
    this.camera = null
    const uniforms = {
      depth: { value: null },
      range: { value: new T.Vector2(0.1, 1000) },
      lens: { value: new T.Vector2(1, 1) },
      pixel: { value: new T.Vector2() },
      forest: { value: new T.Vector3() },
      viewToWorld: { value: new T.Matrix4() },
    }
    this.target = new T.WebGLRenderTarget(1, 1, { depthBuffer: false, type: T.HalfFloatType })
    this.find = new T.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader: `${shared} uniform vec2 pixel; uniform vec3 forest; uniform mat4 viewToWorld;
        float leaf(vec2 p) {
          p = fract(p * vec2(.1631, .1523));
          p += dot(p, p + 33.33);
          return fract(p.x * p.y);
        }
        float grove(vec2 p) {
          vec2 g = floor(p), f = smoothstep(0., 1., fract(p));
          return mix(mix(leaf(g), leaf(g+vec2(1.,0.)), f.x),
                     mix(leaf(g+vec2(0.,1.)), leaf(g+1.), f.x), f.y);
        }
        void main() {
          float z = away(at); if (z > 170.) { gl_FragColor = vec4(1., z, 0., 1.); return; }
          vec3 p = spot(at, z);
          vec2 x = vec2(pixel.x, 0.), y = vec2(0., pixel.y);
          vec3 r = spot(at + x, away(at + x)) - p, l = p - spot(at - x, away(at - x));
          vec3 u = spot(at + y, away(at + y)) - p, d = p - spot(at - y, away(at - y));
          vec3 n = normalize(cross(abs(u.z) < abs(d.z) ? u : d, abs(r.z) < abs(l.z) ? r : l));
          if (dot(n, p) > 0.) n = -n;
          float turn = 6.28318 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          // Look about a hand's width out near the disc, and metres out at the cliffs.
          float reach = mix(.9, 5., smoothstep(8., 90., z)); float wide = min(.16, reach / (z * lens.y) * .5), sum = 0.;
          for (int i = 0; i < 12; i++) {
            float t = (float(i) + .5) / 12.; float a = turn + t * 6.28318 * 3.; vec2 q = at + vec2(cos(a) * lens.y / lens.x, sin(a)) * wide * t;
            vec3 v = spot(q, away(q)) - p; float s = dot(v, v);
            sum += max(0., dot(v, n) / sqrt(s + .0001) - .12) * smoothstep(reach * reach * 1.4, 0., s);
          }
          float shade = clamp(1. - sum / 12. * 2.1, 0., 1.);
          float shadow = 0.;
          if (forest.z > 0.) {
            // Project overhead branches down the sun vector onto the deck,
            // trunks and forest floor. The pattern stays put as we fly.
            vec3 world = (viewToWorld * vec4(p.xy, -z, 1.)).xyz;
            vec2 q = (world.xz - world.y * forest.xy) * .108;
            float gaps = .56*grove(q) + .3*grove(q*3.2) + .14*grove(q*11.4);
            shadow = smoothstep(.39, .63, gaps) * forest.z * (1.-smoothstep(17., 30., world.y));
            shadow *= smoothstep(4.,10.,z) * (1.-smoothstep(48.,135.,z));
          }
          gl_FragColor = vec4(mix(shade, 1., smoothstep(90., 170., z)), z, shadow, 1.);
        }`,
    })
    this.apply = new T.ShaderMaterial({
      uniforms: { ...uniforms, picture: { value: null }, shade: { value: this.target.texture } },
      vertexShader,
      fragmentShader: `${shared} uniform sampler2D picture, shade; uniform vec2 pixel;
        void main() {
          vec4 c = texture2D(picture, at); float z = away(at), sum = 0., all = 0., leaves = 0.;
          for (int y = -2; y <= 1; y++) for (int x = -2; x <= 1; x++) {
            vec3 s = texture2D(shade, at + (vec2(x, y) + .5) * pixel).rgb; float w = exp(-abs(s.g - z) / (.04 * z + .05));
            sum += s.r * w; leaves += s.b * w; all += w; }
          float k = all > .01 ? sum / all : 1.;
          // Creases keep a little of their own colour instead of going grey.
          c.rgb *= mix(vec3(.16, .13, .2) + .25 * c.rgb / max(.2, max(c.r, max(c.g, c.b))), vec3(1.), k);
          // Leave luminous hoops and trails lit through the shade.
          float matte = 1. - smoothstep(.65, 1.25, max(c.r, max(c.g,c.b)));
          c.rgb *= 1. - vec3(.64,.48,.21) * matte * leaves / max(.01, all);
          gl_FragColor = c;
        }`,
    })
    this.quad = new FullScreenQuad()
  }
  canopy(direction, strength) {
    const y = Math.max(0.1, direction.y)
    this.find.uniforms.forest.value.set(direction.x / y, direction.z / y, strength)
  }
  setSize(w, h) {
    const a = Math.max(1, Math.round(w / 2)),
      b = Math.max(1, Math.round(h / 2))
    this.target.setSize(a, b)
    this.find.uniforms.pixel.value.set(1 / a, 1 / b)
  }
  render(gpu, write, read) {
    const { find, apply, camera, quad } = this
    find.uniforms.depth.value = read.depthTexture
    find.uniforms.viewToWorld.value.copy(camera.matrixWorld)
    find.uniforms.range.value.set(camera.near, camera.far)
    const tall = Math.tan((camera.fov * Math.PI) / 360)
    find.uniforms.lens.value.set(tall * camera.aspect, tall)
    apply.uniforms.picture.value = read.texture
    quad.material = find
    gpu.setRenderTarget(this.target)
    quad.render(gpu)
    quad.material = apply
    gpu.setRenderTarget(this.renderToScreen ? null : write)
    quad.render(gpu)
  }
  dispose() {
    this.target.dispose()
    this.find.dispose()
    this.apply.dispose()
    this.quad.dispose()
  }
}
