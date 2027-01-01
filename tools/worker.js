// "files" and "version" come from tools/offline.js. A waiting worker only
// activates after existing tabs close, so it never breaks an ongoing round.
const scope = self.registration.scope
const prefix = 'disc-golf-frenzy:' + scope + ':'
const current = prefix + version
const urls = new Set(files.map((file) => new URL(file, scope).href))
const entry = new URL('index.html', scope).href
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(current)
      .then((cache) => cache.addAll(Array.from(urls, (url) => new Request(url, { cache: 'reload' })))),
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
  if (!urls.has(target)) return
  event.respondWith(
    caches.open(current).then(async (cache) => (await cache.match(target)) || fetch(event.request)),
  )
})
