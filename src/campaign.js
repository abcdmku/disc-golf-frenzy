import { CAMPAIGN, WORLDS, PRESETS, makeRound } from './courses.js'
import { unlocked, familiarity, recordKey, achievements } from './progress.js'
import { stats, skillLevels } from './discs.js'
import { discImage } from './cosmetics.js'
import { art, icon, landscape, money } from './graphics.js'

const nextCourse = (s) => CAMPAIGN.find((c) => !s.completed[c.id]) || CAMPAIGN.at(-1)
const cleared = (s, i) => CAMPAIGN.filter((c) => c.world === i && s.completed[c.id]).length
const weatherIcons = {
  clear: 'Sun',
  rain: 'CloudRain',
  overcast: 'Cloud',
  snow: 'Snowflake',
  breezy: 'Wind',
  blizzard: 'CloudSnow',
  hurricane: 'CloudLightning',
  tornado: 'Tornado',
}
const forecast = (round) =>
  [...new Set(round.holes.map((h) => h.weather.type))]
    .map((t) => `<span>${icon(weatherIcons[t], 19)} ${t}</span>`)
    .join(' ')
const arcadeLink = () =>
  `<button class="club-arcade bounce" data-nav="arcade">${art('rocket')}<span><strong>Frenzy Arcade</strong>Blast through hoops, chase distance and upgrade your cannon.</span>${icon('ChevronsRight', 28)}</button>`
function modes(save) {
  return `<div class="mode-switch" aria-label="Game mode">
  ${['realistic', 'frenzy'].map((mode, i) => `<button data-mode="${mode}" aria-pressed="${save.mode === mode}">${icon(i ? 'Zap' : 'Leaf')} ${i ? 'Power Golf' : 'Realistic'}</button>`).join('')}</div>`
}
const modeDescription = (mode) =>
  mode === 'realistic'
    ? 'Read the wind and shape each throw before release.'
    : 'Steer in flight, spend influence on boosts and brave extreme weather.'
