import * as T from 'three'
import { roadOffset } from './arcade-bend.js'
import { project } from './arcade-journey.js'

const { smoothstep, clamp } = T.MathUtils
const tau = Math.PI * 2

// The wall, stars and passing moons share one perspective path. Coordinates
// are measured in half-screen heights so the throat stays circular on phones.
const path = `
  uniform vec2 screen;
  uniform float travel, mode, jump, speed;
  const float tau=6.2831853;
  vec2 radial(float a) {return vec2(cos(a),sin(a));}
  vec2 axis(float r){
    float t=travel*3.8+jump;
    vec2 eye=vec2(.105*sin(t),.16+.075*cos(t*1.27));
    float bend=1.-exp(-2.6*r);
    return eye+bend*vec2(.23*sin(t*.77+2.1*r),.127*cos(t+r*2.5))/(1.+r*.75);
  }
  float curl(float r){
    return (1.12+.33*mode)*log(1.+r*2.35)+travel*2.;
  }
`
const atmosphere = `
  uniform float opacity, mode, travel, speed, motion, boost;
  uniform vec3 rider, plasma, arc, shade;
  float clearance(vec2 p){ return length((p-rider.xy)*vec2(1.,1.33))/rider.z; }
`

function noiseTile() {
  const n = 128
  const bytes = new Uint8Array(n * n)
  let seed = 9281
  for (let i = 0; i < bytes.length; i++) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    bytes[i] = seed >>> 24
  }
  const texture = new T.DataTexture(bytes, n, n, T.RedFormat)
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.magFilter = T.LinearFilter
  texture.minFilter = T.LinearMipMapLinearFilter
  texture.generateMipmaps = texture.needsUpdate = true
  return texture
}

// Project a series of increasingly distant rings around the flight path.
// Interpolating polar coordinates across the surface avoids a screen-space
// raymarch. The wall also acts as the backdrop for the other two draws.
const wallVertex =
  path +
  `
  varying vec2 position2;
  varying vec2 polar;
  void main() {
    float r=.065*(exp(uv.y*log(1.+(length(screen)+.9)/.065))-1.);
    float a=tau*uv.x;
    polar=vec2(a,r);
    position2=axis(r)+r*radial(a);
    gl_Position=vec4(position2/screen,0.,1.);
  }
`
const wallFragment =
  atmosphere +
  `
  uniform sampler2D randomMap;
  uniform float riderDepth;
  varying vec2 position2;
  varying vec2 polar;
  const float tau=6.2831853;
  float noise(vec2 uv){return texture2D(randomMap,uv/128.).r-.5;}
  float stripe(float d,float w){return 1.-smoothstep(w,w+clamp(fwidth(d),.001,.045),abs(d));}
  float spark(float d,float gain){return 1./(1.+abs(d)*gain);}
  void main(){
    float a=polar.x;
    float r=polar.y;
    float z=log(1.+r*2.35);
    float phase=z*(1.12+.33*mode)+travel*2.;
    float spin=a-phase;
    vec2 dir=vec2(cos(spin),sin(spin));
    vec2 uv=vec2(z*4.8-travel*9.,travel*1.9)+dir*5.;
    float haze=noise(uv)+.48*noise(uv*2.43)+.23*noise(uv*5.99);
    float silk=noise(uv*vec2(2.,5.)+haze)+.42*noise(uv*7.+haze);
    float whorl=spin+.112*haze+.035*silk;
    float band=sin(whorl*3.+sin(whorl*4.+z)*.75);
    vec3 field=mix(shade*.23,shade,.4+.36*band+haze*.25);
    vec3 current=mix(plasma,arc,.5+.48*sin(whorl*4.+.5));
    float glow=.25+.42*band+.66*haze+.20*silk;
    field+=current*max(0.,glow)*.46;
    // Layer hairline currents over broader turbulent gas plumes.
    float filaments=sin(whorl*17.+sin(whorl*11.)*.72);
    field+=current*smoothstep(.47,1.15,filaments)*.18*(.66+silk);
    float silk2=sin(2.*whorl+.45+.085*sin(9.*spin));
    field+=current*(spark(silk2,32.)*.65+stripe(silk2,.018)*.22);
    float static1=noise(vec2(z*38.-travel*22.,travel*11.));
    float static2=noise(vec2(z*118.-travel*17.,travel*19.));
    float bolt=sin(1.5*(spin+.92)+.19*static1+.11*static2+.046*haze);
    float energy=smoothstep(-.45,.58,sin(z*6.-travel*6.+cos(spin*3.)));
    float lum=spark(bolt,54.)*(.26+.74*energy);
    field+=(arc*.73+plasma*.78)*lum+vec3(.86)*stripe(bolt,.007)*energy;
    // Passing gates are broken into lit, bevelled arcs and fine ticks.
    float gates=fract(z*2.16-travel*2.65)-.5;
    float pattern=sin(9.*spin+3.*z);
    float mask=smoothstep(-.86,.06,pattern)*smoothstep(.16,.36,r);
    float metal=stripe(gates,.036)*mask;
    field=mix(field,shade*.32,metal*.7);
    field+=current*mask*(spark(gates,49.)*.57+stripe(gates,.009)*.5);
    field+=arc*mask*(stripe(gates-.039,.004)*.71+stripe(gates+.071,.013)*.63*step(.84,sin(126.*spin)));
    // The bright exit, shadowed accretion disc or solar corona at infinity.
    float hole=step(.5,mode)*(1.-step(1.5,mode));
    float nova=step(1.5,mode);
    float edge=.074+.052*hole+.061*nova;
    float corona=r-edge*(1.+.15*nova*haze+.032*sin(3.*a+travel*6.));
    float flash=exp(-6.*r);
    field+=plasma*flash*1.43;
    field+=(arc+.6)*spark(corona,82.)*(.48+hole+nova*.84);
    field+=vec3(.8)*stripe(corona,.004)*hole;
    float spokes=.42+.21*cos(7.*a)+.24*sin(16.*a+travel*6.)+.12*sin(46.*a+silk);
    field+=plasma*flash*spokes*(.85+.48*nova);
    vec3 inside=mix(vec3(1.,.99,.83)+vec3(0.,haze*.18,0.),vec3(.029,.004,.12)+pow(r/edge,3.)*shade*.6,hole);
    field=mix(field,inside,1.-smoothstep(-.013,.005,corona));
    float flare=abs(r*sin(a-.16*sin(travel*2.)));
    field+=vec3(1.,.89,.66)*spark(flare,260.)*exp(-r*1.65)*(1.-hole);
    field+=plasma*exp(-abs(r-boost*2.6)*17.)*smoothstep(.0,.15,boost)*(1.-smoothstep(.72,1.,boost));
    float gap=clearance(position2);
    field+=arc*.27*exp(-abs(gap-1.)*2.);
    field=mix(field,shade*.36, .61*(1.-smoothstep(.55,1.4,gap)));
    // A pair of ion trails fans out toward the lens. Their leading edges
    // stay attached to the rider even though local track travel is paused.
    vec2 jet=(position2-rider.xy)/rider.z;
    float tail=max(0.,-jet.y);
    float sway=.08*sin(2.5*tail-travel*26.)*min(1.,tail);
    float line=abs(abs(jet.x-sway)-(.32+tail*(.13+.032*tail)));
    float fuel=motion*smoothstep(.03,.49,tail)*(1.-smoothstep(.84,3.8,tail));
    vec3 fire=mix(plasma,arc,smoothstep(.57,2.5,tail));
    fire=mix(fire,vec3(1.,.74,.08),smoothstep(.01,.25,boost));
    field+=fuel*(fire*spark(line,7.)*1.55+vec3(.8)*exp(-line*25.))*(.68+.49*speed);
    // Sample the existing opaque depth only in a tight region around the
    // actual projected rider. Its silhouette stays crisp through every bank.
    gl_FragDepth=gap<1.03?riderDepth:0.;
    gl_FragColor=sRGBTransferEOTF(clamp(vec4(field,opacity),0.,1.));
    #include <colorspace_fragment>
  }
`

