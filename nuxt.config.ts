export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],

  // Static site generation for VPS deployment
  ssr: false,
  nitro: {
    preset: 'static',
  },

  // Sitemap generation
  modules: ['@nuxtjs/sitemap'],
  site: {
    url: 'https://millionlaugh.com', // Update this with your actual domain
    name: 'Million Laugh Entertainment',
  },
  sitemap: {
    // Generate sitemap.xml automatically during build
    sources: ['/api/__sitemap__/urls'],
    // Include these routes in sitemap
    routes: [
      '/',
      '/about',
      '/services',
      '/events',
      '/venues',
      '/gallery',
      '/contact',
      '/csr',
      '/work',
    ],
    // Sitemap options
    gzip: true,
    stylesheet: '/sitemap.xsl',
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Million Laugh Entertainment | Making moments memorable',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Corporate events, sports, product launches and brand activations in Sri Lanka, planned and produced end to end.',
        },
        { name: 'theme-color', content: '#0B2B25' },
        // Google Search Console verification - REPLACE WITH YOUR ACTUAL CODE
        {
          name: 'google-site-verification',
          content: 'google-site-verification=PrLJOF6zDIX565Xum2i_6vqeqjnoTvxJdPXJW4QPIAk',
        },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
        },
        { rel: 'icon', type: 'image/png', href: '/images/fav.png' },
        { rel: 'apple-touch-icon', href: '/images/fav.png' },
        // Sitemap reference for search engines
        { rel: 'sitemap', href: '/sitemap.xml' },
      ],
    },
  },
});
