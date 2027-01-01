import { fairwayX, randomStream, terrain } from './courses.js'
import { windAt } from './physics.js'
import { fairwayWidth } from './turf.js'

// North is always +z. The large map, live HUD and inverse pointer projection all
// use the same reference frame, including on shots back towards the tee.
const maps = new WeakMap()
const traces = new WeakMap()
const tau = 2 * Math.PI
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x))
const ink = '#092440'
const amber = '#ffda49'
const mint = '#6cffe0'
const themes = [
  // tree shadow, crown, sunlit leaves, rough, first cut, fairway, green
  ['#154938', '#31844a', '#94c34c', '#529d54', '#78b54e', '#a4d15b', '#c4e576'],
  ['#063937', '#157557', '#70b565', '#33795a', '#4d975d', '#78bd68', '#b2df79'],
  ['#753d36', '#5f7938', '#b5ca55', '#ce7247', '#da9851', '#eabc74', '#bace69'],
  ['#325975', '#46848e', '#eceffa', '#98bed3', '#bcddea', '#d9f4fb', '#89dad7'],
  ['#282352', '#48467f', '#b088c3', '#466781', '#488d89', '#69b6a3', '#a4dab1'],
]

function dot(c, x, y, r, fill, stroke, width = 1) {
  c.beginPath()
  c.arc(x, y, r, 0, tau)
  if (fill) {
    c.fillStyle = fill
    c.fill()
  }
  if (stroke) {
    c.strokeStyle = stroke
    c.lineWidth = width
    c.stroke()
  }
}

function line(c, a, b, x, y, color, width = 1) {
  c.beginPath()
  c.moveTo(a, b)
  c.lineTo(x, y)
  c.strokeStyle = color
  c.lineWidth = width
  c.stroke()
}

function label(c, text, x, y, size, color = 'white', align = 'center') {
  c.fillStyle = color
  c.textAlign = align
  c.textBaseline = 'middle'
  c.font = '950 ' + size + 'px "Nunito Variable", sans-serif'
  c.fillText(text, x, y)
}

function badge(c, x, y, w, h) {
  c.beginPath()
  c.roundRect(x, y, w, h, h / 2)
  c.fillStyle = '#092440ed'
  c.fill()
  c.strokeStyle = '#f0ffff60'
  c.lineWidth = 1
  c.stroke()
}

function tree(c, palette, x, y, r, rng) {
  const [shadow, crown, sun] = palette
  dot(c, x + r * 0.46, y + r * 0.51, r * 1.06, '#0b304c51')
  dot(c, x, y, r, shadow, '#092b3be6')
  if (r < 3) {
    dot(c, x - 0.18 * r, y - 0.18 * r, 0.65 * r, sun)
    return
  }
  const phase = rng()
  // An irregular crown with the sun coming from the upper left.
  for (let i = 0; i < 6; i++) {
    const a = (i / 6 + phase) * tau
    const dx = Math.sin(a)
    const dy = Math.cos(a)
    const scale = r * (0.4 + rng() * 0.19)
    dot(c, x + dx * r * 0.54, y + dy * r * 0.54, scale, dx + dy < 0.74 ? crown : shadow)
  }
  dot(c, x - r * 0.16, y - r * 0.2, r * 0.66, crown)
  dot(c, x - r * 0.39, y - r * 0.51, r * 0.37, sun)
  dot(c, x - r * 0.6, y - r * 0.22, r * 0.26, sun)
  dot(c, x, y - r * 0.47, r * 0.21, sun)
  dot(c, x, y, r * 0.19, ink, '#ffffe6ce', 0.85)
}

