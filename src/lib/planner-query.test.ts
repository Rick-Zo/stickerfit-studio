import { expect, it } from "vitest";
import { parsePlannerQuery, plannerHref } from "./planner-query";
import { calculateProfit, packStickers, SHEET_PRESETS } from "./sticker-packer";

it("restores the public 30-sticker quote and ignores overrides to the example", () => {
  const recipe = parsePlannerQuery(new URLSearchParams("example=batch-30&quantity=1&salePrice=500&shippingCost=3"));
  expect(recipe).toMatchObject({
    presetId: "cricut-letter", items: [{ width: 2, height: 2, quantity: 30 }],
    bleed: 0.06, gap: 0.08, margin: 0.05, allowRotation: true,
    costs: { saleBasis: "order", salePrice: 20, fixedFee: 0.45, shippingCost: 0, shippingCharged: 0 },
  });
  if (!recipe?.costs) throw new Error("Missing example costs");
  const pack = packStickers(recipe.items, { ...recipe, preset: SHEET_PRESETS[0] });
  expect(pack.sheets).toHaveLength(3);
  expect(calculateProfit(pack, recipe.costs)).toMatchObject({ revenue: 20, cost: 10.45, grossProfit: 9.55 });
  expect(calculateProfit(pack, { ...recipe.costs, shippingCost: 3 }).grossProfit).toBe(6.55);
});

it("keeps regular planner links free of price or cost parameters", () => {
  const recipe = parsePlannerQuery(new URLSearchParams("width=2&height=2&example=unknown&salePrice=120"));
  expect(recipe?.costs).toBeUndefined();
  expect(parsePlannerQuery(new URLSearchParams("example=unknown"))).toBeUndefined();
  const example = parsePlannerQuery(new URLSearchParams("example=batch-30"));
  if (!example?.costs) throw new Error("Missing example costs");
  const link = plannerHref({ ...example, costs: { ...example.costs, salePrice: 123.45 } });
  expect(link).not.toMatch(/123\.45|salePrice|costs|example/);
});

it("preserves the count page dimensions and production assumptions when opening the planner", () => {
  const recipe = { presetId: "cricut-a4", bleed: 0.03, gap: 0.1, margin: 0.08, allowRotation: false,
    items: [{ id: "test", name: "Example", width: 2, height: 3, quantity: 8, color: "#2bb3a3" }] };
  const url = new URL(plannerHref(recipe), "https://sticker-fit.com");
  expect(parsePlannerQuery(url.searchParams)).toMatchObject({ ...recipe, items: [{ width: 2, height: 3, quantity: 8 }] });
  expect(url.hash).toBe("#planner");
});

it("rejects invalid sizes and bounds external recipe values", () => {
  expect(parsePlannerQuery(new URLSearchParams("width=Infinity&height=2"))).toBeUndefined();
  expect(parsePlannerQuery(new URLSearchParams("width=-2&height=2"))).toBeUndefined();
  expect(parsePlannerQuery(new URLSearchParams("width=2&height=2&preset=unknown&quantity=999999&gap=-4"))).toMatchObject({ presetId: "cricut-letter", gap: 0.08, items: [{ quantity: 12 }] });
});
