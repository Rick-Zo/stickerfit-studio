import type { Metadata } from "next";
import { PricingCalculatorPage } from "@/components/PricingCalculatorPage";

export const metadata: Metadata = {
  title: "Free Sticker Pricing Calculator: Cost, Profit & Break-Even",
  description: "Price sticker bundles, sheets or single stickers with material, labor, packaging, shipping and fee inputs. Free interactive calculator with a visible cost breakdown.",
  alternates: { canonical: "/sticker-pricing-calculator/" },
};

export default function Page() { return <PricingCalculatorPage />; }
