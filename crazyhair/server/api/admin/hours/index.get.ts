// Horaires pour l'admin : les 7 jours habituels + les exceptions en cours ou à venir
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const prisma = usePrisma()
  const { date: today } = zurichNow()

  const [weekly, exceptions] = await Promise.all([
    prisma.openingHours.findMany(),
    prisma.openingException.findMany({ where: { endDate: { gte: toDbDate(today) } }, orderBy: { startDate: 'asc' } }),
  ])
  const byDay = new Map(weekly.map((w) => [w.weekday, w]))
  const empty = { open1: null, close1: null, open2: null, close2: null }

  return {
    today,
    configured: weekly.length > 0,
    weekly: Array.from({ length: 7 }, (_, i) => {
      const row = byDay.get(i + 1)
      return { weekday: i + 1, ...(row ? pickRanges(row) : empty) }
    }),
    exceptions: exceptions.map((e) => ({
      id: e.id,
      startDate: fromDbDate(e.startDate),
      endDate: fromDbDate(e.endDate),
      label: e.label,
      ...pickRanges(e),
    })),
  }
})
