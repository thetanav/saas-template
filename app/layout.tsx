import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || "https://shipkit.dev"),
  title: "Shipkit - Ship Your SaaS in Minutes, Not Weeks",
  description: "Production-ready SaaS template with authentication, database, payments, and more. Save 12-20 hours of setup work.",
  keywords: ["SaaS", "template", "Next.js", "TypeScript", "Prisma", "authentication"],
  authors: [{ name: "Shipkit" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shipkit.dev",
    title: "Shipkit - Ship Your SaaS in Minutes, Not Weeks",
    description: "Production-ready SaaS template with authentication, database, payments, and more.",
    images: [
      {
        url: "/og?title=Ship%20Your%20SaaS%20in%20Minutes&description=Production-ready%20template%20with%20auth%2C%20database%2C%20and%20payments",
        width: 1200,
        height: 630,
        alt: "Shipkit - SaaS Template",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shipkit - Ship Your SaaS in Minutes, Not Weeks",
    description: "Production-ready SaaS template with authentication, database, payments, and more.",
    images: ["/og?title=Ship%20Your%20SaaS%20in%20Minutes&description=Production-ready%20template%20with%20auth%2C%20database%2C%20and%20payments"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
