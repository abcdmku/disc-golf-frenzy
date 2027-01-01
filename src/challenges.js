import { WORLDS, PRESETS, challenges, makeRound } from './courses.js'
import { challengeBonus, recordKey } from './progress.js'
import { prizeBands } from './tournament.js'
import { art, landscape } from './graphics.js'

// A pocket course guide, projected from the same positions the player will throw through.
// Trees and markers are intentionally enlarged so they stay readable at phone sizes.
const palette = [
  ['#47985d', '#85c947', '#a7db54', '#236543', '#388443', '#86c638'],
  ['#1a695a', '#44976a', '#56aa68', '#0c453f', '#197650', '#63b750'],
  ['#b3513b', '#e99859', '#f4ad67', '#804235', '#53743d', '#9db044'],
  ['#6e9fc6', '#b8daed', '#d1eafa', '#366397', '#38878b', '#f1ffff'],
  ['#455586', '#547f98', '#6595a7', '#24396b', '#266579', '#6bbeb0'],
]
const hazardColors = {
  water: ['#1684bc', '#4ad1f0'],
  ravine: ['#472345', '#823c37'],
  sand: ['#f3b860', '#ffe7a4'],
  ice: ['#6fbcf3', '#9be9ff'],
}

function map(hole) {
  const [rough, green, stripe, shade, branch, crown] = palette[hole.world]
  const { tee, basket } = hole
  const dx = basket.x - tee.x
  const dz = basket.z - tee.z
  const length = Math.hypot(dx, dz)
  const project = ({ x, z }) => [
    Math.round(54 + (412 * ((z - tee.z) * dz + (x - tee.x) * dx)) / length ** 2),
    Math.round(60 + (98 * ((x - tee.x) * dz - (z - tee.z) * dx)) / length / hole.width),
  ]
  const spot = (point) => `translate(${project(point)})`
  const hazards = hole.hazards
    .map((item) => {
      const [edge, fill] = hazardColors[item.type]
      return `<g transform="${spot(item)} scale(${Math.max(3, (item.r * 412) / length)} ${Math.max(3, (item.r * 98) / hole.width)})">
      <circle r="1" fill="${edge}"/><circle r=".86" cy=".05" fill="${fill}"/>
      <path d="M-.46 -.02h.5m-.16 .26h.44" fill="none" stroke="#ffffff80" stroke-width=".09" stroke-linecap="round"/>
    </g>`
    })
    .join('')
  const trees = hole.trees
    .map((tree) => {
      const [x, y] = project(tree)
      if (x < -14 || x > 534 || y < -16 || y > 136) return ''
      return `<use href="#ch-tree" transform="translate(${x} ${y}) scale(${Math.min(1.5, 0.65 + tree.r)})"/>`
    })
    .join('')
  const wind = hole.weather.wind
  const windDegrees = (Math.atan2(wind.x, wind.z) * 180) / Math.PI
  const windLine =
    Math.abs(wind.x) > Math.abs(wind.z)
      ? wind.x > 0
        ? 'Left to right crosswind'
        : 'Right to left crosswind'
      : wind.z > 0
        ? 'Tailwind'
        : 'Headwind'
  return `<svg class="ch-map" viewBox="0 0 520 120" role="img" aria-label="Map with ${hole.trees.length} trees. Tee on the left and basket on the right. ${windLine}.">
    <defs>
      <pattern id="ch-mow" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
        <path fill="${green}" d="M0 0h56v56H0z"/><path fill="${stripe}" d="M0 0h28v56H0z"/>
      </pattern>
      <g id="ch-tree">
        <ellipse rx="6" ry="4" cx="3" cy="2" fill="${shade}" opacity=".56"/>
        <path d="M0-9 7 3 0 6-7 3Z" fill="${shade}"/>
        <path d="M0-10 6 1 0 4-6 1Z" fill="${branch}"/>
        <path d="M0-10V4L-6 1Z" fill="${crown}"/>
        <path d="M0-12 4-4 0-2-4-4Z" fill="${shade}"/>
        <path d="M0-13 4-5 0-3-4-5Z" fill="${branch}"/>
        <path d="M0-13V-3L-4-5Z" fill="${crown}"/>
      </g>
    </defs>
    <path fill="${rough}" d="M0 0h520v120H0z"/>
    <rect x="5" y="11" width="510" height="98" rx="49" fill="url(#ch-mow)" stroke="#ffffff50" stroke-width="2"/>
    <circle cx="466" cy="60" r="36" fill="#ffffff29" stroke="#ffffff8c"/>
    ${hazards}
    ${trees}
    <path d="M54 60H466" stroke="#123b4e" opacity=".5" stroke-width="3" stroke-dasharray="5 5"/>
    <path d="M54 59H466" stroke="white" stroke-width="2" stroke-dasharray="5 5"/>
    ${hole.gate ? `<circle transform="${spot(hole.gate)}" r="9" stroke="#fef453" stroke-width="5" fill="none"/>` : ''}
    <circle cx="54" cy="60" r="10" fill="#0a2946" stroke="white" stroke-width="3"/>
    <path d="M51 55l8 5-8 5z" fill="white"/>
    <ellipse cx="466" cy="60" rx="10" ry="5" fill="#0a2946" stroke="white" stroke-width="2"/>
    <path d="M466 60V24" stroke="#0a2946" stroke-width="5"/>
    <path d="M466 60V24" stroke="white" stroke-width="2"/>
    <path d="M466 24l25 8-25 8z" fill="#ff523f" stroke="white" stroke-width="2" stroke-linejoin="round"/>
    <g transform="translate(24 24) rotate(${windDegrees})">
      <title>${windLine}</title>
      <circle r="17" fill="#0a2946" stroke="white" stroke-width="2"/>
      <path d="M11 0-9-8-5 0-9 8Z" fill="white"/>
    </g>
  </svg>`
}

