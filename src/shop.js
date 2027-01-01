import { WORLDS } from './courses.js'
import { unlocked } from './progress.js'
import { speedLimit } from './physics.js'
import {
  CATALOG,
  RARITIES,
  statGuide,
  eggs,
  buyEgg,
  dailyOffer,
  buyOffer,
  equip,
  stats,
  skillLevels,
  upgrade,
} from './discs.js'
import { discImage } from './cosmetics.js'

const dollars = (n) => '$' + n.toLocaleString('en-US')
const title = (text) => text[0].toUpperCase() + text.slice(1)
const flightKeys = ['speed', 'glide', 'turn', 'fade']
const colors = ['#c9e2ed', '#80efba', '#71d9ff', '#bdaaff', '#ffd562', '#ff98cc', '#ffae77', '#f8fcff']
const rarityColor = (rarity) => colors[RARITIES.indexOf(rarity)]
const canEquip = (save, disc) => !disc.cyborg || save.mode === 'frenzy'

// Capsule shells use three distinct enamels. The relief on the center coin
// changes with the world, so it also identifies the pool without color.
const enamels = [
  ['#fffce0', '#f6f8f0', '#7dbad2', '#4cfbd4', '#15b6a4', '#125571'],
  ['#c3ffff', '#55c3ff', '#4b47df', '#bc93ff', '#7251df', '#3a157d'],
  ['#ffffab', '#ffc631', '#e46615', '#ff8fa1', '#f12754', '#832544'],
]
const reliefs = [
  '<circle r="6"/>' +
    Array.from(
      { length: 8 },
      (_, i) =>
        `<path d="M0 -10v-3" transform="rotate(${i * 45})" stroke-width="3" stroke="currentColor" stroke-linecap="round"/>`,
    ).join(''),
  '<path d="M0-14l9 13H5l6 9H2v5h-4V8h-9l6-9h-4z"/>',
  '<path d="M-14 8l9-19 6 12 4-8 9 15z"/>',
  [0, 60, 120]
    .map(
      (angle) =>
        `<path transform="rotate(${angle})" d="M0-13V13 M-4-10L0-6L4-10 M-4 10L0 6L4 10" stroke-width="2.5" stroke-linecap="round" fill="none" stroke="currentColor"/>`,
    )
    .join(''),
  '<path d="M1-13h8L3-3h7L-5 14l3-12h-8z"/>',
]
function eggArt(world, tier, prefix = 'tile') {
  const id = `egg-${prefix}-${world}-${tier}`
  const [highlight, shell, shade, gloss, enamel, shadow] = enamels[tier]
  const edge = tier === 2 ? '#ffe46f' : tier ? '#ebfaff' : '#fffbcd'
  const body = 'M110 15C78 15 52 73 52 111a58 56 0 0 0 116 0c0-38-26-96-58-96Z'
  const star = 'M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10'
  return `<svg viewBox="0 0 220 194" aria-hidden="true" class="dg-egg-art">
    <defs>
      <radialGradient id="${id}-shell" cx=".3" cy=".22" r=".8">
        <stop stop-color="${highlight}"/><stop offset=".52" stop-color="${shell}"/>
        <stop offset=".91" stop-color="${shade}"/><stop offset="1" stop-color="${gloss}"/>
      </radialGradient>
      <linearGradient id="${id}-trim">
        <stop stop-color="${shadow}"/><stop offset=".25" stop-color="${gloss}"/>
        <stop offset=".6" stop-color="${enamel}"/><stop offset="1" stop-color="${shadow}"/>
      </linearGradient>
      <clipPath id="${id}-clip"><path d="${body}"/></clipPath>
    </defs>
    <ellipse cx="110" cy="173" rx="50" ry="7" fill="#031331" opacity=".37"/>
    <ellipse cx="110" cy="172" rx="36" ry="3" fill="${shell}" opacity=".38"/>
    <g class="dg-egg-shell">
      <path d="${body}" fill="url(#${id}-shell)" stroke="#0b2443" stroke-width="5"/>
      <g clip-path="url(#${id}-clip)">
        <path d="M45 68Q110 109 175 68V174H45Z" fill="url(#${id}-trim)"/>
        <path d="M44 63Q110 105 176 63M42 107Q110 152 178 107" fill="none" stroke="${edge}" stroke-width="4"/>
        <path d="M43 112L63 147 72 139 92 158 110 148 128 158 148 139 157 147 177 112V170H43Z" fill="${shade}" opacity=".8"/>
        <path d="M43 123Q110 177 177 123" fill="none" stroke="${gloss}" stroke-width="3"/>
        ${tier ? `<path d="M66 32L84 58 91 47 110 66 129 47 136 58 154 32" stroke="${edge}" fill="none" stroke-width="4"/>` : ''}
        ${tier === 2 ? `<path d="M81 8L96 31 110 20 124 31 139 8" fill="${gloss}" stroke="${edge}" stroke-width="5"/>` : ''}
        <path d="M129 18C178 96 142 158 64 145C134 211 208 132 129 18" fill="${shadow}" opacity=".3"/>
        <path d="M88 35Q77 45 70 65M67 76l-1 4" stroke="white" stroke-linecap="round" stroke-width="7" fill="none" opacity=".8"/>
        <path d="${body}" fill="none" stroke="#fff" opacity=".4" stroke-width="6"/>
      </g>
      ${[1, -1]
        .map(
          (sign) => `<g transform="translate(110 101) scale(${sign} 1)">
        <path d="M29 2L37-4 43 2 37 9Z" fill="${edge}"/>
        ${tier ? `<path d="M51-4Q65-3 85-15Q83 4 56 8Q62 11 75 7Q72 21 52 20L47 13Z" fill="${edge}" stroke="${shadow}" stroke-width="2.5"/>` : ''}
      </g>`,
        )
        .join('')}
      <g transform="translate(110 105)">
        <circle cy="3" r="25" fill="${shadow}"/>
        <circle r="24" fill="url(#${id}-shell)" stroke="${edge}" stroke-width="3"/>
        <circle r="18" fill="url(#${id}-trim)" stroke="${shadow}" stroke-width="2"/>
        <g color="${edge}" fill="currentColor">${reliefs[world]}</g>
      </g>
      ${[
        [166, 43, 1.1],
        [180, 60, 0.53],
        [40, 124, 0.85],
        [60, 44, 0.56],
        [147, 133, 0.45],
      ]
        .map(
          ([x, y, k]) =>
            `<path transform="translate(${x} ${y}) scale(${k})" d="${star}" fill="${edge}"/>`,
        )
        .join('')}
    </g>
  </svg>`
}

