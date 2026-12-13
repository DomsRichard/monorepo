// Réduit une photo dans le navigateur avant l'envoi :
// grande image max 1600 px + miniature max 640 px, en WebP (JPEG si le navigateur ne sait pas faire du WebP).
// Effets bonus : la photo est remise à l'endroit, et ses métadonnées (dont la position GPS) disparaissent.
export type ResizedPhoto = { image: Blob; thumb: Blob; width: number; height: number; type: string }

async function render(bitmap: ImageBitmap, max: number, type: string, quality: number) {
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height))
  const width = Math.round(bitmap.width * scale)
  const height = Math.round(bitmap.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas')
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(bitmap, 0, 0, width, height)
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality))
  return { blob, width, height }
}

export async function resizeImage(file: File): Promise<ResizedPhoto> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  try {
    let type = 'image/webp'
    let big = await render(bitmap, 1600, type, 0.82)
    if (!big.blob || big.blob.type !== type) {
      type = 'image/jpeg'
      big = await render(bitmap, 1600, type, 0.85)
    }
    const small = await render(bitmap, 640, type, 0.78)
    if (!big.blob || !small.blob) throw new Error('encode')
    return { image: big.blob, thumb: small.blob, width: big.width, height: big.height, type }
  } finally {
    bitmap.close()
  }
}
