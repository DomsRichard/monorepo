// Passage entre le format en base (heures ou null) et le formulaire de l'admin
import type { Ranges } from '~~/shared/schemas/hours'

export type EditRanges = {
  open: boolean // ouvert ce jour-là ?
  split: boolean // pause de midi (deux plages) ?
  open1: string
  close1: string
  open2: string
  close2: string
}

// Valeurs proposées quand un jour est encore fermé / vide
const DEFAULTS = { open1: '08:30', close1: '12:00', open2: '13:30', close2: '18:00' }

export function toEdit(r: Ranges | null, openByDefault = false): EditRanges {
  if (!r?.open1) return { open: openByDefault, split: true, ...DEFAULTS }
  return {
    open: true,
    split: !!r.open2,
    open1: r.open1,
    close1: r.close1 ?? DEFAULTS.close1,
    open2: r.open2 ?? DEFAULTS.open2,
    close2: r.close2 ?? DEFAULTS.close2,
  }
}

export function fromEdit(e: EditRanges): Ranges {
  if (!e.open) return { open1: null, close1: null, open2: null, close2: null }
  return {
    open1: e.open1 || null,
    close1: e.close1 || null,
    open2: e.split ? e.open2 || null : null,
    close2: e.split ? e.close2 || null : null,
  }
}
