import * as T from 'three'
import { roadOffset } from './arcade-bend.js'
import { DISCS } from './arcade-discs.js'
import { project, stretch } from './arcade-journey.js'
import { STYLES } from './arcade-style.js'

const { sin, cos, PI, exp } = Math
const { clamp, smoothstep } = T.MathUtils
const V = T.Vector3
const TAU = PI * 2
const unit = (n) => clamp(n, 0, 1)
const white = 0xfffce8,
  gold = 0xffd71c,
  coral = 0xff376f,
  purple = 0xa442ff,
  mint = 0x4effad,
  blue = 0x1dcfff

// First four entries use Kenney's Particle Pack stamps. Other shapes have
// analytic contours so the effect keeps a crisp edge on a close fly-through.
const LIGHT = 0,
  FLARE = 1,
  SMOKE = 2,
  SPARK = 3,
  RING = 4,
  STAR = 5,
  GLINT = 6,
  CHIP = 7,
  RAY = 8,
  BLAST = 9
const confetti = [gold, coral, mint, blue, white, purple]
// Trails run from white into the disc's own colour and a darker edge.
const skins = Object.fromEntries(
  [...DISCS, ...STYLES.disc].map(({ id, color }) => {
    const main = new T.Color(color)
    return [id, [main.getHex(), 0xfffbe8, main.clone().offsetHSL(0.06, 0, -0.14).getHex()]]
  }),
)
const colors = {
  launch: [white, gold, coral],
  coin: [gold, white],
  hoop: [mint, gold, white, blue],
  boost: [gold, blue, white],
  bounce: [gold, white],
  slam: [0xff6829, gold, white],
  dive: [coral, white, 0xff8134],
  finish: confetti,
  bomb: [0xff4513, 0xff9a0b, gold],
  fever: confetti,
  wild: confetti,
  trampoline: [mint, blue, white],
  rocket: [0xff572a, gold, white],
  gate: [purple, coral, blue],
  gem: [purple, white, coral],
  rockets: [0xff572a, gold, white],
  charge: [0xff4513, 0xff9a0b, gold],
  spring: [mint, white, gold],
  save: [blue, white],
}

function layer(name, geometry, config, order) {
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    ...config,
  })
  const mesh = new T.Mesh(geometry, material)
  mesh.name = 'Frenzy • ' + name
  mesh.frustumCulled = mesh.visible = false
  mesh.renderOrder = order
  return mesh
}

