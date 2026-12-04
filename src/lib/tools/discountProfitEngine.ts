export type ProfitStatus = "profitable" | "break-even" | "loss";

export interface DiscountProfitInput {
  productName?: string;
  purchaseCost: number;
  originalSellingPrice: number;
  discountPercentage: number;
  quantity?: number;
}

export interface DiscountProfitFormValues {
  productName: string;
  purchaseCost: string;
  originalSellingPrice: string;
  discountPercentage: string;
  quantity: string;
}

export type FormFieldErrors = Partial<
  Record<"purchaseCost" | "originalSellingPrice" | "discountPercentage" | "quantity", string>
>;

export interface ValidationResult {
  valid: boolean;
  errors: FormFieldErrors;
  parsed?: DiscountProfitInput;
}

export interface DiscountComparisonRow {
  discountPercentage: number;
  discountAmount: number;
  finalSellingPrice: number;
  profitPerUnit: number;
  profitMargin: number | null;
  markup: number | null;
  status: ProfitStatus;
  exceedsMaxDiscount: boolean;
  isCurrentDiscount: boolean;
}

export interface DiscountProfitResult {
  productName: string;
  purchaseCost: number;
  originalSellingPrice: number;
  discountPercentage: number;
  quantity: number;
  discountAmount: number;
  discountedSellingPrice: number;
  originalProfitPerUnit: number;
  profitAfterDiscount: number;
  originalProfitMargin: number | null;
  newProfitMargin: number | null;
  originalMarkup: number | null;
  newMarkup: number | null;
  profitLostPerUnit: number;
  totalProfitLost: number;
  profitReductionPercentage: number | null;
  totalProfitAfterDiscount: number;
  maxDiscountWithoutLoss: number | null;
  rawMaxDiscountWithoutLoss: number | null;
  isAlreadyAtLossBeforeDiscount: boolean;
  isBreakEvenBeforeDiscount: boolean;
  exceedsMaxDiscount: boolean;
  status: ProfitStatus;
  comparisonRows: DiscountComparisonRow[];
}

export const COMPARISON_DISCOUNT_RATES = [5, 10, 15, 20, 25] as const;

const EPSILON = 1e-9;

function cleanZero(value: number): number {
  if (!Number.isFinite(value) || Object.is(value, -0) || Math.abs(value) < 1e-12) {
    return 0;
  }
  return value;
}

export function getProfitStatus(profitPerUnit: number): ProfitStatus {
  if (profitPerUnit > EPSILON) return "profitable";
  if (profitPerUnit < -EPSILON) return "loss";
  return "break-even";
}

