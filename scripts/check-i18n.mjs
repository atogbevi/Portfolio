/**
 * Checks locale parity and leftover French copy.
 *
 *   node scripts/check-i18n.mjs
 */
import { readdir, readFile } from 'node:fs/promises'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const fr = JSON.parse(await readFile(join(root, 'i18n/locales/fr.json'), 'utf8'))
const en = JSON.parse(await readFile(join(root, 'i18n/locales/en.json'), 'utf8'))
const failures = []

function flatten(value, prefix = '') {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => flatten(item, `${prefix}[${index}]`))
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => flatten(item, prefix ? `${prefix}.${key}` : key))
  }
  return [[prefix, value]]
}

function segments(path) {
  return path.split(/\.|\[|\]/).filter(Boolean)
}

const frPairs = flatten(fr)
const enPairs = flatten(en)
const frKeys = new Set(frPairs.map(([key]) => key))
const enKeys = new Set(enPairs.map(([key]) => key))

for (const key of frKeys) {
  if (!enKeys.has(key)) failures.push(`missing in en: ${key}`)
}
for (const key of enKeys) {
  if (!frKeys.has(key)) failures.push(`missing in fr: ${key}`)
}
for (const [key, value] of [...frPairs, ...enPairs]) {
  if (typeof value === 'string' && value.trim() === '') failures.push(`empty value: ${key}`)
}

const sourceFiles = []
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'archive') continue
      await walk(full)
    } else if (/\.(vue|ts)$/.test(entry.name) && !entry.name.includes('archived-card-copy')) {
      sourceFiles.push(full)
    }
  }
}
await walk(join(root, 'app'))

const patterns = []
function addPattern(raw) {
  const parts = raw.replace(/\$\{[^}]+\}/g, '*').split('.').filter(Boolean)
  if (parts.length) patterns.push(parts)
}

const call = String.raw`(?:\b(?:t|tm|te|\$t)\s*\(\s*|keypath\s*=\s*)(['"\`])([^'"\`]+)\1`
const callRe = new RegExp(call, 'g')

for (const file of sourceFiles) {
  const text = await readFile(file, 'utf8')
  for (const match of text.matchAll(callRe)) addPattern(match[2])
}

function covers(key) {
  const parts = segments(key)
  return patterns.some((pattern) => {
    if (pattern.includes('*')) {
      if (pattern.length > parts.length) return false
      const matched = pattern.every((part, index) => part === '*' || part === parts[index])
      return matched && (pattern.length === parts.length || pattern.length < parts.length)
    }
    return pattern.length <= parts.length && pattern.every((part, index) => part === parts[index])
  })
}

for (const key of frKeys) {
  if (!covers(key)) failures.push(`orphan key: ${key}`)
}

const properNames = new Set([
  'Togo', 'Lomé', 'Angelica', 'Togbevi', 'ALVA', 'HealthMap', 'SUCU', 'Togocom', 'Moov',
  'Boadé', 'Mandouri', 'Kara', 'Kpendjal', 'Tchaoudjo', 'CANAL+',
])

const frenchWords = /\b(je|j'ai|nous|vous|sont|pour|avec|dans|une|des|les|aux|que|qui|cette|mon|ma|mes|pas|sur|par|est|du|au|aux|et|où|d'|l')\b/i
const accents = /[ÀÂÄÇÉÈÊËÎÏÔÙÛÜŒÆàâäçéèêëîïôùûüœæ]/

function stripComments(source) {
  return source
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
}

for (const file of sourceFiles) {
  const source = stripComments(await readFile(file, 'utf8'))
  const literals = source.matchAll(/(['"`])((?:\\.|(?!\1)[^\\])*)\1/g)
  for (const match of literals) {
    const value = match[2]
    if (!accents.test(value) && !frenchWords.test(value)) continue
    if ([...properNames].some(name => value === name)) continue
    const rel = relative(root, file)
    failures.push(`hardcoded French in ${rel}: ${value.slice(0, 80)}`)
  }
}

if (failures.length) {
  console.error(failures.join('\n'))
  console.error(`\n${failures.length} i18n check failure(s)`)
  process.exit(1)
}
console.log(`i18n check passed (${frKeys.size} keys, ${sourceFiles.length} source files)`)