// World-aligned shockwaves, billboards, sparks and peripheral speed lines
// use the same batch. Screen-space lines stay confined to the outer frame.
function makeSprites() {
  const capacity = 1400
  const geometry = new T.InstancedBufferGeometry()
  geometry.setAttribute(
    'position',
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  )
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  function channel(name) {
    const attr = new T.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(
      T.DynamicDrawUsage,
    )
    geometry.setAttribute(name, attr)
    return attr
  }
  const centers = channel('anchor'),
    sizes = channel('scaleSpin'),
    tints = channel('tint')
  const texture =
    typeof document === 'undefined'
      ? null
      : new T.TextureLoader().load((import.meta.env?.BASE_URL ?? './') + 'arcade/effects/stamps.webp')
  const riderView = new T.Vector4()
  const mesh = layer(
    'Fireworks',
    geometry,
    {
      uniforms: { stamps: { value: texture }, riderView: { value: riderView } },
      vertexShader: `
      attribute vec4 anchor,scaleSpin,tint;
      uniform vec4 riderView;
      varying vec2 p,fromRider;
      varying vec4 paint;
      varying float kind,above;
      void main(){
        above=9.;
        paint=tint;
        kind=anchor.w;
        p=position.xy;
        float c=cos(scaleSpin.z), s=sin(scaleSpin.z);
        vec2 d=mat2(c,s,-s,c)*(p*scaleSpin.xy);
        if(scaleSpin.w>1.5) {
          gl_Position=vec4(anchor.xy+d,0.,1.);
          fromRider=vec2(2.);
          return;
        }
        vec4 center=viewMatrix*vec4(anchor.xyz,1.);
        if(center.z> -1.5){
          gl_Position=vec4(2.,2.,0.,1.);
          fromRider=vec2(2.);
          return;
        }
        vec4 v=center;
        if(scaleSpin.w>.5) v+=viewMatrix*vec4(d.x,0.,d.y,0.);
        else {
          v.xy+=d;
          above=anchor.y+dot(viewMatrix[1].xy,d);
        }
        // Prevent a shockwave overtaking the camera from washing out the view.
        paint.a*=smoothstep(1.5,4.7,-center.z);
        gl_Position=projectionMatrix*v;
        fromRider=(gl_Position.xy/max(.1,gl_Position.w)-riderView.xy)*riderView.zw;
      }`,
      fragmentShader: `
      uniform sampler2D stamps;
      varying vec2 p,fromRider;
      varying vec4 paint;
      varying float kind,above;
      float fill(float dist){
        float px=max(fwidth(dist)*.7,.009);
        return 1.-smoothstep(-px,px,dist);
      }
      void main(){
        vec4 color=paint;
        vec2 a=abs(p);
        float r=length(p);
        if(kind<3.5){
          vec2 cell=vec2(mod(kind,2.),1.-step(1.5,kind));
          float texel=texture2D(stamps,(cell+.5+p*.485)*.5).r;
          if(kind>1.5 && kind<2.5){
            // Quantized smoke lobes give each puff a cel-shaded lit rim.
            color.rgb*=.54+.55*smoothstep(.15,.31,texel+p.y*.13);
            texel*=1.8;
          }
          color.a*=min(1.,texel*1.23);
        }else if(kind<4.5){
          float d=abs(r-.88);
          color.a*=fill(d-.065)*.9+.1*fill(d-.12);
          color.rgb=mix(color.rgb,vec3(1.),.68*fill(abs(r-.92)-.016));
        }else if(kind<5.5){
          float theta=mod(atan(p.x,p.y)+.62832,1.256637)-.62832;
          float edge=r*(cos(theta)+2.12*abs(sin(theta)));
          color.a*=fill(edge-.99);
          color.rgb=mix(color.rgb*.16,color.rgb,fill(edge-.84));
          color.rgb+=vec3(.68)*fill(edge-.63)*smoothstep(-.25,.38,p.y);
        }else if(kind<6.5){
          float d=sqrt(a.x)+sqrt(a.y);
          color.rgb=mix(color.rgb,vec3(1.),fill(d-.76));
          color.a*=fill(d-.96);
        }else if(kind<7.5){
          float d=max(a.x*.87+.16*a.y,a.y*.89+.12*a.x);
          color.rgb*=1.-.47*step(.2,p.x+p.y*.47);
          color.a*=fill(d-.91);
        }else if(kind<8.5){
          float edge=a.x+abs(p.y-.36)*.67;
          color.a*=fill(edge-.91)*smoothstep(-1.,-.34,p.y);
          color.rgb=mix(color.rgb,vec3(1.),.73*fill(edge-.53));
        }else{
          float theta=atan(p.x,p.y);
          float rim=.65+.3*pow(abs(cos(6.*theta)),7.)+.047*sin(19.*theta);
          float t=r/rim;
          color.a*=fill(t-.98);
          color.rgb=mix(color.rgb*.14,color.rgb,fill(t-.89));
          color.rgb=mix(color.rgb,vec3(1.,.61,.025),fill(t-.72));
          color.rgb=mix(color.rgb,vec3(1.,1.,.67),fill(t-.42));
        }
        // Keep the rider readable even when flying through a large detonation.
        color.a*=.08+.92*smoothstep(.37,1.1,length(fromRider));
        // Upright glows melt into the ground instead of being sliced by it.
        color.a*=smoothstep(.05,1.5,above);
        gl_FragColor=color;
        #include <colorspace_fragment>
      }`,
    },
    8,
  )
  const rgb = new T.Color()
  function add(kind, x, y, z, w, h, spin, hex, opacity, plane = 0) {
    if (geometry.instanceCount >= capacity || opacity <= 0.012 || w <= 0 || h <= 0) return
    const i = geometry.instanceCount++
    centers.setXYZW(i, x, y, z, kind)
    sizes.setXYZW(i, w, h, spin, plane)
    rgb.set(hex)
    tints.setXYZW(i, rgb.r, rgb.g, rgb.b, unit(opacity))
  }
  return {
    mesh,
    add,
    focus(camera, pos) {
      riderView
        .set(pos.x, pos.y, pos.z, 1)
        .applyMatrix4(camera.matrixWorldInverse)
        .applyMatrix4(camera.projectionMatrix)
      const w = Math.max(0.1, riderView.w),
        p = camera.projectionMatrix.elements
      riderView.set(riderView.x / w, riderView.y / w, w / p[0], w / p[5])
    },
    begin() {
      geometry.instanceCount = 0
    },
    end() {
      mesh.visible = geometry.instanceCount > 0
      if (mesh.visible) centers.needsUpdate = sizes.needsUpdate = tints.needsUpdate = true
    },
    dispose() {
      texture?.dispose()
    },
  }
}

