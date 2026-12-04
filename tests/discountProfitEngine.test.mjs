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

const engine = loadTsModule("src/lib/tools/discountProfitEngine.ts");
const pdfMod = loadTsModule("src/lib/tools/discountProfitPdf.ts");

test("Test Case 1 - Normal Profit (Cost 600, Selling 1000, Discount 20%, Qty 1)", () => {
  const r = engine.calculateDiscountProfit({
    productName: "Cotton Shirt",
    purchaseCost: 600,
    originalSellingPrice: 1000,
    discountPercentage: 20,
    quantity: 1,
  });

  assert.equal(r.productName, "Cotton Shirt");
  assert.equal(r.discountAmount, 200);
  assert.equal(r.discountedSellingPrice, 800);
  assert.equal(r.originalProfitPerUnit, 400);
  assert.equal(r.profitAfterDiscount, 200);
  assert.equal(r.originalProfitMargin, 40);
  assert.equal(r.newProfitMargin, 25);
  assert.ok(Math.abs(r.originalMarkup - 66.6666666667) < 1e-6);
  assert.ok(Math.abs(r.newMarkup - 33.3333333333) < 1e-6);
  assert.equal(r.profitLostPerUnit, 200);
  assert.equal(r.totalProfitLost, 200);
  assert.equal(r.profitReductionPercentage, 50);
  assert.equal(r.totalProfitAfterDiscount, 200);
  assert.equal(r.maxDiscountWithoutLoss, 40);
  assert.equal(r.status, "profitable");
  assert.equal(r.exceedsMaxDiscount, false);

  // Comparison analyzer checks (5% - 25%)
  assert.equal(r.comparisonRows.length, 5);
  const row20 = r.comparisonRows.find((row) => row.discountPercentage === 20);
  assert.ok(row20);
  assert.equal(row20.isCurrentDiscount, true);
  assert.equal(row20.finalSellingPrice, 800);
  assert.equal(row20.profitPerUnit, 200);
  assert.equal(row20.profitMargin, 25);
});

test("Test Case 2 - Maximum Discount Break-even (Cost 600, Selling 1000, Discount 40%)", () => {
  const r = engine.calculateDiscountProfit({
    purchaseCost: 600,
    originalSellingPrice: 1000,
    discountPercentage: 40,
    quantity: 1,
  });

  assert.equal(r.discountedSellingPrice, 600);
  assert.equal(r.profitAfterDiscount, 0);
  assert.equal(r.newProfitMargin, 0);
  assert.equal(r.newMarkup, 0);
  assert.equal(r.profitReductionPercentage, 100);
  assert.equal(r.status, "break-even");
  assert.equal(r.exceedsMaxDiscount, false);
});

test("Test Case 3 - Loss Scenario (Cost 600, Selling 1000, Discount 50%)", () => {
  const r = engine.calculateDiscountProfit({
    purchaseCost: 600,
    originalSellingPrice: 1000,
    discountPercentage: 50,
    quantity: 1,
  });

  assert.equal(r.discountedSellingPrice, 500);
  assert.equal(r.profitAfterDiscount, -100);
  assert.equal(r.newProfitMargin, -20);
  assert.equal(r.status, "loss");
  assert.equal(r.exceedsMaxDiscount, true);
});

test("Test Case 4 - No Discount (Cost 600, Selling 1000, Discount 0%)", () => {
  const r = engine.calculateDiscountProfit({
    purchaseCost: 600,
    originalSellingPrice: 1000,
    discountPercentage: 0,
    quantity: 1,
  });

  assert.equal(r.discountAmount, 0);
  assert.equal(r.discountedSellingPrice, 1000);
  assert.equal(r.profitAfterDiscount, 400);
  assert.equal(r.newProfitMargin, 40);
  assert.equal(r.profitLostPerUnit, 0);
  assert.equal(r.profitReductionPercentage, 0);
  assert.equal(r.status, "profitable");
});

test("Test Case 5 - Multiple Quantity (Cost 600, Selling 1000, Discount 20%, Qty 10)", () => {
  const r = engine.calculateDiscountProfit({
    purchaseCost: 600,
    originalSellingPrice: 1000,
    discountPercentage: 20,
    quantity: 10,
  });

  assert.equal(r.profitAfterDiscount, 200);
  assert.equal(r.totalProfitAfterDiscount, 2000);
  assert.equal(r.totalProfitLost, 2000);
  assert.equal(engine.formatINR(r.totalProfitAfterDiscount), "₹2,000");
});

test("Edge Case - Empty fields and negative numbers fail validation cleanly", () => {
  const emptyVal = engine.validateDiscountProfitForm({
    productName: "",
    purchaseCost: "",
    originalSellingPrice: "",
    discountPercentage: "",
    quantity: "1",
  });
  assert.equal(emptyVal.valid, false);
  assert.ok(emptyVal.errors.purchaseCost);
  assert.ok(emptyVal.errors.originalSellingPrice);
  assert.ok(emptyVal.errors.discountPercentage);

  const negativeVal = engine.validateDiscountProfitForm({
    productName: "",
    purchaseCost: "-10",
    originalSellingPrice: "-5",
    discountPercentage: "-1",
    quantity: "-2",
  });
  assert.equal(negativeVal.valid, false);
  assert.ok(negativeVal.errors.purchaseCost);
  assert.ok(negativeVal.errors.originalSellingPrice);
  assert.ok(negativeVal.errors.discountPercentage);
  assert.ok(negativeVal.errors.quantity);
});

