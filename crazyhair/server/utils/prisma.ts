// Client Prisma unique pour toute l'API (auto-importé dans server/ par Nuxt)
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client'

let client: PrismaClient | undefined

export function usePrisma(): PrismaClient {
  if (!client) {
    const connectionString = process.env.DATABASE_URL
    if (!connectionString) {
      throw createError({ statusCode: 503, message: 'Base de données non configurée (DATABASE_URL manquante)' })
    }
    client = new PrismaClient({ adapter: new PrismaPg({ connectionString }) })
  }
  return client
}
