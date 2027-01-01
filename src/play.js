import { createRenderer } from './renderer.js'
import {
  createFlight,
  stepFlight,
  suggest,
  windAt,
  preview,
  speedLimit,
  DT,
  ABILITIES,
  abilityCost,
  canActivate,
} from './physics.js'
import { stats, equip, skillLevels } from './discs.js'
import { discImage } from './cosmetics.js'
import { onThrow, onHole, onRound, familiarity } from './progress.js'
import { WORLDS, PRESETS } from './courses.js'
import { sound, setScene, updateAudio } from './audio.js'

const powers = ['speed', 'glide', 'turn', 'wind']
const throws = ['backhand', 'forehand', 'approach', 'putt']
const clamp = (n, min, max) => Math.max(min, Math.min(max, n))
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const heading = (a, b) => (Math.atan2(b.x - a.x, b.z - a.z) * 180) / Math.PI
const wrap = (a) => a - 360 * Math.floor((a + 180) / 360)
const title = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const signed = (n) => (n > 0 ? '+' + n : String(n))
const percent = (n) => Math.round(n * 100) + '%'
const total = (scores) => scores.reduce((sum, score) => sum + score.strokes, 0)
const escape = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const timingText = (t) =>
  Math.abs(t) <= 0.16
    ? 'Perfect release'
    : Math.abs(t) <= 0.38
      ? 'Good release'
      : t < 0
        ? 'Early release'
        : 'Late release'
const holeTitle = (n, par) =>
  n === 1
    ? 'Hole in one!'
    : {
        '-3': 'Albatross!',
        '-2': 'Eagle!',
        '-1': 'Birdie!',
        0: 'Par',
        1: 'Bogey',
        2: 'Double bogey',
      }[n - par] || 'Hole complete'

const label = (text) => `<span class="g-label">${text}</span>`
const pair = (name, value) => `<span>${label(name)}<strong>${value}</strong></span>`
const button = (action, text, styles = '', attrs = '') =>
  `<button type="button" class="g-btn ${styles}" data-do="${action}" ${attrs}>${text}</button>`
const remappable = [
  'KeyA',
  'KeyD',
  'KeyW',
  'KeyS',
  'KeyQ',
  'KeyE',
  'Space',
  'KeyR',
  'Digit1',
  'Digit2',
  'Digit3',
  'Digit4',
]
const statStrip = (disc) =>
  `<span class="g-stats">${['speed', 'glide', 'turn', 'fade']
    .map((k) => pair(k, disc[k]))
    .join('')}</span>`
const discArt = (disc) => `<img class="g-art" src="${discImage(disc, 128)}" alt="">`

function slider(id, caption, min, max, value, unit = '°', step = 1) {
  return `<label class="g-slider"><span class="g-row g-split">${caption}
    <output data-value="${id}">${value}${unit}</output></span>
    <input type="range" aria-label="${caption}" min="${min}" max="${max}" step="${step}" data-param="${id}" value="${value}"></label>`
}

// Keep each round's event IDs stable across a reload. Playback has no checkpoint
// of its own. It re-simulates the last release without triggering the ledger.
function newCheckpoint(round) {
  return {
    round,
    id: Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),
    index: 0,
    scores: [],
    strokes: 0,
    penalties: 0,
    lie: round.holes[0].tee,
    previousLie: null,
    duration: 0,
    shots: 0,
  }
}

