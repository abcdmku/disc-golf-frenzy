import { CAMPAIGN, PRESETS, WORLDS, challenges, makeRound, practiceHole } from './courses.js'
import { CATALOG, addDisc, equip } from './discs.js'
import { windAt } from './physics.js'
import { transact } from './save.js'

function inspect({ flight: f, shot }) {
  const n = (v) => v.toFixed(2)
  const xyz = (p) => [p.x, p.y, p.z].map(n).join(' / ')
  const { x, z, phase } = windAt(f.hole, f.pos, f.time)
  const rpm = Math.round((f.spinRate * 30) / Math.PI)
  const events = f.events.map((e) => `${n(e.time)} s · ${e.type}`)
  return [
    `${f.disc.name} · ${f.mode} · ${f.type}`,
    `Seed ${shot.seed} · tick ${f.tick}`,
    `Power ${n(shot.power * 100)}% · timing ${n(shot.timing)}`,
    `Aim ${n(shot.aim)}° · release ${n(shot.angle)}°`,
    `Nose ${n(shot.nose)}° · hyzer ${n(shot.hyzer)}°`,
    '',
    `Position (m)\n${xyz(f.pos)}`,
    `Velocity (m/s)\n${xyz(f.vel)}`,
    `Spin ${rpm} rpm · roll ${n((f.roll * 180) / Math.PI)}°`,
    `Drag ${f.drag.toFixed(5)} · lift ${n(f.lift)}`,
    `${f.hole.weather.type} · ${phase}`,
    `Local wind X/Z (m/s) ${n(x)} / ${n(z)}`,
    f.active.wind > 0 && 'Wind Change · tailwind 8 m/s',
    f.mode === 'frenzy' && `Influence ${n(f.influence)}`,
    '',
    `${n(f.time)} s · ${f.done ? f.outcome : 'In play'}`,
    f.done && `Qualified ${n(f.distance)} m · penalty ${f.penalty}`,
    ...events,
  ]
    .filter((line) => line !== false)
    .join('\n')
}

