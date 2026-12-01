<script setup lang="ts">
import { hasCaseStudy } from '~/data/projects'

definePageMeta({ theme: 'dark' })

const route = useRoute()
const allProjects = useProjects()

const slug = computed(() => {
  const param = route.params.slug
  return Array.isArray(param) ? param[0] : String(param ?? '')
})

const project = computed(() => allProjects.value.find(item => item.slug === slug.value) ?? null)

if (import.meta.server && !project.value) {
  const event = useRequestEvent()
  if (event) setResponseStatus(event, 404)
}

usePageSeo({
  title: () => project.value?.title ?? 'Projet introuvable',
  description: () => project.value?.tagline ?? 'Ce projet est introuvable.',
  image: () => project.value?.cover || 'images/photo.png',
})

const linkLabels = {
  demo: 'Voir le dashboard',
  code: 'Voir le code',
  report: 'Lire le rapport (PDF)',
} as const

const actions = computed(() => {
  const current = project.value
  if (!current) return []
  return (Object.keys(linkLabels) as (keyof typeof linkLabels)[]).flatMap((key) => {
    const href = current.links[key]
    if (!href) return []
    const label = key === 'demo' && current.world !== 'data' ? 'Voir le projet' : linkLabels[key]
    return [{ key, href, label }]
  })
})

const position = computed(() => {
  const studies = allProjects.value.filter(hasCaseStudy)
  const index = studies.findIndex(item => item.slug === project.value?.slug)
  if (index < 0) return ''
  return `${String(index + 1).padStart(2, '0')} / ${String(studies.length).padStart(2, '0')}`
})

const keyResult = computed(() => project.value?.kpis[0] ?? null)

const toc = computed(() => {
  const current = project.value
  if (!current) return []
  const items: { id: string; label: string }[] = []
  if (current.context.length) items.push({ id: 'contexte', label: 'Contexte' })
  if (current.kpis.length) items.push({ id: 'resultats', label: 'Résultats clés' })
  if (current.steps.length) items.push({ id: 'demarche', label: 'Ma démarche' })
  if (current.challenges.length) items.push({ id: 'defis', label: 'Problèmes et solutions' })
  if (current.lessons.length || current.limits.length || current.next.length) {
    items.push({ id: 'enseignements', label: 'Enseignements et limites' })
  }
  if (current.gallery.length) items.push({ id: 'galerie', label: 'Galerie' })
  return items
})

const nextProject = computed(() => {
  const current = project.value
  if (!current) return null
  const index = allProjects.value.findIndex(item => item.slug === current.slug)
  if (index < 0) return null
  return allProjects.value.slice(index + 1).find(hasCaseStudy) ?? null
})

const progress = ref(0)

function onScroll() {
  const root = document.documentElement
  const max = root.scrollHeight - root.clientHeight
  progress.value = max > 0 ? root.scrollTop / max : 0
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => window.removeEventListener('scroll', onScroll))

function splitProblem(problem: string) {
  const [lead, ...rest] = problem.split('\n\n')
  if (!rest.length) return { lead: '', body: problem }
  return { lead, body: rest.join('\n\n') }
}

const transitionName = computed(() => project.value ? `project-${project.value.slug}` : 'none')
</script>

