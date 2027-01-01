import * as T from 'three'
import { finish, loadParts } from './arcade-look.js'
import { air, airShader } from './arcade-sky.js'

const { PI, sin, cos, round, hypot } = Math
const tau = PI * 2
const LOOP = 900
const SEA = -0.85
const NEAR = 58

// Set pieces are built in tools/blender/land.py. Everything below is in metres
// on the model's own ground plan: x right, z toward the camera.
//   coast: [x, z, radius, kind] outlines for shallows and foam.
//          kind 0 is the organic island outline, 1 is round, 2 is a square.
//   palms: [x, y, z, scale, turn, tilt]. Their shade is baked into the piece.
const PIECES = {
  Cove: {
    coast: [[0, 0, 10.5, 0]],
    palms: [
      [-2.4, 1.2, -3, 1.12, 10, 0],
      [1.6, 1.24, -4.4, 0.9, 165, 4],
      [-5.8, 0.98, 0.4, 0.74, 30, 6],
    ],
  },
  Atoll: {
    coast: [[0, 0, 6.2, 0]],
    palms: [
      [-0.9, 0.94, -0.9, 0.95, 172, 3],
      [1.3, 1.02, -0.4, 0.76, 8, 8],
    ],
  },
  Cliffs: {
    coast: [
      [0, -2, 10.4, 1],
      [-12, 3, 7.4, 1],
      [10, 5, 6.7, 1],
    ],
    palms: [
      [-2.4, 25.4, -0.6, 0.85, 15, 0],
      [2.8, 25.4, -1.3, 0.66, 160, 5],
    ],
  },
  Arch: {
    coast: [
      [-10.6, 0, 6, 1],
      [11.6, 0, 6, 1],
    ],
    palms: [[-5.6, 15.8, 0.6, 0.86, 20, 4]],
  },
  Light: { coast: [[0, 0, 11.5, 0]], palms: [[6, 0.7, -2.6, 0.8, 190, 4]] },
  Pier: { coast: [[0, 0, 12, 0]], palms: [] },
  Boat: { coast: [[0, 0, 1.5, 1]], palms: [], drift: true },
  Gateau: { coast: [[0, 0, 9.3, 1]], palms: [] },
  Lollies: { coast: [[0, 0, 7, 1]], palms: [] },
  Cones: { coast: [[0, 0, 7, 1]], palms: [] },
  Donut: { coast: [[0, 0, 8.5, 1]], palms: [] },
  Gumdrops: {
    coast: [
      [-3.6, -0.6, 5.2, 1],
      [4.4, -1.6, 4, 1],
      [2, 3.6, 2.6, 1],
    ],
    palms: [],
  },
  Uptown: { coast: [[0, 0, 10.5, 2]], palms: [] },
  Portal: { coast: [[0, 0, 10.5, 2]], palms: [] },
  Arcade: { coast: [[0, 0, 7.5, 2]], palms: [] },
  Donuts: { coast: [[0, 0, 7.5, 2]], palms: [] },
  Needle: { coast: [[0, 0, 7, 2]], palms: [] },
  Crystal: { coast: [[0, 0, 2.9, 1]], palms: [] },
}

