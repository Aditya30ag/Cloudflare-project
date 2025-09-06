import { createRoute } from "honox/factory";
import { zValidator } from "@hono/zod-validator";
import z from "zod";

const ToggleTodoRouteSchema = z.object({ id: z.string() })

export const POST = createRoute(zValidator("param", ToggleTodoRouteSchema), async (c) => {
  const { id: idParam } = c.req.valid("param")
  const id = Number(idParam);
  const cookies = c.req.raw.headers.get('Cookie') || ''
  const uid = cookies.split(';').map(s => s.trim()).find(s => s.startsWith('uid='))?.slice(4)
  if (!uid) return c.redirect('/login')

  const todo = await c.get("prisma").todo.findFirst({
    where: {
      id,
      userId: uid,
    },
  });

  if (!todo) {
    return c.text("Todo not found", 404)
  }

  await c.get("prisma").todo.update({
    where: {
      // Use the unique constraint on userId when updating with compound condition
      // We can't do compound unique in this schema, so stick to id and guard with where above
      id,
    },
    data: {
      completed: !todo.completed,
    },
  });

  return c.redirect("/todos");
});
