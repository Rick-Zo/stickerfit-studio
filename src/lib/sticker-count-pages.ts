import { absoluteUrl, siteName } from "@/lib/site";
import { packStickers, round, SHEET_PRESETS, type PackResult, type SheetPreset } from "@/lib/sticker-packer";
import { plannerHref } from "./planner-query";

export type StickerCountPage = {
  slug: string;
  stickerLabel: string;
  shortLabel: string;
  width: number;
  height: number;
  paperLabel: string;
  presetId: string;
  useCase: string;
  datePublished: string;
  dateModified: string;
};

export type StickerCountResult = {
  preset: SheetPreset;
  pack: PackResult;
  footprintWidth: number;
  footprintHeight: number;
};

export const countSettings = {
  bleed: 0.06,
  gap: 0.08,
  margin: 0.05,
  allowRotation: true,
};

export const stickerCountPages: StickerCountPage[] = [
  {
    slug: "how-many-2x2-stickers-fit-on-a-8-5x11-sheet",
    stickerLabel: "2 x 2 in stickers",
    shortLabel: "2x2 stickers",
    width: 2,
    height: 2,
    paperLabel: "8.5 x 11 in Letter sheet",
    presetId: "cricut-letter",
    useCase: "round logo stickers, Etsy die cuts, planner stickers, and sampler sheet hero pieces",
    datePublished: "2026-05-12",
    dateModified: "2026-10-29",
  },
  {
    slug: "how-many-3x3-stickers-fit-on-a-8-5x11-sheet",
    stickerLabel: "3 x 3 in stickers",
    shortLabel: "3x3 stickers",
    width: 3,
    height: 3,
    paperLabel: "8.5 x 11 in Letter sheet",
    presetId: "cricut-letter",
    useCase: "laptop stickers, water bottle stickers, larger die cuts, and premium sticker singles",
    datePublished: "2026-05-12",
    dateModified: "2026-10-29",
  },
  {
    slug: "how-many-1x1-stickers-fit-on-a-8-5x11-sheet",
    stickerLabel: "1 x 1 in stickers",
    shortLabel: "1x1 stickers",
    width: 1,
    height: 1,
    paperLabel: "8.5 x 11 in Letter sheet",
    presetId: "cricut-letter",
    useCase: "freebies, envelope seals, small planner icons, logo dots, and packing extras",
    datePublished: "2026-05-12",
    dateModified: "2026-10-29",
  },
  {
    slug: "how-many-1-5x1-5-stickers-fit-on-a-8-5x11-sheet",
    stickerLabel: "1.5 x 1.5 in stickers",
    shortLabel: "1.5x1.5 stickers",
    width: 1.5,
    height: 1.5,
    paperLabel: "8.5 x 11 in Letter sheet",
    presetId: "cricut-letter",
    useCase: "mini die cuts, planner stickers, rewards, small brand marks, and sampler accents",
    datePublished: "2026-05-12",
    dateModified: "2026-10-29",
  },
  {
    slug: "how-many-2-5x2-5-stickers-fit-on-a-8-5x11-sheet",
    stickerLabel: "2.5 x 2.5 in stickers",
    shortLabel: "2.5x2.5 stickers",
    width: 2.5,
    height: 2.5,
    paperLabel: "8.5 x 11 in Letter sheet",
    presetId: "cricut-letter",
    useCase: "larger die cuts, shop logo stickers, bundle inserts, and character stickers",
    datePublished: "2026-05-12",
    dateModified: "2026-10-29",
  },
  {
    slug: "how-many-2x3-stickers-fit-on-a-8-5x11-sheet",
    stickerLabel: "2 x 3 in stickers",
    shortLabel: "2x3 stickers",
    width: 2,
    height: 3,
    paperLabel: "8.5 x 11 in Letter sheet",
    presetId: "cricut-letter",
    useCase: "label stickers, packaging labels, mini art prints, and rectangular product inserts",
    datePublished: "2026-05-12",
    dateModified: "2026-10-29",
  },
  {
    slug: "how-many-3x2-stickers-fit-on-a-8-5x11-sheet",
    stickerLabel: "3 x 2 in stickers",
    shortLabel: "3x2 stickers",
    width: 3,
    height: 2,
    paperLabel: "8.5 x 11 in Letter sheet",
    presetId: "cricut-letter",
    useCase: "wide labels, name stickers, branding strips, and landscape die cuts",
    datePublished: "2026-05-12",
    dateModified: "2026-10-29",
  },
  {
    slug: "how-many-2x2-stickers-fit-on-an-a4-sheet",
    stickerLabel: "2 x 2 in stickers",
    shortLabel: "2x2 stickers",
    width: 2,
    height: 2,
    paperLabel: "A4 sheet",
    presetId: "cricut-a4",
    useCase: "round logo stickers, planner die cuts, Etsy sampler sheets, and small shop inserts",
    datePublished: "2026-05-12",
    dateModified: "2026-10-29",
  },
  {
    slug: "how-many-3x3-stickers-fit-on-an-a4-sheet",
    stickerLabel: "3 x 3 in stickers",
    shortLabel: "3x3 stickers",
    width: 3,
    height: 3,
    paperLabel: "A4 sheet",
    presetId: "cricut-a4",
    useCase: "premium die cuts, laptop stickers, water bottle stickers, and larger Etsy singles",
    datePublished: "2026-05-12",
    dateModified: "2026-10-29",
  },
];