// Densely shaded pines past the red boundary are scenery. Inside the
// fairway, only physical trees are drawn, each with its actual trunk point.
function margins(c, m, palette, rng) {
  const { w, view, small, hole, X } = m
  const [forest, crown, sun] = palette
  const size = small ? 8 : 20
  for (const sign of [-1, 1]) {
    const edge = X(sign * hole.width * 0.5)
    if (edge < 0 || edge > w) continue
    c.save()
    c.beginPath()
    c.rect(edge, 0, sign * w, view)
    c.clip()
    const extent = Math.min(edge, w - edge)
    c.fillStyle = forest
    c.fillRect(0, 0, w, view)
    for (let y = -size; y < view + size * 2; y += size * 0.88) {
      for (let offset = 0; offset <= extent + size; offset += size * (0.5 + 0.6 * rng())) {
        const x = edge + sign * (offset + size * (rng() - 0.5))
        const t = y + size * (rng() - 0.6)
        const r = size * (0.54 + 0.85 * rng())
        c.globalAlpha = 0.5 + 0.45 * rng()
        for (const side of [-1, 1]) {
          c.beginPath()
          c.moveTo(x, t - r)
          c.lineTo(x + side * r * 0.45, t - r * 0.21)
          c.lineTo(x + side * r * 0.24, t - r * 0.26)
          c.lineTo(x + side * r * 0.55, t + r * 0.2)
          c.lineTo(x + side * r * 0.29, t + r * 0.14)
          c.lineTo(x + side * r * 0.67, t + r * 0.72)
          c.lineTo(x, t + r * 0.54)
          c.closePath()
          c.fillStyle = side < 0 ? crown : forest
          c.fill()
        }
        c.globalAlpha = 0.3
        line(c, x, t - r, x - r * 0.26, t - r * 0.5, sun, r * 0.1)
      }
    }
    c.globalAlpha = 1
    const fade = c.createLinearGradient(edge, 0, edge + sign * Math.max(35, extent), 0)
    fade.addColorStop(0, '#081f3650')
    fade.addColorStop(1, '#061b33c8')
    c.fillStyle = fade
    c.fillRect(0, 0, w, view)
    c.restore()
    line(c, edge, 0, edge, view, '#592b2adb', small ? 1.6 : 2.3)
    c.setLineDash(small ? [2, 3] : [5, 5])
    line(c, edge, 0, edge, view, '#ffc0a5', small ? 1.15 : 1.9)
    c.setLineDash([])
    if (!small && extent > 33 && sign < 0) {
      label(c, 'OB', edge - 18, view - 18, 11, '#ffe8d5')
    }
  }
}

function hazard(c, x, y, r, type, rng) {
  const colors = {
    sand: ['#96704a', '#f3d184', '#ffe9ae'],
    water: ['#04628b', '#15bbce', '#147abd'],
    ice: ['#337fae', '#bcfbff', '#5ac9ec'],
    ravine: ['#663440', '#9b4e38', '#342336'],
  }
  const [edge, rim, middle] = colors[type]
  const grad = c.createRadialGradient(x - 0.12 * r, y - 0.12 * r, 0.2 * r, x, y, r)
  grad.addColorStop(0, middle)
  grad.addColorStop(1, rim)
  dot(c, x, y, r, grad, edge, clamp(r * 0.08, 1, 3))
  if (r < 5) return
  c.save()
  c.clip()
  dot(c, x, y, r * 0.84, null, '#fffff058', 1)
  if (type === 'sand') {
    for (let i = 0; i < r * 1.5; i++)
      dot(c, x + (rng() * 2 - 1) * r, y + (rng() * 2 - 1) * r, 0.7, '#d48d47aa')
  } else if (type === 'water') {
    for (let i = 0; i < 3; i++) {
      const px = x + Math.sin(i * 2.3) * r * 0.32,
        py = y + r * (i - 1) * 0.28
      line(c, px - r * 0.28, py, px + r * 0.25, py, '#c3fffa', clamp(r * 0.07, 1, 2))
    }
  } else if (type === 'ice') {
    for (const offset of [-0.7, -0.5, 0.4])
      line(c, x + r * offset - r, y + r, x + r * offset + r, y - r, '#ffffffe5', r * 0.12)
  } else {
    for (let n = 0; n < 12; n++) {
      const a = (tau * n) / 12,
        b = 0.5 + rng() * 0.25
      line(
        c,
        x + r * Math.cos(a),
        y + r * Math.sin(a),
        x + b * r * Math.cos(a),
        y + b * r * Math.sin(a),
        '#5c2c33a6',
        r * 0.1,
      )
    }
  }
  c.restore()
}

