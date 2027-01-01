import { stats } from './discs.js'
import { setScene, updateAudio } from './audio.js'
import { icon, art } from './graphics.js'
import { createRun, stepRun, STEP } from './arcade-physics.js'
import { jumpMeters, boostWindow } from './arcade-warp.js'
import { arcade, awardRun, upgradeCost } from './arcade-save.js'
import { showGarage, garageBolt as bolt } from './arcade-garage.js'
import { createArcadeSound } from './arcade-sound.js'
import { createArcadeRenderer } from './arcade-renderer.js'
import './arcade.css'

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))
const number = (n) => Math.round(n).toLocaleString('en-US')
const seed = () => Math.floor(Math.random() * 4294967296)
const count = (n, term) => number(n) + ' ' + term + (n === 1 ? '' : 's')
const vortex = `<svg aria-hidden="true" viewBox="0 0 48 48" fill="none"><g transform="rotate(32 24 24)"><ellipse cx="25" cy="24" rx="16" ry="21" fill="#311166" stroke="#411368" stroke-width="5"/><ellipse cx="25" cy="24" rx="16" ry="21" stroke="#d196ff"/><path d="M24 44C-2 42 10 3 29 7C47 11 35 45 20 38C6 32 19 10 29 15C39 20 25 36 21 29Q18 24 26 21" stroke="#65fff6" stroke-width="4" stroke-linecap="round"/></g><path d="M7 2l2 6 6 2-6 2-2 6-2-6-5-2 5-2zm32 28 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff78a"/></svg>`
const ring = `<svg viewBox="0 0 46 42" class="fr-ring" aria-hidden="true"><g fill="none" transform="rotate(25 22 21)" stroke-width="9"><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#361655"/><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#ff6739" stroke-width="6"/><ellipse cx="21" cy="20" rx="12" ry="16" stroke="#ffef67" stroke-width="3"/></g><path fill="white" d="M36 0l2 7 7 2-7 2-2 6-2-6-7-2 7-2z"/></svg>`
const button = (id, html, cls = '', attrs = '') =>
  `<button type="button" data-fr="${id}" class="fr-btn ${cls}" ${attrs}>${html}</button>`
const action = (id, symbol, text) =>
  button(id, icon(symbol, 22), 'fr-round', `aria-label="${text}" title="${text}"`)
const zones = ['Splash Coast', 'Sugar Rush', 'Neon Orbit']
const captions = {
  bomb: 'KABOOM!',
  trampoline: 'BOING!',
  rocket: 'BLAST OFF!',
  portal: 'WARP SPEED!',
  balloon: 'POP!',
  magnet: 'MAGNET!',
  jackpot: 'JACKPOT!',
  dive: 'SLAM!',
}
const uiKey = (key) => `<kbd>${key}</kbd>`
const stat = (label, text, key) =>
  `<div class="fr-stat"><small>${label}</small><strong data-stat="${key}">${text}</strong></div>`

