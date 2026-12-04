import { formatIndianNumber, formatINR } from "./discountProfitEngine";
import {
  formatDays,
  formatUnits,
  getStockStatusMeta,
  SmartReorderResult,
} from "./smartReorderEngine";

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

function wrapText(text: string, maxChars: number): string[] {
  const words = toAsciiSafe(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function rgb(r: number, g: number, b: number): string {
  return `${(r / 255).toFixed(3)} ${(g / 255).toFixed(3)} ${(b / 255).toFixed(3)}`;
}

class PdfCanvas {
  private commands: string[] = [];
  private readonly pageHeight = 842;

  private py(topY: number): number {
    return this.pageHeight - topY;
  }

  fillRect(x: number, topY: number, width: number, height: number, color: [number, number, number]) {
    const bottomY = this.py(topY + height);
    this.commands.push(
      `q ${rgb(...color)} rg ${x.toFixed(2)} ${bottomY.toFixed(2)} ${width.toFixed(2)} ${height.toFixed(2)} re f Q`
    );
  }

  strokeRect(
    x: number,
    topY: number,
    width: number,
    height: number,
    color: [number, number, number],
    lineWidth = 0.75
  ) {
    const bottomY = this.py(topY + height);
    this.commands.push(
      `q ${rgb(...color)} RG ${lineWidth.toFixed(2)} w ${x.toFixed(2)} ${bottomY.toFixed(2)} ${width.toFixed(2)} ${height.toFixed(2)} re S Q`
    );
  }

  line(
    x1: number,
    topY1: number,
    x2: number,
    topY2: number,
    color: [number, number, number],
    lineWidth = 0.75
  ) {
    this.commands.push(
      `q ${rgb(...color)} RG ${lineWidth.toFixed(2)} w ${x1.toFixed(2)} ${this.py(topY1).toFixed(2)} m ${x2.toFixed(2)} ${this.py(topY2).toFixed(2)} l S Q`
    );
  }

  text(
    str: string,
    x: number,
    topY: number,
    options: {
      font?: "F1" | "F2";
      size?: number;
      color?: [number, number, number];
      align?: "left" | "right";
      maxChars?: number;
    } = {}
  ) {
    const font = options.font ?? "F1";
    const size = options.size ?? 10;
    const color = options.color ?? [55, 16, 36];
    let safe = toAsciiSafe(str);
    if (options.maxChars && safe.length > options.maxChars) {
      safe = `${safe.slice(0, Math.max(1, options.maxChars - 3))}...`;
    }
    const approxWidth = safe.length * size * 0.51;
    const drawX = options.align === "right" ? x - approxWidth : x;

    this.commands.push(
      `BT /${font} ${size.toFixed(1)} Tf ${rgb(...color)} rg 1 0 0 1 ${drawX.toFixed(2)} ${this.py(topY).toFixed(2)} Tm (${pdfTextEscape(safe)}) Tj ET`
    );
  }

  buildStream(): string {
    return this.commands.join("\n");
  }
}

export function generateSmartReorderPdfBytes(
  result: SmartReorderResult,
  dateLabel: string
): Uint8Array {
  const c = new PdfCanvas();

  const ESPRESSO: [number, number, number] = [55, 16, 36];
  const BERRY: [number, number, number] = [144, 76, 107];
  const PLUM: [number, number, number] = [114, 51, 81];
  const WINE: [number, number, number] = [85, 31, 58];
  const BLUSH: [number, number, number] = [233, 177, 200];
  const SOFT_PINK: [number, number, number] = [249, 238, 243];
  const WHITE: [number, number, number] = [255, 255, 255];

  const STATUS_COLORS: Record<
    SmartReorderResult["status"],
    { bg: [number, number, number]; border: [number, number, number]; text: [number, number, number] }
  > = {
    "reorder-now": {
      bg: [254, 242, 242],
      border: [220, 38, 38],
      text: [153, 27, 27],
    },
    "reorder-soon": {
      bg: [255, 251, 235],
      border: [245, 158, 11],
      text: [146, 64, 14],
    },
    "stock-healthy": {
      bg: [236, 253, 245],
      border: [16, 185, 129],
      text: [6, 95, 70],
    },
    "no-sales-data": {
      bg: [249, 238, 243],
      border: [204, 139, 166],
      text: [85, 31, 58],
    },
  };

  // Header Banner
  c.fillRect(0, 0, 595, 82, ESPRESSO);
  c.fillRect(0, 78, 595, 4, BERRY);
  c.text("ATRIOWINGS BILLING SOFTWARE", 40, 26, {
    font: "F2",
    size: 9.5,
    color: BLUSH,
  });
  c.text("Smart Reorder Planner Report", 40, 50, {
    font: "F2",
    size: 18,
    color: WHITE,
  });
  c.text(`Date: ${dateLabel}`, 555, 28, {
    font: "F1",
    size: 9,
    color: BLUSH,
    align: "right",
  });
  c.text("Free Business Utility", 555, 48, {
    font: "F1",
    size: 9,
    color: WHITE,
    align: "right",
  });

  // Product & Status Banner
  const statusMeta = getStockStatusMeta(result.status);
  const sColor = STATUS_COLORS[result.status];

  c.fillRect(40, 96, 515, 58, sColor.bg);
  c.strokeRect(40, 96, 515, 58, sColor.border, 0.9);
  c.text(`Product: ${result.productName}`, 52, 115, {
    font: "F2",
    size: 12,
    color: ESPRESSO,
    maxChars: 48,
  });
  c.text(`STATUS: ${statusMeta.label.toUpperCase()}`, 543, 115, {
    font: "F2",
    size: 10,
    color: sColor.text,
    align: "right",
  });
  c.text(statusMeta.summary, 52, 136, {
    font: "F1",
    size: 8.5,
    color: sColor.text,
    maxChars: 95,
  });

  // Key Result Cards (6 cards in 3x2)
  c.text("Reorder Recommendation Summary", 40, 178, {
    font: "F2",
    size: 12,
    color: ESPRESSO,
  });

  const recQtyDisplay =
    result.status === "no-sales-data"
      ? "Not Recommended"
      : `${formatUnits(result.finalRecommendedQuantity)} units`;
  const costDisplay =
    result.estimatedPurchaseCost !== null
      ? formatPdfINR(result.estimatedPurchaseCost)
      : "Not provided";

  const cards = [
    { label: "Current Stock", value: `${formatUnits(result.currentStock)} units` },
    { label: "Reorder Point", value: `${formatUnits(result.reorderPoint)} units` },
    { label: "Days Remaining", value: formatDays(result.daysOfStockRemaining) },
    { label: "Recommended Order Qty", value: recQtyDisplay },
    { label: "Estimated Purchase Cost", value: costDisplay },
    { label: "Stock Health Status", value: statusMeta.label },
  ];

  cards.forEach((card, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 40 + col * 175;
    const y = 188 + row * 54;
    c.fillRect(x, y, 165, 46, SOFT_PINK);
    c.strokeRect(x, y, 165, 46, BLUSH, 0.75);
    c.text(card.label, x + 10, y + 15, { font: "F1", size: 8, color: PLUM, maxChars: 28 });
    c.text(card.value, x + 10, y + 34, { font: "F2", size: 11.5, color: ESPRESSO, maxChars: 23 });
  });

  // Dynamic Explanation Box
  let cursorY = 316;
  c.text("Why This Quantity Is Recommended", 40, cursorY, {
    font: "F2",
    size: 11.5,
    color: ESPRESSO,
  });
  cursorY += 8;

  const explanationLines = wrapText(result.explanation, 94);
  const expBoxH = Math.max(44, explanationLines.length * 14 + 16);
  c.fillRect(40, cursorY, 515, expBoxH, WHITE);
  c.strokeRect(40, cursorY, 515, expBoxH, BLUSH, 0.8);
  explanationLines.forEach((lineStr, idx) => {
    c.text(lineStr, 52, cursorY + 18 + idx * 14, {
      font: "F1",
      size: 9,
      color: WINE,
    });
  });

  // Input & Calculation Parameters Table
  cursorY += expBoxH + 22;
  c.text("Calculation Inputs & Supplier Constraints", 40, cursorY, {
    font: "F2",
    size: 11.5,
    color: ESPRESSO,
  });
  cursorY += 8;

  c.fillRect(40, cursorY, 515, 22, ESPRESSO);
  c.text("Parameter", 52, cursorY + 14, { font: "F2", size: 9, color: WHITE });
  c.text("Value", 543, cursorY + 14, { font: "F2", size: 9, color: WHITE, align: "right" });
  cursorY += 22;

  const paramRows: [string, string][] = [
    ["Average Daily Sales", `${formatUnits(result.averageDailySales)} units/day`],
    ["Supplier Lead Time", `${formatIndianNumber(result.leadTimeDays)} days`],
    ["Lead Time Demand (Daily Sales x Lead Time)", `${formatUnits(result.leadTimeDemand)} units`],
    ["Safety Stock", `${formatUnits(result.safetyStock)} units`],
    ["Desired Coverage After Reorder", `${formatIndianNumber(result.desiredCoverageDays)} days`],
    ["Target Stock Level (Coverage + Safety)", `${formatUnits(result.targetStock)} units`],
    [
      "Minimum Stock Level (Reference)",
      result.minimumStockLevel !== null ? `${formatUnits(result.minimumStockLevel)} units` : "Not set",
    ],
    [
      "Purchase Price Per Unit",
      result.purchasePrice !== null ? formatPdfINR(result.purchasePrice) : "Not provided",
    ],
    [
      "Minimum Order Quantity (MOQ)",
      result.minimumOrderQuantity !== null ? `${formatUnits(result.minimumOrderQuantity)} units` : "None",
    ],
    [
      "Pack Size / Order Multiple",
      result.packSize !== null ? `${formatUnits(result.packSize)} units` : "None",
    ],
    [
      "Base Recommended Quantity (Before Constraints)",
      `${formatUnits(result.baseRecommendedQuantity)} units`,
    ],
  ];

  paramRows.forEach((row, idx) => {
    if (idx % 2 === 1) {
      c.fillRect(40, cursorY, 515, 20, SOFT_PINK);
    }
    c.strokeRect(40, cursorY, 515, 20, BLUSH, 0.5);
    c.text(row[0], 52, cursorY + 13, { font: "F1", size: 8.8, color: ESPRESSO });
    c.text(row[1], 543, cursorY + 13, {
      font: "F2",
      size: 8.8,
      color: WINE,
      align: "right",
    });
    cursorY += 20;
  });

  // Footer
  c.line(40, 804, 555, 804, BLUSH, 0.75);
  c.text("Generated by Atriowings Tools - Smart Reorder Planner (ATRIOWINGS BILLING SOFTWARE)", 40, 818, {
    font: "F1",
    size: 8,
    color: PLUM,
  });
  c.text("All calculations performed locally in your browser.", 555, 818, {
    font: "F1",
    size: 8,
    color: PLUM,
    align: "right",
  });

  const streamContent = c.buildStream();
  const encoder = new TextEncoder();
  const streamBytesLength = encoder.encode(streamContent).length;

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n",
    `6 0 obj\n<< /Length ${streamBytesLength} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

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

export function downloadSmartReorderPdf(
  result: SmartReorderResult,
  dateLabel: string
): void {
  const bytes = generateSmartReorderPdfBytes(result, dateLabel);
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  const safeSlug = result.productName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 36);
  const fileName = `atriowings-smart-reorder-${safeSlug || "plan"}.pdf`;

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
