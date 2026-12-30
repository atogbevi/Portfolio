import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const sources = [
  'images/photo.png',
  'images/photo2.png',
  'images/logo.png',
  'images/websites/project1.png',
  'images/websites/project3.png',
  'images/websites/homegate/sonnette.png',
  'images/websites/homegate/consentement.png',
  'images/websites/homegate/tableau-de-bord.png',
  'images/data_analysis/project1.png',
  'images/data_analysis/project2.png',
  'images/data_analysis/economie-numerique-tg/project4.png',
  'images/designs/kangaroo.jpg',
  'images/designs/carte.jpg',
  'images/designs/ustudi.jpg',
  'images/designs/dsg1.jpg',
  'images/designs/dsg2.jpg',
  'images/designs/dsg3.jpg',
]

const widths = [800, 1600]
const manifest = {}

for (const rel of sources) {
  const input = join(root, 'public', rel)
  const name = rel
    .replace(/^images\//, '')
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9]+/gi, '-')
    .toLowerCase()
  const meta = await sharp(input).metadata()
  const entry = {
    width: meta.width ?? 1600,
    height: meta.height ?? 1000,
    avif: [],
    webp: [],
    fallback: '',
  }

  for (const width of widths) {
    const target = Math.min(width, entry.width)
    for (const format of ['avif', 'webp']) {
      const outRel = `images/opt/${name}-${target}.${format}`
      const outAbs = join(root, 'public', outRel)
      await mkdir(dirname(outAbs), { recursive: true })
      let pipeline = sharp(input).resize({ width: target, withoutEnlargement: true })
      pipeline = format === 'avif'
        ? pipeline.avif({ quality: 50 })
        : pipeline.webp({ quality: 72 })
      await pipeline.toFile(outAbs)
      entry[format].push({ src: outRel, width: target })
    }
  }

  entry.fallback = entry.webp[entry.webp.length - 1]?.src ?? rel
  manifest[rel] = entry
  console.log(rel, entry.width, entry.height)
}

await writeFile(join(root, 'app/data/image-manifest.json'), JSON.stringify(manifest, null, 2))
console.log('manifest', Object.keys(manifest).length)
