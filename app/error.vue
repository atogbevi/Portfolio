<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const { t } = useLocale()
const i18nHead = useLocaleHead({
  lang: false,
  dir: false,
  seo: { canonicalQueries: ['monde'] },
})

useHead(() => ({
  link: i18nHead.value.link,
  meta: i18nHead.value.meta,
}))

const title = computed(() =>
  props.error.statusCode === 404 ? t('error.notFoundTitle') : t('error.genericTitle'),
)
const description = computed(() => t('error.metaDescription'))

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
})
</script>

<template>
  <div class="theme-paper min-h-screen bg-canvas text-ink">
    <a href="#contenu" class="skip-link font-sans text-sm font-medium">{{ t('a11y.skip') }}</a>
    <main id="contenu" class="mx-auto flex min-h-screen max-w-page flex-col justify-center px-6 py-24">
      <p class="font-sans text-small font-medium uppercase text-muted">
        {{ error.statusCode || t('error.statusFallback') }}
      </p>
      <i18n-t keypath="error.heading" tag="h1" class="mt-4 max-w-3xl font-serif text-h1 font-light">
        <template #missing>
          <span class="italic">{{ t('error.missing') }}</span>
        </template>
      </i18n-t>
      <p class="mt-6 max-w-xl font-sans text-body text-muted">
        {{ t('error.body') }}
      </p>
      <div class="mt-10 flex flex-wrap gap-3">
        <Button to="/">{{ t('error.backHome') }}</Button>
        <Button to="/projets" variant="ghost">{{ t('common.viewProjects') }}</Button>
      </div>
    </main>
  </div>
</template>
