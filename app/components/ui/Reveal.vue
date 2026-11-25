<script setup lang="ts">
const props = withDefaults(defineProps<{
  index?: number
}>(), {
  index: 0,
})

const { root, shown } = useReveal()
const delay = computed(() => `calc(var(--duration-fast) * ${props.index})`)
</script>

<template>
  <div
    ref="root"
    class="reveal"
    :class="shown ? 'reveal-in' : 'reveal-pending'"
    :style="{ transitionDelay: delay }"
  >
    <slot />
  </div>
</template>
