import * as T from 'three'
import { afterJump } from './arcade-journey.js'

// Move the camera, road and props together while the tunnel is opaque.
// A timed slingshot changes the destination before the exit comes into view.
export function roadOffset(run) {
  const jump = run.warp
  return jump && jump.progress > 0.35
    ? afterJump(run.z, run.rate, run.warpDepth, jump.skip + jump.extra)
    : run.warpDepth
}

// The simulation flies over a straight track. Every vertex is then bent by
// how far ahead it is, so the road swoops, climbs, dives and, much later,
// twists over itself. Nothing near the disc moves, so play stays exact.
export const bend = {
  curve: { value: new T.Vector3() }, // sideways, up, twist
  from: { value: 0 }, // world z of the disc
}
export const bendGLSL = `
  uniform vec3 bendCurve;
  uniform float bendFrom;
  vec3 bent(vec3 p) {
    float d = max(0., bendFrom - p.z);
    float a = bendCurve.z * d;
    vec2 q = p.xy - vec2(0., 5.);
    p.xy = vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)) + vec2(0., 5.);
    p.xy += bendCurve.xy * d * d;
    return p;
  }
`
T.ShaderChunk.common += `
#ifdef BENDS
  ${bendGLSL}
#endif
`
T.ShaderChunk.project_vertex = `
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
#ifdef BENDS
  mvPosition = viewMatrix * vec4( bent( ( modelMatrix * mvPosition ).xyz ), 1. );
#else
  mvPosition = modelViewMatrix * mvPosition;
#endif
gl_Position = projectionMatrix * mvPosition;
`
const done = new WeakSet()
// Make a built-in material follow the road. Call before its first render.
export function follow(material) {
  if (done.has(material) || material.isShaderMaterial) return material
  done.add(material)
  const before = material.onBeforeCompile
  const key = material.customProgramCacheKey.call(material) + 'bends'
  material.defines = { ...material.defines, BENDS: '' }
  material.onBeforeCompile = (shader, gpu) => {
    shader.uniforms.bendCurve = bend.curve
    shader.uniforms.bendFrom = bend.from
    before.call(material, shader, gpu)
  }
  material.customProgramCacheKey = () => key
  return material
}
export function followAll(root) {
  root.traverse((o) => {
    if (!o.material) return
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) follow(m)
  })
}
