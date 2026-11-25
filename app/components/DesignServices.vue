<script setup>
    import { Icon } from '@iconify/vue';
    import { projectsByWorld } from '~/data/projects'
    import { archivedCardCopy } from '~/data/archived-card-copy'

    defineProps({
        active: Boolean,
    })

    defineEmits(['close'])

    const projects = projectsByWorld('design').map(project => ({
        id: project.slug,
        title: project.title,
        summary: project.summary,
        image: `/${project.cover}`,
        link: project.links.demo || '',
    }))

    const quote = archivedCardCopy.quote
</script>

<template>
    <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="design-panel-title"
        class="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-stone-200 py-32 transition-transform duration-[var(--panel-duration)] ease-[cubic-bezier(0.16,1,0.3,1)]"
        :class="active
            ? 'translate-y-0'
            : 'translate-y-full'"
    >
        <div class="flex flex-1 flex-col">
            <button
                type="button"
                data-panel-close
                aria-label="Fermer"
                class="absolute right-6 top-20 text-xl text-primaryText transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-accentInk"
                @click="$emit('close')"
            >
                <Icon icon="mdi:close" class="size-8" />
            </button>
            <div class="mx-auto w-full px-6 lg:w-3/4 lg:px-0">

                <div class="flex flex-col gap-12 lg:flex-row lg:items-end lg:gap-32">
                    <div class="flex flex-col gap-8 lg:flex-1">
                        <p class="text-xs text-primaryText">02 / GRAPHIC DESIGN</p>
                        <h3 id="design-panel-title" class="text-6xl italic text-primaryText md:text-7xl lg:text-[90px]">Formes & <br/>Typos</h3>
                    </div>
                    <div class="lg:flex-1">
                        <p class="text-xl text-primaryText">
                            Le design n'est pas qu'une simple décoration ; c'est une pensée visuelle.<br/>
                            Je crée des identités visuelles qui ne se contentent pas d’être belles, mais qui traduisent une intention claire.
                            Typographie, composition, rythme : chaque élément a un rôle précis.
                        </p>
                    </div>
                </div>

                <!-- Projects -->
                
                <div class="mt-40 flex flex-col gap-8">
                    <ProjectCard
                        v-for="project in projects"
                        :key="project.id"
                        tone="light"
                        :title="project.title"
                        :summary="project.summary"
                        :cover="project.image"
                        :demo-url="project.link || undefined"
                    />

                    <!-- Quote block -->
                    <div class="mt-8 overflow-hidden bg-primaryText">
                        <div class="flex flex-col items-center justify-center px-12 py-20 text-center md:py-28">
                            <blockquote class="text-4xl font-light italic leading-tight text-white md:text-5xl lg:text-6xl">
                                {{ quote.text }}
                            </blockquote>
                            <p class="mt-8 text-sm font-medium uppercase tracking-[0.3em] text-white/90">
                                {{ quote.author }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>