import { discCanvas } from './cosmetics.js'
import { CATALOG } from './discs.js'
import { trajectory } from './arcade-physics.js'

// A forward perspective built from painted billboards and a projected ribbon.
// Both renderers use the exact same collision planes and controls.
const tau = Math.PI * 2
const ink = '#201956',
  white = '#fffef2',
  mint = '#56ffe4',
  pink = '#ff4a8e',
  yellow = '#ffdb2f'
const unit = (n) => Math.max(0, Math.min(1, n))
const themes = [
  {
    sky: 'meadow',
    skyTop: '#008cee',
    haze: '#acfffa',
    sea: '#13b6db',
    lane: ['#52eff1', '#44dbe8'],
    rail: '#f87524',
    edge: '#0061a8',
    plant: '#57da4f',
  },
  {
    sky: 'canyon',
    skyTop: '#ad4edc',
    haze: '#ffc9e7',
    sea: '#fa8ed0',
    lane: ['#ffe698', '#ffcf87'],
    rail: '#ff488d',
    edge: '#ba3187',
    plant: '#ff88c7',
  },
  {
    sky: 'tempest',
    skyTop: '#211355',
    haze: '#9d9aff',
    sea: '#34257f',
    lane: ['#5853ba', '#5246aa'],
    rail: '#00ffe8',
    edge: '#0e175c',
    plant: '#53fce2',
  },
]
const zone = (z) => Math.floor(Math.max(z, 0) / 300) % 3

function paint(c, path, fill, stroke = ink, width = 6) {
  if (fill) {
    c.fillStyle = fill
    c.fill(path)
  }
  if (stroke) {
    c.strokeStyle = stroke
    c.lineWidth = width
    c.stroke(path)
  }
}
function path(c, d, ...style) {
  paint(c, new Path2D(d), ...style)
}
function ellipse(c, x, y, w, h, ...style) {
  const p = new Path2D()
  p.ellipse(x, y, w, h, 0, 0, tau)
  paint(c, p, ...style)
}
function dot(c, x, y, r, ...style) {
  ellipse(c, x, y, r, r, ...style)
}
function gradient(c, from, to, ...colors) {
  const g = c.createLinearGradient(0, from, 0, to)
  colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col))
  return g
}
function polar(c, n, fn) {
  c.save()
  for (let i = 0; i < n; i++) {
    fn(i)
    c.rotate(tau / n)
  }
  c.restore()
}
function gleam(c, x, y, size, fill = white) {
  c.save()
  c.translate(x, y)
  c.scale(size / 20, size / 20)
  path(c, 'M0 -24 Q3 -3 18 0 Q3 3 0 24 Q-3 3 -18 0 Q-3 -3 0 -24Z', fill, null)
  c.restore()
}

