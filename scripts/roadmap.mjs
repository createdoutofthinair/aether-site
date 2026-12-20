import { writeFile } from 'node:fs/promises'
import { exportPlan } from '../src/planning.ts'

await writeFile(new URL('../ROADMAP.md', import.meta.url), exportPlan())
