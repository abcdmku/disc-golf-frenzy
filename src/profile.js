import { achievements, claim, familiarity, totals } from './progress.js'
import { compareScores } from './tournament.js'
import { CAMPAIGN, PRESETS, WORLDS, challenges } from './courses.js'
import { CATALOG, SKILLS, skillLevels, stats } from './discs.js'
import { discImage } from './cosmetics.js'

const tabs = { career: 'Career', records: 'Records', awards: 'Awards', wallet: 'Wallet' }
const modes = { realistic: 'Realistic', frenzy: 'Power Golf' }
const kinds = { campaign: 'Campaign', daily: 'Daily', weekly: 'Weekly' }
const categories = ['Achievements', 'Milestones', 'Collections', 'Challenges']
const rowsPerPage = 16
const num = (value) => Number(value).toLocaleString('en-US')
const gems = (n) => num(n) + (n === 1 ? ' Gem' : ' Gems')
const date = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })
const distanceRule =
  'Distance runs horizontally from release to first contact with the ground, a tree, the pole or the basket. Penalty throws don’t count.'
const ready = (award) => award.completedAt !== null && award.claimedAt === null
const signed = (value) => (value > 0 ? '+' + value : value < 0 ? '−' + Math.abs(value) : 'E')
const iconNames = {
  trophy: 'Trophy',
  medal: 'Medal',
  star: 'Star',
  target: 'Target',
  flag: 'Flag',
  disc: 'Disc3',
  wind: 'Wind',
  crown: 'Crown',
  gem: 'Gem',
}
const completed = (save, list) => list.filter((item) => save.completed[item.id]).length
const recordID = (key) => 'record:' + key

// Treat even local save data as text when rendering wallet and record history.
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  )

function meter(value, max) {
  const percentage = Math.min(100, Math.max(0, (100 * value) / max))
  return `<span class="bar pf-meter" aria-hidden="true"><i style="width:${percentage}%"></i></span>`
}

function filter(label, id, selected, options) {
  return `<label class="pf-filter">${label}<select data-pf-filter="${id}">
    ${Object.entries(options)
      .map(
        ([value, text]) =>
          `<option value="${value}" ${selected === value ? 'selected' : ''}>${text}</option>`,
      )
      .join('')}
  </select></label>`
}

function pager(page, count) {
  const pages = Math.ceil(count / rowsPerPage)
  if (pages < 2) return ''
  return `<div class="pf-pager">
    <button class="btn light small" data-pf="page" value="${page - 1}" ${!page ? 'disabled' : ''}>Previous</button>
    <span>${page + 1} / ${pages}</span>
    <button class="btn light small" data-pf="page" value="${page + 1}" ${page + 1 >= pages ? 'disabled' : ''}>Next</button>
  </div>`
}

function pageRows(rows, page) {
  return rows.slice(page * rowsPerPage, (page + 1) * rowsPerPage)
}

function pinButton({ save, icon }, id, name) {
  const active = save.pins.includes(id)
  const label = active ? 'Unpin' : 'Pin'
  return `<button class="pf-pin" data-pf="pin" value="${escape(id)}" aria-pressed="${active}"
    aria-label="${label} ${escape(name)}" title="${label} ${escape(name)}">
    ${icon('Pin', 18)} ${active ? 'Pinned' : 'Pin'}
  </button>`
}

function medal({ icon }, award) {
  return `<span class="pf-medal ${award.completedAt ? 'is-won' : ''}" aria-hidden="true">
    ${icon(iconNames[award.icon] || 'Trophy', 23)}</span>`
}

function prizes({ money, icon }, item) {
  return `<span class="pf-rewards">
    ${item.cash ? `<span>${money(item.cash)}</span>` : ''}
    ${item.gems ? `<span>${icon('Gem', 16)} ${num(item.gems)}<span class="sr-only"> Gems</span></span>` : ''}
  </span>`
}