// Composite the detailed illustrations once, not per object per frame.
// Sprite artwork uses one hundred drawing units per radius.
function tile(draw, size = 256) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const c = canvas.getContext('2d')
  c.lineJoin = c.lineCap = 'round'
  c.translate(size / 2, size / 2)
  c.scale(size / 256, size / 256)
  draw(c)
  return canvas
}
function hoop(c, zone) {
  const hue = [yellow, pink, mint][zone]
  const shadow = ['#ff6e00', '#bc227e', '#00a2de'][zone]
  const light = gradient(c, -103, 103, white, hue, shadow, hue)
  for (const [stroke, width] of [
    [ink, 29],
    [shadow, 24],
    [light, 18],
    [white, 3],
  ]) {
    dot(c, 0, 0, 104, null, stroke, width)
  }
  dot(c, 0, 0, 88, null, white, 2)
  polar(c, 8, (i) => {
    path(c, 'M-15 -112 L-10 -97 H-3 L-8 -112 Z M-4 -112 L1 -97 H8 L3 -112Z', ink, null)
    if (i % 2 === 0) {
      path(c, 'M0 -123 L15 -107 L0 -89 L-15 -107Z', hue, ink, 4)
      path(c, 'M0 -117 L8 -107 L0 -98 L-8 -107Z', white, null)
    }
  })
  gleam(c, -73, -75, 22)
  gleam(c, 82, 68, 13)
}
function coin(c) {
  dot(c, 0, 6, 91, '#df6b0d', ink, 10)
  dot(c, 0, -4, 91, gradient(c, -95, 95, '#fffeae', '#ffb100', '#fff492'), ink, 7)
  dot(c, 0, -4, 70, gradient(c, -62, 62, '#ff9c00', '#ffce21'), '#d85b0b', 6)
  path(c, 'M-5 -60 L39 -60 L12 -14 L46 -14 L-23 58 L-11 7 L-46 7Z', white, '#cc540a', 7)
  gleam(c, -63, -62, 26)
}
export function gadget(c, type) {
  if (type === 'bomb') {
    path(c, 'M31 -61 Q39 -114 77 -96', null, ink, 14)
    path(c, 'M31 -61 Q39 -114 77 -96', null, '#ffb344', 7)
    path(c, 'M4 -59 L13 -89 L58 -73 L45 -42 Z', '#97a6ce')
    path(
      c,
      'M73 -100 L89 -123 L90 -106 L119 -116 L100 -96 L120 -85 L97 -84 L100 -62 L80 -81 L70 -60 L68 -84 L46 -90Z',
      yellow,
      '#ff5400',
      6,
    )
    dot(c, 84, -96, 10, white, null)
    const dark = c.createRadialGradient(-39, -29, 10, -11, 9, 92)
    dark.addColorStop(0, '#8180bc')
    dark.addColorStop(0.5, '#373678')
    dark.addColorStop(1, '#0e1033')
    dot(c, -8, 15, 84, dark, ink, 7)
    path(c, 'M-65 -6 Q-86 46 -19 32 L-15 14Z M50 -5 Q67 46 6 32 L0 14Z', white, ink, 5)
    for (const x of [-28, 12]) ellipse(c, x, 23, 6, 10, ink, null)
    path(c, 'M-31 54 Q-2 41 20 48', null, '#ff7061', 7)
    path(c, 'M-65 -32 Q-53 -49 -30 -51', null, '#ffffffaa', 11)
  } else if (type === 'coin') coin(c)
  else if (type === 'trampoline') {
    for (const x of [-62, 0, 62]) {
      c.save()
      c.translate(x, 0)
      for (const color of [ink, white])
        path(c, 'M0 3 L12 14 L-12 25 L12 36 L-12 47 L0 58', null, color, color === ink ? 15 : 7)
      c.restore()
    }
    ellipse(c, 0, 59, 96, 25, gradient(c, 34, 84, pink, '#bb2054'))
    ellipse(c, 0, 0, 107, 38, '#573bb1', ink, 10)
    ellipse(c, 0, -5, 107, 38, null, yellow, 13)
    ellipse(c, 0, -5, 78, 22, null, white, 4)
    for (const y of [0, -37]) {
      c.save()
      c.translate(0, y)
      path(c, 'M-45 -27 L0 -63 L45 -27 V-2 L0 -33 L-45 -2Z', mint)
      c.restore()
    }
  } else if (type === 'rocket') {
    c.rotate(0.47)
    path(c, 'M-25 48 Q-41 82 0 116 Q41 82 25 48 Z', '#ff791d')
    path(c, 'M-15 48 L0 97 L15 48 Z', yellow, null)
    path(c, 'M-26 -17 Q-82 0 -69 72 L-24 37 H24 L69 72 Q82 0 26 -17Z', '#ee3556')
    path(c, 'M-33 53 Q-68 -43 0 -111 Q68 -43 33 53Z', gradient(c, -100, 53, '#fffaf3', white, '#a5daf5'))
    path(c, 'M-35 -55 Q-18 -96 0 -111 Q18 -96 35 -55Z', '#ff334e')
    dot(c, 0, -8, 26, '#0599e3')
    dot(c, -6, -15, 9, white, null)
    path(c, 'M-34 36 H34 V55 H-34Z', '#ff3455')
  } else if (type === 'magnet') {
    c.rotate(0.32)
    for (const [stroke, width] of [
      [ink, 55],
      ['#ff2453', 42],
      ['#ff9eac', 7],
    ])
      path(c, 'M-60 -74 V20 A60 60 0 1 0 60 20 V-74', null, stroke, width)
    path(c, 'M-84 -82 H-36 V-43 H-84Z M36 -82 H84 V-43 H36Z', white)
    path(c, 'M-11 -73 L24 -73 L4 -33 H30 L-14 26 L-4 -13 H-30Z', yellow, ink, 5)
  } else if (type === 'box') {
    c.rotate(-0.16)
    path(c, 'M-98 -63 L-44 -99 H94 V57 L44 89 H-98Z', '#7e31df')
    path(c, 'M-98 -63 L-44 -99 H94 L44 -63Z', '#ff9cdb')
    path(c, 'M-98 -63 H44 V89 H-98Z', gradient(c, -63, 89, '#ff72c0', '#ed1e82'))
    for (const x of [-83, 29]) for (const y of [-47, 74]) dot(c, x, y, 6, white, null)
    path(
      c,
      'M-62 -17 C-63 -57 10 -53 8 -20 C6 2 -16 3 -16 24 H-40 C-43 -3 -17 -7 -15 -17 C-12 -31 -39 -34 -39 -12 Z',
      yellow,
      ink,
      5,
    )
    dot(c, -28, 48, 14, yellow, ink, 5)
    gleam(c, 48, -64, 31)
  } else if (type === 'balloon') {
    path(c, 'M0 36 C-69 82 53 75 -12 116', null, ink, 6)
    path(c, 'M0 24 L14 56 H-14Z', pink)
    const g = c.createRadialGradient(-28, -58, 8, -6, -33, 87)
    g.addColorStop(0, '#ffc5e1')
    g.addColorStop(0.52, '#ff3d7f')
    g.addColorStop(1, '#b50a5a')
    path(c, 'M0 42 C-98 1 -94 -112 0 -112 S98 1 0 42 Z', g)
    ellipse(c, -29, -76, 11, 18, white, null)
    for (const x of [-23, 23]) ellipse(c, x, -32, 6, 11, ink, null)
    path(c, 'M-11 -16 Q0 0 11 -16', null, ink, 5)
  } else if (type === 'portal') {
    dot(c, 0, 0, 103, '#24146d', ink, 10)
    dot(c, 0, 0, 95, null, '#ff67ed', 11)
    dot(c, 0, 0, 86, null, mint, 4)
    polar(c, 5, (i) => path(c, 'M0 -82 Q95 -22 0 0 Q59 -33 0 -82', i % 2 ? mint : '#be87ff', null))
    dot(c, 0, 0, 16, white, null)
    gleam(c, -60, -67, 32)
    gleam(c, 62, 57, 17)
  }
}

