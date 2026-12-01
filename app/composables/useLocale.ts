import type { RouteLocationRaw } from 'vue-router'

export type LocaleCode = 'fr' | 'en'

export interface LocaleOption {
  code: LocaleCode
  language: string
  name: string
}

const ROUTE_NAMES: Record<string, string> = {
  '/': 'index',
  '/projets': 'projets',
  '/a-propos': 'a-propos',
  '/contact': 'contact',
}

function isLocaleCode(value: string): value is LocaleCode {
  return value === 'fr' || value === 'en'
}

function namedFromPath(input: string): RouteLocationRaw {
  const hashAt = input.indexOf('#')
  const hash = hashAt >= 0 ? input.slice(hashAt) : undefined
  const withoutHash = hashAt >= 0 ? input.slice(0, hashAt) : input
  const queryAt = withoutHash.indexOf('?')
  const pathname = queryAt >= 0 ? withoutHash.slice(0, queryAt) : withoutHash
  const search = queryAt >= 0 ? withoutHash.slice(queryAt + 1) : ''
  const query = Object.fromEntries(new URLSearchParams(search))
  const slug = pathname.match(/^\/projets\/([^/]+)\/?$/)
  if (slug) {
    return { name: 'projets-slug', params: { slug: slug[1] }, query, hash }
  }
  const name = ROUTE_NAMES[pathname]
  if (!name) return input
  return { name, query, hash }
}

function normalizeTarget(to: string | RouteLocationRaw): RouteLocationRaw {
  if (typeof to === 'string') return namedFromPath(to)
  if (to && typeof to === 'object' && 'path' in to && typeof to.path === 'string' && !('name' in to && to.name)) {
    const named = namedFromPath(to.path)
    if (typeof named === 'string') return to
    return {
      ...named,
      query: { ...(named.query ?? {}), ...(to.query ?? {}) },
      hash: to.hash || named.hash,
    }
  }
  return to
}

export function useLocale() {
  const i18n = useI18n()
  const { t, locale, locales } = i18n
  const setI18nLocale = i18n.setLocale
  const setLocaleCookie = i18n.setLocaleCookie
  const localePathImpl = useLocalePath()
  const switchLocalePath = useSwitchLocalePath()
  const route = useRoute()
  const switching = useState('locale-switching', () => false)
  const announcement = useState('locale-announcement', () => '')
  const pending = useState<LocaleCode | null>('locale-pending', () => null)

  const localeOptions = computed<LocaleOption[]>(() =>
    locales.value.flatMap((item) => {
      const code = typeof item === 'string' ? item : item.code
      if (!isLocaleCode(code)) return []
      const language = typeof item === 'string' ? code : item.language || code
      const name = typeof item === 'string' ? code : item.name || code
      return [{ code, language, name }]
    }),
  )

  const intlTag = computed(() => localeOptions.value.find(item => item.code === locale.value)?.language || locale.value)
  const isFr = computed(() => locale.value === 'fr')
  const isEn = computed(() => locale.value === 'en')

  function localePath(to: string | RouteLocationRaw, code?: LocaleCode) {
    return localePathImpl(normalizeTarget(to), code)
  }

  function switchPath(code: LocaleCode) {
    const target = switchLocalePath(code)
    if (target) return target
    return localePath(route.fullPath, code)
  }

  function formatNumber(value: number, options?: Intl.NumberFormatOptions) {
    return new Intl.NumberFormat(intlTag.value, options).format(value)
  }

  function formatDate(value: Date | number, options?: Intl.DateTimeFormatOptions) {
    return new Intl.DateTimeFormat(intlTag.value, options).format(value)
  }

  function remember(code: LocaleCode) {
    setLocaleCookie(code)
    pending.value = code
    switching.value = true
  }

  async function setLocale(code: LocaleCode) {
    if (locale.value === code) return
    remember(code)
    await setI18nLocale(code)
  }

  watch(locale, (value) => {
    if (!pending.value || pending.value !== value) return
    announcement.value = t('a11y.localeChanged')
    pending.value = null
    switching.value = false
  })

  useHead({
    htmlAttrs: {
      lang: () => locale.value,
    },
  })

  useSeoMeta({
    ogLocale: () => (locale.value === 'en' ? 'en_US' : 'fr_FR'),
  })

  return {
    t,
    locale,
    locales: localeOptions,
    isFr,
    isEn,
    setLocale,
    remember,
    localePath,
    switchPath,
    switching,
    announcement,
    formatNumber,
    formatDate,
  }
}
