// Sert une image : /api/photos/12 (grande) ou /api/photos/12?size=thumb (miniature).
// L'id change à chaque nouvelle photo : le navigateur peut la garder en cache très longtemps.
export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id)) throw createError({ status: 400, message: 'Invalid id' })
  const thumb = getQuery(event).size === 'thumb'

  const photo = await usePrisma().servicePhoto.findUnique({
    where: { id },
    select: { mime: true, data: !thumb, thumb },
  })
  const bytes = thumb ? photo?.thumb : photo?.data
  if (!photo || !bytes) throw createError({ status: 404, message: 'Not found' })

  setResponseHeaders(event, {
    'Content-Type': photo.mime,
    'Cache-Control': 'public, max-age=31536000, immutable',
    'X-Content-Type-Options': 'nosniff',
  })
  return Buffer.from(bytes)
})
