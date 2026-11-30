<script setup lang="ts">
import { site } from '~/data/site'

const copied = ref(false)
const copyError = ref(false)

async function copyEmail() {
  copyError.value = false
  try {
    await navigator.clipboard.writeText(site.email)
    copied.value = true
  } catch {
    copied.value = false
    copyError.value = true
  }
}

usePageSeo({
  title: 'Contact — Angelica Togbevi',
  description: 'Écrire à Angelica Togbevi, ALVA STUDIO.',
})
</script>

<template>
  <article class="pb-section pt-8 xl:px-20">
    <PageContainer class="max-w-4xl">
      <p class="font-sans text-small font-medium uppercase text-muted">Contact</p>
      <h1 class="mt-4 font-serif text-h1 font-light">
        Créons quelque chose <span class="italic">ensemble</span>.
      </h1>

      <div class="mt-12 border-t border-line">
        <div class="flex flex-col gap-6 border-b border-line py-8 sm:flex-row sm:items-center sm:justify-between">
          <div class="min-w-0">
            <p class="font-sans text-small font-medium uppercase text-muted">Email</p>
            <a :href="`mailto:${site.email}`" class="mt-2 block break-words font-serif text-h3 font-light">
              {{ site.email }}
            </a>
          </div>
          <button
            type="button"
            class="rounded-full border border-line px-4 py-2 font-sans text-sm hover:border-ink"
            @click="copyEmail"
          >
            {{ copied ? 'Copié' : 'Copier' }}
          </button>
        </div>
        <p v-if="copyError" class="pt-3 font-sans text-sm text-muted" role="status">
          La copie automatique est indisponible. L’adresse reste sélectionnable ci-dessus.
        </p>

        <div class="border-b border-line py-8">
          <p class="font-sans text-small font-medium uppercase text-muted">Téléphone</p>
          <a :href="`tel:${site.phoneTel}`" class="mt-2 block font-serif text-h3 font-light break-words">
            {{ site.phoneDisplay }}
          </a>
        </div>

        <div class="border-b border-line py-8">
          <p class="font-sans text-small font-medium uppercase text-muted">WhatsApp</p>
          <a
            :href="site.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-2 inline-flex items-center gap-2 font-serif text-h3 font-light hover:underline"
          >
            Écrire sur WhatsApp
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div class="mt-section">
        <WorkFaq />
      </div>

      <div class="mt-section flex flex-wrap gap-3">
        <Button to="/projets">Voir les projets</Button>
        <Button :href="`mailto:${site.email}`" variant="ghost">Me contacter</Button>
      </div>
    </PageContainer>
  </article>
</template>
