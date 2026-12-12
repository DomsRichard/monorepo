// POST /api/messages : enregistre un message du formulaire de contact, puis prévient par e-mail
import { z } from 'zod'
import { contactSchema } from '../../shared/schemas/contact'

const LANGUAGES: Record<string, string> = { de: 'Deutsch', fr: 'Français' }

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

  // 1. Enregistrement en base : c'est ce qui compte, le message n'est jamais perdu
  const saved = await usePrisma().contactMessage.create({ data, select: { id: true, createdAt: true } })

  // 2. Notification par e-mail. Si elle échoue, le visiteur a quand même sa confirmation
  //    (le message est en base) ; l'erreur est seulement notée dans les logs.
  const locale = z.enum(['de', 'fr']).safeParse(body?.locale).data
  try {
    await notifyNewMessage({ ...data, id: saved.id, createdAt: saved.createdAt, locale })
  } catch (error) {
    console.error(`[mail] échec de la notification du message #${saved.id} :`, error)
  }

  setResponseStatus(event, 201)
  return { ok: true, id: saved.id }
})

async function notifyNewMessage(m: {
  id: number
  name: string
  contact: string
  message: string
  createdAt: Date
  locale?: 'de' | 'fr'
}) {
  const when = m.createdAt.toLocaleString('de-CH', { timeZone: 'Europe/Zurich' })
  const language = (m.locale && LANGUAGES[m.locale]) || '–'
  const env = useRuntimeConfig().public.appEnv
  const prefix = env === 'prd' ? '' : `[${env.toUpperCase()}] `
  // Pas de retour à la ligne dans l'objet (protection contre l'injection d'en-têtes)
  const safeName = m.name.replace(/[\r\n]+/g, ' ')
  // Si le visiteur a laissé un e-mail, "Répondre" lui écrit directement
  const replyTo = z.email().safeParse(m.contact).success ? m.contact : undefined

  const text = [
    `Neue Nachricht / Nouveau message #${m.id}`,
    '',
    `Name / Nom : ${m.name}`,
    `Kontakt / Contact : ${m.contact}`,
    `Sprache / Langue : ${language}`,
    `Erhalten / Reçu : ${when}`,
    '',
    m.message,
  ].join('\n')

  const row = (label: string, value: string) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#6b7280;white-space:nowrap">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(value)}</strong></td></tr>`

  const html = `
    <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#4a1d36;max-width:560px">
      <h2 style="color:#db2777;margin:0 0 12px">✂️ Neue Nachricht / Nouveau message #${m.id}</h2>
      <table style="border-collapse:collapse;font-size:15px">
        ${row('Name / Nom', m.name)}
        ${row('Kontakt / Contact', m.contact)}
        ${row('Sprache / Langue', language)}
        ${row('Erhalten / Reçu', when)}
      </table>
      <div style="margin-top:16px;padding:14px 16px;background:#fdf2f8;border-radius:12px;white-space:pre-wrap;font-size:15px">${escapeHtml(m.message)}</div>
      <p style="margin-top:16px;color:#9ca3af;font-size:12px">CrazyHair · ${escapeHtml(env)}</p>
    </div>`

  await sendMail({ subject: `${prefix}✂️ CrazyHair – ${safeName}`, text, html, replyTo })
}
