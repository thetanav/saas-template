# AGENTS.md - Guidelines for Agentic Code Operations

This document provides guidance for AI agents operating in this SaaS template repository (Next.js + Better Auth + Prisma + Dodo Payments).

## Build, Lint, and Test Commands

### Development
- **Start dev server**: `bun dev` (or `npm run dev`)
- **Build for production**: `bun run build` (or `npm run build`)
- **Start production server**: `bun run start` (or `npm start`)

### Linting
- **Run ESLint**: `bun run lint` (or `npm run lint`)
  - Checks all `.ts` and `.tsx` files
  - Uses Next.js ESLint config with Core Web Vitals and TypeScript rules
  - No tests are configured in this project

### Database
- **Generate Prisma client**: `bun run generate` (or `npx prisma generate`)
- **Run migrations**: `bun run migrate` (or `npx prisma migrate dev`)

## Code Style Guidelines

### TypeScript Configuration
- **Target**: ES2017
- **Module**: ESNext with bundler resolution
- **Strict mode**: Enabled (null/undefined checking, implicit any errors)
- **JSX**: React 19 JSX transform (`react-jsx`)
- **Path aliases**: `@/*` maps to repository root

### Import Patterns
1. **Relative vs absolute imports**:
   - Use `@/` path alias for imports from repo root (e.g., `@/lib/auth`, `@/lib/prisma`)
   - Use relative imports only for same-directory or nearby files
   - Organize by layer: `lib/` (utilities), `app/` (Next.js pages/routes)

2. **Import order** (follow ESLint standards):
   - External packages first (`next`, `react`, `elysia`, `better-auth`)
   - Internal imports from `@/lib/*` and `@/app/*`
   - Group by blank lines

Example:
```typescript
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
```

### Formatting
- **Line length**: No strict limit (configured for bundler resolution)
- **Indentation**: 2 spaces (enforced by Next.js ESLint)
- **Semicolons**: Required
- **Trailing commas**: Encouraged (ESLint/Next.js standard)
- **Quotes**: Double quotes preferred (ESLint default)

### Naming Conventions
- **Files**: kebab-case for components/pages (`auth-client.ts`, `route.ts`)
- **Directories**: lowercase with hyphens (`app/api`, `app/checkout/success`)
- **Variables/functions**: camelCase (`dodoPayments`, `onPayload`, `prisma`)
- **Types/interfaces**: PascalCase (`App`, `NextApiHandler`)
- **Constants**: UPPER_SNAKE_CASE if module-level (`process.env.DODO_PAYMENTS_API_KEY`)

### Types and Type Safety
- **Strict mode enforced**: No implicit `any` types
- **Define types explicitly** for function parameters and return values
- **Use Zod** for runtime validation (imported as `t` in Elysia routes)
- **Export types** from modules when used externally

Example:
```typescript
// app/api/[[...slugs]]/route.ts
.post("/", ({ body }) => body, {
  body: t.Object({
    name: t.String(),
  }),
})
```

### Error Handling
- **Async/await preferred**: Use try/catch for Promise-based operations
- **Better Auth plugin hooks**: Use `onPayload` and similar handlers for errors
- **Console logging**: Used for debugging (e.g., `console.log("Received webhook:", payload.type)`)
- **Environment variables**: Use `!` for required vars to assert they exist at runtime
  - Example: `process.env.DODO_PAYMENTS_API_KEY!`

### File Organization
- **Lib directory** (`lib/`):
  - `auth.ts`: Better Auth + plugins configuration
  - `auth-client.ts`: Client-side auth helpers
  - `prisma.ts`: Prisma client singleton
  - `client.ts`: Typed API client using Eden

- **App directory** (`app/`):
  - `layout.tsx`: Root layout
  - `page.tsx`: Home page
  - `api/[[...slugs]]/route.ts`: Elysia API (mounted at `/api`)
  - `checkout/success/page.tsx`: Example billing page

- **Prisma** (`prisma/`):
  - `schema.prisma`: Database schema
  - `migrations/`: Auto-generated migration files

### Next.js-Specific Rules
- **App Router**: All pages use `app/` directory
- **Server vs Client**: Omit `"use client"` unless component uses React hooks
- **Image imports**: Use `next/image` with proper `width`/`height` props
- **Layout structure**: Root layout in `app/layout.tsx`

### Elysia API Patterns
- **Routing**: Routes under `app/api/[[...slugs]]/route.ts`
- **Type-safe handlers**: Use Elysia's `t` (Zod-based) for body/query validation
- **Auth integration**: Mount `auth.handler` for better-auth endpoints
- **OpenAPI docs**: Enabled via `@elysiajs/openapi`

