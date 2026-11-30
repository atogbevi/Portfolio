import { mkdir, rename } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const root = process.cwd()

const moves = [
  'images/photos',
  'images/cover1.jpg',
  'images/cover2.jpg',
  'images/cover3.jpg',
  'images/cover4.jpg',
  'images/photo.png',
  'images/photo2.png',
  'images/websites/project1.jpg',
  'images/websites/project1.png',
  'images/websites/project2.jpg',
  'images/websites/project3.png',
  'images/data_analysis/project1.png',
  'images/data_analysis/project2.png',
  'images/data_analysis/economie-numerique-tg/project4.png',
  'images/designs/web1.jpg',
  'images/designs/web2.jpg',
  'images/designs/web3.jpg',
  'images/designs/kangaroo.jpg',
  'images/designs/carte.jpg',
  'images/designs/ustudi.jpg',
  'images/designs/dsg1.jpg',
  'images/designs/dsg2.jpg',
  'images/designs/dsg3.jpg',
]

for (const rel of moves) {
  const from = join(root, 'public', rel)
  const to = join(root, '_source-assets', rel)
  await mkdir(dirname(to), { recursive: true })
  await rename(from, to)
  console.log(rel)
}
