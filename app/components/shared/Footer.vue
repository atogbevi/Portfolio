<script setup lang="ts">
import { site } from '~/data/site'
import { visibleWorlds } from '~/data/worlds'

const { t } = useLocale()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line text-ink">
    <PageContainer class="py-section">
      <div class="grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <i18n-t keypath="footer.headline" tag="h2" class="max-w-xl font-serif text-h2 font-light">
            <template #emphasis>
              <span class="italic">{{ t('footer.emphasis') }}</span>
            </template>
          </i18n-t>
          <a
            :href="`mailto:${site.email}`"
            class="mt-8 inline-flex max-w-full items-center gap-3 border-b border-line pb-3 font-sans text-body break-words hover:text-accentInk"
          >
            <span class="break-words">{{ site.email }}</span>
            <span aria-hidden="true">→</span>
          </a>
          <div class="mt-8 flex flex-wrap gap-3">
            <Button to="/projets">{{ t('common.viewProjects') }}</Button>
            <Button to="/contact" variant="ghost">{{ t('common.contactMe') }}</Button>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-8">
          <div>
            <p class="font-sans text-small font-medium uppercase text-muted">{{ t('footer.sitemap') }}</p>
            <ul class="mt-4 space-y-3 font-sans text-sm">
              <li><NuxtLinkLocale :to="{ name: 'projets' }" class="hover:underline">{{ t('nav.projects') }}</NuxtLinkLocale></li>
              <li><NuxtLinkLocale :to="{ name: 'a-propos' }" class="hover:underline">{{ t('nav.about') }}</NuxtLinkLocale></li>
              <li><NuxtLinkLocale :to="{ name: 'contact' }" class="hover:underline">{{ t('nav.contact') }}</NuxtLinkLocale></li>
              <li v-for="world in visibleWorlds" :key="world.slug">
                <NuxtLinkLocale :to="{ name: 'projets', query: { monde: world.slug } }" class="hover:underline">
                  {{ t(`worlds.${world.slug}.kicker`) }}
                </NuxtLinkLocale>
              </li>
            </ul>
          </div>
          <div>
            <p class="font-sans text-small font-medium uppercase text-muted">{{ t('footer.social') }}</p>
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
        <LanguageSwitcher />
        <p>{{ t('footer.note') }}</p>
      </div>
    </PageContainer>
  </footer>
</template>
