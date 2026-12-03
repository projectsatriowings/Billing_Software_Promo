import { formatINR } from "./discountProfitEngine";
import {
  encodeBarcodeToMatrix,
  expandProductsByCopies,
  LabelDesignSettings,
  resolveLabelDimensionsMm,
  ValidatedBarcodeProduct,
} from "./barcodeLabelEngine";

const MM_TO_PT = 2.83465;

function toAsciiSafe(input: string): string {
  return input
    .replace(/₹/g, "Rs. ")
    .replace(/[–—]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/•/g, "*")
    .replace(/×/g, "x")
    .replace(/[^\x20-\x7E]/g, " ");
}

function pdfTextEscape(input: string): string {
  return toAsciiSafe(input)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function formatPdfINR(value: number): string {
  return formatINR(value, "Rs.");
}

export function generateLabelSheetPdfBytes(
  products: ValidatedBarcodeProduct[],
  settings: LabelDesignSettings
): Uint8Array {
  const expanded = expandProductsByCopies(products);
  const { widthMm, heightMm } = resolveLabelDimensionsMm(settings);
  const labelW = widthMm * MM_TO_PT;
  const labelH = heightMm * MM_TO_PT;

  const pageW = 595;
  const pageH = 842;
  const marginX = 24;
  const marginY = 28;
  const gap = 8;

  const usableW = pageW - marginX * 2;
  const usableH = pageH - marginY * 2;
  const cols = Math.max(1, Math.floor((usableW + gap) / (labelW + gap)));
  const rows = Math.max(1, Math.floor((usableH + gap) / (labelH + gap)));
  const perPage = cols * rows;

  const pageStreams: string[] = [];

  for (let pageStart = 0; pageStart < Math.max(1, expanded.length); pageStart += perPage) {
    const slice = expanded.slice(pageStart, pageStart + perPage);
    const cmds: string[] = [];

    slice.forEach((product, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = marginX + col * (labelW + gap);
      const topY = marginY + row * (labelH + gap);
      const bottomY = pageH - (topY + labelH);

      // Draw crisp label border
      cmds.push(
        `q 0.800 0.545 0.651 RG 0.60 w ${x.toFixed(2)} ${bottomY.toFixed(2)} ${labelW.toFixed(2)} ${labelH.toFixed(2)} re S Q`
      );

      const pad = 6;
      const innerW = Math.max(20, labelW - pad * 2);
      let curTop = topY + pad + 7;

      const drawLine = (textStr: string, font: "F1" | "F2", size: number, color = "0.216 0.063 0.141") => {
        if (curTop > topY + labelH - 4) return;
        let safe = toAsciiSafe(textStr);
        const maxChars = Math.max(6, Math.floor(innerW / (size * 0.52)));
        if (safe.length > maxChars) {
          safe = `${safe.slice(0, maxChars - 2)}..`;
        }
        const approxW = safe.length * size * 0.51;
        let tx = x + pad;
        if (settings.textAlign === "center") {
          tx = x + labelW / 2 - approxW / 2;
        } else if (settings.textAlign === "right") {
          tx = x + labelW - pad - approxW;
        }
        const py = pageH - curTop;
        cmds.push(
          `BT /${font} ${size.toFixed(1)} Tf ${color} rg 1 0 0 1 ${tx.toFixed(2)} ${py.toFixed(2)} Tm (${pdfTextEscape(safe)}) Tj ET`
        );
        curTop += size + 2.5;
      };

      if (settings.showBrand && product.brandName) {
        drawLine(product.brandName.toUpperCase(), "F2", 6.2, "0.447 0.200 0.318");
      }
      if (settings.showProductName && product.productName) {
        drawLine(product.productName, "F2", heightMm <= 28 ? 7.2 : 8.5);
      }

      // Meta line (SKU / Product Code)
      const metaParts: string[] = [];
      if (settings.showSku && product.sku) metaParts.push(`SKU: ${product.sku}`);
      if (settings.showProductCode) metaParts.push(`Code: ${product.barcodeValue}`);
      if (metaParts.length > 0) {
        drawLine(metaParts.join(" | "), "F1", 6.2, "0.333 0.122 0.227");
      }

      // Price line
      const priceParts: string[] = [];
      if (settings.showMrp && product.mrp !== null) {
        priceParts.push(`MRP: ${formatPdfINR(product.mrp)}`);
      }
      if (settings.showSellingPrice && product.sellingPrice !== null) {
        priceParts.push(`Price: ${formatPdfINR(product.sellingPrice)}`);
      }
      if (priceParts.length > 0) {
        drawLine(priceParts.join("  "), "F2", 7.2);
      }

      // Encode and draw vector barcode or QR code in remaining vertical space
      const remainingH = topY + labelH - pad - curTop - (settings.showHumanReadableValue ? 8 : 0);
      if (remainingH >= 12) {
        const encoded = encodeBarcodeToMatrix(product.barcodeValue, product.format, {
          barWidth: settings.barcodeBarWidth,
          barHeight: settings.barcodeHeightPx,
          showHumanReadable: settings.showHumanReadableValue,
        });

        if (encoded.kind === "qr" && encoded.qrSize && encoded.qrModules) {
          const qrSide = Math.min(remainingH, innerW * 0.55);
          const modSize = qrSide / encoded.qrSize;
          const qrX = x + labelW / 2 - qrSide / 2;
          const qrTop = curTop;

          cmds.push("q 0.067 0.067 0.067 rg");
          for (let r = 0; r < encoded.qrSize; r++) {
            for (let colIdx = 0; colIdx < encoded.qrSize; colIdx++) {
              if (encoded.qrModules[r * encoded.qrSize + colIdx]) {
                const mx = qrX + colIdx * modSize;
                const mBottom = pageH - (qrTop + (r + 1) * modSize);
                cmds.push(
                  `${mx.toFixed(2)} ${mBottom.toFixed(2)} ${modSize.toFixed(2)} ${modSize.toFixed(2)} re f`
                );
              }
            }
          }
          cmds.push("Q");
          curTop = qrTop + qrSide + 8;
        } else if (encoded.bits) {
          const bits = encoded.bits;
          const barW = Math.min(innerW * 0.9, labelW - pad * 2);
          const modW = barW / bits.length;
          const barH = Math.min(remainingH, settings.barcodeHeightPx * 0.55);
          const bx = x + labelW / 2 - barW / 2;
          const bBottom = pageH - (curTop + barH);

          cmds.push("q 0.067 0.067 0.067 rg");
          let i = 0;
          while (i < bits.length) {
            if (bits[i] === "1") {
              let run = 1;
              while (i + run < bits.length && bits[i + run] === "1") run++;
              cmds.push(
                `${(bx + i * modW).toFixed(2)} ${bBottom.toFixed(2)} ${(run * modW).toFixed(2)} ${barH.toFixed(2)} re f`
              );
              i += run;
            } else {
              i++;
            }
          }
          cmds.push("Q");
          curTop += barH + 8;
        }

        if (settings.showHumanReadableValue) {
          const hrSize = 6.2;
          const safeVal = toAsciiSafe(product.barcodeValue);
          const approxW = safeVal.length * hrSize * 0.51;
          const hx = x + labelW / 2 - approxW / 2;
          const hy = pageH - Math.min(curTop, topY + labelH - 3);
          cmds.push(
            `BT /F1 ${hrSize.toFixed(1)} Tf 0.067 0.067 0.067 rg 1 0 0 1 ${hx.toFixed(2)} ${hy.toFixed(2)} Tm (${pdfTextEscape(safeVal)}) Tj ET`
          );
        }
      }
    });

    pageStreams.push(cmds.join("\n"));
  }

  const encoder = new TextEncoder();
  // Objects:
  // 1: Catalog
  // 2: Pages
  // 3: Font F1 (Helvetica)
  // 4: Font F2 (Helvetica-Bold)
  // Then for each page i: Page object (5 + 2*i) and Stream object (6 + 2*i)
  const pageObjIds: number[] = [];
  const objects: string[] = [];

  pageStreams.forEach((_, idx) => {
    pageObjIds.push(5 + idx * 2);
  });

  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageObjIds.length} >>\nendobj\n`
  );
  objects.push(
    "3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n"
  );
  objects.push(
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n"
  );

  pageStreams.forEach((streamStr, idx) => {
    const pageId = 5 + idx * 2;
    const contentId = 6 + idx * 2;
    const len = encoder.encode(streamStr).length;
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentId} 0 obj\n<< /Length ${len} >>\nstream\n${streamStr}\nendstream\nendobj\n`
    );
  });

  const header = "%PDF-1.4\n";
  const parts: Uint8Array[] = [encoder.encode(header)];
  const offsets: number[] = [0];
  let currentOffset = parts[0].length;

  for (const obj of objects) {
    offsets.push(currentOffset);
    const encodedObj = encoder.encode(obj);
    parts.push(encodedObj);
    currentOffset += encodedObj.length;
  }

  const xrefOffset = currentOffset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    xref += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  parts.push(encoder.encode(xref + trailer));

  const totalLength = parts.reduce((sum, p) => sum + p.length, 0);
  const output = new Uint8Array(totalLength);
  let pos = 0;
  for (const part of parts) {
    output.set(part, pos);
    pos += part.length;
  }
  return output;
}

export function downloadLabelSheetPdf(
  products: ValidatedBarcodeProduct[],
  settings: LabelDesignSettings
): void {
  const bytes = generateLabelSheetPdfBytes(products, settings);
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "atriowings-barcode-labels.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadBarcodeSvg(svgMarkup: string, value: string): void {
  const safeSlug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `barcode-${safeSlug || "code"}.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadBarcodePng(
  svgMarkup: string,
  value: string,
  isQr: boolean
): Promise<void> {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      const scale = 3;
      const naturalW = img.naturalWidth || (isQr ? 240 : 420);
      const naturalH = img.naturalHeight || (isQr ? 240 : 140);
      const canvas = document.createElement("canvas");
      canvas.width = naturalW * scale;
      canvas.height = naturalH * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("Canvas 2D context unavailable."));
        return;
      }
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) {
          reject(new Error("Could not export PNG."));
          return;
        }
        const pngUrl = URL.createObjectURL(pngBlob);
        const safeSlug = value
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "")
          .slice(0, 40);
        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = `barcode-${safeSlug || "code"}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
        resolve();
      }, "image/png");
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load generated barcode SVG for PNG export."));
    };

    img.src = url;
  });
}
