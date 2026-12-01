<script setup lang="ts">
import { site } from '~/data/site'

const { t, locale } = useLocale()

const personJson = computed(() => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: `${site.url}/`,
  email: site.email,
  telephone: site.phoneTel,
  jobTitle: t('seo.jobTitle'),
  description: t('home.description'),
  inLanguage: locale.value,
  worksFor: {
    '@type': 'Organization',
    name: site.studio,
  },
  sameAs: site.socials.map(social => social.url),
}))

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: personJson,
    },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
