import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipkit - Ship Your SaaS in Minutes, Not Weeks",
  description: "Production-ready SaaS template with authentication, database, payments, and more. Save 12-20 hours of setup work. 100% type safe, 0 configuration, free forever.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shipkit.dev/shipkit-landing",
    title: "Shipkit - Ship Your SaaS in Minutes, Not Weeks",
    description: "Production-ready SaaS template with authentication, database, payments, and more.",
    images: [
      {
        url: "/shipkit-landing/og",
        width: 1200,
        height: 630,
        alt: "Shipkit - Production-Ready SaaS Template",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shipkit - Ship Your SaaS in Minutes, Not Weeks",
    description: "Production-ready SaaS template with authentication, database, payments, and more.",
    images: ["/shipkit-landing/og"],
  },
};

export default function ShipkitLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SK</span>
            </div>
            <span className="font-bold text-lg dark:text-white">Shipkit</span>
          </div>
          <a
            href="https://github.com/thetanav/shipkit"
            className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
          >
            View on GitHub
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="space-y-6 mb-12">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight dark:text-white">
            Ship Your SaaS in{" "}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Minutes, Not Weeks
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Shipkit is a production-ready SaaS template built with modern tech. Authentication, billing, database, and API—all pre-configured and tested.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="https://github.com/thetanav/shipkit"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Get Started Free
            </a>
            <a
              href="#features"
              className="px-8 py-3 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              See Features
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-12 border-t border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-2xl font-bold text-blue-600">100%</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Type Safe</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-cyan-600">0</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Configuration</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">Free</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Forever</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Everything You Need</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Auth Feature */}
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-400 transition-colors bg-white dark:bg-slate-900">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-blue-600 dark:text-blue-400">🔐</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Authentication</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Better Auth with email/password support. Sessions, verification, and account management built-in.
            </p>
          </div>

          {/* Billing Feature */}
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-400 transition-colors bg-white dark:bg-slate-900">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-green-600 dark:text-green-400">💳</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Billing & Payments</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Dodo Payments integration with hosted checkout, customer portal, webhooks, and metered billing.
            </p>
          </div>

          {/* Database Feature */}
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-400 transition-colors bg-white dark:bg-slate-900">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-purple-600 dark:text-purple-400">🗄️</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Database</h3>
            <p className="text-slate-600 dark:text-slate-400">
              PostgreSQL with Prisma ORM. Type-safe queries, migrations, and a pre-built schema for users.
            </p>
          </div>

          {/* API Feature */}
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-400 transition-colors bg-white dark:bg-slate-900">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-orange-600 dark:text-orange-400">⚡</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Type-Safe API</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Elysia API with OpenAPI docs. Typed endpoints and Eden client for frontend.
            </p>
          </div>

          {/* Styling Feature */}
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-400 transition-colors bg-white dark:bg-slate-900">
            <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-pink-600 dark:text-pink-400">🎨</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Modern Styling</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Tailwind CSS v4 with dark mode support. Beautiful, responsive, out of the box.
            </p>
          </div>

          {/* Deployment Feature */}
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-400 transition-colors bg-white dark:bg-slate-900">
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-indigo-600 dark:text-indigo-400">🚀</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Vercel Ready</h3>
            <p className="text-slate-600 dark:text-slate-400">
              One-click deploy to Vercel. Zero Prisma errors. Fully tested and production-ready.
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Modern Tech Stack</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { name: "Next.js 16", desc: "App Router" },
            { name: "React 19", desc: "Latest & Greatest" },
            { name: "TypeScript", desc: "Full Type Safety" },
            { name: "Prisma 7", desc: "Type-Safe ORM" },
            { name: "Better Auth", desc: "Authentication" },
            { name: "Elysia", desc: "Type-Safe API" },
            { name: "PostgreSQL", desc: "Reliable DB" },
            { name: "Tailwind CSS", desc: "Modern Styling" },
          ].map((tech) => (
            <div key={tech.name} className="p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
              <div className="font-semibold text-slate-900 dark:text-white">{tech.name}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">{tech.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Getting Started */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Get Started in 5 Minutes</h2>
        <div className="space-y-4 max-w-3xl mx-auto">
          {[
            {
              step: "1",
              title: "Clone the Repository",
              code: "git clone https://github.com/thetanav/shipkit.git\ncd shipkit",
            },
            {
              step: "2",
              title: "Install Dependencies",
              code: "npm install",
            },
            {
              step: "3",
              title: "Configure Environment",
              code: "cp .example.env .env\n# Add your DATABASE_URL and other env vars",
            },
            {
              step: "4",
              title: "Setup Database",
              code: "npm run generate\nnpm run migrate",
            },
            {
              step: "5",
              title: "Start Development",
              code: "npm run dev\n# Visit http://localhost:3000",
            },
          ].map((item) => (
            <div key={item.step} className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
              <div className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                  {item.step}
                </div>
                <h3 className="font-semibold dark:text-white">{item.title}</h3>
              </div>
              <div className="p-4 bg-slate-900 dark:bg-slate-950 font-mono text-sm text-green-400 whitespace-pre-wrap break-words">
                {item.code}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Is Shipkit free?",
              a: "Yes, completely free. MIT licensed. Use it for personal projects or commercial SaaS.",
            },
            {
              q: "Do I need to configure anything?",
              a: "Just set your DATABASE_URL and optional Dodo Payments API key. Everything else is pre-configured.",
            },
            {
              q: "Can I deploy to Vercel?",
              a: "Yes! Shipkit is fully tested for Vercel deployment. Zero Prisma errors guaranteed.",
            },
            {
              q: "What about the database?",
              a: "PostgreSQL with Prisma. Use Neon, Supabase, Railway, or any Postgres provider. Migrations included.",
            },
            {
              q: "Is billing required?",
              a: "No. Dodo Payments integration is optional. Skip it if you don't need billing.",
            },
            {
              q: "Can I modify the template?",
              a: "Absolutely! It's your codebase. Modify, extend, and customize to your needs.",
            },
          ].map((item, idx) => (
            <details key={idx} className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
              <summary className="font-semibold dark:text-white flex items-center justify-between">
                {item.q}
                <span className="ml-2">→</span>
              </summary>
              <p className="mt-3 text-slate-600 dark:text-slate-400">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Comparison */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Why Choose Shipkit?</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="text-left py-3 px-4 font-semibold dark:text-white">Feature</th>
                <th className="text-center py-3 px-4 font-semibold dark:text-white">Shipkit</th>
                <th className="text-center py-3 px-4 font-semibold dark:text-white">Manual Setup</th>
                <th className="text-center py-3 px-4 font-semibold dark:text-white">Paid Template</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Auth Setup", "✅", "2-3 hours", "✅"],
                ["Database ORM", "✅", "1-2 hours", "✅"],
                ["API Framework", "✅", "2-3 hours", "✅"],
                ["Payment Integration", "✅", "3-4 hours", "❌"],
                ["Vercel Ready", "✅", "1-2 hours", "❌"],
                ["Type Safety", "✅ 100%", "Manual", "✅"],
                ["Cost", "Free", "Free (time)", "💰"],
                ["Support", "Community", "Self", "Email"],
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-slate-200 dark:border-slate-800">
                  <td className="py-3 px-4 dark:text-slate-300">{row[0]}</td>
                  <td className="py-3 px-4 text-center text-blue-600 font-semibold">{row[1]}</td>
                  <td className="py-3 px-4 text-center text-slate-600 dark:text-slate-400">{row[2]}</td>
                  <td className="py-3 px-4 text-center text-slate-600 dark:text-slate-400">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 dark:border-slate-800">
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Ship?</h2>
          <p className="text-lg mb-6 text-blue-100">
            Get started with Shipkit in minutes. Everything you need to launch your SaaS is here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://github.com/thetanav/shipkit"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Clone Shipkit on GitHub
            </a>
            <a
              href="/shipkit-info"
              className="inline-block px-8 py-3 bg-blue-600 border-2 border-white text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-600 dark:text-slate-400">
          <p>
            Made with ❤️ by{" "}
            <a href="https://github.com/thetanav" className="text-blue-600 hover:underline">
              thetanav
            </a>
            . MIT Licensed.
          </p>
          <div className="mt-4 flex justify-center gap-6">
            <a href="https://github.com/thetanav/shipkit" className="hover:text-slate-900 dark:hover:text-white">
              GitHub
            </a>
            <a href="https://github.com/thetanav/shipkit/issues" className="hover:text-slate-900 dark:hover:text-white">
              Issues
            </a>
            <a href="https://github.com/thetanav/shipkit/discussions" className="hover:text-slate-900 dark:hover:text-white">
              Discussions
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
