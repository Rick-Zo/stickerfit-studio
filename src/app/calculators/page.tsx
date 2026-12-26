import type { Metadata } from "next";
import Link from "next/link";
import {
  countCalculatorPath,
  getStickerCountResult,
  stickerCountPages,
  stickerCountTitle,
} from "@/lib/sticker-count-pages";

export const metadata: Metadata = {
  title: "Sticker Count Calculators",
  description:
    "Quick sticker count calculators for common sticker sizes, Letter sheets, A4 sheets, Cricut Print Then Cut planning, bleed, gaps, and sheet yield.",
  alternates: {
    canonical: "/calculators/",
  },
  openGraph: {
    title: "Sticker Count Calculators",
    description:
      "Quick sticker count calculators for common sticker sizes, Letter sheets, A4 sheets, Cricut Print Then Cut planning, bleed, gaps, and sheet yield.",
    url: "/calculators/",
    type: "website",
    images: [
      {
        url: "/og-image-share.png",
        width: 1200,
        height: 630,
        alt: "StickerFit Studio sticker count calculator preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sticker Count Calculators",
    description:
      "Quick sticker count calculators for common sticker sizes, Letter sheets, A4 sheets, Cricut Print Then Cut planning, bleed, gaps, and sheet yield.",
    images: ["/og-image-share.png"],
  },
};

export default function StickerCountCalculatorsPage() {
  return (
    <main className="article-page">
      <header className="article-hero">
        <p className="eyebrow">Sticker count calculators</p>
        <h1>Find how many stickers fit on common sheet sizes.</h1>
        <p>
          These quick pages target common sticker count calculations for Cricut, Letter, and A4 planning. Each page uses
          a realistic cuttable area, bleed, gap, margin, and rotation assumption.
        </p>
      </header>

      <section className="content-band editorial-grid guide-grid" aria-label="Sticker count calculator library">
        {stickerCountPages.map((page) => {
          const result = getStickerCountResult(page);

          return (
            <article key={page.slug}>
              <p className="eyebrow">{page.paperLabel}</p>
              <h2>
                <Link href={countCalculatorPath(page.slug)}>{stickerCountTitle(page)}</Link>
              </h2>
              <p>
                Practical count: {result.pack.totalPlaced} {page.shortLabel} per sheet with bleed, gap, margin, and the{" "}
                {result.preset.label} working area.
              </p>
            </article>
          );
        })}
      </section>
    </main>
  );
}
