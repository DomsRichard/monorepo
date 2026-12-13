export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id)) throw createError({ status: 400, message: 'Invalid input' })

  const prisma = usePrisma()
  const photo = await prisma.servicePhoto.findUnique({ where: { id }, select: { service: true } })
  if (!photo) throw createError({ status: 404, message: 'Not found' })
  await prisma.servicePhoto.delete({ where: { id } })
  await ensureCover(photo.service) // si c'était la couverture, la suivante prend sa place
  return { ok: true }
})