Example:
```typescript
const app = new Elysia({ prefix: "/api" })
  .use(openapi())
  .mount(auth.handler)
  .get("/", "Hello Nextjs")
  .post("/", ({ body }) => body, {
    body: t.Object({ name: t.String() }),
  });
```

### Prisma Guidelines
- **Adapter**: PostgreSQL + Prisma adapter with `@prisma/adapter-pg`
- **Singleton pattern**: Use `lib/prisma.ts` for client exports
- **Client generation**: Run `bun run generate` after schema changes
- **Migrations**: Use `bun run migrate` for dev database updates
- **Output location**: Generated client goes to `generated/prisma/` (do NOT commit, add to `.gitignore`)

### Prisma Deployment on Vercel (Critical)
**To prevent "PrismaClient is not defined" or "missing generated" errors at deployment:**

1. **Build script is pre-configured** (already set in `package.json`):
   ```json
   "scripts": {
     "build": "prisma generate && next build"
   }
   ```
   This ensures Prisma client is generated BEFORE Next.js build starts.
   - Runs `prisma generate` first to create the client in `./generated/prisma/`
   - Then runs Next.js build which imports the generated client

2. **Update `.gitignore`** to exclude generated Prisma client:
   ```
   generated/
   .next/
   node_modules/
   .env
   .env.local
   ```

3. **Vercel build settings**:
   - Build Command: `npm run build` or `bun run build`
   - Install Command: `bun install` or `npm install`
   - Output Directory: `.next`
   - NO custom environment variables in build command

4. **Environment setup**:
   - Set `DATABASE_URL` in Vercel Project Settings (not in `.env`)
   - Set `BETTER_AUTH_SECRET` in Vercel Project Settings (required for auth)
   - Set `BETTER_AUTH_URL` to your production domain (e.g., `https://yourapp.vercel.app`)
   - Set `DODO_PAYMENTS_API_KEY` in Vercel Project Settings (optional for demo, required for billing)
   - Set `DODO_PAYMENTS_WEBHOOK_KEY` in Vercel Project Settings (optional for demo)
   - Set `DODO_PAYMENTS_ENVIRONMENT` to `live_mode` for production (default is `test_mode`)
   - Ensure `DATABASE_URL` connects to production database (e.g., Neon, Supabase, Railway)
   - Do NOT use local database connection strings

5. **Common errors and solutions**:
   - **"Cannot find module '../generated/prisma'"**: Ensure `prisma generate` runs before build (fixed via build script)
   - **"PrismaClient is not defined"**: Check `lib/prisma.ts` imports the correct generated path
   - **"Cannot resolve environment variable: DATABASE_URL"**: `prisma.config.ts` has a fallback placeholder for build-time compatibility
   - **"Database connection failed"**: Verify `DATABASE_URL` is set in Vercel and uses production database
   - **"migrations pending"**: Run `bun run migrate` locally before deploying, or use Vercel Postgres migration hooks

6. **Pre-deployment checklist**:
   - [ ] Commit all migrations to git
   - [ ] Test build locally: `bun run build`
   - [ ] Verify `.gitignore` excludes `generated/`
   - [ ] Set `DATABASE_URL` in Vercel Project Settings
   - [ ] Ensure database is production-ready and accessible from Vercel IPs
   - [ ] Do NOT commit `.env` file (use `.example.env` template instead)

### Authentication (Better Auth)
- **Plugins**: Dodo Payments integration enabled via `@dodopayments/better-auth`
- **Provider**: PostgreSQL adapter with Prisma
- **Features**: Email/password auth + customer creation on signup
- **Client**: `lib/auth-client.ts` exports auth hooks for React

### Dependencies and Versions
- **Next.js**: 16.1.1
- **React**: 19.2.3
- **TypeScript**: ^5
- **Prisma**: 7.2.0
- **Better Auth**: 1.4.x
- **Elysia**: 1.4.x
- **Tailwind CSS**: 4.x
- **Package manager**: Bun (recommended for Prisma scripts)

### Common Patterns
1. **Environment variables**: Define in `.env` (copy from `.example.env`)
2. **Type exports**: Always export types used by external modules
3. **Database access**: Always use Prisma adapter, never raw SQL
4. **Error states**: Log meaningful errors, especially in webhooks and auth callbacks

## No Additional Rules
- No `.cursorrules` or `.github/copilot-instructions.md` found in repository
- Follow ESLint config from `eslint.config.mjs` (Next.js defaults)