const weatherIcons = {
  clear: 'Sun',
  breezy: 'Wind',
  overcast: 'Cloud',
  rain: 'CloudRain',
  snow: 'Snowflake',
  blizzard: 'CloudSnow',
  tornado: 'Tornado',
  hurricane: 'Waves',
}
const cap = (str) => str[0].toUpperCase() + str.slice(1)
const two = (value) => String(value).padStart(2, '0')
const relative = (value) => (value === 0 ? 'E' : value > 0 ? '+' + value : String(Number(value)))
const date = (time) => new Date(time).toISOString().slice(0, 10)
const formatDate = (time) =>
  new Date(time).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })

function countdown(ms) {
  const seconds = Math.ceil(ms / 1000)
  const days = Math.floor(seconds / 86400)
  const clock = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
  return (days ? days + 'd ' : '') + clock.map(two).join(':')
}

function prize(ctx, { cash, gems }) {
  return `<span class="ch-prize">${ctx.money(cash)}
    <span aria-label="${gems} gems">${art('gem')} ${gems}</span></span>`
}

function courseList(ctx, list, index, kind) {
  const { save, icon } = ctx
  const done = list.filter((def) => save.challenges[def.id]).length
  const buttons = list
    .map((def, i) => {
      const world = WORLDS[def.world]
      const complete = !!save.challenges[def.id]
      return `<button class="ch-course" style="--ch-color:${world.color}" data-ch="course-${i}" aria-pressed="${index === i}">
      <span class="ch-thumbnail">
        ${landscape(def.world)}
        <span class="ch-bib">${complete ? icon('Check', 17) : two(i + 1)}</span>
      </span>
      <span>
        <span class="ch-label">${def.finale ? 'Championship finale' : world.name}</span>
        <strong>${def.name}</strong>
        ${def.finale ? `<span class="ch-label">${world.name}</span>` : ''}
        ${complete ? '<span class="sr-only">Completed</span>' : ''}
      </span>${icon('ChevronRight', 20)}
    </button>`
    })
    .join('')
  return `<aside class="panel ch-rotation">
    <div class="tabs ch-period" role="group" aria-label="Rotation">
      ${['daily', 'weekly'].map((k) => `<button data-ch="kind-${k}" aria-pressed="${k === kind}" class="${k === kind ? 'active' : ''}">${cap(k)}</button>`).join('')}
    </div>
    <div class="ch-reset">
      <span>${icon('Timer', 20)} Resets in <time data-clock>${countdown(list[0].endsAt - Date.now())}</time></span>
      <small>${formatDate(list[0].startsAt)} – ${formatDate(list[0].endsAt)} · 00:00 UTC</small>
    </div>
    <div class="ch-list" role="group" aria-label="${cap(kind)} courses">${buttons}</div>
    <div class="ch-goal">
      <span>${icon('Gift', 20)} ${done === list.length ? 'Set claimed' : 'Finish the set'} · ${done}/${list.length}</span>
      ${prize(ctx, challengeBonus[kind])}
    </div>
    <div class="bar"><i style="width:${(100 * done) / list.length}%"></i></div>
    <p class="muted">Play any world here. Clear campaign courses to unlock worlds and their shops.</p>
  </aside>`
}

