// Sentry côté navigateur : signale les erreurs JavaScript des visiteurs (un bouton qui plante…).
// Désactivé tant que NUXT_PUBLIC_SENTRY_DSN est vide (en local par exemple).
import * as Sentry from '@sentry/nuxt'

const config = useRuntimeConfig().public

Sentry.init({
  dsn: config.sentry.dsn || undefined,
  enabled: !!config.sentry.dsn,
  environment: config.appEnv, // qa / prd : filtrable dans Sentry
  release: `crazyhair@${config.appVersion}`,

  // Vie privée (nLPD) : aucune donnée personnelle. Pas d'utilisateur ni d'IP, pas de cookies,
  // pas de contenu des formulaires, pas de paramètres d'URL ; seul le navigateur (user-agent) reste.
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: { allow: ['user-agent'] },
    httpBodies: [],
    urlQueryParams: false,
  },

  // Uniquement les erreurs : pas de mesure de performance ni d'enregistrement de session
  tracesSampleRate: 0,
  // …ni de « session » à chaque visite (Sentry compterait les visiteurs : ce serait du suivi)
  integrations: (defaults) => defaults.filter((i) => i.name !== 'BrowserSession'),

  // Bruit sans intérêt : extensions de navigateur et coupures réseau du visiteur
  ignoreErrors: ['ResizeObserver loop', 'Failed to fetch', 'Load failed', 'NetworkError'],
  denyUrls: [/^chrome-extension:\/\//, /^moz-extension:\/\//, /^safari-(web-)?extension:\/\//],
})
