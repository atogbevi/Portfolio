<script setup lang="ts">
const { t } = useLocale()

const figures = computed(() => [
  { value: '3', label: t('home.kpiPractices') },
  { value: '5', label: t('home.kpiStudies') },
  { value: '6', label: t('home.kpiPieces') },
  { value: '11', label: t('home.kpiTools') },
])
</script>

<template>
  <div class="">
    <p class="font-sans text-small font-medium uppercase text-muted">{{ t('home.kpiKicker') }}</p>
    <ul class="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="figure in figures" :key="figure.label" class="rounded-md border border-line bg-canvas p-5 text-ink shadow-sm sm:p-6">
        <p class="font-sans text-h3 font-light tabular-nums">{{ figure.value }}</p>
        <p class="mt-2 font-serif text-lg leading-relaxed text-muted">{{ figure.label }}</p>
      </li>
    </ul>
  </div>
</template>
