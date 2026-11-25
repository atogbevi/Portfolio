<script setup lang="ts">
import type { World } from '~/data/worlds'
import type { Project } from '~/data/projects'
import { archivedCardCopy } from '~/data/archived-card-copy'

const props = defineProps<{
  world: World
  projects: Project[]
}>()

const shown = computed(() => props.projects.slice(0, 3))
const proof = computed(() => props.projects.find(project => project.kpis.length)?.kpis[0] ?? null)
const proofProject = computed(() => props.projects.find(project => project.kpis.length) ?? null)
</script>

<template>
  <ThemeSurface :surface="world.surface" class="py-section">
    <PageContainer>
      <SectionHeading :kicker="world.kicker" :title="world.title" :italic="world.italic" />
      <p class="mt-6 max-w-2xl font-sans text-body">
        {{ world.summary }}
      </p>

      <ul class="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
        <li v-for="(project, index) in shown" :key="project.slug">
          <Reveal :index="index">
            <ProjectCard :project="project" :surface="world.surface" />
          </Reveal>
        </li>
      </ul>

      <div class="mt-12 flex flex-col gap-8 border-t pt-8 md:flex-row md:items-end md:justify-between" :class="world.surface === 'dark' ? 'border-lineDark' : 'border-line'">
        <div class="max-w-xl">
          <p v-if="proof && proofProject" class="font-serif text-h3 font-light tabular-nums">
            {{ proof.value }}
          </p>
          <blockquote v-else class="font-serif text-h3 font-light italic">
            Le moins n’est un plus que lorsqu’il est bien fait.
          </blockquote>
          <p class="mt-2 font-sans text-sm opacity-80">
            <NuxtLink v-if="proofProject" :to="`/projets/${proofProject.slug}`" class="hover:underline">
              {{ proof?.label }} — {{ proofProject.title }}
            </NuxtLink>
            <span v-else>{{ archivedCardCopy.quote.author }}</span>
          </p>
        </div>
        <Button
          :to="`/projets?monde=${world.slug}`"
          :variant="world.surface === 'dark' ? 'primary' : 'ghost'"
        >
          Voir {{ world.kicker.toLowerCase() }}
        </Button>
      </div>
    </PageContainer>
  </ThemeSurface>
</template>
