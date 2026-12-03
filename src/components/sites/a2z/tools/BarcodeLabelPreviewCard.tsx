"use client";

import { useMemo } from "react";
import { formatINR } from "@/lib/tools/discountProfitEngine";
import {
  encodeBarcodeToMatrix,
  LabelDesignSettings,
  ValidatedBarcodeProduct,
} from "@/lib/tools/barcodeLabelEngine";

interface BarcodeLabelPreviewCardProps {
  product: ValidatedBarcodeProduct;
  settings: LabelDesignSettings;
  widthMm: number;
  heightMm: number;
  isPrintMode?: boolean;
}

export function BarcodeLabelPreviewCard({
  product,
  settings,
  widthMm,
  heightMm,
  isPrintMode = false,
}: BarcodeLabelPreviewCardProps) {
  const encoded = useMemo(() => {
    try {
      return encodeBarcodeToMatrix(product.barcodeValue, product.format, {
        barWidth: settings.barcodeBarWidth,
        barHeight: settings.barcodeHeightPx,
        showHumanReadable: settings.showHumanReadableValue,
      });
    } catch {
      return null;
    }
  }, [
    product.barcodeValue,
    product.format,
    settings.barcodeBarWidth,
    settings.barcodeHeightPx,
    settings.showHumanReadableValue,
  ]);

  const isCompact = heightMm <= 28 || widthMm <= 50;
  const alignClass =
    settings.textAlign === "left"
      ? "text-left items-start"
      : settings.textAlign === "right"
      ? "text-right items-end"
      : "text-center items-center";

  const barRects = useMemo(() => {
    if (!encoded || encoded.kind !== "1d" || !encoded.bits) return [];
    const rects: { x: number; w: number }[] = [];
    const bits = encoded.bits;
    let i = 0;
    while (i < bits.length) {
      if (bits[i] === "1") {
        let run = 1;
        while (i + run < bits.length && bits[i + run] === "1") run++;
        rects.push({ x: i, w: run });
        i += run;
      } else {
        i++;
      }
    }
    return rects;
  }, [encoded]);

  const qrRects = useMemo(() => {
    if (!encoded || encoded.kind !== "qr" || !encoded.qrSize || !encoded.qrModules) return [];
    const rects: { x: number; y: number }[] = [];
    const size = encoded.qrSize;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (encoded.qrModules[r * size + c]) {
          rects.push({ x: c, y: r });
        }
      }
    }
    return rects;
  }, [encoded]);

  const metaParts: string[] = [];
  if (settings.showSku && product.sku) metaParts.push(`SKU: ${product.sku}`);
  if (settings.showProductCode) metaParts.push(`Code: ${product.barcodeValue}`);

  const extraDates: string[] = [];
  if (product.batchNumber) extraDates.push(`Batch: ${product.batchNumber}`);
  if (product.manufacturingDate) extraDates.push(`Mfg: ${product.manufacturingDate}`);
  if (product.expiryDate) extraDates.push(`Exp: ${product.expiryDate}`);

  return (
    <div
      style={{
        width: `${widthMm}mm`,
        height: `${heightMm}mm`,
      }}
      className={`bg-white border border-[#CC8BA6] rounded-md overflow-hidden flex flex-col justify-between box-border select-none ${
        isCompact ? "p-[1.8mm]" : "p-[2.6mm]"
      } ${isPrintMode ? "break-inside-avoid print:border-[#999999]" : "shadow-[0_4px_14px_rgba(55,16,36,0.08)]"}`}
    >
      {/* Top Text Stack */}
      <div className={`w-full flex flex-col min-w-0 ${alignClass}`}>
        {settings.showBrand && product.brandName && (
          <div
            className={`w-full truncate font-bold uppercase tracking-wider text-[#723351] leading-none ${
              isCompact ? "text-[6.5pt] mb-[0.5mm]" : "text-[7pt] mb-[0.7mm]"
            }`}
          >
            {product.brandName}
          </div>
        )}

        {settings.showProductName && (
          <div
            className={`w-full truncate font-extrabold text-[#1A0812] leading-tight ${
              isCompact ? "text-[8pt]" : "text-[9.5pt]"
            }`}
          >
            {product.productName}
          </div>
        )}

        {product.description && !isCompact && (
          <div className="w-full truncate text-[6.8pt] text-[#551F3A] leading-tight mt-[0.3mm]">
            {product.description}
          </div>
        )}

        {metaParts.length > 0 && (
          <div
            className={`w-full truncate font-medium text-[#551F3A] leading-tight ${
              isCompact ? "text-[6pt]" : "text-[6.8pt]"
            }`}
          >
            {metaParts.join(" · ")}
          </div>
        )}

        {((settings.showMrp && product.mrp !== null) ||
          (settings.showSellingPrice && product.sellingPrice !== null)) && (
          <div
            className={`w-full truncate font-bold text-[#111111] leading-tight mt-[0.4mm] ${
              isCompact ? "text-[7.5pt]" : "text-[8.5pt]"
            }`}
          >
            {settings.showMrp && product.mrp !== null && (
              <span
                className={
                  settings.showSellingPrice &&
                  product.sellingPrice !== null &&
                  product.sellingPrice < product.mrp
                    ? "line-through text-[#723351] font-medium mr-1.5"
                    : "mr-1.5"
                }
              >
                MRP {formatINR(product.mrp)}
              </span>
            )}
            {settings.showSellingPrice && product.sellingPrice !== null && (
              <span>Price {formatINR(product.sellingPrice)}</span>
            )}
          </div>
        )}

        {extraDates.length > 0 && !isCompact && (
          <div className="w-full truncate text-[6pt] text-[#551F3A]/85 leading-tight mt-[0.3mm]">
            {extraDates.join(" | ")}
          </div>
        )}
      </div>

      {/* Barcode / QR Visual Area */}
      {encoded && (
        <div className="w-full flex-1 min-h-0 flex flex-col items-center justify-end overflow-hidden pt-[0.8mm]">
          {encoded.kind === "qr" && encoded.qrSize ? (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={`-2 -2 ${encoded.qrSize + 4} ${encoded.qrSize + 4}`}
                shapeRendering="crispEdges"
                className="h-full max-h-full w-auto max-w-full block"
                role="img"
                aria-label={`QR Code for ${encoded.value}`}
              >
                <rect
                  x={-2}
                  y={-2}
                  width={encoded.qrSize + 4}
                  height={encoded.qrSize + 4}
                  fill="#ffffff"
                />
                <g fill="#111111">
                  {qrRects.map((m, idx) => (
                    <rect key={idx} x={m.x} y={m.y} width={1} height={1} />
                  ))}
                </g>
              </svg>
              {settings.showHumanReadableValue && (
                <div className="w-full truncate text-center font-mono font-semibold text-[#111111] text-[6pt] leading-none mt-[0.4mm]">
                  {encoded.value}
                </div>
              )}
            </>
          ) : (
            encoded.bits && (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox={`-6 0 ${encoded.bits.length + 12} ${settings.barcodeHeightPx}`}
                  preserveAspectRatio="none"
                  shapeRendering="crispEdges"
                  style={{
                    width: `${Math.min(100, 62 + settings.barcodeBarWidth * 12)}%`,
                    height: isCompact ? "10mm" : `${Math.min(heightMm * 0.44, settings.barcodeHeightPx * 0.36)}mm`,
                  }}
                  className="max-w-full max-h-full block"
                  role="img"
                  aria-label={`${encoded.format} barcode for ${encoded.value}`}
                >
                  <rect
                    x={-6}
                    y={0}
                    width={encoded.bits.length + 12}
                    height={settings.barcodeHeightPx}
                    fill="#ffffff"
                  />
                  <g fill="#111111">
                    {barRects.map((bar, idx) => (
                      <rect
                        key={idx}
                        x={bar.x}
                        y={0}
                        width={bar.w}
                        height={settings.barcodeHeightPx}
                      />
                    ))}
                  </g>
                </svg>
                {settings.showHumanReadableValue && (
                  <div className="w-full truncate text-center font-mono font-semibold text-[#111111] text-[6.5pt] leading-none mt-[0.5mm]">
                    {encoded.value}
                  </div>
                )}
              </>
            )
          )}
        </div>
      )}
    </div>
  );
}
