import manifest from '../assets/seed-photos/manifest.json'

// Import unique des photos de départ (Unsplash) dans la base, au premier démarrage.
// Le marqueur app_flag garantit qu'il ne se fait qu'une fois : si Franziska supprime ces photos, elles ne reviennent pas.
const FLAG = 'seed_photos_v1'

export default defineNitroPlugin(() => {
  if (!process.env.DATABASE_URL) return
  seedPhotos().catch((error) => console.error('[seed-photos] échec, nouvel essai au prochain démarrage :', error))
})

async function seedPhotos() {
  // Import à la demande : le client Prisma ne doit pas être chargé dans le bundle principal au démarrage
  const { usePrisma } = await import('../utils/prisma')
  const storage = useStorage('assets:server')
  // Tout dans une transaction : en cas d'échec, ni photos ni marqueur (on réessaiera au prochain démarrage)
  const imported = await usePrisma().$transaction(async (tx) => {
    const { count } = await tx.appFlag.createMany({ data: [{ key: FLAG }], skipDuplicates: true })
    if (!count) return 0 // déjà fait

    const positions: Record<string, number> = {}
    for (const photo of manifest) {
      const data = await storage.getItemRaw<Buffer>(`seed-photos/${photo.file}.webp`)
      const thumb = await storage.getItemRaw<Buffer>(`seed-photos/${photo.file}.thumb.webp`)
      if (!data || !thumb) throw new Error(`fichier manquant : ${photo.file}`)
      positions[photo.service] = (positions[photo.service] ?? 0) + 1
      await tx.servicePhoto.create({
        data: {
          service: photo.service,
          kind: 'ambiance',
          position: positions[photo.service]!,
          isCover: photo.cover,
          mime: photo.mime,
          width: photo.width,
          height: photo.height,
          data: new Uint8Array(data),
          thumb: new Uint8Array(thumb),
        },
      })
    }
    return manifest.length
  }, { timeout: 120_000 })
  if (imported) console.info(`[seed-photos] ${imported} photos de départ importées`)
}
