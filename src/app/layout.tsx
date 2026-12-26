import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, contactEmail, siteName, siteUrl } from "@/lib/site";
import "./globals.css";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
const siteDescription =
  "Free sticker sheet calculator and sticker count calculator for Cricut, Silhouette, and Etsy sellers. Plan layouts, reduce waste, export SVG/CSV files, and estimate profit.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Free Sticker Sheet Calculator for Cricut & Silhouette | ${siteName}`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "sticker sheet calculator",
    "sticker count calculator",
    "sticker count calculation",
    "Cricut sticker sheet planner",
    "Etsy sticker profit calculator",
    "how many stickers fit on a sheet",
    "print then cut layout",
    "Silhouette sticker template",
  ],
  alternates: {
    canonical: "/",
  },
  verification: {
    other: {
      "msvalidate.01": "810C66BE0294A2E93C25283BD1F3124D",
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: `Free Sticker Sheet Calculator for Cricut & Silhouette | ${siteName}`,
    description: siteDescription,
    url: siteUrl,
    siteName,
    type: "website",
    images: [
      {
        url: "/og-image-share.png",
        width: 1200,
        height: 630,
        alt: "StickerFit Studio sticker sheet calculator preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Free Sticker Sheet Calculator for Cricut & Silhouette | ${siteName}`,
    description: siteDescription,
    images: ["/og-image-share.png"],
  },
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: siteName,
      url: siteUrl,
      logo: absoluteUrl("/icon-512.png"),
      image: absoluteUrl("/og-image-share.png"),
      contactPoint: {
        "@type": "ContactPoint",
        email: contactEmail,
        url: absoluteUrl("/contact/"),
        contactType: "customer support",
      },
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      publisher: {
        "@id": absoluteUrl("/#organization"),
      },
      potentialAction: {
        "@type": "UseAction",
        name: "Use the sticker sheet calculator",
        target: siteUrl,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <JsonLd data={siteSchema} />
        {adsenseClient ? (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        ) : null}
        <header className="site-header">
          <Link href="/" className="brand" aria-label="StickerFit Studio home">
            <Image src="/logo.svg" alt="StickerFit Studio" width={180} height={48} priority />
          </Link>
          <nav aria-label="Primary navigation">
            <Link href="/">Calculator</Link>
            <Link href="/calculators">Count Pages</Link>
            <Link href="/sticker-pricing-calculator/">Price an order</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/products/sticker-shop-starter-pack/">Workbook · $9.90</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <div>
            <strong>{siteName}</strong>
            <p>Independent sticker sheet planning tool for small-batch sellers.</p>
          </div>
          <nav aria-label="Footer navigation">
            <Link href="/about">About</Link>
            <Link href="/calculators">Count Pages</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/refund-policy">Refund Policy</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </footer>
        <AnalyticsConsent />
      </body>
    </html>
  );
}
