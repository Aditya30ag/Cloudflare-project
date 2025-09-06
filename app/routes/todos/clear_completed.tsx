import { createRoute } from "honox/factory";

export const POST = createRoute(async (c) => {
  const cookies = c.req.raw.headers.get('Cookie') || ''
  const uid = cookies.split(';').map(s => s.trim()).find(s => s.startsWith('uid='))?.slice(4)
  if (!uid) return c.redirect('/login')

  await c.get("prisma").todo.deleteMany({
    where: {
      completed: true,
      userId: uid,
    },
  });

  return c.redirect("/todos");
});
