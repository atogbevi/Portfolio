<script setup lang="ts">
import { publicAsset } from '~/utils/publicAsset'
import { metaFor } from '~/data/image-meta'

const props = withDefaults(defineProps<{
  src: string
  alt: string
  priority?: boolean
  fit?: 'cover' | 'contain'
}>(), {
  priority: false,
  fit: 'cover',
})

const resolved = computed(() => publicAsset(props.src))
const meta = computed(() => metaFor(props.src))
</script>

<template>
  <img
    :src="resolved"
    :alt="alt"
    :width="meta.width"
    :height="meta.height"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : undefined"
    decoding="async"
    :class="fit === 'contain' ? 'object-contain' : 'object-cover'"
  >
</template>
