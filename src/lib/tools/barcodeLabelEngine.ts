import JsBarcode from "jsbarcode";
import QRCode from "qrcode";

export type BarcodeFormat = "CODE128" | "EAN13" | "UPC" | "QR";
export type LabelSizePreset = "small" | "medium" | "large" | "custom";
export type LabelOrientation = "landscape" | "portrait";
export type LabelTextAlign = "left" | "center" | "right";

export interface LabelSizeOption {
  id: Exclude<LabelSizePreset, "custom">;
  label: string;
  widthMm: number;
  heightMm: number;
}

export const LABEL_SIZE_PRESETS: LabelSizeOption[] = [
  { id: "small", label: "Small (50 × 25 mm)", widthMm: 50, heightMm: 25 },
  { id: "medium", label: "Medium (60 × 40 mm)", widthMm: 60, heightMm: 40 },
  { id: "large", label: "Large (100 × 50 mm)", widthMm: 100, heightMm: 50 },
];

export interface BarcodeProductInput {
  productName: string;
  barcodeValue: string;
  format: BarcodeFormat;
  sku?: string;
  mrp?: string;
  sellingPrice?: string;
  allowPriceAboveMrp?: boolean;
  description?: string;
  brandName?: string;
  batchNumber?: string;
  manufacturingDate?: string;
  expiryDate?: string;
  copies?: string;
}

export interface ValidatedBarcodeProduct {
  id: string;
  productName: string;
  barcodeValue: string;
  format: BarcodeFormat;
  sku: string;
  mrp: number | null;
  sellingPrice: number | null;
  description: string;
  brandName: string;
  batchNumber: string;
  manufacturingDate: string;
  expiryDate: string;
  copies: number;
}

export type BarcodeFormErrorKey =
  | "productName"
  | "barcodeValue"
  | "mrp"
  | "sellingPrice"
  | "copies"
  | "customWidthMm"
  | "customHeightMm";

export type BarcodeFormErrors = Partial<Record<BarcodeFormErrorKey, string>>;

export interface LabelDesignSettings {
  sizePreset: LabelSizePreset;
  customWidthMm: string;
  customHeightMm: string;
  orientation: LabelOrientation;
  barcodeBarWidth: number; // 1 to 3
  barcodeHeightPx: number; // 24 to 72
  showProductName: boolean;
  showProductCode: boolean;
  showMrp: boolean;
  showSellingPrice: boolean;
  showSku: boolean;
  showBrand: boolean;
  showHumanReadableValue: boolean;
  textAlign: LabelTextAlign;
}

export interface EncodedBarcodeMatrix {
  kind: "1d" | "qr";
  format: BarcodeFormat;
  value: string;
  // For 1D barcodes: bit string of '1' (black bar) and '0' (white space)
  bits?: string;
  // For QR codes: square grid size and row-major 0/1 array
  qrSize?: number;
  qrModules?: number[];
  svgMarkup: string;
}

interface JsBarcodeSegment {
  data: string;
  text?: string;
}

interface JsBarcodeEncoderInstance {
  valid(): boolean;
  encode(): JsBarcodeSegment | JsBarcodeSegment[];
}

type JsBarcodeEncoderCtor = new (
  data: string,
  options: Record<string, unknown>
) => JsBarcodeEncoderInstance;

const JsBarcodeInternal = JsBarcode as unknown as {
  getModule?: (name: string) => JsBarcodeEncoderCtor | undefined;
};

export function computeEan13CheckDigit(first12Digits: string): number {
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const digit = Number(first12Digits[i]);
    sum += i % 2 === 0 ? digit : digit * 3;
  }
  return (10 - (sum % 10)) % 10;
}

export function computeUpcACheckDigit(first11Digits: string): number {
  let oddSum = 0;
  let evenSum = 0;
  for (let i = 0; i < 11; i++) {
    const digit = Number(first11Digits[i]);
    if (i % 2 === 0) {
      oddSum += digit;
    } else {
      evenSum += digit;
    }
  }
  const total = oddSum * 3 + evenSum;
  return (10 - (total % 10)) % 10;
}

