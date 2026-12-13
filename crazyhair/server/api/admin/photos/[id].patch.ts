import { z } from 'zod'
import { PHOTO_KINDS } from '~~/shared/services'

const bodySchema = z.object({
  caption: z.string().trim().max(120).optional(),
  kind: z.enum(PHOTO_KINDS).optional(),
  cover: z.literal(true).optional(), // devenir la photo de couverture
  move: z.enum(['up', 'down']).optional(), // monter / descendre dans l'ordre
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = Number(getRouterParam(event, 'id'))
  const parsed = bodySchema.safeParse(await readBody(event))
  if (!Number.isInteger(id) || !parsed.success) throw createError({ status: 400, message: 'Invalid input' })
  const { caption, kind, cover, move } = parsed.data

  const prisma = usePrisma()
  const photo = await prisma.servicePhoto.findUnique({ where: { id }, select: { id: true, service: true, position: true } })
  if (!photo) throw createError({ status: 404, message: 'Not found' })

  if (caption !== undefined || kind !== undefined) {
    await prisma.servicePhoto.update({ where: { id }, data: { caption, kind } })
  }
  if (cover) {
    await prisma.$transaction([
      prisma.servicePhoto.updateMany({ where: { service: photo.service }, data: { isCover: false } }),
      prisma.servicePhoto.update({ where: { id }, data: { isCover: true } }),
    ])
  }
  if (move) {
    // Échange de place avec la voisine du dessus / du dessous
    const neighbour = await prisma.servicePhoto.findFirst({
      where: { service: photo.service, position: move === 'up' ? { lt: photo.position } : { gt: photo.position } },
      orderBy: { position: move === 'up' ? 'desc' : 'asc' },
      select: { id: true, position: true },
    })
    if (neighbour) {
      await prisma.$transaction([
        prisma.servicePhoto.update({ where: { id: photo.id }, data: { position: neighbour.position } }),
        prisma.servicePhoto.update({ where: { id: neighbour.id }, data: { position: photo.position } }),
      ])
    }
  }
  return { ok: true }
})
