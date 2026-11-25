<script setup lang="ts">
import { site } from '~/data/site'
import { skillsByWorld, visibleWorlds } from '~/data/worlds'
import { publicAsset } from '~/utils/publicAsset'

const cv = publicAsset(site.cvFile)
const portrait = publicAsset('images/photo.png')

const skillGroups = [
  { label: 'Développement web', items: skillsByWorld.web ?? [] },
  { label: 'Analyse de données', items: skillsByWorld.data ?? [] },
]

useSeoMeta({
  title: 'À propos — Angelica Togbevi',
  description: 'Angelica Togbevi, développeuse et créative. ALVA STUDIO est mon espace de création.',
})
</script>

<template>
  <article class="pb-section pt-8">
    <PageContainer>
      <p class="font-sans text-small font-medium uppercase text-muted">{{ site.signature }}</p>
      <h1 class="mt-4 max-w-4xl font-serif text-h1 font-light">
        Développeuse et <span class="italic">créative</span>
      </h1>
      <div class="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)]">
        <div class="max-w-2xl space-y-5 font-sans text-body leading-relaxed">
          <p>
            Entre code et création. Je suis Angelica Togbevi, développeuse et créative. J’explore la rencontre entre design, code et image pour créer des expériences digitales sensibles et efficaces.
          </p>
          <p>
            <span class="font-medium">ALVA STUDIO</span> est mon espace de création. Un studio personnel où chaque projet est pensé avec intention, à la recherche d’un équilibre entre esthétique, performance et sens.
          </p>
          <p>{{ site.availability }}.</p>
        </div>
        <figure class="overflow-hidden rounded-md">
          <img
            :src="portrait"
            alt="Angelica Togbevi"
            width="940"
            height="1080"
            class="aspect-[940/1080] w-full object-cover object-top"
            loading="lazy"
            decoding="async"
          >
        </figure>
      </div>

      <section class="mt-section">
        <SectionHeading title="Trois pratiques" italic="pratiques" />
        <ul class="mt-10 grid gap-8 lg:grid-cols-3">
          <li v-for="world in visibleWorlds" :key="world.slug" class="rounded-md border border-line p-6">
            <p class="font-sans text-small font-medium uppercase text-muted">{{ world.kicker }}</p>
            <h2 class="mt-3 font-serif text-h3 font-light">{{ world.title }}</h2>
            <p class="mt-4 font-sans text-sm leading-relaxed">{{ world.summary }}</p>
          </li>
        </ul>
      </section>

      <section class="mt-section">
        <SectionHeading title="Compétences déjà en jeu" italic="jeu" />
        <div class="mt-10 grid gap-10 md:grid-cols-2">
          <div v-for="group in skillGroups" :key="group.label">
            <h2 class="font-serif text-h3 font-light">{{ group.label }}</h2>
            <ul class="mt-4 flex flex-wrap gap-3">
              <li v-for="skill in group.items" :key="skill.id">
                <Tag>{{ skill.name }}</Tag>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section class="mt-section max-w-3xl">
        <SectionHeading title="Manière de travailler" italic="travailler" />
        <ul class="mt-6 space-y-4 font-sans text-body leading-relaxed">
          <li>Pas de complexité inutile — uniquement l’essentiel, bien exécuté.</li>
          <li>Chaque projet est pensé comme une architecture : claire, structurée, évolutive.</li>
          <li>Typographie, composition, rythme : chaque élément a un rôle précis.</li>
          <li>De l’ETL à la visualisation, je travaille sur des données réelles pour construire des outils d’aide à la décision.</li>
        </ul>
      </section>

      <section class="mt-section flex flex-wrap items-center gap-4">
        <Button :href="cv" :download="site.cvDownloadName">Télécharger le CV</Button>
        <Button to="/contact" variant="ghost">Me contacter</Button>
      </section>
    </PageContainer>
  </article>
</template>
