import { formatIndianNumber, formatINR } from "./discountProfitEngine";

export type SalesInputMode = "direct" | "period";

export type StockHealthStatus =
  | "reorder-now"
  | "reorder-soon"
  | "stock-healthy"
  | "no-sales-data";

export interface SmartReorderInput {
  productName?: string;
  currentStock: number;
  minimumStockLevel?: number | null;
  leadTimeDays: number;
  salesInputMode?: SalesInputMode;
  averageDailySales: number;
  totalUnitsSold?: number | null;
  salesPeriodDays?: number;
  safetyStock: number;
  desiredCoverageDays: number;
  purchasePrice?: number | null;
  minimumOrderQuantity?: number | null;
  packSize?: number | null;
}

export interface SmartReorderFormValues {
  productName: string;
  currentStock: string;
  minimumStockLevel: string;
  leadTimeDays: string;
  salesInputMode: SalesInputMode;
  averageDailySales: string;
  totalUnitsSold: string;
  salesPeriodDays: string;
  safetyStock: string;
  desiredCoverageDays: string;
  purchasePrice: string;
  minimumOrderQuantity: string;
  packSize: string;
}

export type ReorderFieldErrorKey =
  | "currentStock"
  | "minimumStockLevel"
  | "leadTimeDays"
  | "averageDailySales"
  | "totalUnitsSold"
  | "salesPeriodDays"
  | "safetyStock"
  | "desiredCoverageDays"
  | "purchasePrice"
  | "minimumOrderQuantity"
  | "packSize";

export type ReorderFormErrors = Partial<Record<ReorderFieldErrorKey, string>>;

export interface ReorderValidationResult {
  valid: boolean;
  errors: ReorderFormErrors;
  parsed?: SmartReorderInput;
}

export interface SmartReorderResult {
  productName: string;
  currentStock: number;
  minimumStockLevel: number | null;
  leadTimeDays: number;
  salesInputMode: SalesInputMode;
  averageDailySales: number;
  totalUnitsSold: number | null;
  salesPeriodDays: number;
  safetyStock: number;
  desiredCoverageDays: number;
  purchasePrice: number | null;
  minimumOrderQuantity: number | null;
  packSize: number | null;
  // Calculated metrics
  leadTimeDemand: number;
  daysOfStockRemaining: number | null;
  reorderPoint: number;
  reorderSoonThreshold: number;
  targetStock: number;
  baseRecommendedQuantity: number;
  quantityAfterMoq: number;
  finalRecommendedQuantity: number;
  moqApplied: boolean;
  packRoundingApplied: boolean;
  estimatedPurchaseCost: number | null;
  projectedStockAfterReorder: number;
  daysUntilReorderPoint: number | null;
  status: StockHealthStatus;
  explanation: string;
}

const EPSILON = 1e-9;
const MAX_VALUE = 1e12;
export const REORDER_SOON_BUFFER_DAYS = 7;

function cleanNum(value: number): number {
  if (!Number.isFinite(value) || Object.is(value, -0) || Math.abs(value) < 1e-12) {
    return 0;
  }
  return value;
}

function roundTwo(value: number): number {
  return cleanNum(Math.round((value + Number.EPSILON) * 100) / 100);
}

export function formatUnits(value: number | null, fallback = "Not Applicable"): string {
  if (value === null || !Number.isFinite(value)) return fallback;
  const rounded = roundTwo(value);
  return formatIndianNumber(rounded);
}

export function formatDays(value: number | null, fallback = "No recent sales entered"): string {
  if (value === null || !Number.isFinite(value)) return fallback;
  const rounded = roundTwo(value);
  const formatted = formatIndianNumber(rounded);
  return `${formatted} ${rounded === 1 ? "day" : "days"}`;
}

