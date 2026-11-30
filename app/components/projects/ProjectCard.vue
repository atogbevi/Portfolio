<script setup lang="ts">
import type { Project } from '~/data/projects'
import { hasCaseStudy } from '~/data/projects'

const props = withDefaults(defineProps<{
  project: Project
  surface?: 'light' | 'dark'
  sharedTransition?: boolean
  compact?: boolean
}>(), {
  surface: 'light',
  sharedTransition: false,
  compact: false,
})

const NuxtLink = resolveComponent('NuxtLink')
const study = computed(() => hasCaseStudy(props.project))
const demo = computed(() => props.project.links.demo || '')
const kpi = computed(() => props.project.kpis[0] ?? null)
const transitionName = computed(() => props.sharedTransition ? `project-${props.project.slug}` : 'none')
</script>

<template>
  <article
    class="group flex h-full flex-col"
    :class="surface === 'dark' ? 'text-onDark' : 'text-ink'"
  >
    <component
      :is="study ? NuxtLink : demo ? 'a' : 'div'"
      :to="study ? `/projets/${project.slug}` : undefined"
      :href="!study && demo ? demo : undefined"
      :target="!study && demo ? '_blank' : undefined"
      :rel="!study && demo ? 'noopener noreferrer' : undefined"
      class="flex h-full flex-col rounded-md"
    >
      <div class="overflow-hidden rounded-md bg-line/40" :class="surface === 'dark' ? 'bg-white/10' : 'bg-line/60'">
        <AppPicture
          :src="project.cover"
          :alt="project.title"
          class="w-full transition-transform duration-slow ease-standard group-hover:scale-[1.03] motion-reduce:transform-none"
          :class="compact ? 'aspect-[16/9] max-h-56' : 'aspect-[16/10]'"
          :style="{ 'view-transition-name': transitionName }"
        />
      </div>

      <div class="flex items-start justify-between gap-4" :class="compact ? 'mt-3' : 'mt-4'">
        <div class="min-w-0">
          <p v-if="kpi" class="font-serif font-light tabular-nums" :class="compact ? 'text-body' : 'text-h3'">
            {{ kpi.value }}
          </p>
          <h3 class="mt-1 font-serif font-light leading-tight" :class="compact ? 'text-body' : 'text-h3'">
            {{ project.title }}
          </h3>
          <p class="mt-2 font-sans text-sm leading-relaxed" :class="compact ? 'line-clamp-1' : 'line-clamp-2 opacity-80'">
            {{ project.summary }}
          </p>
        </div>
        <span
          v-if="study || demo"
          aria-hidden="true"
          class="mt-1 inline-flex shrink-0 transition-transform duration-fast ease-standard group-hover:translate-x-1 motion-reduce:transform-none"
        >
          {{ study ? '→' : '↗' }}
        </span>
      </div>

      <p v-if="study || demo" class="mt-4 font-sans text-sm font-medium">
        <span class="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration ease-standard group-hover:bg-[length:100%_1px]">
          {{ study ? "Explorer l'étude" : 'Voir le projet' }}
        </span>
        <span v-if="!study && demo" class="sr-only"> (lien externe)</span>
      </p>
    </component>
  </article>
</template>
