import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { addProps } from './props.js'

const { sin, cos, PI } = Math
const turn = PI * 2
const ink = '#221854'
const gold = '#ffbb20'
const mint = '#39ffda'
const pink = '#ff377e'
const white = '#fff6dc'
const palettes = [
  {
    road: '#40bdbb',
    side: '#1779a3',
    teeth: '#fc4073',
    sun: '#ffd333',
    line: '#e6fff3',
    wall: '#2c44a6',
    bar: '#1cdea8',
    garden: '#64c445',
    tip: mint,
  },
  {
    road: '#f394ae',
    side: '#a34388',
    teeth: '#e83c7a',
    sun: '#74f6dc',
    line: '#fff4d9',
    wall: '#983cd2',
    bar: '#ffac37',
    garden: '#c376e4',
    tip: '#ffe43c',
  },
  {
    road: '#48388c',
    side: '#160f4a',
    teeth: '#bf42f8',
    sun: '#53efee',
    line: '#8990ff',
    wall: '#36359d',
    bar: '#f844fd',
    garden: '#3444a1',
    tip: '#1bffff',
  },
]
const zone = (i) => (i < 0 ? 0 : Math.floor(i / 10) % 3)

function roll(seed) {
  return () => ((seed = Math.imul(1664525, seed) + 1013904223) >>> 0) * 2.3283064365386963e-10
}

function canvasMap(size, height = size) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = height
  const map = new T.CanvasTexture(canvas)
  map.anisotropy = 4
  map.colorSpace = T.SRGBColorSpace
  return map
}
function stroke(c, points, width, color) {
  c.lineWidth = width
  c.strokeStyle = color
  c.beginPath()
  for (const [x, y] of points) c.lineTo(x, y)
  c.stroke()
}
function dot(c, x, y, r, color) {
  c.fillStyle = color
  c.beginPath()
  c.arc(x, y, r, 0, turn)
  c.fill()
}

