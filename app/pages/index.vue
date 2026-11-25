<script setup lang="ts">
import { featuredProjects, proofItems } from '~/data/highlights'
import { projectsByWorld } from '~/data/projects'
import { site } from '~/data/site'
import { visibleWorlds } from '~/data/worlds'
import { publicAsset } from '~/utils/publicAsset'

const portrait = publicAsset('images/photo.png')

useSeoMeta({
  title: 'Angelica Togbevi — ALVA STUDIO',
  description: 'Entre code et création. Je suis Angelica Togbevi, développeuse et créative.',
})
</script>

<template>
  <div>
    <section class="pb-section pt-8">
      <PageContainer>
        <div class="grid items-end gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <p class="font-sans text-small font-medium uppercase text-muted">
              {{ site.availability }}
            </p>
            <h1 class="mt-4 font-serif text-display font-light text-ink">
              Artisanat <span class="italic">digital</span>
            </h1>
            <p class="mt-6 max-w-xl font-sans text-body text-ink">
              pensé avec intention. Entre code et création. Je suis Angelica Togbevi, développeuse et créative. J’explore la rencontre entre design, code et image pour créer des expériences digitales sensibles et efficaces.
              <span class="font-medium">ALVA STUDIO</span> est mon espace de création.
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <Button to="/projets">Voir les projets</Button>
              <Button to="/contact" variant="ghost">Me contacter</Button>
            </div>
          </div>

          <figure class="overflow-hidden rounded-md bg-line">
            <img
              :src="portrait"
              alt="Angelica Togbevi"
              width="940"
              height="1080"
              class="aspect-[940/1080] w-full object-cover object-top"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            >
          </figure>
        </div>

        <div class="mt-12 lg:mt-16">
          <KpiViz />
        </div>
      </PageContainer>
    </section>

    <section class="border-y border-line py-10" aria-label="Chiffres clés">
      <PageContainer>
        <ul class="grid gap-8 md:grid-cols-3">
          <li v-for="item in proofItems" :key="item.project.slug">
            <p class="font-serif text-h2 font-light tabular-nums text-ink">{{ item.kpi.value }}</p>
            <p class="mt-2 font-sans text-sm leading-relaxed text-muted">{{ item.kpi.label }}</p>
            <NuxtLink :to="`/projets/${item.project.slug}`" class="mt-3 inline-block font-sans text-sm hover:underline">
              {{ item.project.title }}
            </NuxtLink>
          </li>
        </ul>
      </PageContainer>
    </section>

    <section class="py-section">
      <PageContainer>
        <SectionHeading kicker="Sélection" title="Projets en évidence" italic="évidence" />
        <ul class="mt-12 grid gap-12 md:grid-cols-2">
          <li v-for="(project, index) in featuredProjects" :key="project.slug">
            <Reveal :index="index">
              <ProjectCard :project="project" shared-transition />
            </Reveal>
          </li>
        </ul>
      </PageContainer>
    </section>

    <WorldSection
      v-for="world in visibleWorlds"
      :key="world.slug"
      :world="world"
      :projects="projectsByWorld(world.slug)"
    />

    <TestimonialList />

    <section class="py-section">
      <PageContainer class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <SectionHeading kicker="À propos" title="Un studio personnel" italic="personnel" />
          <p class="mt-6 max-w-xl font-sans text-body text-ink">
            Je suis Angelica Togbevi, développeuse et créative. ALVA STUDIO est mon espace de création, un studio personnel où chaque projet est pensé avec intention, à la recherche d’un équilibre entre esthétique, performance et sens.
          </p>
          <div class="mt-8">
            <Button to="/a-propos" variant="ghost">Lire la suite</Button>
          </div>
        </div>
        <div class="rounded-md border border-line p-8">
          <p class="font-sans text-small font-medium uppercase text-muted">{{ site.availability }}</p>
          <p class="mt-4 font-serif text-h3 font-light">
            Créons quelque chose <span class="italic">ensemble</span>.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <Button to="/projets">Voir les projets</Button>
            <Button to="/contact">Me contacter</Button>
          </div>
        </div>
      </PageContainer>
    </section>
  </div>
</template>