// Interpolate contours on a grid of terrain elevations. Splitting each cell
// into triangles keeps saddle points and the edges of basins unambiguous.
function contours(c, m) {
  const { sx, sy, X, Y, hole, view } = m
  const left = Math.max(0, X(-hole.width * 0.5)),
    right = Math.min(m.w, X(hole.width * 0.5))
  const minor = new Path2D(),
    major = new Path2D()
  const interval = clamp(Math.ceil(hole.distance / 90), 1, 4) * 0.25
  const step = clamp(Math.max(m.w, view) / 95, 3, 9)
  function triangle(a, b, d) {
    const low = Math.min(a.v, b.v, d.v),
      high = Math.max(a.v, b.v, d.v)
    for (let i = Math.floor(low / interval) + 1; i * interval <= high; i++) {
      const h = i * interval
      const path = i % 4 === 0 ? major : minor
      let first = true
      function segment(p, q) {
        if (p.v >= h === q.v >= h) return
        const t = (h - p.v) / (q.v - p.v)
        const x = p.x + t * (q.x - p.x),
          y = p.y + t * (q.y - p.y)
        if (first) path.moveTo(x, y)
        else path.lineTo(x, y)
        first = false
      }
      segment(a, b)
      segment(b, d)
      segment(d, a)
    }
  }
  let previous = []
  for (let y = 0; y < view + step; y += step) {
    let row = []
    for (let x = left; x < right + step; x += step) {
      const i = row.length
      const p = { x, y, v: terrain(hole, (x - X(0)) / sx, (Y(0) - y) / sy) }
      if (previous.length && i) {
        triangle(previous[i - 1], previous[i], p)
        triangle(previous[i - 1], p, row[i - 1])
      }
      row.push(p)
    }
    previous = row
  }
  c.lineWidth = 0.8
  c.strokeStyle = '#13374724'
  c.stroke(minor)
  c.lineWidth = 1.2
  c.strokeStyle = '#13374745'
  c.stroke(major)
}

function ground(c, m) {
  const { hole, w, view, sx, sy, X, Y, small } = m
  const rng = randomStream(hole.seed)
  const palette = themes[hole.world]
  const [, , , rough, fringe, fairway, green] = palette
  c.lineCap = c.lineJoin = 'round'
  c.fillStyle = rough
  c.fillRect(0, 0, w, view)
  const fairwayShape = new Path2D()
  const points = [],
    steps = Math.max(30, Math.ceil(view / 4))
  for (let i = 0; i <= steps; i++) {
    const z = -6 + (i / steps) * (hole.distance + 15)
    const x = X(fairwayX(hole, z)),
      y = Y(z)
    const radius = sx * fairwayWidth(hole, z)
    fairwayShape.lineTo(x - radius, y)
    points.push([x + radius, y])
  }
  for (const pt of points.reverse()) fairwayShape.lineTo(...pt)
  fairwayShape.closePath()
  c.strokeStyle = fringe
  c.lineWidth = clamp(sx * 3, 2, 24)
  c.stroke(fairwayShape)
  c.fillStyle = fairway
  c.fill(fairwayShape)
  c.save()
  c.clip(fairwayShape)
  c.translate(w / 2, view / 2)
  c.rotate(0.49)
  const stripe = clamp(sy * 5, 5, 28)
  c.fillStyle = '#ffffff17'
  for (let y = -view - w; y < w + view; y += stripe * 2)
    c.fillRect(-w - view, y, 2 * w + 2 * view, stripe)
  c.restore()
  c.save()
  c.scale(1, sy / sx)
  const targetRadius = Math.min(hole.distance * 0.14, hole.width * 0.22, 7) * sx
  dot(c, X(0), (Y(hole.distance) * sx) / sy, targetRadius, green, '#fffffb9b', 1)
  c.restore()
  if (!small) contours(c, m)
  for (let i = 0; i < (w * view) / 56; i++) {
    c.fillStyle = rng() > 0.5 ? '#f9ffd123' : '#06385513'
    c.fillRect(w * rng(), view * rng(), 1 + rng(), 1)
  }
  margins(c, m, palette, rng)
  c.save()
  c.scale(sx / sy, 1)
  for (const h of hole.hazards) hazard(c, (X(h.x) * sy) / sx, Y(h.z), h.r * sy, h.type, rng)
  c.restore()
  for (const t of hole.trees) {
    const r = clamp((t.r + 1.17) * Math.sqrt(sx * sy), small ? 2.5 : 5.5, small ? 5 : 15)
    tree(c, palette, X(t.x), Y(t.z), r, rng)
  }
  const vignette = c.createRadialGradient(
    w * 0.5,
    view * 0.5,
    0,
    w * 0.5,
    view * 0.5,
    Math.hypot(w, view) * 0.5,
  )
  vignette.addColorStop(0.5, '#081a3900')
  vignette.addColorStop(1, '#05183179')
  c.fillStyle = vignette
  c.fillRect(0, 0, w, view)
  if (!small) rangeMarks(c, m)
}

