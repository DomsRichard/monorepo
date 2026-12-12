import { weeklySchema } from '~~/shared/schemas/hours'

// Enregistre les horaires habituels des 7 jours en une fois
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const parsed = weeklySchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ status: 400, message: 'Invalid input' })

  const prisma = usePrisma()
  await prisma.$transaction(
    parsed.data.days.map(({ weekday, ...r }) =>
      prisma.openingHours.upsert({ where: { weekday }, create: { weekday, ...r }, update: r }),
    ),
  )
  return { ok: true }
})