export function countCalculatorPath(slug: string) {
  return `/calculators/${slug}/`;
}

export function getStickerCountPage(slug: string) {
  return stickerCountPages.find((page) => page.slug === slug);
}

export function relatedStickerCountPages(currentSlug: string, limit = 4) {
  return stickerCountPages.filter((page) => page.slug !== currentSlug).slice(0, limit);
}

export function getStickerCountResult(page: StickerCountPage): StickerCountResult {
  const preset = SHEET_PRESETS.find((item) => item.id === page.presetId);

  if (!preset) {
    throw new Error(`Sheet preset not found: ${page.presetId}`);
  }

  const pack = packStickers(
    [
      {
        id: "sticker",
        name: page.shortLabel,
        width: page.width,
        height: page.height,
        quantity: 400,
        color: "#2bb3a3",
      },
    ],
    {
      preset,
      ...countSettings,
      maxSheets: 1,
    },
  );

  return {
    preset,
    pack,
    footprintWidth: round(page.width + countSettings.bleed * 2),
    footprintHeight: round(page.height + countSettings.bleed * 2),
  };
}

export function stickerCountTitle(page: StickerCountPage) {
  const stickerLabel = page.shortLabel.replace("stickers", "Stickers");
  const paperLabel = page.paperLabel.replace(/ sheet$/, " Sheet");

  return `How Many ${stickerLabel} Fit on ${paperLabel}?`;
}

export function stickerCountDescription(page: StickerCountPage) {
  const result = getStickerCountResult(page);

  return `Calculate how many ${page.stickerLabel} fit on ${page.paperLabel} with bleed, gap, Cricut cuttable area, and rotation. Practical count: ${result.pack.totalPlaced} stickers per sheet.`;
}

export function countPlannerHref(page: StickerCountPage) {
  const result = getStickerCountResult(page);
  return plannerHref({ presetId: page.presetId, ...countSettings, items: [{ id: "sticker",
    name: page.shortLabel, width: page.width, height: page.height, quantity: Math.max(1, result.pack.totalPlaced), color: "#2bb3a3" }] });
}

export function stickerCountSchema(page: StickerCountPage) {
  const path = countCalculatorPath(page.slug);
  const result = getStickerCountResult(page);
  const answer = `${result.pack.totalPlaced} ${page.stickerLabel} fit on one ${page.paperLabel} with the ${result.preset.label} working area, ${countSettings.bleed} in bleed, ${countSettings.gap} in gap, ${countSettings.margin} in safety margin, and rotation enabled.`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": absoluteUrl(`${path}#webpage`),
        name: stickerCountTitle(page),
        description: stickerCountDescription(page),
        url: absoluteUrl(path),
        isPartOf: {
          "@id": absoluteUrl("/#website"),
        },
        publisher: {
          "@type": "Organization",
          name: siteName,
        },
      },
      {
        "@type": "FAQPage",
        "@id": absoluteUrl(`${path}#faq`),
        mainEntity: [
          {
            "@type": "Question",
            name: `How many ${page.shortLabel} fit on ${page.paperLabel}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: answer,
            },
          },
          {
            "@type": "Question",
            name: "Why can the sticker count be lower than rows times columns?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Bleed, gap, safety margin, registration marks, and cutter working area reduce the usable footprint. Those production settings matter more than the full paper size.",
            },
          },
        ],
      },
    ],
  };
}
