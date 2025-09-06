import { createRoute } from "honox/factory";

export default createRoute(async (c) => {
  return c.render(
    <div class="bg-white md:shadow p-8 text-center space-y-4">
      <h1 class="text-3xl font-bold">Welcome to Tasks</h1>
      <p class="text-gray-700">A minimal todo list powered by Cloudflare D1, Prisma and Honox.</p>
      <a
        href="/get-started"
        class="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
      >
        Get started
      </a>
      <div class="pt-2">
        <a class="text-blue-600 hover:underline" href="/login">Login</a>
        <span class="text-gray-400 mx-2">·</span>
        <a class="text-blue-600 hover:underline" href="/logout">Logout</a>
      </div>
    </div>,
  );
});