function art(save, disc, size = 256) {
  return `<img alt="" class="kit-disc" width="${size}" height="${size}"
    src="${discImage(disc, size, save.cosmetics[disc.id])}">`
}

function flightStats(disc) {
  return `<span class="kit-stats">${flightKeys
    .map(
      (key) =>
        `<span title="${statGuide[key].text}">
      ${title(key)}
      <strong>${disc[key]}</strong>
    </span>`,
    )
    .join('')}</span>`
}

function label(disc) {
  return `<span class="kit-type">
    <span class="kit-rarity" style="--rarity:${rarityColor(disc.rarity)}">${disc.rarity}</span>
    ${title(disc.type)}${disc.cyborg ? ' · Power Golf only' : ''}
  </span>`
}

function spec(disc) {
  return `<p>${disc.weight} g · ${disc.stability} · ${WORLDS[disc.world].name}</p>
    ${disc.cyborg ? '<p>Cyborg · Power Golf only. Influence costs drop 5% for Speed at level 1, Glide at 5 and Turn at 10.</p>' : ''}`
}

function guide(ctx) {
  ctx.modal(
    'Flight numbers',
    `<div class="kit-dialog">
    ${flightKeys
      .map((key) => {
        const { min, max, text } = statGuide[key]
        return `<div><h3>${title(key)} · ${min} to ${max}</h3><p>${text}</p></div>`
      })
      .join('')}
    <p>Forehand throws reverse the left and right directions. Practice with a disc to gain XP and improve consistency.</p>
    <button class="btn gold" data-close>Got it</button>
  </div>`,
  )
}

