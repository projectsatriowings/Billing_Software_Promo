import test from "node:test";
import assert from "node:assert/strict";
import { loadTsModule } from "./helpers/loadTsModule.mjs";
import { assertTruncatedPdfFails, validatePdfDocument } from "./helpers/pdfValidation.mjs";

const recEngine = loadTsModule("src/lib/tools/dailyReconciliationEngine.ts");
const recPdf = loadTsModule("src/lib/tools/dailyReconciliationPdf.ts");

test("Test Case 1 - Cash Matched (Expected 10,500, Actual 10,500)", () => {
  const r = recEngine.calculateDailyReconciliation({
    businessName: "Test Store",
    reconciliationDate: "2026-12-03",
    openingCash: 5000,
    cashSales: 10000,
    additionalCashReceived: 1000,
    cashExpenses: 2000,
    cashRefunds: 500,
    cashDepositedToBank: 3000,
    cashWithdrawnFromDrawer: 0,
    actualClosingCash: 10500,
    recordedUpiSales: 0,
    actualUpiCollections: 0,
    recordedCardSales: 0,
    actualCardCollections: 0,
  });

  assert.equal(r.expectedClosingCash, 10500);
  assert.equal(r.actualClosingCash, 10500);
  assert.equal(r.cashDifference, 0);
  assert.equal(r.cashStatus, "matched");
  assert.equal(r.overallStatus, "matched");
  assert.equal(r.attentionItems.length, 0);
});

test("Test Case 2 - Cash Shortage (Actual 10,000 vs Expected 10,500 -> 500 shortage)", () => {
  const r = recEngine.calculateDailyReconciliation({
    reconciliationDate: "2026-12-03",
    openingCash: 5000,
    cashSales: 10000,
    additionalCashReceived: 1000,
    cashExpenses: 2000,
    cashRefunds: 500,
    cashDepositedToBank: 3000,
    cashWithdrawnFromDrawer: 0,
    actualClosingCash: 10000,
    recordedUpiSales: 0,
    actualUpiCollections: 0,
    recordedCardSales: 0,
    actualCardCollections: 0,
  });

  assert.equal(r.expectedClosingCash, 10500);
  assert.equal(r.cashDifference, -500);
  assert.equal(r.cashStatus, "shortage");
  assert.equal(r.overallStatus, "attention");
  assert.equal(r.actualCashSalesCounted, 9500);
});

test("Test Case 3 - Cash Surplus (Actual 11,000 vs Expected 10,500 -> 500 surplus)", () => {
  const r = recEngine.calculateDailyReconciliation({
    reconciliationDate: "2026-12-03",
    openingCash: 5000,
    cashSales: 10000,
    additionalCashReceived: 1000,
    cashExpenses: 2000,
    cashRefunds: 500,
    cashDepositedToBank: 3000,
    cashWithdrawnFromDrawer: 0,
    actualClosingCash: 11000,
    recordedUpiSales: 0,
    actualUpiCollections: 0,
    recordedCardSales: 0,
    actualCardCollections: 0,
  });

  assert.equal(r.expectedClosingCash, 10500);
  assert.equal(r.cashDifference, 500);
  assert.equal(r.cashStatus, "surplus");
  assert.equal(r.overallStatus, "attention");
  assert.equal(r.actualCashSalesCounted, 10500);
});

test("Test Case 4 - UPI Difference (Recorded 15,000, Actual 14,500 -> -500 difference)", () => {
  const r = recEngine.calculateDailyReconciliation({
    reconciliationDate: "2026-12-03",
    openingCash: 0,
    cashSales: 0,
    actualClosingCash: 0,
    recordedUpiSales: 15000,
    actualUpiCollections: 14500,
    upiSettlementAmount: 14000,
    recordedCardSales: 0,
    actualCardCollections: 0,
  });

  assert.equal(r.upiCollectionDifference, -500);
  assert.equal(r.upiStatus, "difference");
  assert.equal(r.upiSettlementAmount, 14000);
  assert.equal(r.upiSettlementDifference, -500);
  assert.equal(r.cashStatus, "matched");
  assert.equal(r.cardStatus, "matched");
  // Must NOT show overall Matched when UPI has a difference
  assert.equal(r.overallStatus, "attention");
});

test("Test Case 5 - Card Matched (Recorded 5,000, Actual 5,000)", () => {
  const r = recEngine.calculateDailyReconciliation({
    reconciliationDate: "2026-12-03",
    openingCash: 0,
    cashSales: 0,
    actualClosingCash: 0,
    recordedUpiSales: 0,
    actualUpiCollections: 0,
    recordedCardSales: 5000,
    actualCardCollections: 5000,
    cardSettlementAmount: 4925,
  });

  assert.equal(r.cardCollectionDifference, 0);
  assert.equal(r.cardStatus, "matched");
  assert.equal(r.cardSettlementAmount, 4925);
  assert.equal(r.cardSettlementDifference, -75);
  // Settlement variance must NOT mark card or overall status as mismatched!
  assert.equal(r.overallStatus, "matched");
});

test("Test Case 6 - Denomination Calculation (500x10 + 200x5 + 100x5 = 6,500)", () => {
  const breakdown = recEngine.calculateDenominationBreakdown({
    500: 10,
    200: 5,
    100: 5,
  });

  assert.equal(breakdown.hasAnyEntry, true);
  assert.equal(breakdown.totalPhysicalCash, 6500);
  assert.equal(breakdown.rows.find((row) => row.denomination === 500)?.total, 5000);
  assert.equal(breakdown.rows.find((row) => row.denomination === 200)?.total, 1000);
  assert.equal(breakdown.rows.find((row) => row.denomination === 100)?.total, 500);
});

