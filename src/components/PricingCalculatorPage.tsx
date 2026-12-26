import Link from "next/link";
import { StickerPlanner } from "./StickerPlanner";
import { JsonLd } from "./JsonLd";
import { absoluteUrl } from "@/lib/site";

export function PricingCalculatorPage({ etsy = false }: { etsy?: boolean }) {
  const title = etsy ? "Etsy sticker profit calculator" : "Sticker pricing calculator";
  const path = etsy ? "/etsy-sticker-profit-calculator/" : "/sticker-pricing-calculator/";
  return <main>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: title,
      url: absoluteUrl(path), applicationCategory: "BusinessApplication", operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }} />
    <header className="product-intro"><div>
      <p className="eyebrow">Free seller tool</p><h1>{title}.</h1>
      <p>{etsy ? "See what an Etsy sticker order could earn after paper, ink, labor, packaging, postage and your fee assumptions. Start with the sample order, then enter your shop's actual costs."
        : "Price a sticker bundle, sheet or individual sticker from its production cost. See how layout, paid labor and shipping affect your break-even price."}</p>
      <p className="purchase-note">No account required. One plan = one customer order. Sample inputs are illustrative.</p>
      <div className="pricing-actions hero-actions"><a className="action-button" href="#profit-check">Check my price</a><a href="#pricing-method">How the estimate works</a></div>
    </div></header>
    <StickerPlanner pricingFirst initialRecipe={{ presetId: "cricut-letter", bleed: 0.06, gap: 0.08, margin: 0.05, allowRotation: true,
      items: [{ id: "pricing-example", name: "2 in sticker", width: 2, height: 2, quantity: 24, color: "#2bb3a3" }] }} />
    <section id="pricing-method" className="content-band editorial-grid">
      <article><h2>Start with the unit you sell</h2><p>Use “One order / bundle” when all stickers in the plan belong to one customer purchase. Use “Per sticker sold” when every placed sticker has the same price, or “Per sheet sold” when the printed sheet is the product. Packaging and fixed fees apply once to the planned order.</p></article>
      <article><h2>Recover the whole production cost</h2><p>Paper, ink and labor increase with the sheet count. Packaging, postage and fixed fees are order costs. Buyer-paid shipping is revenue, and the percentage fee also applies to that shipping. Free shipping still has a postage cost.</p></article>
      <article><h2>Check the break-even price</h2><p>Break-even is the item price that covers the entered costs and fees. It excludes income taxes, advertising, equipment depreciation and returns. A positive estimate does not demonstrate customer demand.</p></article>
    </section>
    {etsy ? <section className="content-band editorial-grid">
      <article><h2>Etsy fees need more than one percentage</h2><p>Listing charges, transaction fees, payment processing and optional advertising have different bases. Payment processing varies by seller country. Enter a combined estimate and fixed charges, then reconcile with an actual Etsy payment statement.</p><p><a href="https://help.etsy.com/hc/en-us/articles/360035902374-Etsy-Fee-Basics?segment=selling" target="_blank" rel="noopener noreferrer">Etsy’s official fee explanation</a> · Reference checked October 29, 2026.</p></article>
      <article><h2>What this estimate leaves out</h2><p>The sample 10% input is editable and is not an official Etsy fee preset. This tool does not calculate fees on buyer tax, currency conversion, regulatory fees, discounts or Offsite Ads automatically. Add those costs to your assumptions before relying on the price.</p></article>
      <article><h2>Price the pack you will actually ship</h2><p>Include freebies in the layout and charge only for your sale unit. A bundle price can remain fixed when a tighter layout saves a sheet. Record the final paper, fee and postage assumptions with the listing.</p></article>
    </section> : null}
    <section className="content-band two-column">
      <article><h2>Try a worked sticker order</h2><p>Follow a 30-sticker example and compare sheet spacing, labor, selling units and shipping assumptions.</p><Link href="/guides/sticker-batch-pricing-example/">Open the worked pricing example</Link></article>
      <article><h2>Plan the layout before you price</h2><p>Count pages show a conservative starting yield. Bring the dimensions into the full planner to adjust the order.</p><Link href="/calculators/">Browse sticker count calculators</Link><p><Link href={etsy ? "/sticker-pricing-calculator/" : "/etsy-sticker-profit-calculator/"}>{etsy ? "Use the general sticker pricing calculator" : "Check an Etsy sticker order"}</Link></p></article>
    </section>
  </main>;
}
