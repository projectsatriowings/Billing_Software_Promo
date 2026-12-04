"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Info,
  Package,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import {
  buildSmartReorderCopyText,
  calculateSmartReorder,
  formatDays,
  formatUnits,
  getStockStatusMeta,
  ReorderFormErrors,
  SalesInputMode,
  SmartReorderFormValues,
  validateSmartReorderForm,
} from "@/lib/tools/smartReorderEngine";
import {
  REORDER_FAQS,
  REORDER_STEPS,
} from "./smartReorderContent";
import { SmartReorderResults } from "./SmartReorderResults";

const emptySubscribe = () => () => {};

const INITIAL_FORM: SmartReorderFormValues = {
  productName: "",
  currentStock: "",
  minimumStockLevel: "",
  leadTimeDays: "",
  salesInputMode: "direct",
  averageDailySales: "",
  totalUnitsSold: "",
  salesPeriodDays: "30",
  safetyStock: "",
  desiredCoverageDays: "14",
  purchasePrice: "",
  minimumOrderQuantity: "",
  packSize: "",
};

const SAMPLE_FORM: SmartReorderFormValues = {
  productName: "Cotton T-Shirt (Size M)",
  currentStock: "40",
  minimumStockLevel: "",
  leadTimeDays: "7",
  salesInputMode: "direct",
  averageDailySales: "5",
  totalUnitsSold: "",
  salesPeriodDays: "30",
  safetyStock: "",
  desiredCoverageDays: "14",
  purchasePrice: "100",
  minimumOrderQuantity: "",
  packSize: "",
};

function formatCalculationDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

interface NumberInputFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helpText: string;
  error?: string;
  optional?: boolean;
  requiredMark?: boolean;
  prefix?: string;
  suffix?: string;
  step?: string;
  min?: string;
}

function NumberInputField({
  id,
  label,
  value,
  onChange,
  placeholder = "0",
  helpText,
  error,
  optional = false,
  requiredMark = false,
  prefix,
  suffix,
  step = "any",
  min = "0",
}: NumberInputFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[14px] font-semibold text-[#371024]">
        {label}{" "}
        {requiredMark && <span className="text-[#904C6B]">*</span>}
        {optional && (
          <span className="text-[12.5px] font-normal text-[#723351]">(Optional)</span>
        )}
      </label>
      <div
        className={`flex items-center border rounded-xl overflow-hidden bg-white focus-within:ring-2 ${
          error
            ? "border-red-500 focus-within:border-red-600 focus-within:ring-red-500/20"
            : "border-[#CC8BA6] focus-within:border-[#904C6B] focus-within:ring-[#904C6B]/20"
        }`}
      >
        {prefix && (
          <span className="px-3.5 py-2.5 bg-[#E9B1C8]/20 text-[#551F3A] text-[14px] font-semibold border-r border-[#E9B1C8]">
            {prefix}
          </span>
        )}
        <input
          id={id}
          name={id}
          type="number"
          inputMode={step === "1" ? "numeric" : "decimal"}
          min={min}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : `${id}-help`}
          className="w-full px-3.5 py-2.5 text-[14.5px] outline-none text-[#371024] placeholder:text-[#AE6987]"
        />
        {suffix && (
          <span className="px-3.5 py-2.5 bg-[#E9B1C8]/20 text-[#551F3A] text-[13px] font-semibold border-l border-[#E9B1C8] shrink-0">
            {suffix}
          </span>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[12.5px] text-red-700 font-medium">
          {error}
        </p>
      ) : (
        <p id={`${id}-help`} className="text-[12px] text-[#723351]/90 leading-snug">
          {helpText}
        </p>
      )}
    </div>
  );
}

