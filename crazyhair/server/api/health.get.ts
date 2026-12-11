// GET /api/health : l'appli tourne-t-elle, et la base répond-elle ?
export default defineEventHandler(async () => {
  const version = useRuntimeConfig().public.appVersion
  if (!process.env.DATABASE_URL) return { status: 'ok', database: 'not-configured', version }

  try {
    await usePrisma().$queryRaw`SELECT 1`
    return { status: 'ok', database: 'up', version }
  } catch (error) {
    console.error('[health] base injoignable :', error)
    return { status: 'degraded', database: 'down', version }
  }
})
