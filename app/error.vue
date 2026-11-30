<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const title = computed(() =>
  props.error.statusCode === 404 ? 'Page introuvable' : 'Une erreur est survenue',
)

useSeoMeta({
  title,
  description: 'Cette adresse ne correspond à aucune page du portfolio.',
  ogTitle: title,
  ogDescription: 'Cette adresse ne correspond à aucune page du portfolio.',
  ogLocale: 'fr_FR',
})
</script>

<template>
  <div class="theme-paper min-h-screen bg-canvas text-ink">
    <a href="#contenu" class="skip-link font-sans text-sm font-medium">Aller au contenu</a>
    <main id="contenu" class="mx-auto flex min-h-screen max-w-page flex-col justify-center px-6 py-24">
      <p class="font-sans text-small font-medium uppercase text-muted">
        {{ error.statusCode || 'Erreur' }}
      </p>
      <h1 class="mt-4 max-w-3xl font-serif text-h1 font-light">
        Page <span class="italic">introuvable</span>
      </h1>
      <p class="mt-6 max-w-xl font-sans text-body text-muted">
        Cette adresse ne correspond à aucune page.
      </p>
      <div class="mt-10 flex flex-wrap gap-3">
        <Button to="/">Retour à l'accueil</Button>
        <Button to="/projets" variant="ghost">Voir les projets</Button>
      </div>
    </main>
  </div>
</template>
