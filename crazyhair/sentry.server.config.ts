// Sentry côté serveur : signale les erreurs 500 de l'API et du rendu des pages.
// Chargé avant useRuntimeConfig() : on lit donc directement les variables d'environnement.
// Désactivé tant que NUXT_PUBLIC_SENTRY_DSN est vide (en local par exemple).
import * as Sentry from '@sentry/nuxt'
import pkg from './package.json'

const dsn = process.env.NUXT_PUBLIC_SENTRY_DSN

Sentry.init({
  dsn: dsn || undefined,
  enabled: !!dsn,
  environment: process.env.NUXT_PUBLIC_APP_ENV || 'local',
  release: `crazyhair@${pkg.version}`,

  // Vie privée (nLPD) : aucune donnée personnelle (voir sentry.client.config.ts).
  // httpBodies: [] est essentiel ici : le formulaire de contact contient noms, e-mails et téléphones.
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: { allow: ['user-agent'] },
    httpBodies: [],
    urlQueryParams: false,
  },

  tracesSampleRate: 0,
})