function rangeMarks(c, m) {
  const { hole, X, Y, w, sx, sy, view, unit, meters } = m
  const span = Math.min(hole.distance * sy, view)
  const spacing = [1, 2, 5, 10, 15, 20, 25, 50, 75, 100, 150, 200, 300, 500].find(
    (v) => v * meters * sy >= Math.max(45, span / 5),
  )
  if (!spacing) return
  const x = X(hole.basket.x),
    y = Y(hole.basket.z)
  c.save()
  c.beginPath()
  c.rect(X(-hole.width * 0.5), 0, hole.width * sx, view)
  c.clip()
  for (let r = spacing * meters * sy; r < span - 12; r += spacing * meters * sy) {
    c.setLineDash([3, 4])
    c.beginPath()
    c.ellipse(x, y, (r * sx) / sy, r, 0, 0, tau)
    c.strokeStyle = '#1434585e'
    c.lineWidth = 2.1
    c.stroke()
    c.strokeStyle = '#ffffffc5'
    c.lineWidth = 1.1
    c.stroke()
  }
  c.restore()
  for (let d = spacing; d * meters * sy < span - 12; d += spacing) {
    const dist = d * meters
    const reach = Math.min(hole.width * 0.5, (w - 61 - x) / sx)
    const dy = Math.sqrt(Math.max(0, dist * dist - reach ** 2))
    const py = y + dy * sy
    if (py > view - 13 || dy === 0) continue
    const px = w - 35
    const right = X(reach)
    if (right < px - 27) line(c, right, py, px - 27, py, '#f0fffca6', 1)
    badge(c, px - 27, py - 9, 54, 18)
    label(c, d + ' ' + unit, px, py + 1, 11)
  }
}

function flag(c, x, y, size) {
  c.save()
  c.translate(x, y)
  c.scale(size, size)
  dot(c, 0, 0, 5, ink, '#fff', 1.5)
  line(c, 0, -21, 0, -1, ink, 4.5)
  line(c, 0, -21, 0, -1, '#fff', 2)
  c.beginPath()
  c.moveTo(1, -21)
  c.lineTo(19, -15)
  c.lineTo(1, -9)
  c.closePath()
  c.lineWidth = 4.5
  c.strokeStyle = ink
  c.stroke()
  c.lineWidth = 1.6
  c.strokeStyle = 'white'
  c.stroke()
  c.fillStyle = '#ff522f'
  c.fill()
  c.restore()
}

