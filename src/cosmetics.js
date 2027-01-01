import { transact } from './save.js'
import { stats } from './discs.js'

// An unlock is shared by the bag. A design lives on one model and never mutates
// its catalog entry, XP or flight numbers. Prices are in earned currencies.
const items = (key, rows) =>
  rows.map(([value, name, cash = 0, gems = 0]) => ({
    id: key + ':' + value,
    key,
    value,
    name,
    cash,
    gems,
  }))

export const COSMETICS = [
  ...items('face', [
    ['original', 'Signature'],
    ['blank', 'Porcelain'],
    ['wave', 'Rip tide'],
    ['rings', 'Bullseye', 20],
    ['splatter', 'Paint riot', 30],
    ['marble', 'Liquid marble', 45],
    ['burst', 'Sunburst', 40],
    ['spiral', 'Tie-dye', 75],
    ['mist', 'Sea glass', 60],
    ['peaks', 'First light', 0, 2],
    ['lattice', 'Kaleidoscope', 0, 3],
  ]),
  ...items('finish', [
    ['satin', 'Satin'],
    ['pearl', 'Pearlescent', 25],
    ['jewel', 'Jewel', 35],
    ['flake', 'Metal flake', 45],
    ['iris', 'Iridescent', 0, 2],
    ['halo', 'Halo rim', 80],
    ['phosphor', 'Afterglow', 0, 3],
    ['circuitry', 'Circuit', 0, 4],
  ]),
  ...items('trail', [
    ['wake', 'Air wake'],
    ['comet', 'Comet', 25],
    ['fire', 'Embers', 60],
    ['neon', 'Neon ribbon', 55],
    ['echo', 'Echo', 45],
    ['rings', 'Halo rings', 40],
    ['sparks', 'Sparks', 50],
    ['ice', 'Frost mist', 65],
    ['bolt', 'Lightning', 0, 2],
    ['stars', 'Stardust', 0, 3],
    ['prism', 'Prism', 0, 4],
  ]),
]

const clamp = (n, min, max, fallback) =>
  Number.isFinite(n) ? Math.max(min, Math.min(n, max)) : fallback
const hex = (v, base) => (/^#[a-f0-9]{6}$/i.test(v) ? v : base)
const accent = ['#ff5228', '#49ef99', '#ffce47', '#83eaff', '#ff5fdc']
const glows = ['halo', 'phosphor', 'circuitry']

export function look(disc, design = disc.design) {
  const d = design || {}
  const color = hex(d.color, hex(disc.color, '#52de98'))
  const item = (key) => COSMETICS.find((i) => i.key === key && i.value === d[key])?.value
  const finish = item('finish') || 'satin'
  return {
    face: item('face') || 'original',
    finish,
    trail: item('trail') || 'wake',
    color,
    accent: hex(d.accent, disc.starter ? '#ffcb34' : accent[disc.world] || '#ff5727'),
    rim: hex(d.rim, color),
    glow: hex(d.glow, disc.cyborg ? color : '#52ffec'),
    intensity: clamp(d.intensity, 0, 1, disc.cyborg ? 0.6 : glows.includes(finish) ? 0.5 : 0),
    length: clamp(d.length, 0.5, 2, 1),
    scale: clamp(d.scale, 0.65, 1.7, 1),
    rotation: clamp(d.rotation, 0, 360, 0),
    stencil: ['stars', 'flight', 'lightning'].includes(d.stencil) ? d.stencil : 'none',
    stamp: d.stamp === true,
  }
}

export function quote(save, design) {
  const unlocks = COSMETICS.filter(
    (i) => (i.cash || i.gems) && design[i.key] === i.value && !save.owned.includes(i.id),
  )
  return {
    unlocks,
    cash: unlocks.reduce((s, i) => s + i.cash, 0),
    gems: unlocks.reduce((s, i) => s + i.gems, 0),
  }
}

// Require the same quote shown on the confirmation sheet, including item IDs.
export function applyDesign(save, id, design, approved = []) {
  if (!Object.hasOwn(save.inventory, id)) return false
  const values = look(stats(save, id), design)
  const { unlocks, cash, gems } = quote(save, values)
  if (unlocks.length !== approved.length || unlocks.some((i) => !approved.includes(i.id))) return false
  if (unlocks.length) {
    if (
      !transact(save, {
        id: 'paint:' + approved.join('+'),
        cash: -cash,
        gems: -gems,
        reason: 'Disc studio · ' + unlocks.map((i) => i.name).join(', '),
      })
    )
      return false
    save.owned.push(...unlocks.map((i) => i.id))
  }
  save.cosmetics[id] = values
  return true
}

// Each pattern is drawn in local disc coordinates, radius 100. No external
// textures or webfonts are required to build the live preview or game texture.
const tau = Math.PI * 2
const ink = '#0a2344'
const white = '#fffced'
function seeded(key) {
  let state = 17
  for (const c of key) state = Math.imul(state, 31) + c.charCodeAt(0)
  return () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 2 ** 32
}

function mix(a, b, amount) {
  const rgb = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16))
  const dest = rgb(b)
  return (
    '#' +
    rgb(a)
      .map((v, i) =>
        Math.round(v + (dest[i] - v) * amount)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}

function stops(gradient, colors) {
  colors.forEach((c, i) => gradient.addColorStop(i / (colors.length - 1), c))
  return gradient
}
function dot(c, x, y, r, color) {
  c.fillStyle = color
  c.beginPath()
  c.arc(x, y, r, 0, tau)
  c.fill()
}
function ring(c, r, width, color, start = 0, end = tau) {
  c.strokeStyle = color
  c.lineWidth = width
  c.beginPath()
  c.arc(0, 0, r, start, end)
  c.stroke()
}
function poly(c, color, coords) {
  c.fillStyle = color
  c.beginPath()
  for (let i = 0; i < coords.length; i += 2) c.lineTo(coords[i], coords[i + 1])
  c.closePath()
  c.fill()
}
function radial(c, count, render) {
  c.save()
  for (let i = 0; i < count; i++) {
    render(i)
    c.rotate(tau / count)
  }
  c.restore()
}
function spark(c, x, y, r, color) {
  const w = r * 0.24
  poly(c, color, [
    x,
    y - r,
    x + w,
    y - w,
    x + r,
    y,
    x + w,
    y + w,
    x,
    y + r,
    x - w,
    y + w,
    x - r,
    y,
    x - w,
    y - w,
  ])
}

function mountain(c, x, y, s, light, shade) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  poly(c, light, [-84, 80, -32, 27, -26, 29, 0, 0, 30, 32, 39, 31, 87, 85])
  poly(c, shade, [0, 0, 30, 32, 39, 31, 87, 85, 7, 84, 14, 62, -3, 35, 11, 42])
  poly(c, white, [-33, 33, 0, 0, 25, 27, 8, 16, 13, 31, -2, 15, -14, 31, -13, 19])
  c.restore()
}