// Main supplies a fresh in-memory profile with persistence disabled. Keep this
// panel outside the route container so a throw can be inspected from any screen.
export function initDebug(ctx) {
  if (new URLSearchParams(location.search).get('debug') !== '1') return
  const { save } = ctx
  const { daily, weekly } = challenges()
  const courses = [...CAMPAIGN, ...daily, ...weekly]
  const exit = new URL(location.href)
  exit.searchParams.delete('debug')
  const dock = document.createElement('aside')
  dock.className = 'dg-debug'
  dock.setAttribute('aria-label', 'Debug tools')
  dock.innerHTML = `
    <button class="btn gold small dd-toggle" aria-expanded="false" aria-controls="dd-panel" aria-keyshortcuts="F2">Debug</button>
    <div id="dd-panel" class="panel" hidden>
      <header><h3>Test session</h3><button class="btn small light" data-exit>Exit debug</button></header>
      <small>Progress resets on reload. Press F2 to toggle.</small>
      <div class="tabs">
        <button class="active" aria-pressed="true">Setup</button>
        <button aria-pressed="false">Flight</button>
      </div>
      <div class="dd-setup">
        <label>Course<select name="course"></select></label>
        <label>Preset<select name="preset"></select></label>
        <label>Mode<select name="mode">
          <option value="realistic">Realistic</option>
          <option value="frenzy">Power Golf</option>
        </select></label>
        <label>Weather<select name="weather"></select></label>
        <label>Disc<select name="disc"></select></label>
        <button class="btn small gold" data-launch></button>
        <div class="dd-grants">
          <button class="btn small" data-spawn>Add to bag</button>
          <button class="btn small" data-grant>+$5,000 · 50 Gems</button>
        </div>
        <small role="status"></small>
      </div>
      <pre hidden></pre>
    </div>`
  document.body.append(dock)
  const find = (query) => dock.querySelector(query)
  const panel = find('#dd-panel')
  const toggle = find('.dd-toggle')
  const setup = find('.dd-setup')
  const telemetry = find('pre')
  const tabs = [...dock.querySelectorAll('.tabs button')]
  const [course, preset, mode, weather, disc] = dock.querySelectorAll('select')
  const launch = find('[data-launch]')
  const spawn = find('[data-spawn]')
  let latest, timer

  for (const c of courses) {
    const group = c.kind === 'campaign' ? WORLDS[c.world].name : c.kind
    course.add(new Option(`${group} ${c.number} · ${c.name}`, c.id))
  }
  PRESETS.forEach((p, i) => preset.add(new Option(`${p.name} · ${p.holes} holes`, i)))
  mode.value = save.mode
  function limits() {
    const frenzy = mode.value === 'frenzy'
    const previous = weather.value
    const selected = disc.value || save.equipped
    weather.replaceChildren(new Option('Course forecast', ''))
    const skies = ['clear', 'breezy', 'overcast', 'rain', 'snow']
    if (frenzy) skies.push('tornado', 'hurricane', 'blizzard')
    skies.forEach((s) => weather.add(new Option(s[0].toUpperCase() + s.slice(1), s)))
    if (skies.includes(previous)) weather.value = previous
    disc.replaceChildren()
    for (const d of CATALOG) {
      if (d.cyborg && !frenzy) continue
      disc.add(
        new Option(`${d.name} · ${d.cyborg ? 'Cyborg' : d.rarity}`, d.id, false, d.id === selected),
      )
    }
    refresh()
  }
  function refresh() {
    spawn.disabled = !!save.inventory[disc.value]
    launch.textContent = save.round ? 'Equip & replace test round' : 'Equip & start test round'
    find('[role=status]').textContent =
      `${ctx.money(save.cash)} · ${save.gems} Gems · ${Object.keys(save.inventory).length} discs`
  }
  mode.onchange = limits
  disc.onchange = refresh
  limits()

  function update() {
    const next = latest ? inspect(latest) : 'Release a disc to see flight data.'
    if (telemetry.textContent !== next) telemetry.textContent = next
  }
  ctx.inspectFlight = (flight, shot) => {
    latest = { flight, shot }
  }
  function display(open, flightTab = setup.hidden) {
    clearInterval(timer)
    toggle.setAttribute('aria-expanded', String(open))
    panel.hidden = !open
    if (!open) {
      if (dock.contains(document.activeElement)) document.activeElement.blur()
      return
    }
    refresh()
    tabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === Number(flightTab))
      tab.setAttribute('aria-pressed', String(i === Number(flightTab)))
    })
    setup.hidden = flightTab
    telemetry.hidden = !flightTab
    if (flightTab) {
      update()
      timer = setInterval(update, 100)
    }
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => display(true, i === 1)
  })
  toggle.onclick = () => display(panel.hidden)
  find('[data-exit]').onclick = () => location.assign(exit)
  find('[data-grant]').onclick = () => {
    transact(save, { id: 'debug-' + save.ledger.length, reason: 'Debug grant', cash: 5000, gems: 50 })
    ctx.commit()
    refresh()
  }
  spawn.onclick = () => {
    if (!save.inventory[disc.value]) addDisc(save, disc.value)
    ctx.commit()
    refresh()
  }
  launch.onclick = () => {
    const def = courses.find((c) => c.id === course.value)
    const round = makeRound(def, Number(preset.value), mode.value)
    if (weather.value) {
      for (const hole of round.holes) {
        hole.weather = practiceHole(def.world, hole.distance, weather.value, mode.value).weather
      }
    }
    if (!save.inventory[disc.value]) addDisc(save, disc.value)
    save.mode = mode.value
    equip(save, disc.value)
    save.round = null
    display(false)
    ctx.go('play', { round })
  }

  function keydown(event) {
    if (event.key === 'F2' || (!panel.hidden && event.key === 'Escape')) {
      event.preventDefault()
      event.stopPropagation()
      if (!event.repeat) display(panel.hidden)
    } else if (dock.contains(event.target)) {
      // Arrow and space keys on the controls must not change or release the shot.
      event.stopPropagation()
    }
  }
  document.addEventListener('keydown', keydown, true)
  return () => {
    clearInterval(timer)
    document.removeEventListener('keydown', keydown, true)
    delete ctx.inspectFlight
    dock.remove()
  }
}