function bearing(c, x, y, dx, dy, size, fill = 'white') {
  c.save()
  c.translate(x, y)
  c.rotate(Math.atan2(dx, -dy))
  c.scale(size, size)
  c.beginPath()
  c.moveTo(0, -1)
  c.lineTo(0.64, 0.8)
  c.lineTo(0, 0.45)
  c.lineTo(-0.64, 0.8)
  c.closePath()
  c.strokeStyle = ink
  c.lineWidth = 0.33
  c.stroke()
  c.fillStyle = fill
  c.fill()
  c.restore()
}

function compass(c, m, flight) {
  const { hole, meters, lie, X, Y, small } = m
  const loc = flight?.pos || lie
  const wind = windAt(hole, loc, flight?.time || 0, flight)
  if (wind.tornado) {
    const x = X(wind.tornado.x),
      y = Y(wind.tornado.z)
    const r = small ? 6 : 14
    for (let i = 0; i < 3; i++) {
      const a = (i * tau) / 3 + (m.reduced ? 0 : flight?.time || 0)
      c.beginPath()
      c.moveTo(x, y)
      c.quadraticCurveTo(
        x + Math.sin(a) * r,
        y + Math.cos(a) * r,
        x + Math.sin(a + 1) * r,
        y + Math.cos(a + 1) * r,
      )
      c.lineWidth = small ? 2 : 4
      c.strokeStyle = '#572c88'
      c.stroke()
      c.lineWidth = small ? 1 : 2
      c.strokeStyle = '#f8eaff'
      c.stroke()
    }
  }
  if (small) return
  const v = Math.hypot(wind.x, wind.z)
  if (v > 0.35 && X(-hole.width * 0.5) > 36) {
    // These sample the forecast field at ground stations along the played line.
    for (let i = 1; i <= 3; i++) {
      const z = hole.distance * i * 0.25
      const y = Y(z)
      if (y > m.view - 42 || y < 65) continue
      const breeze = windAt(hole, { x: fairwayX(hole, z), z }, flight?.time || 0, flight)
      const speed = Math.hypot(breeze.x, breeze.z)
      if (speed > 0.15) bearing(c, 22, y, breeze.x, -breeze.z, clamp(5 + speed * 0.72, 5, 10), mint)
    }
  }
  const speed =
    v < 0.05 ? 'Calm' : (v * (meters === 1 ? 3.6 : 2.237)).toFixed(1) + (meters === 1 ? ' km/h' : ' mph')
  badge(c, 9, 9, v < 0.05 ? 72 : 100, 30)
  if (v < 0.05) dot(c, 25, 24, 4, null, mint, 2)
  else bearing(c, 25, 24, wind.x, -wind.z, 10, mint)
  label(c, speed, 40, 25, 12, 'white', 'left')
}

function trace(c, points, X, Y, color, width, dashed = false) {
  if (!points?.length) return
  c.beginPath()
  for (const p of points) c.lineTo(X(p.x, p.z), Y(p.z, p.y))
  if (dashed) c.setLineDash([5, 4])
  c.strokeStyle = ink
  c.lineWidth = width + 2
  c.stroke()
  c.strokeStyle = color
  c.lineWidth = width
  c.stroke()
  c.setLineDash([])
}