function pine(c, x, y, s, color) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  poly(
    c,
    color,
    [
      0, -40, 6, -27, 3, -28, 9, -20, 4, -20, 11, -12, 6, -13, 13, -3, 2, -6, 2, 0, -2, 0, -2, -7, -14,
      -3, -7, -14, -12, -11, -5, -22, -9, -20, -3, -29, -6, -26,
    ],
  )
  c.restore()
}

function landscape(c, d, world, rand) {
  const { color, accent } = d
  const twilight = world === 4
  const dusk = mix(color, ink, 0.52)
  const sky = stops(
    c.createLinearGradient(0, -76, 0, 40),
    twilight ? [ink, dusk, color] : [color, mix(color, white, 0.46), '#ffdf87'],
  )
  const sunX = rand() * 72 - 36
  dot(c, 0, 0, 150, sky)
  dot(c, sunX, -29, 28, '#fffae04c')
  dot(c, sunX, -29, 21, white)
  for (let i = 0; i < 12; i++) {
    const x = rand() * 140 - 70,
      y = rand() * 38 - 56
    if (i % 4) poly(c, '#ffffffaa', [x, y, x + 10, y - 2, x + 32, y, x + 8, y + 1])
    else spark(c, x, y, rand() * 3 + 1, white)
  }
  if (world === 2) {
    for (const side of [-1, 1]) {
      c.save()
      c.scale(side, 1)
      c.translate(rand() * 18 - 9, rand() * 15 - 8)
      poly(c, accent, [0, 26, 18, 1, 21, -19, 32, -20, 34, -32, 58, -30, 65, -11, 105, -6, 133, 64])
      poly(c, dusk, [12, 57, 50, 7, 49, -25, 58, -30, 65, -11, 105, -6, 133, 64])
      poly(c, ink, [20, 38, 60, 12, 66, -4, 90, -12, 114, 75])
      c.restore()
    }
  } else {
    mountain(c, -53, -18, 1, mix(color, white, 0.25), dusk)
    mountain(c, 55, -31, 1.1, color, dusk)
    mountain(c, rand() * 30 - 15, -38, 1.3, accent, dusk)
  }
  if (twilight) {
    poly(c, white, [36, -64, 8, -32, 20, -34, -9, -2, 31, -32, 21, -32])
    poly(c, accent, [-17, -47, -42, -18, -31, -21, -59, 9, -22, -23, -34, -20])
  }
  poly(c, ink, [-140, -7, -47, 4, -5, 23, 20, 22, 105, -4, 140, 140, -140, 140])
  poly(c, color, [-55, 30, 40, 29, 3, 37, 37, 41, 2, 46, 58, 57, -23, 52, 16, 43, -20, 36])
  if (world !== 2) {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 10; i++) {
        const x = 27 + i * 5
        pine(c, side * x, 28 - x * 0.25, ((rand() + 0.4) * x) / (world === 1 ? 39 : 77), ink)
      }
    }
  }
}