function starStream(count) {
  const geom = new T.InstancedBufferGeometry()
  geom.setAttribute(
    'position',
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  )
  geom.setIndex([0, 1, 2, 0, 2, 3])
  let state = 8941
  const data = new Float32Array(count * 4)
  for (let i = 0; i < data.length; i++) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    data[i] = state / 4294967296
  }
  geom.setAttribute('orbit', new T.InstancedBufferAttribute(data, 4))
  geom.instanceCount = count
  return geom
}
const streamVertex =
  path +
  `
  attribute vec4 orbit;
  varying vec2 p,point;
  varying vec3 paint;
  void main(){
    p=position.xy;
    float phase=fract(orbit.y+travel*(1.1+orbit.z*1.2));
    float r=.085+phase*(.49+phase*2.71);
    float a=orbit.x*tau+.28*curl(r)+jump;
    float rare=step(.904,orbit.w);
    float blink=.76+.24*sin(41.*travel+orbit.z*11.);
    float size=(.0019+.0098*pow(orbit.w,3.))*(.49+r);
    float streak=(.012+r*.246)*(.27+orbit.w)*speed*(1.-rare);
    vec2 tangent=radial(a+.22*r/(r+.6));
    vec2 normal=vec2(-tangent.y,tangent.x);
    vec2 mid=axis(r)+r*radial(a);
    point=mid+normal*p.x*size+tangent*(p.y*size+p.y*streak);
    gl_Position=vec4(point/screen,0.,1.);
    paint=vec3(orbit.z,rare,blink*smoothstep(.08,.31,r)*(1.-smoothstep(.91,1.,phase)));
  }
`
const streamFragment =
  atmosphere +
  `
  varying vec2 p,point;
  varying vec3 paint;
  void main(){
    float mask=smoothstep(1.1,1.72,clearance(point));
    vec2 d=abs(p);
    float s=mix(d.x+d.y*d.y,max(d.x,d.y)+min(d.x,d.y)*3.8,paint.y);
    vec3 c=mix(plasma,arc,paint.x);
    c=mix(c,vec3(1.),1.-smoothstep(.08,.61,s));
    gl_FragColor=sRGBTransferEOTF(clamp(vec4(c,opacity*mask*paint.z*(1.-smoothstep(.16,.98,s))),0.,1.));
    #include <colorspace_fragment>
  }
`

