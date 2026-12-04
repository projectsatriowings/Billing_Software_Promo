import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const defaultRequire = createRequire(import.meta.url);
const sharedCache = new Map();

const RESOLVE_EXTENSIONS = [".ts", ".tsx", ".mts", ".js", ".mjs", ".cjs"];

function resolveLocalTarget(fromFile, specifier) {
  const basePath = specifier.startsWith("@/")
    ? path.resolve(process.cwd(), "src", specifier.slice(2))
    : path.resolve(path.dirname(fromFile), specifier);

  const normalizedBase = path.normalize(basePath);

  if (fs.existsSync(normalizedBase) && fs.statSync(normalizedBase).isFile()) {
    return normalizedBase;
  }

  for (const ext of RESOLVE_EXTENSIONS) {
    const candidate = `${normalizedBase}${ext}`;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return path.normalize(candidate);
    }
  }

  if (fs.existsSync(normalizedBase) && fs.statSync(normalizedBase).isDirectory()) {
    for (const ext of RESOLVE_EXTENSIONS) {
      const indexCandidate = path.join(normalizedBase, `index${ext}`);
      if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) {
        return path.normalize(indexCandidate);
      }
    }
  }

  throw new Error(
    `Cannot resolve TypeScript module '${specifier}' imported from '${fromFile}' (checked '${normalizedBase}')`
  );
}

/**
 * Loads a TypeScript module in Node.js for unit/integration testing.
 * - Normalizes Windows/POSIX paths consistently
 * - Resolves relative imports and `@/*` path aliases
 * - Supports circular dependencies and module caching
 * - Fails loudly on TypeScript compilation diagnostics or missing files
 * - Allows passing isolated `cache` and `mocks` for deterministic API route tests
 */
export function loadTsModule(relativeOrAbsolutePath, options = {}) {
  const { cache = sharedCache, mocks = {} } = options;
  const fullPath = path.normalize(path.resolve(process.cwd(), relativeOrAbsolutePath));

  if (cache.has(fullPath)) {
    return cache.get(fullPath).exports;
  }

  if (!fs.existsSync(fullPath)) {
    throw new Error(`TypeScript module not found: '${fullPath}'`);
  }

  const source = fs.readFileSync(fullPath, "utf8");
  const { outputText, diagnostics } = ts.transpileModule(source, {
    fileName: fullPath,
    reportDiagnostics: true,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
      jsx: ts.JsxEmit.ReactJSX,
    },
  });

  const errors = (diagnostics ?? []).filter(
    (d) => d.category === ts.DiagnosticCategory.Error
  );
  if (errors.length > 0) {
    const formatted = errors
      .map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"))
      .join("; ");
    throw new Error(`TypeScript transpile error in '${fullPath}': ${formatted}`);
  }

  const mod = { exports: {} };
  // Pre-register module record before executing so circular imports see partial exports
  cache.set(fullPath, mod);

  const localRequire = (specifier) => {
    if (Object.prototype.hasOwnProperty.call(mocks, specifier)) {
      return mocks[specifier];
    }

    if (specifier.startsWith(".") || specifier.startsWith("@/")) {
      const targetPath = resolveLocalTarget(fullPath, specifier);
      if (Object.prototype.hasOwnProperty.call(mocks, targetPath)) {
        return mocks[targetPath];
      }
      return loadTsModule(targetPath, { cache, mocks });
    }

    return defaultRequire(specifier);
  };

  const fn = new Function(
    "exports",
    "require",
    "module",
    "__filename",
    "__dirname",
    outputText
  );
  fn(mod.exports, localRequire, mod, fullPath, path.dirname(fullPath));
  return mod.exports;
}
