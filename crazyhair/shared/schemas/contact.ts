// Règles du formulaire de contact, partagées entre la page (app/) et l'API (server/).
// Les messages d'erreur sont des clés de traduction (i18n/locales/*.json → "errors.*"),
// traduites dans la langue de la page par le formulaire.
import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'errors.nameMin').max(100, 'errors.nameMax'),
  contact: z
    .string()
    .trim()
    .min(5, 'errors.contactMin')
    .max(150, 'errors.contactMax')
    .refine((v) => z.email().safeParse(v).success || /^\+?[\d\s().-]{7,20}$/.test(v), 'errors.contactInvalid'),
  message: z.string().trim().min(10, 'errors.messageMin').max(2000, 'errors.messageMax'),
  // Champ piège invisible : un humain le laisse vide, un robot le remplit
  website: z.string().max(0).optional(),
})

export type ContactInput = z.infer<typeof contactSchema>