export function SmartReorderClient() {
  const [form, setForm] = useState<SmartReorderFormValues>(INITIAL_FORM);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const clientDateLabel = useSyncExternalStore(
    emptySubscribe,
    () => formatCalculationDate(new Date()),
    () => ""
  );

  const hasCoreInputs =
    form.currentStock.trim() !== "" &&
    form.leadTimeDays.trim() !== "" &&
    (form.salesInputMode === "direct"
      ? form.averageDailySales.trim() !== ""
      : form.totalUnitsSold.trim() !== "");

  const livePlan = useMemo(() => {
    const validation = validateSmartReorderForm(form);
    if (!hasCoreInputs) {
      const partialErrors: ReorderFormErrors = {};
      if (form.currentStock.trim() !== "" && validation.errors.currentStock) {
        partialErrors.currentStock = validation.errors.currentStock;
      }
      if (form.leadTimeDays.trim() !== "" && validation.errors.leadTimeDays) {
        partialErrors.leadTimeDays = validation.errors.leadTimeDays;
      }
      if (form.averageDailySales.trim() !== "" && validation.errors.averageDailySales) {
        partialErrors.averageDailySales = validation.errors.averageDailySales;
      }
      if (form.totalUnitsSold.trim() !== "" && validation.errors.totalUnitsSold) {
        partialErrors.totalUnitsSold = validation.errors.totalUnitsSold;
      }
      if (form.safetyStock.trim() !== "" && validation.errors.safetyStock) {
        partialErrors.safetyStock = validation.errors.safetyStock;
      }
      if (form.desiredCoverageDays.trim() !== "" && validation.errors.desiredCoverageDays) {
        partialErrors.desiredCoverageDays = validation.errors.desiredCoverageDays;
      }
      if (form.purchasePrice.trim() !== "" && validation.errors.purchasePrice) {
        partialErrors.purchasePrice = validation.errors.purchasePrice;
      }
      if (form.minimumOrderQuantity.trim() !== "" && validation.errors.minimumOrderQuantity) {
        partialErrors.minimumOrderQuantity = validation.errors.minimumOrderQuantity;
      }
      if (form.packSize.trim() !== "" && validation.errors.packSize) {
        partialErrors.packSize = validation.errors.packSize;
      }
      return { errors: partialErrors, result: null };
    }

    if (!validation.valid || !validation.parsed) {
      return { errors: validation.errors, result: null };
    }

    return {
      errors: {} as ReorderFormErrors,
      result: calculateSmartReorder(validation.parsed),
    };
  }, [form, hasCoreInputs]);

  const errors = livePlan.errors;
  const result = livePlan.result;

  function updateField<K extends keyof SmartReorderFormValues>(
    field: K,
    value: SmartReorderFormValues[K]
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleModeChange(mode: SalesInputMode) {
    setForm((prev) => ({ ...prev, salesInputMode: mode }));
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setCopied(false);
  }

  function handleLoadSample() {
    setForm(SAMPLE_FORM);
    setCopied(false);
  }

  async function handleCopy() {
    if (!result) return;
    const text = buildSmartReorderCopyText(result, clientDateLabel || formatCalculationDate(new Date()));
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure silently
    }
  }

  return (
    <PageShell>
      {(openDownload) => (
        <>
          {/* Print-only Brand Header */}
          <div className="hidden print:block max-w-[1200px] mx-auto px-6 pt-6 pb-4 border-b border-[#E9B1C8]">
            <div className="text-[12px] font-bold uppercase tracking-wider text-[#904C6B]">
              Atriowings Tools &middot; Atriowings Billing Software
            </div>
            <div className="text-[22px] font-extrabold text-[#371024]">
              Smart Reorder Planner Report
            </div>
          </div>

          {/* Hero + Breadcrumb + Calculator */}
          <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-18 print:hidden">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              {/* Breadcrumb */}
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
                <span className="font-semibold text-[#371024]">Smart Reorder Planner</span>
              </nav>

              {/* Title & Intro */}
              <div className="text-center max-w-[820px] mx-auto space-y-4 mb-10">
                <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  <Calculator className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                  <span>Atriowings Tools &middot; Free Business Utility</span>
                </span>
                <h1 className="text-[30px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                  Smart Reorder Planner
                </h1>
                <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                  Know when to reorder, how many units to buy, how many days your current stock
                  will last, and your estimated purchase cost—without complex spreadsheets.
                </p>
              </div>

              {/* Calculator Form (Primary 3 Inputs) */}
              <div className="max-w-[980px] mx-auto space-y-6">
                <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_10px_28px_-8px_rgba(55,16,36,0.08)] space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9B1C8]/60">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center shrink-0">
                        <Package className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="text-[20px] font-bold text-[#371024]">
                          Quick Reorder Check
                        </h2>
                        <p className="text-[13px] text-[#723351]">
                          Enter stock, daily sales, and delivery time. Results update automatically.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {result && (
                        <button
                          type="button"
                          onClick={() =>
                            document
                              .querySelector("[data-tool-results]")
                              ?.scrollIntoView({ behavior: "smooth", block: "start" })
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
                        >
                          <span>View Result &darr;</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleLoadSample}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F9EEF3] hover:bg-[#E9B1C8]/45 border border-[#E9B1C8] text-[#723351] text-[12.5px] font-semibold transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                        <span>Example</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] text-[12.5px] font-semibold transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <NumberInputField
                      id="currentStock"
                      label="Current Stock"
                      value={form.currentStock}
                      onChange={(v) => updateField("currentStock", v)}
                      placeholder="e.g., 40"
                      suffix="units"
                      requiredMark
                      helpText="Sellable units currently in your store."
                      error={errors.currentStock}
                    />

                    <NumberInputField
                      id="averageDailySales"
                      label="Average Daily Sales"
                      value={form.averageDailySales}
                      onChange={(v) => updateField("averageDailySales", v)}
                      placeholder="e.g., 5"
                      suffix="units/day"
                      requiredMark
                      helpText="Units sold per day (enter 0 if no sales)."
                      error={errors.averageDailySales}
                    />

                    <NumberInputField
                      id="leadTimeDays"
                      label="Supplier Delivery Time"
                      value={form.leadTimeDays}
                      onChange={(v) => updateField("leadTimeDays", v)}
                      placeholder="e.g., 7"
                      suffix="days"
                      requiredMark
                      helpText="Days from placing order until stock arrives."
                      error={errors.leadTimeDays}
                    />
                  </div>

                  {/* Transparent Default Assumptions */}
                  <div className="rounded-2xl bg-[#F9EEF3]/75 border border-[#E9B1C8] px-4 py-2.5 flex items-start gap-2 text-[12.5px] text-[#551F3A]">
                    <Info className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Default assumptions: <strong>Safety Stock = {form.safetyStock.trim() || "0"} units</strong>{" "}
                      &middot; <strong>Desired Stock Coverage = {form.desiredCoverageDays.trim() || "14"} days</strong>{" "}
                      (adjustable in Advanced Settings below).
                    </span>
                  </div>
                </div>

                {/* Live Instant Reorder Summary */}
                {result && (
                  <div
                    data-tool-results
                    className="scroll-mt-24 bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_10px_28px_-8px_rgba(55,16,36,0.08)] space-y-5"
                    aria-live="polite"
                  >
                    {(() => {
                      const statusDetails = getStockStatusMeta(result.status);
                      const isUrgent = result.status === "reorder-now";
                      const isSoon = result.status === "reorder-soon";
                      const isNoSales = result.status === "no-sales-data";
                      return (
                        <>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9B1C8]/60">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h2 className="text-[20px] font-extrabold text-[#371024]">
                                Reorder Recommendation
                              </h2>
                              <span
                                className={`inline-flex items-center gap-1.5 text-[12px] font-bold px-3 py-1 rounded-full border ${
                                  isUrgent
                                    ? "bg-red-50 text-red-800 border-red-200"
                                    : isSoon
                                    ? "bg-amber-50 text-amber-900 border-amber-200"
                                    : isNoSales
                                    ? "bg-slate-100 text-slate-700 border-slate-300"
                                    : "bg-emerald-50 text-emerald-800 border-emerald-200"
                                }`}
                              >
                                {isUrgent || isSoon ? (
                                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                                ) : isNoSales ? (
                                  <Info className="w-3.5 h-3.5" aria-hidden="true" />
                                ) : (
                                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                                <span>{statusDetails.label}</span>
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[13px] font-semibold transition-colors cursor-pointer"
                              >
                                {copied ? (
                                  <>
                                    <Check className="w-4 h-4" aria-hidden="true" />
                                    <span>Copied!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-4 h-4" aria-hidden="true" />
                                    <span>Copy Summary</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] text-[13px] font-semibold transition-colors cursor-pointer"
                              >
                                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                                <span>Reset</span>
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="rounded-2xl border border-[#904C6B] bg-[#371024] text-white p-4">
                              <div className="text-[12.5px] font-semibold text-[#E9B1C8]">
                                Recommended Order Quantity
                              </div>
                              <div className="text-[26px] font-extrabold tabular-nums mt-0.5">
                                {isNoSales
                                  ? "0 units"
                                  : `${formatUnits(result.finalRecommendedQuantity)} units`}
                              </div>
                              <div className="text-[12px] text-[#E9B1C8]/90 mt-0.5">
                                {isNoSales
                                  ? "No reorder recommended without sales"
                                  : `To cover ${result.desiredCoverageDays} days`}
                              </div>
                            </div>

                            <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4">
                              <div className="text-[12.5px] font-semibold text-[#723351]">
                                Days of Stock Remaining
                              </div>
                              <div className="text-[22px] font-extrabold text-[#371024] tabular-nums mt-0.5">
                                {result.daysOfStockRemaining === null
                                  ? "No Sales Data"
                                  : `${formatDays(result.daysOfStockRemaining)} days`}
                              </div>
                              <div className="text-[12px] text-[#723351]/85">
                                At {formatUnits(result.averageDailySales)} units/day
                              </div>
                            </div>

                            <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4">
                              <div className="text-[12.5px] font-semibold text-[#723351]">
                                Reorder Point
                              </div>
                              <div className="text-[22px] font-extrabold text-[#371024] tabular-nums mt-0.5">
                                {formatUnits(result.reorderPoint)} units
                              </div>
                              <div className="text-[12px] text-[#723351]/85">
                                Lead time ({result.leadTimeDays}d) + safety ({result.safetyStock})
                              </div>
                            </div>
                          </div>

                          <p className="text-[13px] text-[#551F3A]/90">{statusDetails.summary}</p>
                        </>
                      );
                    })()}
                  </div>
                )}

                {/* Collapsible Advanced Settings (Collapsed Initially) */}
                <div className="bg-white border border-[#E9B1C8] rounded-3xl shadow-[0_10px_28px_-8px_rgba(55,16,36,0.06)] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setAdvancedOpen((prev) => !prev)}
                    aria-expanded={advancedOpen}
                    className="w-full px-6 sm:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FDF8FA] transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[18px] font-bold text-[#371024]">
                          Advanced Reorder Settings &amp; Cost Estimate
                        </span>
                        <span className="text-[12px] font-semibold text-[#723351] bg-[#F9EEF3] border border-[#E9B1C8] px-2.5 py-0.5 rounded-full">
                          Optional
                        </span>
                      </div>
                      <p className="text-[13px] text-[#723351] mt-0.5">
                        Configure safety stock, coverage days, purchase price, MOQ, pack size, or
                        download PDF.
                      </p>
                    </div>
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        advancedOpen
                          ? "bg-[#904C6B] text-white rotate-180"
                          : "bg-[#E9B1C8]/30 text-[#904C6B]"
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </button>

                  {advancedOpen && (
                    <div className="px-6 sm:px-8 pb-8 pt-6 border-t border-[#E9B1C8]/70 space-y-6 bg-[#FDF8FA]/40">
                      <div className="bg-white border border-[#E9B1C8] rounded-2xl p-5 sm:p-6 space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="md:col-span-2 space-y-1.5">
                            <label
                              htmlFor="productName"
                              className="block text-[14px] font-semibold text-[#371024]"
                            >
                              Product Name{" "}
                              <span className="text-[12.5px] font-normal text-[#723351]">
                                (Optional)
                              </span>
                            </label>
                            <input
                              id="productName"
                              name="productName"
                              type="text"
                              value={form.productName}
                              onChange={(e) => updateField("productName", e.target.value)}
                              placeholder="e.g., Cotton T-Shirt (Size M)"
                              className="w-full px-4 py-2.5 rounded-xl border border-[#CC8BA6] text-[14.5px] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                            />
                          </div>

                          <NumberInputField
                            id="safetyStock"
                            label="Safety Stock"
                            value={form.safetyStock}
                            onChange={(v) => updateField("safetyStock", v)}
                            placeholder="0"
                            suffix="units"
                            optional
                            helpText="Extra buffer units kept for unexpected demand (default 0)."
                            error={errors.safetyStock}
                          />

                          <NumberInputField
                            id="desiredCoverageDays"
                            label="Desired Stock Coverage"
                            value={form.desiredCoverageDays}
                            onChange={(v) => updateField("desiredCoverageDays", v)}
                            placeholder="14"
                            suffix="days"
                            optional
                            helpText="Days of sales you want the reordered stock to cover (default 14)."
                            error={errors.desiredCoverageDays}
                          />

                          <NumberInputField
                            id="purchasePrice"
                            label="Purchase Price Per Unit"
                            value={form.purchasePrice}
                            onChange={(v) => updateField("purchasePrice", v)}
                            placeholder="e.g., 100"
                            prefix="₹"
                            optional
                            helpText="Used to estimate total purchase order cost."
                            error={errors.purchasePrice}
                          />

                          <NumberInputField
                            id="minimumOrderQuantity"
                            label="Minimum Order Quantity (MOQ)"
                            value={form.minimumOrderQuantity}
                            onChange={(v) => updateField("minimumOrderQuantity", v)}
                            placeholder="e.g., 50"
                            suffix="units"
                            step="1"
                            min="1"
                            optional
                            helpText="Smallest order quantity accepted by your supplier."
                            error={errors.minimumOrderQuantity}
                          />

                          <NumberInputField
                            id="packSize"
                            label="Pack Size / Order Multiple"
                            value={form.packSize}
                            onChange={(v) => updateField("packSize", v)}
                            placeholder="e.g., 12"
                            suffix="units/pack"
                            step="1"
                            min="1"
                            optional
                            helpText="Rounds order quantity up to fixed carton/bundle multiples."
                            error={errors.packSize}
                          />

                          <div className="space-y-1.5">
                            <span className="block text-[14px] font-semibold text-[#371024]">
                              Sales Input Mode
                            </span>
                            <div className="inline-flex rounded-xl bg-[#FDF8FA] border border-[#CC8BA6] p-1">
                              <button
                                type="button"
                                onClick={() => handleModeChange("direct")}
                                className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer ${
                                  form.salesInputMode === "direct"
                                    ? "bg-[#904C6B] text-white"
                                    : "text-[#551F3A]"
                                }`}
                              >
                                Daily Average
                              </button>
                              <button
                                type="button"
                                onClick={() => handleModeChange("period")}
                                className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer ${
                                  form.salesInputMode === "period"
                                    ? "bg-[#904C6B] text-white"
                                    : "text-[#551F3A]"
                                }`}
                              >
                                Total / Period
                              </button>
                            </div>
                          </div>

                          {form.salesInputMode === "period" && (
                            <>
                              <NumberInputField
                                id="totalUnitsSold"
                                label="Total Units Sold"
                                value={form.totalUnitsSold}
                                onChange={(v) => updateField("totalUnitsSold", v)}
                                placeholder="e.g., 150"
                                suffix="units"
                                helpText="Total units sold during the period."
                                error={errors.totalUnitsSold}
                              />
                              <NumberInputField
                                id="salesPeriodDays"
                                label="Period Length"
                                value={form.salesPeriodDays}
                                onChange={(v) => updateField("salesPeriodDays", v)}
                                placeholder="30"
                                suffix="days"
                                helpText="Number of days in the sales period."
                                error={errors.salesPeriodDays}
                              />
                            </>
                          )}
                        </div>
                      </div>

                      {result ? (
                        <SmartReorderResults
                          result={result}
                          calculationDate={clientDateLabel || formatCalculationDate(new Date())}
                        />
                      ) : (
                        <p className="text-[13.5px] text-[#723351] bg-white border border-[#E9B1C8] rounded-2xl p-5">
                          Enter Current Stock, Average Daily Sales, and Supplier Delivery Time above
                          to view the full reorder breakdown, cost estimate, and PDF export.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* How to Use This Tool */}
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center max-w-[740px] mx-auto mb-10 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3.5 py-1 rounded-full">
                  Simple 4-Step Guide
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                  How to Use the Smart Reorder Planner
                </h2>
                <p className="text-[15px] text-[#551F3A]/85">
                  Plan supplier purchase orders in seconds so fast-moving products stay in stock
                  without overbuying slow items.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {REORDER_STEPS.map((step) => (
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
                      <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Frequently Asked Questions */}
          <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center mb-10 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  Common Questions
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
                  Frequently Asked Questions
                </h2>
                <p className="text-[15px] text-[#551F3A]/85">
                  Answers on reorder points, safety stock, minimum order quantities, and pack-size
                  rounding.
                </p>
              </div>

              <div className="space-y-3.5">
                {REORDER_FAQS.map((faq, idx) => {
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

          {/* Billing Software CTA */}
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="bg-[#371024] text-white rounded-3xl p-7 sm:p-10 shadow-[0_12px_30px_rgba(55,16,36,0.18)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-[680px]">
                  <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#371024] bg-[#E9B1C8] px-3 py-1 rounded-full">
                    Atriowings Billing Software
                  </span>
                  <h2 className="text-[24px] sm:text-[30px] font-extrabold leading-tight">
                    Track Stock Levels &amp; Reorder Alerts Automatically
                  </h2>
                  <p className="text-[14.5px] sm:text-[15.5px] text-[#E9B1C8]/90 leading-relaxed">
                    Instead of checking every product manually, manage live stock movements,
                    low-stock alerts, supplier purchases, variants, and GST billing in one system
                    with Atriowings Billing Software.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-[#E9B1C8]">
                    <Link
                      href="/solutions/inventory"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Inventory &amp; Variants
                    </Link>
                    <Link
                      href="/tools/discount-profit-impact-analyzer"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Discount &amp; Profit Analyzer
                    </Link>
                    <Link
                      href="/tools/barcode-label-studio"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Barcode &amp; Product Label Studio
                    </Link>
                    <Link
                      href="/tools/daily-cash-upi-reconciliation"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Daily Cash &amp; UPI Reconciliation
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
        </>
      )}
    </PageShell>
  );
}
