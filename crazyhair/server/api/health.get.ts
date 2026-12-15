// GET /api/health : l'appli tourne-t-elle, et la base répond-elle ?
// Base injoignable → code HTTP 503 : UptimeRobot (moniteur HTTP simple) déclenche alors l'alerte.
export default defineEventHandler(async (event) => {
  const { appVersion, appCommit } = useRuntimeConfig().public
  const version = `${appVersion} (${appCommit.slice(0, 7)})`
  if (!process.env.DATABASE_URL) return { status: 'ok', database: 'not-configured', version }

  try {
    await usePrisma().$queryRaw`SELECT 1`
    return { status: 'ok', database: 'up', version }
  } catch (error) {
    console.error('[health] base injoignable :', error)
    setResponseStatus(event, 503)
    return { status: 'degraded', database: 'down', version }
  }
})
