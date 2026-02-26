export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      apiBase: process.env.API_BASE_URL
    }
  },

  imports: {
    dirs: [
      'composables/**'
    ]
  },

  components: [
    {
      path: '~/components',
      pathPrefix: false,
      ignore: ['shadcn/**'],
    },
  ],

  modules: [
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt',
    '@pinia/nuxt',
    '@nuxtjs/i18n'
  ],

  i18n: {
    locales: [
      { code: "en", language: "en", files: ["en.json"], name: "English", dir: "ltr" },
      { code: "uk", language: "uk", files: ["uk.json"], name: "Українська", dir: "ltr" },
    ],
    defaultLocale: "uk",
    strategy: "prefix",
    langDir: "locales",
    detectBrowserLanguage: false,
  },  

  shadcn: {
    prefix: '',
    componentDir: './components/shadcn'
  },

  tailwindcss: {
    cssPath: '~/assets/styles/tailwind.css',
  },

  typescript: {
    strict: true
  },

  css: [
    '~/assets/styles/main.scss'
  ],

  ssr: true
})
