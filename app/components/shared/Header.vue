<script setup lang="ts">
import { site } from '~/data/site'
import { publicAsset } from '~/utils/publicAsset'

const route = useRoute()
const open = ref(false)
const trigger = ref<HTMLButtonElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const logo = publicAsset('images/logo.png')
const cv = publicAsset(site.cvFile)

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/projets', label: 'Projets' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
]

watch(() => route.fullPath, () => {
  open.value = false
})

function closeAndRestore() {
  open.value = false
  trigger.value?.focus()
}

function onKeydown(event: KeyboardEvent) {
  if (!open.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    closeAndRestore()
    return
  }
  if (event.key !== 'Tab' || !panel.value) return
  const items = [...panel.value.querySelectorAll<HTMLElement>('a, button')]
  if (!items.length) return
  const first = items[0]
  const last = items[items.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(open, async (isOpen) => {
  if (!import.meta.client) return
  document.body.style.overflow = isOpen ? 'hidden' : ''
  if (!isOpen) return
  await nextTick()
  panel.value?.querySelector<HTMLElement>('a, button')?.focus()
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
    <div class="mx-auto flex max-w-page items-center justify-between gap-4 rounded-full border border-line bg-canvas py-2 pl-2.5 pr-2 text-ink shadow-sm">
      <NuxtLink to="/" class="flex items-center gap-2.5 rounded-full" aria-label="ALVA STUDIO, accueil">
        <img :src="logo" alt="" width="36" height="36" class="size-9 rounded-full object-cover" />
        <span class="hidden font-sans text-xs font-medium tracking-[0.14em] sm:inline">ALVA STUDIO</span>
      </NuxtLink>

      <nav class="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="font-sans text-sm text-ink underline-offset-4 hover:underline"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="hidden items-center gap-2 lg:flex">
        <a
          :href="cv"
          :download="site.cvDownloadName"
          class="rounded-full px-3 py-2 font-sans text-sm font-medium text-ink hover:text-accentInk"
          aria-label="Télécharger le CV (PDF)"
        >
          CV
        </a>
        <Button to="/projets" variant="ghost" size="sm">Voir les projets</Button>
        <Button to="/contact" size="sm">Me contacter</Button>
      </div>

      <button
        ref="trigger"
        type="button"
        class="inline-flex items-center rounded-full border border-line px-3 py-2 font-sans text-sm lg:hidden"
        :aria-expanded="open"
        aria-controls="menu-mobile"
        @click="open = !open"
      >
        {{ open ? 'Fermer' : 'Menu' }}
      </button>
    </div>

    <div
      v-if="open"
      id="menu-mobile"
      ref="panel"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      class="fixed inset-0 z-50 flex flex-col bg-canvas px-6 py-6 text-ink"
      >
      <div class="flex items-center justify-between">
        <NuxtLink to="/" class="font-sans text-xs font-medium tracking-[0.14em]" @click="open = false">
          ALVA STUDIO
        </NuxtLink>
        <button type="button" class="font-sans text-sm" @click="closeAndRestore">
          Fermer
        </button>
      </div>
      <nav class="mt-16 flex flex-col gap-6" aria-label="Navigation mobile">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="font-serif text-xl font-light md:text-2xl"
          @click="open = false"
        >
          {{ link.label }}
        </NuxtLink>
        <NuxtLink to="/projets" class="font-serif text-xl font-light md:text-2xl" @click="open = false">
          Voir les projets
        </NuxtLink>
        <NuxtLink to="/contact" class="font-serif text-xl font-light italic md:text-2xl" @click="open = false">
          Me contacter
        </NuxtLink>
      </nav>
      <a :href="cv" :download="site.cvDownloadName" class="mt-auto font-sans text-sm">
        Télécharger le CV
      </a>
    </div>
  </header>
</template>
