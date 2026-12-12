// Outils de dates pour les horaires. Tout est calculé à l'heure de Zurich,
// et les dates circulent en texte « AAAA-MM-JJ » (pas de surprise de fuseau horaire).
import type { Ranges } from '~~/shared/schemas/hours'

export function zurichNow() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00'
  return { date: `${get('year')}-${get('month')}-${get('day')}`, time: `${get('hour')}:${get('minute')}` }
}

export const toDbDate = (s: string) => new Date(`${s}T00:00:00Z`)
export const fromDbDate = (d: Date) => d.toISOString().slice(0, 10)

export function addDays(s: string, n: number) {
  const d = toDbDate(s)
  d.setUTCDate(d.getUTCDate() + n)
  return fromDbDate(d)
}

// 1 = lundi … 7 = dimanche
export function isoWeekday(s: string) {
  const w = toDbDate(s).getUTCDay()
  return w === 0 ? 7 : w
}

export function rangesOf(r: Ranges) {
  const out: { open: string; close: string }[] = []
  if (r.open1 && r.close1) out.push({ open: r.open1, close: r.close1 })
  if (r.open2 && r.close2) out.push({ open: r.open2, close: r.close2 })
  return out
}

export const pickRanges = (r: Ranges): Ranges => ({ open1: r.open1, close1: r.close1, open2: r.open2, close2: r.close2 })
