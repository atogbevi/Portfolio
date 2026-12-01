/**
 * Extracts visible text from prerendered HTML and dumps projects.ts.
 * Used for the French non-regression snapshot (tmp/i18n-baseline).
 *
 *   node scripts/snapshot-visible-text.mjs capture
 *   node scripts/snapshot-visible-text.mjs compare
 */
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outputDir = join(root, '.output', 'public')
const baselineDir = join(root, 'tmp', 'i18n-baseline')

function decode(text) {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&hellip;/g, '…')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
}

export function visibleText(html) {
  const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? html
  const withoutHidden = body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
  return decode(withoutHidden).replace(/\s+/g, ' ').trim()
}

function routeFromFile(file) {
  const rel = relative(outputDir, file).replaceAll('\\', '/')
  if (rel === 'index.html') return '/'
  return `/${rel.replace(/\/index\.html$/, '')}`
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) files.push(...await walk(full))
    else if (entry.name.endsWith('.html')) files.push(full)
  }
  return files
}

async function capturePages() {
  const files = (await walk(outputDir)).sort()
  const pages = {}
  for (const file of files) {
    const route = routeFromFile(file)
    if (route === '/en' || route.startsWith('/en/')) continue
    const html = await readFile(file, 'utf8')
    pages[route] = visibleText(html)
  }
  return pages
}

async function captureProjects() {
  const mod = await import(pathToFileURL(join(root, 'app/data/projects.ts')).href)
  return mod.projects
}

async function capture() {
  await mkdir(baselineDir, { recursive: true })
  const pages = await capturePages()
  await writeFile(join(baselineDir, 'fr-visible.json'), `${JSON.stringify(pages, null, 2)}\n`)
  const projects = await captureProjects()
  await writeFile(join(baselineDir, 'projects.json'), `${JSON.stringify(projects, null, 2)}\n`)
  console.log(`Saved ${Object.keys(pages).length} FR routes and ${projects.length} projects to ${baselineDir}`)
}

async function compare() {
  const expected = JSON.parse(await readFile(join(baselineDir, 'fr-visible.json'), 'utf8'))
  const actual = await capturePages()
  const routes = [...new Set([...Object.keys(expected), ...Object.keys(actual)])].sort()
  let failed = 0
  for (const route of routes) {
    if (expected[route] === actual[route]) {
      console.log(`ok ${route}`)
      continue
    }
    if (!(route in expected)) {
      failed += 1
      console.log(`DIFF ${route}`)
      console.log('  missing from baseline')
      continue
    }
    if (!(route in actual)) {
      failed += 1
      console.log(`DIFF ${route}`)
      console.log('  missing from build')
      continue
    }
    const a = expected[route]
    const raw = actual[route]
    // The language switcher adds the visible labels "FR" and "EN" twice
    // (header and footer). That is the only allowed difference.
    const switchers = raw.split(' FR EN ').length - 1
    const b = raw.replaceAll(' FR EN ', ' ')
    if (b === a && switchers === 2) {
      console.log(`ok ${route} (language switcher)`)
      continue
    }
    failed += 1
    console.log(`DIFF ${route}`)
    let start = 0
    while (start < a.length && start < b.length && a[start] === b[start]) start += 1
    console.log(`  expected …${a.slice(Math.max(0, start - 80), start + 160)}`)
    console.log(`  actual   …${b.slice(Math.max(0, start - 80), start + 160)}`)
  }
  if (failed) {
    console.error(`${failed} route(s) differ from the French baseline`)
    process.exit(1)
  }
  console.log('French visible text matches the baseline')
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirectRun) {
  const command = process.argv[2] || 'capture'
  if (command === 'capture') await capture()
  else if (command === 'compare') await compare()
  else {
    console.error('Usage: node scripts/snapshot-visible-text.mjs capture|compare')
    process.exit(1)
  }
}