function island(c, i) {
  if (i === 2) {
    // Stylized skyline with alternating windows and rooftop signs.
    for (let j = -2; j <= 2; j++) {
      const h = j === 0 ? 202 : 100 + Math.cos(j * 4) * 66
      c.save()
      c.translate(j * 34, 110)
      c.fillStyle = gradient(c, -h, 0, ink, '#8c58da')
      c.strokeStyle = ink
      c.lineWidth = 4
      c.fillRect(-18, -h, 36, h)
      c.strokeRect(-18, -h, 36, h)
      c.fillStyle = j % 2 ? pink : mint
      c.fillRect(-18, -h, 36, 6)
      for (let k = 16; k < h - 10; k += 14) {
        c.fillStyle = k % 3 === 2 ? '#7e8aee' : k % 3 === 1 ? '#f9c1ff' : mint
        c.fillRect(-10, k - h, 7, 5)
        if (k % 3) c.fillRect(3, k - h, 7, 5)
      }
      c.restore()
    }
    path(c, 'M0 -87 V-119', null, ink, 5)
    dot(c, 0, -117, 6, pink, white, 3)
  } else {
    ellipse(c, 0, 102, 124, 25, '#ffffff8c', null)
    ellipse(
      c,
      0,
      96,
      119,
      24,
      gradient(c, 77, 120, white, i === 0 ? '#ffdc75' : '#ffa9d4', i === 0 ? '#ffc569' : '#f065a4'),
      null,
    )
    ellipse(c, 0, 100, 68, 9, '#564c9929', null)
    if (i === 0) {
      path(c, 'M-48 100 Q-35 13 0 -41 Q-17 -1 -22 99Z', '#cc6e35', '#894225', 4)
      path(c, 'M-45 95 Q-36 14 -8 -24', null, '#f8ac56', 4)
      for (const dir of [1, -1]) {
        c.save()
        c.scale(dir, 1)
        path(
          c,
          'M4 100 Q-6 68 34 67 L28 83 Q40 54 73 57 L53 82 Q71 75 91 85 Q64 91 61 95Z',
          '#71cc40',
          '#349347',
          2,
        )
        c.restore()
      }
      c.translate(0, -42)
      for (const angle of [-2.5, -0.5, -3.42, 0.19, -1.4, 0.82, -4.15]) {
        c.save()
        c.rotate(angle)
        c.scale(Math.sin(angle) < -0.7 ? 0.72 : 1, 0.88)
        path(
          c,
          'M0 0 Q40 -91 113 5 L84 -9 L69 -25 L72 -11 L43 -18 L31 -30 L34 -13Z',
          gradient(c, -35, 7, '#94eb55', '#16b76b', '#008450'),
          '#04785d',
          2,
        )
        path(c, 'M0 0 Q49 -54 103 -5', null, '#dffe9b', 3)
        c.restore()
      }
      dot(c, -1, 6, 12, '#85472d', null)
      dot(c, 15, 12, 11, '#9b592d', null)
    } else {
      path(c, 'M-2 100 V-4', null, ink, 21)
      path(c, 'M-2 100 V-4', null, white, 13)
      c.translate(-2, -45)
      dot(c, 0, 0, 72, white)
      polar(c, 7, () => path(c, 'M0 0 Q49 21 68 -16 L67 15 Q22 36 0 0', pink, null))
      path(c, 'M-55 -15 Q-47 -50 -10 -57', null, '#ffffffbf', 10)
    }
  }
}
function cannon(c, px, py, r, aim, charge) {
  c.save()
  c.translate(px, py)
  c.scale(r / 100, r / 100)
  c.rotate(((24 + aim * 0.7) * tau) / 360)
  path(
    c,
    'M-83 86 L-114 349 H114 L83 86Z',
    gradient(c, 100, 329, '#7636ec', '#3044a4', '#141344'),
    ink,
    9,
  )
  path(c, 'M-68 104 L-87 336 M66 104 L80 336', null, '#86f8ff', 9)
  for (const y of [266, 287]) {
    ellipse(c, 0, y, 129, 42, pink)
  }
  for (let i = 0; i < 3; i++) {
    c.translate(0, -31)
    path(
      c,
      'M-33 239 L0 219 L33 239 V258 L0 245 L-33 258Z',
      charge > 0.25 * (i + 1) ? yellow : mint,
      ink,
      4,
    )
  }
  c.translate(0, 93)
  for (const y of [104, 83]) {
    ellipse(c, 0, y, 117, 41, gradient(c, y - 41, y + 41, white, yellow, '#ff9700'), ink, 9)
    for (let i = -2; i <= 2; i++) dot(c, i * 39, y + 29 - i * i * 2, 4, white, null)
  }
  ellipse(c, 0, 80, 94, 26, ink, null)
  ellipse(c, 0, 79, 86, 21, charge > 0.5 ? '#fffed8' : mint, null)
  c.restore()
}

