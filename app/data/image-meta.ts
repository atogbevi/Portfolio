export const imageMeta: Record<string, { width: number; height: number }> = {
  'images/photo.png': { width: 940, height: 1080 },
  'images/logo.png': { width: 106, height: 100 },
  'images/cover1.jpg': { width: 1024, height: 768 },
  'images/cover2.jpg': { width: 1024, height: 768 },
  'images/cover4.jpg': { width: 1024, height: 768 },
  'images/websites/project1.png': { width: 1872, height: 966 },
  'images/websites/project3.png': { width: 1897, height: 983 },
  'images/data_analysis/project1.png': { width: 1900, height: 999 },
  'images/data_analysis/project2.png': { width: 1024, height: 768 },
  'images/data_analysis/economie-numerique-tg/project4.png': { width: 1024, height: 768 },
  'images/designs/kangaroo.jpg': { width: 1820, height: 1288 },
  'images/designs/carte.jpg': { width: 2320, height: 1288 },
  'images/designs/ustudi.jpg': { width: 1373, height: 1021 },
  'images/designs/dsg1.jpg': { width: 1200, height: 1200 },
  'images/designs/dsg2.jpg': { width: 1200, height: 1200 },
  'images/designs/dsg3.jpg': { width: 1080, height: 1350 },
}

export function metaFor(src: string) {
  const key = src.replace(/^\/+/, '')
  return imageMeta[key] ?? { width: 1600, height: 1000 }
}