test("Total Daily Collections excludes opening cash, transfers, refunds, and settlements", () => {
  const r = recEngine.calculateDailyReconciliation({
    reconciliationDate: "2026-12-03",
    openingCash: 5000,
    cashSales: 10000,
    additionalCashReceived: 1000,
    cashExpenses: 2000,
    cashRefunds: 500,
    cashDepositedToBank: 3000,
    cashWithdrawnFromDrawer: 0,
    actualClosingCash: 10500,
    recordedUpiSales: 15000,
    actualUpiCollections: 14500,
    upiRefunds: 200,
    upiSettlementAmount: 14000,
    recordedCardSales: 5000,
    actualCardCollections: 5000,
    cardRefunds: 0,
    cardSettlementAmount: 4900,
  });

  assert.equal(r.totalRecordedCollections, 30000); // 10000 + 15000 + 5000
  assert.equal(r.totalActualCollections, 29500); // 10000 + 14500 + 5000
  assert.equal(r.totalCollectionDifference, -500);
});

test("Edge Cases - Empty optional inputs treated as zero, negative/invalid values rejected", () => {
  const emptyCounts = recEngine.createEmptyDenominationFormCounts();
  const validPartial = recEngine.validateDailyReconciliationForm({
    businessName: "",
    reconciliationDate: "2026-12-03",
    openingCash: "",
    cashSales: "1000.50",
    additionalCashReceived: "",
    cashExpenses: "",
    cashRefunds: "",
    cashDepositedToBank: "",
    cashWithdrawnFromDrawer: "",
    actualClosingCash: "1000.50",
    denominations: emptyCounts,
    recordedUpiSales: "",
    actualUpiCollections: "",
    upiRefunds: "",
    upiSettlementAmount: "",
    recordedCardSales: "",
    actualCardCollections: "",
    cardRefunds: "",
    cardSettlementAmount: "",
  });

  assert.equal(validPartial.valid, true);
  assert.equal(validPartial.parsed.openingCash, 0);
  assert.equal(validPartial.parsed.cashSales, 1000.5);
  assert.equal(validPartial.parsed.upiSettlementAmount, null);

  const negativeInvalid = recEngine.validateDailyReconciliationForm({
    businessName: "",
    reconciliationDate: "2026-12-03",
    openingCash: "-100",
    cashSales: "0",
    additionalCashReceived: "",
    cashExpenses: "",
    cashRefunds: "",
    cashDepositedToBank: "",
    cashWithdrawnFromDrawer: "",
    actualClosingCash: "0",
    denominations: { ...emptyCounts, 500: "-2" },
    recordedUpiSales: "",
    actualUpiCollections: "",
    upiRefunds: "",
    upiSettlementAmount: "",
    recordedCardSales: "",
    actualCardCollections: "",
    cardRefunds: "",
    cardSettlementAmount: "",
  });

  assert.equal(negativeInvalid.valid, false);
  assert.ok(negativeInvalid.errors.openingCash);
  assert.ok(negativeInvalid.errors.denominations);
});

test("Edge Cases - Decimals, zero amounts, and large transaction values stay finite", () => {
  const r = recEngine.calculateDailyReconciliation({
    reconciliationDate: "2026-12-03",
    openingCash: 125000.75,
    cashSales: 250000.25,
    additionalCashReceived: 0,
    cashExpenses: 1000.5,
    cashRefunds: 0,
    cashDepositedToBank: 50000,
    cashWithdrawnFromDrawer: 0,
    actualClosingCash: 324000.5,
    recordedUpiSales: 500000.1,
    actualUpiCollections: 500000.1,
    recordedCardSales: 100000.9,
    actualCardCollections: 100000.9,
  });

  assert.equal(r.expectedClosingCash, 324000.5);
  assert.equal(r.cashDifference, 0);
  assert.equal(r.overallStatus, "matched");
  assert.ok(Number.isFinite(r.totalRecordedCollections));
});

test("PDF Generation & Copy Summary produce valid daily report output", async () => {
  const r = recEngine.calculateDailyReconciliation({
    businessName: "Atriowings Retail — Counter ₹1",
    reconciliationDate: "2026-12-03",
    openingCash: 5000,
    cashSales: 10000,
    additionalCashReceived: 1000,
    cashExpenses: 2000,
    cashRefunds: 500,
    cashDepositedToBank: 3000,
    cashWithdrawnFromDrawer: 0,
    actualClosingCash: 10500,
    denominations: { 500: 15, 200: 10, 100: 10 },
    recordedUpiSales: 15000,
    actualUpiCollections: 14500,
    upiRefunds: 0,
    upiSettlementAmount: 14200,
    recordedCardSales: 5000,
    actualCardCollections: 5000,
    cardRefunds: 0,
    cardSettlementAmount: 4950,
  });

  const copyText = recEngine.buildReconciliationCopyText(r);
  assert.match(copyText, /Atriowings Retail/);
  assert.match(copyText, /₹10,500/);
  assert.match(copyText, /Attention Required/);

  const pdfBytes = recPdf.generateDailyReconciliationPdfBytes(r);
  await validatePdfDocument(pdfBytes, {
    label: "Daily Reconciliation PDF",
    expectedPageCount: 1,
    expectedTexts: [
      "Daily Cash & UPI Reconciliation Report",
      "Atriowings Retail - Counter Rs. 1",
      "Rs. 10,500",
      "Rs. 14,500",
      "OVERALL STATUS: ATTENTION REQUIRED",
    ],
  });
  await assertTruncatedPdfFails(pdfBytes);
});