function surf(c, d, rand) {
  dot(c, 0, 0, 120, stops(c.createLinearGradient(0, -80, 0, 20), [d.color, white]))
  dot(c, 13, -21, 34, d.accent)
  for (let i = 0; i < 5; i++) {
    const y = -33 + i * 9
    poly(c, white, [0, y, 60, y - 1, 52, y + 2])
  }
  for (let i = 0; i < 4; i++) {
    c.fillStyle = [white, d.color, mix(ink, d.color, 0.55), ink][i]
    const y = i * 11
    c.beginPath()
    c.moveTo(-94, 6 + y)
    c.bezierCurveTo(-68, 14 + y, -42, -55 + y, -5, -26 + y)
    c.bezierCurveTo(-32, -25 + y, -23, 21 + y, 19, 4 + y)
    c.bezierCurveTo(45, -11 + y, 68, -9 + y, 94, -19 + y)
    c.lineTo(94, 96)
    c.lineTo(-94, 96)
    c.fill()
  }
  for (let i = 0; i < 20; i++) dot(c, -12 - rand() * 44, -44 + rand() * 34, rand() * 3, white)
  for (let i = 0; i < 3; i++) {
    const x = 8 + i * 18,
      y = -56 + rand() * 16
    poly(c, ink, [x - 9, y, x, y + 3, x + 9, y - 2, x, y + 7])
  }
}

// Illustrated family marks in the same two-ink style as the foil labels.
const motifs = {
  insect: ['Bumble', 'June Bug'],
  raptor: ['Kestrel', 'Skylark', 'Night Owl', 'Condor'],
  fox: ['Red Fox', 'Coyote'],
  frost: ['Flurry', 'Powder', 'Cryo Core', 'Whiteout'],
  bolt: ['Thunder', 'Storm Eye', 'Supercell', 'Arc Flash', 'Afterburn'],
  leaf: ['Fern', 'Heartwood', 'Juniper'],
}
function family(c, d, type) {
  const dark = mix(ink, d.color, 0.23)
  dot(c, 0, 0, 134, dark)
  c.save()
  c.translate(0, -12)
  radial(c, 18, (i) => poly(c, i % 2 ? d.color + '3b' : '#ffffff1b', [0, 0, -15, -105, 15, -105]))
  ring(c, 54, 2, d.color)
  ring(c, 49, 0.7, white)
  switch (type) {
    case 'insect':
      c.rotate(0.34)
      dot(c, 0, -30, 16, ink)
      for (const side of [-1, 1]) {
        c.save()
        c.scale(side, 1)
        dot(c, 34, -14, 21, white)
        dot(c, 34, -14, 15, '#9ddffa')
        dot(c, 34, 11, 14, white)
        poly(c, ink, [2, -33, 26, -54, 22, -47, 13, -30])
        dot(c, 23, -52, 5, d.accent)
        c.restore()
      }
      dot(c, 0, 0, 34, ink)
      dot(c, 0, 0, 30, d.color)
      poly(c, ink, [-28, -15, 30, -15, 34, -6, -31, -6])
      poly(c, ink, [-31, 4, 32, 4, 30, 15, -30, 15])
      break
    case 'fox':
    case 'raptor': {
      const fox = type === 'fox'
      const tip = fox ? -58 : -40
      for (const side of [-1, 1]) {
        c.save()
        c.scale(side, 1)
        poly(c, ink, [0, -38, 17, -33, 61, tip, 46, -4, 55, 9, 0, 49])
        poly(c, d.color, [0, -32, 16, -28, 54, tip + 6, 39, -3, 48, 7, 0, 44])
        poly(c, white, [0, 3, 21, -5, 48, 7, 0, 44])
        poly(c, ink, [4, -9, 46, -24, 32, -8, 25, 6, 10, 1])
        dot(c, 19, -6, 7, d.accent)
        dot(c, 19, -6, 4, ink)
        dot(c, 21, -8, 1.5, white)
        c.restore()
      }
      poly(c, ink, fox ? [-11, 19, 11, 19, 0, 31] : [0, -2, 12, 10, 0, 33, -12, 10])
      if (!fox) poly(c, '#ffbd22', [0, 3, 8, 11, 0, 26, -8, 11])
      break
    }
    case 'frost':
      radial(c, 6, () => {
        poly(c, d.color, [-6, 0, -6, -47, 0, -61, 6, -47, 6, 0])
        poly(c, white, [-3, 0, -3, -24, -16, -34, -16, -42, 0, -30, 16, -42, 16, -34, 3, -24, 3, 0])
        spark(c, 0, -46, 7, white)
      })
      dot(c, 0, 0, 14, d.accent)
      spark(c, 0, 0, 14, white)
      break
    case 'leaf':
      c.rotate(0.46)
      for (const side of [-1, 1]) {
        c.save()
        c.scale(side, 1)
        poly(c, d.accent, [0, -63, 25, -26, 35, 6, 22, 26, 0, 38])
        poly(c, side > 0 ? white : d.color, [0, -49, 20, -16, 30, 6, 0, 36])
        poly(c, ink, [0, 14, 20, 0, 1, 21, 0, 56, -2, 49, 0, -30, 4, 0, 15, -12, 0, 7])
        c.restore()
      }
      break
    case 'bolt':
      poly(c, d.accent, [-6, -55, 45, -59, 16, -16, 50, -17, -32, 52, -13, 5, -45, 12])
      poly(c, white, [-1, -50, 32, -53, 2, -10, 31, -10, -18, 31, -4, 0, -32, 3])
      break
  }
  c.restore()
}