export function validateBarcodeValue(
  rawValue: string,
  format: BarcodeFormat
): { valid: boolean; error?: string; normalized: string } {
  const value = rawValue.trim();
  if (!value) {
    return { valid: false, error: "Please enter a Product Code / Barcode Value.", normalized: "" };
  }

  if (format === "CODE128") {
    if (value.length > 80) {
      return {
        valid: false,
        error: "CODE 128 value must be 80 characters or fewer for readable label printing.",
        normalized: value,
      };
    }
    for (let i = 0; i < value.length; i++) {
      const code = value.charCodeAt(i);
      if (code < 32 || code > 126) {
        return {
          valid: false,
          error: "CODE 128 supports standard ASCII letters, numbers, and symbols only.",
          normalized: value,
        };
      }
    }
    const Ctor = JsBarcodeInternal.getModule?.("CODE128");
    if (Ctor && !new Ctor(value, {}).valid()) {
      return {
        valid: false,
        error: "The entered value is not valid for CODE 128 encoding.",
        normalized: value,
      };
    }
    return { valid: true, normalized: value };
  }

  if (format === "EAN13") {
    if (!/^\d{13}$/.test(value)) {
      return {
        valid: false,
        error: "EAN-13 requires exactly 13 numeric digits (e.g., 4006381333931).",
        normalized: value,
      };
    }
    const expectedCheck = computeEan13CheckDigit(value.slice(0, 12));
    const actualCheck = Number(value[12]);
    if (expectedCheck !== actualCheck) {
      return {
        valid: false,
        error: `Invalid EAN-13 check digit. For prefix ${value.slice(0, 12)}, the 13th check digit should be ${expectedCheck}.`,
        normalized: value,
      };
    }
    const Ctor = JsBarcodeInternal.getModule?.("EAN13");
    if (Ctor && !new Ctor(value, {}).valid()) {
      return {
        valid: false,
        error: "Invalid EAN-13 barcode value.",
        normalized: value,
      };
    }
    return { valid: true, normalized: value };
  }

  if (format === "UPC") {
    if (!/^\d{12}$/.test(value)) {
      return {
        valid: false,
        error: "UPC-A requires exactly 12 numeric digits (e.g., 036000291452).",
        normalized: value,
      };
    }
    const expectedCheck = computeUpcACheckDigit(value.slice(0, 11));
    const actualCheck = Number(value[11]);
    if (expectedCheck !== actualCheck) {
      return {
        valid: false,
        error: `Invalid UPC-A check digit. For prefix ${value.slice(0, 11)}, the 12th check digit should be ${expectedCheck}.`,
        normalized: value,
      };
    }
    const Ctor = JsBarcodeInternal.getModule?.("UPC");
    if (Ctor && !new Ctor(value, {}).valid()) {
      return {
        valid: false,
        error: "Invalid UPC-A barcode value.",
        normalized: value,
      };
    }
    return { valid: true, normalized: value };
  }

  // QR Code
  if (value.length > 500) {
    return {
      valid: false,
      error: "QR content must be 500 characters or fewer so modules stay scannable on retail labels.",
      normalized: value,
    };
  }

  return { valid: true, normalized: value };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function encodeBarcodeToMatrix(
  value: string,
  format: BarcodeFormat,
  options: {
    barWidth?: number;
    barHeight?: number;
    showHumanReadable?: boolean;
  } = {}
): EncodedBarcodeMatrix {
  const validation = validateBarcodeValue(value, format);
  if (!validation.valid) {
    throw new Error(validation.error || "Invalid barcode input.");
  }

  const normalized = validation.normalized;
  const barWidth = Math.min(3, Math.max(1, options.barWidth ?? 2));
  const barHeight = Math.min(80, Math.max(20, options.barHeight ?? 44));
  const showHumanReadable = options.showHumanReadable ?? true;

  if (format === "QR") {
    const qr = QRCode.create(normalized, { errorCorrectionLevel: "M" });
    const size = qr.modules.size;
    const modules: number[] = [];
    const quietZone = 2;
    const totalModules = size + quietZone * 2;
    const rects: string[] = [];

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const isDark = qr.modules.get(r, c) ? 1 : 0;
        modules.push(isDark);
        if (isDark) {
          rects.push(`<rect x="${c + quietZone}" y="${r + quietZone}" width="1" height="1" />`);
        }
      }
    }

    const svgMarkup = [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalModules} ${totalModules}" shape-rendering="crispEdges" role="img" aria-label="QR Code for ${escapeXml(normalized)}">`,
      `<rect width="${totalModules}" height="${totalModules}" fill="#ffffff" />`,
      `<g fill="#111111">${rects.join("")}</g>`,
      `</svg>`,
    ].join("");

    return {
      kind: "qr",
      format,
      value: normalized,
      qrSize: size,
      qrModules: modules,
      svgMarkup,
    };
  }

  const Ctor = JsBarcodeInternal.getModule?.(format);
  if (!Ctor) {
    throw new Error(`Unsupported barcode format: ${format}`);
  }
  const instance = new Ctor(normalized, {});
  if (!instance.valid()) {
    throw new Error(`Invalid value for ${format}.`);
  }

  const encoded = instance.encode();
  const segments = Array.isArray(encoded) ? encoded : [encoded];
  const bits = segments.map((s) => s.data).join("");

  const quietModules = 6;
  const totalWidth = (bits.length + quietModules * 2) * barWidth;
  const textHeight = showHumanReadable ? 16 : 0;
  const paddingTop = 4;
  const paddingBottom = 4;
  const totalHeight = paddingTop + barHeight + textHeight + paddingBottom;

  // Group adjacent '1' bits into wider <rect> bars for compact, crisp SVG
  const barRects: string[] = [];
  let i = 0;
  while (i < bits.length) {
    if (bits[i] === "1") {
      let run = 1;
      while (i + run < bits.length && bits[i + run] === "1") {
        run++;
      }
      const x = (quietModules + i) * barWidth;
      const w = run * barWidth;
      barRects.push(
        `<rect x="${x}" y="${paddingTop}" width="${w}" height="${barHeight}" />`
      );
      i += run;
    } else {
      i++;
    }
  }

  const textEl = showHumanReadable
    ? `<text x="${totalWidth / 2}" y="${paddingTop + barHeight + 13}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="11.5" font-weight="600" fill="#111111">${escapeXml(normalized)}</text>`
    : "";

  const svgMarkup = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalWidth} ${totalHeight}" shape-rendering="crispEdges" role="img" aria-label="${format} barcode for ${escapeXml(normalized)}">`,
    `<rect width="${totalWidth}" height="${totalHeight}" fill="#ffffff" />`,
    `<g fill="#111111">${barRects.join("")}</g>`,
    textEl,
    `</svg>`,
  ].join("");

  return {
    kind: "1d",
    format,
    value: normalized,
    bits,
    svgMarkup,
  };
}

