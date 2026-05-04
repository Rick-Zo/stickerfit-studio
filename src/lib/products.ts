import { absoluteUrl } from "@/lib/site";

export const starterPack = {
  name: "Sticker Shop Starter Pack",
  slug: "sticker-shop-starter-pack",
  price: "9",
  currency: "USD",
  billing: "One-time digital purchase",
  checkoutUrl: process.env.NEXT_PUBLIC_CREEM_STARTER_PACK_URL,
  path: "/products/sticker-shop-starter-pack/",
  description:
    "A practical digital template pack for sticker sellers who want a faster pricing and production workflow.",
  includes: [
    "Sticker pricing worksheet for material, ink, labor, packaging, and marketplace fee planning.",
    "Printable production checklist for repeat sticker sheet batches.",
    "Cricut and Silhouette sheet setup reference with bleed, gap, and safe-area notes.",
    "CSV-friendly listing notes template for tracking product sizes, costs, and export filenames.",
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