function discHero(save, disc, animating = false) {
  return `<div class="kit-hero ${animating && !save.settings.reduced ? 'kit-reveal' : ''}" style="--accent:${disc.color}">
    ${art(save, disc, 384)}
  </div>
  <div class="kit-title"><h2>${disc.name}</h2>${label(disc)}</div>
  ${flightStats(disc)}`
}

function gearUp(ctx, disc, refresh) {
  const { save } = ctx
  if (!equip(save, disc.id)) return ctx.toast('Switch to Power Golf in the hub to equip a cyborg disc.')
  const progress = save.tutorial === 1 && !disc.starter
  if (progress) save.tutorial = 2
  const saved = ctx.commit()
  ctx.close()
  if (progress) ctx.go('hub')
  else refresh()
  if (saved !== false) ctx.toast(`${disc.name} equipped`)
}

function equipButton(save, disc) {
  if (!canEquip(save, disc)) return '<button class="btn" disabled>Power Golf only</button>'
  if (save.equipped === disc.id && (save.tutorial !== 1 || disc.starter)) {
    return '<button class="btn green" disabled>Equipped</button>'
  }
  return `<button class="btn gold" data-equip="${disc.id}">Equip disc</button>`
}

function purchaseResult(ctx, result, egg, refresh) {
  if (!result) {
    ctx.close()
    refresh()
    ctx.toast('Purchase canceled. Check the current offer and your balance.')
    return
  }
  const { save } = ctx
  if (save.tutorial === 0 && egg?.tier === 0) save.tutorial = 1
  const saved = ctx.commit()
  refresh()
  ctx.sound(egg ? 'egg' : 'coin')
  const disc = stats(save, result.disc.id)
  const dialog = ctx.modal(
    result.duplicate ? 'Duplicate disc' : 'New disc!',
    `
    <div class="kit-dialog kit-center">
      ${discHero(save, disc, true)}
      ${
        result.duplicate
          ? `<p>+${result.shards} ${result.shards === 1 ? 'shard' : 'shards'} · Spend 3 in your bag to level up a disc.</p>`
          : `<p>${disc.name} is in your bag. ${!canEquip(save, disc) ? 'Switch to Power Golf in the hub to equip it.' : save.tutorial === 1 ? 'Equip it to start your first round.' : ''}</p>`
      }
      ${saved === false ? '<p class="kit-warning">This purchase only applies to this tab. Check browser storage or reload the latest save.</p>' : ''}
      <div class="row">
        <button class="btn light" data-close>Keep browsing</button>
        ${equipButton(save, disc)}
      </div>
    </div>`,
  )
  dialog.querySelector('[data-equip]')?.addEventListener('click', () => gearUp(ctx, disc, refresh))
}

function purchaseControls(save, world, price, action) {
  let reason = ''
  if (!unlocked(save, world)) reason = `Finish all 5 courses in ${WORLDS[world - 1].name} to shop here.`
  else if (price > save.cash) reason = `Earn ${dollars(price - save.cash)} more to buy this.`
  return `<p class="kit-total">${reason || `Balance after purchase · ${dollars(save.cash - price)}`}</p>
    <div class="row">
      <button class="btn light" data-close>${reason ? 'Close' : 'Cancel'}</button>
      <button class="btn gold" data-buy ${reason ? 'disabled' : ''}>${action} · ${dollars(price)}</button>
    </div>`
}

