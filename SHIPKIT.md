# Shipkit Documentation

## What is Shipkit?

Shipkit is a **free, production-ready SaaS template** that eliminates weeks of setup work. It comes with:

- 🔐 **Authentication** (Better Auth)
- 💳 **Payments & Billing** (Dodo Payments)
- 🗄️ **Database** (PostgreSQL + Prisma)
- ⚡ **Type-Safe API** (Elysia)
- 🎨 **Modern UI** (Tailwind CSS)
- 🚀 **Vercel Ready** (Zero Prisma errors)

## Quick Links

- **Live Demo**: [/shipkit-landing](/shipkit-landing)
- **Info & FAQ**: [/shipkit-info](/shipkit-info)
- **GitHub**: [github.com/thetanav/shipkit](https://github.com/thetanav/shipkit)
- **Development Guide**: [AGENTS.md](./AGENTS.md)
- **Deployment Report**: [DEPLOYMENT_TEST_REPORT.md](./DEPLOYMENT_TEST_REPORT.md)

## Getting Started

### 1. Clone Repository

```bash
git clone https://github.com/thetanav/shipkit.git
cd shipkit
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment

```bash
cp .example.env .env
```

Add these variables to `.env`:
- `DATABASE_URL` - PostgreSQL connection string
- `BETTER_AUTH_SECRET` - Random secret (32+ bytes)
- `BETTER_AUTH_URL` - App domain (e.g., http://localhost:3000)
- `DODO_PAYMENTS_API_KEY` - (Optional) Dodo Payments API key
- `DODO_PAYMENTS_WEBHOOK_KEY` - (Optional) Webhook signing key

### 4. Setup Database

```bash
npm run generate   # Generate Prisma client
npm run migrate    # Run migrations
```

### 5. Start Development

```bash
npm run dev
# Open http://localhost:3000
```

## Available Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production (generates client first!)
npm run start     # Start production server
npm run lint      # Check code with ESLint
npm run generate  # Generate Prisma client
npm run migrate   # Run database migrations
```

## Project Structure

```
shipkit/
├── app/                          # Next.js App Router
│   ├── api/[[...slugs]]/         # Elysia API routes
│   ├── checkout/success/         # Billing success page
│   ├── shipkit-landing/          # Marketing landing page
│   ├── shipkit-info/             # Info & FAQ page
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── lib/
│   ├── auth.ts                   # Better Auth config
│   ├── auth-client.ts            # Client-side auth
│   ├── prisma.ts                 # Prisma client singleton
│   └── client.ts                 # Typed API client
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── migrations/               # Database migrations
├── AGENTS.md                     # Development guidelines
├── DEPLOYMENT_TEST_REPORT.md     # Test verification
└── README.md                     # Main documentation
```

## Key Features Explained

### Authentication

Better Auth is pre-configured with:
- Email/password authentication
- User sessions
- Email verification
- Account management
- Password reset

See: `lib/auth.ts` and `lib/auth-client.ts`

### Database

PostgreSQL with Prisma ORM:
- Type-safe queries
- Auto-generated migrations
- Pre-built schema for users
- Supports any PostgreSQL provider

See: `prisma/schema.prisma`

### API

Elysia framework with:
- Type-safe endpoints
- OpenAPI documentation
- Typed client (Eden)
- Request validation with Zod

See: `app/api/[[...slugs]]/route.ts`

### Payments (Optional)

Dodo Payments integration:
- Hosted checkout
- Customer portal
- Webhook handling
- Metered billing/usage

See: `lib/auth.ts` (dodopayments plugin)

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Create project in Vercel (connect GitHub)
3. Add environment variables:
   ```
   DATABASE_URL=postgresql://...
   BETTER_AUTH_SECRET=your-random-secret
   BETTER_AUTH_URL=your-vercel-domain.vercel.app
   ```
4. Deploy
5. ✅ Done!

**Note**: The build script (`prisma generate && next build`) is pre-configured to prevent Prisma errors.

### Other Platforms

Works on:
- **Railway** - `railway up`
- **Heroku** - `git push heroku main`
- **Render** - Connect GitHub
- **Self-hosted** - `npm run build && npm run start`

## Tech Stack

| Tech | Purpose | Version |
|------|---------|---------|
| Next.js | React framework | 16.x |
| React | UI library | 19.x |
| TypeScript | Type safety | ^5 |
| Prisma | ORM | 7.x |
| PostgreSQL | Database | - |
| Better Auth | Authentication | 1.4.x |
| Elysia | API framework | 1.4.x |
| Tailwind CSS | Styling | 4.x |

## Database Setup

### Local Development

**Option 1: PostgreSQL locally**
```bash
# Install PostgreSQL
# Create database: createdb shipkit
# Get connection string: postgresql://localhost/shipkit
```

**Option 2: Use Docker**
```bash
docker run --name postgres -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=shipkit -p 5432:5432 postgres
```

### Production Database

Recommended providers:
- **Neon** - Free tier, serverless PostgreSQL
- **Supabase** - PostgreSQL + more features
- **Railway** - Simple hosting with databases
- **AWS RDS** - Enterprise-grade

Get connection string from provider and set as `DATABASE_URL`.

## Customization

### Change Database Schema

Edit `prisma/schema.prisma`, then:
```bash
npm run migrate
npm run generate
```

### Add New API Endpoints

Edit `app/api/[[...slugs]]/route.ts`:
```typescript
.post("/custom-endpoint", ({ body }) => {
  // Your logic here
  return { success: true };
}, {
  body: t.Object({
    // Define your input schema
  }),
})
```

### Modify Authentication

Edit `lib/auth.ts` to customize:
- Auth providers
- Redirect URLs
- User metadata
- Callbacks

### Update UI

Templates use Tailwind CSS. Modify:
- `app/layout.tsx` - Global styles
- Individual page files - Component styling
- `globals.css` - CSS variables

## Environment Variables

### Required

- **DATABASE_URL** - PostgreSQL connection string

### Auth

- **BETTER_AUTH_SECRET** - Random 32+ byte secret
- **BETTER_AUTH_URL** - Your app domain (e.g., http://localhost:3000)

### Optional (Billing)

- **DODO_PAYMENTS_API_KEY** - Dodo Payments API key
- **DODO_PAYMENTS_WEBHOOK_KEY** - Webhook signing secret
- **DODO_PAYMENTS_ENVIRONMENT** - "test_mode" or "live_mode"
- **DODO_PAYMENTS_RETURN_URL** - Redirect after checkout

## Troubleshooting

### Build Errors

**"Cannot find module '../generated/prisma'"**
```bash
npm run generate
npm run build
```

**"DATABASE_URL is not set"**
```bash
# Add DATABASE_URL to .env
export DATABASE_URL="postgresql://..."
npm run build
```

### Runtime Errors

**"PrismaClient is not initialized"**
- Ensure `npm run generate` was run
- Check `lib/prisma.ts` imports correct path

**"Auth not working"**
- Verify `BETTER_AUTH_SECRET` is set
- Check `BETTER_AUTH_URL` matches your domain

### Database Issues

**"Cannot connect to database"**
- Verify `DATABASE_URL` is correct
- Check PostgreSQL is running
- Verify database exists

**"Migration failed"**
```bash
npm run migrate -- --create-only  # Create migration only
# Review migration in prisma/migrations/
npm run migrate                   # Apply migration
```

## Testing

Template is fully tested:
- ✅ `npm run lint` - ESLint passes
- ✅ `npm run build` - Production build succeeds
- ✅ `npm run dev` - Dev server starts
- ✅ TypeScript - Strict mode passes
- ✅ Prisma - Client generates correctly

See [DEPLOYMENT_TEST_REPORT.md](./DEPLOYMENT_TEST_REPORT.md) for full test results.

## Security

### Best Practices

1. **Environment Variables**
   - Never commit `.env` to git
   - Use `.env.local` for local development
   - Set all secrets in production hosting

2. **Database**
   - Use strong passwords
   - Enable SSL connections
   - Regular backups

3. **API**
   - Validate all inputs
   - Use rate limiting in production
   - Implement CORS properly

4. **Authentication**
   - Use strong secrets (32+ bytes)
   - Enable HTTPS in production
   - Set correct BETTER_AUTH_URL

## Performance Tips

1. **Database**
   - Index frequently queried fields
   - Use Prisma's select/where efficiently
   - Enable query logging in development

2. **API**
   - Cache responses when possible
   - Use pagination for large datasets
   - Implement request rate limiting

3. **Frontend**
   - Use Next.js Image optimization
   - Code split large components
   - Monitor bundle size

## Contributing

Found a bug? Want to improve something?
1. Fork on GitHub
2. Create feature branch
3. Submit pull request

## License

MIT License - Use freely in personal or commercial projects.

## Support

- **Documentation**: See this file and AGENTS.md
- **Issues**: [github.com/thetanav/shipkit/issues](https://github.com/thetanav/shipkit/issues)
- **Discussions**: [github.com/thetanav/shipkit/discussions](https://github.com/thetanav/shipkit/discussions)

## Next Steps

1. ✅ Clone the repository
2. ✅ Setup environment variables
3. ✅ Run `npm install && npm run migrate`
4. ✅ Start with `npm run dev`
5. ✅ Customize for your needs
6. ✅ Deploy to Vercel

---

**Ready to ship your SaaS?** Clone Shipkit now: [github.com/thetanav/shipkit](https://github.com/thetanav/shipkit)