// Work in metres in an artist's top-down view. UV y runs towards the camera.
// All markings bake into three reusable tiles, including the wood grain.
function paintDeck(map, index, grain) {
  const { road, line, side, sun } = palettes[index]
  const canvas = map.image,
    c = canvas.getContext('2d')
  c.setTransform(canvas.width / 28, 0, 0, canvas.height / 30, canvas.width / 2, 0)
  const ramp = c.createLinearGradient(-14, 0, 14, 0)
  for (const [t, col] of [
    [0, side],
    [0.15, road],
    [0.85, road],
    [1, side],
  ])
    ramp.addColorStop(t, col)
  c.fillStyle = ramp
  c.fillRect(-14, 0, 28, 30)
  const random = roll(481)
  c.lineJoin = c.lineCap = 'round'
  // Wide tropical boardwalk, dipped strawberry coating, and indigo circuit boards.
  if (index === 0) {
    if (grain) {
      c.save()
      c.globalAlpha = 0.145
      c.globalCompositeOperation = 'overlay'
      for (let x = -14; x < 14; x += 7)
        for (let y = 0; y < 30; y += 2.5) c.drawImage(grain, x, y, 7, 2.5)
      c.restore()
    }
    for (let row = 0; row < 24; row++) {
      const y = row * 1.25
      c.fillStyle = row % 2 ? '#ffffff0d' : '#0034560c'
      c.fillRect(-14, y, 28, 1.25)
      c.fillStyle = '#10497e39'
      c.fillRect(-14, y, 28, 0.045)
      c.fillStyle = '#ffffea30'
      c.fillRect(-14, y + 0.045, 28, 0.035)
      for (let x = (row % 3) * 3 - 11; x < 13; x += 9) {
        c.fillStyle = '#09507c30'
        c.fillRect(x, y, 0.04, 1.25)
        for (const a of [-0.115, 0.13])
          for (const t of [0.19, 1.06]) dot(c, x + a, y + t, 0.042, '#0042735a')
      }
    }
  } else if (index === 1) {
    for (let x = -14; x < 14; x += 3.5)
      for (let y = 0; y < 30; y += 3.75) {
        c.fillStyle = '#fff6db26'
        c.beginPath()
        c.roundRect(x + 0.045, y + 0.045, 3.41, 3.66, 0.54)
        c.fill()
        stroke(
          c,
          [
            [x + 0.46, y + 0.26],
            [x + 2.58, y + 0.26],
          ],
          0.078,
          '#fff4e928',
        )
      }
    for (let k = 0; k < 750; k++) {
      const x = 28 * random() - 14,
        y = random() * 30,
        a = random() * turn
      stroke(
        c,
        [
          [x, y],
          [x + 0.225 * sin(a), y + 0.225 * cos(a)],
        ],
        0.082,
        ['#fff8ae83', '#fffce666', '#50f6d598', '#d61f742e'][k % 4],
      )
    }
  } else {
    for (let i = -13; i <= 13; i++)
      stroke(
        c,
        [
          [i, 0],
          [i, 30],
        ],
        0.025,
        '#89ceff18',
      )
    for (let i = 0; i < 30; i++)
      stroke(
        c,
        [
          [-14, i],
          [14, i],
        ],
        0.025,
        '#89ceff18',
      )
    for (const d of [-1, 1])
      for (let i = 0; i < 10; i++) {
        const x = d * (3.5 + i * 0.88),
          y = 27 - random() * 16
        stroke(
          c,
          [
            [x, 30],
            [x, y],
            [x - d * 1.9, y - 1.9],
            [x - d * 1.9, y - 7],
          ],
          0.07,
          i % 2 ? '#29daff48' : '#ff8ffe45',
        )
        dot(c, x - d * 1.9, y - 7, 0.195, '#fffffc55')
      }
  }
  // A soft reflected skyline and edge falloff keep the main lane quiet.
  for (const d of [-1, 1]) {
    c.save()
    c.scale(d, 1)
    const shade = c.createLinearGradient(11.5, 0, 14, 0)
    shade.addColorStop(0, '#16215000')
    shade.addColorStop(0.7, '#1621500a')
    shade.addColorStop(1, '#121443a1')
    c.fillStyle = shade
    c.fillRect(11.5, 0, 2.5, 30)
    c.fillStyle = line
    c.fillRect(12.67, 0, 0.16, 30)
    c.fillStyle = sun
    c.fillRect(12.9, 0, 0.26, 30)
    c.fillStyle = side
    c.fillRect(13.2, 0, 0.13, 30)
    for (let i = 0; i < 100; i++) {
      const y = i * 0.3
      for (let j = 0; j < 9; j++)
        dot(c, 12.4 - j * 0.33 + (i % 2) * 0.1, y, 0.086 - j * 0.008, '#fdf7c83d')
      c.fillStyle = line
      c.fillRect(13.37, y, i % 10 === 0 ? 0.39 : i % 5 === 0 ? 0.25 : 0.12, 0.042)
    }
    for (let i = 0; i < 6; i++) {
      const y = i * 5
      c.fillStyle = '#fcffed80'
      c.fillRect(8.31, y, 0.115, 2.88)
      for (let k = 0; k < 2; k++)
        stroke(
          c,
          [
            [9.47, y + 2.89 + k * 0.74],
            [10.4, y + 2.12 + k * 0.74],
            [11.33, y + 2.89 + k * 0.74],
          ],
          0.255,
          '#fffdcf94',
        )
    }
    c.restore()
  }
  for (const y of [4, 19]) {
    for (let i = 0; i < 3; i++)
      stroke(
        c,
        [
          [-2.12, y + i * 0.93 + 1.1],
          [0, y + i * 0.93],
          [2.12, y + i * 0.93 + 1.1],
        ],
        0.43,
        ['#fffeeb42', '#fffeeb30', '#fffeeb22'][i],
      )
  }
  map.needsUpdate = true
}

function batch() {
  const parts = []
  function add(geometry, color, x, y, z, rx = 0, ry = 0, rz = 0) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry
    g.rotateX(rx)
    g.rotateY(ry)
    g.rotateZ(rz)
    g.translate(x, y, z)
    const shade = new T.Color(color)
    const n = g.attributes.position.count
    const colors = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) shade.toArray(colors, i * 3)
    g.setAttribute('color', new T.BufferAttribute(colors, 3))
    parts.push(g)
  }
  function box(color, x, y, z, w, h, d, r = 0, rx = 0, ry = 0, rz = 0) {
    add(
      r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d),
      color,
      x,
      y,
      z,
      rx,
      ry,
      rz,
    )
  }
  function post(color, x, y, z, top, bottom, h, n = 12, rx = 0, rz = 0) {
    add(new T.CylinderGeometry(top, bottom, h, n), color, x, y, z, rx, 0, rz)
  }
  function finish() {
    const geometry = mergeGeometries(parts)
    for (const g of parts) g.dispose()
    parts.length = 0
    return geometry
  }
  return { box, add, post, finish }
}