function showEgg(ctx, world, egg, refresh) {
  const { save } = ctx
  const { tier, name, price, pity, pityRarity, odds, items } = egg
  const pool = RARITIES.map((rarity, i) => {
    const names = items
      .filter((d) => d.rarity === rarity)
      .map((d) => d.name + (d.cyborg ? ' *' : '') + (save.inventory[d.id] ? ' ✓' : ''))
    return `<tr>
      <th scope="row"><span class="kit-rarity" style="--rarity:${rarityColor(rarity)}">${rarity}</span></th>
      <td>${names.join(', ') || '—'}</td><td>${odds[i]}%</td><td>${names.length ? i + 1 : '—'}</td>
    </tr>`
  }).join('')
  const dialog = ctx.modal(
    `${name} egg`,
    `
    <div class="kit-dialog">
      <div class="kit-shelf">
        ${eggArt(world, tier, 'detail')}
        <div><h3>${WORLDS[world].name}</h3><p>Get one disc. Discs of the same rarity are equally likely.</p></div>
      </div>
      <table class="kit-pool">
        <thead><tr><th>Rarity</th><th>Disc</th><th>Odds</th><th>Shards</th></tr></thead>
        <tbody>${pool}</tbody>
      </table>
      <p class="kit-fine">✓ Owned · Duplicates give shards.${items.some((d) => d.cyborg) ? ' * Power Golf only.' : ''}${tier === 2 ? ' Limited and Secret discs come only from Elite eggs.' : ''}</p>
      <p class="kit-fine"><b>${pity === 9 ? 'Guarantee active' : pity + '/9 misses'}</b> · After 9 ${name} eggs below ${pityRarity} across all worlds, the next one gives ${pityRarity} or better. Odds above include this guarantee.</p>
      ${purchaseControls(save, world, price, 'Buy & open')}
    </div>`,
  )
  const tx = `egg:${save.ledger.length + 1}:${world}:${tier}`
  dialog.querySelector('[data-buy]').addEventListener(
    'click',
    () => {
      purchaseResult(ctx, buyEgg(save, world, tier, tx), egg, refresh)
    },
    { once: true },
  )
}

function showOffer(ctx, world, offer, refresh) {
  const { save } = ctx
  const { disc, price, id } = offer
  const shards = RARITIES.indexOf(disc.rarity) + 1
  const dialog = ctx.modal(
    'Daily disc',
    `
    <div class="kit-dialog kit-center">
      ${discHero(save, disc)}
      ${spec(disc)}
      <p>${
        save.inventory[disc.id]
          ? `You own this disc. Buying it again gives ${shards} ${shards === 1 ? 'shard' : 'shards'}.`
          : 'Level 1 · No upgrades'
      }</p>
      <p class="muted kit-fine">One purchase per world. Changes at 00:00 UTC.</p>
      ${purchaseControls(save, world, price, 'Buy')}
    </div>`,
  )
  dialog.querySelector('[data-buy]').addEventListener(
    'click',
    () => {
      purchaseResult(ctx, buyOffer(save, id), null, refresh)
    },
    { once: true },
  )
}

function hint(ctx, inShop) {
  const { save } = ctx
  if (save.tutorial > 1) return ''
  const buy = save.tutorial === 0
  const action = !buy
    ? 'Equip a new disc from your bag to start your first round.'
    : save.cash < eggs(save, 0)[0].price
      ? 'Finish a round to earn more cash for your first Basic egg.'
      : 'Pick a Basic egg to view its odds, then buy and open it.'
  return `<div class="kit-tip row">
    ${ctx.icon('Sparkles', 22)}<p>${action}</p>
    ${buy !== inShop ? `<button class="btn small gold" data-kit-route="${buy ? 'shop' : 'bag'}">${buy ? 'Shop' : 'Disc bag'}</button>` : ''}
  </div>`
}

function route(ctx, button) {
  const next = button.dataset.kitRoute
  if (next === 'designer') ctx.go('designer', { id: ctx.save.equipped, from: 'shop' })
  else ctx.go(next)
}

