import { z } from 'zod'

const bodySchema = z.object({ handled: z.boolean() })

// Marquer un message comme traité (ou le remettre « à traiter »)
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = Number(getRouterParam(event, 'id'))
  const parsed = bodySchema.safeParse(await readBody(event))
  if (!Number.isInteger(id) || !parsed.success) throw createError({ status: 400, message: 'Invalid input' })

  const { count } = await usePrisma().contactMessage.updateMany({
    where: { id },
    data: { handledAt: parsed.data.handled ? new Date() : null },
  })
  if (!count) throw createError({ status: 404, message: 'Not found' })
  return { ok: true }
})
