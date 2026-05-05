import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "@/lib/site";
import { starterPack } from "@/lib/products";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Pricing for StickerFit Studio's free calculator and Sticker Shop Starter Pack digital download.",
  alternates: {
    canonical: "/pricing/",
  },
};

export default function PricingPage() {
  const starterPackCtaHref = starterPack.checkoutUrl || starterPack.path;
  const starterPackCtaLabel = starterPack.checkoutUrl ? "Buy now with Creem" : "View product details";

  return (
    <main className="article-page narrow">
      <header className="article-hero">
        <p className="eyebrow">Pricing</p>
        <h1>StickerFit Studio pricing</h1>
        <p>
          The calculator is free for everyday sticker planning. A low-cost digital template pack is available for sellers
          who want reusable production and pricing worksheets.
        </p>
      </header>
      <article className="article-body">
        <h2>Free calculator</h2>
        <p>
          Price: 0 USD. The free calculator includes mixed-size sticker layout planning, bleed and gap controls, sheet
          usage estimates, profit inputs, SVG export, and CSV cut-list export.
        </p>
        <h2>{starterPack.name}</h2>
        <p>
          Price: {starterPack.price} {starterPack.currency}. {starterPack.billing}. This is a digital download for
          sticker sellers who want worksheet templates, a production checklist, setup references, and listing notes that
          pair with the free calculator.
        </p>
        <p>
          Payment is processed by Creem. After purchase, Creem sends the download link in the receipt email and keeps
          access available through the customer portal.
        </p>
        <p className="pricing-actions">
          <Link className="action-button" href={starterPackCtaHref}>
            {starterPackCtaLabel}
          </Link>
          <Link href={starterPack.path}>View product details</Link>
        </p>
        <h2>Billing questions</h2>
        <p>
          For pricing, receipt, cancellation, or refund questions, email{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. You can also read the{" "}
          <Link href="/refund-policy/">Refund Policy</Link> and <Link href="/terms/">Terms of Use</Link>.
        </p>
      </article>
    </main>
  );
}
