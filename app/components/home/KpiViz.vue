<script setup lang="ts">
import { percentBars } from '~/data/highlights'

const ready = ref(false)

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    ready.value = true
    return
  }
  requestAnimationFrame(() => {
    ready.value = true
  })
})
</script>

<template>
  <div class="rounded-md border border-line bg-canvas p-5 text-ink shadow-sm sm:p-6">
    <p class="font-sans text-small font-medium uppercase text-muted">Chiffres réels</p>
    <ul class="mt-5 flex flex-col gap-4">
      <li v-for="bar in percentBars" :key="`${bar.slug}-${bar.value}`">
        <NuxtLink
          :to="`/projets/${bar.slug}`"
          class="group block rounded-sm"
          :aria-label="`${bar.value}, ${bar.label}, ${bar.title}`"
        >
          <span class="flex items-baseline justify-between gap-3">
            <span class="font-serif text-h3 font-light tabular-nums">{{ bar.value }}</span>
            <span class="truncate font-sans text-xs text-muted">{{ bar.title }}</span>
          </span>
          <span class="mt-2 block h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
            <span
              class="block h-full origin-left rounded-full bg-accent transition-transform duration-slow ease-standard motion-reduce:transition-none"
              :class="ready ? 'scale-x-100' : 'scale-x-0'"
              :style="{ width: `${bar.percent}%` }"
            />
          </span>
          <span class="mt-2 block max-h-0 overflow-hidden font-sans text-sm leading-snug text-muted transition-[max-height] duration-base ease-standard group-hover:max-h-24 group-focus-visible:max-h-24">
            {{ bar.label }}
          </span>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
