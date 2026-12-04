"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  Copy,
  Download,
  Layers,
  Percent,
  Printer,
  Receipt,
  RotateCcw,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import {
  formatIndianNumber,
  formatINR,
  formatPercentage,
} from "@/lib/tools/discountProfitEngine";
import {
  buildMrpDiscountCopyText,
  calculateFromMrp,
  calculateFromPrices,
  calculateGstBreakdown,
  calculateMultipleDiscounts,
  GstBreakdownErrors,
  GstBreakdownFormValues,
  GstBreakdownResult,
  MainDiscountErrorKey,
  MainDiscountErrors,
  MainDiscountFormValues,
  MainDiscountResult,
  MrpCalculatorMode,
  MultipleDiscountErrorKey,
  MultipleDiscountErrors,
  MultipleDiscountFormValues,
  MultipleDiscountResult,
  SUPPORTED_GST_RATES,
  SupportedGstRate,
  validateGstBreakdownForm,
  validateMainDiscountForm,
  validateMultipleDiscountForm,
} from "@/lib/tools/mrpDiscountEngine";
import { downloadMrpDiscountPdf } from "@/lib/tools/mrpDiscountPdf";
import {
  MRP_EXAMPLE_ROWS,
  MRP_FAQS,
  MRP_QUICK_EXAMPLES,
  MRP_STEPS,
} from "./mrpDiscountContent";

const INITIAL_MAIN_FORM: MainDiscountFormValues = {
  mode: "from-mrp",
  mrp: "",
  discountPercentage: "",
  quantity: "1",
  sellingPrice: "",
};

const INITIAL_MULTI_FORM: MultipleDiscountFormValues = {
  mrp: "",
  firstDiscount: "",
  secondDiscount: "",
  thirdDiscount: "",
};

const INITIAL_GST_FORM: GstBreakdownFormValues = {
  price: "",
  gstRate: 18,
  priceType: "exclusive",
};

function formatCalculationDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function MrpDiscountClient() {
  // Main Calculator state
  const [mainForm, setMainForm] = useState<MainDiscountFormValues>(INITIAL_MAIN_FORM);
  const [mainErrors, setMainErrors] = useState<MainDiscountErrors>({});
  const [mainResult, setMainResult] = useState<MainDiscountResult | null>(null);

  // Multiple Discount state
  const [multiForm, setMultiForm] = useState<MultipleDiscountFormValues>(INITIAL_MULTI_FORM);
  const [multiErrors, setMultiErrors] = useState<MultipleDiscountErrors>({});
  const [multiResult, setMultiResult] = useState<MultipleDiscountResult | null>(null);

  // GST Calculator state
  const [gstForm, setGstForm] = useState<GstBreakdownFormValues>(INITIAL_GST_FORM);
  const [gstErrors, setGstErrors] = useState<GstBreakdownErrors>({});
  const [gstResult, setGstResult] = useState<GstBreakdownResult | null>(null);

  // UI feedback
  const [calculationDate, setCalculationDate] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  function updateMainField<K extends keyof MainDiscountFormValues>(
    field: K,
    value: MainDiscountFormValues[K]
  ) {
    setMainForm((prev) => ({ ...prev, [field]: value }));
    if (field !== "mode") {
      const errKey = field as MainDiscountErrorKey;
      if (mainErrors[errKey]) {
        setMainErrors((prev) => {
          const next = { ...prev };
          delete next[errKey];
          return next;
        });
      }
    }
  }

  function handleModeSwitch(mode: MrpCalculatorMode) {
    setMainForm((prev) => ({ ...prev, mode }));
    setMainErrors({});
    setMainResult(null);
  }

  function handleMainSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validation = validateMainDiscountForm(mainForm);
    if (!validation.valid || !validation.parsed) {
      setMainErrors(validation.errors);
      return;
    }
    setMainErrors({});
    if (validation.parsed.mode === "from-mrp") {
      setMainResult(
        calculateFromMrp(
          validation.parsed.mrp,
          validation.parsed.discountPercentage ?? 0,
          validation.parsed.quantity ?? 1
        )
      );
    } else {
      setMainResult(
        calculateFromPrices(validation.parsed.mrp, validation.parsed.sellingPrice ?? 0)
      );
    }
    setCalculationDate(formatCalculationDate(new Date()));
  }

  function handleMainReset() {
    setMainForm(INITIAL_MAIN_FORM);
    setMainErrors({});
    setMainResult(null);
    setCopied(false);
  }

  function handleQuickExample(mrp: string, discount: string) {
    const nextForm: MainDiscountFormValues = {
      mode: "from-mrp",
      mrp,
      discountPercentage: discount,
      quantity: "1",
      sellingPrice: "",
    };
    setMainForm(nextForm);
    setMainErrors({});
    setMainResult(calculateFromMrp(Number(mrp), Number(discount), 1));
    setCalculationDate(formatCalculationDate(new Date()));
    setCopied(false);
  }

  function updateMultiField<K extends keyof MultipleDiscountFormValues>(field: K, value: string) {
    setMultiForm((prev) => ({ ...prev, [field]: value }));
    const errKey = field as MultipleDiscountErrorKey;
    if (multiErrors[errKey]) {
      setMultiErrors((prev) => {
        const next = { ...prev };
        delete next[errKey];
        return next;
      });
    }
  }

  function handleMultiSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validation = validateMultipleDiscountForm(multiForm);
    if (!validation.valid || !validation.parsed) {
      setMultiErrors(validation.errors);
      return;
    }
    setMultiErrors({});
    setMultiResult(
      calculateMultipleDiscounts(
        validation.parsed.mrp,
        validation.parsed.firstDiscount,
        validation.parsed.secondDiscount,
        validation.parsed.thirdDiscount
      )
    );
    if (!calculationDate) {
      setCalculationDate(formatCalculationDate(new Date()));
    }
  }

  function handleMultiReset() {
    setMultiForm(INITIAL_MULTI_FORM);
    setMultiErrors({});
    setMultiResult(null);
  }

  function handleGstSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validation = validateGstBreakdownForm(gstForm);
    if (!validation.valid || !validation.parsed) {
      setGstErrors(validation.errors);
      return;
    }
    setGstErrors({});
    setGstResult(
      calculateGstBreakdown(
        validation.parsed.price,
        validation.parsed.gstRate,
        validation.parsed.priceType
      )
    );
    if (!calculationDate) {
      setCalculationDate(formatCalculationDate(new Date()));
    }
  }

  function handleGstReset() {
    setGstForm(INITIAL_GST_FORM);
    setGstErrors({});
    setGstResult(null);
  }

  const effectiveDateLabel = calculationDate || formatCalculationDate(new Date());

  async function handleCopyAll() {
    const text = buildMrpDiscountCopyText(mainResult, multiResult, gstResult, effectiveDateLabel);
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (ok) {
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        } else {
          setCopyError(true);
        }
      } catch {
        setCopyError(true);
      }
    }
  }

  function handlePrint() {
    window.print();
  }

  function handleDownloadPdf() {
    downloadMrpDiscountPdf(mainResult, multiResult, gstResult, effectiveDateLabel);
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
              MRP &amp; Discount Calculation Report
            </div>
          </div>

          {/* Hero + Breadcrumb + Main Calculator */}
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
                <span className="font-semibold text-[#371024]">MRP &amp; Discount Calculator</span>
              </nav>

              {/* Title & Intro */}
              <div className="text-center max-w-[820px] mx-auto space-y-4 mb-10">
                <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  <Calculator className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                  <span>Atriowings Tools &middot; Free Business Utility</span>
                </span>
                <h1 className="text-[30px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                  MRP &amp; Discount Calculator
                </h1>
                <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                  Calculate final selling prices from MRP, find discount percentages from selling
                  prices, evaluate successive discounts, and break down GST-inclusive or exclusive
                  rates in seconds.
                </p>
              </div>

              {/* Main MRP & Discount Calculator Card */}
              <div className="max-w-[960px] mx-auto bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_-8px_rgba(55,16,36,0.1)] space-y-6">
                {/* Mode Toggle */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E9B1C8]/60">
                  <div>
                    <h2 className="text-[19px] font-bold text-[#371024]">
                      MRP &amp; Discount Calculator
                    </h2>
                    <p className="text-[13px] text-[#723351]">
                      Switch between calculating final selling price or finding the discount %.
                    </p>
                  </div>

                  <div className="inline-flex rounded-xl bg-[#FDF8FA] border border-[#CC8BA6] p-1 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => handleModeSwitch("from-mrp")}
                      className={`px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                        mainForm.mode === "from-mrp"
                          ? "bg-[#904C6B] text-white"
                          : "text-[#551F3A] hover:text-[#904C6B]"
                      }`}
                    >
                      Final Price from MRP
                    </button>
                    <button
                      type="button"
                      onClick={() => handleModeSwitch("from-prices")}
                      className={`px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                        mainForm.mode === "from-prices"
                          ? "bg-[#904C6B] text-white"
                          : "text-[#551F3A] hover:text-[#904C6B]"
                      }`}
                    >
                      Discount % from Prices
                    </button>
                  </div>
                </div>

                {/* Quick Example Buttons */}
                <div className="space-y-2">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-[#723351]">
                    Quick Examples
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {MRP_QUICK_EXAMPLES.map((ex) => {
                      const active =
                        mainForm.mode === "from-mrp" &&
                        mainForm.mrp === ex.mrp &&
                        mainForm.discountPercentage === ex.discount;
                      return (
                        <button
                          key={ex.label}
                          type="button"
                          onClick={() => handleQuickExample(ex.mrp, ex.discount)}
                          className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#904C6B] border-[#904C6B] text-white"
                              : "bg-[#FDF8FA] border-[#E9B1C8] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3]"
                          }`}
                        >
                          {ex.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Main Form */}
                <form onSubmit={handleMainSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* MRP / Original Price */}
                    <div className="space-y-1.5">
                      <label htmlFor="main-mrp" className="block text-[14px] font-semibold text-[#371024]">
                        {mainForm.mode === "from-mrp"
                          ? "MRP / Original Price"
                          : "Original MRP / Price"}{" "}
                        <span className="text-[#904C6B]">*</span>
                      </label>
                      <div
                        className={`flex items-center border rounded-xl overflow-hidden bg-white focus-within:ring-2 ${
                          mainErrors.mrp
                            ? "border-red-500 focus-within:border-red-600 focus-within:ring-red-500/20"
                            : "border-[#CC8BA6] focus-within:border-[#904C6B] focus-within:ring-[#904C6B]/20"
                        }`}
                      >
                        <span className="px-3.5 py-2.5 bg-[#E9B1C8]/20 text-[#551F3A] text-[14px] font-semibold border-r border-[#E9B1C8]">
                          ₹
                        </span>
                        <input
                          id="main-mrp"
                          type="number"
                          inputMode="decimal"
                          min="0"
                          step="any"
                          value={mainForm.mrp}
                          onChange={(e) => updateMainField("mrp", e.target.value)}
                          placeholder="e.g., 1000"
                          aria-invalid={Boolean(mainErrors.mrp)}
                          className="w-full px-3.5 py-2.5 text-[14.5px] outline-none text-[#371024] placeholder:text-[#AE6987]"
                        />
                      </div>
                      {mainErrors.mrp ? (
                        <p role="alert" className="text-[12.5px] text-red-700 font-medium">
                          {mainErrors.mrp}
                        </p>
                      ) : (
                        <p className="text-[12px] text-[#723351]/90">
                          Maximum retail price or original tag price per unit.
                        </p>
                      )}
                    </div>

                    {mainForm.mode === "from-mrp" ? (
                      <>
                        {/* Discount Percentage */}
                        <div className="space-y-1.5">
                          <label
                            htmlFor="main-discount"
                            className="block text-[14px] font-semibold text-[#371024]"
                          >
                            Discount Percentage <span className="text-[#904C6B]">*</span>
                          </label>
                          <div
                            className={`flex items-center border rounded-xl overflow-hidden bg-white focus-within:ring-2 ${
                              mainErrors.discountPercentage
                                ? "border-red-500 focus-within:border-red-600 focus-within:ring-red-500/20"
                                : "border-[#CC8BA6] focus-within:border-[#904C6B] focus-within:ring-[#904C6B]/20"
                            }`}
                          >
                            <input
                              id="main-discount"
                              type="number"
                              inputMode="decimal"
                              min="0"
                              max="100"
                              step="any"
                              value={mainForm.discountPercentage}
                              onChange={(e) => updateMainField("discountPercentage", e.target.value)}
                              placeholder="e.g., 20"
                              aria-invalid={Boolean(mainErrors.discountPercentage)}
                              className="w-full px-3.5 py-2.5 text-[14.5px] outline-none text-[#371024] placeholder:text-[#AE6987]"
                            />
                            <span className="px-3.5 py-2.5 bg-[#E9B1C8]/20 text-[#551F3A] text-[14px] font-semibold border-l border-[#E9B1C8]">
                              %
                            </span>
                          </div>
                          {mainErrors.discountPercentage ? (
                            <p role="alert" className="text-[12.5px] text-red-700 font-medium">
                              {mainErrors.discountPercentage}
                            </p>
                          ) : (
                            <p className="text-[12px] text-[#723351]/90">
                              Discount offered from 0% to 100%.
                            </p>
                          )}
                        </div>

                        {/* Quantity */}
                        <div className="space-y-1.5">
                          <label
                            htmlFor="main-quantity"
                            className="block text-[14px] font-semibold text-[#371024]"
                          >
                            Quantity{" "}
                            <span className="text-[12.5px] font-normal text-[#723351]">
                              (Default 1)
                            </span>
                          </label>
                          <input
                            id="main-quantity"
                            type="number"
                            inputMode="numeric"
                            min="1"
                            step="1"
                            value={mainForm.quantity}
                            onChange={(e) => updateMainField("quantity", e.target.value)}
                            placeholder="1"
                            aria-invalid={Boolean(mainErrors.quantity)}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-[14.5px] text-[#371024] placeholder:text-[#AE6987] outline-none focus:ring-2 ${
                              mainErrors.quantity
                                ? "border-red-500 focus:border-red-600 focus:ring-red-500/20"
                                : "border-[#CC8BA6] focus:border-[#904C6B] focus:ring-[#904C6B]/20"
                            }`}
                          />
                          {mainErrors.quantity ? (
                            <p role="alert" className="text-[12.5px] text-red-700 font-medium">
                              {mainErrors.quantity}
                            </p>
                          ) : (
                            <p className="text-[12px] text-[#723351]/90">
                              Positive whole number of units.
                            </p>
                          )}
                        </div>
                      </>
                    ) : (
                      /* Mode B: Actual Selling Price */
                      <div className="md:col-span-2 space-y-1.5">
                        <label
                          htmlFor="main-selling-price"
                          className="block text-[14px] font-semibold text-[#371024]"
                        >
                          Actual Selling Price <span className="text-[#904C6B]">*</span>
                        </label>
                        <div
                          className={`flex items-center border rounded-xl overflow-hidden bg-white focus-within:ring-2 ${
                            mainErrors.sellingPrice
                              ? "border-red-500 focus-within:border-red-600 focus-within:ring-red-500/20"
                              : "border-[#CC8BA6] focus-within:border-[#904C6B] focus-within:ring-[#904C6B]/20"
                          }`}
                        >
                          <span className="px-3.5 py-2.5 bg-[#E9B1C8]/20 text-[#551F3A] text-[14px] font-semibold border-r border-[#E9B1C8]">
                            ₹
                          </span>
                          <input
                            id="main-selling-price"
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="any"
                            value={mainForm.sellingPrice}
                            onChange={(e) => updateMainField("sellingPrice", e.target.value)}
                            placeholder="e.g., 750"
                            aria-invalid={Boolean(mainErrors.sellingPrice)}
                            className="w-full px-3.5 py-2.5 text-[14.5px] outline-none text-[#371024] placeholder:text-[#AE6987]"
                          />
                        </div>
                        {mainErrors.sellingPrice ? (
                          <p role="alert" className="text-[12.5px] text-red-700 font-medium">
                            {mainErrors.sellingPrice}
                          </p>
                        ) : (
                          <p className="text-[12px] text-[#723351]/90">
                            Final discounted price charged to the customer (cannot exceed Original
                            MRP).
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.28)] transition-colors cursor-pointer"
                    >
                      <Calculator className="w-4.5 h-4.5" aria-hidden="true" />
                      <span>Calculate</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleMainReset}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] font-semibold text-[15px] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>

          {/* Calculation Results Section */}
          {(mainResult || multiResult || gstResult) && (
            <section
              id="mrp-calculation-results"
              aria-live="polite"
              className="w-full bg-[#F9EEF3]/45 py-10 md:py-14 border-t border-[#E9B1C8] print:bg-white print:border-0 print:py-6"
            >
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
                {/* Export Actions Bar */}
                <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-8 shadow-[0_6px_22px_rgba(55,16,36,0.06)] space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E9B1C8]/70">
                    <div>
                      <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full mb-2">
                        Calculation Results
                      </span>
                      <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#371024]">
                        Price, Savings &amp; Breakdown Summary
                      </h2>
                      <p className="text-[13px] text-[#723351] mt-0.5">
                        Calculated on {effectiveDateLabel}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 print:hidden">
                      <button
                        type="button"
                        onClick={handleDownloadPdf}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[13.5px] font-semibold shadow-[0_4px_12px_rgba(114,51,81,0.22)] transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>Download PDF</span>
                      </button>
                      <button
                        type="button"
                        onClick={handlePrint}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] text-[#551F3A] text-[13.5px] font-semibold transition-colors cursor-pointer"
                      >
                        <Printer className="w-4 h-4" aria-hidden="true" />
                        <span>Print Results</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyAll}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] text-[#551F3A] text-[13.5px] font-semibold transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <Copy className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>{copied ? "Copied!" : "Copy Results"}</span>
                      </button>
                    </div>
                  </div>

                  {copyError && (
                    <p className="text-[13px] text-red-700 font-medium print:hidden">
                      Clipboard access was blocked by your browser. Please use Download PDF or Print
                      Results.
                    </p>
                  )}

                  {mainResult && (
                    <div className="space-y-6">
                      {/* Highlighted Result Cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-[#FDF8FA] border-2 border-[#904C6B] rounded-2xl p-5 space-y-1">
                          <div className="text-[12.5px] font-semibold text-[#723351]">
                            {mainResult.quantity > 1 ? "Total Payable Amount" : "Final Selling Price"}
                          </div>
                          <div className="text-[26px] font-extrabold text-[#371024]">
                            {formatINR(mainResult.totalFinalPrice)}
                          </div>
                          <div className="text-[12.5px] text-[#551F3A]/85">
                            {mainResult.quantity > 1
                              ? `${formatINR(mainResult.finalPricePerUnit)} per unit × ${formatIndianNumber(mainResult.quantity)}`
                              : "Price after discount"}
                          </div>
                        </div>

                        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-1">
                          <div className="text-[12.5px] font-semibold text-emerald-800">
                            Total Savings / Discount
                          </div>
                          <div className="text-[26px] font-extrabold text-emerald-700">
                            {formatINR(mainResult.totalDiscount)}
                          </div>
                          <div className="text-[12.5px] text-emerald-900/80">
                            {mainResult.quantity > 1
                              ? `${formatINR(mainResult.discountPerUnit)} saved per unit`
                              : "Customer savings"}
                          </div>
                        </div>

                        <div className="bg-[#FDF8FA] border border-[#E9B1C8] rounded-2xl p-5 space-y-1">
                          <div className="text-[12.5px] font-semibold text-[#723351]">
                            Discount Percentage
                          </div>
                          <div className="text-[26px] font-extrabold text-[#904C6B]">
                            {formatPercentage(mainResult.discountPercentage)}
                          </div>
                          <div className="text-[12.5px] text-[#551F3A]/85">
                            Off original MRP ({formatINR(mainResult.mrp)})
                          </div>
                        </div>

                        <div className="bg-[#FDF8FA] border border-[#E9B1C8] rounded-2xl p-5 space-y-1">
                          <div className="text-[12.5px] font-semibold text-[#723351]">
                            Total Original MRP
                          </div>
                          <div className="text-[26px] font-extrabold text-[#371024]">
                            {formatINR(mainResult.totalOriginalPrice)}
                          </div>
                          <div className="text-[12.5px] text-[#551F3A]/85">
                            Quantity: {formatIndianNumber(mainResult.quantity)} unit
                            {mainResult.quantity > 1 ? "s" : ""}
                          </div>
                        </div>
                      </div>

                      {/* Original vs Discounted Comparison Table */}
                      <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8]">
                        <table className="w-full text-left border-collapse text-[14px]">
                          <thead>
                            <tr className="bg-[#E9B1C8]/30 text-[#371024] font-bold">
                              <th className="p-3.5">Particulars</th>
                              <th className="p-3.5 text-right">Per Unit</th>
                              {mainResult.mode === "from-mrp" && (
                                <th className="p-3.5 text-right bg-[#551F3A] text-white">
                                  Total ({formatIndianNumber(mainResult.quantity)} unit
                                  {mainResult.quantity > 1 ? "s" : ""})
                                </th>
                              )}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E9B1C8]/60">
                            <tr>
                              <td className="p-3.5 font-medium text-[#551F3A]">Original MRP</td>
                              <td className="p-3.5 text-right font-semibold text-[#371024]">
                                {formatINR(mainResult.mrp)}
                              </td>
                              {mainResult.mode === "from-mrp" && (
                                <td className="p-3.5 text-right font-semibold text-[#371024] bg-[#F9EEF3]/40">
                                  {formatINR(mainResult.totalOriginalPrice)}
                                </td>
                              )}
                            </tr>
                            <tr>
                              <td className="p-3.5 font-medium text-[#551F3A]">
                                Discount ({formatPercentage(mainResult.discountPercentage)})
                              </td>
                              <td className="p-3.5 text-right font-semibold text-emerald-700">
                                −{formatINR(mainResult.discountPerUnit)}
                              </td>
                              {mainResult.mode === "from-mrp" && (
                                <td className="p-3.5 text-right font-semibold text-emerald-700 bg-[#F9EEF3]/40">
                                  −{formatINR(mainResult.totalDiscount)}
                                </td>
                              )}
                            </tr>
                            <tr className="bg-[#FDF8FA]">
                              <td className="p-3.5 font-bold text-[#371024]">
                                Final Discounted Price
                              </td>
                              <td className="p-3.5 text-right font-extrabold text-[#371024]">
                                {formatINR(mainResult.finalPricePerUnit)}
                              </td>
                              {mainResult.mode === "from-mrp" && (
                                <td className="p-3.5 text-right font-extrabold text-[#904C6B] bg-[#F9EEF3]">
                                  {formatINR(mainResult.totalFinalPrice)}
                                </td>
                              )}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Optional Calculators: Multiple Discount + GST Price Breakdown */}
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8] print:bg-white">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Multiple Discount Calculator */}
              <div className="bg-[#FDF8FA] border border-[#E9B1C8] rounded-3xl p-6 sm:p-7 shadow-[0_6px_20px_rgba(55,16,36,0.05)] space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-[#E9B1C8]/70">
                  <span className="w-10 h-10 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-[19px] font-bold text-[#371024]">
                      Multiple / Successive Discount Calculator
                    </h2>
                    <p className="text-[12.5px] text-[#723351]">
                      Apply 2 or 3 sequential discounts accurately (e.g., 20% + 10% off = 28%).
                    </p>
                  </div>
                </div>

                <form onSubmit={handleMultiSubmit} noValidate className="space-y-4 print:hidden">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2 space-y-1.5">
                      <label htmlFor="multi-mrp" className="block text-[13.5px] font-semibold text-[#371024]">
                        Original MRP <span className="text-[#904C6B]">*</span>
                      </label>
                      <div className="flex items-center border border-[#CC8BA6] rounded-xl overflow-hidden bg-white focus-within:border-[#904C6B] focus-within:ring-2 focus-within:ring-[#904C6B]/20">
                        <span className="px-3 py-2.5 bg-[#E9B1C8]/20 text-[#551F3A] text-[13.5px] font-semibold border-r border-[#E9B1C8]">
                          ₹
                        </span>
                        <input
                          id="multi-mrp"
                          type="number"
                          inputMode="decimal"
                          min="0"
                          step="any"
                          value={multiForm.mrp}
                          onChange={(e) => updateMultiField("mrp", e.target.value)}
                          placeholder="e.g., 1000"
                          className="w-full px-3 py-2.5 text-[14px] outline-none text-[#371024]"
                        />
                      </div>
                      {multiErrors.mrp && (
                        <p role="alert" className="text-[12px] text-red-700 font-medium">
                          {multiErrors.mrp}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="multi-d1" className="block text-[13.5px] font-semibold text-[#371024]">
                        First Discount (%) <span className="text-[#904C6B]">*</span>
                      </label>
                      <input
                        id="multi-d1"
                        type="number"
                        inputMode="decimal"
                        min="0"
                        max="100"
                        step="any"
                        value={multiForm.firstDiscount}
                        onChange={(e) => updateMultiField("firstDiscount", e.target.value)}
                        placeholder="e.g., 20"
                        className="w-full px-3 py-2.5 rounded-xl border border-[#CC8BA6] bg-white text-[14px] text-[#371024] outline-none focus:border-[#904C6B]"
                      />
                      {multiErrors.firstDiscount && (
                        <p role="alert" className="text-[12px] text-red-700 font-medium">
                          {multiErrors.firstDiscount}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="multi-d2" className="block text-[13.5px] font-semibold text-[#371024]">
                        Second Discount (%)
                      </label>
                      <input
                        id="multi-d2"
                        type="number"
                        inputMode="decimal"
                        min="0"
                        max="100"
                        step="any"
                        value={multiForm.secondDiscount}
                        onChange={(e) => updateMultiField("secondDiscount", e.target.value)}
                        placeholder="e.g., 10"
                        className="w-full px-3 py-2.5 rounded-xl border border-[#CC8BA6] bg-white text-[14px] text-[#371024] outline-none focus:border-[#904C6B]"
                      />
                      {multiErrors.secondDiscount && (
                        <p role="alert" className="text-[12px] text-red-700 font-medium">
                          {multiErrors.secondDiscount}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2 space-y-1.5">
                      <label htmlFor="multi-d3" className="block text-[13.5px] font-semibold text-[#371024]">
                        Third Discount (%){" "}
                        <span className="text-[12px] font-normal text-[#723351]">(Optional)</span>
                      </label>
                      <input
                        id="multi-d3"
                        type="number"
                        inputMode="decimal"
                        min="0"
                        max="100"
                        step="any"
                        value={multiForm.thirdDiscount}
                        onChange={(e) => updateMultiField("thirdDiscount", e.target.value)}
                        placeholder="0"
                        className="w-full px-3 py-2.5 rounded-xl border border-[#CC8BA6] bg-white text-[14px] text-[#371024] outline-none focus:border-[#904C6B]"
                      />
                      {multiErrors.thirdDiscount && (
                        <p role="alert" className="text-[12px] text-red-700 font-medium">
                          {multiErrors.thirdDiscount}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                    >
                      <Percent className="w-4 h-4" aria-hidden="true" />
                      <span>Calculate Successive Discounts</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleMultiReset}
                      className="px-4 py-2.5 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] text-[#551F3A] text-[14px] font-semibold transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </form>

                {multiResult && (
                  <div className="bg-white border border-[#E9B1C8] rounded-2xl p-4 space-y-2.5 text-[13.5px]">
                    <div className="flex justify-between">
                      <span className="text-[#551F3A]">
                        After 1st Discount ({formatPercentage(multiResult.firstDiscount)}):
                      </span>
                      <strong className="text-[#371024]">
                        {formatINR(multiResult.priceAfterFirst)}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#551F3A]">
                        After 2nd Discount ({formatPercentage(multiResult.secondDiscount)}):
                      </span>
                      <strong className="text-[#371024]">
                        {formatINR(multiResult.priceAfterSecond)}
                      </strong>
                    </div>
                    {multiResult.thirdDiscount > 0 && (
                      <div className="flex justify-between">
                        <span className="text-[#551F3A]">
                          After 3rd Discount ({formatPercentage(multiResult.thirdDiscount)}):
                        </span>
                        <strong className="text-[#371024]">
                          {formatINR(multiResult.priceAfterThird)}
                        </strong>
                      </div>
                    )}
                    <div className="pt-2 border-t border-[#E9B1C8]/70 flex justify-between text-[14.5px]">
                      <span className="font-bold text-[#371024]">Final Price:</span>
                      <strong className="text-[#904C6B] font-extrabold">
                        {formatINR(multiResult.priceAfterThird)}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold text-[#551F3A]">Total Savings:</span>
                      <strong className="text-emerald-700">
                        {formatINR(multiResult.totalSavings)}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold text-[#551F3A]">
                        Effective Combined Discount:
                      </span>
                      <strong className="text-[#723351]">
                        {formatPercentage(multiResult.effectiveDiscountPercentage)}
                      </strong>
                    </div>
                  </div>
                )}
              </div>

              {/* GST Price Breakdown Calculator */}
              <div className="bg-[#FDF8FA] border border-[#E9B1C8] rounded-3xl p-6 sm:p-7 shadow-[0_6px_20px_rgba(55,16,36,0.05)] space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-[#E9B1C8]/70">
                  <span className="w-10 h-10 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center shrink-0">
                    <Receipt className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-[19px] font-bold text-[#371024]">
                      GST Price Breakdown Calculator
                    </h2>
                    <p className="text-[12.5px] text-[#723351]">
                      Separate GST-inclusive or GST-exclusive breakdowns (independent of main
                      quantity).
                    </p>
                  </div>
                </div>

                <form onSubmit={handleGstSubmit} noValidate className="space-y-4 print:hidden">
                  <div className="space-y-1.5">
                    <label htmlFor="gst-price" className="block text-[13.5px] font-semibold text-[#371024]">
                      Price <span className="text-[#904C6B]">*</span>
                    </label>
                    <div className="flex items-center border border-[#CC8BA6] rounded-xl overflow-hidden bg-white focus-within:border-[#904C6B] focus-within:ring-2 focus-within:ring-[#904C6B]/20">
                      <span className="px-3 py-2.5 bg-[#E9B1C8]/20 text-[#551F3A] text-[13.5px] font-semibold border-r border-[#E9B1C8]">
                        ₹
                      </span>
                      <input
                        id="gst-price"
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="any"
                        value={gstForm.price}
                        onChange={(e) => {
                          setGstForm((prev) => ({ ...prev, price: e.target.value }));
                          if (gstErrors.price) {
                            setGstErrors({});
                          }
                        }}
                        placeholder="e.g., 1000"
                        className="w-full px-3 py-2.5 text-[14px] outline-none text-[#371024]"
                      />
                    </div>
                    {gstErrors.price && (
                      <p role="alert" className="text-[12px] text-red-700 font-medium">
                        {gstErrors.price}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-[13.5px] font-semibold text-[#371024]">
                      GST Rate
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SUPPORTED_GST_RATES.map((rate: SupportedGstRate) => {
                        const selected = gstForm.gstRate === rate;
                        return (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => setGstForm((prev) => ({ ...prev, gstRate: rate }))}
                            className={`px-3.5 py-2 rounded-xl text-[13px] font-bold border transition-colors cursor-pointer ${
                              selected
                                ? "bg-[#904C6B] border-[#904C6B] text-white"
                                : "bg-white border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B]"
                            }`}
                          >
                            {rate}%
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-[13.5px] font-semibold text-[#371024]">
                      Price Type
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { id: "exclusive", label: "GST Exclusive (Add GST)" },
                          { id: "inclusive", label: "GST Inclusive (Extract GST)" },
                        ] as const
                      ).map((opt) => {
                        const selected = gstForm.priceType === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setGstForm((prev) => ({ ...prev, priceType: opt.id }))
                            }
                            className={`px-3 py-2.5 rounded-xl text-[12.5px] font-semibold border transition-colors cursor-pointer ${
                              selected
                                ? "bg-[#551F3A] border-[#551F3A] text-white"
                                : "bg-white border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                    >
                      <Receipt className="w-4 h-4" aria-hidden="true" />
                      <span>Calculate GST Breakdown</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleGstReset}
                      className="px-4 py-2.5 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] text-[#551F3A] text-[14px] font-semibold transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </form>

                {gstResult && (
                  <div className="bg-white border border-[#E9B1C8] rounded-2xl p-4 space-y-2.5 text-[13.5px]">
                    <div className="flex justify-between">
                      <span className="text-[#551F3A]">Base Price (Excl. GST):</span>
                      <strong className="text-[#371024]">{formatINR(gstResult.basePrice)}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#551F3A]">GST Rate:</span>
                      <strong className="text-[#723351]">{gstResult.gstRate}%</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#551F3A]">GST Amount:</span>
                      <strong className="text-[#371024]">{formatINR(gstResult.gstAmount)}</strong>
                    </div>
                    <div className="pt-2 border-t border-[#E9B1C8]/70 flex justify-between text-[14.5px]">
                      <span className="font-bold text-[#371024]">Final Price (Incl. GST):</span>
                      <strong className="text-[#904C6B] font-extrabold">
                        {formatINR(gstResult.finalPrice)}
                      </strong>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Example Calculations */}
          <section className="w-full bg-[#FDF8FA] py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center max-w-[740px] mx-auto mb-8 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  Reference Scenarios
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                  Example MRP, Discount &amp; GST Calculations
                </h2>
                <p className="text-[15px] text-[#551F3A]/85">
                  Common retail pricing scenarios showing exact savings, successive discounts, and
                  GST breakdowns.
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8] bg-white">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="bg-[#371024] text-white font-bold">
                      <th className="p-4">Scenario</th>
                      <th className="p-4">Inputs</th>
                      <th className="p-4">Calculated Output</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9B1C8]/60">
                    {MRP_EXAMPLE_ROWS.map((row) => (
                      <tr key={row.scenario} className="hover:bg-[#F9EEF3]/60 transition-colors">
                        <td className="p-4 font-bold text-[#371024]">{row.scenario}</td>
                        <td className="p-4 font-medium text-[#551F3A]">{row.inputs}</td>
                        <td className="p-4 font-semibold text-[#723351]">{row.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
                  How to Use the MRP &amp; Discount Calculator
                </h2>
                <p className="text-[15px] text-[#551F3A]/85">
                  Check counter discounts, multi-tier clearance markdowns, and GST invoices in a
                  few clicks.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {MRP_STEPS.map((step) => (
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
                  Answers on MRP discounting, successive discounts, reverse discount percentages,
                  and GST calculations.
                </p>
              </div>

              <div className="space-y-3.5">
                {MRP_FAQS.map((faq, idx) => {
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
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8] print:hidden">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="bg-[#371024] text-white rounded-3xl p-7 sm:p-10 shadow-[0_12px_30px_rgba(55,16,36,0.18)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-[680px]">
                  <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#371024] bg-[#E9B1C8] px-3 py-1 rounded-full">
                    Atriowings Billing Software
                  </span>
                  <h2 className="text-[24px] sm:text-[30px] font-extrabold leading-tight">
                    Apply Counter Discounts &amp; GST Automatically on Every Bill
                  </h2>
                  <p className="text-[14.5px] sm:text-[15.5px] text-[#E9B1C8]/90 leading-relaxed">
                    Handle MRP pricing, line-item and bill-level discounts, inclusive or exclusive
                    GST taxes, barcode scanning, and thermal receipts effortlessly with Atriowings Billing Software.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-[#E9B1C8]">
                    <Link
                      href="/solutions/pos"
                      className="hover:text-white underline underline-offset-4"
                    >
                      POS &amp; Barcode Billing
                    </Link>
                    <Link
                      href="/tools/discount-profit-impact-analyzer"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Discount &amp; Profit Analyzer
                    </Link>
                    <Link
                      href="/tools/amount-to-words-converter"
                      className="hover:text-white underline underline-offset-4"
                    >
                      Amount to Words Converter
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
