// Noms des jours et dates dans la langue du site (sans clé de traduction : Intl s'en charge)
const intlLocale = (locale: string) => (locale === 'fr' ? 'fr-CH' : 'de-CH')

// 1 = lundi … 7 = dimanche (le 1er janvier 2024 était un lundi)
export function weekdayName(locale: string, weekday: number, style: 'long' | 'short' = 'long') {
  return new Intl.DateTimeFormat(intlLocale(locale), { weekday: style, timeZone: 'UTC' }).format(
    new Date(Date.UTC(2024, 0, weekday)),
  )
}

// « AAAA-MM-JJ » → « 24.12. » ; avec le jour de la semaine : « Mi., 24.12.2026 »
export function formatDay(locale: string, iso: string, withWeekday = false) {
  const opts: Intl.DateTimeFormatOptions = withWeekday
    ? { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }
    : { day: 'numeric', month: 'numeric', timeZone: 'UTC' }
  return new Intl.DateTimeFormat(intlLocale(locale), opts).format(new Date(`${iso}T00:00:00Z`))
}

// « 24.12. » ou « 24.12. – 3.1. »
export function formatPeriod(locale: string, start: string, end: string) {
  return start === end ? formatDay(locale, start) : `${formatDay(locale, start)} – ${formatDay(locale, end)}`
}

export function formatRanges(ranges: { open: string; close: string }[]) {
  return ranges.map((r) => `${r.open}–${r.close}`).join(', ')
}
