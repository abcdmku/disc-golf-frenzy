// One local profile: settings and game progress. A backup survives a write
// that gets cut short, and a stale tab can't overwrite a newer one.
// Phones and tablets start on low. Anyone can change it in settings.
const usual = () => (globalThis.matchMedia?.('(pointer: coarse)').matches ? 'low' : 'high')
export const SAVE_KEY = 'disc-golf-frenzy.progress'
const BACKUP_KEY = SAVE_KEY + '.backup'
// Before the normal disc golf game moved out, both shared this profile. Disc
// Golf Tour still owns it, so read it once and never write to it.
const SHARED_KEY = 'disc-golf-frenzy.save'

const isObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v)
const unit = (n, fallback) => (Number.isFinite(n) && n >= 0 && n <= 1 ? n : fallback)

export function tidySettings(s) {
  const from = isObject(s) ? s : {}
  return {
    music: unit(from.music, 0.35),
    sfx: unit(from.sfx, 0.65),
    muted: from.muted === true,
    reduced: from.reduced === true,
    units: from.units === 'm' ? 'm' : 'ft',
    quality: ['low', 'high'].includes(from.quality) ? from.quality : usual(),
    particles: unit(from.particles, 1),
    camera: Number.isFinite(from.camera) ? Math.min(1.35, Math.max(0.7, from.camera)) : 1,
  }
}
export const fresh = () => ({ version: 1, revision: 0, settings: tidySettings(), arcade: {} })

function read(storage, key) {
  try {
    const value = JSON.parse(storage.getItem(key))
    return isObject(value) ? value : null
  } catch {
    return null
  }
}

export function load(storage = localStorage) {
  const own = [SAVE_KEY, BACKUP_KEY].map((k) => read(storage, k)).find((s) => s?.version === 1)
  const from = own ?? read(storage, SHARED_KEY) ?? {}
  return {
    version: 1,
    revision: own && Number.isSafeInteger(own.revision) ? own.revision : 0,
    settings: tidySettings(from.settings),
    arcade: isObject(from.arcade) ? from.arcade : {},
  }
}

export function persist(save, storage = localStorage) {
  try {
    const stored = read(storage, SAVE_KEY)
    if (stored && stored.revision > save.revision) return false
    save.revision++
    const text = JSON.stringify(save)
    storage.setItem(SAVE_KEY, text)
    storage.setItem(BACKUP_KEY, text)
    return true
  } catch {
    return false
  }
}
