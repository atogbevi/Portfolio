/**
 * Rebuilds the French project objects from structure + fr.json
 * and compares them to tmp/i18n-baseline/projects.json.
 *
 *   node scripts/check-project-copy.mjs
 */
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { projects } = await import(new URL('../app/data/projects.ts', import.meta.url).href)
const { mergeProject } = await import(new URL('../app/utils/projectContent.ts', import.meta.url).href)
const fr = JSON.parse(await readFile(join(root, 'i18n/locales/fr.json'), 'utf8'))
const baseline = JSON.parse(await readFile(join(root, 'tmp/i18n-baseline/projects.json'), 'utf8'))

const merged = projects.map(structure => mergeProject(structure, fr.projects[structure.slug]))
const actual = JSON.stringify(merged)
const expected = JSON.stringify(baseline)
if (actual === expected) {
  console.log(`French project content matches the baseline (${merged.length} projects)`)
} else {
  const left = JSON.parse(expected)
  const right = JSON.parse(actual)
  for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
    const a = JSON.stringify(left[index])
    const b = JSON.stringify(right[index])
    if (a !== b) {
      console.error(`DIFF ${left[index]?.slug || right[index]?.slug || index}`)
      console.error('baseline', a?.slice(0, 400))
      console.error('merged  ', b?.slice(0, 400))
    }
  }
  process.exit(1)
}
