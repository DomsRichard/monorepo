// https://nuxt.com/docs/api/configuration/nuxt-config
import pkg from './package.json'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },

  // nuxt-auth-utils : session admin dans un cookie chiffré (clé : variable NUXT_APP_SECRET)
  modules: ['@nuxtjs/i18n', 'nuxt-auth-utils'],

  css: ['~/assets/css/main.css'],

  // Langues du site : textes dans i18n/locales/fr.json et de.json
  i18n: {
    defaultLocale: 'de', // salon en Suisse alémanique : allemand d'abord
    strategy: 'prefix_except_default', // allemand sur "/", français sur "/fr"
    customRoutes: 'meta', // chemins traduits par page (definePageMeta → i18n.paths)
    locales: [
      { code: 'de', language: 'de-CH', name: 'Deutsch', file: 'de.json' },
      { code: 'fr', language: 'fr-CH', name: 'Français', file: 'fr.json' },
    ],
    // Première visite : on suit la langue du navigateur, puis on retient le choix (cookie)
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'crazyhair_lang',
      redirectOn: 'root',
    },
  },

  // Titre, description et langue de la page : définis par langue (app.vue et pages/)
  app: {
    head: {
      link: [
        {
          rel: 'icon',
          href: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✂️</text></svg>",
        },
      ],
    },
  },

  // Valeurs lues au démarrage du conteneur (variables NUXT_PUBLIC_APP_ENV / NUXT_PUBLIC_APP_COMMIT)
  runtimeConfig: {
    // Session admin : reste connecté 12 h après la dernière connexion
    session: { maxAge: 60 * 60 * 12 },
    public: {
      appEnv: 'local',
      // Version lisible : champ "version" de package.json (1.0.0, 1.0.1…), figée au build
      appVersion: pkg.version,
      // Commit Git exact, fourni par le pipeline (variable NUXT_PUBLIC_APP_COMMIT, voir Dockerfile)
      appCommit: 'dev',
    },
  },
})