function guide(ctx, round, selected) {
  const { distance, icon } = ctx
  const hole = round.holes[selected]
  const { wind, type } = hole.weather
  const hazards = [...new Set(hole.hazards.map((h) => cap(h.type)))]
  const extremes = new Set(['blizzard', 'hurricane', 'tornado'])
  const storms = [...new Set(round.holes.map((h) => h.weather.type).filter((t) => extremes.has(t)))]
  const buttons = round.holes
    .map(
      (h, i) =>
        `<button data-ch="hole-${i}" aria-pressed="${selected === i}" aria-label="Preview hole ${i + 1}, par ${h.par}, ${h.weather.type}">
      ${i + 1}${extremes.has(h.weather.type) ? '<span class="ch-storm">!</span>' : ''}
    </button>`,
    )
    .join('')
  return `<div class="ch-guide">
    <div class="ch-holes" role="group" aria-label="Hole previews">
      <span class="ch-label">Hole</span>${buttons}
    </div>
    ${map(hole)}
    <div class="ch-terrain" aria-live="polite">
      <span>Par ${hole.par} · ${distance(hole.distance)}</span>
      <span>${icon(weatherIcons[type], 19)} ${cap(type)} · ${Math.hypot(wind.x, wind.z).toFixed(1)} m/s</span>
      <span>${hazards.join(' & ') || 'Clear lane'}${hole.gate ? ' · Gate' : ''}</span>
    </div>
    ${storms.length ? `<p class="ch-warning">${icon('TriangleAlert', 17)} Storm forecast · ${storms.map(cap).join(', ')}</p>` : ''}
  </div>`
}

function rewards(ctx, round) {
  const { icon, save, money } = ctx
  const record = save.records[recordKey(round)]
  const claim = save.challenges[round.id]
  const base = round.reward * PRESETS[round.preset].multiplier
  const marker = (done, fallback) =>
    done ? `${icon('CircleCheck', 19)}<span class="sr-only">Claimed</span>` : icon(fallback, 19)
  return `<div class="ch-payout">
    <div><span>${icon('Repeat2', 19)} Every round</span>
      <strong>${money(Math.round(base))}–${money(Math.round(base * 1.2))}</strong>
    </div>
    <div class="${claim ? 'ch-claimed' : ''}"><span>${marker(claim, 'Flag')} First finish</span>${prize(ctx, round.bonus)}</div>
    <div class="${claim?.objective ? 'ch-claimed' : ''}"><span>${marker(claim?.objective, 'Crosshair')} ${round.objective}</span>
      <strong>${money(challengeBonus[round.kind].objective)}</strong>
    </div>
  </div>
  <p class="muted">Earn each bonus once per rotation across all modes and presets. Finish before reset. Starter discs qualify.</p>
  ${record ? `<p class="ch-pb">${icon('Medal', 18)} Personal best · ${Number(record.strokes)} strokes (${relative(record.delta)})</p>` : ''}`
}

