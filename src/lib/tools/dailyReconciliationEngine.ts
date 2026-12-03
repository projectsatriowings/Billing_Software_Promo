import { formatIndianNumber, formatINR } from "./discountProfitEngine";

export const DENOMINATIONS = [500, 200, 100, 50, 20, 10, 5, 2, 1] as const;
export type DenominationValue = (typeof DENOMINATIONS)[number];

export type DenominationCounts = Record<DenominationValue, number>;
export type DenominationFormCounts = Record<DenominationValue, string>;

export type CashReconciliationStatus = "matched" | "surplus" | "shortage";
export type DigitalReconciliationStatus = "matched" | "difference";
export type OverallReconciliationStatus = "matched" | "attention";

export interface DailyReconciliationInput {
  businessName?: string;
  reconciliationDate: string;
  // Cash
  openingCash: number;
  cashSales: number;
  additionalCashReceived?: number;
  cashExpenses?: number;
  cashRefunds?: number;
  cashDepositedToBank?: number;
  cashWithdrawnFromDrawer?: number;
  actualClosingCash: number;
  denominations?: Partial<Record<DenominationValue, number>>;
  // UPI
  recordedUpiSales: number;
  actualUpiCollections: number;
  upiRefunds?: number;
  upiSettlementAmount?: number | null;
  // Card
  recordedCardSales: number;
  actualCardCollections: number;
  cardRefunds?: number;
  cardSettlementAmount?: number | null;
}

export interface DailyReconciliationFormValues {
  businessName: string;
  reconciliationDate: string;
  openingCash: string;
  cashSales: string;
  additionalCashReceived: string;
  cashExpenses: string;
  cashRefunds: string;
  cashDepositedToBank: string;
  cashWithdrawnFromDrawer: string;
  actualClosingCash: string;
  denominations: DenominationFormCounts;
  recordedUpiSales: string;
  actualUpiCollections: string;
  upiRefunds: string;
  upiSettlementAmount: string;
  recordedCardSales: string;
  actualCardCollections: string;
  cardRefunds: string;
  cardSettlementAmount: string;
}

export type ReconciliationFieldErrorKey =
  | "reconciliationDate"
  | "openingCash"
  | "cashSales"
  | "additionalCashReceived"
  | "cashExpenses"
  | "cashRefunds"
  | "cashDepositedToBank"
  | "cashWithdrawnFromDrawer"
  | "actualClosingCash"
  | "recordedUpiSales"
  | "actualUpiCollections"
  | "upiRefunds"
  | "upiSettlementAmount"
  | "recordedCardSales"
  | "actualCardCollections"
  | "cardRefunds"
  | "cardSettlementAmount"
  | "denominations"
  | "general";

export type ReconciliationFormErrors = Partial<Record<ReconciliationFieldErrorKey, string>>;

export interface ReconciliationValidationResult {
  valid: boolean;
  errors: ReconciliationFormErrors;
  parsed?: DailyReconciliationInput;
}

export interface DenominationRow {
  denomination: DenominationValue;
  quantity: number;
  total: number;
}

export interface DailyReconciliationResult {
  businessName: string;
  reconciliationDate: string;
  // Cash
  openingCash: number;
  cashSales: number;
  additionalCashReceived: number;
  cashExpenses: number;
  cashRefunds: number;
  cashDepositedToBank: number;
  cashWithdrawnFromDrawer: number;
  expectedClosingCash: number;
  actualClosingCash: number;
  cashDifference: number;
  cashStatus: CashReconciliationStatus;
  // Denominations
  denominationRows: DenominationRow[];
  hasDenominations: boolean;
  totalPhysicalCash: number;
  // UPI
  recordedUpiSales: number;
  actualUpiCollections: number;
  upiRefunds: number;
  upiCollectionDifference: number;
  upiStatus: DigitalReconciliationStatus;
  upiSettlementAmount: number | null;
  upiSettlementDifference: number | null;
  // Card
  recordedCardSales: number;
  actualCardCollections: number;
  cardRefunds: number;
  cardCollectionDifference: number;
  cardStatus: DigitalReconciliationStatus;
  cardSettlementAmount: number | null;
  cardSettlementDifference: number | null;
  // Totals & Overall Status
  actualCashSalesCounted: number;
  totalRecordedCollections: number;
  totalActualCollections: number;
  totalCollectionDifference: number;
  overallStatus: OverallReconciliationStatus;
  attentionItems: string[];
}