export function playArcade(ctx, { back = 'hub' } = {}) {
  const { root, save, commit, go } = ctx
  const settings = save.settings
  const metric = settings.units === 'm'
  const distance = (m) => (metric ? number(m) + ' m' : number(m / 0.3048) + ' ft')
  const speed = (v) => (metric ? number(v * 3.6) + ' km/h' : number(v / 0.44704) + ' mph')
  const milestone = (m) => {
    const n = metric ? m : m / 0.3048
    const threshold = [1e9, 1e8, 1e7, 1e6, 1e5, 1e4, 1e3].find((t) => n >= t)
    if (!threshold) return ''
    const group =
      threshold >= 1e9 ? '1B' : threshold >= 1e6 ? threshold / 1e6 + 'M' : threshold / 1e3 + 'K'
    return group + (metric ? ' M' : ' FT') + ' CLUB!'
  }
  const profile = arcade(save)
  const disc = stats(save)
  const modal = document.querySelector('#dialog')
  const controller = new AbortController()
  const listen = (el, type, fn) => el.addEventListener(type, fn, { signal: controller.signal })
  root.innerHTML = `<section class="fr" aria-label="Frenzy Arcade">
 <canvas class="fr-field" aria-label="Drag to aim. Hold Launch, then release to fire."></canvas>
 <div class="fr-interface"></div><div class="fr-shouts" aria-live="polite"></div></section>`
  const game = root.firstElementChild
  const find = (selector) => game.querySelector(selector)
  const canvas = find('.fr-field')
  const hud = find('.fr-interface')
  const shouts = find('.fr-shouts')
  const renderer = createArcadeRenderer(canvas, settings)
  const audio = createArcadeSound(settings)
  const keys = new Set(),
    fingers = new Map()
  let phase,
    run,
    prize,
    course,
    raf,
    pad,
    chargeBy,
    chargeStart,
    clock = 0,
    acc = 0,
    lastRead = 0
  let paused = false,
    disposed = false,
    aim = 0,
    angle = 21,
    power = 0.8,
    dive = false,
    drag = null
  let padX = 0,
    padY = 0,
    padBoost = false,
    lastPad = 0,
    activePad = -1,
    best,
    lastZone
  let boostUntil = 0,
    lastClub = ''
  let pulseTime = 0,
    announcement = 0,
    recordPassed = false
  let last = performance.now(),
    cards = {}
  const texts = {}
  function text(key, value) {
    const el = cards[key]
    if (el && texts[key] !== value) {
      texts[key] = value
      el.textContent = value
    }
  }
  function controls() {
    return `<div class="fr-tools">${action('audio', settings.muted ? 'VolumeX' : 'Volume2', settings.muted ? 'Unmute' : 'Mute')}${phase === 'flight' ? action('pause', 'Pause', 'Pause') : action('help', 'CircleHelp', 'How to play')}${phase === 'flight' ? '' : action('leave', back === 'home' ? 'House' : 'ArrowLeft', back === 'home' ? 'Home' : 'Clubhouse')}</div>`
  }
  function garageButtons() {
    const next = upgradeCost('drive', profile.levels.drive)
    const canBuy = Object.entries(profile.levels).some(([k, n]) => {
      if (k === 'drive') return false
      const p = upgradeCost(k, n)
      return p !== null && profile.bank >= p
    })
    return `<div class="fr-garage">
     ${button('drive', vortex + ' Warp Drive' + (next !== null && profile.bank >= next ? '<i>!</i>' : ''), 'fr-purple')}
     ${button('garage', icon('ArrowUp', 23) + ' Upgrades' + (canBuy ? '<i>!</i>' : ''), 'fr-aqua')}
     ${button('styles', icon('Paintbrush', 22) + ' Styles', 'fr-pink')}
   </div>`
  }
  function banner() {
    return `<div class="fr-title" aria-label="Frenzy Arcade"><strong>FRENZY<span>!</span></strong><b>ARCADE</b></div>`
  }
  function readyHud() {
    return `<div class="fr-top">
     ${banner()}
     <div class="fr-slab fr-best">
       ${icon('Trophy', 29)}${stat('Best distance', distance(profile.best.distance), 'best')}${stat('Hoops', number(profile.best.hoops), 'rings')}${stat('High score', number(profile.best.score), 'score')}
     </div>
     <div class="fr-side"><div class="fr-bank" title="Bolts">${bolt}<strong>${number(profile.bank)}</strong></div>${controls()}</div>
   </div>
   <div class="fr-prepare">
    ${garageButtons()}
    <div class="fr-launch-box">
     <div class="fr-guide" data-stat="message">${profile.levels.drive ? 'Warp ' + profile.levels.drive + ' &nbsp;·&nbsp; +' + distance(jumpMeters(profile.levels.drive)) + ' / jump' : 'Fly far. Chain hoops. Hit bombs!'}</div>
     ${button('launch', art('rocket') + '<span data-stat="fire">LAUNCH!</span>' + uiKey('Space'), 'fr-gold fr-launch', 'aria-label="Hold and release to launch"')}
     <div class="fr-charge"><span></span><i></i></div>
     <small data-stat="charge">Hold to charge · Release to fire</small>
    </div>
    <div class="fr-aim fr-slab">
      ${[
        ['angle', 'Loft', 8, 46, angle],
        ['aim', 'Aim', -16, 16, aim],
      ]
        .map(
          ([key, label, min, max, value]) =>
            `<label>${label} <input type="range" aria-label="${label}" data-axis="${key}" min="${min}" max="${max}" value="${value}"><output data-stat="${key}"></output></label>`,
        )
        .join('')}
    </div>
   </div>`
  }
  function flightHud() {
    return `<div class="fr-top fr-air">
     <div class="fr-slab fr-score">${stat('Score', 0, 'score')}<div class="fr-hoops">${ring}${stat('Hoops', 0, 'rings')}</div></div>
     <div class="fr-run-range"><strong data-stat="distance"></strong><small data-stat="sector"></small><div class="fr-zone"><i></i></div></div>
     <div class="fr-side"><div class="fr-bank">${bolt}<strong data-stat="coins"></strong></div>${controls()}</div>
   </div>
   <div class="fr-chain" hidden><strong data-stat="combo"></strong><i></i></div>
   <div class="fr-buff" data-stat="active"></div>
   <div class="fr-telemetry fr-slab">
      <strong data-stat="speed"></strong>
      ${run.levels.drive ? `<div><span>Warp ${run.levels.drive}</span><div class="fr-gauge"><i></i></div></div>` : ''}
   </div>
   <div class="fr-warp" hidden><strong data-stat="jump"></strong><b data-stat="range"></b><span data-stat="trick"></span></div>
   <div class="fr-drive">
     <div class="fr-steer">
       ${button('left', icon('ChevronLeft', 36), '', 'aria-label="Steer left"')}
       ${button('right', icon('ChevronRight', 36), '', 'aria-label="Steer right"')}
     </div>
     <div class="fr-thrust">
       ${button('slam', icon('ArrowDown', 28) + '<span data-stat="slam">Slam</span>' + uiKey('S'), 'fr-pink fr-slam')}
       ${button('boost', icon('Zap', 25) + '<span>Boost</span>' + uiKey('Space') + '<div class="fr-fuel"><i></i></div>', 'fr-aqua fr-boost')}
     </div>
   </div>`
  }
  function endHud() {
    const club = milestone(run.distance)
    const record = (key) => (prize.records.includes(key) ? '<i>NEW BEST</i>' : '')
    return `<div class="fr-top">${banner()}<div class="fr-side"><div class="fr-bank">${bolt}<strong>${number(profile.bank)}</strong></div>${controls()}</div></div>
     <div class="fr-results"><section class="fr-bill">
       <div class="fr-finish">${club && club !== milestone(best) ? club : prize.records.length ? 'NEW RECORD!' : 'RUN COMPLETE!'}</div>
       <h2 data-stat="reach">${distance(run.distance)} ${record('distance')}</h2>
       <div class="fr-totals">
          <div>${icon('Trophy', 23)}${stat('Score', number(run.score), 'score')}${record('score')}</div>
          <div>${ring}${stat('Hoops', number(run.hoops), 'hoops')}${record('hoops')}</div>
          <div>${icon('Zap', 25)}${stat('Best chain', '×' + run.maxCombo, 'chain')}${record('combo')}</div>
       </div>
       <div class="fr-details">${run.time.toFixed(1)} s · ${run.jumps ? count(run.jumps, 'jump') + ' · ' + speed(run.peakSpeed) + ' top speed' : count(run.bounces, 'bounce') + ' · ' + distance(run.peak) + ' peak'}</div>
       <div class="fr-earned">${bolt} +${number(prize.earned)} bolts</div>
       <div class="fr-again">${button('again', icon('RotateCcw') + ' Retry', 'fr-light', 'title="Same track"')}${button('new', art('rocket') + ' New run', 'fr-gold')}</div>
       ${garageButtons()}
     </section></div>`
  }
  function render() {
    game.dataset.phase = phase
    hud.innerHTML = phase === 'over' ? endHud() : phase === 'flight' ? flightHud() : readyHud()
    cards = Object.fromEntries([...hud.querySelectorAll('[data-stat]')].map((e) => [e.dataset.stat, e]))
    for (const k of Object.keys(texts)) delete texts[k]
    if (phase === 'flight') {
      cards.chain = find('.fr-chain')
      cards.chainTime = find('.fr-chain i')
      cards.fuel = find('.fr-fuel i')
      cards.zone = find('.fr-zone i')
      cards.warp = find('.fr-warp')
      cards.gauge = find('.fr-gauge i')
      cards.slamBtn = find('.fr-slam')
      cards.boostBtn = find('.fr-boost')
    } else if (phase !== 'over') {
      cards.chargeFill = find('.fr-charge span')
      cards.aimInput = find('[data-axis=aim]')
      cards.angleInput = find('[data-axis=angle]')
      setAim(aim, angle)
    }
    updateHud()
  }
  function setAim(x, y) {
    aim = clamp(x, -16, 16)
    angle = clamp(y, 8, 46)
    text('aim', Math.round(aim) + '°')
    text('angle', Math.round(angle) + '°')
    cards.aimInput.value = Math.round(aim)
    cards.angleInput.value = Math.round(angle)
  }
  function updateHud() {
    if (phase === 'charging' || phase === 'ready') {
      const pct = Math.round(power * 100)
      cards.chargeFill.style.width = pct + '%'
      text('fire', phase === 'charging' ? (pct >= 98 ? 'PERFECT!' : pct + '%') : 'LAUNCH!')
      text(
        'charge',
        phase === 'charging' ? 'Release in the green zone' : 'Hold to charge · Release to fire',
      )
      return
    }
    if (phase !== 'flight') return
    text('score', number(run.score))
    text('rings', number(run.hoops))
    text('coins', number(run.coins))
    text('distance', distance(run.distance))
    const w = run.warp
    cards.distance.classList.toggle('long', run.distance > (metric ? 99999 : 30479.9))
    text('speed', speed(w ? run.warpSpeed : run.vz))
    cards.warp.hidden = !w
    if (cards.gauge) {
      const readyIn = Math.max(0, run.nextWarp - run.z)
      const filled = Math.min(run.warpCharge / 100, 1 - readyIn / (run.jumps ? 320 : 120))
      cards.gauge.style.transform = 'scaleX(' + (w ? w.progress : filled) + ')'
    }
    if (w) {
      text('jump', { warp: 'Warp speed!', supernova: 'Supernova!', wormhole: 'Wormhole!' }[w.type])
      text('range', '+' + distance(w.meters + w.extra))
      text(
        'trick',
        w.extra
          ? 'Slingshot! +50%'
          : w.progress > 0.73
            ? 'Back to the track!'
            : boostWindow(w.progress)
              ? 'Boost now! +50%'
              : 'Hold boost for +50%',
      )
      cards.warp.classList.toggle('hit', !!w.extra)
    }
    const zone = Math.floor((run.z + run.zoneOffset) / 300)
    text('sector', w ? (w.progress < 0.5 ? 'Hyperspace' : 'Next · ' + zones[zone % 3]) : zones[zone % 3])
    cards.zone.style.width = (run.z % 300) / 3 + '%'
    cards.chain.hidden = run.combo < 2
    text('combo', '×' + run.combo + ' CHAIN')
    cards.chainTime.style.transform = 'scaleX(' + clamp(run.comboTime / 4, 0, 1) + ')'
    text(
      'active',
      [
        run.rocket > 0 ? 'ROCKET' : null,
        run.portal > 0 ? 'WARP' : null,
        run.magnet > 0 ? 'MAGNET ' + Math.ceil(run.magnet) + 's' : null,
      ]
        .filter(Boolean)
        .join(' · '),
    )
    cards.slamBtn.classList.toggle('empty', !!w || !run.diveReady)
    cards.boostBtn.classList.toggle('empty', !w && run.fuel <= 0)
    cards.boostBtn.classList.toggle('on', run.boosting || !!w?.extra)
    cards.slamBtn.classList.toggle('on', run.diving)
    text(
      'slam',
      run.diveReady || run.diving
        ? 'Slam'
        : run.diveCooldown
          ? run.diveCooldown.toFixed(1) + 's'
          : 'Slam',
    )
    cards.fuel.style.transform = 'scaleX(' + run.fuel / 100 + ')'
  }
  function announce(label, extra = '', type = 'hoop') {
    const el = document.createElement('div')
    el.className = 'fr-pop ' + type
    el.style.setProperty('--at', announcement++ % 2 === 0 ? '28%' : '72%')
    const word = document.createElement('b')
    word.textContent = label
    el.append(word)
    if (extra) {
      const points = document.createElement('span')
      points.textContent = extra
      el.append(points)
    }
    el.dataset.until = clock + 0.87
    shouts.append(el)
    while (shouts.children.length > 2) shouts.firstChild.remove()
  }
  function reactions() {
    while (lastRead < run.events.length) {
      const event = run.events[lastRead++]
      const type = event.type === 'box' ? event.extra : event.type
      const points = event.points ? '+' + number(event.points) : ''
      if (type === 'hoop') announce(event.combo > 1 ? event.combo + ' IN A ROW!' : 'HOOP!', points, type)
      else if (type === 'bounce' && event.extra === 'slam') announce('REBOUND!', points, 'slam')
      else if (captions[type] && type !== 'dive')
        announce(captions[type], event.type === 'box' ? 'MYSTERY BOX' : points, type)
      if (['hoop', 'bomb', 'rocket', 'portal', 'box', 'trampoline'].includes(event.type))
        pulseTime = clock + 0.17
    }
    const zone = Math.floor((run.z + run.zoneOffset) / 300)
    if (!run.warp && zone !== lastZone) {
      lastZone = zone
      announce(zones[zone % 3], distance(run.distance), 'zone')
    }
    if (!run.warp && run.distance > best) {
      const club = milestone(run.distance)
      if (club && club !== lastClub) {
        lastClub = club
        recordPassed = true
        announce(club, 'NEW MILESTONE', 'zone')
      } else if (!recordPassed && best > 0) {
        recordPassed = true
        announce('NEW BEST!', distance(run.distance), 'zone')
      }
    }
    game.classList.toggle('fr-warping', !!run.warp)
    game.classList.toggle('fr-hot', clock < pulseTime || run.boosting || run.portal > 0)
  }
  function clearControls() {
    fingers.clear()
    keys.clear()
    padBoost = dive = false
    boostUntil = 0
    padX = padY = 0
    chargeBy = null
    drag = null
  }
  function reset(next = true) {
    clearControls()
    phase = 'ready'
    if (next) {
      course = seed()
      aim = 0
      angle = 21
    }
    power = 0.8
    best = profile.best.distance
    lastClub = milestone(best)
    run = createRun({ seed: course, disc, levels: profile.levels, angle, aim, power })
    prize = null
    lastZone = lastRead = acc = announcement = pulseTime = 0
    recordPassed = false
    game.classList.remove('fr-hot', 'fr-warping')
    shouts.replaceChildren()
    render()
  }
  function charge(source) {
    if (phase !== 'ready' || paused || modal.open) return
    phase = 'charging'
    game.dataset.phase = phase
    chargeStart = performance.now()
    chargeBy = source
    updateHud()
  }
  function chargingPower() {
    const elapsed = (performance.now() - chargeStart) / 1000
    return elapsed < 0.56
      ? 0.8 + (0.2 * elapsed) / 0.56
      : elapsed < 0.8
        ? 1
        : 0.74 + 0.26 * Math.cos((elapsed - 0.8) * Math.PI * 1.28)
  }
  function cancel() {
    if (phase !== 'charging') return
    phase = 'ready'
    game.dataset.phase = phase
    power = 0.8
    chargeBy = null
    updateHud()
  }
  function fire(source) {
    if (phase !== 'charging' || source !== chargeBy || paused || modal.open) return
    power = chargingPower()
    run = createRun({ seed: course, disc, levels: profile.levels, angle, aim, power })
    clearControls()
    phase = 'flight'
    acc = 0
    last = performance.now()
    render()
  }
  function finish() {
    phase = 'over'
    prize = awardRun(save, run)
    commit()
    clearControls()
    game.classList.remove('fr-hot', 'fr-warping')
    shouts.replaceChildren()
    render()
  }
  function refresh() {
    commit()
    if (phase === 'ready')
      run = createRun({ seed: course, disc, levels: profile.levels, angle, aim, power })
    render()
  }
  function info() {
    const flying = phase === 'flight'
    const dialog = ctx.modal(
      flying ? 'Run paused' : 'How to play Frenzy',
      `
     <div class="fr-info">
       <p><b>One launch. Go as far as you can.</b> Drag to aim or use the sliders. Hold Launch or Space and release at full charge.</p>
       <p>${ring}<span><b>Chain the hoops.</b> Steer with the arrows, A/D or a drag. Hoops add points and refill fuel. Miss one and the chain resets.</span></p>
       <p>${art('rocket')}<span><b>Hold Boost</b> or Space to climb. Press <b>Slam</b> or S to dive for a rebound. Aim for bombs, trampolines and mystery boxes.</span></p>
       <p>${vortex}<span><b>Upgrade Warp Drive.</b> Flying, hoops and gadgets fill the meter. Hold Boost inside the tunnel for 50% more distance.</span></p>
       <p>${bolt}<span>Spend bolts on upgrades and styles. Your golf wallet and round are separate.</span></p>
       <small>Gamepad · Left stick aims and steers. A launches and boosts. B slams. Start pauses.</small>
     </div>
     <div class="dialog-footer">${flying ? button('exit', 'Leave run', 'fr-light') : ''}${button('resume', flying ? 'Resume' : 'Got it', 'fr-gold')}</div>`,
    )
    dialog.querySelector('[data-fr=resume]').onclick = ctx.close
    const exit = dialog.querySelector('[data-fr=exit]')
    if (exit) exit.onclick = () => go(back)
  }
  function pause(kind = 'help') {
    if (paused || modal.open) return
    cancel()
    clearControls()
    paused = true
    audio.pause()
    setScene('pause')
    if (['garage', 'styles', 'drive'].includes(kind))
      showGarage(ctx, refresh, kind === 'garage' ? 'upgrades' : kind)
    else info()
  }
  listen(modal, 'close', () => {
    if (!paused || modal.open || disposed) return
    paused = false
    clearControls()
    last = performance.now()
    setScene('arcade')
  })
  function toggleAudio() {
    settings.muted = !settings.muted
    updateAudio(settings)
    commit()
    const el = find('[data-fr=audio]')
    el.innerHTML = icon(settings.muted ? 'VolumeX' : 'Volume2', 22)
    el.title = settings.muted ? 'Unmute' : 'Mute'
    el.setAttribute('aria-label', el.title)
  }
  function handle(action) {
    switch (action) {
      case 'leave':
        go(back)
        break
      case 'help':
      case 'pause':
      case 'garage':
      case 'drive':
      case 'styles':
        pause(action)
        break
      case 'audio':
        toggleAudio()
        break
      case 'again':
        reset(false)
        break
      case 'new':
        reset()
        break
    }
  }
  listen(game, 'click', (e) => {
    const action = e.target.closest('[data-fr]')?.dataset.fr
    if (!action || paused || modal.open) return
    if (action === 'launch' && e.detail === 0) {
      charge('assist')
      fire('assist')
    } else if (action === 'slam' && e.detail === 0) dive = true
    else if (action === 'boost' && e.detail === 0) boostUntil = run.time + 0.1
    else handle(action)
  })
  listen(game, 'input', (e) => {
    if (!e.target.dataset.axis) return
    setAim(+cards.aimInput.value, +cards.angleInput.value)
  })
  listen(game, 'pointerdown', (e) => {
    if (e.button !== 0 || paused || modal.open) return
    const action = e.target.closest('[data-fr]')?.dataset.fr
    const id = e.pointerId
    if (e.target === canvas && !drag && phase !== 'over') {
      drag = { id, x: e.clientX, y: e.clientY, angle, aim, steer: 0 }
      canvas.setPointerCapture(id)
    } else if (['launch', 'left', 'right', 'boost', 'slam'].includes(action)) {
      const btn = e.target.closest('button')
      btn.setPointerCapture(id)
      fingers.set(id, action)
      if (action === 'launch') charge(id)
      if (action === 'slam') dive = true
      if (action === 'boost') boostUntil = run.time + 0.1
    }
  })
  listen(game, 'pointermove', (e) => {
    if (drag?.id !== e.pointerId) return
    const dx = e.clientX - drag.x
    if (phase === 'flight') drag.steer = clamp(dx / Math.min(92, canvas.clientWidth * 0.16), -1, 1)
    else
      setAim(
        drag.aim + (dx * 45) / canvas.clientWidth,
        drag.angle + ((drag.y - e.clientY) * 52) / canvas.clientHeight,
      )
  })
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    listen(game, type, (e) => {
      const id = e.pointerId
      if (id === drag?.id) drag = null
      fingers.delete(id)
      if (chargeBy === id) {
        if (type === 'pointerup') fire(id)
        else cancel()
      }
    })
  const relevant = new Set([
    'Space',
    'Enter',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
    'KeyA',
    'KeyD',
    'KeyS',
    'KeyW',
    'KeyR',
    'KeyG',
    'Escape',
    'ShiftLeft',
    'ShiftRight',
  ])
  listen(window, 'keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || modal.open || paused || !relevant.has(e.code)) return
    if (e.target.matches('button:focus-visible') && e.code === 'Enter') return
    if (e.target.matches('input') && e.code.startsWith('Arrow')) return
    e.preventDefault()
    if (e.repeat) return
    const code = e.code
    keys.add(code)
    if (phase === 'flight' && ['Space', 'KeyW', 'ArrowUp'].includes(code)) boostUntil = run.time + 0.1
    if (code === 'Escape') {
      if (phase === 'charging') cancel()
      else if (phase === 'flight') pause()
      else go(back)
    } else if (phase === 'over' && ['Space', 'Enter', 'KeyR'].includes(code)) reset(code !== 'KeyR')
    else if (phase !== 'flight' && code === 'KeyG') pause('garage')
    else if (code === 'Enter' || code === 'Space') charge(code)
    else if (phase === 'flight' && ['KeyS', 'ShiftLeft', 'ShiftRight', 'ArrowDown'].includes(code))
      dive = true
  })
  listen(window, 'keyup', (e) => {
    keys.delete(e.code)
    fire(e.code)
  })
  function blur() {
    cancel()
    clearControls()
    if (phase === 'flight' && !paused) pause()
  }
  listen(window, 'blur', blur)
  listen(document, 'visibilitychange', () => {
    if (document.hidden) blur()
  })
  listen(canvas, 'webglcontextlost', (e) => {
    e.preventDefault()
    blur()
    ctx.toast('Graphics interrupted. Reload to restart Frenzy.')
  })
  function gamepad() {
    try {
      pad = Array.from(navigator.getGamepads?.() || []).find((p) => p?.mapping === 'standard')
    } catch {
      pad = null
    }
    if (!pad) {
      if (chargeBy === 'pad') cancel()
      activePad = -1
      padX = padY = 0
      padBoost = false
      return
    }
    let state = 0
    for (let i = 0; i < 16; i++) if (pad.buttons[i]?.pressed) state |= 1 << i
    const down = pad.index === activePad ? state & ~lastPad : 0
    const up = lastPad & ~state
    lastPad = state
    activePad = pad.index
    if (modal.open || paused) {
      if (down & ((1 << 9) | 2)) ctx.close()
      else if (down & 1) modal.querySelector('[data-fr=resume]')?.click()
      return
    }
    const axis = (v) => (Math.abs(v) > 0.19 ? v : 0)
    padX = axis(pad.axes[0]) || Number(!!(state & 32768)) - Number(!!(state & 16384))
    padY = -axis(pad.axes[1])
    if (down & 512) return pause()
    if (phase === 'over' && down & 3) {
      reset(!!(down & 1))
      return
    }
    if (down & 1) charge('pad')
    if (up & 1) fire('pad')
    padBoost = !!(state & 1)
    if (phase === 'flight' && down & 2) dive = true
  }
  const held = (...names) => names.some((k) => keys.has(k))
  function frame(now) {
    if (disposed) return
    const dt = clamp((now - last) / 1000, 0, 0.12)
    last = now
    gamepad()
    if (!paused && !modal.open) {
      clock += dt
      const presses = Array.from(fingers.values())
      const left = held('KeyA', 'ArrowLeft') || presses.includes('left')
      const right = held('KeyD', 'ArrowRight') || presses.includes('right')
      const steer = clamp(Number(right) - Number(left) + padX + (drag?.steer || 0), -1, 1)
      if (phase === 'flight') {
        const boost = held('Space', 'KeyW', 'ArrowUp') || presses.includes('boost') || padBoost
        acc += dt
        while (acc >= STEP && !run.done) {
          // Keep a quick tap even if press and release landed between two frames.
          stepRun(run, { steer, boost: boost || run.time < boostUntil, dive })
          dive = false
          acc -= STEP
        }
        reactions()
        if (run.done) finish()
      } else if (phase !== 'over') {
        const dy = Number(held('KeyW', 'ArrowUp')) - Number(held('KeyS', 'ArrowDown')) + padY
        if (steer || dy) setAim(aim + steer * dt * 22, angle + dy * dt * 28)
        if (phase === 'charging') power = chargingPower()
      }
      while (shouts.firstChild && +shouts.firstChild.dataset.until <= clock) shouts.firstChild.remove()
      updateHud()
      const state = {
        run,
        dt,
        clock,
        phase,
        angle,
        aim,
        power,
        skin: profile.skin,
        objects: run.objects,
      }
      audio.update(state)
      renderer.draw(state)
    }
    raf = requestAnimationFrame(frame)
  }
  reset()
  raf = requestAnimationFrame(frame)
  return () => {
    disposed = true
    controller.abort()
    cancelAnimationFrame(raf)
    audio.dispose()
    renderer.dispose()
  }
}
