import * as T from 'three'
import { finish, loadParts } from './arcade-look.js'

const { clamp, smoothstep, lerp } = T.MathUtils
const { PI, min, max, sin, exp, floor } = Math
const TAU = PI * 2
const MOUTH = 4.84

// Light from the open mouth spills over the metalwork around it.
function lit(material, glow) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, glow)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSpot, vFace;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vSpot=position;
        vFace=normal;
        #ifdef USE_INSTANCING
          vSpot=(instanceMatrix*vec4(position,1.)).xyz;
          vFace=mat3(instanceMatrix)*normal;
        #endif`,
      )
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vSpot, vFace;\nuniform vec3 middle;\nuniform float open;',
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        vec3 arm=vSpot-middle;
        float span=length(arm.xy);
        float inward=max(0.,dot(normalize(vFace),vec3(-arm.xy/max(span,.01),0.)));
        float spill=open*(1.-smoothstep(4.7,6.4,span));
        totalEmissiveRadiance+=(diffuseColor.rgb*.14+.09)*vec3(.9,.2,1.6)*spill*(inward*1.3+.1);`,
      )
  }
  return material
}

// The mouth is a flat disc with a deep throat drawn behind it. Each pixel
// follows its view ray down a narrowing funnel, so the walls slide past with
// real parallax as the camera closes in.
function throat(glow) {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: glow,
    vertexShader: `
      varying vec3 spot, eye;
      void main(){
        vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
        spot=position;
        eye=cameraPosition-(modelMatrix*instanceMatrix[3]).xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader: `
      varying vec3 spot, eye;
      uniform float time, open, rush;
      const float mouth=${MOUTH.toFixed(2)};
      float hash(vec3 p){
        p=fract(p*.3183099+.1);
        p*=17.;
        return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
      }
      float noise(vec3 p){
        vec3 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(
          mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
          mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),
          f.z);
      }
      float funnel(float s){return mouth*open*(.13+.87/(1.+s*.2));}
      void main(){
        float r=length(spot.xy);
        float a=atan(spot.y,spot.x);
        // Space darkens around the ring, so the mouth reads on any sky.
        float shade=(1.-smoothstep(4.6,10.,r))*smoothstep(0.,.35,open);
        vec4 color=vec4(vec3(.05,.0,.16),shade*shade*.5);
        float flame=noise(vec3(cos(a)*3.,sin(a)*3.,time*2.4));
        float rim=mouth*open*(1.+(1.-open)*.22*(flame-.5));
        float soft=max(fwidth(r),.012);
        float inside=1.-smoothstep(rim-soft,rim+soft,r);
        if(inside>0.){
          vec3 ray=normalize(spot-eye);
          vec2 slope=ray.xy/max(.08,-ray.z);
          float s=0.;
          vec2 q=spot.xy;
          for(int i=0;i<12;i++){
            s+=max(0.,funnel(s)-length(q))*.72/(.3+length(slope));
            s=min(s,60.);
            q=spot.xy+slope*s;
          }
          float deep=log(1.+s);
          float turn=atan(q.y,q.x)+deep*1.9-time*1.5;
          vec2 dir=vec2(cos(turn),sin(turn));
          float flow=deep*3.1-time*(2.+rush*3.);
          float cloud=noise(vec3(dir*2.2,flow));
          cloud=cloud*.62+noise(vec3(dir*5.5,flow*2.1+4.))*.38;
          float arms=.5+.5*sin(turn*3.+cloud*3.2);
          float fine=.5+.5*sin(turn*11.+cloud*7.+deep*2.);
          vec3 wall=mix(vec3(.018,.002,.09),vec3(.24,.012,.72),smoothstep(.22,.9,cloud*.6+arms*.45));
          wall=mix(wall,vec3(1.25,.04,.8),smoothstep(.56,1.,arms*cloud*1.75));
          wall+=vec3(.02,1.05,1.35)*pow(fine,6.)*smoothstep(.38,.74,cloud)*(.5+.6*(1.-arms));
          // Bands of light run down the throat ahead of the rider.
          float band=fract(deep*1.15-time*(.55+rush*.6));
          wall+=vec3(.3,.2,1.2)*pow(band,7.)*(1.-smoothstep(.86,1.,band))*1.5;
          wall*=mix(1.,.42,smoothstep(.4,2.2,deep))*(.9+rush*.5);
          // A bright horizon and a small sun sit at the far end.
          float core=length(spot.xy+slope*15.)/(mouth*open);
          float far=smoothstep(1.6,3.1,deep);
          wall+=vec3(.9,.16,1.5)*far*(.5+.5*cloud);
          wall+=vec3(2.6,2.1,2.9)*exp(-core*core*(26.-15.*rush));
          wall+=vec3(.25,1.25,1.6)*exp(-pow((core-.36-.02*cloud)*17.,2.))*(.55+.45*arms);
          // The event horizon hugs the metal.
          float edge=(rim-r)/mouth;
          wall+=vec3(.35,1.5,1.9)*exp(-edge*52.)*(.8+.7*flame);
          wall+=vec3(.95,.05,1.05)*exp(-edge*15.)*(.25+.6*flame);
          wall+=vec3(1.6,1.1,1.9)*(1.-smoothstep(0.,.55,open));
          color=mix(color,vec4(wall,1.),inside);
        }
        gl_FragColor=color;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

// Sparks spiral in toward the mouth and show which way the pull runs.
function sparks(glow) {
  return new T.ShaderMaterial({
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: glow,
    vertexShader: `
      uniform float time, open, rush;
      uniform vec3 middle;
      varying vec3 tint;
      varying vec2 at;
      const float tau=6.2831853;
      vec3 path(float u, vec2 seed){
        float a=seed.x*tau+u*2.6;
        float r=mix(6.2+seed.y*3.2,2.2,u*u);
        return vec3(cos(a)*r,sin(a)*r,mix(11.+seed.y*5.,.1,u));
      }
      void main(){
        float id=instanceMatrix[3].x;
        vec2 seed=fract(vec2(id*.618034,id*.754878));
        float u=fract(time*(.55+.3*seed.y)+seed.x*7.+seed.y*3.);
        vec3 head=middle+path(u,seed);
        vec3 tail=middle+path(max(0.,u-.05-.03*rush),seed);
        vec4 a=viewMatrix*vec4(head,1.), b=viewMatrix*vec4(tail,1.);
        vec2 run=normalize(a.xy/a.z-b.xy/b.z+vec2(1e-5,0.));
        vec4 view=mix(b,a,uv.x);
        view.xy+=vec2(-run.y,run.x)*position.y*.1;
        at=uv;
        float fade=smoothstep(0.,.25,u)*(1.-smoothstep(.86,1.,u))*open;
        tint=mix(vec3(.15,1.1,1.5),vec3(1.5,.25,1.4),step(.55,seed.y))*fade;
        gl_Position=projectionMatrix*view;
      }`,
    fragmentShader: `
      varying vec3 tint;
      varying vec2 at;
      void main(){
        float body=(1.-abs(at.y-.5)*2.)*at.x;
        gl_FragColor=vec4(tint*max(0.,body),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

// Violet light on the deck beneath the ring.
function pool(glow, strength) {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: glow,
    vertexShader: `
      varying vec2 at;
      void main(){
        at=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 at;
      uniform float open;
      uniform vec3 middle;
      void main(){
        float d=max(0.,1.-length(at));
        gl_FragColor=vec4(vec3(.42,.07,.8)*${strength.toFixed(2)}*d*d*open*max(.15,1.-middle.y*.055),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

// Parts swing in from behind, run slightly past home and settle.
const settle = (u) => 1 - (1 - u) ** 3 * (1 - 1.1 * u)
const slam = (u) => u * u * (2.2 - 1.2 * u)
const span = (p, from, length) => clamp((p - from) / length, 0, 1)

// The wormhole mouth a pilot opens by spending Warp Cores.
export function createGate(scene, settings = {}) {
  const group = new T.Group()
  group.name = 'Wormhole gate'
  scene.add(group)
  const low = settings.quality === 'low'
  const glow = {
    time: { value: 0 },
    open: { value: 0 },
    rush: { value: 0 },
    middle: { value: new T.Vector3() },
  }
  const batches = []
  const sets = {}
  // Every draw is instanced with a count of zero while no gate is open. That
  // hides it and still compiles its shaders, so the first gate never stutters.
  function batch(geometry, material, capacity) {
    const mesh = new T.InstancedMesh(geometry, material, capacity)
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled = false
    mesh.count = 0
    batches.push(mesh)
    group.add(mesh)
    return mesh
  }
  const size = low ? 1 : 2
  const mouth = batch(new T.CircleGeometry(10, 32 * size), throat(glow), 1)
  const deck = batch(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), pool(glow, low ? 0.35 : 1), 1)
  const streaks = batch(new T.PlaneGeometry(1, 1), sparks(glow), 40)
  const stamp = new T.Object3D()
  stamp.rotation.order = 'ZYX'
  for (let i = 0; i < 40; i++) streaks.setMatrixAt(i, stamp.matrix.makeTranslation(i + 1, 0, 0))

  const warm = { emissive: 0xff8c08, emissiveIntensity: 0.1, envMapIntensity: 1.25 }
  const materials = {}
  const pick = (name) =>
    (materials[name] ??=
      name === 'glow' ? finish(name) : lit(finish(name, name === 'metal' ? warm : {}), glow))
  const capacity = { Segment: 8, Clamp: 4, Bracket: 4, Rotor: 1 }
  function install(name, parts) {
    sets[name] = parts.map((part) => {
      const mesh = batch(part.geometry, pick(part.finish), capacity[name])
      if (part.finish === 'glow') {
        mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(capacity[name] * 3), 3)
        mesh.instanceColor.setUsage(T.DynamicDrawUsage)
      } else mesh.castShadow = mesh.receiveShadow = !low
      return mesh
    })
  }
  const request = new AbortController()
  let closed = false
  loadParts('./arcade/gate/gate.glb', request.signal)
    .then((models) => {
      if (closed) for (const part of Object.values(models).flat()) part.geometry.dispose()
      else for (const name of Object.keys(capacity)) install(name, models[name])
    })
    .catch((error) => {
      // The mouth itself is drawn in code, so a gate still shows.
      if (!closed) console.warn('Using a plain gate.', error.message)
    })

  const shade = new T.Color()
  function put(name, matrix, light = 0) {
    for (const mesh of sets[name] ?? []) {
      if (mesh.instanceColor) mesh.setColorAt(mesh.count, shade.setScalar(light))
      mesh.setMatrixAt(mesh.count++, matrix)
    }
  }
  // Place a part modelled around +X. out slides it along its radius, fold
  // tips it away from the player about its own hinge.
  const home = new T.Matrix4()
  const local = new T.Matrix4()
  const pivot = 5.5
  function part(angle, out, fold, scale) {
    home.makeRotationZ(angle).setPosition(glow.middle.value)
    stamp.position.set(pivot + out, 0, 0)
    stamp.rotation.set(0, fold, 0)
    stamp.scale.setScalar(scale)
    stamp.updateMatrix()
    return local.makeTranslation(-pivot, 0, 0).premultiply(stamp.matrix).premultiply(home)
  }

  function update({ run, clock }) {
    for (const mesh of batches) mesh.count = 0
    const gate = run.gate
    if (!gate) return
    const p = clamp((run.z - gate.from) / (gate.z - gate.from), 0, 1)
    const still = settings.reduced
    const t = still ? 0 : clock
    glow.time.value = t
    glow.middle.value.set(gate.x, gate.y, -gate.z)
    const open = still ? smoothstep(p, 0.1, 0.4) : 1 - (1 - span(p, 0.2, 0.3)) ** 3
    glow.open.value = open
    glow.rush.value = still ? 0 : smoothstep(p, 0.45, 1)
    const flare = 1 + 0.8 * smoothstep(p, 0.7, 1)

    for (let i = 0; i < 8; i++) {
      const angle = ((i + 0.5) * TAU) / 8
      // Opposite arcs arrive together.
      const u = span(p, 0.01 + (i % 4) * 0.028, 0.2)
      if (u <= 0) continue
      const k = still ? 1 : settle(u)
      const charge = smoothstep(p, 0.24 + (i % 4) * 0.02, 0.34 + (i % 4) * 0.02)
      const scale = still ? smoothstep(u, 0, 1) : smoothstep(u, 0, 0.4)
      put('Segment', part(angle, (1 - k) * 4.4, (1 - k) * 1.9, scale), 0.06 + charge * 0.6 * flare)
    }
    for (let i = 0; i < 4; i++) {
      const quarter = (i * TAU) / 4
      const u = span(p, 0.17 + i * 0.012, 0.1)
      if (u > 0) {
        const k = still ? 1 : slam(u)
        put(
          'Bracket',
          part(quarter, (1 - k) * 2.2, 0, smoothstep(u, 0, 0.5)),
          0.1 + 0.8 * floor(u) * flare,
        )
      }
      const v = span(p, 0.2 + i * 0.03, 0.13)
      if (v > 0) {
        const k = still ? 1 : slam(v)
        // Each core flashes as its clamp bites, then holds a steady glow.
        const since = max(0, p - 0.33 - i * 0.03)
        const light = v < 1 ? 0.12 : 0.62 * flare + 1.6 * exp(-since * 22)
        put('Clamp', part(quarter + TAU / 8, (1 - k) * 3.4, 0, smoothstep(v, 0, 0.35)), light)
      }
    }
    const spin = span(p, 0.06, 0.2)
    if (spin > 0) {
      // Winds up quickly, then holds speed as the rider arrives.
      const turn = still ? 0 : -t * 1.6 - p * p * 7
      const wobble = still ? 0 : (1 - settle(spin)) * 1.3
      home.makeRotationZ(turn)
      stamp.position.copy(glow.middle.value)
      stamp.position.z -= wobble * 3
      stamp.rotation.set(wobble, wobble * 0.6, 0)
      stamp.scale.setScalar(lerp(0.3, 1, settle(spin)))
      stamp.updateMatrix()
      put('Rotor', home.premultiply(stamp.matrix), 0.12 + 0.75 * open * flare)
    }
    if (open > 0) {
      mouth.count = deck.count = 1
      mouth.setMatrixAt(0, home.makeTranslation(gate.x, gate.y, -gate.z))
      stamp.position.set(gate.x, 0.055, -gate.z + 1)
      stamp.rotation.set(0, 0, 0)
      stamp.scale.set(10, 1, 9)
      stamp.updateMatrix()
      deck.setMatrixAt(0, stamp.matrix)
      const amount = still ? 0 : clamp(settings.particles ?? 1, 0, 1)
      streaks.count = Math.round(min(1, amount) * (low ? 14 : 40))
    }
    for (const mesh of batches) {
      if (!mesh.count || mesh === streaks) continue
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
  }
  function dispose() {
    closed = true
    request.abort()
    group.removeFromParent()
    for (const mesh of batches) {
      mesh.geometry.dispose()
      mesh.material.dispose()
      mesh.dispose()
    }
  }
  return { update, dispose }
}