function showcase(ctx, unlocked) {
  const { save, icon } = ctx
  const items = save.pins
    .map((id) => {
      if (typeof id !== 'string') return ''
      const award = unlocked.find((item) => item.id === id)
      const record = id.startsWith('record:') && save.records[id.slice(7)]
      if (!award && !record) return ''
      const title = award ? award.name : record.name
      return `<div class="pf-line">
      ${award ? medal(ctx, award) : `<span class="pf-score">${signed(record.delta)}</span>`}
      <div><strong>${escape(title)}</strong><small>${
        award ? award.category : `${modes[record.mode]} · ${PRESETS[record.preset].name}`
      }</small></div>
      ${pinButton(ctx, id, title)}
    </div>`
    })
    .join('')
  const disc = stats(save)
  const title =
    save.pins.map((id) => unlocked.find((item) => item.id === id)).find(Boolean) ??
    unlocked.reduce((best, item) => (!best || item.gems > best.gems ? item : best), null)
  const wins = completed(save, CAMPAIGN)
  return `<section class="panel pf-showcase">
    <div class="pf-banner">
      <div class="pf-portrait"><img alt="" src="${discImage(disc)}" />
        ${icon('Sparkle', 22)}${icon('Sparkle', 14)}${icon('Sparkle', 10)}</div>
      <div><small>Local player</small><h2>${escape(title?.name || 'Rookie')}</h2>
        <span>${escape(disc.name)} · Lv. ${num(disc.level)}</span></div>
    </div>
    <div class="pf-inset">
      <div class="pf-between"><h3>Campaign</h3><b>${wins} / ${CAMPAIGN.length} courses</b></div>
      ${meter(wins, CAMPAIGN.length)}
      <div class="pf-between pf-showtitle"><h3>Showcase</h3>
        <button class="pf-link" data-pf="tab" value="awards">${icon('Trophy', 18)} ${unlocked.length} ${unlocked.length === 1 ? 'award' : 'awards'}</button>
      </div>
      ${items || '<p class="muted">Pin awards and personal records here. Your first pinned award sets your title.</p>'}
    </div>
  </section>`
}

function scoreStats(ctx, mode) {
  const { save, icon } = ctx
  const s = totals(save, mode || undefined)
  const average = s.holes ? signed(Number(((s.strokes - s.par) / s.holes).toFixed(2))) : '—'
  const stats = [
    ['Rounds', num(s.rounds)],
    ['Holes', num(s.holes)],
    ['Throws', num(s.throws)],
    ['Aces', num(s.aces)],
    ['Birdies', num(s.birdies)],
    ['Eagles', num(s.eagles)],
    ['Per hole vs par', average],
    ['On time', s.throws ? Math.round((100 * s.accurate) / s.throws) + '%' : '—'],
    ['Parked', num(s.parked)],
    ['Strokes', num(s.strokes)],
    ['Penalties', num(s.penalties)],
    ['Best birdie streak', num(s.bestStreak)],
  ]
  return `<section class="panel">
    <div class="pf-between">
      <h2>Lifetime</h2>${filter('Mode', 'mode', mode, { '': 'Both modes', ...modes })}
    </div>
    <dl class="pf-stat-grid">
      ${stats.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}
    </dl>
    <details class="pf-info"><summary>Scoring rules</summary>
      <p>Practice is excluded. Hole scores count at the basket. Only full rounds set course records.
      E means even par. On-time releases land within the center 20% of the timing meter.
      Parked throws finish within ${save.settings.units === 'm' ? '2 m' : '6.56 ft'} of the basket without scoring or taking a penalty.</p>
    </details>
    <div class="pf-between pf-showtitle"><h3>Longest throw</h3>
      <button class="pf-link" data-pf="tab" value="records">All records ${icon('ChevronRight', 16)}</button>
    </div>
    <div class="pf-longest">
      ${Object.entries(modes)
        .map(([key, label]) => {
          const m = totals(save, key).longest
          return `<div>${icon(key === 'frenzy' ? 'Zap' : 'Wind', 20)} ${label}
          <b>${m > 0 ? ctx.distance(m) : '—'}</b></div>`
        })
        .join('')}
    </div>
  </section>`
}

function courseProgress(save) {
  return `<section class="panel">
    <h2>Course familiarity</h2>
    <p class="muted">Each hole in a finished campaign round earns 1 XP. Familiarity reduces release error by up to 10%.
      ${!save.settings.familiarity ? 'Assistance is off.' : ''}</p>
    ${WORLDS.map((world, index) => {
      const courses = CAMPAIGN.filter((c) => c.world === index)
      const wins = completed(save, courses)
      return `<details class="pf-world"><summary>
        <span style="--world:${world.color}">${world.name}</span><b>${wins} / ${courses.length}</b></summary>
        ${courses
          .map((c) => {
            const f = familiarity(save, c.id)
            return `<div class="pf-course">
            <div class="pf-between"><b>${c.number}. ${c.name}</b><span>${f.name} · ${num(100 * f.benefit)}%</span></div>
            <div class="pf-between">${meter(f.xp, f.next || f.xp)}
              <small>${f.xp}${f.next ? ' / ' + f.next : ''} XP</small>
            </div>
          </div>`
          })
          .join('')}</details>`
    }).join('')}
  </section>`
}

