// POST /api/messages : enregistre un message du formulaire de contact
import { contactSchema } from '../../shared/schemas/contact'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = contactSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      message: 'Données invalides',
      data: { errors: parsed.error.flatten().fieldErrors },
    })
  }

  const { website, ...data } = parsed.data
  // Robot détecté (champ piège rempli) : on fait semblant que tout va bien, sans rien enregistrer
  if (website) return { ok: true }

  const saved = await usePrisma().contactMessage.create({ data, select: { id: true, createdAt: true } })
  setResponseStatus(event, 201)
  return { ok: true, id: saved.id }
})
