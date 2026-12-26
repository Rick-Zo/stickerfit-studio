"use client";

import {
  BadgeDollarSign,
  Copy,
  Download,
  FileSpreadsheet,
  Layers,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { PlannerRecipe } from "@/lib/planner-query";
import { trackEvent } from "@/lib/analytics";
import { ProductOffer } from "./ProductOffer";
import { SheetPreview } from "./SheetPreview";
import {
  buildCsv,
  buildSvg,
  calculateProfit,
  DEFAULT_COSTS,
  DEFAULT_ITEMS,
  packStickers,
  SHEET_PRESETS,
  type CostSettings,
  type StickerItem,
} from "@/lib/sticker-packer";

const colorSwatches = ["#2bb3a3", "#e56b5d", "#f2b84b", "#5f8dd3", "#90be6d", "#9d6fe0"];

type DownloadKind = "svg" | "csv";

export function StickerPlanner({ initialRecipe, pricingFirst = false }: { initialRecipe?: PlannerRecipe; pricingFirst?: boolean }) {
  const [presetId, setPresetId] = useState(initialRecipe?.presetId ?? SHEET_PRESETS[0].id);
  const [items, setItems] = useState<StickerItem[]>(initialRecipe?.items ?? DEFAULT_ITEMS);
  const [bleed, setBleed] = useState(initialRecipe?.bleed ?? 0.06);
  const [gap, setGap] = useState(initialRecipe?.gap ?? 0.08);
  const [margin, setMargin] = useState(initialRecipe?.margin ?? 0.05);
  const [allowRotation, setAllowRotation] = useState(initialRecipe?.allowRotation ?? true);
  const [costs, setCosts] = useState<CostSettings>(initialRecipe?.costs ?? DEFAULT_COSTS);
  const [activeSheet, setActiveSheet] = useState(0);
  const [copied, setCopied] = useState(false);
  const [edited, setEdited] = useState(false);

  const preset = SHEET_PRESETS.find((sheet) => sheet.id === presetId) ?? SHEET_PRESETS[0];
  const pack = useMemo(
    () =>
      packStickers(items, {
        preset,
        bleed,
        gap,
        margin,
        allowRotation,
      }),
    [allowRotation, bleed, gap, items, margin, preset],
  );
  const profit = useMemo(() => calculateProfit(pack, costs), [costs, pack]);
  const currentSheet = pack.sheets[Math.min(activeSheet, Math.max(0, pack.sheets.length - 1))];
  useEffect(() => {
    if (edited && pack.totalPlaced > 0 && pack.totalPlaced === pack.totalRequested) trackEvent("calculator_used", pricingFirst ? "pricing_tool" : "planner");
  }, [edited, pack.totalPlaced, pack.totalRequested, pricingFirst]);

  function updateItem(id: string, patch: Partial<StickerItem>) {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));
    setActiveSheet(0);
  }

  function addItem() {
    const color = colorSwatches[items.length % colorSwatches.length];
    setItems((current) => [
      ...current,
      {
        id: `item-${Date.now()}`,
        name: "New sticker",
        width: 1.5,
        height: 1.5,
        quantity: 10,
        color,
      },
    ]);
  }

  function removeItem(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  function download(kind: DownloadKind) {
    if (pack.totalPlaced === 0) return;
    trackEvent(kind === "svg" ? "export_svg" : "export_csv", pricingFirst ? "pricing_tool" : "planner");
    const data = kind === "svg" ? buildSvg(pack, preset) : buildCsv(pack);
    const type = kind === "svg" ? "image/svg+xml" : "text/csv";
    const url = URL.createObjectURL(new Blob([data], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = kind === "svg" ? "stickerfit-layout.svg" : "stickerfit-cut-list.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function copyBrief() {
    const brief = [
      `StickerFit production brief`,
      `Preset: ${preset.label}`,
      `Sheets: ${Math.max(1, pack.sheets.length)}`,
      `Placed: ${pack.totalPlaced}/${pack.totalRequested}`,
      `Coverage: ${Math.round(pack.coverage * 100)}%`,
      `Gross profit: $${profit.grossProfit.toFixed(2)} (${Math.round(profit.marginPercent * 100)}% margin)`,
    ].join("\n");

    await navigator.clipboard.writeText(brief);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section id="planner" className={`tool-shell${pricingFirst ? " tool-shell--pricing" : ""}`} aria-label="Sticker sheet planner" onChangeCapture={() => setEdited(true)}>
      <div className="workspace-panel controls-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Production setup</p>
            <h2>Sheet recipe</h2>
          </div>
          <Layers aria-hidden="true" />
        </div>

        <fieldset className="segmented-control" aria-label="Sheet preset">
          {SHEET_PRESETS.map((sheet) => (
            <label key={sheet.id} className={sheet.id === presetId ? "is-selected" : ""}>
              <input
                type="radio"
                name="preset"
                value={sheet.id}
                checked={sheet.id === presetId}
                onChange={() => {
                  setPresetId(sheet.id);
                  setActiveSheet(0);
                }}
              />
              <span>{sheet.label}</span>
            </label>
          ))}
        </fieldset>
        <p className="preset-note">{preset.note}</p>
        <p className="preset-note">Verify actual cut bounds in your cutting software before production. These Cricut presets do not support Joy 2.</p>

        <div className="settings-grid">
          <NumberInput label="Bleed" value={bleed} min={0} max={0.25} step={0.01} onChange={setBleed} suffix="in" />
          <NumberInput label="Gap" value={gap} min={0} max={0.35} step={0.01} onChange={setGap} suffix="in" />
          <NumberInput label="Safety margin" value={margin} min={0} max={0.4} step={0.01} onChange={setMargin} suffix="in" />
        </div>

        <label className="toggle-row">
          <input type="checkbox" checked={allowRotation} onChange={(event) => setAllowRotation(event.target.checked)} />
          <span>
            <strong>Allow rotation</strong>
            <small>Rotate labels when it improves yield.</small>
          </span>
        </label>

        <div className="item-toolbar">
          <h3>Sticker mix</h3>
          <button className="icon-button" type="button" onClick={addItem} aria-label="Add sticker item" title="Add item">
            <Plus size={18} />
          </button>
        </div>

        <div className="item-list">
          {items.map((item) => (
            <article className="item-card" key={item.id}>
              <div className="item-card__top">
                <input
                  aria-label="Sticker name"
                  className="text-field"
                  value={item.name}
                  onChange={(event) => updateItem(item.id, { name: event.target.value })}
                />
                <button
                  className="icon-button danger"
                  type="button"
                  onClick={() => removeItem(item.id)}
                  disabled={items.length === 1}
                  aria-label={`Remove ${item.name}`}
                  title="Remove item"
                >
                  <Trash2 size={17} />
                </button>
              </div>
              <div className="settings-grid compact">
                <NumberInput label="W" value={item.width} min={0.1} max={8} step={0.05} onChange={(value) => updateItem(item.id, { width: value })} suffix="in" />
                <NumberInput label="H" value={item.height} min={0.1} max={10} step={0.05} onChange={(value) => updateItem(item.id, { height: value })} suffix="in" />
                <NumberInput label="Qty" value={item.quantity} min={1} max={400} step={1} onChange={(value) => updateItem(item.id, { quantity: value })} />
              </div>
              <div className="swatch-row" aria-label="Color swatches">
                {colorSwatches.map((color) => (
                  <button
                    className={color === item.color ? "swatch is-selected" : "swatch"}
                    style={{ backgroundColor: color }}
                    key={color}
                    type="button"
                    onClick={() => updateItem(item.id, { color })}
                    aria-label={`Use ${color}`}
                    title={color}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="workspace-panel preview-panel">
        <div className="panel-heading preview-heading">
          <div>
            <p className="eyebrow">Live nesting preview</p>
            <h2>{pack.sheets.length || 1} sheet plan</h2>
          </div>
          <div className="sheet-tabs" aria-label="Sheet pages">
            {(pack.sheets.length ? pack.sheets : [{ index: 1 }]).map((sheet, index) => (
              <button
                className={index === activeSheet ? "is-selected" : ""}
                key={sheet.index}
                type="button"
                onClick={() => setActiveSheet(index)}
              >
                {sheet.index}
              </button>
            ))}
          </div>
        </div>

        <SheetPreview pack={pack} preset={preset} sheet={currentSheet} />

        <div className="export-row">
          <button className="action-button" type="button" disabled={!pack.totalPlaced} onClick={() => download("svg")}>
            <Download size={18} />
            Export SVG
          </button>
          <button className="action-button" type="button" disabled={!pack.totalPlaced} onClick={() => download("csv")}>
            <FileSpreadsheet size={18} />
            Cut list CSV
          </button>
          <button className="action-button ghost" type="button" onClick={copyBrief}>
            <Copy size={18} />
            {copied ? "Copied" : "Copy brief"}
          </button>
        </div>
        <p className="preset-note">SVG exports contain layout boxes and labels, without your artwork or machine registration marks.</p>
      </div>

      <div id="profit-check" className="workspace-panel insights-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Yield and pricing</p>
            <h2>Profit check</h2>
          </div>
          <BadgeDollarSign aria-hidden="true" />
        </div>

        <div className="metric-grid">
          <Metric label="Placed" value={`${pack.totalPlaced}/${pack.totalRequested}`} />
          <Metric label="Coverage" value={`${Math.round(pack.coverage * 100)}%`} />
          <Metric label="Waste" value={`${pack.wasteArea.toFixed(1)} in²`} />
          <Metric label="Profit" value={`$${profit.grossProfit.toFixed(2)}`} tone={profit.grossProfit >= 0 ? "good" : "bad"} />
        </div>

        <div className="settings-grid pricing">
          <label className="number-field sale-basis">
            <span>Sell as</span>
            <select value={costs.saleBasis ?? "sheet"} onChange={(event) => setCosts((current) => ({ ...current, saleBasis: event.target.value as CostSettings["saleBasis"] }))}>
              <option value="order">One order / bundle</option>
              <option value="sheet">Per sheet sold</option>
              <option value="sticker">Per sticker sold</option>
            </select>
          </label>
          <NumberInput
            label={costs.saleBasis === "order" ? "Order / bundle price" : costs.saleBasis === "sticker" ? "Price per sticker" : "Price per sheet"}
            value={costs.salePrice}
            min={0}
            step={0.01}
            onChange={(value) => setCosts((current) => ({ ...current, salePrice: value }))}
            suffix="$"
          />
          <NumberInput
            label="Material"
            value={costs.materialCostPerSheet}
            min={0}
            max={20}
            step={0.05}
            onChange={(value) => setCosts((current) => ({ ...current, materialCostPerSheet: value }))}
            suffix="$"
          />
          <NumberInput
            label="Ink"
            value={costs.inkCostPerSheet}
            min={0}
            max={20}
            step={0.05}
            onChange={(value) => setCosts((current) => ({ ...current, inkCostPerSheet: value }))}
            suffix="$"
          />
          <NumberInput
            label="Platform fee"
            value={costs.platformFeePercent}
            min={0}
            max={40}
            step={0.5}
            onChange={(value) => setCosts((current) => ({ ...current, platformFeePercent: value }))}
            suffix="%"
          />
          <NumberInput label="Labor min / sheet" value={costs.laborMinutesPerSheet} min={0} max={120} step={1} suffix="min" onChange={(value) => setCosts((current) => ({ ...current, laborMinutesPerSheet: value }))} />
          <NumberInput label="Hourly labor rate" value={costs.laborRatePerHour} min={0} max={200} step={1} suffix="$" onChange={(value) => setCosts((current) => ({ ...current, laborRatePerHour: value }))} />
          <NumberInput label="Packaging / order" value={costs.packagingCost} min={0} max={50} step={0.05} suffix="$" onChange={(value) => setCosts((current) => ({ ...current, packagingCost: value }))} />
          <NumberInput label="Postage / order" value={costs.shippingCost ?? 0} min={0} max={100} step={0.1} suffix="$" onChange={(value) => setCosts((current) => ({ ...current, shippingCost: value }))} />
          <NumberInput label="Shipping charged" value={costs.shippingCharged ?? 0} min={0} max={100} step={0.1} suffix="$" onChange={(value) => setCosts((current) => ({ ...current, shippingCharged: value }))} />
          <NumberInput label="Fixed fees / order" value={costs.fixedFee ?? 0} min={0} max={50} step={0.05} suffix="$" onChange={(value) => setCosts((current) => ({ ...current, fixedFee: value }))} />
        </div>
        <p className="preset-note">One plan represents one customer order. Packaging, postage and fixed fees apply once. The percentage fee includes charged shipping; enter your own combined fee estimate. Taxes and advertising are excluded.</p>
        {pack.totalPlaced !== pack.totalRequested ? <p className="layout-warning" role="status">Some stickers do not fit. A complete order needs all items placed; check the layout before relying on profit.</p> : null}

        <dl className="profit-list">
          <div>
            <dt>Break-even price</dt>
            <dd>${profit.breakEvenPrice.toFixed(2)} / {costs.saleBasis === "order" ? "order" : costs.saleBasis === "sticker" ? "sticker" : "sheet"}</dd>
          </div>
          <div>
            <dt>Profit per sticker</dt>
            <dd>${profit.profitPerSticker.toFixed(2)}</dd>
          </div>
          <div>
            <dt>Margin</dt>
            <dd>{Math.round(profit.marginPercent * 100)}%</dd>
          </div>
        </dl>
        <details className="cost-breakdown">
          <summary>See cost breakdown</summary>
          <dl className="profit-list">
            <div><dt>Revenue including shipping</dt><dd>${profit.revenue.toFixed(2)}</dd></div>
            <div><dt>Paper and ink</dt><dd>${profit.materialsCost.toFixed(2)}</dd></div>
            <div><dt>Labor</dt><dd>${profit.laborCost.toFixed(2)}</dd></div>
            <div><dt>Packaging and postage</dt><dd>${(profit.packagingCost + profit.shippingCost).toFixed(2)}</dd></div>
            <div><dt>Percentage and fixed fees</dt><dd>${profit.platformFee.toFixed(2)}</dd></div>
          </dl>
        </details>
        <ProductOffer placement={pricingFirst ? "pricing_result" : "planner_result"} />

        <div className="suggestion-box">
          <div className="suggestion-title">
            <RotateCcw size={17} />
            Layout notes
          </div>
          <ul>
            {pack.suggestions.map((suggestion) => (
              <li key={suggestion}>{suggestion}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function NumberInput({
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max?: number;
  step: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="number-field">
      <span>{label}</span>
      <div>
        {suffix === "$" ? <b>$</b> : null}
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => {
            const next = Number(event.target.value);
            onChange(Number.isFinite(next) ? Math.min(max ?? Infinity, Math.max(min, next)) : min);
          }}
        />
        {suffix && suffix !== "$" ? <b>{suffix}</b> : null}
      </div>
    </label>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: "good" | "bad" }) {
  return (
    <div className={`metric ${tone ? `metric--${tone}` : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
