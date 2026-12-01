<script setup lang="ts">
import { hasCaseStudy, projects, type WorldSlug } from '~/data/projects'
import { visibleWorlds } from '~/data/worlds'

definePageMeta({ theme: 'dark' })

const route = useRoute()
const { localePath } = useLocale()

const filters = [
  { id: 'tous', label: 'Tous' },
  ...visibleWorlds.map(world => ({ id: world.slug, label: world.kicker })),
] as const

const active = computed(() => {
  const value = route.query.monde
  const raw = Array.isArray(value) ? value[0] : value
  if (raw === 'web' || raw === 'data' || raw === 'design') return raw
  return 'tous'
})

const filtered = computed(() => {
  if (active.value === 'tous') return projects
  return projects.filter(project => project.world === active.value)
})

function hrefFor(id: string) {
  return id === 'tous' ? '/projets' : { path: '/projets', query: { monde: id } }
}

usePageSeo({
  title: 'Projets — Angelica Togbevi',
  description: 'Études de développement web, analyses de données et pièces de design graphique.',
})

const worldLabel = (slug: WorldSlug) => visibleWorlds.find(world => world.slug === slug)?.kicker ?? slug
</script>

<template>
  <section class="pb-section pt-8 xl:px-20">
    <PageContainer>
      <p class="font-sans text-small font-medium uppercase text-muted">Index</p>
      <h1 class="mt-4 max-w-4xl font-serif text-h1 font-light">
        Les projets, <span class="italic">un</span> par un
      </h1>
      <p class="mt-6 max-w-2xl font-sans text-body text-muted">
        {{ projects.filter(hasCaseStudy).length }} études détaillées, et les pièces de design.
      </p>

      <div class="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filtrer par monde">
        <button
          v-for="filter in filters"
          :key="filter.id"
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
        {{ filtered.length }} projet{{ filtered.length > 1 ? 's' : '' }} — {{ worldLabel(active) }}
      </p>

      <ul v-if="filtered.length" class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        <li v-for="(project, index) in filtered" :key="project.slug" class="min-w-0">
          <Reveal class="h-full" :index="index">
            <ProjectIndexRow :project="project" />
          </Reveal>
        </li>
      </ul>
      <p v-else class="mt-16 font-serif text-h3 font-light">
        Aucun projet dans cette sélection.
      </p>
    </PageContainer>
  </section>
</template>
