import * as T from 'three'
import { finish, loadParts } from './arcade-look.js'

// A painted cirrus layer, a few big cumulus clouds and the whale airship move
// at different speeds. Everything here follows the viewer, so the sky has no
// edge even on long runs.
// The gradient behind everything. Scenery fades toward this same colour, so
// far islands and towers melt into the sky instead of into a flat fog.
export const air = { mist: { value: new T.Color() }, candy: { value: 0 }, night: { value: 0 } }
export const airShader = `
  uniform vec3 mist;
  uniform float candy, night;
  vec3 airColor(float up) {
    float h=max(up,0.);
    vec3 zenith=mix(vec3(.018,.24,.81),vec3(.39,.19,.84),candy);
    vec3 middle=mix(vec3(.04,.697,1.),vec3(.985,.426,.733),candy);
    zenith=mix(zenith,vec3(.075,.018,.29),night);
    middle=mix(middle,vec3(.29,.12,.677),night);
    vec3 col=mix(mist,middle,smoothstep(-.075,.225,h));
    col=mix(col,zenith,smoothstep(.175,.78,h));
    return mix(mist,col,smoothstep(-.04,.072,up));
  }
`
const skyVertex = `
  varying vec3 ray;
  void main() {
    ray=position;
    vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=p.xyww;
  }
`
const skyFragment = `
  varying vec3 ray;
  uniform sampler2D deck;
  uniform float painted, time, portrait;
  ${airShader}

  // Solar pinwheel, rainbow bridge, then a giant gas planet as the racer
  // climbs through the last district. Coordinates live on the celestial
  // sphere rather than in screen space so the camera can bank freely.
  vec3 skyLight(vec3 d) {
    float h=max(d.y,0.);
    vec3 col=airColor(d.y);
    float drift=time*.006;
    vec2 uv=.5+mat2(cos(drift),sin(drift),-sin(drift),cos(drift))*vec2(d.x,-d.z)*.465/(1.+h);
    vec3 cloud=texture2D(deck,uv).rgb;
    float cover=smoothstep(.34,.85,cloud.r)*painted*smoothstep(.055,.32,h);
    vec3 tint=mix(vec3(1.),vec3(1.28,.837,.933),candy);
    tint=mix(tint,vec3(.60,.28,.94),night);
    col=mix(col,cloud*tint,cover*(.8-.5*night));
    vec2 p=d.xy;
    vec2 sun=p-vec2(-.525+.353*portrait,.185+.096*portrait);
    float dist=length(sun);
    float spokes=cos(atan(sun.y,sun.x+.00001)*26.+time*.21);
    float light=1.-night;
    col+=vec3(.17,.12,.055)*smoothstep(.15,.95,spokes)*.7*light*(1.-smoothstep(.04,.53,dist));
    col=mix(col,vec3(1.,.924,.62),(.51*exp(-dist*8.)+.44*exp(-dist*26.))*light);
    col=mix(col,vec3(1.,1.,.94),(1.-smoothstep(.045,.049,dist))*light);
    if(candy>.001) {
      float arc=(length(p-vec2(.313,-.244))-.616)*14.;
      vec3 rainbow=.74+.26*cos(arc*6.2+vec3(0.,-1.95,-4.1));
      float band=smoothstep(.0,.07,arc)*(1.-smoothstep(.95,1.,arc));
      col=mix(col,rainbow,band*(.86-.4*cover)*candy);
    }
    if(night>.001) {
      vec2 cell=p*31.;
      vec2 idx=floor(cell);
      float star=fract(sin(dot(idx,vec2(68.153,71.895)))*1248.59);
      vec2 s=abs(fract(cell)-vec2(star*.73+.14,fract(star*5.17)*.72+.13));
      float shine=1.-smoothstep(.0,.23,max(s.x,s.y)+min(s.x,s.y)*4.);
      col+=vec3(.87,.98,1.)*shine*smoothstep(.73,.81,star)*(.82+.18*sin(time*2.+star*134.))*night;
      vec2 center=p-vec2(-.151+.047*portrait,.164+.072*portrait);
      vec2 q=mat2(.935,.354,-.354,.935)*center/(.096-.032*portrait);
      float rr=dot(q,q);
      float r=length(q*vec2(1.,3.79));
      float ring=smoothstep(1.18,1.23,r)*(1.-smoothstep(1.94,2.,r));
      ring*=.44+.56*step(.16,fract(r*5.));
      vec3 rings=mix(vec3(.48,1.,1.),vec3(1.,.757,.464),smoothstep(1.22,1.45,r));
      vec3 gas=col+vec3(.36,.115,.315)*exp(-rr*.5);
      float z=sqrt(max(0.,1.-rr));
      float strip=q.y+.088*z+.024*sin(6.*q.x+time*.51);
      vec3 body=mix(vec3(.922,.218,.473),vec3(1.,.908,.511),.47+.32*sin(strip*16.)+.21*sin(strip*29.));
      float facing=dot(vec3(q,z),vec3(-.71,.64,.27));
      body=mix(body,vec3(.365,.189,.738),1.-smoothstep(-.36,.02,facing));
      body+=vec3(.174,.147,.23)*pow(1.-z,3.);
      gas=mix(gas,rings,ring);
      gas=mix(gas,body,1.-smoothstep(.964,1.025,rr));
      if(q.y<0.)gas=mix(gas,rings,ring);
      col=mix(col,gas,night);
    }
    return mix(mist,col,smoothstep(-.04,.072,d.y));
  }
  void main() {
    gl_FragColor=sRGBTransferEOTF(vec4(skyLight(normalize(ray)),1.));
    #include <colorspace_fragment>
  }
`

