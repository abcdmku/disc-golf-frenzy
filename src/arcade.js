import { stats } from './discs.js'
import { setScene, updateAudio } from './audio.js'
import { icon, art } from './graphics.js'
import { createRun, stepRun, STEP } from './arcade-physics.js'
import { jumpMeters, boostWindow, gateCost, gateReady, untilSupernova } from './arcade-warp.js'
import {
  MAX_SLOTS,
  UPGRADES,
  arcade,
  awardRun,
  loadout,
  powerCost,
  slotCost,
  upgradeCost,
} from './arcade-save.js'
import { DISCS } from './arcade-discs.js'
import { POWERS, powerById } from './arcade-powers.js'
import { showGarage, garageCoin as coin, garageCore as core, short } from './arcade-garage.js'
import { backswing, release, sample, trace } from './throw.js'
import { createArcadeSound } from './arcade-sound.js'
import { createArcadeRenderer } from './arcade-renderer.js'
import './arcade.css'

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))
const number = (n) => Math.round(n).toLocaleString('en-US')
const seed = () => Math.floor(Math.random() * 4294967296)
const count = (n, term) => number(n) + ' ' + term + (n === 1 ? '' : 's')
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
  balloon: 'POP!',
  magnet: 'MAGNET!',
  jackpot: 'JACKPOT!',
  core: 'WARP CORE!',
  rockets: 'FULL BURN!',
  charge: 'KABOOM!',
  spring: 'SECOND WIND!',
  save: 'CHAIN SAVED!',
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
 <canvas class="fr-field" aria-label="Pull the disc back, then flick forward to throw. Or hold Throw and release."></canvas>
 <canvas class="fr-trace" aria-hidden="true"></canvas>
 <div class="fr-interface"></div><div class="fr-shouts" aria-live="polite"></div></section>`
  const game = root.firstElementChild
  const find = (selector) => game.querySelector(selector)
  const canvas = find('.fr-field')
  const overlay = find('.fr-trace')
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
    use = null,
    flick = 0,
    swing = null,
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
  // One way into the shop, flagged when something in it is affordable.
  function garageButton() {
    const affordable = (price, balance) => price !== null && balance >= price
    const ready =
      UPGRADES.some(({ id }) => affordable(upgradeCost(id, profile.levels[id]), profile.bank)) ||
      DISCS.some(({ id, price }) => !profile.owned.includes(id) && affordable(price, profile.bank)) ||
      POWERS.some(({ id }) => affordable(powerCost(id, profile.powers[id]), profile.cores)) ||
      (profile.slots < MAX_SLOTS && affordable(slotCost(profile.slots), profile.cores))
    return button(
      'garage',
      icon('Wrench', 22) + ' Garage' + (ready ? '<i>!</i>' : ''),
      'fr-aqua fr-shop',
    )
  }
  const purse = () =>
    `<div class="fr-bank" title="Coins">${coin}<strong>${short(profile.bank)}</strong></div>
     <div class="fr-bank" title="Warp Cores">${core}<strong>${short(profile.cores)}</strong></div>`
  // With slower progress, always show how close the next purchase is.
  function nextGoal() {
    const [goal] = [
      ...UPGRADES.map(({ id, name }) => ({ name, cost: upgradeCost(id, profile.levels[id]) })),
      ...DISCS.filter(({ id }) => !profile.owned.includes(id)).map(({ name, price }) => ({
        name,
        cost: price,
      })),
    ]
      .filter(({ cost }) => cost !== null)
      .sort((a, b) => a.cost - b.cost)
    if (!goal) return ''
    const part = Math.min(1, profile.bank / goal.cost)
    return `<div class="fr-goal"><span>${part < 1 ? `${short(goal.cost - profile.bank)} coins to ${goal.name}` : `You can afford ${goal.name}!`}</span><div><i style="width:${part * 100}%"></i></div></div>`
  }
  function banner() {
    return `<div class="fr-title" aria-label="Frenzy Arcade"><strong>FRENZY<span>!</span></strong><b>ARCADE</b></div>`
  }
  function readyHud() {
    return `<div class="fr-top">
     ${banner()}
     <div class="fr-side">${purse()}${controls()}</div>
   </div>
   <div class="fr-prepare">
    ${garageButton()}
    <div class="fr-launch-box">
     <div class="fr-guide" data-stat="message">Pull back and flick</div>
     ${button('launch', '<span data-stat="fire">THROW!</span>' + uiKey('Space'), 'fr-gold fr-launch', 'aria-label="Hold and release to throw"')}
     <div class="fr-charge"><span></span><i></i></div>
    </div>
    <div class="fr-best">${stat('Best', distance(profile.best.distance), 'best')}
      <div class="fr-loft">${button('lower', icon('Minus', 18), 'fr-round', 'aria-label="Throw lower"')}<small data-stat="sight"></small>${button('higher', icon('Plus', 18), 'fr-round', 'aria-label="Throw higher"')}</div>
    </div>
   </div>`
  }
  // Attached power-ups with a button, in the order they were clipped on.
  const useKeys = ['KeyE', 'KeyQ', 'KeyR']
  const moves = () =>
    Object.keys(run.powers)
      .map(powerById)
      .filter((power) => power.active)
  function flightHud() {
    return `<div class="fr-top fr-air">
     <div class="fr-count">${ring}<strong data-stat="rings">0</strong><div class="fr-chain" hidden><b data-stat="combo"></b><i></i></div></div>
     <div class="fr-run-range"><strong data-stat="distance"></strong><small data-stat="speed"></small></div>
     <div class="fr-side"><div class="fr-bank">${coin}<strong data-stat="coins"></strong></div>${run.powers.warp ? `<div class="fr-bank" title="Warp Cores">${core}<strong data-stat="cores"></strong></div>` : ''}${controls()}</div>
   </div>
   <div class="fr-warp" hidden><strong data-stat="jump"></strong><b data-stat="range"></b><span data-stat="trick"></span></div>
   <div class="fr-drive">
     <div class="fr-steer">
       ${button('left', icon('ChevronLeft', 36), '', 'aria-label="Steer left"')}
       ${button('right', icon('ChevronRight', 36), '', 'aria-label="Steer right"')}
     </div>
     <div class="fr-thrust">
       ${moves()
         .map(({ id, name }, i) =>
           button(
             'use-' + id,
             `<img src="./arcade/powers/${id}.webp" alt="" draggable="false"><span data-stat="use-${id}"></span>${uiKey(useKeys[i].slice(3))}`,
             'fr-purple fr-use',
             `aria-label="Use ${name}"`,
           ),
         )
         .join('')}
       ${button('slam', icon('ArrowDown', 28) + '<span data-stat="slam">Slam</span>' + uiKey('S'), 'fr-pink fr-slam')}
       ${button('boost', icon('Zap', 25) + '<span>Boost</span>' + uiKey('Space') + '<div class="fr-fuel"><i></i></div>', 'fr-aqua fr-boost')}
     </div>
   </div>`
  }
  function endHud() {
    const club = milestone(run.distance)
    const record = (key) => (prize.records.includes(key) ? '<i>NEW BEST</i>' : '')
    return `<div class="fr-top">${banner()}<div class="fr-side">${purse()}${controls()}</div></div>
     <div class="fr-results"><section class="fr-bill">
       <div class="fr-finish">${club && club !== milestone(best) ? club : prize.records.length ? 'NEW RECORD!' : 'RUN COMPLETE!'}</div>
       <h2 data-stat="reach">${distance(run.distance)} ${record('distance')}</h2>
       <div class="fr-totals">
          <div>${icon('Trophy', 23)}${stat('Score', number(run.score), 'score')}${record('score')}</div>
          <div>${ring}${stat('Hoops', number(run.hoops), 'hoops')}${record('hoops')}</div>
          <div>${icon('Zap', 25)}${stat('Best chain', '×' + run.maxCombo, 'chain')}${record('combo')}</div>
       </div>
       <div class="fr-details">${run.time.toFixed(1)} s · ${run.jumps ? count(run.jumps, 'wormhole') + ' · ' + speed(run.peakSpeed) + ' top speed' : count(run.bounces, 'bounce') + ' · ' + distance(run.peak) + ' peak'}</div>
       <div class="fr-earned"><span>${coin} +${short(prize.earned)}</span>${prize.cores ? `<span class="core">${core} +${number(prize.cores)}</span>` : ''}</div>
       ${nextGoal()}
       <div class="fr-again">${button('again', icon('RotateCcw') + ' Same track', 'fr-light', 'title="Same track"')}${button('new', icon('Disc3', 24) + ' Throw again', 'fr-gold')}</div>
       ${garageButton()}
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
      cards.warp = find('.fr-warp')
      cards.slamBtn = find('.fr-slam')
      cards.boostBtn = find('.fr-boost')
      for (const { id } of moves()) cards['btn-' + id] = find(`[data-fr=use-${id}]`)
    } else if (phase !== 'over') {
      cards.chargeFill = find('.fr-charge span')
      setAim(aim, angle)
    }
    updateHud()
  }
  function setAim(x, y) {
    aim = clamp(x, -16, 16)
    angle = clamp(y, 8, 46)
    text('sight', `Loft ${Math.round(angle)}° · Aim ${Math.round(aim)}°`)
  }
  function updateHud() {
    if (phase === 'charging' || phase === 'ready') {
      const pct = Math.round(power * 100)
      cards.chargeFill.style.width = pct + '%'
      text('fire', phase === 'charging' ? (pct >= 98 ? 'PERFECT!' : pct + '%') : 'THROW!')
      return
    }
    if (phase !== 'flight') return
    text('rings', number(run.hoops))
    text('coins', number(run.coins))
    text('distance', distance(run.distance))
    const w = run.warp
    cards.distance.classList.toggle('long', run.distance > (metric ? 99999 : 30479.9))
    text('speed', speed(w ? run.warpSpeed : run.vz))
    cards.warp.hidden = !w
    if (w) {
      text('jump', w.type === 'supernova' ? 'Supernova! ×2' : 'Wormhole!')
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
    cards.chain.hidden = run.combo < 2
    text('combo', '×' + run.combo)
    cards.chainTime.style.transform = 'scaleX(' + clamp(run.comboTime / 4, 0, 1) + ')'
    text('cores', number(run.cores))
    for (const { id } of moves()) {
      const el = cards['btn-' + id]
      const warping = id === 'warp' && (run.gate || w)
      const toll = gateCost(run.jumps)
      const ready =
        id === 'warp' ? gateReady(run) && run.cores >= toll : run.uses[id] > 0 && !run.gate && !w
      text(
        'use-' + id,
        id !== 'warp'
          ? '×' + run.uses[id]
          : warping
            ? '···'
            : toll + (untilSupernova(run.wormholes + run.jumps) === 1 ? ' ×2' : ''),
      )
      el.classList.toggle('empty', !ready)
      el.classList.toggle('on', !!warping || (id === 'rockets' && run.rocket > 0))
    }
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
    while (shouts.children.length > 1) shouts.firstChild.remove()
  }
  function reactions() {
    while (lastRead < run.events.length) {
      const event = run.events[lastRead++]
      const type = event.type === 'box' ? event.extra : event.type
      const points = event.points ? '+' + number(event.points) : ''
      // The counter shows single hoops. Shout only when a chain is building.
      if (type === 'hoop') {
        if (event.combo >= 3 && event.combo % 3 === 0) announce(event.combo + ' IN A ROW!', points, type)
      } else if (type === 'core')
        announce('WARP CORE!', event.extra === 'chain' ? 'CHAIN BONUS' : '+1', type)
      else if (type === 'bounce' && event.extra)
        announce(event.extra === 'skip' ? 'SKIP SHOT!' : 'REBOUND!', points, 'slam')
      else if (captions[type] && type !== 'dive') announce(captions[type], points, type)
      if (
        [
          'hoop',
          'bomb',
          'rocket',
          'gate',
          'core',
          'box',
          'trampoline',
          'rockets',
          'charge',
          'spring',
        ].includes(event.type)
      )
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
    game.classList.toggle('fr-hot', clock < pulseTime || run.boosting || !!run.gate)
  }
  function trigger(id) {
    if (!run.powers[id] || run.gate || run.warp) return
    if (id === 'warp') {
      const toll = gateCost(run.jumps)
      if (run.cores < toll) return announce('NOT ENOUGH CORES', `${run.cores} of ${toll}`, 'core')
      if (!gateReady(run)) return announce('NOT YET', 'Fly a little farther', 'core')
    } else if (!run.uses[id]) return announce('ALL USED UP', '', 'core')
    use = id
  }
  function clearControls() {
    fingers.clear()
    keys.clear()
    padBoost = dive = false
    use = swing = null
    overlay.hidden = true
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
    run = createRun({ seed: course, disc, ...loadout(save), angle, aim, power, flick })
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
    chargeBy = swing = null
    overlay.hidden = true
    updateHud()
  }
  function fire(source) {
    if (phase !== 'charging' || source !== chargeBy || paused || modal.open) return
    flick = 0
    if (source !== 'swing') power = chargingPower()
    else {
      const shot = release(swing)
      if (!shot) return cancel()
      // A straight snap adds speed. A crooked one pulls the disc offline.
      power = Math.max(0.35, shot.power)
      flick = shot.releaseKind === 'Flick' ? clamp((shot.spinFactor - 0.8) / 0.4, 0, 1) : 0
      aim = clamp(aim + shot.timing * 9, -16, 16)
    }
    run = createRun({ seed: course, disc, ...loadout(save), angle, aim, power, flick })
    clearControls()
    phase = 'flight'
    if (flick > 0.85) announce('CLEAN FLICK!', '', 'zone')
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
      run = createRun({ seed: course, disc, ...loadout(save), angle, aim, power, flick })
    render()
  }
  function info() {
    const flying = phase === 'flight'
    const dialog = ctx.modal(
      flying ? 'Run paused' : 'How to play Frenzy',
      `
     <div class="fr-info">
       <p><b>One throw. Go as far as you can.</b> Grab the disc, pull back for power and flick forward. A straight, fast flick adds speed. You can also hold Throw or Space and release at full charge. Arrow keys set loft and aim.</p>
       <p>${ring}<span><b>Chain the hoops.</b> Steer with the arrows, A/D or a drag. Hoops add points and refill fuel. Miss one and the chain resets.</span></p>
       <p>${art('rocket')}<span><b>Hold Boost</b> or Space to climb. Press <b>Slam</b> or S to dive for a rebound. Aim for bombs, trampolines and mystery boxes.</span></p>
       <p>${core}<span><b>Collect Warp Cores.</b> They float off the main line, and every sixth hoop in a chain earns one. Spend them in the garage on power-ups you clip onto your disc. Some get a button in flight (E, Q or R). Warp Drive spends cores to open a wormhole, and each one in the same run costs double. Every eighth wormhole is a supernova with double the range.</span></p>
       <p>${coin}<span>Spend coins in the garage on discs and upgrades. Rarer discs multiply every coin you earn. Your golf wallet and round are separate.</span></p>
       <small>Gamepad · Left stick aims and steers. A throws and boosts. B slams. Y, X and RB use power-ups. Start pauses.</small>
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
    if (kind === 'garage') showGarage(ctx, refresh)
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
    else if (action.startsWith('use-')) trigger(action.slice(4))
    else if (action === 'lower' || action === 'higher')
      setAim(aim, angle + (action === 'higher' ? 3 : -3))
    else if (action === 'boost' && e.detail === 0) boostUntil = run.time + 0.1
    else handle(action)
  })
  listen(game, 'pointerdown', (e) => {
    if (e.button !== 0 || paused || modal.open) return
    const action = e.target.closest('[data-fr]')?.dataset.fr
    const id = e.pointerId
    if (e.target === canvas && phase === 'ready' && !swing) {
      // Grab the disc anywhere. Pull down for power, flick up to let go.
      swing = backswing(e.clientX, e.clientY, e.timeStamp, canvas.clientHeight, 0.8)
      swing.id = id
      canvas.setPointerCapture(id)
      charge('swing')
      overlay.hidden = false
      trace(overlay, swing)
    } else if (e.target === canvas && !drag && phase === 'flight') {
      drag = { id, x: e.clientX, steer: 0 }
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
    if (swing?.id === e.pointerId) {
      for (const p of e.getCoalescedEvents?.() ?? [e]) sample(swing, p.clientX, p.clientY, p.timeStamp)
      power = Math.max(0.35, swing.power)
      trace(overlay, swing)
    }
    if (drag?.id === e.pointerId)
      drag.steer = clamp((e.clientX - drag.x) / Math.min(92, canvas.clientWidth * 0.16), -1, 1)
  })
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    listen(game, type, (e) => {
      const id = e.pointerId
      if (id === drag?.id) drag = null
      if (id === swing?.id) {
        if (type === 'pointerup') {
          sample(swing, e.clientX, e.clientY, e.timeStamp)
          fire('swing')
        } else cancel()
        overlay.hidden = true
        swing = null
      }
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
    'KeyE',
    'KeyQ',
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
    else if (phase === 'flight' && useKeys.includes(code)) {
      const move = moves()[useKeys.indexOf(code)]
      if (move) trigger(move.id)
    }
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
    if (phase === 'flight')
      [8, 4, 32].forEach((bit, i) => {
        const move = down & bit && moves()[i]
        if (move) trigger(move.id)
      })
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
          stepRun(run, { steer, boost: boost || run.time < boostUntil, dive, use })
          dive = false
          use = null
          acc -= STEP
        }
        reactions()
        if (run.done) finish()
      } else if (phase !== 'over') {
        const dy = Number(held('KeyW', 'ArrowUp')) - Number(held('KeyS', 'ArrowDown')) + padY
        if (steer || dy) setAim(aim + steer * dt * 22, angle + dy * dt * 28)
        if (phase === 'charging' && !swing) power = chargingPower()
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
        skin: run.ride,
        draw: swing ? swing.draw : phase === 'charging' ? clamp((power - 0.35) / 0.65, 0, 1) : 0,
        snap: swing?.snap ?? 0,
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
