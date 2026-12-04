import test from "node:test";
import assert from "node:assert/strict";
import { loadTsModule } from "./helpers/loadTsModule.mjs";
import { assertTruncatedPdfFails, validatePdfDocument } from "./helpers/pdfValidation.mjs";

const barcodeEngine = loadTsModule("src/lib/tools/barcodeLabelEngine.ts");
const barcodePdf = loadTsModule("src/lib/tools/barcodeLabelPdf.ts");

const DEFAULT_SETTINGS = {
  sizePreset: "medium",
  customWidthMm: "60",
  customHeightMm: "40",
  orientation: "landscape",
  barcodeBarWidth: 2,
  barcodeHeightPx: 44,
  showProductName: true,
  showProductCode: true,
  showMrp: true,
  showSellingPrice: true,
  showSku: true,
  showBrand: true,
  showHumanReadableValue: true,
  textAlign: "center",
};

test("Test 1 - CODE 128 generation for NOTEBOOK001", () => {
  const val = barcodeEngine.validateProductForm({
    productName: "Notebook",
    barcodeValue: "NOTEBOOK001",
    format: "CODE128",
  });
  assert.equal(val.valid, true);

  const encoded = barcodeEngine.encodeBarcodeToMatrix("NOTEBOOK001", "CODE128", {
    showHumanReadable: true,
  });
  assert.equal(encoded.kind, "1d");
  assert.equal(encoded.value, "NOTEBOOK001");
  assert.ok(encoded.bits && encoded.bits.length > 0);
  assert.match(encoded.svgMarkup, /NOTEBOOK001/);
  assert.match(encoded.svgMarkup, /<rect /);
});

test("Test 2 - EAN-13 valid check digit passes and invalid check digit / length is rejected", () => {
  const valid = barcodeEngine.validateBarcodeValue("4006381333931", "EAN13");
  assert.equal(valid.valid, true);
  const encoded = barcodeEngine.encodeBarcodeToMatrix("4006381333931", "EAN13");
  assert.equal(encoded.bits.length, 95);

  const badCheck = barcodeEngine.validateBarcodeValue("4006381333932", "EAN13");
  assert.equal(badCheck.valid, false);
  assert.match(badCheck.error, /check digit should be 1/);

  const badLength = barcodeEngine.validateBarcodeValue("400638133393", "EAN13");
  assert.equal(badLength.valid, false);
  assert.match(badLength.error, /13 numeric digits/);
});

test("Test 3 - UPC-A valid check digit passes and invalid check digit is rejected", () => {
  const valid = barcodeEngine.validateBarcodeValue("036000291452", "UPC");
  assert.equal(valid.valid, true);
  const encoded = barcodeEngine.encodeBarcodeToMatrix("036000291452", "UPC");
  assert.equal(encoded.bits.length, 95);

  const badCheck = barcodeEngine.validateBarcodeValue("036000291459", "UPC");
  assert.equal(badCheck.valid, false);
  assert.match(badCheck.error, /check digit should be 2/);
});

test("Test 4 - QR Code generation for PRODUCT-001", () => {
  const valid = barcodeEngine.validateBarcodeValue("PRODUCT-001", "QR");
  assert.equal(valid.valid, true);

  const encoded = barcodeEngine.encodeBarcodeToMatrix("PRODUCT-001", "QR");
  assert.equal(encoded.kind, "qr");
  assert.equal(encoded.value, "PRODUCT-001");
  assert.ok(encoded.qrSize >= 21);
  assert.match(encoded.svgMarkup, /^<svg /);
});

test("Test 5 - Product label validation for Organic Rice (MRP 120, Selling 100)", () => {
  const res = barcodeEngine.validateProductForm({
    productName: "Organic Rice",
    barcodeValue: "RICE001",
    format: "CODE128",
    sku: "RICE001",
    mrp: "120",
    sellingPrice: "100",
    copies: "1",
  });
  assert.equal(res.valid, true);
  assert.equal(res.product.productName, "Organic Rice");
  assert.equal(res.product.sku, "RICE001");
  assert.equal(res.product.mrp, 120);
  assert.equal(res.product.sellingPrice, 100);

  // Selling price > MRP rejected unless explicitly allowed
  const overMrp = barcodeEngine.validateProductForm({
    productName: "Organic Rice",
    barcodeValue: "RICE001",
    format: "CODE128",
    mrp: "100",
    sellingPrice: "120",
    allowPriceAboveMrp: false,
  });
  assert.equal(overMrp.valid, false);
  assert.ok(overMrp.errors.sellingPrice);
});

test("Test 6 - Multiple labels expand cleanly by copy counts", () => {
  const p1 = barcodeEngine.validateProductForm(
    { productName: "Item A", barcodeValue: "A001", format: "CODE128", copies: "2" },
    "1"
  ).product;
  const p2 = barcodeEngine.validateProductForm(
    { productName: "Item B", barcodeValue: "4006381333931", format: "EAN13", copies: "3" },
    "2"
  ).product;
  const p3 = barcodeEngine.validateProductForm(
    { productName: "Item C", barcodeValue: "PRODUCT-001", format: "QR", copies: "1" },
    "3"
  ).product;

  const expanded = barcodeEngine.expandProductsByCopies([p1, p2, p3]);
  assert.equal(expanded.length, 6);
  assert.equal(expanded.filter((x) => x.id === "1").length, 2);
  assert.equal(expanded.filter((x) => x.id === "2").length, 3);
  assert.equal(expanded.filter((x) => x.id === "3").length, 1);
});

