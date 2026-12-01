<script setup lang="ts">
const { t, tm, rt } = useI18n()

const faqs = computed(() => {
  const items = tm('faq.items')
  if (!Array.isArray(items)) return []
  return items.map((item) => {
    const entry = item && typeof item === 'object' ? item as Record<string, unknown> : {}
    const read = (value: unknown) => typeof value === 'string' ? value : rt(value as never)
    return { question: read(entry.question), answer: read(entry.answer) }
  })
})
</script>

<template>
  <section :aria-label="t('faq.label')">
    <SectionHeading :title="t('faq.title')" :italic="t('faq.italic')" />
    <div class="mt-8 border-b border-line">
      <details
        v-for="faq in faqs"
        :key="faq.question"
        class="group border-t border-line"
      >
        <summary class="cursor-pointer list-none py-5 font-serif text-h3 font-light marker:content-none [&::-webkit-details-marker]:hidden">
          <span class="flex items-center justify-between gap-4">
            {{ faq.question }}
            <span aria-hidden="true" class="font-sans text-sm text-muted group-open:hidden">+</span>
            <span aria-hidden="true" class="hidden font-sans text-sm text-muted group-open:inline">–</span>
          </span>
        </summary>
        <p class="pb-5 font-sans text-sm font-medium uppercase tracking-[0.14em] text-muted">
          {{ faq.answer }}
        </p>
      </details>
    </div>
  </section>
</template>
