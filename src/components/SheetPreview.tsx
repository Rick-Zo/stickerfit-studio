import type { PackResult, SheetPreset } from "@/lib/sticker-packer";

export function SheetPreview({
  pack,
  preset,
  sheet,
}: {
  pack: PackResult;
  preset: SheetPreset;
  sheet?: PackResult["sheets"][number];
}) {
  const pageWidth = preset.pageWidth;
  const pageHeight = preset.pageHeight;

  return (
    <div className="sheet-preview" data-testid="sheet-preview">
      <svg viewBox={`0 0 ${pageWidth} ${pageHeight}`} role="img" aria-label="Sticker layout preview">
        <rect className="sheet-paper" x="0" y="0" width={pageWidth} height={pageHeight} rx="0.08" />
        <rect
          className="cut-area"
          x={pack.cutArea.x}
          y={pack.cutArea.y}
          width={pack.cutArea.width}
          height={pack.cutArea.height}
          rx="0.08"
        />
        {sheet?.stickers.map((sticker, index) => (
          <g key={`${sticker.itemId}-${index}`}>
            <rect
              className="sticker-shape"
              x={sticker.x}
              y={sticker.y}
              width={sticker.width}
              height={sticker.height}
              rx="0.08"
              style={{ fill: sticker.color }}
            />
            <text x={sticker.x + 0.08} y={sticker.y + 0.22}>
              {sticker.itemName}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
