import { absoluteUrl } from "@/lib/site";

export const starterPack = {
  name: "Sticker Shop Starter Pack",
  slug: "sticker-shop-starter-pack",
  price: "9.9",
  currency: "USD",
  billing: "One-time digital purchase",
  checkoutUrl: process.env.NEXT_PUBLIC_CREEM_STARTER_PACK_URL,
  path: "/products/sticker-shop-starter-pack/",
  description:
    "A practical digital template pack for sticker sellers who want a faster pricing and production workflow.",
  includes: [
    "Formula-based XLSX workbook for pricing, margin checks, listing notes, and batch production logs.",
    "PDF workflow guide for using the workbook with the free StickerFit Studio calculator.",
    "PDF batch production checklist for repeat print-and-cut runs.",
    "CSV backup templates for sellers who prefer Google Sheets, Airtable, Notion, or lightweight imports.",
  ],
  files: [
    {
      name: "Read Me.pdf",
      type: "PDF overview",
      purpose:
        "Shows what is inside the pack, the recommended setup folder, and the basic support path before the user opens the workbook.",
    },
    {
      name: "Sticker Pricing & Production Workbook.xlsx",
      type: "XLSX workbook",
      purpose:
        "Main working file. Calculates estimated cost, profit, margin, and break-even price from material, labor, packaging, and platform-fee inputs.",
    },
    {
      name: "sticker-pricing-worksheet.csv",
      type: "CSV backup",
      purpose:
        "Plain-text version of the pricing table for users who want to import rows into Google Sheets, Airtable, Notion, or their own spreadsheet system.",
    },
    {
      name: "listing-notes-template.csv",
      type: "CSV backup",
      purpose:
        "Tracks product names, sticker sizes, sheet settings, exported SVG/CSV filenames, target price, and production notes for each listing.",
    },
    {
      name: "Starter Pack Workflow.pdf",
      type: "PDF guide",
      purpose:
        "Explains how to move from a sticker idea to a calculator layout, pricing decision, saved listing note, and repeat production batch.",
    },
    {
      name: "Batch Production Checklist.pdf",
      type: "PDF checklist",
      purpose:
        "Printable preflight checklist for paper, laminate, blade, mat, proof print, test cut, packaging, and batch-note updates.",
    },
    {
      name: "Cricut & Silhouette Setup Reference.pdf",
      type: "PDF reference",
      purpose:
        "Quick reference for bleed, gap, safety margin, rotation, registration marks, and when to loosen a layout to avoid failed sheets.",
    },
    {
      name: "License & Support.pdf",
      type: "PDF policy",
      purpose:
        "Plain-language license, no-resale terms, support email, and reminder that the workbook is a planning template rather than tax or legal advice.",
    },
  ],
};

export function productSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: starterPack.name,
    description: starterPack.description,
    brand: {
      "@type": "Brand",
      name: "StickerFit Studio",
    },
    offers: {
      "@type": "Offer",
      price: starterPack.price,
      priceCurrency: starterPack.currency,
      availability: "https://schema.org/InStock",
      url: absoluteUrl(starterPack.path),
    },
  };
}