test("Test 7 - Label dimensions (50x25, 100x50, portrait, custom) and legibility warning", () => {
  const small = barcodeEngine.resolveLabelDimensionsMm({
    ...DEFAULT_SETTINGS,
    sizePreset: "small",
  });
  assert.equal(small.widthMm, 50);
  assert.equal(small.heightMm, 25);

  const large = barcodeEngine.resolveLabelDimensionsMm({
    ...DEFAULT_SETTINGS,
    sizePreset: "large",
  });
  assert.equal(large.widthMm, 100);
  assert.equal(large.heightMm, 50);

  const portrait = barcodeEngine.resolveLabelDimensionsMm({
    ...DEFAULT_SETTINGS,
    sizePreset: "large",
    orientation: "portrait",
  });
  assert.equal(portrait.widthMm, 50);
  assert.equal(portrait.heightMm, 100);

  const packedProd = barcodeEngine.validateProductForm({
    productName: "Organic Basmati Rice",
    barcodeValue: "RICE001",
    format: "CODE128",
    sku: "RICE001",
    mrp: "120",
    sellingPrice: "100",
    brandName: "NatureFresh",
  }).product;

  const warning = barcodeEngine.checkLabelLegibilityWarning(
    packedProd,
    DEFAULT_SETTINGS,
    small.widthMm,
    small.heightMm
  );
  assert.ok(warning && warning.includes("50 × 25 mm"));
});

test("CSV Import validates rows and reports row-level errors for invalid barcodes", () => {
  const csv = [
    "productName,barcodeValue,format,sku,mrp,sellingPrice,brandName,copies",
    "Organic Rice,4006381333931,EAN13,RICE001,120,100,NatureFresh,3",
    "Bad EAN,4006381333939,EAN13,BAD01,50,40,Test,2",
    "Notebook,NOTEBOOK001,CODE128,NB01,80,70,Brand,2",
  ].join("\n");

  const parsed = barcodeEngine.parseProductsCsv(csv);
  assert.equal(parsed.products.length, 2);
  assert.equal(parsed.errors.length, 1);
  assert.match(parsed.errors[0], /Row 3/);
});

test("Vector PDF Label Sheet generation supports multi-product & QR/1D labels", async () => {
  const p1 = barcodeEngine.validateProductForm(
    {
      productName: "Notebook",
      barcodeValue: "NOTEBOOK001",
      format: "CODE128",
      mrp: "80",
      sellingPrice: "70",
      copies: "2",
    },
    "1"
  ).product;
  const p2 = barcodeEngine.validateProductForm(
    {
      productName: "Kurta",
      barcodeValue: "PRODUCT-001",
      format: "QR",
      mrp: "1299",
      sellingPrice: "999",
      copies: "1",
    },
    "2"
  ).product;

  const pdfBytes = barcodePdf.generateLabelSheetPdfBytes([p1, p2], DEFAULT_SETTINGS);
  await validatePdfDocument(pdfBytes, {
    label: "Barcode Label Sheet (1-page multi-product)",
    expectedPageCount: 1,
    expectedTexts: ["Notebook", "NOTEBOOK001", "Kurta", "PRODUCT-001", "Rs. 70", "Rs. 999"],
  });
  await assertTruncatedPdfFails(pdfBytes);
});

test("Vector PDF Label Sheet paginates cleanly across multiple pages and handles empty lists safely", async () => {
  const firstBatch = barcodeEngine.validateProductForm(
    {
      productName: "Page One Rice",
      barcodeValue: "RICE-101",
      format: "CODE128",
      mrp: "150",
      sellingPrice: "135",
      copies: "18",
    },
    "p1"
  ).product;
  const secondBatch = barcodeEngine.validateProductForm(
    {
      productName: "Page Two Dal",
      barcodeValue: "DAL-202",
      format: "CODE128",
      mrp: "210",
      sellingPrice: "190",
      copies: "4",
    },
    "p2"
  ).product;

  const multiPageBytes = barcodePdf.generateLabelSheetPdfBytes(
    [firstBatch, secondBatch],
    DEFAULT_SETTINGS
  );
  await validatePdfDocument(multiPageBytes, {
    label: "Barcode Label Sheet (2-page paginated)",
    expectedPageCount: 2,
    pageTexts: [
      { pageIndex: 0, includes: ["Page One Rice", "RICE-101"] },
      { pageIndex: 1, includes: ["Page Two Dal", "DAL-202"] },
    ],
  });

  // Empty input still produces a structurally valid blank 1-page PDF without crashing
  const emptyBytes = barcodePdf.generateLabelSheetPdfBytes([], DEFAULT_SETTINGS);
  await validatePdfDocument(emptyBytes, {
    label: "Barcode Label Sheet (empty)",
    expectedPageCount: 1,
  });
});