export function validateSmartReorderForm(
  values: SmartReorderFormValues
): ReorderValidationResult {
  const errors: ReorderFormErrors = {};

  // Current Available Stock (>= 0, required)
  const stockRaw = values.currentStock.trim();
  const currentStock = Number(stockRaw);
  if (!stockRaw) {
    errors.currentStock = "Please enter the current available stock.";
  } else if (!Number.isFinite(currentStock)) {
    errors.currentStock = "Please enter a valid number for current stock.";
  } else if (currentStock < 0) {
    errors.currentStock = "Current stock cannot be negative.";
  } else if (currentStock > MAX_VALUE) {
    errors.currentStock = "Current stock value is too large.";
  }

  // Minimum Stock Level (optional >= 0)
  let minimumStockLevel: number | null = null;
  const minLevelRaw = values.minimumStockLevel.trim();
  if (minLevelRaw !== "") {
    const parsedMin = Number(minLevelRaw);
    if (!Number.isFinite(parsedMin)) {
      errors.minimumStockLevel = "Please enter a valid number for minimum stock level.";
    } else if (parsedMin < 0) {
      errors.minimumStockLevel = "Minimum stock level cannot be negative.";
    } else if (parsedMin > MAX_VALUE) {
      errors.minimumStockLevel = "Minimum stock level is too large.";
    } else {
      minimumStockLevel = cleanNum(parsedMin);
    }
  }

  // Supplier Lead Time (days, >= 0, required)
  const leadRaw = values.leadTimeDays.trim();
  const leadTimeDays = Number(leadRaw);
  if (!leadRaw) {
    errors.leadTimeDays = "Please enter the supplier lead time in days.";
  } else if (!Number.isFinite(leadTimeDays)) {
    errors.leadTimeDays = "Please enter a valid number for supplier lead time.";
  } else if (leadTimeDays < 0) {
    errors.leadTimeDays = "Supplier lead time cannot be negative.";
  } else if (leadTimeDays > 3650) {
    errors.leadTimeDays = "Supplier lead time must not exceed 3,650 days.";
  }

  // Average Daily Sales Calculation Period (days, > 0, default 30)
  const periodRaw = values.salesPeriodDays.trim();
  let salesPeriodDays = 30;
  if (periodRaw !== "") {
    const parsedPeriod = Number(periodRaw);
    if (!Number.isFinite(parsedPeriod) || parsedPeriod <= 0) {
      errors.salesPeriodDays = "Sales calculation period must be greater than 0 days.";
    } else if (parsedPeriod > 3650) {
      errors.salesPeriodDays = "Sales calculation period must not exceed 3,650 days.";
    } else {
      salesPeriodDays = cleanNum(parsedPeriod);
    }
  }

  // Average Daily Sales (direct vs period)
  let averageDailySales = 0;
  let totalUnitsSold: number | null = null;

  if (values.salesInputMode === "direct") {
    const salesRaw = values.averageDailySales.trim();
    const parsedSales = Number(salesRaw);
    if (!salesRaw) {
      errors.averageDailySales = "Please enter average daily sales (enter 0 if there are no sales).";
    } else if (!Number.isFinite(parsedSales)) {
      errors.averageDailySales = "Please enter a valid number for average daily sales.";
    } else if (parsedSales < 0) {
      errors.averageDailySales = "Average daily sales cannot be negative.";
    } else if (parsedSales > MAX_VALUE) {
      errors.averageDailySales = "Average daily sales value is too large.";
    } else {
      averageDailySales = cleanNum(parsedSales);
    }
  } else {
    const unitsRaw = values.totalUnitsSold.trim();
    const parsedUnits = Number(unitsRaw);
    if (!unitsRaw) {
      errors.totalUnitsSold = "Please enter total units sold during the period (or 0).";
    } else if (!Number.isFinite(parsedUnits)) {
      errors.totalUnitsSold = "Please enter a valid number for total units sold.";
    } else if (parsedUnits < 0) {
      errors.totalUnitsSold = "Total units sold cannot be negative.";
    } else if (parsedUnits > MAX_VALUE) {
      errors.totalUnitsSold = "Total units sold is too large.";
    } else {
      totalUnitsSold = cleanNum(parsedUnits);
      if (salesPeriodDays > 0) {
        averageDailySales = cleanNum(parsedUnits / salesPeriodDays);
      }
    }
  }

  // Safety Stock (units, >= 0, optional blank -> 0)
  const safetyRaw = values.safetyStock.trim();
  let safetyStock = 0;
  if (safetyRaw !== "") {
    const parsedSafety = Number(safetyRaw);
    if (!Number.isFinite(parsedSafety)) {
      errors.safetyStock = "Please enter a valid number for safety stock.";
    } else if (parsedSafety < 0) {
      errors.safetyStock = "Safety stock cannot be negative.";
    } else if (parsedSafety > MAX_VALUE) {
      errors.safetyStock = "Safety stock value is too large.";
    } else {
      safetyStock = cleanNum(parsedSafety);
    }
  }

  // Desired Stock Coverage After Reorder (days, > 0, optional blank -> 14)
  const covRaw = values.desiredCoverageDays.trim();
  let desiredCoverageDays = 14;
  if (covRaw !== "") {
    const parsedCov = Number(covRaw);
    if (!Number.isFinite(parsedCov) || parsedCov <= 0) {
      errors.desiredCoverageDays = "Days of stock to buy for must be greater than 0.";
    } else if (parsedCov > 3650) {
      errors.desiredCoverageDays = "Days of stock to buy for must not exceed 3,650 days.";
    } else {
      desiredCoverageDays = cleanNum(parsedCov);
    }
  }

  // Purchase Price Per Unit (optional >= 0)
  let purchasePrice: number | null = null;
  const priceRaw = values.purchasePrice.trim();
  if (priceRaw !== "") {
    const parsedPrice = Number(priceRaw);
    if (!Number.isFinite(parsedPrice)) {
      errors.purchasePrice = "Please enter a valid number for purchase price.";
    } else if (parsedPrice < 0) {
      errors.purchasePrice = "Purchase price cannot be negative.";
    } else if (parsedPrice > MAX_VALUE) {
      errors.purchasePrice = "Purchase price is too large.";
    } else {
      purchasePrice = roundTwo(parsedPrice);
    }
  }

  // Minimum Order Quantity (optional positive integer)
  let minimumOrderQuantity: number | null = null;
  const moqRaw = values.minimumOrderQuantity.trim();
  if (moqRaw !== "") {
    const parsedMoq = Number(moqRaw);
    if (!Number.isFinite(parsedMoq) || !Number.isInteger(parsedMoq) || parsedMoq < 1) {
      errors.minimumOrderQuantity = "Minimum order quantity must be a positive whole number (1 or more).";
    } else if (parsedMoq > MAX_VALUE) {
      errors.minimumOrderQuantity = "Minimum order quantity is too large.";
    } else {
      minimumOrderQuantity = parsedMoq;
    }
  }

  // Pack Size / Order Multiple (optional positive integer)
  let packSize: number | null = null;
  const packRaw = values.packSize.trim();
  if (packRaw !== "") {
    const parsedPack = Number(packRaw);
    if (!Number.isFinite(parsedPack) || !Number.isInteger(parsedPack) || parsedPack < 1) {
      errors.packSize = "Pack size / order multiple must be a positive whole number (1 or more).";
    } else if (parsedPack > MAX_VALUE) {
      errors.packSize = "Pack size is too large.";
    } else {
      packSize = parsedPack;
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
      currentStock: cleanNum(currentStock),
      minimumStockLevel,
      leadTimeDays: cleanNum(leadTimeDays),
      salesInputMode: values.salesInputMode,
      averageDailySales,
      totalUnitsSold,
      salesPeriodDays,
      safetyStock,
      desiredCoverageDays: cleanNum(desiredCoverageDays),
      purchasePrice,
      minimumOrderQuantity,
      packSize,
    },
  };
}

