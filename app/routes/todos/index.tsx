import { createRoute } from "honox/factory";
import { zValidator } from "@hono/zod-validator";
import z from "zod";

const TodoFormSchema = z.object({
  description: z.string().min(1),
});

export default createRoute(async (c) => {
  const cookies = c.req.raw.headers.get('Cookie') || ''
  const uid = cookies.split(';').map(s => s.trim()).find(s => s.startsWith('uid='))?.slice(4)
  if (!uid) return c.redirect('/login')

  const todo = await c.get("prisma").todo.findMany({
    where: { userId: uid },
    take: 1,
  });

  return c.render(
    <>
      <div class="bg-white md:shadow p-4">
        <div class="flex items-center mb-4 gap-2">
          <h1 class="flex-1 font-bold text-xl">Tracking {todo.length} {todo.length == 1 ? 'task' : 'tasks'}</h1>
          <a class="text-blue-600 hover:underline" href="/logout">Logout</a>
          <form method="POST" action={`/todos/clear_completed`}>
            <button class="text-blue-600 hover:underline" type="submit">Clear completed tasks</button>
          </form>
        </div>

        {todo.length == 0 ? <p class="text-gray-600">No tasks yet. Create one below.</p> : null}

        <ul>
          {todo.map((todo) => (
            <li>
              <form method="POST" action={`/todos/${todo.id}/toggle`}>
                <input
                  type="checkbox"
                  name="completed"
                  checked={todo.completed}
                  // @ts-ignore
                  onChange="this.form.submit()"
                />{" "}
                {todo.description}
              </form>
            </li>
          ))}
        </ul>
      </div>

      <div class="rounded bg-white shadow">
        <form class="flex-1 flex space-y-4" method="post">
          <input
            type="text"
            name="description"
            class="p-4 w-full"
            placeholder="📝 Write a new task. Press enter/return to submit"
          />
        </form>
      </div>
    </>,
  );
});

export const POST = createRoute(
  zValidator("form", TodoFormSchema),
  async (c) => {
    const data = c.req.valid("form");
    const cookies = c.req.raw.headers.get('Cookie') || ''
    const uid = cookies.split(';').map(s => s.trim()).find(s => s.startsWith('uid='))?.slice(4)
    if (!uid) return c.redirect('/login')

    // Enforce one todo per user using upsert
    await c.get("prisma").todo.upsert({
      where: { userId: uid },
      update: { description: data.description },
      create: { description: data.description, userId: uid },
    });

    return c.redirect("/todos");
  },
);


