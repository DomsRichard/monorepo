export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id)) throw createError({ status: 400, message: 'Invalid input' })

  const { count } = await usePrisma().openingException.deleteMany({ where: { id } })
  if (!count) throw createError({ status: 404, message: 'Not found' })
  return { ok: true }
})