export function play(ctx, round, resume = false, retry = false) {
  const { save, root, commit, go } = ctx
  const { settings } = save
  const practice = round.kind === 'practice'
  const { mode } = round
  const frenzy = mode === 'frenzy'
  const cp = resume && !practice && save.round ? save.round : newCheckpoint(round)
  const count = round.holes.length
  const fm = familiarity(save, round.id)
  const metric = settings.units === 'm'
  const distance = (m) => {
    const d = metric ? m : m / 0.3048
    return (d < 10 ? d.toFixed(1) : Math.round(d)) + (metric ? ' m' : ' ft')
  }
  const speed = (mps) => (metric ? (mps * 3.6).toFixed(1) + ' km/h' : (mps * 2.237).toFixed(1) + ' mph')
  const course = escape(round.name)
  const preset = practice ? 'Practice' : PRESETS[round.preset].name
  const scene = () => setScene(round.kind, hole.weather.type, round.world, true)
  const binding = (code) => settings.keys?.[code] || code
  const userKeys = new Map(remappable.map((code) => [binding(code), code]))
  const mapped = (code) => userKeys.get(code) || (remappable.includes(code) ? '' : code)
  const keyName = (code) => escape(binding(code).replace(/^(Key|Digit)/, ''))
  const key = (code) => `<kbd>${keyName(code)}</kbd>`
  const abilityKeys = powers.map((_, i) => keyName('Digit' + (i + 1))).join('/')
  const replayButton = () => (recording ? button('replay', `Replay ${key('KeyR')}`) : '')

  root.innerHTML = `<section class="dg-play" aria-label="${course}">
    <div class="g-scene"><canvas aria-label="Disc golf course. Drag to aim or use the arrow keys."></canvas></div>
    <div class="g-hud"></div>
    <div class="g-flash" role="status" hidden></div>
    <div class="g-modal"></div>
  </section>`
  const game = root.querySelector('.dg-play')
  const find = (selector) => game.querySelector(selector)
  const canvas = find('canvas')
  const hud = find('.g-hud')
  const modal = find('.g-modal')
  const flash = find('.g-flash')
  const keys = new Set()
  const controller = new AbortController()
  const listen = (target, name, fn) => target.addEventListener(name, fn, { signal: controller.signal })
  let renderer,
    index,
    hole,
    phase,
    panel,
    raf,
    active = true
  let shot, flight, recording, replayFrom, replayStep, result, awards, previous
  let dirty,
    path,
    tick,
    timing,
    elapsed,
    timer,
    linger,
    accumulator = 0
  let drag,
    steer = 0,
    padSteer = 0,
    pending,
    paused = false,
    lastWindPhase
  let previewEnabled = settings.preview !== false

  function message(text, seconds = 2) {
    flash.hidden = false
    flash.textContent = text
    timer = seconds
  }

  function resetInput() {
    keys.clear()
    drag = pending = null
    steer = padSteer = 0
  }

  function teeOff() {
    index = cp.index
    hole = round.holes[index]
    renderer?.dispose()
    renderer = createRenderer(canvas, hole, settings, mode)
    setScene(round.kind, hole.weather.type, round.world)
    result = recording = null
    prepare()
  }

  function chooseShot(type) {
    const lie = cp.lie
    const remaining = dist(lie, hole.basket)
    const disc = stats(save)
    const options = {
      hole,
      mode,
      disc,
      skills: skillLevels(save),
      lie,
      type: type || (remaining <= 15 ? 'putt' : remaining <= 35 ? 'approach' : 'backhand'),
      seed: (hole.seed + cp.strokes) >>> 0,
      familiarity: fm.benefit,
      timing: 0,
    }
    shot = { ...options, ...suggest(options) }
    shot.aim = wrap(shot.aim)
    dirty = true
  }

  function prepare(keep = false) {
    phase = 'ready'
    flight = null
    if (!keep) chooseShot()
    else shot = { ...shot, disc: stats(save), skills: skillLevels(save), timing: 0 }
    dirty = true
    resetInput()
    closePanel()
    showHud()
  }

  function startTiming() {
    phase = 'timing'
    timing = -1
    elapsed = 0
    resetInput()
    flash.hidden = true
    showHud()
  }

  function launch() {
    shot.timing = timing
    recording = { options: { ...shot }, inputs: [] }
    flight = createFlight(shot)
    ctx.inspectFlight?.(flight, shot)
    phase = 'flight'
    accumulator = 0
    resetInput()
    showHud()
    sound('throw')
    message(timingText(timing), 1.2)
  }

  function replay() {
    if (!recording || !['ready', 'summary'].includes(phase)) return
    replayFrom = { phase, flight, shot }
    phase = 'replay'
    shot = recording.options
    flight = createFlight(shot)
    ctx.inspectFlight?.(flight, shot)
    accumulator = replayStep = 0
    resetInput()
    closePanel()
    flash.hidden = true
    showHud()
    sound('throw')
  }

  function stopReplay() {
    ;({ phase, flight, shot } = replayFrom)
    replayFrom = null
    if (phase === 'summary') summary()
    else showHud()
  }

  function finishThrow() {
    const { scored, penalty, lie, outcome } = flight
    const wind = windAt(hole, shot.lie, 0)
    const xp = onThrow(save, {
      id: `${cp.id}:t${++cp.shots}`,
      roundId: cp.id,
      index,
      hole,
      discId: shot.disc.id,
      mode,
      type: shot.type,
      practice,
      scored,
      timing: shot.timing,
      power: shot.power,
      distance: flight.distance,
      wind: Math.hypot(wind.x, wind.z),
      penalty,
      miss: dist(flight.pos, hole.basket),
    })
    previous = result
    result = {
      ...shot,
      scored,
      penalty,
      xp,
      outcome,
      time: flight.time,
      distance: flight.distance,
      miss: dist(flight.pos, hole.basket),
      strokes: cp.strokes + 1 + penalty,
    }
    if (practice) {
      cp.strokes++
      if (save.tutorial === 4) save.tutorial = 5
    } else {
      cp.strokes = result.strokes
      cp.penalties += penalty
      cp.previousLie = penalty ? null : cp.lie
      cp.lie = lie
      if (scored) {
        if (save.tutorial === 2) save.tutorial = 3
        const score = { strokes: cp.strokes, penalties: cp.penalties }
        cp.scores.push(score)
        onHole(save, { id: `${cp.id}:h${index}`, roundId: cp.id, round, index, ...score })
        cp.index++
        cp.strokes = cp.penalties = 0
        cp.previousLie = null
        if (cp.index < count) cp.lie = round.holes[cp.index].tee
        else {
          awards = onRound(save, { id: cp.id, round, scores: cp.scores, duration: cp.duration })
          save.round = null
        }
      }
    }
    commit()
    phase = 'landed'
    linger = settings.reduced ? 0.4 : scored ? 1.2 : 0.85
    sound(scored ? 'chains' : penalty ? 'penalty' : 'land')
    message(
      scored ? 'In the chains!' : penalty ? outcome : outcome + ' · ' + distance(flight.distance),
      linger,
    )
    showHud()
  }

  function afterLanding() {
    flash.hidden = true
    if (result.scored || practice) {
      if (!practice && cp.index === count) sound('win')
      summary()
    } else prepare()
  }

  function step() {
    const isReplay = phase === 'replay'
    let input
    if (isReplay) input = recording.inputs[replayStep++]
    else {
      input = frenzy ? { steer: steer || horizontal() || padSteer, ability: pending } : {}
      recording.inputs.push(input)
      pending = null
    }
    const oldLength = flight.events.length
    stepFlight(flight, input)
    for (let i = oldLength; i < flight.events.length; i++) {
      const event = flight.events[i]
      if (powers.includes(event.type) || event.type === 'gate') {
        sound(event.type)
        message(event.type === 'gate' ? 'Influence refill!' : ABILITIES[event.type].name, 0.85)
      }
    }
    if (flight.done) {
      if (isReplay) stopReplay()
      else finishThrow()
      return false
    }
    return true
  }

  const icon = ctx.icon
  const iconButton = (action, name, text) =>
    button(action, icon(name, 22), 'g-square', `title="${text}" aria-label="${text}"`)

  function scoreboard() {
    const liveStroke = phase === 'flight' ? 1 : 0
    return practice
      ? `<div class="g-row g-pane g-score">${icon('Target')}${pair('Practice', '#' + (cp.shots + 1))}</div>`
      : button(
          'pause',
          `
        <span class="g-row g-hole">${icon('Flag', 21)}${pair('Hole', `${index + 1}<small>/${count}</small>`)}</span>
        ${pair('Par', hole.par)}${pair('Strokes', cp.scores[index]?.strokes ?? cp.strokes + liveStroke)}
        ${pair('Round', `${total(cp.scores) + cp.strokes + liveStroke}<small>/${round.par}</small>`)}`,
          'g-pane g-score g-row',
          'aria-label="Open scorecard"',
        )
  }

  function controls() {
    const { disc, type, skills } = shot
    const warning = disc.speed > speedLimit(skills)
    return `
      <div class="g-bottom g-ready">
        ${button(
          'discs',
          `
          <span class="g-row">${discArt(disc)}
            <span class="g-fill">${label(`Lv ${disc.level} · ${disc.type}`)}
              <strong>${disc.name}</strong></span>
            ${icon(warning ? 'TriangleAlert' : 'ChevronUp', 19)}
          </span>
          ${statStrip(disc)}`,
          'g-pane g-disc',
          'aria-label="Change disc"',
        )}
        <div class="g-pane g-launch">
          <div class="g-aim g-row g-split">
            ${iconButton('left', 'ChevronLeft', 'Aim left')}
            <span class="g-row">${icon('MoveHorizontal', 17)} Drag to aim <span class="g-angle"></span></span>
            ${iconButton('right', 'ChevronRight', 'Aim right')}
          </div>
          <div class="g-row g-action">
            ${slider('power', 'Power', 5, 100, Math.round(shot.power * 100), '%')}
            ${button('throw', 'Throw ' + key('Space'), 'g-primary')}
          </div>
        </div>
        <div class="g-pane g-shape">
          ${button('shape', `${icon('SlidersHorizontal', 19)} ${title(type)} ${icon('ChevronUp', 17)}`, 'g-shape-btn')}
          ${slider('angle', 'Angle', -5, 36, Math.round(shot.angle * 10) / 10, '°', 0.1)}
        </div>
      </div>`
  }

  function meter() {
    return `<div class="g-bottom">
      <div class="g-pane g-meter">
        <div class="g-row g-split">Tap release in the center ${iconButton('cancel', 'X', 'Cancel throw')}</div>
        <div class="g-row g-action">
          <div class="g-fill">
            <div class="g-target"><i></i></div>
            <div class="g-row g-split">${label('Early')}${label('Perfect')}${label('Late')}</div>
          </div>
          ${button('throw', 'Release ' + key('Space'), 'g-primary')}
        </div>
      </div>
    </div>`
  }

  function abilities() {
    return `<div class="g-bottom">
      <div class="g-pane g-powers">
        <div class="g-row">${icon('Zap', 18)} Influence <div class="g-fill g-charge"><i></i></div><span class="g-energy"></span></div>
        <div class="g-row">
          ${iconButton('steerL', 'ChevronLeft', 'Steer left')}
          ${powers
            .map((k, i) =>
              button(
                k,
                `${key('Digit' + (i + 1))} ${title(k)} <small></small>`,
                'g-power g-fill',
                `title="${ABILITIES[k].name}"`,
              ),
            )
            .join('')}
          ${iconButton('steerR', 'ChevronRight', 'Steer right')}
        </div>
      </div>
    </div>`
  }

  function hint() {
    if (phase !== 'ready') return ''
    if (result)
      return `<div class="g-last g-row">
        ${button('replay', icon('RotateCcw', 17) + ' Replay ' + key('KeyR'))}
        <span>${result.outcome}${result.penalty ? '' : ' · ' + distance(result.distance)}<small>${timingText(result.timing)} · +${result.xp?.discXP || 0} XP</small></span>
      </div>`
    if (frenzy && cp.shots === 0)
      return `<div class="g-note">${icon('Zap', 18)} Steer with arrows in flight. Tap a boost or press ${abilityKeys}.</div>`
    if (save.tutorial === 2 && !practice)
      return `<div class="g-note">${icon('Target', 18)} Drag to aim, adjust power, then tap Throw to start the timing meter.</div>`
    if (fm.benefit) {
      const { wind, gust } = hole.weather
      const rise = hole.basket.y - shot.lie.y
      const slope =
        Math.abs(rise) < 0.2 ? 'Level' : distance(Math.abs(rise)) + (rise > 0 ? ' uphill' : ' downhill')
      return `<div class="g-note">${icon('Flag', 18)} ${slope} · Gusts to ${speed(Math.hypot(wind.x, wind.z) + gust)}</div>`
    }
    return ''
  }

  function showHud() {
    lastWindPhase = ''
    hud.innerHTML = `
      <div class="g-top">
        <div class="g-corner">
          ${phase === 'replay' ? button('endReplay', icon('Square', 17) + ' End replay') : scoreboard()}
          ${hint()}
        </div>
        <div class="g-pane g-distance g-row">${icon('MapPin', 22)}${pair('To basket', '<span class="g-remaining"></span>')}</div>
        <div class="g-weather">
          <div class="g-pane g-row" title="Gust forecast · ${speed(Math.hypot(hole.weather.wind.x, hole.weather.wind.z) + hole.weather.gust)}">
            <span class="g-compass">${icon('ArrowUp', 22)}</span>
            ${pair(title(hole.weather.type), '<span class="g-speed"></span>')}
          </div>
          <div class="g-warning" hidden></div>
        </div>
        ${iconButton('pause', 'Pause', 'Pause')}
      </div>
      ${
        phase === 'ready'
          ? controls()
          : phase === 'timing'
            ? meter()
            : phase === 'flight' && frenzy
              ? abilities()
              : ''
      }
      ${flight ? `<div class="g-pane g-flight g-row">${icon('MoveHorizontal', 21)}<span class="g-travel"></span></div>` : ''}`
    updateHud()
  }

  function updateHud() {
    const pos = flight?.pos || shot.lie
    const wind = windAt(hole, pos, flight?.time || 0, flight)
    const magnitude = Math.hypot(wind.x, wind.z)
    const direction = heading({ x: 0, z: 0 }, wind) - shot.aim
    find('.g-compass').style.transform = `rotate(${direction}deg)`
    find('.g-compass').style.opacity = magnitude < 0.05 ? 0.4 : 1
    find('.g-speed').textContent = speed(magnitude)
    find('.g-remaining').textContent = distance(dist(pos, hole.basket))
    if (lastWindPhase !== wind.phase) {
      const warning = find('.g-warning')
      warning.hidden = wind.phase === 'calm'
      warning.innerHTML = `${icon('TriangleAlert', 16)} ${title(hole.weather.type)} ${wind.phase}`
      lastWindPhase = wind.phase
    }
    if (phase === 'ready') {
      const relative = wrap(shot.aim - heading(shot.lie, hole.basket))
      find('.g-angle').textContent = signed(+relative.toFixed(1)) + '°'
    } else if (phase === 'timing') {
      find('.g-target i').style.left = percent((timing + 1) / 2)
    } else if (flight) {
      find('.g-travel').textContent = distance(dist(pos, shot.lie)) + ' flown'
      if (phase === 'flight' && frenzy) {
        find('.g-charge i').style.width = flight.influence + '%'
        find('.g-energy').textContent = Math.ceil(flight.influence)
        for (const k of powers) {
          const btn = find(`[data-do="${k}"]`)
          const seconds = flight.active[k] || flight.cooldowns[k]
          btn.disabled = !canActivate(flight, k)
          btn.classList.toggle('is-on', flight.active[k] > 0)
          btn.querySelector('small').textContent = seconds
            ? seconds.toFixed(1) + 's'
            : Math.ceil(abilityCost(flight, k)) + ' pts'
        }
      }
    }
  }

  function openPanel(name, heading, content) {
    panel = name
    resetInput()
    flash.hidden = true
    hud.inert = true
    modal.innerHTML = `<div class="g-sheet" role="dialog" aria-modal="true" aria-labelledby="g-title">
      <header class="g-row g-split">
        <div>${label(`${title(mode)} · ${preset} · ${course}`)}
          <h1 id="g-title">${heading}</h1>
        </div>
        ${name === 'summary' ? '' : iconButton('close', 'X', 'Close')}
      </header>
      ${content}
    </div>`
    modal.scrollTop = 0
    const focus = modal.querySelector('.g-primary') || modal.querySelector('button')
    focus?.focus({ preventScroll: true })
  }

  function closePanel() {
    if (paused) scene()
    paused = false
    modal.innerHTML = ''
    hud.inert = false
    panel = null
  }

  function scorecard() {
    const { scores } = cp
    const rows = [
      ['Hole', ...round.holes.map((_, i) => i + 1), 'All'],
      ['Par', ...round.holes.map((h) => h.par), round.par],
      [
        'Score',
        ...round.holes.map(
          (_, i) => scores[i]?.strokes ?? (i === cp.index && cp.strokes ? cp.strokes : '–'),
        ),
        total(scores) + cp.strokes,
      ],
      [
        'Penalty',
        ...round.holes.map(
          (_, i) => scores[i]?.penalties ?? (i === cp.index && cp.strokes ? cp.penalties : '–'),
        ),
        scores.reduce((n, s) => n + s.penalties, cp.penalties),
      ],
    ]
    return `<div class="g-scroll"><table class="g-card" aria-label="Round scorecard">
      <tbody>${rows
        .map(
          (row) =>
            `<tr><th scope="row">${row[0]}</th>${row
              .slice(1)
              .map((v, i) => `<td class="${i === index ? 'g-current' : ''}">${v}</td>`)
              .join('')}</tr>`,
        )
        .join('')}</tbody>
    </table></div>`
  }

  function practiceResults() {
    const { timing, miss, scored, power, type, disc, time, xp } = result
    const delta = previous && previous.miss - miss
    const skillXP = Object.values(xp?.skillXP || {}).reduce((n, v) => n + v, 0)
    const comparison =
      previous && !previous.penalty && !result.penalty
        ? `<p>Last throw with ${previous.disc.name} · ${distance(previous.distance)} carry.
        ${
          Math.abs(delta) < 0.05
            ? 'Same accuracy.'
            : `You finished ${distance(Math.abs(delta))} ${delta > 0 ? 'closer to' : 'farther from'} the basket.`
        }</p>`
        : ''
    return `
      <div class="g-row g-split g-metrics">
        ${pair('Carry', distance(result.distance))}${pair('To basket', distance(miss))}${pair('Time', time.toFixed(2) + ' s')}
      </div>
      <div class="g-row">${discArt(disc)} <div>${label(timingText(timing))}
        ${disc.name} · ${title(type)} · ${percent(power)} power<br>
        +${xp?.discXP || 0} disc XP · +${skillXP} skill XP
      </div></div>
      ${comparison}
      ${
        scored
          ? '<p>In the chains! Try moving the target farther away.</p>'
          : `<p>${result.outcome} · ${
              miss <= 3
                ? 'Inner ring'
                : miss <= 6
                  ? 'Middle ring'
                  : miss <= 9
                    ? 'Outer ring'
                    : 'Outside the rings'
            }.
          ${
            Math.abs(timing) > 0.38
              ? 'Wait for the center mark for a straighter flight.'
              : miss <= 3
                ? 'Try a smaller aim adjustment to hit the chains.'
                : flight.pos.z > hole.basket.z
                  ? 'Try a little less power.'
                  : 'Check your power and release angle.'
          }</p>`
      }
      <div class="g-row g-wrap">
        ${button('next', 'Throw again', 'g-primary g-fill')}${replayButton()}
      </div>
      <div class="g-row g-wrap">${button('setup', 'Range settings', 'g-fill')}${button('hub', 'Hub', 'g-fill')}</div>`
  }

  function roundResults() {
    const { stars, best, cash, gems, delta, expired, objectiveMet, first } = awards
    const bonus = expired
      ? 'Rotation ended. Regular round pay only.'
      : round.objective
        ? (objectiveMet ? 'Objective complete! ' : 'Objective missed. ') + escape(round.objective)
        : ''
    const rank = familiarity(save, round.id)
    const experience =
      round.kind === 'campaign'
        ? `<p>${first ? 'First clear! ' : ''}${rank.name} · ${rank.xp} course XP</p>`
        : ''
    if (!stars) return '<p>This scorecard could not be verified. No round rewards.</p>'
    return `
      <div class="g-row g-split g-metrics">
        ${pair('To par', delta === 0 ? 'Even' : signed(delta))}
        ${pair(
          best ? 'Personal best' : 'Stars',
          `<span class="g-stars" aria-label="${stars} stars">
          ${[1, 2, 3].map((n) => `<span class="${n <= stars ? 'lit' : ''}">${icon('Star')}</span>`).join('')}</span>`,
        )}
        ${pair('Earned', `+${ctx.money(cash)}${gems ? ` · ${gems} ${icon('Gem', 16)}` : ''}`)}
      </div>
      ${experience}
      ${bonus ? `<p>${bonus}</p>` : ''}`
  }

  function summary() {
    phase = 'summary'
    hud.innerHTML = ''
    const complete = index + 1 === count
    const final = complete && round.world === 4 && round.number === 5 && round.kind === 'campaign'
    if (practice) {
      openPanel('summary', result.scored ? 'Bullseye!' : 'Shot analysis', practiceResults())
      return
    }
    const next = round.holes[index + 1]
    openPanel(
      'summary',
      complete ? (final ? 'Storm conquered!' : 'Round complete!') : holeTitle(result.strokes, hole.par),
      `
      ${complete ? roundResults() : `<p>Hole ${index + 1} · ${result.strokes} ${result.strokes === 1 ? 'stroke' : 'strokes'} · ${distance(result.distance)} finish · +${result.xp?.discXP || 0} disc XP</p>`}
      ${scorecard()}
      ${next ? `<p>Next up · Hole ${index + 2} · ${distance(next.distance)} · Par ${next.par} · ${title(next.weather.type)}</p>` : ''}
      <div class="g-row g-wrap">
        ${button(complete ? 'hub' : 'next', complete ? 'Back to hub' : 'Next hole', 'g-primary g-fill')}
        ${replayButton()}
        ${complete ? button('retry', 'Play again') : button('hub', 'Save & exit')}
      </div>`,
    )
  }

  function pause() {
    if (panel) return
    paused = true
    setScene('pause')
    openPanel(
      'pause',
      'Paused',
      `
      <div class="g-row g-split g-wrap">
        <span>${WORLDS[round.world].name} · Hole ${index + 1}</span>
        <span>${ctx.money(save.cash)} · ${save.gems} Gems</span>
      </div>
      ${practice ? '' : scorecard()}
      ${round.objective ? `<p>${escape(round.objective)}</p>` : ''}
      <div class="g-row g-wrap">
        ${button('close', 'Resume', 'g-primary g-fill')}
        ${button('help', icon('CircleHelp', 18) + ' Controls')}
        ${button('options', icon('Settings', 18) + ' Options')}
      </div>
      <div class="g-row g-wrap">
        ${practice ? button('setup', 'Range settings', 'g-fill') : button('retry', 'Restart', 'g-fill')}
        ${button('hub', practice ? 'Back to hub' : 'Save & exit', 'g-fill')}
      </div>
      ${cp.previousLie && phase === 'ready' ? button('reset', 'Return to previous lie (+1 stroke)') : ''}
      ${practice ? '' : '<p>Resuming from the hub starts at the last settled lie.</p>'}`,
    )
  }

  function help() {
    const { weather } = hole
    const gust = Math.hypot(weather.wind.x, weather.wind.z) + weather.gust
    openPanel(
      'help',
      'Controls',
      `
      <p>Drag horizontally or use ${keyName('KeyA')}/${keyName('KeyD')} to aim. ${keyName('KeyW')}/${keyName('KeyS')} adjusts power. ${keyName('KeyQ')}/${keyName('KeyE')} changes release angle. Pick a throw style in the sliders panel. The dotted guide estimates the first part of your flight.</p>
      <p>Tap Throw or press ${keyName('Space')}, then release in the center of the meter. ${keyName('KeyR')} replays your last shot. Escape pauses.</p>
      ${
        frenzy
          ? `<p>Hold left or right to steer. Press ${abilityKeys} or tap a boost between 0.1 and 9 seconds in flight, before landing. Each throw gets 100 influence. A gate adds up to 30 more.</p>
        <div class="g-scroll"><table class="g-card" aria-label="Boost costs and timing">
          <thead><tr><th>Boost</th><th>Cost</th><th>Lasts</th><th>Cooldown</th></tr></thead>
          <tbody>${powers
            .map(
              (k) => `<tr><th scope="row">${title(k)}</th><td>${+abilityCost(shot, k).toFixed(2)}</td>
            <td>${ABILITIES[k].duration}s</td><td>${ABILITIES[k].cooldown}s</td></tr>`,
            )
            .join('')}</tbody>
        </table></div>`
          : ''
      }
      <p>Standard gamepad · Left stick aims and adjusts power. Bumpers change angle. A throws, B opens discs, X changes style, Y replays and Start pauses. Use the D-pad and A in menus.
      ${frenzy ? 'In flight, steer with the stick and press A/B/X/Y for speed, glide, turn or wind.' : ''}</p>
      <p>Gust forecast · ${speed(gust)} · ${weather.temp} °C. The wind arrow shows where air is blowing. Rain affects grip, ice lengthens slides, and sand stops rolls. Landing in water, a ravine or out of bounds costs one stroke.</p>
      ${practice ? '' : `<p>Finish for one star. Two require ${round.par + count} strokes or fewer. Three require par (${round.par}) or better.</p>`}
      ${button('pauseBack', 'Back', 'g-primary')}`,
    )
  }

  function options() {
    openPanel(
      'options',
      'Options',
      `
      ${slider('camera', 'Follow distance', 65, 160, Math.round(settings.camera * 100), '%')}
      ${slider('sfx', 'Sound effects', 0, 100, Math.round(settings.sfx * 100), '%')}
      ${slider('siren', 'Storm siren', 0, 100, Math.round(settings.siren * 100), '%')}
      <div class="g-row g-wrap">
        ${button('toggleSound', settings.muted ? 'Unmute' : 'Mute all')}
        ${button('togglePreview', previewEnabled ? 'Hide trajectory' : 'Show trajectory')}
      </div>
      ${round.kind === 'campaign' ? `<p>${fm.name} · ${+(fm.benefit * 100).toFixed(1)}% less release variance from familiarity.</p>` : ''}
      ${button('pauseBack', 'Done', 'g-primary')}`,
    )
  }

  function bag() {
    const list = [...new Set([...(save.loadout || []), save.equipped, ...Object.keys(save.inventory)])]
    openPanel(
      'discs',
      'Choose disc',
      `
      <p>At Strength ${shot.skills.strength} you can reach Speed ${speedLimit(shot.skills)}. Faster discs are harder to control.</p>
      <div class="g-list">${list
        .filter((id) => save.inventory[id])
        .map((id) => {
          const d = stats(save, id)
          const blocked = d.cyborg && !frenzy
          const badge = blocked
            ? 'Frenzy only'
            : d.speed > speedLimit(shot.skills)
              ? 'High speed'
              : d.rarity
          return button(
            'equip',
            `
          ${discArt(d)}
          <span class="g-fill">${label(`Lv ${d.level} · ${d.type}`)}
            ${d.name}
            ${label(badge)}</span>
          ${statStrip(d)}`,
            'g-choice' + (id === save.equipped ? ' is-on' : ''),
            `data-disc="${d.id}" ${blocked ? 'disabled' : ''}`,
          )
        })
        .join('')}</div>
      ${button('close', 'Back', 'g-primary')}`,
    )
  }

  function shape() {
    openPanel(
      'shape',
      'Shape your throw',
      `
      <div class="g-shots">${throws
        .map((t) => button(t, title(t), t === shot.type ? 'is-on' : ''))
        .join('')}</div>
      <p>A new style resets your aim and power. Raise the nose to add lift and drag. Hyzer banks the disc into a curve.</p>
      ${slider('angle', 'Release angle', -5, 36, +shot.angle.toFixed(1), '°', 0.1)}
      ${slider('nose', 'Nose angle', -10, 10, shot.nose)}
      ${slider('hyzer', 'Hyzer', -45, 45, shot.hyzer)}
      <div class="g-row">${button('suggest', 'Reset aim')}${button('close', 'Done', 'g-primary g-fill')}</div>`,
    )
  }

  function next() {
    if (practice) prepare(true)
    else if (cp.index === count) go('hub')
    else {
      closePanel()
      teeOff()
    }
  }

  function close() {
    if (['help', 'options'].includes(panel)) {
      commit()
      panel = null
      pause()
    } else if (panel === 'summary') next()
    else {
      closePanel()
      showHud()
    }
  }

  function ability(k) {
    if (frenzy && phase === 'flight' && canActivate(flight, k)) pending = k
  }

  function action(name, button) {
    switch (name) {
      case 'throw':
        if (phase === 'ready') startTiming()
        else if (phase === 'timing') launch()
        break
      case 'cancel':
        prepare(true)
        break
      case 'next':
        next()
        break
      case 'left':
        aim(-0.5)
        break
      case 'right':
        aim(0.5)
        break
      case 'shape':
        shape()
        break
      case 'suggest':
        chooseShot(shot.type)
        shape()
        break
      case 'discs':
        bag()
        break
      case 'equip':
        if (equip(save, button.dataset.disc)) {
          commit()
          chooseShot(shot.type)
          close()
        }
        break
      case 'options':
        options()
        break
      case 'toggleSound':
        settings.muted = !settings.muted
        updateAudio(settings)
        options()
        break
      case 'togglePreview':
        settings.preview = previewEnabled = !previewEnabled
        dirty = true
        options()
        break
      case 'help':
        help()
        break
      case 'close':
      case 'pauseBack':
        close()
        break
      case 'pause':
        pause()
        break
      case 'reset':
        if (!cp.previousLie || phase !== 'ready') return
        cp.lie = cp.previousLie
        cp.previousLie = null
        cp.strokes++
        cp.penalties++
        commit()
        prepare()
        message('Previous lie · +1 stroke')
        break
      case 'replay':
        replay()
        break
      case 'endReplay':
        stopReplay()
        break
      case 'hub':
        commit()
        go('hub')
        break
      case 'setup':
        go('practice')
        break
      case 'retry':
        go('play', { round, retry: true })
        break
      default:
        if (throws.includes(name)) {
          chooseShot(name)
          shape()
        } else if (powers.includes(name)) ability(name)
    }
  }

  function setParameter(id, value) {
    if (id === 'power') shot.power = clamp(Math.round(value), 5, 100) / 100
    else if (id === 'angle') shot.angle = clamp(Math.round(value * 10) / 10, -5, 36)
    else if (id === 'nose' || id === 'hyzer') shot[id] = value
    else {
      settings[id] = value / 100
      updateAudio(settings)
    }
    const number = id === 'power' ? Math.round(shot.power * 100) : id === 'angle' ? shot.angle : value
    const units = ['angle', 'nose', 'hyzer'].includes(id) ? '°' : '%'
    game.querySelectorAll(`[data-param="${id}"]`).forEach((input) => (input.value = number))
    game.querySelectorAll(`[data-value="${id}"]`).forEach((output) => (output.value = number + units))
    dirty = true
  }

  function aim(delta) {
    shot.aim = wrap(shot.aim + delta)
    dirty = true
  }
  const held = (a, b) => Number(keys.has(a) || keys.has(b))
  const horizontal = () => held('ArrowRight', 'KeyD') - held('ArrowLeft', 'KeyA')
  function adjust(dt) {
    if (!keys.size) return
    const power = held('ArrowUp', 'KeyW') - held('ArrowDown', 'KeyS')
    const angle = +keys.has('KeyE') - +keys.has('KeyQ')
    if (horizontal()) aim(horizontal() * dt * 28)
    // Accumulate power and elevation independently of the monitor refresh rate.
    tick += dt
    while (tick >= 0.04) {
      if (power) setParameter('power', shot.power * 100 + power)
      if (angle) setParameter('angle', shot.angle + angle * 0.5)
      tick -= 0.04
    }
  }

  function keyboard(e) {
    if (e.ctrlKey || e.altKey || e.metaKey || !active || document.querySelector('dialog[open]')) return
    const code = mapped(e.code)
    if (code === 'Escape') {
      if (e.repeat) return
      e.preventDefault()
      e.stopPropagation()
      if (panel) close()
      else if (phase === 'timing') prepare(true)
      else if (phase === 'replay') stopReplay()
      else pause()
      return
    }
    if (code === 'KeyR' && (!panel || panel === 'summary') && !e.repeat) {
      replay()
      return
    }
    if (panel) return
    if (e.target.matches('input') && code.startsWith('Arrow')) return
    if (code === 'Space' || code === 'Enter') {
      if (['Space', 'Enter'].includes(e.code) && e.target.matches('button:focus-visible')) return
      e.preventDefault()
      if (e.repeat) return
      if (phase === 'landed') afterLanding()
      else if (phase === 'replay') stopReplay()
      else action('throw')
    } else if (/^(Arrow(Left|Right|Up|Down)|Key[WASDQE])$/.test(code)) {
      e.preventDefault()
      if (!e.repeat) {
        keys.add(code)
        tick = 0
        if (phase === 'ready') adjust(0.04)
      }
    } else if (/^Digit[1-4]$/.test(code) && !e.repeat) {
      ability(powers[Number(code.slice(-1)) - 1])
    }
  }

  function pointerDown(e) {
    if (panel || e.button !== 0) return
    const action = e.target.closest('button')?.dataset.do
    const direction = action === 'steerL' ? -1 : action === 'steerR' ? 1 : 0
    if ((e.target !== canvas || !['ready', 'flight'].includes(phase)) && !direction) return
    drag = { id: e.pointerId, x: e.clientX, aim: shot.aim, direction }
    e.target.setPointerCapture(e.pointerId)
    steer = direction
  }

  function pointerMove(e) {
    if (e.pointerId !== drag?.id || drag.direction) return
    const x = e.clientX - drag.x
    if (phase === 'ready') {
      shot.aim = wrap(drag.aim + (65 * x) / canvas.clientWidth)
      dirty = true
    } else steer = clamp(x / 60, -1, 1)
  }

  function releasePointer(e) {
    if (e.pointerId === drag?.id) {
      drag = null
      steer = 0
    }
  }

  // Edge-trigger buttons so holding A through a release never spends a boost.
  // Some embedded browsers deny gamepad access even when the API exists.
  let padAvailable = Boolean(navigator.getGamepads)
  let lastButtons = 0,
    padDelay = 0,
    padIndex = -1
  function pollGamepad(dt) {
    if (!padAvailable) return
    let pad
    try {
      pad = Array.from(navigator.getGamepads()).find((p) => p?.connected && p.mapping === 'standard')
    } catch {
      padAvailable = false
    }
    if (!pad) {
      padSteer = 0
      padIndex = -1
      return
    }
    let buttons = 0
    for (let i = 0; i < 16; i++) if (pad.buttons[i]?.pressed) buttons |= 1 << i
    const down = pad.index === padIndex ? buttons & ~lastButtons : 0
    padIndex = pad.index
    lastButtons = buttons
    if (document.hidden || document.querySelector('dialog[open]')) return
    const pressed = (i) => Boolean(down & (1 << i))
    const held = (i) => +Boolean(buttons & (1 << i))
    const axis = (i) => Math.sign(pad.axes[i]) * Math.max(0, (Math.abs(pad.axes[i]) - 0.22) / 0.78)
    const x = axis(0),
      y = axis(1)
    padDelay -= dt
    if (!buttons && !x && !y) {
      padSteer = padDelay = 0
      return
    }
    game.dataset.pad = 'true'
    if (panel) {
      if (pressed(1) || pressed(9)) return close()
      const controls = [...modal.querySelectorAll('button:enabled,input:enabled')]
      const current = controls.indexOf(document.activeElement)
      const target = controls[current] || controls[0]
      if (pressed(0)) return target?.click()
      const horizontal = held(15) - held(14)
      if (padDelay <= 0 && horizontal && target?.matches('input')) {
        if (horizontal > 0) target.stepUp()
        else target.stepDown()
        setParameter(target.dataset.param, target.valueAsNumber)
        padDelay = 0.075
      } else {
        const direction =
          +pressed(13) - +pressed(12) || (!target?.matches('input') && +pressed(15) - +pressed(14))
        if (direction) controls[(current + direction + controls.length) % controls.length]?.focus()
      }
      return
    }
    if (pressed(9)) return pause()
    if (phase === 'flight') {
      padSteer = x || held(15) - held(14)
      for (let i = 0; i < 4; i++) if (pressed(i)) ability(powers[i])
    } else if (phase === 'ready') {
      if (pressed(0)) return startTiming()
      if (pressed(1)) return bag()
      if (pressed(2)) return shape()
      if (pressed(3)) return replay()
      if (x) aim(x * dt * 34)
      if (padDelay <= 0) {
        const delta = held(12) - held(13) || -Math.sign(y)
        const angle = held(5) - held(4)
        const dir = held(15) - held(14)
        if (dir) aim(dir * 0.5)
        if (delta) setParameter('power', shot.power * 100 + delta)
        if (angle) setParameter('angle', shot.angle + angle * 0.5)
        if (dir || delta || angle) padDelay = 0.105 - 0.07 * Math.abs(y)
      }
    } else if (phase === 'timing') {
      if (pressed(0)) launch()
      else if (pressed(1)) prepare(true)
    } else if (phase === 'replay' && down) stopReplay()
    else if (phase === 'landed' && pressed(0)) afterLanding()
  }

  function frame(now) {
    if (!active) return
    const dt = Math.min(0.125, Math.max((now - last) / 1000, 0))
    last = now
    pollGamepad(dt)
    if (!active) return
    if (!panel) {
      if (timer > 0 && (timer -= dt) <= 0) flash.hidden = true
      if (phase !== 'replay') cp.duration += dt
      if (phase === 'ready') adjust(dt)
      if (phase === 'timing') {
        elapsed += dt
        const full = settings.reduced ? 5.2 : 3.6
        timing = 1 - 4 * Math.abs((elapsed % full) / full - 0.5)
      }
      if (phase === 'flight' || phase === 'replay') {
        accumulator += dt
        while (accumulator >= DT) {
          accumulator -= DT
          if (!step()) break
        }
      } else if (phase === 'landed' && (linger -= dt) <= 0) afterLanding()
      if (!panel) {
        if (dirty || flight || phase === 'timing') updateHud()
        if (dirty && !flight) {
          path = previewEnabled ? preview(shot) : []
          dirty = false
        }
        renderer.draw({ ...shot, flight, preview: flight ? [] : path, dt, index, practice })
      }
    }
    raf = requestAnimationFrame(frame)
  }

  listen(game, 'click', (e) => {
    const target = e.target.closest('button[data-do]')
    if (!target || target.disabled) return
    if (e.detail > 0) target.blur()
    action(target.dataset.do, target)
  })
  listen(game, 'input', (e) => {
    if (e.target.dataset.param) setParameter(e.target.dataset.param, e.target.valueAsNumber)
  })
  listen(window, 'keydown', keyboard)
  listen(window, 'keyup', (e) => keys.delete(mapped(e.code)))
  listen(window, 'blur', resetInput)
  listen(document, 'visibilitychange', () => {
    if (document.hidden && !panel) pause()
  })
  listen(game, 'pointerdown', pointerDown)
  listen(game, 'pointermove', pointerMove)
  listen(game, 'pointerup', releasePointer)
  listen(game, 'pointercancel', releasePointer)
  listen(game, 'lostpointercapture', releasePointer)

  teeOff()
  if (!practice) {
    if (retry) save.stats.retries = (save.stats.retries ?? 0) + 1
    save.round = cp
    commit()
  }
  let last = performance.now()
  raf = requestAnimationFrame(frame)

  return () => {
    active = false
    controller.abort()
    cancelAnimationFrame(raf)
    renderer.dispose()
  }
}