const cloudVertex = `
  varying float height,light,crease,rim;
  varying vec3 airRay;
  void main() {
    vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
    vec3 n=normalize(mat3(instanceMatrix)*normal);
    airRay=w.xyz-cameraPosition;
    height=clamp(position.y*2.4,0.,1.);
    light=dot(n,normalize(vec3(-.5,.83,.23)));
    crease=color.r;
    rim=clamp(-dot(n,normalize(airRay)),0.,1.);
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`
const cloudFragment = `
  varying float height,light,crease,rim;
  varying vec3 airRay;
  ${airShader}
  void main() {
    float up=normalize(airRay).y;
    float c=clamp(.34+.40*light+.36*height,0.,1.)*mix(.42,1.,crease);
    vec3 shade=mix(vec3(.47,.73,.97),vec3(.80,.47,.87),candy);
    vec3 mid=mix(vec3(.84,.95,1.),vec3(1.,.78,.86),candy);
    vec3 tip=mix(vec3(1.,1.,.985),vec3(1.,.965,.86),candy);
    shade=mix(shade,vec3(.20,.12,.52),night);
    mid=mix(mid,vec3(.43,.24,.76),night);
    tip=mix(tip,vec3(.74,.55,.97),night);
    vec3 col=mix(shade,mid,smoothstep(.12,.58,c));
    col=mix(col,tip,smoothstep(.55,.92,c));
    // Thin edges let the sky through, and low banks sink into the haze.
    float thin=1.-smoothstep(.0,.30,rim);
    float sink=(1.-smoothstep(.02,.20,up))*.46+(1.-height)*.10;
    col=mix(col,airColor(up),clamp(max(thin*.5,sink),0.,1.));
    gl_FragColor=sRGBTransferEOTF(vec4(col,1.));
    #include <colorspace_fragment>
  }
`

