import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);

function loadTsModule(relativePath, cache = new Map()) {
  const fullPath = path.resolve(process.cwd(), relativePath);
  if (cache.has(fullPath)) return cache.get(fullPath);

  const source = fs.readFileSync(fullPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });

  const mod = { exports: {} };
  cache.set(fullPath, mod.exports);

  const localRequire = (specifier) => {
    if (specifier.startsWith(".")) {
      const targetTs = path.resolve(path.dirname(fullPath), `${specifier}.ts`);
      return loadTsModule(path.relative(process.cwd(), targetTs), cache);
    }
    return require(specifier);
  };

  const fn = new Function("exports", "require", "module", "__filename", "__dirname", outputText);
  fn(mod.exports, localRequire, mod, fullPath, path.dirname(fullPath));
  cache.set(fullPath, mod.exports);
  return mod.exports;
}

const reorderEngine = loadTsModule("src/lib/tools/smartReorderEngine.ts");
const reorderPdf = loadTsModule("src/lib/tools/smartReorderPdf.ts");

test("Test Case 1 - Normal reorder (Stock 40, Sales 5, Lead 7, Safety 10, Coverage 30, Price 100)", () => {
  const r = reorderEngine.calculateSmartReorder({
    productName: "Cotton T-Shirt",
    currentStock: 40,
    leadTimeDays: 7,
    averageDailySales: 5,
    safetyStock: 10,
    desiredCoverageDays: 30,
    purchasePrice: 100,
  });

  assert.equal(r.daysOfStockRemaining, 8);
  assert.equal(r.reorderPoint, 45);
  assert.equal(r.targetStock, 160);
  assert.equal(r.baseRecommendedQuantity, 120);
  assert.equal(r.finalRecommendedQuantity, 120);
  assert.equal(r.estimatedPurchaseCost, 12000);
  assert.equal(r.status, "reorder-now");
  assert.match(r.explanation, /40 units/);
  assert.match(r.explanation, /120 units/);
});

test("Test Case 2 - Healthy stock (Stock 200, Sales 5, Lead 7, Safety 10, Coverage 30)", () => {
  const r = reorderEngine.calculateSmartReorder({
    currentStock: 200,
    leadTimeDays: 7,
    averageDailySales: 5,
    safetyStock: 10,
    desiredCoverageDays: 30,
  });

  assert.equal(r.daysOfStockRemaining, 40);
  assert.equal(r.reorderPoint, 45);
  assert.equal(r.targetStock, 160);
  assert.equal(r.baseRecommendedQuantity, 0);
  assert.equal(r.finalRecommendedQuantity, 0);
  assert.equal(r.status, "stock-healthy");
});

test("Test Case 3 - Minimum Order Quantity (Base 120, MOQ 150 -> Final 150)", () => {
  const r = reorderEngine.calculateSmartReorder({
    currentStock: 40,
    leadTimeDays: 7,
    averageDailySales: 5,
    safetyStock: 10,
    desiredCoverageDays: 30,
    minimumOrderQuantity: 150,
  });

  assert.equal(r.baseRecommendedQuantity, 120);
  assert.equal(r.quantityAfterMoq, 150);
  assert.equal(r.finalRecommendedQuantity, 150);
  assert.equal(r.moqApplied, true);
});

test("Test Case 4 - Pack size rounding (Base 47, Pack Size 12 -> Final 48)", () => {
  // 160 target - 113 current = 47 base units needed
  const r = reorderEngine.calculateSmartReorder({
    currentStock: 113,
    leadTimeDays: 7,
    averageDailySales: 5,
    safetyStock: 10,
    desiredCoverageDays: 30,
    packSize: 12,
  });

  assert.equal(r.baseRecommendedQuantity, 47);
  assert.equal(r.finalRecommendedQuantity, 48);
  assert.equal(r.packRoundingApplied, true);
});

test("MOQ and Pack Size combined (Base 47, MOQ 50, Pack Size 12 -> Final 60)", () => {
  const r = reorderEngine.calculateSmartReorder({
    currentStock: 113,
    leadTimeDays: 7,
    averageDailySales: 5,
    safetyStock: 10,
    desiredCoverageDays: 30,
    minimumOrderQuantity: 50,
    packSize: 12,
  });

  assert.equal(r.baseRecommendedQuantity, 47);
  assert.equal(r.quantityAfterMoq, 50);
  assert.equal(r.finalRecommendedQuantity, 60);
  assert.equal(r.moqApplied, true);
  assert.equal(r.packRoundingApplied, true);
});

test("Reorder Soon threshold triggers when stock is above reorder point within 7 days buffer", () => {
  // Reorder point = 45, buffer = 5 * 7 = 35 -> threshold = 80. Stock 60 -> reorder-soon.
  const r = reorderEngine.calculateSmartReorder({
    currentStock: 60,
    leadTimeDays: 7,
    averageDailySales: 5,
    safetyStock: 10,
    desiredCoverageDays: 30,
  });

  assert.equal(r.reorderPoint, 45);
  assert.equal(r.reorderSoonThreshold, 80);
  assert.equal(r.status, "reorder-soon");
});

