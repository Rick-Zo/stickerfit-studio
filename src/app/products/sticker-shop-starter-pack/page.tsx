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
        Buy now with Creem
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
          <CheckoutLink />
        </p>
      </article>
    </main>
  );
}