// Clouds sit just inside the distance where scenery has fully faded, so a
// faded island never cuts a hole in one. Columns: shape, heading and height
// in degrees, width in metres, drift speed. Low banks are wide and slow.
const CLOUDS = [
  [0, -66, 4.5, 62, 0.5],
  [2, -37, 3.6, 54, 0.55],
  [2, 9, 3.2, 46, 0.5],
  [0, 31, 4.2, 66, 0.6],
  [1, 63, 5, 58, 0.5],
  [1, -48, 17, 42, 1],
  [2, -12, 21, 34, 1.15],
  [0, 21, 17.5, 48, 1],
  [1, 54, 19, 46, 1.1],
  [0, -72, 29, 50, 1.5],
  [2, 4, 32, 44, 1.6],
  [0, 42, 31, 56, 1.5],
]
const WRAP = 84

const haze = [0x9cebf5, 0xffc6bb, 0x8d75e7].map((hex) => new T.Color(hex))
const { smoothstep } = T.MathUtils

// The whale flies under the stage lights with a touch of air in front of it.
// The tail beats, and everything above the back ripples with the pennant.
function aloft(name, low, time) {
  const material = finish(name, { fog: false })
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, air, { time })
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float time;varying float airUp;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float tail=smoothstep(-1.5,-10.,position.x);
        float flag=smoothstep(3.6,4.4,position.y)*smoothstep(.8,-2.4,position.x)*(1.-tail);
        transformed.y+=tail*1.15*sin(time*1.9+position.x*.22);
        transformed.z+=flag*.30*sin(time*6.+position.x*3.);`,
      )
      .replace('#include <fog_vertex>', 'airUp=normalize(mvPosition.xyz*mat3(viewMatrix)).y;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying float airUp;${airShader}`)
      .replace(
        '#include <fog_fragment>',
        `vec3 behind=airColor(airUp);
        ${low ? '' : 'behind=sRGBTransferEOTF(vec4(behind,1.)).rgb;'}
        gl_FragColor.rgb=mix(gl_FragColor.rgb,behind,.15);`,
      )
  }
  return material
}

