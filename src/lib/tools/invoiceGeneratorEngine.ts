import { formatINR } from "./discountProfitEngine";

export const INVOICE_GST_RATES = [0, 5, 12, 18, 28] as const;
export type InvoiceGstRate = (typeof INVOICE_GST_RATES)[number];
export type InvoiceSupplyType = "intra-state" | "inter-state";

export interface InvoiceLineItemForm {
  id: string;
  name: string;
  quantity: string;
  rate: string;
}

export interface InvoiceFormValues {
  businessName: string;
  businessAddress: string;
  businessPhone: string;
  businessGstin: string;
  customerName: string;
  customerAddress: string;
  customerPhone: string;
  customerGstin: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  items: InvoiceLineItemForm[];
  discount: string;
  gstEnabled: boolean;
  gstRate: InvoiceGstRate;
  supplyType: InvoiceSupplyType;
  notes: string;
}

export interface ValidatedInvoiceItem {
  id: string;
  name: string;
  quantity: number;
  rate: number;
  lineTotal: number;
}

export interface InvoiceCalculationResult {
  businessName: string;
  businessAddress: string;
  businessPhone: string;
  businessGstin: string;
  customerName: string;
  customerAddress: string;
  customerPhone: string;
  customerGstin: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  items: ValidatedInvoiceItem[];
  subtotal: number;
  discount: number;
  taxableAmount: number;
  gstEnabled: boolean;
  gstRate: InvoiceGstRate;
  supplyType: InvoiceSupplyType;
  cgstRate: number;
  sgstRate: number;
  igstRate: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalGst: number;
  grandTotal: number;
  notes: string;
}

export interface InvoiceItemError {
  name?: string;
  quantity?: string;
  rate?: string;
}

export interface InvoiceFormErrors {
  businessName?: string;
  customerName?: string;
  invoiceNumber?: string;
  invoiceDate?: string;
  dueDate?: string;
  discount?: string;
  gstRate?: string;
  items?: Record<string, InvoiceItemError>;
}

export interface InvoiceValidationResult {
  valid: boolean;
  errors: InvoiceFormErrors;
  parsed?: InvoiceCalculationResult;
}

function roundCurrency(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return Object.is(rounded, -0) || Math.abs(rounded) < 1e-9 ? 0 : rounded;
}

export function getTodayLocalDateISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function generateDraftInvoiceNumber(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `INV-${y}${m}${d}-001`;
}

