# StickerFit Studio

StickerFit Studio is a sticker sheet layout and pricing calculator for small-batch sellers. It helps makers estimate mixed-size layouts, compare production costs and price an order, a printed sheet or an individual sticker. Layouts are planning estimates and require a final check in the cutting software.

## Features

- Mixed-size sticker sheet packing with bleed, gap, safety margin, and rotation controls.
- Cricut Letter, Cricut A4, Silhouette Letter, and proofing presets.
- Live sheet preview with cuttable-area overlay.
- SVG layout export and CSV cut list export.
- Order, sheet and sticker prices support cents and amounts above $99. Material, ink, labor, packaging, shipping, percentage fees and fixed charges are editable.
- Search-page recipes carry dimensions, paper, bleed and gaps into the full planner.
- Dedicated sticker pricing and Etsy profit tools, a worked 30-sticker example and workbook preview/purchase links. The guide opens `/?example=batch-30#planner` with its $20 sample order and costs. Edits stay in the browser and reloading restores the sample.
- Consent-based first-party funnel events, stored for 30 days in Cloudflare KV.
- Public content pages for sticker pricing and Print Then Cut sizing.
- Privacy, terms, robots, sitemap, and optional AdSense integration.
- Static export build for Vercel and Cloudflare Pages.

## Local Development

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run test:e2e
npm run build
```

The browser tests expect the public site URL, support address and hosted product URL used in `tests/e2e/home.spec.ts`. Configure those public values before starting the test server or building a static test copy. The checkout test intercepts navigation to Creem. No private API credentials are needed for local tests.

Install Playwright browsers once if needed:

```bash
npx playwright install chromium
```

## Environment Variables

Create `.env.local` from `.env.example` for local production-like testing:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_CONTACT_EMAIL=support@your-domain.com
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-yourpublisherid
NEXT_PUBLIC_ADSENSE_SLOT=your-slot-id
NEXT_PUBLIC_CREEM_STARTER_PACK_URL=https://creem.io/your-hosted-checkout-link
```

The site works without AdSense variables. Ad slots are hidden until both `NEXT_PUBLIC_ADSENSE_CLIENT` and `NEXT_PUBLIC_ADSENSE_SLOT` are provided.
The paid product button links to product details until `NEXT_PUBLIC_CREEM_STARTER_PACK_URL` points to the hosted Creem checkout link.

## Deploy

The app is configured with `output: "export"`. Production builds generate a static `out/` folder. The analytics endpoint in `functions/api/events.ts` runs as a Cloudflare Pages Function; calculations and hosted checkout work independently of event collection. Other static hosts do not run this endpoint.

Vercel:

```bash
npm run build
```

Cloudflare Pages:

- Build command: `npm run build`
- Output directory: `out`
- Node version: 20.19+ or 22+

See [DEPLOYMENT.md](./DEPLOYMENT.md) and [CLOUDFLARE_GOOGLE_LAUNCH.md](./CLOUDFLARE_GOOGLE_LAUNCH.md) for the full launch checklist.

## Product Behavior Docs

BDD specifications are available in [docs/business-logic-bdd.md](./docs/business-logic-bdd.md), with separate English and Chinese versions.
The AdSense and content roadmap is documented in [docs/content-plan.md](./docs/content-plan.md).

## Demo Archive

The earlier demo/case-study version is preserved on the `demo-version` branch.

## Usage and order reporting

The checked-in `wrangler.jsonc` omits the production KV binding. Before deploying, verify the local `METRICS` binding. On an authorized Cloudflare account, `npm run metrics:setup` finds or creates the namespace and writes its ID to the local configuration. Keep that change local. The reporting and deployment scripts use `scripts/load-env-run.sh`, which reads a local `.env` when present.

```bash
npm run metrics:report -- 28
```

This read-only report returns consented tab sessions by event, broad source and first consented page, plus real transactions for the existing Creem product when `CREEM_API_KEY` is configured locally. It prints aggregates without customer details. Checkout clicks are not purchases and are not joined to payment records. Preview and explicitly marked verification events are excluded. Do Not Track and Global Privacy Control disable event collection. Raw query strings, calculator values and artwork are excluded.

For the pricing calculator, read `by_page["/sticker-pricing-calculator/"]` to include visits that began on other pages. `by_landing_page` groups events by the first page with analytics consent. Each event count represents distinct tab sessions in that group.

- `offer_impression` records at least 30% of the workbook card intersecting the viewport in a visible tab.
- `offer_click` records activation of “Preview the workbook”. `product_view` records a visit to the product page, including direct visits.
- Older clients sent `offer_view` for both exposure and activation. Keep that count separate. A missing sample or a window before rollout cannot establish a click rate.

The browser deduplicates each event by tab, page and placement. The report counts each event independently, so the totals alone cannot establish the sequence of actions or attribute a payment.

## Growth release

The [30-sticker example](https://sticker-fit.com/guides/sticker-batch-pricing-example/) documents the sample costs and fees. Deployments include a public `release.json` with a source fingerprint and no environment values. The fingerprint includes the local Wrangler configuration, so a public checkout alone cannot reproduce it. Keep paid deliverables and internal release records outside the repository's public assets and commits.
