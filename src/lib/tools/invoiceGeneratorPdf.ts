import { formatINR } from "./discountProfitEngine";
import {
  formatInvoiceDisplayDate,
  InvoiceCalculationResult,
} from "./invoiceGeneratorEngine";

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

function wrapText(text: string, maxChars: number): string[] {
  const clean = toAsciiSafe(text).trim();
  if (!clean) return [];
  const words = clean.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length <= maxChars) {
      current = (current + " " + word).trim();
    } else {
      if (current) lines.push(current);
      current = word.length > maxChars ? word.slice(0, maxChars - 1) + "-" : word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

class MultiPagePdfCanvas {
  private pages: string[][] = [[]];
  private currentPage = 0;
  private readonly pageHeight = 842;

  newPage() {
    this.pages.push([]);
    this.currentPage = this.pages.length - 1;
  }

  private push(cmd: string) {
    this.pages[this.currentPage].push(cmd);
  }

  private py(topY: number): number {
    return this.pageHeight - topY;
  }

  fillRect(x: number, topY: number, width: number, height: number, color: [number, number, number]) {
    const bottomY = this.py(topY + height);
    this.push(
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
    this.push(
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
    this.push(
      `q ${rgb(...color)} RG ${lineWidth.toFixed(2)} w ${x1.toFixed(2)} ${this.py(topY1).toFixed(2)} m ${x2.toFixed(2)} ${this.py(topY2).toFixed(2)} l S Q`
    );
  }

  text(
    str: string,
    x: number,
    topY: number,
    options: {
      size?: number;
      bold?: boolean;
      color?: [number, number, number];
      align?: "left" | "right";
    } = {}
  ) {
    const size = options.size ?? 10;
    const font = options.bold ? "/F2" : "/F1";
    const color = options.color ?? [55, 16, 36];
    const safe = pdfTextEscape(str);
    let drawX = x;
    if (options.align === "right") {
      const approxWidth = toAsciiSafe(str).length * size * 0.51;
      drawX = Math.max(40, x - approxWidth);
    }
    this.push(
      `BT ${font} ${size} Tf ${rgb(...color)} rg 1 0 0 1 ${drawX.toFixed(2)} ${this.py(topY).toFixed(2)} Tm (${safe}) Tj ET`
    );
  }

  buildMultiPagePdf(): Uint8Array {
    // Objects:
    // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold
    // Then for each page i: (5 + i*2) = Page, (6 + i*2) = Content stream
    const pageCount = this.pages.length;
    const pageKids = Array.from({ length: pageCount }, (_, i) => `${5 + i * 2} 0 R`).join(" ");

    const objects: string[] = [
      "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
      `2 0 obj\n<< /Type /Pages /Kids [${pageKids}] /Count ${pageCount} >>\nendobj\n`,
      "3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
      "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    ];

    this.pages.forEach((cmds, idx) => {
      const pageObjId = 5 + idx * 2;
      const contentObjId = 6 + idx * 2;
      const stream = cmds.join("\n");
      objects.push(
        `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`
      );
      objects.push(
        `${contentObjId} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`
      );
    });

    let pdf = "%PDF-1.4\n";
    const offsets: number[] = [0];
    for (const obj of objects) {
      offsets.push(pdf.length);
      pdf += obj;
    }

    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += "0000000000 65535 f \n";
    for (let i = 1; i <= objects.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) {
      bytes[i] = pdf.charCodeAt(i) & 0xff;
    }
    return bytes;
  }
}

export function downloadInvoicePdf(invoice: InvoiceCalculationResult): void {
  const pdf = new MultiPagePdfCanvas();
  const darkPlum: [number, number, number] = [55, 16, 36];
  const midPlum: [number, number, number] = [114, 51, 81];
  const accentMauve: [number, number, number] = [144, 76, 107];
  const borderPink: [number, number, number] = [233, 177, 200];
  const softPink: [number, number, number] = [253, 248, 250];

  const left = 40;
  const right = 555;
  const width = right - left;

  // Top Header Band
  pdf.fillRect(0, 0, 595.28, 92, darkPlum);
  pdf.text(invoice.businessName, left, 38, { size: 18, bold: true, color: [255, 255, 255] });
  if (invoice.businessPhone) {
    pdf.text(`Phone: ${invoice.businessPhone}`, left, 56, {
      size: 9.5,
      color: [233, 177, 200],
    });
  }
  if (invoice.businessGstin) {
    pdf.text(`GSTIN: ${invoice.businessGstin}`, left, 70, {
      size: 9.5,
      color: [233, 177, 200],
    });
  }

  const docTitle = invoice.gstEnabled ? "TAX INVOICE" : "INVOICE";
  pdf.text(docTitle, right, 40, { size: 20, bold: true, color: [233, 177, 200], align: "right" });
  pdf.text(`# ${invoice.invoiceNumber}`, right, 58, {
    size: 10.5,
    bold: true,
    color: [255, 255, 255],
    align: "right",
  });
  pdf.text(`Date: ${formatInvoiceDisplayDate(invoice.invoiceDate)}`, right, 73, {
    size: 9.5,
    color: [233, 177, 200],
    align: "right",
  });

  // Business Address & Bill To Box
  let y = 112;
  pdf.fillRect(left, y, width, 82, softPink);
  pdf.strokeRect(left, y, width, 82, borderPink);

  // Left: Business Address
  pdf.text("FROM", left + 14, y + 18, { size: 8.5, bold: true, color: accentMauve });
  pdf.text(invoice.businessName, left + 14, y + 33, { size: 10.5, bold: true, color: darkPlum });
  const bizAddrLines = wrapText(invoice.businessAddress, 36).slice(0, 2);
  bizAddrLines.forEach((line, i) => {
    pdf.text(line, left + 14, y + 48 + i * 13, { size: 9, color: midPlum });
  });

  // Right: Bill To
  const billToX = 310;
  pdf.text("BILL TO", billToX, y + 18, { size: 8.5, bold: true, color: accentMauve });
  pdf.text(invoice.customerName, billToX, y + 33, { size: 10.5, bold: true, color: darkPlum });
  const custDetails: string[] = [];
  if (invoice.customerAddress) custDetails.push(...wrapText(invoice.customerAddress, 36).slice(0, 2));
  if (invoice.customerPhone) custDetails.push(`Ph: ${invoice.customerPhone}`);
  if (invoice.customerGstin) custDetails.push(`GSTIN: ${invoice.customerGstin}`);
  if (invoice.dueDate) custDetails.push(`Due: ${formatInvoiceDisplayDate(invoice.dueDate)}`);
  custDetails.slice(0, 3).forEach((line, i) => {
    pdf.text(line, billToX, y + 48 + i * 12, { size: 9, color: midPlum });
  });

  // Table Header helper
  y = 212;
  const drawTableHeader = (topY: number) => {
    pdf.fillRect(left, topY, width, 24, darkPlum);
    pdf.text("#", left + 10, topY + 15.5, { size: 9.5, bold: true, color: [255, 255, 255] });
    pdf.text("Item / Service", left + 34, topY + 15.5, {
      size: 9.5,
      bold: true,
      color: [255, 255, 255],
    });
    pdf.text("Qty", 365, topY + 15.5, {
      size: 9.5,
      bold: true,
      color: [255, 255, 255],
      align: "right",
    });
    pdf.text("Rate", 455, topY + 15.5, {
      size: 9.5,
      bold: true,
      color: [255, 255, 255],
      align: "right",
    });
    pdf.text("Amount", right - 12, topY + 15.5, {
      size: 9.5,
      bold: true,
      color: [255, 255, 255],
      align: "right",
    });
    return topY + 24;
  };

  y = drawTableHeader(y);

  // Item Rows with Multi-Page Support
  invoice.items.forEach((item, idx) => {
    const nameLines = wrapText(item.name, 42);
    const rowHeight = Math.max(24, nameLines.length * 13 + 10);

    if (y + rowHeight > 760) {
      pdf.newPage();
      y = 48;
      y = drawTableHeader(y);
    }

    if (idx % 2 === 1) {
      pdf.fillRect(left, y, width, rowHeight, softPink);
    }
    pdf.strokeRect(left, y, width, rowHeight, borderPink, 0.5);

    pdf.text(String(idx + 1), left + 10, y + 15.5, { size: 9.5, color: midPlum });
    nameLines.forEach((line, lIdx) => {
      pdf.text(line, left + 34, y + 15.5 + lIdx * 13, {
        size: 9.5,
        bold: lIdx === 0,
        color: darkPlum,
      });
    });
    pdf.text(String(item.quantity), 365, y + 15.5, {
      size: 9.5,
      color: darkPlum,
      align: "right",
    });
    pdf.text(formatPdfINR(item.rate), 455, y + 15.5, {
      size: 9.5,
      color: darkPlum,
      align: "right",
    });
    pdf.text(formatPdfINR(item.lineTotal), right - 12, y + 15.5, {
      size: 9.5,
      bold: true,
      color: darkPlum,
      align: "right",
    });

    y += rowHeight;
  });

  // Ensure Totals block fits on current page
  if (y + 165 > 790) {
    pdf.newPage();
    y = 48;
  }

  y += 16;
  const summaryX = 320;
  const summaryW = right - summaryX;

  const drawSummaryLine = (label: string, value: string, bold = false) => {
    pdf.text(label, summaryX + 12, y + 12, {
      size: bold ? 10.5 : 9.5,
      bold,
      color: bold ? darkPlum : midPlum,
    });
    pdf.text(value, right - 12, y + 12, {
      size: bold ? 10.5 : 9.5,
      bold: true,
      color: darkPlum,
      align: "right",
    });
    y += 18;
  };

  drawSummaryLine("Subtotal", formatPdfINR(invoice.subtotal));
  if (invoice.discount > 0) {
    drawSummaryLine("Discount", `-${formatPdfINR(invoice.discount)}`);
    drawSummaryLine("Taxable Amount", formatPdfINR(invoice.taxableAmount));
  }
  if (invoice.gstEnabled) {
    if (invoice.supplyType === "intra-state") {
      drawSummaryLine(`CGST (${invoice.cgstRate}%)`, formatPdfINR(invoice.cgstAmount));
      drawSummaryLine(`SGST (${invoice.sgstRate}%)`, formatPdfINR(invoice.sgstAmount));
    } else {
      drawSummaryLine(`IGST (${invoice.igstRate}%)`, formatPdfINR(invoice.igstAmount));
    }
  }

  y += 4;
  pdf.fillRect(summaryX, y, summaryW, 30, darkPlum);
  pdf.text("Grand Total", summaryX + 12, y + 19, {
    size: 11,
    bold: true,
    color: [255, 255, 255],
  });
  pdf.text(formatPdfINR(invoice.grandTotal), right - 12, y + 19, {
    size: 12,
    bold: true,
    color: [255, 255, 255],
    align: "right",
  });
  y += 44;

  // Notes
  if (invoice.notes) {
    const noteLines = wrapText(invoice.notes, 85).slice(0, 3);
    pdf.text("Notes:", left, y, { size: 9.5, bold: true, color: darkPlum });
    noteLines.forEach((line, idx) => {
      pdf.text(line, left, y + 14 + idx * 12, { size: 9, color: midPlum });
    });
    y += 20 + noteLines.length * 12;
  }

  // Footer Disclaimer
  pdf.line(left, 800, right, 800, borderPink, 0.75);
  pdf.text(
    "Generated with Atriowings Free Invoice Generator. Please verify invoice and GST details before issuing.",
    left,
    816,
    { size: 8, color: midPlum }
  );

  const bytes = pdf.buildMultiPagePdf();
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeInv = invoice.invoiceNumber.replace(/[^a-zA-Z0-9_-]/g, "-") || "invoice";
  link.href = url;
  link.download = `${safeInv}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