function shoulders(index, simple) {
  const { wall, teeth, bar, garden, sun } = palettes[index]
  const { box: bumper, post, finish } = batch()
  const box = simple
    ? (c, x, y, z, w, h, d, r, ...rotation) => bumper(c, x, y, z, w, h, d, 0, ...rotation)
    : bumper
  for (const d of [-1, 1]) {
    box(ink, d * 15.49, -0.805, 0, 3.02, 1.6, 30)
    box(wall, d * 15.45, 0.027, 0, 3.1, 0.07, 30)
    box(garden, d * 16.03, 0.097, 0, 1.51, 0.21, 30)
    box(ink, d * 16.87, 0.175, 0, 0.25, 0.48, 30)
    box(teeth, d * 16.86, 0.28, 0, 0.29, 0.28, 30)
    box(ink, d * 14.5, 0.29, 0, 1.26, 0.62, 30)
    box(wall, d * 14.47, 0.5, 0, 1.27, 0.47, 30)
    box(white, d * 13.79, 0.12, 0, 0.28, 0.07, 30, 0, 0, 0, d * 0.77)
    box(ink, d * 14.38, 0.89, 0, 1.12, 0.33, 30)
    box(bar, d * 14.43, 0.932, 0, 1.15, 0.23, 30)
    box(white, d * 14.19, 1.041, 0, 0.175, 0.055, 30)
    for (let i = 0; i < 10; i++) {
      const z = -13.5 + 3 * i
      // Rubber crash panels, chamfered at both ends. The shared dark
      // subframe makes the gaps read at speed even without shadow maps.
      box(i % 2 ? teeth : white, d * 14.17, 0.56, z, 0.93, 0.56, 2.965, 0.109)
      box(sun, d * 14.43, 1.082, z, 0.7, 0.16, 2.67, 0.076)
      box(wall, d * 15.08, 0.63, z + 1.5, 0.41, 1.23, 0.34)
      box(ink, d * 15.08, 1.19, z + 1.5, 0.48, 0.22, 0.41)
    }
    for (let i = 0; i < 3; i++) {
      const z = 10 * i - 12.6 + (d > 0 ? 3 : 0)
      const x = d * 15.17
      post(ink, x, 1.3, z, 0.21, 0.31, 1.26)
      post(wall, x, 1.53, z, 0.22, 0.23, 0.45)
      post(white, x, 2.88, z, 0.056, 0.088, 2.53, 8)
      post(teeth, x, 3.7, z, 0.086, 0.094, 0.86, 8)
      post(gold, x, 4.15, z, 0.15, 0.13, 0.23, 8)
      post(white, x, 4.27, z, 0.037, 0.13, 0.11, 8)
    }
  }
  return finish()
}

// Independent pennants bend along their length, fastened at the mast.
// Bake the UV span into the mesh so the billow is exactly zero at the seam.
function pennants() {
  const pos = [],
    uv = [],
    index = [],
    rgb = []
  for (const d of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const z = 10 * i - 12.6 + (d > 0 ? 3 : 0),
        x = d * 15.17
      const offset = pos.length / 3
      const color = new T.Color([pink, gold, mint][(i + (d > 0 ? 1 : 0)) % 3])
      for (let j = 0; j <= 10; j++) {
        const s = j / 10,
          n = offset + j * 2
        for (let r = 0; r < 2; r++) {
          pos.push(x + d * s * 1.42, 4.04 - r * (1.27 - s * 1.15) - 0.47 * s, z + s * 1.9)
          uv.push(s, r)
          rgb.push(color.r, color.g, color.b)
        }
        if (j > 0) index.push(n - 2, n - 1, n, n, n - 1, n + 1)
      }
    }
  const g = new T.BufferGeometry()
  g.setIndex(index)
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  return g
}
function cloth(time) {
  const m = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
  m.onBeforeCompile = (s) => {
    s.uniforms.trackTime = time
    s.vertexShader =
      'uniform float trackTime; varying vec2 vPennant;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      float wave = sin(trackTime*5.1+position.z*.76-uv.x*8.);
      transformed.x+=uv.x*.17*wave;
      transformed.y+=uv.x*.25*wave;
      vPennant=uv;
    `,
      )
    s.fragmentShader =
      'varying vec2 vPennant;\n' +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      vec2 p=vPennant;
      float line=abs(p.x+.15*abs(p.y-.5)-.37);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.91,.76),1.-step(.077,line));
      diffuseColor.rgb*=.8+.19*p.y;
    `,
      )
  }
  return m
}