const EPSILON = 1e-9;
const MAX_AMOUNT = 1e12;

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

export function createEmptyDenominationFormCounts(): DenominationFormCounts {
  return {
    500: "",
    200: "",
    100: "",
    50: "",
    20: "",
    10: "",
    5: "",
    2: "",
    1: "",
  };
}

export function calculateDenominationBreakdown(
  counts: Partial<Record<DenominationValue, number | string>>
): { rows: DenominationRow[]; totalPhysicalCash: number; hasAnyEntry: boolean } {
  let totalPhysicalCash = 0;
  let hasAnyEntry = false;

  const rows: DenominationRow[] = DENOMINATIONS.map((denomination) => {
    const raw = counts[denomination];
    let quantity = 0;
    if (typeof raw === "number") {
      quantity = Number.isFinite(raw) && Number.isInteger(raw) && raw >= 0 ? raw : 0;
      if (raw > 0) hasAnyEntry = true;
    } else if (typeof raw === "string" && raw.trim() !== "") {
      const parsed = Number(raw.trim());
      if (Number.isFinite(parsed) && Number.isInteger(parsed) && parsed >= 0) {
        quantity = parsed;
      }
      hasAnyEntry = true;
    }
    const total = roundCurrency(denomination * quantity);
    totalPhysicalCash = roundCurrency(totalPhysicalCash + total);
    return { denomination, quantity, total };
  });

  return { rows, totalPhysicalCash, hasAnyEntry };
}

function parseNonNegativeCurrency(
  rawValue: string,
  label: string
): { value: number; hasValue: boolean; error?: string } {
  const trimmed = rawValue.trim();
  if (trimmed === "") {
    return { value: 0, hasValue: false };
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num)) {
    return { value: 0, hasValue: true, error: `Please enter a valid number for ${label}.` };
  }
  if (num < 0) {
    return { value: 0, hasValue: true, error: `${label} cannot be negative.` };
  }
  if (num > MAX_AMOUNT) {
    return {
      value: 0,
      hasValue: true,
      error: `${label} must not exceed ₹1,00,000 crore.`,
    };
  }
  return { value: roundCurrency(num), hasValue: true };
}

