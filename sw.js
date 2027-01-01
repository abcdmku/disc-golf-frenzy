const version = 'c4f6e073c643bab1'
const files = ["assets/bangers-latin-400-normal-BAEm-Pv0.woff","assets/bangers-latin-400-normal-DeHY8Ncq.woff2","assets/debug-BZf17YuQ.js","assets/debug-Bht_OT-K.css","assets/index-DMVHJ1Gf.css","assets/index-EY1yolTa.js","assets/lilita-one-latin-400-normal-87r-Z-Re.woff2","assets/lilita-one-latin-400-normal-DXkechA3.woff","assets/nunito-cyrillic-ext-wght-normal-D4X5GqEv.woff2","assets/nunito-cyrillic-wght-normal-CY6AOgYE.woff2","assets/nunito-latin-ext-wght-normal-CXYtwYOx.woff2","assets/nunito-latin-wght-normal-BzFMHfZw.woff2","assets/nunito-vietnamese-wght-normal-U01xdrZh.woff2","assets/play-rsRGRITX.js","audio/fairway.mp3","audio/green.mp3","disc.svg","index.html","licenses/bangers.txt","licenses/lilita-one.txt","licenses/lucide.txt","licenses/nunito.txt","licenses/three.txt","logo.webp","meadow.webp","nature/bush_flowering.glb","nature/fern_1.glb","nature/flower_a_group.glb","nature/flower_b_group.glb","nature/grass_common_short.glb","nature/rock_medium_1.glb","nature/rock_medium_2.glb","nature/tree_common_3.glb","nature/tree_common_5.glb","nature/tree_dead_1.glb","nature/tree_pine_4.glb","nature/tree_pine_5.glb","nature/trees.webp","story.webp","worlds.webp"]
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