function pad(signals) {
  const gear = batch()
  const { box, post, add } = gear
  // Raised platform fixed to the launch end of the track. Top deck at
  // +0.58 m and centre +2.5 m in Three space match the cannon's footprint.
  post(ink, 0, 0.083, 2.5, 4.18, 4.34, 0.17, 64)
  post('#4a4695', 0, 0.16, 2.5, 4.05, 4.18, 0.15, 64)
  post(ink, 0, 0.25, 2.5, 3.9, 3.94, 0.16, 64)
  post(gold, 0, 0.328, 2.5, 3.83, 3.96, 0.095, 64)
  post(ink, 0, 0.385, 2.5, 3.83, 3.83, 0.065, 64)
  post('#353786', 0, 0.45, 2.5, 3.7, 3.83, 0.13, 64)
  post('#7474cd', 0, 0.534, 2.5, 3.65, 3.7, 0.06, 64)
  post('#454997', 0, 0.562, 2.5, 3.22, 3.22, 0.034, 64)
  post('#222454', 0, 0.57, 2.5, 2.16, 2.33, 0.022, 64)
  function ring(batch, color, r, w, y, offset = 0, arc = turn) {
    batch.add(
      new T.RingGeometry(r, r + w, Math.max(8, Math.ceil((72 * arc) / turn)), 1, offset, arc),
      color,
      0,
      y,
      2.5,
      -PI / 2,
    )
  }
  ring(gear, white, 3.49, 0.047, 0.577)
  ring(gear, ink, 3.03, 0.125, 0.585)
  ring(gear, ink, 2.23, 0.25, 0.588)
  ring(signals, mint, 2.3, 0.105, 0.592)
  for (let i = 0; i < 24; i++) {
    const a = (i * turn) / 24
    ring(gear, i % 2 ? ink : gold, 3.31, 0.16, 0.581, a, 0.215)
    ring(signals, mint, 3.054, 0.076, 0.59, a + 0.01, 0.16)
    const x = cos(a),
      z = sin(a)
    post('#191643', x * 3.61, 0.57, 2.5 + z * 3.61, 0.05, 0.077, 0.045, 6)
    post('#e2dbef', x * 3.61, 0.599, 2.5 + z * 3.61, 0.038, 0.052, 0.017, 6)
    box(
      i % 3 ? white : gold,
      x * 2.77,
      0.586,
      2.5 + z * 2.77,
      0.37,
      0.027,
      i % 3 ? 0.039 : 0.13,
      0,
      0,
      -a,
    )
  }
  for (const d of [-1, 1]) {
    const x = d * 3.25,
      z = 1.6
    post(ink, x, 0.768, z, 0.46, 0.66, 0.46, 10)
    post('#7350d1', x, 0.872, z, 0.465, 0.55, 0.28, 10)
    post(gold, x, 1.016, z, 0.46, 0.46, 0.083, 10)
    post(ink, x, 1.46, z, 0.326, 0.42, 0.868, 10)
    for (let i = 0; i < 4; i++) {
      const radius = 0.446 - i * 0.023
      signals.post(mint, x, 1.178 + i * 0.18, z, radius - 0.015, radius, 0.115, 10)
    }
    post(ink, x, 1.909, z, 0.449, 0.427, 0.128, 10)
    post(gold, x, 1.999, z, 0.356, 0.448, 0.117, 10)
    signals.post(white, x, 2.091, z, 0.24, 0.321, 0.064, 10)
    add(new T.SphereGeometry(0.23, 12, 6, 0, turn, 0, PI / 2), pink, x, 2.12, z)
  }
  return gear.finish()
}