function signature(c, disc, d, rand) {
  const motif = Object.keys(motifs).find((key) => motifs[key].includes(disc.name))
  if (motif) {
    family(c, d, motif)
  } else if (['Pip', 'Wisp', 'Drift', 'Monsoon', 'Surge', 'Typhoon', 'Mirage'].includes(disc.name)) {
    surf(c, d, rand)
  } else if (disc.world === 0 && ['Daisy', 'Clover', 'Pollen'].includes(disc.name)) {
    const clover = disc.name === 'Clover'
    const honey = disc.name === 'Pollen'
    const dark = mix(ink, d.color, 0.28)
    dot(c, 0, 0, 94, d.color)
    radial(c, 28, (i) => poly(c, i % 2 ? '#ffffff4a' : '#ff5f2617', [0, 0, -6, -90, 6, -90]))
    c.save()
    c.translate(0, -13)
    c.rotate(-0.36)
    const count = clover ? 4 : honey ? 6 : 10
    radial(c, count, () => {
      c.fillStyle = clover ? '#177c56' : honey ? '#ffda32' : white
      c.strokeStyle = ink
      c.lineWidth = 2.5
      c.beginPath()
      if (clover) {
        c.moveTo(0, 0)
        c.bezierCurveTo(-55, -35, -19, -64, 0, -40)
        c.bezierCurveTo(24, -66, 51, -35, 0, 0)
      } else {
        c.ellipse(0, -31, honey ? 16 : 10, 22, 0, 0, tau)
      }
      c.fill()
      c.stroke()
      poly(c, clover ? '#65ffc4' : '#ff873466', [-4, -15, 0, -42, 4, -15])
    })
    dot(c, 0, 0, clover ? 8 : 22, ink)
    dot(c, 0, 0, clover ? 5 : 19, clover ? '#caff68' : '#ff9f19')
    if (!clover) {
      dot(c, -2, -3, 15, '#ffdc30')
      dot(c, -7, -4, 2.6, ink)
      dot(c, 7, -4, 2.6, ink)
      ring(c, 9, 2.4, ink, 0.49, 2.62)
    }
    c.restore()
    for (const s of [-1, 1]) {
      spark(c, s * 59, 5, 10, dark)
      spark(c, s * 57, -31, 6, white)
    }
  } else {
    landscape(c, d, disc.world, rand)
  }

  c.save()
  c.rotate(-0.1)
  c.transform(1, 0, -0.19, 1, 8, 0)
  c.font = '1000 24px "Arial Black",Arial,sans-serif'
  c.textAlign = 'center'
  c.lineJoin = 'round'
  const name = disc.name.toUpperCase()
  const w = Math.min(disc.cyborg || d.finish === 'circuitry' ? 96 : 109, c.measureText(name).width) / 2
  poly(c, d.accent, [-w - 6, 32, w + 10, 30, w, 50, -w - 12, 54])
  poly(c, ink, [-w - 9, 23, w + 11, 25, w + 2, 46, -w - 7, 49])
  c.lineWidth = 6
  c.strokeStyle = ink
  c.strokeText(name, 0, 43, w * 2)
  c.lineWidth = 0.85
  c.fillStyle = c.strokeStyle = white
  c.strokeText(name, 0, 41, w * 2)
  c.fillText(name, 0, 41, w * 2)
  c.restore()
}

function paint(c, disc, d, rand) {
  const { face, color, accent } = d
  const shade = mix(color, ink, 0.62)
  const light = mix(color, white, 0.53)
  const colors = [color, accent, white, shade, accent, light]
  if (face === 'blank') {
    dot(c, 0, 0, 150, mix(color, white, 0.88))
  } else if (face === 'original') {
    signature(c, disc, d, rand)
  } else if (face === 'peaks') {
    landscape(c, d, 3, rand)
  } else if (face === 'rings') {
    for (let i = 15; i > 0; i--) dot(c, 0, 0, i * 9, colors[i % colors.length])
  } else if (face === 'marble' || face === 'wave') {
    const marble = face === 'marble'
    // Perturb the shared stripe boundaries using several waves. Narrow strings
    // of pigment between seams give the marble finish its hand-poured look.
    let i = 0
    const phase = rand() * tau
    for (let y = -180; y < 180; y += marble ? 1 + rand() * 12 : 21) {
      const path = [-150, 180]
      for (let x = -150; x <= 150; x += 2) {
        const offset = Math.sin(x / 28 + y / 37) * 24 + Math.cos(phase + x / 49) * 10
        const ripple = Math.cos((x + y) / 8) * 3 + Math.cos(x / 13 - y / 19) * 9
        path.push(x, y + offset + (marble ? ripple : 0))
      }
      poly(c, colors[i++ % colors.length], [...path, 150, 180])
      if (marble) {
        c.lineWidth = rand() * 1.9
        c.strokeStyle = '#ffffffaa'
        c.stroke()
      }
    }
  } else if (face === 'spiral') {
    c.translate(-13, 7)
    colors.push('#863bff', '#ff3f96', '#ffb931', '#75ffbd', '#21d6ff', shade)
    // Each spoke winds out from an offset dye center. Uneven wisps soften
    // the boundaries while retaining strong color blocks at icon sizes.
    radial(c, 12, (i) => {
      for (let k = 0; k < 9; k++) {
        const path = []
        for (let j = 0; j < 2; j++) {
          for (let n = 0; n <= 80; n++) {
            const r = (j ? 80 - n : n) * 2.1
            const a = 0.042 * r + j * (k ? rand() * 0.09 : 0.66) + (k ? k * 0.07 + rand() * 0.06 : 0)
            path.push(Math.cos(a) * r, Math.sin(a) * r)
          }
        }
        poly(c, k ? (k % 2 ? '#ffffff48' : '#0f265224') : colors[i], path)
      }
    })
  } else if (face === 'burst') {
    radial(c, 24, (i) => {
      poly(c, colors[i % 4], [0, 0, -19, -149, 20, -149])
      poly(c, white, [0, -10, -3, -77, 0, -104, 4, -71])
    })
  } else if (face === 'lattice') {
    radial(c, 12, () => {
      for (let j = 5; j > 0; j--) {
        const r = j * 27
        poly(c, colors[j], [0, -r - 20, 0.255 * r, -r + 1, 0, -r + 19, -0.255 * r, -r + 1])
        poly(c, shade, [0, -r - 20, 0.255 * r, -r + 1, 0, -r + 19])
        spark(c, 0, -r, 7, white)
      }
    })
  } else {
    const mist = face === 'mist'
    for (let j = 0; j < (mist ? 25 : 12); j++) {
      const x = rand() * 230 - 115,
        y = rand() * 230 - 115
      const tint = colors[j % colors.length]
      if (mist) {
        dot(c, x, y, rand() * 52 + 17, tint + '70')
        continue
      }
      dot(c, x, y, 7 + rand() * 20, tint)
      for (let i = 0; i < 90; i++) {
        const r = rand() ** 2 * 80
        const a = rand() * tau
        dot(c, x + r * Math.cos(a), y + r * Math.sin(a), rand() ** 3 * 5 + 0.15, tint)
      }
    }
  }
}