function makeRibbons() {
  const geometry = new T.BufferGeometry()
  const attribute = (name, n) => {
    const a = new T.BufferAttribute(new Float32Array(768 * n), n).setUsage(T.DynamicDrawUsage)
    geometry.setAttribute(name, a)
    return a
  }
  const positions = attribute('position', 3),
    tints = attribute('tint', 4),
    edge = attribute('edge', 1)
  const index = new T.BufferAttribute(new Uint16Array(768 * 3), 1).setUsage(T.DynamicDrawUsage)
  geometry.setIndex(index)
  const mesh = layer(
    'Contrails',
    geometry,
    {
      vertexShader: `
      attribute vec4 tint;
      attribute float edge;
      varying vec4 paint;
      varying float offset;
      void main(){
        paint=tint;
        offset=edge;
        vec4 v=viewMatrix*vec4(position,1.);
        paint.a*=smoothstep(.8,3.,-v.z);
        gl_Position=projectionMatrix*v;
      }`,
      fragmentShader: `
      varying vec4 paint;
      varying float offset;
      void main(){
        float d=abs(offset);
        vec3 rgb=mix(paint.rgb,vec3(1.),.72*(1.-smoothstep(.12,.35,d)));
        float alpha=.79*(1.-smoothstep(.44,.61,d))+.21*(1.-smoothstep(.44,1.,d));
        gl_FragColor=vec4(rgb,alpha*paint.a);
        #include <colorspace_fragment>
      }`,
    },
    7,
  )
  let n, indices
  function point(first, p, span, color, opacity) {
    if (n + 2 > positions.count) return
    if (!first) {
      index.setXYZ(indices, n - 2, n - 1, n)
      index.setXYZ(indices + 3, n - 1, n + 1, n)
      indices += 6
    }
    for (let side = -1; side <= 1; side += 2) {
      edge.setX(n, side)
      positions.setXYZ(n, p.x + side * span.x, p.y + side * span.y, p.z + side * span.z)
      tints.setXYZW(n++, color.r, color.g, color.b, opacity)
    }
  }
  return {
    mesh,
    point,
    begin() {
      n = indices = 0
    },
    end() {
      mesh.visible = indices > 0
      if (mesh.visible) {
        geometry.setDrawRange(0, indices)
        positions.needsUpdate = tints.needsUpdate = edge.needsUpdate = index.needsUpdate = true
      }
    },
  }
}