function startingGrid(low) {
  const map = canvasMap(low ? 512 : 1024, low ? 256 : 512)
  const c = map.image.getContext('2d')
  c.setTransform(map.image.width / 28, 0, 0, map.image.height / 14, map.image.width / 2, 0)
  const bg = c.createRadialGradient(0, 9, 3.1, 0, 9, 5.4)
  bg.addColorStop(0, '#031343e6')
  bg.addColorStop(0.52, '#041753a1')
  bg.addColorStop(1, '#061b5900')
  c.fillStyle = bg
  c.fillRect(-14, 0, 28, 14)
  for (let i = 0; i < 38; i++) {
    for (let j = 0; j < 2; j++) {
      c.fillStyle = (i + j) % 2 ? '#172164d5' : '#fff9daee'
      c.fillRect((i - 19) * 0.69, 0.78 + j * 0.68, 0.697, 0.69)
    }
  }
  c.fillStyle = '#fff9da'
  c.fillRect(-13.3, 0.51, 26.6, 0.15)
  c.fillRect(-13.3, 2.26, 26.6, 0.15)
  c.lineJoin = 'round'
  for (const d of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const a = i * 1.45
      const corners = [
        [4.1 * d, a + 4.5],
        [5.63 * d, a + 3.73],
        [7.16 * d, a + 4.5],
      ]
      stroke(c, corners, 0.96, ink)
      stroke(c, corners, 0.62, i > 1 ? gold : mint)
    }
    for (let i = 0; i < 7; i++) {
      const x = 8.8 + i * 0.41
      c.fillStyle = '#fff5db9e'
      c.fillRect(d * x, 3.02, 0.19 * d, 6.6 - i * 0.88)
    }
  }
  return map
}

// Recycle the Quaternius plant instances individually. The same packed
// clumps survive a long run, including jumps across multiple clock ticks.
function garden(root, low, settings, time) {
  const group = new T.Group()
  root.add(group)
  const random = roll(505)
  const plants = []
  const length = low ? 60 : 80
  for (const d of [-1, 1])
    for (let i = 0; i < length; i++) {
      if (low && i % 2) continue
      const x = d * (15.94 + random() * 0.33),
        z = -i + random() * 0.37
      const flower = i % 7 === 0
      const size = flower ? 0.68 + random() * 0.36 : 1.29 + random() * 0.52
      plants.push({
        name: flower ? 'flower_a_group' : 'plant_broad_large',
        x,
        y: 0.17,
        z,
        sx: size,
        sy: flower ? size : size * 1.46,
        angle: random() * turn,
        color: flower ? (i % 2 ? pink : gold) : '#59bd4a',
      })
    }
  const clear = addProps(group, plants, {
    wind: { x: 1, z: 1 },
    low,
    reduced: settings.reduced,
    clock: time,
  })
  const tints = [
    ['#45c44d', '#75da41', '#ffbf21', '#ff4479'],
    ['#9735b8', '#f4499e', '#fff883', '#67ffcc'],
    ['#486ef5', '#863adc', '#00ffbf', '#ff3fe6'],
  ].map((row) => row.map((x) => new T.Color(x)))
  const bases = new WeakMap()
  return {
    update(z, shift) {
      for (const obj of group.children) {
        const array = obj.instanceMatrix.array
        let base = bases.get(obj)
        if (!base) {
          base = Float32Array.from({ length: obj.count }, (_, i) => array[16 * i + 14])
          bases.set(obj, base)
          obj.frustumCulled = false
          obj.userData.turn = -Infinity
        }
        const groupTurn = Math.floor((z - 12) / 4)
        if (groupTurn === obj.userData.turn && shift === obj.userData.shift) continue
        obj.userData.shift = shift
        obj.userData.turn = groupTurn
        const flowers = obj.material.name === 'Flowers'
        for (let i = 0; i < obj.count; i++) {
          const point = base[i] - length * Math.ceil((4 * groupTurn + base[i]) / length)
          array[16 * i + 14] = point
          if (obj.instanceColor)
            obj.setColorAt(i, tints[zone(Math.floor((shift - point) / 30))][(flowers ? 2 : 0) + (i % 2)])
        }
        obj.instanceMatrix.needsUpdate = true
        if (obj.instanceColor) obj.instanceColor.needsUpdate = true
      }
    },
    clear,
  }
}

