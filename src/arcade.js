import { setScene, updateAudio } from './audio.js'
import { icon } from './graphics.js'
import { createRun, stepRun, STEP } from './arcade-physics.js'
import { boostWindow, gateCost, gateReady, untilSupernova } from './arcade-warp.js'
import {
  MAX_SLOTS,
  UPGRADES,
  arcade,
  awardRun,
  loadout,
  outfit,
  powerCost,
  slotCost,
  upgradeCost,
} from './arcade-save.js'
import { DISCS } from './arcade-discs.js'
import { POWERS, powerById } from './arcade-powers.js'
import { showGarage, garageCoin as coin, garageGem as gem, short } from './arcade-garage.js'
import { backswing, release, sample, trace } from './throw.js'
import { createArcadeSound } from './arcade-sound.js'
import { createArcadeRenderer } from './arcade-renderer.js'
import { END, LANDS, depthOf, landAt } from './arcade-journey.js'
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
const captions = {
  bomb: 'POP!',
  trampoline: 'BOING!',
  rocket: 'SWOOSH!',
  rockets: 'AFTERBURN!',
  charge: 'SHOCKWAVE!',
  spring: 'SECOND WIND!',
  save: 'CHAIN SAVED!',
  dive: 'SLAM!',
  wild: 'FEVER CHARGE!',
}
const uiKey = (key) => `<kbd>${key}</kbd>`
const stat = (label, text, key) =>
  `<div class="fr-stat"><small>${label}</small><strong data-stat="${key}">${text}</strong></div>`