export function shop(ctx, data = {}) {
  const { save } = ctx
  let world = WORLDS[data.world] ? Number(data.world) : 0
  ctx.screen(
    'Shop',
    `<section class="kit stack">
    <div class="panel kit-tools">
      <label class="row">${ctx.icon('MapPin', 22)}
        <select aria-label="Egg world" data-world>
          ${WORLDS.map(
            (w, i) => `<option value="${i}" ${i === world ? 'selected' : ''}>
            ${i + 1}. ${w.name}${unlocked(save, i) ? '' : ' · Locked'}</option>`,
          ).join('')}
        </select>
      </label>
      <div class="row">
        <button class="btn small light" data-kit-route="designer">${ctx.icon('Paintbrush', 18)} Cosmetics</button>
        <button class="btn small" data-kit-route="bag">${ctx.icon('Backpack', 18)} Disc bag</button>
      </div>
    </div>
    <div class="stack" data-stock></div>
  </section>`,
  )
  const root = ctx.root.querySelector('.kit')
  const stock = root.querySelector('[data-stock]')
  function refresh() {
    const locked = !unlocked(save, world)
    const offer = dailyOffer(save, world)
    const choices = eggs(save, world)
    const { disc } = offer
    stock.innerHTML = `
      ${
        locked
          ? `<div class="kit-tip row">${ctx.icon('Lock', 21)}<p>Preview only. Complete all five ${WORLDS[world - 1].name} courses to unlock.</p></div>`
          : hint(ctx, true)
      }
      <div class="kit-eggs">${choices
        .map(
          (egg) => `
        <button class="panel kit-egg" data-tier="${egg.tier}" style="--accent:${enamels[egg.tier][3]}">
          ${eggArt(world, egg.tier)}
          <span class="kit-egg-info">
            <span class="display">${egg.name} egg</span>
            <span>${egg.pity === 9 ? egg.pityRarity + '+ guaranteed' : egg.items.length + ' possible discs'}</span>
          </span>
          <span class="btn ${!locked && save.cash >= egg.price ? 'gold' : 'light'}">${locked ? ctx.icon('Lock', 18) : ''}${dollars(egg.price)} · View odds</span>
        </button>`,
        )
        .join('')}
      </div>
      <section class="panel kit-offer">
        ${art(save, disc)}
        <div><span class="kit-eyebrow">Daily disc</span><h2>${disc.name}</h2>${label(disc)}</div>
        ${flightStats(disc)}
        <div class="kit-buy">
          <button class="btn" data-offer ${offer.purchased ? 'disabled' : ''}>
            ${offer.purchased ? 'Purchased' : 'View offer · ' + dollars(offer.price)}
          </button>
          <small>Changes at 00:00 UTC</small>
        </div>
      </section>`
    stock.querySelectorAll('[data-tier]').forEach((el) => {
      el.onclick = () => showEgg(ctx, world, choices[el.dataset.tier], refresh)
    })
    stock.querySelector('[data-offer]').onclick = () => showOffer(ctx, world, offer, refresh)
  }
  root.querySelector('[data-world]').onchange = (e) => {
    world = Number(e.target.value)
    refresh()
  }
  root.onclick = (event) => {
    const button = event.target.closest('[data-kit-route]')
    if (button) route(ctx, button)
  }
  refresh()
}

function discDetails(ctx, disc, refresh) {
  const { save } = ctx
  const speed = speedLimit(skillLevels(save))
  const { id, xp, next, level, base } = disc
  const canTrain = next > 0 && save.shards >= 3
  const dialog = ctx.modal(
    'Disc details',
    `
    <div class="kit-dialog kit-center">
      ${discHero(save, disc)}
      ${spec(disc)}
      <div class="kit-xp">
        <div class="row">
          <strong>Level ${level}</strong>
          <span>${next ? xp + ' / ' + next + ' XP' : 'Max level'}</span>
        </div>
        <div class="bar"><i style="width:${next ? (xp / next) * 100 : 100}%"></i></div>
      </div>
      <p class="kit-fine">Base Glide ${base.glide} · Current ${disc.glide}. Levels improve consistency and add 0.1 Glide at levels 5, 10, 25, 40 and 50.</p>
      ${disc.speed > speed ? `<p class="kit-warning">Above your Speed ${speed} range. Train Strength to get the full flight.</p>` : ''}
      <p class="kit-fine">You have ${save.shards} shards. Earn more from duplicates.</p>
      <div class="row">
        <button class="btn light" data-level ${canTrain ? '' : 'disabled'}>+1 level · 3 shards</button>
        <button class="btn" data-art>${ctx.icon('Paintbrush', 19)} Customize</button>
        ${equipButton(save, disc)}
      </div>
    </div>`,
  )
  dialog.querySelector('[data-equip]')?.addEventListener('click', () => gearUp(ctx, disc, refresh))
  dialog.querySelector('[data-art]').onclick = () => {
    ctx.close()
    ctx.go('designer', { id })
  }
  dialog.querySelector('[data-level]').onclick = () => {
    ctx.confirm(
      'Level up?',
      `<p>Spend 3 of your ${save.shards} shards to raise ${disc.name} to level ${level + 1}?</p>`,
      () => {
        if (!upgrade(save, id)) return
        const saved = ctx.commit()
        ctx.sound('xp')
        refresh()
        if (saved !== false) ctx.toast(`${disc.name} reached level ${level + 1}`)
      },
      'Spend 3 shards',
    )
  }
}

