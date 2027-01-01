import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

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
    gl_FragColor=vec4(field,opacity);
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
    gl_FragColor=vec4(c,opacity*mask*paint.z*(1.-smoothstep(.16,.98,s)));
  }
`

// The six lanes hold ringed gas giants, a tiny island world and toy
// constellations from the same Quaternius pack used beside the track.
// The assembly is flattened once. All flybys share a single GPU draw.
function orbits(models) {
  const points = [],
    normals = [],
    tint = [],
    info = [],
    indices = []
  const c = new T.Color(),
    v = new T.Vector3(),
    q = new T.Quaternion(),
    e = new T.Euler()
  const globe = new T.SphereGeometry(1, 32, 20)
  const moon = new T.SphereGeometry(1, 12, 8)
  const ring = new T.RingGeometry(1.22, 1.78, 72)
  const stone = new T.DodecahedronGeometry(1)
  function piece(slot, kind, g, color, size, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    if (!g) return
    const start = points.length / 3
    if (!g.attributes.normal) g.computeVertexNormals()
    const a = g.attributes
    q.setFromEuler(e.set(rx, ry, rz, 'ZYX'))
    if (color) c.setHex(color).convertLinearToSRGB()
    for (let i = 0; i < a.position.count; i++) {
      v.fromBufferAttribute(a.position, i).applyQuaternion(q).multiplyScalar(size)
      points.push(x + v.x, y + v.y, z + v.z)
      v.fromBufferAttribute(a.normal, i).applyQuaternion(q)
      normals.push(v.x, v.y, v.z)
      if (!color) c.fromBufferAttribute(a.color, i).convertLinearToSRGB()
      tint.push(c.r, c.g, c.b)
      info.push(slot, kind)
    }
    for (let i = 0; i < (g.index?.count ?? a.position.count); i++)
      indices.push(start + (g.index?.getX(i) ?? i))
  }
  // Banded moons, shadowed rings and constellations of tiny satellites.
  for (const slot of [0, 4]) {
    piece(slot, 1, globe, slot ? 0x48ffff : 0xffab41, 1)
    piece(slot, 2, ring, slot ? 0xff86cd : 0xffefad, 1, 0, 0, 0, -1.26)
    piece(slot, 0, moon, 0xe4ecff, 0.218, -1.34, 0.86, -0.65)
    piece(slot, 0, moon, 0xffe557, 0.109, 1.28, -0.92, 0.34)
  }
  piece(2, 3, globe, 0x42efff, 0.84)
  piece(2, 0, moon, 0xffd773, 0.54, 0, 0.45)
  piece(2, 0, models.PalmTree_3, null, 0.22, 0.03, 0.89, 0, 0.1, 0.54, -0.19)
  piece(2, 0, models.PalmTree_4, null, 0.18, -0.17, 0.89, 0, 0.02, -0.28, 0.33)
  piece(2, 0, models.Star, null, 0.37, 1.13, 0.35, 0, 0, 0.48, 0.27)
  piece(2, 0, models.Star, null, 0.23, 1.45, 0.69, 0, 0, -0.31, -0.3)
  if (models.Dolphin) {
    piece(1, 0, models.Dolphin, null, 0.287, 0, 0, 0, 0, 1.25, 0.08)
    piece(1, 0, moon, 0x111038, 0.058, 0.74, 0.168, 0.385)
    piece(1, 0, moon, 0xffffff, 0.021, 0.733, 0.187, 0.431)
    piece(1, 0, models.Star, null, 0.32, -1.63, 0.35, 0, 0, 0.19, -0.37)
    piece(1, 0, models.Star, null, 0.22, -1.98, -0.2, 0, 0, -0.52, 0.45)
  }
  for (const slot of [3, 5]) {
    const crystal = slot === 3
    piece(
      slot,
      crystal ? 4 : 0,
      crystal ? models.Gem_Blue : models.Thunder,
      crystal ? 0x7efff1 : null,
      0.84,
    )
    piece(slot, 0, models.Star, null, 0.52, -0.76, 0.39, 0.3, 0, 0.44, 0.35)
    piece(slot, 0, stone, 0x9284d1, 0.26, -1.37, -0.22, 0.3, 0.4, 0, -0.34)
    piece(slot, 0, stone, 0xff81af, 0.19, 1.18, -0.14, -0.38, 0.31, 0.54, -0.13)
  }
  for (const g of [globe, moon, ring, stone]) g.dispose()
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  g.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  g.setAttribute('paint', new T.Float32BufferAttribute(tint, 3))
  g.setAttribute('orbit', new T.Float32BufferAttribute(info, 2))
  g.setIndex(indices)
  return g
}

const orbitVertex =
  path +
  `
  attribute vec3 paint;
  attribute vec2 orbit;
  varying vec3 color,face,surface;
  varying vec2 point;
  varying float kind,fade;
  mat2 tilt(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
  void main(){
    float id=orbit.x;
    kind=orbit.y;
    float u=fract(id/6.+travel*.96+jump*.418);
    float r=.12+u*(.48+u*1.55);
    float lane=.69*sin(1.44*id+jump*4.7+travel*1.5);
    float side=2.*mod(id+step(2.5,id)+step(3.1,jump),2.)-1.;
    if(screen.x<1.){lane*=1.65;r*=.74;}
    vec2 mid=axis(r)+r*vec2(side*cos(lane),sin(lane));
    float size=r*(.159+.02*sin(jump+id*4.));
    float angle=.58*sin(id*3.+travel*2.7+jump);
    float spin=.4*cos(travel*4.+id*3.34);
    if(id==1.)angle+=3.14159*step(0.,side);
    if(id>=3.&&id!=4.)angle+=travel*3.6;
    vec3 body=position;
    face=normal;
    surface=position;
    if(id==1.&&side>0.){body.y*=-1.;face.y*=-1.;}
    if(id>0.&&id!=4.){
      body.xz=tilt(spin)*body.xz;
      face.xz=tilt(spin)*face.xz;
    }
    body.xy=tilt(angle)*body.xy;
    face.xy=tilt(angle)*face.xy;
    point=mid+size*body.xy/(1.-body.z*.089);
    color=paint;
    fade=smoothstep(.22,.49,r)*(1.-smoothstep(.9,1.,u));
    gl_Position=vec4(point/screen,-.972-.012*u-.004*body.z,1.);
  }
`
const orbitFragment =
  atmosphere +
  `
  varying vec3 color,face,surface;
  varying vec2 point;
  varying float kind,fade;
  void main(){
    float alpha=fade*opacity*smoothstep(1.12,1.94,clearance(point));
    if(alpha<.018)discard;
    vec3 n=normalize(face);
    vec3 c=color;
    float light=dot(n,normalize(vec3(-.63,.79,.34)));
    float d=smoothstep(-.18,.04,light);
    float rim=1.-abs(n.z);
    if(kind>.5&&kind<1.5){
      float belt=surface.y+.28*surface.z+.025*sin(8.*surface.x+6.*travel);
      float s=sin(16.*belt)+.66*sin(28.*belt)+.29*sin(63.*belt);
      vec3 dark=mix(vec3(.13,.25,.82),vec3(.92,.18,.29),step(.8,c.r));
      c=mix(dark,c,.5+.47*s);
      c=mix(c,vec3(1.,.97,.84),.84*smoothstep(.78,1.36,s));
      c*=1.-.34*smoothstep(.46,.55,surface.x)*step(.05,belt)*step(belt,.27);
    }else if(kind>3.5){
      vec3 facets=normalize(cross(dFdx(surface),dFdy(surface)));
      float k=dot(facets,vec3(.65,.72,.41));
      c=mix(vec3(.04,.33,.91),vec3(.31,1.,.94),.5+.59*k);
      c+=vec3(.73)*smoothstep(.73,.89,k);
      c+=.4*smoothstep(.93,.99,cos(14.*surface.y+6.*surface.x-travel*7.));
    }else if(kind>2.5){
      float y=surface.y+.079*cos(6.*surface.x+travel*4.)+.02*sin(31.*surface.x);
      c=mix(vec3(.07,.27,.96),c,smoothstep(-.65,.04,y));
      c=mix(c,vec3(1.,.99,.75),smoothstep(.16,.23,y));
      c+=vec3(.31)*smoothstep(.92,.99,sin(y*28.+.35*sin(surface.x*15.)));
    }
    c=c*(.39+.34*d+.36*max(light,0.))+vec3(.048,.01,.14)*(1.-d);
    c+=vec3(.24,.21,.37)*smoothstep(.34,.81,rim);
    c=mix(c,vec3(.05,.02,.24),smoothstep(.74,.94,rim)*.93);
    if(kind>1.5&&kind<2.5){
      float rr=length(surface);
      if((rr>1.45&&rr<1.52)||(rr>1.64&&rr<1.69))discard;
      c=mix(color,vec3(.38,.35,.87),smoothstep(1.26,1.84,rr));
      c+=(.16+.11*cos(82.*rr));
      c*=.64+.36*smoothstep(-1.4,-.8,surface.x);
    }
    gl_FragColor=vec4(c,alpha);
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
  const request = new AbortController()
  let planets
  function prepare() {
    planets = add(orbits({}), orbitVertex, orbitFragment, 32, true, true)
    if (typeof document === 'undefined') return
    const url = (import.meta.env?.BASE_URL ?? './') + 'arcade/land/islands.glb'
    fetch(url, { signal: request.signal, cache: 'force-cache' })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status))
        return response.arrayBuffer()
      })
      .then((buffer) => new GLTFLoader().parseAsync(buffer, ''))
      .then(({ scene: pack }) => {
        const models = {},
          materials = new Set()
        pack.traverse((item) => {
          if (!item.isMesh) return
          models[item.name] = item.geometry
          materials.add(item.material)
        })
        if (!request.signal.aborted) {
          const combined = orbits(models)
          planets.geometry.dispose()
          planets.geometry = combined
        }
        for (const m of materials) m.dispose()
        for (const g of Object.values(models)) g.dispose()
      })
      .catch((error) => {
        if (!request.signal.aborted) console.warn('Using basic orbital scenery', error.message)
      })
  }
  function update({ run, camera, disc }) {
    const jump = run.warp
    if (!planets && (run.levels?.drive || jump)) prepare()
    group.visible = !!(jump && jump.progress > 0 && jump.progress < 1)
    if (!group.visible) return
    const u = clamp(jump.progress, 0, 1)
    const quiet = settings.reduced
    const tier = clamp((jump.tier ?? 1) / 8, 0, 1)
    const v = jump.boostAt == null ? 0 : clamp((u - jump.boostAt) / (1 - jump.boostAt), 0, 1)
    const boost = smoothstep(v, 0, 1)
    const t = smoothstep(u, 0, 1)
    const mode = jump.type === 'supernova' ? 2 : jump.type === 'wormhole' ? 1 : 0
    const aspect = camera.aspect
    const m = Math.min(1, aspect * 1.34)
    screen.set(aspect / m, 1 / m)
    if (disc) projected.copy(disc.position)
    else projected.set(run.x, run.y, -run.z)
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
      smoothstep(u, 0, quiet ? 0.28 : 0.136) * (1 - smoothstep(u, quiet ? 0.72 : 0.838, 1))
    uniforms.motion.value = quiet ? 0 : 1
    uniforms.travel.value = quiet ? 0.2 : t * (0.98 + 0.24 * tier) + boost * 0.45
    uniforms.jump.value =
      ((Math.imul((run.seed ?? 0) ^ (run.jumps ?? 0), 0x9e3779b1) >>> 0) / 4294967296) * tau
    uniforms.mode.value = mode
    uniforms.speed.value = quiet ? 0 : Math.min(1.55, 4 * u * (1 - u) + 2.4 * v * (1 - v))
    uniforms.boost.value = quiet ? 0 : boost
    const { plasma, arc, shade } = uniforms
    if (mode === 0) {
      plasma.value.set(0.08, 0.78, 1)
      arc.value.set(0.98, 0.18, 0.67)
      shade.value.set(0.085, 0.13, 0.49)
    } else if (mode === 1) {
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
    request.abort()
    group.removeFromParent()
    texture.dispose()
    for (const mesh of group.children) {
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
  }
  return { update, dispose }
}
