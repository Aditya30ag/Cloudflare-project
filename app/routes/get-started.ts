import { createRoute } from 'honox/factory'

export default createRoute(async (c) => {
  const isAuthed = c.req.raw.headers.get('Cookie')?.includes('auth=1')
  return c.redirect(isAuthed ? '/todos' : '/login')
})