export function validateDiscountProfitForm(values: DiscountProfitFormValues): ValidationResult {
  const errors: FormFieldErrors = {};

  const costRaw = values.purchaseCost.trim();
  const sellingRaw = values.originalSellingPrice.trim();
  const discountRaw = values.discountPercentage.trim();
  const quantityRaw = values.quantity.trim();

  const purchaseCost = Number(costRaw);
  if (!costRaw) {
    errors.purchaseCost = "Please enter the purchase cost.";
  } else if (!Number.isFinite(purchaseCost)) {
    errors.purchaseCost = "Please enter a valid number for purchase cost.";
  } else if (purchaseCost < 0) {
    errors.purchaseCost = "Purchase cost cannot be negative.";
  } else if (purchaseCost > 1e12) {
    errors.purchaseCost = "Please enter a purchase cost within ₹1,00,000 crore.";
  }

  const originalSellingPrice = Number(sellingRaw);
  if (!sellingRaw) {
    errors.originalSellingPrice = "Please enter the original selling price.";
  } else if (!Number.isFinite(originalSellingPrice)) {
    errors.originalSellingPrice = "Please enter a valid number for original selling price.";
  } else if (originalSellingPrice < 0) {
    errors.originalSellingPrice = "Original selling price cannot be negative.";
  } else if (originalSellingPrice > 1e12) {
    errors.originalSellingPrice = "Please enter a selling price within ₹1,00,000 crore.";
  }

  const discountPercentage = Number(discountRaw);
  if (!discountRaw) {
    errors.discountPercentage = "Please enter a discount percentage (0% to 100%).";
  } else if (!Number.isFinite(discountPercentage)) {
    errors.discountPercentage = "Please enter a valid discount percentage.";
  } else if (discountPercentage < 0 || discountPercentage > 100) {
    errors.discountPercentage = "Discount percentage must be between 0% and 100%.";
  }

  let quantity = 1;
  if (quantityRaw !== "") {
    const parsedQty = Number(quantityRaw);
    if (!Number.isFinite(parsedQty) || !Number.isInteger(parsedQty) || parsedQty < 1) {
      errors.quantity = "Quantity must be a positive whole number (1 or more).";
    } else if (parsedQty > 1_000_000_000) {
      errors.quantity = "Quantity must not exceed 1,00,00,00,000 units.";
    } else {
      quantity = parsedQty;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    parsed: {
      productName: values.productName.trim(),
      purchaseCost,
      originalSellingPrice,
      discountPercentage,
      quantity,
    },
  };
}

export function calculateDiscountProfit(input: DiscountProfitInput): DiscountProfitResult {
  const productName = (input.productName ?? "").trim() || "Unnamed Product";
  const purchaseCost = cleanZero(Math.max(0, Number.isFinite(input.purchaseCost) ? input.purchaseCost : 0));
  const originalSellingPrice = cleanZero(
    Math.max(0, Number.isFinite(input.originalSellingPrice) ? input.originalSellingPrice : 0)
  );
  const discountPercentage = cleanZero(
    Math.min(100, Math.max(0, Number.isFinite(input.discountPercentage) ? input.discountPercentage : 0))
  );
  const rawQuantity = input.quantity ?? 1;
  const quantity =
    Number.isFinite(rawQuantity) && Number.isInteger(rawQuantity) && rawQuantity >= 1
      ? rawQuantity
      : 1;

  // A. Discount Amount = Original Selling Price × Discount Percentage / 100
  const discountAmount = cleanZero((originalSellingPrice * discountPercentage) / 100);

  // B. Discounted Selling Price = Original Selling Price − Discount Amount
  const discountedSellingPrice = cleanZero(originalSellingPrice - discountAmount);

  // C. Original Profit Per Unit = Original Selling Price − Purchase Cost
  const originalProfitPerUnit = cleanZero(originalSellingPrice - purchaseCost);

  // D. Profit After Discount = Discounted Selling Price − Purchase Cost
  const profitAfterDiscount = cleanZero(discountedSellingPrice - purchaseCost);

  // E. Original Profit Margin = (Original Profit / Original Selling Price) × 100
  const originalProfitMargin =
    originalSellingPrice > EPSILON
      ? cleanZero((originalProfitPerUnit / originalSellingPrice) * 100)
      : null;

  // F. New Profit Margin = (Profit After Discount / Discounted Selling Price) × 100
  const newProfitMargin =
    discountedSellingPrice > EPSILON
      ? cleanZero((profitAfterDiscount / discountedSellingPrice) * 100)
      : null;

  // G. Original Markup = (Original Profit / Purchase Cost) × 100
  const originalMarkup =
    purchaseCost > EPSILON ? cleanZero((originalProfitPerUnit / purchaseCost) * 100) : null;

  // H. New Markup = (Profit After Discount / Purchase Cost) × 100
  const newMarkup =
    purchaseCost > EPSILON ? cleanZero((profitAfterDiscount / purchaseCost) * 100) : null;

  // I. Profit Lost Per Unit = Original Profit − Profit After Discount
  const profitLostPerUnit = cleanZero(originalProfitPerUnit - profitAfterDiscount);
  const totalProfitLost = cleanZero(profitLostPerUnit * quantity);

  // Profit Reduction Percentage
  let profitReductionPercentage: number | null = null;
  if (originalProfitPerUnit > EPSILON) {
    profitReductionPercentage = cleanZero((profitLostPerUnit / originalProfitPerUnit) * 100);
  } else if (Math.abs(originalProfitPerUnit) <= EPSILON && Math.abs(profitLostPerUnit) <= EPSILON) {
    profitReductionPercentage = 0;
  }

  // J. Total Profit After Discount = Profit After Discount × Quantity
  const totalProfitAfterDiscount = cleanZero(profitAfterDiscount * quantity);

  // K. Maximum Discount Without Loss = ((Original Selling Price − Purchase Cost) / Original Selling Price) × 100
  const rawMaxDiscountWithoutLoss =
    originalSellingPrice > EPSILON
      ? cleanZero(((originalSellingPrice - purchaseCost) / originalSellingPrice) * 100)
      : null;
  const maxDiscountWithoutLoss =
    rawMaxDiscountWithoutLoss !== null ? cleanZero(Math.max(0, rawMaxDiscountWithoutLoss)) : null;

  const isAlreadyAtLossBeforeDiscount = originalProfitPerUnit < -EPSILON;
  const isBreakEvenBeforeDiscount = Math.abs(originalProfitPerUnit) <= EPSILON;
  const exceedsMaxDiscount =
    rawMaxDiscountWithoutLoss !== null
      ? discountPercentage > rawMaxDiscountWithoutLoss + EPSILON
      : profitAfterDiscount < -EPSILON;

  const status = getProfitStatus(profitAfterDiscount);

  const comparisonRows: DiscountComparisonRow[] = COMPARISON_DISCOUNT_RATES.map((pct) => {
    const rowDiscountAmount = cleanZero((originalSellingPrice * pct) / 100);
    const rowFinalSellingPrice = cleanZero(originalSellingPrice - rowDiscountAmount);
    const rowProfitPerUnit = cleanZero(rowFinalSellingPrice - purchaseCost);
    const rowProfitMargin =
      rowFinalSellingPrice > EPSILON
        ? cleanZero((rowProfitPerUnit / rowFinalSellingPrice) * 100)
        : null;
    const rowMarkup =
      purchaseCost > EPSILON ? cleanZero((rowProfitPerUnit / purchaseCost) * 100) : null;
    const rowExceedsMax =
      rawMaxDiscountWithoutLoss !== null
        ? pct > rawMaxDiscountWithoutLoss + EPSILON
        : rowProfitPerUnit < -EPSILON;

    return {
      discountPercentage: pct,
      discountAmount: rowDiscountAmount,
      finalSellingPrice: rowFinalSellingPrice,
      profitPerUnit: rowProfitPerUnit,
      profitMargin: rowProfitMargin,
      markup: rowMarkup,
      status: getProfitStatus(rowProfitPerUnit),
      exceedsMaxDiscount: rowExceedsMax,
      isCurrentDiscount: Math.abs(pct - discountPercentage) < EPSILON,
    };
  });

  return {
    productName,
    purchaseCost,
    originalSellingPrice,
    discountPercentage,
    quantity,
    discountAmount,
    discountedSellingPrice,
    originalProfitPerUnit,
    profitAfterDiscount,
    originalProfitMargin,
    newProfitMargin,
    originalMarkup,
    newMarkup,
    profitLostPerUnit,
    totalProfitLost,
    profitReductionPercentage,
    totalProfitAfterDiscount,
    maxDiscountWithoutLoss,
    rawMaxDiscountWithoutLoss,
    isAlreadyAtLossBeforeDiscount,
    isBreakEvenBeforeDiscount,
    exceedsMaxDiscount,
    status,
    comparisonRows,
  };
}

export function formatINR(value: number, prefix = "₹"): string {
  const normalized = cleanZero(value);
  const rounded = Math.round(normalized * 100) / 100;
  const isNegative = rounded < 0;
  const abs = Math.abs(rounded);
  const hasFraction = Math.abs(abs - Math.round(abs)) > 1e-9;

  const formattedNumber = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(abs);

  const formatted = prefix === "₹" ? `₹${formattedNumber}` : `${prefix} ${formattedNumber}`;
  return isNegative ? `-${formatted}` : formatted;
}

export function formatIndianNumber(value: number): string {
  const normalized = cleanZero(value);
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
  }).format(normalized);
}

