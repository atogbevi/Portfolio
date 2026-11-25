<script setup lang="ts">
import type { Project } from '~/data/projects'
import { hasCaseStudy } from '~/data/projects'
import { worlds } from '~/data/worlds'

const props = defineProps<{
  project: Project
}>()

const NuxtLink = resolveComponent('NuxtLink')
const study = computed(() => hasCaseStudy(props.project))
const demo = computed(() => props.project.links.demo || '')
const world = computed(() => worlds.find(item => item.slug === props.project.world))
const transitionName = computed(() => `project-${props.project.slug}`)
</script>

<template>
  <article class="group border-t border-line py-8 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center lg:gap-10">
    <div class="min-w-0">
      <p class="font-sans text-small font-medium uppercase text-muted">
        {{ world?.kicker }}
      </p>
      <component
        :is="study ? NuxtLink : demo ? 'a' : 'div'"
        :to="study ? `/projets/${project.slug}` : undefined"
        :href="!study && demo ? demo : undefined"
        :target="!study && demo ? '_blank' : undefined"
        :rel="!study && demo ? 'noopener noreferrer' : undefined"
        class="mt-3 block rounded-sm"
      >
        <h2 class="font-serif text-h2 font-light text-ink">
          {{ project.title }}
        </h2>
      </component>
      <p class="mt-3 max-w-2xl font-sans text-body text-muted">
        {{ project.summary }}
      </p>
      <p v-if="study || demo" class="mt-4 font-sans text-sm font-medium">
        {{ study ? "Explorer l'étude" : 'Voir le projet' }}
        <span aria-hidden="true">{{ study ? '→' : '↗' }}</span>
        <span v-if="!study && demo" class="sr-only"> (lien externe)</span>
      </p>
    </div>

    <div
      v-if="study || demo"
      class="mt-6 overflow-hidden rounded-md lg:mt-0 lg:opacity-0 lg:transition-opacity lg:duration lg:ease-standard lg:group-hover:opacity-100 lg:group-focus-within:opacity-100 motion-reduce:lg:opacity-100"
    >
      <AppPicture
        :src="project.cover"
        :alt="project.title"
        class="aspect-[16/10] w-full"
        :style="{ 'view-transition-name': transitionName }"
      />
    </div>
  </article>
</template>