test("Test Case 5 - Zero sales returns No Sales Data with no division by zero or auto order", () => {
  const r = reorderEngine.calculateSmartReorder({
    currentStock: 50,
    leadTimeDays: 7,
    averageDailySales: 0,
    safetyStock: 10,
    desiredCoverageDays: 30,
    minimumOrderQuantity: 100,
    packSize: 12,
  });

  assert.equal(r.daysOfStockRemaining, null);
  assert.equal(reorderEngine.formatDays(r.daysOfStockRemaining), "No recent sales entered");
  assert.equal(r.status, "no-sales-data");
  assert.equal(r.finalRecommendedQuantity, 0);
  assert.equal(r.estimatedPurchaseCost, null);
});

test("Test Case 6 - Missing purchase price still computes quantity and shows Not provided cost", () => {
  const r = reorderEngine.calculateSmartReorder({
    currentStock: 40,
    leadTimeDays: 7,
    averageDailySales: 5,
    safetyStock: 10,
    desiredCoverageDays: 30,
    purchasePrice: null,
  });

  assert.equal(r.finalRecommendedQuantity, 120);
  assert.equal(r.estimatedPurchaseCost, null);
  const copyText = reorderEngine.buildSmartReorderCopyText(r, "03 Dec 2026");
  assert.match(copyText, /Estimated Purchase Cost: Not provided/);
});

test("Alternative Total Units Sold / Period calculation mode works cleanly", () => {
  const validation = reorderEngine.validateSmartReorderForm({
    productName: "Denim Jeans",
    currentStock: "20",
    minimumStockLevel: "",
    leadTimeDays: "5",
    salesInputMode: "period",
    averageDailySales: "",
    totalUnitsSold: "150",
    salesPeriodDays: "30",
    safetyStock: "10",
    desiredCoverageDays: "30",
    purchasePrice: "500",
    minimumOrderQuantity: "",
    packSize: "",
  });

  assert.equal(validation.valid, true);
  assert.equal(validation.parsed.averageDailySales, 5);
  const r = reorderEngine.calculateSmartReorder(validation.parsed);
  assert.equal(r.reorderPoint, 35); // 5 * 5 + 10
  assert.equal(r.targetStock, 160); // 5 * 30 + 10
  assert.equal(r.finalRecommendedQuantity, 140);
  assert.equal(r.estimatedPurchaseCost, 70000);
});

test("Validation rejects negative values, zero coverage days, and non-integer MOQ/pack size", () => {
  const invalid = reorderEngine.validateSmartReorderForm({
    productName: "",
    currentStock: "-5",
    minimumStockLevel: "-1",
    leadTimeDays: "-2",
    salesInputMode: "direct",
    averageDailySales: "-3",
    totalUnitsSold: "",
    salesPeriodDays: "0",
    safetyStock: "-4",
    desiredCoverageDays: "0",
    purchasePrice: "-10",
    minimumOrderQuantity: "2.5",
    packSize: "0",
  });

  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.currentStock);
  assert.ok(invalid.errors.minimumStockLevel);
  assert.ok(invalid.errors.leadTimeDays);
  assert.ok(invalid.errors.averageDailySales);
  assert.ok(invalid.errors.salesPeriodDays);
  assert.ok(invalid.errors.safetyStock);
  assert.ok(invalid.errors.desiredCoverageDays);
  assert.ok(invalid.errors.purchasePrice);
  assert.ok(invalid.errors.minimumOrderQuantity);
  assert.ok(invalid.errors.packSize);
});

test("PDF Generation & Copy Summary produce valid Smart Reorder output", () => {
  const r = reorderEngine.calculateSmartReorder({
    productName: "Cotton T-Shirt",
    currentStock: 40,
    leadTimeDays: 7,
    averageDailySales: 5,
    safetyStock: 10,
    desiredCoverageDays: 30,
    purchasePrice: 100,
  });

  const copyText = reorderEngine.buildSmartReorderCopyText(r, "03 Dec 2026");
  assert.match(copyText, /Cotton T-Shirt/);
  assert.match(copyText, /120 units/);
  assert.match(copyText, /₹12,000/);

  const pdfBytes = reorderPdf.generateSmartReorderPdfBytes(r, "03 Dec 2026");
  const pdfText = new TextDecoder().decode(pdfBytes);
  assert.ok(pdfText.startsWith("%PDF-1.4\n"));
  assert.ok(pdfText.endsWith("%%EOF\n"));
  assert.match(pdfText, /Smart Reorder Planner Report/);
  assert.match(pdfText, /Cotton T-Shirt/);
  assert.match(pdfText, /Rs\. 12,000/);
});
