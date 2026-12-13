// Champs des photos sans les images elles-mêmes (pour les listes)
export const photoMeta = {
  id: true, service: true, kind: true, caption: true, position: true,
  isCover: true, width: true, height: true,
} as const

// Vérifie le type réel du fichier d'après ses premiers octets (on ne se fie pas au nom ni au type annoncé)
export function sniffImage(buf: Uint8Array): 'image/webp' | 'image/jpeg' | 'image/png' | null {
  if (buf.length > 12 && buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46
    && buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50) return 'image/webp'
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg'
  if (buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png'
  return null
}

// Garde une seule photo de couverture par prestation : la première si aucune n'est choisie
export async function ensureCover(service: string) {
  const prisma = usePrisma()
  const photos = await prisma.servicePhoto.findMany({ where: { service }, select: { id: true, isCover: true }, orderBy: { position: 'asc' } })
  if (photos.length && !photos.some((p) => p.isCover)) {
    await prisma.servicePhoto.update({ where: { id: photos[0]!.id }, data: { isCover: true } })
  }
}
