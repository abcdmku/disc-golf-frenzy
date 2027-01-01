import './base.css'
import { icon } from './graphics.js'
import { load, persist } from './save.js'
import { setScene, setupAudio, sound, unlockAudio, updateAudio } from './audio.js'

const save = load()
const root = document.querySelector('#app')
const dialog = document.querySelector('#dialog')
const notice = document.querySelector('#toast')
let toastTimer

function toast(text) {
  clearTimeout(toastTimer)
  notice.textContent = text
  notice.classList.add('show')
  toastTimer = setTimeout(() => notice.classList.remove('show'), 3200)
}
function applySettings() {
  document.documentElement.classList.toggle('reduce', save.settings.reduced)
  updateAudio(save.settings)
}
function commit() {
  if (persist(save)) return true
  toast('Couldn’t save. Reload to get the latest progress.')
  return false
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
  if (e.target.closest('[data-close]')) return close()
  if (e.target !== dialog) return
  const { left, right, top, bottom } = dialog.getBoundingClientRect()
  if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) close()
})
document.addEventListener('pointerdown', unlockAudio, { passive: true })
document.addEventListener('keydown', unlockAudio)
document.addEventListener('click', (e) => e.target.closest('button:enabled') && sound('click'), true)

setupAudio(save.settings)
applySettings()
setScene('arcade')
import('./arcade.js')
  .then(({ playArcade }) =>
    playArcade({ root, save, commit, toast, sound, modal, close, confirm, applySettings }),
  )
  .catch((error) => {
    console.error(error)
    root.innerHTML =
      '<div class="loading"><span>This game needs WebGL 2. Try an up-to-date browser with graphics acceleration on.</span></div>'
  })
if (import.meta.env.PROD && 'serviceWorker' in navigator)
  navigator.serviceWorker
    .register('./sw.js')
    .catch(() => toast('Offline play is unavailable in this browser.'))
