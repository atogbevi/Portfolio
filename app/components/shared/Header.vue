<script setup lang="ts">
import { site } from '~/data/site'
import { publicAsset } from '~/utils/publicAsset'

const route = useRoute()
const { t, locale } = useLocale()
const open = ref(false)
const trigger = ref<HTMLButtonElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const logo = publicAsset('images/logo.png')
const cvLocale = computed(() => (locale.value === 'en' ? 'en' : 'fr'))
const cv = computed(() => publicAsset(site.cvFile[cvLocale.value]))
const cvDownloadName = computed(() => site.cvDownloadName[cvLocale.value])

const links = computed(() => [
  { name: 'index', label: t('nav.home') },
  { name: 'projets', label: t('nav.projects') },
  { name: 'a-propos', label: t('nav.about') },
])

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
      <NuxtLinkLocale :to="{ name: 'index' }" class="flex items-center gap-2.5 rounded-full" :aria-label="t('header.logoHome')">
        <img :src="logo" alt="" width="36" height="36" class="size-9 rounded-full object-cover" />
        <span class="hidden font-sans text-xs font-medium tracking-[0.14em] sm:inline">ALVA STUDIO</span>
      </NuxtLinkLocale>

      <nav class="hidden items-center gap-6 lg:flex" :aria-label="t('header.mainNav')">
        <NuxtLinkLocale
          v-for="link in links"
          :key="link.name"
          :to="{ name: link.name }"
          class="font-sans text-sm text-ink underline-offset-4 hover:underline"
        >
          {{ link.label }}
        </NuxtLinkLocale>
      </nav>

      <div class="hidden items-center gap-2 lg:flex">
        <LanguageSwitcher />
        <a
          :href="cv"
          :download="cvDownloadName"
          class="rounded-full px-3 py-2 font-sans text-sm font-medium text-ink hover:text-accentInk"
          :aria-label="t('header.downloadCv')"
        >
          CV
        </a>
        <Button to="/contact" size="sm">{{ t('common.contactMe') }}</Button>
      </div>

      <button
        ref="trigger"
        type="button"
        class="inline-flex items-center rounded-full border border-line px-3 py-2 font-sans text-sm lg:hidden"
        :aria-expanded="open"
        aria-controls="menu-mobile"
        @click="open = !open"
      >
        {{ open ? t('header.close') : t('header.menu') }}
      </button>
    </div>

    <!-- Mobile menu -->
    <div
      v-if="open"
      id="menu-mobile"
      ref="panel"
      role="dialog"
      aria-modal="true"
      :aria-label="t('header.menu')"
      class="fixed inset-0 z-50 flex flex-col bg-canvas px-6 py-6 text-ink"
      >
      <div class="flex items-center justify-between">
        <NuxtLinkLocale :to="{ name: 'index' }" class="font-sans text-xs font-medium tracking-[0.14em]" @click="open = false">
          ALVA STUDIO
        </NuxtLinkLocale>
        <button type="button" class="font-sans text-sm" @click="closeAndRestore">
          {{ t('header.close') }}
        </button>
      </div>
      <nav class="mt-16 flex flex-col gap-6" :aria-label="t('header.mobileNav')">
        <NuxtLinkLocale
          v-for="link in links"
          :key="link.name"
          :to="{ name: link.name }"
          class="font-serif text-xl font-light md:text-2xl"
          @click="open = false"
        >
          {{ link.label }}
        </NuxtLinkLocale>
        <NuxtLinkLocale :to="{ name: 'contact' }" class="font-serif text-xl font-light md:text-2xl" @click="open = false">
          {{ t('common.contactMe') }}
        </NuxtLinkLocale>
        <LanguageSwitcher />
      </nav>
      <a :href="cv" :download="cvDownloadName" class="mt-auto font-sans text-sm">
        {{ t('header.downloadCvShort') }}
      </a>
    </div>
  </header>
</template>