export function validateProductForm(
  input: BarcodeProductInput,
  id = "preview"
): {
  valid: boolean;
  errors: BarcodeFormErrors;
  product?: ValidatedBarcodeProduct;
} {
  const errors: BarcodeFormErrors = {};

  const productName = input.productName.trim();
  if (!productName) {
    errors.productName = "Please enter a Product Name.";
  } else if (productName.length > 100) {
    errors.productName = "Product Name must be 100 characters or fewer.";
  }

  const barcodeCheck = validateBarcodeValue(input.barcodeValue, input.format);
  if (!barcodeCheck.valid) {
    errors.barcodeValue = barcodeCheck.error;
  }

  let mrp: number | null = null;
  const mrpRaw = (input.mrp ?? "").trim();
  if (mrpRaw !== "") {
    const parsedMrp = Number(mrpRaw);
    if (!Number.isFinite(parsedMrp) || parsedMrp < 0) {
      errors.mrp = "MRP must be 0 or a positive amount.";
    } else if (parsedMrp > 1e10) {
      errors.mrp = "MRP value is too large.";
    } else {
      mrp = Math.round(parsedMrp * 100) / 100;
    }
  }

  let sellingPrice: number | null = null;
  const sellRaw = (input.sellingPrice ?? "").trim();
  if (sellRaw !== "") {
    const parsedSell = Number(sellRaw);
    if (!Number.isFinite(parsedSell) || parsedSell < 0) {
      errors.sellingPrice = "Selling price must be 0 or a positive amount.";
    } else if (parsedSell > 1e10) {
      errors.sellingPrice = "Selling price value is too large.";
    } else if (mrp !== null && !input.allowPriceAboveMrp && parsedSell > mrp) {
      errors.sellingPrice =
        "Selling price should not exceed MRP (enable 'Allow Selling Price > MRP' if intentional).";
    } else {
      sellingPrice = Math.round(parsedSell * 100) / 100;
    }
  }

  let copies = 1;
  const copiesRaw = (input.copies ?? "1").trim();
  if (copiesRaw !== "") {
    const parsedCopies = Number(copiesRaw);
    if (!Number.isFinite(parsedCopies) || !Number.isInteger(parsedCopies) || parsedCopies < 1) {
      errors.copies = "Number of copies must be a positive whole number (1 or more).";
    } else if (parsedCopies > 500) {
      errors.copies = "Maximum 500 copies per product per sheet.";
    } else {
      copies = parsedCopies;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    product: {
      id,
      productName,
      barcodeValue: barcodeCheck.normalized,
      format: input.format,
      sku: (input.sku ?? "").trim(),
      mrp,
      sellingPrice,
      description: (input.description ?? "").trim(),
      brandName: (input.brandName ?? "").trim(),
      batchNumber: (input.batchNumber ?? "").trim(),
      manufacturingDate: (input.manufacturingDate ?? "").trim(),
      expiryDate: (input.expiryDate ?? "").trim(),
      copies,
    },
  };
}

export function resolveLabelDimensionsMm(settings: LabelDesignSettings): {
  valid: boolean;
  widthMm: number;
  heightMm: number;
  widthError?: string;
  heightError?: string;
} {
  let baseW = 60;
  let baseH = 40;
  let widthError: string | undefined;
  let heightError: string | undefined;

  if (settings.sizePreset === "custom") {
    const w = Number(settings.customWidthMm.trim());
    const h = Number(settings.customHeightMm.trim());
    if (!Number.isFinite(w) || w < 20 || w > 210) {
      widthError = "Custom width must be between 20 mm and 210 mm.";
    } else {
      baseW = Math.round(w * 10) / 10;
    }
    if (!Number.isFinite(h) || h < 15 || h > 297) {
      heightError = "Custom height must be between 15 mm and 297 mm.";
    } else {
      baseH = Math.round(h * 10) / 10;
    }
  } else {
    const found = LABEL_SIZE_PRESETS.find((p) => p.id === settings.sizePreset);
    if (found) {
      baseW = found.widthMm;
      baseH = found.heightMm;
    }
  }

  const widthMm = settings.orientation === "portrait" ? Math.min(baseW, baseH) : Math.max(baseW, baseH);
  const heightMm =
    settings.orientation === "portrait" ? Math.max(baseW, baseH) : Math.min(baseW, baseH);

  return {
    valid: !widthError && !heightError,
    widthMm,
    heightMm,
    widthError,
    heightError,
  };
}

export function checkLabelLegibilityWarning(
  product: ValidatedBarcodeProduct,
  settings: LabelDesignSettings,
  widthMm: number,
  heightMm: number
): string | null {
  let activeTextLines = 0;
  if (settings.showBrand && product.brandName) activeTextLines++;
  if (settings.showProductName && product.productName) activeTextLines++;
  if (settings.showSku && product.sku) activeTextLines++;
  if (settings.showProductCode) activeTextLines++;
  if ((settings.showMrp && product.mrp !== null) || (settings.showSellingPrice && product.sellingPrice !== null)) {
    activeTextLines++;
  }
  if (product.description) activeTextLines++;
  if (product.batchNumber || product.manufacturingDate || product.expiryDate) activeTextLines++;

  if (heightMm <= 28 && (activeTextLines > 3 || settings.barcodeHeightPx > 46)) {
    return `Label height (${widthMm} × ${heightMm} mm) is compact for ${activeTextLines} detail rows. Hide optional fields, lower barcode height, or choose Medium (60 × 40 mm) / Large (100 × 50 mm) for better print legibility.`;
  }
  if (widthMm <= 50 && product.productName.length > 28 && settings.showProductName) {
    return `Long product names may truncate on a ${widthMm} mm wide label. Consider shortening the label title or using a wider label size.`;
  }
  if (heightMm < 34 && activeTextLines > 5) {
    return `Many optional fields are active for a ${widthMm} × ${heightMm} mm label. Some details may appear cramped when printed.`;
  }
  return null;
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

export function parseProductsCsv(csvText: string): {
  products: ValidatedBarcodeProduct[];
  errors: string[];
} {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length === 0) {
    return { products: [], errors: ["CSV file or input is empty."] };
  }

  const firstCells = parseCsvLine(lines[0]).map((c) => c.toLowerCase());
  const hasHeader =
    firstCells.includes("productname") ||
    firstCells.includes("product_name") ||
    firstCells.includes("barcode") ||
    firstCells.includes("barcodevalue");

  const startIndex = hasHeader ? 1 : 0;
  if (lines.length <= startIndex) {
    return { products: [], errors: ["No product rows found after CSV header."] };
  }

  const products: ValidatedBarcodeProduct[] = [];
  const errors: string[] = [];

  for (let idx = startIndex; idx < lines.length; idx++) {
    const rowNum = idx + 1;
    const cols = parseCsvLine(lines[idx]);
    // Expected columns: productName,barcodeValue,format,sku,mrp,sellingPrice,brandName,copies
    if (cols.length < 2) {
      errors.push(`Row ${rowNum}: Expected at least Product Name and Barcode Value columns.`);
      continue;
    }
    const rawFormat = (cols[2] || "CODE128").toUpperCase();
    if (!["CODE128", "EAN13", "UPC", "QR"].includes(rawFormat)) {
      errors.push(
        `Row ${rowNum}: Unsupported format '${cols[2]}'. Use CODE128, EAN13, UPC, or QR.`
      );
      continue;
    }

    const res = validateProductForm(
      {
        productName: cols[0] ?? "",
        barcodeValue: cols[1] ?? "",
        format: rawFormat as BarcodeFormat,
        sku: cols[3] ?? "",
        mrp: cols[4] ?? "",
        sellingPrice: cols[5] ?? "",
        brandName: cols[6] ?? "",
        copies: cols[7] || "1",
      },
      `csv-${rowNum}-${Date.now()}`
    );

    if (!res.valid || !res.product) {
      const firstErr = Object.values(res.errors)[0] || "Invalid row data.";
      errors.push(`Row ${rowNum}: ${firstErr}`);
      continue;
    }
    products.push(res.product);
  }

  return { products, errors };
}

export function expandProductsByCopies(
  products: ValidatedBarcodeProduct[]
): ValidatedBarcodeProduct[] {
  const expanded: ValidatedBarcodeProduct[] = [];
  for (const prod of products) {
    for (let i = 0; i < prod.copies; i++) {
      expanded.push(prod);
    }
  }
  return expanded;
}
