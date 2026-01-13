import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What is Shipkit? - Production-Ready SaaS Template",
  description: "Learn about Shipkit: a complete SaaS template that saves you 12-20 hours of setup work with built-in authentication, database, payments, and Vercel deployment.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shipkit.dev/shipkit-info",
    title: "What is Shipkit? - Production-Ready SaaS Template",
    description: "A complete SaaS template that saves you 12-20 hours of setup work.",
    images: [
      {
        url: "/shipkit-info/og",
        width: 1200,
        height: 630,
        alt: "What is Shipkit?",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is Shipkit? - Production-Ready SaaS Template",
    description: "A complete SaaS template that saves you 12-20 hours of setup work.",
    images: ["/shipkit-info/og"],
  },
};

export default function ShipkitInfo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold dark:text-white">What is Shipkit?</h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            A production-ready SaaS template that eliminates weeks of setup work.
          </p>
        </div>

        {/* Overview */}
        <section className="bg-white dark:bg-slate-900 rounded-lg p-8 border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 dark:text-white">The Problem</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Most SaaS founders spend weeks building infrastructure that has nothing to do with their actual product:
          </p>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            <li>⏰ 2-3 hours setting up authentication</li>
            <li>⏰ 1-2 hours configuring a database</li>
            <li>⏰ 2-3 hours building an API</li>
            <li>⏰ 3-4 hours integrating payments</li>
            <li>⏰ 1-2 hours ensuring Vercel deployment works</li>
            <li>⏰ Hours debugging Prisma errors at production</li>
          </ul>
          <p className="mt-4 font-semibold text-slate-900 dark:text-white">Total: 12-20 hours of setup work.</p>
        </section>

        {/* Solution */}
        <section className="bg-white dark:bg-slate-900 rounded-lg p-8 border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 dark:text-white">The Solution: Shipkit</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Shipkit is a battle-tested SaaS template that comes with all that infrastructure pre-built, tested, and ready to deploy:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">✅ Authentication</h3>
              <p className="text-sm text-blue-800 dark:text-blue-200">Better Auth with email/password, sessions, and verification built-in</p>
            </div>
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <h3 className="font-semibold text-green-900 dark:text-green-300 mb-2">✅ Database</h3>
              <p className="text-sm text-green-800 dark:text-green-200">PostgreSQL + Prisma with migrations and type-safe queries</p>
            </div>
            <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
              <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">✅ API</h3>
              <p className="text-sm text-purple-800 dark:text-purple-200">Elysia with OpenAPI docs and typed client for frontend</p>
            </div>
            <div className="p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800">
              <h3 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">✅ Payments</h3>
              <p className="text-sm text-orange-800 dark:text-orange-200">Dodo Payments with checkout, portal, webhooks, and metered billing</p>
            </div>
            <div className="p-4 rounded-lg bg-pink-50 dark:bg-pink-900/20 border border-pink-200 dark:border-pink-800">
              <h3 className="font-semibold text-pink-900 dark:text-pink-300 mb-2">✅ Styling</h3>
              <p className="text-sm text-pink-800 dark:text-pink-200">Tailwind CSS v4 with dark mode and beautiful UI</p>
            </div>
            <div className="p-4 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800">
              <h3 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">✅ Vercel Ready</h3>
              <p className="text-sm text-indigo-800 dark:text-indigo-200">One-click deploy with zero Prisma errors (fully tested)</p>
            </div>
          </div>
        </section>

        {/* Time Savings */}
        <section className="bg-white dark:bg-slate-900 rounded-lg p-8 border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">Save 12-20 Hours</h2>
          <div className="space-y-3">
            {[
              ["Authentication", "2-3 hours", "✅ 5 minutes"],
              ["Database Setup", "1-2 hours", "✅ 5 minutes"],
              ["API Framework", "2-3 hours", "✅ 5 minutes"],
              ["Payment Integration", "3-4 hours", "✅ Included"],
              ["Vercel Deployment", "1-2 hours", "✅ Tested"],
              ["Bug Fixes & Debugging", "Variable", "✅ Already done"],
            ].map((row, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                <span className="font-medium dark:text-white">{row[0]}</span>
                <div className="flex gap-8">
                  <span className="text-slate-600 dark:text-slate-400 text-right w-24">{row[1]}</span>
                  <span className="text-green-600 dark:text-green-400 font-semibold">{row[2]}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-white dark:bg-slate-900 rounded-lg p-8 border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">How It Works</h2>
          <div className="space-y-4">
            {[
              {
                step: "1",
                title: "Clone the Repository",
                desc: "Get a production-ready Next.js SaaS template",
              },
              {
                step: "2",
                title: "Set Environment Variables",
                desc: "Add your DATABASE_URL and optional Dodo Payments API key",
              },
              {
                step: "3",
                title: "Setup Database",
                desc: "Run migrations and initialize your schema",
              },
              {
                step: "4",
                title: "Start Building",
                desc: "Focus on your product, not infrastructure",
              },
              {
                step: "5",
                title: "Deploy to Vercel",
                desc: "One-click deploy with zero configuration headaches",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold dark:text-white">{item.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="bg-white dark:bg-slate-900 rounded-lg p-8 border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">Modern Tech Stack</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              ["Next.js 16", "Latest React framework with App Router"],
              ["React 19", "Latest React with all new features"],
              ["TypeScript", "100% type-safe codebase"],
              ["Prisma 7", "Type-safe ORM for PostgreSQL"],
              ["Better Auth", "Enterprise-grade authentication"],
              ["Elysia", "Ultra-fast type-safe API framework"],
              ["PostgreSQL", "Reliable, powerful relational database"],
              ["Tailwind CSS", "Modern utility-first CSS framework"],
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                <span className="text-blue-600 dark:text-blue-400 font-bold">→</span>
                <div>
                  <p className="font-semibold dark:text-white text-sm">{item[0]}</p>
                  <p className="text-slate-600 dark:text-slate-400 text-xs">{item[1]}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Best For */}
        <section className="bg-white dark:bg-slate-900 rounded-lg p-8 border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">Perfect For</h2>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> Founders who want to launch fast
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> Indie hackers building SaaS
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> Developers avoiding boilerplate
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> Teams starting new projects
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> Anyone who values their time
            </li>
          </ul>
        </section>

        {/* FAQ */}
        <section className="bg-white dark:bg-slate-900 rounded-lg p-8 border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">FAQ</h2>
          <div className="space-y-4">
            {[
              {
                q: "Is Shipkit really free?",
                a: "Yes, 100% free and MIT licensed. No hidden costs, no paywalls.",
              },
              {
                q: "Can I use it for commercial projects?",
                a: "Absolutely. MIT licensed means you can use it however you want, including commercial SaaS.",
              },
              {
                q: "Do I need to know Next.js?",
                a: "Basic React/Next.js knowledge helps, but the template is well-documented.",
              },
              {
                q: "What if I don't need payments?",
                a: "Dodo Payments integration is optional. Just skip that step.",
              },
              {
                q: "Can I deploy to places other than Vercel?",
                a: "Yes! Works on Railway, Heroku, Render, or any Node.js hosting.",
              },
              {
                q: "What if I need help?",
                a: "Check AGENTS.md for development guidelines, or open an issue on GitHub.",
              },
            ].map((item, idx) => (
              <details key={idx} className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 cursor-pointer">
                <summary className="font-semibold dark:text-white flex items-center justify-between">
                  {item.q}
                  <span className="ml-2">→</span>
                </summary>
                <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center space-y-6 py-12">
          <div>
            <h2 className="text-3xl font-bold dark:text-white mb-4">Ready to Ship?</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Clone Shipkit and start building your SaaS in minutes.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://github.com/thetanav/shipkit"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Clone on GitHub
            </a>
            <a
              href="/shipkit-landing"
              className="px-8 py-3 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Back to Overview
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
