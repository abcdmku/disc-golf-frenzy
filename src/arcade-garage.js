import {
  MAX_SLOTS,
  UPGRADES,
  addGems,
  arcade,
  attachPower,
  buyFever,
  buyPower,
  buySlot,
  buyUpgrade,
  powerCost,
  resetArcade,
  selectDisc,
  slotCost,
  upgradeCost,
  wearStyle,
} from './arcade-save.js'
import { DISCS, RARITY_COLORS } from './arcade-discs.js'
import { FEVER } from './arcade-physics.js'
import { FEVER_PACKS, GEM_PACKS, POWERS, powerById } from './arcade-powers.js'
import { STYLES, styleOf } from './arcade-style.js'
import { jumpDepth, untilSupernova } from './arcade-warp.js'
import { icon } from './graphics.js'
import './arcade-garage.css'

const number = (n) => Math.round(n).toLocaleString('en-US')
const suffixes = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No']
// 950 · 12.5K · 1.25M · 340B. Always rounds down, so a price never looks met early.
export function short(n) {
  if (n < 10000) return number(n)
  let tier = 1
  while (tier < suffixes.length && n >= 1000 ** (tier + 1)) tier++
  if (tier === suffixes.length) return n.toExponential(2).replace('e+', 'e')
  const scaled = n / 1000 ** tier
  const step = scaled < 10 ? 100 : scaled < 100 ? 10 : 1
  return Math.floor(scaled * step + 1e-9) / step + suffixes[tier]
}
export const garageCoin = `<svg class="fr-bolt" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="17" fill="#ef7d06" stroke="#2b144a" stroke-width="3"/><circle cx="20" cy="19" r="16" fill="#ffcb21" stroke="#fff285" stroke-width="2"/><path fill="#ff9305" d="M8 25A13 13 0 0 0 32 14Z"/><path d="M18 6h11l-7 10h7L13 33l4-11H10Z" stroke-width="2" stroke-linejoin="round" stroke="#8d4307" fill="#fff599"/></svg>`
export const garageGem = `<svg class="fr-gem" viewBox="0 0 40 40" aria-hidden="true" stroke="#2b144a" stroke-width="2.600" stroke-linejoin="round"><path d="M10 7h20l8 11-18 17L2 18z" fill="#b83bff"/><path d="M10 7h20l-5 11H15z" fill="#f0b3ff" stroke="none"/><path d="M10 7L2 18h13z" fill="#d97bff" stroke="none"/><path d="M15 18h10l-5 17z" fill="#9320ea" stroke="none"/><path d="M10 7h20l8 11-18 17L2 18zM2 18h36" fill="none"/></svg>`
const coins = (n) => `${garageCoin}${short(n)}<span class="sr-only"> coins</span>`
const gems = (n) => `${garageGem}${short(n)}<span class="sr-only"> Gems</span>`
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

