// Hors PRD (QA, local) : demande aux moteurs de recherche de ne rien indexer,
// pour que la QA n'apparaisse jamais dans Google à la place du vrai site.
export default defineEventHandler((event) => {
  if (useRuntimeConfig(event).public.appEnv !== 'prd') {
    setResponseHeader(event, 'X-Robots-Tag', 'noindex, nofollow')
  }
})
