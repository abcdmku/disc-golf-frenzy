const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
const unit = (x) => clamp(x, 0, 1)

export function meterRelease(timing) {
  return {
    timing,
    spinFactor: 1 - 0.14 * Math.abs(timing),
    launchWobble: Math.abs(timing) * 0.24,
    releaseKind: 'Meter',
  }
}

// Samples are CSS pixels in a physical gesture, independent of RAF and DPR.
// A straight flick uses the dialled power. Pulling down first replaces that
// power with the length of the reach-back. The forward stroke sets spin.
export function backswing(x, y, time, height, target) {
  const length = clamp(Math.min(height * 0.235, height - y - 19), 48, 225)
  return {
    x,
    y,
    time,
    target,
    length,
    draw: 0,
    snap: 0,
    power: target,
    peak: { x, y, time },
    drift: 0,
    samples: [{ x, y, time }],
  }
}
export function sample(g, x, y, time) {
  if (time < g.samples.at(-1).time) return
  const p = { x, y, time }
  const last = g.samples.at(-1)
  if (last.x !== x || last.y !== y) g.samples.push(p)
  if (y > g.peak.y) g.peak = p
  const reach = g.peak.y - g.y
  const forward = g.peak.y - y
  const pulling = reach > Math.max(9, g.length * 0.085)
  g.draw = unit(reach / g.length)
  g.snap = unit(forward / (g.length * 0.82))
  g.pulling = pulling
  g.power = pulling ? clamp(g.draw, 0.05, 1) : g.target
  g.drift = (x - g.peak.x) / Math.max(35, forward)
  g.forward = forward
  g.current = p
}

export function release(g) {
  const { samples, length, peak, forward = 0, pulling, power } = g
  const flick = forward > Math.max(16, length * 0.18)
  if (!flick && !pulling) return null
  // Measure the fastest section of the drive through a 55 ms window. A lift
  // of the finger just after finishing the motion does not erase that snap.
  let peakRate = 0,
    distance = 0,
    curving = 0,
    previous = peak
  let j = Math.max(samples.indexOf(peak), 0)
  for (let i = j + 1; i < samples.length; i++) {
    const p = samples[i]
    while (j < i - 1 && samples[j + 1].time <= p.time - 55) j++
    const q = samples[j]
    const rate = (q.y - p.y) / Math.max(34, p.time - q.time)
    peakRate = Math.max(peakRate, rate)
    const d = Math.hypot(p.x - previous.x, p.y - previous.y)
    distance += d
    if (d > 0) curving += Math.abs(p.x - previous.x - g.drift * (previous.y - p.y))
    previous = p
  }
  const force = unit((peakRate * 135) / length)
  const wobble = unit((curving / Math.max(25, distance)) * 1.6)
  const drift = flick ? g.drift : (g.x - peak.x) / Math.max(30, peak.y - g.y)
  const timing = clamp(Math.sign(drift) * Math.max(0, Math.abs(drift) - 0.022) * 2.45, -1, 1)
  const clean = 1 - wobble * 0.41 - Math.abs(timing) * 0.16
  return {
    power,
    timing,
    spinFactor: clamp((0.81 + 0.4 * force) * clean, 0.68, 1.24),
    launchWobble: unit(0.06 + wobble * 0.72 + Math.abs(timing) * 0.4),
    releaseKind: flick ? 'Flick' : 'Pull',
  }
}

// Overlay is drawn only while a player holds the disc.
export function trace(canvas, g) {
  const width = canvas.clientWidth,
    height = canvas.clientHeight
  const dpr = Math.min(devicePixelRatio || 1, 2)
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
  }
  const c = canvas.getContext('2d')
  c.setTransform(dpr, 0, 0, dpr, 0, 0)
  c.clearRect(0, 0, width, height)
  const { x, y, length, peak } = g
  const side = x > width * 0.55 ? -1 : 1
  const axis = clamp(x + side * Math.min(width * 0.26, 165), 46, width - 46)
  const orange = '#ffd546',
    mint = '#76ffdc'
  c.lineCap = 'round'
  c.lineJoin = 'round'
  function path(points, color, w) {
    c.beginPath()
    for (const [a, b] of points) c.lineTo(a, b)
    c.strokeStyle = color
    c.lineWidth = w
    c.stroke()
  }
  const white = '#fffff4'
  c.shadowColor = '#061a35aa'
  c.shadowBlur = 5
  path(
    [
      [axis, y],
      [axis, y + length],
    ],
    '#061c35dd',
    19,
  )
  for (let i = 0; i <= 10; i++) {
    const ty = y + (i * length) / 10
    path(
      [
        [axis + 8, ty],
        [axis + (i % 5 ? 12 : 17), ty],
      ],
      white,
      1.5,
    )
  }
  if (g.draw > 0)
    path(
      [
        [axis, y],
        [axis, y + length * g.draw],
      ],
      orange,
      10,
    )
  const hint = y + g.target * length
  path(
    [
      [axis - 14, hint],
      [axis + 14, hint],
    ],
    mint,
    3,
  )
  c.fillStyle = '#0a1e39ed'
  c.beginPath()
  c.roundRect(axis - 39, y - 49, 78, 37, 13)
  c.fill()
  c.font = '23px "Lilita One", sans-serif'
  c.textAlign = 'center'
  c.fillStyle = orange
  c.fillText(Math.round(g.power * 100) + '%', axis, y - 22)
  const base = peak.y
  const top = Math.max(44, base - length * 0.85)
  c.setLineDash([4, 9])
  path(
    [
      [peak.x, base],
      [peak.x, top],
    ],
    white,
    2.4,
  )
  c.setLineDash([])
  path(
    [
      [peak.x - 12, top + 12],
      [peak.x, top],
      [peak.x + 12, top + 12],
    ],
    white,
    4,
  )
  path(
    g.samples.slice(-80).map((v) => [v.x, v.y]),
    g.snap > 0.15 ? mint : orange,
    4,
  )
  c.beginPath()
  c.arc(g.current?.x ?? x, g.current?.y ?? y, 10, 0, Math.PI * 2)
  c.strokeStyle = white
  c.lineWidth = 3
  c.stroke()
}