function elevation(c, m, points, flight) {
  const { w, h, view, profile, meters, unit } = m
  if (!profile) return
  const { values, lo, hi, delta, total, ax, az } = profile
  // The height plot is a cross-section of the current lie-to-target line.
  // Lateral deviations project onto its horizontal axis.
  const left = 99,
    right = w - 16,
    baseline = h - 10
  const X = (x, z) =>
    left + clamp(((x - m.lie.x) * ax + (z - m.lie.z) * az) / total, 0, 1) * (right - left)
  let ceiling = hi + 1.5
  for (const p of points) ceiling = Math.max(ceiling, p.y)
  const Y = (_, y) => baseline - 5 - clamp((y - lo) / (ceiling - lo), 0, 1) * (baseline - view - 15)
  c.fillStyle = '#092440f5'
  c.fillRect(0, view, w, h - view)
  line(c, 0, view, w, view, '#ffffff4a')
  const caption = (delta >= 0 ? '+' : '−') + (Math.abs(delta) / meters).toFixed(1) + ' ' + unit
  label(c, 'ELEVATION', 13, view + (h - view) * 0.34, 10, '#aed4e6', 'left')
  label(c, caption, 13, view + (h - view) * 0.66, 16, 'white', 'left')
  c.beginPath()
  c.moveTo(left, baseline)
  values.forEach((v, i) => c.lineTo(left + (i / (values.length - 1)) * (right - left), Y(0, v)))
  c.lineTo(right, baseline)
  const grad = c.createLinearGradient(0, view, 0, baseline)
  grad.addColorStop(0, '#36cdaf')
  grad.addColorStop(1, '#166774')
  c.fillStyle = grad
  c.fill()
  c.lineWidth = 1.6
  c.strokeStyle = mint
  c.stroke()
  trace(c, points, X, Y, amber, 2, !flight)
  if (flight) {
    const { x, y, z } = flight.pos
    dot(c, X(x, z), Y(z, y), 4, amber, ink, 1.5)
  }
  dot(c, right, Y(0, values.at(-1)), 3, 'white')
}

function heightProfile(hole, lie) {
  const dx = hole.basket.x - lie.x,
    dz = hole.basket.z - lie.z
  const values = Array.from({ length: 100 }, (_, i) =>
    terrain(hole, lie.x + (dx * i) / 99, lie.z + (dz * i) / 99),
  )
  return {
    values,
    lo: Math.min(...values),
    hi: Math.max(...values),
    delta: values.at(-1) - values[0],
    total: Math.max(0.001, dx * dx + dz * dz),
    ax: dx,
    az: dz,
  }
}

// A tap selects a bearing; it does not silently adjust power or loft. The
// range and rise readout helps plan a layup on either side of a hazard.
function rangefinder(c, m, tap, path) {
  const { lie, hole, meters, unit } = m
  const { x, y } = tap
  const px = (x - m.X(0)) / m.sx,
    pz = (m.Y(0) - y) / m.sy
  const range = Math.hypot(px - lie.x, pz - lie.z) / meters
  const rise = (terrain(hole, px, pz) - lie.y) / meters
  const out = Math.abs(px) > hole.width / 2 || pz < -15 || pz > hole.distance + 140
  const distance = range.toFixed(range < 10 ? 1 : 0) + ' ' + unit
  const detail = out ? 'OB' : (rise >= 0 ? '+' : '−') + Math.abs(rise).toFixed(1) + ' ' + unit
  const oy = clamp(y, 24, m.view - 24)
  // Prefer the outer edge and leave the throw line and pin visible.
  function overlap(cx) {
    if (cx < 43 || cx > m.w - 43) return Infinity
    const covered = (p) => Math.abs(m.X(p.x) - cx) < 42 && Math.abs(m.Y(p.z) - oy) < 29
    let score = covered(hole.basket) || covered(lie) || (cx < 147 && oy < 63) ? 3 : 0
    if (path.some(covered)) score += 2
    return score + Math.min(cx, m.w - cx) / m.w
  }
  const side = overlap(x + 49) <= overlap(x - 49) ? 1 : -1
  const ox = clamp(x + side * 49, 43, m.w - 43)
  const tint = out ? '#ff9f85' : amber
  dot(c, x, y, 7, null, ink, 4)
  dot(c, x, y, 7, null, tint, 2)
  dot(c, x, y, 2.5, tint, ink, 1)
  badge(c, ox - 34, oy - 20, 68, 40)
  label(c, distance, ox, oy - 6, 13, 'white')
  label(c, detail, ox, oy + 8, 11, tint)
}

