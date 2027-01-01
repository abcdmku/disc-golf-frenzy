import { arcade, buyUpgrade, selectSkin, upgradeCost, SKINS, UPGRADES } from './arcade-save.js'
import { jumpMeters } from './arcade-warp.js'
import { stats } from './discs.js'
import { discImage } from './cosmetics.js'
import { icon } from './graphics.js'
import './arcade-garage.css'

const number = (n) => n.toLocaleString('en-US')
export const garageBolt = `<svg class="fr-bolt" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="17" fill="#ef7d06" stroke="#2b144a" stroke-width="3"/><circle cx="20" cy="19" r="16" fill="#ffcb21" stroke="#fff285" stroke-width="2"/><path fill="#ff9305" d="M8 25A13 13 0 0 0 32 14Z"/><path d="M18 6h11l-7 10h7L13 33l4-11H10Z" stroke-width="2" stroke-linejoin="round" stroke="#8d4307" fill="#fff599"/></svg>`
const bolt = garageBolt.replace('fr-bolt', 'fg-bolt')
const price = (n) => `${bolt}${number(n)}<span class="sr-only"> bolts</span>`

// Sticker illustrations for the four launch upgrades. Draw the stock disc
// with its real cosmetics and use the rider renders for the other styles.
const stickers = {
  launch: `<g transform="rotate(-30 47 48)">
    <path fill="#5040a1" d="M13 30h57v37H13Q-1 47 13 30Z"/>
    <path fill="#897bfb" stroke="none" d="M14 34h41v6H11z"/>
    <rect x="20" y="27" width="47" height="42" rx="7" fill="#0ac8ff"/>
    <path fill="#a3f9ff" stroke="none" d="M25 31h32v6H25z"/>
    <path fill="#077fe0" stroke="none" d="M25 55h32v10H25z"/>
    <rect x="54" y="21" width="24" height="54" rx="8" fill="#ffa624"/>
    <path fill="#fff894" stroke="none" d="M58 27h13v8H58z"/>
    <ellipse cx="77" cy="48" rx="10" ry="26" fill="#ffe344"/>
    <ellipse cx="78" cy="48" rx="5" ry="16" fill="#45326b"/>
    <path stroke-width="3" fill="#ffef5e" d="m40 34-14 16h10l-5 13 17-17H38l9-12Z"/>
    <path stroke="#fbffff" stroke-width="3" d="M4 20h27M2 76h13M41 13h16"/>
  </g>`,
  bounce: `<g transform="rotate(12 48 48)">
    <path fill="#453a9e" d="M24 63h49l9 12v8H15v-8Z"/>
    <path fill="#958aff" d="M24 63h49l9 12H15Z"/>
    <path fill="none" stroke-width="13" d="m32 68 31-9-31-9 31-9-31-9"/>
    <path stroke="#45eafe" stroke-width="6" fill="none" d="m32 68 31-9-31-9 31-9-31-9"/>
    <path stroke="#e8ffff" stroke-width="3" d="m36 65 13-4M36 47l13-4"/>
    <path fill="#ea2787" d="M14 24h68v10c0 11-68 11-68 0Z"/>
    <ellipse cx="48" cy="24" rx="34" ry="9" fill="#ff9cc9"/>
    <ellipse cx="48" cy="24" rx="17" ry="4" fill="#ff3e89" stroke-width="2"/>
    <path stroke="#fff" stroke-width="4" d="m4 18 4-8m76-2 5 7M6 38l4 9"/>
  </g>`,
  boost: `<g transform="rotate(39 48 48)">
    <path fill="#ff6a1a" d="M35 61q-4 15 13 34Q66 73 61 61Z"/>
    <path fill="#fff989" stroke="none" d="M42 66h13l-7 20z"/>
    <path fill="#e52c62" d="M36 39Q19 45 21 71l21-11h12l21 11Q77 45 60 39Z"/>
    <path fill="#453c92" d="M37 55h22l3 11H34Z"/>
    <path fill="#f9ffff" d="M48 3Q23 22 36 59h24Q73 22 48 3Z"/>
    <path fill="#bddaff" stroke="none" d="M50 16q10 18 0 41h9q6-19-2-36Z"/>
    <path fill="#ff3f58" d="M48 3Q39 11 35 22h26Q57 11 48 3Z"/>
    <circle cx="48" cy="37.5" r="8.5" fill="#31dffc"/>
    <path stroke="#fff" d="m45 36 2-2"/>
    <path stroke="#ffce24" d="M22 81v-4M73 76v9"/>
  </g>`,
  magnet: `<g transform="rotate(36 48 48)">
    <path fill="#e32657" d="M15 16h20v36a13 13 0 0 0 26 0V16h20v36a33 33 0 0 1-66 0Z"/>
    <path stroke="#ff8397" stroke-width="5" fill="none" d="M22 31v21q1 12 10 19M68 31v20"/>
    <path fill="#ff3e6d" stroke="none" d="M26 31h7v23q4 15 20 12 11-2 14-15V34h6v18q-1 20-25 21-17 0-22-19Z"/>
    <path fill="#6befff" d="M15 16h20v16H15zm46 0h20v16H61Z"/>
    <path stroke="#fff" d="M20 23v3m46-3v3"/>
    <path fill="#ffe54b" stroke-width="3" d="m51 3-14 24h9l-2 15 15-25h-9Z"/>
  </g>`,
}
const colors = { launch: '#48e5ff', bounce: '#ff83c6', boost: '#ffbd45', magnet: '#57edbc' }
function sticker(id) {
  return `<svg class="fg-sticker" aria-hidden="true" viewBox="0 0 96 96" fill="none" stroke="#271c50" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">${stickers[id]}</svg>`
}