function tournament(ctx, round) {
  const { icon, save } = ctx
  const best = save.records[recordKey(round)]
  const bands = prizeBands(round.kind)
    .map(
      (band) => `
    <div class="ch-goal"><span>${band.from === band.to ? '#1' : '#' + band.from + '–' + band.to}</span>${prize(ctx, band)}</div>
  `,
    )
    .join('')
  const rows = PRESETS.map((preset, i) => {
    const record = save.records[recordKey({ ...round, preset: i })]
    return `<tr class="${round.preset === i ? 'ch-picked' : ''}">
      <th scope="row">${preset.name}</th><td>${preset.holes}</td>
      <td>${record ? Number(record.strokes) : '—'}</td>
      <td>${record ? relative(record.delta) : '—'}</td>
    </tr>`
  }).join('')
  const archive = Object.values(save.records)
    .filter(
      (r) =>
        r.kind === round.kind &&
        r.time < round.startsAt &&
        r.mode === round.mode &&
        r.preset === round.preset,
    )
    .sort((a, b) => b.time - a.time)
    .slice(0, 10)
    .map((r) => {
      const past = challenges(r.time)[r.kind].find((def) => def.id === r.id)
      return `<div class="ch-goal"><span>${date(r.time)} · ${past?.name || 'Past course'}</span>
        <strong>${Number(r.strokes)} (${relative(r.delta)})</strong></div>`
    })
    .join('')
  return `<div class="ch-board">
    <p class="ch-offline">${icon('CloudOff', 24)}
      <span><b>Local play · Unranked</b><br>Earn course bonuses here. Global rankings and placement prizes require a tournament server and are unavailable in this edition.</span>
    </p>
    <h3>${round.mode === 'frenzy' ? 'Power Golf' : 'Realistic'} · Personal bests</h3>
    <table>
      <thead><tr><th>Bracket</th><th>Holes</th><th>Shots</th><th>+/−</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="muted">${
      best
        ? `Best on ${date(best.time)} · Par ${Number(best.par)} · ${Number(best.penalties)} penalties · ${Number(best.birdies)} birdies · ${Number(best.eagles)} eagles`
        : 'Finish all holes to record your first score in this bracket.'
    }</p>
    <details>
      <summary>Ranked rules &amp; prize preview</summary>
      <p>Lowest score relative to par wins. Ties go to fewer strokes, fewer penalties, more birdies and eagles combined, then earlier finish.</p>
      <p>Example with 400 entrants. At least eight players are required. The top quarter, up to 100, qualify. Only the highest prize per course pays across all brackets after validation.</p>
      ${bands}
    </details>
    <details>
      <summary>Previous ${round.kind} bests · ${PRESETS[round.preset].name}</summary>
      ${archive || '<p>No past rotations recorded for this bracket.</p>'}
    </details>
  </div>`
}

