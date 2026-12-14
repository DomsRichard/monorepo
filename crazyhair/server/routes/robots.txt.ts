// robots.txt : en PRD, Google peut tout parcourir sauf l'admin et l'API, et trouve le plan du site.
// Ailleurs (QA, local), le site est caché de Google (voir aussi server/middleware/noindex.ts).
export default defineEventHandler((event) => {
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  if (useRuntimeConfig(event).public.appEnv !== 'prd') {
    // Exploration autorisée pour que Google voie l'en-tête « noindex » et n'indexe rien
    return 'User-agent: *\nAllow: /\n'
  }
  const origin = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true }).origin
  return `User-agent: *\nDisallow: /admin\nDisallow: /fr/admin\nDisallow: /api/\nAllow: /api/photos/\n\nSitemap: ${origin}/sitemap.xml\n`
})