function bagTile(ctx, disc) {
  const { save } = ctx
  const { id, name } = disc
  const favorite = save.favorites.includes(id)
  const pin = save.loadout.indexOf(id)
  return `<article class="panel kit-tile ${save.equipped === id ? 'kit-equipped' : ''}">
    <div class="kit-item" style="--accent:${disc.color}">
      <button class="kit-picture" data-details="${id}" aria-label="View ${name} details">
        ${art(save, disc)}
      </button>
      <button class="kit-mark" title="Favorite ${name}" aria-label="Favorite ${name}" aria-pressed="${favorite}" data-favorite="${id}">
        ${ctx.icon('Heart', 21)}
      </button>
      <button class="kit-mark" title="Pin ${name} in disc picker" aria-label="Pin ${name} in disc picker" aria-pressed="${pin >= 0}" data-pin="${id}">
        ${ctx.icon('Pin', 19)}${pin >= 0 ? pin + 1 : ''}
      </button>
    </div>
    <div class="kit-title">
      <h2>${name} <small>Lv. ${disc.level}</small></h2>
      ${label(disc)}
    </div>
    ${flightStats(disc)}
    <div class="row">
      <button class="btn light" data-details="${id}">Details</button>
      ${equipButton(save, disc)}
    </div>
  </article>`
}

function bagFilters(discs) {
  const options = [
    ['world', 'World', WORLDS.map((w, index) => [index, w.name])],
    ['rarity', 'Rarity', RARITIES.map((r) => [r, r])],
    ['type', 'Type', ['putter', 'midrange', 'fairway', 'distance'].map((t) => [t, title(t)])],
    ...['level', ...flightKeys].map((stat) => {
      const values = [...new Set(discs.map((d) => d[stat]))].sort((a, b) => a - b)
      return [stat, title(stat), values.map((v) => [v, v])]
    }),
  ]
  return options
    .map(
      ([key, name, choices]) =>
        `<label>${name}<select name="${key}">
      <option value="">All</option>
      ${choices.map(([v, label]) => `<option value="${v}">${label}</option>`).join('')}
    </select></label>`,
    )
    .join('')
}