// Pair the distance boards in one draw. Warps advance the odometer while
// the posts stay in their original positions on the physical track.
function milestones(group, settings, keep) {
  const metric = settings.units === 'm'
  const interval = metric ? 100 : 300 * 0.3048
  const unit = metric ? 'm' : 'ft'
  const signs = [-1, 1].map((side) =>
    new T.PlaneGeometry(4.45, 5.8).rotateY(-side * 0.56).translate(side * 15.08, 3.9, 0),
  )
  const geo = keep(mergeGeometries(signs))
  for (const g of signs) g.dispose()
  const cards = Array.from({ length: 3 }, () => {
    const map = keep(canvasMap(256, 336))
    const paint = keep(new T.MeshBasicMaterial({ map, alphaTest: 0.4 }))
    const mesh = new T.Mesh(geo, paint)
    group.add(mesh)
    return { mesh, map }
  })
  function print(map, index, metres, shift) {
    const accent = palettes[zone(Math.floor((index * interval + shift) / 30))].tip
    const c = map.image.getContext('2d')
    c.clearRect(0, 0, 256, 336)
    function plate(x, y, w, h, r, color) {
      c.beginPath()
      c.roundRect(x, y, w, h, r)
      c.fillStyle = color
      c.fill()
    }
    plate(107, 130, 42, 206, 4, ink)
    plate(114, 130, 10, 206, 4, '#6265b6')
    for (let i = 0; i < 3; i++) plate(107, 175 + 16 * i, 42, 7, 2, accent)
    plate(0, 0, 256, 157, 28, ink)
    plate(6, 6, 244, 139, 25, accent)
    plate(12, 13, 232, 125, 21, ink)
    plate(22, 34, 212, 6, 3, accent)
    for (let i = 0; i < 14; i++) plate(24 + 15 * i, 24 + (i % 2) * 7, 11, 10, 2, white)
    c.fillStyle = white
    c.textAlign = 'center'
    const value = Math.round(metric ? metres : metres / 0.3048)
    const label = value.toLocaleString('en-US')
    if (value >= 100000) {
      c.font = '52px "Lilita One", "Arial Black", sans-serif'
      c.fillText(label, 128, 85, 212)
      c.font = '30px "Lilita One", "Arial Black", sans-serif'
      c.fillStyle = accent
      c.fillText(unit, 128, 113)
    } else {
      c.font = '65px "Lilita One", "Arial Black", sans-serif'
      c.fillText(label + ' ' + unit, 128, 108, 212)
    }
    plate(30, 120, 196, 6, 3, accent)
    map.needsUpdate = true
  }
  let next, previousOffset
  return ({ z, distance, warpMeters = 0, warp, zoneOffset = 0 }) => {
    if (warp) return
    const first = Math.floor((z - 12) / interval) + 1
    const shifted = previousOffset !== warpMeters
    if (!shifted && first === next) return
    next = first
    previousOffset = warpMeters
    for (let i = 0; i < 3; i++) {
      const index = first + i
      const card = cards[index % 3]
      if (!shifted && card.index === index) continue
      card.index = index
      card.mesh.visible = index > 0
      if (index > 0) {
        const markerZ = index * interval
        card.mesh.position.z = -markerZ
        print(card.map, index, (distance ?? z + warpMeters) + (markerZ - z), zoneOffset)
      }
    }
  }
}

// Fade the two surfaces into the woven finish stripe at each zone boundary.
// The next boundary is already well beyond the fog when we move the stamp.
function crossover(group, keep, low) {
  const materials = palettes.map(({ road, tip }, i) => {
    const map = keep(canvasMap(low ? 512 : 1024, low ? 128 : 256))
    const c = map.image.getContext('2d')
    const stripe = c.createLinearGradient(0, 0, 0, map.image.height)
    const previous = palettes[(i + 2) % 3].road
    stripe.addColorStop(0, road + '00')
    stripe.addColorStop(0.32, road)
    stripe.addColorStop(0.68, previous)
    stripe.addColorStop(1, previous + '00')
    c.fillStyle = stripe
    c.fillRect(0, 0, map.image.width, map.image.height)
    c.scale(map.image.width / 28, map.image.height / 7)
    c.fillStyle = ink
    c.fillRect(0, 2.73, 28, 1.54)
    c.fillStyle = tip
    c.fillRect(0, 2.84, 28, 0.09)
    c.fillRect(0, 4.07, 28, 0.09)
    c.fillStyle = white
    for (let j = 0; j < 56; j++) c.fillRect(j * 0.5, 3 + (j % 2) * 0.5, 0.5, 0.5)
    return keep(new T.MeshLambertMaterial({ map, transparent: true, depthWrite: false }))
  })
  const strip = new T.Mesh(keep(new T.PlaneGeometry(28, 7).rotateX(-PI / 2)), materials[0])
  strip.receiveShadow = true
  group.add(strip)
  return (z, shift) => {
    const border = Math.floor((z - 18) / 300) + 1
    strip.visible = border > 0 && border * 300 - z < 190
    strip.material = materials[(border + shift / 300) % 3]
    strip.position.set(0, 0.016, -border * 300)
  }
}

