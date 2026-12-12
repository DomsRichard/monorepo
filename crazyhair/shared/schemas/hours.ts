// Règles des horaires, partagées par l'admin (navigateur) et l'API (serveur)
import { z } from 'zod'

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).nullable()
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/)

export type Ranges = { open1: string | null; close1: string | null; open2: string | null; close2: string | null }

// Valide : tout vide (fermé), ou une plage, ou deux plages qui se suivent (« HH:MM » se compare comme du texte)
export function validRanges(r: Ranges): boolean {
  const { open1, close1, open2, close2 } = r
  if (!open1 && !close1 && !open2 && !close2) return true
  if (!open1 || !close1 || open1 >= close1) return false
  if (!open2 && !close2) return true
  return !!open2 && !!close2 && open2 >= close1 && open2 < close2
}

const rangesShape = { open1: time, close1: time, open2: time, close2: time }

export const weeklySchema = z.object({
  days: z
    .array(z.object({ weekday: z.number().int().min(1).max(7), ...rangesShape }).refine(validRanges))
    .length(7),
})

export const exceptionSchema = z
  .object({ startDate: date, endDate: date, label: z.string().trim().max(60).default(''), ...rangesShape })
  .refine(validRanges)
  .refine((e) => e.startDate <= e.endDate)

export type WeeklyInput = z.infer<typeof weeklySchema>
export type ExceptionInput = z.infer<typeof exceptionSchema>