export function calculateSmartReorder(input: SmartReorderInput): SmartReorderResult {
  const productName = (input.productName ?? "").trim() || "Selected Product";
  const currentStock = cleanNum(Math.max(0, input.currentStock || 0));
  const minimumStockLevel =
    input.minimumStockLevel !== undefined && input.minimumStockLevel !== null
      ? cleanNum(Math.max(0, input.minimumStockLevel))
      : null;
  const leadTimeDays = cleanNum(Math.max(0, input.leadTimeDays || 0));
  const salesInputMode: SalesInputMode = input.salesInputMode ?? "direct";
  const salesPeriodDays =
    input.salesPeriodDays && input.salesPeriodDays > 0 ? cleanNum(input.salesPeriodDays) : 30;

  let totalUnitsSold: number | null = null;
  let averageDailySales = cleanNum(Math.max(0, input.averageDailySales || 0));
  if (
    salesInputMode === "period" &&
    input.totalUnitsSold !== undefined &&
    input.totalUnitsSold !== null
  ) {
    totalUnitsSold = cleanNum(Math.max(0, input.totalUnitsSold));
    averageDailySales = cleanNum(totalUnitsSold / salesPeriodDays);
  }

  const safetyStock = cleanNum(Math.max(0, input.safetyStock || 0));
  const desiredCoverageDays =
    input.desiredCoverageDays && input.desiredCoverageDays > 0
      ? cleanNum(input.desiredCoverageDays)
      : 30;
  const purchasePrice =
    input.purchasePrice !== undefined && input.purchasePrice !== null
      ? roundTwo(Math.max(0, input.purchasePrice))
      : null;
  const minimumOrderQuantity =
    input.minimumOrderQuantity !== undefined &&
    input.minimumOrderQuantity !== null &&
    Number.isInteger(input.minimumOrderQuantity) &&
    input.minimumOrderQuantity >= 1
      ? input.minimumOrderQuantity
      : null;
  const packSize =
    input.packSize !== undefined &&
    input.packSize !== null &&
    Number.isInteger(input.packSize) &&
    input.packSize >= 1
      ? input.packSize
      : null;

  const hasSales = averageDailySales > EPSILON;
  const leadTimeDemand = roundTwo(averageDailySales * leadTimeDays);
  const reorderPoint = roundTwo(leadTimeDemand + safetyStock);
  const reorderSoonThreshold = roundTwo(
    reorderPoint + averageDailySales * REORDER_SOON_BUFFER_DAYS
  );
  const targetStock = roundTwo(averageDailySales * desiredCoverageDays + safetyStock);

  // Zero-sales handling: no division by zero, no misleading stock-out or automatic reorder
  if (!hasSales) {
    return {
      productName,
      currentStock,
      minimumStockLevel,
      leadTimeDays,
      salesInputMode,
      averageDailySales: 0,
      totalUnitsSold,
      salesPeriodDays,
      safetyStock,
      desiredCoverageDays,
      purchasePrice,
      minimumOrderQuantity,
      packSize,
      leadTimeDemand: 0,
      daysOfStockRemaining: null,
      reorderPoint,
      reorderSoonThreshold: reorderPoint,
      targetStock: safetyStock,
      baseRecommendedQuantity: 0,
      quantityAfterMoq: 0,
      finalRecommendedQuantity: 0,
      moqApplied: false,
      packRoundingApplied: false,
      estimatedPurchaseCost: null,
      projectedStockAfterReorder: currentStock,
      daysUntilReorderPoint: null,
      status: "no-sales-data",
      explanation: `Your current stock of ${productName} is ${formatUnits(currentStock)} units, and estimated daily sales are 0 units/day. Because there is no recent sales velocity, stock-out days and automatic reorder quantities are not calculated.`,
    };
  }

  const daysOfStockRemaining = roundTwo(currentStock / averageDailySales);
  const daysUntilReorderPoint =
    currentStock > reorderPoint
      ? roundTwo((currentStock - reorderPoint) / averageDailySales)
      : 0;

  // Base recommendation
  const rawNeeded = targetStock - currentStock;
  const baseRecommendedQuantity =
    rawNeeded > EPSILON ? Math.ceil(rawNeeded - EPSILON) : 0;

  let quantityAfterMoq = baseRecommendedQuantity;
  let moqApplied = false;
  let finalRecommendedQuantity = baseRecommendedQuantity;
  let packRoundingApplied = false;

  if (baseRecommendedQuantity > 0) {
    if (minimumOrderQuantity !== null && minimumOrderQuantity > baseRecommendedQuantity) {
      quantityAfterMoq = minimumOrderQuantity;
      moqApplied = true;
    }

    if (packSize !== null) {
      const roundedToPack = Math.ceil((quantityAfterMoq - EPSILON) / packSize) * packSize;
      if (roundedToPack !== quantityAfterMoq) {
        packRoundingApplied = true;
      }
      finalRecommendedQuantity = roundedToPack;
    } else {
      finalRecommendedQuantity = quantityAfterMoq;
    }
  }

  const estimatedPurchaseCost =
    purchasePrice !== null ? roundTwo(finalRecommendedQuantity * purchasePrice) : null;
  const projectedStockAfterReorder = roundTwo(currentStock + finalRecommendedQuantity);

  let status: StockHealthStatus;
  if (currentStock <= reorderPoint + EPSILON) {
    status = "reorder-now";
  } else if (currentStock <= reorderSoonThreshold + EPSILON) {
    status = "reorder-soon";
  } else {
    status = "stock-healthy";
  }

  // Build dynamic plain-English explanation from user inputs
  const salesRateLabel = formatUnits(averageDailySales);
  const baseExplanation = `Your current stock is ${formatUnits(currentStock)} units. Your estimated daily sales are ${salesRateLabel} units/day, and your supplier lead time is ${formatIndianNumber(leadTimeDays)} ${leadTimeDays === 1 ? "day" : "days"}, so you need ${formatUnits(leadTimeDemand)} units to cover supplier delivery plus ${formatUnits(safetyStock)} units of safety stock (reorder point: ${formatUnits(reorderPoint)} units).`;

  let orderExplanation = "";
  if (finalRecommendedQuantity === 0) {
    orderExplanation = ` Your current stock is already above your ${formatIndianNumber(desiredCoverageDays)}-day target stock level of ${formatUnits(targetStock)} units, so no reorder is needed right now.`;
  } else {
    orderExplanation = ` Based on your ${formatIndianNumber(desiredCoverageDays)}-day target stock coverage (${formatUnits(targetStock)} units total), the base quantity needed is ${formatUnits(baseRecommendedQuantity)} units`;
    if (moqApplied && packRoundingApplied) {
      orderExplanation += `, increased to ${formatUnits(quantityAfterMoq)} units for the supplier MOQ (${formatUnits(minimumOrderQuantity)} units) and rounded up to ${formatUnits(finalRecommendedQuantity)} units for pack multiples of ${formatUnits(packSize)} units.`;
    } else if (moqApplied) {
      orderExplanation += `, adjusted up to ${formatUnits(finalRecommendedQuantity)} units to meet the supplier's minimum order quantity of ${formatUnits(minimumOrderQuantity)} units.`;
    } else if (packRoundingApplied) {
      orderExplanation += `, rounded up to ${formatUnits(finalRecommendedQuantity)} units to match supplier pack multiples of ${formatUnits(packSize)} units.`;
    } else {
      orderExplanation += `, so we recommend ordering ${formatUnits(finalRecommendedQuantity)} units.`;
    }
  }

  return {
    productName,
    currentStock,
    minimumStockLevel,
    leadTimeDays,
    salesInputMode,
    averageDailySales: roundTwo(averageDailySales),
    totalUnitsSold,
    salesPeriodDays,
    safetyStock,
    desiredCoverageDays,
    purchasePrice,
    minimumOrderQuantity,
    packSize,
    leadTimeDemand,
    daysOfStockRemaining,
    reorderPoint,
    reorderSoonThreshold,
    targetStock,
    baseRecommendedQuantity,
    quantityAfterMoq,
    finalRecommendedQuantity,
    moqApplied,
    packRoundingApplied,
    estimatedPurchaseCost,
    projectedStockAfterReorder,
    daysUntilReorderPoint,
    status,
    explanation: `${baseExplanation}${orderExplanation}`,
  };
}

