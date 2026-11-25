<script setup lang="ts">
import { site } from '~/data/site'
import { visibleWorlds } from '~/data/worlds'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line bg-canvas text-ink">
    <PageContainer class="py-section">
      <div class="grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h2 class="max-w-xl font-serif text-h2 font-light">
            Créons quelque chose qui <span class="italic">dure</span>.
          </h2>
          <a
            :href="`mailto:${site.email}`"
            class="mt-8 inline-flex max-w-full items-center gap-3 border-b border-line pb-3 font-sans text-body break-words hover:text-accent"
          >
            <span class="break-words">{{ site.email }}</span>
            <span aria-hidden="true">→</span>
          </a>
          <div class="mt-8 flex flex-wrap gap-3">
            <Button to="/projets">Voir les projets</Button>
            <Button to="/contact" variant="ghost">Me contacter</Button>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-8">
          <div>
            <p class="font-sans text-small font-medium uppercase text-muted">Plan du site</p>
            <ul class="mt-4 space-y-3 font-sans text-sm">
              <li><NuxtLink to="/projets" class="hover:underline">Projets</NuxtLink></li>
              <li><NuxtLink to="/a-propos" class="hover:underline">À propos</NuxtLink></li>
              <li><NuxtLink to="/contact" class="hover:underline">Contact</NuxtLink></li>
              <li v-for="world in visibleWorlds" :key="world.slug">
                <NuxtLink :to="`/projets?monde=${world.slug}`" class="hover:underline">
                  {{ world.kicker }}
                </NuxtLink>
              </li>
            </ul>
          </div>
          <div>
            <p class="font-sans text-small font-medium uppercase text-muted">Réseaux</p>
            <ul class="mt-4 space-y-3 font-sans text-sm">
              <li v-for="social in site.socials" :key="social.name">
                <a :href="social.url" target="_blank" rel="noopener noreferrer" class="hover:underline">
                  {{ social.name }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-16 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6 font-sans text-sm text-muted">
        <p>© {{ year }} {{ site.signature }}</p>
        <p>{{ site.footerNote }}</p>
      </div>
    </PageContainer>
  </footer>
</template>
