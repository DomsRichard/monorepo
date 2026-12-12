import { z } from 'zod'

const loginSchema = z.object({
  username: z.string().trim().min(1).max(50),
  password: z.string().min(1).max(200),
})

export default defineEventHandler(async (event) => {
  assertNotLocked(event)

  const parsed = loginSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ status: 400, message: 'Invalid input' })
  const { username, password } = parsed.data

  const prisma = usePrisma()
  const admin = await prisma.adminUser.findUnique({ where: { username: username.toLowerCase() } })
  // On vérifie toujours un hash (même factice) pour que le temps de réponse ne trahisse rien
  const ok = await verifyAdminPassword(admin?.passwordHash ?? DUMMY_HASH, password)

  if (!admin || !ok) {
    recordLoginFailure(event)
    throw createError({ status: 401, message: 'Invalid credentials' })
  }

  clearLoginFailures(event)
  await prisma.adminUser.update({ where: { id: admin.id }, data: { lastLoginAt: new Date() } })
  await setUserSession(event, { user: { id: admin.id, username: admin.username } })
  return { ok: true }
})
