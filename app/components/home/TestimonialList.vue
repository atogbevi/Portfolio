<script setup lang="ts">
import { testimonials } from '~/data/testimonials'
</script>

<template>
  <section v-if="testimonials.length" class="py-section" aria-label="Témoignages">
    <PageContainer>
      <SectionHeading title="Ce que l'on en dit" italic="dit" />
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
