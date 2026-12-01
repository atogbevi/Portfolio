<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'ghost'
  size?: 'sm' | 'md'
  to?: string
  href?: string
  download?: string
  external?: boolean
  type?: 'button' | 'submit'
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  external: false,
})

const { localePath } = useLocale()

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium no-underline transition-colors duration-fast ease-standard',
  props.size === 'sm' ? 'px-3.5 py-1.5 text-sm' : 'px-5 py-2.5 text-sm',
  props.variant === 'primary'
    ? 'bg-accent text-onAccent hover:bg-accentHover'
    : 'border border-current bg-transparent hover:border-accentInk hover:text-accentInk',
])
</script>

<template>
  <NuxtLink v-if="to" :to="localePath(to)" :class="classes">
    <slot />
  </NuxtLink>
  <a
    v-else-if="href"
    :href="href"
    :class="classes"
    :download="download"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
  <button v-else :type="type" :class="classes">
    <slot />
  </button>
</template>
