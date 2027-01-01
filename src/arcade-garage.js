import {
  MAX_SLOTS,
  UPGRADES,
  arcade,
  attachPower,
  buyPower,
  buySlot,
  buyUpgrade,
  powerCost,
  resetArcade,
  selectDisc,
  slotCost,
  upgradeCost,
} from './arcade-save.js'
import { DISCS, RARITY_COLORS } from './arcade-discs.js'
import { POWERS, powerById } from './arcade-powers.js'
import { jumpMeters, untilSupernova } from './arcade-warp.js'
import { stats } from './discs.js'
import { discImage } from './cosmetics.js'
import { icon } from './graphics.js'
import './arcade-garage.css'

const number = (n) => Math.round(n).toLocaleString('en-US')
// 950 · 12.5K · 1.25M · 340B. Always rounds down, so a price never looks met early.
export function short(n) {
  if (n < 10000) return number(n)
  const tier = Math.min(4, Math.floor(Math.log10(n) / 3))
  const scaled = n / 1000 ** tier
  const step = scaled < 10 ? 100 : scaled < 100 ? 10 : 1
  return Math.floor(scaled * step + 1e-9) / step + 'KMBT'[tier - 1]
}
export const garageCoin = `<svg class="fr-bolt" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="17" fill="#ef7d06" stroke="#2b144a" stroke-width="3"/><circle cx="20" cy="19" r="16" fill="#ffcb21" stroke="#fff285" stroke-width="2"/><path fill="#ff9305" d="M8 25A13 13 0 0 0 32 14Z"/><path d="M18 6h11l-7 10h7L13 33l4-11H10Z" stroke-width="2" stroke-linejoin="round" stroke="#8d4307" fill="#fff599"/></svg>`
export const garageCore = `<svg class="fr-core" viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(-24 20 20)" fill="none" stroke="#2b144a" stroke-width="6"/><ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(-24 20 20)" fill="none" stroke="#ffc247" stroke-width="3"/><path d="M20 2l8 11-2 13-6 12-6-12-2-13z" fill="#8a2bff" stroke="#2b144a" stroke-width="3" stroke-linejoin="round"/><path d="M20 4l6 9-6 4z" fill="#f0a8ff"/><path d="M20 4l-6 9 6 4z" fill="#c86bff"/><path d="M20 17l6-4-1.500 12L20 35z" fill="#a23bff"/><path d="M5 25a17 7 -24 0 0 31-12" fill="none" stroke="#ffe08a" stroke-width="2.500"/></svg>`
const coins = (n) => `${garageCoin}${short(n)}<span class="sr-only"> coins</span>`
const cores = (n) => `${garageCore}${short(n)}<span class="sr-only"> Warp Cores</span>`
const base = import.meta.env.BASE_URL
const picture = (path) =>
  `<img src="${base}arcade/${path}.webp" alt="" draggable="false" loading="lazy">`
const pips = (level, max) =>
  `<div class="fg-pips" aria-hidden="true">${Array.from({ length: max }, (_, i) => `<i class="${i < level ? 'on' : ''}"></i>`).join('')}</div>`
const badge = (rarity) =>
  `<span class="fg-rarity" data-rarity="${rarity}" style="--tier:${RARITY_COLORS[rarity]}">${rarity}</span>`
const buy = (data, label, affordable, extra = '') =>
  `<button class="fg-buy ${affordable ? '' : 'short'}" ${data} ${affordable ? '' : 'aria-disabled="true"'} ${extra}>${label}</button>`

const ratings = [
  ['speed', 'Speed'],
  ['glide', 'Glide'],
  ['bounce', 'Bounce'],
  ['steer', 'Steering'],
]

