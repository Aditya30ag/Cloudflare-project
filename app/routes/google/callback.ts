import { createRoute } from 'honox/factory'
import { verifyCode } from '@/lib/google'

export default createRoute(async (c) => {
  const code = c.req.query('code')
  if (!code) return c.text('Missing code', 400)

  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI } = (c.env as any) || {}
  const user = await verifyCode(
    { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI },
    code,
  )

  const prisma = (c as any).get('prisma')
  await prisma.user.upsert({
    where: { id: user.id },
    update: {
      email: user.email,
      name: user.name ?? null,
      picture: user.picture ?? null,
    },
    create: {
      id: user.id,
      email: user.email,
      name: user.name ?? null,
      picture: user.picture ?? null,
    },
  })
  c.header('Set-Cookie', `auth=1; Path=/; HttpOnly; SameSite=Lax`)
  c.header('Set-Cookie', `uid=${encodeURIComponent(user.id)}; Path=/; HttpOnly; SameSite=Lax`, { append: true } as any)
  return c.redirect('/todos')
})


