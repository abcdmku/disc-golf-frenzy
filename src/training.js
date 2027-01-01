import { WORLDS, practiceHole } from './courses.js'
import { CATALOG, SKILLS, skillLevels, skillProgress, stats, train, equip, statGuide } from './discs.js'
import { createFlight, DT, speedLimit, stepFlight } from './physics.js'
import { transact } from './save.js'
import { discImage } from './cosmetics.js'
import { landscape } from './graphics.js'

const skillIcons = {
  strength: 'Dumbbell',
  accuracy: 'Crosshair',
  timing: 'Timer',
  backhand: 'CornerUpLeft',
  forehand: 'CornerUpRight',
  putting: 'Flag',
  approach: 'Goal',
  wind: 'Wind',
  control: 'Gauge',
}
const gearPrice = 150
const targets = [64, 79, 48]
const tolerance = 7

function skillsPanel({ save, icon }) {
  const limit = speedLimit(skillLevels(save))
  const hint =
    limit === 14
      ? 'All speed classes mastered'
      : `Speed ${limit + 1} at Strength Lv. ${(limit - 7) * 6 + 1}`
  return `
    <div class="tr-between">
      <h2>Player skills</h2>
      <span class="tag">Max level 50</span>
    </div>
    <p class="tr-speed">${icon('Gauge', 20)} <b>Ideal speed ≤ ${limit}</b> ${hint}</p>
    ${Object.entries(SKILLS)
      .map(([key, skill]) => {
        const { level, xp, next } = skillProgress(save, key)
        return `
        <div class="tr-skill">
          ${icon(skillIcons[key], 23)}
          <b>${skill.name} <span>Lv. ${level}</span></b>
          <span class="tr-xp">${level === 50 ? 'MAX' : `${xp} / ${next} XP`}</span>
          <div class="bar"><i style="width:${level === 50 ? 100 : (xp / next) * 100}%"></i></div>
          <small class="muted">${skill.text}</small>
        </div>`
      })
      .join('')}`
}

