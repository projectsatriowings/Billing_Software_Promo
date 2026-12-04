# Atriowings Billing Software — Promotional Website

Promotional website and free business utility tools for **Atriowings Billing Software** (Retail, Supermarket, and Textile).

## Getting Started

Install dependencies using the existing lockfile:

```bash
npm install
```

Copy `.env.example` to `.env.local` and configure your SMTP credentials if you want to test live enquiry emails.

## Verification & Testing

### Run All Tests

```bash
npm run test
```

Runs all `.test.mjs` suites under `tests/` using Node.js's built-in test runner (`node --test tests/*.test.mjs`), covering:
- `tests/amountToWordsEngine.test.mjs` — Indian & international currency-to-words conversion, formatting, and validation
- `tests/barcodeLabelEngine.test.mjs` — Barcode encoding (CODE 128, EAN-13, UPC-A, QR), label validation, CSV import, and PDF label sheets
- `tests/dailyReconciliationEngine.test.mjs` — Cash/UPI/Card shift reconciliation, denominations, and PDF reports
- `tests/discountProfitEngine.test.mjs` — Discount impact, break-even limits, margin/markup math, and PDF reports
- `tests/mrpDiscountEngine.test.mjs` — MRP/discount/GST calculations, successive discounts, and PDF reports
- `tests/smartReorderEngine.test.mjs` — Reorder point, safety stock, supplier lead time, and PDF reports
- `tests/contactRoute.test.mjs` — Contact service validation, rate limiting, spam protection, and SMTP handling
- `tests/contactApiRoute.test.mjs` — Next.js `/api/contact` HTTP `POST` route integration tests (mocked SMTP, isolated rate limiter)
- `tests/tsLoader.test.mjs` — Centralized TypeScript test loader (`tests/helpers/loadTsModule.mjs`) verification

All PDF tests structurally parse and extract text from generated PDF bytes using `unpdf` (`tests/helpers/pdfValidation.mjs`). No production SMTP credentials are required to run `npm run test` or `npm run check`.

### Run an Individual Test File

```bash
node --test tests/amountToWordsEngine.test.mjs
```

### Run the Complete Verification Sequence

```bash
npm run check
```

Executes the full verification pipeline in order and exits non-zero if any stage fails:
1. `npm run lint` — ESLint checks
2. `npm run typecheck` — TypeScript (`tsc --noEmit`)
3. `npm run test` — Complete test suite (`tests/*.test.mjs`)
4. `npm run build` — Next.js production build

### Interpreting Test Failures

- Each test file runs in isolation via `node:test`. A failing case prints the exact test name, file path, line number, and `expected` vs `actual` diff.
- Any failure in `lint`, `typecheck`, `test`, or `build` aborts `npm run check` with a non-zero exit code.
