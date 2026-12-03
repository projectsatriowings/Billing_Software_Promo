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

const mrpEngine = loadTsModule("src/lib/tools/mrpDiscountEngine.ts");
const mrpPdf = loadTsModule("src/lib/tools/mrpDiscountPdf.ts");

test("Test 1 - Standard discount (MRP 1000, Discount 20%, Qty 1)", () => {
  const r = mrpEngine.calculateFromMrp(1000, 20, 1);
  assert.equal(r.discountPerUnit, 200);
  assert.equal(r.finalPricePerUnit, 800);
  assert.equal(r.totalDiscount, 200);
  assert.equal(r.totalFinalPrice, 800);
});

test("Test 2 - Quantity calculation (MRP 500, Discount 10%, Qty 5)", () => {
  const r = mrpEngine.calculateFromMrp(500, 10, 5);
  assert.equal(r.discountPerUnit, 50);
  assert.equal(r.finalPricePerUnit, 450);
  assert.equal(r.totalOriginalPrice, 2500);
  assert.equal(r.totalDiscount, 250);
  assert.equal(r.totalFinalPrice, 2250);
});

test("Test 3 - Reverse calculation (Original 1000, Selling 750 -> 250 discount, 25%)", () => {
  const r = mrpEngine.calculateFromPrices(1000, 750);
  assert.equal(r.discountPerUnit, 250);
  assert.equal(r.discountPercentage, 25);
  assert.equal(r.finalPricePerUnit, 750);
});

test("Test 4 - Successive discounts (MRP 1000, 20% then 10% -> 800, 720, 28% effective)", () => {
  const r = mrpEngine.calculateMultipleDiscounts(1000, 20, 10, 0);
  assert.equal(r.priceAfterFirst, 800);
  assert.equal(r.priceAfterSecond, 720);
  assert.equal(r.priceAfterThird, 720);
  assert.equal(r.totalSavings, 280);
  assert.equal(r.effectiveDiscountPercentage, 28);

  // With 3rd discount (e.g. extra 5% on 720 = 684 -> 31.6% effective)
  const r3 = mrpEngine.calculateMultipleDiscounts(1000, 20, 10, 5);
  assert.equal(r3.priceAfterThird, 684);
  assert.equal(r3.totalSavings, 316);
  assert.equal(r3.effectiveDiscountPercentage, 31.6);
});

test("Test 5 - GST exclusive (Base 1000, GST 18% -> GST 180, Final 1180)", () => {
  const r = mrpEngine.calculateGstBreakdown(1000, 18, "exclusive");
  assert.equal(r.basePrice, 1000);
  assert.equal(r.gstAmount, 180);
  assert.equal(r.finalPrice, 1180);
});

test("Test 6 - GST inclusive (Inclusive 1180, GST 18% -> Base 1000, GST 180, Final 1180)", () => {
  const r = mrpEngine.calculateGstBreakdown(1180, 18, "inclusive");
  assert.equal(r.basePrice, 1000);
  assert.equal(r.gstAmount, 180);
  assert.equal(r.finalPrice, 1180);
});

test("Boundary cases - 0% discount, 100% discount, decimal prices, 0% GST", () => {
  const zeroDisc = mrpEngine.calculateFromMrp(499.5, 0, 2);
  assert.equal(zeroDisc.discountPerUnit, 0);
  assert.equal(zeroDisc.finalPricePerUnit, 499.5);
  assert.equal(zeroDisc.totalFinalPrice, 999);

  const fullDisc = mrpEngine.calculateFromMrp(1000, 100, 1);
  assert.equal(fullDisc.discountPerUnit, 1000);
  assert.equal(fullDisc.finalPricePerUnit, 0);

  const gst0 = mrpEngine.calculateGstBreakdown(500, 0, "inclusive");
  assert.equal(gst0.basePrice, 500);
  assert.equal(gst0.gstAmount, 0);
});

test("Validation catches invalid MRP, >100% discount, selling > MRP, decimal quantity, negative GST price", () => {
  const invalidMrp = mrpEngine.validateMainDiscountForm({
    mode: "from-mrp",
    mrp: "0",
    discountPercentage: "110",
    quantity: "1.5",
    sellingPrice: "",
  });
  assert.equal(invalidMrp.valid, false);
  assert.ok(invalidMrp.errors.mrp);
  assert.ok(invalidMrp.errors.discountPercentage);
  assert.ok(invalidMrp.errors.quantity);

  const invalidReverse = mrpEngine.validateMainDiscountForm({
    mode: "from-prices",
    mrp: "1000",
    discountPercentage: "",
    quantity: "1",
    sellingPrice: "1200",
  });
  assert.equal(invalidReverse.valid, false);
  assert.ok(invalidReverse.errors.sellingPrice);

  const invalidMulti = mrpEngine.validateMultipleDiscountForm({
    mrp: "-500",
    firstDiscount: "",
    secondDiscount: "105",
    thirdDiscount: "-1",
  });
  assert.equal(invalidMulti.valid, false);
  assert.ok(invalidMulti.errors.mrp);
  assert.ok(invalidMulti.errors.firstDiscount);
  assert.ok(invalidMulti.errors.secondDiscount);
  assert.ok(invalidMulti.errors.thirdDiscount);

  const invalidGst = mrpEngine.validateGstBreakdownForm({
    price: "-10",
    gstRate: 18,
    priceType: "exclusive",
  });
  assert.equal(invalidGst.valid, false);
  assert.ok(invalidGst.errors.price);
});

test("PDF Generation & Copy Summary produce valid output", () => {
  const main = mrpEngine.calculateFromMrp(1000, 20, 2);
  const multi = mrpEngine.calculateMultipleDiscounts(1000, 20, 10, 0);
  const gst = mrpEngine.calculateGstBreakdown(1000, 18, "exclusive");

  const copyText = mrpEngine.buildMrpDiscountCopyText(main, multi, gst, "03 Dec 2026");
  assert.match(copyText, /₹1,600/);
  assert.match(copyText, /28%/);
  assert.match(copyText, /₹1,180/);

  const pdfBytes = mrpPdf.generateMrpDiscountPdfBytes(main, multi, gst, "03 Dec 2026");
  const pdfText = new TextDecoder().decode(pdfBytes);
  assert.ok(pdfText.startsWith("%PDF-1.4\n"));
  assert.ok(pdfText.endsWith("%%EOF\n"));
  assert.match(pdfText, /MRP & Discount Calculation Report/);
  assert.match(pdfText, /Rs\. 1,600/);
});
