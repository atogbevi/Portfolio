<script setup lang="ts">
const route = useRoute()
const { t, announcement } = useLocale()
const i18nHead = useLocaleHead({
  lang: false,
  dir: false,
  seo: { canonicalQueries: ['monde'] },
})
const isDark = computed(() => route.meta.theme === 'dark')

useHead({
  htmlAttrs: {
    class: computed(() => isDark.value ? 'theme-dark' : 'theme-paper'),
  },
})
useHead(() => ({
  link: i18nHead.value.link,
  meta: i18nHead.value.meta,
}))
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink" :class="isDark ? 'theme-dark' : 'theme-paper'">
    <a href="#contenu" class="skip-link font-sans text-sm font-medium">{{ t('a11y.skip') }}</a>
    <p class="sr-only" aria-live="polite" aria-atomic="true">{{ announcement }}</p>
    <Header />
    <main id="contenu" class="min-h-screen pt-24">
      <slot />
    </main>
    <Footer />
  </div>
</template>
