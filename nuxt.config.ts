export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/google-fonts', '@vueuse/nuxt'],
  googleFonts: {
    families: { 'Geist': [400, 500, 600], 'Geist Mono': [400, 500] },
    display: 'swap',
  },
  css: ['~/assets/css/main.css'],
  nitro: { preset: 'vercel' },
  routeRules: {
    '/bangalore': { redirect: '/' },
    '/walks': { redirect: '/' },
    '/how-i-work': { redirect: '/automations' },
    '/stack': { redirect: '/automations' },
  },
  runtimeConfig: {
    spotifyClientId: process.env.SPOTIFY_CLIENT_ID,
    spotifyClientSecret: process.env.SPOTIFY_CLIENT_SECRET,
    spotifyRefreshToken: process.env.SPOTIFY_REFRESH_TOKEN,
    letterboxdUsername: process.env.LETTERBOXD_USERNAME,
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Darshan Ruparel · growth',
      meta: [
        { name: 'description', content: 'Darshan Ruparel. Growth at Pazy, Bangalore. I build the machines that bring deals in. Also: cooking, films and long walks.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { property: 'og:title', content: 'Darshan Ruparel · growth' },
        { property: 'og:description', content: 'Growth at Pazy. I build the machines that bring deals in.' },
        { property: 'og:image', content: '/og.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@darshanfin' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      script: [{
        // Set the theme before paint so there is no light flash in dark mode.
        innerHTML: "try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t)}catch(e){}",
      }],
    },
  },
})