export function getStockStatusMeta(status: StockHealthStatus): {
  label: string;
  summary: string;
} {
  switch (status) {
    case "reorder-now":
      return {
        label: "Reorder Now",
        summary: "Current stock is at or below your reorder point. Place an order immediately to avoid stock-outs during lead time.",
      };
    case "reorder-soon":
      return {
        label: "Reorder Soon",
        summary: `Current stock is within ${REORDER_SOON_BUFFER_DAYS} days of sales above your reorder point. Plan your supplier order soon.`,
      };
    case "stock-healthy":
      return {
        label: "Stock Healthy",
        summary: `Current stock is comfortably above your reorder point (more than ${REORDER_SOON_BUFFER_DAYS} days of buffer remaining).`,
      };
    case "no-sales-data":
      return {
        label: "No Sales Data",
        summary: "Average daily sales are zero or unavailable. Add sales velocity to project stock-out days and reorder quantities.",
      };
  }
}

export function buildSmartReorderCopyText(
  result: SmartReorderResult,
  dateLabel: string
): string {
  const statusMeta = getStockStatusMeta(result.status);
  const costText =
    result.estimatedPurchaseCost !== null
      ? formatINR(result.estimatedPurchaseCost)
      : "Not provided";

  const lines = [
    "ATRIOWINGS TOOLS — SMART REORDER PLANNER SUMMARY",
    `Generated via Atriowings Billing Software on ${dateLabel}`,
    "------------------------------------------------------------",
    `Product: ${result.productName}`,
    `Stock Health Status: ${statusMeta.label}`,
    "",
    "KEY METRICS",
    `• Current Available Stock: ${formatUnits(result.currentStock)} units`,
    `• Estimated Daily Sales: ${formatUnits(result.averageDailySales)} units/day`,
    `• Days of Stock Remaining: ${formatDays(result.daysOfStockRemaining)}`,
    `• Reorder Point: ${formatUnits(result.reorderPoint)} units`,
    `• Target Stock (${formatIndianNumber(result.desiredCoverageDays)} days + safety): ${formatUnits(result.targetStock)} units`,
    `• Recommended Order Quantity: ${
      result.status === "no-sales-data"
        ? "No reorder recommended (No sales data)"
        : `${formatUnits(result.finalRecommendedQuantity)} units`
    }`,
    `• Estimated Purchase Cost: ${costText}`,
    "",
    "RECOMMENDATION EXPLANATION",
    result.explanation,
  ];

  return lines.join("\n");
}