// One deliberate group about every 60 m on each side, staggered so that only
// one big silhouette rises at a time. Columns: piece, x, z, turn, scale.
const WORLDS = [
  {
    file: 'beach',
    places: [
      ['Atoll', -31, 26, 0.3],
      ['Cove', 37, 36, -0.15],
      ['Pier', -45, 68, 0.3],
      ['Light', 46, 98, -0.25],
      ['Cliffs', -104, 84, 0.3, 1.15],
      ['Boat', -62, 112, 0.9, 1.5],
      ['Cove', -39, 134, 0.2, 1.05],
      ['Arch', 72, 158, -0.35, 1.1],
      ['Atoll', 32, 168, 2.6],
      ['Cliffs', -64, 196, 0.25],
      ['Boat', 56, 206, -0.7, 1.4],
      ['Cove', 39, 232, -0.1],
      ['Atoll', -32, 250, 1.1],
      ['Cliffs', 84, 274, -0.35, 1.05],
      ['Boat', -66, 276, 0.6, 1.5],
    ],
  },
  {
    file: 'candy',
    places: [
      ['Lollies', -33, 322, 0.35],
      ['Gateau', 39, 340, -0.2],
      ['Gumdrops', -70, 352, 0.2, 1.7],
      ['Cones', -35, 388, 0.25, 1.1],
      ['Donut', 36, 404, -0.3, 1.05],
      ['Gateau', 92, 418, 0.4, 2],
      ['Gateau', -41, 448, 0.9],
      ['Lollies', 34, 466, -0.3, 1.05],
      ['Gateau', -98, 470, 0.2, 2.1],
      ['Donut', -36, 508, 0.5],
      ['Cones', 36, 526, -0.25, 1.15],
      ['Gumdrops', 76, 540, -0.4, 1.8],
      ['Lollies', -34, 566, 0.4, 1.05],
      ['Gateau', 84, 590, 0.1, 1.5],
    ],
  },
  {
    file: 'city',
    places: [
      ['Crystal', -27, 612, 0.2],
      ['Arcade', 37, 630, -0.35],
      ['Uptown', -44, 652, 0.22],
      ['Portal', 92, 668, -0.3, 1.45],
      ['Needle', 52, 694, -0.3],
      ['Donuts', -36, 712, 0.38],
      ['Uptown', -100, 728, 0.3, 1.5],
      ['Crystal', 27, 734, -0.3],
      ['Portal', 44, 768, -0.25],
      ['Arcade', -37, 786, 0.35],
      ['Uptown', 104, 812, -0.3, 1.45],
      ['Needle', -66, 830, 0.3, 0.95],
      ['Donuts', 37, 838, -0.38],
      ['Crystal', -27, 852, 0.1],
      ['Portal', -96, 884, 0.3, 1.4],
    ],
  },
]
const WHEEL = { x: -45, z: 68, turn: 0.3, hub: 18, radius: 14 }
const CABINS = [0xff5a6e, 0xffb82e, 0x35d6a4, 0x7a6bff, 0xff7f45, 0x3fc2ff]
// Dolphins leap in pairs across open water: x, z, direction, delay.
const LEAPS = [
  [30, 66, 1, 0],
  [32.5, 62, 1, 0.07],
  [-31, 168, -1, 0.5],
  [-33.5, 172, -1, 0.57],
]

const waterVertex = `
  varying vec2 sea;
  varying vec3 airRay;
  void main(){
    vec4 w=modelMatrix*vec4(position,1.);
    sea=w.xz;
    airRay=w.xyz-cameraPosition;
    gl_Position=projectionMatrix*viewMatrix*w;
  }`