function stamp(c, disc, d) {
  c.save()
  c.globalAlpha = 0.75
  ring(c, 41, 2, ink)
  ring(c, 37, 0.8, ink)
  c.fillStyle = ink
  c.font = 'bold 9px Arial, sans-serif'
  c.textAlign = 'center'
  c.fillText(disc.name.toUpperCase(), 0, -14, 51)
  c.fillText(disc.type.toUpperCase(), 0, 21, 45)
  c.font = 'italic 1000 16px Arial, sans-serif'
  c.fillText([disc.speed, disc.glide, disc.turn, disc.fade].join('  '), 0, 6, 64)
  c.restore()
}

function surface(c, disc, d, rand) {
  const { finish } = d
  const light = stops(c.createLinearGradient(-60, -80, 65, 79), [
    '#ffffff9f',
    '#ffffff09',
    '#ffffff00',
    '#15284825',
    '#15184568',
  ])
  dot(c, 0, 0, 97, light)
  if (finish === 'iris' || finish === 'pearl') {
    c.save()
    c.globalCompositeOperation = finish === 'pearl' ? 'screen' : 'source-over'
    const colors = ['#d67cff', '#f8e3ff', '#d5feff', '#4af5ff', '#f3fc62', '#ff94ad', '#d67cff']
    dot(
      c,
      0,
      0,
      97,
      stops(
        c.createConicGradient(0, 0, 0),
        colors.map((i) => i + '91'),
      ),
    )
    c.restore()
  } else if (finish === 'flake') {
    for (let i = 0; i < 3200; i++) {
      const a = rand() * tau
      const r = Math.sqrt(rand()) * 98
      dot(c, Math.cos(a) * r, Math.sin(a) * r, rand() * 0.62, i % 3 ? '#ffffffac' : '#07133750')
    }
  } else if (finish === 'halo') {
    ring(c, 86, 11, d.glow)
    ring(c, 86, 3, white)
  } else if (finish === 'phosphor') {
    dot(
      c,
      0,
      0,
      96,
      stops(c.createRadialGradient(0, 0, 0, 0, 0, 96), [d.glow + '2f', d.glow + '52', d.glow + 'd0']),
    )
  }
  if (disc.cyborg || finish === 'circuitry') {
    ring(c, 81, 11, ink)
    radial(c, 12, () => {
      poly(c, ink, [-13, -94, 14, -94, 10, -72, 0, -65, -10, -72])
      poly(c, d.glow, [-12, -90, 12, -90, 6, -79, -5, -79])
      ring(c, 75, 1.5, d.glow, -1.75, -1.4)
      dot(c, 0, -70, 2.2, d.glow)
    })
  }
  const bevel = c.createRadialGradient(0, 0, 0, 0, 0, 100)
  for (const [r, color] of [
    [0, '#01072100'],
    [0.74, '#01072100'],
    [0.82, '#07154333'],
    [0.86, '#0a17302f'],
    [0.9, '#fffef336'],
    [0.94, '#07112203'],
    [0.974, '#0b19359a'],
    [1, '#050e2f'],
  ]) {
    bevel.addColorStop(r, color)
  }
  dot(c, 0, 0, 100, bevel)
  c.lineCap = 'round'
  ring(c, 94.5, 2.2, '#ffffffbb', 3.42, 5.23)
  ring(c, 95, 1.6, '#ffffffe0', 5.29, 5.39)
  ring(c, 91.7, 0.9, '#ffffffd0', 3.92, 4.66)
  ring(c, 89, 1.3, '#ffffff50', 0.14, 1.28)
  ring(c, 83, 1, '#ffffff8c', 1.8, 2.9)
}