function project(canvas, hole, lie, small, dpr, metric) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight
  const graph = !small && w >= 240 && h >= 234
  const view = graph ? h - clamp(h * 0.17, 56, 86) : h
  const top = small ? clamp(view * 0.18, 13, 24) : Math.min(52, view * 0.23)
  const bottom = small ? clamp(view * 0.14, 10, 17) : Math.min(32, view * 0.18)
  // Tighten the local view on approach shots. Keep the lie in view even
  // after an overthrown basket or recovery well off the centre line.
  const range = Math.hypot(hole.distance - lie.z, lie.x)
  const zoom = range < hole.distance * 0.55
  const depth = Math.min(hole.distance, Math.max(range * 1.45, 2.5))
  const start = zoom
    ? Math.min(lie.z, hole.distance) - Math.max(0, depth - Math.abs(lie.z - hole.distance)) * 0.5
    : Math.min(0, lie.z)
  const end = zoom
    ? start + Math.max(depth, Math.abs(lie.z - hole.distance))
    : Math.max(hole.distance, lie.z)
  const halfWidth =
    hole.layout === 'practice' ? Math.min(hole.width / 2, Math.max(4, range * 0.35)) : hole.width / 2
  const bound = zoom ? Math.min(halfWidth, Math.max(1.8, range * 0.64)) : halfWidth
  // Wide screens expand the transverse axis on long holes, keeping the
  // playable corridor legible. All physical radii and pointer input use both scales.
  const center = zoom ? lie.x * 0.5 : 0
  const lateral = (w * 0.39) / Math.max(bound, Math.abs(lie.x - center))
  const sy = Math.min(lateral, (view - top - bottom) / Math.max(0.1, end - start))
  const sx = Math.max(sy, Math.min(lateral * (small ? 1 : 0.88), sy * 3.5))
  const x0 = w / 2 - center * sx,
    y0 = (view + top - bottom + (start + end) * sy) / 2
  const X = (x) => x0 + x * sx,
    Y = (z) => y0 - z * sy
  const m = {
    hole,
    lie: { ...lie },
    w,
    h,
    view,
    X,
    Y,
    sx,
    sy,
    small,
    dpr,
    profile: graph ? heightProfile(hole, lie) : null,
    meters: metric ? 1 : 0.3048,
    unit: metric ? 'm' : 'ft',
  }
  const layer = document.createElement('canvas')
  canvas.width = layer.width = Math.round(w * dpr)
  canvas.height = layer.height = Math.round(h * dpr)
  const c = layer.getContext('2d')
  c.scale(dpr, dpr)
  ground(c, m)
  m.layer = layer
  maps.set(canvas, m)
  return m
}

export function recordFlight(f) {
  let samples = traces.get(f)
  if (!samples || samples.time > f.time) {
    samples = { time: -1, path: [{ ...f.start, y: f.start.y + 1.15 }] }
    traces.set(f, samples)
  }
  if (samples.time !== f.time) {
    // Retain the current tip but coalesce nearly identical samples on a
    // rolling or sliding finish, particularly on high-refresh displays.
    const anchor = samples.path.at(-2)
    if (anchor && Math.hypot(anchor.x - f.pos.x, anchor.z - f.pos.z, anchor.y - f.pos.y) < 0.2) {
      Object.assign(samples.path.at(-1), f.pos)
    } else samples.path.push({ ...f.pos })
    samples.time = f.time
  }
  return samples.path
}

