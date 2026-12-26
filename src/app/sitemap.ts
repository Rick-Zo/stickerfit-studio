import type { MetadataRoute } from "next";
import { guides, guidePath } from "@/lib/guides";
import { absoluteUrl } from "@/lib/site";
import { countCalculatorPath, stickerCountPages } from "@/lib/sticker-count-pages";

export const dynamic = "force-static";

type SitemapRoute = {
  path: string;
  lastModified: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
};

function route(
  path: string,
  lastModified: string,
  changeFrequency: SitemapRoute["changeFrequency"],
  priority: number,
): SitemapRoute {
  return {
    path,
    lastModified,
    changeFrequency,
    priority,
  };
}

const routes: SitemapRoute[] = [
  route("/", "2026-10-29", "weekly", 1),
  route("/sticker-pricing-calculator/", "2026-10-29", "monthly", 0.9),
  route("/etsy-sticker-profit-calculator/", "2026-10-29", "monthly", 0.9),
  route("/calculators/", "2026-10-29", "weekly", 0.9),
  ...stickerCountPages.map((page) => route(countCalculatorPath(page.slug), page.dateModified, "monthly", 0.8)),
  route("/guides/", "2026-10-29", "weekly", 0.8),
  ...guides.map((guide) => route(guidePath(guide.slug), guide.dateModified, "monthly", 0.7)),
  route("/about/", "2026-05-02", "monthly", 0.5),
  route("/contact/", "2026-05-02", "monthly", 0.4),
  route("/pricing/", "2026-10-29", "monthly", 0.7),
  route("/products/sticker-shop-starter-pack/", "2026-10-29", "monthly", 0.7),
  route("/refund-policy/", "2026-05-02", "monthly", 0.3),
  route("/privacy/", "2026-10-29", "monthly", 0.3),
  route("/terms/", "2026-05-02", "monthly", 0.3),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
