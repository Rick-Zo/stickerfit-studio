import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, getGuide } from "@/lib/guides";

const guide = getGuide("cricut-print-then-cut-size-chart");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: {
    canonical: "/guides/cricut-print-then-cut-size-chart/",
  },
};

export default function CricutSizeGuidePage() {
  return (
    <main className="article-page">
      <JsonLd data={articleSchema(guide)} />
      <header className="article-hero">
        <p className="eyebrow">Size guide</p>
        <h1>Cricut Print Then Cut size chart for sticker sheet planning.</h1>
        <p>
          Use the cuttable area, not the paper size, when planning sticker products. Registration marks and machine
          constraints reduce the usable space.
        </p>
      </header>

      <div className="article-layout">
        <article className="article-body">
          <h2>Common planning presets</h2>
          <div className="data-table" role="table" aria-label="Print Then Cut planning presets">
            <div role="row">
              <strong role="columnheader">Preset</strong>
              <strong role="columnheader">Paper size</strong>
              <strong role="columnheader">Planner working area</strong>
            </div>
            <div role="row">
              <span role="cell">Cricut Letter</span>
              <span role="cell">8.5 x 11 in</span>
              <span role="cell">6.75 x 9.25 in planning rectangle</span>
            </div>
            <div role="row">
              <span role="cell">Cricut A4</span>
              <span role="cell">8.27 x 11.69 in</span>
              <span role="cell">6.5 x 9.75 in planning rectangle</span>
            </div>
            <div role="row">
              <span role="cell">Conservative Silhouette Letter</span>
              <span role="cell">8.5 x 11 in</span>
              <span role="cell">7.8 x 10.2 in</span>
            </div>
          </div>
          <h2>Maximum dimensions are not a full rectangle</h2>
          <p>Cricut lists maximum horizontal and vertical dimensions of 7.44 × 9.94 in for Letter and 7.2 × 10.62 in for A4 on Explore, Maker and Joy Xtra. Sensor marks reserve parts of the corners, so those maxima cannot be treated as a fully usable rectangle. Joy 2 has different limits and is not represented by these presets.</p>
          <p>StickerFit uses smaller, conservative rectangles as planning assumptions. They are not official machine limits or a machine-tested guarantee. Check the final artwork and copies in Design Space before printing.</p>
          <p><a href="https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut" target="_blank" rel="noopener noreferrer">Cricut: How large can I Print Then Cut?</a> Reference checked October 29, 2026.</p>

          <h2>Bleed and gap rules</h2>
          <p>
            Bleed adds art around the cut edge. Gap is the space between stickers. Both reduce the number of stickers per
            sheet, so the calculator applies them before nesting the layout.
          </p>

          <h2>When to rotate designs</h2>
          <p>
            Rotation helps long labels, sampler packs, and freebie stickers share rows. It is usually safe for non-text
            art, but keep text-oriented stickers upright if the customer experience depends on reading direction.
          </p>

          <h2>How to use the chart</h2>
          <p>
            Start with the preset that matches your paper size, then enter the finished sticker dimensions into the
            calculator. If your design needs full-bleed artwork, add bleed before comparing layout options.
          </p>

          <p>
            The presets in <Link href="/">StickerFit Studio</Link> are planning defaults. Always verify final artwork in
            your cutting software before production.
          </p>
        </article>

        <aside className="article-aside">
          <AdSlot size="sidebar" />
          <div className="side-note">
            <strong>Quick reminder</strong>
            <p>
              Check your final file inside your cutting software before printing a full batch. Software updates and machine
              settings can change the usable area.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
