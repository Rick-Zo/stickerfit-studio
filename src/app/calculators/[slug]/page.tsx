import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { SheetPreview } from "@/components/SheetPreview";
import { ProductOffer } from "@/components/ProductOffer";
import {
  countCalculatorPath,
  countPlannerHref,
  countSettings,
  getStickerCountPage,
  getStickerCountResult,
  relatedStickerCountPages,
  stickerCountDescription,
  stickerCountPages,
  stickerCountSchema,
  stickerCountTitle,
} from "@/lib/sticker-count-pages";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return stickerCountPages.map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getStickerCountPage(slug);

  if (!page) {
    return {};
  }

  const title = stickerCountTitle(page);
  const description = stickerCountDescription(page);
  const canonical = countCalculatorPath(page.slug);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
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
      title,
      description,
      images: ["/og-image-share.png"],
    },
  };
}

export default async function StickerCountCalculatorPage({ params }: Props) {
  const { slug } = await params;
  const page = getStickerCountPage(slug);

  if (!page) {
    notFound();
  }

  const result = getStickerCountResult(page);
  const relatedPages = relatedStickerCountPages(page.slug);

  return (
    <main className="article-page">
      <JsonLd data={stickerCountSchema(page)} />
      <header className="article-hero">
        <p className="eyebrow">Sticker count calculator</p>
        <h1>{stickerCountTitle(page)}</h1>
        <p>
          Use this page as a fast sticker count calculation before you open the full planner. The count below uses
          stated bleed, gap, safety margin, and a conservative rectangular planning area. This is a layout estimate; verify your final artwork in your cutting software.
        </p>
      </header>

      <div className="article-layout">
        <article className="article-body">
          <section className="count-result-panel" aria-label="Sticker count result">
            <div>
              <p className="eyebrow">Practical count</p>
              <strong>{result.pack.totalPlaced}</strong>
              <span>stickers per sheet</span>
            </div>
            <dl>
              <ResultDetail label="Sticker size" value={page.stickerLabel} />
              <ResultDetail label="Sticker footprint" value={`${result.footprintWidth} x ${result.footprintHeight} in`} />
              <ResultDetail label="Paper preset" value={result.preset.label} />
              <ResultDetail
                label="Usable cut area"
                value={`${result.pack.cutArea.width} x ${result.pack.cutArea.height} in`}
              />
              <ResultDetail label="Layout coverage" value={`${Math.round(result.pack.coverage * 100)}%`} />
            </dl>
          </section>

          <h2>Fast answer</h2>
          <p>
            {result.pack.totalPlaced} {page.stickerLabel} fit on one {page.paperLabel} when you plan with the{" "}
            {result.preset.label} planning rectangle. Use it as a starting estimate for {page.useCase}.
          </p>

          <div className="formula-box">
            Count basis: {page.width} x {page.height} in finished size + {countSettings.bleed} in bleed per edge +{" "}
            {countSettings.gap} in gap + {countSettings.margin} in safety margin
          </div>
          <div className="count-layout-preview"><SheetPreview pack={result.pack} preset={result.preset} sheet={result.pack.sheets[0]} /></div>
          <p><Link className="action-button" href={countPlannerHref(page)}>Adjust this layout</Link></p>

          <h2>Why the number is not just grid math</h2>
          <p>
            A simple row-and-column calculation usually uses the full paper size. Sticker sellers need a stricter
            estimate because registration marks, blade clearance, bleed, and spacing shrink the working area. Cricut’s maximum horizontal and vertical dimensions do not form a fully usable rectangle. Our presets use smaller planning rectangles; machine acceptance still needs a check in Design Space.
          </p>

          <h2>When to adjust the count</h2>
          <ul>
            <li>Reduce the count if your artwork needs a wider white border or more bleed.</li>
            <li>Increase the count only after a test cut proves tighter gaps still weed cleanly.</li>
            <li>Use the full calculator for mixed sheets with labels, freebies, and several sticker sizes.</li>
          </ul>

          <h2>Related sticker count calculations</h2>
          <ul className="internal-link-list">
            {relatedPages.map((related) => (
              <li key={related.slug}>
                <Link href={countCalculatorPath(related.slug)}>{stickerCountTitle(related)}</Link>
              </li>
            ))}
          </ul>

          <p>
            Planning a real Etsy batch? <Link href={countPlannerHref(page)}>Open the free sticker sheet calculator</Link> to test mixed
            sticker sizes, export SVG/CSV files, and price the sheet.
          </p>
          <p>Next: <Link href="/sticker-pricing-calculator/">price this sticker order</Link> or <Link href="/guides/sticker-batch-pricing-example/">follow a worked batch example</Link>.</p>
          <ProductOffer placement="count_page" />
        </article>

        <aside className="article-aside">
          <AdSlot size="sidebar" />
          <div className="side-note">
            <strong>Use this as a starting count</strong>
            <p>
              Your exact result can change if your cutter settings, laminate, bleed, or safe gap differ. Save the final
              count only after one test cut.
            </p>
          </div>
          <Link className="action-button" href={countPlannerHref(page)}>
            Open full calculator
          </Link>
        </aside>
      </div>
    </main>
  );
}

function ResultDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
