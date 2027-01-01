import './base.css'
import { art, icon, money } from './graphics.js'
import { load, fresh, persist } from './save.js'
import { syncAchievements } from './progress.js'
import { stats, equip } from './discs.js'
import { setupAudio, updateAudio, sound, setScene, unlockAudio } from './audio.js'
import { hub, worlds } from './campaign.js'
import { settings, guide } from './settings.js'
import { shop, bag } from './shop.js'
import { designer } from './cosmetics.js'
import { training, practice } from './training.js'
import { profile } from './profile.js'
import { challengesScreen } from './challenges.js'
import { story } from './story.js'
import './home.css'
import './campaign.css'
import './shop.css'
import './training.css'
import './cosmetics.css'
import './profile.css'
import './challenges.css'
import './story.css'
import './play.css'
import './field.css'

const debug = new URLSearchParams(location.search).get('debug') === '1'
const save = debug ? fresh() : load()
const root = document.querySelector('#app')
const dialog = document.querySelector('#dialog')
const notice = document.querySelector('#toast')
let cleanup,
  route,
  routeData,
  toastTimeout,
  navigation = 0,
  backAction
const routes = {
  home,
  hub,
  worlds,
  settings,
  shop,
  bag,
  designer,
  training,
  practice,
  profile,
  challenges: challengesScreen,
  story,
}

function toast(text) {
  clearTimeout(toastTimeout)
  notice.textContent = text
  notice.classList.add('show')
  toastTimeout = setTimeout(() => notice.classList.remove('show'), 3200)
}

function applySettings() {
  document.documentElement.style.fontSize = 16 * save.settings.scale + 'px'
  document.documentElement.classList.toggle('reduce', save.settings.reduced)
  updateAudio(save.settings)
}
function commit() {
  const awards = syncAchievements(save)
  if (awards.length)
    toast(
      'Achievement unlocked · ' + awards[0].name + (awards.length > 1 ? ' +' + (awards.length - 1) : ''),
    )
  for (const el of root.querySelectorAll('.wallet')) el.innerHTML = balances()
  if (!debug && !persist(save)) {
    toast('Couldn’t save. Check browser storage or reload the latest save.')
    return false
  }
  return true
}
function close() {
  dialog.close()
  dialog.replaceChildren()
}
function modal(title, html) {
  close()
  dialog.innerHTML = `<div class="dialog-header"><h2 id="dialog-heading"></h2><button aria-label="Close" class="btn small icon light" data-close>${icon('X')}</button></div>${html}`
  dialog.querySelector('h2').textContent = title
  dialog.showModal()
  dialog.scrollTop = 0
  return dialog
}
function confirm(title, html, callback, label = 'Confirm') {
  modal(
    title,
    html +
      `<div class="dialog-footer"><button class="btn light" data-close>Cancel</button><button class="btn gold" data-approve>${label}</button></div>`,
  )
  dialog.querySelector('[data-approve]').onclick = () => {
    close()
    callback()
  }
}
dialog.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) close()
  else if (e.target === dialog) {
    const { left, right, top, bottom } = dialog.getBoundingClientRect()
    if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) close()
  }
})

function balances() {
  return `<span>${art('coin')}${money(save.cash)}</span><span>${art('gem')}${save.gems}</span>`
}
const wallet = () =>
  `<button title="Open wallet" aria-label="Open wallet" class="wallet bounce" data-nav="wallet">${balances()}</button>`
const roundButton = (action, name, label) =>
  `<button aria-label="${label}" title="${label}" class="round-btn bounce" data-nav="${action}">${icon(name, 26)}</button>`
function screen(title, html, back = routeData.back || 'hub') {
  backAction = typeof back === 'function' ? back : () => go(back)
  root.innerHTML = `<section class="app-view"><header class="app-header">
    ${roundButton('back', back === 'home' ? 'House' : 'ArrowLeft', back === 'home' ? 'Home' : 'Back')}
    <h1>${title}</h1>
    ${wallet()}${route === 'settings' ? '' : roundButton('settings', 'Settings', 'Settings')}
  </header><div class="app-scroll"><div class="content">${html}</div></div></section>`
}

function changeMode(mode) {
  save.mode = mode
  if (mode === 'realistic' && stats(save).cyborg) {
    equip(save, 'skip')
    toast('Switched to Skip. Cyborg discs are for Power Golf only.')
  }
  commit()
}

