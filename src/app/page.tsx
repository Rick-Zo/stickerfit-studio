import Link from "next/link";
import { Suspense } from "react";
import { PlannerEntry } from "@/components/PlannerEntry";
import { ProductOffer } from "@/components/ProductOffer";
import { AdSlot } from "@/components/AdSlot";
import { guides, guidePath } from "@/lib/guides";
import { countCalculatorPath, stickerCountPages, stickerCountTitle } from "@/lib/sticker-count-pages";

const featuredGuides = guides.filter((guide) =>
  [
    "how-many-stickers-fit-on-a-sheet",
    "sticker-paper-cost-per-sheet",
    "sticker-bleed-and-gap-guide",
  ].includes(guide.slug),
);
const featuredCountPages = stickerCountPages.slice(0, 4);

export default function Home() {
  return (
    <main>
      <section className="product-intro">
        <div>
          <p className="eyebrow">Sticker sheet planner</p>
          <h1>Sticker sheet calculator.</h1>
          <p>
            Plan a mixed-size sheet, see what an order costs, and check your price before printing. Free for Cricut, Silhouette, and small sticker shops.
          </p>
          <div className="pricing-actions hero-actions"><a className="action-button" href="#planner">Plan my sheet</a><Link href="/sticker-pricing-calculator/">Price a sticker order</Link></div>
        </div>
        <AdSlot size="sidebar" />
      </section>

      <Suspense fallback={<section className="content-band" aria-busy="true"><p>Loading the interactive planner… <Link href="/calculators/">Browse sticker count answers</Link> while it loads.</p></section>}><PlannerEntry /></Suspense>

      <section className="content-band two-column">
        <div><p className="eyebrow">From one calculation to your next batch</p><h2>Keep the plan, price and production notes together.</h2><p>Use the free calculator for a quick check, then see a worked pricing example or preview the reusable workbook.</p><p><Link href="/guides/sticker-batch-pricing-example/">See the sample sticker order</Link> · <Link href="/etsy-sticker-profit-calculator/">Check an Etsy order</Link></p></div>
        <ProductOffer placement="home" />
      </section>

      <section className="content-band two-column">
        <div>
          <p className="eyebrow">Made for sticker sellers</p>
          <h2>Plan the sheet before you print.</h2>
          <p>
            Keep mixed SKUs, freebies, bleed, gaps, and
            platform fees in the same workspace, so a maker can turn a listing idea into a production sheet and price
            check without opening a spreadsheet.
          </p>
        </div>
        <div className="checklist">
          <span>Fit mixed sticker sizes</span>
          <span>Export SVG and CSV files</span>
          <span>Estimate material waste</span>
          <span>Price every sheet confidently</span>
        </div>
      </section>

      <section className="content-band editorial-grid">
        <article>
          <h2>How the sticker sheet calculator works</h2>
          <p>
            Enter each sticker size, quantity, bleed, spacing, and safety margin. StickerFit Studio packs the stickers
            into the selected cuttable area, then shows sheet count, coverage, waste, and unplaced items. The result gives
            you a fast production estimate before you open your cutting software.
          </p>
        </article>
        <article>
          <h2>Why mixed-size planning matters</h2>
          <p>
            Real sticker listings often combine round stickers, labels, sampler pieces, and small freebies. A simple
            rows-and-columns calculator cannot tell whether those pieces share a sheet efficiently. Mixed-size planning
            helps reduce wasted vinyl, sticker paper, ink, and packing time.
          </p>
        </article>
        <article>
          <h2>What you can export</h2>
          <p>
            Export an SVG layout for visual production notes and a CSV cut list with sheet number, item name, position,
            size, and rotation. Keep both files with your listing notes so repeat batches are easier to price and print.
          </p>
        </article>
      </section>

      <section className="content-band editorial-grid guide-grid" aria-label="Featured sticker seller guides">
        {featuredGuides.map((guide) => (
          <article key={guide.slug}>
            <p className="eyebrow">{guide.category}</p>
            <h2>
              <Link href={guidePath(guide.slug)}>{guide.title}</Link>
            </h2>
            <p>{guide.summary}</p>
          </article>
        ))}
      </section>

      <section className="content-band editorial-grid guide-grid" aria-label="Popular sticker count calculators">
        {featuredCountPages.map((page) => (
          <article key={page.slug}>
            <p className="eyebrow">{page.paperLabel}</p>
            <h2>
              <Link href={countCalculatorPath(page.slug)}>{stickerCountTitle(page)}</Link>
            </h2>
            <p>Quick answer pages for common sticker count calculations with bleed, gap, and cuttable area included.</p>
          </article>
        ))}
      </section>
    </main>
  );
}
