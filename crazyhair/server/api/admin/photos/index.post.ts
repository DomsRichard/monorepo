import { isService, isPhotoKind, PHOTO_LIMITS } from '~~/shared/services'

// Ajoute une photo (envoi multipart : service, kind, caption, width, height, image, thumb)
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const parts = await readMultipartFormData(event)
  if (!parts) throw createError({ status: 400, message: 'No data' })
  const field = (name: string) => parts.find((p) => p.name === name && !p.filename)?.data.toString('utf8') ?? ''
  const file = (name: string) => parts.find((p) => p.name === name && p.filename)?.data

  const service = field('service')
  const kind = field('kind') || 'work'
  const caption = field('caption').trim().slice(0, 120)
  const width = Number(field('width'))
  const height = Number(field('height'))
  const image = file('image')
  const thumb = file('thumb')

  if (!isService(service) || !isPhotoKind(kind) || !image || !thumb
    || !Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width > 4000 || height > 4000) {
    throw createError({ status: 400, message: 'Invalid input' })
  }
  if (image.length > PHOTO_LIMITS.maxBytes || thumb.length > PHOTO_LIMITS.maxThumbBytes) {
    throw createError({ status: 413, message: 'Image too large' })
  }
  const mime = sniffImage(image)
  if (!mime || !sniffImage(thumb)) throw createError({ status: 415, message: 'Unsupported image' })

  const prisma = usePrisma()
  const count = await prisma.servicePhoto.count({ where: { service } })
  if (count >= PHOTO_LIMITS.maxPerService) throw createError({ status: 409, message: 'Too many photos' })
  const last = await prisma.servicePhoto.findFirst({ where: { service }, orderBy: { position: 'desc' }, select: { position: true } })

  const created = await prisma.servicePhoto.create({
    data: {
      service, kind, caption, mime, width, height,
      position: (last?.position ?? 0) + 1,
      isCover: count === 0, // la première photo devient la couverture
      data: new Uint8Array(image),
      thumb: new Uint8Array(thumb),
    },
    select: photoMeta,
  })
  setResponseStatus(event, 201)
  return created
})