export function createWarpFX(scene, settings) {
  const low = settings.quality === 'low'
  const texture = noiseTile()
  const uniforms = {}
  const screen = new T.Vector2(),
    rider = new T.Vector3(),
    projected = new T.Vector3()
  for (const [key, value] of Object.entries({
    randomMap: texture,
    screen,
    rider,
    riderDepth: 0.992,
    travel: 0,
    mode: 0,
    jump: 0,
    speed: 1,
    motion: 1,
    opacity: 0,
    boost: 0,
    plasma: new T.Vector3(),
    arc: new T.Vector3(),
    shade: new T.Vector3(),
  }))
    uniforms[key] = { value }
  const group = new T.Group()
  group.name = 'Frenzy • Hyperspace'
  group.visible = false
  scene.add(group)
  function add(geometry, vertexShader, fragmentShader, order, depthTest = true, depthWrite = false) {
    const material = new T.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest,
      depthWrite,
      side: T.DoubleSide,
      forceSinglePass: true,
    })
    const mesh = new T.Mesh(geometry, material)
    mesh.frustumCulled = false
    mesh.renderOrder = order
    group.add(mesh)
    return mesh
  }
  add(new T.PlaneGeometry(1, 1, low ? 80 : 144, low ? 34 : 66), wallVertex, wallFragment, 30)
  const count = low ? 270 : 680
  const stars = add(starStream(count), streamVertex, streamFragment, 31, false)
  function update({ run, camera, disc }) {
    const jump = run.warp
    group.visible = !!(jump && jump.progress > 0 && jump.progress < 1)
    if (!group.visible) return
    const u = clamp(jump.progress, 0, 1)
    const quiet = settings.reduced
    const tier = clamp((jump.tier ?? 1) / 8, 0, 1)
    const v = jump.boostAt == null ? 0 : clamp((u - jump.boostAt) / (1 - jump.boostAt), 0, 1)
    const boost = smoothstep(v, 0, 1)
    const t = smoothstep(u, 0, 1)
    const mode = jump.type === 'supernova' ? 2 : 1
    const aspect = camera.aspect
    const m = Math.min(1, aspect * 1.34)
    screen.set(aspect / m, 1 / m)
    if (disc) projected.copy(disc.position)
    else projected.set(run.x, run.y, -project(run.z, run.rate, roadOffset(run)))
    projected.applyMatrix4(camera.matrixWorldInverse)
    const depth = Math.max(0.1, -projected.z)
    projected.applyMatrix4(camera.projectionMatrix)
    rider.set(
      projected.x * screen.x,
      projected.y * screen.y,
      (screen.y * camera.projectionMatrix.elements[5] * 1.21) / depth,
    )
    projected.set(0, 0, -depth - 1.31).applyMatrix4(camera.projectionMatrix)
    uniforms.riderDepth.value = 0.5 + 0.5 * projected.z
    uniforms.opacity.value =
      smoothstep(u, 0, quiet ? 0.28 : 0.035) * (1 - smoothstep(u, quiet ? 0.72 : 0.838, 1))
    uniforms.motion.value = quiet ? 0 : 1
    uniforms.travel.value = quiet ? 0.2 : t * (0.98 + 0.24 * tier) + boost * 0.45
    uniforms.jump.value =
      ((Math.imul((run.seed ?? 0) ^ (run.jumps ?? 0), 0x9e3779b1) >>> 0) / 4294967296) * tau
    uniforms.mode.value = mode
    uniforms.speed.value = quiet ? 0 : Math.min(1.55, 4 * u * (1 - u) + 2.4 * v * (1 - v))
    uniforms.boost.value = quiet ? 0 : boost
    const { plasma, arc, shade } = uniforms
    if (mode === 1) {
      plasma.value.set(0.95, 0.18, 0.96)
      arc.value.set(0.13, 1, 0.95)
      shade.value.set(0.323, 0.032, 0.58)
    } else {
      plasma.value.set(1, 0.54, 0.04)
      arc.value.set(0.21, 0.7, 1)
      shade.value.set(0.57, 0.036, 0.22)
    }
    stars.geometry.instanceCount = Math.round(
      count * clamp(settings.particles ?? 1, 0, 1) * (quiet ? 0.32 : 1),
    )
    stars.visible = stars.geometry.instanceCount > 0
  }
  function dispose() {
    group.removeFromParent()
    texture.dispose()
    for (const mesh of group.children) {
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
  }
  return { update, dispose }
}