function equipment(ctx) {
  const { save, icon } = ctx
  const usage = totals(save).usage
  const discs = CATALOG.filter((d) => save.inventory[d.id]).sort(
    (a, b) => (usage[b.id] || 0) - (usage[a.id] || 0),
  )
  return `<section class="panel">
    <div class="pf-between"><h2>Discs</h2>
      <button class="pf-link" data-pf="go" value="bag">My bag ${icon('ChevronRight', 16)}</button>
    </div>
    <p class="muted">${discs.length} collected · ${save.favorites.length} ${save.favorites.length === 1 ? 'favorite' : 'favorites'} · Practice excluded</p>
    <div class="pf-usage">
      ${discs
        .map(
          (d) => `<div class="pf-line">
        <i style="--disc:${d.color}"></i><strong>${d.name} ${
          save.favorites.includes(d.id)
            ? `<span class="pf-star" aria-label="Favorite">${icon('Star', 16)}</span>`
            : ''
        }</strong>
        <small>Lv. ${num(save.inventory[d.id].level)}</small><b>${num(usage[d.id] || 0)} ${usage[d.id] === 1 ? 'throw' : 'throws'}</b>
      </div>`,
        )
        .join('')}
    </div>
  </section>`
}

function career(ctx, state, awards) {
  const { save, icon } = ctx
  const unlocked = awards.filter((a) => a.completedAt).sort((a, b) => b.completedAt - a.completedAt)
  const recent = unlocked.slice(0, 3)
  const upNext = awards
    .filter((a) => !a.completedAt)
    .sort((a, b) => b.progress / b.target - a.progress / a.target)
  const levels = skillLevels(save)
  return `<div class="pf-cols">
    <div class="stack">
      ${showcase(ctx, unlocked)}
      <section class="panel">
        <div class="pf-between"><h2>${recent.length ? 'Recent unlocks' : 'Next awards'}</h2>
          <button class="pf-link" data-pf="tab" value="awards">View all ${icon('ChevronRight', 16)}</button>
        </div>
        ${(recent.length ? recent : upNext.slice(0, 2))
          .map(
            (a) => `<div class="pf-line">
          ${medal(ctx, a)}<div><strong>${escape(a.name)}</strong>
            <small>${a.completedAt ? date.format(a.completedAt) : escape(a.description)}</small></div>
          ${ready(a) ? claimButton(a.id) : a.completedAt ? pinButton(ctx, a.id, a.name) : prizes(ctx, a)}
        </div>`,
          )
          .join('')}
      </section>
      ${courseProgress(save)}
    </div>
    <div class="stack">
      ${scoreStats(ctx, state.mode)}
      <section class="panel">
        <div class="pf-between"><h2>Skills</h2>
          <button class="pf-link" data-pf="go" value="training">Training ${icon('ChevronRight', 16)}</button>
        </div>
        <div class="pf-skills">
          ${Object.entries(levels)
            .map(
              ([key, level]) => `<div title="${escape(SKILLS[key].text)}">
            ${SKILLS[key].name}<b>${level}</b></div>`,
            )
            .join('')}
        </div>
      </section>
      ${equipment(ctx)}
    </div>
  </div>`
}

function recordRow(ctx, [key, record]) {
  const { preset, strokes, par, mode, delta, time, name, kind } = record
  return `<div class="pf-line pf-record">
    <span class="pf-score">${signed(delta)}</span>
    <div><strong>${escape(name)}</strong>
      <small>${modes[mode]} · ${PRESETS[preset].name} · ${kinds[kind]}</small></div>
    <div><b>${num(strokes)} strokes · Par ${num(par)}</b><small>${date.format(time)}</small></div>
    ${pinButton(ctx, recordID(key), name)}
  </div>`
}

