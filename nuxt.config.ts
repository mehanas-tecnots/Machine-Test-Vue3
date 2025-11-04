// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "/assets/css/tailwind.css";

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: ["@/assets/css/tailwind.css"],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  modules: ["@nuxtjs/color-mode"],
  runtimeConfig: {
    public: {
      colorMode: {
        preference: "system",
        fallback: "light",
        classSuffix: "",
      },
    },
  },
  build: {},
  nitro: {},
})