function discs(a, chosen) {
  const image = (id) => picture('discs/' + id)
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
  return `<div class="fg-list">${UPGRADES.map(({ id, name, description, maxLevel, icon: symbol }) => {
    const level = a.levels[id],
      cost = upgradeCost(id, level)
    return `<article class="fg-row">
      <div class="fg-icon">${icon(symbol, 34)}</div>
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

function powers(a) {
  const next = slotCost(a.slots)
  const slots = Array.from({ length: MAX_SLOTS }, (_, i) => {
    const power = powerById(a.attached[i])
    if (power)
      return `<button class="fg-slot full" data-attach="${power.id}" aria-label="Remove ${power.name}">${icon(power.icon, 26)}<span>${power.name}</span></button>`
    if (i < a.slots) return `<div class="fg-slot">${icon('Plus', 22)}<span>Empty slot</span></div>`
    return i === a.slots
      ? `<button class="fg-slot locked ${a.gems >= next ? '' : 'short'}" data-slot ${a.gems >= next ? '' : 'aria-disabled="true"'}>${icon('Lock', 20)}<span>${gems(next)}</span></button>`
      : `<div class="fg-slot locked">${icon('Lock', 20)}<span>Locked</span></div>`
  })
  function effect(power, level) {
    const stages = level ? [level] : []
    if (level < power.prices.length) stages.push(level + 1)
    if (power.id === 'warp') {
      const skip = stages.map((stage) => Math.round(jumpDepth(stage) * 100) + '%').join(' → ')
      return `First jump · ${skip} of a land`
    }
    return stages.map((stage) => power.levels[stage - 1]).join(' → ')
  }
  const fever = `<article class="fg-row fg-fever" style="--tier:${RARITY_COLORS.Secret}">
    <div class="fg-icon">${icon('Rainbow', 38)}</div>
    <div class="fg-text">
      <h3>Rainbow Fever <span class="fg-owned">×${number(a.fevers)}</span></h3>${badge('Secret')}
      <p>Use one charge per throw. Your disc steers through hoops for ${FEVER.time} seconds and each hoop adds ${FEVER.hoop} seconds. Coins count triple. Afterburn and Shockwave wait until Fever ends.</p>
    </div>
    <div class="fg-actions">${FEVER_PACKS.map(({ count, gems: cost }) =>
      buy(
        `data-fever="${count}"`,
        `×${count} ${gems(cost)}`,
        a.gems >= cost,
        `aria-label="Buy ${count} Rainbow Fever, ${cost} Gems"`,
      ),
    ).join('')}</div>
  </article>`
  return (
    fever +
    `<div class="fg-slots" role="group" aria-label="Equipped powers">${slots.join('')}</div>
  <div class="fg-list two">${POWERS.map((power) => {
    const { id, name, rarity, description, prices, icon: symbol } = power
    const level = a.powers[id],
      cost = powerCost(id, level),
      on = a.attached.includes(id)
    return `<article class="fg-row ${level ? '' : 'new'}" style="--tier:${RARITY_COLORS[rarity]}">
      <div class="fg-icon">${icon(symbol, 34)}</div>
      <div class="fg-text">
        <h3>${name}</h3>${badge(rarity)}
        <p>${description}${id === 'warp' && level ? ` Supernova in ${untilSupernova(a.wormholes)}.` : ''}</p>
        <p class="fg-effect">${effect(power, level)}</p>
        ${pips(level, prices.length)}
      </div>
      <div class="fg-actions">
        ${level ? `<button class="fg-clip" data-attach="${id}" aria-pressed="${on}">${on ? 'Remove' : 'Equip'}</button>` : ''}
        ${
          cost === null
            ? `<button class="fg-buy owned" disabled>${icon('Check', 16)} Max</button>`
            : buy(
                `data-power="${id}"`,
                gems(cost),
                a.gems >= cost,
                `aria-label="${level ? 'Upgrade' : 'Unlock'} ${name}, ${cost} Gems"`,
              )
        }
      </div>
    </article>`
  }).join('')}</div>`
  )
}

const kinds = [
  ['disc', 'Discs'],
  ['trail', 'Trails'],
  ['aura', 'Auras'],
  ['impact', 'Impacts'],
]
// The first disc look is no look at all: the coin disc as it is.
const ownDisc = { id: null, name: 'Your own disc', gems: 0, color: '#c3cad9', text: 'No look on top.' }
const looks = { ...STYLES, disc: [ownDisc, ...STYLES.disc] }
const lookOf = (kind, id) => looks[kind].find((s) => s.id === id)

function styles(a, kind, chosen) {
  const image = ({ id }) =>
    kind === 'disc'
      ? picture('discs/' + (id ?? a.skin))
      : picture(`styles/${kind}-${id}`).replace('<img', '<img class="scene"')
  const mine = ({ id }) => id === null || a.styles[kind].includes(id)
  const tier = ({ rarity, color }) => `style="--tier:${RARITY_COLORS[rarity] ?? color}"`
  const action =
    a.worn[kind] === chosen.id
      ? `<button class="fg-buy owned" disabled>${icon('Check', 18)} Equipped</button>`
      : mine(chosen)
        ? `<button class="fg-buy" data-wear aria-label="Equip ${chosen.name}">Equip</button>`
        : buy(
            'data-wear',
            gems(chosen.gems),
            a.gems >= chosen.gems,
            `aria-label="Buy ${chosen.name}, ${chosen.gems} gems"`,
          )
  return `<div class="fg-kinds" role="group" aria-label="Kinds of style">${kinds
    .map(([id, label]) => `<button data-kind="${id}" aria-pressed="${id === kind}">${label}</button>`)
    .join('')}</div>
  <div class="fg-stage" ${tier(chosen)}>
    <div class="fg-stage-art">${image(chosen)}</div>
    <div class="fg-stage-info">
      ${chosen.rarity ? badge(chosen.rarity) : ''}
      <h3>${chosen.name}</h3>
      <p>${chosen.text}</p>
      ${action}
    </div>
  </div>
  <div class="fg-discs fg-styles" style="--count:${looks[kind].length}" role="group" aria-label="${kinds.find(([id]) => id === kind)[1]}">${looks[
    kind
  ]
    .map((s) => {
      const worn = a.worn[kind] === s.id
      const state = worn ? 'equipped' : mine(s) ? 'owned' : number(s.gems) + ' gems'
      return `<button data-style="${s.id ?? ''}" aria-pressed="${s === chosen}" ${tier(s)} aria-label="${[s.name, s.rarity, state].filter(Boolean).join(', ')}">
      ${image(s)}<span>${worn ? icon('Check', 15) : mine(s) ? 'Owned' : gems(s.gems)}</span>
    </button>`
    })
    .join('')}</div>`
}

// Test-build shop. The Roblox version sells these packs for Robux.
function gemShop() {
  return `<p class="fg-test"><b>Test shop.</b> No real money. In the Roblox game these cost Robux. Here they're free, so you can try powers and styles.</p>
  <div class="fg-packs">${GEM_PACKS.map(
    ({ gems: count, robux }) => `<button data-pack="${count}" aria-label="Add ${count} gems for testing">
      <span class="fg-pile">${garageGem}</span><strong>${number(count)}</strong><span class="fg-price">R$ ${robux}</span>
    </button>`,
  ).join('')}</div>`
}

const tabs = [
  ['discs', 'Disc3', 'Discs'],
  ['upgrades', 'Gauge', 'Upgrades'],
  ['powers', 'Orbit', 'Powers'],
  ['styles', 'Sparkles', 'Style'],
  ['gems', 'Gem', 'Gems'],
]
const tips = {
  discs: 'Rarer discs multiply every coin a run earns.',
  upgrades: 'Upgrades work with every disc.',
  powers: 'Gems are very rare on the track. Each new land you reach pays some too.',
  styles: 'Styles only change how things look, never how far you throw.',
  gems: '',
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
  let chosen = DISCS.find((d) => d.id === a.skin)
  let kind = 'disc'
  let style = lookOf(kind, a.worn[kind])

  function draw(focus, message = '') {
    balance.innerHTML = `<span>${coins(a.bank)}</span><span>${gems(a.gems)}</span>`
    const views = {
      discs: () => discs(a, chosen),
      upgrades: () => upgrades(a),
      powers: () => powers(a),
      styles: () => styles(a, kind, style),
      gems: gemShop,
    }
    const { best } = a
    root.innerHTML = `
      <div class="fg-tabs" role="group" aria-label="Garage sections">${tabs.map(([id, symbol, label]) => `<button data-garage-tab="${id}" aria-pressed="${tab === id}">${icon(symbol, 20)} ${label}</button>`).join('')}</div>
      ${views[tab]()}
      <p role="status" class="fg-caption ${message ? 'fg-success' : ''}">${message || tips[tab]}</p>
      <p class="fg-totals">Best journey ${distance(best.distance)} · ${number(best.hoops)} hoops · ×${number(best.combo)} chain · ${number(a.runs)} ${a.runs === 1 ? 'run' : 'runs'}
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
    const { garageTab, disc, upgrade, power, attach, pack, fever } = button.dataset
    const look = styleOf('disc', a.worn.disc)
    if (garageTab) {
      tab = garageTab
      draw(`[data-garage-tab="${tab}"]`)
    } else if (disc) {
      chosen = DISCS.find((d) => d.id === disc)
      draw(`[data-disc="${disc}"]`)
    } else if (button.dataset.kind) {
      kind = button.dataset.kind
      style = lookOf(kind, a.worn[kind])
      draw(`[data-kind="${kind}"]`)
    } else if ('style' in button.dataset) {
      style = lookOf(kind, button.dataset.style || null)
      draw(`[data-style="${style.id ?? ''}"]`)
    } else if (button.getAttribute('aria-disabled')) {
      const costsCoins = tab === 'discs' || tab === 'upgrades'
      draw(null, costsCoins ? 'Not enough coins yet. Keep throwing!' : 'Not enough gems yet.')
    } else if ('wear' in button.dataset) {
      settle(
        wearStyle(ctx.save, kind, style.id),
        `[data-style="${style.id ?? ''}"]`,
        `${style.name} equipped!`,
      )
    } else if ('throw' in button.dataset) {
      settle(
        selectDisc(ctx.save, chosen.id),
        `[data-disc="${chosen.id}"]`,
        `${chosen.name} is in your hand${look ? `, with the ${look.name} look` : ''}!`,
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
          : `${name} unlocked${on ? ' and equipped!' : '. Equip it to use it.'}`,
      )
    } else if (fever)
      settle(
        buyFever(ctx.save, +fever),
        `[data-fever="${fever}"]`,
        `${fever === '1' ? 'One charge' : fever + ' charges'} ready. Press F or tap the rainbow once per throw.`,
      )
    else if (pack)
      settle(addGems(ctx.save, +pack), `[data-pack="${pack}"]`, `Added ${number(+pack)} gems.`)
    else if (attach) settle(attachPower(ctx.save, attach), `[data-attach="${attach}"]`)
    else if ('slot' in button.dataset) settle(buySlot(ctx.save), '.fg-slot', 'New slot open!')
    else if ('garageReset' in button.dataset)
      ctx.confirm(
        'Start over?',
        '<p>This clears your coins, gems, discs, upgrades, power-ups, styles and records.</p>',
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
