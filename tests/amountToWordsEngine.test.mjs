import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);

function loadTsModule(relativePath) {
  const fullPath = path.resolve(process.cwd(), relativePath);
  const source = fs.readFileSync(fullPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });

  const mod = { exports: {} };
  const fn = new Function("exports", "require", "module", "__filename", "__dirname", outputText);
  fn(mod.exports, require, mod, fullPath, path.dirname(fullPath));
  return mod.exports;
}

const atw = loadTsModule("src/lib/tools/amountToWordsEngine.ts");

function convertINR(raw, format = "standard") {
  const v = atw.parseAndValidateAmount(raw);
  assert.equal(v.valid, true, `Expected '${raw}' to be valid, got error: ${v.error}`);
  return atw.convertAmountToWords(v.parsed, "INR", format);
}

test("Indian Rupee required test matrix (all 16 cases + 100.00, 1250.75, 10 Crore)", () => {
  const cases = [
    ["0", "Zero Rupees Only"],
    ["1", "One Rupee Only"],
    ["15", "Fifteen Rupees Only"],
    ["100", "One Hundred Rupees Only"],
    ["100.00", "One Hundred Rupees Only"],
    ["999", "Nine Hundred Ninety-Nine Rupees Only"],
    ["1000", "One Thousand Rupees Only"],
    ["1250", "One Thousand Two Hundred Fifty Rupees Only"],
    ["25500", "Twenty-Five Thousand Five Hundred Rupees Only"],
    ["100000", "One Lakh Rupees Only"],
    ["125000", "One Lakh Twenty-Five Thousand Rupees Only"],
    ["1250000", "Twelve Lakh Fifty Thousand Rupees Only"],
    ["10000000", "One Crore Rupees Only"],
    ["12550000", "One Crore Twenty-Five Lakh Fifty Thousand Rupees Only"],
    ["100000000", "Ten Crore Rupees Only"],
    ["1250.50", "One Thousand Two Hundred Fifty Rupees and Fifty Paise Only"],
    ["1250.75", "One Thousand Two Hundred Fifty Rupees and Seventy-Five Paise Only"],
    ["0.50", "Fifty Paise Only"],
    ["0.01", "One Paisa Only"],
    ["100.05", "One Hundred Rupees and Five Paise Only"],
  ];

  for (const [input, expected] of cases) {
    const res = convertINR(input, "standard");
    assert.equal(res.words, expected, `Failed for input '${input}'`);
  }
});

test("Indian comma formatting and comma-containing input parsing", () => {
  const res = convertINR("1,25,50,000");
  assert.equal(res.formattedAmount, "₹1,25,50,000");
  assert.equal(res.words, "One Crore Twenty-Five Lakh Fifty Thousand Rupees Only");

  const dec = convertINR("1,250.50");
  assert.equal(dec.formattedAmount, "₹1,250.50");
  assert.equal(dec.words, "One Thousand Two Hundred Fifty Rupees and Fifty Paise Only");
});

test("All 3 output formats (Standard, Cheque Format, With Paise)", () => {
  const stdWhole = convertINR("1250", "standard");
  assert.equal(stdWhole.words, "One Thousand Two Hundred Fifty Rupees Only");

  const chequeWhole = convertINR("1250", "cheque");
  assert.equal(chequeWhole.words, "Rupees One Thousand Two Hundred Fifty Only");

  const chequeDec = convertINR("1250.50", "cheque");
  assert.equal(chequeDec.words, "Rupees One Thousand Two Hundred Fifty and Fifty Paise Only");

  const withPaiseWhole = convertINR("1250", "with-paise");
  assert.equal(withPaiseWhole.words, "One Thousand Two Hundred Fifty Rupees and Zero Paise Only");

  const withPaiseDec = convertINR("1250.50", "with-paise");
  assert.equal(withPaiseDec.words, "One Thousand Two Hundred Fifty Rupees and Fifty Paise Only");
});

test("International currencies (USD, EUR, GBP) use proper numbering & subunit names", () => {
  const usd = atw.convertAmountToWords(atw.parseAndValidateAmount("1250000.75").parsed, "USD", "standard");
  assert.equal(usd.formattedAmount, "$1,250,000.75");
  assert.equal(
    usd.words,
    "One Million Two Hundred Fifty Thousand Dollars and Seventy-Five Cents Only"
  );

  const eur = atw.convertAmountToWords(atw.parseAndValidateAmount("1.01").parsed, "EUR", "standard");
  assert.equal(eur.words, "One Euro and One Cent Only");

  const gbpSingle = atw.convertAmountToWords(atw.parseAndValidateAmount("0.01").parsed, "GBP", "standard");
  assert.equal(gbpSingle.words, "One Penny Only");

  const gbpPlural = atw.convertAmountToWords(atw.parseAndValidateAmount("2500.50").parsed, "GBP", "standard");
  assert.equal(gbpPlural.words, "Two Thousand Five Hundred Pounds and Fifty Pence Only");

  const usdZeroSubunit = atw.convertAmountToWords(
    atw.parseAndValidateAmount("100").parsed,
    "USD",
    "with-paise"
  );
  assert.equal(usdZeroSubunit.words, "One Hundred Dollars and Zero Cents Only");
});

test("Maximum supported amount and validation edge cases", () => {
  const maxVal = atw.parseAndValidateAmount("999999999999.99");
  assert.equal(maxVal.valid, true);
  const maxWords = atw.convertAmountToWords(maxVal.parsed, "INR", "standard");
  assert.match(maxWords.words, /Crore/);
  assert.match(maxWords.words, /Ninety-Nine Paise Only$/);

  const overMax = atw.parseAndValidateAmount("1000000000000");
  assert.equal(overMax.valid, false);
  assert.match(overMax.error, /maximum supported limit/i);

  const tooManyDecimals = atw.parseAndValidateAmount("1250.123");
  assert.equal(tooManyDecimals.valid, false);
  assert.match(tooManyDecimals.error, /2 decimal places/);

  const empty = atw.parseAndValidateAmount("   ");
  assert.equal(empty.valid, false);
  assert.equal(empty.isEmpty, true);

  const negative = atw.parseAndValidateAmount("-100");
  assert.equal(negative.valid, false);
  assert.match(negative.error, /cannot be negative/);

  const invalidChars = atw.parseAndValidateAmount("12ab50");
  assert.equal(invalidChars.valid, false);
  assert.match(invalidChars.error, /valid numeric amount/);
});
