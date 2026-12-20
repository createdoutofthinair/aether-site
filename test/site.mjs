import { strict as assert } from 'node:assert'
import { readFile, access, readdir } from 'node:fs/promises'
import { capacity, exportPlan, presets } from '../src/planning.ts'
import { enginePlan, serverPlan, releases } from '../src/plan.ts'
import { scenes, systems, art } from '../src/systems.ts'
import { labs } from '../src/labs.ts'
import { volumes } from '../src/guides.ts'

const root = new URL(process.argv[2] === 'dist' ? '../dist/' : '../public/', import.meta.url)
const plan = await readFile(new URL('../ROADMAP.md', import.meta.url), 'utf8')
assert.equal(plan, exportPlan(), 'Run npm run roadmap after changing the plan')
for (const items of [systems, labs]) {
  assert.equal(new Set(items.map(item=>item.id)).size,items.length)
}
for (const item of [...systems,...labs,...scenes,...releases]) {
  await access(new URL(art(item.image),root))
}
for (const scene of scenes) assert.ok(systems.some(item=>item.id===scene.system))
for (const system of systems) {
  assert.ok(labs.some(item=>item.id===system.lab))
  for (const [v,p] of system.pages) assert.ok(p>=1 && p<=volumes[v].pages)
}
for (const lab of labs) assert.ok(systems.some(item=>item.id===lab.system))
const source = new URL('../src/', import.meta.url)
const files = (await readdir(source)).filter(f => /\.(tsx?|css|json)$/.test(f))
for (const file of [...files, '../index.html', '../ROADMAP.md']) {
  const text = await readFile(new URL(file,source), 'utf8')
  assert.doesNotMatch(text, /https?:\/\/|target=["']_blank|window\.open\(/i, file+' must keep navigation local')
}
const work = [...enginePlan,...serverPlan]
assert.equal(new Set(work.map(w=>w.code)).size,work.length)
for (const item of work) {
  assert.ok(item.acceptance && item.actions.length===3)
  assert.ok(plan.includes('### '+item.code))
}
assert.equal(releases.length,5)
const regional = capacity(presets[1])
assert.equal(regional.active,32)
assert.equal(regional.reserve,40)
assert.equal(regional.snapshot,1488)
assert.equal(regional.mbps,223.2)
assert.ok(Math.abs(regional.gbHour-100.44)<1e-8)
assert.equal(capacity(presets[0]).kbps,79.2)
assert.equal(capacity({...presets[1],hz:30}).mbps,regional.mbps*2)
console.log('Verified',systems.length,'systems,',labs.length,'Studio entries,',work.length,'work items, five releases and capacity calculations')
