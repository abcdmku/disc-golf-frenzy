import { icon } from './graphics.js'

const bindings = {
  Space: 'Throw and release',
  KeyR: 'Replay',
  KeyM: 'Plan your line',
  KeyA: 'Aim left',
  KeyD: 'Aim right',
  KeyW: 'Raise power',
  KeyS: 'Lower power',
  KeyQ: 'Lower angle',
  KeyE: 'Raise angle',
  Digit1: 'Speed boost',
  Digit2: 'Glide boost',
  Digit3: 'Turn boost',
  Digit4: 'Wind change',
}
const codes = [
  'Space',
  ...Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ', (c) => 'Key' + c),
  ...Array.from('1234567890', (n) => 'Digit' + n),
]
const label = (code) => code.replace(/^(Key|Digit)/, '')

function controls(ctx) {
  const s = ctx.save.settings
  const keys = (s.keys ??= {})
  const panel = ctx.modal(
    'Keyboard controls',
    `<p>Choose a key to change it. If it’s in use, the two actions swap keys. Arrow keys, Enter and Escape stay available.</p>
    <div class="binding-grid">
    ${Object.entries(bindings)
      .map(
        ([k, desc]) => `<label>${desc}
      <select data-bind="${k}">${codes.map((c) => `<option value="${c}">${label(c)}</option>`).join('')}</select>
    </label>`,
      )
      .join('')}
    </div><div class="dialog-footer"><button class="btn light" data-defaults>Reset keys</button><button class="btn gold" data-close>Done</button></div>`,
  )
  const inputs = [...panel.querySelectorAll('[data-bind]')]
  const update = () =>
    inputs.forEach((el) => {
      el.value = keys[el.dataset.bind] || el.dataset.bind
    })
  update()
  for (const el of inputs)
    el.onchange = () => {
      const key = el.dataset.bind
      const conflict = Object.keys(bindings).find((k) => (keys[k] || k) === el.value)
      if (conflict) keys[conflict] = keys[key] || key
      keys[key] = el.value
      update()
      ctx.commit()
    }
  panel.querySelector('[data-defaults]').onclick = () => {
    s.keys = {}
    ctx.commit()
    controls(ctx)
  }
}

export function guide(ctx) {
  const keys = ctx.save.settings.keys || {}
  const key = (k) => label(keys[k] || k)
  ctx.modal(
    'How to play',
    `<section class="stack">
    <div><h3>Frenzy Arcade</h3>Hold Launch to charge your cannon, then release. Steer for hoops, scoop up bolts and hit bombs for airtime. Hold Boost to climb or use Slam to bounce. Spend bolts on Warp Drive to jump between worlds. Hold Boost in a tunnel for 50% more distance.</div>
    <div><h3>Reach the basket</h3>Take as few throws as possible. Every stroke counts, including a penalty for water, ravines and out of bounds. Any completed round advances the campaign.</div>
    <div><h3>Aim and shape</h3>Drag the course left or right to aim and up or down to adjust loft. Tap the map or press ${key('KeyM')} to measure distance and elevation. The dots estimate the start of your flight. The wind arrow points downwind.</div>
    <div><h3>Throw</h3>Flick the disc straight up to use the selected power. To set power by hand, pull down first. The mint mark shows your original setting. A faster flick adds spin. A crooked stroke adds wobble.</div>
    <div><h3>Meter and replay</h3>Use ↑ and ↓ for power. Tap Throw or press ${key('Space')} twice, aiming for the center of the meter on the second tap. Tap the eye for a different camera. Press ${key('KeyR')} for replay or Esc to pause.</div>
    <div><h3>Power Golf</h3>In flight, steer with the arrows and use ${[1, 2, 3, 4].map((i) => key('Digit' + i)).join(' / ')} for speed, glide, turn or wind. Collect gates to replenish influence. Realistic mode locks the flight on release.</div>
    <button class="btn gold" data-close>Got it</button></section>`,
  )
}

export function settings(ctx, data) {
  const { save, root } = ctx
  const s = save.settings
  const slider = (name, label, min = 0, max = 100, step = 5, value = s[name]) => `
   <label><span>${label} <output>${Math.round(value * 100)}%</output></span>
   <input type="range" data-key="${name}" min="${min}" max="${max}" step="${step}" value="${Math.round(value * 100)}"></label>`
  const toggle = (name, label) =>
    `<label>${label}<input data-key="${name}" type="checkbox" ${s[name] ? 'checked' : ''}></label>`
  const select = (name, label, values) =>
    `<label>${label}<select data-key="${name}">${values.map(([value, title]) => `<option value="${value}" ${s[name] === value ? 'selected' : ''}>${title}</option>`).join('')}</select></label>`
  ctx.screen(
    'Settings',
    `<section class="preferences stack">
    <div class="panel stack">
      <h2>${icon('Volume2')} Sound</h2>
      ${toggle('muted', 'Mute all')}
      ${slider('music', 'Music')}${slider('sfx', 'Sound effects')}${slider('siren', 'Tornado siren')}
      <p class="muted">Weather warnings and story captions are always visible.</p>
    </div>
    <div class="panel stack">
      <h2>${icon('Monitor')} Display</h2>
      ${select('units', 'Distance', [
        ['ft', 'Feet'],
        ['m', 'Meters'],
      ])}
      ${select('quality', 'Graphics', [
        ['high', 'High'],
        ['medium', 'Medium'],
        ['low', 'Low'],
      ])}
      ${slider('scale', 'UI size', 85, 125)}
      ${slider('particles', 'Weather effects', 0, 100, 10, s.particles ?? 1)}
      ${toggle('reduced', 'Reduce motion')}
    </div>
    <div class="panel stack">
      <h2>${icon('Flag')} On the course</h2>
      ${slider('camera', 'Follow distance', 65, 160)}
      ${toggle('familiarity', 'Course familiarity')}
      <label>Estimated flight path<input data-key="preview" type="checkbox" ${s.preview === false ? '' : 'checked'}></label>
      <p class="muted">Familiarity reduces release errors by up to 10% on courses you finish often.</p>
    </div>
    <div class="panel stack">
      <h2>${icon('BookOpen')} Player guide</h2>
      <button class="btn light" data-keys>Keyboard controls</button>
      <button class="btn light" data-help>How to play</button>
      <button class="btn light" data-nav="intro">Watch intro</button>
      <button class="btn" data-lessons>Restart tutorial</button>
      <p class="muted">Progress saves automatically in this browser. Restarting the tutorial keeps your discs, records and wallet.</p>
    </div>
  </section>`,
    data.back || 'hub',
  )
  root.querySelectorAll('[data-key]').forEach((el) => {
    el.oninput = () => {
      s[el.dataset.key] =
        el.type === 'checkbox' ? el.checked : el.type === 'range' ? +el.value / 100 : el.value
      if (el.type === 'range') el.closest('label').querySelector('output').textContent = el.value + '%'
      ctx.applySettings()
    }
    el.onchange = () => ctx.commit()
  })
  root.querySelector('[data-help]').onclick = () => guide(ctx)
  root.querySelector('[data-keys]').onclick = () => controls(ctx)
  root.querySelector('[data-lessons]').onclick = () => {
    save.tutorial = 0
    ctx.commit()
    ctx.go('story')
  }
}
