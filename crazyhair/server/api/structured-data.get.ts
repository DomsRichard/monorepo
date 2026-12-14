// Horaires au format schema.org pour Google (données structurées de la page d'accueil).
// Lus dans la base à chaque affichage : une modification dans l'admin est reprise tout de suite.
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

type Spec = Record<string, unknown>

export default defineEventHandler(async () => {
  const empty = { openingHoursSpecification: [] as Spec[], specialOpeningHoursSpecification: [] as Spec[] }
  if (!process.env.DATABASE_URL) return empty

  const prisma = usePrisma()
  const { date: today } = zurichNow()
  const [weekly, exceptions] = await Promise.all([
    prisma.openingHours.findMany({ orderBy: { weekday: 'asc' } }),
    prisma.openingException.findMany({
      where: { endDate: { gte: toDbDate(today) }, startDate: { lte: toDbDate(addDays(today, 90)) } },
      orderBy: { startDate: 'asc' },
    }),
  ])

  // Horaires de la semaine : les jours aux mêmes heures sont regroupés ; un jour absent = fermé
  const groups = new Map<string, string[]>()
  for (const day of weekly) {
    for (const r of rangesOf(day)) {
      const key = `${r.open}-${r.close}`
      groups.set(key, [...(groups.get(key) ?? []), `https://schema.org/${DAYS[day.weekday - 1]}`])
    }
  }
  const openingHoursSpecification = [...groups].map(([key, days]) => {
    const [opens, closes] = key.split('-')
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes }
  })

  // Exceptions (vacances, jours fériés…) des 90 prochains jours ; fermé = 00:00-00:00 (convention Google)
  const specialOpeningHoursSpecification = exceptions.flatMap((e) => {
    const period = { validFrom: fromDbDate(e.startDate), validThrough: fromDbDate(e.endDate) }
    const ranges = rangesOf(e)
    if (!ranges.length) return [{ '@type': 'OpeningHoursSpecification', ...period, opens: '00:00', closes: '00:00' }]
    return ranges.map((r) => ({ '@type': 'OpeningHoursSpecification', ...period, opens: r.open, closes: r.close }))
  })

  return { openingHoursSpecification, specialOpeningHoursSpecification }
})
