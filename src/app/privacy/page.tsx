import type { Metadata } from "next";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for StickerFit Studio, including calculator data, analytics, ads, and payment processing.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <main className="article-page narrow">
      <header className="article-hero">
        <p className="eyebrow">Policy</p>
        <h1>Privacy Policy</h1>
        <p>Last updated October 29, 2026.</p>
      </header>
      <article className="article-body">
        <p>
          StickerFit Studio runs the calculator in your browser. You do not need an account, and the tool does not upload
          sticker artwork or calculator inputs to our servers.
        </p>
        <h2>Support messages</h2>
        <p>
          If you email us, we receive the information you choose to send, such as your email address, calculator settings,
          billing question, or support request. Do not send private customer data, full card numbers, or sensitive
          identity documents by email.
        </p>
        <h2>Payments</h2>
        <p>
          Creem processes payments and delivers the Starter Pack through its receipt email and customer portal. It may collect payment details, billing information, tax information, fraud
          signals, and receipt data under their own policies. StickerFit Studio does not store full card numbers.
        </p>
        <h2>Analytics and ads</h2>
        <p>
          Optional first-party usage analytics run only after you choose “Allow usage analytics.” We record page paths without query strings, a broad source category, a random tab-session identifier, and actions such as a completed calculation, export, workbook preview or checkout click. We do not record artwork, calculator inputs, cost figures, email addresses or full referrer URLs in these events. Records expire after 30 days.
        </p>
        <p>
          You can turn usage analytics off using the privacy control at the bottom of the site. We honor Do Not Track and Global Privacy Control for these optional events. Declining does not affect the calculator, exports or purchase access. Checkout clicks are not treated as paid orders.
        </p>
        <p>
          Cloudflare hosts the site and provides basic, cookie-free traffic analytics. It processes network requests under its own policies. Creem has its own checkout privacy policy. If advertising is enabled later, its requirements and choices will be described before use.
        </p>
        <h2>Cookies and local data</h2>
        <p>
          We store your analytics choice in local browser storage. If you allow analytics, tab-session storage holds the random identifier, source category and event deduplication flags. Clearing browser storage resets these choices. Calculator layouts and exports are generated locally; input values are not uploaded by usage analytics.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about this policy can be sent to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
        </p>
      </article>
    </main>
  );
}