function records(ctx, state) {
  const { save } = ctx
  const all = Object.entries(save.records)
  const list = all
    .filter(
      ([, r]) =>
        (!state.kind || r.kind === state.kind) &&
        (!state.mode || r.mode === state.mode) &&
        (!state.preset || String(r.preset) === state.preset),
    )
    .sort((a, b) => compareScores(a[1], b[1]))
  const current = challenges()
  const lifetime = totals(save)
  const activeCount = (kind) => current[kind].filter((c) => save.challenges[c.id]).length
  return `<section class="panel">
    <div class="pf-between"><h2>Personal bests</h2>
      <div class="row">
        ${filter('Mode', 'mode', state.mode, { '': 'Both modes', ...modes })}
        ${filter('Courses', 'kind', state.kind, { '': 'All', ...kinds })}
        ${filter('Preset', 'preset', state.preset, { '': 'All', ...PRESETS.map((p) => p.name) })}
      </div>
    </div>
    <p class="muted">Best score by course, mode and preset. E means even par.</p>
    ${
      pageRows(list, state.page)
        .map((row) => recordRow(ctx, row))
        .join('') || '<div class="pf-empty">Finish a full round to record a score here.</div>'
    }
    ${pager(state.page, list.length)}
  </section>
  <div class="pf-cols">
    <section class="panel"><h2>Distance records</h2>
      <p class="muted">${distanceRule}</p>
      ${Object.entries(modes)
        .map(([key, label]) => {
          const t = totals(save, key)
          return `<div class="pf-between pf-rule"><b>${label}</b>
          <span>Throw ${t.longest ? ctx.distance(t.longest) : '—'}</span>
          <span>Throw-in ${t.longestMake ? ctx.distance(t.longestMake) : '—'}</span>
        </div>`
        })
        .join('')}
    </section>
    <section class="panel"><div class="pf-between"><h2>Challenges</h2>
      <button class="pf-link" data-pf="go" value="challenges">Play ${ctx.icon('ChevronRight', 16)}</button></div>
      <p class="muted">Unranked rounds · UTC resets</p>
      ${['daily', 'weekly']
        .map(
          (kind) => `<div class="pf-between pf-rule">
        <b>${kind === 'daily' ? 'Today' : 'This week'}</b>
        <span>${activeCount(kind)} / ${current[kind].length} courses</span><span>${num(lifetime[kind])} lifetime rounds</span>
      </div>`,
        )
        .join('')}
    </section>
  </div>`
}

function claimButton(id) {
  return `<button class="btn gold small" data-pf="claim" value="${escape(id)}">Claim</button>`
}

function awardCard(ctx, award) {
  const status = award.claimedAt
    ? 'Claimed'
    : award.completedAt
      ? 'Ready'
      : award.progress
        ? 'In progress'
        : 'Locked'
  const time = award.claimedAt || award.completedAt
  return `<article class="pf-award ${ready(award) ? 'pf-ready' : ''}">
    <div class="pf-line">
      ${medal(ctx, award)}<div><h3>${escape(award.name)}</h3><small>${award.category} · ${status}</small></div>
      ${prizes(ctx, award)}
    </div>
    <p>${escape(award.description)}</p>
    <div class="pf-between">
      ${meter(award.progress, award.target)}<b>${num(award.progress)} / ${num(award.target)}</b>
    </div>
    ${
      time
        ? `<div class="pf-between">
      <small>${date.format(time)}</small>
      <div class="row">${pinButton(ctx, award.id, award.name)}${ready(award) ? claimButton(award.id) : ''}</div>
    </div>`
        : ''
    }
  </article>`
}

function awardsView(ctx, state, awards) {
  const pending = awards.filter(ready)
  const won = awards.filter((a) => a.completedAt)
  const groups = { '': 'All awards' }
  for (const category of categories) groups[category] = category
  const list = awards.filter((a) => !state.category || a.category === state.category)
  const rank = (a) => (ready(a) ? 0 : a.claimedAt ? 3 : a.progress ? 1 : 2)
  list.sort(
    (a, b) =>
      rank(a) - rank(b) ||
      b.completedAt - a.completedAt ||
      b.progress / b.target - a.progress / a.target,
  )
  return `<section class="panel">
    <div class="pf-between">
      <h2>${won.length} / ${awards.length} unlocked</h2>
      <div class="row">
        ${filter('Category', 'category', state.category, groups)}
        <button class="btn gold" data-pf="claim" value="all" ${pending.length ? '' : 'disabled'}>
          ${ctx.icon('Gift', 20)} Claim all (${pending.length})
        </button>
      </div>
    </div>
    <p class="muted">Each award pays once. Daily and weekly course bonuses reset separately.</p>
    <details class="pf-info">
      <summary>Distance rules</summary><p>${distanceRule} Realistic and Power Golf have separate awards.
        Only Power Golf allows powers and cyborg discs.</p>
    </details>
    <div class="pf-awards">${pageRows(list, state.page)
      .map((a) => awardCard(ctx, a))
      .join('')}</div>
    ${pager(state.page, list.length)}
  </section>`
}