function discs(a, chosen, stock) {
  const image = (id) =>
    id === 'stock' ? `<img src="${stock}" alt="" draggable="false">` : picture('skins/' + id)
  const owned = a.owned.includes(chosen.id)
  const action =
    a.skin === chosen.id
      ? `<button class="fg-buy owned" disabled>${icon('Check', 18)} In your hand</button>`
      : owned
        ? `<button class="fg-buy" data-throw>Throw this</button>`
        : buy('data-throw', coins(chosen.price), a.bank >= chosen.price)
  return `<div class="fg-stage" style="--tier:${RARITY_COLORS[chosen.rarity]}">
    <div class="fg-stage-art">${image(chosen.id)}</div>
    <div class="fg-stage-info">
      ${badge(chosen.rarity)}
      <h3>${chosen.name}</h3>
      <p>${chosen.description}</p>
      <strong class="fg-multiplier">×${chosen.coins} coins</strong>
      <dl>${ratings.map(([key, label]) => `<div><dt>${label}</dt><dd aria-label="${chosen.stats[key]} out of 10"><i style="width:${chosen.stats[key] * 10}%"></i></dd></div>`).join('')}</dl>
      ${action}
    </div>
  </div>
  <div class="fg-discs" role="group" aria-label="Discs">${DISCS.map((d) => {
    const mine = a.owned.includes(d.id)
    return `<button data-disc="${d.id}" aria-pressed="${d.id === chosen.id}" class="${mine ? 'mine' : ''}" style="--tier:${RARITY_COLORS[d.rarity]}" aria-label="${d.name}, ${d.rarity}, ${a.skin === d.id ? 'in your hand' : mine ? 'owned' : number(d.price) + ' coins'}">
      ${image(d.id)}<span>${a.skin === d.id ? icon('Check', 15) : mine ? 'Owned' : coins(d.price)}</span>
    </button>`
  }).join('')}</div>`
}

function upgrades(a) {
  return `<div class="fg-list">${UPGRADES.map(({ id, name, description, maxLevel }) => {
    const level = a.levels[id],
      cost = upgradeCost(id, level)
    return `<article class="fg-row">
      <div class="fg-icon">${picture('powers/' + id)}</div>
      <div class="fg-text"><h3>${name}</h3><p>${description}</p>${pips(level, maxLevel)}</div>
      ${
        cost === null
          ? `<button class="fg-buy owned" disabled>${icon('Check', 16)} Max</button>`
          : buy(
              `data-upgrade="${id}"`,
              coins(cost),
              a.bank >= cost,
              `aria-label="Upgrade ${name}, ${number(cost)} coins"`,
            )
      }
    </article>`
  }).join('')}</div>`
}

function powers(a, distance) {
  const next = slotCost(a.slots)
  const slots = Array.from({ length: MAX_SLOTS }, (_, i) => {
    const power = powerById(a.attached[i])
    if (power)
      return `<button class="fg-slot full" data-attach="${power.id}" aria-label="Remove ${power.name}">${picture('powers/' + power.id)}<span>${power.name}</span></button>`
    if (i < a.slots) return `<div class="fg-slot">${icon('Plus', 22)}<span>Empty slot</span></div>`
    return i === a.slots
      ? `<button class="fg-slot locked ${a.cores >= next ? '' : 'short'}" data-slot ${a.cores >= next ? '' : 'aria-disabled="true"'}>${icon('Lock', 20)}<span>${cores(next)}</span></button>`
      : `<div class="fg-slot locked">${icon('Lock', 20)}<span>Locked</span></div>`
  })
  const effect = (power, level) =>
    power.id === 'warp' ? distance(jumpMeters(level)) + ' wormholes' : power.levels[level - 1]
  return `<div class="fg-slots" role="group" aria-label="Attached power-ups">${slots.join('')}</div>
  <div class="fg-list two">${POWERS.map((power) => {
    const { id, name, rarity, description, prices } = power
    const level = a.powers[id],
      cost = powerCost(id, level),
      on = a.attached.includes(id)
    return `<article class="fg-row ${level ? '' : 'new'}" style="--tier:${RARITY_COLORS[rarity]}">
      <div class="fg-icon">${picture('powers/' + id)}</div>
      <div class="fg-text">
        <h3>${name}</h3>${badge(rarity)}
        <p>${description}${id === 'warp' && level ? ` Supernova in ${untilSupernova(a.wormholes)}.` : ''}</p>
        <p class="fg-effect">${level ? effect(power, level) : ''}${level && cost !== null ? ' → ' : ''}${cost === null ? '' : effect(power, level + 1)}</p>
        ${pips(level, prices.length)}
      </div>
      <div class="fg-actions">
        ${level ? `<button class="fg-clip" data-attach="${id}" aria-pressed="${on}">${on ? 'Remove' : 'Attach'}</button>` : ''}
        ${
          cost === null
            ? `<button class="fg-buy owned" disabled>${icon('Check', 16)} Max</button>`
            : buy(
                `data-power="${id}"`,
                cores(cost),
                a.cores >= cost,
                `aria-label="${level ? 'Upgrade' : 'Unlock'} ${name}, ${cost} Warp Cores"`,
              )
        }
      </div>
    </article>`
  }).join('')}</div>`
}

