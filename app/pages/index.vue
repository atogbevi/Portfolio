<script setup lang="ts">
const { t } = useLocale()
const allProjects = useProjects()

const featuredSlugs = [
  'economie-numerique-togo',
  'health-map',
  'sucu',
  'acces-electricite-togo',
]

const featuredProjects = computed(() => featuredSlugs.flatMap((slug) => {
  const project = allProjects.value.find(item => item.slug === slug)
  return project ? [project] : []
}))

usePageSeo({
  title: () => t('home.title'),
  description: () => t('home.description'),
  image: 'images/photo.png',
})
</script>

<template>
  <div>
    <section class="pb-10 pt-8  xl:px-20">
      <PageContainer>
        <div class="grid items-end gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <p class="font-sans text-small font-medium uppercase text-muted">
              {{ t('home.availability') }}
            </p>
            <i18n-t keypath="home.heading" tag="h1" class="mt-4 font-serif text-display font-light text-ink">
              <template #emphasis>
                <span class="italic">{{ t('home.emphasis') }}</span>
              </template>
            </i18n-t>
            <i18n-t keypath="home.intro" tag="p" class="mt-6 max-w-xl font-sans text-body text-ink">
              <template #studio>
                <span class="font-medium">ALVA STUDIO</span>
              </template>
            </i18n-t>
            <div class="mt-8 flex flex-wrap gap-3">
              <Button to="/projets">{{ t('common.viewProjects') }}</Button>
              <Button to="/contact" variant="ghost">{{ t('common.contactMe') }}</Button>
            </div>
          </div>

          <figure class="overflow-hidden rounded-md max-h-[500px]">
            <AppPicture
              src="images/photo.png"
              :alt="t('home.portraitAlt')"
              priority
              image-class="aspect-[940/1080] object-top"
            />
          </figure>
        </div>

        <div class="mt-12 lg:mt-16">
          <KpiViz />
        </div>
      </PageContainer>
    </section>

    <section class="py-section mx-auto xl:px-20">
      <PageContainer>
        <SectionHeading
          :kicker="t('home.featuredKicker')"
          :title="t('home.featuredTitle')"
          :italic="t('home.featuredItalic')"
        />
        <div class="theme-dark selection-ground mx-auto mt-10 overflow-hidden rounded-md px-3 py-6 sm:px-5">
          <ul class="grid gap-8 md:grid-cols-2">
            <li v-for="(project, index) in featuredProjects" :key="project.slug">
              <Reveal :index="index">
                <ProjectIndexRow :project="project" />
              </Reveal>
            </li>
          </ul>
        </div>
      </PageContainer>
    </section>

    <TestimonialList />

    <section class="py-section xl:px-20">
      <PageContainer class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <SectionHeading :kicker="t('home.aboutKicker')" :title="t('home.aboutTitle')" :italic="t('home.aboutItalic')" />
          <p class="mt-6 max-w-xl font-sans text-body text-ink">
            {{ t('home.aboutBody') }}
          </p>
          <div class="mt-8">
            <Button to="/a-propos" variant="ghost">{{ t('home.readMore') }}</Button>
          </div>
        </div>
        <div class="rounded-md border border-line p-8">
          <p class="font-sans text-small font-medium uppercase text-muted">{{ t('home.availability') }}</p>
          <i18n-t keypath="home.together" tag="p" class="mt-4 font-serif text-h3 font-light">
            <template #emphasis>
              <span class="italic">{{ t('home.togetherEmphasis') }}</span>
            </template>
          </i18n-t>
          <div class="mt-8 flex flex-wrap gap-3">
            <Button to="/projets">{{ t('common.viewProjects') }}</Button>
            <Button to="/contact">{{ t('common.contactMe') }}</Button>
          </div>
        </div>
      </PageContainer>
    </section>
  </div>
</template>