export function discCanvas(disc, size = 256, design = disc.design, underside = false) {
  const d = look(disc, design)
  const rand = seeded(disc.id || disc.name)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const c = canvas.getContext('2d')
  c.translate(size / 2, size / 2)
  c.scale(size / 200, size / 200)
  c.beginPath()
  c.arc(0, 0, 99.8, 0, tau)
  c.clip()
  dot(c, 0, 0, 100, d.rim)
  const radius = { putter: 87, midrange: 84, fairway: 82, distance: 79 }[disc.type] || 84
  c.save()
  dot(c, 0, 0, radius, d.color)
  c.clip()
  if (underside) {
    if (d.stamp) stamp(c, disc, d)
  } else {
    c.rotate((tau * d.rotation) / 360)
    c.scale(d.scale, d.scale)
    paint(c, disc, d, rand)
    if (d.stencil === 'stars') {
      radial(c, 12, (i) => spark(c, 0, -67, i % 2 ? 3.5 : 8, white))
    } else if (d.stencil === 'flight') {
      stamp(c, disc, d)
    } else if (d.stencil === 'lightning') {
      poly(c, white, [-1, -60, 26, -60, 4, -12, 27, -12, -26, 60, -5, 1, -26, 1])
      c.lineWidth = 2
      c.strokeStyle = ink
      c.stroke()
    }
  }
  c.restore()
  ring(c, radius, 1.1, '#07112252')
  ring(c, radius - 2, 0.95, '#fffffea8')
  const rank = [
    'Common',
    'Uncommon',
    'Rare',
    'Epic',
    'Legendary',
    'Mythic',
    'Limited',
    'Secret',
  ].indexOf(disc.rarity)
  if (rank > 0) {
    const foil = rank > 3 ? '#ffdc49' : white
    ring(c, 88, 1.3, foil)
    radial(c, 3 + rank, () => spark(c, 0, -88, 3.9, foil))
  }
  surface(c, disc, d, rand)
  if (d.finish === 'jewel') {
    c.globalCompositeOperation = 'destination-out'
    dot(c, 0, 0, radius, '#00000036')
  }
  return canvas
}

// Limit encoded image retention. Slider previews draw straight to a canvas.
const thumbnails = new Map()
export function discImage(disc, size = 192, design = disc.design) {
  const key = JSON.stringify([disc.id, size, design])
  if (!thumbnails.has(key)) {
    if (thumbnails.size >= 96) thumbnails.delete(thumbnails.keys().next().value)
    thumbnails.set(key, discCanvas(disc, size, design).toDataURL())
  }
  return thumbnails.get(key)
}

// Side-on sample of the flight ribbon. Match the game palette and the same
// reduced-effects override, without running a second WebGL scene in the menu.
function ribbon(canvas, design, reduced) {
  const c = canvas.getContext('2d')
  const style = reduced ? 'wake' : design.trail
  const color =
    { wake: design.rim, fire: '#ff662b', ice: '#93eaff', stars: '#ffc033' }[style] || design.glow
  const width = canvas.width
  const height = canvas.height
  const length = width * (reduced ? 0.31 : 0.34 + design.length * 0.25)
  const start = width * 0.87
  const rand = seeded(style)
  c.clearRect(0, 0, width, height)
  c.save()
  c.translate(0, height / 2)
  c.lineCap = 'round'
  let prev = 0
  for (let i = 1; i <= 64; i++) {
    const t = i / 64
    const x = start - length * t
    const y = style === 'bolt' ? 12 * Math.sin(i * 1.86) : 0
    const hue = style === 'prism' ? 'hsl(' + t * 360 + ',95%,62%)' : color
    const weight = style === 'bolt' || style === 'sparks' ? 7 : 19
    for (let j = 0; j < 3; j++) {
      c.beginPath()
      c.moveTo(x + length / 64, prev)
      c.lineTo(x, y)
      c.lineWidth = weight * (1 - t) * [2, 1, 0.25][j] + 0.2
      c.globalAlpha = (1 - t) * [0.2, 0.7, 1][j] * (style === 'wake' ? 0.55 : 1)
      c.strokeStyle = j === 2 ? white : hue
      c.stroke()
    }
    prev = y
    if (['fire', 'ice', 'stars', 'sparks', 'comet'].includes(style)) {
      const dy = (rand() - 0.5) * height * 0.7 - (style === 'fire' ? 10 : 0)
      const r = (style === 'ice' ? 9 : 4) * rand() + 1
      const tint = i % 2 ? hue : white
      if (style === 'stars') spark(c, x, dy, r * 1.8, tint)
      else dot(c, x, dy, r, tint)
    } else if ((style === 'echo' || style === 'rings') && i % 9 === 0) {
      c.beginPath()
      c.ellipse(x, 0, style === 'echo' ? 32 : 10, style === 'echo' ? 6 : 17 + t * 24, 0, 0, tau)
      c.strokeStyle = hue
      c.lineWidth = 3
      c.stroke()
    }
  }
  c.globalAlpha = 1
  c.beginPath()
  c.ellipse(start, 0, width * 0.095, height * 0.11, -0.08, 0, tau)
  c.fillStyle = design.rim
  c.fill()
  c.strokeStyle = white
  c.lineWidth = 3
  c.stroke()
  c.restore()
}