export function bag(ctx) {
  const { save } = ctx
  save.loadout ??= []
  // Show new drops first, including when a player resumes after the reveal.
  const ids = Object.keys(save.inventory).reverse()
  const collection = () => ids.map((id) => stats(save, id))
  ctx.screen(
    'Disc bag',
    `<section class="kit stack">
    <div class="panel kit-bag-head">
      <div class="kit-tools">
        <div class="row">
          <h2>${ids.length} / ${CATALOG.length} discs</h2>
          <span class="kit-shards">${ctx.icon('Layers', 18)} <span data-shards></span></span>
        </div>
        <div class="row">
          <button class="btn small light" data-guide>${ctx.icon('CircleHelp', 18)} Flight guide</button>
          <button class="btn small" data-kit-route="shop">${ctx.icon('ShoppingBag', 18)} Shop</button>
        </div>
      </div>
      <p class="muted">Pin up to three discs to reach them first during a round. Open Details to customize or level up.</p>
      <div class="row">
        <button class="btn small light" data-filter aria-expanded="false" aria-controls="kit-filters">
          ${ctx.icon('SlidersHorizontal', 18)} Filters
        </button>
        <button class="btn small light" data-favorites aria-pressed="false">${ctx.icon('Heart', 18)} Favorites</button>
        <button class="btn small light" data-reset hidden>Clear filters</button>
      </div>
      <form class="kit-filters" id="kit-filters" hidden></form>
      <nav class="kit-pages row" aria-label="Collection pages" hidden></nav>
    </div>
    ${hint(ctx, false)}
    <div class="kit-tiles" aria-live="polite"></div>
    <nav class="kit-pages row panel" aria-label="More discs" hidden></nav>
  </section>`,
  )
  const root = ctx.root.querySelector('.kit')
  const grid = root.querySelector('.kit-tiles')
  const filters = root.querySelector('.kit-filters')
  const filterButton = root.querySelector('[data-filter]')
  const favorites = root.querySelector('[data-favorites]')
  const reset = root.querySelector('[data-reset]')
  const pageSize = 12
  let pageIndex = 0
  filters.innerHTML = bagFilters(collection())
  const byId = (id) => stats(save, id)
  function refresh(optionsChanged = false) {
    if (optionsChanged) {
      const current = new FormData(filters)
      filters.innerHTML = bagFilters(collection())
      for (const [key, value] of current) {
        const select = filters.elements.namedItem(key)
        if ([...select.options].some((o) => o.value === value)) select.value = value
      }
    }
    const selected = [...new FormData(filters)].filter(([, value]) => value !== '')
    const onlyFavorites = favorites.getAttribute('aria-pressed') === 'true'
    reset.hidden = !selected.length && !onlyFavorites
    root.querySelector('[data-shards]').textContent =
      `${save.shards} ${save.shards === 1 ? 'shard' : 'shards'}`
    const shown = collection().filter(
      (d) =>
        (!onlyFavorites || save.favorites.includes(d.id)) &&
        selected.every(([key, value]) => String(d[key]) === value),
    )
    const pages = Math.ceil(shown.length / pageSize)
    pageIndex = Math.max(0, Math.min(pageIndex, pages - 1))
    for (const nav of root.querySelectorAll('.kit-pages')) {
      nav.hidden = pages <= 1
      if (pages > 1)
        nav.innerHTML = `
        <button class="btn small" data-page="${pageIndex - 1}" ${pageIndex === 0 ? 'disabled' : ''}>Previous</button>
        <span>${pageIndex + 1} / ${pages}</span>
        <button class="btn small" data-page="${pageIndex + 1}" ${pageIndex === pages - 1 ? 'disabled' : ''}>Next</button>`
    }
    grid.innerHTML =
      shown
        .slice(pageIndex * pageSize, (pageIndex + 1) * pageSize)
        .map((d) => bagTile(ctx, d))
        .join('') ||
      '<div class="panel kit-empty"><h2>No matches</h2><p>Try a different filter or clear the current ones.</p></div>'
  }
  function toggle(id, list) {
    const index = list.indexOf(id)
    if (index >= 0) list.splice(index, 1)
    else {
      if (list === save.loadout && list.length >= 3) return ctx.toast('Unpin a disc to make room.')
      list.push(id)
    }
    ctx.commit()
    refresh()
    const action = list === save.loadout ? 'pin' : 'favorite'
    grid.querySelector(`[data-${action}="${id}"]`)?.focus({ preventScroll: true })
  }
  filters.onchange = () => {
    pageIndex = 0
    refresh()
  }
  filterButton.onclick = () => {
    filters.hidden = !filters.hidden
    filterButton.setAttribute('aria-expanded', String(!filters.hidden))
  }
  favorites.onclick = () => {
    favorites.setAttribute('aria-pressed', String(favorites.getAttribute('aria-pressed') !== 'true'))
    refresh()
  }
  reset.onclick = () => {
    filters.reset()
    favorites.setAttribute('aria-pressed', 'false')
    refresh()
  }
  root.onclick = (e) => {
    const button = e.target.closest('button')
    if (!button) return
    const { favorite, pin, details, equip, kitRoute, guide: help } = button.dataset
    if (kitRoute) route(ctx, button)
    if (help !== undefined) guide(ctx)
    if (button.dataset.page) {
      pageIndex = Number(button.dataset.page)
      refresh()
      root.querySelector('.kit-pages').scrollIntoView({ block: 'start' })
    }
    if (favorite) toggle(favorite, save.favorites)
    if (pin) toggle(pin, save.loadout)
    if (details) discDetails(ctx, byId(details), () => refresh(true))
    if (equip) gearUp(ctx, byId(equip), refresh)
  }
  refresh()
}