export function formatInvoiceDisplayDate(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  if (Number.isNaN(dt.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(dt);
}

export function calculateInvoiceTotals(params: {
  items: { id: string; name: string; quantity: number; rate: number }[];
  discount: number;
  gstEnabled: boolean;
  gstRate: InvoiceGstRate;
  supplyType: InvoiceSupplyType;
}): {
  items: ValidatedInvoiceItem[];
  subtotal: number;
  discount: number;
  taxableAmount: number;
  cgstRate: number;
  sgstRate: number;
  igstRate: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalGst: number;
  grandTotal: number;
} {
  const computedItems: ValidatedInvoiceItem[] = params.items.map((item) => {
    const qty = Number.isFinite(item.quantity) && item.quantity > 0 ? item.quantity : 0;
    const rate = Number.isFinite(item.rate) && item.rate >= 0 ? item.rate : 0;
    return {
      id: item.id,
      name: item.name.trim(),
      quantity: qty,
      rate: roundCurrency(rate),
      lineTotal: roundCurrency(qty * rate),
    };
  });

  const subtotal = roundCurrency(computedItems.reduce((sum, item) => sum + item.lineTotal, 0));
  const discount = roundCurrency(Math.min(subtotal, Math.max(0, params.discount || 0)));
  const taxableAmount = roundCurrency(Math.max(0, subtotal - discount));

  let cgstRate = 0;
  let sgstRate = 0;
  let igstRate = 0;
  let cgstAmount = 0;
  let sgstAmount = 0;
  let igstAmount = 0;
  let totalGst = 0;

  if (params.gstEnabled && params.gstRate > 0 && taxableAmount > 0) {
    if (params.supplyType === "intra-state") {
      cgstRate = params.gstRate / 2;
      sgstRate = params.gstRate / 2;
      cgstAmount = roundCurrency((taxableAmount * cgstRate) / 100);
      sgstAmount = roundCurrency((taxableAmount * sgstRate) / 100);
      totalGst = roundCurrency(cgstAmount + sgstAmount);
    } else {
      igstRate = params.gstRate;
      igstAmount = roundCurrency((taxableAmount * igstRate) / 100);
      totalGst = igstAmount;
    }
  }

  const grandTotal = roundCurrency(taxableAmount + totalGst);

  return {
    items: computedItems,
    subtotal,
    discount,
    taxableAmount,
    cgstRate,
    sgstRate,
    igstRate,
    cgstAmount,
    sgstAmount,
    igstAmount,
    totalGst,
    grandTotal,
  };
}

export function validateInvoiceForm(values: InvoiceFormValues): InvoiceValidationResult {
  const errors: InvoiceFormErrors = {};

  const businessName = values.businessName.trim();
  if (!businessName) {
    errors.businessName = "Business name is required.";
  }

  const customerName = values.customerName.trim();
  if (!customerName) {
    errors.customerName = "Customer name is required.";
  }

  const invoiceNumber = values.invoiceNumber.trim();
  if (!invoiceNumber) {
    errors.invoiceNumber = "Invoice number cannot be blank.";
  }

  const invoiceDate = values.invoiceDate.trim();
  if (!invoiceDate || !/^\d{4}-\d{2}-\d{2}$/.test(invoiceDate)) {
    errors.invoiceDate = "Please enter a valid invoice date.";
  }

  const dueDate = values.dueDate.trim();
  if (dueDate !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
    errors.dueDate = "Please enter a valid due date.";
  }

  if (!INVOICE_GST_RATES.includes(values.gstRate)) {
    errors.gstRate = "Please select a supported GST rate (0%, 5%, 12%, 18%, or 28%).";
  }

  const itemErrors: Record<string, InvoiceItemError> = {};
  const parsedItems: { id: string; name: string; quantity: number; rate: number }[] = [];

  for (const item of values.items) {
    const err: InvoiceItemError = {};
    const name = item.name.trim();
    if (!name) {
      err.name = "Item name is required.";
    }

    const qtyRaw = item.quantity.trim();
    const qty = Number(qtyRaw);
    if (qtyRaw === "" || !Number.isFinite(qty) || qty <= 0) {
      err.quantity = "Quantity must be greater than 0.";
    }

    const rateRaw = item.rate.trim();
    const rate = Number(rateRaw);
    if (rateRaw === "" || !Number.isFinite(rate) || rate < 0) {
      err.rate = "Rate cannot be negative.";
    }

    if (err.name || err.quantity || err.rate) {
      itemErrors[item.id] = err;
    } else {
      parsedItems.push({ id: item.id, name, quantity: qty, rate });
    }
  }

  if (Object.keys(itemErrors).length > 0) {
    errors.items = itemErrors;
  }

  const provisionalTotals = calculateInvoiceTotals({
    items: parsedItems,
    discount: 0,
    gstEnabled: values.gstEnabled,
    gstRate: values.gstRate,
    supplyType: values.supplyType,
  });

  const discountRaw = values.discount.trim();
  let discountVal = 0;
  if (discountRaw !== "") {
    discountVal = Number(discountRaw);
    if (!Number.isFinite(discountVal) || discountVal < 0) {
      errors.discount = "Discount cannot be negative.";
    } else if (
      Object.keys(itemErrors).length === 0 &&
      discountVal > provisionalTotals.subtotal + 1e-9
    ) {
      errors.discount = "Discount cannot exceed the subtotal.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const totals = calculateInvoiceTotals({
    items: parsedItems,
    discount: discountVal,
    gstEnabled: values.gstEnabled,
    gstRate: values.gstRate,
    supplyType: values.supplyType,
  });

  return {
    valid: true,
    errors: {},
    parsed: {
      businessName,
      businessAddress: values.businessAddress.trim(),
      businessPhone: values.businessPhone.trim(),
      businessGstin: values.businessGstin.trim(),
      customerName,
      customerAddress: values.customerAddress.trim(),
      customerPhone: values.customerPhone.trim(),
      customerGstin: values.customerGstin.trim(),
      invoiceNumber,
      invoiceDate,
      dueDate,
      items: totals.items,
      subtotal: totals.subtotal,
      discount: totals.discount,
      taxableAmount: totals.taxableAmount,
      gstEnabled: values.gstEnabled,
      gstRate: values.gstRate,
      supplyType: values.supplyType,
      cgstRate: totals.cgstRate,
      sgstRate: totals.sgstRate,
      igstRate: totals.igstRate,
      cgstAmount: totals.cgstAmount,
      sgstAmount: totals.sgstAmount,
      igstAmount: totals.igstAmount,
      totalGst: totals.totalGst,
      grandTotal: totals.grandTotal,
      notes: values.notes.trim(),
    },
  };
}

export function buildInvoicePreviewSnapshot(values: InvoiceFormValues): InvoiceCalculationResult {
  const safeItems = values.items.map((item) => {
    const qty = Number(item.quantity);
    const rate = Number(item.rate);
    return {
      id: item.id,
      name: item.name.trim() || "Item / Service",
      quantity: Number.isFinite(qty) && qty > 0 ? qty : 0,
      rate: Number.isFinite(rate) && rate >= 0 ? rate : 0,
    };
  });

  const discountNum = Number(values.discount);
  const safeDiscount = Number.isFinite(discountNum) && discountNum >= 0 ? discountNum : 0;

  const totals = calculateInvoiceTotals({
    items: safeItems,
    discount: safeDiscount,
    gstEnabled: values.gstEnabled,
    gstRate: values.gstRate,
    supplyType: values.supplyType,
  });

  return {
    businessName: values.businessName.trim() || "Your Business Name",
    businessAddress: values.businessAddress.trim(),
    businessPhone: values.businessPhone.trim(),
    businessGstin: values.businessGstin.trim(),
    customerName: values.customerName.trim() || "Customer Name",
    customerAddress: values.customerAddress.trim(),
    customerPhone: values.customerPhone.trim(),
    customerGstin: values.customerGstin.trim(),
    invoiceNumber: values.invoiceNumber.trim() || "INV-DRAFT",
    invoiceDate: values.invoiceDate.trim(),
    dueDate: values.dueDate.trim(),
    items: totals.items,
    subtotal: totals.subtotal,
    discount: totals.discount,
    taxableAmount: totals.taxableAmount,
    gstEnabled: values.gstEnabled,
    gstRate: values.gstRate,
    supplyType: values.supplyType,
    cgstRate: totals.cgstRate,
    sgstRate: totals.sgstRate,
    igstRate: totals.igstRate,
    cgstAmount: totals.cgstAmount,
    sgstAmount: totals.sgstAmount,
    igstAmount: totals.igstAmount,
    totalGst: totals.totalGst,
    grandTotal: totals.grandTotal,
    notes: values.notes.trim(),
  };
}

export function buildInvoiceCopyText(invoice: InvoiceCalculationResult): string {
  const lines = [
    `INVOICE ${invoice.invoiceNumber}`,
    `From: ${invoice.businessName}`,
    `To: ${invoice.customerName}`,
    `Date: ${formatInvoiceDisplayDate(invoice.invoiceDate)}`,
  ];
  if (invoice.dueDate) {
    lines.push(`Due Date: ${formatInvoiceDisplayDate(invoice.dueDate)}`);
  }
  lines.push("----------------------------------------");
  invoice.items.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. ${item.name} — ${item.quantity} x ${formatINR(item.rate)} = ${formatINR(item.lineTotal)}`
    );
  });
  lines.push("----------------------------------------");
  lines.push(`Subtotal: ${formatINR(invoice.subtotal)}`);
  if (invoice.discount > 0) {
    lines.push(`Discount: -${formatINR(invoice.discount)}`);
    lines.push(`Taxable Amount: ${formatINR(invoice.taxableAmount)}`);
  }
  if (invoice.gstEnabled) {
    if (invoice.supplyType === "intra-state") {
      lines.push(`CGST (${invoice.cgstRate}%): ${formatINR(invoice.cgstAmount)}`);
      lines.push(`SGST (${invoice.sgstRate}%): ${formatINR(invoice.sgstAmount)}`);
    } else {
      lines.push(`IGST (${invoice.igstRate}%): ${formatINR(invoice.igstAmount)}`);
    }
  }
  lines.push(`Grand Total: ${formatINR(invoice.grandTotal)}`);
  return lines.join("\n");
}
