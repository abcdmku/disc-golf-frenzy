// Run Blender jobs a few at a time. BLENDER is the path to Blender 4.3.
//   node tools/models/run.mjs scan.py            every scan
//   node tools/models/run.mjs grow.py redArch    just one
import { spawn } from 'node:child_process'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
const [script, ...only] = process.argv.slice(2)
const jobs = JSON.parse(await readFile('tools/models/jobs.json', 'utf8'))[script].filter(
  (j) => !only.length || only.includes(j.id),
)
await mkdir('.tmp/models/log', { recursive: true })
await mkdir('.tmp/models/out', { recursive: true })
const t0 = Date.now()
await Promise.all(
  Array.from({ length: +(process.env.N ?? 4) }, async () => {
    for (let j; (j = jobs.shift());) {
      j.src ??= `.tmp/models/raw/${j.id.split('@')[0]}/${j.id.split('@')[0]}.gltf`
      j.out ??= `.tmp/models/out/${(j.as ?? j.id).replace('@', '_')}.glb`
      const log = await new Promise((d) => {
        let s = ''
        const p = spawn(process.env.BLENDER ?? 'blender', [
          '-b',
          '--factory-startup',
          '--python-exit-code',
          '3',
          '--python',
          `tools/models/${script}`,
          '--',
          JSON.stringify(j),
        ])
        p.stdout.on('data', (x) => (s += x))
        p.stderr.on('data', (x) => (s += x))
        p.on('close', (c) => d(s + '\nexit ' + c))
      })
      await writeFile(`.tmp/models/log/${j.as ?? j.id}.txt`, log)
      const ok = log.split('\n').filter((l) => l.startsWith('##'))
      console.log(
        ok.join('\n') ||
          `!! ${j.id}: ${log
            .split('\n')
            .filter((l) => /Error|error/.test(l))
            .slice(-3)
            .join(' / ')}`,
      )
    }
  }),
)
console.log(((Date.now() - t0) / 1000).toFixed(0) + 's')