function wireModes(ctx, refresh) {
  ctx.root.querySelectorAll('[data-mode]').forEach(
    (el) =>
      (el.onclick = () => {
        const mode = el.dataset.mode
        if (mode === ctx.save.mode) return
        ctx.changeMode(mode)
        refresh()
        if (mode === 'frenzy' && !ctx.save.seenFrenzy) {
          ctx.modal(
            'Power Golf',
            `<div class="stack"><p>Each throw gives you 100 influence. Hold left or right to steer in flight. Fly through a glowing gate to recharge.</p>
      <p>Use the on-screen powers or keys 1–4 for speed, glide, turn and wind change. Watch for storm warnings.</p>
      <button class="btn gold" data-close>Got it</button></div>`,
          )
          ctx.save.seenFrenzy = true
          ctx.commit()
        }
      }),
  )
}
const steps = [
  ['Your first egg', 'Spend $50 of your starting $100 on a Basic egg.', 'shop', 'Visit shop'],
  ['Pack your disc', 'Equip your new disc in the bag.', 'bag', 'Open bag'],
  [
    'Find the chains',
    'Drag to aim. Pull the disc down for power, then flick up for spin. Or tap Throw to use the meter.',
    'first',
    'Play a hole',
  ],
  ['Build strength', 'Try a three-rep drill to raise your launch speed.', 'training', 'Train'],
  ['Try the range', 'Pick a target distance and throw a practice shot.', 'practice', 'Practice'],
]
function lesson(s) {
  const step = steps[s.tutorial]
  if (!step) return ''
  const [title, description, action, label] = step
  return `<section class="lesson panel"><div class="lesson-num">${s.tutorial + 1}/5</div>
    <div><h3>${title}</h3><p>${description}</p></div>
    <button class="btn gold" data-action="${action}">${label}</button><button class="muted" data-action="skip">Skip tutorial</button>
  </section>`
}
export function hub(ctx) {
  const { save: s, root, go } = ctx
  const cp = s.round
  const next = nextCourse(s)
  const round = cp?.round || makeRound(next, 0, s.mode)
  const d = stats(s)
  const earned = achievements(s).filter((a) => a.completedAt && !a.claimedAt).length
  const level = skillLevels(s)
  const render = () => {
    const top = root.querySelector('.app-scroll').scrollTop
    hub(ctx)
    root.querySelector('.app-scroll').scrollTop = top
  }
  ctx.screen(
    'Clubhouse',
    `<section class="club stack">
    ${arcadeLink()}
    ${lesson(s)}
    <div class="club-grid">
      <div class="club-left stack">
        <article class="club-course panel">
          ${landscape(round.world)}
          <div class="club-over">
            <div class="row"><span class="tag">${cp ? 'Saved round' : s.completed[next.id] ? 'Finale' : 'Up next'}</span>
            <span>${WORLDS[round.world].name} · ${cp ? 'Hole ' + (cp.index + 1) + ' of ' + round.holes.length : 'Course ' + round.number}</span></div>
            <h2>${round.name}</h2>
            <div class="club-conditions">${forecast(round)}<span>${PRESETS[round.preset].name} · ${round.holes.length} holes · Par ${round.par}</span></div>
            <div class="row"><button class="btn gold" data-action="first">${icon('Play')}${cp ? (round.mode === 'frenzy' ? 'Resume Power Golf' : 'Resume Realistic') : 'Tee off'}</button>
            <button class="btn light" data-nav="worlds">${icon('Map')}Worlds & courses</button></div>
          </div>
        </article>
        <div class="panel club-mode">${modes(s)}<p>${modeDescription(s.mode)}</p></div>
      </div>
      <aside class="stack club-right">
        <button class="panel club-disc bounce" data-nav="bag">
          <img alt="" src="${discImage(d)}">
          <span><span class="muted">Equipped · Lv ${d.level}</span><strong class="display">${d.name}</strong>
          <span class="club-flight">${['Speed', 'Glide', 'Turn', 'Fade'].map((key) => `<span>${key}<b>${d[key.toLowerCase()]}</b></span>`).join('')}</span></span>
          ${icon('ChevronRight')}
        </button>
        <div class="club-links">
          ${[
            ['shop', 'egg', 'Shop', 'Eggs & cosmetics'],
            ['profile', 'Medal', 'Profile', earned ? earned + ' to claim' : 'Stats & awards'],
            ['training', 'Dumbbell', 'Training', 'Strength ' + level.strength],
            ['practice', 'Crosshair', 'Practice', 'Free throws'],
          ]
            .map(
              ([route, symbol, name, detail]) =>
                `<button class="panel bounce" data-nav="${route}">${symbol === 'egg' ? art(symbol) : icon(symbol, 32)}<h3>${name}</h3><span>${detail}</span></button>`,
            )
            .join('')}
        </div>
        <button class="panel club-event bounce" data-nav="challenges">${art('cup')}<span><h3>Challenges</h3>3 daily · 5 weekly</span>${icon('ChevronRight')}</button>
      </aside>
    </div>
  </section>`,
    'home',
  )
  wireModes(ctx, render)
  root.querySelectorAll('[data-action]').forEach(
    (el) =>
      (el.onclick = () => {
        const a = el.dataset.action
        if (a === 'first') return go('play', { round, resume: !!cp })
        if (a === 'skip') {
          s.tutorial = 99
          ctx.commit()
          return render()
        }
        go(a)
      }),
  )
}
export function worlds(ctx, data = {}) {
  const { save: s, root, go } = ctx
  const course = CAMPAIGN.find((c) => c.id === data.id) || nextCourse(s)
  const { world: w } = course
  const p = data.preset || 0
  const canPlay = unlocked(s, w)
  const round = makeRound(course, p, s.mode)
  const best = s.records[recordKey(round)]
  const knowledge = familiarity(s, course.id)
  const choices = CAMPAIGN.filter((c) => c.world === w)
  const refresh = (id = course.id, preset = p) => {
    const top = root.querySelector('.app-scroll').scrollTop
    worlds(ctx, { id, preset })
    root.querySelector('.app-scroll').scrollTop = top
  }
  const details = round.holes.map((h) => h.distance)
  const hazards = [...new Set(round.holes.flatMap((h) => h.hazards.map((a) => a.type)))]
  ctx.screen(
    'Worlds & courses',
    `<div class="tour stack">
    ${arcadeLink()}
    <nav class="world-options">${WORLDS.map(
      (world, i) => `
      <button class="bounce" data-world="${i}" aria-pressed="${i === w}">
        ${landscape(i)}
        <span class="world-count">${unlocked(s, i) ? cleared(s, i) + '/5' : icon('Lock', 15)}</span>
        <strong>${world.name}</strong>
      </button>`,
    ).join('')}</nav>
    <div class="tour-grid">
      <section class="panel stack">
        <div><span class="muted">World ${w + 1}</span><h2>${WORLDS[w].name}</h2><p>${WORLDS[w].description}</p></div>
        <div class="course-path">${choices
          .map((c) => {
            const record = s.records[recordKey({ id: c.id, preset: p, mode: s.mode })]
            return `<button data-course="${c.id}" aria-pressed="${c.id === course.id}">
          <span>${c.number}</span><b>${c.name}</b>${record ? '★'.repeat(record.stars) : s.completed[c.id] ? icon('CircleCheck') : icon(canPlay ? 'ChevronRight' : 'Lock', 18)}
          </button>`
          })
          .join('')}</div>
        <span class="muted">${canPlay ? (w === 4 ? 'Finish all five courses to complete the campaign.' : 'Finish all five courses on any preset to unlock ' + WORLDS[w + 1].name + '.') : 'Complete ' + WORLDS[w - 1].name + ' to unlock this world.'}</span>
      </section>
      <section class="panel stack tour-setup">
        <div class="row"><h2>${course.name}</h2>${modes(s)}</div>
        <div class="tour-presets">${PRESETS.map((v, i) => `<button aria-pressed="${p === i}" data-preset="${i}">${v.name}<b>${v.holes} holes</b>${v.multiplier}×</button>`).join('')}</div>
        <div class="tour-info stack">
          <div class="club-conditions">${forecast(round)}<span>Par ${round.par} · ~${PRESETS[p].minutes} min</span></div>
          <div>${ctx.distance(Math.min(...details))} to ${ctx.distance(Math.max(...details))} · ${['Trees', ...hazards].join(', ')} · Any eligible disc</div>
          <div>Best score · ${best ? best.strokes + ' strokes' : 'Unplayed'}<br>Familiarity · ${knowledge.name} (${knowledge.benefit * 100}% less release error)</div>
        </div>
        <div>★ Finish &nbsp; ★★ ${round.par + round.holes.length} or fewer &nbsp; ★★★ Par or better</div>
        <button class="btn gold" data-tee ${canPlay ? '' : 'disabled'}>${icon(canPlay ? 'Play' : 'Lock')}${canPlay ? 'Tee off · Earn ' + money(Math.round(course.reward * PRESETS[p].multiplier)) + '+' : 'World locked'}</button>
      </section>
    </div>
  </div>`,
  )
  wireModes(ctx, () => refresh())
  const nav = root.querySelector('.world-options')
  const current = nav.querySelector('[aria-pressed=true]')
  nav.scrollLeft = current.offsetLeft - nav.offsetLeft - (nav.clientWidth - current.clientWidth) / 2
  root
    .querySelectorAll('[data-world]')
    .forEach((el) => (el.onclick = () => refresh(CAMPAIGN[+el.dataset.world * 5].id)))
  root.querySelectorAll('[data-course]').forEach((el) => (el.onclick = () => refresh(el.dataset.course)))
  root
    .querySelectorAll('[data-preset]')
    .forEach((el) => (el.onclick = () => refresh(course.id, +el.dataset.preset)))
  root.querySelector('[data-tee]').onclick = () => go('play', { round })
}
