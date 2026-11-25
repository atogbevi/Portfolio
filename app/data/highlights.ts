import { projects, type Project } from '~/data/projects'

export const featuredSlugs = [
  'economie-numerique-togo',
  'health-map',
  'sucu',
  'acces-electricite-togo',
] as const

export function projectBySlug(slug: string) {
  return projects.find(project => project.slug === slug) ?? null
}

export const featuredProjects: Project[] = featuredSlugs
  .map(slug => projectBySlug(slug))
  .filter((project): project is Project => project !== null)

const proofRequests = [
  { slug: 'economie-numerique-togo', value: '58 %' },
  { slug: 'health-map', value: '1 228' },
  { slug: 'sucu', value: '27' },
] as const

export const proofItems = proofRequests.flatMap((request) => {
  const project = projectBySlug(request.slug)
  const kpi = project?.kpis.find(item => item.value === request.value)
  if (!project || !kpi) return []
  return [{ project, kpi }]
})

export interface PercentBar {
  slug: string
  title: string
  label: string
  value: string
  percent: number
}

export const percentBars: PercentBar[] = projects.flatMap(project =>
  project.kpis.flatMap((kpi) => {
    const match = kpi.value.match(/^(\d+(?:[.,]\d+)?)\s*%$/)
    if (!match) return []
    return [{
      slug: project.slug,
      title: project.title,
      label: kpi.label,
      value: kpi.value,
      percent: Number(match[1].replace(',', '.')),
    }]
  }),
)
