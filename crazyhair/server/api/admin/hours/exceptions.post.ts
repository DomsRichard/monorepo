import { exceptionSchema } from '~~/shared/schemas/hours'

// Ajoute une exception (fermeture ou horaires spéciaux) pour une date ou une période
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const parsed = exceptionSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ status: 400, message: 'Invalid input' })
  const { startDate, endDate, ...rest } = parsed.data

  const prisma = usePrisma()
  // Pas de chevauchement : sinon on ne saurait pas laquelle appliquer
  const overlap = await prisma.openingException.findFirst({
    where: { startDate: { lte: toDbDate(endDate) }, endDate: { gte: toDbDate(startDate) } },
  })
  if (overlap) throw createError({ status: 409, message: 'Overlap' })

  const created = await prisma.openingException.create({
    data: { startDate: toDbDate(startDate), endDate: toDbDate(endDate), ...rest },
  })
  setResponseStatus(event, 201)
  return { ok: true, id: created.id }
})
