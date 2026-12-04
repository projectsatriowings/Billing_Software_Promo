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
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import {
  buildSummaryCopyText,
  calculateDiscountProfit,
  DiscountProfitFormValues,
  formatINR,
  formatPercentage,
  FormFieldErrors,
  getStatusDetails,
  validateDiscountProfitForm,
} from "@/lib/tools/discountProfitEngine";
import { DiscountProfitResults } from "./DiscountProfitResults";
import {
  HOW_TO_USE_STEPS,
  TOOL_FAQS,
} from "./discountProfitContent";

const emptySubscribe = () => () => {};

const INITIAL_FORM: DiscountProfitFormValues = {
  productName: "",
  purchaseCost: "",
  originalSellingPrice: "",
  discountPercentage: "",
  quantity: "1",
};

const SAMPLE_FORM: DiscountProfitFormValues = {
  productName: "Cotton Shirt",
  purchaseCost: "600",
  originalSellingPrice: "1000",
  discountPercentage: "20",
  quantity: "1",
};

function formatCalculationDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function DiscountProfitAnalyzerClient() {
  const [form, setForm] = useState<DiscountProfitFormValues>(INITIAL_FORM);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const clientDateLabel = useSyncExternalStore(
    emptySubscribe,
    () => formatCalculationDate(new Date()),
    () => ""
  );

  const hasCoreInputs =
    form.purchaseCost.trim() !== "" &&
    form.originalSellingPrice.trim() !== "" &&
    form.discountPercentage.trim() !== "";

  const liveAnalysis = useMemo(() => {
    const validation = validateDiscountProfitForm(form);
    if (!hasCoreInputs) {
      const partialErrors: FormFieldErrors = {};
      if (form.purchaseCost.trim() !== "" && validation.errors.purchaseCost) {
        partialErrors.purchaseCost = validation.errors.purchaseCost;
      }
      if (form.originalSellingPrice.trim() !== "" && validation.errors.originalSellingPrice) {
        partialErrors.originalSellingPrice = validation.errors.originalSellingPrice;
      }
      if (form.discountPercentage.trim() !== "" && validation.errors.discountPercentage) {
        partialErrors.discountPercentage = validation.errors.discountPercentage;
      }
      if (form.quantity.trim() !== "" && validation.errors.quantity) {
        partialErrors.quantity = validation.errors.quantity;
      }
      return { errors: partialErrors, result: null };
    }

    if (!validation.valid || !validation.parsed) {
      return { errors: validation.errors, result: null };
    }

    return {
      errors: {} as FormFieldErrors,
      result: calculateDiscountProfit(validation.parsed),
    };
  }, [form, hasCoreInputs]);

  const errors = liveAnalysis.errors;
  const result = liveAnalysis.result;

  function updateField<K extends keyof DiscountProfitFormValues>(field: K, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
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
    const text = buildSummaryCopyText(result, clientDateLabel || formatCalculationDate(new Date()));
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
              Discount &amp; Profit Impact Analyzer Report
            </div>
          </div>

          {/* Hero + Breadcrumb + Calculator */}
          <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-18 print:hidden">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              {/* Breadcrumb Navigation */}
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
                  Discount &amp; Profit Impact Analyzer
                </span>
              </nav>

              {/* Title & Intro */}
              <div className="text-center max-w-[820px] mx-auto space-y-4 mb-10">
                <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  <Calculator className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                  <span>Atriowings Tools &middot; Free Business Utility</span>
                </span>
                <h1 className="text-[30px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                  Discount &amp; Profit Impact Analyzer
                </h1>
                <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                  Instantly see how much profit you will make after offering a discount.
                </p>
              </div>

              {/* Calculator Card (Primary 3 Inputs) */}
              <div className="max-w-[920px] mx-auto space-y-6">
                <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_-8px_rgba(55,16,36,0.1)]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-[#E9B1C8]/60">
                    <div>
                      <h2 className="text-[20px] font-bold text-[#371024]">
                        Quick Profit Check
                      </h2>
                      <p className="text-[13px] text-[#723351]">
                        Enter cost, selling price, and discount. Results update automatically.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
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
                    {/* 1. Purchase Cost */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="purchaseCost"
                        className="block text-[15px] font-semibold text-[#371024]"
                      >
                        Purchase Cost (₹) <span className="text-[#904C6B]">*</span>
                      </label>
                      <div
                        className={`flex items-center border rounded-xl overflow-hidden focus-within:ring-2 ${
                          errors.purchaseCost
                            ? "border-red-500 focus-within:border-red-600 focus-within:ring-red-500/20"
                            : "border-[#CC8BA6] focus-within:border-[#904C6B] focus-within:ring-[#904C6B]/20"
                        }`}
                      >
                        <span className="px-4 py-3 bg-[#E9B1C8]/20 text-[#551F3A] text-[16px] font-semibold border-r border-[#E9B1C8]">
                          ₹
                        </span>
                        <input
                          id="purchaseCost"
                          name="purchaseCost"
                          type="number"
                          inputMode="decimal"
                          min="0"
                          step="any"
                          value={form.purchaseCost}
                          onChange={(e) => updateField("purchaseCost", e.target.value)}
                          placeholder="e.g., 600"
                          aria-invalid={Boolean(errors.purchaseCost)}
                          aria-describedby={
                            errors.purchaseCost ? "purchaseCost-error" : "purchaseCost-help"
                          }
                          className="w-full px-4 py-3 text-[16px] font-semibold outline-none text-[#371024] placeholder:text-[#AE6987]"
                        />
                      </div>
                      {errors.purchaseCost ? (
                        <p id="purchaseCost-error" role="alert" className="text-[12.5px] text-red-700 font-medium">
                          {errors.purchaseCost}
                        </p>
                      ) : (
                        <p id="purchaseCost-help" className="text-[12px] text-[#723351]/90">
                          Your cost price per unit.
                        </p>
                      )}
                    </div>

                    {/* 2. Selling Price */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="originalSellingPrice"
                        className="block text-[15px] font-semibold text-[#371024]"
                      >
                        Selling Price (₹) <span className="text-[#904C6B]">*</span>
                      </label>
                      <div
                        className={`flex items-center border rounded-xl overflow-hidden focus-within:ring-2 ${
                          errors.originalSellingPrice
                            ? "border-red-500 focus-within:border-red-600 focus-within:ring-red-500/20"
                            : "border-[#CC8BA6] focus-within:border-[#904C6B] focus-within:ring-[#904C6B]/20"
                        }`}
                      >
                        <span className="px-4 py-3 bg-[#E9B1C8]/20 text-[#551F3A] text-[16px] font-semibold border-r border-[#E9B1C8]">
                          ₹
                        </span>
                        <input
                          id="originalSellingPrice"
                          name="originalSellingPrice"
                          type="number"
                          inputMode="decimal"
                          min="0"
                          step="any"
                          value={form.originalSellingPrice}
                          onChange={(e) => updateField("originalSellingPrice", e.target.value)}
                          placeholder="e.g., 1000"
                          aria-invalid={Boolean(errors.originalSellingPrice)}
                          aria-describedby={
                            errors.originalSellingPrice
                              ? "originalSellingPrice-error"
                              : "originalSellingPrice-help"
                          }
                          className="w-full px-4 py-3 text-[16px] font-semibold outline-none text-[#371024] placeholder:text-[#AE6987]"
                        />
                      </div>
                      {errors.originalSellingPrice ? (
                        <p
                          id="originalSellingPrice-error"
                          role="alert"
                          className="text-[12.5px] text-red-700 font-medium"
                        >
                          {errors.originalSellingPrice}
                        </p>
                      ) : (
                        <p id="originalSellingPrice-help" className="text-[12px] text-[#723351]/90">
                          Regular price before discount.
                        </p>
                      )}
                    </div>

                    {/* 3. Discount Percentage */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="discountPercentage"
                        className="block text-[15px] font-semibold text-[#371024]"
                      >
                        Discount (%) <span className="text-[#904C6B]">*</span>
                      </label>
                      <div
                        className={`flex items-center border rounded-xl overflow-hidden focus-within:ring-2 ${
                          errors.discountPercentage
                            ? "border-red-500 focus-within:border-red-600 focus-within:ring-red-500/20"
                            : "border-[#CC8BA6] focus-within:border-[#904C6B] focus-within:ring-[#904C6B]/20"
                        }`}
                      >
                        <input
                          id="discountPercentage"
                          name="discountPercentage"
                          type="number"
                          inputMode="decimal"
                          min="0"
                          max="100"
                          step="any"
                          value={form.discountPercentage}
                          onChange={(e) => updateField("discountPercentage", e.target.value)}
                          placeholder="e.g., 20"
                          aria-invalid={Boolean(errors.discountPercentage)}
                          aria-describedby={
                            errors.discountPercentage
                              ? "discountPercentage-error"
                              : "discountPercentage-help"
                          }
                          className="w-full px-4 py-3 text-[16px] font-semibold outline-none text-[#371024] placeholder:text-[#AE6987]"
                        />
                        <span className="px-4 py-3 bg-[#E9B1C8]/20 text-[#551F3A] text-[16px] font-semibold border-l border-[#E9B1C8]">
                          %
                        </span>
                      </div>
                      {errors.discountPercentage ? (
                        <p
                          id="discountPercentage-error"
                          role="alert"
                          className="text-[12.5px] text-red-700 font-medium"
                        >
                          {errors.discountPercentage}
                        </p>
                      ) : (
                        <p id="discountPercentage-help" className="text-[12px] text-[#723351]/90">
                          Discount offered (0% to 100%).
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Live Instant Results */}
                {result && (
                  <div
                    className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_10px_28px_-8px_rgba(55,16,36,0.08)] space-y-5"
                    aria-live="polite"
                  >
                    {(() => {
                      const statusInfo = getStatusDetails(result);
                      const isLoss = result.status === "loss";
                      const isBreakEven = result.status === "break-even";
                      return (
                        <>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9B1C8]/60">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h2 className="text-[20px] font-extrabold text-[#371024]">
                                Profit Impact Summary
                              </h2>
                              <span
                                className={`inline-flex items-center gap-1.5 text-[12px] font-bold px-3 py-1 rounded-full border ${
                                  isLoss
                                    ? "bg-red-50 text-red-800 border-red-200"
                                    : isBreakEven
                                    ? "bg-amber-50 text-amber-900 border-amber-200"
                                    : "bg-emerald-50 text-emerald-800 border-emerald-200"
                                }`}
                              >
                                {isLoss ? (
                                  <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                ) : isBreakEven ? (
                                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                                ) : (
                                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                                <span>{statusInfo.label}</span>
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
                                    <span>Copy Results</span>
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

                          {isLoss && (
                            <div
                              role="alert"
                              className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13.5px] text-red-800 font-medium flex items-start gap-2.5"
                            >
                              <AlertTriangle className="w-4.5 h-4.5 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>
                                Warning: At {formatPercentage(result.discountPercentage)} discount,
                                your selling price ({formatINR(result.discountedSellingPrice)}) is
                                below your purchase cost ({formatINR(result.purchaseCost)}). You
                                lose {formatINR(Math.abs(result.profitAfterDiscount))} per unit.
                              </span>
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {/* Highlighted Primary Result: Profit After Discount */}
                            <div
                              className={`rounded-2xl p-4 sm:col-span-2 lg:col-span-1 border ${
                                isLoss
                                  ? "bg-red-700 border-red-800 text-white"
                                  : "bg-[#371024] border-[#904C6B] text-white"
                              }`}
                            >
                              <div className="text-[12.5px] font-semibold text-[#E9B1C8]">
                                Profit After Discount
                              </div>
                              <div className="text-[28px] font-extrabold tabular-nums mt-0.5">
                                {formatINR(result.profitAfterDiscount)}
                              </div>
                              <div className="text-[12px] text-[#E9B1C8]/90 mt-0.5">
                                Per unit ({formatPercentage(result.newProfitMargin)} margin)
                              </div>
                            </div>

                            <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4">
                              <div className="text-[12.5px] font-semibold text-[#723351]">
                                Discounted Selling Price
                              </div>
                              <div className="text-[22px] font-extrabold text-[#371024] tabular-nums mt-0.5">
                                {formatINR(result.discountedSellingPrice)}
                              </div>
                              <div className="text-[12px] text-[#723351]/85">
                                Discount: {formatINR(result.discountAmount)}
                              </div>
                            </div>

                            <div className="rounded-2xl border border-[#E9B1C8] bg-[#FDF8FA] p-4">
                              <div className="text-[12.5px] font-semibold text-[#723351]">
                                Profit Before Discount
                              </div>
                              <div className="text-[22px] font-extrabold text-[#371024] tabular-nums mt-0.5">
                                {formatINR(result.originalProfitPerUnit)}
                              </div>
                              <div className="text-[12px] text-[#723351]/85">
                                Profit reduction: {formatINR(result.profitLostPerUnit)}
                              </div>
                            </div>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                )}

                {/* Collapsible Advanced Settings & Full Breakdown */}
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
                          Advanced Settings &amp; Full Comparison
                        </span>
                        <span className="text-[12px] font-semibold text-[#723351] bg-[#F9EEF3] border border-[#E9B1C8] px-2.5 py-0.5 rounded-full">
                          Optional
                        </span>
                      </div>
                      <p className="text-[13px] text-[#723351] mt-0.5">
                        Add product name, quantity, compare discount slabs, or download a PDF report.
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
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-white border border-[#E9B1C8] rounded-2xl p-5">
                        <div className="space-y-1.5">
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
                            placeholder="e.g., Cotton Shirt"
                            className="w-full px-4 py-2.5 rounded-xl border border-[#CC8BA6] text-[14.5px] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="quantity"
                            className="block text-[14px] font-semibold text-[#371024]"
                          >
                            Quantity{" "}
                            <span className="text-[12.5px] font-normal text-[#723351]">
                              (Optional, defaults to 1)
                            </span>
                          </label>
                          <input
                            id="quantity"
                            name="quantity"
                            type="number"
                            inputMode="numeric"
                            min="1"
                            step="1"
                            value={form.quantity}
                            onChange={(e) => updateField("quantity", e.target.value)}
                            placeholder="1"
                            aria-invalid={Boolean(errors.quantity)}
                            className={`w-full px-4 py-2.5 rounded-xl border text-[14.5px] text-[#371024] placeholder:text-[#AE6987] outline-none focus:ring-2 ${
                              errors.quantity
                                ? "border-red-500 focus:border-red-600 focus:ring-red-500/20"
                                : "border-[#CC8BA6] focus:border-[#904C6B] focus:ring-[#904C6B]/20"
                            }`}
                          />
                          {errors.quantity && (
                            <p role="alert" className="text-[12.5px] text-red-700 font-medium">
                              {errors.quantity}
                            </p>
                          )}
                        </div>
                      </div>

                      {result ? (
                        <DiscountProfitResults
                          result={result}
                          calculationDate={clientDateLabel || formatCalculationDate(new Date())}
                        />
                      ) : (
                        <p className="text-[13.5px] text-[#723351] bg-white border border-[#E9B1C8] rounded-2xl p-5">
                          Enter Purchase Cost, Selling Price, and Discount above to view the full
                          maximum-discount analysis, slab comparison table, and PDF export.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* How to Use the Tool */}
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center max-w-[740px] mx-auto mb-10 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3.5 py-1 rounded-full">
                  Simple 4-Step Guide
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                  How to Use the Discount &amp; Profit Impact Analyzer
                </h2>
                <p className="text-[15px] text-[#551F3A]/85">
                  Evaluate festive offers, clearance markdowns, or wholesale bulk discounts in
                  seconds before changing your store price tags.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {HOW_TO_USE_STEPS.map((step) => (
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
                  Answers to common questions about discounts, profit margins, markups, and
                  break-even pricing.
                </p>
              </div>

              <div className="space-y-3.5">
                {TOOL_FAQS.map((faq, idx) => {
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

          {/* Related Product / Billing Software Promotion CTA */}
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="bg-[#371024] text-white rounded-3xl p-7 sm:p-10 shadow-[0_12px_30px_rgba(55,16,36,0.18)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-[680px]">
                  <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#371024] bg-[#E9B1C8] px-3 py-1 rounded-full">
                    Atriowings Billing Software
                  </span>
                  <h2 className="text-[24px] sm:text-[30px] font-extrabold leading-tight">
                    Manage Your Business Smarter with Our Billing Software
                  </h2>
                  <p className="text-[14.5px] sm:text-[15.5px] text-[#E9B1C8]/90 leading-relaxed">
                    Calculating profits manually takes time. Manage your products, purchase prices,
                    sales, discounts, inventory and billing from one place with our billing
                    software.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-[#E9B1C8]">
                    <Link href="/solutions/invoicing" className="hover:text-white underline underline-offset-4">
                      GST &amp; Non-GST Invoicing
                    </Link>
                    <Link href="/solutions/inventory" className="hover:text-white underline underline-offset-4">
                      Inventory &amp; Variants
                    </Link>
                    <Link href="/tools/mrp-discount-calculator" className="hover:text-white underline underline-offset-4">
                      MRP &amp; Discount Calculator
                    </Link>
                    <Link href="/solutions/accounting" className="hover:text-white underline underline-offset-4">
                      GSTR &amp; Profit Tracking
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
