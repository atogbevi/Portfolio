<script setup lang="ts">

const faqs =[
  {
    question: 'Quels types de missions ?',
    answer: 'Je suis disponible pour des missions de développement web, d\'analyse de données et de design.'
  },
  {
    question: 'Quels délais ?',
    answer: 'Les délais sont variables selon la complexité de la mission.'
  },
  {
    question: 'Quels outils ?',
    answer: 'J\'utilise des technologies modernes pour créer des interfaces fluides, intuitives et durables.'
  }
]

</script>

<template>
  <section aria-label="Travailler avec moi">
    <SectionHeading title="Travailler avec moi" italic="moi" />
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
