import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

let source
function getHand() {
  const path = new URL('./grip/glove.glb', document.baseURI)
  return (source ??= new GLTFLoader().loadAsync(path.href).then(({ scene }) => {
    const g = scene.getObjectByName('Glove').geometry
    const { position, normal } = g.attributes
    // Derive target normals once, avoiding a second copy in the download.
    g.morphAttributes.normal = g.morphAttributes.position.map((delta) => {
      const p = position.clone()
      for (let i = 0; i < p.array.length; i++) p.array[i] += delta.array[i]
      const reference = new T.BufferGeometry().setIndex(g.index).setAttribute('position', p)
      reference.computeVertexNormals()
      const n = reference.attributes.normal
      for (let i = 0; i < n.array.length; i++) n.array[i] -= normal.array[i]
      return n
    })
    return g
  }))
}

const V = T.Vector3
const wrist = new V(1.365, -0.148, 0.651)
const arm = new V(0.654, -0.492, 0.599).normalize()
const proximal = new V(0.34, -0.25, 0.91).normalize()
const { PI, cos, sin } = Math
const { smoothstep } = T.MathUtils

// The two UV channels on the glove encode its rest coordinates and thumb
// weights. Pattern lines therefore flex with the fabric during a release.
function gloveMaterial() {
  const material = new T.MeshStandardMaterial({ roughness: 0.68 })
  material.onBeforeCompile = (shader) => {
    shader.vertexShader =
      `
      varying vec4 cut;
      #ifndef USE_UV1
        attribute vec2 uv1;
      #endif
    ` +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      cut=vec4(uv.x,uv1.x,uv.y,uv1.y);
    `,
      )
    shader.fragmentShader =
      `
      varying vec4 cut;
      float stitch(float d,float stepLength){
        float pulse=smoothstep(-.35,.17,cos(stepLength*125.));
        return pulse*(1.-smoothstep(.001,.005+fwidth(d),abs(d)));
      }
      float panel(float d,float thickness){
        return 1.-smoothstep(thickness,thickness+fwidth(d)+.0009,abs(d));
      }
    ` +
      shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `
      #include <roughnessmap_fragment>
      vec3 navy=vec3(.012,.024,.059);
      vec3 sky=vec3(.012,.37,.58);
      vec3 ice=vec3(.78,.836,.845);
      vec3 gold=vec3(1.,.54,.025);
      float t=dot(cut.xyz-vec3(-.286,-.096,-.01),vec3(-.26,-.46,-.85));
      float lateral=dot(cut.xyz-vec3(-.286,-.096,-.01),vec3(.961,0.,-.276));
      float hand=-cut.z;
      float face=dot(cut.xyz,vec3(-.84,-.46,-.29));
      float a=face - .17*sin(3.6*hand+.04) - .25;
      float b=t+.37*lateral;
      float c=cut.y+.14-.53*cut.x-.02*cos(14.*hand);
      vec3 tint=mix(navy,vec3(.036,.089,.182),smoothstep(-.085,.085,c));
      tint=mix(tint,vec3(.004,.011,.025),panel(c,.023));
      tint=mix(tint,vec3(.3,.45,.57),stitch(c,hand));
      float accent=cut.x+.062+hand*.24-.085*cos(4.*hand);
      tint=mix(tint,sky,panel(accent,.036));
      tint=mix(tint,ice,panel(accent+.077,.013));
      tint=mix(tint,ice,smoothstep(.015,.029,a));
      tint=mix(tint,sky,panel(a,.018));
      tint=mix(tint,navy,panel(a-.036,.004));
      tint=mix(tint,navy,panel(b-.577,.028)*smoothstep(.34,.8,cut.w));
      tint=mix(tint,gold,panel(b-.566,.01)*smoothstep(.34,.8,cut.w));
      tint=mix(tint,navy,panel(lateral+.054,.012)*smoothstep(.29,.59,cut.w));
      tint=mix(tint,vec3(.22,.34,.51),stitch(lateral+.054,t)*smoothstep(.29,.59,cut.w));
      tint=mix(tint,navy,smoothstep(.93,.955,b)*smoothstep(.7,.9,cut.w));
      float wear=smoothstep(.51,.68,hand)*(1.-smoothstep(.1,.55,cut.w));
      tint=mix(tint,vec3(.009,.019,.038),wear);
      tint=mix(tint,ice,wear*panel(hand-1.28+cut.x*.61,.052));
      vec2 weave=vec2(t,lateral)*32.;
      vec2 width=fwidth(weave);
      float detail=1.-smoothstep(.38,1.1,max(width.x,width.y));
      vec2 coord=fract(weave+vec2(.5*mod(floor(weave.y),2.),0.))-.5;
      float dimples=(1.-smoothstep(.10,.26,length(coord)))*detail;
      float grain=fract(52.982*fract(dot(floor(vec2(hand,face)*253.),vec2(.06711,.00583))));
      tint *= .956+.088*grain*detail-.47*dimples;
      tint *= .71+.29*smoothstep(-.05,.19,hand);
      tint *= 1.-.3*smoothstep(.3,.47,hand)*(1.-smoothstep(.55,.78,hand))*(1.-cut.w);
      diffuseColor.rgb*=tint;
      roughnessFactor-=.18*smoothstep(.05,.4,a);
    `,
      )
  }
  return material
}

// Oval cross sections sweep from the base of the hand to just past the
// elbow. Smaller longitudinal ridges model the elastic cuff and sewn edges.
function sleeveGeometry() {
  const rings = [
    [-0.217, 0.104, 0.143, 0],
    [-0.175, 0.215, 0.26, 0],
    [-0.117, 0.253, 0.329, 1],
    [-0.08, 0.278, 0.353, 2],
    [-0.04, 0.281, 0.358, 3],
    [0.027, 0.289, 0.347, 3],
    [0.038, 0.318, 0.361, 0],
    [0.052, 0.329, 0.367, 1],
    [0.068, 0.329, 0.367, 2],
    [0.075, 0.329, 0.367, 3],
    [0.09, 0.325, 0.36, 3],
    [0.245, 0.331, 0.362, 3],
    [0.267, 0.334, 0.367, 2],
    [0.284, 0.333, 0.367, 1],
    [0.298, 0.314, 0.353, 0],
    [0.32, 0.306, 0.345, 0],
    [0.339, 0.323, 0.364, 1],
    [0.4, 0.328, 0.366, 2],
    [0.408, 0.325, 0.36, 2],
    [0.42, 0.321, 0.355, 0],
    [0.442, 0.323, 0.356, 1],
    [0.48, 0.343, 0.369, 2],
    [0.54, 0.351, 0.378, 3],
    [0.62, 0.36, 0.388, 3],
    [0.675, 0.372, 0.401, 2],
    [0.736, 0.375, 0.404, 2],
    [0.83, 0.393, 0.417, 3],
    [1.1, 0.435, 0.453, 3],
    [1.48, 0.467, 0.492, 3],
    [1.9, 0.485, 0.496, 3],
    [2.29, 0.478, 0.484, 3],
    [2.48, 0.454, 0.466, 3],
    [2.68, 0.44, 0.467, 3],
    [3.22, 0.5, 0.53, 3],
    [4.2, 0.527, 0.57, 3],
  ]
  const positions = [],
    uv = [],
    colors = [],
    index = []
  const center = wrist.clone()
  const segments = 64
  for (let j = 0; j < rings.length; j++) {
    const [d, rx, ry, shade] = rings[j]
    const axis = proximal
      .clone()
      .lerp(arm, smoothstep(d, -0.2, 0.57))
      .normalize()
    center.addScaledVector(axis, d - (j ? rings[j - 1][0] : 0))
    const right = axis
      .clone()
      .cross(new V(-0.66, 0.52, 0.61))
      .normalize()
    const up = right.clone().cross(axis).normalize()
    for (let i = 0; i <= segments; i++) {
      const theta = 2 * PI * (i / segments - 0.5)
      const u = sin(theta),
        v = cos(theta)
      const wrinkled = smoothstep(d, 0.43, 0.62) * (1 - smoothstep(d, 0.64, 1.15))
      const p = center
        .clone()
        .addScaledVector(right, rx * u * 0.964)
        .addScaledVector(up, ry * v * 0.937)
      p.addScaledVector(axis, wrinkled * (0.018 * sin(theta * 4 + d * 16) + 0.036 * u))
      positions.push(...p.toArray())
      uv.push(i / segments, d)
      const occlusion = [0.24, 0.52, 0.82, 1][shade]
      colors.push(occlusion, occlusion, occlusion)
      const a = j * (segments + 1) + i,
        b = a + segments + 1
      if (i < segments && j < rings.length - 1) index.push(a, a + 1, b, a + 1, b + 1, b)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(index)
  geo.computeVertexNormals()
  return geo
}

// A continuous fabric print around the wrist and forearm. The pattern
// sits in the arm's local space even when the release rolls the cuff.
function jersey() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 2048
  const c = canvas.getContext('2d')
  c.scale(1, -1)
  c.translate(0, -2048)
  c.scale(1024, 2048 / 4.6)
  c.translate(0, 0.3)
  const navy = '#132745',
    ink = '#09172b',
    gold = '#ffbe20',
    sky = '#00aeda',
    ice = '#ecf5ed'
  function stripe(a, b, col) {
    c.fillStyle = col
    c.fillRect(-0.01, a, 1.02, b - a)
  }
  stripe(-0.3, 4.3, navy)
  stripe(-0.11, -0.064, sky)
  stripe(0.045, 0.29, ink)
  stripe(0.065, 0.08, gold)
  stripe(0.263, 0.287, gold)
  stripe(0.31, 0.45, ink)
  stripe(0.342, 0.391, ice)
  stripe(0.432, 0.63, '#1855a3')
  stripe(0.655, 0.713, sky)
  stripe(0.738, 0.762, ice)
  for (let i = 0; i < 400; i++) {
    c.fillStyle = '#09172b49'
    c.fillRect(i / 400, -0.3, 0.001, 0.36)
    c.fillRect(i / 400, 0.31, 0.001, 0.12)
  }
  for (const d of [0.093, 0.25]) {
    c.fillStyle = '#9dabca'
    for (let i = 0; i < 66; i++) c.fillRect(i / 66, d, 0.01, 0.0035)
  }
  c.save()
  c.translate(0.5, 0.172)
  c.scale(1 / 1024, 4.6 / 2048)
  c.fillStyle = '#325480'
  c.beginPath()
  c.roundRect(-97, -42, 249, 84, 16)
  c.fill()
  c.fillStyle = navy
  c.beginPath()
  c.roundRect(-94, -39, 243, 78, 13)
  c.fill()
  c.fillStyle = gold
  c.beginPath()
  c.ellipse(0, 0, 52, 15, 0.23, 0, 2 * PI)
  c.fill()
  c.fillStyle = '#fbfcf4'
  c.beginPath()
  c.ellipse(0, -6, 50, 11, 0.23, 0, 2 * PI)
  c.fill()
  c.fillStyle = navy
  c.beginPath()
  c.ellipse(3, -5, 37, 7, 0.23, 0, 2 * PI)
  c.fill()
  for (let i = 0; i < 3; i++) {
    c.fillStyle = i === 0 ? gold : sky
    c.setTransform(1, 0, 0, -1, 590 + i * 20, 1838)
    c.transform(1, 0, 0.38, 1, 0, 0)
    c.fillRect(-5, -21, 10, 42)
  }
  c.restore()
  for (let i = 0; i < 8; i++) {
    c.strokeStyle = i === 3 ? sky : '#214878'
    c.lineWidth = i === 3 ? 0.02 : 0.01
    c.beginPath()
    c.moveTo(i * 0.125, 0.77)
    c.lineTo(i * 0.125 + 0.25, 2.6)
    c.lineTo(i * 0.125 + 0.18, 4.4)
    c.stroke()
  }
  // Alternating warp and weft. Precompute into the mip chain to avoid
  // moiré on mobile, particularly while the hand is drawing back.
  const tile = document.createElement('canvas')
  tile.width = tile.height = 8
  const thread = tile.getContext('2d')
  for (const x of [0, 4]) {
    thread.fillStyle = 'rgba(255,255,255,.38)'
    thread.fillRect(x, x, 2, 3)
    thread.fillStyle = 'rgba(0,0,0,.32)'
    thread.fillRect(x + 2, x, 2, 4)
  }
  c.setTransform(1, 0, 0, 1, 0, 0)
  c.globalCompositeOperation = 'overlay'
  c.fillStyle = c.createPattern(tile, 'repeat')
  c.fillRect(0, 0, 1024, 2048)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  texture.repeat.set(1, 1 / 4.6)
  texture.offset.set(0, 0.3 / 4.6)
  return texture
}

export function createGrip() {
  const group = new T.Group()
  const model = new T.Group()
  model.visible = false
  group.add(model)
  const wristTurn = new T.Vector2()
  const vertical = new V()
  const inverse = new T.Quaternion()
  let hand,
    last = {},
    dead = false
  getHand()
    .then((data) => {
      if (dead) return
      hand = new T.Mesh(data.clone(), gloveMaterial())
      model.add(hand)
      const jerseyMaterial = new T.MeshStandardMaterial({
        map: jersey(),
        vertexColors: true,
        roughness: 0.79,
      })
      jerseyMaterial.onBeforeCompile = (shader) => {
        shader.uniforms.wristTurn = { value: wristTurn }
        shader.uniforms.pivot = { value: wrist }
        shader.vertexShader =
          `
        uniform vec2 wristTurn;
        uniform vec3 pivot;
      ` +
          shader.vertexShader
            .replace(
              '#include <beginnormal_vertex>',
              `
          #include <beginnormal_vertex>
          vec2 phase=smoothstep(-.04,.85,uv.y)*wristTurn;
          vec2 c=cos(phase);
          vec2 s=sin(phase);
          mat2 roll=mat2(c.x,s.x,-s.x,c.x);
          mat2 hinge=mat2(c.y,s.y,-s.y,c.y);
          objectNormal.xy=roll*objectNormal.xy;
          objectNormal.xz=hinge*objectNormal.xz;
        `,
            )
            .replace(
              '#include <begin_vertex>',
              `
          #include <begin_vertex>
          transformed-=pivot;
          transformed.xy=roll*transformed.xy;
          transformed.xz=hinge*transformed.xz;
          transformed+=pivot;
        `,
            )
      }
      const sleeve = new T.Mesh(sleeveGeometry(), jerseyMaterial)
      model.add(sleeve)
      model.visible = true
      update(last)
    })
    .catch((error) => {
      // A failed download should leave the disc and input usable. Allow
      // the next scene to try again, even if the first fetch was offline.
      source = null
      if (!dead) console.warn('Could not initialize the throwing glove.', error)
    })
  function update(args = {}) {
    last = args
    if (!hand) return
    const { type, open = 0, draw = 0, snap = 0, time = 0, reduced = false } = args
    // The fingertips stay locked to the rim as the arm draws back and
    // hinges at the wrist. The swing path itself belongs to the camera.
    vertical.set(0, 1, 0).applyQuaternion(inverse.copy(group.quaternion).invert())
    const tilt = Math.atan2(vertical.x, vertical.y)
    const pull = reduced ? 0 : draw * (1 - snap)
    wristTurn.set(
      -tilt * 0.55 + (reduced ? 0 : 0.012 * sin(time * 2.8) - open * 0.13),
      pull * (type === 'forehand' ? 0.16 : -0.21),
    )
    const { morphTargetInfluences: w } = hand
    w[0] = type === 'forehand' ? 1 - open : 0
    w[1] = type === 'putt' || type === 'approach' ? 1 - open : 0
    w[2] = open
  }
  function dispose() {
    dead = true
    group.traverse((m) => {
      m.geometry?.dispose()
      m.material?.map?.dispose()
      m.material?.dispose()
    })
    group.removeFromParent()
  }
  return { group, update, dispose }
}