const waterFragment = `
  varying vec2 sea;
  varying vec3 airRay;
  uniform float seconds,district;
  uniform vec4 coasts[COASTS];
  uniform vec2 turns[COASTS];
  ${airShader}
  float wash(vec2 p){
    return sin(p.x+sin(p.y*.73+1.7))*sin(p.y*1.13+sin(p.x*.61));
  }
  // Metres to the nearest shoreline. Same outline as shore() in land.py.
  float coast(vec2 p){
    float best=60.;
    for(int i=0;i<COASTS;i++){
      vec4 c=coasts[i];
      if(c.z<=0.)break;
      vec2 o=p-c.xy, t=turns[i];
      vec2 q=vec2(o.x*t.x-o.y*t.y,-o.x*t.y-o.y*t.x);
      float l=max(length(q),.001);
      if(l-c.z*1.6>best)continue;
      float d;
      if(c.w>1.5){
        vec2 b=abs(q)-c.z+1.;
        d=length(max(b,0.))+min(max(b.x,b.y),0.)-1.;
      }else{
        float f=1.;
        if(c.w<.5){
          vec2 a=q/l;
          float c2=a.x*a.x-a.y*a.y,s2=2.*a.x*a.y;
          float c3=c2*a.x-s2*a.y,s3=s2*a.x+c2*a.y;
          float s5=s2*c3+c2*s3;
          f+=.07*(s2*.5403+c2*.8415)+.05*(s3*-.5885+c3*.8085)+.03*s5;
        }
        d=l-c.z*f;
      }
      best=min(best,d);
    }
    return best;
  }
  void main(){
    float lane=mod(district-sea.y,900.);
    float sweet=smoothstep(282.,318.,lane)*(1.-smoothstep(582.,618.,lane));
    float neon=smoothstep(582.,618.,lane)*(1.-smoothstep(870.,900.,lane));
    vec3 deep=mix(vec3(.004,.205,.60),vec3(.80,.13,.33),sweet);
    deep=mix(deep,vec3(.022,.010,.125),neon);
    vec3 body=mix(vec3(.010,.42,.83),vec3(.96,.27,.47),sweet);
    body=mix(body,vec3(.060,.026,.29),neon);
    vec3 shoal=mix(vec3(.10,.86,.80),vec3(1.,.62,.70),sweet);
    shoal=mix(shoal,vec3(.10,.30,.78),neon);

    float t=seconds;
    float range=length(airRay);
    vec3 eye=-airRay/range;
    float fine=1.-smoothstep(28.,95.,range);
    vec2 p=sea;
    // Slow rolling swell, then cross chop that fades before it can shimmer.
    vec2 a=vec2(.21,.37),b=vec2(-.33,.24),c=vec2(1.17,.62),d=vec2(-.71,1.43);
    float pa=dot(p,a)+t*.9,pb=dot(p,b)+t*.7;
    float pc=dot(p,c)+t*1.7+sin(pa),pd=dot(p,d)+t*2.1+sin(pb)*1.3;
    vec2 slope=.10*(a*cos(pa)+b*cos(pb))+fine*.055*(c*cos(pc)+d*cos(pd));
    vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
    float swell=.5+.25*(sin(pa)+sin(pb));
    float patches=.5+.5*wash(p*.062+t*.02);
    vec3 col=mix(deep,body,.30+.42*swell*(.6+.4*patches)+.22*patches);

    // Lit wave backs drawn as soft broken strokes.
    float stroke=sin(pc*.9+wash(p*.35)*1.6)*.5+sin(pd*.55)*.5;
    col=mix(col,mix(body,shoal,.55),fine*.34*smoothstep(.50,1.,stroke)*(1.-.45*sweet));

    float edge=coast(p);
    float wobble=.30*wash(p*.9+vec2(t*.35,-t*.22))+.14*sin(pc);
    float near=max(edge,0.);
    col=mix(col,shoal,.92*exp(-near/3.1));
    // A solid lip of foam, then two lines that roll in and dissolve.
    float foam=1.-smoothstep(.16,.50,edge+wobble*.8);
    float roll=fract(near*.24+t*.13);
    float lace=smoothstep(-.35,.35,wash(p*1.7+t*.3));
    foam=max(foam,smoothstep(.74,.82,roll)*(1.-smoothstep(.86,.97,roll))*lace*(1.-smoothstep(1.2,5.4,near))*.85);
    float rail=abs(p.x)-17.;
    foam=max(foam,(1.-smoothstep(.10,.34,rail+wobble*.5))*step(-2.,rail)*.7);
    vec3 froth=mix(vec3(.90,1.,1.),vec3(1.,.93,.90),sweet);
    froth=mix(froth,vec3(.20,1.15,1.35),neon);
    col=mix(col,froth*.92,foam*(.94-.2*neon));

    // Grazing views pick up the sky. Sun and neon leave broken glitter.
    float facing=clamp(dot(n,eye),0.,1.);
    float fresnel=.02+.98*pow(1.-facing,5.);
    vec3 mirror=sRGBTransferEOTF(vec4(airColor(.16+.3*slope.x),1.)).rgb;
    col=mix(col,mirror,fresnel*(.62-.34*sweet)*(1.-foam));
    vec3 sun=normalize(vec3(-.52,.21,-.83));
    vec3 ripple=normalize(vec3(-slope.x*3.1,1.,-slope.y*3.1));
    float glint=max(dot(reflect(-eye,ripple),sun),0.);
    float sparkle=smoothstep(.55,1.,wash(p*vec2(2.3,3.7)+vec2(t*1.3,-t*.9))*wash(p*1.9-t*.7)+.25);
    col+=vec3(1.,.93,.74)*(pow(glint,22.)*.16+pow(glint,80.)*sparkle*1.9)*(1.-neon);
    if(neon>.001){
      float streak=smoothstep(.25,1.,wash(vec2(p.x*.42,p.y*.085+t*.05)))*(.55+.45*sin(pc));
      vec3 sign=mix(vec3(1.,.10,.62),vec3(.05,.80,1.),smoothstep(-.4,.4,sin(p.x*.13+p.y*.021)));
      col+=sign*streak*neon*.30*fine;
      col+=sign*.34*neon*exp(-near/2.4);
    }
    vec3 behind=airColor(airRay.y/range);
    #ifndef DIRECT
      col=mix(col,sRGBTransferEOTF(vec4(behind,1.)).rgb,smoothstep(38.,178.,range));
    #endif
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #ifdef DIRECT
      // Low quality draws straight to the screen, where the sky skips tone mapping.
      gl_FragColor.rgb=mix(gl_FragColor.rgb,behind,smoothstep(34.,140.,range));
    #endif
  }`

