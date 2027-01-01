// "files", "late" and "version" come from tools/offline.js. A new version takes
// over as soon as it's saved. Open pages then reload themselves between throws.
const scope = self.registration.scope
const prefix = 'disc-golf-frenzy:' + scope + ':'
const current = prefix + version
const urls = new Set(files.map((file) => new URL(file, scope).href))
const keep = new Set(late.map((file) => new URL(file, scope).href))
const entry = new URL('index.html', scope).href
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(current)
      .then((cache) => cache.addAll(Array.from(urls, (url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const old = (await caches.keys()).filter((key) => key.startsWith(prefix) && key !== current)
      await Promise.all(old.map((key) => caches.delete(key)))
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  const url = new URL(event.request.url)
  if (event.request.mode === 'navigate') url.search = ''
  const target = url.href === scope ? entry : url.href
  // Models for later lands are saved as the player first meets them.
  if (keep.has(target)) {
    event.respondWith(
      caches.open(current).then(async (cache) => {
        const saved = await cache.match(target)
        if (saved) return saved
        const response = await fetch(event.request)
        if (response.ok) event.waitUntil(cache.put(target, response.clone()))
        return response
      }),
    )
    return
  }
  if (!urls.has(target)) return
  // Prefer a fresh document at the explicit play link, even if the
  // previous release is still active in another tab.
  if (
    event.request.mode === 'navigate' &&
    ['play.html', 'frenzy.html'].some((page) => target === new URL(page, scope).href)
  ) {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then(async (response) => {
          if (response.ok) return response
          return (await caches.open(current)).match(target).then((cached) => cached || response)
        })
        .catch(async () => (await caches.open(current)).match(target)),
    )
    return
  }
  event.respondWith(
    caches.open(current).then(async (cache) => (await cache.match(target)) || fetch(event.request)),
  )
})
