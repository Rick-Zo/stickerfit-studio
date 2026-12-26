import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CheckoutLink } from "@/components/ProductOffer";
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

export default function StarterPackPage() {
  return (
    <main className="article-page narrow">
      <JsonLd data={productSchema()} />
      <header className="article-hero">
        <p className="eyebrow">Digital product</p>
        <h1>{starterPack.name}</h1>
        <p>
          Keep your pricing assumptions, listing notes and batch records in one reusable workbook. Includes the formula-based XLSX workbook and five PDF guides.
        </p>
        <p className="product-price"><strong>${Number(starterPack.price).toFixed(2)} USD</strong> · One-time digital purchase</p>
        <div className="pricing-actions hero-actions"><CheckoutLink placement="product_hero" /><a href="#workbook-preview">See inside the workbook</a></div>
        <p className="purchase-note">Secure Creem checkout. No subscription. ZIP access through your receipt email.</p>
      </header>
      <article className="article-body">
        <section id="workbook-preview" className="workbook-preview">
          <h2>See what you will use</h2>
          <p>Excerpts from the included workbook, using its illustrative sample data. Enter your own shop costs after purchase.</p>
          <p>Open a preview to view it at full size.</p>
          <a href="/workbook-pricing-preview.png" target="_blank" rel="noopener noreferrer" aria-label="Open pricing worksheet preview at full size"><Image src="/workbook-pricing-preview.png" alt="Actual Pricing Model worksheet showing editable cost inputs and calculated price, profit and margin" width={2129} height={865} sizes="(max-width: 760px) 100vw, 820px" priority /></a>
          <a href="/workbook-batch-preview.png" target="_blank" rel="noopener noreferrer" aria-label="Open batch log preview at full size"><Image src="/workbook-batch-preview.png" alt="Actual Batch Log worksheet for recording repeat sticker production" width={2178} height={262} sizes="(max-width: 760px) 100vw, 820px" /></a>
          <p>Five worksheets: Start Here, Pricing Model, Listing Notes, Batch Log and Setup Reference.</p>
          <p><Link href="/guides/sticker-batch-pricing-example/">Try the free worked example</Link> before choosing the pack.</p>
        </section>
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
        <h2>File list and purpose</h2>
        <div className="data-table product-file-table" role="table" aria-label="Starter Pack file list">
          <div role="row">
            <strong role="columnheader">File</strong>
            <strong role="columnheader">Format</strong>
            <strong role="columnheader">How it helps</strong>
          </div>
          {starterPack.files.map((file) => (
            <div role="row" key={file.name}>
              <span role="cell">{file.name}</span>
              <span role="cell">{file.type}</span>
              <span role="cell">{file.purpose}</span>
            </div>
          ))}
        </div>
        <h2>Who it is for</h2>
        <p>
          This pack is for small sticker shops that already use the free <Link href="/">StickerFit Studio calculator</Link>{" "}
          and want a cleaner repeat workflow for pricing, batch notes, and production checks.
        </p>
        <h2>Why the workbook is XLSX</h2>
        <p>
          CSV files are useful for imports, but they cannot preserve formulas, formatting, multiple sheets, or a summary
          view. The XLSX workbook is the main product because it keeps the pricing formulas and sheet structure in one
          file.
        </p>
        <h2>How to use it</h2>
        <ol>
          <li>Open the XLSX workbook in Google Sheets, Excel, Numbers, or another spreadsheet app.</li>
          <li>Use the free calculator to plan a sticker sheet and export the SVG layout and CSV cut list.</li>
          <li>Copy sheet count, sticker sizes, material costs, labor time, and marketplace fee assumptions into the worksheet.</li>
          <li>Use the production checklist before each print and cut batch so repeat orders follow the same setup steps.</li>
          <li>Save the listing notes template beside each product so pricing, exports, and batch decisions stay traceable.</li>
        </ol>
        <h2>Payment and delivery</h2>
        <p>
          Payment is processed by Creem. After a successful purchase, Creem sends a receipt email with a secure download
          link that opens the customer portal. You can use that portal to download the ZIP file again later.
        </p>
        <p>Your Creem checkout or receipt may show Zenesix as the seller. Check that the product is Sticker Shop Starter Pack. The final checkout total shows the applicable tax treatment for your location.</p>
        <p>
          StickerFit Studio does not host the paid ZIP as a public file. Please contact{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a> if the receipt email does not arrive or the portal does
          not show the download.
        </p>
        <h2>Refunds</h2>
        <p>
          Refund requests are reviewed under the <Link href="/refund-policy/">Refund Policy</Link>. Contact support
          within 14 days if you cannot access the product, were charged twice, or the product is materially different
          from this description.
        </p>
        <p>
          <CheckoutLink placement="product_footer" />
        </p>
      </article>
    </main>
  );
}
