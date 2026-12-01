// https://nuxt.com/docs/api/configuration/nuxt-config
import { projects } from './app/data/projects'

const projectRoutes = projects.map(project => `/projets/${project.slug}`)

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  experimental: {
    viewTransition: true,
  },
  css: [
    '@fontsource-variable/inter/opsz.css',
    '@fontsource-variable/newsreader/opsz.css',
    '@fontsource-variable/newsreader/opsz-italic.css',
    '~/assets/css/main.css',
  ],
  modules: ['@nuxtjs/tailwindcss', '@vercel/analytics', '@nuxtjs/i18n'],
  i18n: {
    locales: [
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.ts' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.ts' },
    ],
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    customRoutes: 'config',
    pages: {
      projets: {
        fr: '/projets',
        en: '/projects',
      },
      'projets-slug': {
        fr: '/projets/[slug]',
        en: '/projects/[slug]',
      },
      'a-propos': {
        fr: '/a-propos',
        en: '/about',
      },
      contact: {
        fr: '/contact',
        en: '/contact',
      },
    },
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_locale',
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'fr',
    },
    // Localized paths already include app.baseURL (`/Portfolio/`).
    baseUrl: 'https://atogbevi.github.io',
  },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  ssr: true,
  app: {
    baseURL: '/Portfolio/',
    head: {
      htmlAttrs: { lang: 'fr' },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/Portfolio/favicon.ico' },
      ],
    },
  },
  nitro: {
    prerender: {
      routes: [
        '/',
        '/contact',
        '/projets',
        '/a-propos',
        ...projectRoutes,
        '/en',
        '/en/contact',
        '/en/projects',
        '/en/about',
        ...projects.map(project => `/en/projects/${project.slug}`),
      ],
    },
  },
})