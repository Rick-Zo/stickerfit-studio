import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { contactEmail } from "@/lib/site";
import { productSchema, starterPack } from "@/lib/products";

export const metadata: Metadata = {
  title: starterPack.name,
  description: `${starterPack.name} is a ${starterPack.price} ${starterPack.currency} one-time digital template pack for sticker sellers.`,
  alternates: {
    canonical: starterPack.path,
  },
};

function CheckoutLink() {
  if (starterPack.checkoutUrl) {
    return (
      <a className="action-button" href={starterPack.checkoutUrl}>
        Buy with Creem
      </a>
    );
  }

  return (
    <a
      className="action-button"
      href={`mailto:${contactEmail}?subject=${encodeURIComponent(`${starterPack.name} purchase access`)}`}
    >
      Email support for purchase access
    </a>
  );
}

export default function StarterPackPage() {
  return (
    <main className="article-page narrow">
      <JsonLd data={productSchema()} />
      <header className="article-hero">
        <p className="eyebrow">Digital product</p>
        <h1>{starterPack.name}</h1>
        <p>
          A one-time digital download for sticker sellers who want reusable pricing, production, and listing workflow
          templates.
        </p>
      </header>
      <article className="article-body">
        <h2>Price</h2>
        <p>
          <strong>
            {starterPack.price} {starterPack.currency}
          </strong>{" "}
          - {starterPack.billing}. No subscription, no account required, and no physical shipping.
        </p>
        <h2>What you receive</h2>
        <ul>
          {starterPack.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2>Who it is for</h2>
        <p>
          This pack is for small sticker shops that already use the free <Link href="/">StickerFit Studio calculator</Link>{" "}
          and want a cleaner repeat workflow for pricing, batch notes, and production checks.
        </p>
        <h2>Delivery</h2>
        <p>
          The pack is delivered digitally through the checkout flow, receipt email, download link, or support email after
          purchase. Please contact <a href={`mailto:${contactEmail}`}>{contactEmail}</a> if you cannot access the files.
        </p>
        <h2>Refunds</h2>
        <p>
          Refund requests are reviewed under the <Link href="/refund-policy/">Refund Policy</Link>. Contact support
          within 14 days if you cannot access the product, were charged twice, or the product is materially different
          from this description.
        </p>
        <p>
          <CheckoutLink />
        </p>
      </article>
    </main>
  );
}
