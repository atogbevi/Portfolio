import type { Project, ProjectStructure } from '~/data/projects'

export interface ProjectCopy {
  title?: string
  alternateTitle?: string
  tagline?: string
  summary?: string
  date?: string
  role?: string
  context?: string[]
  kpis?: { value?: string, label?: string }[]
  steps?: { title?: string, text?: string }[]
  challenges?: { problem?: string, solution?: string }[]
  lessons?: string[]
  limits?: string[]
  next?: string[]
  gallery?: { caption?: string }[]
}

function text(value: unknown, resolve: (message: unknown) => string) {
  if (typeof value === 'string') return value
  if (value == null) return ''
  return resolve(value)
}

function list(value: unknown, resolve: (message: unknown) => string) {
  if (!Array.isArray(value)) return []
  return value.map(item => text(item, resolve))
}

/** Turns a vue-i18n `tm()` result into plain strings. `resolve` is `rt`. */
export function normalizeProjectCopy(
  raw: unknown,
  resolve: (message: unknown) => string,
): ProjectCopy {
  const source = raw && typeof raw === 'object' ? raw as Record<string, unknown> : {}
  const kpis = Array.isArray(source.kpis) ? source.kpis : []
  const steps = Array.isArray(source.steps) ? source.steps : []
  const challenges = Array.isArray(source.challenges) ? source.challenges : []
  const gallery = Array.isArray(source.gallery) ? source.gallery : []
  const copy: ProjectCopy = {
    title: text(source.title, resolve),
    tagline: text(source.tagline, resolve),
    summary: text(source.summary, resolve),
    role: text(source.role, resolve),
    context: list(source.context, resolve),
    kpis: kpis.map((item) => {
      const kpi = item && typeof item === 'object' ? item as Record<string, unknown> : {}
      return { value: text(kpi.value, resolve), label: text(kpi.label, resolve) }
    }),
    steps: steps.map((item) => {
      const step = item && typeof item === 'object' ? item as Record<string, unknown> : {}
      return { title: text(step.title, resolve), text: text(step.text, resolve) }
    }),
    challenges: challenges.map((item) => {
      const challenge = item && typeof item === 'object' ? item as Record<string, unknown> : {}
      return { problem: text(challenge.problem, resolve), solution: text(challenge.solution, resolve) }
    }),
    lessons: list(source.lessons, resolve),
    limits: list(source.limits, resolve),
    next: list(source.next, resolve),
    gallery: gallery.map((item) => {
      const entry = item && typeof item === 'object' ? item as Record<string, unknown> : {}
      return { caption: text(entry.caption, resolve) }
    }),
  }
  if (typeof source.date === 'string' || (source.date && typeof source.date === 'object')) {
    copy.date = text(source.date, resolve)
  }
  if (source.alternateTitle) copy.alternateTitle = text(source.alternateTitle, resolve)
  return copy
}

export function mergeProject(structure: ProjectStructure, copy: ProjectCopy | undefined): Project {
  const textCopy = copy ?? {}
  const steps = textCopy.steps ?? []
  const challenges = textCopy.challenges ?? []
  const gallery = structure.gallery ?? []
  const project: Project = {
    slug: structure.slug,
    world: structure.world,
    title: textCopy.title ?? '',
    ...(textCopy.alternateTitle ? { alternateTitle: textCopy.alternateTitle } : {}),
    tagline: textCopy.tagline ?? '',
    summary: textCopy.summary ?? '',
    cover: structure.cover,
    date: textCopy.date ?? '',
    role: textCopy.role ?? '',
    stack: structure.stack,
    links: structure.links,
    context: textCopy.context ?? [],
    kpis: (textCopy.kpis ?? []).map(kpi => ({ value: kpi.value ?? '', label: kpi.label ?? '' })),
    steps: steps.map((step, index) => ({
      title: step.title ?? '',
      text: step.text ?? '',
      ...(structure.steps?.[index]?.image ? { image: structure.steps[index].image } : {}),
    })),
    challenges: challenges.map((challenge, index) => ({
      problem: challenge.problem ?? '',
      solution: challenge.solution ?? '',
      ...(structure.challenges?.[index]?.image ? { image: structure.challenges[index].image } : {}),
    })),
    lessons: textCopy.lessons ?? [],
    limits: textCopy.limits ?? [],
    next: textCopy.next ?? [],
    gallery: gallery.map((item, index) => ({
      src: item.src,
      caption: textCopy.gallery?.[index]?.caption ?? '',
    })),
  }
  return project
}
