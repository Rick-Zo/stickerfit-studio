import type { Metadata } from "next";
import { PricingCalculatorPage } from "@/components/PricingCalculatorPage";

export const metadata: Metadata = {
  title: "Etsy Sticker Profit Calculator: Orders, Shipping & Fees",
  description: "Estimate Etsy sticker order profit after production, labor, packaging, postage and your fee assumptions. Compare bundle, sheet and individual sticker pricing.",
  alternates: { canonical: "/etsy-sticker-profit-calculator/" },
};

export default function Page() { return <PricingCalculatorPage etsy />; }
