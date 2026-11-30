<script setup lang="ts">
withDefaults(defineProps<{
  tone?: 'light' | 'dark'
}>(), {
  tone: 'light',
})
</script>

<template>
  <span
    class="inline-flex items-center rounded-full border px-3 py-1 font-sans text-xs font-medium"
    :class="tone === 'dark' ? 'border-lineDark text-onDark' : 'border-line text-ink'"
  >
    <slot />
  </span>
</template>
