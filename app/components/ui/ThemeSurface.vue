<script setup lang="ts">
withDefaults(defineProps<{
  surface?: 'light' | 'dark'
}>(), {
  surface: 'light',
})
</script>

<template>
  <div :class="surface === 'dark' ? 'surface-dark bg-surfaceDark text-onDark' : 'surface-light bg-canvas text-ink'">
    <slot />
  </div>
</template>
