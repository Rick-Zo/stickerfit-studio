import type { Metadata } from "next";
import Link from "next/link";
import { ProductOffer } from "@/components/ProductOffer";
import { SheetPreview } from "@/components/SheetPreview";
import { calculateProfit, packStickers } from "@/lib/sticker-packer";
import { batchExample } from "@/lib/planner-query";
import { articleSchema, getGuide } from "@/lib/guides";
import { JsonLd } from "@/components/JsonLd";

const guide = getGuide("sticker-batch-pricing-example");
export const metadata: Metadata = { title: guide.title, description: guide.description,
  alternates: { canonical: "/guides/sticker-batch-pricing-example/" } };
const { items, settings, costs } = batchExample;

export default function BatchExamplePage() {
  const baseline = packStickers(items, settings);
  const widerGap = packStickers(items, { ...settings, gap: 0.2 });
  const scenarios = [
    { name: "$20 bundle, 0.08 in gap", pack: baseline, costs },
    { name: "$20 bundle, 0.20 in gap", pack: widerGap, costs },
    { name: "30 singles at $0.75, one order", pack: baseline, costs: { ...costs, saleBasis: "sticker" as const, salePrice: 0.75 } },
    { name: "$20 bundle, seller pays $3 postage", pack: baseline, costs: { ...costs, shippingCost: 3 } },
  ];
  return <main className="article-page narrow">
    <JsonLd data={articleSchema(guide)} />
    <header className="article-hero"><p className="eyebrow">Worked example</p><h1>Price one 30-sticker order, step by step.</h1><p>Illustrative calculator examples, not a production test or a customer order. Change the inputs to match your own shop.</p></header>
    <article className="article-body">
      <h2>1. State the layout assumptions</h2>
      <p>30 stickers, each 2 × 2 in, on the conservative Cricut Letter planning rectangle. Bleed is 0.06 in per edge, gap 0.08 in and safety margin 0.05 in. The rectangular packing estimate needs {baseline.sheets.length} sheets. Machine sensor boundaries and final artwork still need checking in Design Space.</p>
      <div className="count-layout-preview"><SheetPreview pack={baseline} preset={settings.preset} sheet={baseline.sheets[0]} /></div>
      <h2>2. Include paid labor and order costs</h2>
      <p>Assume $1 paper and $0.50 ink per sheet; 3 minutes of labor per sheet at $20/hour; $0.50 packaging per order; an illustrative 10% combined fee plus $0.45 fixed charges. These are sample assumptions, not an Etsy rate schedule.</p>
      <p><Link className="action-button" href={`/?example=${batchExample.id}#planner`}>Try this $20 order with the sample costs</Link></p>
      <h2>3. Compare one change at a time</h2>
      <div className="example-table"><table><caption>Illustrative outcomes for the same 30 stickers</caption><thead><tr><th>Scenario</th><th>Sheets</th><th>Revenue</th><th>Costs</th><th>Profit</th></tr></thead><tbody>
        {scenarios.map((scenario) => { const profit = calculateProfit(scenario.pack, scenario.costs); return <tr key={scenario.name}><td>{scenario.name}</td><td>{scenario.pack.sheets.length}</td><td>${profit.revenue.toFixed(2)}</td><td>${profit.cost.toFixed(2)}</td><td>${profit.grossProfit.toFixed(2)}</td></tr>; })}
      </tbody></table></div>
      <p>The bundle revenue stays $20 when the layout changes. More production sheets add cost; they do not create extra order revenue. The per-sticker example assumes every one of the 30 stickers sells in that one order.</p>
      <h2>4. Keep the assumptions with the listing</h2><p>Record the paper, gap, usable count, labor time, sale unit and fee assumptions. After a real batch, replace estimates with measured costs and the marketplace statement. The workbook provides Pricing Model, Listing Notes and Batch Log worksheets for this repeat process.</p>
      <ProductOffer placement="worked_example" />
      <p><Link href="/sticker-pricing-calculator/">Start a new quote with the standard defaults</Link> or <Link href="/etsy-sticker-profit-calculator/">review the Etsy fee assumptions</Link>.</p>
    </article>
  </main>;
}
