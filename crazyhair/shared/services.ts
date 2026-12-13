// Les 4 prestations du salon (clés utilisées dans la base, les textes et les icônes)
export const SERVICES = ['cut', 'color', 'styling', 'care'] as const
export type ServiceKey = (typeof SERVICES)[number]

// Type de photo : réalisation de Franziska, ou photo d'illustration (ambiance)
export const PHOTO_KINDS = ['work', 'ambiance'] as const
export type PhotoKind = (typeof PHOTO_KINDS)[number]

export const isService = (v: unknown): v is ServiceKey => SERVICES.includes(v as ServiceKey)
export const isPhotoKind = (v: unknown): v is PhotoKind => PHOTO_KINDS.includes(v as PhotoKind)

// Limites d'envoi (les images sont déjà réduites dans le navigateur)
export const PHOTO_LIMITS = { maxPerService: 40, maxBytes: 3 * 1024 * 1024, maxThumbBytes: 600 * 1024 }