const tabs = [
  ['discs', 'Disc3', 'Discs'],
  ['upgrades', 'Gauge', 'Upgrades'],
  ['powers', 'Zap', 'Power-ups'],
]
const tips = {
  discs: 'Rarer discs multiply every coin a run earns.',
  upgrades: 'Upgrades bolt onto whichever disc you throw.',
  powers: 'Grab Warp Cores on the track, or chain 6 hoops for one.',
}

export function showGarage(ctx, refresh, tab = 'discs') {
  const a = arcade(ctx.save)
  const dialog = ctx.modal('Garage', `<section class="fg-garage"></section>`)
  const root = dialog.querySelector('.fg-garage')
  const balance = dialog.ownerDocument.createElement('span')
  balance.className = 'fg-balance'
  dialog.querySelector('.dialog-header h2').after(balance)
  const distance = (m) =>
    ctx.save.settings.units === 'm' ? short(Math.round(m)) + ' m' : short(Math.round(m / 0.3048)) + ' ft'
  const stock = discImage(stats(ctx.save), 384)
  let chosen = DISCS.find((d) => d.id === a.skin)

  function draw(focus, message = '') {
    balance.innerHTML = `<span>${coins(a.bank)}</span><span>${cores(a.cores)}</span>`
    const views = {
      discs: () => discs(a, chosen, stock),
      upgrades: () => upgrades(a),
      powers: () => powers(a, distance),
    }
    const { best } = a
    root.innerHTML = `
      <div class="fg-tabs" role="group" aria-label="Garage sections">${tabs.map(([id, symbol, label]) => `<button data-garage-tab="${id}" aria-pressed="${tab === id}">${icon(symbol, 20)} ${label}</button>`).join('')}</div>
      ${views[tab]()}
      <p role="status" class="fg-caption ${message ? 'fg-success' : ''}">${message || tips[tab]}</p>
      <p class="fg-totals">Best ${distance(best.distance)} · ${number(best.hoops)} hoops · ×${number(best.combo)} chain · ${number(a.runs)} ${a.runs === 1 ? 'run' : 'runs'}
        ${a.runs ? '<button data-garage-reset>Start over</button>' : ''}</p>`
    if (!focus) return
    const target = root.querySelector(focus) ?? root.querySelector('[aria-pressed=true]')
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'nearest' })
  }

  // Every purchase saves, redraws and keeps the keyboard where it was.
  function settle(done, focus, message) {
    if (!done) return
    ctx.sound('xp')
    refresh()
    draw(focus, message)
  }
  root.onclick = (e) => {
    const button = e.target.closest('button')
    if (!button || button.disabled) return
    const { garageTab, disc, upgrade, power, attach } = button.dataset
    if (garageTab) {
      tab = garageTab
      draw(`[data-garage-tab="${tab}"]`)
    } else if (disc) {
      chosen = DISCS.find((d) => d.id === disc)
      draw(`[data-disc="${disc}"]`)
    } else if (button.getAttribute('aria-disabled')) {
      draw(null, 'Not enough yet. Keep throwing!')
    } else if ('throw' in button.dataset) {
      settle(
        selectDisc(ctx.save, chosen.id),
        `[data-disc="${chosen.id}"]`,
        `${chosen.name} is in your hand!`,
      )
    } else if (upgrade) {
      const { name } = UPGRADES.find((u) => u.id === upgrade)
      settle(
        buyUpgrade(ctx.save, upgrade),
        `[data-upgrade="${upgrade}"]`,
        `${name} is now level ${a.levels[upgrade]}!`,
      )
    } else if (power) {
      const { name } = powerById(power)
      const done = buyPower(ctx.save, power)
      const on = a.attached.includes(power)
      settle(
        done,
        `[data-power="${power}"]`,
        a.powers[power] > 1
          ? `${name} is now level ${a.powers[power]}!`
          : `${name} unlocked${on ? ' and attached!' : '. Attach it to use it.'}`,
      )
    } else if (attach) settle(attachPower(ctx.save, attach), `[data-attach="${attach}"]`)
    else if ('slot' in button.dataset) settle(buySlot(ctx.save), '.fg-slot', 'New slot open!')
    else if ('garageReset' in button.dataset)
      ctx.confirm(
        'Start Frenzy over?',
        '<p>This clears your Frenzy coins, cores, discs, upgrades, power-ups and records. Your disc golf progress stays.</p>',
        () => {
          resetArcade(ctx.save)
          refresh()
          ctx.toast('Fresh start. Good luck!')
        },
        'Start over',
      )
  }
  draw()
  return dialog
}
