// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],

  // Nuxt 4 strukturasi (app/ papkasi) uchun:
  future: {
    compatibilityVersion: 4,
  }
})