export function createTrack(scene, settings) {
  const low = settings.quality === 'low'
  const group = new T.Group()
  group.name = 'Frenzy · Track'
  scene.add(group)
  const resources = new Set()
  function keep(x) {
    resources.add(x)
    return x
  }
  const time = { value: 0 }
  const flora = garden(group, low, settings, time)
  const markers = milestones(group, settings, keep)
  const finishLine = crossover(group, keep, low)
  const trim = keep(new T.MeshPhongMaterial({ vertexColors: true, specular: 0x2c2448, shininess: 28 }))
  const boards = palettes.map((_, i) => {
    const map = keep(canvasMap(low ? 512 : 1024))
    paintDeck(map, i)
    return keep(new T.MeshPhongMaterial({ map, specular: 0x181534, shininess: 24 }))
  })
  const grain = new Image()
  grain.onload = () => paintDeck(boards[0].map, 0, grain)
  grain.src = (import.meta.env?.BASE_URL ?? './') + 'arcade/track/grain.webp'
  const rails = palettes.map((_, i) => keep(shoulders(i, true)))
  const near = low ? rails : palettes.map((_, i) => keep(shoulders(i, false)))
  const plane = keep(new T.PlaneGeometry(28, 30).rotateX(-PI / 2))
  const flags = keep(pennants()),
    fabric = keep(cloth(time))
  const slots = Array.from({ length: 8 }, () => {
    const board = new T.Mesh(plane, boards[0]),
      edge = new T.Mesh(rails[0], trim),
      sails = new T.Mesh(flags, fabric)
    board.receiveShadow = true
    edge.receiveShadow = !low
    const section = new T.Group()
    section.add(board, edge, sails)
    group.add(section)
    return { section, board, edge }
  })
  const start = new T.Group()
  group.add(start)
  const signals = batch()
  const platform = new T.Mesh(keep(pad(signals)), trim)
  platform.castShadow = !low
  platform.receiveShadow = true
  const glow = keep(new T.MeshBasicMaterial({ vertexColors: true }))
  const lights = new T.Mesh(keep(signals.finish()), glow)
  const grid = new T.Mesh(
    keep(new T.PlaneGeometry(28, 14).rotateX(-PI / 2)),
    keep(
      new T.MeshLambertMaterial({ map: keep(startingGrid(low)), transparent: true, depthWrite: false }),
    ),
  )
  grid.position.set(0, 0.009, 0.5)
  grid.receiveShadow = true
  start.add(platform, lights, grid)
  let last = -Infinity,
    lastShift = 0
  return {
    update({ run, clock, phase, power = 0 }) {
      const z = run.z
      time.value = settings.reduced ? 0 : clock
      start.visible = z < 25
      if (start.visible) {
        const charge = phase === 'charging' ? power : 0
        const pulse = settings.reduced ? 1 : 0.9 + 0.1 * sin(clock * (3.8 + charge * 5))
        glow.color.setRGB(
          pulse * (1 + charge * 4),
          pulse * (1 + charge * 0.32),
          pulse * (1 - charge * 0.74),
        )
      }
      const segment = Math.floor((z - 20) / 30)
      const shift = run.zoneOffset || 0
      if (last !== segment || shift !== lastShift) {
        lastShift = shift
        last = segment
        for (let i = 0; i < slots.length; i++) {
          const index = i + segment
          const { section, board, edge } = slots[((index % 8) + 8) % 8]
          section.position.z = -(index + 0.5) * 30
          const biome = zone(index + shift / 30)
          board.material = boards[biome]
          edge.geometry = (i < 3 ? near : rails)[biome]
          edge.castShadow = !low && i < 3
        }
      }
      for (const { section } of slots) {
        const offset = -section.position.z - z
        section.visible = offset > -29 && offset < 196
      }
      flora.update(z, shift)
      markers(run)
      finishLine(z, shift)
    },
    dispose() {
      grain.onload = null
      flora.clear()
      group.removeFromParent()
      for (const item of resources) item.dispose()
      resources.clear()
    },
  }
}
