<script setup lang="ts">
import manifest from '~/data/image-manifest.json'
import { publicAsset } from '~/utils/publicAsset'

defineOptions({ inheritAttrs: false })

interface Variant { src: string; width: number }
interface Entry {
  width: number
  height: number
  avif: Variant[]
  webp: Variant[]
  fallback: string
}

const props = withDefaults(defineProps<{
  src: string
  alt: string
  priority?: boolean
  fit?: 'cover' | 'contain'
  sizes?: string
  imageClass?: string
}>(), {
  priority: false,
  fit: 'cover',
  sizes: '(min-width: 1024px) 40rem, 100vw',
  imageClass: '',
})

const key = computed(() => props.src.replace(/^\/+/, ''))
const entry = computed(() => (manifest as Record<string, Entry>)[key.value])

function setOf(kind: 'avif' | 'webp') {
  const list = entry.value?.[kind] ?? []
  return list.map(item => `${publicAsset(item.src)} ${item.width}w`).join(', ')
}

const avif = computed(() => setOf('avif'))
const webp = computed(() => setOf('webp'))
const fallback = computed(() => publicAsset(entry.value?.fallback || props.src))
const width = computed(() => entry.value?.width ?? 1600)
const height = computed(() => entry.value?.height ?? 1000)
</script>

<template>
  <picture class="block h-full w-full" v-bind="$attrs">
    <source v-if="avif" type="image/avif" :srcset="avif" :sizes="sizes">
    <source v-if="webp" type="image/webp" :srcset="webp" :sizes="sizes">
    <img
      :src="fallback"
      :alt="alt"
      :width="width"
      :height="height"
      :sizes="sizes"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      decoding="async"
      class="h-full w-full"
      :class="[fit === 'contain' ? 'object-contain' : 'object-cover', imageClass]"
    >
  </picture>
</template>
