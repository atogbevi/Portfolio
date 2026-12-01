import type { WorldSlug } from '~/data/projects'

export interface World {
  slug: WorldSlug
  /** The Photo world stays in the data, outside the navigation. */
  visible: boolean
}

export interface Skill {
  id: number
  name: string
  icon: string
}

export const worlds: World[] = [
  { slug: 'web', visible: true },
  { slug: 'data', visible: true },
  { slug: 'design', visible: true },
  { slug: 'photo', visible: false },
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
