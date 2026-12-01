<script setup lang="ts">
import { hasCaseStudy } from '~/data/projects'
import { visibleWorlds } from '~/data/worlds'

definePageMeta({ theme: 'dark' })

const route = useRoute()
const { t, localePath } = useLocale()
const allProjects = useProjects()

const filters = computed(() => [
  { id: 'tous', label: t('projectsIndex.filterAll') },
  ...visibleWorlds.map(world => ({ id: world.slug, label: t(`worlds.${world.slug}.kicker`) })),
])

const active = computed(() => {
  const value = route.query.monde
  const raw = Array.isArray(value) ? value[0] : value
  if (raw === 'web' || raw === 'data' || raw === 'design') return raw
  return 'tous'
})

const filtered = computed(() => {
  if (active.value === 'tous') return allProjects.value
  return allProjects.value.filter(project => project.world === active.value)
})

function hrefFor(id: string) {
  return id === 'tous' ? '/projets' : { path: '/projets', query: { monde: id } }
}

usePageSeo({
  title: () => t('projectsIndex.title'),
  description: () => t('projectsIndex.description'),
})

const caseStudyCount = computed(() => allProjects.value.filter(hasCaseStudy).length)
const epoch = useHydratedQueryKey()
</script>

<template>
  <section class="pb-section pt-8 xl:px-20">
    <PageContainer>
      <p class="font-sans text-small font-medium uppercase text-muted">{{ t('projectsIndex.kicker') }}</p>
      <i18n-t keypath="projectsIndex.heading" tag="h1" class="mt-4 max-w-4xl font-serif text-h1 font-light">
        <template #emphasis>
          <span class="italic">{{ t('projectsIndex.emphasis') }}</span>
        </template>
      </i18n-t>
      <p class="mt-6 max-w-2xl font-sans text-body text-muted">
        {{ t('projectsIndex.lead', { count: caseStudyCount }) }}
      </p>

      <div class="mt-10 flex flex-wrap gap-2" role="group" :aria-label="t('projectsIndex.filterGroup')">
        <button
          v-for="filter in filters"
          :key="`${filter.id}-${epoch}`"
          type="button"
          class="rounded-full border px-4 py-2 font-sans text-sm transition-colors duration-fast ease-standard"
          :class="active === filter.id ? 'border-accent bg-accent text-onAccent' : 'border-line text-ink hover:border-ink'"
          :aria-pressed="active === filter.id"
          @click="navigateTo(localePath(hrefFor(filter.id)))"
        >
          {{ filter.label }}
        </button>
      </div>

      <p v-if="active !== 'tous'" class="mt-6 font-sans text-sm text-muted">
        {{ t('projectsIndex.count', { n: filtered.length, world: t(`worlds.${active}.kicker`) }, filtered.length) }}
      </p>

      <ul v-if="filtered.length" class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        <li v-for="(project, index) in filtered" :key="project.slug" class="min-w-0">
          <Reveal class="h-full" :index="index">
            <ProjectIndexRow :project="project" />
          </Reveal>
        </li>
      </ul>
      <p v-else class="mt-16 font-serif text-h3 font-light">
        {{ t('projectsIndex.empty') }}
      </p>
    </PageContainer>
  </section>
</template>
