import { SERVICES } from '~~/shared/services'

// Photos de chaque prestation pour le site public (les images elles-mêmes sont servies par /api/photos/:id)
export default defineEventHandler(async () => {
  const empty = Object.fromEntries(SERVICES.map((s) => [s, [] as Photo[]])) as Record<string, Photo[]>
  if (!process.env.DATABASE_URL) return empty

  const photos = await usePrisma().servicePhoto.findMany({ select: photoMeta, orderBy: [{ position: 'asc' }, { id: 'asc' }] })
  for (const p of photos) empty[p.service]?.push(p)
  // La couverture en premier dans le diaporama
  for (const list of Object.values(empty)) list.sort((a, b) => Number(b.isCover) - Number(a.isCover))
  return empty
})

type Photo = { id: number; service: string; kind: string; caption: string; position: number; isCover: boolean; width: number; height: number }
