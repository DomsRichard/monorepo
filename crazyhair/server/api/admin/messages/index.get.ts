// Liste des messages du formulaire de contact, les plus récents d'abord
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  return usePrisma().contactMessage.findMany({
    orderBy: { createdAt: 'desc' },
    take: 500,
  })
})
