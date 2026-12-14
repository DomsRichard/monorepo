// Plan du site pour Google : la page d'accueil dans les deux langues (la confidentialité est en noindex,
// l'admin est privé). Les adresses sont construites à partir du domaine visité.
export default defineEventHandler((event) => {
  const origin = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true }).origin
  const de = `${origin}/`
  const fr = `${origin}/fr`
  const alternates = [
    `<xhtml:link rel="alternate" hreflang="de-CH" href="${de}"/>`,
    `<xhtml:link rel="alternate" hreflang="fr-CH" href="${fr}"/>`,
    `<xhtml:link rel="alternate" hreflang="x-default" href="${de}"/>`,
  ].join('')
  const url = (loc: string) => `<url><loc>${loc}</loc>${alternates}<changefreq>weekly</changefreq></url>`

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${url(de)}
${url(fr)}
</urlset>
`
})