export function validateDailyReconciliationForm(
  values: DailyReconciliationFormValues
): ReconciliationValidationResult {
  const errors: ReconciliationFormErrors = {};

  const dateRaw = values.reconciliationDate.trim();
  if (!dateRaw || !/^\d{4}-\d{2}-\d{2}$/.test(dateRaw)) {
    errors.reconciliationDate = "Please select a valid reconciliation date.";
  }

  const openingCash = parseNonNegativeCurrency(values.openingCash, "Opening Cash Balance");
  if (openingCash.error) errors.openingCash = openingCash.error;

  const cashSales = parseNonNegativeCurrency(values.cashSales, "Cash Sales");
  if (cashSales.error) errors.cashSales = cashSales.error;

  const additionalCashReceived = parseNonNegativeCurrency(
    values.additionalCashReceived,
    "Additional Cash Received"
  );
  if (additionalCashReceived.error) errors.additionalCashReceived = additionalCashReceived.error;

  const cashExpenses = parseNonNegativeCurrency(values.cashExpenses, "Cash Expenses");
  if (cashExpenses.error) errors.cashExpenses = cashExpenses.error;

  const cashRefunds = parseNonNegativeCurrency(values.cashRefunds, "Cash Refunds");
  if (cashRefunds.error) errors.cashRefunds = cashRefunds.error;

  const cashDepositedToBank = parseNonNegativeCurrency(
    values.cashDepositedToBank,
    "Cash Deposited into Bank"
  );
  if (cashDepositedToBank.error) errors.cashDepositedToBank = cashDepositedToBank.error;

  const cashWithdrawnFromDrawer = parseNonNegativeCurrency(
    values.cashWithdrawnFromDrawer,
    "Cash Withdrawn from Drawer"
  );
  if (cashWithdrawnFromDrawer.error) errors.cashWithdrawnFromDrawer = cashWithdrawnFromDrawer.error;

  const actualClosingCash = parseNonNegativeCurrency(
    values.actualClosingCash,
    "Actual Closing Cash"
  );
  if (actualClosingCash.error) errors.actualClosingCash = actualClosingCash.error;

  const recordedUpiSales = parseNonNegativeCurrency(values.recordedUpiSales, "Recorded UPI Sales");
  if (recordedUpiSales.error) errors.recordedUpiSales = recordedUpiSales.error;

  const actualUpiCollections = parseNonNegativeCurrency(
    values.actualUpiCollections,
    "Actual UPI Collections"
  );
  if (actualUpiCollections.error) errors.actualUpiCollections = actualUpiCollections.error;

  const upiRefunds = parseNonNegativeCurrency(values.upiRefunds, "UPI Refunds");
  if (upiRefunds.error) errors.upiRefunds = upiRefunds.error;

  const upiSettlement = parseNonNegativeCurrency(
    values.upiSettlementAmount,
    "UPI Settlement Amount"
  );
  if (upiSettlement.error) errors.upiSettlementAmount = upiSettlement.error;

  const recordedCardSales = parseNonNegativeCurrency(
    values.recordedCardSales,
    "Recorded Card Sales"
  );
  if (recordedCardSales.error) errors.recordedCardSales = recordedCardSales.error;

  const actualCardCollections = parseNonNegativeCurrency(
    values.actualCardCollections,
    "Actual Card Collections"
  );
  if (actualCardCollections.error) errors.actualCardCollections = actualCardCollections.error;

  const cardRefunds = parseNonNegativeCurrency(values.cardRefunds, "Card Refunds");
  if (cardRefunds.error) errors.cardRefunds = cardRefunds.error;

  const cardSettlement = parseNonNegativeCurrency(
    values.cardSettlementAmount,
    "Card Settlement Amount"
  );
  if (cardSettlement.error) errors.cardSettlementAmount = cardSettlement.error;

  // Validate denomination quantities
  const parsedDenominations: Partial<Record<DenominationValue, number>> = {};
  let hasDenominationInput = false;
  for (const denom of DENOMINATIONS) {
    const raw = (values.denominations[denom] ?? "").trim();
    if (raw !== "") {
      hasDenominationInput = true;
      const qty = Number(raw);
      if (!Number.isFinite(qty) || !Number.isInteger(qty) || qty < 0) {
        errors.denominations =
          "Denomination note/coin quantities must be whole numbers (0 or more).";
        break;
      }
      if (qty > 1_000_000_000) {
        errors.denominations = "Denomination quantity is too large.";
        break;
      }
      parsedDenominations[denom] = qty;
    }
  }

  const anyNumericEntered =
    openingCash.hasValue ||
    cashSales.hasValue ||
    additionalCashReceived.hasValue ||
    cashExpenses.hasValue ||
    cashRefunds.hasValue ||
    cashDepositedToBank.hasValue ||
    cashWithdrawnFromDrawer.hasValue ||
    actualClosingCash.hasValue ||
    recordedUpiSales.hasValue ||
    actualUpiCollections.hasValue ||
    upiRefunds.hasValue ||
    upiSettlement.hasValue ||
    recordedCardSales.hasValue ||
    actualCardCollections.hasValue ||
    cardRefunds.hasValue ||
    cardSettlement.hasValue ||
    hasDenominationInput;

  if (!anyNumericEntered) {
    errors.general =
      "Please enter at least one Cash, UPI, or Card amount before running reconciliation.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    parsed: {
      businessName: values.businessName.trim(),
      reconciliationDate: dateRaw,
      openingCash: openingCash.value,
      cashSales: cashSales.value,
      additionalCashReceived: additionalCashReceived.value,
      cashExpenses: cashExpenses.value,
      cashRefunds: cashRefunds.value,
      cashDepositedToBank: cashDepositedToBank.value,
      cashWithdrawnFromDrawer: cashWithdrawnFromDrawer.value,
      actualClosingCash: actualClosingCash.value,
      denominations: parsedDenominations,
      recordedUpiSales: recordedUpiSales.value,
      actualUpiCollections: actualUpiCollections.value,
      upiRefunds: upiRefunds.value,
      upiSettlementAmount: upiSettlement.hasValue ? upiSettlement.value : null,
      recordedCardSales: recordedCardSales.value,
      actualCardCollections: actualCardCollections.value,
      cardRefunds: cardRefunds.value,
      cardSettlementAmount: cardSettlement.hasValue ? cardSettlement.value : null,
    },
  };
}

