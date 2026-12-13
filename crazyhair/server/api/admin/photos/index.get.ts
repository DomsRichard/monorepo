// Toutes les photos (sans les images) pour l'admin
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  return usePrisma().servicePhoto.findMany({ select: photoMeta, orderBy: [{ service: 'asc' }, { position: 'asc' }, { id: 'asc' }] })
})
