import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";
import { auth } from "@/lib/auth";

const app = new Elysia({ prefix: "/api" })
  .use(openapi())
  .mount(auth.handler)
  .get("/", "Hello Nextjs")
  .post("/", ({ body }) => body, {
    body: t.Object({
      name: t.String(),
    }),
  });

export const GET = app.fetch;
export const POST = app.fetch;
export type App = typeof app;
