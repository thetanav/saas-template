"use client";

import {
  IconBook2,
  IconBrandSpeedtest,
  IconChartBar,
  IconCreditCardPay,
  IconLock,
  IconRocket,
  IconStack2,
} from "@tabler/icons-react";
import { Inter } from "next/font/google";
import Image from "next/image";
import { useMemo, useState } from "react";

const inter = Inter({ subsets: ["latin"] });

type TechLogo = {
  name: string;
  src: string;
  href?: string;
};

const features = [
  {
    Icon: IconBrandSpeedtest,
    title: "Production-Ready",
    description:
      "Fully configured auth, billing, and database. Zero boilerplate.",
  },
  {
    Icon: IconLock,
    title: "Authentication Built-In",
    description: "Email/password auth with Better Auth. Secure by default.",
  },
  {
    Icon: IconCreditCardPay,
    title: "Billing Ready",
    description:
      "Dodo Payments integration with checkout, portal, and webhooks.",
  },
  {
    Icon: IconChartBar,
    title: "Modern Stack",
    description: "Next.js 16, React 19, Prisma, PostgreSQL, Tailwind CSS 4.",
  },
  {
    Icon: IconRocket,
    title: "Deploy in Minutes",
    description: "One-click deploy to Vercel. Works with any Node/Bun host.",
  },
  {
    Icon: IconBook2,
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

  const techLogos = useMemo<TechLogo[]>(
    () => [
      { name: "Next.js", src: "/nextjs.jpeg", href: "https://nextjs.org" },
      { name: "Elysia", src: "/elysia.svg", href: "https://elysiajs.com" },
      { name: "Prisma", src: "/prisma.jpg", href: "https://www.prisma.io" },
      {
        name: "PostgreSQL",
        src: "/postgres.png",
        href: "https://www.postgresql.org",
      },
      { name: "Better Auth", src: "/betterauth.png" },
      { name: "Dodo Payments", src: "/dodo.svg" },
    ],
    [],
  );

  return (
    <div className={`${inter.className} min-h-screen bg-black text-white`}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/10">
              S
            </span>
            <span className="text-lg tracking-tight">Shipkit</span>
          </a>

          <div className="hidden items-center gap-6 sm:flex">
            <a
              href="#features"
              className="text-sm text-zinc-300 hover:text-white transition"
            >
              Features
            </a>
            <a
              href="#faq"
              className="text-sm text-zinc-300 hover:text-white transition"
            >
              FAQ
            </a>
            <a
              href="https://github.com/thetanav/Shipkit"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              View on GitHub
            </a>
          </div>

          <a
            href="https://github.com/thetanav/Shipkit"
            target="_blank"
            rel="noreferrer"
            className="sm:hidden inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 transition"
          >
            GitHub
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 -z-10">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/20 via-cyan-400/10 to-transparent blur-3xl" />
          <div className="pointer-events-none absolute -bottom-56 right-0 h-[540px] w-[540px] rounded-full bg-gradient-to-tr from-fuchsia-500/10 via-blue-500/10 to-transparent blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-2 lg:items-center lg:gap-12 lg:pb-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-300">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
              100% free starter template
            </div>

            <h1 className="mt-6 text-5xl font-black leading-none tracking-tight sm:text-6xl lg:text-7xl">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Start shipping.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base text-zinc-300 sm:text-lg">
              Free, production-ready SaaS template with auth, billing, and database.
              Build your product — not your setup.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="https://github.com/thetanav/Shipkit"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
              >
                Get Shipkit
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                See what’s inside
              </a>
            </div>

            <div className="mt-10">
              <p className="text-xs uppercase tracking-widest text-zinc-500">
                Built with
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {techLogos.map((logo) => {
                  const Wrapper = logo.href ? "a" : "div";

                  return (
                    <Wrapper
                      key={logo.name}
                      {...(logo.href
                        ? {
                            href: logo.href,
                            target: "_blank",
                            rel: "noreferrer",
                          }
                        : {})}
                      className="group inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10 transition"
                    >
                      <span className="relative h-6 w-6">
                        <Image
                          src={logo.src}
                          alt={logo.name}
                          fill
                          className="object-contain opacity-90 group-hover:opacity-100"
                        />
                      </span>
                      <span className="text-sm text-zinc-200">{logo.name}</span>
                    </Wrapper>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-2xl bg-gradient-to-tr from-white/10 to-transparent blur-2xl" />
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <Image
                className="h-auto w-full"
                src="/demo.png"
                alt="Shipkit demo"
                width={1600}
                height={1200}
                priority
              />
            </div>

          </div>
        </div>
      </header>

      {/* What's Included */}
      <section className="border-b border-white/10 py-16 px-4 sm:px-6 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What You Get</h2>
            <p className="text-xl text-zinc-400">
              Everything to launch your SaaS.
            </p>
          </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
                <IconStack2 aria-hidden className="mb-4 h-12 w-12 text-blue-300" />
                <h3 className="mb-3 text-xl font-semibold">Full Stack</h3>

              <ul className="text-zinc-400 space-y-2 text-sm">
                <li>✓ Next.js 16 App Router</li>
                <li>✓ React 19</li>
                <li>✓ PostgreSQL + Prisma</li>
                <li>✓ Tailwind CSS 4</li>
              </ul>
            </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
                <IconLock aria-hidden className="mb-4 h-12 w-12 text-blue-300" />
                <h3 className="mb-3 text-xl font-semibold">Auth & Billing</h3>

              <ul className="text-zinc-400 space-y-2 text-sm">
                <li>✓ Better Auth (email/password)</li>
                <li>✓ Dodo Payments checkout</li>
                <li>✓ Customer portal</li>
                <li>✓ Webhook handling</li>
              </ul>
            </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
                <IconRocket aria-hidden className="mb-4 h-12 w-12 text-blue-300" />
                <h3 className="mb-3 text-xl font-semibold">Ready to Deploy</h3>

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
      <section id="features" className="border-b border-white/10 py-16 px-4 sm:px-6 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-xl text-zinc-400">
              Built for speed, built for scale.
            </p>
          </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
                >
                  <feature.Icon
                    aria-hidden
                    className="mb-4 h-12 w-12 text-blue-300"
                    stroke={1.5}
                  />
                  <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                  <p className="text-zinc-400">{feature.description}</p>
                </div>
              ))}
            </div>

        </div>
      </section>

      {/* Tech Stack */}
      <section className="border-b border-white/10 py-16 px-4 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Modern stack, clean defaults
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
                Next.js + React + Tailwind on the frontend, Postgres + Prisma on the
                backend, Better Auth for auth, and Dodo Payments for billing.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Next.js", src: "/nextjs.jpeg" },
              { label: "Elysia", src: "/elysia.svg" },
              { label: "Prisma", src: "/prisma.jpg" },
              { label: "PostgreSQL", src: "/postgres.png" },
              { label: "Better Auth", src: "/betterauth.png" },
              { label: "Dodo Payments", src: "/dodo.svg" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="relative h-6 w-6">
                    <Image
                      src={item.src}
                      alt={item.label}
                      fill
                      className="object-contain opacity-90"
                    />
                  </span>
                  <span className="text-sm font-medium text-zinc-200">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b border-white/10 py-16 px-4 sm:px-6 sm:py-20">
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
      <section id="faq" className="border-b border-white/10 py-16 px-4 sm:px-6 sm:py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Questions?</h2>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left hover:bg-white/5 transition sm:p-6">
                  <span className="font-semibold">{item.q}</span>
                  <span className="text-blue-400 text-lg">
                    {expandedFaq === i ? "−" : "+"}
                  </span>
                </button>
                {expandedFaq === i && (
                  <div className="border-t border-white/10 p-5 text-sm text-zinc-300 sm:p-6">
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
          <a
            href="https://github.com/thetanav/Shipkit"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-10 py-4 text-lg font-semibold text-white hover:bg-blue-700 transition"
          >
            Get Shipkit Now
          </a>
          <p className="mt-4 text-sm text-zinc-500">
            Free and open-source. Use it for your SaaS.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-6xl text-center text-sm text-zinc-400">
          <p>© 2025 Shipkit. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
