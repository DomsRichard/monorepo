// Configuration de Prisma 7 (CLI : migrate, generate, studio)
import 'dotenv/config'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // En local : fichier .env. Sur Coolify : variable d'environnement de l'appli.
    url: process.env.DATABASE_URL ?? '',
  },
})
