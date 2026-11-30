<script setup lang="ts">
const props = withDefaults(defineProps<{
  title: string
  italic?: string
  kicker?: string
  level?: 1 | 2 | 3
}>(), {
  level: 2,
})

const parts = computed(() => {
  const word = props.italic?.trim()
  if (!word) return [{ text: props.title, italic: false }]
  const index = props.title.toLowerCase().indexOf(word.toLowerCase())
  if (index < 0) return [{ text: props.title, italic: false }]
  return [
    { text: props.title.slice(0, index), italic: false },
    { text: props.title.slice(index, index + word.length), italic: true },
    { text: props.title.slice(index + word.length), italic: false },
  ].filter(part => part.text.length > 0)
})

const tag = computed(() => `h${props.level}` as 'h1' | 'h2' | 'h3')
</script>

<template>
  <div>
    <p v-if="kicker" class="mb-4 font-sans text-small font-medium uppercase text-muted">
      {{ kicker }}
    </p>
    <component
      :is="tag"
      class="font-serif font-light text-current"
      :class="level === 1 ? 'text-h1' : level === 3 ? 'text-h3' : 'text-h2'"
    >
      <span v-for="(part, index) in parts" :key="index" :class="part.italic ? 'italic' : ''">{{ part.text }}</span>
    </component>
  </div>
</template>
