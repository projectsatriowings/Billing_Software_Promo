import {
  DailyReconciliationResult,
  formatDisplayDate,
} from "./dailyReconciliationEngine";
import { formatIndianNumber, formatINR } from "./discountProfitEngine";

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

export function generateDailyReconciliationPdfBytes(
  result: DailyReconciliationResult
): Uint8Array {
  const c = new PdfCanvas();

  const ESPRESSO: [number, number, number] = [55, 16, 36];
  const BERRY: [number, number, number] = [144, 76, 107];
  const PLUM: [number, number, number] = [114, 51, 81];
  const WINE: [number, number, number] = [85, 31, 58];
  const BLUSH: [number, number, number] = [233, 177, 200];
  const SOFT_PINK: [number, number, number] = [249, 238, 243];
  const WHITE: [number, number, number] = [255, 255, 255];

  const OK_BG: [number, number, number] = [236, 253, 245];
  const OK_BORDER: [number, number, number] = [16, 185, 129];
  const OK_TEXT: [number, number, number] = [6, 95, 70];

  const WARN_BG: [number, number, number] = [255, 251, 235];
  const WARN_BORDER: [number, number, number] = [245, 158, 11];
  const WARN_TEXT: [number, number, number] = [146, 64, 14];

  const ERR_TEXT: [number, number, number] = [153, 27, 27];

  const dateLabel = formatDisplayDate(result.reconciliationDate);

  // Header Banner
  c.fillRect(0, 0, 595, 76, ESPRESSO);
  c.fillRect(0, 72, 595, 4, BERRY);
  c.text("ATRIOWINGS BILLING SOFTWARE", 40, 24, {
    font: "F2",
    size: 9,
    color: BLUSH,
  });
  c.text("Daily Cash & UPI Reconciliation Report", 40, 48, {
    font: "F2",
    size: 17,
    color: WHITE,
  });
  c.text(`Date: ${dateLabel}`, 555, 26, {
    font: "F1",
    size: 9,
    color: BLUSH,
    align: "right",
  });
  c.text("Free Business Utility", 555, 46, {
    font: "F1",
    size: 9,
    color: WHITE,
    align: "right",
  });

  // Business Info & Overall Status
  const isAllMatched = result.overallStatus === "matched";
  c.fillRect(40, 88, 515, 56, isAllMatched ? OK_BG : WARN_BG);
  c.strokeRect(40, 88, 515, 56, isAllMatched ? OK_BORDER : WARN_BORDER, 0.9);
  c.text(`Business: ${result.businessName}`, 52, 106, {
    font: "F2",
    size: 11.5,
    color: ESPRESSO,
    maxChars: 48,
  });
  c.text(
    isAllMatched ? "OVERALL STATUS: ALL MATCHED" : "OVERALL STATUS: ATTENTION REQUIRED",
    543,
    106,
    {
      font: "F2",
      size: 9.5,
      color: isAllMatched ? OK_TEXT : WARN_TEXT,
      align: "right",
    }
  );
  c.text(
    isAllMatched
      ? "Cash, UPI, and Card collections all match recorded daily sales with zero discrepancies."
      : `Review needed: ${result.attentionItems.join(" | ")}`,
    52,
    128,
    {
      font: "F1",
      size: 8.5,
      color: isAllMatched ? OK_TEXT : WARN_TEXT,
      maxChars: 98,
    }
  );

  // Total Daily Collections Summary (3 cards)
  const totalBoxes = [
    {
      label: "Total Recorded Collections",
      value: formatPdfINR(result.totalRecordedCollections),
      sub: "Cash + UPI + Card Sales",
    },
    {
      label: "Total Actual Collections",
      value: formatPdfINR(result.totalActualCollections),
      sub: "Counted Cash + Actual Digital",
    },
    {
      label: "Net Collection Difference",
      value: formatPdfINR(result.totalCollectionDifference),
      sub: isAllMatched ? "Zero overall variance" : "Sum of Cash/UPI/Card variances",
    },
  ];

  totalBoxes.forEach((box, idx) => {
    const x = 40 + idx * 175;
    c.fillRect(x, 156, 165, 52, SOFT_PINK);
    c.strokeRect(x, 156, 165, 52, BLUSH, 0.75);
    c.text(box.label, x + 10, 171, { font: "F1", size: 8, color: PLUM, maxChars: 28 });
    c.text(box.value, x + 10, 189, { font: "F2", size: 12, color: ESPRESSO, maxChars: 20 });
    c.text(box.sub, x + 10, 201, { font: "F1", size: 7.2, color: WINE, maxChars: 31 });
  });

  // Cash Reconciliation Table (2 paired columns)
  let cursorY = 228;
  const cashStatusLabel =
    result.cashStatus === "matched"
      ? "MATCHED"
      : result.cashStatus === "surplus"
      ? "SURPLUS"
      : "SHORTAGE";
  const cashColor =
    result.cashStatus === "matched"
      ? OK_TEXT
      : result.cashStatus === "surplus"
      ? WARN_TEXT
      : ERR_TEXT;

  c.text("Cash Collection & Drawer Reconciliation", 40, cursorY, {
    font: "F2",
    size: 11.5,
    color: ESPRESSO,
  });
  c.text(`Status: ${cashStatusLabel}`, 555, cursorY, {
    font: "F2",
    size: 9.5,
    color: cashColor,
    align: "right",
  });
  cursorY += 8;

  c.fillRect(40, cursorY, 515, 20, ESPRESSO);
  c.text("Cash Inflows & Outflows", 50, cursorY + 13, { font: "F2", size: 8.5, color: WHITE });
  c.text("Amount", 285, cursorY + 13, { font: "F2", size: 8.5, color: WHITE, align: "right" });
  c.text("Transfers & Closing Summary", 308, cursorY + 13, {
    font: "F2",
    size: 8.5,
    color: WHITE,
  });
  c.text("Amount", 545, cursorY + 13, { font: "F2", size: 8.5, color: WHITE, align: "right" });
  cursorY += 20;

  const cashLeftRows: [string, string][] = [
    ["Opening Cash Balance", formatPdfINR(result.openingCash)],
    ["Cash Sales", formatPdfINR(result.cashSales)],
    ["Additional Cash Received", formatPdfINR(result.additionalCashReceived)],
    ["Cash Expenses (-)", formatPdfINR(result.cashExpenses)],
    ["Cash Refunds (-)", formatPdfINR(result.cashRefunds)],
  ];
  const cashRightRows: [string, string, boolean?][] = [
    ["Cash Deposited to Bank (-)", formatPdfINR(result.cashDepositedToBank)],
    ["Cash Withdrawn (+)", formatPdfINR(result.cashWithdrawnFromDrawer)],
    ["Expected Closing Cash", formatPdfINR(result.expectedClosingCash), true],
    ["Actual Closing Cash", formatPdfINR(result.actualClosingCash), true],
    ["Cash Difference", `${formatPdfINR(result.cashDifference)} (${cashStatusLabel})`, true],
  ];

  for (let i = 0; i < 5; i++) {
    if (i % 2 === 1) {
      c.fillRect(40, cursorY, 515, 18, SOFT_PINK);
    }
    c.strokeRect(40, cursorY, 257.5, 18, BLUSH, 0.5);
    c.strokeRect(297.5, cursorY, 257.5, 18, BLUSH, 0.5);

    c.text(cashLeftRows[i][0], 50, cursorY + 12, { font: "F1", size: 8.5, color: ESPRESSO });
    c.text(cashLeftRows[i][1], 285, cursorY + 12, {
      font: "F2",
      size: 8.5,
      color: WINE,
      align: "right",
    });

    const isDiffRow = i === 4;
    c.text(cashRightRows[i][0], 308, cursorY + 12, {
      font: cashRightRows[i][2] ? "F2" : "F1",
      size: 8.5,
      color: ESPRESSO,
    });
    c.text(cashRightRows[i][1], 545, cursorY + 12, {
      font: cashRightRows[i][2] ? "F2" : "F1",
      size: 8.5,
      color: isDiffRow ? cashColor : ESPRESSO,
      align: "right",
    });
    cursorY += 18;
  }

  // Optional Denomination Breakdown
  cursorY += 18;
  if (result.hasDenominations) {
    c.text("Cash Denomination Breakdown (End of Day)", 40, cursorY, {
      font: "F2",
      size: 11,
      color: ESPRESSO,
    });
    c.text(`Total Physical Cash: ${formatPdfINR(result.totalPhysicalCash)}`, 555, cursorY, {
      font: "F2",
      size: 9.5,
      color: PLUM,
      align: "right",
    });
    cursorY += 8;

    const colW = 165;
    const rowH = 18;
    result.denominationRows.forEach((row, idx) => {
      const col = idx % 3;
      const rIdx = Math.floor(idx / 3);
      const x = 40 + col * 175;
      const y = cursorY + rIdx * rowH;
      c.fillRect(x, y, colW, rowH, row.quantity > 0 ? SOFT_PINK : WHITE);
      c.strokeRect(x, y, colW, rowH, BLUSH, 0.5);
      c.text(`Rs. ${row.denomination} x ${formatIndianNumber(row.quantity)}`, x + 8, y + 12, {
        font: row.quantity > 0 ? "F2" : "F1",
        size: 8.2,
        color: ESPRESSO,
      });
      c.text(formatPdfINR(row.total), x + colW - 8, y + 12, {
        font: row.quantity > 0 ? "F2" : "F1",
        size: 8.2,
        color: WINE,
        align: "right",
      });
    });
    cursorY += 3 * rowH + 18;
  }

  // UPI & Card Side-by-Side Reconciliation
  const cardWidth = 250;
  const cardHeight = 148;
  const digitalSections = [
    {
      title: "UPI Collection Reconciliation",
      status: result.upiStatus === "matched" ? "MATCHED" : "DIFFERENCE",
      isMatched: result.upiStatus === "matched",
      recorded: result.recordedUpiSales,
      actual: result.actualUpiCollections,
      diff: result.upiCollectionDifference,
      refunds: result.upiRefunds,
      settlement: result.upiSettlementAmount,
      settlementDiff: result.upiSettlementDifference,
      x: 40,
    },
    {
      title: "Card Payment Reconciliation",
      status: result.cardStatus === "matched" ? "MATCHED" : "DIFFERENCE",
      isMatched: result.cardStatus === "matched",
      recorded: result.recordedCardSales,
      actual: result.actualCardCollections,
      diff: result.cardCollectionDifference,
      refunds: result.cardRefunds,
      settlement: result.cardSettlementAmount,
      settlementDiff: result.cardSettlementDifference,
      x: 305,
    },
  ];

  digitalSections.forEach((sec) => {
    c.fillRect(sec.x, cursorY, cardWidth, cardHeight, WHITE);
    c.strokeRect(sec.x, cursorY, cardWidth, cardHeight, BLUSH, 0.8);
    c.fillRect(sec.x, cursorY, cardWidth, 24, WINE);
    c.text(sec.title, sec.x + 10, cursorY + 15, { font: "F2", size: 9, color: WHITE });
    c.text(sec.status, sec.x + cardWidth - 10, cursorY + 15, {
      font: "F2",
      size: 8,
      color: sec.isMatched ? [167, 243, 208] : [253, 230, 138],
      align: "right",
    });

    const rows: [string, string, [number, number, number]?][] = [
      ["Recorded Sales", formatPdfINR(sec.recorded)],
      ["Actual Collections", formatPdfINR(sec.actual)],
      [
        "Collection Difference",
        formatPdfINR(sec.diff),
        sec.isMatched ? OK_TEXT : ERR_TEXT,
      ],
      ["Refunds", formatPdfINR(sec.refunds)],
    ];

    rows.forEach((r, idx) => {
      const ry = cursorY + 40 + idx * 19;
      c.text(r[0], sec.x + 10, ry, { font: idx === 2 ? "F2" : "F1", size: 8.5, color: ESPRESSO });
      c.text(r[1], sec.x + cardWidth - 10, ry, {
        font: "F2",
        size: 8.5,
        color: r[2] ?? WINE,
        align: "right",
      });
    });

    // Separate Settlement Box inside card
    const settleY = cursorY + 112;
    c.fillRect(sec.x + 8, settleY, cardWidth - 16, 28, SOFT_PINK);
    c.strokeRect(sec.x + 8, settleY, cardWidth - 16, 28, BLUSH, 0.5);
    if (sec.settlement !== null) {
      c.text(`Settlement (Separate): ${formatPdfINR(sec.settlement)}`, sec.x + 14, settleY + 11, {
        font: "F2",
        size: 7.8,
        color: ESPRESSO,
      });
      c.text(
        `Pending/Fee Variance vs Actual: ${formatPdfINR(sec.settlementDiff ?? 0)}`,
        sec.x + 14,
        settleY + 22,
        { font: "F1", size: 7.2, color: PLUM }
      );
    } else {
      c.text("Settlement Amount: Not entered", sec.x + 14, settleY + 17, {
        font: "F1",
        size: 7.8,
        color: PLUM,
      });
    }
  });

  // Note on settlement & double-counting
  const noteY = cursorY + cardHeight + 16;
  c.fillRect(40, noteY, 515, 34, SOFT_PINK);
  c.strokeRect(40, noteY, 515, 34, BLUSH, 0.6);
  c.text(
    "Note: Settlement timing/fee variances are shown separately and are not treated as collection shortages.",
    50,
    noteY + 13,
    { font: "F1", size: 8, color: WINE }
  );
  c.text(
    "Total Actual Collections = Net Counted Cash Sales + Actual UPI Collections + Actual Card Collections.",
    50,
    noteY + 26,
    { font: "F1", size: 8, color: WINE }
  );

  // Footer
  c.line(40, 804, 555, 804, BLUSH, 0.75);
  c.text("Generated by Atriowings Tools - Daily Cash & UPI Reconciliation (ATRIOWINGS BILLING SOFTWARE)", 40, 818, {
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

export function downloadDailyReconciliationPdf(result: DailyReconciliationResult): void {
  const bytes = generateDailyReconciliationPdfBytes(result);
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  const safeBusiness = result.businessName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32);
  const fileName = `atriowings-daily-reconciliation-${safeBusiness || "store"}-${result.reconciliationDate}.pdf`;

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
