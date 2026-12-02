export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'TTV Maastricht',
      meta: [{ name: 'description', content: 'TTV Maastricht — tafeltennis voor iedereen / table tennis for everyone' }]
    }
  },
  nitro: {
    prerender: {
      routes: [
        '/', '/inschrijven', '/privacy', '/training', '/over-de-club', '/bestuur', '/proefspelen', '/nieuws/open-dag-jeugd-2026', '/nieuws/nieuwjaarstoernooi-2027',
        '/nieuws/zaalrenovatie-2026', '/nieuws/folder-ttv-maastricht', '/nieuws/ttv-maastricht-in-de-limburger',
        '/en', '/en/register', '/en/privacy', '/en/training', '/en/about', '/en/board', '/en/try-it', '/en/news/youth-open-day-2026', '/en/news/new-year-tournament-2027',
        '/en/news/hall-renovation-2026', '/en/news/ttv-maastricht-brochure', '/en/news/ttv-maastricht-in-de-limburger'
      ]
    }
  }
})
