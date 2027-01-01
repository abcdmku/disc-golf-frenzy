const version = '525ec64d95a98aa8'
const files = ["arcade/effects/stamps.webp","arcade/gadgets/stunts.glb","arcade/gate/gate.glb","arcade/land/beach.glb","arcade/land/candy.glb","arcade/land/city.glb","arcade/loot/coin.glb","arcade/loot/core.glb","arcade/loot/hoops.glb","arcade/parts/parts.glb","arcade/powers/boost.webp","arcade/powers/bounce.webp","arcade/powers/charge.webp","arcade/powers/gyro.webp","arcade/powers/launch.webp","arcade/powers/lucky.webp","arcade/powers/magnet.webp","arcade/powers/rockets.webp","arcade/powers/spring.webp","arcade/powers/warp.webp","arcade/powers/wingmen.webp","arcade/powers/wings.webp","arcade/skins/donut.glb","arcade/skins/donut.webp","arcade/skins/gold.glb","arcade/skins/gold.webp","arcade/skins/halo.glb","arcade/skins/halo.webp","arcade/skins/meteor.glb","arcade/skins/meteor.webp","arcade/skins/pizza.glb","arcade/skins/pizza.webp","arcade/skins/saw.glb","arcade/skins/saw.webp","arcade/skins/shark.glb","arcade/skins/shark.webp","arcade/skins/tire.glb","arcade/skins/tire.webp","arcade/skins/ufo.glb","arcade/skins/ufo.webp","arcade/skins/vinyl.glb","arcade/skins/vinyl.webp","arcade/skins/void.glb","arcade/skins/void.webp","arcade/sky/sky.glb","arcade/sound/blast.mp3","arcade/track/deck.webp","arcade/track/track.glb","arcade/warp/toys.glb","assets/arcade-BlXEg-b_.js","assets/arcade-Ct5NqhZ3.css","assets/bangers-latin-400-normal-BAEm-Pv0.woff","assets/bangers-latin-400-normal-DeHY8Ncq.woff2","assets/debug-BYgCisxz.js","assets/debug-Bht_OT-K.css","assets/discmodel-Bt8KU0Do.js","assets/index-DFc-S5Gp.js","assets/index-DG3ZOB8c.css","assets/lilita-one-latin-400-normal-87r-Z-Re.woff2","assets/lilita-one-latin-400-normal-DXkechA3.woff","assets/nunito-cyrillic-ext-wght-normal-D4X5GqEv.woff2","assets/nunito-cyrillic-wght-normal-CY6AOgYE.woff2","assets/nunito-latin-ext-wght-normal-CXYtwYOx.woff2","assets/nunito-latin-wght-normal-BzFMHfZw.woff2","assets/nunito-vietnamese-wght-normal-U01xdrZh.woff2","assets/play-B68D1Aiy.js","audio/fairway.mp3","audio/green.mp3","disc.svg","feedback/contacts.mp3","frenzy.html","grip/glove.glb","index.html","landmarks/barn.glb","landmarks/bench.glb","landmarks/fence.glb","landmarks/mill.glb","landmarks/shard.glb","landmarks/windpump.glb","licenses/bangers.txt","licenses/lilita-one.txt","licenses/lucide.txt","licenses/nunito.txt","licenses/three.txt","logo.webp","meadow.webp","nature/bush_common.glb","nature/bush_flowering.glb","nature/fern_1.glb","nature/flower_a_group.glb","nature/flower_b_group.glb","nature/grass_common_short.glb","nature/pebble_round_1.glb","nature/plant_broad_large.glb","nature/plant_leafy_large.glb","nature/rock_medium_1.glb","nature/rock_medium_2.glb","nature/tree_common_1.glb","nature/tree_common_3.glb","nature/tree_common_5.glb","nature/tree_dead_1.glb","nature/tree_pine_4.glb","nature/tree_pine_5.glb","nature/tree_twisted_1.glb","nature/trees.webp","play.html","skies/canyon.webp","skies/cirrus.webp","skies/glacier.webp","skies/meadow.webp","skies/tempest.webp","skies/woodland.webp","turf/CREDITS.txt","turf/leafy_grass_diff_1k.webp","turf/leafy_grass_nor_gl_1k.webp","worlds.webp"]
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
