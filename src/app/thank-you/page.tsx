import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Purchase confirmation and support information for StickerFit Studio digital products.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouPage() {
  return (
    <main className="article-page narrow">
      <header className="article-hero">
        <p className="eyebrow">Purchase complete</p>
        <h1>Thank you for supporting StickerFit Studio.</h1>
        <p>Your Creem receipt email includes the secure download link for the digital product.</p>
      </header>
      <article className="article-body">
        <h2>Access your files</h2>
        <p>
          Creem delivers the ZIP file through the receipt email and customer portal after payment. Open the download link
          in the receipt email to access the file, and keep that email in case you need to download it again later.
        </p>
        <h2>Need help?</h2>
        <p>
          If the receipt email does not arrive or the portal does not show the download, email{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a> with the order email, receipt ID, and product name.
        </p>
        <h2>Keep planning</h2>
        <p>
          You can return to the <Link href="/">free sticker sheet calculator</Link> or review the{" "}
          <Link href="/refund-policy/">Refund Policy</Link>.
        </p>
      </article>
    </main>
  );
}