export function createEffects(scene, settings) {
  const stamps = makeSprites(),
    bands = makeRibbons()
  scene.add(stamps.mesh, bands.mesh)
  const draw = stamps.add
  let active,
    offset,
    settle = 0,
    now = 0,
    density = 1,
    heat = 0,
    seed
  const worldZ = (z) => -project(z, active.rate, offset)
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const sample = (color) => color[Math.floor(random() * color.length)]
  const point = new V(),
    span = new V(),
    tint = new T.Color(),
    origin = new V()
  const past = Array.from({ length: 64 }, () => new V())
  let length = 0
  // A fast throw can retire a hoop before its last firework goes out.
  const struck = new WeakMap()
  function hoopCentre(run, event) {
    if (event.objectId == null) return event
    if (!struck.has(event)) {
      struck.set(event, run.objects.find((o) => o.id === event.objectId) ?? event)
    }
    return struck.get(event)
  }

  // Pickups in the magnet's extended reach arc into the rider. Follow their
  // path to the current disc position so steering cannot break the beam.
  function attract(run, e, t) {
    if (t >= 0.22 || !(run.levels?.magnet || run.powers?.wingmen || run.fever)) return
    for (const o of run.objects) {
      if (o.id !== e.objectId) continue
      const u = unit(t / 0.22)
      // At top speed the rider can pass the coin in a few frames. Once
      // caught, carry it along so it never jumps behind the chase camera.
      const start = Math.min(worldZ(o.z), origin.z + 2)
      let x, y, z
      for (let i = 0; i <= 10; i++) {
        const f = u * (u * 0.2 + (0.8 * i) / 10),
          bend = sin(f * PI)
        x = o.x + (origin.x - o.x) * f
        y = o.y + (origin.y - o.y) * f + bend * 1.7
        z = start + (origin.z - start) * f
        point.set(x, y, z)
        span.set(0.026 + 0.064 * f, 0.08 * f, 0)
        tint.setHex(i < 7 ? mint : gold)
        bands.point(!i, point, span, tint, (1 - u) * 0.89)
      }
      const s = 0.26 + 0.11 * sin(u * PI)
      draw(STAR, x, y, z, s, s, t * 8, gold, 1 - u * u)
      draw(LIGHT, x, y, z, 1, 1, 0, gold, 0.67 * (1 - u))
      return
    }
  }

  // Reconstruct a burst from its seeded event age. A slow frame can skip
  // across several pickups without losing any of their distinct signatures.
  function burst(run, e, id, party) {
    const t = now - e.time
    if (t < 0 || t > 0.92) return
    const type = e.extra === 'slam' || e.extra === 'skip' ? 'slam' : e.type
    const palette = colors[type]
    if (!palette) return
    // Hoops flare around the centre of the struck ring, even if Wingmen
    // caught its edge. Other impacts happen where the disc was at contact.
    const hit = type === 'hoop' ? hoopCentre(run, e) : e
    const x = hit.x,
      y = hit.y,
      z = worldZ(hit.z)
    seed = run.seed ^ Math.imul(0xa27c + id, 0x9e3779b1)
    const coin = type === 'coin',
      fire = type === 'bomb' || type === 'charge',
      ground = type === 'bounce' || type === 'slam' || type === 'trampoline'
    const flare = type === 'boost' || type === 'dive' || type === 'launch'
    const boom = fire || type === 'slam'
    const life = coin ? 0.37 : boom ? 0.71 : 0.57
    const age = unit(t / life)
    const rise = 1 - (1 - age) ** 3
    const alpha = 1 - smoothstep(age, 0.19, 1)
    // Confetti is bought, or free while fever lasts. Without it a hit shows
    // only what really happens: a bomb still explodes.
    if (!party && !boom) {
      if (coin) attract(run, e, t)
      return
    }
    const radius = coin ? 1.2 : type === 'fever' ? 11 : boom ? 7 : ground ? 5 : 5.6
    const r = 0.22 + radius * rise
    const color = palette[0]
    if (settings.reduced) {
      draw(LIGHT, x, y, z, 0.9, 0.9, 0, color, alpha * 0.46)
      return
    }
    if (coin) attract(run, e, t)
    if (type === 'finish') return
    if (!coin) {
      draw(RING, x, ground ? 0.1 : y, z, r, r, t, color, alpha * 0.82, ground ? 1 : 0)
      if (boom || type === 'gate') {
        draw(RING, x, y, z, r * 0.72, r * 0.72, t, white, alpha * 0.67)
      }
    }
    draw(LIGHT, x, y, z, r * 1.4, r * 1.4, 0, color, alpha * (coin ? 0.52 : 0.7))
    if (boom) {
      if (t < 0.28) {
        const s = Math.min(1, t * 17 + 0.19) * (type === 'bomb' ? 2.14 : 1.55)
        draw(BLAST, x, y, z, s, s, t * 1.5, 0xff3416, 0.9 * (1 - smoothstep(t, 0.09, 0.28)))
      }
      for (let i = 0; i < Math.ceil(8 * density); i++) {
        const a = (TAU * i) / 8 + random() * 0.5
        const size = 0.38 + rise * (0.4 + random() * 0.97)
        const rad = rise * (1.64 + random() * 1.61)
        draw(
          SMOKE,
          x + cos(a) * rad,
          y + sin(a) * rad + t,
          z + 0.8,
          size,
          size,
          a,
          fire ? 0xffceb9 : white,
          0.8 * alpha,
        )
      }
    }
    if (type === 'hoop' && t < 0.5) {
      // Spokes of light fly off the hoop.
      const go = unit(t / 0.5)
      for (let i = 0; i < 16; i++) {
        const a = (TAU * i) / 16 + 0.1
        const far = 4 + 9 * (1 - (1 - go) ** 2)
        draw(
          RAY,
          x + cos(a) * far,
          y + sin(a) * far,
          z,
          0.16,
          1.7 * (1 - go) + 0.3,
          a - PI / 2,
          i % 2 ? white : sample(palette),
          1 - go,
        )
      }
    }
    if (type === 'hoop' && (e.combo >= 3 || run.fever > 0)) fireworks(hit, t)
    const count = Math.round(
      (party ? 1 : 0) *
        (type === 'fever' ? 110 : coin ? 8 : flare ? 20 : boom ? 56 : type === 'hoop' ? 50 : 40) *
        density,
    )
    for (let i = 0; i < count; i++) {
      const a = (TAU * (i + random())) / count
      const c = cos(a),
        s = sin(a)
      const u = unit(age * (0.81 + random() * 0.64))
      const d = radius * (1 - (1 - u) ** 2) * (0.49 + 0.94 * random())
      const h = coin ? 0.065 : boom ? 0.22 : 0.16
      const size = h * (0.65 + 1.3 * random())
      const drift = coin ? 0.69 : 0.36 + random() * 0.54
      const px = x + c * d + (origin.x - x) * drift
      const py = y + (ground ? Math.abs(s) : s) * d + 0.4 * t + (origin.y - y) * drift - 5.5 * t * t
      const pz = z + (origin.z - z) * drift
      const spin = i + t * (random() - 0.5) * 14
      const opacity = 1 - smoothstep(u, 0.28, 1)
      const style = coin
        ? i % 2
          ? STAR
          : GLINT
        : i % 5 === 0
          ? STAR
          : i % 3 === 0
            ? GLINT
            : boom || flare
              ? RAY
              : CHIP
      const tint = sample(palette)
      if (style === RAY) draw(RAY, px, py, pz, size * 0.53, size * 3.8, a - PI / 2, tint, opacity)
      else if (style === CHIP)
        draw(CHIP, px, py, pz, size * (0.21 + 0.53 * Math.abs(cos(spin))), size, spin, tint, opacity)
      else draw(style, px, py, pz, size, size, style === STAR ? spin * 0.6 : 0.21, tint, opacity)
    }
  }

  // A chain sets off fireworks over the road ahead.
  function fireworks(e, t) {
    for (let j = 0; j < 3; j++) {
      const age = (t - 0.07 * j) / 0.8
      const side = (j % 2 ? 1 : -1) * (9 + random() * 9)
      const cx = e.x * 0.4 + side,
        cy = 11 + random() * 8,
        cz = worldZ(e.z + 34 + random() * 26),
        tone = sample(confetti)
      const rays = Math.round(20 * density)
      for (let i = 0; i < rays; i++) {
        const a = (TAU * (i + random() * 0.5)) / rays,
          pace = 0.7 + 0.6 * random()
        if (age <= 0 || age >= 1) continue
        const far = 7.5 * pace * (1 - (1 - age) ** 3)
        draw(
          i % 3 ? RAY : STAR,
          cx + cos(a) * far,
          cy + sin(a) * far - 2.2 * age * age,
          cz,
          0.16,
          i % 3 ? 1 : 0.34,
          a - PI / 2,
          i % 4 ? tone : white,
          1 - age * age,
        )
      }
      if (age > 0 && age < 0.3) draw(LIGHT, cx, cy, cz, 6, 6, 0, tone, 0.8 * (1 - age / 0.3))
    }
  }

  function streaks(run, speed) {
    if (settings.reduced || run.done || run.warp) return
    // Speed changes the weight of the streaks. Their travel follows the
    // disc, so a boost never slides the air past a stationary rider.
    const power = unit((speed - 18) / (speed + 30) + heat * 0.38)
    if (power < 0.04) return
    const count = Math.round(96 * density)
    for (let i = 0; i < count; i++) {
      const a = i * 2.3999632
      const t = (1 - origin.z / (74 + 16 * sin(i)) + i * 0.3561) % 1
      const c = cos(a),
        s = sin(a)
      const radial = (0.57 + 0.16 * sin(i * 7) + t * 0.88) / Math.max(Math.abs(c), Math.abs(s))
      const w = (0.0036 + 0.0095 * power) * (0.75 + 0.38 * cos(i))
      draw(
        RAY,
        radial * c,
        radial * s,
        0,
        w,
        (0.075 + 0.19 * power) * t,
        a - PI / 2,
        run.gate ? (i % 2 ? blue : coral) : [white, gold, 0xff4d9a, 0x40e8ff][i % 4],
        power * sin(t * PI) * 0.86,
        2,
      )
    }
  }

  function wake(frame, speed) {
    const { run: r, skin, surge = 0 } = frame
    const color = skins[skin] ?? skins.basic
    const fever = r.fever > 0
    const warp = !!r.gate
    const burn = r.rocket > 0 || r.boosting
    const flying = unit(speed / 12) * (1 - smoothstep(settle, 0, 0.24))
    if (past[0].distanceToSquared(origin) > 0.018) {
      const last = past[0]
      const count = clamp(Math.ceil(last.distanceTo(origin) / 0.19), 1, 36)
      for (let i = 1; i <= count; i++) {
        const pos = past.pop()
        pos.lerpVectors(last, origin, i / count)
        past.unshift(pos)
        length = Math.min(length + 1, past.length)
      }
    }
    if (length < 2 || !flying) return
    // The rainbow is bought with gems, or free while fever lasts.
    const rainbow = fever || frame.flair?.trail === 'rainbow'
    const max = settings.reduced ? 2.7 : 7 + 3 * heat + 6 * Number(fever)
    for (let strand = -1; rainbow && strand <= 1; strand++) {
      if (settings.reduced && strand) continue
      const gem = !strand
      let dist = 0
      for (let i = 0; i < length; i++) {
        if (i) dist += past[i - 1].distanceTo(past[i])
        const u = unit(dist / max)
        const wave = settings.reduced ? 0 : 0.23 * sin(dist * 1.37 - now * 10.8)
        const radius = settings.reduced
          ? gem
            ? 0.3
            : 0.085
          : (gem ? 0.5 : 0.17) * (1 + 0.35 * surge + 0.9 * Number(fever))
        const w = radius * (1 - u * 0.8) * (1 + heat * 0.25)
        const pivot = strand * (0.49 + 0.48 * u + wave * u) + wave * u * 0.51
        point.copy(past[i])
        point.x += pivot
        point.y += 0.085 * strand - 0.085 + u * wave
        span.set(w, w * (0.3 * strand + wave * u), 0)
        // A rainbow, hotter the wilder it gets.
        if (!settings.reduced)
          tint
            .setHSL((now * 0.6 + u * 0.5 + strand * 0.22 + 1) % 1, 1, 0.6)
            .multiplyScalar(1.15 + 0.6 * surge)
        else if (r.diving) tint.setHex(gem ? coral : gold)
        else if (burn) tint.setHex(gem ? gold : strand === 1 ? coral : 0xff6b0a)
        else tint.setHex(color[strand + 1])
        bands.point(
          !i,
          point,
          span,
          tint,
          flying * (1 - u * u) * (settings.reduced ? (gem ? 0.21 : 0.36) : gem ? 0.72 : 0.95),
        )
        if (i % 9 === 2 && !gem && !settings.reduced && density > 0.5) {
          const size = 0.066 + 0.074 * heat
          draw(
            GLINT,
            point.x + strand * 0.11,
            point.y + 0.17 * sin(i + now * 11),
            point.z,
            size,
            size,
            u,
            white,
            (1 - u) * flying,
          )
        }
        if (u >= 1) break
      }
    }
    if (settings.reduced) return
    if (burn) {
      for (let side = -1; side <= 1; side += 2) {
        const w = 0.57 + 0.12 * sin(now * 58 + side)
        draw(
          FLARE,
          origin.x + side * 0.39,
          origin.y - 0.39,
          origin.z + 0.77,
          w,
          w * 1.12,
          PI + side * 0.31,
          0xffa620,
          0.86,
        )
      }
    }
    if (fever) {
      // Rings of every colour peel off the disc.
      draw(
        LIGHT,
        origin.x,
        origin.y,
        origin.z + 0.4,
        3.4,
        3.4,
        0,
        tint.setHSL((now * 0.8) % 1, 1, 0.6).getHex(),
        0.75,
      )
      for (let i = 0; i < 5; i++) {
        const u = (now * 1.9 + i * 0.2) % 1
        const w = 0.9 + u * 4.6
        draw(
          RING,
          origin.x,
          origin.y,
          origin.z + u * 7,
          w,
          w,
          0,
          tint.setHSL((now * 0.8 + i * 0.2) % 1, 1, 0.6).getHex(),
          (1 - u) * 0.4,
        )
      }
    }
    if (warp) {
      for (let i = 0; i < 4; i++) {
        const u = (now * 3.1 + i * 0.25) % 1
        const w = 0.98 + u * 3.8
        draw(RING, origin.x, origin.y, origin.z + u * 4, w, w, 0, i % 2 ? purple : blue, (1 - u) * 0.49)
      }
    }
  }

  const launch = { type: 'launch', x: 0, y: 3.6, z: 0, time: 0 }
  function update(frame) {
    const { run, phase, dt } = frame
    const playing = phase === 'flight' || phase === 'over'
    density = unit(settings.particles ?? 1) * (settings.quality === 'low' ? 0.54 : 1)
    if (run !== active || !playing) {
      active = run
      length = settle = heat = 0
    }
    stamps.begin()
    bands.begin()
    if (playing && density > 0) {
      if (run.done) settle += clamp(dt, 0, 0.125)
      now = run.time + settle
      const next = roadOffset(run)
      if (offset !== next) length = 0
      offset = next
      if (frame.disc?.position) origin.copy(frame.disc.position)
      else origin.set(run.x, run.y, worldZ(run.z))
      // Never bridge the teleport with a ribbon stretching back to the entrance.
      if (!length) {
        past[0].copy(origin)
        length = 1
      }
      stamps.focus(frame.camera, origin)
      let intensity = run.boosting || run.diving || run.rocket > 0 || run.gate ? 1 : 0
      const party = frame.flair?.impact === 'confetti' || run.fever > 0
      if (now < 0.92) burst(run, launch, -1, party)
      for (let i = run.events.length - 1; i >= 0; i--) {
        const e = run.events[i]
        if (now - e.time > 0.92) break
        if (e.type !== 'coin' && e.type !== 'miss')
          intensity = Math.max(intensity, 1 - 2.5 * (now - e.time))
        burst(run, e, i, party || ['fever', 'wild'].includes(e.type))
      }
      heat += (intensity - heat) * (1 - exp(-dt * 17))
      const forward = run.warp ? 0 : run.vz * stretch(run.z, run.rate, offset)
      wake(frame, forward)
      streaks(run, forward)
    }
    stamps.end()
    bands.end()
  }
  function dispose() {
    stamps.dispose()
    for (const m of [stamps.mesh, bands.mesh]) {
      scene.remove(m)
      m.material.dispose()
      m.geometry.dispose()
    }
  }
  return { update, dispose }
}
