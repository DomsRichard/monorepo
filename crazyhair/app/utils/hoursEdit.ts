// Passage entre le format en base (1 ou 2 plages, heures ou null) et le formulaire de l'admin,
// qui raisonne en « matin » et « après-midi », chacun avec sa case « fermé ».
import type { Ranges } from '~~/shared/schemas/hours'

export type EditRanges = {
  open: boolean // false = fermé toute la journée
  am: boolean // matin ouvert ?
  pm: boolean // après-midi ouvert ?
  open1: string // matin
  close1: string
  open2: string // après-midi
  close2: string
}

// Valeurs proposées quand un jour est encore vide
const DEFAULTS = { open1: '08:30', close1: '12:00', open2: '13:30', close2: '18:00' }

export function toEdit(r: Ranges | null, openByDefault = false): EditRanges {
  if (!r?.open1 || !r.close1) return { open: openByDefault, am: true, pm: true, ...DEFAULTS }
  // Deux plages : matin + après-midi
  if (r.open2 && r.close2) {
    return { open: true, am: true, pm: true, open1: r.open1, close1: r.close1, open2: r.open2, close2: r.close2 }
  }
  // Une seule plage qui commence l'après-midi : matin fermé
  if (r.open1 >= '12:00') {
    return { open: true, am: false, pm: true, ...DEFAULTS, open2: r.open1, close2: r.close1 }
  }
  // Une seule plage le matin (ou journée continue) : après-midi fermé
  return { open: true, am: true, pm: false, ...DEFAULTS, open1: r.open1, close1: r.close1 }
}

export function fromEdit(e: EditRanges): Ranges {
  const ranges: [string, string][] = []
  if (e.open && e.am) ranges.push([e.open1, e.close1])
  if (e.open && e.pm) ranges.push([e.open2, e.close2])
  return {
    open1: ranges[0]?.[0] ?? null,
    close1: ranges[0]?.[1] ?? null,
    open2: ranges[1]?.[0] ?? null,
    close2: ranges[1]?.[1] ?? null,
  }
}
