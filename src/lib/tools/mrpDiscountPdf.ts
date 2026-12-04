import { formatIndianNumber, formatINR, formatPercentage } from "./discountProfitEngine";
import {
  GstBreakdownResult,
  MainDiscountResult,
  MultipleDiscountResult,
} from "./mrpDiscountEngine";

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

export function generateMrpDiscountPdfBytes(
  main: MainDiscountResult | null,
  multi: MultipleDiscountResult | null,
  gst: GstBreakdownResult | null,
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

  // Header
  c.fillRect(0, 0, 595, 82, ESPRESSO);
  c.fillRect(0, 78, 595, 4, BERRY);
  c.text("ATRIOWINGS BILLING SOFTWARE", 40, 26, {
    font: "F2",
    size: 9.5,
    color: BLUSH,
  });
  c.text("MRP & Discount Calculation Report", 40, 50, {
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

  let cursorY = 104;

  // Main Calculation Section
  if (main) {
    c.text(
      main.mode === "from-mrp"
        ? "Main Calculation: Final Price from MRP"
        : "Main Calculation: Discount % from Prices",
      40,
      cursorY,
      { font: "F2", size: 12, color: ESPRESSO }
    );
    cursorY += 10;

    const cards = [
      { label: "Original MRP / Unit", value: formatPdfINR(main.mrp) },
      { label: "Discount %", value: formatPercentage(main.discountPercentage) },
      { label: "Discount / Unit", value: formatPdfINR(main.discountPerUnit) },
      { label: "Final Price / Unit", value: formatPdfINR(main.finalPricePerUnit) },
      { label: "Total Savings", value: formatPdfINR(main.totalDiscount) },
      {
        label: `Total Payable (${formatIndianNumber(main.quantity)} unit${main.quantity > 1 ? "s" : ""})`,
        value: formatPdfINR(main.totalFinalPrice),
      },
    ];

    cards.forEach((card, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = 40 + col * 175;
      const y = cursorY + row * 52;
      c.fillRect(x, y, 165, 44, SOFT_PINK);
      c.strokeRect(x, y, 165, 44, BLUSH, 0.75);
      c.text(card.label, x + 10, y + 15, { font: "F1", size: 8, color: PLUM, maxChars: 28 });
      c.text(card.value, x + 10, y + 33, { font: "F2", size: 11.5, color: ESPRESSO, maxChars: 22 });
    });

    cursorY += 120;
  }

  // Multiple Discounts Section
  if (multi) {
    c.text("Successive / Multiple Discount Breakdown", 40, cursorY, {
      font: "F2",
      size: 12,
      color: ESPRESSO,
    });
    cursorY += 10;

    c.fillRect(40, cursorY, 515, 22, WINE);
    c.text("Discount Step", 52, cursorY + 14, { font: "F2", size: 9, color: WHITE });
    c.text("Resulting Price", 543, cursorY + 14, {
      font: "F2",
      size: 9,
      color: WHITE,
      align: "right",
    });
    cursorY += 22;

    const multiRows: [string, string][] = [
      ["Original MRP", formatPdfINR(multi.mrp)],
      [`After 1st Discount (${formatPercentage(multi.firstDiscount)})`, formatPdfINR(multi.priceAfterFirst)],
      [`After 2nd Discount (${formatPercentage(multi.secondDiscount)})`, formatPdfINR(multi.priceAfterSecond)],
      ...(multi.thirdDiscount > 0
        ? [
            [
              `After 3rd Discount (${formatPercentage(multi.thirdDiscount)})`,
              formatPdfINR(multi.priceAfterThird),
            ] as [string, string],
          ]
        : []),
      ["Total Savings", formatPdfINR(multi.totalSavings)],
      ["Effective Combined Discount", formatPercentage(multi.effectiveDiscountPercentage)],
    ];

    multiRows.forEach((row, idx) => {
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

    cursorY += 22;
  }

  // GST Breakdown Section
  if (gst) {
    c.text(
      `GST Price Breakdown (${gst.priceType === "exclusive" ? "GST Exclusive" : "GST Inclusive"})`,
      40,
      cursorY,
      { font: "F2", size: 12, color: ESPRESSO }
    );
    cursorY += 10;

    c.fillRect(40, cursorY, 515, 22, ESPRESSO);
    c.text("Component", 52, cursorY + 14, { font: "F2", size: 9, color: WHITE });
    c.text("Amount", 543, cursorY + 14, { font: "F2", size: 9, color: WHITE, align: "right" });
    cursorY += 22;

    const gstRows: [string, string][] = [
      ["Base Price (Excluding GST)", formatPdfINR(gst.basePrice)],
      ["GST Rate", `${gst.gstRate}%`],
      ["GST Amount", formatPdfINR(gst.gstAmount)],
      ["Final Price (Including GST)", formatPdfINR(gst.finalPrice)],
    ];

    gstRows.forEach((row, idx) => {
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
  }

  // Footer
  c.line(40, 804, 555, 804, BLUSH, 0.75);
  c.text("Generated by Atriowings Tools - MRP & Discount Calculator (ATRIOWINGS BILLING SOFTWARE)", 40, 818, {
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

export function downloadMrpDiscountPdf(
  main: MainDiscountResult | null,
  multi: MultipleDiscountResult | null,
  gst: GstBreakdownResult | null,
  dateLabel: string
): void {
  const bytes = generateMrpDiscountPdfBytes(main, multi, gst, dateLabel);
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "atriowings-mrp-discount-report.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
