import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

// A rotating layer of the existing painted cirrus, distant 3D billows and a
// balloon parade fly at different apparent speeds. Sky geometry follows the
// viewer, so there is no finite edge to the course, even on long runs.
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
  uniform float candy, night, painted, time, portrait;
  uniform vec3 mist;

  // Solar pinwheel, rainbow bridge, then a giant gas planet as the racer
  // climbs through the last district. Coordinates live on the celestial
  // sphere rather than in screen space so the camera can bank freely.
  vec3 skyLight(vec3 d) {
    float h=max(d.y,0.);
    vec3 zenith=mix(vec3(.018,.24,.81),vec3(.39,.19,.84),candy);
    vec3 middle=mix(vec3(.04,.697,1.),vec3(.985,.426,.733),candy);
    zenith=mix(zenith,vec3(.075,.018,.29),night);
    middle=mix(middle,vec3(.29,.12,.677),night);
    vec3 col=mix(mist,middle,smoothstep(-.075,.225,h));
    col=mix(col,zenith,smoothstep(.175,.78,h));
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
    col+=vec3(.17,.12,.055)*smoothstep(.15,.95,spokes)*light*(1.-smoothstep(.04,.53,dist));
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
  varying float height;
  varying float light;
  void main() {
    height=position.y+.5;
    light=dot(normalize(mat3(instanceMatrix)*normal),vec3(-.5,.83,.23));
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
  }
`
const cloudFragment = `
  uniform float candy, night;
  varying float height,light;
  void main() {
    float c=clamp(light*.186+height*.928,.0,1.);
    vec3 base=mix(vec3(.501,.764,.985),vec3(.767,.435,.908),candy);
    vec3 mid=mix(vec3(.83,.957,1.),vec3(1.,.79,.837),candy);
    vec3 tip=mix(vec3(1.,1.,.975),vec3(1.,.973,.781),candy);
    base=mix(base,vec3(.223,.142,.555),night);
    mid=mix(mid,vec3(.55,.289,.826),night);
    tip=mix(tip,vec3(.842,.626,.99),night);
    vec3 col=mix(base,mid,smoothstep(.0,.53,c));
    col=mix(col,tip,smoothstep(.53,.78,c));
    gl_FragColor=sRGBTransferEOTF(vec4(col,1.));
    #include <colorspace_fragment>
  }
`
const floatVertex = `
  uniform float time, candy, night;
  varying vec3 tint;
  void main() {
    vec3 p=position;
    float tail=smoothstep(8.,21.,-p.z);
    p.y+=tail*2.6*sin(.182*p.z+time*2.1);
    p.x+=tail*1.4*cos(.213*p.z+time*2.1);
    p.y+=smoothstep(5.,10.,p.y)*.35*sin(p.z+time*4.);
    vec3 n=normalize(mat3(modelMatrix)*normal);
    float lum=.625+.42*dot(n,vec3(-.54,.756,.369));
    float rim=pow(1.-abs(dot(normalize(normalMatrix*normal),vec3(0.,0.,1.))),4.);
    vec3 skin=mix(color,color.brg,candy*.89);
    skin=mix(skin,color.gbr*vec3(.61,1.,1.)+vec3(.084,.0,.57),night);
    tint=skin*lum+vec3(.09,.17,.32)*(.175+.21*rim);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`
const floatFragment = `
  varying vec3 tint;
  void main() {
    gl_FragColor=vec4(tint,1.);
    #include <colorspace_fragment>
  }
`

const haze = [0x9cebf5, 0xffc6bb, 0x8d75e7].map((hex) => new T.Color(hex))
const { smoothstep } = T.MathUtils

export function createSky(scene, settings) {
  const group = new T.Group()
  group.name = 'Skies and parade balloon'
  scene.add(group)
  const low = settings.quality === 'low'
  let disposed = false
  const skyColor = new T.Color()
  const uniforms = {
    portrait: { value: 0 },
    mist: { value: new T.Color() },
    candy: { value: 0 },
    night: { value: 0 },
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
  })
  const airship = new T.ShaderMaterial({
    vertexShader: floatVertex,
    fragmentShader: floatFragment,
    uniforms,
    vertexColors: true,
  })
  const banks = []
  let whale
  const count = low ? 4 : 8
  new GLTFLoader().load(
    base + 'arcade/sky/parade.glb',
    (asset) => {
      asset.scene.traverse((node) => {
        if (!node.isMesh) return
        node.material.dispose()
        if (disposed) return node.geometry.dispose()
        if (node.name === 'Parade') {
          whale = new T.Mesh(node.geometry, airship)
          group.add(whale)
        } else {
          const bank = new T.InstancedMesh(node.geometry, clouds, count)
          bank.frustumCulled = false
          bank.instanceMatrix.setUsage(T.DynamicDrawUsage)
          banks.push(bank)
          group.add(bank)
        }
      })
    },
    undefined,
    () => {
      /* The sky and cirrus remain visible without the optional models. */
    },
  )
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
      // The cloud banks sit beyond playable objects and scenery.
      group.scale.setScalar(Math.min(3, camera.far / 210))
      const parallax = camera.position.x * 0.18
      const rise = camera.position.y * 0.23
      for (let j = 0; j < banks.length; j++) {
        const batch = banks[j]
        batch.count = 0
        for (let k = 0; k < count; k++) {
          const i = 3 * k + j
          const lane = i % 4
          const layer = Math.floor(i / 4)
          const travel = (layer * 0.415 + lane * 0.231 + z * 0.00091 + clockTime * 0.007) % 1
          const fade = smoothstep(travel, 0, 0.142) * (1 - smoothstep(travel, 0.77, 1))
          if (fade < 0.01) continue
          const depth = 155 - travel * 65
          const heading = (lane - 1.5) * 0.502 + 0.158 * Math.cos(layer * 4.61 + lane + travel * 2.6)
          const altitude =
            layer >= 3 ? 40 + 19 * Math.cos(i * 4.1) : 17 + 12 * Math.sin(i * 6.73 + travel * 0.41)
          const sunGap = smoothstep(
            Math.hypot(
              Math.sin(heading) + 0.505 - phone * 0.35 - uniforms.night.value * (0.355 - phone * 0.302),
              (altitude - rise) / depth - 0.17 - 0.084 * phone,
            ),
            0.045,
            0.24,
          )
          const radius = (20 + 8 * Math.cos(i * 1.67)) * fade * (0.07 + 0.93 * sunGap)
          dummy.position.set(Math.sin(heading) * depth - parallax, altitude - rise, -depth)
          dummy.scale.set(radius * 1.46, radius * (0.49 + 0.09 * Math.cos(i * 2.32)), radius * 0.69)
          dummy.rotation.y = -heading + 0.34 * Math.sin(i)
          dummy.updateMatrix()
          batch.setMatrixAt(batch.count++, dummy.matrix)
        }
        batch.instanceMatrix.needsUpdate = true
      }
      if (whale) {
        const t = clockTime * 0.3 + z * 0.009
        const flying = smoothstep(z, 0, 35)
        whale.scale.setScalar(0.491 - phone * 0.18 + flying * 0.106)
        whale.position.set(
          12 + (1.3 + 4 * flying) * Math.sin(t) - parallax - phone * 7 + flying * (17 - phone * 8),
          17.6 + 1.4 * Math.cos(2.3 * t) - rise * 0.9 + phone * 13 - flying * 1.5,
          -80 + 3 * Math.cos(0.91 * t),
        )
        whale.rotation.set(
          0.071 * Math.cos(t),
          -1.27 + 0.17 * Math.sin(t),
          0.096 * Math.sin(2.5 * t),
          'YXZ',
        )
      }
    },
    dispose() {
      disposed = true
      group.removeFromParent()
      for (const bank of banks) {
        bank.dispose()
        bank.geometry.dispose()
      }
      whale?.geometry.dispose()
      clouds.dispose()
      airship.dispose()
      paint.dispose()
      sky.geometry.dispose()
      sky.material.dispose()
    },
  }
}
