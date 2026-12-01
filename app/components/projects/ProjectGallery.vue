<script setup lang="ts">
import type { ProjectGalleryItem } from '~/data/projects'

defineProps<{
  images: ProjectGalleryItem[]
}>()

const { t } = useLocale()
</script>

<template>
  <section v-if="images.length" class="mt-14 lg:mt-16">
    <h2 class="font-serif text-h3 font-light text-ink">
      {{ t('project.gallery') }}
    </h2>
    <ul class="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
      <li v-for="image in images" :key="image.src">
        <figure>
          <AppPicture :src="image.src.replace(/^\/+/, '')" :alt="image.caption" class="rounded-md" />
          <figcaption class="mt-3 font-sans text-sm leading-relaxed text-muted">
            {{ image.caption }}
          </figcaption>
        </figure>
      </li>
    </ul>
  </section>
</template>