export function formatPercentage(value: number | null, fallback = "Not Applicable"): string {
  if (value === null || !Number.isFinite(value)) {
    return fallback;
  }
  const normalized = cleanZero(value);
  const rounded = Math.round(normalized * 100) / 100;
  return `${Number(rounded.toFixed(2))}%`;
}

export function getStatusDetails(result: DiscountProfitResult): {
  label: string;
  headline: string;
  explanation: string;
} {
  if (result.status === "profitable") {
    return {
      label: "Profitable",
      headline: `Earning ${formatINR(result.profitAfterDiscount)} profit per unit`,
      explanation: `Even after a ${formatPercentage(result.discountPercentage)} discount, your selling price (${formatINR(result.discountedSellingPrice)}) stays above your purchase cost (${formatINR(result.purchaseCost)}).`,
    };
  }
  if (result.status === "break-even") {
    return {
      label: "Break-even",
      headline: "Zero profit and zero loss",
      explanation: `At a ${formatPercentage(result.discountPercentage)} discount, your discounted selling price (${formatINR(result.discountedSellingPrice)}) equals your purchase cost (${formatINR(result.purchaseCost)}). You cover cost only.`,
    };
  }
  const lossPerUnit = Math.abs(result.profitAfterDiscount);
  return {
    label: "Loss",
    headline: `Losing ${formatINR(lossPerUnit)} per unit`,
    explanation: `A ${formatPercentage(result.discountPercentage)} discount drops your selling price (${formatINR(result.discountedSellingPrice)}) below your purchase cost (${formatINR(result.purchaseCost)}), creating a loss of ${formatINR(lossPerUnit)} per unit.`,
  };
}

