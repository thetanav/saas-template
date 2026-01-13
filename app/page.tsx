"use client";

import { useState } from "react";
import { Inter } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });

const features = [
  {
    icon: "⚡",
    title: "Production-Ready",
    description:
      "Fully configured auth, billing, and database. Zero boilerplate.",
  },
  {
    icon: "🔐",
    title: "Authentication Built-In",
    description: "Email/password auth with Better Auth. Secure by default.",
  },
  {
    icon: "💳",
    title: "Billing Ready",
    description:
      "Dodo Payments integration with checkout, portal, and webhooks.",
  },
  {
    icon: "📊",
    title: "Modern Stack",
    description: "Next.js 16, React 19, Prisma, PostgreSQL, Tailwind CSS 4.",
  },
  {
    icon: "🚀",
    title: "Deploy in Minutes",
    description: "One-click deploy to Vercel. Works with any Node/Bun host.",
  },
  {
    icon: "📖",
    title: "Well Documented",
    description:
      "Clear setup instructions, API examples, and customization guides.",
  },
];

const faq = [
  {
    q: "What's included?",
    a: "Full source code, Next.js app with auth, billing, database schema, API setup, and deployment configs. Everything to go live.",
  },
  {
    q: "Do I get source code?",
    a: "Yes. You own the code. Modify, deploy, and sell your SaaS with no restrictions (except resale of the template itself).",
  },
  {
    q: "What database do I need?",
    a: "PostgreSQL. You can use Supabase, Neon, Railway, or any Postgres host. Free tiers available.",
  },
  {
    q: "Is billing actually integrated?",
    a: "Yes. Dodo Payments is configured for checkout, subscriptions, and webhooks. Replace the API key and you're live.",
  },
  {
    q: "Do you provide updates?",
    a: "Yes. Solo gets 1 year, Pro gets 2 years of free updates. Updates include new features, security patches, and dependency upgrades.",
  },
  {
    q: "What about support?",
    a: "Email support for all tiers. Pro+ includes priority response and direct community access.",
  },
];

export default function Home() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className={`${inter.className} min-h-screen bg-black text-white`}>
      {/* Navigation */}
      <nav className="border-b border-zinc-800 sticky top-0 z-50 bg-black/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">Shipkit</div>
          <div className="flex items-center gap-6">
            <a
              href="#features"
              className="text-zinc-400 hover:text-white transition">
              Features
            </a>
            <a
              href="#pricing"
              className="text-zinc-400 hover:text-white transition">
              Pricing
            </a>
            <a
              href="#faq"
              className="text-zinc-400 hover:text-white transition">
              FAQ
            </a>
            <a
              href="https://github.com/thetanav/Shipkit"
              target="_blank"
              className="border-zinc-700 hover:border-zinc-500 rounded-lg font-semibold transition">
              View on GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="border-b border-zinc-800 pt-36 pb-48 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-zinc-900 rounded-full text-sm text-zinc-400 mb-6">
            Launch SaaS in 48 hours
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Stop building boilerplate.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Start shipping.
            </span>
          </h1>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            AI-ready SaaS template with Next.js, auth, billing, and database.
            <br />
            Clone. Deploy. Profit.
          </p>
        </div>
        <div className="w-full flex items-center justify-center">
          <Image
            className="rounded-xl"
            src="/demo.png"
            alt="shipkit"
            width={900}
            height={900}
          />
        </div>
      </section>

      {/* What's Included */}
      <section className="border-b border-zinc-800 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What You Get</h2>
            <p className="text-xl text-zinc-400">
              Everything to launch your SaaS.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-800">
              <div className="text-4xl mb-4">🏗️</div>
              <h3 className="text-xl font-semibold mb-3">Full Stack</h3>
              <ul className="text-zinc-400 space-y-2 text-sm">
                <li>✓ Next.js 16 App Router</li>
                <li>✓ React 19</li>
                <li>✓ PostgreSQL + Prisma</li>
                <li>✓ Tailwind CSS 4</li>
              </ul>
            </div>

            <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-800">
              <div className="text-4xl mb-4">🔐</div>
              <h3 className="text-xl font-semibold mb-3">Auth & Billing</h3>
              <ul className="text-zinc-400 space-y-2 text-sm">
                <li>✓ Better Auth (email/password)</li>
                <li>✓ Dodo Payments checkout</li>
                <li>✓ Customer portal</li>
                <li>✓ Webhook handling</li>
              </ul>
            </div>

            <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-800">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-3">Ready to Deploy</h3>
              <ul className="text-zinc-400 space-y-2 text-sm">
                <li>✓ Works with Vercel, Render, Fly.io</li>
                <li>✓ Environment configs included</li>
                <li>✓ Database migration scripts</li>
                <li>✓ OpenAPI docs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-b border-zinc-800 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-xl text-zinc-400">
              Built for speed, built for scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-zinc-900 p-8 rounded-lg border border-zinc-800 hover:border-zinc-700 transition">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-zinc-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Showcase */}
      <section className="border-b border-zinc-800 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Modern Tech Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              "Next.js 16",
              "React 19",
              "TypeScript",
              "Tailwind CSS",
              "PostgreSQL",
              "Prisma ORM",
              "Better Auth",
              "Elysia API",
            ].map((tech, i) => (
              <div
                key={i}
                className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
                <p className="font-semibold">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b border-zinc-800 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            From Zero to SaaS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Clone",
                desc: "Get the template in 30 seconds",
              },
              {
                step: "2",
                title: "Configure",
                desc: "Set env vars (5 minutes)",
              },
              { step: "3", title: "Deploy", desc: "Push to Vercel (1 click)" },
              { step: "4", title: "Launch", desc: "Sell your SaaS" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-b border-zinc-800 py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Questions?</h2>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <div
                key={i}
                className="border border-zinc-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full p-6 text-left bg-zinc-900 hover:bg-zinc-800 transition flex items-center justify-between">
                  <span className="font-semibold">{item.q}</span>
                  <span className="text-blue-400 text-lg">
                    {expandedFaq === i ? "−" : "+"}
                  </span>
                </button>
                {expandedFaq === i && (
                  <div className="p-6 bg-black text-zinc-400 border-t border-zinc-800">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Ship?</h2>
          <p className="text-xl text-zinc-400 mb-12">
            Launch your SaaS in 48 hours. No more boilerplate, no more setup
            hell.
          </p>
          <button
            className="px-10 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-lg transition"
            onClick={() => alert("View the template on github")}>
            Get Shipkit Now
          </button>
          <p className="text-zinc-500 text-sm mt-4">
            14-day money-back guarantee. No questions asked.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-zinc-400 text-sm">
          <p>© 2025 Shipkit. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
