/**
 * A prerendered French home page cannot be patched into English in place:
 * the locale switch updates text, and leaves href and aria attributes behind.
 * When the locale cookie asks for English, load /en as a full page instead.
 */
export default defineNuxtPlugin({
  name: 'locale-root-redirect',
  enforce: 'pre',
  setup(nuxt) {
    const localeCookie = useCookie<'fr' | 'en'>('i18n_locale', {
      path: '/',
      sameSite: 'lax',
      expires: cookieExpires(),
    })
    const base = '/Portfolio'
    const path = window.location.pathname
    const trimmed = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path

    if (trimmed === base && localeCookie.value === 'en') {
      localeCookie.value = 'en'
      sessionStorage.setItem('i18n-root', 'en')
      window.location.replace(`${window.location.origin}${base}/en${window.location.search}${window.location.hash}`)
      return
    }

    if (sessionStorage.getItem('i18n-root') !== 'en') return

    const keepEnglish = () => {
      localeCookie.value = 'en'
    }
    keepEnglish()
    nuxt.hook('app:mounted', () => {
      keepEnglish()
      // The static locale module writes the prerendered locale into the cookie
      // during hydration. Restore English after that write.
      setTimeout(() => {
        keepEnglish()
        document.cookie = 'i18n_locale=en; path=/; max-age=31536000; samesite=lax'
        sessionStorage.removeItem('i18n-root')
      }, 1000)
    })
  },
})

function cookieExpires() {
  const date = new Date()
  date.setDate(date.getDate() + 365)
  return date
}
