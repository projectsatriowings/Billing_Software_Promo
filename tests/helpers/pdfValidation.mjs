import assert from "node:assert/strict";
import { extractText, getDocumentProxy } from "unpdf";

/**
 * Structurally parses a generated PDF Uint8Array using unpdf (PDF.js),
 * verifies header/EOF markers, validates page count, extracts per-page text,
 * and asserts that expected text tokens appear in the rendered PDF text.
 */
export async function validatePdfDocument(bytes, options = {}) {
  const {
    expectedPageCount,
    minPages = 1,
    expectedTexts = [],
    pageTexts = [],
    label = "PDF document",
  } = options;

  assert.ok(bytes instanceof Uint8Array, `${label}: expected Uint8Array`);
  assert.ok(bytes.length > 200, `${label}: PDF byte length (${bytes.length}) is too small`);

  const rawText = Buffer.from(bytes).toString("latin1");
  assert.ok(rawText.startsWith("%PDF-1.4"), `${label}: missing %PDF-1.4 header`);
  assert.ok(rawText.trimEnd().endsWith("%%EOF"), `${label}: missing %%EOF trailer`);

  // unpdf detaches/consumes the passed TypedArray buffer in some builds, so pass a copy
  const proxy = await getDocumentProxy(new Uint8Array(bytes));
  try {
    const numPages = proxy.numPages;
    assert.ok(
      numPages >= minPages,
      `${label}: expected at least ${minPages} page(s), got ${numPages}`
    );
    if (expectedPageCount !== undefined) {
      assert.equal(
        numPages,
        expectedPageCount,
        `${label}: expected exactly ${expectedPageCount} page(s), got ${numPages}`
      );
    }

    const { totalPages, text: pages } = await extractText(proxy, { mergePages: false });
    assert.equal(totalPages, numPages, `${label}: extractText page count mismatch`);
    assert.equal(pages.length, numPages, `${label}: extracted page array length mismatch`);

    const fullText = pages.join("\n");
    for (const token of expectedTexts) {
      assert.ok(
        fullText.includes(token),
        `${label}: expected extracted PDF text to include ${JSON.stringify(token)}`
      );
    }

    for (const { pageIndex, includes } of pageTexts) {
      assert.ok(
        pageIndex >= 0 && pageIndex < pages.length,
        `${label}: pageIndex ${pageIndex} out of bounds for ${pages.length} page(s)`
      );
      for (const token of includes) {
        assert.ok(
          pages[pageIndex].includes(token),
          `${label}: expected page ${pageIndex + 1} text to include ${JSON.stringify(token)}`
        );
      }
    }

    return { numPages, pages, fullText };
  } finally {
    await proxy.destroy?.();
  }
}

/**
 * Verifies that truncating a valid PDF buffer causes structural parsing to fail
 * rather than silently succeeding.
 */
export async function assertTruncatedPdfFails(bytes) {
  const truncated = new Uint8Array(bytes.slice(0, Math.floor(bytes.length * 0.5)));
  await assert.rejects(async () => {
    const proxy = await getDocumentProxy(truncated);
    try {
      await extractText(proxy, { mergePages: false });
    } finally {
      await proxy.destroy?.();
    }
  });
}
