// Generate an atomic static release. Only the production build registers this worker.
import { createHash } from 'node:crypto'
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { sep } from 'node:path'

// Keep a direct release URL for players returning from the first offline
// version. Its installed worker serves the old index until all tabs close.
for (const page of ['play', 'frenzy'])
  await writeFile('dist/' + page + '.html', await readFile('dist/index.html'))
const files = (await readdir('dist', { recursive: true, withFileTypes: true }))
  .filter((d) => d.isFile() && d.name !== 'sw.js')
  .map((d) => [d.parentPath, d.name].join(sep).split(sep).slice(1).join('/'))
  .sort()
const digest = createHash('sha256')
for (const path of files) digest.update(path).update(await readFile('dist/' + path))
const version = digest.digest('hex').slice(0, 16)
const worker = await readFile('tools/worker.js', 'utf8')
await writeFile(
  'dist/sw.js',
  `const version = '${version}'\nconst files = ${JSON.stringify(files)}\n` + worker,
)
console.log(`Offline release ${version} · ${files.length} assets`)
