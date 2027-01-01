import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const { sin, cos, PI, max } = Math
const TAU = PI * 2
const ink = 0x291949
const palettes = [
  // Outer lacquer, facing, inner light, bezel, accent
  [0xff6212, 0xffcf18, 0xfff999, 0xf82769, 0x65ffe4],
  [0xe11981, 0xff66ae, 0xffebee, 0x6d35ce, 0x60fff7],
  [0x4e36d7, 0x34f6ed, 0xc5ffff, 0xd922ae, 0xfeef48],
]

// A radial section swept in the XY plane. The cross section, including the
// illuminated inner rail, lives outside the radius used by the scoring plane.
function makeHoop(zone, low, far = false) {
  const [edge, body, light, trim, accent] = palettes[zone]
  const positions = [],
    normals = [],
    colors = [],
    glow = [],
    indices = []
  const rgb = new T.Color()
  function vertex(radius, z, a, nr, nz, tint, flux = 0) {
    const x = cos(a),
      y = sin(a)
    positions.push(x * radius, y * radius, z)
    normals.push(x * nr, y * nr, nz)
    glow.push(flux)
    rgb.setHex(tint)
    colors.push(rgb.r, rgb.g, rgb.b)
  }
  function rail(profile, angle = PI, width = TAU, steps = low ? 48 : 80, lean = 0, chevron = false) {
    for (let j = 0; j < profile.length - 1; j++) {
      const [r, z, tint, flux] = profile[j]
      const [r2, z2] = profile[j + 1]
      const dr = r2 - r,
        dz = z2 - z,
        norm = Math.hypot(dr, dz)
      const offset = positions.length / 3
      for (let i = 0; i <= steps; i++) {
        const a = angle + width * (i / steps - 0.5)
        vertex(
          r,
          z,
          a + (chevron ? -0.9 * Math.abs(r - 1.096) : lean * (r - 1.1)),
          -dz / norm,
          dr / norm,
          tint,
          flux,
        )
        vertex(
          r2,
          z2,
          a + (chevron ? -0.9 * Math.abs(r2 - 1.096) : lean * (r2 - 1.1)),
          -dz / norm,
          dr / norm,
          tint,
          flux,
        )
        if (i < steps) {
          const k = offset + 2 * i
          indices.push(k, k + 1, k + 2, k + 2, k + 1, k + 3)
        }
      }
    }
  }
  if (far)
    rail(
      [
        [1, -0.06, light, 1],
        [1.018, 0.097, body],
        [1.126, 0.1, edge],
        [1.157, 0.082, ink],
        [1.175, -0.066, ink],
      ],
      PI,
      TAU,
      low ? 24 : 36,
    )
  else
    rail([
      [1, -0.085, edge],
      [1, -0.045, light, 1],
      [1, 0.045, edge],
      [1, 0.074, ink],
      [1.012, 0.093, light, 1],
      [1.034, 0.105, edge],
      [1.047, 0.102, body],
      [1.122, 0.102, light, 0.28],
      [1.134, 0.099, edge],
      [1.158, 0.08, ink],
      [1.172, 0.064, trim],
      [1.172, -0.074, ink],
      [1.157, -0.088, edge],
      [1, -0.085],
    ])

  // The four indigo lock plates frame each opening. Each zone uses different
  // reliefs on the exposed spans: racing stripes, sprinkles or floating fins.
  for (let n = 0; n < 4; n++) {
    const a = n * PI * 0.5 + PI * 0.25
    if (far) {
      rail(
        [
          [1.03, 0.14, ink],
          [1.19, 0.14, ink],
        ],
        a,
        0.43,
        3,
      )
      rail(
        [
          [1.07, 0.16, accent, 1],
          [1.139, 0.16, accent, 1],
        ],
        a,
        0.32,
        3,
      )
      continue
    }
    rail(
      [
        [1.027, 0.101, ink],
        [1.038, 0.123, trim],
        [1.053, 0.139, ink],
        [1.142, 0.139, trim],
        [1.164, 0.128, ink],
        [1.194, 0.084, ink],
        [1.194, -0.077, ink],
        [1.153, -0.09, ink],
      ],
      a,
      0.43,
      7,
    )
    rail(
      [
        [1.041, 0.14, ink],
        [1.148, 0.14, ink],
      ],
      a,
      0.405,
      6,
    )
    for (let i = -1; i <= 1; i++) {
      // Double sweep with a break at the tip gives the inner arrows a bevel.
      rail(
        [
          [1.05, 0.142, accent, 1],
          [1.096, 0.148, accent, 1],
          [1.14, 0.142, accent, 1],
        ],
        a + i * 0.107 + 0.018,
        0.052,
        1,
        0,
        true,
      )
    }
    for (const sign of [-1, 1]) {
      rail(
        [
          [1.043, 0.109, light, 0.6],
          [1.144, 0.108, light, 0.6],
        ],
        a + sign * 0.273,
        0.044,
        2,
      )
    }
    const mid = a - PI * 0.25
    if (zone === 0) {
      for (const sign of [-1, 1]) {
        rail(
          [
            [1.048, 0.104, trim],
            [1.13, 0.104, trim],
          ],
          mid + sign * 0.4,
          0.08,
          2,
          0.44,
        )
        rail(
          [
            [1.05, 0.105, edge],
            [1.13, 0.105, edge],
          ],
          mid + sign * 0.29,
          0.038,
          1,
          0.44,
        )
      }
    } else if (zone === 1) {
      for (let j = 0; j < 9; j++) {
        const tone = [light, accent, 0xffea24, trim][j % 4]
        const radius = 1.064 + (j % 2) * 0.035
        rail(
          [
            [radius, 0.103, tone],
            [radius + 0.009, 0.112, tone, 0.2],
            [radius + 0.021, 0.112, tone],
            [radius + 0.029, 0.103, tone],
          ],
          mid + (j - 4) * 0.108,
          0.06,
          2,
          sin(j * 2) * 0.72,
        )
      }
    } else {
      for (let j = -1; j <= 1; j++) {
        const r = j ? 1.19 : 1.213
        rail(
          [
            [r, 0.01, ink],
            [r + 0.015, 0.05, j ? trim : accent, 0.85],
            [r + 0.043, 0.052, ink],
            [r + 0.056, 0.008, ink],
          ],
          mid + j * 0.31,
          j ? 0.21 : 0.32,
          6,
          0.6,
        )
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setAttribute('flux', new T.Float32BufferAttribute(glow, 1))
  geo.setIndex(indices)
  return geo
}

// A lightweight cutout for distant ribbons. It also keeps the entire line
// playable while the double-sided coin is loading, or on a failed request.
function token() {
  const p = [],
    colors = [],
    normals = [],
    glow = []
  const color = new T.Color()
  function face(points, z, tint) {
    color.setHex(tint)
    for (const [x, y] of points) {
      p.push(x, y, z)
      colors.push(color.r, color.g, color.b)
      normals.push(0, 0, 1)
      glow.push(0)
    }
  }
  const at = (i, r) => [r * cos((i * TAU) / 14), r * sin((i * TAU) / 14)]
  for (let i = 0; i < 14; i++) {
    const a = at(i, 0.66),
      b = at(i + 1, 0.66),
      c = at(i, 0.96),
      d = at(i + 1, 0.96)
    face([[0, 0], a, b], 0, 0xff770a)
    face([a, c, d, a, d, b], 0, i < 7 ? 0xffeb69 : 0xffbd00)
  }
  face(
    [
      [-0.42, -0.11],
      [0.42, 0.58],
      [-0.06, 0.58],
      [-0.31, -0.62],
      [0.4, 0.08],
      [-0.08, 0.21],
    ],
    0.03,
    0xfff9bf,
  )
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geo.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setAttribute('flux', new T.Float32BufferAttribute(glow, 1))
  return geo
}

function contactShadow() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 p;
      void main(){
        p=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 p;
      void main(){
        float opacity=.19*(1.-smoothstep(.4,1.,length(p*vec2(1.,3.2))));
        gl_FragColor=vec4(.07,.08,.21,opacity);
      }`,
  })
}

// These pickups are self-lit. Controlled highlights keep their edges clear
// against the bright horizon and the dark areas between track sections.
function lacquer(time) {
  return new T.ShaderMaterial({
    vertexColors: true,
    fog: true,
    uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.fog), time },
    vertexShader: `
    #include <fog_pars_vertex>
    uniform float time;
    attribute float flux;
    varying vec3 surface;
    void main() {
      vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
      vec4 mvPosition=viewMatrix*world;
      vec3 n=normalize(mat3(instanceMatrix)*normal);
      vec3 v=normalize(cameraPosition-world.xyz);
      vec3 sun=normalize(vec3(-.59,.82,.51));
      vec3 refl=reflect(-v,n);
      float rim=1.-max(dot(n,v),0.);
      float shade=.62+.33*dot(n,sun)+.18*n.y;
      vec3 base=color*mix(vec3(.74,.65,1.1),vec3(1.18,1.,.79),shade);
      float spec=pow(max(dot(refl,sun),0.),15.)*.78;
      float band=smoothstep(.33,.44,refl.y)*(1.-smoothstep(.45,.51,refl.y));
      float sweep=dot(position.xy,vec2(cos(time*1.7),sin(time*1.7)));
      float pulse=pow(max(0.,1.-abs(sweep)*1.58),3.);
      float gloss=spec+.3*band+.32*pulse+.24*rim*rim;
      surface=mix(base*max(.52,shade+.18),color*1.5,flux)
           +gloss*smoothstep(.14,.7,max(max(color.g,color.r),color.b));
      surface*=.86+.14*clamp(position.y+.72,0.,1.);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }`,
    fragmentShader: `
    #include <fog_pars_fragment>
    varying vec3 surface;
    void main() {
      gl_FragColor=vec4(surface,1.);
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`,
  })
}

// Transparent annulus. Leave a completely clear centre so a second hoop,
// a springboard or a line of bolts can be seen through the first opening.
function aura(time) {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { time },
    vertexShader: `
      varying vec2 xy;
      varying vec3 tint;
      varying float fade;
      void main(){
        xy=position.xy;
        tint=instanceColor;
        vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
        fade=1.-smoothstep(44.,130.,-p.z);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader: `
      varying vec2 xy;
      varying vec3 tint;
      varying float fade;
      uniform float time;
      void main(){
        float r=length(xy);
        float a=1.-smoothstep(.995,1.22,r);
        a*=smoothstep(.76,1.02,r);
        float dash=cos(16.*atan(xy.y,xy.x)+time*3.);
        float guide=(1.-smoothstep(.005,.016,abs(r-.935)))*smoothstep(-.12,.13,dash);
        gl_FragColor=vec4(tint,(.52*a+.42*guide)*fade);
        #include <colorspace_fragment>
      }`,
  })
}

function sparkle() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 local;
      void main(){
        local=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 local;
      void main(){
        vec2 q=sqrt(abs(local));
        float star=1.-smoothstep(.88,1.,q.x+q.y);
        float bloom=1.-smoothstep(0.,.8,length(local));
        gl_FragColor=vec4(1.,1.,.87,star+.32*bloom*bloom);
      }`,
  })
}

export function createLoot(scene, settings) {
  const group = new T.Group()
  group.name = 'Hoops and bolts'
  scene.add(group)
  const batches = []
  const time = { value: 0 }
  const paint = lacquer(time)
  function batch(geo, mat, maxCount) {
    const mesh = new T.InstancedMesh(geo, mat, maxCount)
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled = false
    mesh.count = 0
    batches.push(mesh)
    group.add(mesh)
    return mesh
  }
  const low = settings.quality === 'low'
  const rings = palettes.map((_, i) => batch(makeHoop(i, low), paint, 20))
  const farRings = palettes.map((_, i) => batch(makeHoop(i, low, true), paint, 20))
  const tokens = batch(token(), paint, 48)
  const shadows = batch(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), contactShadow(), 20)
  const halo = batch(new T.RingGeometry(0.74, 1.23, low ? 40 : 80), aura(time), 20)
  const glitter = batch(new T.PlaneGeometry(2, 2), sparkle(), 64)
  const tints = palettes.map((p) => new T.Color(p[2]))
  let closed = false
  let coins
  // One converted Quaternius coin with a raised bolt on both sides.
  new GLTFLoader()
    .loadAsync(new URL('./arcade/loot/bolt.glb', document.baseURI).href)
    .then(({ scene: asset }) => {
      const model = asset.getObjectByName('Bolt')
      const g = model.geometry
      model.material.dispose()
      if (closed) {
        g.dispose()
        return
      }
      g.setAttribute(
        'flux',
        new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count), 1),
      )
      coins = batch(g, paint, 48)
    })
    .catch(() => {
      /* The reduced mesh is already loaded. */
    })
  const stamp = new T.Object3D()
  function add(mesh, x, y, z, size, ry = 0, rz = 0) {
    if (mesh.count >= mesh.instanceMatrix.count) return
    stamp.rotation.set(0, ry, rz)
    stamp.position.set(x, y, -z)
    stamp.scale.setScalar(size)
    stamp.updateMatrix()
    mesh.setMatrixAt(mesh.count++, stamp.matrix)
  }
  function update({ run, objects = run.objects, clock, camera }) {
    const t = (time.value = settings.reduced ? 0 : clock)
    const effects = settings.reduced ? 0 : (settings.particles ?? 1)
    for (const mesh of batches) mesh.count = 0
    // Let the camera follow the rider through a collected hoop. Use the
    // timestamp of the successful route so a missed sister hoop vanishes.
    let cleared
    if (!settings.reduced && !run.done && run.events) {
      for (let i = run.events.length - 1; i >= 0; i--) {
        const e = run.events[i]
        if (run.time - e.time > 0.18) break
        if (e.type === 'hoop') {
          cleared = e
          break
        }
      }
    }
    for (const o of objects) {
      const dz = o.z - run.z
      if (cleared && o.hit && o.type === 'hoop' && o.id === cleared.objectId && dz > -6) {
        const u = max((run.time - cleared.time) / 0.18, -dz / 6)
        const toward = T.MathUtils.smoothstep(u, 0, 0.72)
        const k = Math.floor((o.z + (run.zoneOffset || 0)) / 300) % 3
        const a = (k === 1 ? -0.34 : 0.24) * t + sin(o.id * 4) * 0.18
        add(
          rings[k],
          o.x + (run.x - o.x) * toward,
          o.y + (run.y + 1.6 - o.y) * toward,
          o.z,
          o.r * (1 + u * u * 1.8),
          0,
          a,
        )
        continue
      }
      if (o.hit || dz < -0.7 || dz > 165) continue
      if (o.type === 'hoop') {
        const k = Math.floor((o.z + (run.zoneOffset || 0)) / 300) % 3
        const a = (k === 1 ? -0.34 : 0.24) * t + Math.sin(o.id * 4) * 0.18
        add((dz > (low ? 28 : 60) ? farRings : rings)[k], o.x, o.y, o.z, o.r, 0, a)
        if (dz < (low ? 35 : 70)) add(shadows, o.x, 0.04, o.z, 1.25 * o.r)
        if (dz < (low ? 35 : 90)) {
          halo.setColorAt(halo.count, tints[k])
          add(halo, o.x, o.y, o.z - 0.2, o.r)
        }
        if (effects > 0 && dz < 70) {
          const phase = o.id + t * 1.3
          const shine = max(0, sin(phase * 3.1))
          if (shine > 0.1) {
            const r = o.r * 1.095
            add(
              glitter,
              o.x + cos(phase) * r,
              o.y + sin(phase) * r,
              o.z - o.r * 0.15,
              shine * o.r * 0.16 * effects,
              0,
              phase,
            )
          }
        }
      } else if (o.type === 'coin') {
        const phase = sin(o.id * 1.65)
        // Dwell on each face, then roll through the edge quickly.
        const spin = t * 0.52 + phase * 0.11
        const turn = TAU * (spin - sin(spin * TAU * 2) * 0.069) + phase * 0.15
        const bob = settings.reduced ? 0 : 0.075 * sin(o.z * 0.4 + t * 4)
        const x = o.x,
          y = o.y + bob,
          z = o.z
        const face = camera ? Math.atan2(camera.position.x - x, camera.position.z + z) : 0
        const r = o.r * 0.74
        if (coins && dz < (low ? 23 : 43)) add(coins, x, y, z, r, turn + face, phase * 0.14)
        else add(tokens, x, y, z, r, 0, phase * 0.14)
        const gleam = effects * max(0, cos(phase + t * 4)) ** 4
        if (gleam > 0.1 && dz < 48) {
          add(glitter, x - 0.52 * r, y + 0.6 * r, z - r * 0.65, r * gleam * 0.49, 0, 0.2)
        }
      }
    }
    for (const mesh of batches) {
      if (!mesh.count) continue
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
  }
  function dispose() {
    closed = true
    group.removeFromParent()
    for (const mesh of batches) {
      mesh.geometry.dispose()
      mesh.dispose()
    }
    for (const material of new Set(batches.map((m) => m.material))) material.dispose()
  }
  return { update, dispose }
}
