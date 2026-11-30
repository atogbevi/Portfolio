import type { WorldSlug } from '~/data/projects'

export interface World {
  id: string
  slug: WorldSlug
  title: string
  kicker: string
  summary: string
  surface: 'light' | 'dark'
  /** Mot du titre affiché en italique. */
  italic: string
  /** Le monde Photo reste dans les données, hors navigation. */
  visible: boolean
}

export interface Skill {
  id: number
  name: string
  icon: string
}

export const worlds: World[] = [
  {
    id: 'web',
    slug: 'web',
    title: 'Le code comme architecture',
    kicker: 'Développement web',
    italic: 'architecture',
    surface: 'dark',
    visible: true,
    summary:
      'Je conçois des environnements digitaux où la technique sert l’expérience. Mon approche repose sur des bases solides, des performances optimisées et une attention particulière aux détails. Chaque projet est pensé comme une architecture : claire, structurée, évolutive. J’utilise des technologies modernes pour créer des interfaces fluides, intuitives et durables. Pas de complexité inutile mais uniquement l’essentiel, bien exécuté.',
  },
  {
    id: 'data',
    slug: 'data',
    title: 'De la donnée à la lecture',
    kicker: 'Analyse de données',
    italic: 'lecture',
    surface: 'light',
    visible: true,
    summary:
      'Je transforme des données brutes en informations exploitables. De l’ETL à la visualisation, je travaille sur des données réelles pour faire émerger des tendances, comprendre des problématiques et construire des outils d’aide à la décision.',
  },
  {
    id: 'design',
    slug: 'design',
    title: 'Formes et typos',
    kicker: 'Design graphique',
    italic: 'typos',
    surface: 'dark',
    visible: true,
    summary:
      'Le design n’est pas qu’une simple décoration ; c’est une pensée visuelle. Je crée des identités visuelles qui ne se contentent pas d’être belles, mais qui traduisent une intention claire. Typographie, composition, rythme : chaque élément a un rôle précis.',
  },
  {
    id: 'photo',
    slug: 'photo',
    title: 'Styliser la vie',
    kicker: 'Photographie',
    italic: 'vie',
    surface: 'light',
    visible: false,
    summary:
      'Observer les moments de calme dans un monde bruyant. Ma photographie se concentre sur l’architecture, les textures et la lumière naturelle, cherchant à extraire l’essence d’un sujet sans artifice.',
  },
]

export const visibleWorlds = worlds.filter(world => world.visible)

export const skillsByWorld: Partial<Record<WorldSlug, Skill[]>> = {
  web: [
    { id: 1, name: 'HTML', icon: 'mdi:language-html5' },
    { id: 2, name: 'CSS', icon: 'mdi:language-css3' },
    { id: 3, name: 'JS', icon: 'mdi:language-javascript' },
    { id: 4, name: 'NUXT', icon: 'mdi:nuxt' },
    { id: 5, name: 'TAILWIND', icon: 'mdi:tailwind' },
    { id: 6, name: 'VUE', icon: 'mdi:vuejs' },
  ],
  data: [
    { id: 1, name: 'Python', icon: 'simple-icons:python' },
    { id: 2, name: 'Power BI', icon: 'simple-icons:powerbi' },
    { id: 3, name: 'Excel', icon: 'simple-icons:microsoftexcel' },
    { id: 4, name: 'SQL', icon: 'simple-icons:mysql' },
    { id: 5, name: 'PostgreSQL', icon: 'simple-icons:postgresql' },
  ],
  design: [
    { id: 1, name: 'Figma', icon: 'simple-icons:figma' },
    { id: 2, name: 'Canva', icon: 'simple-icons:canva' },
    { id: 3, name: 'Adobe Photoshop', icon: 'simple-icons:adobephotoshop' },
  ],
}