async function go(next, data = {}) {
  if (next === 'play') {
    const { round, resume } = data
    if (!resume && save.round && round.kind !== 'practice' && !data.replace) {
      return confirm(
        'Replace saved round?',
        `<p>You have a round in progress at <strong>${save.round.round.name}</strong>. Starting this round will replace it.</p>`,
        () => go('play', { ...data, replace: true }),
        'Start round',
      )
    }
    if (save.mode !== round.mode || (round.mode === 'realistic' && stats(save).cyborg))
      changeMode(round.mode)
  }
  const token = ++navigation
  close()
  if (typeof cleanup === 'function') cleanup()
  cleanup = backAction = null
  route = next
  routeData = data
  root.dataset.page = next
  setScene(next)
  if (next === 'arcade') {
    root.innerHTML = '<div class="home loading"><span>Loading the cannon…</span></div>'
    try {
      const { playArcade } = await import('./arcade.js')
      if (token === navigation) cleanup = playArcade(ctx, data)
    } catch (error) {
      console.error(error)
      if (token === navigation) {
        go('home')
        toast('Couldn’t open Frenzy. Reload the game and try again.')
      }
    }
  } else if (next === 'play') {
    root.innerHTML = '<div class="home loading"><span>Walking to the tee…</span></div>'
    let module
    try {
      module = await import('./play.js')
    } catch (err) {
      if (token === navigation) {
        go('hub')
        toast('Couldn’t load the course. Check your connection and try again.')
      }
      console.error(err)
      return
    }
    if (token === navigation) cleanup = module.play(ctx, data.round, data.resume, data.retry)
  } else cleanup = routes[next](ctx, data)
}
const ctx = {
  root,
  save,
  go,
  commit,
  toast,
  icon,
  money,
  sound,
  screen,
  modal,
  close,
  confirm,
  changeMode,
  applySettings,
  distance: (m) => (save.settings.units === 'm' ? Math.round(m) + ' m' : Math.round(m / 0.3048) + ' ft'),
}

function home() {
  const mute = save.settings.muted
  root.innerHTML = `<section class="home">
    <div class="home-tools top-actions">${wallet()}${roundButton('mute', mute ? 'VolumeX' : 'Volume2', mute ? 'Unmute' : 'Mute')}${roundButton('settings', 'Settings', 'Settings')}</div>
    <div class="home-main">
      <h1><img src="./logo.webp" alt="Disc Golf Frenzy" draggable="false" fetchpriority="high"></h1>
      <nav class="home-menu" aria-label="Main menu">
        <button class="home-choice primary" data-nav="start">${art('play')}<span>${save.round ? 'Continue' : 'Play'}</span>${icon('ChevronsRight')}</button>
        <button class="home-choice arcade-entry" data-nav="arcade">${art('rocket')}<span>Frenzy Arcade</span>${icon('ChevronsRight')}</button>
        <button class="home-choice" data-nav="challenges">${art('cup')}<span>Challenges</span>${icon('ChevronRight')}</button>
        <div class="home-pair"><button class="home-choice" data-nav="bag">${art('bag')}<span>Disc bag</span></button>
        <button class="home-choice" data-nav="shop">${art('egg')}<span>Shop</span></button></div>
      </nav>
    </div>
    <div class="home-footer">
      <button class="text-btn bounce" data-nav="intro">${icon('Clapperboard')} Watch intro</button>
      <button class="text-btn bounce" data-nav="guide">${icon('CircleHelp')} How to play</button>
    </div>
  </section>`
}
function navigate(action) {
  if (action === 'back') return backAction?.()
  if (action === 'mute') {
    save.settings.muted = !save.settings.muted
    applySettings()
    commit()
    return home()
  }
  if (action === 'start') return go(save.seenIntro ? 'hub' : 'story')
  if (action === 'intro') return go('story', { back: 'home' })
  if (action === 'guide') return guide(ctx)
  if (action === 'wallet') {
    if (route === 'profile') return go('profile', { ...routeData, tab: 'wallet' })
    const from = route,
      params = routeData
    return go('profile', { tab: 'wallet', back: () => go(from, params) })
  }
  if (action === 'settings') {
    const from = route,
      params = routeData
    return go('settings', { back: () => go(from, params) })
  }
  go(action, route === 'home' ? { back: 'home' } : {})
}
document.addEventListener('pointerdown', unlockAudio, { passive: true })
document.addEventListener('keydown', (e) => {
  unlockAudio()
  if (dialog.open || e.repeat || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return
  if (e.key === 'Escape' && backAction) {
    e.preventDefault()
    backAction()
  }
  if (route === 'home' && ['Enter', ' '].includes(e.key) && document.activeElement === document.body) {
    e.preventDefault()
    navigate('start')
  }
})
document.addEventListener(
  'click',
  (e) => {
    if (e.target.closest('button:enabled') && route !== 'play') sound('click')
  },
  true,
)
root.addEventListener('click', (e) => {
  const button = e.target.closest('[data-nav]')
  if (button) navigate(button.dataset.nav)
})
setupAudio(save.settings)
applySettings()
const launchArcade =
  location.pathname.endsWith('/frenzy.html') || new URLSearchParams(location.search).has('frenzy')
go(launchArcade ? 'arcade' : 'home', { back: 'home' })
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('./sw.js')
    .catch(() => toast('Offline play is unavailable in this browser.'))
}
if (debug) Promise.all([import('./debug.js'), import('./debug.css')]).then(([m]) => m.initDebug(ctx))
