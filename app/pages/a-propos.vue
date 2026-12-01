<script setup lang="ts">
import { site } from '~/data/site'
import { skillsByWorld, visibleWorlds } from '~/data/worlds'
import { publicAsset } from '~/utils/publicAsset'

const { t, tm, rt, locale } = useI18n()
const cvLocale = computed(() => (locale.value === 'en' ? 'en' : 'fr'))
const cv = computed(() => publicAsset(site.cvFile[cvLocale.value]))
const cvDownloadName = computed(() => site.cvDownloadName[cvLocale.value])

const skillGroups = computed(() => [
  { label: t('worlds.web.kicker'), items: skillsByWorld.web ?? [] },
  { label: t('worlds.data.kicker'), items: skillsByWorld.data ?? [] },
  { label: t('about.skillDesign'), items: skillsByWorld.design ?? [] },
])

const principles = computed(() => {
  const items = tm('about.principles')
  if (!Array.isArray(items)) return []
  return items.map(item => typeof item === 'string' ? item : rt(item))
})

usePageSeo({
  title: () => t('about.title'),
  description: () => t('about.description'),
  image: 'images/photo2.png',
})
</script>

<template>
  <article class="pb-section pt-8 xl:px-20">
    <PageContainer>
      <div class="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)]">

        <div class="max-w-2xl space-y-5 font-sans text-body leading-relaxed">
          <p class="font-sans text-small font-medium uppercase text-muted">{{ site.signature }}</p>
          <i18n-t keypath="about.heading" tag="h1" class="mt-4 max-w-4xl font-serif text-h1 font-light">
            <template #emphasis>
              <span class="italic">{{ t('about.emphasis') }}</span>
            </template>
          </i18n-t>
          <p>{{ t('about.lead') }}</p>
          <i18n-t keypath="about.studio" tag="p">
            <template #studio>
              <span class="font-medium">ALVA STUDIO</span>
            </template>
          </i18n-t>
          <p>{{ t('home.availability') }}.</p>
        </div>
        <figure class="h-60 overflow-hidden rounded-md lg:h-96">
          <AppPicture
            src="images/photo2.png"
            :alt="t('home.portraitAlt')"
            image-class="object-top"
          />
        </figure>
      </div>

      <section class="mt-section">
        <SectionHeading :title="t('about.practices')" :italic="t('about.practicesItalic')" />
        <ul class="mt-10 grid gap-8 lg:grid-cols-3">
          <li v-for="world in visibleWorlds" :key="world.slug" class="rounded-md border border-line p-6">
            <p class="font-sans text-small font-medium uppercase text-muted">{{ t(`worlds.${world.slug}.kicker`) }}</p>
            <h2 class="mt-3 font-serif text-h3 font-light">{{ t(`worlds.${world.slug}.title`) }}</h2>
            <p class="mt-4 font-sans text-sm leading-relaxed">{{ t(`worlds.${world.slug}.summary`) }}</p>
          </li>
        </ul>
      </section>

      <section class="mt-section">
        <SectionHeading :title="t('about.skills')" :italic="t('about.skillsItalic')" />
        <div class="mt-10 grid gap-10 md:grid-cols-3">
          <div v-for="group in skillGroups" :key="group.label">
            <h2 class="font-serif text-h3 font-light">{{ group.label }}</h2>
            <ul class="mt-4 flex flex-wrap gap-3">
              <li v-for="skill in group.items" :key="skill.id">
                <Tag>{{ skill.name }}</Tag>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section class="mt-section max-w-3xl">
        <SectionHeading :title="t('about.method')" :italic="t('about.methodItalic')" />
        <ul class="mt-6 space-y-4 font-sans text-body leading-relaxed">
          <li v-for="principle in principles" :key="principle">{{ principle }}</li>
        </ul>
      </section>

      <section class="mt-section flex flex-wrap items-center gap-4">
        <Button :href="cv" :download="cvDownloadName">{{ t('header.downloadCvShort') }}</Button>
        <Button to="/contact" variant="ghost">{{ t('common.contactMe') }}</Button>
      </section>
    </PageContainer>
  </article>
</template>
