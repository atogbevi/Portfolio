import manifest from '~/data/image-manifest.json'
import { site } from '~/data/site'

export function usePageSeo(options: {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  image?: MaybeRefOrGetter<string>
}) {
  const route = useRoute()
  const base = useRuntimeConfig().app.baseURL || '/'
  const prefix = base.endsWith('/') ? base : `${base}/`
  const origin = 'https://atogbevi.github.io'

  const pageUrl = computed(() => `${site.url}${route.path === '/' ? '/' : route.path}`)
  const imageUrl = computed(() => {
    const path = (toValue(options.image) || 'images/photo.png').replace(/^\/+/, '')
    const entry = (manifest as Record<string, { fallback?: string }>)[path]
    return `${origin}${prefix}${entry?.fallback || path}`
  })

  useSeoMeta({
    title: () => toValue(options.title),
    description: () => toValue(options.description),
    ogTitle: () => toValue(options.title),
    ogDescription: () => toValue(options.description),
    ogType: 'website',
    ogUrl: pageUrl,
    ogImage: imageUrl,
    ogLocale: 'fr_FR',
    twitterCard: 'summary_large_image',
    twitterTitle: () => toValue(options.title),
    twitterDescription: () => toValue(options.description),
    twitterImage: imageUrl,
  })
}
