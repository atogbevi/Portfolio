import { projects, type Project } from '~/data/projects'
import { mergeProject, normalizeProjectCopy } from '~/utils/projectContent'

export function useProjects() {
  const { tm, rt } = useI18n()
  return computed(() => projects.map(structure => mergeProject(
    structure,
    normalizeProjectCopy(tm(`projects.${structure.slug}`), rt),
  )))
}

export function useProjectContent(slug: MaybeRefOrGetter<string>) {
  const all = useProjects()
  return computed<Project | null>(() => all.value.find(project => project.slug === toValue(slug)) ?? null)
}