export function createFlat(canvas, settings) {
  const c = canvas.getContext('2d', { alpha: false })
  const art = new Map()
  const skies = themes.map(({ sky }) => {
    const img = new Image()
    img.src = './skies/' + sky + '.webp'
    return img
  })
  const stamps = new Image()
  stamps.src = './arcade/effects/stamps.webp'
  // Reuse the existing tree atlas as a transparent tinted midground.
  const trees = new Image()
  trees.onload = () => {
    for (let i = 0; i < 2; i++)
      art.set(
        'tree' + i,
        tile((t) => {
          const image = () => t.drawImage(trees, i * 256, 0, 256, 256, -128, -128, 256, 238)
          image()
          t.globalCompositeOperation = 'multiply'
          t.fillStyle = gradient(t, -128, 128, themes[i].plant, i ? '#ff68d7' : '#1ae3a4', white)
          t.fillRect(-128, -128, 256, 256)
          t.globalCompositeOperation = 'destination-in'
          image()
          t.globalCompositeOperation = 'destination-over'
          ellipse(t, 0, 104, 77, 19, gradient(t, 83, 122, white, i ? '#ff92cc' : '#ffe575'), null)
        }),
      )
  }
  trees.src = './nature/trees.webp'
  for (let i = 0; i < 3; i++) {
    art.set(
      'hoop' + i,
      tile((t) => hoop(t, i), settings.quality === 'low' ? 320 : 532),
    )
    art.set(
      'island' + i,
      tile((t) => island(t, i)),
    )
  }
  for (const key of ['bomb', 'trampoline', 'coin', 'portal', 'box', 'balloon', 'rocket', 'magnet']) {
    art.set(
      key,
      tile((t) => gadget(t, key)),
    )
  }
  // These alpha cuts are rendered from the same meshes as the 3D riders.
  const styles = {}
  for (const key of ['pizza', 'ufo', 'shark', 'donut']) {
    styles[key] = new Image()
    styles[key].src = './arcade/skins/' + key + '.webp'
  }

  let w, h, x0, vanishX, eye, depth, focal, horizon, near, time, z, screenX, screenY
  let district = 0
  let lastStyle, prevRun, tip, tipKey
  const scale = (dz) => focal / (depth + dz)
  const X = (x, s) => vanishX + (x - x0) * s
  const Y = (y, s) => horizon + (eye - y) * s
  const drawAt = (key, x, y, r) => {
    const d = r * 1.28
    c.drawImage(art.get(key), x - d, y - d, d * 2, d * 2)
  }
  function sky(i) {
    const theme = themes[i]
    c.fillStyle = gradient(c, 0, horizon, theme.skyTop, theme.haze)
    c.fillRect(0, 0, w, horizon + 1)
    // Sample a different swath of the actual game painting when steering.
    const height = Math.max(w / 3, horizon * 1.42)
    function paintSky(n) {
      const img = skies[n]
      if (!img.naturalWidth) return
      const left = (w - height * 3) * (0.5 + 0.006 * x0)
      c.drawImage(img, left, horizon - height * 0.72, height * 3, height)
      c.fillStyle = gradient(c, 0, horizon, '#ffffff00', themes[n].haze + '1a', themes[n].haze + 'ab')
      c.fillRect(0, 0, w, horizon)
    }
    c.save()
    c.beginPath()
    c.rect(0, 0, w, horizon + 1)
    c.clip()
    paintSky(i)
    const edge = z % 300
    if (edge > 260) {
      c.globalAlpha = (edge - 260) / 40
      paintSky((i + 1) % 3)
    }
    c.restore()
    // Blend the seam between the distant artwork and the water.
    c.fillStyle = gradient(c, horizon - h * 0.064, horizon, '#ffffff00', theme.haze)
    c.fillRect(0, horizon - h * 0.064, w, h * 0.064 + 1)
    c.fillStyle = gradient(c, horizon, h, theme.haze, theme.sea, theme.edge)
    c.fillRect(0, horizon, w, h - horizon)
    if (i === 2) {
      const r = Math.min(w, h) * 0.095
      c.save()
      c.translate(0.8 * w - x0 * 2, horizon * 0.68)
      c.rotate(-0.32)
      dot(c, 0, 0, r, gradient(c, -r, r, '#ffd2fb', pink, '#8c2bc5'), white, 1)
      ellipse(c, 0, 0, r * 1.65, r * 0.33, null, '#ffdf7e', 4)
      c.restore()
    }
    // Speed lines on the water recede toward the vanishing point.
    for (let j = 0; j < 34; j++) {
      const p = (j * 0.219 + (z % 2000) * 0.002) % 1
      c.fillStyle = '#ffffff5a'
      c.fillRect(((0.32 + j * 0.618) % 1) * w, horizon + (h - horizon) * p * p, 10 + p * 40, 1 + p * 3)
    }
  }
  function track() {
    const cell = 6
    const end = Math.floor((z + 180) / cell)
    for (let j = end; j >= Math.floor((z - depth) / cell); j--) {
      const dz = j * cell - z
      if (dz + cell <= -depth + 0.1) break
      const zoneIndex = zone(j * cell + district)
      const theme = themes[zoneIndex]
      const far = scale(dz + cell),
        close = scale(Math.max(dz, -depth + 0.05))
      const top = Y(0, far) - 0.55,
        bottom = Y(0, close)
      if (top > h) break
      const strip = (a, b, color) => {
        c.fillStyle = color
        c.beginPath()
        c.moveTo(X(a, far), top)
        c.lineTo(X(b, far), top)
        c.lineTo(X(b, close), bottom)
        c.lineTo(X(a, close), bottom)
        c.fill()
      }
      c.globalAlpha = 0.23 + 0.77 * unit((160 - dz) / 95)
      strip(-17, 17, theme.edge)
      strip(-14.7, 14.7, theme.lane[j & 1])
      if (dz < 89) {
        // Painted lane borders and staggered reflective strips compress
        // naturally under the same projection as the pickups.
        strip(-16.45, 16.45, '#24046518')
        strip(-12.7, 12.7, theme.lane[j & 1])
        strip(-3.25, 3.25, '#ffffff19')
      }
      for (const dir of [-1, 1]) {
        strip(14.7 * dir, 16.5 * dir, j & 1 ? white : theme.rail)
        strip(12.7 * dir, 13 * dir, white)
        strip(6.4 * dir, 6.55 * dir, '#ffffff79')
        if (dz < 90) {
          strip(13.1 * dir, 14.7 * dir, theme.edge)
          strip(16.55 * dir, 16.68 * dir, white)
          strip(12.32 * dir, 12.58 * dir, '#ffffff69')
          if (j % 2 === 0 && dz > -depth + 3) {
            for (let v = 1; v <= 3; v++) {
              const d = dz + v * 1.35
              c.beginPath()
              for (const [a, b] of [
                [9, -0.8],
                [10.4, 0.1],
                [11.8, -0.8],
                [11.8, -0.26],
                [10.4, 0.7],
                [9, -0.26],
              ]) {
                const s = scale(d + b)
                c.lineTo(X(dir * a, s), Y(0, s))
              }
              c.closePath()
              c.fillStyle = '#ffffff87'
              c.fill()
            }
          }
        }
        const distance = dz + 3
        if (distance > -depth + 1 && j % 2 === 0) {
          const s = scale(distance)
          const x = X(dir * (25 + 2 * Math.cos(j * 2 + dir)), s)
          const r = (zoneIndex === 2 ? 8 + 2 * Math.sin(j * dir) : 6.4 + Math.cos(j * 2 + dir)) * s
          if (x + r * 1.28 < 0 || x - r * 1.28 > w) continue
          const tree = 'tree' + zoneIndex
          c.save()
          c.translate(x, Y(0, s) - r * 1.08)
          c.scale(-dir, 1)
          drawAt((j + dir + 1) % 4 === 0 && art.has(tree) ? tree : 'island' + zoneIndex, 0, 0, r)
          c.restore()
        }
      }
      c.globalAlpha = 1
      if (j & 1 && dz > 0) {
        strip(-0.1, 0.1, '#ffffff9e')
      }
    }
  }
  function pickup(o) {
    const dz = o.z - z
    if (o.hit || dz < 0 || dz > 105) return
    const s = scale(dz)
    const x = X(o.x, s),
      y = Y(o.y, s)
    const r = o.r * s
    if (x < -1.3 * r || x > w + 1.3 * r || y < -1.3 * r || y > h + 1.3 * r) return
    c.save()
    c.globalAlpha = unit((105 - dz) / 70)
    if (o.type !== 'coin') ellipse(c, x, Y(0, s), r * 0.92, r * 0.18, '#2b236233', null)
    if (o.type === 'hoop') {
      drawAt('hoop' + zone(o.z + district), x, y, r)
      if (!settings.reduced) {
        const a = time * 2 + o.id
        gleam(c, x + r * Math.cos(a), y + r * Math.sin(a), r * 0.24)
      }
    } else {
      c.translate(x, y)
      if (o.type === 'coin' && !settings.reduced)
        c.scale(0.25 + 0.75 * Math.abs(Math.cos(time * 4 + o.id * 0.35)), 1)
      if (o.type === 'portal') c.rotate(time * 2)
      drawAt(o.type, 0, 0, r)
    }
    c.restore()
  }
  function guide(frame) {
    const { run, angle, aim, power } = frame
    const key = [
      run.seed,
      angle,
      aim,
      Math.round(power * 50),
      run.levels.launch,
      run.levels.drive,
      run.disc.id,
    ].join('/')
    if (key !== tipKey) {
      tipKey = key
      tip = trajectory(run, { angle, aim, power })
    }
    const ring = run.objects.find((o) => o.type === 'hoop')
    let previous = 0
    for (let i = 1; i < tip.length; i++) {
      const p = tip[i]
      if (ring && p.z >= ring.z) {
        // Interpolate the shot at the opening ring so loft and aim are
        // legible even when the preview dots cross the line of bolts.
        const last = tip[i - 1],
          t = (ring.z - last.z) / (p.z - last.z)
        const s = scale(ring.z)
        const x = X(last.x + (p.x - last.x) * t, s)
        const y = Y(last.y + (p.y - last.y) * t, s)
        const r = Math.max(6, s * 0.59)
        dot(c, x, y, r, '#16122c66', ink, 5)
        dot(c, x, y, r, null, mint, 3)
        dot(c, x, y, r * 0.29, white, ink, 1.5)
        break
      }
      if (p.z - previous < 0.82 + p.z * 0.066) continue
      previous = p.z
      const s = scale(p.z)
      dot(c, X(p.x, s), Y(p.y, s), Math.max(2.1, s * 0.123), white, ink, 1.6)
    }
  }
  // Render the jump in screen space while track Z is paused. Progress drives
  // every detail so pausing or skipping frames never restarts the tunnel.
  function tunnel({ type, progress, tier = 1, boostAt = null }, skin) {
    const nova = type === 'supernova'
    const hole = type === 'wormhole'
    const [inner, outer, trim] = nova
      ? [yellow, '#ff4222', '#50eaff']
      : hole
        ? ['#ff52d8', '#671be3', mint]
        : [mint, '#0970fe', '#ff58ba']
    const p = unit(progress),
      still = settings.reduced
    const motion = still ? 0 : p
    const fade = unit(Math.min(p, 1 - p) * 6)
    if (!fade) return
    const cx = w * 0.5,
      cy = h * (w > h ? 0.512 : 0.465)
    const size = Math.min(w, h),
      edge = Math.hypot(cx, Math.max(cy, h - cy)) + 8
    const core = size * (nova ? 0.092 : 0.056)
    // An iris swallows the track, then opens onto it from inside the tunnel.
    const exit = p > 0.5
    const aperture = edge * (exit ? 1 - fade : fade)
    c.save()
    c.translate(cx, cy)
    if (still) c.globalAlpha = fade
    else if (fade < 1) {
      c.beginPath()
      if (exit) c.rect(-cx, -cy, w, h)
      c.moveTo(aperture, 0)
      c.arc(0, 0, aperture, 0, tau)
      c.clip('evenodd')
    }
    const space = c.createRadialGradient(0, 0, 0, 0, 0, size * 0.82)
    space.addColorStop(0, white)
    space.addColorStop(0.105, inner)
    space.addColorStop(0.23, outer)
    space.addColorStop(0.65, '#24124e')
    space.addColorStop(1, '#09072d')
    c.fillStyle = space
    c.fillRect(-cx, -cy, w, h)
    // Curved radial panels make the tube twist toward the singularity.
    c.save()
    c.rotate(motion * (hole ? -1.6 : 0.6))
    const bend = hole ? 0.53 : 0.26
    polar(c, 32, (i) => {
      c.beginPath()
      c.moveTo(0, 0)
      c.quadraticCurveTo(edge * 0.24, edge * bend, edge * 1.35, 0)
      c.lineTo(edge * 1.35, edge * (i % 4 ? 0.052 : 0.19))
      c.quadraticCurveTo(edge * 0.24, edge * bend, 0, 0)
      c.fillStyle = i % 4 ? inner + '60' : outer + 'a8'
      c.fill()
    })
    c.restore()
    // Exponential spacing keeps streaks moving faster near the camera.
    const distance = (f) => core * (edge / core) ** (f % 1)
    const extra = boostAt === null || still ? 0 : unit((p - boostAt) / (1 - boostAt))
    const travel = motion * (0.72 + tier * 0.038) + extra * extra * 0.58
    for (let i = 0; i < 7; i++) {
      const r = distance(i / 7 + travel)
      const a = motion * 1.3 + r / size
      dot(c, 0, 0, r, null, inner + '62', Math.max(1, r * 0.009))
      for (let j = 0; j < 5; j++) {
        const start = a + (j * tau) / 5
        c.beginPath()
        c.arc(0, 0, r, start, start + 0.44)
        c.strokeStyle = j % 3 ? inner + 'a4' : trim + 'd9'
        c.lineWidth = Math.max(1, r * 0.024)
        c.stroke()
      }
    }
    const count = (settings.quality === 'low' ? 58 : 105) * (settings.particles ?? 1)
    for (let i = 0; i < count; i++) {
      const r = distance(travel * 1.18 + i * 0.41421356)
      const a = i * 2.4 + motion * 0.34
      const x = r * Math.cos(a),
        y = r * Math.sin(a)
      const color = i % 3 ? white : i % 2 ? inner : trim
      if (i % 7 === 0) gleam(c, x, y, r * 0.06, color)
      else {
        c.beginPath()
        c.moveTo(x, y)
        const reach = i % 4 ? 1.2 : 1.58
        c.lineTo(x * reach, y * reach)
        c.strokeStyle = color
        c.lineWidth = Math.max(1, r * (i % 5 ? 0.008 : 0.022))
        c.stroke()
      }
    }
    // A tiny ringed doughnut and a rocket shark slingshot past the camera.
    // Keep the sightline to the core clear and use the store's own renders.
    if (!still && settings.particles !== 0) {
      const first = p < 0.5
      const cameo = first ? 'donut' : 'shark'
      const visitor = styles[skin === cameo ? 'pizza' : cameo]
      if (visitor.naturalWidth) {
        const u = (p * 2) % 1
        const r = distance(u)
        const a = first ? -0.98 + u * 1.14 : 2.38 + u * 0.81
        const radius = r * 0.24
        c.save()
        c.globalAlpha = unit(Math.min(u, 1 - u) * 5)
        c.translate(r * Math.cos(a), r * Math.sin(a))
        c.rotate(0.5 - u)
        if (!first) c.scale(-1, 1)
        else ellipse(c, 0, 0, radius * 1.55, radius * 0.29, null, trim, radius * 0.11)
        c.drawImage(visitor, -radius, -radius * 0.85, radius * 2, radius * 1.7)
        if (first) {
          c.beginPath()
          c.ellipse(0, 0, radius * 1.55, radius * 0.29, 0, 0, Math.PI)
          c.strokeStyle = white
          c.lineWidth = radius * 0.07
          c.stroke()
        }
        c.restore()
      }
    }
    // Reuse the Kenney particle atlas from the WebGL fireworks.
    if (stamps.naturalWidth) {
      c.save()
      c.globalCompositeOperation = 'lighter'
      c.drawImage(stamps, 0, 0, 256, 256, -core * 9, -core * 0.75, core * 18, core * 1.5)
      c.rotate(motion * tau * 0.26)
      polar(c, 5, () => c.drawImage(stamps, 256, 0, 256, 256, -core, -core * 3.1, core * 2, core * 2.7))
      c.restore()
    }
    if (hole || nova) {
      dot(
        c,
        0,
        0,
        core,
        hole ? '#100325' : gradient(c, -core, core, white, yellow, '#ff8113'),
        white,
        core * 0.07,
      )
      if (hole) {
        c.save()
        c.rotate(-0.34)
        c.beginPath()
        c.moveTo(-2.45 * core, 0)
        c.bezierCurveTo(-core, 0.32 * core, core, 0.32 * core, core * 2.45, 0)
        c.strokeStyle = inner
        c.lineWidth = core * 0.25
        c.stroke()
        c.strokeStyle = white
        c.lineWidth = core * 0.074
        c.stroke()
        c.restore()
      }
    } else gleam(c, 0, 0, core * 1.18)
    if (extra > 0 && extra < 0.6) {
      const wave = extra / 0.6
      const sweep = core + wave * (edge - core)
      c.globalAlpha = 1 - wave
      dot(c, 0, 0, sweep, null, trim, size * 0.046)
      dot(c, 0, 0, sweep, null, white, size * 0.018)
      dot(c, 0, 0, sweep * 0.85, null, inner, size * 0.008)
    }
    c.restore()
    if (!still && fade < 1) {
      dot(c, cx, cy, aperture, null, inner, size * 0.032)
      dot(c, cx, cy, aperture, null, white, size * 0.014)
    }
  }
  function rider(frame, ready) {
    const { run, skin, phase, aim, power } = frame
    const jump = run.warp && !settings.reduced ? Math.sin(Math.PI * run.warp.progress) : 0
    const size = near * (ready ? 1.5 : 1.08 + jump * 0.32)
    const shine = run.boosting || run.rocket > 0
    const tint = run.portal ? '#cf4cff' : run.diving ? '#ff3f98' : shine ? '#ff8700' : mint
    const x = screenX,
      y = screenY + jump * h * (w > h ? 0.085 : 0.042)
    if (ready) {
      const px = x - Math.sin(((24 + aim * 0.7) * tau) / 360) * size * 2.7
      const py = y + Math.cos(((24 + aim * 0.7) * tau) / 360) * size * 2.7
      // Wheelbase supports the launcher on taller screens.
      c.save()
      c.translate(px, py)
      c.scale(size / 100, size / 100)
      ellipse(c, 0, 110, 230, 62, '#1f19636e', null)
      path(c, 'M-169 89 L-102 -4 H99 L169 89Z', gradient(c, 20, 86, '#9149e6', '#3a2994'))
      for (const a of [-116, 116]) {
        dot(c, a, 56, 61, ink)
        dot(c, a, 56, 45, pink, '#ffd151', 6)
        dot(c, a, 56, 28, ink)
        dot(c, a, 56, 15, white)
      }
      c.restore()
      cannon(c, x, y, size, aim, phase === 'charging' ? power : 0)
    } else if (!run.done) {
      c.save()
      c.translate(x, y)
      c.rotate(run.vx * 0.038)
      for (const [width, color] of [
        [0.84, tint],
        [0.5, yellow],
        [0.27, white],
      ]) {
        c.fillStyle = gradient(c, 0, size * 4, color, color + '00')
        c.beginPath()
        c.moveTo(-width * size, 0)
        c.lineTo(width * size, 0)
        c.lineTo(width * 0.3 * size, size * 5)
        c.lineTo(-width * 0.3 * size, size * 5)
        c.fill()
      }
      if (run.magnet > 0) dot(c, 0, 0, size * 1.3, null, mint, 3)
      c.restore()
    }
    c.save()
    c.translate(x, y)
    c.rotate(ready ? aim * 0.014 : run.vx * 0.022)
    if (!styles[skin]?.naturalWidth) {
      c.scale(1, ready ? 0.63 : 0.42)
      dot(c, 0, 6, size, ink, white, 3)
      if (!ready) c.rotate(time * 6)
      c.drawImage(art.get('stock'), -size, -size, size * 2, size * 2)
    } else {
      if (skin === 'pizza' || skin === 'donut') c.rotate(time * (ready ? 0.18 : 3))
      if (skin === 'shark' && run.vx < -3) c.scale(-1, 1)
      c.shadowColor = '#1711429e'
      c.shadowBlur = 3
      c.shadowOffsetY = 3
      c.drawImage(styles[skin], -size * 1.15, -size * 0.96, size * 2.3, size * 1.92)
    }
    c.restore()
  }
  function burst(run) {
    if (settings.reduced || settings.particles === 0) return
    if (run.rocket || run.boosting || run.portal) {
      const tint = run.portal ? '#fe7affaa' : '#ffffff9e'
      c.fillStyle = tint
      for (let j = 0; j < 22 * (settings.particles ?? 1); j++) {
        const a = (tau * j) / 22
        const d = 0.65 + 0.6 * ((time * 2 + j * 0.2763) % 1)
        const tx = w * 0.61 * Math.cos(a),
          ty = h * 0.73 * Math.sin(a)
        const x = screenX + tx * d,
          y = h * 0.5 + ty * d
        c.beginPath()
        c.moveTo(x, y)
        c.lineTo(x - tx * 0.22, y - ty * 0.22)
        c.lineTo(x - ty * 0.007, y + tx * 0.007)
        c.fill()
      }
    }
    for (let i = run.events.length - 1; i >= 0; i--) {
      const e = run.events[i]
      const age = (run.time - e.time) * 1.7
      if (age > 1) break
      if (['miss', 'finish', 'boost'].includes(e.type)) continue
      const hit = e.type === 'box' ? e.extra : e.type
      const n = Math.ceil((hit === 'coin' ? 5 : 16) * (settings.particles ?? 1))
      c.save()
      c.globalAlpha = (1 - age) * 0.94
      if (hit === 'bomb' || hit === 'portal') {
        // The pulse expands out of the way before the next gate arrives.
        const warp = hit === 'portal'
        const rad = near * (1 + 8 * Math.sqrt(age))
        dot(c, screenX, screenY, rad, null, warp ? '#ad46ff' : '#ff6741', near * 0.48)
        dot(c, screenX, screenY, rad * 0.9, null, warp ? mint : yellow, near * 0.21)
        dot(c, screenX, screenY, rad + 0.26 * near, null, white, 2)
      }
      for (let j = 0; j < n; j++) {
        const a = (tau * j) / n
        const d = near * (1 + age * ((j % 3) + 2))
        gleam(
          c,
          screenX + Math.sin(a) * d,
          screenY + Math.cos(a) * d,
          near * 0.24,
          [yellow, pink, mint, white][j % 4],
        )
      }
      c.restore()
    }
  }
  function draw(frame) {
    const { run, phase, objects = run.objects } = frame
    const ready = phase === 'ready' || phase === 'charging'
    w = Math.max(1, canvas.clientWidth)
    h = Math.max(1, canvas.clientHeight)
    const dpr = Math.min(window.devicePixelRatio || 1, settings.quality === 'low' ? 1 : 1.75)
    const dw = Math.round(w * dpr),
      dh = Math.round(h * dpr)
    if (canvas.width !== dw || canvas.height !== dh) {
      canvas.width = dw
      canvas.height = dh
      c.lineCap = c.lineJoin = 'round'
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    c.imageSmoothingQuality = 'medium'
    if (prevRun !== run) {
      prevRun = run
      if (lastStyle !== run.disc) {
        lastStyle = run.disc
        art.set('stock', discCanvas(run.disc.name ? run.disc : CATALOG[0], 256))
      }
    }
    time = settings.reduced ? 0 : frame.clock
    z = run.z
    district = run.zoneOffset || 0
    // Leave space for the charge bar on small phones, then centre on flight.
    const opening = (1 - unit(z / 21)) ** 2
    const portrait = w <= 680 && w < h
    const inset =
      h > 675 ? Math.max(0.053 * h, Math.min(101, 277 - h * 0.24)) : Math.min(80, 222 - h * 0.24)
    const raise = opening * (portrait ? inset : h * 0.045)
    horizon = h * (0.355 - 0.145 * unit((run.y - 3.6) / 16)) - (portrait ? raise * 0.75 : 0)
    near = Math.min(h * 0.071, w * 0.045)
    const pan = (5.2 + 5.3 * unit((w / h - 0.74) / 1.25)) * opening
    x0 = run.x * 0.88 + pan
    vanishX = w * 0.5 + near * pan * 0.57
    focal = Math.min(h * 0.76, w * 0.85)
    depth = focal / near
    eye = run.y + (h * 0.61 - raise - horizon) / near
    screenX = X(run.x, near)
    screenY = Y(run.y, near)
    if (!run.warp || settings.reduced || Math.min(run.warp.progress, 1 - run.warp.progress) < 1 / 6) {
      sky(zone(z + district))
      track()
      ellipse(c, screenX, Y(0, near), near * 1.1, near * 0.27, '#20275666', null)
      for (let i = objects.length - 1; i >= 0; i--) pickup(objects[i])
    }
    if (ready) guide(frame)
    else if (run.warp) tunnel(run.warp, frame.skin)
    else burst(run)
    rider(frame, ready)
  }
  return {
    draw,
    dispose() {
      trees.onload = null
      skies.length = 0
      art.clear()
      tip = prevRun = lastStyle = null
    },
  }
}
