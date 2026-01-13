# Shipkit - The Best Free SaaS Template

> Ship your SaaS in minutes, not weeks. Shipkit is a production-ready template with authentication, billing, database, and API—all pre-configured and tested.

[![GitHub](https://img.shields.io/badge/GitHub-thetanav/shipkit-blue?logo=github)](https://github.com/thetanav/shipkit)
[![License](https://img.shields.io/badge/License-MIT-green)]()
[![Deploy on Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/thetanav/shipkit)

## ✨ Features

- **🔐 Authentication** - Better Auth with email/password. Sessions, verification, and account management built-in.
- **💳 Payments & Billing** - Dodo Payments integration with checkout, customer portal, webhooks, and metered billing.
- **🗄️ Database** - PostgreSQL + Prisma ORM. Type-safe queries, migrations, and pre-built schema.
- **⚡ Type-Safe API** - Elysia API with OpenAPI documentation and typed client.
- **🎨 Modern UI** - Tailwind CSS v4 with dark mode support. Beautiful and responsive out of the box.
- **🚀 Vercel Ready** - One-click deploy to Vercel. Zero Prisma errors. Fully tested.
- **📦 Modern Stack** - Next.js 16, React 19, TypeScript, and latest best practices.

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/thetanav/shipkit.git
cd shipkit
npm install
```

### 2. Configure Environment

```bash
cp .example.env .env
```

Then add:
- `DATABASE_URL` - Your PostgreSQL connection string (e.g., from Neon, Supabase, or Railway)
- `BETTER_AUTH_SECRET` - Random secret (32+ bytes recommended)
- `BETTER_AUTH_URL` - Your app domain (e.g., http://localhost:3000)
- `DODO_PAYMENTS_API_KEY` - (Optional) Dodo Payments API key
- `DODO_PAYMENTS_WEBHOOK_KEY` - (Optional) Webhook secret

### 3. Setup Database

```bash
npm run generate   # Generate Prisma client
npm run migrate    # Run migrations
```

### 4. Start Development

```bash
npm run dev
# Open http://localhost:3000
```

## 🛠️ Available Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Check code quality with ESLint
npm run generate  # Generate Prisma client
npm run migrate   # Run database migrations
```

## 📁 Project Structure

```
shipkit/
├── app/
│   ├── api/[[...slugs]]/      # Elysia API routes
│   ├── checkout/success/       # Billing success page
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── lib/
│   ├── auth.ts                 # Auth configuration
│   ├── auth-client.ts          # Client-side auth
│   ├── prisma.ts               # Prisma client
│   └── client.ts               # API client
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── migrations/             # Database migrations
├── AGENTS.md                   # Development guidelines
└── DEPLOYMENT_TEST_REPORT.md   # Test verification
```

## 🔌 Tech Stack

| Technology | Purpose | Version |
|-----------|---------|---------|
| **Next.js** | React Framework | 16.x |
| **React** | UI Library | 19.x |
| **TypeScript** | Type Safety | ^5 |
| **Prisma** | ORM | 7.x |
| **PostgreSQL** | Database | - |
| **Better Auth** | Authentication | 1.4.x |
| **Elysia** | API Framework | 1.4.x |
| **Tailwind CSS** | Styling | 4.x |

## 📊 Why Shipkit?

### Shipkit vs Manual Setup

| Feature | Shipkit | Manual | Paid Template |
|---------|---------|--------|---------------|
| Auth Setup | ✅ (5 min) | 2-3 hours | ✅ |
| Database | ✅ (5 min) | 1-2 hours | ✅ |
| API Framework | ✅ (5 min) | 2-3 hours | ✅ |
| Payments | ✅ (Included) | 3-4 hours | ❌ |
| Vercel Ready | ✅ (Tested) | 1-2 hours | ❌ |
| Type Safety | ✅ (100%) | Manual | ✅ |
| Cost | Free | Free (time) | 💰 |

## 🎯 Common Questions

**Q: Is Shipkit really free?**  
A: Yes, completely free and MIT licensed. Use it for personal projects or commercial SaaS.

**Q: Do I need to configure much?**  
A: Just set your `DATABASE_URL` and optional Dodo Payments API key. Everything else is pre-configured.

**Q: Can I deploy to Vercel?**  
A: Yes! Shipkit is fully tested for Vercel deployment with zero Prisma errors guaranteed.

**Q: What if I don't need payments?**  
A: Just skip the Dodo Payments configuration. It's completely optional.

**Q: Can I use my own database?**  
A: Any PostgreSQL provider works - Neon, Supabase, Railway, AWS RDS, etc.

**Q: Can I modify the template?**  
A: Absolutely! It's your codebase. Modify and extend to your needs.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect repo to Vercel
3. Add environment variables:
   - `DATABASE_URL` (production database)
   - `BETTER_AUTH_SECRET` (random secret)
   - `BETTER_AUTH_URL` (your Vercel domain)
   - Optional: Dodo Payments keys
4. Deploy
5. ✅ Your SaaS is live!

### Other Platforms

Shipkit works on any platform that supports Node.js and can connect to PostgreSQL:
- **Railway** - Deploy with `railway up`
- **Heroku** - Deploy with `git push heroku main`
- **Render** - Connect GitHub and deploy
- **Self-hosted** - Run `npm run build && npm run start`

### ⚠️ Important: Prisma Deployment

The build script is pre-configured to prevent Prisma errors:

```json
"build": "prisma generate && next build"
```

This ensures the Prisma client is generated BEFORE Next.js tries to import it. Read `DEPLOYMENT_TEST_REPORT.md` for detailed verification.

## 📚 Documentation

- **[AGENTS.md](./AGENTS.md)** - Development guidelines for agentic code operations
- **[DEPLOYMENT_TEST_REPORT.md](./DEPLOYMENT_TEST_REPORT.md)** - Complete test verification
- **[README.md](./README.md)** - This file

## 🤝 Contributing

Found a bug? Want to add a feature? Open an issue or PR on GitHub!

## 📝 License

MIT License - see LICENSE file for details.

## 👨‍💻 Author

Made with ❤️ by [thetanav](https://github.com/thetanav)

---

**Ready to ship?** Clone Shipkit and start building: `git clone https://github.com/thetanav/shipkit.git`
