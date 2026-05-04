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
        <p>Your Creem receipt or checkout confirmation will include access details for the digital product.</p>
      </header>
      <article className="article-body">
        <h2>Need help?</h2>
        <p>
          If you cannot access your purchase, email <a href={`mailto:${contactEmail}`}>{contactEmail}</a> with the order
          email, receipt ID, and product name.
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
