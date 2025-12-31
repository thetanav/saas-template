# SaaS Template (Next.js + Better Auth + Prisma + Dodo Payments)

A modern SaaS boilerplate built on the Next.js App Router, with:

- **Auth**: `better-auth` (email/password enabled) + `@dodopayments/better-auth` plugin
- **Billing**: Dodo Payments checkout + customer portal + webhooks hooks
- **DB/ORM**: PostgreSQL + Prisma
- **API**: Elysia mounted under Next.js route handler (`app/api/[[...slugs]]/route.ts`)
- **Styling**: Tailwind CSS v4
- **Runtime**: works with Node; Prisma scripts are configured for Bun (`bunx`)

## Features

- Authentication via Better Auth (email & password)
- Prisma schema for users/sessions/accounts/verification
- Dodo Payments integration:
  - Create customer on sign up
  - Hosted checkout flow
  - Customer billing portal
  - Webhook handler (hook point provided)
  - Usage plugin enabled (metered billing hooks)
- Elysia API with OpenAPI (`@elysiajs/openapi`)
- Typed API client via Eden treaty (`lib/client.ts`)

## Tech Stack

- Next.js `16.x` App Router
- React `19.x`
- Prisma `7.x` + PostgreSQL
- Better Auth `1.x`
- Elysia `1.x`
- Tailwind CSS `4.x`

## Project Structure

- `app/`
  - `app/page.tsx`: landing page
  - `app/layout.tsx`: app layout
  - `app/api/[[...slugs]]/route.ts`: Elysia app mounted at `/api/*`
  - `app/checkout/success/page.tsx`: example success page
- `lib/`
  - `lib/auth.ts`: Better Auth + Dodo Payments plugin configuration
  - `lib/auth-client.ts`: Better Auth React client
  - `lib/prisma.ts`: Prisma client helper
  - `lib/client.ts`: typed Eden client for `app/api/*`
- `prisma/`
  - `prisma/schema.prisma`: database schema
  - `prisma/migrations/*`: migrations

## Quickstart

### 1) Install dependencies

Using Bun (recommended for Prisma scripts in this repo):

```bash
bun install
```

Or with npm:

```bash
npm install
```

### 2) Configure environment

Copy the sample env file and fill it out:

```bash
cp .example.env .env
```

Environment variables (from `.example.env`):

- `DATABASE_URL`: Postgres connection string (e.g. `postgresql://user:pass@localhost:5432/db?schema=public`)
- `BETTER_AUTH_SECRET`: random secret (32+ bytes recommended)
- `BETTER_AUTH_URL`: app base URL (default `http://localhost:3000`)
- `DODO_PAYMENTS_API_KEY`: Dodo Payments API key
- `DODO_PAYMENTS_WEBHOOK_KEY`: webhook secret from Dodo dashboard (see note below)
- `DODO_PAYMENTS_RETURN_URL`: return URL after checkout (default `http://localhost:3000/checkout/success`)
- `DODO_PAYMENTS_ENVIRONMENT`: `test_mode` or `live_mode`

Note: `lib/auth.ts` currently reads `process.env.DODO_PAYMENTS_WEBHOOK_SECRET` (not `...WEBHOOK_KEY`). Either update your env var name or align the code.

### 3) Set up the database

Generate Prisma client and run migrations:

```bash
bun generate
bun migrate
```

### 4) Run the dev server

```bash
bun dev
```

Open `http://localhost:3000`.

## Scripts

From `package.json`:

- `bun run dev`: start Next.js dev server
- `bun run build`: build for production
- `bun run start`: start production server
- `bun run lint`: run ESLint
- `bun run generate`: `prisma generate`
- `bun run migrate`: `prisma migrate dev`

## API (Elysia inside Next.js)

The API is defined in `app/api/[[...slugs]]/route.ts` and mounted under `/api`.

- `GET /api/` → returns `"Hello Nextjs"`
- `POST /api/` → echoes `{ name: string }`

Because the Elysia app is exported as `type App`, you can get a typed client using Eden:

- `lib/client.ts` creates `client = treaty<App>("localhost:3000").api`

If you want this to work in production, you’ll typically want to:

- Use `https://your-domain.com` in production.
- Avoid hardcoding hostnames (read from env or from `window.location.origin` in-browser).

## Authentication

Server-side Better Auth configuration is in `lib/auth.ts`:

- Prisma adapter
- Email/password enabled
- Dodo Payments plugin enabled

Client-side React helpers are in `lib/auth-client.ts`:

- `createAuthClient({ baseURL, plugins: [dodopaymentsClient()] })`

## Billing (Dodo Payments)

Billing integration lives in `lib/auth.ts` via `@dodopayments/better-auth`.

### Configure products

Edit `lib/auth.ts` and replace the placeholder product:

- `productId: "pdt_xxxxxxxxxxxxxxxxxxxxx"`
- `slug: "premium-plan"`

### Checkout flow

The `checkout()` plugin is configured with:

- `authenticatedUsersOnly: true`
- `successUrl: "/dashboard/success"` (you likely want to align this with an actual page)

There is also an example Next.js page at `app/checkout/success/page.tsx`.

### Webhooks

The `webhooks()` plugin is enabled with an `onPayload` handler:

- Update the webhook secret env var (see env note above)
- Implement your own logic inside `onPayload` (e.g., provision entitlements)

The comment in `.example.env` suggests the webhook endpoint:

- `https://<your-domain>/api/auth/dodopayments/webhooks`

## Deployment

### Vercel

- Set all env vars from `.env` in the Vercel project settings.
- Provision a Postgres database (e.g., Neon/Supabase/Railway) and set `DATABASE_URL`.
- Set `BETTER_AUTH_URL` to your production domain.
- Set `DODO_PAYMENTS_ENVIRONMENT=live_mode` for production.

### Other platforms

Any platform that can run Next.js (Node/Bun) + connect to Postgres works.

## Customization Checklist

- Replace placeholder Dodo `productId` in `lib/auth.ts`
- Align Dodo webhook env var name (`DODO_PAYMENTS_WEBHOOK_KEY` vs `DODO_PAYMENTS_WEBHOOK_SECRET`)
- Update checkout success URL and add the corresponding page
- Update `lib/client.ts` to avoid hardcoded `localhost:3000`

## Troubleshooting

- **Prisma can’t connect**: verify `DATABASE_URL` and that Postgres is reachable.
- **Auth callbacks/Webhooks fail in prod**: ensure `BETTER_AUTH_URL` and the webhook URL use your real domain and HTTPS.
- **Type errors with React 19**: ensure your tooling supports React 19 types.

## License

Add your license here (MIT/Apache-2.0/etc.).
