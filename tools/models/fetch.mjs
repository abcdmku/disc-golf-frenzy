// Download catalogue models or textures: node tools/models/fetch.mjs models 1k boulder_01 …
import { mkdir, writeFile, readFile, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'
const [kind, res, ...ids] = process.argv.slice(2)
const ua = { headers: { 'user-agent': 'asset-fetch/1.0' } }
const get = async (u) => {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(u, ua)
      if (!r.ok) throw new Error(r.status + ' ' + u)
      return Buffer.from(await r.arrayBuffer())
    } catch (e) {
      if (i > 3) throw e
      await new Promise((d) => setTimeout(d, 800 * (i + 1)))
    }
  }
}
const jobs = []
for (const id of ids) {
  const f = `.tmp/models/files/${id}.json`
  await mkdir(dirname(f), { recursive: true })
  if (!existsSync(f)) await writeFile(f, await get(`https://api.polyhaven.com/files/${id}`))
  const j = JSON.parse(await readFile(f, 'utf8'))
  const base = `.tmp/models/raw/${id}`
  const add = (name, o) => {
    const to = normalize(join(base, name))
    if (!to.startsWith(normalize(base))) throw new Error('bad path ' + name)
    jobs.push([to, o.url, o.size])
  }
  if (kind === 'models') {
    const g = j.gltf[res].gltf
    add(`${id}.gltf`, g)
    for (const [n, o] of Object.entries(g.include)) add(n, o)
  } else {
    for (const [want, keys] of Object.entries({
      color: ['Diffuse', 'diff', 'Color'],
      normal: ['nor_gl'],
      height: ['Displacement', 'disp'],
      ao: ['AO'],
      rough: ['Rough'],
    })) {
      const k = keys.find((k) => j[k])
      if (!k) {
        console.log(id, 'has no', want)
        continue
      }
      const o = j[k][res].jpg ?? j[k][res].png
      add(`${want}.${j[k][res].jpg ? 'jpg' : 'png'}`, o)
    }
  }
}
let n = 0
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let job; (job = jobs.shift());) {
      const [to, url, size] = job
      if (existsSync(to) && (await stat(to)).size === size) continue
      await mkdir(dirname(to), { recursive: true })
      await writeFile(to, await get(url))
      n++
    }
  }),
)
console.log('fetched', n)
