// Horaires publics : la semaine en cours (lundi → dimanche, exceptions comprises),
// l'état « ouvert / fermé » maintenant, et les prochaines exceptions (90 jours).
export default defineEventHandler(async () => {
  const prisma = usePrisma()
  const { date: today, time } = zurichNow()
  const monday = addDays(today, 1 - isoWeekday(today))
  const sunday = addDays(monday, 6)

  const [weekly, exceptions] = await Promise.all([
    prisma.openingHours.findMany(),
    prisma.openingException.findMany({
      where: { endDate: { gte: toDbDate(monday) }, startDate: { lte: toDbDate(addDays(today, 90)) } },
      orderBy: { startDate: 'asc' },
    }),
  ])

  // Rien encore saisi dans l'admin : le site affiche « bientôt ici »
  if (!weekly.length) return { configured: false, days: [], now: null, upcoming: [] }

  const byDay = new Map(weekly.map((w) => [w.weekday, w]))
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(monday, i)
    const ex = exceptions.find((e) => fromDbDate(e.startDate) <= date && date <= fromDbDate(e.endDate))
    const src = ex ?? byDay.get(i + 1)
    return {
      date,
      weekday: i + 1,
      ranges: src ? rangesOf(src) : [],
      exception: !!ex,
      label: ex?.label || null,
      today: date === today,
    }
  })

  const todayRanges = days.find((d) => d.today)?.ranges ?? []
  const current = todayRanges.find((r) => r.open <= time && time < r.close)
  const next = todayRanges.find((r) => time < r.open)

  // Prochaine ouverture (60 jours max), vacances et jours fériés compris : pour le bouton « Appeler »
  const rangesOn = (date: string) => {
    const ex = exceptions.find((e) => fromDbDate(e.startDate) <= date && date <= fromDbDate(e.endDate))
    const src = ex ?? byDay.get(isoWeekday(date))
    return src ? rangesOf(src) : []
  }
  let nextOpen: { date: string; time: string } | null = null
  for (let i = 0; i <= 60 && !current && !nextOpen; i++) {
    const date = addDays(today, i)
    const r = rangesOn(date).find((x) => i > 0 || time < x.open)
    if (r) nextOpen = { date, time: r.open }
  }
  // Fermé aujourd'hui à cause d'une exception (vacances, férié…) : son libellé, pour l'expliquer
  const todayException = exceptions.find((e) => fromDbDate(e.startDate) <= today && today <= fromDbDate(e.endDate))
  const closedLabel = !current && todayException && !rangesOf(todayException).length ? (todayException.label || null) : null

  const upcoming = exceptions
    .filter((e) => fromDbDate(e.startDate) > sunday)
    .slice(0, 3)
    .map((e) => ({
      startDate: fromDbDate(e.startDate),
      endDate: fromDbDate(e.endDate),
      label: e.label || null,
      ranges: rangesOf(e),
    }))

  return {
    configured: true,
    days,
    now: {
      open: !!current,
      until: current?.close ?? null,
      opensAt: current ? null : (next?.open ?? null),
      today,
      nextOpen,
      closedLabel,
    },
    upcoming,
  }
})