const drive = UPGRADES.find(({ id }) => id === 'drive')
const parts = UPGRADES.filter(({ id }) => id !== 'drive')
const marks = (max, render) => Array.from({ length: max }, (_, i) => render(i + 1)).join('')
const distance = (ctx, metres) =>
  ctx.save.settings.units === 'm'
    ? number(Math.round(metres)) + ' m'
    : number(Math.round(metres / 0.3048)) + ' ft'

// The eight lights on the reactor fill as you buy levels.
function reactor(level) {
  return `<svg class="fg-sticker" aria-hidden="true" viewBox="0 0 200 200" stroke-linejoin="round" stroke-linecap="round" fill="none">
    <defs>
      <radialGradient id="fg-core">
        <stop stop-color="#fff"/><stop offset=".35" stop-color="#77fbff"/>
        <stop offset=".7" stop-color="#0c6ff7"/><stop offset="1" stop-color="#290c82"/>
      </radialGradient>
      <linearGradient id="fg-rim" x1="0" y1="0" x2="0.4" y2="1">
        <stop stop-color="#fff"/><stop offset=".4" stop-color="#b5ceff"/>
        <stop offset=".41" stop-color="#9b8fee"/><stop offset="1" stop-color="#5445aa"/>
      </linearGradient>
    </defs>
    <g fill="#fff">
      <path d="m33 26 3 12 11 2-11 3-3 12-3-12-11-3 11-2zm123 126 3 12 11 3-11 3-3 12-3-12-11-3 11-3zM167 26l2 7 6 2-6 2-2 7-2-7-6-2 6-2z"/>
      <circle cx="28" cy="154" r="2"/><circle cx="137" cy="16" r="2"/>
    </g>
    <path d="M-1 100a101 26 0 0 1 202 0" transform="rotate(-27 100 100)" stroke="#ff83ed" stroke-width="3"/>
    <circle cx="100" cy="104" r="73" fill="#443597" stroke="#1e104b" stroke-width="5"/>
    <circle cx="100" cy="100" r="72" fill="url(#fg-rim)" stroke="#1e104b" stroke-width="4"/>
    <circle cx="100" cy="100" r="61" fill="#311978" stroke="#1e104b" stroke-width="5"/>
    <g class="fg-rotor">
      ${marks(
        drive.maxLevel,
        (
          n,
        ) => `<g transform="rotate(${((n - 1) * 360) / drive.maxLevel} 100 100)" stroke="#1e104b" stroke-width="4">
        <path d="M85 20h30l6 10-7 20-14 5-14-5-7-20Z" fill="#f24692"/>
        <path d="M85 20h30l6 10-6 6H85l-6-6Z" fill="url(#fg-rim)" stroke-width="3"/>
        <path d="M90 27h20" stroke="#fff" stroke-width="3"/>
        <path d="M91 39h18l-3 9H94Z" fill="${n <= level ? '#fff435' : '#4b2071'}" stroke-width="2"/>
        <path d="M128 41l-4 9" stroke="#1e104b" stroke-width="4"/>
      </g>`,
      )}
    </g>
    <circle cx="100" cy="100" r="47" fill="url(#fg-core)" stroke="#160c42" stroke-width="6"/>
    <circle cx="100" cy="100" r="47" stroke="#51f4ff" stroke-width="3"/>
    <g stroke="#89ffff" stroke-width="3" class="fg-swirl">
      ${marks(4, (n) => `<path transform="rotate(${n * 90} 100 100)" d="M96 105q-13-40 30-34q-22-13-41-5"/>`)}
    </g>
    <path d="M100 62l8 28 28 10-28 9-8 30-9-30-29-9 29-10Z" fill="#fff" />
    <g transform="rotate(-27 100 100)">
      <path d="M-1 100a101 26 0 0 0 202 0" stroke="#ff5acc" stroke-width="5"/>
      <path d="M-1 100a101 26 0 0 0 202 0" stroke="#fff2ff" stroke-width="2"/>
    </g>
    <path d="m49 129 4 16 16 4-16 4-4 16-4-16-16-4 16-4Z" fill="#fff"/>
  </svg>`
}