function lagoon(count, low) {
  const uniforms = {
    ...air,
    district: { value: 0 },
    seconds: { value: 0 },
    coasts: { value: Array.from({ length: count }, () => new T.Vector4()) },
    turns: { value: Array.from({ length: count }, () => new T.Vector2(1, 0)) },
  }
  const mesh = new T.Mesh(
    new T.PlaneGeometry(520, 300).rotateX(-PI / 2),
    new T.ShaderMaterial({
      uniforms,
      defines: { COASTS: count, ...(low && { DIRECT: 1 }) },
      vertexShader: waterVertex,
      fragmentShader: waterFragment,
    }),
  )
  mesh.position.y = SEA
  mesh.frustumCulled = false
  return mesh
}

// Scenery loses contrast early and lands exactly on the sky colour behind it,
// so hoops and pickups always sit in front of something quieter.
function airy(material, low) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, air)
    shader.vertexShader = shader.vertexShader
      .replace('#include <fog_pars_vertex>', 'varying vec3 airRay;')
      .replace('#include <fog_vertex>', 'airRay=mvPosition.xyz*mat3(viewMatrix);')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <fog_pars_fragment>', `varying vec3 airRay;${airShader}`)
      .replace(
        '#include <fog_fragment>',
        `float range=length(airRay);
        vec3 behind=airColor(airRay.y/range);
        ${low ? '' : 'behind=sRGBTransferEOTF(vec4(behind,1.)).rgb;'}
        gl_FragColor.rgb=mix(gl_FragColor.rgb,behind,smoothstep(${low ? '30.,132.' : '34.,182.'},range));`,
      )
  }
  return material
}

const spot = new T.Vector3(),
  size = new T.Vector3(),
  turnBy = new T.Quaternion(),
  euler = new T.Euler()
function pose(target, x, y, z, s = 1, turn = 0, tilt = 0, pitch = 0) {
  return target.compose(
    spot.set(x, y, z),
    turnBy.setFromEuler(euler.set(pitch, turn, tilt, 'YXZ')),
    size.set(s, s, s),
  )
}