test("Edge Case - Discount greater than 100% and non-integer quantity fail validation", () => {
  const invalid = engine.validateDiscountProfitForm({
    productName: "Shirt",
    purchaseCost: "600",
    originalSellingPrice: "1000",
    discountPercentage: "105",
    quantity: "2.5",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.discountPercentage);
  assert.ok(invalid.errors.quantity);
});

test("Edge Case - Zero purchase cost handles markup without Infinity or NaN", () => {
  const r = engine.calculateDiscountProfit({
    purchaseCost: 0,
    originalSellingPrice: 1000,
    discountPercentage: 20,
    quantity: 1,
  });

  assert.equal(r.discountedSellingPrice, 800);
  assert.equal(r.profitAfterDiscount, 800);
  assert.equal(r.newProfitMargin, 100);
  assert.equal(r.originalMarkup, null);
  assert.equal(r.newMarkup, null);
  assert.equal(r.maxDiscountWithoutLoss, 100);
  assert.equal(engine.formatPercentage(r.newMarkup), "Not Applicable");
});

test("Edge Case - Zero selling price handles margins without divide-by-zero", () => {
  const r = engine.calculateDiscountProfit({
    purchaseCost: 600,
    originalSellingPrice: 0,
    discountPercentage: 20,
    quantity: 1,
  });

  assert.equal(r.discountAmount, 0);
  assert.equal(r.discountedSellingPrice, 0);
  assert.equal(r.profitAfterDiscount, -600);
  assert.equal(r.originalProfitMargin, null);
  assert.equal(r.newProfitMargin, null);
  assert.equal(r.maxDiscountWithoutLoss, null);
  assert.equal(r.status, "loss");
  assert.equal(r.isAlreadyAtLossBeforeDiscount, true);
  assert.equal(engine.formatPercentage(r.newProfitMargin), "Not Applicable");
});

test("Edge Case - 100% discount sets final selling price to 0 and margin to Not Applicable", () => {
  const r = engine.calculateDiscountProfit({
    purchaseCost: 600,
    originalSellingPrice: 1000,
    discountPercentage: 100,
    quantity: 1,
  });

  assert.equal(r.discountAmount, 1000);
  assert.equal(r.discountedSellingPrice, 0);
  assert.equal(r.profitAfterDiscount, -600);
  assert.equal(r.newProfitMargin, null);
  assert.equal(r.status, "loss");
});

test("Edge Case - Purchase cost greater than original selling price flags already at loss", () => {
  const r = engine.calculateDiscountProfit({
    purchaseCost: 1200,
    originalSellingPrice: 1000,
    discountPercentage: 10,
    quantity: 2,
  });

  assert.equal(r.isAlreadyAtLossBeforeDiscount, true);
  assert.equal(r.maxDiscountWithoutLoss, 0);
  assert.equal(r.profitAfterDiscount, -300);
  assert.equal(r.totalProfitAfterDiscount, -600);
  assert.equal(r.status, "loss");
});

test("Edge Case - Decimal currency values & very large quantities", () => {
  const r = engine.calculateDiscountProfit({
    purchaseCost: 199.5,
    originalSellingPrice: 349.75,
    discountPercentage: 12.5,
    quantity: 100000,
  });

  assert.ok(Number.isFinite(r.discountAmount));
  assert.ok(Number.isFinite(r.discountedSellingPrice));
  assert.ok(Number.isFinite(r.totalProfitAfterDiscount));
  assert.equal(engine.formatINR(125000.5), "₹1,25,000.50");
  assert.equal(engine.formatINR(-100), "-₹100");
  assert.equal(engine.formatINR(100000), "₹1,00,000");
});

test("PDF Generation & Copy Summary produce valid output", () => {
  const r = engine.calculateDiscountProfit({
    productName: "Cotton Shirt",
    purchaseCost: 600,
    originalSellingPrice: 1000,
    discountPercentage: 20,
    quantity: 5,
  });

  const copyText = engine.buildSummaryCopyText(r, "03 Dec 2026");
  assert.match(copyText, /Cotton Shirt/);
  assert.match(copyText, /₹800/);
  assert.match(copyText, /25%/);

  const pdfBytes = pdfMod.generateDiscountProfitPdfBytes(r, "03 Dec 2026");
  const pdfText = new TextDecoder().decode(pdfBytes);
  assert.ok(pdfText.startsWith("%PDF-1.4\n"));
  assert.ok(pdfText.endsWith("%%EOF\n"));
  assert.match(pdfText, /ATRIOWINGS BILLING SOFTWARE/);
  assert.match(pdfText, /Atriowings Tools/);
  assert.match(pdfText, /Cotton Shirt/);
  assert.match(pdfText, /Rs\. 800/);
});