<template>
  <article v-if="project" class="pb-section xl:px-20">
    <div class="fixed inset-x-0 top-0 z-[60] h-0.5 bg-line" aria-hidden="true">
      <div class="h-full origin-left bg-accent" :style="{ transform: `scaleX(${progress})` }" />
    </div>

    <PageContainer class="pt-6">
      <NuxtLinkLocale
        :to="{ name: 'projets', query: { monde: project.world } }"
        class="inline-flex items-center gap-2 font-sans text-sm hover:underline"
      >
        <span aria-hidden="true">←</span>
        Retour aux projets
      </NuxtLinkLocale>

      <p v-if="position" class="mt-8 font-sans text-small font-medium uppercase text-muted">
        {{ position }}
      </p>
      <h1 class="mt-3 max-w-4xl font-serif text-h1 font-light">
        {{ project.title }}
      </h1>
      <p class="mt-5 max-w-2xl font-sans text-body text-muted">
        {{ project.tagline }}
      </p>

      <section class="mt-10 grid gap-6 rounded-md border border-line p-5 sm:p-6 lg:grid-cols-3" aria-label="Synthèse">
        <div>
          <p class="font-sans text-small font-medium uppercase text-muted">Rôle</p>
          <p class="mt-2 font-sans text-sm leading-relaxed">{{ project.role }}</p>
        </div>
        <div v-if="project.stack.length">
          <p class="font-sans text-small font-medium uppercase text-muted">Outils</p>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li v-for="item in project.stack" :key="item">
              <Tag>{{ item }}</Tag>
            </li>
          </ul>
        </div>
        <div v-if="keyResult">
          <p class="font-sans text-small font-medium uppercase text-muted">Résultat clé</p>
          <p class="mt-2 font-serif text-h3 font-light tabular-nums">{{ keyResult.value }}</p>
          <p class="mt-2 font-sans text-sm leading-relaxed text-muted">{{ keyResult.label }}</p>
        </div>
      </section>

      <ul v-if="actions.length" class="mt-6 flex flex-wrap gap-3">
        <li v-for="action in actions" :key="action.key">
          <Button :href="action.href" external>
            {{ action.label }}
            <span aria-hidden="true">↗</span>
          </Button>
        </li>
      </ul>

      <div class="mt-10 overflow-hidden rounded-md bg-surfaceDark p-3 sm:p-4">
        <AppPicture
          :src="project.cover"
          :alt="project.title"
          priority
          fit="contain"
          class="mx-auto max-h-[70vh] w-full bg-surfaceDark"
          :style="{ 'view-transition-name': transitionName }"
        />
      </div>

      <div class="mt-14 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <nav v-if="toc.length" class="mb-10 hidden lg:block" aria-label="Sommaire">
          <div class="sticky top-28">
            <p class="font-sans text-small font-medium uppercase text-muted">Sommaire</p>
            <ol class="mt-4 space-y-3">
              <li v-for="item in toc" :key="item.id">
                <a :href="`#${item.id}`" class="font-sans text-sm hover:underline">{{ item.label }}</a>
              </li>
            </ol>
          </div>
        </nav>

        <div class="min-w-0">
          <section v-if="project.context.length" id="contexte" class="scroll-mt-28">
            <h2 class="font-serif text-h2 font-light">Contexte</h2>
            <div class="mt-5 flex max-w-3xl flex-col gap-4 font-sans text-body leading-relaxed">
              <p v-for="(paragraph, index) in project.context" :key="index">{{ paragraph }}</p>
            </div>
          </section>

          <section v-if="project.kpis.length" id="resultats" class="mt-section scroll-mt-28">
            <h2 class="font-serif text-h2 font-light">Résultats <span class="italic">clés</span></h2>
            <dl class="mt-6 grid gap-4 sm:grid-cols-2">
              <div
                v-for="kpi in project.kpis"
                :key="kpi.label"
                class="rounded-md border border-line bg-canvas p-5 shadow-sm"
              >
                <dt class="font-serif text-h2 font-light tabular-nums text-accent">{{ kpi.value }}</dt>
                <dd class="mt-3 font-sans text-sm leading-relaxed">{{ kpi.label }}</dd>
              </div>
            </dl>
          </section>

          <section v-if="project.steps.length" id="demarche" class="mt-section scroll-mt-28">
            <h2 class="font-serif text-h2 font-light">Ma <span class="italic">démarche</span></h2>
            <ol class="mt-6 max-w-3xl">
              <li
                v-for="(step, index) in project.steps"
                :key="step.title"
                class="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-t border-line py-6"
              >
                <span class="font-serif text-h3 font-light tabular-nums text-accent">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <div>
                  <h3 class="font-serif text-h3 font-light">{{ step.title }}</h3>
                  <p class="mt-2 whitespace-pre-line font-sans text-body leading-relaxed">{{ step.text }}</p>
                </div>
              </li>
            </ol>
          </section>

          <section v-if="project.challenges.length" id="defis" class="mt-section scroll-mt-28">
            <div class="surface-dark rounded-md bg-surfaceDark px-5 py-10 text-onDark sm:px-8">
              <h2 class="font-serif text-h2 font-light">Problèmes et <span class="italic">solutions</span></h2>
              <div class="mt-6">
                <article
                  v-for="(challenge, index) in project.challenges"
                  :key="challenge.problem"
                  class="border-t border-lineDark py-6"
                >
                  <p class="font-sans text-sm tabular-nums text-onAccent">
                    <span class="inline-block rounded-full bg-accent px-2 py-0.5">
                      {{ String(index + 1).padStart(2, '0') }}
                    </span>
                  </p>
                  <h3 v-if="splitProblem(challenge.problem).lead" class="mt-3 font-serif text-h3 font-light">
                    {{ splitProblem(challenge.problem).lead }}
                  </h3>
                  <p class="mt-4 font-sans text-small font-medium uppercase">Problème</p>
                  <p class="mt-2 font-sans text-body leading-relaxed">{{ splitProblem(challenge.problem).body }}</p>
                  <p class="mt-4 font-sans text-small font-medium uppercase">Solution</p>
                  <p class="mt-2 font-sans text-body leading-relaxed">{{ challenge.solution }}</p>
                </article>
              </div>
            </div>
          </section>

          <section
            v-if="project.lessons.length || project.limits.length || project.next.length"
            id="enseignements"
            class="mt-section scroll-mt-28"
          >
            <h2 class="font-serif text-h2 font-light">Enseignements et <span class="italic">limites</span></h2>
            <div class="mt-6 grid gap-10 md:grid-cols-3">
              <div v-if="project.lessons.length">
                <h3 class="font-sans text-sm font-medium text-accent">Ce que j'en retiens</h3>
                <ul class="mt-3 space-y-3 font-sans text-sm leading-relaxed">
                  <li v-for="item in project.lessons" :key="item">{{ item }}</li>
                </ul>
              </div>
              <div v-if="project.limits.length">
                <h3 class="font-sans text-sm font-medium text-accent">Ce que les données ne permettent pas</h3>
                <ul class="mt-3 space-y-3 font-sans text-sm leading-relaxed">
                  <li v-for="item in project.limits" :key="item">{{ item }}</li>
                </ul>
              </div>
              <div v-if="project.next.length">
                <h3 class="font-sans text-sm font-medium text-accent">Avec plus de temps</h3>
                <ul class="mt-3 space-y-3 font-sans text-sm leading-relaxed">
                  <li v-for="item in project.next" :key="item">{{ item }}</li>
                </ul>
              </div>
            </div>
          </section>

          <ProjectGallery v-if="project.gallery.length" id="galerie" :images="project.gallery" class="scroll-mt-28" />

          <footer v-if="nextProject" class="mt-section border-t border-line pt-8">
            <p class="font-sans text-small font-medium uppercase text-muted">Projet suivant</p>
            <NuxtLinkLocale :to="{ name: 'projets-slug', params: { slug: nextProject.slug } }" class="mt-2 inline-block font-serif text-h3 font-light hover:underline">
              {{ nextProject.title }}
            </NuxtLinkLocale>
          </footer>
        </div>
      </div>
    </PageContainer>
  </article>

  <article v-else class="px-6 py-24">
    <PageContainer>
      <p class="font-sans text-small font-medium uppercase text-muted">404</p>
      <h1 class="mt-6 font-serif text-h1 font-light">Projet <span class="italic">introuvable</span></h1>
      <p class="mt-6 max-w-xl font-sans text-body">Cette adresse ne correspond à aucun projet.</p>
      <div class="mt-10 flex flex-wrap gap-3">
        <Button to="/">Retour à l'accueil</Button>
        <Button to="/projets" variant="ghost">Voir les projets</Button>
      </div>
    </PageContainer>
  </article>
</template>
