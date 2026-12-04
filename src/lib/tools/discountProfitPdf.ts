import {
  DiscountProfitResult,
  formatIndianNumber,
  formatINR,
  formatPercentage,
  getStatusDetails,
} from "./discountProfitEngine";

function toAsciiSafe(input: string): string {
  return input
    .replace(/₹/g, "Rs. ")
    .replace(/[–—]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/•/g, "*")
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

export function generateDiscountProfitPdfBytes(
  result: DiscountProfitResult,
  calculationDate: string
): Uint8Array {
  const c = new PdfCanvas();

  // Brand palette
  const ESPRESSO: [number, number, number] = [55, 16, 36];
  const BERRY: [number, number, number] = [144, 76, 107];
  const PLUM: [number, number, number] = [114, 51, 81];
  const WINE: [number, number, number] = [85, 31, 58];
  const BLUSH: [number, number, number] = [233, 177, 200];
  const SOFT_PINK: [number, number, number] = [249, 238, 243];
  const WHITE: [number, number, number] = [255, 255, 255];

  const STATUS_BG: Record<DiscountProfitResult["status"], [number, number, number]> = {
    profitable: [236, 253, 245],
    "break-even": [255, 251, 235],
    loss: [254, 242, 242],
  };
  const STATUS_BORDER: Record<DiscountProfitResult["status"], [number, number, number]> = {
    profitable: [16, 185, 129],
    "break-even": [245, 158, 11],
    loss: [220, 38, 38],
  };
  const STATUS_TEXT: Record<DiscountProfitResult["status"], [number, number, number]> = {
    profitable: [6, 95, 70],
    "break-even": [146, 64, 14],
    loss: [153, 27, 27],
  };

  // Header Banner
  c.fillRect(0, 0, 595, 86, ESPRESSO);
  c.fillRect(0, 82, 595, 4, BERRY);
  c.text("ATRIOWINGS BILLING SOFTWARE", 40, 28, {
    font: "F2",
    size: 9.5,
    color: BLUSH,
  });
  c.text("Discount & Profit Impact Analysis Report", 40, 52, {
    font: "F2",
    size: 18,
    color: WHITE,
  });
  c.text(`Date: ${calculationDate}`, 555, 30, {
    font: "F1",
    size: 9,
    color: BLUSH,
    align: "right",
  });
  c.text("Free Business Utility", 555, 50, {
    font: "F1",
    size: 9,
    color: WHITE,
    align: "right",
  });

  // Product & Input Summary Card
  c.fillRect(40, 102, 515, 68, SOFT_PINK);
  c.strokeRect(40, 102, 515, 68, BLUSH, 0.8);
  c.text(`Product: ${result.productName}`, 54, 122, {
    font: "F2",
    size: 12,
    color: ESPRESSO,
    maxChars: 55,
  });
  c.text(`Quantity: ${formatIndianNumber(result.quantity)} unit(s)`, 541, 122, {
    font: "F2",
    size: 10.5,
    color: PLUM,
    align: "right",
  });
  c.text(
    `Purchase Cost: ${formatPdfINR(result.purchaseCost)}   |   Original Price: ${formatPdfINR(result.originalSellingPrice)}   |   Discount: ${formatPercentage(result.discountPercentage)}`,
    54,
    148,
    { font: "F1", size: 9.5, color: WINE }
  );

  // Status Indicator Box
  const statusDetails = getStatusDetails(result);
  c.fillRect(40, 182, 515, 44, STATUS_BG[result.status]);
  c.strokeRect(40, 182, 515, 44, STATUS_BORDER[result.status], 0.9);
  c.text(`STATUS: ${statusDetails.label.toUpperCase()} - ${statusDetails.headline}`, 54, 200, {
    font: "F2",
    size: 10.5,
    color: STATUS_TEXT[result.status],
    maxChars: 78,
  });
  c.text(statusDetails.explanation, 54, 216, {
    font: "F1",
    size: 8.5,
    color: STATUS_TEXT[result.status],
    maxChars: 96,
  });

  // Primary Metrics Grid (6 cards in 3x2)
  c.text("Key Financial Results", 40, 248, { font: "F2", size: 12, color: ESPRESSO });
  const cards = [
    { label: "Original Selling Price", value: formatPdfINR(result.originalSellingPrice) },
    { label: "Discount Amount / Unit", value: formatPdfINR(result.discountAmount) },
    { label: "Final Selling Price", value: formatPdfINR(result.discountedSellingPrice) },
    { label: "Profit / Unit After Discount", value: formatPdfINR(result.profitAfterDiscount) },
    { label: "Profit Margin After Discount", value: formatPercentage(result.newProfitMargin, "N/A") },
    {
      label: `Total Profit (${formatIndianNumber(result.quantity)} units)`,
      value: formatPdfINR(result.totalProfitAfterDiscount),
    },
  ];

  const cardW = 165;
  const cardH = 44;
  const gapX = 10;
  const gapY = 8;
  cards.forEach((card, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 40 + col * (cardW + gapX);
    const y = 258 + row * (cardH + gapY);
    c.fillRect(x, y, cardW, cardH, WHITE);
    c.strokeRect(x, y, cardW, cardH, BLUSH, 0.75);
    c.text(card.label, x + 10, y + 15, { font: "F1", size: 8, color: PLUM, maxChars: 30 });
    c.text(card.value, x + 10, y + 33, { font: "F2", size: 12, color: ESPRESSO, maxChars: 22 });
  });

  // Before vs After Discount Comparison Table
  let cursorY = 382;
  c.text("Before vs After Discount Comparison", 40, cursorY, {
    font: "F2",
    size: 12,
    color: ESPRESSO,
  });
  cursorY += 10;

  c.fillRect(40, cursorY, 515, 24, ESPRESSO);
  c.text("Particulars", 52, cursorY + 15, { font: "F2", size: 9.5, color: WHITE });
  c.text("Before Discount", 365, cursorY + 15, {
    font: "F2",
    size: 9.5,
    color: WHITE,
    align: "right",
  });
  c.text("After Discount", 542, cursorY + 15, {
    font: "F2",
    size: 9.5,
    color: WHITE,
    align: "right",
  });
  cursorY += 24;

  const beforeAfterRows = [
    ["Selling Price (Per Unit)", formatPdfINR(result.originalSellingPrice), formatPdfINR(result.discountedSellingPrice)],
    ["Purchase Cost (Per Unit)", formatPdfINR(result.purchaseCost), formatPdfINR(result.purchaseCost)],
    ["Profit Per Unit", formatPdfINR(result.originalProfitPerUnit), formatPdfINR(result.profitAfterDiscount)],
    [
      "Profit Margin (%)",
      formatPercentage(result.originalProfitMargin, "N/A"),
      formatPercentage(result.newProfitMargin, "N/A"),
    ],
    [
      "Markup (%)",
      formatPercentage(result.originalMarkup, "N/A"),
      formatPercentage(result.newMarkup, "N/A"),
    ],
  ];

  beforeAfterRows.forEach((row, idx) => {
    if (idx % 2 === 1) {
      c.fillRect(40, cursorY, 515, 22, SOFT_PINK);
    }
    c.strokeRect(40, cursorY, 515, 22, BLUSH, 0.5);
    c.text(row[0], 52, cursorY + 14, { font: "F2", size: 9, color: ESPRESSO });
    c.text(row[1], 365, cursorY + 14, { font: "F1", size: 9, color: WINE, align: "right" });
    c.text(row[2], 542, cursorY + 14, { font: "F2", size: 9, color: ESPRESSO, align: "right" });
    cursorY += 22;
  });

  // Profit Impact Summary
  cursorY += 20;
  c.text("Profit Impact Summary", 40, cursorY, { font: "F2", size: 12, color: ESPRESSO });
  cursorY += 10;

  const maxDiscountLabel =
    result.maxDiscountWithoutLoss === null
      ? "N/A (Selling price is Rs. 0)"
      : result.isAlreadyAtLossBeforeDiscount
      ? "0% (Already at a loss)"
      : formatPercentage(result.maxDiscountWithoutLoss);

  c.fillRect(40, cursorY, 515, 48, SOFT_PINK);
  c.strokeRect(40, cursorY, 515, 48, BLUSH, 0.75);
  c.text(`Profit Lost Per Unit: ${formatPdfINR(result.profitLostPerUnit)}`, 52, cursorY + 18, {
    font: "F2",
    size: 9.5,
    color: ESPRESSO,
  });
  c.text(
    `Total Profit Lost (${formatIndianNumber(result.quantity)} units): ${formatPdfINR(result.totalProfitLost)}`,
    542,
    cursorY + 18,
    { font: "F2", size: 9.5, color: ESPRESSO, align: "right" }
  );
  c.text(
    `Profit Reduction: ${formatPercentage(result.profitReductionPercentage, "N/A")}`,
    52,
    cursorY + 36,
    { font: "F1", size: 9.5, color: PLUM }
  );
  c.text(`Max Discount Without Loss: ${maxDiscountLabel}`, 542, cursorY + 36, {
    font: "F2",
    size: 9.5,
    color: BERRY,
    align: "right",
  });

  // 5% to 25% Discount Comparison Analyzer
  cursorY += 70;
  c.text("Discount Comparison Analyzer (5% - 25%)", 40, cursorY, {
    font: "F2",
    size: 12,
    color: ESPRESSO,
  });
  cursorY += 10;

  c.fillRect(40, cursorY, 515, 22, WINE);
  c.text("Discount", 52, cursorY + 14, { font: "F2", size: 9, color: WHITE });
  c.text("Final Selling Price", 230, cursorY + 14, { font: "F2", size: 9, color: WHITE, align: "right" });
  c.text("Profit Per Unit", 370, cursorY + 14, { font: "F2", size: 9, color: WHITE, align: "right" });
  c.text("Profit Margin", 480, cursorY + 14, { font: "F2", size: 9, color: WHITE, align: "right" });
  c.text("Status", 542, cursorY + 14, { font: "F2", size: 9, color: WHITE, align: "right" });
  cursorY += 22;

  result.comparisonRows.forEach((row, idx) => {
    const bgColor = row.isCurrentDiscount
      ? [249, 238, 243] as [number, number, number]
      : idx % 2 === 1
      ? [253, 248, 250] as [number, number, number]
      : WHITE;
    c.fillRect(40, cursorY, 515, 20, bgColor);
    c.strokeRect(40, cursorY, 515, 20, row.isCurrentDiscount ? BERRY : BLUSH, row.isCurrentDiscount ? 1.0 : 0.5);

    const discLabel = row.isCurrentDiscount
      ? `${row.discountPercentage}% (Selected)`
      : `${row.discountPercentage}%`;
    const statusText =
      row.status === "profitable" ? "Profitable" : row.status === "break-even" ? "Break-even" : "Loss";
    const statusClr = STATUS_TEXT[row.status];

    c.text(discLabel, 52, cursorY + 13, {
      font: row.isCurrentDiscount ? "F2" : "F1",
      size: 8.8,
      color: ESPRESSO,
    });
    c.text(formatPdfINR(row.finalSellingPrice), 230, cursorY + 13, {
      font: "F1",
      size: 8.8,
      color: ESPRESSO,
      align: "right",
    });
    c.text(formatPdfINR(row.profitPerUnit), 370, cursorY + 13, {
      font: "F2",
      size: 8.8,
      color: statusClr,
      align: "right",
    });
    c.text(formatPercentage(row.profitMargin, "N/A"), 480, cursorY + 13, {
      font: "F1",
      size: 8.8,
      color: WINE,
      align: "right",
    });
    c.text(statusText, 542, cursorY + 13, {
      font: "F2",
      size: 8.5,
      color: statusClr,
      align: "right",
    });
    cursorY += 20;
  });

  // Footer
  c.line(40, 804, 555, 804, BLUSH, 0.75);
  c.text("Generated by Atriowings Tools - Discount & Profit Impact Analyzer (ATRIOWINGS BILLING SOFTWARE)", 40, 818, {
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

export function downloadDiscountProfitPdf(
  result: DiscountProfitResult,
  calculationDate: string
): void {
  const bytes = generateDiscountProfitPdfBytes(result, calculationDate);
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  const safeSlug = result.productName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  const fileName = `atriowings-profit-impact-${safeSlug || "report"}.pdf`;

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