export function training(ctx) {
  const { root, save, icon } = ctx
  const results = (save.training ??= { sessions: 0, best: 0 })
  const gear = save.trainingGear
  const reduced = save.settings.reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ctx.screen(
    'Training',
    `
    <div class="tr-layout">
      <div class="stack">
        <section class="panel stack tr-drill">
          <div class="tr-between">
            <h2>Strength drill</h2>
            <span class="tag">${icon('Trophy', 16)} <span id="tr-best">Best ${results.best}/100</span></span>
          </div>
          <div class="tabs">
            <button class="active" aria-pressed="true">Power pull</button>
            <button aria-pressed="false">Moving target</button>
          </div>
          <p>Start the pull, then stop the disc inside the striped zone. Finish three reps to gain Strength XP.</p>
          <div class="tr-meter">
            <div class="tr-between">
              <span id="tr-rep">Rep 1 of 3</span>
              <span id="tr-aim"></span>
            </div>
            <div class="tr-rig" aria-hidden="true">
              <div class="tr-cord"></div>
              <div class="tr-target"></div>
              <img class="tr-grip" src="${discImage(stats(save))}" alt="" draggable="false">
            </div>
            <div class="tr-feedback" role="status">Ready to pull</div>
          </div>
          <div class="tr-marks">${targets
            .map(
              (_, i) => `
            <div>Rep ${i + 1}<strong>–</strong></div>`,
            )
            .join('')}</div>
          <button class="btn gold tr-action" aria-keyshortcuts="Space"></button>
          <p class="muted tr-hint">Tap or press Space to start and stop.</p>
        </section>
        <section class="panel tr-between">
          <div><h3>Resistance bands</h3><p>+10% Strength XP per set</p></div>
          ${
            gear
              ? `<span class="tag">${icon('Check', 18)} Equipped</span>`
              : `<button class="btn small light" id="tr-buy" ${save.cash < gearPrice ? 'disabled' : ''}>Buy · ${ctx.money(gearPrice)}</button>`
          }
        </section>
        <button id="tr-practice" class="btn ${save.tutorial === 4 ? 'gold' : 'dark'}">
          Practice range ${icon('ArrowRight', 20)}
        </button>
      </div>
      <section class="panel tr-skills">${skillsPanel(ctx)}</section>
    </div>`,
  )

  const find = (selector) => root.querySelector(selector)
  const button = find('.tr-action')
  const meter = find('.tr-meter')
  const feedback = find('.tr-feedback')
  const aim = find('#tr-aim')
  const types = [...root.querySelectorAll('.tr-drill .tabs button')]
  const marks = [...root.querySelectorAll('.tr-marks strong')]
  const gearButton = find('#tr-buy')
  const rangeButton = find('#tr-practice')
  const reps = []
  let moving = false
  let frame, start, position, goal
  const actionLabel = (label) => {
    button.innerHTML = `${icon('Dumbbell', 22)} ${label}`
  }

  function paint(elapsed) {
    const progress = elapsed / ((1650 - reps.length * 120) * (reduced ? 1.5 : 1))
    position = 100 * (1 - Math.abs((progress % 2) - 1))
    goal = targets[reps.length] + (moving ? 10 * Math.sin(progress * Math.PI * 2) : 0)
    meter.style.setProperty('--pull', position + '%')
    meter.style.setProperty('--goal', goal + '%')
    meter.classList.toggle('tr-on-target', Math.abs(goal - position) <= tolerance)
    aim.textContent = `${Math.round(position)}% · Target ${Math.round(goal)}%`
  }

  function animate() {
    paint(performance.now() - start)
    frame = requestAnimationFrame(animate)
  }

  function reset() {
    reps.length = 0
    marks.forEach((mark) => {
      mark.textContent = '–'
    })
    find('#tr-rep').textContent = 'Rep 1 of 3'
    feedback.textContent = moving ? 'Watch the target shift' : 'Ready to pull'
    actionLabel('Start pull')
    paint(0)
  }

  function finish() {
    const score = Math.round(reps.reduce((sum, n) => sum + n, 0) / reps.length)
    find('#tr-rep').textContent = 'Set complete'
    actionLabel('Train again')
    if (!score) {
      feedback.textContent = 'Pull closer to the target for XP'
      return
    }
    const before = skillLevels(save).strength
    const xp = train(save, score / 100)
    const level = skillLevels(save).strength
    results.sessions++
    results.best = Math.max(results.best, score)
    if (save.tutorial === 3) save.tutorial = 4
    ctx.commit()
    ctx.sound(level > before || score === 100 ? 'win' : 'xp')
    find('#tr-best').textContent = `Best ${results.best}/100`
    feedback.textContent = `${score}/100 · ${xp ? '+' + xp + ' Strength XP' : 'Max strength'}`
    if (level > before) ctx.toast(`Strength reached level ${level}!`)
    find('.tr-skills').innerHTML = skillsPanel(ctx)
    if (save.tutorial === 4) {
      rangeButton.classList.replace('dark', 'gold')
      rangeButton.innerHTML = `Next · Practice range ${icon('ArrowRight', 20)}`
    }
  }

  function pull() {
    if (start === undefined) {
      if (reps.length === targets.length) reset()
      start = performance.now()
      types.forEach((b) => {
        b.disabled = true
      })
      if (gearButton) gearButton.disabled = true
      actionLabel('Stop')
      find('#tr-rep').textContent = `Rep ${reps.length + 1} of 3`
      feedback.textContent = 'Stop in the striped zone'
      animate()
      return
    }
    cancelAnimationFrame(frame)
    // Score the same position the player saw in the last painted frame.
    start = undefined
    const miss = Math.max(0, Math.abs(position - goal) - tolerance)
    const score = Math.max(0, Math.round(100 - 3 * miss))
    marks[reps.length].textContent = score
    reps.push(score)
    feedback.textContent =
      score === 100 ? 'Perfect!' : position < goal ? 'Short of target' : 'Past target'
    ctx.sound(score === 100 ? 'xp' : 'throw')
    if (reps.length < targets.length) actionLabel(`Start rep ${reps.length + 1}`)
    else {
      types.forEach((b) => {
        b.disabled = false
      })
      if (gearButton) gearButton.disabled = save.cash < gearPrice
      finish()
    }
  }

  function shortcut(event) {
    if (
      event.code !== 'Space' ||
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return
    if (event.target !== document.body && event.target !== button) return
    event.preventDefault()
    if (!event.repeat) pull()
  }
  types.forEach((tab, i) => {
    tab.onclick = () => {
      moving = i === 1
      types.forEach((b) => {
        b.setAttribute('aria-pressed', String(b === tab))
        b.classList.toggle('active', b === tab)
      })
      reset()
      button.focus({ preventScroll: true })
    }
  })
  if (gearButton) {
    gearButton.onclick = () =>
      ctx.confirm(
        'Buy resistance bands?',
        `<p>Spend ${ctx.money(gearPrice)} for 10% extra Strength XP from every drill. You’ll have ${ctx.money(save.cash - gearPrice)} left.</p>`,
        () => {
          if (
            save.trainingGear ||
            !transact(save, { id: 'gear:bands', reason: 'Resistance bands', cash: -gearPrice })
          )
            return
          save.trainingGear = true
          ctx.commit()
          ctx.sound('coin')
          ctx.go('training')
        },
        `Buy · ${ctx.money(gearPrice)}`,
      )
  }
  button.onclick = pull
  rangeButton.onclick = () => ctx.go('practice')
  reset()
  document.addEventListener('keydown', shortcut)
  return () => {
    cancelAnimationFrame(frame)
    document.removeEventListener('keydown', shortcut)
  }
}

const fairWeather = ['clear', 'breezy', 'overcast', 'rain', 'snow']
const storms = ['tornado', 'hurricane', 'blizzard']
const title = (word) => word.charAt(0).toUpperCase() + word.slice(1)
const lineColors = ['#ffdc3d', '#fff']

// Compare both discs with the same release, wind and skill levels. These
// disposable flights stop at first contact and never send progression events.
function sample(hole, mode, disc, skills) {
  const flight = createFlight({ hole, mode, disc, skills, angle: 10, type: 'backhand', power: 1 })
  const points = [hole.tee]
  for (let i = 0; i < 25 / DT; i++) {
    stepFlight(flight)
    const end = flight.done || flight.contacted || flight.landed
    if (end || i % 10 === 0) points.push({ ...flight.pos })
    if (end) break
  }
  const { x, z } = points.at(-1)
  return { points, distance: Math.hypot(x, z) }
}

function diagram(hole, flights) {
  const points = flights.flatMap((f) => f.points)
  // Uniform scale keeps left/right misses in proportion to forward travel.
  const scale = Math.min(
    424 / Math.max(hole.distance, ...points.map((p) => p.z)),
    72 / Math.max(1, ...points.map((p) => Math.abs(p.x))),
  )
  const px = (z) => +(26 + z * scale).toFixed(1)
  const py = (x) => +(92 + x * scale).toFixed(1)
  const paths = flights.map(({ points }, i) => {
    const end = points.at(-1)
    const path = points.map((p) => px(p.z) + ',' + py(p.x)).join(' ')
    return `<g stroke="${lineColors[i]}" stroke-width="3.5" stroke-linecap="round" fill="none">
      <polyline points="${path}" ${i ? 'stroke-dasharray="6 7"' : ''}/>
      <circle cx="${px(end.z)}" cy="${py(end.x)}" r="4" fill="var(--ink)"/>
    </g>`
  })
  return `<svg class="tr-map" viewBox="0 0 480 184" aria-hidden="true">
    <defs>
      <pattern id="tr-turf" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(22)">
        <rect width="20" height="40" fill="#fff" opacity=".04"/>
      </pattern>
    </defs>
    <rect width="480" height="184" fill="url(#tr-turf)"/>
    <g fill="none" stroke="#ffffff40" stroke-width="1.4">
      <path d="M0 92H480M26 0V184" stroke-dasharray="4 5"/>
      ${[1, 2, 3].map((i) => `<path d="M${26 + 106 * i} 0v184" stroke-dasharray="4 5"/>`).join('')}
    </g>
    <g transform="translate(${px(hole.distance)} 92)">
      <circle r="26" fill="#fff2" stroke="#fff8"/>
      <circle r="15" fill="#fff3" stroke="#fffa"/>
      <circle r="5" fill="white"/>
      <path d="M0 0V-38" stroke="#0d2f49" stroke-width="4"/>
      <path d="M0-38l18 7-18 7Z" fill="#ff6347" stroke="#0d2f49" stroke-width="1.6"/>
    </g>
    ${paths.join('')}
    <rect x="11" y="85" width="16" height="14" rx="2" stroke="#fff" fill="#123f57" stroke-width="2"/>
  </svg>`
}

function comparison(disc, i, distance) {
  return `
    <div class="tr-disc">
      <img width="56" height="56" src="${discImage(disc)}" alt="">
      <div>
        <b>${disc.name}</b>
        <div class="muted">Lv. ${disc.level} · ${title(disc.type)}</div>
      </div>
      <span class="tr-length" style="--line:${lineColors[i]}">${distance}</span>
    </div>
    <div class="tr-stats">
      ${Object.entries(statGuide)
        .map(([key, guide]) => `<div title="${guide.text}">${title(key)} <b>${disc[key]}</b></div>`)
        .join('')}
    </div>`
}

export function practice(ctx) {
  const { root, save, icon } = ctx
  const feet = save.settings.units === 'ft'
  const units = feet ? 'ft' : 'm'
  const unit = feet ? 0.3048 : 1
  const bounds = `min="${Math.ceil(3 / unit)}" max="${Math.floor(360 / unit)}" step="1"`
  const previous = save.practice ?? { world: 0, distance: 61, weather: 'clear' }
  const skills = skillLevels(save)
  const modes = ['realistic', 'frenzy']
  let mode = save.mode
  let hole
  ctx.screen(
    'Practice range',
    `
    <div class="tr-layout tr-range">
      <section class="panel stack">
        <div class="tr-between"><h2>Free flight</h2><span class="tag">${icon('Infinity', 17)} Unlimited throws</span></div>
        <div class="tabs">${modes.map((m) => `<button>${m === 'frenzy' ? 'Power Golf' : 'Realistic'}</button>`).join('')}</div>
        <div class="tr-world-choice">
          <div class="tr-scenery"></div>
          <label>World
            <select id="tr-world">${WORLDS.map((w, i) => `<option value="${i}">${w.name}</option>`).join('')}</select>
          </label>
        </div>
        <div class="tr-choices">
          <label>Weather<select id="tr-weather"></select></label>
          <label>Distance (${units})<input type="number" id="tr-distance" ${bounds}></label>
        </div>
        <input type="range" aria-label="Basket distance in ${feet ? 'feet' : 'meters'}" id="tr-slider" ${bounds}>
        <div class="tr-choices">
          ${['Putt', 'Approach', 'Drive']
            .map(
              (label, i) =>
                `<button class="btn small light" data-length="${(feet ? [25, 100, 275] : [8, 30, 85])[i]}">${label}</button>`,
            )
            .join('')}
        </div>
        <div class="tr-choices">
          <label>Throw with<select id="tr-main"></select></label>
          <label>Compare with<select id="tr-other"></select></label>
        </div>
        <p class="muted tr-hint" id="tr-note"></p>
        <button class="btn gold" id="tr-play">${icon('Target', 20)} Start practice</button>
      </section>
      <section class="panel stack">
        <div class="tr-between"><h2>Flight comparison</h2><span class="tag" id="tr-wind"></span></div>
        <div id="tr-preview" class="stack"></div>
        <p class="muted tr-hint">Estimated carry at full power with a 10° backhand. Your release and gusts can change the line.</p>
      </section>
    </div>`,
  )

  const find = (selector) => root.querySelector(selector)
  const weather = find('#tr-weather')
  const slider = find('#tr-slider')
  const distance = find('#tr-distance')
  const world = find('#tr-world')
  const main = find('#tr-main')
  const other = find('#tr-other')
  const buttons = [...root.querySelectorAll('.tr-range .tabs button')]
  world.value = String(WORLDS[previous.world] ? previous.world : 0)
  distance.value = slider.value = String(Math.round(previous.distance / unit))
  const scenery = () => {
    find('.tr-scenery').innerHTML = landscape(Number(world.value))
  }
  scenery()

  function update() {
    const length = Number(slider.value) * unit
    hole = practiceHole(Number(world.value), length, weather.value, mode)
    const { x, z } = hole.weather.wind
    const windSpeed = Math.hypot(x, z)
    const wind = feet ? (windSpeed * 2.23694).toFixed(1) + ' mph' : windSpeed.toFixed(1) + ' m/s'
    find('#tr-wind').innerHTML = `${icon('Wind', 16)} ${windSpeed ? wind : 'Calm'}`
    const discs = [main, other]
      .filter((el) => !el.disabled)
      .map((el) => {
        el.dataset.selected = el.value
        return stats(save, el.value)
      })
    const flights = discs.map((d) => sample(hole, mode, d, skills))
    find('#tr-preview').innerHTML =
      diagram(hole, flights) +
      discs.map((disc, i) => comparison(disc, i, ctx.distance(flights[i].distance))).join('')
    find('#tr-note').textContent =
      discs[0].speed > speedLimit(skills)
        ? `Your ideal speed is ${speedLimit(skills)}. ${discs[0].name} may fade early until you train Strength.`
        : storms.includes(weather.value)
          ? 'Extreme weather ahead. Use Wind Change in flight to counter gusts.'
          : 'Aim for the rings to build skill and disc XP. Practice won’t change your course record.'
  }

  function selectMode(next) {
    mode = next
    buttons.forEach((b, i) => {
      b.classList.toggle('active', mode === modes[i])
      b.setAttribute('aria-pressed', String(mode === modes[i]))
    })
    const types = mode === 'frenzy' ? [...fairWeather, ...storms] : fairWeather
    const sky = weather.value || previous.weather
    weather.innerHTML = types.map((t) => `<option value="${t}">${title(t)}</option>`).join('')
    weather.value = types.includes(sky) ? sky : 'clear'
    const available = CATALOG.filter((d) => save.inventory[d.id] && (!d.cyborg || mode === 'frenzy'))
    const owned = (id) => available.some((d) => d.id === id)
    const equipped = main.value || save.equipped
    const compare = other.value
    main.innerHTML = other.innerHTML = available
      .map((d) => `<option value="${d.id}">${d.name}</option>`)
      .join('')
    main.value = owned(equipped) ? equipped : available[0].id
    other.disabled = available.length < 2
    other.value =
      owned(compare) && compare !== main.value
        ? compare
        : (available.find((d) => d.id !== main.value)?.id ?? '')
    update()
  }

  buttons.forEach((button, i) => {
    button.onclick = () => selectMode(modes[i])
  })
  selectMode(mode)
  weather.onchange = update
  world.onchange = () => {
    scenery()
    update()
  }
  for (const [changed, sibling] of [
    [main, other],
    [other, main],
  ]) {
    changed.onchange = () => {
      if (sibling.value === changed.value) sibling.value = changed.dataset.selected
      update()
    }
  }
  slider.oninput = () => {
    distance.value = slider.value
    update()
  }
  distance.onchange = () => {
    if (distance.value) slider.value = distance.value
    slider.oninput()
  }
  root.querySelectorAll('.tr-range [data-length]').forEach((button) => {
    button.onclick = () => {
      slider.value = button.dataset.length
      slider.oninput()
    }
  })
  find('#tr-play').onclick = () => {
    save.practice = { world: hole.world, weather: hole.weather.type, distance: hole.distance }
    save.mode = mode
    equip(save, main.value)
    ctx.commit()
    ctx.go('play', {
      round: {
        id: 'practice',
        name: 'Practice range',
        kind: 'practice',
        mode,
        world: hole.world,
        preset: 0,
        holes: [hole],
        par: hole.par,
        seed: hole.seed,
      },
      resume: false,
    })
  }
}
