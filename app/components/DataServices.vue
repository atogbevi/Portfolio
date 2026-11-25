<script setup>
import { Icon } from '@iconify/vue';
import { projectsByWorld } from '~/data/projects'
import { skillsByWorld } from '~/data/worlds'

defineProps({
    active: Boolean,
})

const skills = skillsByWorld.data ?? []
const source = projectsByWorld('data')
const projects = source.map(project => ({
    id: project.slug,
    slug: project.slug,
    name: project.title,
    summary: project.summary,
    stack: project.stack,
    cover: `/${project.cover}`,
    link: project.links.demo || '',
}))

function caseStudyFor(card) {
    return source.find(item => item.slug === card.slug) ?? null
}

defineEmits(['close'])
</script>

<template>
    <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="data-panel-title"
        class="fixed inset-0 z-40 overflow-y-auto transition-transform duration-[var(--panel-duration)] ease-[cubic-bezier(0.16,1,0.3,1)]"
        :class="active ? 'translate-y-0' : 'translate-y-full'">
        <div class="fixed inset-0 overflow-y-auto bg-stone-900 text-inkOnDark">
            <button
                type="button"
                data-panel-close
                aria-label="Fermer"
                class="absolute right-6 top-20 text-inkOnDark transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:underline"
                @click="$emit('close')"
            >
                <Icon icon="mdi:close" class="size-8" />
            </button>

            <div class="w-4/5 mx-auto py-32 lg:w-3/4">
                <div class="flex flex-col gap-20 items-start lg:flex-row lg:items-center lg:gap-32 ">
                    <div class="flex flex-col gap-4">
                        <p class="text-xs">03 / DATA ANALYSIS</p>
                        <p id="data-panel-title" class="text-4xl font-light text-accentLight md:text-5xl">From data to <span
                                class="italic text-inkOnDark">insights</span></p>
                    </div>

                    <!-- Skills -->
                    <div class="flex flex-col gap-12">
                        <p class="text-xl">Je transforme des données brutes en informations exploitables.
                            De l'ETL à la visualisation, je travaille sur des données réelles pour faire
                            émerger des tendances, comprendre des problématiques et construire des outils
                            d'aide à la décision.
                        </p>
                        <div class="flex flex-wrap gap-4">
                            <div v-for="skill in skills" :key="skill.id"
                                class="flex flex-col items-center gap-2">
                                <Icon :icon="skill.icon" class="text-2xl" />
                                <p class="text-xs">{{ skill.name }}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Projects -->
                <hr class="my-20 border-stone-500/20" />
                <div class="flex flex-col gap-8">
                    <ProjectCard
                        v-for="project in projects"
                        :key="project.id"
                        tone="dark"
                        :title="project.name"
                        :summary="project.summary"
                        :cover="project.cover"
                        :stack="project.stack"
                        :demo-url="project.link || undefined"
                        :case-study-slug="caseStudyFor(project)?.slug"
                    />
                </div>
            </div>
        </div>
    </section>
</template>