export function createLand(scene, settings = {}) {
  const low = settings.quality === 'low'
  const ahead = low ? 130 : 184
  const root = new T.Group()
  root.name = 'Scenery'
  scene.add(root)
  const water = lagoon(low ? 5 : 10, low)
  root.add(water)
  const abort = new AbortController()
  const materials = new Map()
  const batches = new Map()
  const coasts = []
  let closed = false,
    dirty = true,
    wheel

  function material(name, far) {
    // Far twins are one plain satin skin, which skips the clearcoat pass.
    const key = far && name !== 'glow' ? 'far' : name
    if (!materials.has(key)) {
      const made = key === 'far' ? finish('matte', { roughness: 0.66 }) : finish(name)
      materials.set(key, airy(made, low))
    }
    return materials.get(key)
  }

  // A batch holds every placement of one model and a near and far mesh set.
  function put(name, matrix, z, drift) {
    if (!batches.has(name)) batches.set(name, { items: [], lods: [null, null], shown: [[], []] })
    batches.get(name).items.push({ matrix, z, drift, x: matrix.elements[12], far: true })
  }
  for (const { places } of WORLDS)
    for (const [name, x, z, turn = 0, s = 1] of places) {
      const { coast, palms, drift } = PIECES[name]
      const base = pose(new T.Matrix4(), x, SEA, -z, s, turn)
      put(name, base, z, drift ? z * 1.7 : 0)
      for (const [px, py, pz, ps, yaw, tilt] of palms) {
        const local = pose(
          new T.Matrix4(),
          px,
          py,
          pz,
          ps,
          T.MathUtils.degToRad(yaw),
          T.MathUtils.degToRad(tilt),
        )
        const at = base.clone().multiply(local)
        put('Palm', at, -at.elements[14], 0)
      }
      for (const [cx, cz, r, kind] of coast) {
        spot.set(cx, 0, cz).applyMatrix4(base)
        coasts.push({ x: spot.x, z: -spot.z, r: r * s, kind, turn })
      }
    }

  const fresh = []
  function instanced(parts, far, count) {
    const shared = new T.InstancedBufferAttribute(new Float32Array(count * 16), 16)
    shared.setUsage(T.DynamicDrawUsage)
    return parts.map((part) => {
      const mesh = new T.InstancedMesh(part.geometry, material(part.finish, far), 1)
      mesh.instanceMatrix = shared
      mesh.count = 0
      mesh.frustumCulled = false
      if (part.finish === 'glass') mesh.renderOrder = 3
      root.add(mesh)
      fresh.push(mesh)
      return mesh
    })
  }
  function fill(models) {
    for (const [name, batch] of batches) {
      if (!models[name]) continue
      const wanted = low ? [null, models[name + '_far']] : [models[name], models[name + '_far']]
      const box = new T.Box3()
      for (const { geometry } of wanted[1]) {
        geometry.computeBoundingBox()
        box.union(geometry.boundingBox)
      }
      for (const item of batch.items) {
        // The margin covers drift and a few frames between visibility checks.
        item.bounds = box.clone().applyMatrix4(item.matrix).expandByScalar(4)
        item.reach = hypot(box.max.x - box.min.x, box.max.z - box.min.z) * 0.5
      }
      batch.lods = wanted.map((parts, i) => parts && instanced(parts, i === 1, batch.items.length))
    }
    if (models.Rim) {
      wheel = ['', '_far'].map((suffix, i) => {
        if (low && i === 0) return null
        const rim = instanced(models['Rim' + suffix], i === 1, 1)
        const cabins = instanced(models['Cabin' + suffix], i === 1, 16)
        const tints = new T.InstancedBufferAttribute(new Float32Array(48), 3)
        for (let k = 0; k < 16; k++) new T.Color(CABINS[k % 6]).toArray(tints.array, k * 3)
        for (const mesh of cabins)
          if (mesh.material.name !== 'satin' || i === 1) mesh.instanceColor = tints
        return { rim, cabins }
      })
    }
    if (models.Dolphin)
      dolphins = instanced(low ? models.Dolphin_far : models.Dolphin, low, LEAPS.length)
    // Unused variants never reach the GPU.
    const used = new Set(root.children.map((mesh) => mesh.geometry))
    for (const parts of Object.values(models))
      for (const { geometry } of parts) if (!used.has(geometry)) geometry.dispose()
    dirty = true
  }
  let dolphins
  ;(async () => {
    for (const { file } of WORLDS) {
      const path = `${import.meta.env.BASE_URL}arcade/land/${file}.glb`
      const models = await loadParts(path, abort.signal)
      if (closed) {
        for (const parts of Object.values(models)) for (const part of parts) part.geometry.dispose()
        return
      }
      fill(models)
    }
  })().catch((error) => {
    if (!closed) console.warn('Scenery unavailable', error.message)
  })

  const frustum = new T.Frustum()
  const projection = new T.Matrix4()
  const bounds = new T.Box3()
  const eye = new T.Vector3()
  const gaze = new T.Quaternion()
  const matrix = new T.Matrix4(),
    sway = new T.Matrix4(),
    hub = new T.Matrix4()
  let aspect,
    fov,
    previous = -Infinity
  const nearest = (z, at) => LOOP * round((at - z) / LOOP)
  function show(meshes, count) {
    for (const mesh of meshes) {
      mesh.count = count
      mesh.visible = count > 0
    }
    if (count) meshes[0].instanceMatrix.needsUpdate = true
  }

  // Pick what is visible, and which version of it, when the view has moved.
  function survey(z, shift, camera) {
    const at = z + shift
    for (const batch of batches.values()) {
      batch.shown[0].length = batch.shown[1].length = 0
      if (!batch.lods[1]) continue
      for (const item of batch.items) {
        const offset = nearest(item.z, at) - shift
        const gap = item.z + offset - z
        if (gap < -12 - item.reach || gap > ahead + item.reach) continue
        if (camera) {
          bounds.copy(item.bounds)
          bounds.min.z -= offset
          bounds.max.z -= offset
          if (!frustum.intersectsBox(bounds)) continue
        }
        const range = hypot(item.x - eye.x, item.z + offset + eye.z) - item.reach * 0.7
        // A few metres of slack stop a piece flickering between versions.
        item.far = low || range > (item.far ? NEAR : NEAR + 5)
        item.offset = offset
        batch.shown[item.far ? 1 : 0].push(item)
      }
      batch.lods.forEach((meshes, i) => {
        if (!meshes) return
        const { array } = meshes[0].instanceMatrix
        batch.shown[i].forEach((item, k) => {
          item.matrix.toArray(array, k * 16)
          array[k * 16 + 14] -= item.offset
        })
        show(meshes, batch.shown[i].length)
      })
    }
    // Hand the closest shorelines to the water.
    const { coasts: slots, turns } = water.material.uniforms
    const close = []
    for (const c of coasts) {
      const world = c.z + nearest(c.z, at) - shift
      const gap = world - z
      if (gap > -30 && gap < 130) close.push({ ...c, world, rank: hypot(c.x - eye.x, gap) - c.r })
    }
    close.sort((a, b) => a.rank - b.rank)
    slots.value.forEach((slot, i) => {
      const c = close[i]
      if (!c) return slot.set(0, 0, 0, 0)
      slot.set(c.x, -c.world, c.r, c.kind)
      turns.value[i].set(cos(c.turn), sin(c.turn))
    })
  }

  function update({ run, clock, camera }) {
    const z = run.z,
      t = settings.reduced ? 0 : clock
    const shift = run.zoneOffset || 0
    const { district, seconds } = water.material.uniforms
    if (district.value !== shift) dirty = true
    district.value = shift
    seconds.value = t
    water.position.z = -z - 84
    const moved =
      camera &&
      (aspect !== camera.aspect ||
        Math.abs(camera.fov - fov) > 0.5 ||
        eye.distanceToSquared(camera.position) > 4 ||
        Math.abs(gaze.dot(camera.quaternion)) < 0.99998)
    if (dirty || moved || Math.abs(z - previous) > 2.4) {
      previous = z
      dirty = false
      if (camera) {
        aspect = camera.aspect
        fov = camera.fov
        eye.copy(camera.position)
        gaze.copy(camera.quaternion)
        frustum.setFromProjectionMatrix(
          projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
        )
      }
      survey(z, shift, camera)
    }

    // Boats rock on the swell.
    for (const batch of batches.values()) {
      if (!batch.items[0].drift || !batch.lods[1]) continue
      batch.lods.forEach((meshes, i) => {
        if (!meshes || !batch.shown[i].length) return
        batch.shown[i].forEach((item, k) => {
          const a = t * 0.9 + item.drift
          pose(
            sway,
            0,
            0.12 * sin(a * 1.3),
            0,
            1,
            0.05 * sin(a * 0.4),
            0.05 * sin(a),
            0.03 * cos(a * 0.8),
          )
          matrix.copy(item.matrix).multiply(sway)
          matrix.elements[14] -= item.offset
          matrix.toArray(meshes[0].instanceMatrix.array, k * 16)
        })
        meshes[0].instanceMatrix.needsUpdate = true
      })
    }

    if (wheel) {
      const world = WHEEL.z + nearest(WHEEL.z, z + shift) - shift
      const gap = world - z
      const visible = gap > -26 && gap < ahead
      const far = low || hypot(WHEEL.x - eye.x, world + eye.z) > 62
      wheel.forEach((set, i) => {
        if (!set) return
        const on = visible && i === (far ? 1 : 0)
        show(set.rim, on ? 1 : 0)
        show(set.cabins, on ? 16 : 0)
        if (!on) return
        const spin = t * 0.16
        pose(hub, WHEEL.x, SEA + WHEEL.hub, -world, 1, WHEEL.turn)
        matrix
          .copy(hub)
          .multiply(pose(sway, 0, 0, 0, 1, 0, spin))
          .toArray(set.rim[0].instanceMatrix.array)
        for (let k = 0; k < 16; k++) {
          const a = (k * tau) / 16 + spin
          const swing = 0.07 * sin(t * 1.1 + k * 1.9)
          pose(sway, WHEEL.radius * cos(a), WHEEL.radius * sin(a), 0, 1, 0, swing)
          matrix
            .copy(hub)
            .multiply(sway)
            .toArray(set.cabins[0].instanceMatrix.array, k * 16)
        }
      })
    }

    if (dolphins) {
      let count = 0
      const { array } = dolphins[0].instanceMatrix
      for (const [x, at, side, delay] of LEAPS) {
        const world = at + nearest(at, z + shift) - shift
        if (world - z < -14 || world - z > ahead * 0.7) continue
        const a = settings.reduced ? 0.46 : (t * 0.2 + delay) % 1
        const u = a / 0.55
        if (u > 1) continue
        const rise = 6.4 * (1 - 4 * (u - 0.5) ** 2) - 2.4
        pose(
          matrix,
          x + side * u * 9,
          rise,
          -world - 14 * (u - 0.5),
          0.9,
          PI - side * 0.57,
          0,
          -Math.atan(3.1 * (0.5 - u)),
        )
        matrix.toArray(array, count++ * 16)
      }
      show(dolphins, count)
    }

    // Draw new models once, scaled to nothing, so they are already on the GPU
    // before the track reaches them.
    for (const mesh of fresh.splice(0)) {
      if (mesh.count) continue
      mesh.instanceMatrix.array.fill(0, 0, 16)
      mesh.instanceMatrix.needsUpdate = true
      mesh.count = 1
      mesh.visible = true
      dirty = true
    }
  }

  function dispose() {
    closed = true
    abort.abort()
    root.removeFromParent()
    root.traverse((node) => {
      node.geometry?.dispose()
      if (node.isInstancedMesh) node.dispose()
    })
    for (const m of materials.values()) m.dispose()
    water.material.dispose()
  }
  return { update, dispose }
}