export function createSky(scene, settings) {
  const group = new T.Group()
  group.name = 'Sky'
  scene.add(group)
  const low = settings.quality === 'low'
  let disposed = false
  const skyColor = new T.Color()
  const uniforms = {
    ...air,
    portrait: { value: 0 },
    time: { value: 0 },
    painted: { value: 0 },
    deck: { value: null },
  }
  const sky = new T.Mesh(
    new T.BoxGeometry(2, 2, 2),
    new T.ShaderMaterial({
      side: T.BackSide,
      vertexShader: skyVertex,
      fragmentShader: skyFragment,
      depthWrite: false,
      uniforms,
    }),
  )
  sky.frustumCulled = false
  sky.renderOrder = 100
  group.add(sky)
  const base = import.meta.env?.BASE_URL ?? './'
  const paint = new T.TextureLoader().load(
    base + 'skies/cirrus.webp',
    (texture) => {
      if (disposed) return texture.dispose()
      uniforms.deck.value = texture
      uniforms.painted.value = 1
    },
    undefined,
    () => {
      /* The procedural sky can render without this layer. */
    },
  )
  const clouds = new T.ShaderMaterial({
    vertexShader: cloudVertex,
    fragmentShader: cloudFragment,
    uniforms,
    vertexColors: true,
  })
  const coat = []
  const banks = []
  const abort = new AbortController()
  const reach = low ? 128 : 172
  const spread = low ? CLOUDS.filter((_, i) => i % 3 !== 1) : CLOUDS
  let whale
  loadParts(base + 'arcade/sky/sky.glb', abort.signal)
    .then((models) => {
      const pick = (name) => models[name + (low ? '_far' : '')]
      const keep = new Set()
      if (!disposed) {
        whale = new T.Group()
        for (const part of pick('Whale')) {
          const material = aloft(part.finish, low, uniforms.time)
          coat.push(material)
          keep.add(part.geometry)
          const mesh = new T.Mesh(part.geometry, material)
          mesh.frustumCulled = false
          whale.add(mesh)
        }
        group.add(whale)
        ;['CloudA', 'CloudB', 'CloudC'].forEach((name, shape) => {
          const [{ geometry }] = pick(name)
          const rows = spread.filter((row) => row[0] === shape)
          const mesh = new T.InstancedMesh(geometry, clouds, rows.length)
          keep.add(geometry)
          mesh.frustumCulled = false
          mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
          banks.push({ mesh, rows })
          group.add(mesh)
        })
      }
      for (const parts of Object.values(models))
        for (const { geometry } of parts) if (!keep.has(geometry)) geometry.dispose()
    })
    .catch(() => {
      /* The gradient and cirrus stand on their own. */
    })
  const dummy = new T.Object3D()
  return {
    update({ camera, clock, run }) {
      const z = Math.max(0, run.z + (run.zoneOffset || 0))
      const clockTime = settings.reduced ? 0 : clock
      // The track changes every 300 m. Start the sky crossfade while the
      // upcoming biome is still behind haze, and finish as it reaches us.
      const district = Math.floor((z + 26) / 300) % 3
      const ahead = (district + 1) % 3
      const blend = smoothstep((z + 26) % 300, 238, 300)
      const phone = smoothstep(1 / camera.aspect, 1, 2.1)
      uniforms.portrait.value = phone
      uniforms.time.value = clockTime
      uniforms.candy.value = district === 1 ? 1 - blend : ahead === 1 ? blend : 0
      uniforms.night.value = district === 2 ? 1 - blend : ahead === 2 ? blend : 0
      skyColor.copy(haze[district]).lerp(haze[ahead], blend)
      if (scene.fog) scene.fog.color.copy(skyColor)
      uniforms.mist.value.copy(skyColor).convertLinearToSRGB()
      group.position.copy(camera.position)
      const parallax = camera.position.x * 0.16
      for (const { mesh, rows } of banks) {
        rows.forEach(([, heading, height, width, speed], i) => {
          // Clouds wrap well outside the widest view, so none ever pops.
          const turn = heading + speed * (z * 0.011 + clockTime * 0.11)
          const a = T.MathUtils.degToRad(T.MathUtils.euclideanModulo(turn + WRAP, WRAP * 2) - WRAP)
          const size = (width * reach) / 172
          dummy.position.set(
            Math.sin(a) * reach - parallax,
            Math.tan(T.MathUtils.degToRad(height)) * reach,
            -Math.cos(a) * reach,
          )
          dummy.rotation.y = -a
          dummy.scale.set(size, size * (height > 10 ? 1 : 0.82), size * 0.7)
          dummy.updateMatrix()
          mesh.setMatrixAt(i, dummy.matrix)
        })
        mesh.instanceMatrix.needsUpdate = true
      }
      if (whale) {
        const t = clockTime * 0.3 + z * 0.009
        const flying = smoothstep(z, 0, 35)
        // Keep the same angular size at either cloud distance.
        const k = low ? 0.84 : 1.28
        whale.scale.setScalar((1.02 + flying * 0.2 - phone * 0.3) * k)
        whale.position.set(
          (28 + (2 + 4 * flying) * Math.sin(t) - phone * 16 + flying * (13 - phone * 11) - parallax) * k,
          (22 + 1.8 * Math.cos(2.3 * t) - camera.position.y * 0.2 + phone * 13 - flying * 3) * k,
          -96 * k,
        )
        whale.rotation.set(
          0.05 * Math.cos(t),
          -2.98 + 0.14 * Math.sin(t),
          0.05 * Math.sin(2.5 * t),
          'YXZ',
        )
      }
    },
    dispose() {
      disposed = true
      group.removeFromParent()
      abort.abort()
      for (const { mesh } of banks) {
        mesh.dispose()
        mesh.geometry.dispose()
      }
      whale?.children.forEach((mesh) => mesh.geometry.dispose())
      for (const material of coat) material.dispose()
      clouds.dispose()
      paint.dispose()
      sky.geometry.dispose()
      sky.material.dispose()
    },
  }
}