function preview(ctx, round, board, hole) {
  const { icon, save } = ctx
  const { mode, preset, holes } = round
  const options = PRESETS.map(
    (p, i) => `
    <button data-ch="preset-${i}" aria-pressed="${preset === i}">
      <b>${p.name}</b><span>${p.holes} holes · ${p.multiplier}×</span>
    </button>`,
  ).join('')
  return `<article class="panel ch-preview">
    <div class="ch-split">
      <div class="tabs" role="group" aria-label="Challenge view">
        <button data-ch="view-course" class="${!board ? 'active' : ''}" aria-pressed="${!board}">${icon('Map', 18)} Course</button>
        <button data-ch="view-board" class="${board ? 'active' : ''}" aria-pressed="${board}">${icon('Trophy', 18)} Tournament</button>
      </div>
      <span class="ch-label">Seed ${round.seed}</span>
    </div>
    <div class="ch-split">
      <div><h2>${round.name}</h2>
        <p class="muted">${WORLDS[round.world].name} · Par ${round.par} · ~${PRESETS[preset].minutes} min</p>
      </div>
      <div class="ch-modes" role="group" aria-label="Mode">
        ${['realistic', 'frenzy']
          .map(
            (m) => `
          <button data-ch="mode-${m}" aria-pressed="${mode === m}">${icon(m === 'realistic' ? 'Disc' : 'Zap', 17)}${m === 'frenzy' ? 'Power Golf' : 'Realistic'}</button>
        `,
          )
          .join('')}
      </div>
    </div>
    <div class="ch-presets" role="group" aria-label="Difficulty">${options}</div>
    ${board ? tournament(ctx, round) : guide(ctx, round, hole) + rewards(ctx, round)}
    ${
      round.startsAt < (save.stats[round.kind + 'Start'] ?? 0)
        ? '<p class="ch-warning">A later rotation was played on this save. Only ordinary round pay is available.</p>'
        : ''
    }
    <button data-ch="play" class="btn gold">${icon('Play', 21)}
      ${board ? 'Play unranked' : 'Play challenge'} · ${holes.length} holes
    </button>
  </article>`
}

export function challengesScreen(ctx, data = {}) {
  let kind = data.kind === 'weekly' ? 'weekly' : 'daily'
  let list = challenges()[kind]
  let index = Number.isInteger(data.index) && list[data.index] ? data.index : 0
  let preset =
    Number.isInteger(data.preset) && PRESETS[data.preset] ? data.preset : list[index].finale ? 3 : 0
  let mode = ['realistic', 'frenzy'].includes(data.mode) ? data.mode : ctx.save.mode
  let hole =
    Number.isInteger(data.hole) && data.hole >= 0 && data.hole < PRESETS[preset].holes ? data.hole : 0
  let board = !!data.tournament
  let round

  ctx.screen('Challenges', '<div class="dg-challenges"></div>', data.back ?? 'hub')
  const root = ctx.root.querySelector('.dg-challenges')

  function render(focus) {
    // Preserve the selected bracket on a return trip from settings or the wallet.
    Object.assign(data, { kind, index, preset, mode, hole, tournament: board })
    round = makeRound(list[index], preset, mode)
    root.innerHTML = courseList(ctx, list, index, kind) + preview(ctx, round, board, hole)
    if (focus) root.querySelector(`[data-ch="${focus}"]`)?.focus({ preventScroll: true })
  }

  // Never let a backgrounded tab launch the previous rotation after midnight.
  function refresh() {
    const now = Date.now()
    if (now >= round.startsAt && now < round.endsAt) {
      root.querySelector('[data-clock]').textContent = countdown(round.endsAt - now)
      return false
    }
    list = challenges(now)[kind]
    hole = 0
    render()
    ctx.toast(`${cap(kind)} challenges refreshed`)
    return true
  }

  root.addEventListener('click', (event) => {
    const key = event.target.closest('[data-ch]')?.dataset.ch
    if (!key || refresh()) return
    const [action, value] = key.split('-')
    if (action === 'play') {
      ctx.go('play', { round })
      return
    }
    if (action === 'kind' && kind !== value) {
      kind = value
      list = challenges()[kind]
      index = 0
    }
    if (action === 'course' && index !== Number(value)) {
      index = Number(value)
      if (list[index].finale) preset = 3
    }
    if (action === 'view') board = value === 'board'
    if (action === 'mode') mode = value
    if (action === 'preset') preset = Number(value)
    if (action === 'course' || action === 'kind' || action === 'preset') hole = 0
    if (action === 'hole') hole = Number(value)
    render(key)
    const detail = root.querySelector('.ch-preview')
    if (action === 'course' && detail.offsetTop > root.querySelector('.ch-rotation').offsetTop) {
      detail.scrollIntoView({ block: 'start' })
    }
  })
  render()
  const timer = setInterval(refresh, 1000)
  return () => clearInterval(timer)
}
