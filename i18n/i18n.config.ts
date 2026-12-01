export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'fr',
  fallbackLocale: 'fr',
  pluralRules: {
    fr: (choice: number) => (choice > 1 ? 1 : 0),
    en: (choice: number) => (choice === 1 ? 0 : 1),
  },
}))