export function buildSummaryCopyText(result: DiscountProfitResult, dateLabel: string): string {
  const statusInfo = getStatusDetails(result);
  const maxDiscountText =
    result.maxDiscountWithoutLoss === null
      ? "Not Applicable (Original selling price is ₹0)"
      : result.isAlreadyAtLossBeforeDiscount
      ? "0% (Already sold at a loss before discount)"
      : formatPercentage(result.maxDiscountWithoutLoss);

  const lines = [
    "ATRIOWINGS TOOLS — DISCOUNT & PROFIT IMPACT SUMMARY",
    `Generated via Atriowings Billing Software on ${dateLabel}`,
    "------------------------------------------------------------",
    `Product Name: ${result.productName}`,
    `Purchase Cost (per unit): ${formatINR(result.purchaseCost)}`,
    `Original Selling Price (per unit): ${formatINR(result.originalSellingPrice)}`,
    `Discount Applied: ${formatPercentage(result.discountPercentage)}`,
    `Quantity: ${formatIndianNumber(result.quantity)} unit(s)`,
    "",
    `Status: ${statusInfo.label} — ${statusInfo.headline}`,
    "",
    "KEY RESULTS",
    `• Discount Amount (per unit): ${formatINR(result.discountAmount)}`,
    `• Final Selling Price (per unit): ${formatINR(result.discountedSellingPrice)}`,
    `• Profit Per Unit After Discount: ${formatINR(result.profitAfterDiscount)}`,
    `• Profit Margin After Discount: ${formatPercentage(result.newProfitMargin)}`,
    `• Total Profit (${formatIndianNumber(result.quantity)} unit${result.quantity > 1 ? "s" : ""}): ${formatINR(result.totalProfitAfterDiscount)}`,
    "",
    "BEFORE VS AFTER DISCOUNT",
    `• Selling Price: ${formatINR(result.originalSellingPrice)} -> ${formatINR(result.discountedSellingPrice)}`,
    `• Purchase Cost: ${formatINR(result.purchaseCost)} -> ${formatINR(result.purchaseCost)}`,
    `• Profit Per Unit: ${formatINR(result.originalProfitPerUnit)} -> ${formatINR(result.profitAfterDiscount)}`,
    `• Profit Margin: ${formatPercentage(result.originalProfitMargin)} -> ${formatPercentage(result.newProfitMargin)}`,
    `• Markup: ${formatPercentage(result.originalMarkup)} -> ${formatPercentage(result.newMarkup)}`,
    "",
    "PROFIT IMPACT SUMMARY",
    `• Profit Lost Per Unit: ${formatINR(result.profitLostPerUnit)}`,
    `• Total Profit Lost: ${formatINR(result.totalProfitLost)}`,
    `• Profit Reduction: ${formatPercentage(result.profitReductionPercentage)}`,
    `• Maximum Discount Without Loss: ${maxDiscountText}`,
  ];

  return lines.join("\n");
}