export function calculateDailyReconciliation(
  input: DailyReconciliationInput
): DailyReconciliationResult {
  const businessName = (input.businessName ?? "").trim() || "My Business";
  const reconciliationDate = input.reconciliationDate || getTodayLocalDateISO();

  const openingCash = roundCurrency(Math.max(0, input.openingCash || 0));
  const cashSales = roundCurrency(Math.max(0, input.cashSales || 0));
  const additionalCashReceived = roundCurrency(Math.max(0, input.additionalCashReceived ?? 0));
  const cashExpenses = roundCurrency(Math.max(0, input.cashExpenses ?? 0));
  const cashRefunds = roundCurrency(Math.max(0, input.cashRefunds ?? 0));
  const cashDepositedToBank = roundCurrency(Math.max(0, input.cashDepositedToBank ?? 0));
  const cashWithdrawnFromDrawer = roundCurrency(Math.max(0, input.cashWithdrawnFromDrawer ?? 0));
  const actualClosingCash = roundCurrency(Math.max(0, input.actualClosingCash || 0));

  // Expected Closing Cash = Opening Cash + Cash Sales + Additional Cash Received
  //   - Cash Expenses - Cash Refunds - Cash Deposited into Bank + Cash Withdrawn from Drawer
  const expectedClosingCash = roundCurrency(
    openingCash +
      cashSales +
      additionalCashReceived -
      cashExpenses -
      cashRefunds -
      cashDepositedToBank +
      cashWithdrawnFromDrawer
  );

  // Cash Difference = Actual Closing Cash - Expected Closing Cash
  const cashDifference = roundCurrency(actualClosingCash - expectedClosingCash);

  const cashStatus: CashReconciliationStatus =
    Math.abs(cashDifference) <= EPSILON
      ? "matched"
      : cashDifference > 0
      ? "surplus"
      : "shortage";

  // Denominations
  const denomBreakdown = calculateDenominationBreakdown(input.denominations ?? {});

  // UPI
  const recordedUpiSales = roundCurrency(Math.max(0, input.recordedUpiSales || 0));
  const actualUpiCollections = roundCurrency(Math.max(0, input.actualUpiCollections || 0));
  const upiRefunds = roundCurrency(Math.max(0, input.upiRefunds ?? 0));
  const upiCollectionDifference = roundCurrency(actualUpiCollections - recordedUpiSales);
  const upiStatus: DigitalReconciliationStatus =
    Math.abs(upiCollectionDifference) <= EPSILON ? "matched" : "difference";

  const upiSettlementAmount =
    input.upiSettlementAmount !== undefined && input.upiSettlementAmount !== null
      ? roundCurrency(Math.max(0, input.upiSettlementAmount))
      : null;
  const upiSettlementDifference =
    upiSettlementAmount !== null ? roundCurrency(upiSettlementAmount - actualUpiCollections) : null;

  // Card
  const recordedCardSales = roundCurrency(Math.max(0, input.recordedCardSales || 0));
  const actualCardCollections = roundCurrency(Math.max(0, input.actualCardCollections || 0));
  const cardRefunds = roundCurrency(Math.max(0, input.cardRefunds ?? 0));
  const cardCollectionDifference = roundCurrency(actualCardCollections - recordedCardSales);
  const cardStatus: DigitalReconciliationStatus =
    Math.abs(cardCollectionDifference) <= EPSILON ? "matched" : "difference";

  const cardSettlementAmount =
    input.cardSettlementAmount !== undefined && input.cardSettlementAmount !== null
      ? roundCurrency(Math.max(0, input.cardSettlementAmount))
      : null;
  const cardSettlementDifference =
    cardSettlementAmount !== null
      ? roundCurrency(cardSettlementAmount - actualCardCollections)
      : null;

  // Total Daily Collections (avoid double-counting opening cash, transfers, refunds, or settlements)
  const actualCashSalesCounted = roundCurrency(cashSales + cashDifference);
  const totalRecordedCollections = roundCurrency(
    cashSales + recordedUpiSales + recordedCardSales
  );
  const totalActualCollections = roundCurrency(
    actualCashSalesCounted + actualUpiCollections + actualCardCollections
  );
  const totalCollectionDifference = roundCurrency(
    totalActualCollections - totalRecordedCollections
  );

  const attentionItems: string[] = [];
  if (cashStatus === "shortage") {
    attentionItems.push(`Cash shortage of ${formatINR(Math.abs(cashDifference))}`);
  } else if (cashStatus === "surplus") {
    attentionItems.push(`Cash surplus of ${formatINR(cashDifference)}`);
  }

  if (upiStatus === "difference") {
    const dir = upiCollectionDifference < 0 ? "shortfall" : "excess";
    attentionItems.push(
      `UPI collection ${dir} of ${formatINR(Math.abs(upiCollectionDifference))}`
    );
  }

  if (cardStatus === "difference") {
    const dir = cardCollectionDifference < 0 ? "shortfall" : "excess";
    attentionItems.push(
      `Card collection ${dir} of ${formatINR(Math.abs(cardCollectionDifference))}`
    );
  }

  const overallStatus: OverallReconciliationStatus =
    cashStatus === "matched" && upiStatus === "matched" && cardStatus === "matched"
      ? "matched"
      : "attention";

  return {
    businessName,
    reconciliationDate,
    openingCash,
    cashSales,
    additionalCashReceived,
    cashExpenses,
    cashRefunds,
    cashDepositedToBank,
    cashWithdrawnFromDrawer,
    expectedClosingCash,
    actualClosingCash,
    cashDifference,
    cashStatus,
    denominationRows: denomBreakdown.rows,
    hasDenominations: denomBreakdown.hasAnyEntry,
    totalPhysicalCash: denomBreakdown.totalPhysicalCash,
    recordedUpiSales,
    actualUpiCollections,
    upiRefunds,
    upiCollectionDifference,
    upiStatus,
    upiSettlementAmount,
    upiSettlementDifference,
    recordedCardSales,
    actualCardCollections,
    cardRefunds,
    cardCollectionDifference,
    cardStatus,
    cardSettlementAmount,
    cardSettlementDifference,
    actualCashSalesCounted,
    totalRecordedCollections,
    totalActualCollections,
    totalCollectionDifference,
    overallStatus,
    attentionItems,
  };
}

