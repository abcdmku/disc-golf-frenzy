import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { gadget } from './arcade-flat.js'

const { sin } = Math
// At most two items per 25m row and a 165m lookahead. Leave extra headroom
// for irregular layouts and for the particles pinned to each model.
const capacity = 32

function toyPaint() {
  const m = new T.MeshPhongMaterial({ vertexColors: true, shininess: 34, specular: 0x373442 })
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
    // Waxy rim and a narrow ink contour keep the silhouettes readable
    // against both pale clouds and the bright surface of the raceway.
    vec3 v=normalize(vViewPosition);
    float facing=abs(dot(normal,v));
    float edge=pow(1.-min(facing,1.),2.);
    outgoingLight+=diffuseColor.rgb*.12+vec3(.1,.195,.36)*edge;
    outgoingLight+=vec3(.48,.42,.31)*smoothstep(.96,.998,dot(normal,normalize(vec3(-.36,.65,.68))));
    outgoingLight=mix(vec3(.015,.006,.051),outgoingLight,.09+.91*smoothstep(.08,.32,facing));
    #include <opaque_fragment>
  `,
    )
  }
  return m
}

// One instanced quad batch for contact shadows, the warp tunnel, wick,
// jet plume, chevrons and sparkles. Instance colour carries the glyph id,
// local animation time and opacity, avoiding per-object materials.
const SHADOW = 0,
  WARP = 1,
  WICK = 2,
  JET = 3,
  ARROW = 4,
  SPARKLE = 5
function accents() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: `
    varying vec2 p;
    varying vec3 state;
    varying float air;
    void main(){
      p=uv*2.-1.;
      state=instanceColor;
      vec4 view=modelViewMatrix*instanceMatrix*vec4(position,1.);
      air=1.-smoothstep(78.,165.,-view.z);
      gl_Position=projectionMatrix*view;
    }
  `,
    fragmentShader: `
    varying vec2 p;
    varying vec3 state;
    varying float air;
    float edge(float d){return 1.-smoothstep(-.026,.026,d);}
    void main(){
      float r=length(p), kind=state.x, t=state.y;
      vec3 color;
      float alpha;
      if(kind<.5){
        color=vec3(.028,.01,.11);
        alpha=1.-smoothstep(.46,1.,r);
      }else if(kind<1.5){
        float a=atan(p.y,p.x+.00001);
        float twist=3.*a+17.*r-4.1*t;
        float waves=.5+.5*cos(twist+.37*sin(3.*a-2.*t));
        float shine=pow(waves,5.);
        color=mix(vec3(.025,.005,.15),vec3(.50,.025,1.),waves);
        color=mix(color,vec3(.04,.97,1.),shine*smoothstep(.44,.62,r));
        color+=vec3(.8,.29,.74)*pow(waves,18.);
        color*=smoothstep(.045,.44,r);
        color+=vec3(.2,.88,1.)*smoothstep(.81,.98,r);
        alpha=edge(r-.99);
      }else if(kind<2.5){
        float a=atan(p.y,p.x+.00001);
        float spines=.43+.45*pow(abs(sin(5.*a+t)),7.);
        color=mix(vec3(1.,.96,.39),vec3(1.,.097,.008),smoothstep(.12,.58,r));
        alpha=max(edge(r-spines),.48*(1.-smoothstep(.4,1.,r)));
      }else if(kind<3.5){
        float h=.5+.5*p.y;
        float trail=abs(p.x+.08*sin(14.*p.y+t*10.)*(1.-h));
        float d=trail-(.81+.07*sin(t*19.+p.y*6.))*h;
        alpha=edge(d)*edge(h-.97);
        color=mix(vec3(1.,.104,.012),vec3(1.,.91,.064),edge(d+.22));
        color=mix(color,vec3(1.,1.,.69),edge(d+.43));
      }else if(kind<4.5){
        float arrow=abs(p.y+1.03*abs(p.x)-.51);
        color=mix(vec3(.01,.006,.08),vec3(.14,1.,.78),edge(arrow-.37)*edge(abs(p.x)-.86));
        alpha=edge(arrow-.49)*edge(abs(p.x)-.94);
      }else{
        float s=sqrt(abs(p.x))+sqrt(abs(p.y));
        alpha=edge(s-.99);
        color=mix(vec3(1.,.97,.72),vec3(1.,.55,.025),smoothstep(.45,1.,s));
      }
      if(alpha<.008)discard;
      gl_FragColor=vec4(color,alpha*air*state.z);
      #include <colorspace_fragment>
    }
  `,
  })
}

export function createGadgets(scene, settings) {
  const root = new T.Group()
  root.name = 'Arcade gadgets'
  scene.add(root)
  const paint = toyPaint()
  const catalog = Object.create(null)
  const rig = new T.Object3D(),
    card = new T.Object3D(),
    point = new T.Vector3(),
    state = new T.Color(),
    instance = new T.Matrix4()
  let disposed = false
  function pool(geometry, material, count) {
    const mesh = new T.InstancedMesh(geometry, material, count)
    mesh.count = 0
    mesh.frustumCulled = false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    root.add(mesh)
    return mesh
  }
  const sprites = pool(new T.PlaneGeometry(2, 2), accents(), capacity * 6)
  sprites.renderOrder = 2
  const controller = new AbortController()
  // Never hide the collision targets while streaming the detailed toy models.
  // The same painted sprites used on Canvas remain playable if a fetch fails.
  const flat = Object.create(null)
  for (const type of ['bomb', 'trampoline', 'magnet', 'balloon', 'box', 'rocket', 'portal']) {
    const canvas = document.createElement('canvas')
    canvas.height = canvas.width = 128
    const c = canvas.getContext('2d')
    c.lineJoin = c.lineCap = 'round'
    c.translate(64, 64)
    c.scale(0.5, 0.5)
    c.save()
    gadget(c, type)
    c.restore()
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    flat[type] = pool(
      new T.PlaneGeometry(2.56, 2.56),
      new T.MeshBasicMaterial({ map, alphaTest: 0.3 }),
      capacity,
    )
  }
  function releaseFlat() {
    for (const type of Object.keys(flat)) {
      const item = flat[type]
      item.removeFromParent()
      item.material.map.dispose()
      item.material.dispose()
      item.geometry.dispose()
      item.dispose()
      delete flat[type]
    }
  }
  const path = new URL('./arcade/gadgets/stunts.glb', document.baseURI)
  fetch(path, { signal: controller.signal })
    .then((response) => {
      if (!response.ok) throw new Error('Missing arcade gadgets')
      return response.arrayBuffer()
    })
    .then((data) => (disposed ? null : new GLTFLoader().parseAsync(data, '')))
    .then((asset) => {
      asset?.scene.traverse((node) => {
        if (!node.isMesh) return
        node.material.dispose()
        if (disposed) node.geometry.dispose()
        else {
          const model = (catalog[node.name] = pool(node.geometry, paint, capacity))
          model.userData.decode = node.scale
        }
      })
      if (asset) releaseFlat()
    })
    .catch((error) => {
      if (!disposed) console.warn('Could not load arcade models', error)
    })

  function sprite(kind, x, y, z, w, h, t, opacity = 1, angle = 0) {
    if (sprites.count >= capacity * 6) return
    point.set(x, y, z).applyMatrix4(rig.matrix)
    card.position.copy(point)
    card.scale.set(w * rig.scale.x, h * rig.scale.y, 1)
    card.rotation.set(0, 0, angle)
    card.quaternion.premultiply(rig.quaternion)
    card.updateMatrix()
    sprites.setColorAt(sprites.count, state.setRGB(kind, t, opacity))
    sprites.setMatrixAt(sprites.count++, card.matrix)
  }
  function shadow(object) {
    if (sprites.count >= capacity * 6) return
    const { x, y, z, r } = object
    const w = r * (0.93 + Math.min(0.56, y * 0.037))
    card.position.set(x, 0.042, -z)
    card.scale.set(w, w, 1)
    card.rotation.set(-Math.PI / 2, 0, 0)
    card.updateMatrix()
    sprites.setColorAt(sprites.count, state.setRGB(SHADOW, 0, 0.35 / (1 + 0.11 * y)))
    sprites.setMatrixAt(sprites.count++, card.matrix)
  }
  function update({ run, objects = run.objects, clock = 0, camera }) {
    const animate = !settings.reduced,
      particles = animate && (settings.particles ?? 1) > 0.15
    for (const mesh of root.children) mesh.count = 0
    // The layout streams in increasing distance. Stamp the translucent
    // cards back-to-front so a distant fuse can't shine through a warp.
    for (let i = objects.length - 1; i >= 0; i--) {
      const obj = objects[i]
      const { x, y, z, r, type, id } = obj
      const dz = z - run.z
      if (obj.hit || dz < -0.8 || dz > 165) continue
      const mesh = catalog[type] || flat[type]
      if (!mesh || mesh.count >= capacity) continue
      const t = animate ? clock + ((id ?? 0) % 29) * 0.47 : 0
      const ground = type === 'trampoline' || (type === 'bomb' && y <= 2.2)
      const bob = ground ? 0 : 0.073 * sin(t * 2.38)
      rig.position.set(x, y + bob * r, -z)
      rig.scale.setScalar(r)
      if (flat[type]) {
        if (camera) rig.quaternion.copy(camera.quaternion)
        else rig.quaternion.identity()
        rig.updateMatrix()
        mesh.setMatrixAt(mesh.count++, rig.matrix)
        continue
      }
      const rock = sin(t * 2.7)
      const tilt = 0.14 + 0.14 * sin(t * 2)
      switch (type) {
        case 'rocket':
          rig.rotation.set(-0.12, tilt, -0.33 + 0.14 * rock)
          break
        case 'box':
          rig.rotation.set(0.08, t * 0.65 + 0.19, 0.08 * rock)
          break
        case 'magnet':
          rig.rotation.set(0.09, tilt, 0.29 + 0.14 * rock)
          break
        case 'portal':
          rig.rotation.set(0, 0, t * 0.74)
          break
        case 'trampoline':
          rig.rotation.set(0, 0, 0)
          break
        default:
          rig.rotation.set(0.03, tilt, 0.12 * rock)
      }
      rig.updateMatrix()
      mesh.setMatrixAt(mesh.count++, instance.copy(rig.matrix).scale(mesh.userData.decode))
      if (dz < 89) shadow(obj)
      if (type === 'portal') sprite(WARP, 0, 0, 0.009, 0.82, 0.82, -t)
      if (type === 'bomb') sprite(WICK, -0.457, 1.88, 0.035, 0.488, 0.488, t * 3, 1, t * 1.3)
      if (type === 'rocket') {
        const len = 0.42 + 0.083 * sin(t * 20)
        sprite(JET, 0, -0.713 - len, 0.029, 0.29, len, t)
      }
      if (type === 'trampoline') {
        const lift = 0.32 + 0.105 * rock
        sprite(ARROW, 0, lift, 0.045, 0.53, 0.187, t)
        sprite(ARROW, 0, lift + 0.29, 0.045, 0.53, 0.187, t)
      }
      if (particles && dz < 58) {
        const spark = 0.092 + 0.081 * sin(t * 6)
        if (type === 'magnet' || type === 'box' || type === 'balloon') {
          sprite(SPARKLE, -0.71, 0.688, 0.43, spark, spark, t)
          sprite(SPARKLE, 0.784, -0.45, 0.458, 0.175 - spark, 0.175 - spark, t)
        }
      }
    }
    for (const mesh of root.children) {
      mesh.visible = mesh.count > 0
      if (!mesh.visible) continue
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
  }
  function dispose() {
    disposed = true
    controller.abort()
    releaseFlat()
    root.removeFromParent()
    for (const mesh of root.children) {
      mesh.geometry.dispose()
      mesh.dispose()
    }
    paint.dispose()
    sprites.material.dispose()
  }
  return { update, dispose }
}
