<script setup lang="ts">
import { site } from '~/data/site'

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: `${site.url}/`,
  email: site.email,
  telephone: site.phoneTel,
  jobTitle: 'Développeuse et créative',
  worksFor: {
    '@type': 'Organization',
    name: site.studio,
  },
  sameAs: site.socials.map(social => social.url),
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(person),
    },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
