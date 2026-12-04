"use client";

import { useMemo, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Download,
  Edit3,
  FileSpreadsheet,
  Info,
  Plus,
  Printer,
  QrCode,
  RotateCcw,
  ScanBarcode,
  Settings2,
  Trash2,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { formatIndianNumber, formatINR } from "@/lib/tools/discountProfitEngine";
import {
  BarcodeFormat,
  BarcodeFormErrorKey,
  BarcodeFormErrors,
  BarcodeProductInput,
  checkLabelLegibilityWarning,
  encodeBarcodeToMatrix,
  expandProductsByCopies,
  LABEL_SIZE_PRESETS,
  LabelDesignSettings,
  LabelOrientation,
  LabelSizePreset,
  LabelTextAlign,
  parseProductsCsv,
  resolveLabelDimensionsMm,
  ValidatedBarcodeProduct,
  validateProductForm,
} from "@/lib/tools/barcodeLabelEngine";
import {
  downloadBarcodePng,
  downloadBarcodeSvg,
  downloadLabelSheetPdf,
} from "@/lib/tools/barcodeLabelPdf";
import {
  BARCODE_EXAMPLE_PRESETS,
  BARCODE_STUDIO_FAQS,
  BARCODE_STUDIO_STEPS,
  SAMPLE_CSV_CONTENT,
} from "./barcodeLabelContent";
import { BarcodeLabelPreviewCard } from "./BarcodeLabelPreviewCard";

const INITIAL_PRODUCT_INPUT: BarcodeProductInput = {
  productName: "Notebook",
  barcodeValue: "NOTEBOOK001",
  format: "CODE128",
  sku: "",
  mrp: "80",
  sellingPrice: "",
  allowPriceAboveMrp: false,
  description: "",
  brandName: "",
  batchNumber: "",
  manufacturingDate: "",
  expiryDate: "",
  copies: "1",
};

const INITIAL_DESIGN_SETTINGS: LabelDesignSettings = {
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

const FORMAT_OPTIONS: { id: BarcodeFormat; label: string; desc: string }[] = [
  { id: "CODE128", label: "CODE 128", desc: "Alphanumeric · Default retail/inventory" },
  { id: "EAN13", label: "EAN-13", desc: "13 digits with check digit" },
  { id: "UPC", label: "UPC-A", desc: "12 digits with check digit" },
  { id: "QR", label: "QR Code (2D)", desc: "2D matrix for codes or text" },
];

export function BarcodeLabelClient() {
  const [productForm, setProductForm] = useState<BarcodeProductInput>(INITIAL_PRODUCT_INPUT);
  const [formErrors, setFormErrors] = useState<BarcodeFormErrors>({});
  const [design, setDesign] = useState<LabelDesignSettings>(INITIAL_DESIGN_SETTINGS);
  const [productList, setProductList] = useState<ValidatedBarcodeProduct[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [printScope, setPrintScope] = useState<"single" | "all">("single");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Optional CSV import state
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [csvOpen, setCsvOpen] = useState(false);
  const [csvInput, setCsvInput] = useState("");
  const [csvErrors, setCsvErrors] = useState<string[]>([]);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Live validation for instant preview
  const liveValidation = useMemo(
    () => validateProductForm(productForm, editingId ?? "preview"),
    [productForm, editingId]
  );

  const dimResolution = useMemo(() => resolveLabelDimensionsMm(design), [design]);

  const activePreviewProduct = liveValidation.valid ? liveValidation.product ?? null : null;

  const legibilityWarning = useMemo(() => {
    if (!activePreviewProduct || !dimResolution.valid) return null;
    return checkLabelLegibilityWarning(
      activePreviewProduct,
      design,
      dimResolution.widthMm,
      dimResolution.heightMm
    );
  }, [activePreviewProduct, design, dimResolution]);

  const encodedPreview = useMemo(() => {
    if (!activePreviewProduct) return null;
    try {
      return encodeBarcodeToMatrix(
        activePreviewProduct.barcodeValue,
        activePreviewProduct.format,
        {
          barWidth: design.barcodeBarWidth,
          barHeight: design.barcodeHeightPx,
          showHumanReadable: design.showHumanReadableValue,
        }
      );
    } catch {
      return null;
    }
  }, [activePreviewProduct, design]);

  const expandedPrintList = useMemo(() => {
    if (printScope === "all" && productList.length > 0) {
      return expandProductsByCopies(productList);
    }
    return activePreviewProduct ? [activePreviewProduct] : [];
  }, [printScope, productList, activePreviewProduct]);

  const totalLabelsInList = useMemo(
    () => productList.reduce((sum, p) => sum + p.copies, 0),
    [productList]
  );

  function updateProductField<K extends keyof BarcodeProductInput>(
    field: K,
    value: BarcodeProductInput[K]
  ) {
    setProductForm((prev) => ({ ...prev, [field]: value }));
    setStatusMessage(null);
    setActionError(null);
    const errKey = field as BarcodeFormErrorKey;
    if (formErrors[errKey]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[errKey];
        return next;
      });
    }
  }

  function handleGenerateSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatusMessage(null);
    setActionError(null);
    if (!liveValidation.valid || !liveValidation.product) {
      setFormErrors(liveValidation.errors);
      return;
    }
    setFormErrors({});
    setStatusMessage(
      `Generated ${liveValidation.product.format} barcode for "${liveValidation.product.productName}".`
    );
  }

  function handleAddOrUpdateProduct() {
    setStatusMessage(null);
    setActionError(null);
    if (!liveValidation.valid || !liveValidation.product) {
      setFormErrors(liveValidation.errors);
      return;
    }
    setFormErrors({});

    if (editingId) {
      const updatedItem: ValidatedBarcodeProduct = {
        ...liveValidation.product,
        id: editingId,
      };
      setProductList((prev) => prev.map((p) => (p.id === editingId ? updatedItem : p)));
      setEditingId(null);
      setStatusMessage(`Updated "${updatedItem.productName}" in the label sheet list.`);
    } else {
      const newItem: ValidatedBarcodeProduct = {
        ...liveValidation.product,
        id: `lbl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      };
      setProductList((prev) => [...prev, newItem]);
      setStatusMessage(
        `Added "${newItem.productName}" (${newItem.copies} ${newItem.copies === 1 ? "copy" : "copies"}) to the label sheet list.`
      );
    }
  }

  function handleEditItem(item: ValidatedBarcodeProduct) {
    setEditingId(item.id);
    setProductForm({
      productName: item.productName,
      barcodeValue: item.barcodeValue,
      format: item.format,
      sku: item.sku,
      mrp: item.mrp !== null ? String(item.mrp) : "",
      sellingPrice: item.sellingPrice !== null ? String(item.sellingPrice) : "",
      allowPriceAboveMrp:
        item.mrp !== null && item.sellingPrice !== null && item.sellingPrice > item.mrp,
      description: item.description,
      brandName: item.brandName,
      batchNumber: item.batchNumber,
      manufacturingDate: item.manufacturingDate,
      expiryDate: item.expiryDate,
      copies: String(item.copies),
    });
    setFormErrors({});
    setStatusMessage(`Editing "${item.productName}". Click "Save Product Update" when ready.`);
  }

  function handleRemoveItem(id: string) {
    setProductList((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
  }

  function handleUpdateItemCopies(id: string, rawVal: string) {
    const num = Number(rawVal);
    if (!Number.isFinite(num) || !Number.isInteger(num) || num < 1 || num > 500) {
      return;
    }
    setProductList((prev) => prev.map((p) => (p.id === id ? { ...p, copies: num } : p)));
  }

  function handleApplyPreset(preset: (typeof BARCODE_EXAMPLE_PRESETS)[number]) {
    setEditingId(null);
    setProductForm({
      ...INITIAL_PRODUCT_INPUT,
      productName: preset.productName,
      barcodeValue: preset.barcodeValue,
      format: preset.format,
      sku: preset.sku,
      mrp: preset.mrp,
      sellingPrice: preset.sellingPrice,
      brandName: preset.brandName,
      copies: "1",
    });
    setFormErrors({});
    setStatusMessage(`Loaded example "${preset.productName}" (${preset.format}).`);
  }

  function handleResetAll() {
    setProductForm({
      productName: "",
      barcodeValue: "",
      format: "CODE128",
      sku: "",
      mrp: "",
      sellingPrice: "",
      allowPriceAboveMrp: false,
      description: "",
      brandName: "",
      batchNumber: "",
      manufacturingDate: "",
      expiryDate: "",
      copies: "1",
    });
    setFormErrors({});
    setDesign(INITIAL_DESIGN_SETTINGS);
    setProductList([]);
    setEditingId(null);
    setCsvInput("");
    setCsvErrors([]);
    setStatusMessage("Cleared form, settings, and label list.");
    setActionError(null);
  }

  function handleDownloadSvg() {
    if (!encodedPreview) {
      setActionError("Fix validation errors before downloading the barcode SVG.");
      return;
    }
    setActionError(null);
    downloadBarcodeSvg(encodedPreview.svgMarkup, encodedPreview.value);
    setStatusMessage("Downloaded barcode SVG.");
  }

  async function handleDownloadPng() {
    if (!encodedPreview) {
      setActionError("Fix validation errors before downloading the barcode PNG.");
      return;
    }
    setActionError(null);
    try {
      await downloadBarcodePng(
        encodedPreview.svgMarkup,
        encodedPreview.value,
        encodedPreview.kind === "qr"
      );
      setStatusMessage("Downloaded barcode PNG.");
    } catch {
      setActionError("Could not render PNG image in this browser. Please use Download SVG.");
    }
  }

  function handlePrintSingle() {
    if (!activePreviewProduct || !dimResolution.valid) {
      setActionError("Fix product or label dimension errors before printing.");
      return;
    }
    setActionError(null);
    flushSync(() => {
      setPrintScope("single");
    });
    window.print();
  }

  function handlePrintAll() {
    if (productList.length === 0) {
      setActionError("Add at least one product to the Multi-Product Label List before printing all.");
      return;
    }
    if (!dimResolution.valid) {
      setActionError("Fix label dimension errors before printing.");
      return;
    }
    setActionError(null);
    flushSync(() => {
      setPrintScope("all");
    });
    window.print();
  }

  function handleDownloadSheetPdf() {
    const items = productList.length > 0 ? productList : activePreviewProduct ? [activePreviewProduct] : [];
    if (items.length === 0 || !dimResolution.valid) {
      setActionError("Enter valid product details or add items to the list to download a label PDF.");
      return;
    }
    setActionError(null);
    downloadLabelSheetPdf(items, design);
    setStatusMessage("Downloaded printable PDF label sheet.");
  }

  function handleImportCsv() {
    const parsed = parseProductsCsv(csvInput);
    setCsvErrors(parsed.errors);
    if (parsed.products.length > 0) {
      setProductList((prev) => [...prev, ...parsed.products]);
      setStatusMessage(
        `Imported ${parsed.products.length} valid product${parsed.products.length > 1 ? "s" : ""} from CSV.`
      );
    }
  }

  function handleCsvFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      setCsvInput(text);
      const parsed = parseProductsCsv(text);
      setCsvErrors(parsed.errors);
      if (parsed.products.length > 0) {
        setProductList((prev) => [...prev, ...parsed.products]);
        setStatusMessage(
          `Imported ${parsed.products.length} valid product${parsed.products.length > 1 ? "s" : ""} from ${file.name}.`
        );
      }
    };
    reader.readAsText(file);
  }

  function handleDownloadSampleCsv() {
    const blob = new Blob([SAMPLE_CSV_CONTENT], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "atriowings-sample-labels.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <PageShell>
      {(openDownload) => (
        <>
          {/* Print-only Label Sheet (ONLY labels print, never header/footer/UI) */}
          <div className="hidden print:block bg-white p-[6mm]">
            <div className="flex flex-wrap gap-[3mm] items-start">
              {expandedPrintList.map((item, idx) => (
                <BarcodeLabelPreviewCard
                  key={`${item.id}-${idx}`}
                  product={item}
                  settings={design}
                  widthMm={dimResolution.widthMm}
                  heightMm={dimResolution.heightMm}
                  isPrintMode
                />
              ))}
            </div>
          </div>

          {/* Main Interactive Studio UI (hidden on print) */}
          <div className="print:hidden">
            {/* Hero + Breadcrumb */}
            <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-10">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
                <nav
                  aria-label="Breadcrumb"
                  className="text-[13px] text-[#723351] mb-8 flex flex-wrap items-center gap-2"
                >
                  <Link href="/" className="hover:underline font-medium">
                    Home
                  </Link>
                  <span aria-hidden="true">&rsaquo;</span>
                  <span className="text-[#904C6B] font-medium">Atriowings Tools</span>
                  <span aria-hidden="true">&rsaquo;</span>
                  <span className="font-semibold text-[#371024]">
                    Barcode &amp; Product Label Studio
                  </span>
                </nav>

                <div className="animate-hero-up text-center max-w-[840px] mx-auto space-y-4">
                  <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white/90 border border-[#E9B1C8] px-3.5 py-1 rounded-full shadow-xs">
                    <ScanBarcode className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                    <span>Atriowings Tools &middot; Free Business Utility</span>
                  </span>
                  <h1 className="text-[30px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                    Barcode &amp; Product Label Studio
                  </h1>
                  <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                    Generate CODE 128, EAN-13, UPC-A, and QR Code labels for your store products,
                    customize label sizes and pricing details, preview live, and print single or
                    multi-product sheets.
                  </p>
                </div>
              </div>
            </section>

            {/* Studio Workspace */}
            <section className="w-full bg-white pb-14 md:pb-18">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
                {/* Quick Presets + Feedback Banner */}
                <div className="bg-[#FDF8FA] border border-[#E9B1C8] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#723351] mr-1">
                      Quick Examples:
                    </span>
                    {BARCODE_EXAMPLE_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => handleApplyPreset(preset)}
                        className="px-3 py-1.5 rounded-full text-[12.5px] font-semibold bg-white border border-[#E9B1C8] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] transition-colors cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="inline-flex items-center gap-1.5 self-start md:self-auto px-4 py-2 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] text-[#551F3A] text-[13px] font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset All</span>
                  </button>
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-2.5 text-[13.5px] font-medium text-emerald-900"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {actionError && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-center gap-2.5 text-[13.5px] font-medium text-red-900"
                  >
                    <AlertTriangle className="w-4.5 h-4.5 text-red-700 shrink-0" aria-hidden="true" />
                    <span>{actionError}</span>
                  </div>
                )}

                {/* Left: Forms & Designer | Right: Live Preview & Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column (7 cols): Simple 3-Field Primary Interface + Collapsible Advanced */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(55,16,36,0.06)] space-y-5">
                      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E9B1C8]/60">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center shrink-0">
                            <ScanBarcode className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <div>
                            <h2 className="text-[19px] font-bold text-[#371024]">
                              Quick Barcode Label
                            </h2>
                            <p className="text-[12.5px] text-[#723351]">
                              Default format: CODE 128. Preview updates automatically.
                            </p>
                          </div>
                        </div>
                        {editingId && (
                          <span className="text-[11.5px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
                            Editing Item
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2 space-y-1.5">
                          <label
                            htmlFor="lbl-productName"
                            className="block text-[15px] font-semibold text-[#371024]"
                          >
                            Product Name <span className="text-[#904C6B]">*</span>
                          </label>
                          <input
                            id="lbl-productName"
                            type="text"
                            value={productForm.productName}
                            onChange={(e) => updateProductField("productName", e.target.value)}
                            placeholder="e.g., Organic Rice"
                            aria-invalid={Boolean(formErrors.productName)}
                            className={`w-full px-4 py-3 rounded-xl border text-[15.5px] text-[#371024] outline-none focus:ring-2 ${
                              formErrors.productName
                                ? "border-red-500 focus:border-red-600 focus:ring-red-500/20"
                                : "border-[#CC8BA6] focus:border-[#904C6B] focus:ring-[#904C6B]/20"
                            }`}
                          />
                          {formErrors.productName && (
                            <p role="alert" className="text-[12px] text-red-700 font-medium">
                              {formErrors.productName}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="lbl-barcodeValue"
                            className="block text-[15px] font-semibold text-[#371024]"
                          >
                            Product Code / Barcode Value <span className="text-[#904C6B]">*</span>
                          </label>
                          <input
                            id="lbl-barcodeValue"
                            type="text"
                            value={productForm.barcodeValue}
                            onChange={(e) => updateProductField("barcodeValue", e.target.value)}
                            placeholder={
                              productForm.format === "EAN13"
                                ? "13 digits, e.g., 4006381333931"
                                : productForm.format === "UPC"
                                ? "12 digits, e.g., 036000291452"
                                : "e.g., NOTEBOOK001"
                            }
                            aria-invalid={Boolean(
                              formErrors.barcodeValue || !liveValidation.valid
                            )}
                            className={`w-full px-4 py-3 rounded-xl border font-mono text-[15px] text-[#371024] outline-none focus:ring-2 ${
                              formErrors.barcodeValue ||
                              (productForm.barcodeValue.trim() && liveValidation.errors.barcodeValue)
                                ? "border-red-500 focus:border-red-600 focus:ring-red-500/20"
                                : "border-[#CC8BA6] focus:border-[#904C6B] focus:ring-[#904C6B]/20"
                            }`}
                          />
                          {(formErrors.barcodeValue ||
                            (productForm.barcodeValue.trim() &&
                              liveValidation.errors.barcodeValue)) && (
                            <p role="alert" className="text-[12px] text-red-700 font-medium">
                              {formErrors.barcodeValue || liveValidation.errors.barcodeValue}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="lbl-mrp" className="block text-[15px] font-semibold text-[#371024]">
                            MRP (₹) <span className="text-[12.5px] font-normal text-[#723351]">(Optional)</span>
                          </label>
                          <input
                            id="lbl-mrp"
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="any"
                            value={productForm.mrp}
                            onChange={(e) => updateProductField("mrp", e.target.value)}
                            placeholder="e.g., 120"
                            className="w-full px-4 py-3 rounded-xl border border-[#CC8BA6] text-[15.5px] text-[#371024] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                          />
                          {(formErrors.mrp || liveValidation.errors.mrp) && (
                            <p role="alert" className="text-[12px] text-red-700 font-medium">
                              {formErrors.mrp || liveValidation.errors.mrp}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Collapsible Advanced Label Settings & Bulk Print */}
                    <div className="bg-white border border-[#E9B1C8] rounded-3xl shadow-[0_8px_24px_rgba(55,16,36,0.06)] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setAdvancedOpen((prev) => !prev)}
                        aria-expanded={advancedOpen}
                        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FDF8FA] transition-colors cursor-pointer"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[17px] font-bold text-[#371024]">
                              Advanced Label Settings &amp; Bulk Print
                            </span>
                            <span className="text-[12px] font-semibold text-[#723351] bg-[#F9EEF3] border border-[#E9B1C8] px-2.5 py-0.5 rounded-full">
                              Optional
                            </span>
                          </div>
                          <p className="text-[12.5px] text-[#723351] mt-0.5">
                            EAN-13, UPC-A, QR Code, SKU, selling price, batch/expiry, custom label size, and bulk CSV.
                          </p>
                        </div>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                            advancedOpen
                              ? "bg-[#904C6B] text-white rotate-180"
                              : "bg-[#E9B1C8]/30 text-[#904C6B]"
                          }`}
                        >
                          <ChevronDown className="w-4.5 h-4.5" aria-hidden="true" />
                        </span>
                      </button>

                      {advancedOpen && (
                        <div className="px-6 pb-6 pt-5 border-t border-[#E9B1C8]/70 space-y-6 bg-[#FDF8FA]/35">
                    {/* Product Information + Barcode Settings Form */}
                    <form
                      onSubmit={handleGenerateSubmit}
                      noValidate
                      className="bg-white border border-[#E9B1C8] rounded-2xl p-5 sm:p-6 space-y-5"
                    >
                      {/* Format Picker */}
                      <div className="space-y-2">
                        <span className="block text-[14px] font-semibold text-[#371024]">
                          Barcode / Code Format
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {FORMAT_OPTIONS.map((fmt) => {
                            const selected = productForm.format === fmt.id;
                            return (
                              <button
                                key={fmt.id}
                                type="button"
                                onClick={() => updateProductField("format", fmt.id)}
                                className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                                  selected
                                    ? "bg-[#904C6B] border-[#904C6B] text-white"
                                    : "bg-[#FDF8FA] border-[#E9B1C8] text-[#371024] hover:border-[#904C6B]"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[13.5px] font-bold">{fmt.label}</span>
                                  {fmt.id === "QR" && (
                                    <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                                  )}
                                </div>
                                <div
                                  className={`text-[11.5px] mt-0.5 ${
                                    selected ? "text-[#F9EEF3]" : "text-[#723351]"
                                  }`}
                                >
                                  {fmt.desc}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        <p className="text-[12px] text-[#551F3A]/80 flex items-start gap-1.5 pt-1">
                          <Info className="w-3.5 h-3.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            {productForm.format === "QR"
                              ? "QR Codes are 2D matrix codes suited for text, SKUs, or product links rather than traditional 1D retail checkout scanners."
                              : "Generated barcodes visually encode the value you enter. Generating an EAN-13 or UPC-A image does not register a product with GS1."}
                          </span>
                        </p>
                      </div>

                      {/* Optional Detailed Fields */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 border-t border-[#E9B1C8]/50">
                        <div className="space-y-1.5">
                          <label htmlFor="lbl-sku" className="block text-[13px] font-semibold text-[#371024]">
                            SKU <span className="text-[11.5px] font-normal text-[#723351]">(Optional)</span>
                          </label>
                          <input
                            id="lbl-sku"
                            type="text"
                            value={productForm.sku}
                            onChange={(e) => updateProductField("sku", e.target.value)}
                            placeholder="e.g., RICE001"
                            className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] text-[#371024] outline-none focus:border-[#904C6B]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="lbl-sellingPrice"
                            className="block text-[13px] font-semibold text-[#371024]"
                          >
                            Selling Price (₹){" "}
                            <span className="text-[11.5px] font-normal text-[#723351]">(Optional)</span>
                          </label>
                          <input
                            id="lbl-sellingPrice"
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="any"
                            value={productForm.sellingPrice}
                            onChange={(e) => updateProductField("sellingPrice", e.target.value)}
                            placeholder="e.g., 100"
                            className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] text-[#371024] outline-none focus:border-[#904C6B]"
                          />
                          {(formErrors.sellingPrice || liveValidation.errors.sellingPrice) && (
                            <p role="alert" className="text-[11.5px] text-red-700 font-medium">
                              {formErrors.sellingPrice || liveValidation.errors.sellingPrice}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="lbl-brand" className="block text-[13px] font-semibold text-[#371024]">
                            Brand Name <span className="text-[11.5px] font-normal text-[#723351]">(Optional)</span>
                          </label>
                          <input
                            id="lbl-brand"
                            type="text"
                            value={productForm.brandName}
                            onChange={(e) => updateProductField("brandName", e.target.value)}
                            placeholder="e.g., NatureFresh"
                            className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] text-[#371024] outline-none focus:border-[#904C6B]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="lbl-batch" className="block text-[13px] font-semibold text-[#371024]">
                            Batch Number <span className="text-[11.5px] font-normal text-[#723351]">(Optional)</span>
                          </label>
                          <input
                            id="lbl-batch"
                            type="text"
                            value={productForm.batchNumber}
                            onChange={(e) => updateProductField("batchNumber", e.target.value)}
                            placeholder="e.g., B2026-04"
                            className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] text-[#371024] outline-none focus:border-[#904C6B]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="lbl-copies" className="block text-[13px] font-semibold text-[#371024]">
                            Copies (for list)
                          </label>
                          <input
                            id="lbl-copies"
                            type="number"
                            inputMode="numeric"
                            min="1"
                            max="500"
                            step="1"
                            value={productForm.copies}
                            onChange={(e) => updateProductField("copies", e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] text-[#371024] outline-none focus:border-[#904C6B]"
                          />
                          {(formErrors.copies || liveValidation.errors.copies) && (
                            <p role="alert" className="text-[11.5px] text-red-700 font-medium">
                              {formErrors.copies || liveValidation.errors.copies}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="lbl-mfg" className="block text-[13px] font-semibold text-[#371024]">
                            Mfg. Date <span className="text-[11.5px] font-normal text-[#723351]">(Optional)</span>
                          </label>
                          <input
                            id="lbl-mfg"
                            type="text"
                            value={productForm.manufacturingDate}
                            onChange={(e) => updateProductField("manufacturingDate", e.target.value)}
                            placeholder="e.g., 12/2026"
                            className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] text-[#371024] outline-none focus:border-[#904C6B]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="lbl-exp" className="block text-[13px] font-semibold text-[#371024]">
                            Expiry Date <span className="text-[11.5px] font-normal text-[#723351]">(Optional)</span>
                          </label>
                          <input
                            id="lbl-exp"
                            type="text"
                            value={productForm.expiryDate}
                            onChange={(e) => updateProductField("expiryDate", e.target.value)}
                            placeholder="e.g., 12/2027"
                            className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] text-[#371024] outline-none focus:border-[#904C6B]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="lbl-desc" className="block text-[13px] font-semibold text-[#371024]">
                            Description <span className="text-[11.5px] font-normal text-[#723351]">(Optional)</span>
                          </label>
                          <input
                            id="lbl-desc"
                            type="text"
                            value={productForm.description}
                            onChange={(e) => updateProductField("description", e.target.value)}
                            placeholder="e.g., Net Wt. 1 kg"
                            className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] text-[13.5px] text-[#371024] outline-none focus:border-[#904C6B]"
                          />
                        </div>
                      </div>

                      <label className="inline-flex items-center gap-2 text-[12.5px] text-[#551F3A] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(productForm.allowPriceAboveMrp)}
                          onChange={(e) =>
                            updateProductField("allowPriceAboveMrp", e.target.checked)
                          }
                          className="rounded border-[#CC8BA6] accent-[#904C6B]"
                        />
                        <span>Allow Selling Price higher than MRP</span>
                      </label>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[14px] font-semibold shadow-[0_6px_16px_rgba(114,51,81,0.24)] transition-colors cursor-pointer"
                        >
                          <ScanBarcode className="w-4 h-4" aria-hidden="true" />
                          <span>Generate Barcode</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleAddOrUpdateProduct}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#551F3A] hover:bg-[#371024] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {editingId ? "Save Product Update" : "Add Product to Label Sheet"}
                          </span>
                        </button>
                      </div>
                    </form>

                    {/* Product Label Designer */}
                    <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(55,16,36,0.06)] space-y-5">
                      <div className="flex items-center gap-3 pb-4 border-b border-[#E9B1C8]/60">
                        <span className="w-10 h-10 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center shrink-0">
                          <Settings2 className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h2 className="text-[19px] font-bold text-[#371024]">
                            Product Label Designer
                          </h2>
                          <p className="text-[12.5px] text-[#723351]">
                            Customize label dimensions, orientation, barcode sizing, and visible
                            fields.
                          </p>
                        </div>
                      </div>

                      {/* Size & Orientation */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="design-sizePreset"
                            className="block text-[13.5px] font-semibold text-[#371024]"
                          >
                            Label Size
                          </label>
                          <select
                            id="design-sizePreset"
                            value={design.sizePreset}
                            onChange={(e) =>
                              setDesign((prev) => ({
                                ...prev,
                                sizePreset: e.target.value as LabelSizePreset,
                              }))
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] bg-white text-[14px] text-[#371024] outline-none focus:border-[#904C6B]"
                          >
                            {LABEL_SIZE_PRESETS.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.label}
                              </option>
                            ))}
                            <option value="custom">Custom Size (mm)</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <span className="block text-[13.5px] font-semibold text-[#371024]">
                            Label Orientation
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            {(["landscape", "portrait"] as LabelOrientation[]).map((ori) => (
                              <button
                                key={ori}
                                type="button"
                                onClick={() =>
                                  setDesign((prev) => ({ ...prev, orientation: ori }))
                                }
                                className={`px-3 py-2.5 rounded-xl border text-[13px] font-semibold capitalize transition-colors cursor-pointer ${
                                  design.orientation === ori
                                    ? "bg-[#904C6B] border-[#904C6B] text-white"
                                    : "bg-[#FDF8FA] border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B]"
                                }`}
                              >
                                {ori}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {design.sizePreset === "custom" && (
                        <div className="grid grid-cols-2 gap-4 bg-[#FDF8FA] border border-[#E9B1C8] rounded-2xl p-4">
                          <div className="space-y-1">
                            <label
                              htmlFor="design-customW"
                              className="block text-[12.5px] font-semibold text-[#371024]"
                            >
                              Width (mm)
                            </label>
                            <input
                              id="design-customW"
                              type="number"
                              min="20"
                              max="210"
                              step="1"
                              value={design.customWidthMm}
                              onChange={(e) =>
                                setDesign((prev) => ({ ...prev, customWidthMm: e.target.value }))
                              }
                              className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] bg-white text-[13.5px] text-[#371024]"
                            />
                            {dimResolution.widthError && (
                              <p className="text-[11.5px] text-red-700 font-medium">
                                {dimResolution.widthError}
                              </p>
                            )}
                          </div>
                          <div className="space-y-1">
                            <label
                              htmlFor="design-customH"
                              className="block text-[12.5px] font-semibold text-[#371024]"
                            >
                              Height (mm)
                            </label>
                            <input
                              id="design-customH"
                              type="number"
                              min="15"
                              max="297"
                              step="1"
                              value={design.customHeightMm}
                              onChange={(e) =>
                                setDesign((prev) => ({ ...prev, customHeightMm: e.target.value }))
                              }
                              className="w-full px-3 py-2 rounded-xl border border-[#CC8BA6] bg-white text-[13.5px] text-[#371024]"
                            />
                            {dimResolution.heightError && (
                              <p className="text-[11.5px] text-red-700 font-medium">
                                {dimResolution.heightError}
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Barcode Width, Height & Alignment */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="design-barWidth"
                            className="block text-[13px] font-semibold text-[#371024]"
                          >
                            Barcode Width ({design.barcodeBarWidth}x)
                          </label>
                          <input
                            id="design-barWidth"
                            type="range"
                            min="1"
                            max="3"
                            step="0.5"
                            value={design.barcodeBarWidth}
                            onChange={(e) =>
                              setDesign((prev) => ({
                                ...prev,
                                barcodeBarWidth: Number(e.target.value),
                              }))
                            }
                            className="w-full accent-[#904C6B]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="design-barHeight"
                            className="block text-[13px] font-semibold text-[#371024]"
                          >
                            Barcode Height ({design.barcodeHeightPx}px)
                          </label>
                          <input
                            id="design-barHeight"
                            type="range"
                            min="24"
                            max="72"
                            step="4"
                            value={design.barcodeHeightPx}
                            onChange={(e) =>
                              setDesign((prev) => ({
                                ...prev,
                                barcodeHeightPx: Number(e.target.value),
                              }))
                            }
                            className="w-full accent-[#904C6B]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <span className="block text-[13px] font-semibold text-[#371024]">
                            Text Alignment
                          </span>
                          <div className="grid grid-cols-3 gap-1">
                            {(["left", "center", "right"] as LabelTextAlign[]).map((align) => (
                              <button
                                key={align}
                                type="button"
                                onClick={() =>
                                  setDesign((prev) => ({ ...prev, textAlign: align }))
                                }
                                className={`py-2 rounded-lg border text-[12px] font-semibold capitalize cursor-pointer ${
                                  design.textAlign === align
                                    ? "bg-[#551F3A] border-[#551F3A] text-white"
                                    : "bg-[#FDF8FA] border-[#CC8BA6] text-[#551F3A]"
                                }`}
                              >
                                {align}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Visibility Toggles */}
                      <div className="space-y-2 pt-2 border-t border-[#E9B1C8]/50">
                        <span className="block text-[13px] font-semibold text-[#371024]">
                          Show / Hide Label Elements
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-[13px] text-[#371024]">
                          {(
                            [
                              ["showProductName", "Product Name"],
                              ["showProductCode", "Product Code"],
                              ["showMrp", "MRP (₹)"],
                              ["showSellingPrice", "Selling Price"],
                              ["showSku", "SKU"],
                              ["showBrand", "Brand Name"],
                              ["showHumanReadableValue", "Barcode Digits"],
                            ] as const
                          ).map(([key, label]) => (
                            <label key={key} className="inline-flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={design[key]}
                                onChange={(e) =>
                                  setDesign((prev) => ({ ...prev, [key]: e.target.checked }))
                                }
                                className="rounded border-[#CC8BA6] accent-[#904C6B]"
                              />
                              <span>{label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  )}
                  </div>
                  </div>

                  {/* Right Column (5 cols): Live Label Preview + Downloads & Print */}
                  <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
                    <div className="bg-[#FDF8FA] border border-[#E9B1C8] rounded-3xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(55,16,36,0.06)] space-y-5">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E9B1C8]/70">
                        <div>
                          <h2 className="text-[19px] font-bold text-[#371024]">
                            Live Label Preview
                          </h2>
                          <p className="text-[12.5px] text-[#723351]">
                            Actual size: {dimResolution.widthMm} &times; {dimResolution.heightMm} mm (
                            {design.orientation})
                          </p>
                        </div>
                        {activePreviewProduct && (
                          <span className="text-[11.5px] font-bold px-2.5 py-1 rounded-full bg-[#E9B1C8]/45 text-[#723351]">
                            {activePreviewProduct.format}
                          </span>
                        )}
                      </div>

                      {legibilityWarning && (
                        <div
                          role="status"
                          className="rounded-xl bg-amber-50 border border-amber-200 p-3 flex items-start gap-2.5 text-[12px] text-amber-950"
                        >
                          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{legibilityWarning}</span>
                        </div>
                      )}

                      {/* Label Stage */}
                      <div className="rounded-2xl bg-white border border-dashed border-[#CC8BA6] p-5 min-h-[210px] flex items-center justify-center overflow-x-auto">
                        {activePreviewProduct && dimResolution.valid ? (
                          <BarcodeLabelPreviewCard
                            product={activePreviewProduct}
                            settings={design}
                            widthMm={dimResolution.widthMm}
                            heightMm={dimResolution.heightMm}
                          />
                        ) : (
                          <div className="text-center text-[13.5px] text-[#723351] max-w-[280px] space-y-1">
                            <p className="font-bold text-[#371024]">Preview Unavailable</p>
                            <p>
                              Enter a valid Product Name, Barcode Value, and label dimensions to
                              render your label.
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Download & Print Buttons */}
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={handleDownloadPng}
                            disabled={!encodedPreview}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] disabled:opacity-50 text-white text-[13px] font-semibold transition-colors cursor-pointer"
                          >
                            <Download className="w-4 h-4" aria-hidden="true" />
                            <span>Download PNG</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleDownloadSvg}
                            disabled={!encodedPreview}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] disabled:opacity-50 text-[#551F3A] text-[13px] font-semibold transition-colors cursor-pointer"
                          >
                            <Download className="w-4 h-4" aria-hidden="true" />
                            <span>Download SVG</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={handlePrintSingle}
                            disabled={!activePreviewProduct || !dimResolution.valid}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] disabled:opacity-50 text-[#371024] text-[13px] font-semibold transition-colors cursor-pointer"
                          >
                            <Printer className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
                            <span>Print Label</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleDownloadSheetPdf}
                            disabled={
                              (!activePreviewProduct && productList.length === 0) ||
                              !dimResolution.valid
                            }
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#551F3A] hover:bg-[#371024] disabled:opacity-50 text-white text-[13px] font-semibold transition-colors cursor-pointer"
                          >
                            <Download className="w-4 h-4" aria-hidden="true" />
                            <span>Download Label PDF</span>
                          </button>
                        </div>

                        <p className="text-[11.5px] text-[#551F3A]/80 leading-snug">
                          Print tip: Select <strong>100% / Actual Size</strong> in your browser
                          print dialog. Final physical dimensions depend on browser scaling and
                          printer driver calibration.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Multi-Product Label List + CSV Import (shown when Advanced is open or items added) */}
                {(advancedOpen || productList.length > 0) && (
                <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(55,16,36,0.06)] space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E9B1C8]/60">
                    <div>
                      <h2 className="text-[20px] font-extrabold text-[#371024]">
                        Multi-Product Label Sheet ({productList.length} product
                        {productList.length === 1 ? "" : "s"} &middot;{" "}
                        {formatIndianNumber(totalLabelsInList)} total label
                        {totalLabelsInList === 1 ? "" : "s"})
                      </h2>
                      <p className="text-[13px] text-[#723351]">
                        Queue multiple products with custom copy counts to print or export a sheet
                        together.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setCsvOpen((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#CC8BA6] bg-[#FDF8FA] hover:bg-[#F9EEF3] text-[#551F3A] text-[13px] font-semibold transition-colors cursor-pointer"
                      >
                        <FileSpreadsheet className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
                        <span>{csvOpen ? "Hide CSV Import" : "Import CSV"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handlePrintAll}
                        disabled={productList.length === 0}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] disabled:opacity-50 text-white text-[13.5px] font-semibold shadow-xs transition-colors cursor-pointer"
                      >
                        <Printer className="w-4 h-4" aria-hidden="true" />
                        <span>Print All Labels</span>
                      </button>
                    </div>
                  </div>

                  {/* Optional CSV Import Panel */}
                  {csvOpen && (
                    <div className="rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-[15px] font-bold text-[#371024]">
                            Optional Bulk CSV Import
                          </h3>
                          <p className="text-[12.5px] text-[#723351]">
                            Columns: <code>productName,barcodeValue,format,sku,mrp,sellingPrice,brandName,copies</code>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleDownloadSampleCsv}
                          className="text-[12.5px] font-semibold text-[#904C6B] hover:underline cursor-pointer"
                        >
                          Download Sample CSV
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <input
                          type="file"
                          accept=".csv,text/csv"
                          onChange={handleCsvFileUpload}
                          aria-label="Upload CSV file"
                          className="text-[13px] text-[#551F3A] file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border file:border-[#CC8BA6] file:bg-white file:text-[#371024] file:font-semibold file:cursor-pointer"
                        />
                      </div>

                      <textarea
                        rows={4}
                        value={csvInput}
                        onChange={(e) => setCsvInput(e.target.value)}
                        placeholder={SAMPLE_CSV_CONTENT}
                        aria-label="Paste CSV rows"
                        className="w-full rounded-xl border border-[#CC8BA6] bg-white p-3 font-mono text-[12.5px] text-[#371024] outline-none focus:border-[#904C6B]"
                      />

                      {csvErrors.length > 0 && (
                        <div
                          role="alert"
                          className="rounded-xl bg-red-50 border border-red-200 p-3 space-y-1 text-[12.5px] text-red-900"
                        >
                          {csvErrors.map((err) => (
                            <p key={err}>{err}</p>
                          ))}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={handleImportCsv}
                        className="px-4 py-2 rounded-xl bg-[#551F3A] hover:bg-[#371024] text-white text-[13px] font-semibold cursor-pointer"
                      >
                        Validate &amp; Import Rows
                      </button>
                    </div>
                  )}

                  {productList.length > 0 ? (
                    <div className="space-y-6">
                      <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8]">
                        <table className="w-full text-left border-collapse text-[13.5px]">
                          <thead>
                            <tr className="bg-[#371024] text-white font-bold">
                              <th className="p-3.5">Product</th>
                              <th className="p-3.5">Format &amp; Code</th>
                              <th className="p-3.5">Pricing</th>
                              <th className="p-3.5">Copies</th>
                              <th className="p-3.5 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E9B1C8]/60">
                            {productList.map((item) => (
                              <tr key={item.id} className="hover:bg-[#FDF8FA]">
                                <td className="p-3.5">
                                  <div className="font-bold text-[#371024]">{item.productName}</div>
                                  {item.sku && (
                                    <div className="text-[12px] text-[#723351]">SKU: {item.sku}</div>
                                  )}
                                </td>
                                <td className="p-3.5">
                                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-[#F9EEF3] text-[#723351] mr-2">
                                    {item.format}
                                  </span>
                                  <span className="font-mono text-[#371024]">
                                    {item.barcodeValue}
                                  </span>
                                </td>
                                <td className="p-3.5 text-[#551F3A]">
                                  {item.mrp !== null && <span>MRP {formatINR(item.mrp)} </span>}
                                  {item.sellingPrice !== null && (
                                    <strong className="text-[#371024]">
                                      · Sale {formatINR(item.sellingPrice)}
                                    </strong>
                                  )}
                                  {item.mrp === null && item.sellingPrice === null && "—"}
                                </td>
                                <td className="p-3.5">
                                  <input
                                    type="number"
                                    min="1"
                                    max="500"
                                    value={item.copies}
                                    aria-label={`Copies for ${item.productName}`}
                                    onChange={(e) =>
                                      handleUpdateItemCopies(item.id, e.target.value)
                                    }
                                    className="w-20 px-2.5 py-1.5 rounded-lg border border-[#CC8BA6] text-center font-semibold text-[#371024]"
                                  />
                                </td>
                                <td className="p-3.5 text-right space-x-2 whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() => handleEditItem(item)}
                                    aria-label={`Edit ${item.productName}`}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#CC8BA6] text-[#551F3A] hover:bg-[#F9EEF3] text-[12px] font-semibold cursor-pointer"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Edit</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveItem(item.id)}
                                    aria-label={`Remove ${item.productName}`}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-[12px] font-semibold cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Remove</span>
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Multi-label Sheet Preview */}
                      <div className="space-y-3">
                        <div className="text-[13.5px] font-bold text-[#371024]">
                          Printable Sheet Preview (
                          {formatIndianNumber(Math.min(24, totalLabelsInList))} of{" "}
                          {formatIndianNumber(totalLabelsInList)} labels shown)
                        </div>
                        <div className="rounded-2xl bg-[#FDF8FA] border border-dashed border-[#CC8BA6] p-4 flex flex-wrap gap-3 overflow-x-auto">
                          {expandProductsByCopies(productList)
                            .slice(0, 24)
                            .map((item, idx) => (
                              <BarcodeLabelPreviewCard
                                key={`${item.id}-sheet-${idx}`}
                                product={item}
                                settings={design}
                                widthMm={dimResolution.widthMm}
                                heightMm={dimResolution.heightMm}
                              />
                            ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-6 text-center text-[14px] text-[#723351]">
                      No products added to the multi-label sheet yet. Fill a product above and
                      click <strong>Add Product to Label Sheet</strong> (or use{" "}
                      <strong>Import CSV</strong>).
                    </div>
                  )}
                </div>
                )}
              </div>
            </section>

            {/* How to Use This Tool */}
            <section className="w-full bg-[#FDF8FA] py-14 md:py-18 border-t border-[#E9B1C8]">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
                <div className="text-center max-w-[740px] mx-auto mb-10 space-y-3">
                  <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                    Simple 4-Step Guide
                  </span>
                  <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                    How to Use Barcode &amp; Product Label Studio
                  </h2>
                  <p className="text-[15px] text-[#551F3A]/85">
                    Create clean shelf tags, apparel price stickers, and scannable warehouse labels
                    directly from your browser.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {BARCODE_STUDIO_STEPS.map((step) => (
                    <div
                      key={step.num}
                      className="bg-white border border-[#E9B1C8] rounded-2xl p-6 shadow-[0_2px_12px_rgba(55,16,36,0.04)] flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[12px] font-bold text-[#723351] bg-[#E9B1C8]/35 px-2.5 py-1 rounded-md">
                            {step.num}
                          </span>
                          <span className="text-[11px] font-semibold text-[#904C6B] tracking-wide uppercase">
                            {step.phase}
                          </span>
                        </div>
                        <h3 className="text-[17px] font-bold text-[#371024] mb-2">{step.title}</h3>
                        <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Frequently Asked Questions */}
            <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-18 border-t border-[#E9B1C8]">
              <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-10">
                <div className="text-center mb-10 space-y-3">
                  <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                    Common Questions
                  </span>
                  <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-[15px] text-[#551F3A]/85">
                    Helpful answers on barcode formats, check-digit validation, label sizes, and
                    printing.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {BARCODE_STUDIO_FAQS.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    const num = String(idx + 1).padStart(2, "0");
                    return (
                      <div
                        key={faq.q}
                        className={`group bg-white border rounded-2xl overflow-hidden transition-colors ${
                          isOpen
                            ? "border-[#904C6B] shadow-[0_10px_24px_-8px_rgba(144,76,107,0.16)]"
                            : "border-[#E9B1C8] shadow-[0_2px_10px_rgba(55,16,36,0.03)] hover:border-[#904C6B]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FDF8FA] transition-colors"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`text-[12px] font-bold px-2.5 py-1 rounded-lg shrink-0 ${
                                isOpen
                                  ? "bg-[#904C6B] text-white"
                                  : "bg-[#E9B1C8]/35 text-[#723351]"
                              }`}
                            >
                              {num}
                            </span>
                            <h3
                              className={`text-[15.5px] font-semibold ${
                                isOpen ? "text-[#723351]" : "text-[#371024]"
                              }`}
                            >
                              {faq.q}
                            </h3>
                          </div>
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                              isOpen
                                ? "bg-[#904C6B] text-white rotate-180"
                                : "bg-[#E9B1C8]/25 text-[#904C6B]"
                            }`}
                          >
                            <ChevronDown className="w-4.5 h-4.5" aria-hidden="true" />
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 pt-3 ml-0 sm:ml-[50px] text-[14px] text-[#551F3A]/85 leading-relaxed border-t border-[#E9B1C8]/40">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Existing Billing Software CTA */}
            <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8]">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
                <div className="bg-[#371024] text-white rounded-3xl p-7 sm:p-10 shadow-[0_12px_30px_rgba(55,16,36,0.18)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                  <div className="space-y-3 max-w-[680px]">
                    <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#371024] bg-[#E9B1C8] px-3 py-1 rounded-full">
                      Atriowings Billing Software
                    </span>
                    <h2 className="text-[24px] sm:text-[30px] font-extrabold leading-tight">
                      Print Barcodes &amp; Scan Directly at Your POS Counter
                    </h2>
                    <p className="text-[14.5px] sm:text-[15.5px] text-[#E9B1C8]/90 leading-relaxed">
                      Manage product catalogues, size &amp; colour variants, bulk thermal barcode
                      label printing, and barcode scanner checkout from one place with Atriowings Billing Software.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-[#E9B1C8]">
                      <Link
                        href="/solutions/pos"
                        className="hover:text-white underline underline-offset-4"
                      >
                        POS &amp; Barcode Billing
                      </Link>
                      <Link
                        href="/tools/mrp-discount-calculator"
                        className="hover:text-white underline underline-offset-4"
                      >
                        MRP &amp; Discount Calculator
                      </Link>
                      <Link
                        href="/tools/smart-reorder-planner"
                        className="hover:text-white underline underline-offset-4"
                      >
                        Smart Reorder Planner
                      </Link>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Link
                      href="/#overview"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#AE6987] text-white text-[14.5px] font-semibold shadow-[0_6px_18px_rgba(144,76,107,0.35)] transition-colors whitespace-nowrap"
                    >
                      <span>Explore Our Billing Software</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openDownload()}
                      className="px-5 py-3.5 rounded-xl border border-[#E9B1C8]/60 text-[#E9B1C8] hover:bg-white/10 hover:text-white text-[14px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Request Demo
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </PageShell>
  );
}