function warpOffer(ctx, a) {
  const level = a.levels.drive
  const cost = upgradeCost('drive', level)
  const { maxLevel } = drive
  const range = (n) => distance(ctx, jumpMeters(n))
  const target = cost === null ? level : level + 1
  return `<div class="fg-hero fg-warp">
    <div class="fg-showcase">${reactor(level)}</div>
    <div class="fg-offer">
      <strong>${cost === null ? 'Max level' : 'Level ' + target} · Base jump</strong>
      <h3>${range(target)}</h3>
      <p>${cost === null ? 'Supernovas double your jump!' : level ? 'Current jump · ' + range(level) : 'Jump automatically at full charge.'}</p>
      <button class="fg-action" data-garage-buy ${cost === null || cost > a.bank ? 'disabled' : ''}>${cost === null ? icon('Crown', 18) + ' Maxed' : (level ? 'Upgrade ' : 'Install ') + price(cost)}</button>
      ${cost === null ? '' : `<p class="fg-help">${cost > a.bank ? number(cost - a.bank) + ' more bolts needed' : number(a.bank - cost) + ' bolts left after upgrade'}</p>`}
    </div>
    <div class="fg-drive-track">
      <div><span>Level ${level} / ${maxLevel}</span><span>Level ${maxLevel} · ${range(maxLevel)}</span></div>
      <div aria-hidden="true">${marks(maxLevel, (n) => `<i class="${n <= level ? 'on' : n === target ? 'next' : ''}">${n}</i>`)}</div>
    </div>
  </div>`
}