export function playArcade(ctx) {
  const { root, save, commit } = ctx
  const settings = save.settings
  // Full digits up to ten million, then 12.4M, 3.1B, 1.2T.
  const big = (n) => (n < 1e7 ? number(n) : short(n))
  const distance = (m) => (settings.units === 'm' ? big(m) + ' m' : big(m / 0.3048) + ' ft')
  const speed = (v) =>
    settings.units === 'm' ? number(v * 3.6) + ' km/h' : number(v / 0.44704) + ' mph'
  const profile = arcade(save)
  const modal = document.querySelector('#dialog')
  const controller = new AbortController()
  const listen = (el, type, fn) => el.addEventListener(type, fn, { signal: controller.signal })
  root.innerHTML = `<section class="fr" aria-label="Disc Golf Frenzy">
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
    lastLand,
    look
  let feverTop = 0 // the longest this fever has been, for its bar
  let boostUntil = 0,
    pulseTime = 0,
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
    return `<div class="fr-tools">${action('audio', settings.muted ? 'VolumeX' : 'Volume2', settings.muted ? 'Unmute' : 'Mute')}${phase === 'flight' ? action('pause', 'Pause', 'Pause') : action('help', 'CircleHelp', 'How to play')}${phase === 'flight' ? '' : action('settings', 'Settings', 'Settings')}</div>`
  }
  // One way into the shop, flagged when something that helps is affordable.
  function garageButton() {
    const affordable = (price, balance) => price !== null && balance >= price
    const ready =
      UPGRADES.some(({ id }) => affordable(upgradeCost(id, profile.levels[id]), profile.bank)) ||
      DISCS.some(({ id, price }) => !profile.owned.includes(id) && affordable(price, profile.bank)) ||
      POWERS.some(({ id }) => affordable(powerCost(id, profile.powers[id]), profile.gems)) ||
      (profile.slots < MAX_SLOTS && affordable(slotCost(profile.slots), profile.gems))
    return button(
      'garage',
      icon('Wrench', 22) + ' Garage' + (ready ? '<i>!</i>' : ''),
      'fr-aqua fr-shop',
    )
  }
  const purse = () =>
    `<div class="fr-bank" title="Coins">${coin}<strong>${short(profile.bank)}</strong></div>
     <div class="fr-bank" title="Gems">${gem}<strong>${short(profile.gems)}</strong></div>`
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
    return `<h1 class="fr-title"><img src="./logo.webp" alt="Disc Golf Frenzy" draggable="false"></h1>`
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
    <div class="fr-best">${stat('Best journey', distance(profile.best.distance), 'best')}
      <div class="fr-loft">${button('lower', icon('Minus', 18), 'fr-round', 'aria-label="Throw lower"')}<small data-stat="sight"></small>${button('higher', icon('Plus', 18), 'fr-round', 'aria-label="Throw higher"')}</div>
    </div>
   </div>`
  }
  // Attached power-ups with a button, in the order they were clipped on.
  const useKeys = ['KeyE', 'KeyQ', 'KeyR']
  let moves = []
  function flightHud() {
    moves = profile.attached.map(powerById).filter((power) => power.active)
    return `<div class="fr-top fr-air">
     <div class="fr-count">${ring}<strong data-stat="rings">0</strong><div class="fr-chain" hidden><b data-stat="combo"></b><i></i></div></div>
     <div class="fr-run-range">
       <small class="fr-label">Journey</small>
       <strong data-stat="distance"></strong>
       <small data-stat="speed"></small>
       <div class="fr-party" hidden><b>Rainbow fever</b><i></i></div>
       <div class="fr-warp" hidden>
         <div><b data-stat="jump"></b> · <span data-stat="range"></span></div>
         <b data-stat="trick"></b>
       </div>
     </div>
     <div class="fr-side"><div class="fr-bank">${coin}<strong data-stat="coins"></strong></div>${run.powers.warp ? `<div class="fr-bank" title="Gems">${gem}<strong data-stat="gems"></strong></div>` : ''}${controls()}</div>
   </div>
   <div class="fr-drive">
     <div class="fr-steer">
       ${button('left', icon('ChevronLeft', 36), '', 'aria-label="Steer left"')}
       ${button('right', icon('ChevronRight', 36), '', 'aria-label="Steer right"')}
     </div>
     <div class="fr-thrust">
       <div class="fr-powers">
         ${moves
           .map(({ id, name, icon: symbol }, i) =>
             button(
               'use-' + id,
               `${icon(symbol, 24)}<span data-stat="use-${id}"></span>${uiKey(useKeys[i].slice(3))}`,
               'fr-purple fr-use',
               `aria-label="Use ${name}"`,
             ),
           )
           .join('')}
         ${button('use-fever', icon('Rainbow', 24) + '<span data-stat="use-fever"></span>' + uiKey('F'), 'fr-purple fr-use fr-rainbow', 'aria-label="Use Rainbow Fever"')}
       </div>
       ${button('slam', icon('ArrowDown', 28) + '<span data-stat="slam">Slam</span>' + uiKey('S'), 'fr-pink fr-slam')}
       ${button('boost', icon('Zap', 25) + '<span>Boost</span>' + uiKey('Space') + '<div class="fr-fuel"><i></i></div>', 'fr-aqua fr-boost')}
     </div>
   </div>`
  }
  // The road so far: lands already found, this throw, and what comes next.
  function journey(depth) {
    const far = Math.max(landAt(depth), landAt(depthOf(profile.best.distance)))
    const next = LANDS[landAt(depth) + 1]
    return `<div class="fr-journey"><p>You reached <b>${LANDS[landAt(depth)].name}</b>${next ? ` · Next: <b>${far > landAt(depth) ? next.name : '???'}</b> at ${distance(next.feet * 0.3048)}` : ''}</p>
      <div style="--at:${Math.min(1, depth / END)}">${LANDS.map((_, i) => `<i class="${i <= depth ? 'on' : i <= far ? 'seen' : ''}"></i>`).join('')}</div></div>`
  }
  function endHud() {
    const reached = landAt(run.depth)
    const discovered = reached > landAt(depthOf(best))
    const record = (key) => (prize.records.includes(key) ? '<i>NEW BEST</i>' : '')
    const action = run.jumps
      ? count(run.jumps, 'wormhole')
      : `${count(run.bounces, 'bounce')} · ${distance(run.peak)} high`
    return `<div class="fr-top">${banner()}<div class="fr-side">${purse()}${controls()}</div></div>
     <div class="fr-results"><section class="fr-bill">
       <div class="fr-finish">${discovered ? 'NEW LAND!' : prize.records.length ? 'NEW RECORD!' : 'NICE THROW!'}</div>
       <h2><small>Journey ${prize.records.includes('distance') ? '· New best' : ''}</small><span data-stat="reach">${distance(run.distance)}</span></h2>
       ${journey(run.depth)}
       <div class="fr-totals">
          <div>${icon('Trophy', 23)}${stat('Score', number(run.score), 'score')}${record('score')}</div>
          <div>${ring}${stat('Hoops', number(run.hoops), 'hoops')}${record('hoops')}</div>
          <div>${icon('Zap', 25)}${stat('Best chain', '×' + run.maxCombo, 'chain')}${record('combo')}</div>
       </div>
       <div class="fr-details">${run.time.toFixed(1)} s · ${action} · <span>Peak ${speed(run.peakSpeed)}</span></div>
       <div class="fr-earned"><span>${coin} +${short(prize.earned)}</span>${prize.gems ? `<span class="gem">${gem} +${number(prize.gems)}</span>` : ''}${prize.fevers ? `<span class="wild">${icon('Rainbow', 24)} +${number(prize.fevers)}</span>` : ''}</div>
       ${nextGoal()}
       <div class="fr-again">${button('again', icon('RotateCcw') + ' Same track', 'fr-light', 'title="Same track"')}${button('new', icon('Disc3', 24) + ' Throw again', 'fr-gold')}</div>
       ${garageButton()}
     </section></div>`
  }
  function render() {
    game.dataset.phase = phase
    look = outfit(save)
    hud.innerHTML = phase === 'over' ? endHud() : phase === 'flight' ? flightHud() : readyHud()
    cards = Object.fromEntries([...hud.querySelectorAll('[data-stat]')].map((e) => [e.dataset.stat, e]))
    for (const k of Object.keys(texts)) delete texts[k]
    if (phase === 'flight') {
      cards.chain = find('.fr-chain')
      cards.chainTime = find('.fr-chain i')
      cards.fuel = find('.fr-fuel i')
      cards.warp = find('.fr-warp')
      cards.party = find('.fr-party')
      cards.feverBtn = find('[data-fr=use-fever]')
      cards.partyTime = find('.fr-party i')
      cards.slamBtn = find('.fr-slam')
      cards.boostBtn = find('.fr-boost')
      for (const { id } of moves) cards['btn-' + id] = find(`[data-fr=use-${id}]`)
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
  // A single readiness check for the buttons, hotkeys and gamepad.
  function blocked(id) {
    if (run.gate || run.warp) return 'In transit'
    if (id === 'warp') {
      const toll = gateCost(run.jumps)
      if (run.gems < toll) return `Need ${toll} ${toll === 1 ? 'gem' : 'gems'}`
      if (!gateReady(run)) return 'Fly a little farther'
    } else if (id === 'fever') {
      if (run.feversSpent || run.fever) return 'One Fever per throw'
      if (!run.fevers) return 'No charges left'
    } else {
      if (run.fever) return 'Wait for Fever to end'
      if (id === 'rockets' && run.rocket) return 'Already burning'
      if (!run.uses[id]) return 'All used up'
    }
    return ''
  }
  function powerState(el, id, active) {
    const reason = blocked(id)
    if (el.title !== reason) {
      el.title = reason
      el.setAttribute('aria-disabled', String(!!reason))
    }
    el.classList.toggle('empty', !!reason && !active)
    el.classList.toggle('on', !!active)
  }
  function updateHud() {
    if (phase === 'charging' || phase === 'ready') {
      const pct = Math.round(power * 100)
      cards.chargeFill.style.width = pct + '%'
      text(
        'fire',
        phase === 'charging' ? (pct >= 98 ? 'PERFECT!' : pct + '%') : loaded() ? 'THROW!' : 'LOADING',
      )
      return
    }
    if (phase !== 'flight') return
    text('rings', number(run.hoops))
    text('coins', short(run.coins))
    text('distance', distance(run.distance))
    const w = run.warp
    // The tunnel closes one simulation tick before the first exit speed.
    const inTransit = w || (run.jumps > 0 && run.speed === 0 && !run.done)
    cards.distance.classList.toggle('long', run.distance > 30479.9)
    text('speed', inTransit ? 'IN WARP' : `DISC · ${speed(run.speed)}`)
    cards.warp.hidden = !w
    if (w) {
      text('jump', w.type === 'supernova' ? 'Supernova ×1.5' : 'Wormhole')
      text('range', LANDS[landAt(run.depth)].name)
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
    cards.chain.classList.toggle('recovering', run.recovering)
    const chainWindow = run.recovering ? 6 : 4
    cards.chainTime.style.transform = 'scaleX(' + clamp(run.comboTime / chainWindow, 0, 1) + ')'
    text('gems', short(run.gems))
    const { fever } = run
    feverTop = fever ? Math.max(feverTop, fever) : 0
    cards.party.hidden = !fever || !!w
    if (fever) cards.partyTime.style.transform = `scaleX(${fever / feverTop})`
    cards.feverBtn.hidden = !fever && !run.fevers
    powerState(cards.feverBtn, 'fever', fever)
    text(
      'use-fever',
      fever ? fever.toFixed(1) + 's' : run.feversSpent ? 'Used' : '×' + short(run.fevers),
    )
    for (const { id } of moves) {
      const el = cards['btn-' + id]
      const warping = id === 'warp' && (run.gate || w)
      const burning = id === 'rockets' && run.rocket > 0
      powerState(el, id, warping || (burning && !fever))
      let value = '×' + run.uses[id]
      if (id === 'warp')
        value = warping
          ? '···'
          : gateCost(run.jumps) + (untilSupernova(run.wormholes + run.jumps) === 1 ? ' ×1.5' : '')
      else if (burning && !fever) value = run.rocket.toFixed(1) + 's'
      text('use-' + id, value)
    }
    cards.slamBtn.classList.toggle('empty', !!w || !!run.gate || !!fever || !run.diveReady)
    cards.boostBtn.classList.toggle('empty', !w && (!!fever || run.fuel <= 0))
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
  function announce(label, extra = '', type = 'hoop', size = 1) {
    const el = document.createElement('div')
    el.className = 'fr-pop ' + type
    el.style.setProperty('--at', announcement++ % 2 === 0 ? '28%' : '72%')
    el.style.setProperty('--size', 1 + Math.min(size - 1, 9) * 0.09)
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
      // The counter shows single hoops. A chain gets louder with every link.
      if (type === 'hoop') {
        if (event.combo >= 2)
          announce(
            event.combo % 5 ? '×' + event.combo : event.combo + ' IN A ROW!',
            points,
            'chain',
            event.combo,
          )
      } else if (type === 'gem') announce('GEM!', '+1', type)
      else if (type === 'save') announce(captions.save, 'Next hoop +200', type)
      else if (type === 'bounce' && event.extra && event.extra !== 'fever')
        announce(event.extra === 'skip' ? 'SKIP SHOT!' : 'REBOUND!', points, 'slam')
      else if (captions[type] && type !== 'dive') announce(captions[type], points, type)
      if (
        [
          'hoop',
          'bomb',
          'rocket',
          'gate',
          'gem',
          'box',
          'trampoline',
          'rockets',
          'charge',
          'spring',
          'fever',
          'wild',
        ].includes(event.type)
      )
        pulseTime = clock + 0.17
    }
    const land = landAt(run.depth)
    if (land !== lastLand) {
      lastLand = land
      const found = land > landAt(depthOf(best))
      if (!run.warp) announce(LANDS[land].name, found ? 'NEW LAND DISCOVERED!' : '', 'zone')
      if (found) pulseTime = clock + 0.5
    } else if (!run.warp && !recordPassed && best > 0 && run.distance > best) {
      recordPassed = true
      announce('NEW BEST!', distance(run.distance), 'zone')
    }
    game.classList.toggle('fr-warping', !!run.warp)
    game.classList.toggle('fr-fever', run.fever > 0 && !run.warp)
    game.classList.toggle('fr-hot', clock < pulseTime || run.boosting || !!run.gate)
  }
  function trigger(id) {
    if (run.gate || run.warp) return
    if (id === 'fever' ? !run.fevers && !run.fever : !run.powers[id]) return
    const reason = blocked(id)
    if (reason) return announce(id === 'fever' ? 'RAINBOW FEVER' : powerById(id).name, reason, 'gem')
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
    run = createRun({ seed: course, ...loadout(save), angle, aim, power, flick })
    prize = null
    lastLand = lastRead = acc = announcement = pulseTime = 0
    recordPassed = false
    game.classList.remove('fr-hot', 'fr-warping', 'fr-fever')
    shouts.replaceChildren()
    render()
  }
  // Nobody throws before they can see where.
  const loaded = () => 'shown' in canvas.dataset
  function charge(source) {
    if (phase !== 'ready' || paused || modal.open || !loaded()) return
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
    run = createRun({ seed: course, ...loadout(save), angle, aim, power, flick })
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
    game.classList.remove('fr-hot', 'fr-warping', 'fr-fever')
    shouts.replaceChildren()
    render()
  }
  function refresh() {
    commit()
    if (phase === 'ready') run = createRun({ seed: course, ...loadout(save), angle, aim, power, flick })
    render()
  }
  function info() {
    const flying = phase === 'flight'
    const dialog = ctx.modal(
      flying ? 'Run paused' : 'How to play',
      `
     <div class="fr-info">
       <p><b>One throw. Go as far as you can.</b> Grab the disc, pull back for power and flick forward. A straight, fast flick adds speed. You can also hold Throw or Space and let go at full charge. Arrow keys set loft and aim.</p>
       <p>${ring}<span><b>Chain the hoops.</b> Steer with the arrows, A/D or a drag. Each hoop refills fuel. Miss one and the chain resets.</span></p>
       <p>${icon('Orbit', 36)}<span><b>Journey</b> tracks progress through the lands, including wormhole skips. <b>Disc</b> shows your speed along the track.</span></p>
       <p>${icon('Zap', 36)}<span><b>Hold Boost</b> or Space to climb. Press <b>Slam</b> or S to dive for a rebound. Land on bounce pads and poppers, and fly through blue swooshes.</span></p>
       <p>${coin}<span><b>Coins</b> buy discs and upgrades. Rarer discs multiply every coin you earn.</span></p>
       <p>${gem}<span><b>Gems</b> unlock powers and styles. Use E, Q or R for equipped powers. Press F or tap the rainbow to spend one Fever charge per throw.</span></p>
       <small>Gamepad · Left stick aims and steers. A throws and boosts. B slams. Y, X and RB use powers. Start pauses.</small>
     </div>
     <div class="dialog-footer">${flying ? button('exit', 'Give up', 'fr-light') : ''}${button('resume', flying ? 'Resume' : 'Got it', 'fr-gold')}</div>`,
    )
    dialog.querySelector('[data-fr=resume]').onclick = ctx.close
    const exit = dialog.querySelector('[data-fr=exit]')
    if (exit)
      exit.onclick = () => {
        ctx.close()
        reset(false)
      }
  }
  function showSettings() {
    const slider = (key, label) =>
      `<label>${label}<input type="range" min="0" max="100" step="5" data-set="${key}" value="${settings[key] * 100}"></label>`
    const choice = (key, label, options) =>
      `<label>${label}<select data-set="${key}">${options.map(([v, text]) => `<option value="${v}" ${settings[key] === v ? 'selected' : ''}>${text}</option>`).join('')}</select></label>`
    const toggle = (key, label) =>
      `<label>${label}<input type="checkbox" data-set="${key}" ${settings[key] ? 'checked' : ''}></label>`
    const dialog = ctx.modal(
      'Settings',
      `<div class="fr-settings">
        ${slider('music', 'Music')}${slider('sfx', 'Sound effects')}
        ${choice('units', 'Units', [
          ['ft', 'Feet and mph'],
          ['m', 'Meters and km/h'],
        ])}
        ${choice('quality', 'Graphics', [
          ['high', 'High'],
          ['low', 'Low'],
        ])}
        ${toggle('reduced', 'Reduce motion')}
        <small>Graphics change the next time you open the game.</small>
      </div>
      <div class="dialog-footer">${button('resume', 'Done', 'fr-gold')}</div>`,
    )
    dialog.querySelector('[data-fr=resume]').onclick = ctx.close
    for (const input of dialog.querySelectorAll('[data-set]'))
      input.onchange = () => {
        const { set } = input.dataset
        settings[set] =
          input.type === 'checkbox'
            ? input.checked
            : input.type === 'range'
              ? input.value / 100
              : input.value
        ctx.applySettings()
        commit()
        if (set === 'units') render()
      }
  }
  function pause(kind = 'help') {
    if (paused || modal.open) return
    cancel()
    clearControls()
    paused = true
    audio.pause()
    setScene('pause')
    if (kind === 'garage') showGarage(ctx, refresh)
    else if (kind === 'settings') showSettings()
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
      case 'help':
      case 'pause':
      case 'garage':
      case 'settings':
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
    if (e.target === canvas && phase === 'ready' && !swing && loaded()) {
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
    'KeyF',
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
    } else if (phase === 'over' && ['Space', 'Enter', 'KeyR'].includes(code)) reset(code !== 'KeyR')
    else if (phase !== 'flight' && code === 'KeyG') pause('garage')
    else if (code === 'Enter' || code === 'Space') charge(code)
    else if (phase === 'flight' && ['KeyS', 'ShiftLeft', 'ShiftRight', 'ArrowDown'].includes(code))
      dive = true
    else if (phase === 'flight' && code === 'KeyF') trigger('fever')
    else if (phase === 'flight' && useKeys.includes(code)) {
      const move = moves[useKeys.indexOf(code)]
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
    if (phase === 'flight' && down & 16) trigger('fever')
    if (phase === 'flight')
      [8, 4, 32].forEach((bit, i) => {
        const move = down & bit && moves[i]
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
        ...look,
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
