<script setup lang="ts">
import type { Project, WorldSlug } from '~/data/projects'
import { hasCaseStudy } from '~/data/projects'

const props = defineProps<{
  project: Project
}>()

const labels: Record<WorldSlug, string> = {
  web: 'Web',
  data: 'Data',
  design: 'Design',
  photo: 'Photo',
}

const { localePath } = useLocale()
const NuxtLink = resolveComponent('NuxtLink')
const study = computed(() => hasCaseStudy(props.project))
const demo = computed(() => props.project.links.demo || '')
const year = computed(() => props.project.date.match(/\d{4}/)?.[0] ?? '')
const transitionName = computed(() => `project-${props.project.slug}`)
</script>

<template>
  <article class="flex h-full">
    <component
      :is="study ? NuxtLink : demo ? 'a' : 'div'"
      :to="study ? localePath({ name: 'projets-slug', params: { slug: project.slug } }) : undefined"
      :href="!study && demo ? demo : undefined"
      :target="!study && demo ? '_blank' : undefined"
      :rel="!study && demo ? 'noopener noreferrer' : undefined"
      class="group relative flex h-full w-full flex-col rounded-md p-2"
    >
      <span
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 rounded-md bg-accent opacity-0 transition-opacity duration ease-standard group-hover:opacity-40 group-focus-visible:opacity-40 motion-reduce:transition-none"
      />

      <div class="relative aspect-[16/10] overflow-hidden rounded-md border border-line">
        <AppPicture
          :src="project.cover"
          :alt="project.title"
          class="absolute inset-0"
          :style="{ 'view-transition-name': transitionName }"
        />
        <p class="absolute bottom-3 right-3 bg-black px-2 py-1 font-sans text-[0.65rem] font-medium uppercase tracking-[0.14em] text-onDark">
          {{ labels[project.world] }}
        </p>
      </div>

      <div class="relative flex flex-1 flex-col px-1 pb-3 pt-5">
        <h2 class="font-sans text-lg font-semibold leading-snug text-ink">
          {{ project.title }}
        </h2>
        <p v-if="year" class="mt-2 font-sans text-sm text-muted">
          {{ year }}
        </p>
        <p class="mt-3 line-clamp-4 font-sans text-sm leading-relaxed text-accent">
          {{ project.summary }}
        </p>
        <span v-if="!study && demo" class="sr-only"> (lien externe)</span>
      </div>
    </component>
  </article>
</template>
