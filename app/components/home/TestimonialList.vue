<script setup lang="ts">
import { testimonials } from '~/data/testimonials'

const { t } = useLocale()
</script>

<template>
  <section v-if="testimonials.length" class="py-section" :aria-label="t('home.testimonialsLabel')">
    <PageContainer>
      <SectionHeading :title="t('home.testimonialsTitle')" :italic="t('home.testimonialsItalic')" />
      <ul class="mt-10 grid gap-6 md:grid-cols-2">
        <li v-for="item in testimonials" :key="item.name" class="rounded-md border border-line p-6">
          <blockquote class="font-serif text-h3 font-light italic">{{ item.quote }}</blockquote>
          <p class="mt-4 font-sans text-sm">
            {{ item.name }}
            <span v-if="item.role" class="text-muted"> — {{ item.role }}</span>
          </p>
        </li>
      </ul>
    </PageContainer>
  </section>
</template>