const tabs = [
  ['face', 'Artwork', 'Palette'],
  ['finish', 'Plastic', 'Layers'],
  ['trail', 'Trail', 'Wind'],
  ['edit', 'Details', 'SlidersHorizontal'],
]
const palettes = {
  Sunset: ['#ff6a35', '#ffcf38', '#df4926', '#fc9869'],
  Lagoon: ['#29d7ce', '#085797', '#152656', '#82f7fe'],
  Aurora: ['#7659ee', '#ff5696', '#5e33b1', '#fface6'],
  Jungle: ['#23ad78', '#d3e944', '#006756', '#55f6b6'],
  Arctic: ['#f5f8f8', '#78b1fe', '#bed6ff', '#cce8fe'],
}

export function designer(ctx, { id, from } = {}) {
  const { save, icon } = ctx
  const disc = stats(save, save.inventory[id] ? id : save.equipped)
  const back = from === 'shop' ? 'shop' : 'bag'
  let draft = look(disc)
  let tab = 'face'
  let underside = false
  const price = ({ cash, gems }) =>
    [cash ? ctx.money(cash) : '', gems ? gems + (gems === 1 ? ' Gem' : ' Gems') : '']
      .filter(Boolean)
      .join(' + ')
  const label = (item) => (save.owned.includes(item.id) ? 'Owned' : price(item) || 'Free')

  ctx.screen(
    'Disc studio',
    `
    <div class="ds-studio">
      <section class="panel ds-view">
        <div class="ds-head">
          <div><h2>${disc.name}</h2><p>${disc.rarity} · Level ${disc.level}</p></div>
          <button class="btn light small" data-flip>${icon('FlipVertical2', 18)} Flip</button>
        </div>
        <div class="ds-surface"></div>
        <canvas class="ds-ribbon" width="610" height="86" aria-label="Trail sample"></canvas>
        <div class="ds-checkout">
          <p aria-live="polite" class="ds-summary"></p>
          <div class="ds-actions">
            <button class="btn light" data-reset title="Reset preview to factory colors">${icon('RotateCcw', 18)} Reset</button>
            <button class="btn gold" data-apply></button>
          </div>
        </div>
      </section>
      <section class="panel ds-options">
        <div class="tabs ds-tabs">
          ${tabs.map(([key, name, symbol]) => `<button data-tab="${key}">${icon(symbol, 18)}${name}</button>`).join('')}
        </div>
        <div class="ds-picker"></div>
        <p class="ds-note muted">${icon('Info', 18)} Unlocks work on every disc. Your design only changes how ${disc.name} looks.</p>
      </section>
    </div>`,
    back,
  )
  const studio = ctx.root.querySelector('.ds-studio')
  const el = (selector) => studio.querySelector(selector)

  function slider(key, name, min, max, step) {
    return `<label class="ds-slider">${name}
      <input type="range" min="${min}" max="${max}" step="${step}" data-field="${key}" value="${draft[key]}">
      <output></output>
    </label>`
  }

  function options() {
    studio.querySelectorAll('[data-tab]').forEach((btn) => {
      const active = btn.dataset.tab === tab
      btn.classList.toggle('active', active)
      btn.setAttribute('aria-pressed', String(active))
    })
    const stock = COSMETICS.filter((i) => i.key === tab)
    const tiles = stock
      .map(
        (i) => `
      <button class="ds-tile" data-choice="${i.value}">
        <span class="ds-art"></span>
        <strong>${i.name}</strong>
        <small>${label(i)}</small>
        <span class="ds-tick">${icon('Check', 16)}</span>
      </button>`,
      )
      .join('')
    el('.ds-picker').innerHTML =
      tab === 'edit'
        ? `
      <div class="ds-fields">
        <h3>Palettes</h3>
        <div class="ds-swatches">
          ${Object.entries(palettes)
            .map(
              ([name, colors]) => `
            <button data-palette="${name}"><span>${colors.map((color) => `<i style="background:${color}"></i>`).join('')}</span>${name}</button>
          `,
            )
            .join('')}
        </div>
        <div class="ds-swatches">
          ${[
            ['color', 'Base'],
            ['accent', 'Accent'],
            ['rim', 'Rim'],
            ['glow', 'Glow'],
          ]
            .map(
              ([key, name]) => `
            <label><input type="color" data-field="${key}" value="${draft[key]}">${name}</label>`,
            )
            .join('')}
        </div>
        <h3>Layers</h3>
        ${slider('rotation', 'Rotate', 0, 360, 1)}
        ${slider('scale', 'Scale', 0.65, 1.7, 0.05)}
        ${slider('intensity', 'Body glow', 0, 1, 0.05)}
        <label class="ds-stencil">Stencil
          <select data-field="stencil">
            ${[
              ['none', 'None'],
              ['stars', 'Starlight'],
              ['flight', 'Flight numbers'],
              ['lightning', 'Lightning'],
            ]
              .map(
                ([key, name]) =>
                  `<option value="${key}" ${draft.stencil === key ? 'selected' : ''}>${name}</option>`,
              )
              .join('')}
          </select>
        </label>
        <label class="ds-stamp"><input type="checkbox" data-field="stamp" ${draft.stamp ? 'checked' : ''}> Stamp flight numbers on the underside</label>
      </div>
    `
        : `
      <div class="ds-grid ${tab === 'trail' ? 'ds-trails' : ''}">${tiles}</div>
      ${tab === 'trail' ? slider('length', 'Length', 0.5, 2, 0.05) : ''}
      ${tab === 'trail' && save.settings.reduced ? '<p class="muted">Reduced effects replace every trail with a subtle wake during play.</p>' : ''}
      ${tab === 'finish' ? slider('intensity', 'Body glow', 0, 1, 0.05) : ''}
    `
    studio.querySelectorAll('[data-choice]').forEach((btn) => {
      const variant = { ...draft, [tab]: btn.dataset.choice }
      const canvas = tab === 'trail' ? document.createElement('canvas') : discCanvas(disc, 152, variant)
      if (tab === 'trail') {
        canvas.width = 330
        canvas.height = 86
        ribbon(canvas, variant, false)
      }
      btn.querySelector('.ds-art').append(canvas)
    })
    preview()
  }

  function preview() {
    el('[data-flip]').setAttribute('aria-pressed', String(underside))
    el('[data-flip]').title = underside ? 'Show face' : 'Show underside'
    const surface = el('.ds-surface')
    const canvas = discCanvas(disc, 592, draft, underside)
    canvas.style.filter =
      'drop-shadow(0 6px 1px #07182e77)' +
      (draft.intensity ? ` drop-shadow(0 0 ${draft.intensity * 36}px ${draft.glow})` : '')
    canvas.setAttribute('aria-label', disc.name + (underside ? ' underside' : ' face'))
    surface.replaceChildren(canvas)
    ribbon(el('.ds-ribbon'), draft, save.settings.reduced)
    studio.querySelectorAll('[data-choice]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.choice === draft[tab]))
    })
    studio.querySelectorAll('.ds-slider').forEach((slider) => {
      const key = slider.querySelector('input').dataset.field
      slider.querySelector('output').textContent =
        key === 'rotation' ? draft[key] + '°' : Math.round(draft[key] * 100) + '%'
    })
    const q = quote(save, draft)
    const payable = save.cash >= q.cash && save.gems >= q.gems
    el('.ds-summary').textContent = payable
      ? q.unlocks.map((i) => i.name).join(' + ')
      : 'You need ' +
        price({ cash: Math.max(0, q.cash - save.cash), gems: Math.max(0, q.gems - save.gems) }) +
        ' more'
    el('[data-apply]').disabled = !payable
    el('[data-apply]').textContent = q.unlocks.length ? 'Unlock · ' + price(q) : 'Apply design'
  }

  function checkout() {
    const selection = { ...draft }
    const q = quote(save, selection)
    const commit = () => {
      if (
        !applyDesign(
          save,
          disc.id,
          selection,
          q.unlocks.map((i) => i.id),
        )
      ) {
        ctx.toast('Design not saved. Check your balance and try again.')
        return
      }
      const persisted = ctx.commit()
      ctx.sound(q.unlocks.length ? 'coin' : 'xp')
      ctx.go(back)
      if (persisted !== false) ctx.toast('Design saved on ' + disc.name)
    }
    if (!q.unlocks.length) return commit()
    ctx.confirm(
      'Unlock design?',
      `
      <div class="stack">
        <p>Apply to ${disc.name} and unlock for your entire bag.</p>
        <div>${q.unlocks.map((i) => `<p>${i.name} · ${price(i)}</p>`).join('')}</div>
        <p>Balance after purchase · ${ctx.money(save.cash - q.cash)} and ${save.gems - q.gems} Gems</p>
        ${
          save.tutorial === 0 && save.cash >= 50 && save.cash - q.cash < 50
            ? '<p>You’ll need to earn more Dollars before you can buy the $50 tutorial egg.</p>'
            : ''
        }
      </div>`,
      commit,
      'Buy · ' + price(q),
    )
  }

  studio.addEventListener('click', (e) => {
    const btn = e.target.closest('button')
    if (!btn) return
    const data = btn.dataset
    if ('apply' in data) return checkout()
    if ('flip' in data) {
      underside = !underside
      return preview()
    }
    underside = false
    if ('reset' in data) draft = look(disc, {})
    if (data.tab) tab = data.tab
    if (data.palette) {
      const [color, accent, rim, glow] = palettes[data.palette]
      Object.assign(draft, { color, accent, rim, glow })
    }
    if (data.choice) {
      draft[tab] = data.choice
      if (tab === 'finish' && glows.includes(data.choice) && !draft.intensity) {
        draft.intensity = 0.5
        el('[data-field="intensity"]').value = '0.5'
      }
      return preview()
    }
    options()
  })

  studio.addEventListener('input', (e) => {
    const input = e.target
    const key = input.dataset.field
    if (!key) return
    draft[key] =
      input.type === 'range'
        ? input.valueAsNumber
        : input.type === 'checkbox'
          ? input.checked
          : input.value
    underside = key === 'stamp'
    preview()
  })
  options()
}