function wallet(ctx, state) {
  const { save, money, icon } = ctx
  const earned = { cash: 0, gems: 0 }
  const spent = { cash: 0, gems: 0 }
  const rows = save.ledger.slice().reverse()
  for (const entry of rows) {
    if (entry.id === 'migration:0') continue
    for (const unit of ['cash', 'gems']) {
      const total = entry[unit] > 0 ? earned : spent
      total[unit] += Math.abs(entry[unit])
    }
  }
  const amount = (value, unit) =>
    !value
      ? ''
      : `<span class="${value > 0 ? 'pf-gain' : 'pf-loss'}">${value > 0 ? '+' : '−'}${unit(Math.abs(value))}</span>`
  return `<section class="panel">
    <div class="pf-balances">
      ${[
        ['Balance', save],
        ['Earned', earned],
        ['Spent', spent],
      ]
        .map(
          ([title, v]) => `<div>
        <h3>${title}</h3><b>${money(v.cash)}</b><span>${icon('Gem', 18)} ${gems(v.gems)}</span>
      </div>`,
        )
        .join('')}
    </div>
    <p class="muted">Earnings exclude your $100 starting balance.</p>
    <div class="pf-between pf-showtitle">
      <h2>Transactions</h2>
      <button class="pf-link" data-pf="go" value="shop">Shop ${icon('ChevronRight', 16)}</button>
    </div>
    ${
      pageRows(rows, state.page)
        .map(
          (entry) => `<details class="pf-entry">
      <summary>
        <span><strong>${escape(entry.reason)}</strong><small>${date.format(entry.time)}</small></span>
        <span>${amount(entry.cash, money)} ${amount(entry.gems, gems)}</span>
      </summary>
      <div>Balance after transaction · ${money(entry.balance)} · ${gems(entry.gemBalance)}
        <small>Transaction ID · ${escape(entry.id)}</small>
      </div></details>`,
        )
        .join('') || '<div class="pf-empty">Your first purchase or reward will appear here.</div>'
    }
    ${pager(state.page, rows.length)}
  </section>`
}

export function profile(ctx, data = {}) {
  const { save } = ctx
  const views = { career, records, awards: awardsView, wallet }
  const tab = data.tab === 'achievements' ? 'awards' : data.tab
  const state = {
    tab: Object.hasOwn(tabs, tab) ? tab : 'career',
    page: 0,
    kind: '',
    category: '',
    mode: '',
    preset: '',
  }
  ctx.screen('Player profile', '<div class="dg-profile stack"></div>', data.back || 'hub')
  const root = ctx.root.querySelector('.dg-profile')

  function render(focus, reset = false) {
    const awards = achievements(save)
    const count = awards.filter(ready).length
    root.innerHTML = `<div class="tabs" role="group" aria-label="Profile sections">
      ${Object.entries(tabs)
        .map(
          ([key, label]) => `<button class="${state.tab === key ? 'active' : ''}"
        aria-pressed="${state.tab === key}" data-pf="tab" value="${key}">${label}
        ${key === 'awards' && count ? `<span class="pf-count">${count}</span>` : ''}</button>`,
        )
        .join('')}
    </div>${views[state.tab](ctx, state, awards)}`
    if (reset) root.closest('.app-scroll')?.scrollTo(0, 0)
    if (focus) {
      const button = Array.from(root.querySelectorAll('[data-pf], [data-pf-filter]')).find(
        (el) =>
          el.dataset.pf === focus.dataset.pf &&
          el.dataset.pfFilter === focus.dataset.pfFilter &&
          el.value === focus.value,
      )
      const fallback = root.querySelector('button.active')
      const target = button && !button.disabled ? button : fallback
      target.focus({ preventScroll: true })
    }
  }

  root.addEventListener('change', (event) => {
    const key = event.target.dataset.pfFilter
    if (!key) return
    state[key] = event.target.value
    state.page = 0
    render(event.target)
  })
  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-pf]')
    if (!button) return
    const {
      value,
      dataset: { pf },
    } = button
    if (pf === 'go') return ctx.go(value)
    if (pf === 'tab') {
      state.tab = value
      state.page = 0
    }
    if (pf === 'page') state.page = Number(value)
    if (pf === 'pin') {
      const index = save.pins.indexOf(value)
      if (index !== -1) save.pins.splice(index, 1)
      else save.pins.push(value)
      if (ctx.commit() !== false) {
        ctx.toast(index === -1 ? 'Pinned to your showcase' : 'Removed from your showcase')
      }
    }
    if (pf === 'claim') {
      const reward = claim(save, value)
      if (!reward.count) return
      if (ctx.commit() !== false) {
        ctx.sound('coin')
        ctx.toast(`Collected ${ctx.money(reward.cash)}${reward.gems ? ' and ' + gems(reward.gems) : ''}`)
      }
    }
    render(button, pf === 'page' || pf === 'tab')
  })
  render()
}
