import { SHEET_PRESETS, type CostSettings, type StickerItem } from "./sticker-packer";

export const batchExample = {
  id: "batch-30",
  items: [{ id: "sample", name: "2 in sample sticker", width: 2, height: 2, quantity: 30, color: "#2bb3a3" }],
  settings: { preset: SHEET_PRESETS[0], bleed: 0.06, gap: 0.08, margin: 0.05, allowRotation: true },
  costs: {
    saleBasis: "order", salePrice: 20, materialCostPerSheet: 1, inkCostPerSheet: 0.5,
    laborMinutesPerSheet: 3, laborRatePerHour: 20, packagingCost: 0.5, platformFeePercent: 10,
    fixedFee: 0.45, shippingCost: 0, shippingCharged: 0,
  } satisfies CostSettings,
};

export type PlannerRecipe = {
  presetId: string;
  items: StickerItem[];
  bleed: number;
  gap: number;
  margin: number;
  allowRotation: boolean;
  costs?: CostSettings;
};

export function parsePlannerQuery(params: Pick<URLSearchParams, "get">): PlannerRecipe | undefined {
  // Only a named public example can supply costs. Keep shop inputs out of URLs.
  if (params.get("example") === batchExample.id) {
    const { preset, ...layout } = batchExample.settings;
    return { ...layout, presetId: preset.id, items: batchExample.items, costs: batchExample.costs };
  }

  const number = (key: string, fallback: number, min: number, max: number) => {
    const raw = params.get(key);
    const value = raw === null || raw.trim() === "" ? fallback : Number(raw);
    return Number.isFinite(value) && value >= min && value <= max ? value : fallback;
  };
  const width = number("width", 0, 0.1, 8);
  const height = number("height", 0, 0.1, 10);
  if (!width || !height) return undefined;
  const presetId = params.get("preset") ?? "cricut-letter";
  return {
    presetId: SHEET_PRESETS.some((preset) => preset.id === presetId) ? presetId : "cricut-letter",
    items: [{ id: "search-sticker", name: `${width} x ${height} in sticker`, width, height,
      quantity: Math.floor(number("quantity", 12, 1, 500)), color: "#2bb3a3" }],
    bleed: number("bleed", 0.06, 0, 0.25),
    gap: number("gap", 0.08, 0, 0.35),
    margin: number("margin", 0.05, 0, 0.4),
    allowRotation: params.get("rotation") !== "false",
  };
}

export function plannerHref(recipe: PlannerRecipe) {
  const item = recipe.items[0];
  const params = new URLSearchParams({ preset: recipe.presetId, width: String(item.width),
    height: String(item.height), quantity: String(item.quantity), bleed: String(recipe.bleed),
    gap: String(recipe.gap), margin: String(recipe.margin), rotation: String(recipe.allowRotation) });
  return `/?${params.toString()}#planner`;
}
