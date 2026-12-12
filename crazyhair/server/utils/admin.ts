import type { H3Event } from 'h3'

// À appeler au début de chaque route /api/admin/* (sauf login) : 401 si pas connecté
export async function requireAdmin(event: H3Event) {
  const { user } = await requireUserSession(event)
  return user
}

// Anti force brute très simple : 5 essais ratés par IP sur 15 minutes.
// En mémoire : remis à zéro au redémarrage du conteneur, suffisant pour un petit site.
const WINDOW_MS = 15 * 60 * 1000
const MAX_FAILS = 5
const fails = new Map<string, { count: number; until: number }>()

function clientIp(event: H3Event) {
  return getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
}

export function assertNotLocked(event: H3Event) {
  const entry = fails.get(clientIp(event))
  if (entry && entry.count >= MAX_FAILS && entry.until > Date.now()) {
    throw createError({ status: 429, message: 'Too many attempts' })
  }
}

export function recordLoginFailure(event: H3Event) {
  const ip = clientIp(event)
  const now = Date.now()
  const entry = fails.get(ip)
  if (!entry || entry.until < now) fails.set(ip, { count: 1, until: now + WINDOW_MS })
  else entry.count++
}

export function clearLoginFailures(event: H3Event) {
  fails.delete(clientIp(event))
}