export function drawMap(
  canvas,
  hole,
  { lie = hole.tee, aim = 0, preview = [], flight, settings = {}, small = false } = {},
) {
  if (!canvas || canvas.clientWidth < 32 || canvas.clientHeight < 32) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const metric = settings.units === 'm'
  const start = flight?.start || lie
  small = small || canvas.clientWidth < 220 || canvas.clientHeight < 156
  let m = maps.get(canvas)
  if (
    !m ||
    m.hole !== hole ||
    m.w !== canvas.clientWidth ||
    m.h !== canvas.clientHeight ||
    m.dpr !== dpr ||
    m.small !== small ||
    m.lie.x !== start.x ||
    m.lie.z !== start.z ||
    metric !== (m.unit === 'm')
  ) {
    m = project(canvas, hole, start, small, dpr, metric)
  }
  if (!m.tap && m.aim === aim && m.preview === preview && m.flight === flight && m.time === flight?.time)
    return
  Object.assign(m, { aim, preview, flight, time: flight?.time, reduced: settings.reduced })
  const { w, h, X, Y, view } = m
  const c = canvas.getContext('2d')
  c.setTransform(dpr, 0, 0, dpr, 0, 0)
  c.drawImage(m.layer, 0, 0, w, h)
  c.lineCap = c.lineJoin = 'round'
  c.save()
  c.beginPath()
  c.rect(0, 0, w, view)
  c.clip()
  if (hole.gate && !flight?.gate) {
    const x = X(hole.gate.x),
      y = Y(hole.gate.z),
      r = small ? 4 : 8
    dot(c, x, y, r, null, '#4a2174', r * 0.8)
    dot(c, x, y, r, null, '#fb98ff', r * 0.43)
  }
  const x = X(start.x),
    y = Y(start.z)
  const a = (aim * tau) / 360,
    direction = Math.atan2(Math.sin(a) * m.sx, Math.cos(a) * m.sy)
  const dx = Math.sin(direction),
    dy = -Math.cos(direction)
  const path = flight ? recordFlight(flight) : preview || []
  if (!flight && !small) {
    c.setLineDash([1, 6])
    const range = Math.hypot(w, h)
    line(c, x, y, x + dx * range, y + dy * range, '#11253dcc', 3.4)
    line(c, x, y, x + dx * range, y + dy * range, 'white', 1.8)
    c.setLineDash([])
  }
  if (flight && !small && preview?.length) trace(c, preview, X, Y, '#ffffff', 7, true)
  trace(c, path, X, Y, flight ? amber : '#ffffff', small ? 1.3 : 2.9)
  if (flight && !small) {
    for (const event of flight.events) {
      if (!event.pos || !['land', 'tree', 'band', 'chainOut', 'cage', 'pole'].includes(event.type))
        continue
      dot(c, X(event.pos.x), Y(event.pos.z), 3.8, '#fff8e1', ink, 1.8)
    }
  }
  flag(c, X(hole.basket.x), Y(hole.basket.z), small ? clamp(view / 190, 0.43, 0.8) : 1.12)
  dot(c, x, y, small ? 3.2 : 6, flight ? 'white' : mint, ink, small ? 1.5 : 2.6)
  if (flight) {
    const px = X(flight.pos.x),
      py = Y(flight.pos.z)
    const r = small ? 6 : 10
    const cx = clamp(px, r, w - r),
      cy = clamp(py, r, view - r)
    if (cx === px && cy === py) dot(c, px, py, small ? 4.1 : 7, amber, ink, small ? 1.6 : 2.6)
    else bearing(c, cx, cy, px - cx, py - cy, r, amber)
  } else {
    const offset = small ? 7 : 16
    bearing(c, x + dx * offset, y + dy * offset, dx, dy, small ? 4 : 7.5, mint)
  }
  compass(c, m, flight)
  if (!flight && !small && m.tap?.bearing === aim) rangefinder(c, m, m.tap, path)
  m.tap = null
  c.restore()
  elevation(c, m, path, flight)
}

export function mapAim(canvas, lie, clientX, clientY) {
  const m = maps.get(canvas)
  if (!m) return null
  const rect = canvas.getBoundingClientRect()
  if (!rect.width || !rect.height) return null
  const x = ((clientX - rect.left) * canvas.offsetWidth) / rect.width - canvas.clientLeft
  const y = ((clientY - rect.top) * canvas.offsetHeight) / rect.height - canvas.clientTop
  if (x < 0 || x > m.w || y < 0 || y > m.view) return null
  const dx = x - m.X(lie.x),
    dz = m.Y(lie.z) - y
  if (Math.hypot(dx, dz) < 5) return null
  const bearing = (Math.atan2(dx / m.sx, dz / m.sy) * 360) / tau
  m.tap = { x, y, bearing }
  return bearing
}
