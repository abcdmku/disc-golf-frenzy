// Generate an atomic static release. Only the production build registers this worker.
import { createHash } from 'node:crypto'
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { sep } from 'node:path'
import { PLACES } from '../src/arcade-scenery.js'
import { LOOKS } from '../src/arcade-lands.js'

// frenzy.html was this game's address before it had the site to itself.
await writeFile('dist/frenzy.html', await readFile('dist/index.html'))
// play.html used to open the normal disc golf game, which has its own site now.
await writeFile(
  'dist/play.html',
  '<!doctype html><meta charset="utf-8"><title>Disc Golf Tour</title><meta http-equiv="refresh" content="0;url=https://abcdmku.github.io/disc-golf-tour/"><a href="https://abcdmku.github.io/disc-golf-tour/">Play Disc Golf Tour</a>\n',
)
const files = (await readdir('dist', { recursive: true, withFileTypes: true }))
  .filter((d) => d.isFile() && d.name !== 'sw.js')
  .map((d) => [d.parentPath, d.name].join(sep).split(sep).slice(1).join('/'))
  .sort()
const digest = createHash('sha256')
for (const path of files) digest.update(path).update(await readFile('dist/' + path))
const version = digest.digest('hex').slice(0, 16)
const worker = await readFile('tools/worker.js', 'utf8')
// The first two lands come with the game. The rest are large, so each one is
// kept the first time you reach it.
const early = new Set(
  [0, 1]
    .flatMap((i) => [...PLACES[i].map((r) => r.model), LOOKS[i].ring[0]])
    .concat('ember')
    .map((name) => `world/scans/${name}.glb`),
)
const isLate = (path) => path.startsWith('world/scans/') && !early.has(path)
const late = files.filter(isLate)
await writeFile(
  'dist/sw.js',
  `const version = '${version}'\nconst files = ${JSON.stringify(files.filter((f) => !isLate(f)))}\nconst late = ${JSON.stringify(late)}\n` +
    worker,
)
console.log(
  `Offline release ${version} · ${files.length - late.length} assets, ${late.length} kept later`,
)
