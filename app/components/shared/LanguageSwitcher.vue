<script setup lang="ts">
const { t, locale, locales, switchPath, remember, switching } = useLocale()
const epoch = useHydratedQueryKey()
</script>

<template>
  <div class="flex items-center" role="group" :aria-label="t('a11y.localeGroup')" :aria-busy="switching || undefined">
    <NuxtLink
      v-for="item in locales"
      :key="`${item.code}-${epoch}`"
      :to="switchPath(item.code)"
      :lang="item.code"
      :hreflang="item.language"
      :aria-current="item.code === locale ? 'true' : undefined"
      class="rounded-full px-3 py-2 font-sans text-sm font-medium text-ink hover:text-accentInk"
      :class="item.code === locale ? 'underline underline-offset-4' : ''"
      @click="item.code !== locale && remember(item.code)"
    >
      {{ item.code === 'fr' ? 'FR' : 'EN' }}
    </NuxtLink>
  </div>
</template>