export function formatDisplayDate(isoDate: string): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return isoDate;
  }
  const [y, m, d] = parts;
  const localDate = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(localDate);
}

export function buildReconciliationCopyText(result: DailyReconciliationResult): string {
  const cashStatusText =
    result.cashStatus === "matched"
      ? "Matched (₹0 difference)"
      : result.cashStatus === "surplus"
      ? `Surplus (+${formatINR(result.cashDifference)})`
      : `Shortage (-${formatINR(Math.abs(result.cashDifference))})`;

  const upiStatusText =
    result.upiStatus === "matched"
      ? "Matched (₹0 difference)"
      : `Difference (${formatINR(result.upiCollectionDifference)})`;

  const cardStatusText =
    result.cardStatus === "matched"
      ? "Matched (₹0 difference)"
      : `Difference (${formatINR(result.cardCollectionDifference)})`;

  const lines = [
    "ATRIOWINGS TOOLS — DAILY CASH & UPI RECONCILIATION SUMMARY",
    `Business: ${result.businessName}`,
    `Date: ${formatDisplayDate(result.reconciliationDate)}`,
    `Overall Status: ${
      result.overallStatus === "matched"
        ? "All Payment Methods Matched"
        : `Attention Required (${result.attentionItems.join("; ")})`
    }`,
    "------------------------------------------------------------",
    "CASH RECONCILIATION",
    `• Opening Cash Balance: ${formatINR(result.openingCash)}`,
    `• Cash Sales: ${formatINR(result.cashSales)}`,
    `• Additional Cash Received: ${formatINR(result.additionalCashReceived)}`,
    `• Cash Expenses: ${formatINR(result.cashExpenses)}`,
    `• Cash Refunds: ${formatINR(result.cashRefunds)}`,
    `• Cash Deposited into Bank: ${formatINR(result.cashDepositedToBank)}`,
    `• Cash Withdrawn from Drawer: ${formatINR(result.cashWithdrawnFromDrawer)}`,
    `• Expected Closing Cash: ${formatINR(result.expectedClosingCash)}`,
    `• Actual Closing Cash: ${formatINR(result.actualClosingCash)}`,
    `• Cash Difference: ${formatINR(result.cashDifference)} (${cashStatusText})`,
  ];

  if (result.hasDenominations) {
    lines.push("", "CASH DENOMINATION BREAKDOWN");
    for (const row of result.denominationRows) {
      if (row.quantity > 0) {
        lines.push(
          `• ₹${row.denomination} × ${formatIndianNumber(row.quantity)} = ${formatINR(row.total)}`
        );
      }
    }
    lines.push(`• Total Physical Cash Counted: ${formatINR(result.totalPhysicalCash)}`);
  }

  lines.push(
    "",
    "UPI RECONCILIATION",
    `• Recorded UPI Sales: ${formatINR(result.recordedUpiSales)}`,
    `• Actual UPI Collections: ${formatINR(result.actualUpiCollections)}`,
    `• UPI Collection Difference: ${formatINR(result.upiCollectionDifference)} (${upiStatusText})`,
    `• UPI Refunds: ${formatINR(result.upiRefunds)}`
  );
  if (result.upiSettlementAmount !== null) {
    lines.push(
      `• UPI Settlement Amount (Separate): ${formatINR(result.upiSettlementAmount)} (Variance vs Actual: ${formatINR(result.upiSettlementDifference ?? 0)})`
    );
  }

  lines.push(
    "",
    "CARD PAYMENT RECONCILIATION",
    `• Recorded Card Sales: ${formatINR(result.recordedCardSales)}`,
    `• Actual Card Collections: ${formatINR(result.actualCardCollections)}`,
    `• Card Collection Difference: ${formatINR(result.cardCollectionDifference)} (${cardStatusText})`,
    `• Card Refunds: ${formatINR(result.cardRefunds)}`
  );
  if (result.cardSettlementAmount !== null) {
    lines.push(
      `• Card Settlement Amount (Separate): ${formatINR(result.cardSettlementAmount)} (Variance vs Actual: ${formatINR(result.cardSettlementDifference ?? 0)})`
    );
  }

  lines.push(
    "",
    "TOTAL DAILY COLLECTIONS",
    `• Total Recorded Collections (Cash + UPI + Card Sales): ${formatINR(result.totalRecordedCollections)}`,
    `• Total Actual Collections (Counted Cash Sales + Actual UPI + Actual Card): ${formatINR(result.totalActualCollections)}`,
    `• Net Collection Difference: ${formatINR(result.totalCollectionDifference)}`
  );

  return lines.join("\n");
}