function upgrades(a) {
  return `<div class="fg-grid">${parts
    .map(({ id, name, description, maxLevel }) => {
      const level = a.levels[id],
        cost = upgradeCost(id, level)
      const action = cost === null ? 'Maxed' : cost > a.bank ? 'View' : 'Upgrade'
      return `<article class="fg-card" style="--accent:${colors[id]}">
      <div class="fg-picture">${sticker(id)}</div>
      <div class="fg-detail"><h3>${name}</h3><p>${description}</p></div>
      <div class="fg-level">LV ${level} / ${maxLevel}
        <div aria-hidden="true">${marks(maxLevel, (n) => `<i class="${n <= level ? 'on' : ''}"></i>`)}</div>
      </div>
      <button class="fg-action" data-upgrade="${id}" aria-label="${action} ${name}${cost === null ? '' : ', ' + cost + ' bolts'}" ${cost === null ? 'disabled' : cost > a.bank ? 'data-short' : ''}>
        ${cost === null ? icon('Check', 16) + 'Maxed' : (cost > a.bank ? icon('Lock', 15) : icon('ArrowUp', 17)) + price(cost)}
      </button>
    </article>`
    })
    .join('')}</div>`
}

const rider = (id, stock) =>
  `<img class="fg-${id}" alt="" draggable="false" src="${id === 'stock' ? stock : import.meta.env.BASE_URL + 'arcade/skins/' + id + '.webp'}">`
function styles(a, skin, stock) {
  const { name, id, color, description, price: cost } = skin
  const equipped = a.skin === id,
    owned = a.owned.includes(id)
  const action = equipped
    ? `${icon('Check', 18)} Equipped`
    : owned
      ? 'Equip'
      : `Buy & equip ${price(cost)}`
  return `<div class="fg-hero fg-stage" style="--accent:${color}">
    <div class="fg-showcase">${rider(id, stock)}</div>
    <div class="fg-offer">
      <h3>${name}</h3>
      <p>${description}</p>
      <button class="fg-action" ${owned ? 'data-garage-equip' : 'data-garage-buy'} ${equipped || (!owned && cost > a.bank) ? 'disabled' : ''}>${action}</button>
      ${!owned && cost > a.bank ? `<p class="fg-help">${number(cost - a.bank)} more bolts to unlock</p>` : ''}
    </div>
  </div>
  <div class="fg-choices" role="group" aria-label="Preview a style">${SKINS.map(
    (item) =>
      `<button data-skin="${item.id}" aria-label="${item.name}, ${a.skin === item.id ? 'equipped' : a.owned.includes(item.id) ? 'owned' : item.price + ' bolts'}" aria-pressed="${id === item.id}" style="--accent:${item.color}">
      ${rider(item.id, stock)}
      <span>${a.skin === item.id ? icon('Check', 15) : a.owned.includes(item.id) ? 'Owned' : price(item.price)}</span>
    </button>`,
  ).join('')}</div>`
}

function upgradeOffer(a, item) {
  const { name, id, description } = item
  const level = a.levels[id],
    cost = upgradeCost(id, level)
  return `<div class="fg-hero fg-review" style="--accent:${colors[id]}">
    <div class="fg-showcase">${sticker(id)}</div>
    <div class="fg-offer">
      <h3>${name}</h3>
      <strong>Level ${level} → ${level + 1}</strong>
      <p>${description}</p>
      <button class="fg-action" data-garage-buy ${cost > a.bank ? 'disabled' : ''}>Upgrade ${price(cost)}</button>
      <p class="fg-help">${cost > a.bank ? number(cost - a.bank) + ' more bolts needed' : number(a.bank - cost) + ' bolts left after upgrade'}</p>
    </div>
    <button data-garage-back>${icon('ArrowLeft', 17)} All upgrades</button>
  </div>`
}

function bests(ctx, a) {
  const { best } = a
  return `<footer class="fg-records" aria-label="Personal bests">
    <span>${icon('Trophy', 19)} Bests</span>
    ${[
      ['Score', number(best.score)],
      ['Distance', distance(ctx, best.distance)],
      ['Hoops', number(best.hoops)],
      ['Combo', '×' + number(best.combo)],
    ]
      .map(([label, value]) => `<div>${label}<strong>${value}</strong></div>`)
      .join('')}
  </footer>`
}

