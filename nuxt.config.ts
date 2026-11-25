// https://nuxt.com/docs/api/configuration/nuxt-config
import { projects } from './app/data/projects'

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
  modules: ['@nuxtjs/tailwindcss', '@vercel/analytics'],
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
      routes: ['/', '/contact', '/projets', '/a-propos', ...projects.map(project => `/projets/${project.slug}`)],
    },
  },
})