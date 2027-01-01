const version = '18b288766de92c81'
const files = ["arcade/cannon/CREDITS.txt","arcade/cannon/launcher.glb","arcade/effects/stamps.webp","arcade/gadgets/stunts.glb","arcade/land/islands.glb","arcade/loot/bolt.glb","arcade/skins/donut.webp","arcade/skins/pizza.webp","arcade/skins/shark.webp","arcade/skins/ufo.webp","arcade/sky/parade.glb","arcade/sound/blast.mp3","arcade/track/grain.webp","assets/arcade-C6ASdCT-.css","assets/arcade-CwzC2iFy.js","assets/bangers-latin-400-normal-BAEm-Pv0.woff","assets/bangers-latin-400-normal-DeHY8Ncq.woff2","assets/debug-B7rxLYFq.js","assets/debug-Bht_OT-K.css","assets/discmodel-_TccSW7F.js","assets/index-BH7Ga78G.js","assets/index-BcrQtu3F.css","assets/lilita-one-latin-400-normal-87r-Z-Re.woff2","assets/lilita-one-latin-400-normal-DXkechA3.woff","assets/nunito-cyrillic-ext-wght-normal-D4X5GqEv.woff2","assets/nunito-cyrillic-wght-normal-CY6AOgYE.woff2","assets/nunito-latin-ext-wght-normal-CXYtwYOx.woff2","assets/nunito-latin-wght-normal-BzFMHfZw.woff2","assets/nunito-vietnamese-wght-normal-U01xdrZh.woff2","assets/play-CFNxCVmG.js","audio/fairway.mp3","audio/green.mp3","disc.svg","feedback/contacts.mp3","frenzy.html","grip/glove.glb","index.html","landmarks/barn.glb","landmarks/bench.glb","landmarks/fence.glb","landmarks/mill.glb","landmarks/shard.glb","landmarks/windpump.glb","licenses/bangers.txt","licenses/lilita-one.txt","licenses/lucide.txt","licenses/nunito.txt","licenses/three.txt","logo.webp","meadow.webp","nature/bush_common.glb","nature/bush_flowering.glb","nature/fern_1.glb","nature/flower_a_group.glb","nature/flower_b_group.glb","nature/grass_common_short.glb","nature/pebble_round_1.glb","nature/plant_broad_large.glb","nature/plant_leafy_large.glb","nature/rock_medium_1.glb","nature/rock_medium_2.glb","nature/tree_common_1.glb","nature/tree_common_3.glb","nature/tree_common_5.glb","nature/tree_dead_1.glb","nature/tree_pine_4.glb","nature/tree_pine_5.glb","nature/tree_twisted_1.glb","nature/trees.webp","play.html","skies/canyon.webp","skies/cirrus.webp","skies/glacier.webp","skies/meadow.webp","skies/tempest.webp","skies/woodland.webp","story.webp","turf/CREDITS.txt","turf/leafy_grass_diff_1k.webp","turf/leafy_grass_nor_gl_1k.webp","worlds.webp"]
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