export function showGarage(ctx, refresh, tab = 'upgrades') {
  const a = arcade(ctx.save)
  const dialog = ctx.modal('Garage', `<section class="fg-garage"></section>`)
  const root = dialog.querySelector('.fg-garage')
  const balance = dialog.ownerDocument.createElement('span')
  balance.className = 'fg-balance'
  dialog.querySelector('.dialog-header h2').after(balance)
  let preview = SKINS.find((s) => s.id === a.skin)
  let active = null,
    stock
  function draw(focus, message = '') {
    const showStyles = tab === 'styles'
    const showDrive = tab === 'drive'
    const tip = showStyles
      ? 'Styles change your look. Your upgrades carry over.'
      : showDrive
        ? 'Fly through hoops to charge. Hold Boost in warp for 50% longer jumps!'
        : 'Finish a run to bank bolts for permanent upgrades.'
    if (showStyles) stock ??= discImage(stats(ctx.save), 384)
    balance.innerHTML = price(a.bank)
    root.innerHTML = `
      <div class="fg-tabs" role="group" aria-label="Garage sections">
        <button data-garage-tab="upgrades" aria-pressed="${!showStyles && !showDrive}">${icon('Gauge', 21)} Upgrades</button>
        <button data-garage-tab="drive" aria-pressed="${showDrive}">${icon('Zap', 21)} ${drive.name}</button>
        <button data-garage-tab="styles" aria-pressed="${showStyles}">${icon('Palette', 21)} Styles</button>
      </div>
      ${showStyles ? styles(a, preview, stock) : showDrive ? warpOffer(ctx, a) : active ? upgradeOffer(a, active) : upgrades(a)}
      <p role="status" class="fg-caption${message ? ' fg-success' : ''}">${message || tip}</p>
      ${bests(ctx, a)}
      <p class="fg-totals">${number(a.runs)} ${a.runs === 1 ? 'run' : 'runs'} · ${number(a.bank + a.spent)} bolts earned · ${number(a.spent)} spent</p>
    `
    if (focus) {
      const target = root.querySelector(focus) ?? root.querySelector('[aria-pressed=true]')
      target.focus({ preventScroll: true })
      // A confirmation panel can be much shorter than the list it replaces.
      // Keep the price visible on short landscape displays.
      if (active) dialog.scrollTop = 0
      else target.scrollIntoView({ block: 'nearest' })
    }
  }
  root.onclick = (e) => {
    const button = e.target.closest('button')
    if (!button || button.disabled) return
    const data = button.dataset
    if (data.garageTab) {
      tab = data.garageTab
      active = null
      draw(`[data-garage-tab="${tab}"]`)
    } else if (data.upgrade) {
      active = UPGRADES.find((x) => x.id === data.upgrade)
      draw('[data-garage-back]')
    } else if ('garageBack' in data) {
      const id = active.id
      active = null
      draw(`[data-upgrade="${id}"]`)
    } else if (data.skin) {
      preview = SKINS.find((s) => s.id === data.skin)
      draw(`[data-skin="${preview.id}"]`)
    } else if ('garageBuy' in data || 'garageEquip' in data) {
      const selection = tab === 'drive' ? drive : active
      const changed = selection ? buyUpgrade(ctx.save, selection.id) : selectSkin(ctx.save, preview.id)
      if (!changed) return
      const message =
        tab === 'drive'
          ? `Level ${a.levels.drive} online! Hold Boost in warp for 50% longer jumps!`
          : selection
            ? `${selection.name} upgraded to level ${a.levels[selection.id]}!`
            : `${preview.name} equipped!`
      const focus =
        tab === 'drive'
          ? '[data-garage-tab="drive"]'
          : active
            ? `[data-upgrade="${active.id}"]`
            : `[data-skin="${preview.id}"]`
      active = null
      ctx.sound('xp')
      refresh()
      draw(focus + ':enabled', message)
      const reward = root.querySelector(focus).closest('.fg-card') || root.querySelector('.fg-showcase')
      reward.classList.add('fg-unlocked')
      reward.scrollIntoView({ block: 'nearest' })
    }
  }
  draw()
  return dialog
}
