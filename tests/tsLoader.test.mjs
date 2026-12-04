import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { loadTsModule } from "./helpers/loadTsModule.mjs";

test("loadTsModule resolves @/ aliases, relative imports, and caches consistently", () => {
  const modA = loadTsModule("src/lib/contact/contactService.ts");
  const modB = loadTsModule("src/lib/contact/contactService.ts");
  assert.equal(modA, modB, "Shared cache should return the exact same module exports");

  const isolated = loadTsModule("src/lib/contact/contactService.ts", {
    cache: new Map(),
  });
  assert.notEqual(isolated, modA, "Isolated cache should produce a fresh module instance");
});

test("loadTsModule throws explicit errors for missing files and TypeScript syntax errors", () => {
  assert.throws(
    () => loadTsModule("src/lib/doesNotExist.ts"),
    /TypeScript module not found/
  );

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ts-loader-test-"));
  const badFile = path.join(tmpDir, "broken.ts");
  try {
    fs.writeFileSync(badFile, "export const x: number = ;", "utf8");
    assert.throws(
      () => loadTsModule(badFile, { cache: new Map() }),
      /TypeScript transpile error/
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
